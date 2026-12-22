import * as THREE from 'three';
import { AIRPORT, CHUNK_SIZE, CHUNKS_PER_SIDE, CITY, VOLCANO, WORLD_HALF } from './config';
import {
  ISLANDS, LAKE_DEFS, WF_METRICS, canyonCenterX, canyonHalfWidth, dominantBiome, getLakes, heightAt, surfaceAt, waterSurfaceAt,
} from './terrain';
import { clamp, fbm2, makeRng, smoothstep } from './noise';
import { buildVegetationAssets } from './Vegetation';
import { createTerrainMaterial } from '../rendering/TerrainMaterial';

const LOD_DEFS = [
  { n: 40, skirt: 70 },
  { n: 20, skirt: 110 },
  { n: 10, skirt: 170 },
];

const LOAD_RADIUS = 13600;
const UNLOAD_RADIUS = 14300;

interface Chunk {
  key: string;
  ix: number;
  iz: number;
  cx: number;
  cz: number;
  lod: number;
  mesh: THREE.Mesh | null;
  geometry: THREE.BufferGeometry | null;
  vegActive: boolean;
  vegMeshes: THREE.InstancedMesh[];
  desiredLod?: number;
}

interface VegType { name: string; im: THREE.InstancedMesh; count: number }

export interface ChunkStats { loaded: number; high: number; medium: number; low: number; trees: number; pending: number; triangles: number }

export class ChunkManager {
  readonly group = new THREE.Group();
  readonly material: THREE.MeshStandardMaterial;
  private chunks = new Map<string, Chunk>();
  private vegAssets: ReturnType<typeof buildVegetationAssets>;
  private quality = 2;
  private lastLodX = Infinity;
  private lastLodZ = Infinity;
  private lastVegX = Infinity;
  private lastVegZ = Infinity;
  private buildCursor = 0;
  private frameRebuilds = 3;
  private vegRadius = 5000;
  private shadowOn = true;
  stats: ChunkStats = { loaded: 0, high: 0, medium: 0, low: 0, trees: 0, pending: 0, triangles: 0 };
  onStats?: () => void;

  constructor(scene: THREE.Scene, detailTex: THREE.Texture, quality: number) {
    this.group.name = 'terrain-chunks';
    scene.add(this.group);
    this.material = createTerrainMaterial(detailTex);
    this.material.side = THREE.DoubleSide;
    this.vegAssets = buildVegetationAssets();
    this.quality = quality;
    this.applyQuality(quality);
  }

  applyQuality(q: number): void {
    this.quality = q;
    this.vegRadius = q >= 2 ? 5200 : q === 1 ? 4000 : 2600;
    this.shadowOn = q >= 2;
    for (const c of this.chunks.values()) {
      if (c.mesh) {
        c.mesh.castShadow = this.shadowOn;
        c.mesh.receiveShadow = q >= 1;
      }
      for (const vm of c.vegMeshes) {
        vm.castShadow = q >= 2;
        vm.receiveShadow = q >= 1;
      }
    }
    this.lastVegX = Infinity;
    this.lastVegZ = Infinity;
  }

  private key(ix: number, iz: number) { return `${ix},${iz}`; }

  /** Synchronously constructs the world around a start position (used while loading screen is visible). */
  prime(px: number, pz: number, onProgress?: (t: number) => void): void {
    const list: Array<{ ix: number; iz: number; d: number }> = [];
    for (let iz = 0; iz < CHUNKS_PER_SIDE; iz++) {
      for (let ix = 0; ix < CHUNKS_PER_SIDE; ix++) {
        const cx = -WORLD_HALF + (ix + 0.5) * CHUNK_SIZE;
        const cz = -WORLD_HALF + (iz + 0.5) * CHUNK_SIZE;
        const d = Math.hypot(cx - px, cz - pz);
        if (d < LOAD_RADIUS) list.push({ ix, iz, d });
      }
    }
    list.sort((a, b) => a.d - b.d);
    let i = 0;
    for (const item of list) {
      const lod = this.lodForDistance(item.d);
      const c = this.ensureChunk(item.ix, item.iz);
      this.buildChunk(c, lod);
      i++;
      if (onProgress && i % 24 === 0) onProgress(i / list.length);
    }
    // vegetation near start
    for (const c of this.chunks.values()) {
      const d = Math.hypot(c.cx - px, c.cz - pz);
      if (d < this.vegRadius + 300) this.populateVegetation(c);
    }
    this.trimFar(px, pz, true);
    this.lastLodX = Infinity;
    this.lastVegX = Infinity;
    this.recount();
  }

