import { AIRPORT, CITY, VOLCANO, WORLD_HALF, WORLD_SIZE } from './config';
import { biomeWeights, getLakes } from './terrain';
import { clamp, fbm2, lerp } from './noise';
import type { WorldData } from './WorldData';

function mix(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

/**
 * Renders a warm cartographic relief map of the whole 24×24 km world.
 * Uses the precomputed 512² height grid with bilinear sampling (fast enough for the loading screen).
 */
export function renderWorldMap(data: WorldData, size = 1024): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const S = data.size;
  const H = data.heights;

  const sampleH = (wx: number, wz: number): number => {
    const fx = clamp((wx + WORLD_HALF) / WORLD_SIZE, 0, 0.9999) * (S - 1);
    const fz = clamp((wz + WORLD_HALF) / WORLD_SIZE, 0, 0.9999) * (S - 1);
    const ix = Math.floor(fx), iz = Math.floor(fz);
    const tx = fx - ix, tz = fz - iz;
    const i1 = Math.min(S - 1, ix + 1), j1 = Math.min(S - 1, iz + 1);
    const a = H[iz * S + ix] * (1 - tx) + H[iz * S + i1] * tx;
    const b = H[j1 * S + ix] * (1 - tx) + H[j1 * S + i1] * tx;
    return a * (1 - tz) + b * tz;
  };

  // coastline shade constant
  const C_SNOW: [number, number, number] = [232, 238, 246];
  const C_SNOW_SH: [number, number, number] = [150, 168, 190];
  const C_ROCK: [number, number, number] = [138, 128, 120];
  const C_RAIN: [number, number, number] = [46, 104, 72];
  const C_RAIN_L: [number, number, number] = [86, 138, 88];
  const C_GRASS: [number, number, number] = [128, 156, 92];
  const C_GRASS_D: [number, number, number] = [88, 118, 72];
  const C_DESERT: [number, number, number] = [216, 172, 112];
  const C_DESERT_L: [number, number, number] = [236, 202, 148];
  const C_CITY: [number, number, number] = [140, 142, 136];

  const stepX = WORLD_SIZE / size;
  const L = [-0.62, -0.58, 0.53]; // light from north-west

  // 1) relief + biome fill
  for (let py = 0; py < size; py++) {
    const wz = -WORLD_HALF + (py + 0.5) * stepX;
    for (let px = 0; px < size; px++) {
      const wx = -WORLD_HALF + (px + 0.5) * stepX;
      const h = sampleH(wx, wz);
      let r: number, g: number, b: number;
      if (h < 0.3) {
        const depth = clamp(-h, 0, 600);
        const shallow: [number, number, number] = [92, 203, 210];
        const mid: [number, number, number] = [36, 128, 170];
        const deep: [number, number, number] = [12, 44, 86];
        const t1 = clamp(depth / 70, 0, 1);
        const t2 = clamp((depth - 70) / 320, 0, 1);
        const c = mix(mix(shallow, mid, t1), deep, t2);
        // shoreline bright rim / shallow sparkle
        const shore = clamp(1 - -h / 6, 0, 1);
        r = c[0] + shore * 18; g = c[1] + shore * 14; b = c[2] + shore * 8;
        // underwater depth contours
        const grid = Math.floor(depth / 80);
        const gridN = Math.floor(clamp(-sampleH(wx + stepX * 1.5, wz) + 0.3, 0, 999) / 80);
        if (grid !== gridN && depth > 20) { r += 10; g += 10; b += 10; }
        // subtle sea texture
        const wv = fbm2(wx * 0.003 + 3, wz * 0.003, 2, 411) - 0.5;
        r += wv * 12; g += wv * 12; b += wv * 10;
      } else {
        const w = biomeWeights(wx, wz);
        const landSum = Math.max(0.001, 1 - w.ocean);
        const snowC = mix(C_SNOW, C_ROCK, clamp((h - 1750) / 500, 0, 0.4));
        const rainC = mix(C_RAIN, C_RAIN_L, clamp(fbm2(wx * 0.002, wz * 0.002, 2, 71), 0, 1));
        const grassC = mix(C_GRASS, C_GRASS_D, clamp(fbm2(wx * 0.0016 + 4, wz * 0.0016, 2, 72), 0, 1));
        const desertC = mix(C_DESERT, C_DESERT_L, clamp(fbm2(wx * 0.0025 + 8, wz * 0.0025, 2, 73), 0, 1));
        // sand rim right at the coast
        const shoreBand = clamp(1 - h / 7, 0, 1) * 0.65;
        const base: [number, number, number] = [
          (snowC[0] * w.snow + rainC[0] * w.rain + grassC[0] * w.grass + desertC[0] * w.desert + C_CITY[0] * w.city) / landSum,
          (snowC[1] * w.snow + rainC[1] * w.rain + grassC[1] * w.grass + desertC[1] * w.desert + C_CITY[1] * w.city) / landSum,
          (snowC[2] * w.snow + rainC[2] * w.rain + grassC[2] * w.grass + desertC[2] * w.desert + C_CITY[2] * w.city) / landSum,
        ];
        const sand: [number, number, number] = [226, 206, 160];
        const c = mix(base, sand, shoreBand);
        // hillshade
        const e = stepX * 1.6;
        const hx = (sampleH(wx + e, wz) - sampleH(wx - e, wz)) / (2 * e);
        const hz = (sampleH(wx, wz + e) - sampleH(wx, wz - e)) / (2 * e);
        let nx = -hx, ny = 1, nz = -hz;
        const nl = Math.hypot(nx, ny, nz);
        nx /= nl; ny /= nl; nz /= nl;
        const shade = clamp(nx * L[0] + ny * L[1] + nz * L[2], 0, 1);
        const lit = 0.62 + shade * 0.62;
        // higher = brighter, slope = rockier
        const slope = 1 - ny;
        const rockMix = clamp(slope * 2.6, 0, 0.72);
        const rockCol = C_SNOW_SH;
        let rr = lerp(c[0], rockCol[0], rockMix * 0.55) * lit;
        let gg = lerp(c[1], rockCol[1], rockMix * 0.55) * lit;
        let bb = lerp(c[2], rockCol[2], rockMix * 0.55) * lit;
        // snow rim for high peaks
        if (h > 1500) {
          const sn = clamp((h - 1500) / 520, 0, 1) * 0.65;
          rr = lerp(rr, 244, sn); gg = lerp(gg, 248, sn); bb = lerp(bb, 255, sn);
        }
        // contour lines every 160 m
        const q0 = Math.floor(h / 160);
        const q1 = Math.floor(sampleH(wx + stepX * 1.4, wz) / 160);
        const q2 = Math.floor(sampleH(wx, wz + stepX * 1.4) / 160);
        if (q0 !== q1 || q0 !== q2) {
          rr *= 0.86; gg *= 0.86; bb *= 0.86;
        }
        r = rr; g = gg; b = bb;
      }
      const o = (py * size + px) * 4;
      img.data[o] = clamp(r, 0, 255);
      img.data[o + 1] = clamp(g, 0, 255);
      img.data[o + 2] = clamp(b, 0, 255);
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const toX = (wx: number) => ((wx + WORLD_HALF) / WORLD_SIZE) * size;
  const toY = (wz: number) => ((wz + WORLD_HALF) / WORLD_SIZE) * size;

  // 2) lakes rendered as flat blue discs
  for (const l of getLakes()) {
    const cx = toX(l.x), cy = toY(l.z), rad = (l.r / WORLD_SIZE) * size;
    const g = ctx.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
    g.addColorStop(0, '#1d7396');
    g.addColorStop(0.82, '#2b97b4');
    g.addColorStop(1, 'rgba(60,160,180,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rad * 1.02, rad * 0.92, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  // caldera lake
  {
    const cx = toX(VOLCANO.x), cy = toY(VOLCANO.z);
    const rr = (232 / WORLD_SIZE) * size;
    ctx.fillStyle = '#2a8fb0';
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,160,110,0.65)'; ctx.lineWidth = 1; ctx.stroke();
  }

  // 3) city grid hint
  {
    const x0 = toX(CITY.x - CITY.rx), x1 = toX(CITY.x + CITY.rx);
    const y0 = toY(CITY.z - CITY.rz), y1 = toY(CITY.z + CITY.rz);
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = '#f4e2c2';
    ctx.lineWidth = 0.7;
    const step = (200 / WORLD_SIZE) * size;
    for (let x = x0; x <= x1; x += step) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); }
    for (let y = y0; y <= y1; y += step) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
    ctx.restore();
    // starport tower marker
    ctx.fillStyle = '#ffe3b0';
    ctx.beginPath(); ctx.arc(toX(CITY.x + 140), toY(CITY.z - 110), 2.5, 0, Math.PI * 2); ctx.fill();
  }
  // airport runway
  {
    const cx = toX(AIRPORT.x), cy = toY(AIRPORT.z);
    const half = (AIRPORT.runwayHalfLen / WORLD_SIZE) * size;
    ctx.strokeStyle = 'rgba(255,235,200,0.85)';
    ctx.lineWidth = Math.max(1.2, (38 / WORLD_SIZE) * size);
    ctx.beginPath(); ctx.moveTo(cx, cy - half); ctx.lineTo(cx, cy + half); ctx.stroke();
  }

  // 4) frame + compass ticks
  ctx.strokeStyle = 'rgba(255,210,150,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(6, 6, size - 12, size - 12);

  return canvas;
}
