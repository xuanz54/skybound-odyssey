import * as THREE from 'three';
import type { Environment } from './Sky';
import type { WeatherValues } from '../systems/Weather';
import { clamp, makeRng } from '../world/noise';

export const CLOUD_SEA_Y = 2280;

const CLOUD_LAYER_VERT = /* glsl */ `
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const CLOUD_LAYER_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uNoiseTex;
uniform float uTime;
uniform float uWind;
uniform float uCoverage;
uniform float uThreshold;
uniform float uScale;
uniform float uOpacity;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uLitColor;
uniform vec3 uShadowColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uUnder;
uniform float uFlash;
varying vec3 vWorldPos;

float billow(vec2 p) {
  float n = texture2D(uNoiseTex, p).r * 0.56
          + texture2D(uNoiseTex, p * 2.0 + vec2(0.19, 0.63)).g * 0.29
          + texture2D(uNoiseTex, p * 4.0 + vec2(0.47, 0.21)).b * 0.15;
  return n;
}

void main() {
  float dist = length(vWorldPos - uCamPos);
  // slow wind drift measured in world metres per second
  vec2 wind = vec2(0.92, 0.38) * uTime * (0.00022 * (0.4 + uWind * 1.6));
  vec2 p = vWorldPos.xz * uScale + wind;
  // gentle domain warp keeps shapes organic without marbling
  vec2 w = texture2D(uNoiseTex, p * 0.5 + vec2(0.13, 0.41)).ab - 0.5;
  vec2 q = p + w * 0.17;
  float d = billow(q);
  float cover = clamp(uCoverage, 0.0, 1.0);
  float thr = mix(0.70, 0.31, cover) + uThreshold;
  float dens = smoothstep(thr - 0.03, thr + 0.22, d);
  // soften cloud rims so the deck breaks into wisps
  dens *= smoothstep(thr - 0.02, thr + 0.1, d);
  if (dens < 0.004) discard;

  // directional lighting from a density gradient toward the sun
  vec2 so = normalize(uSunDir.xz + vec2(1e-4)) * 0.03;
  float d2 = billow(q + so);
  float sunUp = max(uSunDir.y, 0.0);
  float lit = clamp(0.46 + (d - d2) * 7.4 + (d - thr) * 0.72 + uSunDir.y * 0.22, 0.0, 1.0);
  // thick interior body sits a touch darker than sunlit crests
  float body = smoothstep(thr + 0.03, thr + 0.36, d);
  lit = mix(lit, lit * 0.84, body * 0.55);
  float edgeGlow = smoothstep(thr, thr + 0.045, d) * (1.0 - smoothstep(thr + 0.045, thr + 0.2, d));
  vec3 litCol = uLitColor + uSunColor * (0.07 + 0.13 * sunUp);
  vec3 col = mix(uShadowColor * 0.86, litCol, lit);
  col += uSunColor * edgeGlow * 0.2 * (0.25 + sunUp);
  // cloud deck seen from below
  col = mix(col, uShadowColor * 0.8 + uFogColor * 0.2, uUnder * 0.62);

  float fogF = 1.0 - exp(-pow(uFogDensity * 0.72 * dist, 2.0));
  col = mix(col, uFogColor, fogF * 0.96);
  col += vec3(0.6, 0.72, 1.0) * uFlash * 0.5 * (0.4 + 0.6 * lit);

  float radial = length(vWorldPos.xz - uCamPos.xz);
  float edge = 1.0 - smoothstep(21000.0, 29000.0, radial);
  // soften right above/below the layer so crossing it feels like mist rather than a hard sheet
  float vertFade = smoothstep(25.0, 140.0, abs(uCamPos.y - vWorldPos.y));
  float alpha = dens * uOpacity * edge * mix(0.72, 1.0, vertFade);
  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const PUFF_VERT = /* glsl */ `