  private lodForDistance(d: number): number {
    return d < 1750 ? 0 : d < 4400 ? 1 : 2;
  }

  private ensureChunk(ix: number, iz: number): Chunk {
    const key = this.key(ix, iz);
    let c = this.chunks.get(key);
    if (!c) {
      c = {
        key, ix, iz,
        cx: -WORLD_HALF + (ix + 0.5) * CHUNK_SIZE,
        cz: -WORLD_HALF + (iz + 0.5) * CHUNK_SIZE,
        lod: -1, mesh: null, geometry: null, vegActive: false, vegMeshes: [],
      };
      this.chunks.set(key, c);
    }
    return c;
  }

  /** Per-frame streaming update. */
  update(px: number, pz: number, dt: number): void {
    const movedLod = Math.hypot(px - this.lastLodX, pz - this.lastLodZ);
    const movedVeg = Math.hypot(px - this.lastVegX, pz - this.lastVegZ);

    if (movedLod > 45 || movedVeg > 90) {
      this.loadNewAround(px, pz);
      this.trimFar(px, pz, false);
    }

    if (movedLod > 40) {
      this.lastLodX = px;
      this.lastLodZ = pz;
      this.planRebuilds(px, pz);
    }

    // Execute a few LOD rebuilds per frame.
    let budget = this.frameRebuilds;
    if (budget > 0) {
      const pending: Array<{ c: Chunk; d: number }> = [];
      for (const c of this.chunks.values()) {
        if (c.desiredLod !== undefined && c.desiredLod !== c.lod) {
          pending.push({ c, d: Math.abs(c.cx - px) + Math.abs(c.cz - pz) });
        }
      }
      if (pending.length) {
        pending.sort((a, b) => a.d - b.d);
        for (const { c } of pending) {
          if (budget-- <= 0) break;
          this.buildChunk(c, c.desiredLod!);
          c.desiredLod = undefined;
        }
      }
    }

    if (movedVeg > 80) {
      this.lastVegX = px;
      this.lastVegZ = pz;
      this.updateVegetation(px, pz);
    }

    // periodic stats
    this._statTimer -= dt;
    if (this._statTimer <= 0) {
      this._statTimer = 0.5;
      this.recount();
    }
  }
  private _statTimer = 0.5;

  private loadNewAround(px: number, pz: number): void {
    const range = Math.ceil(LOAD_RADIUS / CHUNK_SIZE) + 1;
    const cix = Math.floor((px + WORLD_HALF) / CHUNK_SIZE);
    const ciz = Math.floor((pz + WORLD_HALF) / CHUNK_SIZE);
    // New chunks enter at the ring boundary; build the nearest few immediately and let the rest queue.
    const newcomers: Array<{ ix: number; iz: number; d: number }> = [];
    for (let dz = -range; dz <= range; dz++) {
      for (let dx = -range; dx <= range; dx++) {
        const ix = cix + dx;
        const iz = ciz + dz;
        if (ix < 0 || iz < 0 || ix >= CHUNKS_PER_SIDE || iz >= CHUNKS_PER_SIDE) continue;
        const key = this.key(ix, iz);
        if (this.chunks.has(key)) continue;
        const cx = -WORLD_HALF + (ix + 0.5) * CHUNK_SIZE;
        const cz = -WORLD_HALF + (iz + 0.5) * CHUNK_SIZE;
        const d = Math.hypot(cx - px, cz - pz);
        if (d < LOAD_RADIUS) newcomers.push({ ix, iz, d });
      }
    }
    if (!newcomers.length) return;
    newcomers.sort((a, b) => a.d - b.d);
    let immediate = 4;
    for (const n of newcomers) {
      const c = this.ensureChunk(n.ix, n.iz);
      if (immediate-- > 0) this.buildChunk(c, this.lodForDistance(n.d));
      else c.desiredLod = this.lodForDistance(n.d);
    }
  }

