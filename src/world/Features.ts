import * as THREE from 'three';
import {
  AIRPORT, CITY, POIS, VOLCANO, type PoiDef,
} from './config';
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
    const asphalt = stdMat('#343840', 0.88, 0.02);
    const apronX = A.x + 112, apronZ = A.z - 140;
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(170, 250), stdMat('#636870', 0.86, 0.02));
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(apronX, gy + 0.06, apronZ);
    apron.receiveShadow = true;
    this.group.add(apron);
    const taxi = new THREE.Mesh(new THREE.PlaneGeometry(24, 520), asphalt);
    taxi.rotation.x = -Math.PI / 2;
    taxi.position.set(A.x + 42, gy + 0.07, A.z + 10);
    this.group.add(taxi);
    const link1 = new THREE.Mesh(new THREE.PlaneGeometry(120, 24), asphalt);
    link1.rotation.x = -Math.PI / 2;
    link1.position.set(A.x + 100, gy + 0.072, A.z - 110);
    this.group.add(link1);
    const link2 = new THREE.Mesh(new THREE.PlaneGeometry(120, 24), asphalt);
    link2.rotation.x = -Math.PI / 2;
    link2.position.set(A.x + 100, gy + 0.072, A.z - 250);
    this.group.add(link2);

    // hangars
    const hangarMat = stdMat('#c9cdd2', 0.6, 0.35);
    const roofMat = stdMat('#3f5c78', 0.55, 0.4);
    const doorMat = stdMat('#4a5058', 0.7, 0.3);
    for (let i = 0; i < 2; i++) {
      const hx = apronX + 85, hz = apronZ - 55 + i * 90;
      const body = new THREE.Mesh(new THREE.BoxGeometry(58, 20, 62), hangarMat);
      body.position.set(hx, gy + 10, hz);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(31, 31, 60, 18, 1, false, 0, Math.PI), roofMat);
      roof.rotation.z = Math.PI / 2;
      roof.rotation.y = Math.PI / 2;
      roof.scale.set(1, 1, 0.42);
      roof.position.set(hx, gy + 20, hz);
      // door panel facing apron (west)
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.8, 15, 46), doorMat);
      door.position.set(hx - 29.4, gy + 8, hz);
      this.group.add(body, roof, door);
      setShadow(body, true, true); setShadow(roof, true, true);
    }
    // control tower
    {
      const tx = apronX + 35, tz = apronZ + 135;
      const base = new THREE.Mesh(new THREE.BoxGeometry(18, 30, 18), stdMat('#d8d5cd', 0.8, 0.05));
      base.position.set(tx, gy + 15, tz);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.5, 24, 12), stdMat('#c7c9cc', 0.7, 0.15));
      shaft.position.set(tx, gy + 42, tz);
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 7, 6, 12), stdMat('#203a52', 0.18, 0.65, { emissive: new THREE.Color('#ffbe6a'), emissiveIntensity: 0.0 }));
      cab.position.set(tx, gy + 57, tz);
      (cab.material as THREE.MeshStandardMaterial).userData.towerGlass = true;
      const cabRoof = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, 1.4, 12), stdMat('#e2e4e6', 0.6, 0.2));
      cabRoof.position.set(tx, gy + 60.6, tz);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 12, 6), stdMat('#d0d4d8', 0.5, 0.5));
      mast.position.set(tx, gy + 67, tz);
      this.group.add(base, shaft, cab, cabRoof, mast);
      setShadow(base, true, true); setShadow(shaft, true, true);
      this.towerCabMat = cab.material as THREE.MeshStandardMaterial;
      this.towerCabX = tx; this.towerCabY = gy + 57; this.towerCabZ = tz;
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
    // fuel tanks
    for (let i = 0; i < 2; i++) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 9, 14), stdMat('#dfe1e1', 0.55, 0.35));
      tank.position.set(apronX + 58, gy + 4.5, apronZ + 72 + i * 13);
      this.group.add(tank);
    }
    // parked light aircraft (static, low-poly silhouettes)
    const parkColors = ['#f2efe6', '#f4d8a0', '#dfe8f1'];
    for (let i = 0; i < 3; i++) {
      const ac = this.makeStaticPlane(parkColors[i], i === 1 ? '#b84b3e' : '#2c5a80');
      const px = apronX - 38 + (i % 2) * 30;
      const pz = apronZ - 60 + i * 52;
      ac.position.set(px, gy + 2.0, pz);
      ac.rotation.y = 0.5 + i * 0.35;
      this.group.add(ac);
      setShadow(ac, true, true);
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

    // apron floodlight mast glow
    const floodMat = new THREE.SpriteMaterial({ map: this.glowTex, color: '#ffd9a0', transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
    for (const [dx, dz] of [[-65, -110], [-65, 20], [25, -125], [25, 30]]) {
      const sp = new THREE.Sprite(floodMat);
      sp.position.set(apronX + dx, gy + 13, apronZ + dz);
      sp.scale.set(34, 34, 1);
      sp.renderOrder = 6;
      this.group.add(sp);
    }
    this.glowSpriteMats.push(floodMat);
  }
  private towerCabMat: THREE.MeshStandardMaterial | null = null;
  private towerCabX = 0; private towerCabY = 0; private towerCabZ = 0;

  private makeStaticPlane(bodyColor: string, accent: string): THREE.Group {
    const g = new THREE.Group();
    const bodyMat = stdMat(bodyColor, 0.35, 0.35);
    const accMat = stdMat(accent, 0.4, 0.3);
    const dark = stdMat('#1b2733', 0.2, 0.5);
    const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 4.6, 4, 8), bodyMat);
    fus.rotation.x = Math.PI / 2; fus.position.set(0, 1.55, 0);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.16, 1.5), bodyMat);
    wing.position.set(0, 1.92, -0.4);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(8.62, 0.18, 0.3), accMat);
    stripe.position.set(0, 1.94, -0.9);
    const tailH = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.12, 0.9), bodyMat);
    tailH.position.set(0, 2.0, 2.4);
    const tailV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 1.1), accMat);
    tailV.position.set(0, 2.7, 2.5);
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.58, 10, 8), dark);
    canopy.scale.set(0.85, 0.7, 1.9); canopy.position.set(0, 2.05, -0.7);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 8), bodyMat);
    nose.rotation.x = -Math.PI / 2; nose.position.set(0, 1.55, -3.1);
    const gearMat = stdMat('#2b2f35', 0.8, 0.1);
    for (const [gx, gz] of [[-1.0, -0.8], [1.0, -0.8], [0, -2.3]]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 5), gearMat);
      strut.position.set(gx, 0.85, gz);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.18, 10), gearMat);
      wheel.rotation.z = Math.PI / 2; wheel.position.set(gx, 0.38, gz);
      g.add(strut, wheel);
    }
    g.add(fus, wing, stripe, tailH, tailV, canopy, nose);
    return g;
  }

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
