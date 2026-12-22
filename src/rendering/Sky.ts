import * as THREE from 'three';
import type { WeatherValues } from '../systems/Weather';
import { clamp, lerp, smoothstep } from '../world/noise';

export interface SkyPalette {
  zenith: THREE.Color;
  horizon: THREE.Color;
  ground: THREE.Color;
  glow: THREE.Color;
  sunColor: THREE.Color;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  fog: THREE.Color;
  cloudLit: THREE.Color;
  cloudShadow: THREE.Color;
  shallow: THREE.Color;
  deep: THREE.Color;
}

interface KeyState {
  e: number;
  zenith: string; horizon: string; ground: string; glow: string; sunColor: string;
  hemiSky: string; hemiGround: string; fog: string; cloudLit: string; cloudShadow: string; shallow: string; deep: string;
}

const KEYS: KeyState[] = [
  { e: -30, zenith: '#020510', horizon: '#081124', ground: '#040811', glow: '#000000', sunColor: '#000000', hemiSky: '#263c70', hemiGround: '#080c16', fog: '#0a1428', cloudLit: '#24324f', cloudShadow: '#070d1a', shallow: '#0b2d3e', deep: '#041528' },
  { e: -12, zenith: '#060d24', horizon: '#182446', ground: '#0a0e1d', glow: '#341830', sunColor: '#ff8a5c', hemiSky: '#2c3f74', hemiGround: '#0a0d18', fog: '#162040', cloudLit: '#3a405e', cloudShadow: '#10162a', shallow: '#0d3444', deep: '#061a30' },
  { e: -4, zenith: '#122453', horizon: '#a4505f', ground: '#2a2038', glow: '#ff5a2e', sunColor: '#ff8a4a', hemiSky: '#64649a', hemiGround: '#2c2234', fog: '#784a62', cloudLit: '#f0946e', cloudShadow: '#41335c', shallow: '#1c566a', deep: '#0d2f4c' },
  { e: 5, zenith: '#264b93', horizon: '#f29a5c', ground: '#583a42', glow: '#ff7d2a', sunColor: '#ffb45e', hemiSky: '#808fc2', hemiGround: '#4e3c3c', fog: '#d9966e', cloudLit: '#ffd4a2', cloudShadow: '#6a567c', shallow: '#32909a', deep: '#134166' },
  { e: 18, zenith: '#2a6bc6', horizon: '#b4d4f0', ground: '#6f86a2', glow: '#ffd49a', sunColor: '#ffe2b8', hemiSky: '#9ec4f2', hemiGround: '#707870', fog: '#b8d4ec', cloudLit: '#fff7ea', cloudShadow: '#8b97b3', shallow: '#31b6ba', deep: '#0e4c7e' },
  { e: 48, zenith: '#1c5fc8', horizon: '#bfe2ff', ground: '#7c97b7', glow: '#ffe8c4', sunColor: '#fff5e6', hemiSky: '#abd0ff', hemiGround: '#7c8a80', fog: '#c5dff6', cloudLit: '#ffffff', cloudShadow: '#98a8c3', shallow: '#35c5c6', deep: '#0d518a' },
];

const PAL_KEYS = KEYS.map((k) => ({
  e: k.e,
  map: {
    zenith: new THREE.Color(k.zenith), horizon: new THREE.Color(k.horizon), ground: new THREE.Color(k.ground), glow: new THREE.Color(k.glow), sunColor: new THREE.Color(k.sunColor),
    hemiSky: new THREE.Color(k.hemiSky), hemiGround: new THREE.Color(k.hemiGround), fog: new THREE.Color(k.fog), cloudLit: new THREE.Color(k.cloudLit), cloudShadow: new THREE.Color(k.cloudShadow), shallow: new THREE.Color(k.shallow), deep: new THREE.Color(k.deep),
  } as Record<keyof SkyPalette, THREE.Color>,
}));

const SUN_MAX_ELEV = (64 * Math.PI) / 180;
const DEG = Math.PI / 180;

export function computeCelestial(hour: number): { sunDir: THREE.Vector3; moonDir: THREE.Vector3 } {
  const h = ((hour % 24) + 24) % 24;
  const az = ((12 - h) / 12) * Math.PI;
  const elev = Math.sin(((h - 6) / 12) * Math.PI) * SUN_MAX_ELEV;
  const sunDir = new THREE.Vector3(Math.cos(elev) * Math.sin(az), Math.sin(elev), Math.cos(elev) * Math.cos(az)).normalize();
  const hm = (h + 12) % 24;
  const azm = ((12 - hm) / 12) * Math.PI;
  const elevm = Math.sin(((hm - 6) / 12) * Math.PI) * (58 * DEG);
  const moonDir = new THREE.Vector3(Math.cos(elevm) * Math.sin(azm), Math.sin(elevm), Math.cos(elevm) * Math.cos(azm) + 0.22).normalize();
  return { sunDir, moonDir };
}