attribute vec3 aCenter;
attribute vec3 aOffset;
attribute vec2 aSize;
attribute vec4 aParams; // x seed, y lightBias, z alpha, w unused
uniform vec3 uCamPos;
uniform float uVisibleFraction;
uniform float uTime;
varying vec2 vUv;
varying float vSeed;
varying float vLight;
varying float vAlpha;
varying float vDist;
varying float vFogDepth;
void main() {
  float extent = 12500.0;
  vec3 c = aCenter;
  c.xz = mod(c.xz - uCamPos.xz + extent, 2.0 * extent) - extent + uCamPos.xz;
  c += aOffset;
  // gentle drift and bob
  c.x += sin(uTime * 0.05 + aParams.x * 40.0) * 45.0;
  c.z += cos(uTime * 0.04 + aParams.x * 23.0) * 35.0;
  float visible = step(aParams.x, uVisibleFraction);
  vec4 mv = viewMatrix * vec4(c, 1.0);
  float d = length(c - uCamPos);
  // fade puffs when the camera is too close (prevents full-screen white cards)
  float nearFade = smoothstep(180.0, 900.0, d);
  float farFade = 1.0 - smoothstep(10500.0, 12500.0, length((c - uCamPos).xz));
  mv.xy += position.xy * aSize * visible * (0.55 + 0.45 * nearFade);
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vSeed = aParams.x;
  vLight = aParams.y;
  vAlpha = aParams.z * visible * nearFade * farFade;
  vDist = d;
  vFogDepth = -mv.z;
}
`;

const PUFF_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uPuffTex;
uniform vec3 uLitColor;
uniform vec3 uShadowColor;
uniform vec3 uSunColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uOpacity;
uniform float uFlash;
varying vec2 vUv;
varying float vSeed;
varying float vLight;
varying float vAlpha;
varying float vDist;
varying float vFogDepth;
void main() {
  float flip = step(0.5, fract(vSeed * 7.13));
  vec2 uv = vec2(mix(vUv.x, 1.0 - vUv.x, flip), vUv.y);
  vec4 t = texture2D(uPuffTex, uv);
  float alpha = t.a * vAlpha * uOpacity;
  if (alpha < 0.004) discard;
  // inner self-shadowing comes from the puff's baked light channel
  float lit = clamp(0.48 + (t.r - 0.5) * 1.24 + vLight, 0.0, 1.0);
  vec3 col = mix(uShadowColor, uLitColor, lit);
  col += uSunColor * pow(lit, 3.2) * 0.12;
  col += vec3(0.62, 0.74, 1.0) * uFlash * 0.45;
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

function makeLayerMat(detailTex: THREE.Texture, opts: { y: number; scale: number; threshold: number; opacity: number }) {
  const mat = new THREE.ShaderMaterial({
    vertexShader: CLOUD_LAYER_VERT,
    fragmentShader: CLOUD_LAYER_FRAG,
    uniforms: {
      uNoiseTex: { value: detailTex }, uTime: { value: 0 }, uWind: { value: 0.3 }, uCoverage: { value: 0.3 }, uThreshold: { value: opts.threshold },
      uScale: { value: opts.scale }, uOpacity: { value: opts.opacity }, uCamPos: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color(1, 1, 1) }, uLitColor: { value: new THREE.Color(1, 1, 1) }, uShadowColor: { value: new THREE.Color(0.6, 0.65, 0.75) },
      uFogColor: { value: new THREE.Color(0.7, 0.8, 0.9) }, uFogDensity: { value: 5e-5 }, uUnder: { value: 0 }, uFlash: { value: 0 },
    },
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const geo = new THREE.PlaneGeometry(60000, 60000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = opts.y;
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  return { mesh, mat, y: opts.y };
}

export class CloudSystem {
  readonly group = new THREE.Group();
  readonly layerY = CLOUD_SEA_Y;
  private detailTex: THREE.Texture;
  private sea: ReturnType<typeof makeLayerMat>;
  private high: ReturnType<typeof makeLayerMat>;
  private puffMat: THREE.ShaderMaterial;
  private puffMesh: THREE.Mesh;
  private time = 0;
  private baseCoverage = 0.3;

  constructor(scene: THREE.Scene, detailTex: THREE.Texture, puffTex: THREE.Texture) {
    this.detailTex = detailTex;
    this.group.name = 'clouds';
    scene.add(this.group);
    this.sea = makeLayerMat(detailTex, { y: CLOUD_SEA_Y, scale: 0.00008, threshold: 0, opacity: 0.94 });
    this.high = makeLayerMat(detailTex, { y: 6400, scale: 0.000042, threshold: 0.035, opacity: 0.42 });
    this.high.mesh.renderOrder = 2;
    this.group.add(this.sea.mesh, this.high.mesh);

    // Instanced billboard cumulus clusters
    const rng = makeRng(90210);
    const CLUSTERS = 46, PUFFS_PER = 6;
    const n = CLUSTERS * PUFFS_PER;
    const centers = new Float32Array(n * 3);
    const offsets = new Float32Array(n * 3);
    const sizes = new Float32Array(n * 2);
    const params = new Float32Array(n * 4);
    let k = 0;
    for (let c = 0; c < CLUSTERS; c++) {
      const cx = (rng() * 2 - 1) * 12500;
      const cz = (rng() * 2 - 1) * 12500;
      const cy = 1550 + rng() * 1600;
      const clusterScale = 0.55 + rng() * 0.95;
      const visibleSeed = (c + 1) / CLUSTERS;
      for (let p = 0; p < PUFFS_PER; p++) {
        const ox = (rng() * 2 - 1) * 420 * clusterScale;
        const oy = (rng() * 2 - 1) * 120 * clusterScale + (p === 0 ? 60 : 0);
        const oz = (rng() * 2 - 1) * 360 * clusterScale;
        centers[k * 3] = cx; centers[k * 3 + 1] = cy; centers[k * 3 + 2] = cz;
        offsets[k * 3] = ox; offsets[k * 3 + 1] = oy; offsets[k * 3 + 2] = oz;
        const sw = (520 + rng() * 480) * clusterScale;
        sizes[k * 2] = sw; sizes[k * 2 + 1] = sw * (0.56 + rng() * 0.22);
        params[k * 4] = visibleSeed;
        params[k * 4 + 1] = 0.1 + (oy / (160 * clusterScale)) * 0.25 + (rng() - 0.5) * 0.12;
        params[k * 4 + 2] = 0.78 + rng() * 0.22;
        params[k * 4 + 3] = rng();
        k++;
      }
    }
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    geo.setAttribute('uv', base.attributes.uv);
    geo.setAttribute('aCenter', new THREE.InstancedBufferAttribute(centers, 3));
    geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
    geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(sizes, 2));
    geo.setAttribute('aParams', new THREE.InstancedBufferAttribute(params, 4));
    geo.instanceCount = n;
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e7);

    this.puffMat = new THREE.ShaderMaterial({
      vertexShader: PUFF_VERT,
      fragmentShader: PUFF_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() }, uVisibleFraction: { value: 0.6 }, uTime: { value: 0 },
        uPuffTex: { value: puffTex }, uLitColor: { value: new THREE.Color(1, 1, 1) }, uShadowColor: { value: new THREE.Color(0.6, 0.65, 0.75) },
        uSunColor: { value: new THREE.Color(1, 1, 1) }, uFogColor: { value: new THREE.Color(0.7, 0.8, 0.9) }, uFogDensity: { value: 5e-5 }, uOpacity: { value: 0.88 }, uFlash: { value: 0 },
      },
      transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    this.puffMesh = new THREE.Mesh(geo, this.puffMat);
    this.puffMesh.frustumCulled = false;
    this.puffMesh.renderOrder = 3;
    this.group.add(this.puffMesh);
  }

  /** Haze amount when the aircraft passes through a dense cloud layer. */
  getHaze(y: number, coverage: number): number {
    const dv = Math.abs(y - CLOUD_SEA_Y);
    const layer = Math.exp(-Math.pow(dv / 260, 2)) * clamp((coverage - 0.12) / 0.8, 0, 1);
    const highDeck = Math.exp(-Math.pow((y - 6400) / 240, 2)) * clamp((coverage - 0.3) / 0.6, 0, 1) * 0.5;
    return clamp(layer + highDeck, 0, 1);
  }

  update(dt: number, env: Environment, w: WeatherValues, _time: number, camPos: THREE.Vector3): void {
    this.time += dt;
    this.baseCoverage = w.coverage;
    const commonColor = (mat: THREE.ShaderMaterial, opts: { scale: number; threshold: number; opacity: number }, layerY: number, isHigh: boolean) => {
      const u = mat.uniforms;
      u.uTime.value = this.time;
      u.uWind.value = w.wind;
      u.uCoverage.value = isHigh ? w.coverage * 0.85 : w.coverage;
      u.uThreshold.value = opts.threshold + (1 - w.coverage) * 0.01;
      u.uOpacity.value = opts.opacity;
      (u.uCamPos.value as THREE.Vector3).copy(camPos);
      (u.uSunDir.value as THREE.Vector3).copy(env.lightDir);
      (u.uSunColor.value as THREE.Color).copy(env.sunLightColor);
      const lit = env.cloudLit.clone().lerp(env.palette.sunColor, 0.18).multiplyScalar(isHigh ? 1.02 : 1.0);
      const shadow = env.cloudShadow.clone();
      (u.uLitColor.value as THREE.Color).copy(lit);
      (u.uShadowColor.value as THREE.Color).copy(shadow);
      (u.uFogColor.value as THREE.Color).copy(env.fogColor);
      u.uFogDensity.value = env.fogDensity;
      u.uUnder.value = camPos.y < layerY ? 1 : 0;
      u.uFlash.value = env.flash;
    };
    commonColor(this.sea.mat, { scale: 0.00008, threshold: 0, opacity: 0.95 }, CLOUD_SEA_Y, false);
    commonColor(this.high.mat, { scale: 0.000042, threshold: 0.035, opacity: 0.36 + w.overcast * 0.18 }, 6400, true);
    this.sea.mesh.position.set(camPos.x, CLOUD_SEA_Y, camPos.z);
    this.high.mesh.position.set(camPos.x, 6400, camPos.z);

    const pu = this.puffMat.uniforms;
    (pu.uCamPos.value as THREE.Vector3).copy(camPos);
    pu.uTime.value = this.time;
    pu.uVisibleFraction.value = clamp(0.32 + w.coverage * 0.68 + w.overcast * 0.1, 0, 1);
    (pu.uLitColor.value as THREE.Color).copy(env.cloudLit).lerp(env.palette.sunColor, 0.16);
    (pu.uShadowColor.value as THREE.Color).copy(env.cloudShadow).multiplyScalar(0.94);
    (pu.uSunColor.value as THREE.Color).copy(env.sunLightColor);
    (pu.uFogColor.value as THREE.Color).copy(env.fogColor);
    pu.uFogDensity.value = env.fogDensity;
    pu.uOpacity.value = 0.78 + w.overcast * 0.14;
    pu.uFlash.value = env.flash;
  }
}
