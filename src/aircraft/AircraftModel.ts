import * as THREE from 'three';
import type { AircraftPreset } from '../world/config';
import { createCockpitPanelCanvas } from '../rendering/textures';
import { clamp, damp } from '../world/noise';

export interface AircraftVisualState {
  throttle: number;
  speed: number;
  boost: number;
  onGround: boolean;
  night: number;
  time: number;
  rollInput: number;
  pitchInput: number;
  yawInput: number;
  wheelSpin: number;
  lightsOn: boolean;
}

export interface PanelData {
  speed: number;
  alt: number;
  hdg: number;
  pitch: number;
  roll: number;
  vs: number;
  throttle: number;
}

/** Distance from the aircraft origin (CG) down to the bottom of the wheels. */
export const WHEEL_OFFSET = 1.32;

// ============================================================================
// Geometry helpers
// ============================================================================

interface Station { z: number; w: number; h: number; y: number }

function buildLoftGeometry(stations: Station[], radial = 24, power = 2.25): THREE.BufferGeometry {
  // Resample stations with Catmull-Rom interpolation for a smooth fuselage.
  const samples: Station[] = [];
  const n = stations.length;
  const steps = 4;
  for (let i = 0; i < n - 1; i++) {
    const p0 = stations[Math.max(0, i - 1)];
    const p1 = stations[i];
    const p2 = stations[i + 1];
    const p3 = stations[Math.min(n - 1, i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const t2 = t * t, t3 = t2 * t;
      const cr = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      samples.push({
        z: cr(p0.z, p1.z, p2.z, p3.z),
        w: Math.max(0.02, cr(p0.w, p1.w, p2.w, p3.w)),
        h: Math.max(0.02, cr(p0.h, p1.h, p2.h, p3.h)),
        y: cr(p0.y, p1.y, p2.y, p3.y),
      });
    }
  }
  samples.push(stations[n - 1]);

  const rows = samples.length;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const seg = radial + 1;
  for (let r = 0; r < rows; r++) {
    const s = samples[r];
    for (let k = 0; k <= radial; k++) {
      const a = (k / radial) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / power);
      const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / power);
      pos.push(sx * s.w, s.y + sy * s.h, s.z);
      uv.push(k / radial, (s.z + 5) / 10);
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let k = 0; k < radial; k++) {
      const a = r * seg + k, b = a + 1, c = a + seg, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

interface WingOpts {
  side: 1 | -1;
  rootX: number;
  halfSpan: number;
  rootChord: number;
  tipChord: number;
  rootLeZ: number;
  sweep: number;
  dihedral: number;
  thickness: number;
  yBase: number;
  spanSteps?: number;
  ring?: number;
}

/** Lofted aerofoil surface (wings, stabilisers). side: +1 right, -1 left. */
function buildWingGeometry(opts: WingOpts): THREE.BufferGeometry {
  const { side, rootX, halfSpan, rootChord, tipChord, rootLeZ, sweep, dihedral, thickness, yBase } = opts;
  const spanSteps = opts.spanSteps ?? 10;
  const ring = opts.ring ?? 16;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= spanSteps; i++) {
    const t = i / spanSteps;
    const sx = rootX + (halfSpan - rootX) * t;
    const chord = rootChord + (tipChord - rootChord) * t;
    const leZ = rootLeZ - sweep * t;
    const y0 = yBase + dihedral * sx;
    for (let k = 0; k < ring; k++) {
      const a = (k / ring) * Math.PI * 2;
      const zL = -Math.cos(a) * 0.5 * chord;
      const camber = 0.018 * chord * Math.sin(Math.PI * clamp(0.15 + 0.7 * (1 - Math.cos(a)) * 0.5, 0, 1));
      const th = thickness * (1 - 0.25 * t);
      const yL = Math.sin(a) * th * chord * (0.5 + 0.28 * (1 - Math.cos(a)) * 0.5) + camber;
      pos.push(side * sx, y0 + yL, leZ + chord * 0.5 + zL);
    }
  }
  for (let i = 0; i < spanSteps; i++) {
    for (let k = 0; k < ring; k++) {
      const a = i * ring + k, b = i * ring + ((k + 1) % ring);
      const c = (i + 1) * ring + k, d = (i + 1) * ring + ((k + 1) % ring);
      if (side > 0) idx.push(a, c, b, b, c, d);
      else idx.push(a, b, c, b, d, c);
    }
  }
  for (const i of [0, spanSteps]) {
    const centerIndex = pos.length / 3;
    const t = i / spanSteps;
    const sx = rootX + (halfSpan - rootX) * t;
    const chord = rootChord + (tipChord - rootChord) * t;
    const leZ = rootLeZ - sweep * t;
    pos.push(side * sx, yBase + dihedral * sx, leZ + chord * 0.5);
    for (let k = 0; k < ring; k++) {
      const a = i * ring + k, b = i * ring + ((k + 1) % ring);
      if (i === 0) idx.push(centerIndex, b, a);
      else idx.push(centerIndex, a, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Build only a spanwise slice (t0..t1 of the original wing) — used for painted wingtips. */
function buildWingSlice(base: Omit<WingOpts, 'side'>, side: 1 | -1, t0: number, t1: number, thicknessBoost = 0.014): THREE.BufferGeometry {
  const span = base.halfSpan - base.rootX;
  const lc = (a: number, b: number, t: number) => a + (b - a) * t;
  return buildWingGeometry({
    side,
    rootX: base.rootX + span * t0,
    halfSpan: base.rootX + span * t1,
    rootChord: lc(base.rootChord, base.tipChord, t0),
    tipChord: lc(base.rootChord, base.tipChord, t1),
    rootLeZ: base.rootLeZ - base.sweep * t0,
    sweep: base.sweep * (t1 - t0),
    dihedral: base.dihedral,
    thickness: base.thickness * (1 - 0.25 * t0) + thicknessBoost,
    yBase: base.yBase,
    spanSteps: 3,
    ring: base.ring ?? 16,
  });
}

function addMesh(parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, cast = true, receive = false): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

function addStrut(parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, mat: THREE.Material): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r1, r0, len, 8, 1);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = true;
  parent.add(m);
  return m;
}

function finMesh(mat: THREE.Material, shape: THREE.Shape, depth = 0.085, bevel = 0.018): THREE.Mesh {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 10,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(Math.PI / 2);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  return m;
}

function bladeGeometry(radius: number, rootW = 0.055, maxW = 0.13): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-rootW, 0.08);
  s.bezierCurveTo(-maxW * 1.5, radius * 0.3, -maxW * 1.2, radius * 0.72, -maxW * 0.58, radius * 0.96);
  s.quadraticCurveTo(0, radius * 1.04, maxW * 0.58, radius * 0.96);
  s.bezierCurveTo(maxW * 1.2, radius * 0.72, maxW * 1.5, radius * 0.3, rootW, 0.08);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.034, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2, curveSegments: 6,
  });
  geo.translate(0, 0, -0.017);
  geo.rotateY(0.36);
  return geo;
}

function makePropDiscTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(26,32,40,0)');
  g.addColorStop(0.22, 'rgba(26,32,40,0.34)');
  g.addColorStop(0.78, 'rgba(34,42,52,0.22)');
  g.addColorStop(0.94, 'rgba(255,220,150,0.3)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// Materials & build context
// ============================================================================

interface MatSet {
  primary: THREE.MeshStandardMaterial;
  secondary: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  canopyTint: THREE.MeshPhysicalMaterial;
  window: THREE.MeshStandardMaterial;
  tire: THREE.MeshStandardMaterial;
  blade: THREE.MeshStandardMaterial;
  lamp: THREE.MeshBasicMaterial;
}

interface PropHandle {
  hub: THREE.Group;
  disc: THREE.Mesh;
  discMat: THREE.MeshBasicMaterial;
  radius: number;
  angle: number;
  speed: number;
}

interface VariantHandles {
  props: PropHandle[];
  aileronL: THREE.Group;
  aileronR: THREE.Group;
  elevator: THREE.Group;
  rudder: THREE.Group;
  wheels: THREE.Group[];
  navMats: THREE.MeshBasicMaterial[];
  navGlowMats: THREE.SpriteMaterial[];
  beaconMat: THREE.MeshBasicMaterial;
  beaconGlowMat: THREE.SpriteMaterial;
  landingGlowMat: THREE.SpriteMaterial;
}

interface BuildCtx {
  preset: AircraftPreset;
  exterior: THREE.Group;
  mats: MatSet;
  glowTex: THREE.Texture;
  propDiscTex: THREE.Texture;
  handles: VariantHandles;
  canopy: THREE.Group;
}

function createMats(preset: AircraftPreset): MatSet {
  return {
    primary: new THREE.MeshStandardMaterial({ color: preset.primary, roughness: 0.3, metalness: 0.32, envMapIntensity: 1.1 }),
    secondary: new THREE.MeshStandardMaterial({ color: preset.secondary, roughness: 0.34, metalness: 0.3 }),
    accent: new THREE.MeshStandardMaterial({ color: preset.accent, roughness: 0.3, metalness: 0.5 }),
    dark: new THREE.MeshStandardMaterial({ color: '#141a22', roughness: 0.55, metalness: 0.45 }),
    metal: new THREE.MeshStandardMaterial({ color: '#bcc5ce', roughness: 0.24, metalness: 0.94 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#98c4e4', roughness: 0.04, metalness: 0.08, transparent: true, opacity: 0.3,
      clearcoat: 1, clearcoatRoughness: 0.04, depthWrite: false, side: THREE.FrontSide,
    }),
    canopyTint: new THREE.MeshPhysicalMaterial({
      color: '#16232f', roughness: 0.04, metalness: 0.55, transparent: true, opacity: 0.78,
      clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false, side: THREE.FrontSide,
    }),
    window: new THREE.MeshStandardMaterial({ color: '#0b1621', roughness: 0.1, metalness: 0.78, emissive: new THREE.Color('#0d1c29'), emissiveIntensity: 0.3 }),
    tire: new THREE.MeshStandardMaterial({ color: '#121418', roughness: 0.92, metalness: 0 }),
    blade: new THREE.MeshStandardMaterial({ color: '#1a1f26', roughness: 0.42, metalness: 0.5 }),
    lamp: new THREE.MeshBasicMaterial({ color: '#fff0c9', fog: false }),
  };
}

function emptyHandles(mats: MatSet): VariantHandles {
  return {
    props: [],
    aileronL: new THREE.Group(),
    aileronR: new THREE.Group(),
    elevator: new THREE.Group(),
    rudder: new THREE.Group(),
    wheels: [],
    navMats: [],
    navGlowMats: [],
    beaconMat: new THREE.MeshBasicMaterial({ color: '#ff4a3a', fog: false }),
    beaconGlowMat: new THREE.SpriteMaterial({ map: null as unknown as THREE.Texture, color: '#ff5c45', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }),
    landingGlowMat: new THREE.SpriteMaterial({ map: null as unknown as THREE.Texture, color: '#ffe6b0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }),
  };
}

function makeProp(ctx: BuildCtx, hubPos: THREE.Vector3, opts: {
  blades: number; radius: number; spinnerRadius: number; spinnerLength: number; bladeMaxW?: number; spinnerMat?: THREE.Material;
}): PropHandle {
  const { mats } = ctx;
  const hub = new THREE.Group();
  hub.position.copy(hubPos);
  ctx.exterior.add(hub);
  const bladeGeo = bladeGeometry(opts.radius, opts.radius * 0.042, opts.bladeMaxW ?? opts.radius * 0.105);
  for (let k = 0; k < opts.blades; k++) {
    const blade = new THREE.Mesh(bladeGeo, mats.blade);
    blade.rotation.z = (k * Math.PI * 2) / opts.blades;
    blade.castShadow = true;
    hub.add(blade);
  }
  const hb = new THREE.Mesh(new THREE.CylinderGeometry(opts.spinnerRadius * 0.72, opts.spinnerRadius * 0.82, 0.2, 18), mats.metal);
  hb.rotation.x = Math.PI / 2;
  hb.position.z = 0.02;
  hub.add(hb);
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(opts.spinnerRadius, opts.spinnerLength, 28), opts.spinnerMat ?? mats.accent);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -opts.spinnerLength * 0.5 + 0.05;
  spinner.castShadow = true;
  hub.add(spinner);
  // polished tip
  const tip = new THREE.Mesh(new THREE.ConeGeometry(opts.spinnerRadius * 0.32, opts.spinnerLength * 0.24, 20), mats.primary);
  tip.rotation.x = -Math.PI / 2;
  tip.position.z = -opts.spinnerLength + 0.035;
  hub.add(tip);

  const discMat = new THREE.MeshBasicMaterial({
    map: ctx.propDiscTex, transparent: true, opacity: 0, depthWrite: false,
    side: THREE.DoubleSide, blending: THREE.NormalBlending, fog: false,
  });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(opts.radius * 1.02, 44), discMat);
  disc.position.copy(hubPos);
  disc.position.z -= 0.02;
  disc.renderOrder = 3;
  ctx.exterior.add(disc);
  const prop: PropHandle = { hub, disc, discMat, radius: opts.radius, angle: Math.random() * 6, speed: 0 };
  ctx.handles.props.push(prop);
  return prop;
}

function addNavLight(ctx: BuildCtx, pos: THREE.Vector3, color: string, glowColor: string, scale: number): void {
  const mat = new THREE.MeshBasicMaterial({ color, fog: false });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mat);
  bulb.position.copy(pos);
  ctx.exterior.add(bulb);
  const gm = new THREE.SpriteMaterial({ map: ctx.glowTex, color: glowColor, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const sp = new THREE.Sprite(gm);
  sp.position.copy(pos);
  sp.scale.set(scale, scale, 1);
  ctx.exterior.add(sp);
  ctx.handles.navMats.push(mat);
  ctx.handles.navGlowMats.push(gm);
}

function addBeacon(ctx: BuildCtx, pos: THREE.Vector3, scale = 1.25): void {
  const bm = ctx.handles.beaconMat;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), bm);
  bulb.position.copy(pos);
  ctx.exterior.add(bulb);
  const gm = ctx.handles.beaconGlowMat;
  gm.map = ctx.glowTex;
  const sp = new THREE.Sprite(gm);
  sp.position.copy(pos);
  sp.scale.set(scale, scale, 1);
  ctx.exterior.add(sp);
}

function addLandingLight(ctx: BuildCtx, pos: THREE.Vector3, scale = 1.4): void {
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), ctx.mats.lamp);
  bulb.position.copy(pos);
  ctx.exterior.add(bulb);
  const gm = ctx.handles.landingGlowMat;
  gm.map = ctx.glowTex;
  const sp = new THREE.Sprite(gm);
  sp.position.copy(pos).add(new THREE.Vector3(0, 0, -0.08));
  sp.scale.set(scale, scale, 1);
  ctx.exterior.add(sp);
}

function addWheel(ctx: BuildCtx, x: number, y: number, z: number, radius: number, width: number, pant?: { mat: THREE.Material; sx?: number; sy?: number; sz?: number; yOff?: number }): THREE.Group {
  const { mats } = ctx;
  if (pant) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.25, 16, 12), pant.mat);
    p.scale.set(pant.sx ?? 0.68, pant.sy ?? 0.78, pant.sz ?? 2.0);
    p.position.set(x, y + (pant.yOff ?? 0.02), z - 0.02);
    p.castShadow = true;
    ctx.exterior.add(p);
  }
  const wg = new THREE.Group();
  wg.position.set(x, y, z);
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20), mats.tire);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, width + 0.015, 14), mats.metal);
  rim.rotation.z = Math.PI / 2;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.2, radius * 0.2, width + 0.03, 10), mats.dark);
  cap.rotation.z = Math.PI / 2;
  wg.add(tire, rim, cap);
  ctx.exterior.add(wg);
  ctx.handles.wheels.push(wg);
  return wg;
}

function addSideWindow(ctx: BuildCtx, side: 1 | -1, x: number, y: number, z: number, len: number, h: number, frameMat: THREE.Material = ctx.mats.secondary): void {
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.035, h + 0.065, len + 0.065), frameMat);
  frame.position.set(side * x, y, z);
  ctx.exterior.add(frame);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, len), ctx.mats.window);
  glass.position.set(side * (x + 0.006), y, z);
  ctx.exterior.add(glass);
}

function addAileron(ctx: BuildCtx, base: Omit<WingOpts, 'side'>, side: 1 | -1, xIn: number, xOut: number, mat: THREE.Material): THREE.Group {
  const midX = (xIn + xOut) / 2;
  const span = base.halfSpan - base.rootX;
  const t = (midX - base.rootX) / span;
  const chord = base.rootChord + (base.tipChord - base.rootChord) * t;
  const leZ = base.rootLeZ - base.sweep * t;
  const y = base.yBase + base.dihedral * midX;
  const hingeZ = leZ + chord * 0.74;
  const g = new THREE.Group();
  g.position.set(side * midX, y + chord * base.thickness * 0.18, hingeZ);
  const aChord = chord * 0.245;
  const m = new THREE.Mesh(new THREE.BoxGeometry(xOut - xIn, 0.055, aChord), mat);
  m.position.set(0, 0, aChord * 0.5 + 0.01);
  m.castShadow = true;
  g.add(m);
  ctx.exterior.add(g);
  if (side > 0) ctx.handles.aileronR = g; else ctx.handles.aileronL = g;
  return g;
}

