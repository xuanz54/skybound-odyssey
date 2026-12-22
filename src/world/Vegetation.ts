import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function paint(geo: THREE.BufferGeometry, colorHex: string, matrix?: THREE.Matrix4): THREE.BufferGeometry {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (matrix) g.applyMatrix4(matrix);
  const c = new THREE.Color(colorHex);
  const count = g.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  // drop uv so merged geometries share identical attribute sets
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

const M = (x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

function mergeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  if (!merged) throw new Error('geometry merge failed');
  merged.computeBoundingSphere();
  merged.computeBoundingBox();
  return merged;
}

function makePine(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(paint(new THREE.CylinderGeometry(0.24, 0.42, 5.4, 5), '#5a4030', M(0, 2.7, 0)));
  parts.push(paint(new THREE.ConeGeometry(2.85, 4.8, 7), '#2f5a3c', M(0, 5.1, 0, 1, 1, 1, 0, 0.3, 0)));
  parts.push(paint(new THREE.ConeGeometry(2.2, 4.0, 7), '#376845', M(0, 7.2, 0, 1, 1, 1, 0, 0.9, 0)));
  parts.push(paint(new THREE.ConeGeometry(1.5, 3.4, 7), '#437a50', M(0, 9.1, 0, 1, 1, 1, 0, 0.1, 0)));
  return mergeParts(parts);
}

function makeBroadleaf(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(paint(new THREE.CylinderGeometry(0.3, 0.56, 5.2, 6), '#5c4330', M(0, 2.6, 0)));
  // a couple of branches
  parts.push(paint(new THREE.CylinderGeometry(0.14, 0.24, 2.8, 5), '#5c4330', M(0.9, 4.8, 0.2, 1, 1, 1, 0, 0, -0.65)));
  parts.push(paint(new THREE.CylinderGeometry(0.12, 0.22, 2.6, 5), '#5c4330', M(-0.8, 4.9, -0.3, 1, 1, 1, 0.2, 0, 0.6)));
  parts.push(paint(new THREE.IcosahedronGeometry(2.9, 1), '#3b7338', M(0, 6.6, 0, 1.05, 0.82, 1.05, 0.2, 0.4, 0)));
  parts.push(paint(new THREE.IcosahedronGeometry(2.15, 1), '#4b8840', M(1.75, 5.75, 0.6, 1, 0.88, 1, 0.5, 0.8, 0.2)));
  parts.push(paint(new THREE.IcosahedronGeometry(2.05, 1), '#356a35', M(-1.55, 6.05, -0.8, 1, 0.86, 1, 0.1, 0.2, 0.4)));
  parts.push(paint(new THREE.IcosahedronGeometry(1.65, 1), '#5a9845', M(0.2, 8.15, 0.3, 1, 0.85, 1, 0.4, 0.1, 0.1)));
  parts.push(paint(new THREE.IcosahedronGeometry(1.45, 0), '#2f6435', M(-1.0, 5.1, 1.35, 1, 0.8, 1, 0.4, 1.1, 0.2)));
  return mergeParts(parts);
}

function cylinderBetween(a: THREE.Vector3, b: THREE.Vector3, r1: number, r2: number, color: string, radial = 5): THREE.BufferGeometry {
  const dir = b.clone().sub(a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r2, r1, len, radial);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const mat = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1));
  return paint(geo, color, mat);
}

