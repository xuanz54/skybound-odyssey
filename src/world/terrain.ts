import { AIRPORT, CITY, VOLCANO, WATERFALL, type BiomeId } from './config';
import { clamp, fbm2, lerp, ridged2, smoothstep, srgbToLinear, warp2 } from './noise';

export interface BiomeWeights {
  snow: number;
  rain: number;
  grass: number;
  city: number;
  desert: number;
  ocean: number;
  /** domain-warped coordinates used for region lookup */
  wx: number;
  wz: number;
}

const gauss = (dx: number, dz: number, sx: number, sz: number) => Math.exp(-0.5 * ((dx * dx) / (sx * sx) + (dz * dz) / (sz * sz)));

/** Smooth biome region weights (sum = 1). */
export function biomeWeights(x: number, z: number): BiomeWeights {
  const wx = x + (fbm2(x * 0.00016 + 3.1, z * 0.00016 - 1.7, 3, 501) - 0.5) * 1500;
  const wz = z + (fbm2(x * 0.00016 - 8.4, z * 0.00016 + 5.3, 3, 502) - 0.5) * 1500;

  let snow = 1.38 * gauss(wx + 1300, wz + 3900, 3700, 3200);
  let rain = 1.25 * gauss(wx + 5900, wz + 750, 3050, 3450);
  let grass = 1.22 * gauss(wx + 3450, wz - 4050, 3900, 3150);
  let city = 3.0 * gauss(wx + 100, wz - 4300, 1800, 1550);
  let desert = 1.55 * gauss(wx - 5250, wz + 2050, 3700, 3150);
  const ocean = 1.08 * gauss(wx - 5200, wz - 3000, 3500, 4500) + 1.25 * gauss(wx - 3050, wz - 4000, 1050, 1550) + smoothstep(9950, 11450, Math.max(Math.abs(x), Math.abs(z))) * 7;

  const sum = snow + rain + grass + city + desert + ocean;
  return { snow: snow / sum, rain: rain / sum, grass: grass / sum, city: city / sum, desert: desert / sum, ocean: ocean / sum, wx, wz };
}

export interface IslandDef { x: number; z: number; r: number; peak: number; seed: number; cliff?: boolean }

export const ISLANDS: IslandDef[] = [
  { x: 5550, z: 3520, r: 640, peak: 195, seed: 101 },
  { x: 6600, z: 3420, r: 790, peak: 295, seed: 102 },
  { x: 7550, z: 2050, r: 620, peak: 175, seed: 103 },
  { x: 8600, z: 4100, r: 920, peak: 215, seed: 104 },
  { x: 9050, z: 5550, r: 780, peak: 165, seed: 105 },
  { x: 5250, z: 5200, r: 700, peak: 205, seed: 106 },
  { x: 6700, z: 1300, r: 540, peak: 215, seed: 107, cliff: true },
  { x: 9600, z: 3000, r: 620, peak: 140, seed: 108 },
  { x: 4850, z: 3100, r: 420, peak: 120, seed: 109 },
  { x: 5850, z: 2100, r: 330, peak: 95, seed: 110 },
  { x: 7350, z: 4650, r: 390, peak: 130, seed: 111 },
  { x: 8400, z: 1900, r: 320, peak: 105, seed: 112 },
  { x: 6250, z: 5150, r: 340, peak: 110, seed: 113 },
  { x: 4500, z: 5650, r: 500, peak: 150, seed: 114 },
  { x: 10350, z: 4450, r: 420, peak: 120, seed: 115 },
  { x: 7900, z: 3200, r: 240, peak: 80, seed: 116 },
  { x: 6900, z: 2650, r: 250, peak: 88, seed: 117 },
];

function snowHeight(x: number, z: number): number {
  const [sx, sz] = warp2(x, z, 1250, 0.00032, 601);
  const ridge = ridged2(sx * 0.00037, sz * 0.00037, 6, 602, 2.06, 0.52);
  const mass = fbm2(sx * 0.000135 + 3.1, sz * 0.000135 - 1.7, 4, 603);
  const detail = fbm2(x * 0.00105, z * 0.00105, 4, 604);
  const t = clamp(ridge * 0.74 + mass * 0.42, 0, 1.14);
  let h = 250 + 2360 * Math.pow(t, 1.32) + (detail - 0.5) * 170;

  // 擎天峰 massif
  const d = Math.hypot(x + 1700, z + 4050);
  const pk = Math.exp(-0.5 * (d / 820) * (d / 820));
  h += pk * (1080 + 440 * ridge);
  // secondary spire to the north-east
  const d2 = Math.hypot(x + 560, z + 5120);
  h += Math.exp(-0.5 * (d2 / 560) * (d2 / 560)) * (620 + 260 * ridge);
  // glacier valley: broad U-shaped trough running south from the massif
  const vx = -260 + Math.sin(z * 0.0011 + 0.4) * 190;
  const vd = Math.abs(x - vx);
  const valley = (1 - smoothstep(140, 620, vd)) * smoothstep(-3900, -3100, z) * (1 - smoothstep(-1100, -300, z));
  h -= valley * 270;
  return Math.max(h, -40);
}

function rainHeight(x: number, z: number): number {
  const [rx, rz] = warp2(x, z, 760, 0.00044, 611);
  const hill = fbm2(rx * 0.0005, rz * 0.0005, 5, 612);
  const ridge = ridged2(rx * 0.00058 + 4.2, rz * 0.00058 - 2.6, 4, 613);
  const det = fbm2(x * 0.0018, z * 0.0018, 3, 614);
  return 95 + 430 * Math.pow(hill, 1.22) + 215 * Math.pow(ridge, 2.1) + 55 * det;
}