function addWing(
  ctx: BuildCtx,
  base: Omit<WingOpts, 'side'>,
  side: 1 | -1,
  opts: { tipMat?: THREE.Material; tipStart?: number; rootMat?: THREE.Material; tipExtra?: number; tipBoost?: number } = {},
): void {
  const { mats } = ctx;
  if (opts.tipMat && opts.tipStart !== undefined) {
    // root section + painted tip section
    const span = base.halfSpan - base.rootX;
    const lc = (a: number, b: number, t: number) => a + (b - a) * t;
    const tStart = opts.tipStart;
    const rootPart = buildWingGeometry({
      ...base, side,
      halfSpan: base.rootX + span * tStart,
      tipChord: lc(base.rootChord, base.tipChord, tStart),
      sweep: base.sweep * tStart,
    });
    addMesh(ctx.exterior, rootPart, opts.rootMat ?? mats.primary);
    const tipPart = buildWingSlice(base, side, tStart, 1, opts.tipBoost ?? 0.014);
    addMesh(ctx.exterior, tipPart, opts.tipMat);
  } else {
    addMesh(ctx.exterior, buildWingGeometry({ ...base, side }), opts.rootMat ?? mats.primary);
  }
  void opts.tipExtra;
}

function addElevator(ctx: BuildCtx, base: Omit<WingOpts, 'side'>, sides: Array<1 | -1>, xIn: number, xOut: number, mat: THREE.Material, hingeFrac = 0.74): THREE.Group {
  const midX = (xIn + xOut) / 2;
  const span = base.halfSpan - base.rootX;
  const t = (midX - base.rootX) / span;
  const chord = base.rootChord + (base.tipChord - base.rootChord) * t;
  const leZ = base.rootLeZ - base.sweep * t;
  const y = base.yBase + base.dihedral * midX;
  const hingeZ = leZ + chord * hingeFrac;
  const g = new THREE.Group();
  g.position.set(0, y + chord * base.thickness * 0.15, hingeZ);
  const aChord = chord * (1 - hingeFrac);
  for (const side of sides) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(xOut - xIn, 0.05, aChord), mat);
    m.position.set(side * midX, 0, aChord * 0.5 + 0.012);
    m.castShadow = true;
    g.add(m);
  }
  ctx.exterior.add(g);
  ctx.handles.elevator = g;
  return g;
}

// ============================================================================
// LARK — high-wing classic touring aircraft (single nose engine, wing struts)
// ============================================================================

