import * as THREE from 'three';

const RAIN_VERT = /* glsl */ `
attribute vec3 aBase;
attribute float aEnd;
attribute float aSeed;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec2 uWind;
varying float vAlpha;
varying float vSeed;
void main() {
  vec3 box = vec3(190.0, 150.0, 190.0);
  float speed = 44.0 + 20.0 * aSeed;
  vec3 vel = vec3(uWind.x * 18.0, -speed, uWind.y * 18.0);
  vec3 p = aBase * box + vel * uTime;
  p = mod(p, box) - box * 0.5 + uCamPos;
  p += vel * aEnd * 0.032;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  vAlpha = (1.0 - smoothstep(90.0, 150.0, d)) * smoothstep(1.2, 4.0, d);
  vSeed = aSeed;
}
`;

const RAIN_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
uniform float uAmbient;
uniform float uFlash;
varying float vAlpha;
varying float vSeed;
void main() {
  vec3 col = mix(vec3(0.45, 0.55, 0.68), vec3(0.86, 0.92, 1.0), uAmbient) + vec3(0.6, 0.72, 1.0) * uFlash * 0.8;
  float a = uOpacity * vAlpha * (0.3 + 0.25 * vSeed);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const SNOW_VERT = /* glsl */ `
attribute vec3 aBase;
attribute float aSeed;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec2 uWind;
uniform float uPixelRatio;
varying float vAlpha;
void main() {
  vec3 box = vec3(150.0, 110.0, 150.0);
  float speed = 3.2 + 4.5 * aSeed;
  vec3 p = aBase * box;
  p.y -= speed * uTime;
  p.x += uWind.x * 5.0 * uTime + sin(uTime * (0.6 + aSeed) + aSeed * 43.0) * 2.2;
  p.z += uWind.y * 5.0 * uTime + cos(uTime * (0.5 + aSeed * 0.8) + aSeed * 29.0) * 2.2;
  p = mod(p, box) - box * 0.5 + uCamPos;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = clamp((0.55 + aSeed * 1.35) * uPixelRatio * 420.0 / max(d, 0.5), 1.0, 26.0 * uPixelRatio);
  vAlpha = (1.0 - smoothstep(38.0, 72.0, d)) * smoothstep(0.5, 2.2, d) * (0.55 + 0.45 * aSeed);
}
`;

const SNOW_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
uniform float uAmbient;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.08, r) * vAlpha * uOpacity;
  if (a < 0.01) discard;
  vec3 col = mix(vec3(0.62, 0.7, 0.82), vec3(0.98, 0.99, 1.0), uAmbient);
  gl_FragColor = vec4(col, a * 0.9);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export class PrecipitationFX {
  readonly group = new THREE.Group();
  private rainMat: THREE.ShaderMaterial;
  private snowMat: THREE.ShaderMaterial;
  private rain: THREE.LineSegments;
  private snow: THREE.Points;
  private time = 0;

  constructor(scene: THREE.Scene) {
    this.group.name = 'precipitation';
    scene.add(this.group);

    // ---- rain ----
    const N = 1900;
    const base = new Float32Array(N * 2 * 3);
    const end = new Float32Array(N * 2);
    const seed = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      const x = Math.random(), y = Math.random(), z = Math.random();
      const s = Math.random();
      for (let v = 0; v < 2; v++) {
        base[(i * 2 + v) * 3] = x; base[(i * 2 + v) * 3 + 1] = y; base[(i * 2 + v) * 3 + 2] = z;
        end[i * 2 + v] = v;
        seed[i * 2 + v] = s;
      }
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    rg.setAttribute('aBase', new THREE.BufferAttribute(base, 3));
    rg.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    rg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    rg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e7);
    this.rainMat = new THREE.ShaderMaterial({
      vertexShader: RAIN_VERT, fragmentShader: RAIN_FRAG,
      uniforms: { uCamPos: { value: new THREE.Vector3() }, uTime: { value: 0 }, uWind: { value: new THREE.Vector2(0.5, 0.2) }, uOpacity: { value: 0 }, uAmbient: { value: 1 }, uFlash: { value: 0 } },
      transparent: true, depthWrite: false, fog: false,
    });
    this.rain = new THREE.LineSegments(rg, this.rainMat);
    this.rain.frustumCulled = false;
    this.rain.renderOrder = 4;
    this.rain.visible = false;
    this.group.add(this.rain);

    // ---- snow ----
    const S = 2400;
    const sb = new Float32Array(S * 3);
    const ss = new Float32Array(S);
    for (let i = 0; i < S; i++) {
      sb[i * 3] = Math.random(); sb[i * 3 + 1] = Math.random(); sb[i * 3 + 2] = Math.random();
      ss[i] = Math.random();
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(S * 3), 3));
    sg.setAttribute('aBase', new THREE.BufferAttribute(sb, 3));
    sg.setAttribute('aSeed', new THREE.BufferAttribute(ss, 1));
    sg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e7);
    this.snowMat = new THREE.ShaderMaterial({
      vertexShader: SNOW_VERT, fragmentShader: SNOW_FRAG,
      uniforms: { uCamPos: { value: new THREE.Vector3() }, uTime: { value: 0 }, uWind: { value: new THREE.Vector2(0.5, 0.2) }, uOpacity: { value: 0 }, uAmbient: { value: 1 }, uPixelRatio: { value: 1 } },
      transparent: true, depthWrite: false, fog: false,
    });
    this.snow = new THREE.Points(sg, this.snowMat);
    this.snow.frustumCulled = false;
    this.snow.renderOrder = 4;
    this.snow.visible = false;
    this.group.add(this.snow);
  }

  update(dt: number, camPos: THREE.Vector3, rain: number, snow: number, ambient: number, flash: number, windX: number, windZ: number, pixelRatio: number): void {
    this.time += dt;
    const ru = this.rainMat.uniforms;
    (ru.uCamPos.value as THREE.Vector3).copy(camPos);
    ru.uTime.value = this.time;
    (ru.uWind.value as THREE.Vector2).set(windX, windZ);
    ru.uOpacity.value = Math.min(1, rain * 1.15);
    ru.uAmbient.value = ambient;
    ru.uFlash.value = flash;
    this.rain.visible = rain > 0.03;

    const su = this.snowMat.uniforms;
    (su.uCamPos.value as THREE.Vector3).copy(camPos);
    su.uTime.value = this.time;
    (su.uWind.value as THREE.Vector2).set(windX, windZ);
    su.uOpacity.value = Math.min(1, snow * 1.15);
    su.uAmbient.value = ambient;
    su.uPixelRatio.value = pixelRatio;
    this.snow.visible = snow > 0.03;
  }
}