function grassHeight(x: number, z: number): number {
  const g = fbm2(x * 0.00042 + 4.1, z * 0.00042 - 2.3, 4, 621);
  const g2 = fbm2(x * 0.00115, z * 0.00115, 3, 622);
  const mound = Math.pow(clamp(fbm2(x * 0.00027 + 7.3, z * 0.00027 - 1.1, 2, 623), 0, 1), 2.2);
  return 138 + 185 * g + 42 * g2 + 84 * mound;
}

function cityHeight(x: number, z: number): number {
  return 24 + 8 * fbm2(x * 0.0009, z * 0.0009, 2, 631);
}

function desertHeight(x: number, z: number): number {
  const swell = fbm2(x * 0.00031 + 4.4, z * 0.00031 - 2.1, 4, 641);
  const [dx, dz] = warp2(x, z, 560, 0.00055, 642);
  const phase = (dx * 0.74 + dz * 0.67) * 0.0034 + fbm2(dx * 0.00055, dz * 0.00055, 2, 643) * 5.2;
  const dune = Math.pow(Math.abs(Math.sin(phase)), 0.82);
  const rock = fbm2(x * 0.00046 + 9.2, z * 0.00046 + 3.7, 3, 644);
  const rk = ridged2(x * 0.0008, z * 0.0008, 3, 645);
  let h = 215 + 255 * swell + 118 * dune + 62 * rock;
  // eroded sandstone mesas on the north side of the dune sea
  const mesaN = fbm2(x * 0.0003 - 3.3, z * 0.0003 + 8.1, 3, 646);
  h += smoothstep(0.57, 0.67, mesaN) * smoothstep(0.38, 0.68, rk) * 210;
  return h;
}

/** Base landscape before hero features (waterfall, canyon, city, lakes). */
export function landscapeHeight(x: number, z: number): number {
  const w = biomeWeights(x, z);
  const landSum = 1 - w.ocean;
  let landH = 0;
  if (landSum > 0.0001) {
    landH =
      (w.snow * snowHeight(x, z) +
        w.rain * rainHeight(x, z) +
        w.grass * grassHeight(x, z) +
        w.city * cityHeight(x, z) +
        w.desert * desertHeight(x, z)) /
      landSum;
  }
  const oceanH = -175 - 55 * fbm2(x * 0.00042, z * 0.00042, 3, 651);
  let h = (1 - w.ocean) * landH + w.ocean * oceanH;

  // Ocean islands (archipelago)
  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const dx = x - isl.x;
    const dz = z - isl.z;
    const d = Math.hypot(dx, dz);
    const coastNoise = 0.84 + 0.3 * fbm2(x * 0.0021 + isl.seed * 1.7, z * 0.0021 - isl.seed * 0.9, 3, isl.seed + 5);
    const q = d / (isl.r * coastNoise);
    if (q < 1) {
      const t = 1 - q;
      const n = 0.8 + 0.36 * fbm2(x * 0.0028, z * 0.0028, 3, isl.seed + 17);
      let shape: number;
      if (isl.cliff) {
        // 断潮崖: abrupt white sea cliffs with a rolling plateau on top
        shape = smoothstep(0.0, 0.14, t) * (0.82 + 0.18 * t);
      } else {
        shape = Math.pow(t, 1.22) * smoothstep(0.0, 0.12, t);
      }
      const add = (175 + isl.peak) * shape * n;
      if (add > 0) h += add;
    }
  }

  // 赤焰火山 / 天池
  {
    const dx = x - VOLCANO.x;
    const dz = z - VOLCANO.z;
    const r = Math.hypot(dx, dz);
    if (r < VOLCANO.radius) {
      const ang = Math.atan2(dz, dx);
      const ridgeN = 1 + 0.1 * Math.sin(ang * 9 + 1.7 * Math.sin(r * 0.004 + ang * 2)) + 0.08 * (fbm2(x * 0.0035, z * 0.0035, 3, 661) - 0.5) * 2;
      let vh: number;
      if (r < 230) {
        vh = VOLCANO.caldera + 18 * Math.pow(r / 230, 2);
      } else if (r < 365) {
        const u = smoothstep(230, 365, r);
        vh = VOLCANO.caldera + 18 + (VOLCANO.rim - VOLCANO.caldera - 18) * u;
      } else {
        const t = (r - 365) / (VOLCANO.radius - 365);
        vh = -175 + (VOLCANO.rim + 175) * Math.pow(1 - t, 1.38) * ridgeN;
      }
      h = Math.max(h, vh);
    }
  }
  return h;
}

// ---------------------------------------------------------------------------
// Hero feature: 银河瀑布 (upper plateau lake + 430 m waterfall + plunge pool)
// ---------------------------------------------------------------------------
const WF_DIR_LEN = Math.hypot(WATERFALL.dx, WATERFALL.dz);
const WF_DX = WATERFALL.dx / WF_DIR_LEN;
const WF_DZ = WATERFALL.dz / WF_DIR_LEN;
const WF_DX_PERP = -WF_DZ;
const WF_DZ_PERP = WF_DX;
const WF_POOL_X = WATERFALL.ux + WF_DX * WATERFALL.dist;
const WF_POOL_Z = WATERFALL.uz + WF_DZ * WATERFALL.dist;