function buildLark(ctx: BuildCtx): THREE.Vector3 {
  const E = ctx.exterior;
  const M = ctx.mats;

  // Fuselage — tall, friendly cabin with a rounded nose
  addMesh(E, buildLoftGeometry([
    { z: -3.98, w: 0.34, h: 0.36, y: 0.02 },
    { z: -3.72, w: 0.56, h: 0.6, y: 0.05 },
    { z: -3.2, w: 0.64, h: 0.72, y: 0.1 },
    { z: -2.45, w: 0.68, h: 0.82, y: 0.15 },
    { z: -1.68, w: 0.69, h: 0.88, y: 0.2 },
    { z: -0.86, w: 0.7, h: 0.9, y: 0.23 },
    { z: -0.05, w: 0.65, h: 0.82, y: 0.25 },
    { z: 0.9, w: 0.47, h: 0.57, y: 0.31 },
    { z: 1.98, w: 0.29, h: 0.35, y: 0.37 },
    { z: 3.05, w: 0.14, h: 0.18, y: 0.43 },
    { z: 3.85, w: 0.03, h: 0.05, y: 0.47 },
  ], 26, 2.3), M.primary);

  // Painted cowling + accent ring
  addMesh(E, buildLoftGeometry([
    { z: -4.03, w: 0.39, h: 0.41, y: 0.02 },
    { z: -3.79, w: 0.59, h: 0.635, y: 0.05 },
    { z: -3.22, w: 0.67, h: 0.75, y: 0.1 },
    { z: -2.82, w: 0.685, h: 0.765, y: 0.13 },
  ], 26, 2.3), M.secondary);
  const ringGeo = new THREE.TorusGeometry(0.69, 0.034, 8, 34);
  ringGeo.scale(1, 1.11, 1);
  const ring = new THREE.Mesh(ringGeo, M.accent);
  ring.position.set(0, 0.15, -2.84);
  E.add(ring);

  // Cheat line around rear fuselage
  for (const [z, w, h, y, mat] of [
    [1.05, 0.44, 0.55, 0.32, M.secondary],
    [1.2, 0.41, 0.52, 0.33, M.accent],
  ] as Array<[number, number, number, number, THREE.Material]>) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.075, 26, 1, true), mat);
    band.rotation.x = Math.PI / 2;
    band.scale.set(w, h, 1);
    band.position.set(0, y, z);
    E.add(band);
  }

  // Single nose propeller (classic two-blade)
  makeProp(ctx, new THREE.Vector3(0, 0.02, -4.08), { blades: 2, radius: 1.28, spinnerRadius: 0.27, spinnerLength: 0.56, spinnerMat: M.accent, bladeMaxW: 0.13 });

  // Intake + exhausts + cowl gills
  const intake = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), M.dark);
  intake.scale.set(1.15, 0.5, 1.7);
  intake.position.set(0, -0.5, -3.42);
  E.add(intake);
  for (const side of [-1, 1]) {
    const ex = addStrut(E, new THREE.Vector3(side * 0.52, -0.24, -3.0), new THREE.Vector3(side * 0.56, -0.38, -2.6), 0.06, 0.07, M.dark);
    ex.castShadow = false;
    addStrut(E, new THREE.Vector3(side * 0.56, -0.38, -2.62), new THREE.Vector3(side * 0.57, -0.4, -2.54), 0.078, 0.078, M.metal);
    for (let i = 0; i < 3; i++) {
      const gill = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.045), M.dark);
      gill.position.set(side * 0.678, 0.14, -3.34 + i * 0.11);
      gill.rotation.z = side * 0.1;
      E.add(gill);
    }
  }

  // Cabin glazing: sloped windscreen + door windows
  ctx.canopy = new THREE.Group();
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 16), M.glass);
  bubble.scale.set(0.6, 0.36, 1.02);
  bubble.position.set(0, 0.8, -0.66);
  bubble.renderOrder = 2;
  ctx.canopy.add(bubble);
  for (const z of [-1.55, -0.86, -0.05]) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1, 0.032, 6, 24, Math.PI), M.primary);
    arch.scale.set(0.602, 0.362, 1);
    arch.position.set(0, 0.8, z);
    ctx.canopy.add(arch);
  }
  for (const side of [-1, 1]) {
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 2.0), M.primary);
    sill.position.set(side * 0.6, 0.8, -0.66);
    ctx.canopy.add(sill);
  }
  E.add(ctx.canopy);
  addSideWindow(ctx, 1, 0.68, 0.84, -1.02, 0.86, 0.42, M.primary);
  addSideWindow(ctx, -1, 0.68, 0.84, -1.02, 0.86, 0.42, M.primary);
  addSideWindow(ctx, 1, 0.63, 0.82, 0.02, 0.5, 0.36, M.primary);
  addSideWindow(ctx, -1, 0.63, 0.82, 0.02, 0.5, 0.36, M.primary);

  // High wing on the cabin roof, with struts and painted wingtips
  const wing: Omit<WingOpts, 'side'> = {
    rootX: 0.56, halfSpan: 5.62, rootChord: 1.82, tipChord: 1.02, rootLeZ: -1.56,
    sweep: 0.14, dihedral: 0.048, thickness: 0.14, yBase: 1.15, spanSteps: 12, ring: 18,
  };
  for (const side of [1, -1] as const) {
    addWing(ctx, wing, side, { tipMat: M.secondary, tipStart: 0.865 });
    // gold pin-stripe just inboard of the wingtip paint
    addWing(ctx, { ...wing, rootX: wing.rootX + (wing.halfSpan - wing.rootX) * 0.828 }, side, { rootMat: M.accent });
    // Actually draw a narrow accent band between white and navy: overlay slice
    // (the slice above starts at 0.828 and runs to the tip — overlay a second navy slice from 0.872)
    addWing(ctx, wing, side, { tipMat: M.secondary, tipStart: 0.872, tipBoost: 0.02 });

    // Wing struts
    const rootPt = new THREE.Vector3(side * 0.64, 0.18, -0.72);
    const wingPt = new THREE.Vector3(side * 3.18, 1.15 + 0.048 * 3.18 - 0.12, -1.28);
    addStrut(E, rootPt, wingPt, 0.055, 0.04, M.metal);
    const fairing = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), M.primary);
    fairing.scale.set(0.8, 0.5, 2.4);
    fairing.position.copy(wingPt).add(new THREE.Vector3(0, 0.02, -0.1));
    E.add(fairing);

    // Wingtip fairing
    const tipX = side * 5.64;
    const tipY = 1.15 + 0.048 * 5.62;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), M.secondary);
    tip.scale.set(1.75, 0.42, 2.3);
    tip.position.set(tipX, tipY + 0.02, -0.98);
    E.add(tip);

    // Wing-root fairing
    const rootFair = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 10), M.primary);
    rootFair.scale.set(1.3, 0.36, 2.2);
    rootFair.position.set(side * 0.68, 1.08, -0.62);
    E.add(rootFair);

    addNavLight(ctx, new THREE.Vector3(side * 5.72, tipY + 0.05, -1.24), side < 0 ? '#ff3b3b' : '#47ff88', side < 0 ? '#ff4a4a' : '#54ff92', 1.05);

    addAileron(ctx, wing, side, 3.5, 5.05, M.primary);
  }
  // roof antenna + pitot on left wing
  addStrut(E, new THREE.Vector3(0, 1.46, 0.5), new THREE.Vector3(0, 1.95, 0.66), 0.022, 0.012, M.dark).castShadow = false;
  addStrut(E, new THREE.Vector3(-3.9, 1.25, -1.52), new THREE.Vector3(-3.9, 1.25, -2.1), 0.018, 0.014, M.metal).castShadow = false;

  // Tailplane
  const stab: Omit<WingOpts, 'side'> = {
    rootX: 0.05, halfSpan: 1.98, rootChord: 1.0, tipChord: 0.54, rootLeZ: 3.16,
    sweep: 0.2, dihedral: 0.025, thickness: 0.105, yBase: 0.47, spanSteps: 5, ring: 12,
  };
  for (const side of [1, -1] as const) {
    addWing(ctx, stab, side, { tipMat: M.secondary, tipStart: 0.82 });
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), M.secondary);
    tip.scale.set(1.5, 0.42, 2.1);
    tip.position.set(side * 1.98, 0.47 + 0.025 * 1.98 + 0.02, 3.56);
    E.add(tip);
  }
  addElevator(ctx, stab, [1, -1], 0.24, 1.92, M.secondary);

  // Swept, rounded fin in navy with a gold cap
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-1.38, 0);
  finShape.quadraticCurveTo(-1.24, 0.5, -1.02, 1.2);
  finShape.quadraticCurveTo(-0.84, 1.7, -0.44, 1.82);
  finShape.quadraticCurveTo(-0.12, 1.08, 0.02, 0.24);
  finShape.closePath();
  const fin = finMesh(M.secondary, finShape, 0.09, 0.018);
  fin.position.set(0, 0.5, 3.28);
  E.add(fin);
  // gold fin flash & ivory leading stripe
  const flashShape = new THREE.Shape();
  flashShape.moveTo(-0.72, 1.34);
  flashShape.quadraticCurveTo(-0.84, 1.6, -0.72, 1.64);
  flashShape.quadraticCurveTo(-0.42, 1.69, -0.34, 1.55);
  flashShape.quadraticCurveTo(-0.42, 1.38, -0.58, 1.3);
  flashShape.closePath();
  const flash = finMesh(M.accent, flashShape, 0.12, 0.012);
  flash.position.copy(fin.position);
  E.add(flash);
  const fillet = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.16, 0.95), M.secondary);
  fillet.position.set(0, 0.64, 2.86);
  fillet.rotation.x = 0.3;
  E.add(fillet);

  // Rudder
  ctx.handles.rudder.position.set(0, 0.55, 4.0);
  const rud = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.32, 0.4), M.accent);
  rud.position.set(0, 0.72, 0.16);
  rud.rotation.x = 0.26;
  rud.castShadow = true;
  ctx.handles.rudder.add(rud);
  E.add(ctx.handles.rudder);
  addBeacon(ctx, new THREE.Vector3(0, 2.33, 3.86), 1.2);

  // Fixed tricycle gear with wheel pants
  for (const side of [-1, 1]) {
    addStrut(E, new THREE.Vector3(side * 0.56, -0.16, -0.05), new THREE.Vector3(side * 1.08, -0.86, 0.08), 0.06, 0.055, M.metal);
    addWheel(ctx, side * 1.08, -1.02, 0.08, 0.3, 0.2, { mat: M.secondary, sx: 0.68, sy: 0.74, sz: 1.95 });
  }
  addStrut(E, new THREE.Vector3(0, -0.38, -2.86), new THREE.Vector3(0, -0.9, -2.94), 0.058, 0.052, M.metal);
  addWheel(ctx, 0, -1.06, -2.94, 0.26, 0.16, { mat: M.secondary, sx: 0.64, sy: 0.72, sz: 1.9 });
  addLandingLight(ctx, new THREE.Vector3(0, -0.6, -3.07), 1.25);

  return new THREE.Vector3(0, 1.38, -0.86);
}

// ============================================================================
// ZEPHYR — low-wing aerobatic speedster (bubble canopy, 3-blade prop, winglets)
// ============================================================================