  private trimFar(px: number, pz: number, includeVeg: boolean): void {
    for (const [key, c] of this.chunks) {
      const d = Math.hypot(c.cx - px, c.cz - pz);
      if (d > UNLOAD_RADIUS) {
        this.disposeChunkVisuals(c);
        this.chunks.delete(key);
      } else if (c.vegActive && d > this.vegRadius + 500) {
        this.clearVegetation(c);
      }
    }
  }

  private planRebuilds(px: number, pz: number): void {
    for (const c of this.chunks.values()) {
      const d = Math.hypot(c.cx - px, c.cz - pz);
      let want = this.lodForDistance(d);
      // hysteresis
      if (c.lod === 0 && d < 2050) want = 0;
      else if (c.lod === 1 && d < 4700 && d >= 2050) want = 1;
      else if (c.lod === 1 && d < 1500) want = 0;
      else if (c.lod === 2 && d < 4000) want = 1;
      if (c.lod === -1) c.desiredLod = want;
      else if (want !== c.lod) c.desiredLod = want;
      else c.desiredLod = undefined;
    }
  }

  private disposeChunkVisuals(c: Chunk): void {
    this.clearVegetation(c);
    if (c.mesh) {
      this.group.remove(c.mesh);
      c.mesh = null;
    }
    if (c.geometry) {
      c.geometry.dispose();
      c.geometry = null;
    }
    c.lod = -1;
  }

  private buildChunk(c: Chunk, lod: number): void {
    if (c.mesh) { this.group.remove(c.mesh); c.mesh = null; }
    if (c.geometry) { c.geometry.dispose(); c.geometry = null; }
    const geo = buildChunkGeometry(c.ix, c.iz, lod);
    c.geometry = geo;
    c.lod = lod;
    const mesh = new THREE.Mesh(geo, this.material);
    mesh.name = `chunk_${c.key}`;
    mesh.matrixAutoUpdate = false;
    mesh.frustumCulled = true;
    mesh.castShadow = this.shadowOn;
    mesh.receiveShadow = this.quality >= 1;
    mesh.renderOrder = 0;
    this.group.add(mesh);
    c.mesh = mesh;
    c.desiredLod = undefined;
    if (c.vegActive) {
      // vegetation placement depends on terrain heights only, so it stays valid across LOD changes
    }
  }

  // -------------------------------------------------------------------------
  // Vegetation
  // -------------------------------------------------------------------------
  private updateVegetation(px: number, pz: number): void {
    for (const c of this.chunks.values()) {
      const d = Math.hypot(c.cx - px, c.cz - pz);
      if (!c.vegActive && d < this.vegRadius) {
        this.populateVegetation(c);
      } else if (c.vegActive && d > this.vegRadius + 500) {
        this.clearVegetation(c);
      }
    }
  }

  private clearVegetation(c: Chunk): void {
    for (const im of c.vegMeshes) {
      this.group.remove(im);
      im.dispose();
    }
    c.vegMeshes = [];
    c.vegActive = false;
  }