const WF_POOL_BASE = landscapeHeight(WF_POOL_X, WF_POOL_Z);
export const WF_METRICS = {
  ux: WATERFALL.ux,
  uz: WATERFALL.uz,
  dx: WF_DX,
  dz: WF_DZ,
  poolX: WF_POOL_X,
  poolZ: WF_POOL_Z,
  top: WF_POOL_BASE + 438,
  upperLevel: WF_POOL_BASE + 422,
  poolLevel: WF_POOL_BASE + 2,
  lipDist: 442,
  lipX: WATERFALL.ux + WF_DX * 442,
  lipZ: WATERFALL.uz + WF_DZ * 442,
  poolR: 190,
  upperR: 182,
};

function waterfallHeight(base: number, x: number, z: number): number {
  const dx = x - WATERFALL.ux;
  const dz = z - WATERFALL.uz;
  const ru = Math.hypot(dx, dz);
  if (ru > 820) return base;
  let h = base;
  const top = WF_METRICS.top;
  const upperLevel = WF_METRICS.upperLevel;

  // plateau
  const rn = ru + (fbm2(x * 0.0017, z * 0.0017, 3, 671) - 0.5) * 150;
  const pm = 1 - smoothstep(325, 530, rn);
  if (pm > 0) {
    const topH = top + 6 * fbm2(x * 0.0022, z * 0.0022, 3, 672);
    h = lerp(h, topH, pm);
  }

  // upper lake bowl
  const ql = ru / 205;
  if (ql < 1.15 && pm > 0.2) {
    const lm = (1 - smoothstep(0.72, 1.08, ql)) * smoothstep(0.25, 0.8, pm);
    const floor = upperLevel - 26 * (1 - clamp(ql * ql, 0, 1)) + 2 * fbm2(x * 0.008, z * 0.008, 2, 673);
    h = lerp(h, floor, lm);
  }

  // spillway channel across the plateau toward the lip
  if (ru > 110 && ru < 500) {
    const along = dx * WF_DX + dz * WF_DZ;
    const lat = dx * WF_DX_PERP + dz * WF_DZ_PERP;
    if (along > 90 && along < 500) {
      const cm = (1 - smoothstep(17, 42, Math.abs(lat))) * smoothstep(95, 150, along) * (1 - smoothstep(474, 500, along));
      if (cm > 0) {
        const bed = upperLevel - 4.5 + 1.5 * fbm2(x * 0.01, z * 0.01, 2, 674);
        h = lerp(h, bed, cm * 0.985);
      }
    }
  }

  // plunge pool
  const pd = Math.hypot(x - WF_POOL_X, z - WF_POOL_Z);
  if (pd < WF_METRICS.poolR * 1.72) {
    const poolLevel = WF_METRICS.poolLevel;
    const p = pd / WF_METRICS.poolR;
    const noise = 1.4 * fbm2(x * 0.012, z * 0.012, 2, 675);
    if (p <= 1.0) {
      const floor = poolLevel - 24 * Math.pow(1 - p * p, 0.72) + noise;
      h = lerp(h, Math.min(h, floor), 1 - smoothstep(0.93, 1.02, p));
    } else {
      const infl = 1 - smoothstep(1.0, 1.72, p);
      const bank = poolLevel + 17 * smoothstep(1.0, 1.24, p) + 10 * smoothstep(1.24, 1.72, p) + noise;
      // only build up gentle banks, never dig the surrounding landscape
      h = lerp(h, Math.max(h, bank), infl);
    }
  }
  return h;
}

// ---------------------------------------------------------------------------
// Hero feature: 苍穹大峡谷
// ---------------------------------------------------------------------------
export function canyonCenterX(z: number): number {
  return 1280 + 430 * Math.sin(z * 0.00115 + 0.55) + 135 * Math.sin(z * 0.0031 - 0.8);
}

export function canyonHalfWidth(z: number): number {
  return 195 + 65 * Math.sin(z * 0.0017 + 1.2) + 35 * Math.sin(z * 0.0043);
}

function canyonHeight(base: number, x: number, z: number): number {
  if (z < -2900 || z > 2550) return base;
  const endFade = smoothstep(-2950, -2350, z) * (1 - smoothstep(1850, 2550, z));
  if (endFade <= 0.001) return base;
  const xc = canyonCenterX(z);
  const hw = canyonHalfWidth(z);
  const dist = Math.abs(x - xc);
  if (dist > hw * 2.1) return base;
  // raised plateau around the canyon
  const plateW = 1 - smoothstep(hw * 0.85, hw * 2.15, dist + (fbm2(x * 0.002, z * 0.002, 2, 681) - 0.5) * 110);
  const plateauAdd = 380 * plateW * endFade * (0.82 + 0.3 * fbm2(x * 0.0011 + 3, z * 0.0011, 3, 682));
  const top = base + plateauAdd;
  // canyon walls with strata ledges
  const wob = (fbm2(x * 0.0032, z * 0.0032, 3, 683) - 0.5) * 58;
  const dn = (dist + wob) / hw;
  if (dn >= 1.06) return top;
  const floorY = 148 + 8 * fbm2(x * 0.004, z * 0.004, 2, 684);
  const inner = clamp(dn, 0, 1);
  // ledges: slightly terraced wall profile
  let wall = smoothstep(0.34, 1.02, inner);
  wall += Math.sin(wall * Math.PI * 5.0) * 0.055 * Math.sin(wall * Math.PI);
  wall = clamp(wall, 0, 1);
  const carved = lerp(floorY, top, wall);
  return lerp(top, carved, endFade);
}