function buildZephyr(ctx: BuildCtx): THREE.Vector3 {
  const E = ctx.exterior;
  const M = ctx.mats;

  // Long, slim racing fuselage
  addMesh(E, buildLoftGeometry([
    { z: -4.38, w: 0.2, h: 0.22, y: 0.0 },
    { z: -4.08, w: 0.4, h: 0.44, y: 0.02 },
    { z: -3.5, w: 0.55, h: 0.62, y: 0.08 },
    { z: -2.6, w: 0.6, h: 0.71, y: 0.13 },
    { z: -1.5, w: 0.58, h: 0.72, y: 0.16 },
    { z: -0.4, w: 0.53, h: 0.66, y: 0.18 },
    { z: 0.8, w: 0.38, h: 0.47, y: 0.24 },
    { z: 2.05, w: 0.22, h: 0.27, y: 0.32 },
    { z: 3.35, w: 0.1, h: 0.12, y: 0.4 },
    { z: 4.15, w: 0.026, h: 0.03, y: 0.44 },
  ], 26, 2.15), M.primary);

  // Contrasting ivory cowling with gold trim ring
  addMesh(E, buildLoftGeometry([
    { z: -4.42, w: 0.25, h: 0.27, y: 0.0 },
    { z: -4.1, w: 0.45, h: 0.5, y: 0.025 },
    { z: -3.5, w: 0.59, h: 0.66, y: 0.08 },
    { z: -2.95, w: 0.61, h: 0.69, y: 0.11 },
  ], 26, 2.15), M.secondary);
  const ringGeo = new THREE.TorusGeometry(0.605, 0.03, 8, 34);
  ringGeo.scale(1, 1.14, 1);
  const ring = new THREE.Mesh(ringGeo, M.accent);
  ring.position.set(0, 0.115, -2.96);
  E.add(ring);

  // Big spinner + three-blade prop
  makeProp(ctx, new THREE.Vector3(0, 0.02, -4.46), { blades: 3, radius: 1.46, spinnerRadius: 0.3, spinnerLength: 0.82, spinnerMat: M.accent, bladeMaxW: 0.145 });

  // Cheek scoops / exhaust stack
  for (const side of [-1, 1]) {
    const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), M.dark);
    scoop.scale.set(0.6, 0.85, 2.1);
    scoop.position.set(side * 0.48, -0.36, -3.02);
    E.add(scoop);
    for (let i = 0; i < 4; i++) {
      const pipe = addStrut(E, new THREE.Vector3(side * 0.56, -0.12, -2.95 + i * 0.12), new THREE.Vector3(side * 0.64, -0.16, -2.72 + i * 0.12), 0.045, 0.045, M.metal);
      pipe.castShadow = false;
    }
  }

  // Fastback fairing behind the bubble canopy
  const fairing = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 12), M.primary);
  fairing.scale.set(0.36, 0.3, 1.15);
  fairing.position.set(0, 0.86, 0.12);
  E.add(fairing);

  // Tinted teardrop bubble canopy
  ctx.canopy = new THREE.Group();
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 20), M.canopyTint);
  bubble.scale.set(0.47, 0.46, 1.42);
  bubble.position.set(0, 0.63, -0.96);
  bubble.renderOrder = 2;
  ctx.canopy.add(bubble);
  for (const z of [-1.86, -0.72, 0.34]) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1, 0.028, 6, 26, Math.PI), M.primary);
    arch.scale.set(0.475, 0.465, 1);
    arch.position.set(0, 0.63, z);
    ctx.canopy.add(arch);
  }
  for (const side of [-1, 1]) {
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.05, 2.72), M.primary);
    sill.position.set(side * 0.475, 0.63, -0.9);
    ctx.canopy.add(sill);
  }
  // windscreen bow
  const bow = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 20, Math.PI * 0.72), M.accent);
  bow.scale.set(0.44, 0.44, 1);
  bow.position.set(0, 0.63, -1.7);
  bow.rotation.x = -0.28;
  ctx.canopy.add(bow);
  E.add(ctx.canopy);

  // Low wing with ivory tips and canted winglets
  const wing: Omit<WingOpts, 'side'> = {
    rootX: 0.4, halfSpan: 4.62, rootChord: 1.68, tipChord: 0.76, rootLeZ: -1.0,
    sweep: 0.44, dihedral: 0.085, thickness: 0.12, yBase: -0.1, spanSteps: 12, ring: 16,
  };
  for (const side of [1, -1] as const) {
    addWing(ctx, wing, side, { tipMat: M.secondary, tipStart: 0.84 });
    // gold pinstripe just inboard of the ivory tip
    addWing(ctx, { ...wing, rootX: wing.rootX + (wing.halfSpan - wing.rootX) * 0.812 }, side, { rootMat: M.accent });
    addWing(ctx, wing, side, { tipMat: M.secondary, tipStart: 0.836, tipBoost: 0.02 });

    // Canted winglet
    const tipX = side * 4.6;
    const tipY = wing.yBase + wing.dihedral * 4.6;
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.52), M.secondary);
    wl.position.set(tipX + side * 0.08, tipY + 0.2, -0.02);
    wl.rotation.z = side * -0.38;
    wl.castShadow = true;
    E.add(wl);
    const wlTip = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.14, 0.4), M.accent);
    wlTip.position.set(tipX + side * 0.23, tipY + 0.47, 0.0);
    wlTip.rotation.z = side * -0.38;
    E.add(wlTip);

    // Wing root fairing
    const rf = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), M.primary);
    rf.scale.set(1.35, 0.55, 2.5);
    rf.position.set(side * 0.45, -0.1, -0.24);
    E.add(rf);

    // Tip nav light
    addNavLight(ctx, new THREE.Vector3(tipX + side * 0.05, tipY + 0.02, -0.28), side < 0 ? '#ff3b3b' : '#47ff88', side < 0 ? '#ff4a4a' : '#54ff92', 0.95);

    // Inboard flap hint
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.045, 0.24), M.primary);
    flap.position.set(side * 1.1, -0.1 + 0.085 * 1.1 + 0.045, 0.28);
    E.add(flap);

    addAileron(ctx, wing, side, 2.75, 4.18, M.primary);
  }
  // tailwheel-style small tail skid antenna + pitot
  addStrut(E, new THREE.Vector3(-3.95, 0.06, -0.62), new THREE.Vector3(-3.95, 0.06, -1.2), 0.018, 0.013, M.metal).castShadow = false;
  addStrut(E, new THREE.Vector3(0, 0.98, 0.95), new THREE.Vector3(0, 1.42, 1.12), 0.02, 0.011, M.dark).castShadow = false;

  // Tailplane — swept, ivory tips
  const stab: Omit<WingOpts, 'side'> = {
    rootX: 0.05, halfSpan: 1.68, rootChord: 0.86, tipChord: 0.44, rootLeZ: 3.38,
    sweep: 0.26, dihedral: 0.02, thickness: 0.1, yBase: 0.43, spanSteps: 5, ring: 12,
  };
  for (const side of [1, -1] as const) {
    addWing(ctx, stab, side, { tipMat: M.secondary, tipStart: 0.8 });
  }
  addElevator(ctx, stab, [1, -1], 0.22, 1.62, M.primary);

  // Tall swept racer fin
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-1.44, 0);
  finShape.quadraticCurveTo(-1.36, 0.62, -1.12, 1.34);
  finShape.quadraticCurveTo(-0.98, 1.84, -0.52, 1.94);
  finShape.quadraticCurveTo(-0.2, 1.24, -0.06, 0.48);
  finShape.quadraticCurveTo(-0.08, 0.2, 0, 0);
  finShape.closePath();
  const fin = finMesh(M.primary, finShape, 0.085, 0.018);
  fin.position.set(0, 0.49, 3.22);
  E.add(fin);
  // ivory fin tip + gold band
  const tipShape = new THREE.Shape();
  tipShape.moveTo(-0.96, 1.68);
  tipShape.quadraticCurveTo(-0.86, 1.88, -0.52, 1.95);
  tipShape.quadraticCurveTo(-0.42, 1.8, -0.4, 1.62);
  tipShape.quadraticCurveTo(-0.7, 1.6, -0.96, 1.68);
  tipShape.closePath();
  const finTip = finMesh(M.secondary, tipShape, 0.12, 0.012);
  finTip.position.copy(fin.position);
  E.add(finTip);
  const finBand = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.14, 1.05), M.accent);
  finBand.position.set(0, 1.72, 4.08);
  finBand.rotation.x = -0.1;
  E.add(finBand);
  const fillet = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 1.1), M.primary);
  fillet.position.set(0, 0.64, 2.86);
  fillet.rotation.x = 0.42;
  E.add(fillet);

  // Rudder — ivory with gold trim
  ctx.handles.rudder.position.set(0, 0.53, 4.14);
  const rud = new THREE.Mesh(new THREE.BoxGeometry(0.068, 1.5, 0.42), M.secondary);
  rud.position.set(0, 0.76, 0.18);
  rud.rotation.x = 0.26;
  rud.castShadow = true;
  ctx.handles.rudder.add(rud);
  const rudTrim = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.2, 0.43), M.accent);
  rudTrim.position.set(0, -0.26, 0.12);
  rudTrim.rotation.x = 0.26;
  ctx.handles.rudder.add(rudTrim);
  E.add(ctx.handles.rudder);
  addBeacon(ctx, new THREE.Vector3(0, 2.45, 4.02), 1.15);

  // Sleek tricycle gear with small ivory fairings
  for (const side of [-1, 1]) {
    addStrut(E, new THREE.Vector3(side * 1.14, -0.34, -0.12), new THREE.Vector3(side * 1.38, -0.86, 0.2), 0.055, 0.05, M.metal);
    addWheel(ctx, side * 1.38, -1.04, 0.2, 0.28, 0.18, { mat: M.secondary, sx: 0.64, sy: 0.7, sz: 1.75 });
  }
  addStrut(E, new THREE.Vector3(0, -0.42, -3.15), new THREE.Vector3(0, -0.92, -3.2), 0.05, 0.046, M.metal);
  addWheel(ctx, 0, -1.1, -3.2, 0.22, 0.14, { mat: M.secondary, sx: 0.62, sy: 0.7, sz: 1.7 });
  addLandingLight(ctx, new THREE.Vector3(0, -0.62, -3.34), 1.15);

  return new THREE.Vector3(0, 0.99, -0.98);
}

// ============================================================================
// ATLAS — twin-engine high-wing long-range cruiser (twin props + tip tanks)
// ============================================================================