function makePalm(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // curved trunk
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    pts.push(new THREE.Vector3(1.9 * t * t, t * 6.8, 0.35 * t * t));
  }
  for (let i = 0; i < 5; i++) {
    const r1 = 0.34 - i * 0.035;
    const r2 = 0.34 - (i + 1) * 0.035;
    parts.push(cylinderBetween(pts[i], pts[i + 1], r1, r2, i % 2 ? '#8a6b48' : '#755a3d', 6));
  }
  const top = pts[5];
  // fronds
  for (let k = 0; k < 8; k++) {
    const geo = new THREE.PlaneGeometry(5.0, 1.35, 7, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = (x + 2.5) / 5.0;
      const width = Math.sin(Math.pow(t, 0.65) * Math.PI) * 0.62 + 0.1;
      const yy = y * width * 2.0 - 2.2 * Math.pow(t, 2.1) + 0.85 * t;
      pos.setY(i, yy);
      pos.setZ(i, Math.abs(y) * 0.28 * (1 - t));
    }
    geo.computeVertexNormals();
    const leaf = paint(geo, k % 2 === 0 ? '#4d8f3d' : '#67a64a');
    // base at trunk top, pointing outward
    const m = M(top.x, top.y, top.z, 1, 1, 1, 0, (k / 8) * Math.PI * 2 + 0.3, 0);
    leaf.applyMatrix4(m);
    parts.push(leaf);
  }
  // coconut cluster
  parts.push(paint(new THREE.IcosahedronGeometry(0.34, 0), '#5e4a2c', M(top.x + 0.2, top.y - 0.35, top.z + 0.15)));
  parts.push(paint(new THREE.IcosahedronGeometry(0.3, 0), '#6a5331', M(top.x - 0.25, top.y - 0.4, top.z - 0.1)));
  return mergeParts(parts);
}

function makeShrub(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(paint(new THREE.CylinderGeometry(0.12, 0.22, 1.3, 5), '#6a5038', M(0, 0.65, 0)));
  parts.push(paint(new THREE.IcosahedronGeometry(1.35, 1), '#7b8a4c', M(0, 1.75, 0, 1.15, 0.8, 1.0, 0.2, 0, 0)));
  parts.push(paint(new THREE.IcosahedronGeometry(0.95, 1), '#939a56', M(0.95, 1.4, 0.35, 1.0, 0.8, 1.0, 0.4, 0.3, 0)));
  parts.push(paint(new THREE.IcosahedronGeometry(0.8, 0), '#657847', M(-0.8, 1.25, -0.3, 1, 0.8, 1, 0, 0.9, 0)));
  return mergeParts(parts);
}

function makeCactus(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(paint(new THREE.CylinderGeometry(0.36, 0.46, 5.6, 7), '#4f7a4b', M(0, 2.8, 0)));
  parts.push(paint(new THREE.SphereGeometry(0.36, 7, 4), '#4f7a4b', M(0, 5.6, 0, 1, 0.7, 1)));
  parts.push(paint(new THREE.CylinderGeometry(0.24, 0.28, 1.5, 6), '#4a7347', M(1.2, 2.9, 0, 1, 1, 1, 0, 0, Math.PI / 2)));
  parts.push(paint(new THREE.CylinderGeometry(0.22, 0.26, 2.6, 6), '#538050', M(1.86, 4.0, 0)));
  parts.push(paint(new THREE.SphereGeometry(0.22, 6, 4), '#538050', M(1.86, 5.3, 0, 1, 0.7, 1)));
  parts.push(paint(new THREE.CylinderGeometry(0.2, 0.25, 1.25, 6), '#4a7347', M(-1.0, 3.65, 0, 1, 1, 1, 0, 0, Math.PI / 2)));
  parts.push(paint(new THREE.CylinderGeometry(0.2, 0.23, 2.2, 6), '#578556', M(-1.56, 4.55, 0)));
  parts.push(paint(new THREE.SphereGeometry(0.2, 6, 4), '#578556', M(-1.56, 5.65, 0, 1, 0.7, 1)));
  return mergeParts(parts);
}

/** Builds each tree archetype once; all are vertex-coloured for instancing. */
export function buildVegetationAssets(): { material: THREE.MeshStandardMaterial; geos: Record<string, THREE.BufferGeometry> } {
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.9,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const geos = {
    pine: makePine(),
    broadleaf: makeBroadleaf(),
    palm: makePalm(),
    shrub: makeShrub(),
    cactus: makeCactus(),
  };
  return { material, geos };
}