// ---------------------------------------------------------------------------
// Hero feature: 新港城 plain, river channel, bridges data
// ---------------------------------------------------------------------------
export function cityRiverZ(x: number): number {
  return 4308 + 145 * Math.sin((x + 1500) * 0.0022) + 48 * Math.sin(x * 0.0041 + 0.8);
}

function cityFlattenOnly(base: number, x: number, z: number): number {
  const dx = (x - CITY.x) / CITY.rx;
  const dz = (z - CITY.z) / CITY.rz;
  const q = Math.sqrt(dx * dx + dz * dz) + (fbm2(x * 0.0022, z * 0.0022, 2, 691) - 0.5) * 0.09;
  const m = 1 - smoothstep(0.88, 1.07, q);
  if (m <= 0) return base;
  const target = CITY.baseElev;
  return lerp(base, target, m);
}

export const CITY_RIVER = (() => {
  const start = -1680;
  let end = 3000;
  for (let x = -1400; x < 4400; x += 12) {
    const h = cityFlattenOnly(landscapeHeight(x, cityRiverZ(x)), x, cityRiverZ(x));
    if (h < 0.2) { end = x; break; }
  }
  return { start, end };
})();

export function cityRiverY(x: number): number {
  const { end } = CITY_RIVER;
  const t = smoothstep(end - 260, end, x);
  return lerp(18.6, 0.6, t);
}

function cityHeightWithRiver(base: number, x: number, z: number): number {
  const dx = (x - CITY.x) / CITY.rx;
  const dz = (z - CITY.z) / CITY.rz;
  const q = Math.sqrt(dx * dx + dz * dz) + (fbm2(x * 0.0022, z * 0.0022, 2, 691) - 0.5) * 0.09;
  const m = 1 - smoothstep(0.88, 1.07, q);
  let h = base;
  if (m > 0) {
    h = lerp(base, CITY.baseElev, m);
  }
  if (x > CITY_RIVER.start - 160 && x < CITY_RIVER.end + 70) {
    const rz = cityRiverZ(x);
    const d = Math.abs(z - rz);
    const fadeIn = smoothstep(CITY_RIVER.start - 160, CITY_RIVER.start + 40, x);
    const fadeOut = 1 - smoothstep(CITY_RIVER.end - 20, CITY_RIVER.end + 70, x);
    const channel = (1 - smoothstep(42, 86, d)) * fadeIn * fadeOut;
    if (channel > 0) {
      const bed = cityRiverY(x) - 8 + 1.5 * fbm2(x * 0.012, z * 0.012, 2, 693);
      h = lerp(h, bed, channel);
    }
  }
  return h;
}

// ---------------------------------------------------------------------------
// 风语飞行场 flatten
// ---------------------------------------------------------------------------
function airportHeight(base: number, x: number, z: number): number {
  const dx = (x - AIRPORT.x) / 540;
  const dz = (z - AIRPORT.z) / 850;
  const q = Math.sqrt(dx * dx + dz * dz) + (fbm2(x * 0.003, z * 0.003, 2, 695) - 0.5) * 0.03;
  const m = 1 - smoothstep(0.64, 1.04, q);
  if (m <= 0) return base;
  const target = AIRPORT.elev + 0.8 * fbm2(x * 0.008, z * 0.008, 2, 696);
  return lerp(base, target, m);
}

// ---------------------------------------------------------------------------
// Inland lakes (level derived from surrounding pre-lake terrain)
// ---------------------------------------------------------------------------
export interface LakeDef { id: string; name: string; x: number; z: number; r: number; depth: number; drop: number; bank: number; color: string; seed: number; frozen?: boolean }

export const LAKE_DEFS: LakeDef[] = [
  { id: 'jingyue', name: '镜月湖', x: -3500, z: 4560, r: 620, depth: 46, drop: 18, bank: 13, color: '#1f8fa8', seed: 701 },
  { id: 'lakecloud', name: '云梦泽', x: -2700, z: 5050, r: 265, depth: 16, drop: 11, bank: 8, color: '#2aa3a8', seed: 702 },
  { id: 'lakecloud2', name: '云梦泽·东汊', x: -2380, z: 4900, r: 150, depth: 10, drop: 9, bank: 6, color: '#2aa3a8', seed: 703 },
  { id: 'emerald', name: '翡翠雨林湖', x: -6360, z: -520, r: 375, depth: 30, drop: 20, bank: 11, color: '#1b8f8a', seed: 704 },
  { id: 'emerald2', name: '雨林小潭', x: -5720, z: -280, r: 135, depth: 12, drop: 8, bank: 6, color: '#1b8f8a', seed: 705 },
  { id: 'oasis', name: '沙海绿洲', x: 4680, z: -1320, r: 195, depth: 15, drop: 26, bank: 9, color: '#1e9d97', seed: 706 },
  { id: 'parkpond', name: '星港公园湖', x: -640, z: 4780, r: 86, depth: 8, drop: -3, bank: 8, color: '#238ea6', seed: 707 },
];

export interface LakeRuntime extends LakeDef { level: number }

/** Terrain before carving lakes; used to derive each lake's water level. */
export function preLakeHeight(x: number, z: number): number {
  let h = landscapeHeight(x, z);
  h = waterfallHeight(h, x, z);
  h = canyonHeight(h, x, z);
  h = cityHeightWithRiver(h, x, z);
  h = airportHeight(h, x, z);
  return h;
}