function buildAtlas(ctx: BuildCtx): THREE.Vector3 {
  const E = ctx.exterior;
  const M = ctx.mats;

  // Wide, stately fuselage in ivory
  addMesh(E, buildLoftGeometry([
    { z: -4.75, w: 0.48, h: 0.5, y: 0.02 },
    { z: -4.42, w: 0.78, h: 0.84, y: 0.05 },
    { z: -3.65, w: 0.9, h: 0.98, y: 0.12 },
    { z: -2.45, w: 0.96, h: 1.04, y: 0.18 },
    { z: -1.0, w: 0.96, h: 1.05, y: 0.22 },
    { z: 0.45, w: 0.87, h: 0.95, y: 0.26 },
    { z: 1.9, w: 0.55, h: 0.64, y: 0.34 },
  ], 28, 2.35), M.primary);
  // Pine-green tail cone, meeting the ivory body at a brass ring
  addMesh(E, buildLoftGeometry([
    { z: 1.72, w: 0.6, h: 0.7, y: 0.32 },
    { z: 2.1, w: 0.5, h: 0.58, y: 0.36 },
    { z: 3.15, w: 0.26, h: 0.32, y: 0.44 },
    { z: 4.2, w: 0.09, h: 0.12, y: 0.5 },
    { z: 4.65, w: 0.025, h: 0.035, y: 0.52 },
  ], 24, 2.2), M.secondary);
  const seam = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.045, 8, 32), M.accent);
  seam.geometry.scale(1, 1.14, 1);
  seam.position.set(0, 0.32, 1.78);
  E.add(seam);
  // Brass nose cap seam
  const noseRing = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.032, 8, 32), M.accent);
  noseRing.geometry.scale(1, 1.07, 1);
  noseRing.geometry.rotateX(Math.PI / 2);
  noseRing.position.set(0, 0.1, -3.98);
  E.add(noseRing);

  // Cockpit glazing (wraps the nose)
  ctx.canopy = new THREE.Group();
  const ws = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), M.glass);
  ws.scale.set(0.78, 0.5, 1.3);
  ws.position.set(0, 0.62, -2.86);
  ws.renderOrder = 2;
  ctx.canopy.add(ws);
  for (const z of [-3.62, -3.02, -2.36]) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 6, 26, Math.PI), M.primary);
    arch.scale.set(0.786, 0.506, 1);
    arch.position.set(0, 0.62, z);
    ctx.canopy.add(arch);
  }
  const keel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 1.55), M.primary);
  keel.position.set(0, 0.62, -2.86);
  E.add(ctx.canopy);
  void keel;

  // Cabin windows (two rows of dark glazing with thin pine frames)
  const winZ = [-1.82, -1.06, -0.3, 0.46];
  for (const z of winZ) {
    for (const side of [1, -1] as const) {
      const x = z > 0 ? 0.9 : 0.96;
      addSideWindow(ctx, side, x, 0.4, z, 0.56, 0.36, M.secondary);
    }
  }
  // Cabin door outline (port side)
  for (const side of [1, -1] as const) {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.9, 0.9), M.secondary);
    door.scale.set(1, 1, 1);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 1.08), M.secondary);
    frameTop.position.set(side * 0.9, 0.84, -1.44);
    E.add(frameTop);
    const frameFwd = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.92, 0.03), M.secondary);
    frameFwd.position.set(side * 0.9, 0.4, -1.98);
    E.add(frameFwd);
    const frameAft = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.92, 0.03), M.secondary);
    frameAft.position.set(side * 0.9, 0.4, -0.9);
    E.add(frameAft);
    void door;
  }

  // High wing with long span
  const wing: Omit<WingOpts, 'side'> = {
    rootX: 0.78, halfSpan: 6.95, rootChord: 2.12, tipChord: 1.06, rootLeZ: -1.86,
    sweep: 0.24, dihedral: 0.035, thickness: 0.135, yBase: 1.24, spanSteps: 14, ring: 18,
  };
  for (const side of [1, -1] as const) {
    addWing(ctx, wing, side, { tipMat: M.secondary, tipStart: 0.9 });
    // Wing-root fairing
    const rf = new THREE.Mesh(new THREE.SphereGeometry(0.56, 16, 10), M.primary);
    rf.scale.set(1.3, 0.34, 2.2);
    rf.position.set(side * 0.92, 1.16, -0.78);
    E.add(rf);
    addAileron(ctx, wing, side, 4.35, 6.15, M.primary);

    // Engine nacelle lofted along the wing, pine green
    const nac = buildLoftGeometry([
      { z: -1.34, w: 0.19, h: 0.2, y: 0.02 },
      { z: -1.08, w: 0.34, h: 0.36, y: 0.03 },
      { z: -0.52, w: 0.42, h: 0.46, y: 0.04 },
      { z: 0.1, w: 0.4, h: 0.46, y: 0.0 },
      { z: 0.85, w: 0.27, h: 0.34, y: -0.03 },
      { z: 1.65, w: 0.1, h: 0.15, y: -0.05 },
      { z: 2.15, w: 0.025, h: 0.035, y: -0.05 },
    ], 20, 2.2);
    const nacMesh = addMesh(E, nac, M.secondary);
    nacMesh.position.set(side * 2.42, 1.24 + 0.035 * 2.42, 0);

    // Brass cowl ring + twin engine propeller
    const cowlRing = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.035, 8, 26), M.accent);
    cowlRing.position.set(side * 2.42, 1.24 + 0.035 * 2.42 + 0.03, -3.16);
    E.add(cowlRing);
    makeProp(ctx, new THREE.Vector3(side * 2.42, 1.24 + 0.035 * 2.42 + 0.03, -3.22), {
      blades: 3, radius: 1.32, spinnerRadius: 0.25, spinnerLength: 0.54, spinnerMat: M.accent, bladeMaxW: 0.125,
    });
    // Exhaust stubs
    for (let i = 0; i < 2; i++) {
      addStrut(E, new THREE.Vector3(side * (2.42 + 0.36), 1.2, -2.55 + i * 0.32), new THREE.Vector3(side * (2.42 + 0.42), 1.14, -2.33 + i * 0.32), 0.05, 0.05, M.dark).castShadow = false;
    }

    // Wingtip fuel tanks — polished aluminium with pine band and brass nose
    const tx = side * 6.98;
    const ty = 1.24 + 0.035 * 6.95 + 0.04;
    const tank = addMesh(E, new THREE.CapsuleGeometry(0.23, 2.0, 8, 18), M.metal);
    tank.rotation.x = Math.PI / 2;
    tank.position.set(tx, ty, 0.12);
    const tankBand = addMesh(E, new THREE.CylinderGeometry(0.245, 0.245, 0.28, 20), M.secondary);
    tankBand.rotation.x = Math.PI / 2;
    tankBand.position.set(tx, ty, -0.05);
    const tankNose = addMesh(E, new THREE.ConeGeometry(0.228, 0.42, 20), M.accent);
    tankNose.rotation.x = -Math.PI / 2;
    tankNose.position.set(tx, ty, -1.21);
    // tip-tank strut
    addStrut(E, new THREE.Vector3(side * 6.56, ty - 0.06, 0.05), new THREE.Vector3(side * 6.95, ty - 0.06, 0.05), 0.055, 0.05, M.metal);
    addNavLight(ctx, new THREE.Vector3(tx, ty, -1.43), side < 0 ? '#ff3b3b' : '#47ff88', side < 0 ? '#ff4a4a' : '#54ff92', 1.05);

    // Roof antennas
    addStrut(E, new THREE.Vector3(side * 0.36, 1.34, 1.05), new THREE.Vector3(side * 0.36, 1.85, 1.26), 0.022, 0.012, M.dark).castShadow = false;
  }
  addStrut(E, new THREE.Vector3(-4.6, 0.0, -1.6), new THREE.Vector3(-4.6, 0.0, -2.25), 0.02, 0.015, M.metal).castShadow = false;

  // Tailplane with pine tips
  const stab: Omit<WingOpts, 'side'> = {
    rootX: 0.06, halfSpan: 2.72, rootChord: 1.18, tipChord: 0.62, rootLeZ: 3.42,
    sweep: 0.32, dihedral: 0.025, thickness: 0.11, yBase: 0.56, spanSteps: 6, ring: 12,
  };
  for (const side of [1, -1] as const) {
    addWing(ctx, stab, side, { tipMat: M.secondary, tipStart: 0.82 });
  }
  addElevator(ctx, stab, [1, -1], 0.28, 2.64, M.primary);

  // Tall squared-off fin in pine green with brass flash
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-1.5, 0);
  finShape.quadraticCurveTo(-1.42, 0.94, -1.22, 1.76);
  finShape.lineTo(-1.17, 2.12);
  finShape.quadraticCurveTo(-0.78, 2.2, -0.34, 2.16);
  finShape.quadraticCurveTo(-0.14, 1.2, 0.02, 0.3);
  finShape.closePath();
  const fin = finMesh(M.secondary, finShape, 0.1, 0.02);
  fin.position.set(0, 0.52, 3.22);
  E.add(fin);
  // Brass horizontal flash
  const flash = finMesh(M.accent, (() => {
    const s = new THREE.Shape();
    s.moveTo(-1.26, 1.34);
    s.lineTo(-1.22, 1.58);
    s.lineTo(-0.32, 1.56);
    s.lineTo(-0.27, 1.32);
    s.closePath();
    return s;
  })(), 0.13, 0.012);
  flash.position.copy(fin.position);
  E.add(flash);
  const fillet = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 1.1), M.secondary);
  fillet.position.set(0, 0.74, 2.92);
  fillet.rotation.x = 0.3;
  E.add(fillet);

  // Rudder
  ctx.handles.rudder.position.set(0, 0.56, 4.12);
  const rud = new THREE.Mesh(new THREE.BoxGeometry(0.082, 1.72, 0.46), M.secondary);
  rud.position.set(0, 0.88, 0.2);
  rud.rotation.x = 0.24;
  rud.castShadow = true;
  ctx.handles.rudder.add(rud);
  const rudTrim = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.16, 0.47), M.accent);
  rudTrim.position.set(0, -0.02, 0.12);
  rudTrim.rotation.x = 0.24;
  ctx.handles.rudder.add(rudTrim);
  E.add(ctx.handles.rudder);
  addBeacon(ctx, new THREE.Vector3(0, 2.74, 4.02), 1.35);

  // Heavy tricycle gear, mains under the nacelles
  for (const side of [-1, 1]) {
    addStrut(E, new THREE.Vector3(side * 2.42, 0.6, 0.42), new THREE.Vector3(side * 2.46, -0.84, 0.46), 0.075, 0.065, M.metal);
    addWheel(ctx, side * 2.46, -0.98, 0.46, 0.34, 0.26, { mat: M.secondary, sx: 0.68, sy: 0.72, sz: 1.7 });
  }
  addStrut(E, new THREE.Vector3(0, -0.34, -3.72), new THREE.Vector3(0, -0.88, -3.8), 0.07, 0.06, M.metal);
  addWheel(ctx, 0, -1.07, -3.8, 0.25, 0.18, { mat: M.secondary, sx: 0.66, sy: 0.72, sz: 1.6 });
  addLandingLight(ctx, new THREE.Vector3(0, -0.6, -4.32), 1.3);

  return new THREE.Vector3(0, 1.12, -2.32);
}