  private populateVegetation(c: Chunk): void {
    if (c.vegActive) return;
    c.vegActive = true;
    const x0 = -WORLD_HALF + c.ix * CHUNK_SIZE;
    const z0 = -WORLD_HALF + c.iz * CHUNK_SIZE;
    const seed = ((c.ix + 7) * 73856093) ^ ((c.iz + 13) * 19349663);
    const rng = makeRng(seed >>> 0);
    const biome = dominantBiome(c.cx, c.cz);
    if (biome === 'city') return;
    if (biome === 'ocean' && !this.nearIsland(c.cx, c.cz, 1.8)) return;

    const lakes = getLakes();
    const buckets: Record<string, Array<{ x: number; y: number; z: number; s: number; sy: number; rot: number; tiltX: number; tiltZ: number; tint: [number, number, number] }>> = {
      pine: [], broadleaf: [], palm: [], shrub: [], cactus: [],
    };

    interface Candidate { gx: number; gz: number }
    const dim = biome === 'rain' ? 8 : biome === 'ocean' ? 8 : biome === 'snow' ? 6 : biome === 'grass' ? 5 : biome === 'desert' ? 4 : 5;
    for (let gz = 0; gz < dim; gz++) {
      for (let gx = 0; gx < dim; gx++) {
        // jittered grid plus macro clumping
        const x = x0 + ((gx + 0.15 + 0.7 * rng()) / dim) * CHUNK_SIZE;
        const z = z0 + ((gz + 0.15 + 0.7 * rng()) / dim) * CHUNK_SIZE;
        const roll = rng();
        const scaleRoll = rng();
        const hRoll = rng();
        const rot = rng() * Math.PI * 2;
        const tintRoll = rng();
        const r1 = rng();
        const r2 = rng();

        // Exclusions -----------------------------------------------------------
        // airport
        const adx = (x - AIRPORT.x) / 620, adz = (z - AIRPORT.z) / 920;
        if (adx * adx + adz * adz < 1.05) continue;
        // city footprint
        const cdx = (x - CITY.x) / (CITY.rx + 40), cdz = (z - CITY.z) / (CITY.rz + 40);
        if (cdx * cdx + cdz * cdz < 1.0) continue;
        // canyon interior
        if (z > -2950 && z < 2550) {
          const zf = smoothstep(-2950, -2350, z) * (1 - smoothstep(1850, 2550, z));
          if (zf > 0.15 && Math.abs(x - canyonCenterX(z)) < canyonHalfWidth(z) * 1.26) continue;
        }
        // lakes
        let inLake = false;
        for (const l of lakes) {
          if (Math.hypot(x - l.x, z - l.z) < l.r * 1.12) { inLake = true; break; }
        }
        if (inLake) continue;
        // waterfall plateau / pool
        const wdx = x - WF_METRICS.ux, wdz = z - WF_METRICS.uz;
        if (Math.hypot(wdx, wdz) < 575) continue;
        if (Math.hypot(x - WF_METRICS.poolX, z - WF_METRICS.poolZ) < WF_METRICS.poolR * 1.22) continue;
        // volcano caldera & rim top
        if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < 440) continue;

        const h = heightAt(x, z);
        if (h < 3.0) continue;
        // finite-difference slope
        const e = 5;
        const hx = heightAt(x + e, z) - heightAt(x - e, z);
        const hz = heightAt(x, z + e) - heightAt(x, z - e);
        const slope = Math.hypot(hx, hz) / (2 * e);

        // Island override ------------------------------------------------------
        const isl = this.islandAt(x, z, 1.08);
        let biomeLocal = biome;
        let tree: string | null = null;
        let s = 1;
        let sy = 1;
        let tint: [number, number, number] = [1, 1, 1];

        if (isl) {
          if (isl.cliff) {
            if (h < 255 || slope > 0.3) continue;
            if (roll > 0.36) continue;
            tree = roll < 0.12 ? 'pine' : 'shrub';
            s = 0.8 + scaleRoll * 0.7; sy = s;
            tint = [0.85, 0.95, 0.86];
          } else {
            if (slope > 0.5) continue;
            if (h < 8) {
              // beach palms
              if (roll > 0.34) continue;
              tree = 'palm';
              s = 0.75 + scaleRoll * 0.55;
              sy = s;
              tint = [0.96, 1.0, 0.9];
            } else {
              if (roll > 0.8) continue;
              tree = roll < 0.36 ? 'palm' : roll < 0.82 ? 'broadleaf' : 'shrub';
              s = (tree === 'broadleaf' ? 0.75 : 0.82) + scaleRoll * (tree === 'broadleaf' ? 0.65 : 0.45);
              sy = s;
              tint = tree === 'shrub' ? [1.06, 1.04, 0.85] : [0.94, 1.05, 0.92];
            }
          }
        } else {
          if (biomeLocal === 'snow') {
            // alpine treeline with patchy forest
            const limit = 780 + (fbm2(x * 0.002, z * 0.002, 2, 911) - 0.5) * 260;
            if (h > limit) continue;
            const density = biomeLocal === 'snow' ? 0.52 : 0.2;
            if (roll > density) continue;
            if (slope > 0.58) continue;
            tree = 'pine';
            s = 0.75 + scaleRoll * 0.72;
            sy = s * (0.9 + hRoll * 0.3);
            tint = [0.8, 0.93, 0.95];
          } else if (biomeLocal === 'rain') {
            if (roll > 0.84) continue;
            if (slope > 0.58) continue;
            tree = r1 < 0.12 && h < 420 ? 'palm' : 'broadleaf';
            s = tree === 'broadleaf' ? 0.95 + scaleRoll * 0.75 : 0.82 + scaleRoll * 0.4;
            sy = tree === 'broadleaf' ? s * (0.9 + hRoll * 0.35) : s;
            tint = [0.85 + r2 * 0.16, 1.0 + r2 * 0.05, 0.82 + tintRoll * 0.14];
          } else if (biomeLocal === 'grass') {
            const clump = fbm2(x * 0.0035 + 4.1, z * 0.0035 - 2.2, 2, 921);
            if (roll > 0.22 + smoothstep(0.42, 0.68, clump) * 0.55) continue;
            if (slope > 0.5) continue;
            const pick = r1;
            tree = pick < 0.5 ? 'broadleaf' : pick < 0.72 ? 'pine' : 'shrub';
            if (tree === 'broadleaf' && h > 300) tree = 'pine';
            s = tree === 'shrub' ? 0.8 + scaleRoll * 0.6 : 0.78 + scaleRoll * 0.62;
            sy = tree === 'broadleaf' ? s * (0.9 + hRoll * 0.25) : s;
            tint = tree === 'shrub' ? [0.95 + r2 * 0.12, 1.0, 0.82 + tintRoll * 0.12] : [0.88 + tintRoll * 0.14, 0.95 + r2 * 0.1, 0.82 + r2 * 0.12];
          } else if (biomeLocal === 'desert') {
            if (roll > 0.42) continue;
            if (slope > 0.5) continue;
            tree = r1 < 0.4 ? 'cactus' : 'shrub';
            s = tree === 'cactus' ? 0.65 + scaleRoll * 0.5 : 0.7 + scaleRoll * 0.65;
            sy = s;
            tint = tree === 'cactus' ? [0.86, 0.95, 0.86] : [1.08, 1.02, 0.82];
          } else {
            continue;
          }
        }
        if (!tree) continue;
        // don't place on water surfaces (lakes / bay)
        if (waterSurfaceAt(x, z) !== null && h < 2.5) continue;

        // keep snow range trees from growing on city / canyon edge colors (already excluded above)
        const y = h - 0.15;
        buckets[tree].push({
          x, y, z,
          s, sy: sy / s, rot,
          tiltX: (r2 - 0.5) * 0.06,
          tiltZ: (tintRoll - 0.5) * 0.06,
          tint,
        });
      }
    }