let lakeRuntimeCache: LakeRuntime[] | null = null;

export function getLakes(): LakeRuntime[] {
  if (!lakeRuntimeCache) {
    lakeRuntimeCache = LAKE_DEFS.map((l) => ({ ...l, level: preLakeHeight(l.x, l.z) - l.drop }));
  }
  return lakeRuntimeCache;
}

/** Height including all hero features and inland lakes. */
export function heightAt(x: number, z: number): number {
  let h = preLakeHeight(x, z);
  const lakes = getLakes();
  for (let i = 0; i < lakes.length; i++) {
    const l = lakes[i];
    const dx = x - l.x;
    const dz = z - l.z;
    const d = Math.hypot(dx, dz);
    const outer = l.r * 1.72;
    if (d > outer) continue;
    const wob = (fbm2(x * 0.006 + l.seed, z * 0.006 - l.seed, 2, l.seed + 3) - 0.5) * 0.16;
    const u = d / l.r + wob;
    if (u < 1) {
      const floor = l.level - l.depth * Math.pow(1 - clamp(u * u, 0, 1), 0.72) + 1.5 * fbm2(x * 0.015, z * 0.015, 2, l.seed + 9);
      // blend at the very shore so water meets land cleanly
      const shore = smoothstep(1.0, 0.9, u);
      const target = lerp(l.level - 0.6, floor, shore);
      h = Math.min(h, target);
    } else {
      const w = 1 - smoothstep(1.0, 1.72, u);
      const bank = l.level + l.bank * smoothstep(1.0, 1.28, u) + 9 * smoothstep(1.28, 1.72, u) + (fbm2(x * 0.007, z * 0.007, 2, l.seed + 21) - 0.5) * 8;
      const rise = smoothstep(0.96, 1.24, u);
      const blended = lerp(l.level - 0.6, Math.max(bank, h), rise);
      h = lerp(h, blended, w);
    }
  }
  return h;
}

export interface Normal3 { x: number; y: number; z: number }

export function normalAt(x: number, z: number, eps = 4): Normal3 {
  const hl = heightAt(x - eps, z);
  const hr = heightAt(x + eps, z);
  const hd = heightAt(x, z - eps);
  const hu = heightAt(x, z + eps);
  let nx = hl - hr;
  let ny = 2 * eps;
  let nz = hd - hu;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len; ny /= len; nz /= len;
  return { x: nx, y: ny, z: nz };
}

/** Water surface elevation at a location (ocean = 0, inland lakes / caldera). Returns null on dry land. */
export function waterSurfaceAt(x: number, z: number): number | null {
  // caldera lake
  {
    const d = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
    if (d < 232) return VOLCANO.caldera + 10;
  }
  if (x > WATERFALL.ux - 60 && x < WATERFALL.ux + 360 && z > WATERFALL.uz - 60 && z < WATERFALL.uz + 320) {
    const base = landscapeHeight(x, z);
    const dd = Math.hypot(x - WF_POOL_X, z - WF_POOL_Z);
    if (dd < WF_METRICS.poolR - 4 && base < WF_METRICS.poolLevel) return WF_METRICS.poolLevel;
  }
  const lakes = getLakes();
  for (const l of lakes) {
    if (Math.hypot(x - l.x, z - l.z) < l.r * 0.9) {
      const h = heightAt(x, z);
      if (h < l.level - 0.2) return l.level;
    }
  }
  if (heightAt(x, z) < -0.5) return 0;
  return null;
}

// ---------------------------------------------------------------------------
// Surface colouring
// ---------------------------------------------------------------------------
export interface SurfaceStyle { r: number; g: number; b: number; grass: number; rock: number; sand: number; snow: number }

