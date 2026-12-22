import * as THREE from 'three';
import type { Environment } from './Sky';
import type { WeatherValues } from '../systems/Weather';

const WATER_VERT = /* glsl */ `
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const OCEAN_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform sampler2D uNoiseTex;
uniform sampler2D uHeightTex;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform float uAmbient;
uniform float uOvercast;
uniform float uStorm;
uniform float uRain;
uniform float uDay;
varying vec3 vWorldPos;

float waveField(vec2 w, float t) {
  vec2 uvA = w * 0.034 + vec2(t * 0.040, t * 0.024);
  vec2 uvB = w * 0.105 * vec2(1.0, -1.0) + vec2(-t * 0.062, t * 0.048);
  float a = texture2D(uNoiseTex, uvA).g * 0.64 + texture2D(uNoiseTex, uvB).a * 0.36;
  return a;
}

void main() {
  vec2 w = vWorldPos.xz;
  float dist = length(vWorldPos - uCamPos);
  vec2 huv = (w + vec2(12000.0)) / 24000.0;
  float depth = texture2D(uHeightTex, huv).r * 255.0;
  if (depth < 0.02) discard;

  float t = uTime;
  vec2 uvA = w * 0.034 + vec2(t * 0.040, t * 0.024);
  vec2 uvB = w * 0.105 * vec2(1.0, -1.0) + vec2(-t * 0.062, t * 0.048);
  vec4 sA = texture2D(uNoiseTex, uvA);
  vec4 sB = texture2D(uNoiseTex, uvB);
  vec4 sA1 = texture2D(uNoiseTex, uvA + vec2(0.007, 0.0));
  vec4 sA2 = texture2D(uNoiseTex, uvA + vec2(0.0, 0.007));
  vec4 sB1 = texture2D(uNoiseTex, uvB + vec2(0.02, 0.0));
  vec4 sB2 = texture2D(uNoiseTex, uvB + vec2(0.0, 0.02));
  float a0 = sA.g * 0.64 + sB.a * 0.36;
  float ax = sA1.g * 0.64 + sB1.a * 0.36;
  float az = sA2.g * 0.64 + sB2.a * 0.36;
  vec4 coarse = texture2D(uNoiseTex, w * 0.008 + vec2(t * 0.011, t * 0.007));
  float nearFade = clamp(1.0 - dist / 14000.0, 0.0, 1.0);
  float bump = (3.5 + 11.0 * nearFade) * (1.0 + uStorm * 1.35);
  vec3 N = normalize(vec3((a0 - ax) * bump + (coarse.b - 0.5) * 0.22, 1.0, (a0 - az) * bump + (coarse.g - 0.5) * 0.22));

  // rain dimples
  if (uRain > 0.05) {
    vec2 ruv = w * 0.42 + vec2(t * 0.6, -t * 0.4);
    float r1 = texture2D(uNoiseTex, ruv).a;
    float r2 = texture2D(uNoiseTex, ruv * 1.7 + 0.31).r;
    N.xz += (vec2(r1, r2) - 0.5) * 0.22 * uRain * smoothstep(180.0, 20.0, dist);
    N = normalize(N);
  }

  vec3 V = normalize(uCamPos - vWorldPos);
  float ndv = max(dot(N, V), 0.0);
  float fres = 0.022 + 0.978 * pow(1.0 - ndv, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.015;
  R = normalize(R);

  vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
  float sdot = max(dot(R, uSunDir), 0.0);
  float sunUp = smoothstep(-0.04, 0.07, uSunDir.y);
  float sunVis = sunUp * (1.0 - uOvercast * 0.78);
  // glowing sun path and sparkling glints
  float glint = texture2D(uNoiseTex, w * 0.42 + t * 0.02).a;
  skyRef += uSunColor * (pow(sdot, 360.0) * 4.2 + pow(sdot, 36.0) * 0.32 + pow(sdot, 8.0) * 0.08) * sunVis * (0.65 + 0.7 * glint);

  float depthT = smoothstep(0.0, 58.0, depth);
  vec3 waterCol = mix(uShallow, uDeep, pow(depthT, 0.7));
  // wave shading: crests lighter, troughs deeper
  float crest = smoothstep(0.48, 0.78, a0);
  waterCol *= 0.72 + 0.5 * uAmbient * 0.5 + 0.18 * crest;
  waterCol += uShallow * crest * 0.12 * uAmbient;

  // shoreline foam and storm whitecaps
  float shore = 1.0 - smoothstep(0.0, 5.2, depth);
  float foamWave = 0.5 + 0.5 * sin(depth * 1.9 - t * 1.45 + coarse.r * 8.0 + sB.g * 3.0);
  float foam = shore * (0.4 + 0.6 * foamWave) * (0.75 + 0.4 * sB.r);
  foam += smoothstep(0.69, 0.82, a0) * (uStorm * 0.62 + uRain * 0.12 + 0.03);
  foam = clamp(foam, 0.0, 1.0);
  foam *= smoothstep(0.3, 1.0, depth + 0.2);

  float alpha = mix(0.58, 0.975, smoothstep(0.0, 11.0, depth));
  alpha = clamp(max(max(alpha, fres * 0.92), foam * 0.88), 0.0, 1.0);

  vec3 col = mix(waterCol, skyRef, clamp(fres * 0.92, 0.0, 1.0));
  vec3 foamCol = mix(vec3(0.62, 0.72, 0.8), vec3(1.0, 0.99, 0.96), uDay) * (0.45 + 0.55 * uDay) + skyRef * 0.2;
  foamCol = mix(foamCol, uFogColor, uOvercast * 0.35);
  col = mix(col, foamCol, foam * 0.84);

  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, fogF);

  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const INLAND_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform sampler2D uNoiseTex;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform float uAmbient;
uniform float uOvercast;
uniform float uWaveScale;
uniform vec2 uFlowDir;
uniform float uFlowSpeed;
uniform float uFoam;
uniform float uOpacity;
uniform float uDay;
varying vec3 vWorldPos;

void main() {
  vec2 w = vWorldPos.xz;
  float dist = length(vWorldPos - uCamPos);
  float t = uTime;
  vec2 flow = uFlowDir * uFlowSpeed * t;
  vec2 uvA = w * 0.085 - flow * 0.045 + vec2(t * 0.02, t * 0.012);
  vec2 uvB = w * 0.24 + flow * 0.11 + vec2(-t * 0.024, t * 0.03);
  vec4 sA = texture2D(uNoiseTex, uvA);
  vec4 sB = texture2D(uNoiseTex, uvB);
  float a0 = sA.g * 0.6 + sB.a * 0.4;
  float ax = texture2D(uNoiseTex, uvA + vec2(0.006, 0.0)).g * 0.6 + texture2D(uNoiseTex, uvB + vec2(0.018, 0.0)).a * 0.4;
  float az = texture2D(uNoiseTex, uvA + vec2(0.0, 0.006)).g * 0.6 + texture2D(uNoiseTex, uvB + vec2(0.0, 0.018)).a * 0.4;
  float bump = 7.5 * uWaveScale * (1.0 + uFlowSpeed * 0.35);
  vec3 N = normalize(vec3((a0 - ax) * bump, 1.0, (a0 - az) * bump));
  vec3 V = normalize(uCamPos - vWorldPos);
  float ndv = max(dot(N, V), 0.0);
  float fres = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.02;
  vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
  float sdot = max(dot(R, uSunDir), 0.0);
  float sunVis = smoothstep(-0.04, 0.07, uSunDir.y) * (1.0 - uOvercast * 0.78);
  skyRef += uSunColor * (pow(sdot, 300.0) * 3.6 + pow(sdot, 28.0) * 0.25) * sunVis;

  vec3 col = mix(uDeep, uShallow, smoothstep(0.3, 0.72, a0) * 0.55 + 0.25);
  col *= 0.72 + 0.42 * uAmbient;
  col = mix(col, skyRef, clamp(fres * 0.88, 0.0, 1.0));

  // flow foam / riffles
  float riffle = smoothstep(0.62, 0.82, sB.a * 0.6 + sA.g * 0.5) * uFoam;
  float rip2 = smoothstep(0.58, 0.8, texture2D(uNoiseTex, w * 0.32 + flow * 0.17).a) * uFoam * 0.6;
  vec3 foamCol = mix(vec3(0.66, 0.78, 0.86), vec3(1.0), uDay) * (0.45 + 0.55 * uDay) + skyRef * 0.25;
  col = mix(col, foamCol, clamp(riffle + rip2, 0.0, 0.8));

  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(max(col, vec3(0.0)), uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const FALL_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const FALL_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform sampler2D uNoiseTex;
uniform vec3 uTint;
uniform vec3 uSunColor;
uniform float uAmbient;
uniform float uOpacity;
uniform float uSpeed;
uniform float uLayer;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  // falling water: elongated streaks moving down (v increases downward)
  vec2 uv1 = vec2(vUv.x * 2.6 + uLayer * 0.37, vUv.y * 1.7 - uTime * uSpeed);
  vec2 uv2 = vec2(vUv.x * 5.2 - uLayer * 0.21, vUv.y * 3.6 - uTime * uSpeed * 1.65);
  float n1 = texture2D(uNoiseTex, uv1).g;
  float n2 = texture2D(uNoiseTex, uv2).a;
  float n3 = texture2D(uNoiseTex, vec2(vUv.x * 1.3 + uLayer, vUv.y * 1.1 - uTime * uSpeed * 0.6)).b;
  float streak = smoothstep(0.3, 0.74, n1 * 0.58 + n2 * 0.46 + n3 * 0.22);
  float body = smoothstep(0.22, 0.72, n1 * 0.55 + n2 * 0.5 + 0.2);
  float foam = smoothstep(0.56, 0.82, n2 * 0.65 + n1 * 0.55);
  // widen + fade at edges, break into spray at the bottom
  float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
  // noise-warped edge
  edge *= smoothstep(0.22, 0.55, edge * 0.82 + n1 * 0.38);
  float top = smoothstep(0.0, 0.025, vUv.y);
  float bottom = 1.0 - smoothstep(0.9, 1.0, vUv.y + (n1 - 0.5) * 0.1);
  float baseAlpha = edge * top * bottom * (0.5 + 0.5 * body);
  vec3 waterCol = mix(uTint * 0.72, vec3(0.93, 0.98, 1.0), clamp(streak * 0.8 + foam * 0.6, 0.0, 1.0));
  waterCol *= 0.62 + 0.48 * uAmbient;
  waterCol += uSunColor * foam * 0.16;
  float alpha = clamp(baseAlpha * (0.74 + streak * 0.26) * uOpacity, 0.0, 1.0);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(waterCol, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export interface InlandOptions {
  waveScale?: number;
  flowSpeed?: number;
  foam?: number;
  opacity?: number;
}

export class WaterSystem {
  readonly group = new THREE.Group();
  readonly ocean: THREE.Mesh;
  private oceanMat: THREE.ShaderMaterial;
  private detailTex: THREE.Texture;
  private inland: Array<{ mat: THREE.ShaderMaterial }> = [];
  private falls: Array<{ mat: THREE.ShaderMaterial; layer: number }> = [];

  constructor(scene: THREE.Scene, detailTex: THREE.Texture, heightTex: THREE.Texture) {
    this.detailTex = detailTex;
    this.group.name = 'water';
    scene.add(this.group);

    this.oceanMat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERT,
      fragmentShader: OCEAN_FRAG,
      uniforms: {
        uTime: { value: 0 }, uCamPos: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color(1, 1, 1) },
        uSkyZenith: { value: new THREE.Color('#1c5fc8') }, uSkyHorizon: { value: new THREE.Color('#bfe2ff') }, uFogColor: { value: new THREE.Color('#c5dff6') }, uFogDensity: { value: 5e-5 },
        uNoiseTex: { value: detailTex }, uHeightTex: { value: heightTex }, uShallow: { value: new THREE.Color('#35c5c6') }, uDeep: { value: new THREE.Color('#0d518a') },
        uAmbient: { value: 1 }, uOvercast: { value: 0 }, uStorm: { value: 0 }, uRain: { value: 0 }, uDay: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const geo = new THREE.PlaneGeometry(64000, 64000, 1, 1);
    geo.rotateX(-Math.PI / 2);
    this.ocean = new THREE.Mesh(geo, this.oceanMat);
    this.ocean.name = 'ocean';
    this.ocean.frustumCulled = false;
    this.ocean.renderOrder = 1;
    this.group.add(this.ocean);
  }

  createInlandMaterial(deepHex: string, shallowHex: string, opts: InlandOptions = {}): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERT,
      fragmentShader: INLAND_FRAG,
      uniforms: {
        uTime: { value: 0 }, uCamPos: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color(1, 1, 1) },
        uSkyZenith: { value: new THREE.Color('#1c5fc8') }, uSkyHorizon: { value: new THREE.Color('#bfe2ff') }, uFogColor: { value: new THREE.Color('#c5dff6') }, uFogDensity: { value: 5e-5 },
        uNoiseTex: { value: this.detailTex }, uDeep: { value: new THREE.Color(deepHex) }, uShallow: { value: new THREE.Color(shallowHex) },
        uAmbient: { value: 1 }, uOvercast: { value: 0 }, uWaveScale: { value: opts.waveScale ?? 1 }, uFlowDir: { value: new THREE.Vector2(1, 0) },
        uFlowSpeed: { value: opts.flowSpeed ?? 0 }, uFoam: { value: opts.foam ?? 0.2 }, uOpacity: { value: opts.opacity ?? 0.9 }, uDay: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    this.inland.push({ mat });
    return mat;
  }

  createFallMaterial(layer: number): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      vertexShader: FALL_VERT,
      fragmentShader: FALL_FRAG,
      uniforms: {
        uTime: { value: 0 }, uNoiseTex: { value: this.detailTex }, uTint: { value: new THREE.Color('#9fdcf2') }, uSunColor: { value: new THREE.Color(1, 1, 1) },
        uAmbient: { value: 1 }, uOpacity: { value: layer === 0 ? 0.96 : 0.78 }, uSpeed: { value: layer === 0 ? 0.88 : 1.35 }, uLayer: { value: layer * 1.7 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    this.falls.push({ mat, layer });
    return mat;
  }

  update(env: Environment, w: WeatherValues, time: number, camPos: THREE.Vector3, oceanFollow: THREE.Vector3): void {
    const u = this.oceanMat.uniforms;
    u.uTime.value = time;
    (u.uCamPos.value as THREE.Vector3).copy(camPos);
    (u.uSunDir.value as THREE.Vector3).copy(env.lightDir);
    (u.uSunColor.value as THREE.Color).copy(env.sunLightColor);
    (u.uSkyZenith.value as THREE.Color).copy(env.palette.zenith);
    (u.uSkyHorizon.value as THREE.Color).copy(env.palette.horizon);
    (u.uFogColor.value as THREE.Color).copy(env.fogColor);
    u.uFogDensity.value = env.fogDensity;
    (u.uShallow.value as THREE.Color).copy(env.palette.shallow);
    (u.uDeep.value as THREE.Color).copy(env.palette.deep);
    u.uAmbient.value = 0.3 + 0.7 * env.dayFactor;
    u.uOvercast.value = w.overcast;
    u.uStorm.value = Math.max(w.wind - 0.3, 0) + w.rain * 0.4 + w.thunder * 0.3;
    u.uRain.value = w.rain;
    u.uDay.value = env.dayFactor;
    // snap ocean plane to camera so it always stretches to the horizon
    this.ocean.position.set(Math.round(oceanFollow.x / 250) * 250, 0, Math.round(oceanFollow.z / 250) * 250);

    for (const { mat } of this.inland) {
      const v = mat.uniforms;
      v.uTime.value = time;
      (v.uCamPos.value as THREE.Vector3).copy(camPos);
      (v.uSunDir.value as THREE.Vector3).copy(env.lightDir);
      (v.uSunColor.value as THREE.Color).copy(env.sunLightColor);
      (v.uSkyZenith.value as THREE.Color).copy(env.palette.zenith);
      (v.uSkyHorizon.value as THREE.Color).copy(env.palette.horizon);
      (v.uFogColor.value as THREE.Color).copy(env.fogColor);
      v.uFogDensity.value = env.fogDensity;
      v.uAmbient.value = 0.32 + 0.68 * env.dayFactor;
      v.uOvercast.value = w.overcast;
      v.uDay.value = env.dayFactor;
    }
    for (const { mat } of this.falls) {
      const v = mat.uniforms;
      v.uTime.value = time;
      (v.uSunColor.value as THREE.Color).copy(env.sunLightColor);
      v.uAmbient.value = 0.36 + 0.64 * env.dayFactor;
    }
  }
}