// ============================================================================
// Cockpit interior
// ============================================================================

function buildInterior(
  interior: THREE.Group, eye: THREE.Vector3, panelZ: number, width: number, panelTex: THREE.Texture, accent: string,
): void {
  const frame = new THREE.MeshStandardMaterial({ color: '#1f2630', roughness: 0.78, metalness: 0.15, emissive: new THREE.Color('#141a22'), emissiveIntensity: 0.45 });
  const soft = new THREE.MeshStandardMaterial({ color: '#343a43', roughness: 0.92, metalness: 0.02, emissive: new THREE.Color('#1c2026'), emissiveIntensity: 0.3 });
  const ey = eye.y;
  const panelBack = new THREE.Mesh(new THREE.BoxGeometry(1.04 * width, 0.46, 0.075), frame);
  panelBack.position.set(0, ey - 0.27, panelZ);
  panelBack.rotation.x = -0.1;
  interior.add(panelBack);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.98 * width, 0.37 * width), new THREE.MeshBasicMaterial({ map: panelTex, toneMapped: false }));
  screen.position.set(0, ey - 0.255, panelZ + 0.045);
  screen.rotation.x = -0.1;
  interior.add(screen);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.08 * width, 0.035, 0.34), frame);
  hood.position.set(0, ey - 0.035, panelZ - 0.02);
  hood.rotation.x = 0.12;
  interior.add(hood);
  // subtle accent trim line across the dash
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.0 * width, 0.012, 0.02), new THREE.MeshBasicMaterial({ color: accent }));
  trim.position.set(0, ey - 0.075, panelZ + 0.15);
  trim.rotation.x = 0.12;
  interior.add(trim);

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.02 * width, 0.032, 0.055), frame);
  topBar.position.set(0, ey + 0.235, panelZ + 0.06);
  interior.add(topBar);
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.055), frame);
    pillar.position.set(side * 0.47 * width, ey + 0.05, panelZ + 0.24);
    pillar.rotation.x = -0.5;
    pillar.rotation.z = side * -0.26;
    interior.add(pillar);
    const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 1.5), soft);
    sidePanel.position.set(side * 0.54 * width, ey - 0.38, panelZ + 0.8);
    interior.add(sidePanel);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 1.55), frame);
    sill.position.set(side * 0.54 * width, ey - 0.18, panelZ + 0.8);
    interior.add(sill);
  }
  // throttle quadrant (lower-left)
  const quad = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.26), frame);
  quad.position.set(-0.38 * width, ey - 0.25, panelZ + 0.16);
  interior.add(quad);
  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.15, 0.022), new THREE.MeshStandardMaterial({ color: '#d6d8dc', roughness: 0.4, metalness: 0.7 }));
  lever.position.set(-0.38 * width, ey - 0.16, panelZ + 0.22);
  lever.rotation.x = -0.35;
  interior.add(lever);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), new THREE.MeshStandardMaterial({ color: '#f0b361', roughness: 0.35, metalness: 0.25, emissive: new THREE.Color('#5a3208'), emissiveIntensity: 0.35 }));
  knob.position.set(-0.38 * width, ey - 0.1, panelZ + 0.24);
  interior.add(knob);
  // control stick
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.34, 8), frame);
  stick.position.set(0, ey - 0.44, panelZ + 0.58);
  stick.rotation.x = 0.2;
  interior.add(stick);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.14, 10), soft);
  grip.position.set(0, ey - 0.28, panelZ + 0.62);
  interior.add(grip);
  // floor, seat back, overhead lining
  const floor = new THREE.Mesh(new THREE.BoxGeometry(1.06 * width, 0.05, 2.2), soft);
  floor.position.set(0, ey - 0.62, panelZ + 0.9);
  interior.add(floor);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.72, 0.13), soft);
  seat.position.set(0, ey - 0.3, panelZ + 1.55);
  seat.rotation.x = -0.12;
  interior.add(seat);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(1.06 * width, 0.04, 1.9), frame);
  ceiling.position.set(0, ey + 0.32, panelZ + 0.82);
  interior.add(ceiling);
}

function panelLabel(preset: AircraftPreset): string {
  const map: Record<string, string> = {
    lark: 'SKYBOUND S-1 · 云雀',
    zephyr: 'ZEPHYR GT · 疾风',
    atlas: 'ATLAS T · 远航',
  };
  return map[preset.id] ?? preset.name;
}

// ============================================================================
// Public model class
// ============================================================================

export class AircraftModel {
  readonly group = new THREE.Group();
  readonly exterior = new THREE.Group();
  readonly interior = new THREE.Group();
  /** Pilot eye position in aircraft local space. */
  readonly eye = new THREE.Vector3(0, 1.38, -0.86);
  preset!: AircraftPreset;

  private mats!: MatSet;
  private handles!: VariantHandles;
  private canopy!: THREE.Group;
  private propDiscTex: THREE.Texture;
  private cockpit!: ReturnType<typeof createCockpitPanelCanvas>;
  private panelTex!: THREE.CanvasTexture;
  private panelTimer = 0;
  private glowTex: THREE.Texture;
  private withInterior: boolean;
  private builtId: string | null = null;
  cockpitVisible = false;

  constructor(glowTex: THREE.Texture, withInterior = true) {
    this.glowTex = glowTex;
    this.withInterior = withInterior;
    this.propDiscTex = makePropDiscTexture();
    this.group.name = 'aircraft';
    this.group.add(this.exterior, this.interior);
    this.interior.visible = false;
    this.exterior.name = 'aircraft-exterior';
    this.interior.name = 'aircraft-interior';
  }