function samplePalette(elevDeg: number): SkyPalette {
  let a = PAL_KEYS[0], b = PAL_KEYS[PAL_KEYS.length - 1], t = 0;
  if (elevDeg <= a.e) { b = a; t = 0; }
  else if (elevDeg >= b.e) { a = b; t = 0; }
  else {
    for (let i = 0; i < PAL_KEYS.length - 1; i++) {
      if (elevDeg >= PAL_KEYS[i].e && elevDeg <= PAL_KEYS[i + 1].e) {
        a = PAL_KEYS[i]; b = PAL_KEYS[i + 1];
        t = smoothstep(a.e, b.e, elevDeg);
        break;
      }
    }
  }
  const out = {} as SkyPalette;
  (Object.keys(a.map) as Array<keyof SkyPalette>).forEach((k) => {
    out[k] = a.map[k].clone().lerp(b.map[k], t);
  });
  return out;
}

export interface Environment {
  hour: number;
  sunDir: THREE.Vector3;
  moonDir: THREE.Vector3;
  sunElevation: number;
  dayFactor: number;
  nightFactor: number;
  cityLightFactor: number;
  palette: SkyPalette;
  sunLightColor: THREE.Color;
  sunLightIntensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  fogColor: THREE.Color;
  fogDensity: number;
  baseFogDensity: number;
  starOpacity: number;
  aurora: number;
  flash: number;
  lightDir: THREE.Vector3;
  overcast: number;
  cloudLit: THREE.Color;
  cloudShadow: THREE.Color;
}

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`;

const SKY_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uGlow;
uniform vec3 uSunColor;
uniform float uTime;
uniform float uStarOpacity;
uniform float uMoonOpacity;
uniform float uAurora;
uniform float uFlash;
uniform float uOvercast;
varying vec3 vDir;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise2(p);
    p = p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float up = max(h, 0.0);
  float t = pow(clamp(up, 0.0, 1.0), 0.44);
  vec3 col = mix(uHorizon, uZenith, t);

  // deeper saturation near zenith and a soft horizon haze band
  col = mix(col, uHorizon * 1.04, exp(-up * 11.0) * 0.42);

  // directional scattering around the sun
  float sd = max(dot(dir, uSunDir), 0.0);
  float sunUp = smoothstep(-0.10, 0.03, uSunDir.y);
  float horizonMask = 1.0 - smoothstep(0.0, 0.5, abs(h));
  col += uGlow * pow(sd, 5.0) * horizonMask * 0.62;
  col += uGlow * pow(sd, 22.0) * 0.28;

  // warm afterglow / twilight belt opposite the sun
  float sunSide = dot(normalize(vec2(dir.x, dir.z) + 1e-5), normalize(vec2(uSunDir.x, uSunDir.z) + 1e-5)) * 0.5 + 0.5;
  float twilight = smoothstep(-0.12, 0.02, uSunDir.y) * (1.0 - smoothstep(0.03, 0.2, uSunDir.y));
  col += uGlow * twilight * (0.25 + 0.45 * (1.0 - sunSide)) * (1.0 - smoothstep(0.0, 0.34, abs(h))) * 0.55;

  // sun disc + intense halo
  float disc = smoothstep(0.99964, 0.99991, sd);
  float halo = pow(sd, 420.0) * 0.55 + pow(sd, 64.0) * 0.2;
  col += uSunColor * (disc * 34.0 + halo * 1.9) * sunUp;

  // moon disc + halo
  float md = max(dot(dir, uMoonDir), 0.0);
  float mDisc = smoothstep(0.99955, 0.99986, md);
  float mHalo = pow(md, 200.0) * 0.32 + pow(md, 14.0) * 0.045;
  float moonMask = smoothstep(-0.04, 0.08, uMoonDir.y) * uMoonOpacity;
  col += vec3(0.72, 0.82, 1.0) * (mDisc * 5.5 + mHalo) * moonMask;

  // stars: stable hashed cells on the celestial sphere
  if (uStarOpacity > 0.002 && h > -0.02) {
    vec3 sp = dir * 280.0;
    vec3 cell = floor(sp);
    vec3 f = fract(sp) - 0.5;
    float rnd = hash13(cell);
    vec3 offs = (vec3(hash13(cell + 7.1), hash13(cell + 13.7), hash13(cell + 21.3)) - 0.5) * 0.62;
    float d = length(f - offs);
    float star = smoothstep(0.07, 0.005, d) * step(0.9925, rnd);
    float bright = 0.35 + 0.65 * hash13(cell + 3.3);
    float twinkle = 0.72 + 0.28 * sin(uTime * (1.2 + rnd * 3.0) + rnd * 60.0);
    vec3 sc = mix(vec3(0.78, 0.86, 1.0), vec3(1.0, 0.92, 0.8), hash13(cell + 9.9));
    col += sc * star * bright * twinkle * uStarOpacity * 2.6 * smoothstep(-0.02, 0.18, h);
    // faint milky way band
    float band = exp(-pow((dir.x * 0.55 + dir.y * 0.72 + dir.z * 0.42) / 0.22, 2.0));
    float mw = fbm(dir.xz * 7.0 + dir.y * 3.0) * fbm(dir.zy * 6.0 - dir.x * 2.0);
    col += vec3(0.35, 0.42, 0.6) * band * mw * 0.11 * uStarOpacity * smoothstep(0.0, 0.25, h);
  }

  // aurora borealis curtains over the northern sky
  if (uAurora > 0.002) {
    float az = atan(dir.x, -dir.z);
    float elev = asin(clamp(dir.y, -1.0, 1.0));
    float north = smoothstep(0.1, 0.75, -dir.z) * smoothstep(0.0, 0.14, dir.y) * (1.0 - smoothstep(0.72, 0.98, dir.y));
    float sway = 0.42 * sin(az * 3.2 + uTime * 0.05) + 0.22 * sin(az * 8.0 - uTime * 0.08 + 1.7);
    float bandCenter = 0.3 + sway * 0.32 + 0.12 * fbm(vec2(az * 2.4, uTime * 0.04));
    float band = exp(-pow((elev - bandCenter) / 0.115, 2.0));
    float curtain = 0.55 + 0.45 * sin(az * 14.0 + 2.2 * sin(az * 5.0 + uTime * 0.11) + uTime * 0.09);
    curtain = pow(curtain * 0.5 + 0.5, 1.8);
    float rays = 0.5 + 0.5 * sin(az * 120.0 + 3.0 * sin(az * 31.0 + uTime * 0.22) + uTime * 0.33);
    float upper = smoothstep(0.0, 0.1, elev) * (1.0 - smoothstep(bandCenter + 0.08, bandCenter + 0.42, elev));
    float lower = smoothstep(0.02, 0.12, elev);
    float a = band * (0.32 + 0.68 * curtain) * (0.6 + 0.4 * rays) * upper * lower * north;
    vec3 ac = mix(vec3(0.16, 0.95, 0.52), vec3(0.35, 0.72, 1.0), smoothstep(0.08, 0.34, elev));
    ac = mix(ac, vec3(0.75, 0.35, 0.95), smoothstep(bandCenter + 0.02, bandCenter + 0.38, elev) * 0.7);
    col += ac * a * uAurora * 2.6;
    // second thinner ribbon
    float bc2 = 0.42 + sway * 0.22 + 0.08 * sin(az * 5.0 - uTime * 0.06);
    float b2 = exp(-pow((elev - bc2) / 0.045, 2.0));
    float a2 = b2 * (0.5 + 0.5 * sin(az * 19.0 + uTime * 0.13 + 2.0)) * north;
    col += vec3(0.25, 0.85, 0.72) * a2 * uAurora * 0.9;
  }

  // lightning flash tint in clouds / sky
  col += vec3(0.68, 0.78, 1.0) * uFlash * (0.35 + 0.65 * clamp(up * 2.5, 0.0, 1.0)) * 0.75;

  // below horizon: muted ground tone
  float below = smoothstep(0.0, -0.16, h);
  col = mix(col, uGround, below);

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export class SkySystem {
  readonly group = new THREE.Group();
  readonly sunLight: THREE.DirectionalLight;
  readonly hemiLight: THREE.HemisphereLight;
  readonly env: Environment;
  private dome: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private tmpColor = new THREE.Color();
  private grayZen = new THREE.Color();
  private grayHor = new THREE.Color();
  private whiteout = 0;
  private aurora = 0.2;
  private skyTime = 0;
  private quality = 2;

  constructor(scene: THREE.Scene) {
    this.group.name = 'sky';
    const d = computeCelestial(10);
    this.env = {
      hour: 10,
      sunDir: d.sunDir.clone(), moonDir: d.moonDir.clone(), sunElevation: 40,
      dayFactor: 1, nightFactor: 0, cityLightFactor: 0,
      palette: samplePalette(40),
      sunLightColor: new THREE.Color('#ffffff'), sunLightIntensity: 3,
      hemiSky: new THREE.Color('#ffffff'), hemiGround: new THREE.Color('#777777'), hemiIntensity: 1,
      fogColor: new THREE.Color('#c5dff6'), fogDensity: 5.5e-5, baseFogDensity: 5.5e-5,
      starOpacity: 0, aurora: 0, flash: 0, lightDir: d.sunDir.clone(), overcast: 0,
      cloudLit: new THREE.Color('#ffffff'), cloudShadow: new THREE.Color('#98a8c3'),
    };

    this.mat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uMoonDir: { value: new THREE.Vector3(0, -1, 0) },
        uZenith: { value: new THREE.Color('#1c5fc8') },
        uHorizon: { value: new THREE.Color('#bfe2ff') },
        uGround: { value: new THREE.Color('#7c97b7') },
        uGlow: { value: new THREE.Color('#ffe8c4') },
        uSunColor: { value: new THREE.Color('#fff5e6') },
        uTime: { value: 0 },
        uStarOpacity: { value: 0 },
        uMoonOpacity: { value: 0 },
        uAurora: { value: 0 },
        uFlash: { value: 0 },
        uOvercast: { value: 0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), this.mat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -1000;
    this.dome.name = 'sky-dome';
    this.group.add(this.dome);

    this.sunLight = new THREE.DirectionalLight(0xffffff, 3);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const cam = this.sunLight.shadow.camera;
    cam.left = -420; cam.right = 420; cam.top = 420; cam.bottom = -420; cam.near = 20; cam.far = 1900;
    cam.updateProjectionMatrix();
    this.sunLight.shadow.bias = -0.00025;
    this.sunLight.shadow.normalBias = 1.3;
    this.group.add(this.sunLight);
    this.group.add(this.sunLight.target);

    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    this.group.add(this.hemiLight);
    scene.add(this.group);
    scene.fog = new THREE.FogExp2(0xc5dff6, 5.5e-5);
  }

  configureQuality(q: number): void {
    this.quality = q;
    this.sunLight.castShadow = q >= 1;
    const size = q >= 2 ? 2048 : 1024;
    this.sunLight.shadow.mapSize.set(size, size);
    if (this.sunLight.shadow.map) {
      this.sunLight.shadow.map.dispose();
      (this.sunLight.shadow as unknown as { map: THREE.WebGLRenderTarget | null }).map = null;
    }
    const ext = q >= 2 ? 420 : 300;
    const cam = this.sunLight.shadow.camera;
    cam.left = -ext; cam.right = ext; cam.top = ext; cam.bottom = -ext;
    cam.updateProjectionMatrix();
  }

  /** Extra haze when flying through cloud layers. */
  setWhiteout(amount: number): void {
    this.whiteout = clamp(amount, 0, 1);
  }

  update(dt: number, hour: number, w: WeatherValues, flash: number, camPos: THREE.Vector3, focus: THREE.Vector3, auroraProx: number): Environment {
    this.skyTime += dt;
    const e = this.env;
    e.hour = hour;
    const { sunDir, moonDir } = computeCelestial(hour);
    e.sunDir.copy(sunDir);
    e.moonDir.copy(moonDir);
    e.sunElevation = Math.asin(clamp(sunDir.y, -1, 1)) / DEG;

    const pal = samplePalette(e.sunElevation);
    const dayF = smoothstep(-0.11, 0.16, sunDir.y);
    const nightF = 1 - smoothstep(-0.17, 0.02, sunDir.y);
    e.dayFactor = dayF;
    e.nightFactor = nightF;
    e.cityLightFactor = 1 - smoothstep(-0.035, 0.11, sunDir.y);
    e.overcast = w.overcast;
    e.flash = flash;

    // weather transforms the palette toward cool overcast greys
    const bright = 0.24 + 0.76 * dayF;
    this.grayZen.setRGB(0.2, 0.235, 0.28).multiplyScalar(bright);
    this.grayHor.setRGB(0.33, 0.36, 0.4).multiplyScalar(bright * 0.94);
    const ov = w.overcast;
    pal.zenith.lerp(this.grayZen, ov * 0.8);
    pal.horizon.lerp(this.grayHor, ov * 0.68);
    pal.ground.lerp(this.grayHor, ov * 0.5);
    pal.glow.multiplyScalar(1 - ov * 0.82);
    pal.sunColor.multiplyScalar(1 - ov * 0.45);
    pal.fog.copy(pal.horizon).lerp(this.grayHor, 0.35 + ov * 0.3);
    pal.cloudLit.lerp(this.tmpColor.setRGB(0.62, 0.66, 0.7).multiplyScalar(bright), ov * 0.8);
    pal.cloudShadow.lerp(this.tmpColor.setRGB(0.22, 0.25, 0.3).multiplyScalar(bright), ov * 0.72);
    pal.shallow.lerp(this.tmpColor.setRGB(0.11, 0.2, 0.24).multiplyScalar(bright), ov * 0.55);
    pal.deep.lerp(this.tmpColor.setRGB(0.04, 0.09, 0.15).multiplyScalar(bright), ov * 0.5);
    e.palette = pal;

    // lights
    const sunUp = smoothstep(-0.04, 0.08, sunDir.y);
    if (sunDir.y > -0.035) {
      e.lightDir.copy(sunDir);
      e.sunLightColor.copy(pal.sunColor);
      e.sunLightIntensity = dayF * 3.35 * (1 - ov * 0.68) * (1 - w.rain * 0.25);
    } else {
      e.lightDir.copy(moonDir);
      e.sunLightColor.setRGB(0.62, 0.74, 1.0);
      e.sunLightIntensity = nightF * 0.62 * (1 - ov * 0.55);
    }
    e.sunLightIntensity *= 1 - w.snow * 0.25;
    e.hemiSky.copy(pal.hemiSky).lerp(this.grayHor, ov * 0.55);
    e.hemiGround.copy(pal.hemiGround).lerp(this.grayZen, ov * 0.35);
    e.hemiIntensity = lerp(0.34, 1.14, dayF) * (1 - ov * 0.16) + flash * 2.4 + nightF * 0.08;
    e.fogColor.copy(pal.fog);

    e.baseFogDensity = 5.6e-5 * lerp(1.12, 0.95, dayF);
    e.fogDensity = e.baseFogDensity * w.fogMul + this.whiteout * 2.6e-4;
    e.starOpacity = nightF * (1 - ov * 0.82) * (1 - w.rain * 0.6) * (1 - w.snow * 0.45);
    // Aurora curtains belong to the far northern ice field; only a whisper elsewhere on clear nights.
    e.aurora = clamp(nightF * (0.015 + 1.25 * auroraProx) * (1 - ov * 0.7) * (1 - w.rain * 0.5), 0, 1.35);
    e.cloudLit = pal.cloudLit;
    e.cloudShadow = pal.cloudShadow;

    // apply to scene objects
    this.sunLight.color.copy(e.sunLightColor);
    this.sunLight.intensity = e.sunLightIntensity;
    // target near the aircraft for crisp shadows
    this.sunLight.target.position.copy(focus);
    this.sunLight.position.copy(focus).addScaledVector(e.lightDir, 900);
    this.sunLight.target.updateMatrixWorld();
    this.hemiLight.color.copy(e.hemiSky);
    this.hemiLight.groundColor.copy(e.hemiGround);
    this.hemiLight.intensity = e.hemiIntensity;

    const fog = this.sceneFog || (this.sceneFog = (this.dome.parent as THREE.Scene | null)?.fog as THREE.FogExp2 | null);
    if (fog) {
      fog.color.copy(e.fogColor);
      fog.density = e.fogDensity;
    }

    // uniforms
    const u = this.mat.uniforms;
    (u.uSunDir.value as THREE.Vector3).copy(sunDir);
    (u.uMoonDir.value as THREE.Vector3).copy(moonDir);
    (u.uZenith.value as THREE.Color).copy(pal.zenith);
    (u.uHorizon.value as THREE.Color).copy(pal.horizon);
    (u.uGround.value as THREE.Color).copy(pal.ground);
    (u.uGlow.value as THREE.Color).copy(pal.glow);
    (u.uSunColor.value as THREE.Color).copy(pal.sunColor);
    u.uTime.value = this.skyTime;
    u.uStarOpacity.value = e.starOpacity;
    u.uMoonOpacity.value = nightF * (1 - ov * 0.7);
    u.uAurora.value = e.aurora;
    u.uFlash.value = flash * (0.4 + ov * 0.6);
    u.uOvercast.value = ov;
    this.dome.position.copy(camPos);
    return e;
  }
  private sceneFog: THREE.FogExp2 | null = null;
}