function srgb(hex: string): [number, number, number] {
  const v = parseInt(hex.slice(1), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

const COL = {
  snowRock: srgb('#6c707c'),
  snowRockDark: srgb('#4c505c'),
  snowWhite: srgb('#f3f6fc'),
  snowBlueIce: srgb('#c6e0f4'),
  alpine: srgb('#5f7750'),
  alpineDark: srgb('#3e5a3f'),
  rain1: srgb('#2f6034'),
  rain2: srgb('#427a38'),
  rainDark: srgb('#22452b'),
  rainSoil: srgb('#6a5337'),
  grass1: srgb('#7f9a4c'),
  grass2: srgb('#a3ad5f'),
  grassDry: srgb('#b3a45d'),
  grassLush: srgb('#5f8a43'),
  cityGround: srgb('#737b72'),
  cityGreen: srgb('#648550'),
  desertSand: srgb('#d7a564'),
  desertLight: srgb('#eac487'),
  desertDark: srgb('#b7824b'),
  desertRock: srgb('#a45c3d'),
  desertRock2: srgb('#cc814d'),
  canyonRock: srgb('#a35333'),
  canyonRock2: srgb('#cf7b4c'),
  canyonRock3: srgb('#7a3e2e'),
  canyonRim: srgb('#b88658'),
  volcanoRock: srgb('#3d3532'),
  volcanoAsh: srgb('#5c5048'),
  volcanoRust: srgb('#7d4a32'),
  beach: srgb('#ead5a6'),
  seabed: srgb('#4e7f7c'),
  seabedDeep: srgb('#1c3b54'),
  forestFloor: srgb('#4c6236'),
  snowForest: srgb('#3c5547'),
};

function mix3(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function scale3(a: [number, number, number], k: number): [number, number, number] {
  return [a[0] * k, a[1] * k, a[2] * k];
}
function add3(a: [number, number, number], b: [number, number, number], k = 1): [number, number, number] {
  return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
}

/**
 * Computes biome / altitude / slope-aware terrain colour and detail weights.
 * Returns linear RGB + splat weights [grass, rock, sand, snow].
 */
export function surfaceAt(x: number, z: number, h: number, nx: number, ny: number, nz: number): SurfaceStyle {
  const w = biomeWeights(x, z);
  const landSum = Math.max(0.0001, 1 - w.ocean);
  const slope = 1 - clamp(ny, 0, 1);
  const patch = fbm2(x * 0.0014 + 2.2, z * 0.0014 - 3.1, 3, 801);
  const fine = fbm2(x * 0.007, z * 0.007, 2, 802);

  // --- base colour per biome -------------------------------------------------
  // snow range
  let cSnow: [number, number, number];
  const snowLine = 1420 + (patch - 0.5) * 280;
  const alpineLine = 560 + (patch - 0.5) * 160;
  if (h < alpineLine) {
    cSnow = mix3(COL.alpine, COL.snowForest, smoothstep(150, alpineLine, h));
    cSnow = mix3(cSnow, COL.alpineDark, patch * 0.5);
  } else {
    cSnow = mix3(COL.alpineDark, COL.snowRock, smoothstep(alpineLine, 960, h));
    cSnow = mix3(cSnow, COL.snowRockDark, clamp(fine * 0.5, 0, 1));
  }
  const snowCover = smoothstep(snowLine - 160, snowLine + 150, h + (1 - slope) * 320 + (patch - 0.5) * 140);
  cSnow = mix3(cSnow, COL.snowWhite, snowCover);
  // steep faces shed snow and expose dark rock
  const cliff = smoothstep(0.36, 0.62, slope);
  cSnow = mix3(cSnow, mix3(COL.snowRock, COL.snowRockDark, fine), cliff * 0.85);
  // glaciers / ice in low valleys
  const icePatch = smoothstep(0.56, 0.72, fbm2(x * 0.0012 + 9, z * 0.0012, 3, 804)) * smoothstep(650, 1000, h) * (1 - smoothstep(0.12, 0.3, slope));
  cSnow = mix3(cSnow, COL.snowBlueIce, icePatch * 0.65);

  // rainforest
  let cRain = mix3(COL.rainDark, COL.rain1, smoothstep(0.25, 0.7, patch));
  cRain = mix3(cRain, COL.rain2, clamp(fine * 0.7 + (h - 250) / 500 * 0.35, 0, 1));
  cRain = mix3(cRain, COL.rainSoil, smoothstep(0.35, 0.62, slope) * 0.55);

  // grass
  let cGrass = mix3(COL.grass1, COL.grass2, patch);
  cGrass = mix3(cGrass, COL.grassDry, smoothstep(0.52, 0.78, fbm2(x * 0.0009 + 5, z * 0.0009, 3, 805)) * 0.45);
  cGrass = mix3(cGrass, COL.grassLush, smoothstep(220, 120, h) * 0.55);
  cGrass = mix3(cGrass, COL.forestFloor, smoothstep(0.6, 0.8, patch) * 0.3);

  // city plain (mostly hidden by blocks/roads)
  let cCity = mix3(COL.cityGround, COL.cityGreen, smoothstep(0.38, 0.68, patch));
  cCity = mix3(cCity, COL.grass1, 0.2);

  // desert
  let cDesert = mix3(COL.desertSand, COL.desertLight, smoothstep(0.45, 0.95, Math.sin((x * 0.74 + z * 0.67) * 0.0034 + patch * 5.2) * 0.5 + 0.5));
  cDesert = mix3(cDesert, COL.desertDark, smoothstep(300, 520, h) * 0.35);
  cDesert = mix3(cDesert, COL.desertRock, smoothstep(0.2, 0.42, slope) * 0.85);
  cDesert = mix3(cDesert, COL.desertRock2, smoothstep(0.48, 0.7, slope) * smoothstep(420, 640, h) * 0.6);

  let c: [number, number, number] = [
    (cSnow[0] * w.snow + cRain[0] * w.rain + cGrass[0] * w.grass + cCity[0] * w.city + cDesert[0] * w.desert) / landSum,
    (cSnow[1] * w.snow + cRain[1] * w.rain + cGrass[1] * w.grass + cCity[1] * w.city + cDesert[1] * w.desert) / landSum,
    (cSnow[2] * w.snow + cRain[2] * w.rain + cGrass[2] * w.grass + cCity[2] * w.city + cDesert[2] * w.desert) / landSum,
  ];

  let grassW = (w.rain * 0.9 + w.grass * 0.8 + w.city * 0.35 + w.snow * (h < 700 ? 0.45 : 0.1)) / landSum;
  let rockW = slope * 1.2;
  let sandW = w.desert * 0.75;
  let snowW = (cSnow === cSnow ? w.snow * snowCover : 0);

  // --- hero features overrides ----------------------------------------------
  // canyon plateau + walls
  {
    const zfade = smoothstep(-2950, -2350, z) * (1 - smoothstep(1850, 2550, z));
    if (zfade > 0.01) {
      const xc = canyonCenterX(z);
      const hw = canyonHalfWidth(z);
      const dist = Math.abs(x - xc);
      if (dist < hw * 2.15) {
        const dn = clamp((dist + (fbm2(x * 0.0032, z * 0.0032, 3, 683) - 0.5) * 58) / hw, 0, 2.2);
        const strata = Math.sin(h * 0.085 + fbm2(x * 0.004, z * 0.004, 2, 806) * 5.0);
        let rock = mix3(COL.canyonRock, COL.canyonRock2, strata * 0.5 + 0.5);
        rock = mix3(rock, COL.canyonRock3, smoothstep(0.2, 0.85, Math.sin(h * 0.032 + 1.3) * 0.5 + 0.5) * 0.55);
        const rim = smoothstep(0.78, 1.0, dn) * (1 - smoothstep(1.0, 1.18, dn));
        rock = mix3(rock, COL.canyonRim, rim * 0.55);
        const canyonMix = smoothstep(1.2, 0.88, dn) * zfade;
        c = mix3(c, rock, canyonMix * 0.94);
        rockW = Math.max(rockW, canyonMix * 0.9);
        grassW *= 1 - canyonMix * 0.9;
        snowW *= 1 - canyonMix;
        sandW *= 1 - canyonMix;
      }
    }
  }

  // volcano island
  {
    const dv = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
    const vm = 1 - smoothstep(VOLCANO.radius * 0.72, VOLCANO.radius * 1.02, dv);
    if (vm > 0) {
      let vc = mix3(COL.volcanoRock, COL.volcanoAsh, smoothstep(0.35, 0.75, patch));
      vc = mix3(vc, COL.volcanoRust, smoothstep(0.5, 0.78, fine) * 0.6);
      // lush lower slopes
      const green = (1 - smoothstep(120, 360, h)) * 0.75;
      vc = mix3(vc, mix3(COL.rain1, COL.grass1, 0.4), green);
      c = mix3(c, vc, vm);
      rockW = Math.max(rockW, vm * (0.55 + green * -0.3));
      grassW = Math.max(grassW, vm * green * 0.7);
      sandW *= 1 - vm;
      snowW *= 1 - vm;
    }
  }

  // waterfall upper plateau (lush, dark cliff rock, mossy top)
  {
    const ru = Math.hypot(x - WATERFALL.ux, z - WATERFALL.uz);
    if (ru < 600) {
      const topM = 1 - smoothstep(450, 560, ru);
      const cliffM = topM * smoothstep(0.4, 0.7, slope);
      const lush = mix3(COL.rain2, COL.grassLush, 0.3);
      c = mix3(c, lush, topM * (1 - cliffM) * 0.75);
      c = mix3(c, mix3(COL.snowRockDark, COL.rainDark, 0.35), cliffM * 0.8);
      rockW = Math.max(rockW, cliffM * 0.85);
      grassW = Math.max(grassW, topM * (1 - cliffM) * 0.8);
      snowW *= 1 - topM;
      sandW *= 1 - topM;
    }
  }

  // tropical island look (and white sea cliffs for 断潮崖)
  {
    for (const isl of ISLANDS) {
      const d = Math.hypot(x - isl.x, z - isl.z);
      if (d > isl.r * 1.25) continue;
      const coastNoise = 0.84 + 0.3 * fbm2(x * 0.0021 + isl.seed * 1.7, z * 0.0021 - isl.seed * 0.9, 3, isl.seed + 5);
      const q = d / (isl.r * coastNoise);
      if (q >= 1.08) continue;
      const im = 1 - smoothstep(0.9, 1.08, q);
      if (isl.cliff) {
        const strata = Math.sin(h * 0.075 + fbm2(x * 0.006, z * 0.006, 2, 811) * 4.5) * 0.5 + 0.5;
        let rock = mix3(srgb('#e7dcc6'), srgb('#c9b493'), strata);
        rock = mix3(rock, srgb('#9c8770'), smoothstep(0.62, 0.86, strata) * 0.6);
        const cap = (1 - smoothstep(0.34, 0.55, slope)) * smoothstep(90, 160, h);
        rock = mix3(rock, mix3(COL.grass1, COL.rain1, 0.45), cap * 0.7);
        c = mix3(c, rock, im * 0.94);
        rockW = Math.max(rockW, im * (1 - cap * 0.65) * 0.85);
        grassW = Math.max(grassW, im * cap * 0.6);
        sandW *= 1 - im * 0.7;
        snowW *= 1 - im;
      } else {
        const lush = mix3(COL.rain1, COL.grass1, smoothstep(0.3, 0.7, patch));
        const rocky = mix3(COL.rainDark, COL.desertRock, 0.35);
        let tc = mix3(lush, rocky, smoothstep(0.32, 0.58, slope));
        if (h < 7) tc = mix3(COL.beach, tc, smoothstep(1.5, 7, h));
        c = mix3(c, tc, im * 0.92);
        rockW = Math.max(rockW, im * smoothstep(0.34, 0.6, slope) * 0.7);
        grassW = Math.max(grassW, im * (1 - smoothstep(0.34, 0.6, slope)) * 0.85);
        sandW = Math.max(sandW, im * (1 - smoothstep(1, 7, h)) * 0.9);
        snowW *= 1 - im;
      }
    }
  }

  // underwater & beaches
  if (h < 0.8) {
    const depthT = smoothstep(-1, -45, h);
    let sea = mix3(COL.beach, COL.seabed, smoothstep(1.2, -6, h));
    sea = mix3(sea, COL.seabedDeep, depthT);
    c = mix3(c, sea, smoothstep(1.2, -1.5, h) * 0.94 + 0.06);
    sandW = Math.max(sandW, 0.85);
    grassW *= 0.1;
    snowW = 0;
  } else if (h < 7.5) {
    const beach = (1 - smoothstep(1.2, 7.5, h + slope * 4)) * 0.9;
    c = mix3(c, COL.beach, beach);
    sandW = Math.max(sandW, beach * 0.85);
    grassW *= 1 - beach * 0.6;
  }

  // altitude snow can also cap very high non-snow peaks (volcano excluded by override ordering)
  const highSnow = smoothstep(2050, 2350, h + (1 - slope) * 280) * smoothstep(0.3, 0.55, w.snow / landSum + 0.3);
  if (highSnow > 0) {
    const isVolcano = Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.radius;
    if (!isVolcano) {
      c = mix3(c, COL.snowWhite, highSnow * (1 - cliff * 0.7));
      snowW = Math.max(snowW, highSnow);
    }
  }

  // Normalize weights a little
  const g = clamp(grassW, 0, 1), r = clamp(rockW, 0, 1), s = clamp(sandW, 0, 1), sw = clamp(snowW, 0, 1);

  return {
    r: srgbToLinear(clamp(c[0], 0, 1)),
    g: srgbToLinear(clamp(c[1], 0, 1)),
    b: srgbToLinear(clamp(c[2], 0, 1)),
    grass: g,
    rock: r,
    sand: s,
    snow: sw,
  };
}

/** UI region name based on position (used by HUD and map). */
export function getRegionName(x: number, z: number): string {
  if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < 1380) return '赤焰火山';
  // Islands take priority over land biome weights near their shores.
  for (const isl of ISLANDS) {
    const d = Math.hypot(x - isl.x, z - isl.z);
    if (d < isl.r * 1.04) return isl.cliff ? '断潮崖' : '琉璃群岛';
    if (d < isl.r * 2.0) return '琉璃群岛';
  }
  {
    const zfade = smoothstep(-2950, -2350, z) * (1 - smoothstep(1850, 2550, z));
    if (zfade > 0.2 && Math.abs(x - canyonCenterX(z)) < canyonHalfWidth(z) * 2.4) return '苍穹大峡谷';
  }
  {
    const dx = (x - CITY.x) / (CITY.rx * 1.05);
    const dz = (z - CITY.z) / (CITY.rz * 1.05);
    if (dx * dx + dz * dz < 1) return '新港城';
  }
  if (Math.hypot(x - WATERFALL.ux, z - WATERFALL.uz) < 780) return '翡翠雨林 · 银河瀑布';
  const w = biomeWeights(x, z);
  const landSum = 1 - w.ocean;
  if (w.ocean > 0.5) {
    // near an island?
    for (const isl of ISLANDS) if (Math.hypot(x - isl.x, z - isl.z) < isl.r * 2.2) return '琉璃群岛';
    return x > 3600 && z > -300 ? '琉璃海' : '无垠碧海';
  }
  const entries: Array<[BiomeId, number]> = [
    ['snow', w.snow / landSum], ['rain', w.rain / landSum], ['grass', w.grass / landSum], ['city', w.city / landSum], ['desert', w.desert / landSum],
  ];
  entries.sort((a, b) => b[1] - a[1]);
  const labels: Record<BiomeId, string> = { snow: '霜脊雪山', rain: '翡翠雨林', grass: '风吟草原', city: '新港城', desert: '赤金沙海', ocean: '琉璃海' };
  const sub: Record<BiomeId, string> = { snow: '', rain: '', grass: '风吟草原', city: '新港城', desert: '赤金沙海', ocean: '' };
  // finer labels
  if (entries[0][0] === 'snow') {
    if (z < -6500) return '极光冰原';
    if (Math.hypot(x + 1700, z + 4050) < 1300) return '擎天峰群';
    return '霜脊雪山';
  }
  if (entries[0][0] === 'desert') {
    if (Math.hypot(x - 3280, z + 360) < 800) return '赤金沙海 · 天门拱';
    return '赤金沙海';
  }
  if (entries[0][0] === 'grass') {
    if (Math.hypot(x - 3500, z - 4700) < 1800) return '镜月湖湿地';
    return '风吟草原';
  }
  if (entries[0][0] === 'rain') return Math.hypot(x + 6400, z + 500) < 700 ? '翡翠雨林 · 湖心' : '翡翠雨林';
  return labels[entries[0][0]] || sub[entries[0][0]];
}

/** Returns the dominant land biome (or ocean) for vegetation / object placement. */
export function dominantBiome(x: number, z: number): BiomeId {
  const w = biomeWeights(x, z);
  const landSum = 1 - w.ocean;
  if (w.ocean > 0.52) return 'ocean';
  const vals: Array<[BiomeId, number]> = [
    ['snow', w.snow / landSum], ['rain', w.rain / landSum], ['grass', w.grass / landSum], ['city', w.city / landSum], ['desert', w.desert / landSum],
  ];
  vals.sort((a, b) => b[1] - a[1]);
  return vals[0][0];
}

export function isOnRunway(x: number, z: number): boolean {
  return Math.abs(x - AIRPORT.x) < AIRPORT.runwayHalfWidth + 6 && Math.abs(z - AIRPORT.z) < AIRPORT.runwayHalfLen + 12 && Math.abs(heightAt(x, z) - AIRPORT.elev) < 3.5;
}

export function isInCityBounds(x: number, z: number, margin = 0): boolean {
  const dx = (x - CITY.x) / (CITY.rx + margin);
  const dz = (z - CITY.z) / (CITY.rz + margin);
  return dx * dx + dz * dz < 1;
}