  /** Rebuild (or simply recolour) the exterior + cockpit for the selected aircraft. */
  applyPreset(preset: AircraftPreset): void {
    if (this.builtId === preset.id) {
      this.preset = preset;
      return;
    }
    this.disposeChildren(this.exterior);
    this.disposeChildren(this.interior);
    this.preset = preset;
    this.builtId = preset.id;

    this.mats = createMats(preset);
    this.handles = emptyHandles(this.mats);
    this.exterior.visible = true;
    this.interior.visible = false;

    const ctx: BuildCtx = {
      preset, exterior: this.exterior, mats: this.mats, glowTex: this.glowTex, propDiscTex: this.propDiscTex,
      handles: this.handles, canopy: new THREE.Group(),
    };
    let eye: THREE.Vector3;
    let panelZ: number;
    let panelWidth: number;
    if (preset.id === 'zephyr') {
      eye = buildZephyr(ctx);
      panelZ = -1.76;
      panelWidth = 1.0;
      this.canopy = ctx.canopy;
    } else if (preset.id === 'atlas') {
      eye = buildAtlas(ctx);
      panelZ = -3.12;
      panelWidth = 1.12;
      this.canopy = ctx.canopy;
    } else {
      eye = buildLark(ctx);
      panelZ = -1.76;
      panelWidth = 1.0;
      this.canopy = ctx.canopy;
    }
    this.eye.copy(eye);

    // Cockpit interior (not needed for thumbnail renders)
    this.cockpit = createCockpitPanelCanvas(panelLabel(preset));
    this.panelTex = new THREE.CanvasTexture(this.cockpit.canvas);
    this.panelTex.colorSpace = THREE.SRGBColorSpace;
    this.panelTex.anisotropy = 4;
    if (this.withInterior) buildInterior(this.interior, eye, panelZ, panelWidth, this.panelTex, preset.accent);
    this.setCockpitView(this.cockpitVisible);
  }

  private disposeChildren(obj: THREE.Object3D): void {
    const mats = new Set<THREE.Material>();
    const geos = new Set<THREE.BufferGeometry>();
    obj.traverse((c) => {
      const m = c as THREE.Mesh;
      if (m.geometry) geos.add(m.geometry);
      if (Array.isArray(m.material)) m.material.forEach((x) => mats.add(x)); else if (m.material) mats.add(m.material);
    });
    // Textures are shared (glow/disc) except the panel texture — leave shared ones alone.
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => {
      if (m === (this.panelTex as unknown as THREE.Material)) return;
      m.dispose();
    });
    obj.clear();
  }

  setCockpitView(on: boolean): void {
    this.cockpitVisible = on;
    this.interior.visible = on && this.withInterior;
    if (this.canopy) this.canopy.visible = !on;
  }

  /** Redraw the cockpit instrument canvas with current telemetry. */
  updateCockpitPanel(data: PanelData): void {
    if (!this.cockpitVisible || !this.cockpit) return;
    this.cockpit.redraw(data);
    if (this.panelTex) this.panelTex.needsUpdate = true;
  }

  getPanelTimer(): number { return this.panelTimer; }
  setPanelTimer(v: number): void { this.panelTimer = v; }

  update(dt: number, vis: AircraftVisualState): void {
    if (!this.handles) return;
    // Propellers (one for Lark/Zephyr, two for Atlas)
    const idle = 10 + 14 * clamp(vis.speed / 70, 0, 1.3);
    const targetOmega = idle + vis.throttle * 38 + vis.boost * 24;
    const blurK = clamp((targetOmega - 16) / 28, 0, 1) * (0.7 + vis.throttle * 0.3) + vis.boost * 0.12;
    for (const p of this.handles.props) {
      p.speed = damp(p.speed, targetOmega, 2.5, dt);
      p.angle -= p.speed * dt;
      p.hub.rotation.z = p.angle;
      p.discMat.opacity = clamp(blurK, 0, 0.92);
      p.disc.rotation.z += (0.5 + p.speed * 0.05) * dt;
    }

    // Control surfaces
    this.handles.aileronL.rotation.x = damp(this.handles.aileronL.rotation.x, vis.rollInput * 0.32, 12, dt);
    this.handles.aileronR.rotation.x = damp(this.handles.aileronR.rotation.x, -vis.rollInput * 0.32, 12, dt);
    this.handles.elevator.rotation.x = damp(this.handles.elevator.rotation.x, vis.pitchInput * 0.34, 12, dt);
    this.handles.rudder.rotation.y = damp(this.handles.rudder.rotation.y, vis.yawInput * 0.36, 10, dt);

    // Wheel spin on the ground
    const spin = vis.onGround ? vis.speed / 0.3 : 0;
    for (const w of this.handles.wheels) w.rotation.x -= spin * dt;

    // Position lights only come alive at dusk/night — this keeps daytime shots clean.
    const lightK = vis.lightsOn ? 1 : 0;
    const dark = clamp((vis.night - 0.06) / 0.5, 0, 1);
    const nav = dark * lightK;
    for (const g of this.handles.navGlowMats) g.opacity = 0.8 * nav;
    const pulse = 0.5 + 0.5 * Math.sin(vis.time * 4.2);
    const beaconSharp = Math.pow(pulse, 5);
    this.handles.beaconGlowMat.opacity = (0.08 + 0.92 * beaconSharp) * lightK * (0.3 + 0.7 * vis.night);
    this.handles.beaconMat.color.setRGB(1, 0.26 + beaconSharp * 0.5, 0.18 + beaconSharp * 0.35);
    this.handles.landingGlowMat.opacity = lightK * (0.12 + 0.88 * dark) * 0.95;

    this.panelTimer -= dt;
  }
}

// ============================================================================
// Studio thumbnails for the hangar (rendered from the real 3D models)
// ============================================================================

export function renderAircraftThumbnails(
  glowTex: THREE.Texture, presets: AircraftPreset[], width = 720, height = 420,
): Record<string, string> {
  const out: Record<string, string> = {};
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch {
    return out;
  }
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight('#e6efff', '#2b2a2e', 1.45);
  scene.add(hemi);
  const key = new THREE.DirectionalLight('#fff3e0', 3.4);
  key.position.set(-6, 9, -7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -10; key.shadow.camera.right = 10;
  key.shadow.camera.top = 10; key.shadow.camera.bottom = -10;
  key.shadow.camera.near = 1; key.shadow.camera.far = 40;
  key.shadow.bias = -0.0006;
  scene.add(key);
  const rim = new THREE.DirectionalLight('#8fc4ff', 2.2);
  rim.position.set(7, 5, 9);
  scene.add(rim);
  const fill = new THREE.DirectionalLight('#ffd9a8', 1.15);
  fill.position.set(-8, 2, 8);
  scene.add(fill);

  // Invisible shadow catcher so cards can supply their own gradient stage
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.42 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.005;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(24, width / height, 0.1, 100);
  const viewDir = new THREE.Vector3(-0.56, 0.3, -0.77).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(up, viewDir).normalize();
  const camUp = new THREE.Vector3().crossVectors(viewDir, right).normalize();

  for (const preset of presets) {
    const model = new AircraftModel(glowTex, false);
    model.applyPreset(preset);
    model.group.position.set(0, 0, 0);
    model.group.rotation.y = 0.1;
    model.group.updateMatrixWorld(true);
    model.update(0.016, {
      throttle: 0.02, speed: 0, boost: 0, onGround: true, night: 0, time: 0,
      rollInput: 0, pitchInput: 0, yawInput: 0, wheelSpin: 0, lightsOn: false,
    });
    model.group.position.y = WHEEL_OFFSET;
    model.group.updateMatrixWorld(true);
    scene.add(model.group);

    const box = new THREE.Box3().setFromObject(model.group);
    const center = box.getCenter(new THREE.Vector3());
    const corners: THREE.Vector3[] = [];
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) corners.push(new THREE.Vector3(x, y, z));

    const fits = (dist: number) => {
      const camPos = center.clone().addScaledVector(viewDir, dist);
      camera.position.copy(camPos);
      camera.lookAt(center);
      camera.updateMatrixWorld(true);
      camera.updateProjectionMatrix();
      const m = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);
      for (const c of corners) {
        const p = c.clone().applyMatrix4(m);
        if (Math.abs(p.x) > 0.86 || Math.abs(p.y) > 0.8) return false;
      }
      return true;
    };
    let lo = 3, hi = 70;
    for (let i = 0; i < 22; i++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) hi = mid; else lo = mid;
    }
    fits(hi);
    // little studio rise so the shadow reads
    camera.position.addScaledVector(camUp, 0.15);
    camera.lookAt(center);
    camera.updateMatrixWorld(true);

    renderer.render(scene, camera);
    let url = '';
    try {
      url = renderer.domElement.toDataURL('image/webp', 0.92);
      if (!url.startsWith('data:image/webp')) url = renderer.domElement.toDataURL('image/png');
    } catch {
      url = renderer.domElement.toDataURL('image/png');
    }
    out[preset.id] = url;

    scene.remove(model.group);
    model.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mm = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mm)) mm.forEach((x) => x.dispose()); else if (mm) mm.dispose();
    });
  }
  ground.geometry.dispose();
  (ground.material as THREE.Material).dispose();
  renderer.dispose();
  try { renderer.forceContextLoss(); } catch { /* ignore */ }
  return out;
}
