import { AIRPORT, CITY, VOLCANO, WORLD_HALF, WORLD_SIZE } from './config';
import { biomeWeights, getLakes } from './terrain';
import { clamp, fbm2, lerp } from './noise';
import type { WorldData } from './WorldData';

function mix(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

/**
 * Renders an editorial-atlas relief map of the whole 24×24 km world:
 * ink-blue bathymetry, sage / olive / ochre / bone land tints, hillshading and fine contour lines.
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

  // atlas palette — warm bone highs, muted sage forest, ochre desert, cool ink sea
  const C_SNOW: [number, number, number] = [246, 242, 230];
  const C_SNOW_SH: [number, number, number] = [160, 168, 170];
  const C_ROCK: [number, number, number] = [132, 120, 102];
  const C_RAIN: [number, number, number] = [40, 88, 66];
  const C_RAIN_L: [number, number, number] = [82, 122, 84];
  const C_GRASS: [number, number, number] = [152, 158, 102];
  const C_GRASS_D: [number, number, number] = [108, 124, 84];
  const C_DESERT: [number, number, number] = [214, 172, 110];
  const C_DESERT_L: [number, number, number] = [236, 208, 156];
  const C_CITY: [number, number, number] = [146, 146, 136];
  const C_SAND: [number, number, number] = [214, 196, 154];

  const stepX = WORLD_SIZE / size;
  const L = [-0.62, -0.58, 0.53]; // light from north-west

  // 1) relief + biome fill
  for (let py = 0; py < size; py++) {
    const wz = -WORLD_HALF + (py + 0.5) * stepX;
    for (let px = 0; px < size; px++) {
      const wx = -WORLD_HALF + (px + 0.5) * stepX;
      const h = sampleH(wx, wz);
      const grain = (fbm2(wx * 0.012, wz * 0.012, 2, 991) - 0.5) * 9;
      let r: number, g: number, b: number;
      if (h < 0.3) {
        const depth = clamp(-h, 0, 600);
        const shallow: [number, number, number] = [74, 142, 150];
        const mid: [number, number, number] = [34, 92, 112];
        const deep: [number, number, number] = [11, 38, 60];
        const t1 = clamp(depth / 60, 0, 1);
        const t2 = clamp((depth - 60) / 300, 0, 1);
        const c = mix(mix(shallow, mid, t1), deep, t2);
        // pale shoreline rim / shallow water
        const shore = clamp(1 - -h / 6, 0, 1);
        r = c[0] + shore * 12 + grain * 0.6;
        g = c[1] + shore * 12 + grain * 0.6;
        b = c[2] + shore * 9 + grain * 0.6;
        // bathymetric depth contours every 80 m
        const grid = Math.floor(depth / 80);
        const gridN = Math.floor(clamp(-sampleH(wx + stepX * 1.5, wz) + 0.3, 0, 999) / 80);
        if (grid !== gridN && depth > 20) { r += 7; g += 9; b += 9; }
        const wv = fbm2(wx * 0.003 + 3, wz * 0.003, 2, 411) - 0.5;
        r += wv * 8; g += wv * 8; b += wv * 7;
      } else {
        const w = biomeWeights(wx, wz);
        const landSum = Math.max(0.001, 1 - w.ocean);
        const snowC = mix(C_SNOW, C_ROCK, clamp((h - 2150) / 700, 0, 0.3));
        const rainC = mix(C_RAIN, C_RAIN_L, clamp(fbm2(wx * 0.002, wz * 0.002, 2, 71), 0, 1));
        const grassC = mix(C_GRASS, C_GRASS_D, clamp(fbm2(wx * 0.0016 + 4, wz * 0.0016, 2, 72), 0, 1));
        const desertC = mix(C_DESERT, C_DESERT_L, clamp(fbm2(wx * 0.0025 + 8, wz * 0.0025, 2, 73), 0, 1));
        // sand rim right at the coast
        const shoreBand = clamp(1 - h / 7, 0, 1) * 0.55;
        const base: [number, number, number] = [
          (snowC[0] * w.snow + rainC[0] * w.rain + grassC[0] * w.grass + desertC[0] * w.desert + C_CITY[0] * w.city) / landSum,
          (snowC[1] * w.snow + rainC[1] * w.rain + grassC[1] * w.grass + desertC[1] * w.desert + C_CITY[1] * w.city) / landSum,
          (snowC[2] * w.snow + rainC[2] * w.rain + grassC[2] * w.grass + desertC[2] * w.desert + C_CITY[2] * w.city) / landSum,
        ];
        const c = mix(base, C_SAND, shoreBand);
        // hillshade
        const e = stepX * 1.6;
        const hx = (sampleH(wx + e, wz) - sampleH(wx - e, wz)) / (2 * e);
        const hz = (sampleH(wx, wz + e) - sampleH(wx, wz - e)) / (2 * e);
        let nx = -hx, ny = 1, nz = -hz;
        const nl = Math.hypot(nx, ny, nz);
        nx /= nl; ny /= nl; nz /= nl;
        const shade = clamp(nx * L[0] + ny * L[1] + nz * L[2], 0, 1);
        const lit = 0.88 + shade * 0.46;
        // higher = brighter, slope = rockier (snowfields stay broad and pale)
        const slope = 1 - ny;
        const rockMix = clamp(slope * 2.6, 0, 0.72) * (1 - w.snow * 0.88);
        const rockCol = h > 1200 ? C_SNOW_SH : C_ROCK;
        let rr = lerp(c[0], rockCol[0], rockMix * 0.55) * lit;
        let gg = lerp(c[1], rockCol[1], rockMix * 0.55) * lit;
        let bb = lerp(c[2], rockCol[2], rockMix * 0.55) * lit;
        // snow crests on high peaks
        if (h > 1350 && w.snow > 0.12) {
          const sn = clamp((h - 1350) / 520, 0, 1) * clamp(w.snow * 1.5, 0, 1) * 0.82;
          rr = lerp(rr, 246, sn); gg = lerp(gg, 242, sn); bb = lerp(bb, 230, sn);
        }
        // contour lines every 160 m; index contours every 640 m are stronger
        const q0 = Math.floor(h / 160);
        const q1 = Math.floor(sampleH(wx + stepX * 1.4, wz) / 160);
        const q2 = Math.floor(sampleH(wx, wz + stepX * 1.4) / 160);
        if (q0 !== q1 || q0 !== q2) {
          const idx = q0 % 4 === 0;
          const k = idx ? 0.86 : 0.93;
          rr *= k; gg *= k; bb *= k;
          // faint ink hairline offset for crispness
          rr -= idx ? 4 : 1.5; gg -= idx ? 4 : 1.5; bb -= idx ? 3 : 1;
        }
        // coastline ink hairline
        if (h < 8 && (sampleH(wx - stepX * 1.8, wz) < 0.3 || sampleH(wx + stepX * 1.8, wz) < 0.3 ||
          sampleH(wx, wz - stepX * 1.8) < 0.3 || sampleH(wx, wz + stepX * 1.8) < 0.3)) {
          rr = lerp(rr, 32, 0.55); gg = lerp(gg, 40, 0.55); bb = lerp(bb, 42, 0.55);
        }
        r = rr + grain; g = gg + grain; b = bb + grain;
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

  // 2) lakes rendered as flat ink-teal discs
  for (const l of getLakes()) {
    const cx = toX(l.x), cy = toY(l.z), rad = (l.r / WORLD_SIZE) * size;
    const g = ctx.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
    g.addColorStop(0, '#2c5f70');
    g.addColorStop(0.82, '#3f7f8d');
    g.addColorStop(1, 'rgba(70,130,140,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rad * 1.02, rad * 0.92, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  // caldera lake
  {
    const cx = toX(VOLCANO.x), cy = toY(VOLCANO.z);
    const rr = (232 / WORLD_SIZE) * size;
    ctx.fillStyle = '#3c7787';
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(212,128,98,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  }

  // 3) city grid hint
  {
    const x0 = toX(CITY.x - CITY.rx), x1 = toX(CITY.x + CITY.rx);
    const y0 = toY(CITY.z - CITY.rz), y1 = toY(CITY.z + CITY.rz);
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = '#eee9dd';
    ctx.lineWidth = 0.7;
    const step = (200 / WORLD_SIZE) * size;
    for (let x = x0; x <= x1; x += step) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); }
    for (let y = y0; y <= y1; y += step) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
    ctx.restore();
    // starport tower marker
    ctx.fillStyle = '#f2d9a8';
    ctx.beginPath(); ctx.arc(toX(CITY.x + 140), toY(CITY.z - 110), 2.5, 0, Math.PI * 2); ctx.fill();
  }
  // airport runway
  {
    const cx = toX(AIRPORT.x), cy = toY(AIRPORT.z);
    const half = (AIRPORT.runwayHalfLen / WORLD_SIZE) * size;
    ctx.strokeStyle = 'rgba(240,226,196,0.9)';
    ctx.lineWidth = Math.max(1.2, (38 / WORLD_SIZE) * size);
    ctx.beginPath(); ctx.moveTo(cx, cy - half); ctx.lineTo(cx, cy + half); ctx.stroke();
  }

  // satin paper grain (very light, keeps the atlas print feel)
  {
    const grain = ctx.getImageData(0, 0, size, size);
    for (let i = 0; i < grain.data.length; i += 4) {
      const px = (i / 4) % size, py = Math.floor((i / 4) / size);
      const n = (Math.sin(px * 1.7 + py * 0.9) * 0.5 + Math.sin(px * 0.31 - py * 1.3) * 0.5) * 2.2 + (Math.random() - 0.5) * 3.6;
      grain.data[i] = clamp(grain.data[i] + n, 0, 255);
      grain.data[i + 1] = clamp(grain.data[i + 1] + n, 0, 255);
      grain.data[i + 2] = clamp(grain.data[i + 2] + n * 0.9, 0, 255);
    }
    ctx.putImageData(grain, 0, 0);
  }

  // 4) neat double frame + brass rule
  ctx.strokeStyle = 'rgba(201,164,106,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(6, 6, size - 12, size - 12);
  ctx.strokeStyle = 'rgba(238,233,221,0.12)';
  ctx.lineWidth = 1;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  return canvas;
}