    const tmpColor = new THREE.Color();
    for (const name of Object.keys(buckets)) {
      const list = buckets[name];
      if (!list.length) continue;
      const geo = this.vegAssets.geos[name];
      const im = new THREE.InstancedMesh(geo, this.vegAssets.material, list.length);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        dummy.position.set(it.x, it.y, it.z);
        dummy.rotation.set(it.tiltX, it.rot, it.tiltZ);
        dummy.scale.set(it.s, it.sy, it.s);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
        tmpColor.setRGB(it.tint[0], it.tint[1], it.tint[2]);
        im.setColorAt(i, tmpColor);
      }
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = this.quality >= 2;
      im.receiveShadow = this.quality >= 1;
      im.frustumCulled = true;
      im.computeBoundingSphere();
      im.name = `veg_${name}_${c.key}`;
      this.group.add(im);
      c.vegMeshes.push(im);
    }
  }

  private islandAt(x: number, z: number, margin: number) {
    for (const isl of ISLANDS) {
      if (Math.hypot(x - isl.x, z - isl.z) < isl.r * margin) return isl;
    }
    return null;
  }
  private nearIsland(x: number, z: number, margin: number): boolean {
    return this.islandAt(x, z, margin) !== null;
  }

  private recount(): void {
    const s = this.stats;
    s.loaded = s.high = s.medium = s.low = s.trees = s.pending = s.triangles = 0;
    for (const c of this.chunks.values()) {
      s.loaded++;
      if (c.lod === 0) s.high++;
      else if (c.lod === 1) s.medium++;
      else if (c.lod === 2) s.low++;
      if (c.desiredLod !== undefined && c.desiredLod !== c.lod) s.pending++;
      for (const vm of c.vegMeshes) s.trees += vm.count;
      if (c.geometry) s.triangles += (c.geometry.index ? c.geometry.index.count : c.geometry.attributes.position.count) / 3;
    }
    this.onStats?.();
  }
}

