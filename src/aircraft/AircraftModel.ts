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

function buildLoftGeometry(
  stations: Array<{ z: number; w: number; h: number; y: number }>,
  radial = 22,
  power = 2.25,
): THREE.BufferGeometry {
  // Resample stations with Catmull-Rom interpolation for a smooth fuselage.
  const samples: Array<{ z: number; w: number; h: number; y: number }> = [];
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
      // superellipse cross-section (slightly boxy, like an aluminium fuselage)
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

/** Lofted aerofoil surface (wings, stabilisers). side: +1 right, -1 left. */
function buildWingGeometry(opts: {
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
}): THREE.BufferGeometry {
  const { side, rootX, halfSpan, rootChord, tipChord, rootLeZ, sweep, dihedral, thickness, yBase } = opts;
  const spanSteps = opts.spanSteps ?? 8;
  const ring = opts.ring ?? 14;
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
  // end caps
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

function makePropDiscTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(30,36,44,0)');
  g.addColorStop(0.2, 'rgba(30,36,44,0.42)');
  g.addColorStop(0.82, 'rgba(40,48,58,0.28)');
  g.addColorStop(0.94, 'rgba(255,220,140,0.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class AircraftModel {
  readonly group = new THREE.Group();
  readonly exterior = new THREE.Group();
  readonly interior = new THREE.Group();
  /** Pilot eye position in aircraft local space. */
  readonly eye = new THREE.Vector3(0, 1.19, -0.78);
  preset!: AircraftPreset;

  private primaryMat!: THREE.MeshStandardMaterial;
  private secondaryMat!: THREE.MeshStandardMaterial;
  private accentMat!: THREE.MeshStandardMaterial;
  private darkMat!: THREE.MeshStandardMaterial;
  private metalMat!: THREE.MeshStandardMaterial;
  private glassMat!: THREE.MeshPhysicalMaterial;
  private canopy = new THREE.Group();
  private propHub = new THREE.Group();
  private propDisc!: THREE.Mesh;
  private discMat!: THREE.MeshBasicMaterial;
  private aileronL!: THREE.Group;
  private aileronR!: THREE.Group;
  private elevator!: THREE.Group;
  private rudder!: THREE.Group;
  private navGlowMats: THREE.SpriteMaterial[] = [];
  private beaconMat!: THREE.MeshBasicMaterial;
  private beaconGlowMat!: THREE.SpriteMaterial;
  private navMats: THREE.MeshBasicMaterial[] = [];
  private cockpit: ReturnType<typeof createCockpitPanelCanvas>;
  private panelTex: THREE.CanvasTexture;
  private panelTimer = 0;
  private wheelGroups: THREE.Group[] = [];
  private landingGlow!: THREE.SpriteMaterial;
  private propAngle = 0;
  private glowTex: THREE.Texture;
  cockpitVisible = false;

  constructor(glowTex: THREE.Texture) {
    this.glowTex = glowTex;
    this.group.name = 'aircraft';
    this.group.add(this.exterior, this.interior);
    this.interior.visible = false;
    this.exterior.name = 'aircraft-exterior';
    this.interior.name = 'aircraft-interior';
    this.cockpit = createCockpitPanelCanvas();
    this.panelTex = new THREE.CanvasTexture(this.cockpit.canvas);
    this.panelTex.colorSpace = THREE.SRGBColorSpace;
    this.panelTex.anisotropy = 4;

    this.primaryMat = new THREE.MeshStandardMaterial({ color: '#f1efe6', roughness: 0.34, metalness: 0.22 });
    this.secondaryMat = new THREE.MeshStandardMaterial({ color: '#173a5e', roughness: 0.38, metalness: 0.25 });
    this.accentMat = new THREE.MeshStandardMaterial({ color: '#f2a447', roughness: 0.4, metalness: 0.2 });
    this.darkMat = new THREE.MeshStandardMaterial({ color: '#1c222b', roughness: 0.55, metalness: 0.45 });
    this.metalMat = new THREE.MeshStandardMaterial({ color: '#b9c0c8', roughness: 0.28, metalness: 0.9 });
    this.glassMat = new THREE.MeshPhysicalMaterial({
      color: '#8fc4e6', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.34,
      clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false, side: THREE.FrontSide,
    });

    this.buildExterior();
    this.buildInterior();
  }

  /** Exterior geometry is built once with neutral materials; setPreset recolours. */
  private buildExterior(): void {
    const E = this.exterior;

    // ---- Fuselage -----------------------------------------------------------
    const fusStations = [
      { z: -4.02, w: 0.40, h: 0.43, y: 0.02 },
      { z: -3.78, w: 0.56, h: 0.60, y: 0.05 },
      { z: -3.35, w: 0.63, h: 0.69, y: 0.10 },
      { z: -2.72, w: 0.68, h: 0.78, y: 0.15 },
      { z: -1.95, w: 0.68, h: 0.82, y: 0.18 },
      { z: -1.1, w: 0.69, h: 0.84, y: 0.2 },
      { z: -0.2, w: 0.68, h: 0.82, y: 0.2 },
      { z: 0.75, w: 0.58, h: 0.70, y: 0.21 },
      { z: 1.9, w: 0.40, h: 0.48, y: 0.26 },
      { z: 3.0, w: 0.22, h: 0.30, y: 0.34 },
      { z: 3.75, w: 0.11, h: 0.16, y: 0.40 },
      { z: 4.15, w: 0.035, h: 0.06, y: 0.43 },
    ];
    const fuselage = new THREE.Mesh(buildLoftGeometry(fusStations, 26, 2.25), this.primaryMat);
    fuselage.castShadow = true;
    fuselage.receiveShadow = false;
    E.add(fuselage);

    // Cowling (secondary paint) slightly inflated
    const cowlStations = [
      { z: -4.06, w: 0.43, h: 0.46, y: 0.02 },
      { z: -3.82, w: 0.585, h: 0.625, y: 0.05 },
      { z: -3.4, w: 0.655, h: 0.715, y: 0.10 },
      { z: -3.0, w: 0.675, h: 0.745, y: 0.13 },
      { z: -2.86, w: 0.63, h: 0.70, y: 0.15 },
    ];
    const cowl = new THREE.Mesh(buildLoftGeometry(cowlStations, 24, 2.25), this.secondaryMat);
    cowl.castShadow = true;
    E.add(cowl);

    // Accent ring between cowling and fuselage
    const ringGeo = new THREE.TorusGeometry(0.665, 0.035, 8, 30);
    ringGeo.rotateY(0);
    ringGeo.scale(1, 1.09, 1);
    const ring = new THREE.Mesh(ringGeo, this.accentMat);
    ring.position.set(0, 0.145, -2.86);
    E.add(ring);

    // Tail accent cheat-line bands
    for (const [z, w, h, y, mat] of [
      [1.25, 0.552, 0.66, 0.225, this.secondaryMat],
      [1.42, 0.52, 0.62, 0.232, this.accentMat],
      [1.58, 0.49, 0.585, 0.24, this.secondaryMat],
    ] as Array<[number, number, number, number, THREE.Material]>) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.05, 26, 1, true), mat);
      band.rotation.x = Math.PI / 2;
      band.scale.set(w, h, 1);
      band.position.set(0, y, z);
      E.add(band);
    }

    // Nose spinner + propeller
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.33, 0.66, 22), this.accentMat);
    spinner.rotation.x = -Math.PI / 2;
    spinner.position.set(0, 0.02, -4.58);
    spinner.castShadow = true;
    E.add(spinner);
    // white spiral-ish tip stripe
    const spinTip = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.22, 22), this.primaryMat);
    spinTip.rotation.x = -Math.PI / 2;
    spinTip.position.set(0, 0.02, -4.8);
    E.add(spinTip);

    // Engine intake / exhaust details
    const intake = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), this.darkMat);
    intake.scale.set(1.1, 0.55, 1.6);
    intake.position.set(0, -0.56, -3.45);
    E.add(intake);
    for (const side of [-1, 1]) {
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.62, 10), this.darkMat);
      ex.rotation.x = Math.PI / 2 - 0.28;
      ex.position.set(side * 0.52, -0.28, -2.95);
      E.add(ex);
      const exTip = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.08, 10), this.metalMat);
      exTip.rotation.x = Math.PI / 2 - 0.28;
      exTip.position.set(side * 0.52, -0.37, -2.64);
      E.add(exTip);
    }
    // Cooling gills on cowl sides
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const gill = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.05), this.darkMat);
        gill.position.set(side * 0.665, 0.14, -3.38 + i * 0.11);
        gill.rotation.z = side * 0.12;
        E.add(gill);
      }
    }

    this.propHub.position.set(0, 0.02, -4.3);
    E.add(this.propHub);
    // Blades
    const bs = new THREE.Shape();
    bs.moveTo(-0.055, 0.1);
    bs.quadraticCurveTo(-0.2, 0.46, -0.145, 0.98);
    bs.quadraticCurveTo(-0.11, 1.28, 0, 1.36);
    bs.quadraticCurveTo(0.11, 1.28, 0.145, 0.98);
    bs.quadraticCurveTo(0.2, 0.46, 0.055, 0.1);
    bs.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(bs, { depth: 0.036, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 2, curveSegments: 5 });
    bladeGeo.translate(0, 0, -0.018);
    bladeGeo.rotateY(0.42);
    const bladeMat = new THREE.MeshStandardMaterial({ color: '#20252d', roughness: 0.45, metalness: 0.4 });
    for (let k = 0; k < 3; k++) {
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.rotation.z = (k * Math.PI * 2) / 3;
      blade.castShadow = true;
      this.propHub.add(blade);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.18, 16), this.metalMat);
    hub.rotation.x = Math.PI / 2;
    this.propHub.add(hub);
    // Prop motion-blur disc
    this.discMat = new THREE.MeshBasicMaterial({
      map: makePropDiscTexture(), transparent: true, opacity: 0, depthWrite: false,
      side: THREE.DoubleSide, blending: THREE.NormalBlending, fog: false,
    });
    this.propDisc = new THREE.Mesh(new THREE.CircleGeometry(1.4, 40), this.discMat);
    this.propDisc.position.set(0, 0.02, -4.31);
    this.propDisc.renderOrder = 3;
    this.propDisc.rotation.z = 0.6;
    E.add(this.propDisc);

    // ---- Canopy -------------------------------------------------------------
    const glass = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), this.glassMat);
    glass.scale.set(0.54, 0.52, 1.44);
    glass.position.set(0, 0.94, -0.92);
    glass.renderOrder = 2;
    this.canopy.add(glass);
    // canopy frames
    const frameMat = this.secondaryMat;
    for (const z of [-1.86, -1.05, -0.22]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 22, Math.PI), frameMat);
      arch.scale.set(0.552, 0.528, 1);
      arch.position.set(0, 0.94, z);
      this.canopy.add(arch);
    }
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.035, 2.2), frameMat);
    spine.position.set(0, 1.45, -1.05);
    this.canopy.add(spine);
    for (const side of [-1, 1]) {
      const sill = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.05, 2.55), frameMat);
      sill.position.set(side * 0.5, 0.94, -0.92);
      this.canopy.add(sill);
    }
    // windshield front pillar
    const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.05, 0.86), frameMat);
    pillarL.position.set(-0.235, 1.33, -1.62);
    pillarL.rotation.x = 0.62; pillarL.rotation.y = 0.45;
    const pillarR = pillarL.clone();
    pillarR.position.x = 0.235; pillarR.rotation.y = -0.45;
    this.canopy.add(pillarL, pillarR);
    E.add(this.canopy);

    // ---- Wings --------------------------------------------------------------
    const wingOptsBase = {
      rootX: 0.3, halfSpan: 5.65, rootChord: 1.95, tipChord: 1.0, rootLeZ: -1.48, sweep: 0.1,
      dihedral: 0.055, thickness: 0.15, yBase: 0.02,
    };
    for (const side of [1, -1] as const) {
      const wing = new THREE.Mesh(buildWingGeometry({ ...wingOptsBase, side }), this.primaryMat);
      wing.material.side = THREE.FrontSide;
      wing.castShadow = true;
      wing.receiveShadow = true;
      E.add(wing);

      // wingtip fairing
      const tipX = side * 5.62;
      const tipY = 0.02 + 0.055 * 5.65;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), this.accentMat);
      tip.scale.set(1.9, 0.42, 2.4);
      tip.position.set(tipX, tipY + 0.01, -0.88);
      E.add(tip);

      // accent stripes on wing
      for (let s = 0; s < 2; s++) {
        const sx = side * (4.15 + s * 0.32);
        const t = (Math.abs(sx) - 0.3) / (5.65 - 0.3);
        const chord = 1.95 + (1.0 - 1.95) * t;
        const leZ = -1.48 - 0.1 * t;
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, chord * 0.92), s === 0 ? this.secondaryMat : this.accentMat);
        stripe.position.set(sx, 0.02 + 0.055 * Math.abs(sx) + 0.115 * chord * (1 - 0.25 * t) * 0.78, leZ + chord * 0.5);
        stripe.rotation.z = side * 0.055;
        E.add(stripe);
      }

      // Aileron (hinged at trailing edge)
      const aT = (4.15 - 0.3) / (5.65 - 0.3);
      const aChord = 1.95 + (1.0 - 1.95) * aT;
      const aLeZ = -1.48 - 0.1 * aT;
      const aHingeZ = aLeZ + aChord * 0.74;
      const aHingeY = 0.02 + 0.055 * 4.15;
      const aGroup = new THREE.Group();
      aGroup.position.set(side * 3.6, aHingeY, aHingeZ);
      const aMesh = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.055, aChord * 0.27), this.primaryMat);
      aMesh.position.set(side * 0.66, 0, aChord * 0.135);
      aMesh.castShadow = true;
      aGroup.add(aMesh);
      E.add(aGroup);
      if (side === 1) this.aileronR = aGroup; else this.aileronL = aGroup;

      // Wing root fairing
      const fair = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), this.primaryMat);
      fair.scale.set(1.2, 0.42, 2.3);
      fair.position.set(side * 0.72, 0.03, -0.58);
      E.add(fair);

      // Nav lights at wingtips
      const navMat = new THREE.MeshBasicMaterial({ color: side < 0 ? '#ff3b3b' : '#3bff7d', fog: false });
      this.navMats.push(navMat);
      const nav = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), navMat);
      nav.position.set(side * 5.72, 0.36, -0.6);
      E.add(nav);
      const glowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: side < 0 ? '#ff4a4a' : '#54ff92', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      const glow = new THREE.Sprite(glowMat);
      glow.position.copy(nav.position);
      glow.scale.set(1.3, 1.3, 1);
      E.add(glow);
      this.navGlowMats.push(glowMat);
    }

    // Pitot tube
    const pitot = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 6), this.metalMat);
    pitot.rotation.x = Math.PI / 2;
    pitot.position.set(-4.35, 0.28, -2.05);
    E.add(pitot);
    // Antenna
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.9, 6), this.darkMat);
    ant.position.set(0, 1.18, 0.22);
    ant.rotation.x = -0.18;
    E.add(ant);

    // ---- Tail ---------------------------------------------------------------
    const hStab = new THREE.Mesh(buildWingGeometry({
      side: 1, rootX: 0.06, halfSpan: 1.95, rootChord: 0.98, tipChord: 0.5, rootLeZ: 3.25, sweep: 0.14,
      dihedral: 0.03, thickness: 0.11, yBase: 0.42, spanSteps: 4, ring: 10,
    }), this.primaryMat);
    hStab.castShadow = true;
    E.add(hStab);
    const hStab2 = new THREE.Mesh(buildWingGeometry({
      side: -1, rootX: 0.06, halfSpan: 1.95, rootChord: 0.98, tipChord: 0.5, rootLeZ: 3.25, sweep: 0.14,
      dihedral: 0.03, thickness: 0.11, yBase: 0.42, spanSteps: 4, ring: 10,
    }), this.primaryMat);
    hStab2.castShadow = true;
    E.add(hStab2);
    // Elevator
    this.elevator = new THREE.Group();
    this.elevator.position.set(0, 0.485, 3.97);
    for (const side of [-1, 1]) {
      const el = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.055, 0.44), this.secondaryMat);
      el.position.set(side * 0.9, 0, 0.22);
      el.castShadow = true;
      this.elevator.add(el);
    }
    E.add(this.elevator);

    // Vertical fin (extruded profile)
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(-1.42, 0);
    finShape.quadraticCurveTo(-1.12, 0.5, -0.92, 1.28);
    finShape.quadraticCurveTo(-0.78, 1.7, -0.5, 1.78);
    finShape.quadraticCurveTo(-0.18, 1.05, 0, 0.22);
    finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.09, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.02, bevelSegments: 2, curveSegments: 8 });
    finGeo.translate(0, 0, -0.045);
    finGeo.rotateY(Math.PI / 2);
    const fin = new THREE.Mesh(finGeo, this.secondaryMat);
    fin.position.set(0, 0.5, 3.28);
    fin.castShadow = true;
    E.add(fin);
    // fin accent stripe (small stripe near top)
    const finStripe = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.22, 0.9), this.accentMat);
    finStripe.position.set(0, 1.87, 3.98);
    finStripe.rotation.x = -0.35;
    E.add(finStripe);
    // fin tip beacon
    this.beaconMat = new THREE.MeshBasicMaterial({ color: '#ff4a3a', fog: false });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), this.beaconMat);
    beacon.position.set(0, 2.3, 3.82);
    E.add(beacon);
    this.beaconGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ff5c45', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const bGlow = new THREE.Sprite(this.beaconGlowMat);
    bGlow.position.copy(beacon.position);
    bGlow.scale.set(1.6, 1.6, 1);
    E.add(bGlow);
    // Rudder
    this.rudder = new THREE.Group();
    this.rudder.position.set(0, 0.52, 4.08);
    const rud = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1.35, 0.42), this.accentMat);
    rud.position.set(0, 0.72, 0.18);
    rud.rotation.x = 0.28;
    rud.castShadow = true;
    this.rudder.add(rud);
    E.add(this.rudder);
    // dorsal fillet in front of fin
    const fillet = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.9), this.secondaryMat);
    fillet.position.set(0, 0.66, 2.85);
    fillet.rotation.x = 0.32;
    E.add(fillet);

    // ---- Landing gear -------------------------------------------------------
    // Main gear legs (spring steel struts) + wheel pants
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.86, 8), this.metalMat);
      leg.position.set(side * 1.18, -0.4, 0.05);
      leg.rotation.z = side * 0.2;
      leg.rotation.x = -0.12;
      leg.castShadow = true;
      E.add(leg);
      const pant = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), this.secondaryMat);
      pant.scale.set(0.72, 0.74, 1.85);
      pant.position.set(side * 1.27, -0.88, 0.02);
      pant.castShadow = true;
      E.add(pant);
      const wheel = new THREE.Group();
      wheel.position.set(side * 1.27, -1.02, 0.02);
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.19, 18), this.darkMat);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 12), this.metalMat);
      rim.rotation.z = Math.PI / 2;
      wheel.add(tire, rim);
      E.add(wheel);
      this.wheelGroups.push(wheel);
    }
    // Nose gear
    const noseLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.95, 8), this.metalMat);
    noseLeg.position.set(0, -0.48, -2.85);
    noseLeg.rotation.x = 0.16;
    E.add(noseLeg);
    const pantN = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), this.secondaryMat);
    pantN.scale.set(0.68, 0.72, 1.9);
    pantN.position.set(0, -0.95, -2.85);
    E.add(pantN);
    const noseWheel = new THREE.Group();
    noseWheel.position.set(0, -1.06, -2.86);
    const nTire = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.16, 16), this.darkMat);
    nTire.rotation.z = Math.PI / 2;
    const nRim = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.17, 10), this.metalMat);
    nRim.rotation.z = Math.PI / 2;
    noseWheel.add(nTire, nRim);
    E.add(noseWheel);
    this.wheelGroups.push(noseWheel);

    // Landing light on nose gear + glow
    const lampMat = new THREE.MeshBasicMaterial({ color: '#fff2c8', fog: false });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), lampMat);
    lamp.position.set(0, -0.62, -3.04);
    E.add(lamp);
    this.landingGlow = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ffe6b0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const lampGlow = new THREE.Sprite(this.landingGlow);
    lampGlow.position.set(0, -0.62, -3.1);
    lampGlow.scale.set(1.8, 1.8, 1);
    E.add(lampGlow);
  }

  private buildInterior(): void {
    const I = this.interior;
    const frame = new THREE.MeshStandardMaterial({ color: '#232932', roughness: 0.8, metalness: 0.1, emissive: new THREE.Color('#1a1f27'), emissiveIntensity: 0.55 });
    const soft = new THREE.MeshStandardMaterial({ color: '#3b3f47', roughness: 0.92, metalness: 0.02, emissive: new THREE.Color('#22262c'), emissiveIntensity: 0.35 });
    // Instrument panel sits below the pilot's eye line so the windscreen stays clear.
    const panelBack = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.44, 0.07), frame);
    panelBack.position.set(0, 0.92, -1.68);
    panelBack.rotation.x = -0.1;
    I.add(panelBack);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.4), new THREE.MeshBasicMaterial({ map: this.panelTex, toneMapped: false }));
    screen.position.set(0, 0.925, -1.638);
    screen.rotation.x = -0.1;
    I.add(screen);
    // glare shield along the top of the dashboard (kept below eye line)
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.03, 0.34), frame);
    hood.position.set(0, 1.13, -1.68);
    hood.rotation.x = 0.12;
    I.add(hood);
    // windshield arch frame
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.03, 0.05), frame);
    topBar.position.set(0, 1.4, -1.58);
    I.add(topBar);
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.6, 0.05), frame);
      pillar.position.set(side * 0.44, 1.24, -1.4);
      pillar.rotation.x = -0.5;
      pillar.rotation.z = side * -0.28;
      I.add(pillar);
      const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 1.45), soft);
      sidePanel.position.set(side * 0.5, 0.8, -0.85);
      I.add(sidePanel);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 1.5), frame);
      trim.position.set(side * 0.5, 0.99, -0.85);
      I.add(trim);
    }
    // throttle quadrant tucked to the lower-left
    const quad = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.26), frame);
    quad.position.set(-0.37, 0.92, -1.5);
    I.add(quad);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.15, 0.022), new THREE.MeshStandardMaterial({ color: '#d6d8dc', roughness: 0.4, metalness: 0.7 }));
    lever.position.set(-0.37, 1.0, -1.43);
    lever.rotation.x = -0.35;
    I.add(lever);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshStandardMaterial({ color: '#ffb347', roughness: 0.4, metalness: 0.2, emissive: new THREE.Color('#5a3208'), emissiveIntensity: 0.35 }));
    knob.position.set(-0.37, 1.06, -1.405);
    I.add(knob);
    // control stick rising from the floor at the bottom of the view
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.34, 8), frame);
    stick.position.set(0.0, 0.73, -1.05);
    stick.rotation.x = 0.2;
    I.add(stick);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.14, 10), soft);
    grip.position.set(0.0, 0.9, -1.085);
    I.add(grip);
    // floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 2.0), soft);
    floor.position.set(0, 0.55, -0.75);
    I.add(floor);
    // rear bulkhead / seat back hint
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 0.12), soft);
    seat.position.set(0, 0.88, -0.25);
    seat.rotation.x = -0.12;
    I.add(seat);
  }

  applyPreset(preset: AircraftPreset): void {
    this.preset = preset;
    this.primaryMat.color.set(preset.primary);
    this.secondaryMat.color.set(preset.secondary);
    this.accentMat.color.set(preset.accent);
  }

  setCockpitView(on: boolean): void {
    this.cockpitVisible = on;
    this.interior.visible = on;
    this.canopy.visible = !on;
  }

  /** Redraw the cockpit instrument canvas with current telemetry. */
  updateCockpitPanel(data: PanelData): void {
    if (!this.cockpitVisible) return;
    this.cockpit.redraw(data);
    this.panelTex.needsUpdate = true;
  }

  getPanelTimer(): number { return this.panelTimer; }
  setPanelTimer(v: number): void { this.panelTimer = v; }

  update(dt: number, vis: AircraftVisualState): void {
    // Propeller spin
    const idle = 11 + 15 * clamp(vis.speed / 70, 0, 1.3);
    const targetOmega = idle + vis.throttle * 36 + vis.boost * 22;
    this.propSpeed = damp(this.propSpeed, targetOmega, 2.5, dt);
    this.propAngle -= this.propSpeed * dt;
    this.propHub.rotation.z = this.propAngle;
    const blurK = clamp((this.propSpeed - 16) / 26, 0, 1) * (0.72 + vis.throttle * 0.28) + vis.boost * 0.12;
    this.discMat.opacity = clamp(blurK, 0, 0.95);
    this.propDisc.rotation.z += (0.5 + this.propSpeed * 0.05) * dt;

    // Control surfaces
    this.aileronL.rotation.x = damp(this.aileronL.rotation.x, vis.rollInput * 0.32, 12, dt);
    this.aileronR.rotation.x = damp(this.aileronR.rotation.x, -vis.rollInput * 0.32, 12, dt);
    this.elevator.rotation.x = damp(this.elevator.rotation.x, vis.pitchInput * 0.34, 12, dt);
    this.rudder.rotation.y = damp(this.rudder.rotation.y, vis.yawInput * 0.36, 10, dt);

    // Wheel spin on ground
    const spin = vis.onGround ? vis.speed / 0.3 : 0;
    for (const w of this.wheelGroups) w.rotation.x -= spin * dt;

    // Lights
    const lightK = vis.lightsOn ? 1 : 0;
    const nav = clamp(vis.night * 1.4 + 0.15, 0, 1) * lightK;
    for (const g of this.navGlowMats) g.opacity = 0.85 * nav;
    for (const m of this.navMats) m.color.multiplyScalar(1); // keep colours
    const pulse = 0.5 + 0.5 * Math.sin(vis.time * 4.2);
    const beaconSharp = Math.pow(pulse, 5);
    this.beaconGlowMat.opacity = (0.15 + 0.85 * beaconSharp) * lightK * (0.55 + vis.night * 0.6);
    this.beaconMat.color.setRGB(1, 0.28 + beaconSharp * 0.45, 0.2 + beaconSharp * 0.3);
    this.landingGlow.opacity = lightK * (0.35 + 0.65 * vis.night) * 0.95;

    // Redraw cockpit every ~90ms while visible
    this.panelTimer -= dt;
  }

  private propSpeed = 0;
}
