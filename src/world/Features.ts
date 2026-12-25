import * as THREE from 'three';
import {
  AIRPORT, AIRCRAFT_PRESETS, CITY, POIS, VOLCANO, type PoiDef,
} from './config';
import { AircraftModel, WHEEL_OFFSET } from '../aircraft/AircraftModel';
import {
  CITY_RIVER, WF_METRICS, canyonCenterX, cityRiverY, cityRiverZ, getLakes, heightAt, isInCityBounds,
} from './terrain';
import { clamp, fbm2, hashInt, lerp, makeRng, smoothstep } from './noise';
import type { WaterSystem } from '../rendering/Water';
import type { Environment } from '../rendering/Sky';
import type { WeatherValues } from '../systems/Weather';
import { buildVegetationAssets } from './Vegetation';

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const DEG = Math.PI / 180;

function stdMat(color: string, roughness = 0.8, metalness = 0, extra: Partial<THREE.MeshStandardMaterialParameters> = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function basicMat(color: string, opacity = 1, extra: Partial<THREE.MeshBasicMaterialParameters> = {}): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, ...extra });
}

function setShadow(obj: THREE.Object3D, cast = true, receive = true): void {
  obj.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
}

/** Builds a flat-ish ribbon along a polyline of centre points with per-point half-width. */
function buildRibbon(pts: Array<{ x: number; y: number; z: number; w: number }>, flip = false): THREE.BufferGeometry {
  const n = pts.length;
  const pos = new Float32Array(n * 2 * 3);
  const uv = new Float32Array(n * 2 * 2);
  const nor = new Float32Array(n * 2 * 3);
  let len = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    let tx = b.x - a.x, tz = b.z - a.z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl; tz /= tl;
    const px = -tz, pz = tx;
    if (i > 0) len += Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z);
    const ix = i * 2;
    pos[ix * 3] = p.x - px * p.w; pos[ix * 3 + 1] = p.y; pos[ix * 3 + 2] = p.z - pz * p.w;
    pos[(ix + 1) * 3] = p.x + px * p.w; pos[(ix + 1) * 3 + 1] = p.y; pos[(ix + 1) * 3 + 2] = p.z + pz * p.w;
    nor[ix * 3 + 1] = 1; nor[(ix + 1) * 3 + 1] = 1;
    uv[ix * 2] = 0; uv[ix * 2 + 1] = len / 50;
    uv[(ix + 1) * 2] = 1; uv[(ix + 1) * 2 + 1] = len / 50;
  }
  const idx: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    if (flip) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  return geo;
}