/** Builds one LOD chunk geometry with skirts to hide cracks between neighbouring LOD levels. */
export function buildChunkGeometry(ix: number, iz: number, lod: number): THREE.BufferGeometry {
  const def = LOD_DEFS[lod];
  const n = def.n;
  const skirt = def.skirt;
  const stride = n + 3;
  const step = CHUNK_SIZE / n;
  const x0 = -WORLD_HALF + ix * CHUNK_SIZE;
  const z0 = -WORLD_HALF + iz * CHUNK_SIZE;
  const total = stride * stride;

  const heights = new Float32Array(total);
  const pos = new Float32Array(total * 3);
  const col = new Float32Array(total * 3);
  const matW = new Float32Array(total * 4);
  const nor = new Float32Array(total * 3);

  // Sample heights on the (n+3) grid; outer ring duplicates the boundary.
  for (let j = 0; j < stride; j++) {
    const cj = clamp(j - 1, 0, n);
    const wz = z0 + cj * step;
    for (let i = 0; i < stride; i++) {
      const ci = clamp(i - 1, 0, n);
      const wx = x0 + ci * step;
      const idx = j * stride + i;
      heights[idx] = heightAt(wx, wz);
    }
  }

  for (let j = 0; j < stride; j++) {
    const cj = clamp(j - 1, 0, n);
    const wz = z0 + cj * step;
    const jj = clamp(j, 1, n + 1);
    const outerJ = j === 0 || j === stride - 1;
    for (let i = 0; i < stride; i++) {
      const ci = clamp(i - 1, 0, n);
      const wx = x0 + ci * step;
      const ii = clamp(i, 1, n + 1);
      const outer = outerJ || i === 0 || i === stride - 1;
      const idx = j * stride + i;
      const realH = heights[jj * stride + ii];
      const h = heights[idx];

      const hL = heights[jj * stride + Math.max(1, ii - 1)];
      const hR = heights[jj * stride + Math.min(n + 1, ii + 1)];
      const hD = heights[Math.max(1, jj - 1) * stride + ii];
      const hU = heights[Math.min(n + 1, jj + 1) * stride + ii];
      let nx = hL - hR;
      const ny = 2 * step;
      let nz = hD - hU;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; nz /= len;
      const nyN = ny / len;

      pos[idx * 3] = wx;
      pos[idx * 3 + 1] = outer ? realH - skirt : h;
      pos[idx * 3 + 2] = wz;
      nor[idx * 3] = nx;
      nor[idx * 3 + 1] = nyN;
      nor[idx * 3 + 2] = nz;

      const st = surfaceAt(wx, wz, realH, nx, nyN, nz);
      col[idx * 3] = st.r;
      col[idx * 3 + 1] = st.g;
      col[idx * 3 + 2] = st.b;
      matW[idx * 4] = st.grass;
      matW[idx * 4 + 1] = st.rock;
      matW[idx * 4 + 2] = st.sand;
      matW[idx * 4 + 3] = st.snow;
    }
  }

  const quads = (stride - 1) * (stride - 1);
  const indices = new Uint32Array(quads * 6);
  let p = 0;
  for (let j = 0; j < stride - 1; j++) {
    for (let i = 0; i < stride - 1; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices[p++] = a; indices[p++] = c; indices[p++] = b;
      indices[p++] = b; indices[p++] = c; indices[p++] = d;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aMat', new THREE.BufferAttribute(matW, 4));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  return geo;
}
