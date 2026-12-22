import * as THREE from 'three';
import { WORLD_HALF, WORLD_SIZE } from './config';
import { heightAt } from './terrain';
import { clamp } from './noise';

export interface WorldData {
  size: number;
  /** terrain elevation in metres, row-major (z rows, x columns) */
  heights: Float32Array;
  /** RGBA texture: R = ocean water depth (0..255 m), G = elevation encoding, B = land mask */
  texture: THREE.DataTexture;
}

/**
 * Pre-samples the whole 24 km world into a 512² grid:
 *  - ocean shader depth / shoreline lookup
 *  - world map / minimap relief rendering
 */
export function buildWorldData(size = 512): WorldData {
  const heights = new Float32Array(size * size);
  const data = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) {
    const z = -WORLD_HALF + ((j + 0.5) / size) * WORLD_SIZE;
    for (let i = 0; i < size; i++) {
      const x = -WORLD_HALF + ((i + 0.5) / size) * WORLD_SIZE;
      const h = heightAt(x, z);
      heights[j * size + i] = h;
      const o = (j * size + i) * 4;
      data[o] = Math.round(clamp(-h / 255, 0, 1) * 255);
      data[o + 1] = Math.round(clamp((h + 250) / 3200, 0, 1) * 255);
      data[o + 2] = h > 0 ? 255 : 0;
      data[o + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return { size, heights, texture };
}

/** Bilinear terrain height lookup from the precomputed grid (for audio / effects). */
export function sampleWorldHeight(data: WorldData, x: number, z: number): number {
  const fx = clamp((x + WORLD_HALF) / WORLD_SIZE, 0, 0.9999) * data.size;
  const fz = clamp((z + WORLD_HALF) / WORLD_SIZE, 0, 0.9999) * data.size;
  const ix = Math.floor(fx), iz = Math.floor(fz);
  const tx = fx - ix, tz = fz - iz;
  const s = data.size;
  const h00 = data.heights[iz * s + ix];
  const h10 = data.heights[iz * s + Math.min(s - 1, ix + 1)];
  const h01 = data.heights[Math.min(s - 1, iz + 1) * s + ix];
  const h11 = data.heights[Math.min(s - 1, iz + 1) * s + Math.min(s - 1, ix + 1)];
  return (h00 * (1 - tx) + h10 * tx) * (1 - tz) + (h01 * (1 - tx) + h11 * tx) * tz;
}