/** Parabolic waterfall sheet from lip to plunge pool. */
function buildCurtainGeometry(lip: THREE.Vector3, land: THREE.Vector3, dirX: number, dirZ: number, widthTop: number, widthBottom: number, bulge: number): THREE.BufferGeometry {
  const segs = 34, across = 4;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const px = -dirZ, pz = dirX;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const r = Math.pow(t, 1.22);
    const y = lip.y - (lip.y - land.y) * Math.pow(t, 1.62);
    const cx = lip.x + (land.x - lip.x) * r;
    const cz = lip.z + (land.z - lip.z) * r;
    const halfW = lerp(widthTop, widthBottom, Math.pow(t, 0.8)) * 0.5;
    for (let a = 0; a <= across; a++) {
      const s = a / across;
      const lat = (s - 0.5) * 2 * halfW;
      // slight convex bulge along travel
      const bx = dirX * Math.sin(s * Math.PI) * bulge * Math.pow(t, 0.7);
      const bz = dirZ * Math.sin(s * Math.PI) * bulge * Math.pow(t, 0.7);
      pos.push(cx + px * lat + bx, y - Math.abs(s - 0.5) * 3.0, cz + pz * lat + bz);
      uv.push(s, t);
    }
  }
  const row = across + 1;
  for (let i = 0; i < segs; i++) {
    for (let a = 0; a < across; a++) {
      const p0 = i * row + a, p1 = p0 + 1, p2 = p0 + row, p3 = p2 + 1;
      idx.push(p0, p2, p1, p1, p2, p3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

const BUILDING_VERT_PARS = /* glsl */ `
attribute vec3 aBldSize;
attribute float aBldSeed;
varying vec3 vWinCoord;
varying vec3 vBldNormal;
varying float vBldSeed;
`;

const BUILDING_VERT_BODY = /* glsl */ `
  #ifdef USE_INSTANCING
    vec3 bScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  #else
    vec3 bScale = vec3(1.0);
  #endif
  float bFaceW = abs(normal.x) > 0.5 ? bScale.z : bScale.x;
  float bU = abs(normal.x) > 0.5 ? (position.z + 0.5) * bScale.z : (position.x + 0.5) * bScale.x;
  vWinCoord = vec3(bU, position.y * bScale.y, bFaceW);
  vBldNormal = normal;
  vBldSeed = aBldSeed;
`;

const BUILDING_FRAG_PARS = /* glsl */ `
varying vec3 vWinCoord;
varying vec3 vBldNormal;
varying float vBldSeed;
uniform float uBldNight;
uniform float uBldDay;
uniform float uBldTime;
float bldHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`;

const BUILDING_FRAG_WINDOWS = /* glsl */ `
  float isRoof = step(0.5, abs(vBldNormal.y));
  float winOn = 0.0;
  float winLit = 0.0;
  float winTone = 0.0;
  {
    vec2 g = vec2(vWinCoord.x / 4.6 + vBldSeed * 3.71, vWinCoord.y / 3.8);
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float pane = step(0.14, f.x) * step(f.x, 0.86) * step(0.22, f.y) * step(f.y, 0.84);
    float mull = smoothstep(0.0, 0.055, abs(f.x - 0.5) - 0.03);
    float floorId = floor((vWinCoord.y / 3.8) + vBldSeed * 9.0);
    float strip = step(0.1, fract(floorId * 0.173 + vBldSeed * 13.3));
    winOn = pane * mull * mix(1.0, strip, 0.8) * (1.0 - isRoof);
    float h1 = bldHash(cell + vec2(vBldSeed * 57.0, vBldSeed * 131.0));
    float hFloor = bldHash(vec2(floorId, vBldSeed * 91.0));
    winLit = step(0.37, h1) * step(0.16, hFloor) * (0.55 + 0.45 * bldHash(cell * 1.7 + 3.1));
    winTone = bldHash(cell * 2.3 + 11.7 + vBldSeed * 3.0);
    // glass façade by day, glowing windows by night
    vec3 glassCol = vec3(0.035, 0.065, 0.1) * (0.55 + 0.75 * uBldDay) + diffuseColor.rgb * 0.16;
    diffuseColor.rgb = mix(diffuseColor.rgb * (0.78 + 0.32 * f.y), glassCol, winOn * 0.86);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.135, 0.15, 0.175) * (0.45 + 0.7 * uBldDay), isRoof);
    roughnessFactor = mix(roughnessFactor, 0.12, winOn);
    roughnessFactor = mix(roughnessFactor, 0.9, isRoof);
  }
`;

const BUILDING_FRAG_EMISSIVE = /* glsl */ `
  {
    vec3 warm = mix(vec3(1.0, 0.62, 0.28), vec3(1.0, 0.88, 0.66), smoothstep(0.55, 0.9, winTone));
    warm = mix(warm, vec3(0.62, 0.82, 1.0), step(0.92, winTone) * 0.6);
    float flick = 0.94 + 0.06 * sin(uBldTime * 0.45 + vBldSeed * 50.0 + winTone * 20.0);
    totalEmissiveRadiance += warm * winLit * winOn * uBldNight * 3.1 * flick;
  }
`;

// ---------------------------------------------------------------------------
// Airport surface / facade textures (procedural canvases for 风语飞行场)
// ---------------------------------------------------------------------------

/** Concrete apron slab: joints, weathering, oil stains, yellow taxi guidance lines and parking stands. */
function makeApronTexture(): THREE.CanvasTexture {
  const W = 512, H = 768;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#5b6066'; ctx.fillRect(0, 0, W, H);
  // fine aggregate noise
  const img = ctx.getImageData(0, 0, W, H);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 20;
    img.data[i] = clamp(img.data[i] + n, 0, 255);
    img.data[i + 1] = clamp(img.data[i + 1] + n, 0, 255);
    img.data[i + 2] = clamp(img.data[i + 2] + n, 0, 255);
  }
  ctx.putImageData(img, 0, 0);
  // large tonal patches
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * W, y = Math.random() * H, r = 50 + Math.random() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = Math.random() > 0.5;
    g.addColorStop(0, dark ? 'rgba(30,34,40,0.16)' : 'rgba(190,196,200,0.07)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // slab joints (4 m grid → ~15 px per 5 m)
  ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 64) {
    ctx.strokeStyle = 'rgba(12,14,18,0.26)';
    ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath(); ctx.moveTo(x + 2.5, 0); ctx.lineTo(x + 2.5, H); ctx.stroke();
  }
  for (let y = 0; y <= H; y += 64) {
    ctx.strokeStyle = 'rgba(12,14,18,0.26)';
    ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath(); ctx.moveTo(0, y + 2.5); ctx.lineTo(W, y + 2.5); ctx.stroke();
  }
  // oil / exhaust stains at stands and along taxi lines
  const ux = (dx: number) => ((dx + 85) / 170) * W;
  const vz = (dz: number) => ((dz + 125) / 250) * H;
  for (const [dx, dz] of [[30, -74], [30, -38], [32, 58], [-18, -70], [10, 20], [28, 30]]) {
    const x = ux(dx), y = vz(dz), r = 26 + Math.random() * 20;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(16,18,22,0.32)'); g.addColorStop(0.6, 'rgba(16,18,22,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // yellow taxi guidance: two links from the runway side, spine along hangar fronts
  const spineX = ux(51);
  ctx.strokeStyle = 'rgba(214,172,58,0.92)';
  ctx.lineWidth = 5; ctx.lineCap = 'butt';
  const line = (x0: number, y0: number, x1: number, y1: number) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
  line(0, vz(30), spineX, vz(30));          // link to taxiway (south)
  line(0, vz(-110), spineX, vz(-110));      // link to taxiway (north)
  line(spineX, vz(-110), spineX, vz(30));   // apron spine
  // branches to each parking stand
  for (const dz of [-74, -38, 58]) {
    line(spineX, vz(dz), ux(31), vz(dz));
    // stop bar
    ctx.lineWidth = 4;
    line(ux(23), vz(dz) - 16, ux(23), vz(dz) + 16);
    ctx.lineWidth = 5;
  }
  // stand numbers
  ctx.fillStyle = 'rgba(238,233,221,0.82)';
  ctx.font = '600 15px Bahnschrift, "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('01', ux(18), vz(-74) - 22);
  ctx.fillText('02', ux(18), vz(-38) - 22);
  ctx.fillText('03', ux(18), vz(58) - 22);
  // dashed red safety line in front of hangar doors
  ctx.strokeStyle = 'rgba(198,84,64,0.65)';
  ctx.lineWidth = 3;
  ctx.setLineDash([14, 12]);
  line(ux(55), vz(-86), ux(55), vz(66));
  ctx.setLineDash([]);
  // apron edge line (west)
  ctx.strokeStyle = 'rgba(236,233,224,0.55)';
  ctx.lineWidth = 4;
  line(8, 0, 8, H);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** West elevation of a corrugated-steel hangar with a big sliding door and company identity band. */
function makeHangarFrontTexture(label: string): THREE.CanvasTexture {
  const W = 1024, H = 320;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#b6bec4'); g.addColorStop(0.5, '#9ca6ad'); g.addColorStop(1, '#828c94');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // corrugated vertical ribs
  for (let x = 0; x < W; x += 8) {
    ctx.fillStyle = 'rgba(18,26,34,0.17)'; ctx.fillRect(x, 0, 1, H);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x + 2, 0, 1, H);
  }
  // rain streaks
  for (let i = 0; i < 46; i++) {
    const x = Math.random() * W;
    ctx.fillStyle = `rgba(42,50,58,${0.03 + Math.random() * 0.05})`;
    ctx.fillRect(x, 24 + Math.random() * 60, 2 + Math.random() * 4, 80 + Math.random() * 190);
  }
  // concrete plinth
  ctx.fillStyle = '#5b6066'; ctx.fillRect(0, H - 30, W, 30);
  ctx.fillStyle = 'rgba(10,12,15,0.4)'; ctx.fillRect(0, H - 30, W, 3);
  // navy identity band + brass rule
  ctx.fillStyle = '#1a3149'; ctx.fillRect(0, 24, W, 22);
  ctx.fillStyle = '#c9a46a'; ctx.fillRect(0, 46, W, 3);
  ctx.fillStyle = 'rgba(238,233,221,0.92)';
  ctx.font = '600 13px Bahnschrift, "Segoe UI", Arial, sans-serif';
  ctx.textBaseline = 'middle';
  let tx = 26;
  for (const ch of 'WINDWHISPER AERO   ·   风语机库') { ctx.fillText(ch, tx, 36); tx += ctx.measureText(ch).width + 2.4; }
  // big sliding door
  const dx0 = 132, dx1 = 716, dy0 = 92, dy1 = H - 28;
  ctx.fillStyle = '#28323d'; ctx.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  for (let y = dy0; y < dy1; y += 13) {
    ctx.fillStyle = 'rgba(255,255,255,0.065)'; ctx.fillRect(dx0, y, dx1 - dx0, 1.5);
    ctx.fillStyle = 'rgba(0,0,0,0.26)'; ctx.fillRect(dx0, y + 2, dx1 - dx0, 2);
  }
  // door vision panels
  for (let i = 0; i < 6; i++) {
    const wx = dx0 + 26 + i * 94;
    const wg = ctx.createLinearGradient(wx, dy0 + 16, wx + 68, dy0 + 46);
    wg.addColorStop(0, '#8fb0c6'); wg.addColorStop(1, '#3d5a70');
    ctx.fillStyle = wg; ctx.fillRect(wx, dy0 + 16, 68, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(wx + 5, dy0 + 20, 26, 5);
    ctx.strokeStyle = 'rgba(8,14,20,0.85)'; ctx.lineWidth = 2; ctx.strokeRect(wx, dy0 + 16, 68, 28);
  }
  // center split + brass jambs
  ctx.fillStyle = 'rgba(5,9,13,0.85)'; ctx.fillRect((dx0 + dx1) / 2 - 2, dy0, 4, dy1 - dy0);
  ctx.fillStyle = 'rgba(201,164,106,0.8)'; ctx.fillRect(dx0 - 4, dy0, 3, dy1 - dy0); ctx.fillRect(dx1 + 1, dy0, 3, dy1 - dy0);
  // lintel
  ctx.fillStyle = '#3d4a56'; ctx.fillRect(dx0 - 10, dy0 - 9, dx1 - dx0 + 20, 9);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(dx0 - 10, dy0 - 9, dx1 - dx0 + 20, 2);
  // hazard bumper
  for (let x = dx0, k = 0; x < dx1; x += 24, k++) {
    ctx.fillStyle = k % 2 === 0 ? '#d9b34c' : '#20272e';
    ctx.fillRect(x, dy1 - 10, Math.min(24, dx1 - x), 10);
  }
  // personnel door
  ctx.fillStyle = '#2c3945'; ctx.fillRect(738, 150, 52, dy1 - 150);
  ctx.fillStyle = '#d9b35a'; ctx.fillRect(738, 150, 52, 4);
  ctx.fillStyle = '#e8dcc0'; ctx.fillRect(784, 208, 3, 14);
  // hangar code
  ctx.fillStyle = 'rgba(22,34,46,0.84)';
  ctx.font = '700 62px Bahnschrift, "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 900, 148);
  ctx.textAlign = 'left';
  ctx.font = '600 10px Bahnschrift, Arial, sans-serif';
  ctx.fillStyle = 'rgba(30,42,54,0.62)';
  let ktx = 900 - 92;
  for (const ch of 'MAINTENANCE · HANGAR') { ctx.fillText(ch, ktx, 194); ktx += ctx.measureText(ch).width + 2; }
  // wall lamps
  for (const lx of [dx0 - 18, dx1 + 16]) {
    ctx.fillStyle = 'rgba(255,224,168,0.2)';
    ctx.beginPath(); ctx.arc(lx + 6, dy0 - 20, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe4b0'; ctx.fillRect(lx, dy0 - 24, 12, 6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Wrapped concrete shaft texture for the control tower: reveals, slit windows and a warning band. */
function makeTowerShaftTexture(): THREE.CanvasTexture {
  const W = 256, H = 512;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#cdc8bd'); g.addColorStop(0.5, '#bcb7ab'); g.addColorStop(1, '#a29e94');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // vertical weather streaks
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * W;
    ctx.fillStyle = `rgba(70,68,62,${0.03 + Math.random() * 0.05})`;
    ctx.fillRect(x, Math.random() * 80, 1 + Math.random() * 3, 100 + Math.random() * 280);
  }
  // horizontal reveals
  for (let y = 64; y < H; y += 64) {
    ctx.fillStyle = 'rgba(60,58,54,0.34)'; ctx.fillRect(0, y, W, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(0, y + 3, W, 2);
  }
  // slit windows in two rows
  for (const rowY of [128, 292]) {
    for (let i = 0; i < 8; i++) {
      const x = 10 + i * 32;
      ctx.fillStyle = '#223244'; ctx.fillRect(x, rowY, 11, 36);
      ctx.fillStyle = 'rgba(140,180,210,0.35)'; ctx.fillRect(x + 2, rowY + 3, 3, 22);
    }
  }
  // warning band below the cab
  ctx.fillStyle = '#b4553f'; ctx.fillRect(0, 438, W, 16);
  ctx.fillStyle = 'rgba(238,233,221,0.85)'; ctx.fillRect(0, 454, W, 3);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Terminal / operations building elevation: concrete bands, ribbon glazing and an entrance. */
function makeOpsFacadeTexture(): THREE.CanvasTexture {
  const W = 512, H = 128;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#cfcac0'); g.addColorStop(0.5, '#bcb6aa'); g.addColorStop(1, '#9b978d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // subtle panel joints
  for (let x = 0; x < W; x += 64) { ctx.fillStyle = 'rgba(40,42,44,0.16)'; ctx.fillRect(x, 0, 1.5, H); }
  // ribbon glazing
  ctx.fillStyle = '#1c3142'; ctx.fillRect(24, 34, W - 48, 58);
  for (let x = 24; x < W - 24; x += 32) {
    ctx.fillStyle = 'rgba(150,190,215,0.28)'; ctx.fillRect(x + 3, 38, 10, 46);
    ctx.fillStyle = 'rgba(8,14,20,0.7)'; ctx.fillRect(x, 34, 2.5, 58);
    if (Math.random() > 0.55) { ctx.fillStyle = 'rgba(255,214,150,0.5)'; ctx.fillRect(x + 14, 50, 16, 38); }
  }
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(24, 34, W - 48, 3);
  // canopy shadow + brass rule
  ctx.fillStyle = 'rgba(20,24,28,0.3)'; ctx.fillRect(0, 30, W, 4);
  ctx.fillStyle = '#c9a46a'; ctx.fillRect(0, 96, W, 2.5);
  // entrance
  ctx.fillStyle = '#26333f'; ctx.fillRect(232, 64, 48, 58);
  ctx.fillStyle = '#8fb0c6'; ctx.fillRect(238, 70, 15, 46); ctx.fillRect(259, 70, 15, 46);
  // sign
  ctx.fillStyle = 'rgba(22,34,46,0.78)';
  ctx.font = '600 11px Bahnschrift, Arial, sans-serif';
  let tx = 30;
  for (const ch of 'WINDWHISPER  OPERATIONS  ·  航站') { ctx.fillText(ch, tx, 18); tx += ctx.measureText(ch).width + 1.8; }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

interface MistPuff { sprite: THREE.Sprite; base: THREE.Vector3; phase: number; drift: number; rise: number; scale: number }

export class WorldFeatures {
  readonly group = new THREE.Group();
  readonly pois: PoiDef[] = POIS.map((p) => ({ ...p }));
  private water: WaterSystem;
  private detailTex: THREE.Texture;
  private glowTex: THREE.Texture;
  private mistTex: THREE.Texture;
  private time = 0;
  private mistPuffs: MistPuff[] = [];
  private mistMat: THREE.SpriteMaterial;
  private bldUniforms = { uBldNight: { value: 0 }, uBldDay: { value: 1 }, uBldTime: { value: 0 } };
  private bldShaderBound = false;
  private streetMat!: THREE.PointsMaterial;
  private runwayMat!: THREE.PointsMaterial;
  private carMat!: THREE.PointsMaterial;
  private carData: Array<{ axis: 'x' | 'z'; line: number; pos: number; speed: number; min: number; max: number; lane: number }> = [];
  private carGeom!: THREE.BufferGeometry;
  private lighthousePos = new THREE.Vector3();
  private beamGroup = new THREE.Group();
  private beamMat!: THREE.MeshBasicMaterial;
  private beaconMat!: THREE.MeshBasicMaterial;
  private glowSpriteMats: THREE.SpriteMaterial[] = [];
  private towerRingMat!: THREE.MeshStandardMaterial;
  private towerWindowMat!: THREE.MeshStandardMaterial;
  private harborLights: THREE.Points | null = null;
  private detailNoise: THREE.Texture;
  private quality: number;

  constructor(scene: THREE.Scene, water: WaterSystem, detailTex: THREE.Texture, glowTex: THREE.Texture, mistTex: THREE.Texture, quality = 2) {
    this.water = water;
    this.detailTex = detailTex;
    this.glowTex = glowTex;
    this.mistTex = mistTex;
    this.detailNoise = detailTex;
    this.quality = quality;
    this.group.name = 'world-features';
    scene.add(this.group);
    this.mistMat = new THREE.SpriteMaterial({ map: mistTex, color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, fog: true });
    this.mistMat.color.set('#ffffff');

    this.buildInlandWater();
    this.buildWaterfall();
    this.buildCaldera();
    this.buildCanyonRiver();
    this.buildCityRiver();
    this.buildArch();
    this.buildAirport();
    this.buildCity();
    this.buildHarbor();
    this.buildSuburbs();
  }

  setQuality(q: number): void {
    this.quality = q;
    if (this.buildingMesh) this.buildingMesh.castShadow = q >= 2;
  }
  private buildingMesh: THREE.InstancedMesh | null = null;

  // =========================================================================
  // Water bodies
  // =========================================================================
  private buildInlandWater(): void {
    // generic lakes
    for (const l of getLakes()) {
      const mat = this.water.createInlandMaterial('#0c4b63', l.color, { waveScale: 0.85, foam: 0.1, opacity: 0.93 });
      const geo = new THREE.CircleGeometry(l.r * 1.03, 64);
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(l.x, l.level, l.z);
      mesh.renderOrder = 1;
      mesh.name = `lake_${l.id}`;
      this.group.add(mesh);
    }
    // caldera lake (天池)
    {
      const mat = this.water.createInlandMaterial('#094a70', '#2aa6c8', { waveScale: 1.0, foam: 0.12, opacity: 0.95 });
      const geo = new THREE.CircleGeometry(226, 72);
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(VOLCANO.x, VOLCANO.caldera + 10, VOLCANO.z);
      mesh.renderOrder = 1;
      mesh.name = 'caldera-lake';
      this.group.add(mesh);
    }
  }

  private buildWaterfall(): void {
    const wf = WF_METRICS;
    const dirX = wf.dx, dirZ = wf.dz;
    const px = -dirZ, pz = dirX;
    // upper lake
    {
      const mat = this.water.createInlandMaterial('#0c5370', '#3bb6d6', { waveScale: 0.85, foam: 0.12, opacity: 0.94 });
      const geo = new THREE.CircleGeometry(wf.upperR, 64);
      geo.rotateX(-Math.PI / 2);
      const lake = new THREE.Mesh(geo, mat);
      lake.position.set(wf.ux, wf.upperLevel, wf.uz);
      lake.renderOrder = 1;
      this.group.add(lake);
    }
    // plunge pool
    {
      const mat = this.water.createInlandMaterial('#0d5b75', '#52c4d9', { waveScale: 1.25, foam: 0.5, opacity: 0.94 });
      const geo = new THREE.CircleGeometry(wf.poolR, 64);
      geo.rotateX(-Math.PI / 2);
      const pool = new THREE.Mesh(geo, mat);
      pool.position.set(wf.poolX, wf.poolLevel, wf.poolZ);
      pool.renderOrder = 1;
      this.group.add(pool);
    }
    // spillway ribbon from lake to lip
    {
      const pts: Array<{ x: number; y: number; z: number; w: number }> = [];
      for (let i = 0; i <= 22; i++) {
        const r = lerp(120, wf.lipDist - 6, i / 22);
        const y = wf.upperLevel;
        pts.push({ x: wf.ux + dirX * r, y, z: wf.uz + dirZ * r, w: 14.5 });
      }
      const mat = this.water.createInlandMaterial('#0d5a78', '#43b9d8', { waveScale: 1.15, flowSpeed: 2.2, foam: 0.55, opacity: 0.95 });
      mat.uniforms.uFlowDir.value.set(dirX, dirZ);
      const mesh = new THREE.Mesh(buildRibbon(pts), mat);
      mesh.renderOrder = 1;
      this.group.add(mesh);
    }
    // waterfall sheets
    const lip = V3(wf.lipX, wf.upperLevel + 0.6, wf.lipZ);
    // landing point ~ inside the plunge pool
    const landDist = WF_METRICS.poolR * 0.9 + 900 - 190 * 0.9; // 900 - 171 = 729 from U
    const landR = 735;
    const land = V3(wf.ux + dirX * landR, wf.poolLevel + 1.5, wf.uz + dirZ * landR);
    for (let layer = 0; layer < 2; layer++) {
      const geo = buildCurtainGeometry(lip, land, dirX, dirZ, 24 + layer * 5, 42 + layer * 8, 4 + layer * 3);
      const mat = this.water.createFallMaterial(layer);
      mat.uniforms.uTint.value.set(layer === 0 ? '#86cfe9' : '#b9e8f5');
      mat.uniforms.uOpacity.value = layer === 0 ? 0.96 : 0.68;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = -layer * 0.6;
      mesh.frustumCulled = false;
      mesh.renderOrder = 2;
      mesh.name = `waterfall-sheet-${layer}`;
      this.group.add(mesh);
    }
    // foam mist where the fall meets the pool + along the lower half
    const rng = makeRng(7781);
    for (let i = 0; i < 26; i++) {
      const mat = this.mistMat.clone();
      mat.opacity = 0.26 + rng() * 0.24;
      mat.color.set('#e9f6ff');
      const sp = new THREE.Sprite(mat);
      const atBottom = i < 16;
      const d = atBottom ? landR - 30 + rng() * 130 : liftRange(rng, 0.45, 0.95);
      const lat = (rng() * 2 - 1) * (atBottom ? 74 : 26);
      const y = atBottom ? wf.poolLevel + 12 + rng() * 55 : lerp(wf.upperLevel, wf.poolLevel, Math.pow((d - 442) / (landR - 442), 1.6)) + 6;
      const base = V3(wf.ux + dirX * d + px * lat, y, wf.uz + dirZ * d + pz * lat);
      sp.position.copy(base);
      const sc = atBottom ? 65 + rng() * 95 : 34 + rng() * 44;
      sp.scale.set(sc, sc, 1);
      sp.renderOrder = 5;
      this.group.add(sp);
      this.mistPuffs.push({ sprite: sp, base, phase: rng() * Math.PI * 2, drift: (rng() - 0.5) * 14, rise: atBottom ? 5 + rng() * 8 : 2 + rng() * 3, scale: sc });
    }
    // bright spray core
    for (let i = 0; i < 5; i++) {
      const mat = this.mistMat.clone();
      mat.opacity = 0.6;
      mat.color.set('#ffffff');
      const sp = new THREE.Sprite(mat);
      const lat = (i - 2) * 14;
      const base = V3(wf.ux + dirX * (landR + 10) + px * lat, wf.poolLevel + 5, wf.uz + dirZ * (landR + 10) + pz * lat);
      sp.position.copy(base);
      sp.scale.set(55, 48, 1);
      sp.renderOrder = 5;
      this.group.add(sp);
      this.mistPuffs.push({ sprite: sp, base, phase: i * 1.3, drift: 0, rise: 7, scale: 55 });
    }
  }

  private buildCanyonRiver(): void {
    const pts: Array<{ x: number; y: number; z: number; w: number }> = [];
    for (let z = -2180; z <= 2020; z += 22) {
      pts.push({ x: canyonCenterX(z), y: 158.5, z, w: 17 + 4 * Math.sin(z * 0.006) });
    }
    const mat = this.water.createInlandMaterial('#0c5868', '#39b6b2', { waveScale: 1.15, flowSpeed: 1.6, foam: 0.42, opacity: 0.95 });
    mat.uniforms.uFlowDir.value.set(1, 0);
    const mesh = new THREE.Mesh(buildRibbon(pts), mat);
    mesh.renderOrder = 1;
    mesh.name = 'canyon-river';
    this.group.add(mesh);
  }

  private buildCityRiver(): void {
    const pts: Array<{ x: number; y: number; z: number; w: number }> = [];
    for (let x = CITY_RIVER.start - 20; x <= CITY_RIVER.end + 10; x += 14) {
      pts.push({ x, y: cityRiverY(x) + 0.04, z: cityRiverZ(x), w: 35 + 5 * Math.sin(x * 0.006) });
    }
    const mat = this.water.createInlandMaterial('#153f58', '#3b90a8', { waveScale: 0.95, flowSpeed: 1.35, foam: 0.22, opacity: 0.94 });
    mat.uniforms.uFlowDir.value.set(1, 0.12);
    const mesh = new THREE.Mesh(buildRibbon(pts), mat);
    mesh.renderOrder = 1;
    mesh.name = 'city-river';
    this.group.add(mesh);
  }

  private buildCaldera(): void {
    const rng = makeRng(5521);
    for (let i = 0; i < 9; i++) {
      const mat = this.mistMat.clone();
      mat.opacity = 0.16 + rng() * 0.14;
      mat.color.set('#ece7e2');
      const sp = new THREE.Sprite(mat);
      const ang = rng() * Math.PI * 2, r = rng() * 150;
      const base = V3(VOLCANO.x + Math.cos(ang) * r, VOLCANO.caldera + 22 + rng() * 22, VOLCANO.z + Math.sin(ang) * r);
      sp.position.copy(base);
      const sc = 85 + rng() * 110;
      sp.scale.set(sc, sc, 1);
      this.group.add(sp);
      this.mistPuffs.push({ sprite: sp, base, phase: rng() * 6, drift: (rng() - 0.5) * 10, rise: 6 + rng() * 6, scale: sc });
    }
  }

  // =========================================================================
  // 天门拱 natural sandstone arch
  // =========================================================================
  private buildArch(): void {
    const cx = 3280, cz = -360;
    const gY = heightAt(cx, cz);
    const R = 206, tube = 42;
    const geo = new THREE.TorusGeometry(R, tube, 16, 56, Math.PI);
    // rough up the rock surface
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const n = fbm2(x * 0.024 + 3.1, y * 0.024 + z * 0.018, 3, 331) - 0.5;
      const len = Math.hypot(y - 0, z) || 1;
      const rr = Math.hypot(x, y); // radial from torus centre
      const s = 1 + n * 0.16;
      pos.setXYZ(i, x * s, (y - 0) * s, z * (1 + n * 0.3) * 1.55);
      void len; void rr;
    }
    geo.computeVertexNormals();
    // vertex colours: warm sandstone strata
    const colors = new Float32Array(pos.count * 3);
    const cA = new THREE.Color('#c48a5b'), cB = new THREE.Color('#9a5a3d'), cC = new THREE.Color('#e0b27b');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) + R;
      const t = clamp(y / (R + tube) / 2.0, 0, 1);
      const strata = Math.sin(y * 0.075 + fbm2(pos.getX(i) * 0.02, pos.getZ(i) * 0.02, 2, 76) * 5.0) * 0.5 + 0.5;
      tmp.copy(cB).lerp(cA, strata).lerp(cC, smoothstep(0.45, 0.95, t) * 0.65);
      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 });
    // apply same rock micro-detail as terrain via tiny injected noise
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uDetailTex = { value: this.detailNoise };
      shader.vertexShader = 'varying vec3 vArchPos;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vArchPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = 'uniform sampler2D uDetailTex;\nvarying vec3 vArchPos;\n' + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        vec4 an = texture2D(uDetailTex, vArchPos.xz * 0.03 + vArchPos.y * 0.012);
        vec4 an2 = texture2D(uDetailTex, vArchPos.xy * 0.07 + vArchPos.zz * 0.02);
        float st = sin(vArchPos.y * 0.16 + an.b * 8.0) * 0.5 + 0.5;
        diffuseColor.rgb *= (0.76 + 0.36 * st) * (0.82 + 0.34 * an.g) * (0.9 + 0.2 * an2.r);
      `);
    };
    mat.customProgramCacheKey = () => 'skybound-arch-rock-v1';
    const arch = new THREE.Mesh(geo, mat);
    arch.position.set(cx, gY - 34, cz);
    arch.name = 'tianmen-arch';
    arch.castShadow = this.quality >= 2;
    arch.receiveShadow = true;
    this.group.add(arch);
    // buttress boulders at each foot
    const rockMat = stdMat('#9c6748', 0.97, 0);
    const rockGeo = new THREE.IcosahedronGeometry(1, 1);
    const rng = makeRng(9301);
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 4; i++) {
        const m = new THREE.Mesh(rockGeo, rockMat);
        const bx = cx + side * (R + (rng() - 0.5) * 45);
        const bz = cz + (rng() - 0.5) * 150;
        const by = heightAt(bx, bz);
        m.position.set(bx, by + 6, bz);
        m.scale.set(40 + rng() * 34, 24 + rng() * 28, 36 + rng() * 28);
        m.rotation.set(rng() * 0.5, rng() * 3, rng() * 0.4);
        m.castShadow = this.quality >= 2;
        m.receiveShadow = true;
        this.group.add(m);
      }
    }
  }

  // =========================================================================
  // 风语飞行场
  // =========================================================================
  private buildAirport(): void {
    const A = AIRPORT;
    const gy = A.elev;
    const rwLen = A.runwayHalfLen * 2;
    // texture
    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 2048;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#2c3038'; ctx.fillRect(0, 0, 256, 2048);
    const img = ctx.getImageData(0, 0, 256, 2048);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 22;
      img.data[i] = clamp(img.data[i] + n, 0, 255);
      img.data[i + 1] = clamp(img.data[i + 1] + n, 0, 255);
      img.data[i + 2] = clamp(img.data[i + 2] + n, 0, 255);
    }
    ctx.putImageData(img, 0, 0);
    // tire marks near thresholds
    ctx.fillStyle = 'rgba(10,10,12,0.14)';
    for (let i = 0; i < 30; i++) {
      ctx.fillRect(70 + Math.random() * 50, 90 + Math.random() * 260, 10 + Math.random() * 12, 80 + Math.random() * 120);
      ctx.fillRect(130 + Math.random() * 40, 2048 - 340 + Math.random() * 250, 10 + Math.random() * 12, 80 + Math.random() * 110);
    }
    ctx.fillStyle = '#e9e7df';
    // edge lines
    ctx.fillRect(18, 60, 8, 1928); ctx.fillRect(230, 60, 8, 1928);
    // centreline dashes
    for (let y = 230; y < 2048 - 230; y += 86) ctx.fillRect(124, y, 8, 48);
    // threshold piano keys
    for (let side = 0; side < 2; side++) {
      const baseY = side === 0 ? 60 : 2048 - 138;
      for (let k = 0; k < 6; k++) {
        ctx.fillRect(52 + k * 26, baseY, 14, 78);
        ctx.fillRect(52 + k * 26, baseY, 14, 78);
      }
      // runway designators
      ctx.save();
      const ty = side === 0 ? 235 : 2048 - 235;
      ctx.translate(128, ty);
      if (side === 1) ctx.rotate(Math.PI);
      ctx.font = 'bold 92px Arial, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('36', 0, 0);
      ctx.restore();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    // shoulders
    const shoulderMat = stdMat('#474b50', 0.92, 0);
    const shoulder = new THREE.Mesh(new THREE.PlaneGeometry(A.runwayHalfWidth * 2 + 14, rwLen + 14), shoulderMat);
    shoulder.rotation.x = -Math.PI / 2;
    shoulder.position.set(A.x, gy + 0.045, A.z);
    shoulder.receiveShadow = true;
    this.group.add(shoulder);
    // runway surface
    const rwMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0 });
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(A.runwayHalfWidth * 2, rwLen), rwMat);
    rw.rotation.x = -Math.PI / 2;
    rw.position.set(A.x, gy + 0.075, A.z);
    rw.receiveShadow = true;
    rw.name = 'runway';
    this.group.add(rw);

    // taxiway + apron
    const asphalt = stdMat('#3a3e45', 0.9, 0.02);
    const apronX = A.x + 112, apronZ = A.z - 140;
    const apron = new THREE.Mesh(
      new THREE.PlaneGeometry(170, 250),
      new THREE.MeshStandardMaterial({ map: makeApronTexture(), roughness: 0.9, metalness: 0.02 }),
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(apronX, gy + 0.065, apronZ);
    apron.receiveShadow = true;
    this.group.add(apron);
    const taxi = new THREE.Mesh(new THREE.PlaneGeometry(22, 520), asphalt);
    taxi.rotation.x = -Math.PI / 2;
    taxi.position.set(A.x + 42, gy + 0.07, A.z + 10);
    taxi.receiveShadow = true;
    this.group.add(taxi);
    const link1 = new THREE.Mesh(new THREE.PlaneGeometry(120, 22), asphalt);
    link1.rotation.x = -Math.PI / 2;
    link1.position.set(A.x + 100, gy + 0.072, A.z - 110);
    link1.receiveShadow = true;
    this.group.add(link1);
    const link2 = new THREE.Mesh(new THREE.PlaneGeometry(120, 22), asphalt);
    link2.rotation.x = -Math.PI / 2;
    link2.position.set(A.x + 100, gy + 0.072, A.z - 250);
    link2.receiveShadow = true;
    this.group.add(link2);
    // taxiway centreline markings
    const paint = basicMat('#d2aa3e');
    const mark = (w: number, l: number, x: number, z: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), paint);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, gy + 0.088, z);
      this.group.add(m);
    };
    mark(0.45, 512, A.x + 42, A.z + 10);
    mark(112, 0.45, A.x + 94, A.z - 110);
    mark(112, 0.45, A.x + 94, A.z - 250);

    // hangars — corrugated steel shells with arched roofs and detailed west fronts
    const hangarShell = stdMat('#98a2aa', 0.58, 0.35);
    const roofMat = new THREE.MeshStandardMaterial({ color: '#7d8b98', roughness: 0.42, metalness: 0.5 });
    const trimMat = stdMat('#b7c0c6', 0.4, 0.55);
    const archShape = new THREE.Shape();
    archShape.moveTo(29, 0);
    archShape.absarc(0, 0, 29, 0, Math.PI, false);
    archShape.lineTo(29, 0);
    const roofGeo = new THREE.ExtrudeGeometry(archShape, { depth: 62, bevelEnabled: false, curveSegments: 22 });
    roofGeo.scale(1, 0.5, 1);
    const ridgeGeo = new THREE.BoxGeometry(0.7, 0.5, 62);
    for (let i = 0; i < 2; i++) {
      const hx = apronX + 85, hz = apronZ - 55 + i * 90;
      const label = i === 0 ? 'H-01' : 'H-02';
      const body = new THREE.Mesh(new THREE.BoxGeometry(58, 16, 62), hangarShell);
      body.position.set(hx, gy + 8, hz);
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.position.set(hx, gy + 16, hz - 31);
      const ridge = new THREE.Mesh(ridgeGeo, trimMat);
      ridge.position.set(hx, gy + 16 + 14.5, hz);
      // west elevation: textured front wall + fascia over the doors
      const front = new THREE.Mesh(
        new THREE.PlaneGeometry(58, 16),
        new THREE.MeshStandardMaterial({ map: makeHangarFrontTexture(label), roughness: 0.62, metalness: 0.25 }),
      );
      front.rotation.y = -Math.PI / 2;
      front.position.set(hx - 29.08, gy + 8, hz);
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 60), trimMat);
      fascia.position.set(hx - 29.2, gy + 16.05, hz);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(60, 0.5, 64), stdMat('#8a8d90', 0.9, 0.02));
      plinth.position.set(hx, gy + 0.25, hz);
      this.group.add(body, roof, ridge, front, fascia, plinth);
      setShadow(body, true, true); setShadow(roof, true, true); setShadow(fascia, true, false);
      front.receiveShadow = true;
    }
    // control tower — tapered concrete shaft, glazed cab, gallery railing and beacon
    {
      const tx = apronX + 35, tz = apronZ + 135;
      const conc = stdMat('#c9c5ba', 0.82, 0.05);
      const concDark = stdMat('#8a877f', 0.8, 0.06);
      const steel = stdMat('#3b444d', 0.45, 0.7);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(13, 5, 13), conc);
      plinth.position.set(tx, gy + 2.5, tz);
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(4.3, 5.7, 30, 24),
        new THREE.MeshStandardMaterial({ map: makeTowerShaftTexture(), roughness: 0.82, metalness: 0.05 }),
      );
      shaft.position.set(tx, gy + 20, tz);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 5.4, 1.8, 24), concDark);
      collar.position.set(tx, gy + 35.9, tz);
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(9.8, 7.0, 1.5, 28), conc);
      deck.position.set(tx, gy + 37.55, tz);
      const cabGlass = new THREE.MeshStandardMaterial({
        color: '#14283b', roughness: 0.12, metalness: 0.72,
        emissive: new THREE.Color('#ffb45e'), emissiveIntensity: 0,
      });
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 7.6, 4.6, 28, 1, true), cabGlass);
      cab.position.set(tx, gy + 40.6, tz);
      cabGlass.userData.towerGlass = true;
      // mullions around the glass band
      const mullGeo = new THREE.BoxGeometry(0.18, 4.65, 0.18);
      for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        const m = new THREE.Mesh(mullGeo, steel);
        m.position.set(tx + Math.cos(ang) * 8.12, gy + 40.6, tz + Math.sin(ang) * 8.12);
        m.rotation.y = -ang;
        this.group.add(m);
      }
      const ringTop = new THREE.Mesh(new THREE.TorusGeometry(8.56, 0.14, 6, 36), steel);
      ringTop.rotation.x = Math.PI / 2; ringTop.position.set(tx, gy + 42.95, tz);
      const ringBot = new THREE.Mesh(new THREE.TorusGeometry(7.64, 0.14, 6, 36), steel);
      ringBot.rotation.x = Math.PI / 2; ringBot.position.set(tx, gy + 38.3, tz);
      // roof cap + plant
      const roofCap = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 9.0, 1.0, 28), conc);
      roofCap.position.set(tx, gy + 43.4, tz);
      const capLip = new THREE.Mesh(new THREE.CylinderGeometry(9.7, 9.7, 0.3, 28), concDark);
      capLip.position.set(tx, gy + 42.95, tz);
      const plant = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 1.5, 16), concDark);
      plant.position.set(tx, gy + 44.65, tz);
      // gallery railing
      const rail = new THREE.Mesh(new THREE.TorusGeometry(9.15, 0.09, 5, 40), steel);
      rail.rotation.x = Math.PI / 2; rail.position.set(tx, gy + 39.4, tz);
      const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.9, 5);
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2;
        const p = new THREE.Mesh(postGeo, steel);
        p.position.set(tx + Math.cos(ang) * 9.15, gy + 38.45, tz + Math.sin(ang) * 9.15);
        this.group.add(p);
      }
      // mast + red obstruction beacon
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.2, 9, 6), steel);
      mast.position.set(tx, gy + 49.7, tz);
      const beaconMat = new THREE.MeshBasicMaterial({ color: '#ff5a4a' });
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), beaconMat);
      beacon.position.set(tx, gy + 54.4, tz);
      const bGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ff6a52', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
      const bGlow = new THREE.Sprite(bGlowMat);
      bGlow.position.set(tx, gy + 54.4, tz);
      bGlow.scale.set(11, 11, 1);
      this.group.add(plinth, shaft, collar, deck, cab, ringTop, ringBot, roofCap, capLip, plant, rail, mast, beacon, bGlow);
      this.glowSpriteMats.push(bGlowMat);
      this.airportBeaconMat = beaconMat;
      setShadow(plinth, true, true); setShadow(shaft, true, true); setShadow(deck, true, false);
      this.towerCabMat = cabGlass;
      this.towerCabX = tx; this.towerCabY = gy + 40.6; this.towerCabZ = tz;

      // operations / terminal building beside the tower
      const ox = apronX + 18, oz = apronZ + 110;
      const ops = new THREE.Mesh(new THREE.BoxGeometry(28, 6.6, 12), conc);
      ops.position.set(ox, gy + 3.3, oz);
      const opsFront = new THREE.Mesh(
        new THREE.PlaneGeometry(28, 6.6),
        new THREE.MeshStandardMaterial({ map: makeOpsFacadeTexture(), roughness: 0.55, metalness: 0.2 }),
      );
      opsFront.rotation.y = -Math.PI / 2;
      opsFront.position.set(ox - 14.06, gy + 3.3, oz);
      const opsRoof = new THREE.Mesh(new THREE.BoxGeometry(29, 0.45, 13), concDark);
      opsRoof.position.set(ox, gy + 6.82, oz);
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 7), steel);
      canopy.position.set(ox - 15.4, gy + 3.5, oz);
      this.group.add(ops, opsFront, opsRoof, canopy);
      setShadow(ops, true, true); setShadow(opsRoof, true, false);
      opsFront.receiveShadow = true;
    }
    // windsock
    {
      const wx = A.x - 52, wz = A.z + 220;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 10, 6), stdMat('#e5e5e5', 0.6, 0.3));
      pole.position.set(wx, gy + 5, wz);
      this.group.add(pole);
      for (let i = 0; i < 4; i++) {
        const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.75 - i * 0.13, 0.95 - i * 0.13, 1.6, 10, 1, true), stdMat(i % 2 === 0 ? '#ff7a2f' : '#f4f1e8', 0.9, 0, { side: THREE.DoubleSide }));
        sock.rotation.z = Math.PI / 2 - 0.22;
        sock.position.set(wx + 1.3 + i * 1.45, gy + 9.6 - i * 0.32, wz);
        this.group.add(sock);
      }
    }
    // fuel farm: two capped vertical tanks with a hazard band
    for (let i = 0; i < 2; i++) {
      const fx = apronX + 62, fz = apronZ + 88 + i * 12;
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.0, 8.5, 18), stdMat('#d9dbd8', 0.5, 0.35));
      tank.position.set(fx, gy + 4.8, fz);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(4.15, 1.2, 18), stdMat('#b8bcba', 0.45, 0.4));
      cap.position.set(fx, gy + 9.65, fz);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(4.05, 4.05, 0.7, 18), stdMat('#9b4a3a', 0.6, 0.2));
      band.position.set(fx, gy + 6.4, fz);
      this.group.add(tank, cap, band);
      setShadow(tank, true, true);
    }
    // parked aircraft rendered from the real flyable models, nose toward the apron
    const parked: Array<{ id: string; dx: number; dz: number; yaw: number }> = [
      { id: 'lark', dx: 30, dz: -74, yaw: Math.PI / 2 + 0.05 },
      { id: 'zephyr', dx: 30, dz: -38, yaw: Math.PI / 2 - 0.04 },
      { id: 'atlas', dx: 32, dz: 58, yaw: Math.PI / 2 + 0.03 },
    ];
    for (const p of parked) {
      const preset = AIRCRAFT_PRESETS.find((x) => x.id === p.id) ?? AIRCRAFT_PRESETS[0];
      const ac = new AircraftModel(this.glowTex, false);
      ac.applyPreset(preset);
      ac.group.position.set(apronX + p.dx, gy + 0.1 + WHEEL_OFFSET, apronZ + p.dz);
      ac.group.rotation.y = p.yaw;
      ac.group.updateMatrixWorld(true);
      setShadow(ac.group, true, false);
      this.group.add(ac.group);
    }

    // runway edge lights
    const pts: number[] = [];
    for (let z = A.z - A.runwayHalfLen; z <= A.z + A.runwayHalfLen; z += 55) {
      for (const side of [-1, 1]) pts.push(A.x + side * (A.runwayHalfWidth + 3.5), gy + 0.7, z);
    }
    // threshold bars (white/green) and approach lights
    for (let k = -4; k <= 4; k++) {
      pts.push(A.x + k * 4.4, gy + 0.7, A.z - A.runwayHalfLen - 8);
      pts.push(A.x + k * 4.4, gy + 0.7, A.z + A.runwayHalfLen + 8);
    }
    // apron & taxi lights
    for (let i = 0; i < 10; i++) pts.push(A.x + 42 + (i % 2 ? 14 : -14), gy + 0.8, A.z - 250 + i * 52);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.runwayMat = new THREE.PointsMaterial({ map: this.glowTex, color: '#ffd596', size: 9, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
    const rp = new THREE.Points(pg, this.runwayMat);
    rp.frustumCulled = false;
    rp.renderOrder = 6;
    this.group.add(rp);

    // apron floodlight masts (pole + lamp head + additive glow that fades in at night)
    const floodMat = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ffd9a0', transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
    const mastPole = stdMat('#5a6068', 0.55, 0.55);
    const lampMat = stdMat('#d9c7a2', 0.5, 0.2);
    for (const [dx, dz] of [[-64, -112], [-64, 10], [24, -100], [24, 10]]) {
      const mx = apronX + dx, mz = apronZ + dz;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 15, 8), mastPole);
      pole.position.set(mx, gy + 7.5, mz);
      const head = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 0.9), mastPole);
      head.position.set(mx, gy + 15.1, mz);
      for (const k of [-1.05, 0, 1.05]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.18, 0.7), lampMat);
        lamp.position.set(mx + k, gy + 14.86, mz);
        this.group.add(lamp);
      }
      this.group.add(pole, head);
      setShadow(pole, true, false);
      const sp = new THREE.Sprite(floodMat);
      sp.position.set(mx, gy + 14.8, mz);
      sp.scale.set(30, 30, 1);
      sp.renderOrder = 6;
      this.group.add(sp);
    }
    this.glowSpriteMats.push(floodMat);
  }
  private towerCabMat: THREE.MeshStandardMaterial | null = null;
  private airportBeaconMat: THREE.MeshBasicMaterial | null = null;
  private towerCabX = 0; private towerCabY = 0; private towerCabZ = 0;

  // =========================================================================
  // 新港城 metropolitan area
  // =========================================================================
  private buildCity(): void {
    const C = CITY;
    const baseY = C.baseElev;
    const rng = makeRng(20260418);
    const xs = [-1040, -800, -560, -320, -80, 160, 400, 640, 880, 1040].map((o) => C.x + o);
    const zs = [-860, -640, -420, -200, 20, 250, 470, 680, 880].map((o) => C.z + o);
    const landmark = { x: C.x + 140, z: C.z - 110 }; // (40, 4190)

    const insideFlat = (x: number, z: number, margin = 0.0) => {
      const dx = (x - C.x) / C.rx, dz = (z - C.z) / C.rz;
      return Math.sqrt(dx * dx + dz * dz) < 0.855 - margin;
    };
    const isPark = (x: number, z: number) => x > -840 && x < -420 && z > 4620 && z < 5000;
    const nearRiver = (x: number, z: number, margin: number) => Math.abs(z - cityRiverZ(x)) < margin;
    const nearLandmark = (x: number, z: number, r: number) => Math.hypot(x - landmark.x, z - landmark.z) < r;

    const roadSegs: Array<{ ax: number; az: number; bx: number; bz: number }> = [];
    const addSeg = (ax: number, az: number, bx: number, bz: number) => {
      if (Math.hypot(bx - ax, bz - az) > 6) roadSegs.push({ ax, az, bx, bz });
    };

    // vertical roads (along z) with gaps at the river -> bridges
    for (const x of xs) {
      const zMin = C.z - C.rz * 0.95, zMax = C.z + C.rz * 0.95;
      let runStart: number | null = null;
      for (let z = zMin; z <= zMax; z += 10) {
        const ok = insideFlat(x, z, 0.01) && !nearRiver(x, z, 62) && !nearLandmark(x, z, 44);
        if (ok && runStart === null) runStart = z;
        if ((!ok || z + 10 > zMax) && runStart !== null) {
          const end = ok ? z : z - 10;
          if (end - runStart > 20) addSeg(x, runStart, x, end);
          runStart = null;
        }
      }
    }
    // horizontal roads (along x) avoiding river & landmark
    for (const z of zs) {
      const xMin = C.x - C.rx * 0.92, xMax = C.x + C.rx * 0.92;
      let runStart: number | null = null;
      for (let x = xMin; x <= xMax; x += 10) {
        const ok = insideFlat(x, z, 0.012) && !nearRiver(x, z, 62) && !nearLandmark(x, z, 44);
        if (ok && runStart === null) runStart = x;
        if ((!ok || x + 10 > xMax) && runStart !== null) {
          const end = ok ? x : x - 10;
          if (end - runStart > 20) addSeg(runStart, z, end, z);
          runStart = null;
        }
      }
    }

    // --- instanced road geometry ---
    const segCount = roadSegs.length;
    const roadBox = new THREE.BoxGeometry(1, 1, 1);
    const roadIM = new THREE.InstancedMesh(roadBox, stdMat('#2b2f37', 0.86, 0.04), segCount);
    const walkIM = new THREE.InstancedMesh(roadBox, stdMat('#8d9197', 0.88, 0.02), segCount);
    const dummy = new THREE.Object3D();
    const dashPositions: Array<{ x: number; z: number; ry: number }> = [];
    for (let i = 0; i < segCount; i++) {
      const s = roadSegs[i];
      const dx = s.bx - s.ax, dz = s.bz - s.az;
      const len = Math.hypot(dx, dz);
      const alongX = Math.abs(dx) > Math.abs(dz);
      const cx = (s.ax + s.bx) / 2, cz = (s.az + s.bz) / 2;
      // sidewalk base
      dummy.position.set(cx, baseY + 0.06, cz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(alongX ? len + 5 : 25, 0.12, alongX ? 25 : len + 5);
      dummy.updateMatrix(); walkIM.setMatrixAt(i, dummy.matrix);
      // asphalt top
      dummy.position.set(cx, baseY + 0.17, cz);
      dummy.scale.set(alongX ? len : 16, 0.14, alongX ? 16 : len);
      dummy.updateMatrix(); roadIM.setMatrixAt(i, dummy.matrix);
      // lane dashes
      const steps = Math.floor(len / 14);
      for (let k = 0; k <= steps; k++) {
        const t = steps === 0 ? 0.5 : k / steps;
        dashPositions.push({ x: s.ax + dx * t, z: s.az + dz * t, ry: alongX ? 0 : Math.PI / 2 });
      }
    }
    roadIM.instanceMatrix.needsUpdate = true; walkIM.instanceMatrix.needsUpdate = true;
    roadIM.receiveShadow = true; walkIM.receiveShadow = true;
    roadIM.frustumCulled = false; walkIM.frustumCulled = false;
    this.group.add(walkIM, roadIM);
    const laneMat = stdMat('#d9d4c4', 0.8, 0);
    const laneIM = new THREE.InstancedMesh(roadBox, laneMat, dashPositions.length);
    for (let i = 0; i < dashPositions.length; i++) {
      const d = dashPositions[i];
      dummy.position.set(d.x, baseY + 0.25, d.z);
      dummy.rotation.set(0, d.ry, 0);
      dummy.scale.set(d.ry === 0 ? 4.2 : 0.34, 0.03, d.ry === 0 ? 0.34 : 4.2);
      dummy.updateMatrix(); laneIM.setMatrixAt(i, dummy.matrix);
    }
    laneIM.instanceMatrix.needsUpdate = true; laneIM.frustumCulled = false;
    this.group.add(laneIM);

    // --- bridges ---
    const bridgeMat = stdMat('#bfc4c9', 0.72, 0.12);
    const bridgeDeckMat = stdMat('#343942', 0.84, 0.04);
    const archMat = stdMat('#d6d3ca', 0.55, 0.3);
    const bridges: Array<{ x: number; z: number }> = [];
    for (const x of xs) {
      const zr = cityRiverZ(x);
      if (!insideFlat(x, zr, 0.03) || nearLandmark(x, zr, 30)) continue;
      const bridge = new THREE.Group();
      const deck = new THREE.Mesh(new THREE.BoxGeometry(20, 1.1, 132), bridgeDeckMat);
      deck.position.set(0, 0.2, 0);
      bridge.add(deck);
      for (const sx of [-11, 11]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.25, 132), bridgeMat);
        rail.position.set(sx, 1.25, 0);
        bridge.add(rail);
        // arch ribs
        const arch = new THREE.Mesh(new THREE.TorusGeometry(33, 0.55, 6, 26, Math.PI), archMat);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(sx, 0.9, 0);
        arch.scale.set(1, 0.95, 1);
        bridge.add(arch);
        for (let k = -2; k <= 2; k++) {
          if (k === 0) continue;
          const hh = Math.sqrt(Math.max(0, 33 * 33 - (k * 14) * (k * 14)));
          const rod = new THREE.Mesh(new THREE.BoxGeometry(0.22, hh, 0.22), archMat);
          rod.position.set(sx, 1.2 + hh / 2, k * 14);
          bridge.add(rod);
        }
      }
      // piers
      for (const pz of [-22, 22]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(26, 15, 5), bridgeMat);
        pier.position.set(0, -7.2, pz);
        bridge.add(pier);
      }
      bridge.position.set(x, baseY, zr);
      setShadow(bridge, this.quality >= 2, true);
      this.group.add(bridge);
      bridges.push({ x, z: zr });
    }

    // --- buildings ---
    interface BldInst { x: number; z: number; w: number; h: number; d: number; color: string; seed: number; roof: boolean }
    const blds: BldInst[] = [];
    const palette = ['#72808f', '#8b949d', '#b4a48f', '#cfd2d0', '#4b687b', '#546f8f', '#5b636d', '#9c7f68', '#dfe0da', '#667a86', '#3f5669'];
    const innerW = 230 - 36, innerD = 220 - 36;
    for (let bi = 0; bi < xs.length - 1; bi++) {
      for (let bj = 0; bj < zs.length - 1; bj++) {
        const xL = xs[bi], xR = xs[bi + 1], zT = zs[bj], zB = zs[bj + 1];
        const bcx = (xL + xR) / 2, bcz = (zT + zB) / 2;
        if (!insideFlat(bcx, bcz, 0.015)) continue;
        if (isPark(bcx, bcz) || nearRiver(bcx, bcz, 118) || nearLandmark(bcx, bcz, 82)) continue;
        const distCore = Math.hypot(bcx - landmark.x, bcz - landmark.z);
        const zone = distCore < 360 ? 0 : distCore < 800 ? 1 : 2;
        const slotW = innerW / 2, slotD = innerD / 2;
        const occBase = zone === 0 ? 0.96 : zone === 1 ? 0.82 : 0.68;
        for (let sx = -1; sx <= 1; sx += 2) {
          for (let sz = -1; sz <= 1; sz += 2) {
            if (rng() > occBase) continue;
            const px = bcx + sx * slotW * 0.5, pz = bcz + sz * slotD * 0.52;
            const w = 50 + rng() * (slotW - 62);
            const dpt = 44 + rng() * (slotD - 54);
            // footprint must clear river, park, landmark and stay on flat land
            const nearR = nearRiver(px, pz, 88 + Math.max(w, dpt) * 0.38);
            if (nearR || isPark(px, pz) || nearLandmark(px, pz, 62 + Math.max(w, dpt) * 0.55)) continue;
            if (!insideFlat(px + w / 2, pz + dpt / 2, 0.012) || !insideFlat(px - w / 2, pz - dpt / 2, 0.012) || !insideFlat(px + w / 2, pz - dpt / 2, 0.012) || !insideFlat(px - w / 2, pz + dpt / 2, 0.012)) continue;
            let hMax: number;
            if (zone === 0) hMax = lerp(340, 150, distCore / 360);
            else if (zone === 1) hMax = lerp(150, 62, (distCore - 360) / 440);
            else hMax = 26 + 40 * smoothstep(1150, 800, distCore);
            let h = 20 + Math.pow(rng(), zone === 0 ? 0.42 : 0.72) * hMax;
            // signature supertalls near the core
            if (zone === 0 && rng() > 0.62) h = Math.max(h, 205 + rng() * 130);
            if (zone === 1 && rng() > 0.86) h = Math.max(h, 140 + rng() * 65);
            h = Math.round(h / 2) * 2;
            blds.push({ x: px, z: pz, w, h, d: dpt, color: palette[Math.floor(rng() * palette.length)], seed: rng() * 10, roof: rng() > 0.25 });
          }
        }
      }
    }
    // A few hero towers placed manually around the landmark for a recognizable skyline
    const hero: Array<[number, number, number, number, number, string]> = [
      [landmark.x - 155, landmark.z + 55, 66, 286, 62, '#5a7388'],
      [landmark.x + 150, landmark.z - 95, 60, 245, 58, '#7d8b96'],
      [landmark.x - 72, landmark.z - 150, 56, 218, 54, '#4b6478'],
      [landmark.x + 175, landmark.z + 88, 64, 190, 58, '#b4a48f'],
    ];
    for (const [x, z, w, h, d, color] of hero) {
      if (insideFlat(x, z, 0.03) && !nearRiver(x, z, 100) && !nearLandmark(x, z, 92)) blds.push({ x, z, w, h, d, color, seed: rng() * 10, roof: true });
    }

    const bMeshGeo = new THREE.BoxGeometry(1, 1, 1);
    bMeshGeo.translate(0, 0.5, 0);
    const sizes = new Float32Array(blds.length * 3);
    const seeds = new Float32Array(blds.length);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.58, metalness: 0.22, emissive: 0x000000 });
    const bldUniforms = this.bldUniforms;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uBldNight = bldUniforms.uBldNight;
      shader.uniforms.uBldDay = bldUniforms.uBldDay;
      shader.uniforms.uBldTime = bldUniforms.uBldTime;
      shader.vertexShader = BUILDING_VERT_PARS + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + BUILDING_VERT_BODY);
      shader.fragmentShader = BUILDING_FRAG_PARS + shader.fragmentShader
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + BUILDING_FRAG_WINDOWS)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + BUILDING_FRAG_EMISSIVE);
      this.bldShaderBound = true;
    };
    mat.customProgramCacheKey = () => 'skybound-buildings-v3';
    const bIM = new THREE.InstancedMesh(bMeshGeo, mat, blds.length);
    const col = new THREE.Color();
    const mechList: Array<{ x: number; y: number; z: number; w: number; h: number; d: number }> = [];
    for (let i = 0; i < blds.length; i++) {
      const b = blds[i];
      dummy.position.set(b.x, baseY, b.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      bIM.setMatrixAt(i, dummy.matrix);
      col.set(b.color); bIM.setColorAt(i, col);
      sizes[i * 3] = b.w; sizes[i * 3 + 1] = b.h; sizes[i * 3 + 2] = b.d;
      seeds[i] = b.seed;
      if (b.roof && b.h > 40) {
        mechList.push({ x: b.x, y: baseY + b.h, z: b.z, w: b.w * (0.3 + 0.2 * hashInt(i, 3, 71)), h: 4 + hashInt(i, 5, 72) * 9, d: b.d * (0.3 + 0.2 * hashInt(i, 7, 73)) });
        if (b.h > 190) mechList.push({ x: b.x + (hashInt(i, 1, 44) - 0.5) * b.w * 0.3, y: baseY + b.h + 9, z: b.z + (hashInt(i, 2, 44) - 0.5) * b.d * 0.3, w: 3.4, h: 24 + hashInt(i, 4, 44) * 16, d: 3.4 });
      }
    }
    bMeshGeo.setAttribute('aBldSize', new THREE.InstancedBufferAttribute(sizes, 3));
    bMeshGeo.setAttribute('aBldSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    bIM.instanceMatrix.needsUpdate = true;
    if (bIM.instanceColor) bIM.instanceColor.needsUpdate = true;
    bIM.castShadow = this.quality >= 2;
    bIM.receiveShadow = true;
    bIM.frustumCulled = false;
    bIM.name = 'city-buildings';
    this.group.add(bIM);
    this.buildingMesh = bIM;

    // rooftop mechanical boxes + antenna spires
    const mechIM = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), stdMat('#565c64', 0.75, 0.25), mechList.length);
    for (let i = 0; i < mechList.length; i++) {
      const m = mechList[i];
      dummy.position.set(m.x, m.y + m.h / 2, m.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(m.w, m.h, m.d);
      dummy.updateMatrix(); mechIM.setMatrixAt(i, dummy.matrix);
    }
    mechIM.instanceMatrix.needsUpdate = true;
    mechIM.frustumCulled = false;
    mechIM.castShadow = this.quality >= 2;
    this.group.add(mechIM);

    // --- 星港塔 landmark ---
    this.buildXinggangTower(landmark.x, baseY, landmark.z);

    // --- central park & pond ---
    {
      const parkGeo = this.buildHeightHuggingPlane(-860, 4590, 480, 420, 16, 14, 0.16);
      const lawn = new THREE.Mesh(parkGeo, stdMat('#5d8a4a', 0.95, 0));
      lawn.receiveShadow = true;
      this.group.add(lawn);
      // walking paths radiating around the pond
      const pathMat = stdMat('#c9b99a', 0.9, 0);
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + 0.4;
        const len = 205;
        const geo = this.buildHeightHuggingPlane(-640 + Math.cos(a) * 95 - len / 2, 4780 + Math.sin(a) * 95 - 9, len, 14, 12, 1, 0.28);
        const p = new THREE.Mesh(geo, pathMat);
        // buildHeightHuggingPlane aligns to world axes; for variety just rotate around pond? keep axis aligned minor
        (p as THREE.Mesh).rotation.y = 0;
        void p;
      }
      // trees in the park (instanced broadleaf + pine)
      const { geos, material } = buildVegetationAssets();
      const count = 54;
      const leaves = new THREE.InstancedMesh(geos.broadleaf, material, count);
      const prng = makeRng(8802);
      let placed = 0;
      let guard = 0;
      while (placed < count && guard++ < 400) {
        const x = -855 + prng() * 465, z = 4610 + prng() * 380;
        const dPond = Math.hypot(x + 640, z - 4780);
        if (dPond < 112) continue;
        if (z < 4600) continue;
        const y = heightAt(x, z);
        const isPine = prng() < 0.25;
        dummy.position.set(x, y - 0.15, z);
        dummy.rotation.set(0, prng() * 6.28, 0);
        const s = (isPine ? 0.55 : 0.6) + prng() * 0.45;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        if (isPine) {
          // add to a second mesh via negative scale trick is messy; render broadleaf for all, vary colour
        }
        leaves.setMatrixAt(placed, dummy.matrix);
        col.setRGB(0.85 + prng() * 0.15, 1.0 + prng() * 0.05, 0.8 + prng() * 0.15);
        leaves.setColorAt(placed, col);
        placed++;
      }
      leaves.count = placed;
      leaves.instanceMatrix.needsUpdate = true;
      if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
      leaves.computeBoundingSphere();
      leaves.castShadow = this.quality >= 2;
      leaves.receiveShadow = true;
      this.group.add(leaves);
      // small pavilion
      const pav = new THREE.Group();
      const roof = new THREE.Mesh(new THREE.ConeGeometry(9, 5, 8), stdMat('#9b4a3c', 0.8, 0.05));
      roof.position.y = 8.5;
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 6, 6), stdMat('#e4ddcc', 0.8, 0));
        post.position.set(Math.cos(a) * 6.2, 3, Math.sin(a) * 6.2);
        pav.add(post);
      }
      pav.add(roof);
      const py = heightAt(-760, 4910);
      pav.position.set(-760, py, 4910);
      this.group.add(pav);
    }

    // --- street lamps at intersections and along avenues ---
    {
      const lamps: number[] = [];
      for (let i = 0; i < xs.length; i++) {
        for (let j = 0; j < zs.length; j++) {
          const x = xs[i], z = zs[j];
          if (!insideFlat(x, z, 0.03)) continue;
          for (const dx of [-9.5, 9.5]) for (const dz of [-9.5, 9.5]) {
            if (!nearRiver(x, z, 12)) lamps.push(x + dx, baseY + 9.0, z + dz);
          }
        }
      }
      for (const b of bridges) {
        lamps.push(b.x - 11, baseY + 10, b.z - 40, b.x - 11, baseY + 10, b.z + 40, b.x + 11, baseY + 10, b.z - 40, b.x + 11, baseY + 10, b.z + 40);
      }
      // along river promenade
      for (let x = C.x - 1050; x <= C.x + 1000; x += 110) {
        for (const side of [-1, 1]) {
          const z = cityRiverZ(x) + side * 95;
          if (insideFlat(x, z, 0.03)) lamps.push(x, baseY + 8.2, z);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(lamps, 3));
      this.streetMat = new THREE.PointsMaterial({ map: this.glowTex, color: '#ffc26b', size: 13, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
      const pts = new THREE.Points(g, this.streetMat);
      pts.frustumCulled = false;
      pts.renderOrder = 6;
      this.group.add(pts);
    }

    // --- moving traffic (headlights / taillights) ---
    {
      const N = 150;
      const positions = new Float32Array(N * 3);
      const colors = new Float32Array(N * 3);
      const crng = makeRng(4433);
      const vRoads = xs.filter((x) => insideFlat(x, C.z, 0.03));
      const hRoads = zs.filter((z) => insideFlat(C.x, z, 0.03));
      for (let i = 0; i < N; i++) {
        const vertical = crng() < 0.58;
        if (vertical) {
          const line = vRoads[Math.floor(crng() * vRoads.length)];
          const zr = cityRiverZ(line);
          const dir = crng() < 0.5 ? 1 : -1;
          this.carData.push({ axis: 'z', line, pos: C.z - 900 + crng() * 1800, speed: (14 + crng() * 12) * dir, min: C.z - 980, max: C.z + 980, lane: dir > 0 ? 4.2 : -4.2 });
          if (dir > 0) { colors[i * 3] = 1; colors[i * 3 + 1] = 0.93; colors[i * 3 + 2] = 0.8; } else { colors[i * 3] = 1; colors[i * 3 + 1] = 0.22; colors[i * 3 + 2] = 0.12; }
          void zr;
        } else {
          const line = hRoads[Math.floor(crng() * hRoads.length)];
          const dir = crng() < 0.5 ? 1 : -1;
          this.carData.push({ axis: 'x', line, pos: C.x - 1050 + crng() * 2100, speed: (14 + crng() * 12) * dir, min: C.x - 1100, max: C.x + 1100, lane: dir > 0 ? 4.2 : -4.2 });
          if (dir > 0) { colors[i * 3] = 1; colors[i * 3 + 1] = 0.93; colors[i * 3 + 2] = 0.8; } else { colors[i * 3] = 1; colors[i * 3 + 1] = 0.22; colors[i * 3 + 2] = 0.12; }
        }
      }
      this.carGeom = new THREE.BufferGeometry();
      this.carGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      this.carGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      this.carGeom.boundingSphere = new THREE.Sphere(new THREE.Vector3(C.x, baseY, C.z), 2000);
      this.carMat = new THREE.PointsMaterial({ map: this.glowTex, size: 8, sizeAttenuation: true, transparent: true, opacity: 0, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
      const cars = new THREE.Points(this.carGeom, this.carMat);
      cars.frustumCulled = false;
      cars.renderOrder = 6;
      this.group.add(cars);
      this.updateTrafficPositions(0);
    }
  }

  private buildHeightHuggingPlane(x0: number, z0: number, w: number, d: number, sx: number, sz: number, lift: number): THREE.BufferGeometry {
    const nx = sx + 1, nz = sz + 1;
    const pos = new Float32Array(nx * nz * 3);
    const uv = new Float32Array(nx * nz * 2);
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const x = x0 + (i / sx) * w, z = z0 + (j / sz) * d;
        const idx = j * nx + i;
        pos[idx * 3] = x; pos[idx * 3 + 1] = heightAt(x, z) + lift; pos[idx * 3 + 2] = z;
        uv[idx * 2] = i / sx; uv[idx * 2 + 1] = j / sz;
      }
    }
    const index: number[] = [];
    for (let j = 0; j < sz; j++) for (let i = 0; i < sx; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d2 = c + 1;
      index.push(a, c, b, b, c, d2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    return geo;
  }

  private updateTrafficPositions(dt: number): void {
    const pos = this.carGeom.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const baseY = CITY.baseElev + 0.95;
    for (let i = 0; i < this.carData.length; i++) {
      const c = this.carData[i];
      c.pos += c.speed * dt;
      if (c.pos > c.max) c.pos = c.min;
      if (c.pos < c.min) c.pos = c.max;
      // avoid the river gap visually (skip on bridge deck which is continuous)
      if (c.axis === 'z') {
        arr[i * 3] = c.line + c.lane;
        arr[i * 3 + 1] = baseY;
        arr[i * 3 + 2] = c.pos;
      } else {
        let z = c.line + c.lane;
        if (Math.abs(z - cityRiverZ(c.pos)) < 14) z = cityRiverZ(c.pos) + Math.sign(c.lane) * 14;
        arr[i * 3] = c.pos;
        arr[i * 3 + 1] = baseY;
        arr[i * 3 + 2] = z;
      }
    }
    pos.needsUpdate = true;
  }

  private buildXinggangTower(x: number, baseY: number, z: number): void {
    const g = new THREE.Group();
    g.name = 'xinggang-tower';
    const steel = stdMat('#c8d2dc', 0.35, 0.75);
    const darkSteel = stdMat('#3c4c5c', 0.42, 0.6);
    const glass = stdMat('#1f4566', 0.12, 0.82);
    // podium
    const podium = new THREE.Mesh(new THREE.CylinderGeometry(40, 46, 24, 24), stdMat('#5c6f80', 0.35, 0.45));
    podium.position.y = 12;
    g.add(podium);
    const podiumBand = new THREE.Mesh(new THREE.CylinderGeometry(40.6, 40.6, 3.2, 24), stdMat('#ffcf8a', 0.4, 0.2, { emissive: new THREE.Color('#ffb45c'), emissiveIntensity: 0 }));
    podiumBand.position.y = 21;
    (podiumBand.material as THREE.MeshStandardMaterial).userData.towerBand = true;
    this.towerBandMats.push(podiumBand.material as THREE.MeshStandardMaterial);
    g.add(podiumBand);
    // tapered shaft in three sections
    const sections: Array<[number, number, number, number]> = [
      [24, 18, 48, 205], [18, 13, 300, 110], [13, 8.5, 410, 72],
    ];
    for (const [rb, rt, yBase, h] of sections) {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 20, 1, true), glass);
      shaft.position.y = yBase + h / 2;
      shaft.castShadow = this.quality >= 2;
      shaft.receiveShadow = true;
      g.add(shaft);
      // vertical fins
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(1.1, h, 2.2), steel);
        const rMid = (rb + rt) / 2 + 0.6;
        fin.position.set(Math.cos(a) * rMid, yBase + h / 2, Math.sin(a) * rMid);
        fin.rotation.y = -a + Math.PI / 2;
        fin.castShadow = this.quality >= 2;
        g.add(fin);
      }
    }
    // glowing window bands along the shaft
    const bandYs = [58, 96, 134, 172, 210, 246, 282, 318, 352, 386, 420, 452];
    for (let i = 0; i < bandYs.length; i++) {
      const yy = bandYs[i];
      let rad: number;
      if (yy < 205) rad = lerp(24, 18, (yy - 24) / 181);
      else if (yy < 300) rad = lerp(18, 13, (yy - 205) / 95);
      else rad = lerp(13, 8.5, (yy - 300) / 110);
      const band = new THREE.Mesh(new THREE.TorusGeometry(rad + 0.25, 0.52, 6, 32), stdMat('#ffd08a', 0.4, 0.3, { emissive: new THREE.Color('#ffb45c'), emissiveIntensity: 0 }));
      band.rotation.x = Math.PI / 2;
      band.position.y = yy;
      this.towerBandMats.push(band.material as THREE.MeshStandardMaterial);
      g.add(band);
    }
    // observation deck (y 300-316)
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(27, 21, 15, 24), steel);
    deck.position.y = 301;
    g.add(deck);
    const deckGlass = new THREE.Mesh(new THREE.CylinderGeometry(27.3, 21.4, 6.2, 24, 1, true), glass);
    deckGlass.position.y = 302;
    g.add(deckGlass);
    const deckGlow = new THREE.Mesh(new THREE.CylinderGeometry(27.6, 21.6, 2.6, 24, 1, true), basicMat('#ffc06a', 0.0, { blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    deckGlow.position.y = 303.5;
    this.towerGlowMats.push(deckGlow.material as THREE.MeshBasicMaterial);
    g.add(deckGlow);
    const deckCap = new THREE.Mesh(new THREE.CylinderGeometry(29, 28, 2.2, 24), darkSteel);
    deckCap.position.y = 309.6;
    g.add(deckCap);
    // crown + spire
    const crown = new THREE.Mesh(new THREE.ConeGeometry(9, 26, 16), steel);
    crown.position.y = 447;
    g.add(crown);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.8, 78, 8), steel);
    spire.position.y = 498;
    g.add(spire);
    // aviation beacon
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), basicMat('#ff5a4a', 1, { fog: false }));
    beacon.position.y = 539;
    this.beaconMat = beacon.material as THREE.MeshBasicMaterial;
    g.add(beacon);
    const bGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ff7a5c', transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const bGlow = new THREE.Sprite(bGlowMat);
    bGlow.position.y = 539; bGlow.scale.set(14, 14, 1);
    this.towerBeaconGlow = bGlowMat;
    g.add(bGlow);
    // crown ring glow
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.45, 6, 24), basicMat('#ffe1a8', 0.0, { blending: THREE.AdditiveBlending, depthWrite: false }));
    crownRing.rotation.x = Math.PI / 2; crownRing.position.y = 436;
    this.towerGlowMats.push(crownRing.material as THREE.MeshBasicMaterial);
    g.add(crownRing);

    g.position.set(x, baseY, z);
    setShadow(g, this.quality >= 2, true);
    this.group.add(g);
  }
  private towerBandMats: THREE.MeshStandardMaterial[] = [];
  private towerGlowMats: THREE.MeshBasicMaterial[] = [];
  private towerBeaconGlow: THREE.SpriteMaterial | null = null;

  // =========================================================================
  // Harbor + lighthouse (coast computed dynamically)
  // =========================================================================
  private buildHarbor(): void {
    // find the coastline south-east of the city along z ~ 4580
    const hz = 4610;
    let coastX = 2650;
    for (let x = 1600; x < 3600; x += 6) {
      if (heightAt(x, hz) < 0.4) { coastX = x; break; }
    }
    const hx = coastX - 25;
    const pierStart = hx - 70;
    const pierEnd = hx + 250;
    const pierY = 4.6;
    const concrete = stdMat('#aaa9a3', 0.86, 0.02);
    const concreteDark = stdMat('#6f7276', 0.9, 0.02);
    // land connection ramp from city plain down to pier
    const landY = heightAt(pierStart - 30, hz);
    const rampLen = 110;
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(rampLen, 2.2, 44), concreteDark);
    ramp.position.set(pierStart - rampLen / 2 + 30, (pierY + landY) / 2 - 0.5, hz);
    ramp.rotation.z = Math.atan2(landY - pierY, rampLen);
    ramp.receiveShadow = true;
    this.group.add(ramp);
    // main pier deck
    const deckLen = pierEnd - pierStart;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(deckLen, 2.4, 46), concrete);
    deck.position.set((pierStart + pierEnd) / 2, pierY, hz);
    deck.receiveShadow = true;
    deck.castShadow = this.quality >= 2;
    this.group.add(deck);
    // pier planking stripes & bollards
    for (let i = 0; i < 10; i++) {
      const px = pierStart + 40 + i * (deckLen - 60) / 9;
      if (px > pierStart + 60) {
        for (const pz of [hz - 21.5, hz + 21.5]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 18, 8), concreteDark);
          post.position.set(px, -6.5, pz);
          this.group.add(post);
        }
      }
    }
    // quay buildings (warehouses with pitched roofs)
    const wallMat = stdMat('#d9d3c5', 0.85, 0.02);
    const roofM = stdMat('#8a4a3d', 0.8, 0.02);
    for (let i = 0; i < 2; i++) {
      const bx = pierStart - 20 + i * 46, bz = hz - 68 - i * 8;
      const by = heightAt(bx, bz);
      const wh = new THREE.Mesh(new THREE.BoxGeometry(38, 14, 28), wallMat);
      wh.position.set(bx, by + 7, bz);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(15.5, 15.5, 40, 3, 1, false), roofM);
      roof.rotation.z = Math.PI / 2; roof.rotation.y = 0; roof.scale.set(1, 1, 0.62);
      roof.position.set(bx, by + 15.5, bz);
      this.group.add(wh, roof);
      setShadow(wh, true, true); setShadow(roof, true, true);
    }
    // gantry cranes on the pier
    const craneMat = stdMat('#e0863a', 0.6, 0.35);
    for (let i = 0; i < 2; i++) {
      const cx = pierStart + 125 + i * 82;
      const crane = new THREE.Group();
      for (const sx of [-7, 7]) for (const sz of [-8, 8]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.4, 34, 1.4), craneMat);
        leg.position.set(sx, 17, sz);
        crane.add(leg);
      }
      const top = new THREE.Mesh(new THREE.BoxGeometry(17, 2, 19), craneMat); top.position.y = 34; crane.add(top);
      const boom = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 54), craneMat); boom.position.set(0, 37, 4); crane.add(boom);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 7), stdMat('#dfe3e6', 0.5, 0.3)); cab.position.set(0, 30, 0); crane.add(cab);
      crane.position.set(cx, pierY + 1.2, hz + 26);
      setShadow(crane, true, true);
      this.group.add(crane);
    }
    // moored boats
    for (let i = 0; i < 4; i++) {
      const boat = this.makeBoat(i);
      boat.position.set(pierStart + 75 + i * 49, 0.45, hz + (i % 2 ? 39 : -39));
      boat.rotation.y = (i % 2 ? 0 : Math.PI) + (i - 1.5) * 0.06;
      this.group.add(boat);
    }

    // lighthouse at the end of the pier
    const lx = coastX + 258, lz = hz, ly = pierY + 1.2;
    this.lighthousePos.set(lx, ly, lz);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 6.2, 36, 20), stdMat('#f1efe8', 0.7, 0.05));
    tower.position.set(lx, ly + 18, lz);
    const stripe1 = new THREE.Mesh(new THREE.CylinderGeometry(5.05, 5.55, 6, 20), stdMat('#c94b3f', 0.65, 0.05));
    stripe1.position.set(lx, ly + 11, lz);
    const stripe2 = new THREE.Mesh(new THREE.CylinderGeometry(4.25, 4.6, 5, 20), stdMat('#c94b3f', 0.65, 0.05));
    stripe2.position.set(lx, ly + 26, lz);
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 1.4, 20), stdMat('#3b4650', 0.5, 0.5));
    gallery.position.set(lx, ly + 36.6, lz);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 5.2, 16), stdMat('#ffe2a8', 0.2, 0.3, { emissive: new THREE.Color('#ffc76a'), emissiveIntensity: 0 }));
    lantern.position.set(lx, ly + 39.6, lz);
    this.towerBandMats.push(lantern.material as THREE.MeshStandardMaterial);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(4.4, 4.6, 16), stdMat('#c94b3f', 0.55, 0.2));
    cap.position.set(lx, ly + 44.4, lz);
    setShadow(tower, true, true); setShadow(stripe1, true, true); setShadow(stripe2, true, true);
    this.group.add(tower, stripe1, stripe2, gallery, lantern, cap);
    const lanternGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ffd98a', transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const lanternGlow = new THREE.Sprite(lanternGlowMat);
    lanternGlow.position.set(lx, ly + 39.6, lz);
    lanternGlow.scale.set(42, 42, 1);
    lanternGlow.renderOrder = 7;
    this.group.add(lanternGlow);
    this.lighthouseGlowMat = lanternGlowMat;

    // rotating beams (two opposite cones)
    this.beamGroup.position.set(lx, ly + 39.6, lz);
    const beamGeo = new THREE.ConeGeometry(24, 520, 20, 1, true);
    beamGeo.translate(0, -260, 0);
    beamGeo.rotateZ(Math.PI / 2);
    this.beamMat = new THREE.MeshBasicMaterial({ color: '#fff0c4', transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false });
    const b1 = new THREE.Mesh(beamGeo, this.beamMat); b1.renderOrder = 7;
    const b2 = new THREE.Mesh(beamGeo, this.beamMat); b2.rotation.y = Math.PI; b2.renderOrder = 7;
    this.beamGroup.add(b1, b2);
    this.group.add(this.beamGroup);

    // harbor lamps
    const lamps: number[] = [];
    for (let i = 0; i < 8; i++) {
      const px = pierStart + 20 + i * (deckLen - 40) / 7;
      lamps.push(px, pierY + 2 + 9, hz - 21.5, px, pierY + 2 + 9, hz + 21.5);
    }
    // lamp posts (thin)
    for (let i = 0; i < 8; i++) {
      const px = pierStart + 20 + i * (deckLen - 40) / 7;
      for (const pz of [hz - 21.5, hz + 21.5]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 9.5, 5), stdMat('#596069', 0.6, 0.4));
        post.position.set(px, pierY + 5.8, pz);
        this.group.add(post);
      }
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.Float32BufferAttribute(lamps, 3));
    const hm = new THREE.PointsMaterial({ map: this.glowTex, color: '#ffd08a', size: 12, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
    const hp = new THREE.Points(pg, hm);
    hp.frustumCulled = false; hp.renderOrder = 6;
    this.group.add(hp);
    this.glowSpriteMats.push(hm as unknown as THREE.SpriteMaterial);
    this.harborLights = hp;

    // update lighthouse POI position to actual harbor
    const lp = this.pois.find((p) => p.id === 'lighthouse');
    if (lp) { lp.x = lx; lp.z = lz; }
  }
  private lighthouseGlowMat: THREE.SpriteMaterial | null = null;

  private makeBoat(idx: number): THREE.Group {
    const g = new THREE.Group();
    const hullColors = ['#e8e3d7', '#3d6b8a', '#d06a3c', '#f0eee8'];
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.4, 14, 8, 1, false, 0, Math.PI), stdMat(hullColors[idx % hullColors.length], 0.6, 0.05, { side: THREE.DoubleSide }));
    hull.rotation.x = Math.PI / 2; hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 1.7);
    hull.position.y = 1.4;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(5.5, 2.8, 4.4), stdMat('#f2f0e8', 0.6, 0.05));
    cabin.position.set(0, 4.2, -0.6);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 7, 5), stdMat('#d8d8d8', 0.5, 0.4));
    mast.position.set(0, 8.2, 1.2);
    g.add(hull, cabin, mast);
    return g;
  }

  // =========================================================================
  // Suburbs: low-density houses around the metropolis
  // =========================================================================
  private buildSuburbs(): void {
    const C = CITY;
    const rng = makeRng(6655);
    const bodyGeo = new THREE.BoxGeometry(1, 1, 1);
    bodyGeo.translate(0, 0.5, 0);
    const roofBase = new THREE.ConeGeometry(0.708, 1, 4);
    roofBase.rotateY(Math.PI / 4);
    roofBase.translate(0, 0.5, 0);
    const bodyMat = stdMat('#ffffff', 0.86, 0.02);
    const roofMat = stdMat('#ffffff', 0.82, 0.02);
    const wallCols = ['#e9dfcc', '#d8d5cd', '#e5d1bd', '#cfdbe0', '#eadfbf', '#d6c6b2', '#f0ece2'];
    const roofCols = ['#a2523d', '#8a4738', '#6d5a4e', '#4e5b66', '#b46245', '#7c5a4a'];
    const placed: Array<{ x: number; z: number; y: number; w: number; d: number; h: number; rh: number; ry: number; wc: string; rc: string }> = [];
    // concentric rings around the city edge
    for (let ring = 0; ring < 3; ring++) {
      const qBase = 1.12 + ring * 0.17;
      const count = ring === 0 ? 110 : 85;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + rng() * 0.05 + ring * 0.3;
        const q = qBase + (rng() - 0.5) * 0.13;
        const x = C.x + Math.cos(a) * q * C.rx;
        const z = C.z + Math.sin(a) * q * C.rz;
        if (x < -3900 && z > 1700 && z < 3000) continue; // keep clear of airport
        // don't spill into the bay/harbor
        if (x > 1500 && Math.abs(z - 4550) < 380) continue;
        const h = heightAt(x, z);
        if (h < 6 || h > 340) continue;
        if (Math.abs(x - (-5262)) < 260 && Math.abs(z - (-1235)) < 260) continue;
        const dx = 6;
        const slope = Math.hypot(heightAt(x + dx, z) - heightAt(x - dx, z), heightAt(x, z + dx) - heightAt(x, z - dx)) / (2 * dx);
        if (slope > 0.24) continue;
        if (Math.abs(z - cityRiverZ(x)) < 95 && x < CITY_RIVER.end + 100 && x > CITY_RIVER.start - 100) continue;
        // too close to another house?
        let bad = false;
        for (const p of placed) if (Math.hypot(p.x - x, p.z - z) < 34) { bad = true; break; }
        if (bad) continue;
        const w = 12 + rng() * 7, d = 10 + rng() * 5, hh = 5 + rng() * 3.2, rh = 3.6 + rng() * 2.2;
        placed.push({ x, z, y: h, w, d, h: hh, rh, ry: (rng() - 0.5) * 0.35 + (rng() < 0.5 ? 0 : Math.PI / 2), wc: wallCols[Math.floor(rng() * wallCols.length)], rc: roofCols[Math.floor(rng() * roofCols.length)] });
      }
    }
    // small town clusters along south grassland & north-east route
    const bodyIM = new THREE.InstancedMesh(bodyGeo, bodyMat, placed.length);
    const roofIM = new THREE.InstancedMesh(roofBase, roofMat, placed.length);
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < placed.length; i++) {
      const p = placed[i];
      dummy.position.set(p.x, p.y - 1.2, p.z);
      dummy.rotation.set(0, p.ry, 0);
      dummy.scale.set(p.w, p.h + 1.2, p.d);
      dummy.updateMatrix(); bodyIM.setMatrixAt(i, dummy.matrix);
      col.set(p.wc); bodyIM.setColorAt(i, col);
      dummy.position.set(p.x, p.y + p.h, p.z);
      dummy.scale.set((p.w + 2.2) / 1.414, p.rh, (p.d + 2.2) / 1.414);
      dummy.updateMatrix(); roofIM.setMatrixAt(i, dummy.matrix);
      col.set(p.rc); roofIM.setColorAt(i, col);
    }
    bodyIM.instanceMatrix.needsUpdate = true; roofIM.instanceMatrix.needsUpdate = true;
    if (bodyIM.instanceColor) bodyIM.instanceColor.needsUpdate = true;
    if (roofIM.instanceColor) roofIM.instanceColor.needsUpdate = true;
    bodyIM.castShadow = this.quality >= 2; roofIM.castShadow = this.quality >= 2;
    bodyIM.receiveShadow = true; roofIM.receiveShadow = true;
    bodyIM.frustumCulled = false; roofIM.frustumCulled = false;
    this.group.add(bodyIM, roofIM);
  }

  // =========================================================================
  // Per-frame updates (night lights, beacon, beams, mist, traffic)
  // =========================================================================
  update(dt: number, _time: number, env: Environment, _w: WeatherValues, _camPos: THREE.Vector3): void {
    this.time += dt;
    const night = env.cityLightFactor;
    // buildings
    this.bldUniforms.uBldNight.value = night;
    this.bldUniforms.uBldDay.value = env.dayFactor;
    this.bldUniforms.uBldTime.value = this.time;
    // street / traffic / runway lights
    if (this.streetMat) this.streetMat.opacity = clamp(night * 0.95, 0, 1);
    if (this.carMat) this.carMat.opacity = clamp(night * 0.9, 0, 1);
    if (this.runwayMat) this.runwayMat.opacity = clamp(night * 0.85 + env.overcast * 0.15, 0, 1) * smoothstep(0.72, 0.42, env.sunElevation / 60);
    for (const m of this.glowSpriteMats) m.opacity = clamp(night * 0.8, 0, 1) * (m.color.getHex() === 0xffd08a ? 0.9 : 0.55);
    // tower
    const pulse = 0.72 + 0.28 * Math.sin(this.time * 3.1);
    for (const m of this.towerBandMats) {
      m.emissiveIntensity = night * 3.4;
    }
    for (const m of this.towerGlowMats) {
      m.opacity = clamp(night * 0.55, 0, 0.7);
      m.color.set('#ffc06a');
    }
    if (this.beaconMat) this.beaconMat.color.setScalar(0.15 + night * 0.85).multiply(new THREE.Color('#ff5a4a'));
    if (this.towerBeaconGlow) this.towerBeaconGlow.opacity = (0.15 + night * 0.85) * pulse;
    if (this.towerCabMat) this.towerCabMat.emissiveIntensity = night * 1.9 + (env.overcast > 0.6 ? 0.4 : 0);
    if (this.airportBeaconMat) this.airportBeaconMat.color.setRGB(0.35 + night * 0.65, 0.12 + night * 0.2, 0.1 + night * 0.16);
    if (this.lighthouseGlowMat) this.lighthouseGlowMat.opacity = clamp(night * 0.9, 0, 0.9) * (0.85 + 0.15 * pulse);
    if (this.beamMat) this.beamMat.opacity = clamp(night * 0.2, 0, 0.22);
    this.beamGroup.rotation.y += dt * 0.55;

    // mist sprites drift
    for (const p of this.mistPuffs) {
      p.phase += dt;
      const s = Math.sin(p.phase * 0.5);
      p.sprite.position.x = p.base.x + Math.sin(p.phase * 0.23) * p.drift + s * 4;
      p.sprite.position.y = p.base.y + Math.sin(p.phase * 0.31 + 1) * p.rise + p.rise * 0.6;
      p.sprite.position.z = p.base.z + Math.cos(p.phase * 0.19) * p.drift;
      const sc = p.scale * (0.92 + 0.1 * Math.sin(p.phase * 0.37));
      p.sprite.scale.set(sc, sc, 1);
      const mat = p.sprite.material as THREE.SpriteMaterial;
      mat.opacity = (0.18 + 0.12 * Math.sin(p.phase * 0.42 + 2)) * (0.55 + 0.45 * env.dayFactor);
    }
    // traffic animation only when near city
    if (this.carMat && this.carMat.opacity > 0.01) this.updateTrafficPositions(dt);
  }
}

/** helper used in waterfall mist placement: samples t within [a,b] */
function liftRange(rng: () => number, a: number, b: number): number {
  return lerp(a, b, rng());
}
