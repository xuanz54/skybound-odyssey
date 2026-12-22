import * as THREE from 'three';
import { clamp, fbm2, hashInt, smoothstep } from '../world/noise';

/** Tileable value noise on an integer lattice of `period` cells. */
function tileNoise(x: number, y: number, period: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const w = (v: number, p: number) => ((v % p) + p) % p;
  const a = hashInt(w(ix, period), w(iy, period), seed);
  const b = hashInt(w(ix + 1, period), w(iy, period), seed);
  const c = hashInt(w(ix, period), w(iy + 1, period), seed);
  const d = hashInt(w(ix + 1, period), w(iy + 1, period), seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function tileFbm(u: number, v: number, basePeriod: number, octaves: number, seed: number): number {
  let amp = 0.5;
  let sum = 0;
  let norm = 0;
  let period = basePeriod;
  for (let i = 0; i < octaves; i++) {
    sum += amp * tileNoise(u * period, v * period, period, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    period *= 2;
  }
  return sum / norm;
}

/**
 * RGBA detail texture shared by terrain / water / clouds.
 * R: fine grain, G: medium patches, B: coarse blotches, A: ridged / cellular streaks.
 */
export function createDetailTexture(size = 256): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const r = tileFbm(u, v, 16, 4, 901);
      const g = tileFbm(u, v, 6, 4, 902);
      const b = tileFbm(u, v, 3, 3, 903);
      const n = tileFbm(u, v, 8, 3, 904);
      const a = clamp(1 - Math.abs(n * 2 - 1) * 1.6, 0, 1);
      const i = (y * size + x) * 4;
      data[i] = Math.round(clamp(r * 1.2 - 0.1, 0, 1) * 255);
      data[i + 1] = Math.round(clamp(g * 1.25 - 0.12, 0, 1) * 255);
      data[i + 2] = Math.round(clamp(b * 1.3 - 0.15, 0, 1) * 255);
      data[i + 3] = Math.round(a * 255);
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Fluffy cumulus puff sprite (alpha mask + white RGB). */
export function createCloudPuffTexture(size = 128, seed = 1): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  // Several overlapping soft lobes give a cauliflower silhouette.
  const lobes: Array<[number, number, number, number]> = [];
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 11; i++) {
    const ang = rnd() * Math.PI * 2;
    const rad = Math.pow(rnd(), 0.7) * 0.23;
    lobes.push([0.5 + Math.cos(ang) * rad, 0.5 + Math.sin(ang) * rad * 0.72, 0.17 + rnd() * 0.16, 0.9 + rnd() * 0.2]);
  }
  lobes.push([0.5, 0.5, 0.33, 1.2]);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size;
      const v = (y + 0.5) / size;
      let density = 0;
      for (const [cx, cy, cr, strength] of lobes) {
        const d = Math.hypot(u - cx, (v - cy) * 1.15) / cr;
        density = Math.max(density, (1 - smoothstep(0.3, 1.0, d)) * strength);
      }
      const n = fbm2(u * 7 + seed * 3.1, v * 7 - seed * 1.7, 4, seed + 31);
      const rim = Math.hypot(u - 0.5, v - 0.52) * 2;
      let alpha = clamp(density * (0.72 + n * 0.6) - rim * 0.18, 0, 1);
      alpha = smoothstep(0.04, 0.72, alpha);
      const shade = 0.78 + 0.3 * fbm2(u * 5 + 2, v * 5 + 9, 3, seed + 13);
      const i = (y * size + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.round(clamp(shade, 0, 1) * 255);
      img.data[i + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial glow sprite for sun, lamps, particles and UI-style markers. */
export function createGlowTexture(size = 128, inner = 0.15): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(inner, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.38, 'rgba(255,255,255,0.36)');
  g.addColorStop(0.68, 'rgba(255,255,255,0.09)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Soft circular smoke/mist sprite. */
export function createMistTexture(size = 128, seed = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size;
      const v = (y + 0.5) / size;
      const r = Math.hypot(u - 0.5, v - 0.5) * 2;
      const n = fbm2(u * 4 + seed, v * 4 - seed, 4, seed);
      const alpha = clamp((1 - smoothstep(0.1, 1.0, r + (0.5 - n) * 0.7)) * (0.55 + n * 0.6), 0, 1);
      const i = (y * size + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
      img.data[i + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Draw the instrument panel texture for the cockpit (updated at low frequency). */
export function createCockpitPanelCanvas(): { canvas: HTMLCanvasElement; redraw: (data: { speed: number; alt: number; hdg: number; pitch: number; roll: number; vs: number; throttle: number }) => void } {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 300;
  const ctx = canvas.getContext('2d')!;
  const redraw = (d: { speed: number; alt: number; hdg: number; pitch: number; roll: number; vs: number; throttle: number }) => {
    // panel backing
    const grad = ctx.createLinearGradient(0, 0, 0, 300);
    grad.addColorStop(0, '#161c24');
    grad.addColorStop(1, '#090c11');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 300);
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 1016, 292);

    const gauge = (cx: number, cy: number, r: number, label: string, value: string) => {
      const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      g.addColorStop(0, '#1d2a39');
      g.addColorStop(1, '#070a10');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7e8fa3';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(220,235,255,0.55)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const r1 = r - (i % 3 === 0 ? 20 : 12);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8));
        ctx.stroke();
      }
      ctx.fillStyle = '#e8f1ff';
      ctx.textAlign = 'center';
      ctx.font = '600 30px "Segoe UI", sans-serif';
      ctx.fillText(value, cx, cy + r * 0.46);
      ctx.fillStyle = '#8fa3bb';
      ctx.font = '500 18px "Segoe UI", sans-serif';
      ctx.fillText(label, cx, cy + r + 26);
    };

    // airspeed
    gauge(90, 140, 76, 'AIRSPEED km/h', Math.round(d.speed).toString().padStart(3, '0'));
    // altimeter
    gauge(934, 140, 76, 'ALTITUDE m', Math.round(d.alt).toString());
    // secondary gauges
    gauge(268, 142, 56, 'HDG', Math.round(d.hdg).toString().padStart(3, '0'));
    gauge(756, 142, 56, 'THR %', Math.round(d.throttle * 100).toString());
    gauge(648, 148, 46, 'V/S', (d.vs >= 0 ? '+' : '') + d.vs.toFixed(1));

    // attitude indicator
    const cx = 512, cy = 138, r = 92;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2); ctx.clip();
    ctx.translate(cx, cy);
    ctx.rotate(-d.roll);
    const pxPerDeg = 2.5;
    ctx.translate(0, d.pitch * 57.3 * pxPerDeg);
    ctx.fillStyle = '#2c7fbe'; ctx.fillRect(-200, -300, 400, 300);
    ctx.fillStyle = '#8b5a2b'; ctx.fillRect(-200, 0, 400, 300);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(200, 0); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    for (let p = -30; p <= 30; p += 10) {
      if (p === 0) continue;
      const y = -p * 57.3 * pxPerDeg;
      ctx.beginPath(); ctx.moveTo(-34, y); ctx.lineTo(34, y); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#c8d6e8'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2); ctx.stroke();
    // aircraft reference
    ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 56, cy); ctx.lineTo(cx - 18, cy); ctx.lineTo(cx - 8, cy + 10);
    ctx.moveTo(cx + 56, cy); ctx.lineTo(cx + 18, cy); ctx.lineTo(cx + 8, cy + 10); ctx.stroke();
    ctx.fillStyle = '#ffb84d'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();

    // annunciator strip
    ctx.fillStyle = '#0d1218'; ctx.fillRect(360, 248, 304, 34);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.strokeRect(360, 248, 304, 34);
    ctx.fillStyle = d.throttle > 0.85 ? '#ffb84d' : '#6fe3b0';
    ctx.font = '600 18px "Segoe UI", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(d.throttle > 0.85 ? 'BOOST · 加力' : 'SKYBOUND S-1 · CRUISE', 512, 271);
    ctx.fillStyle = '#3c4a5a';
    ctx.fillRect(1010, 26, 6, 248 - 52);
  };
  redraw({ speed: 0, alt: 0, hdg: 0, pitch: 0, roll: 0, vs: 0, throttle: 0 });
  return { canvas, redraw };
}
