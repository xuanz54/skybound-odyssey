import * as THREE from 'three';

/**
 * MeshStandardMaterial patched with world-space procedural micro detail:
 * grass mottling, stratified rock, rippled sand and sparkling snow.
 */
export function createTerrainMaterial(detailTex: THREE.Texture): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.0,
    dithering: true,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uDetailTex = { value: detailTex };
    shader.vertexShader =
      'attribute vec4 aMat;\nvarying vec3 vWPos;\nvarying vec4 vMat;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vMat = aMat;`,
      );
    shader.fragmentShader =
      'uniform sampler2D uDetailTex;\nvarying vec3 vWPos;\nvarying vec4 vMat;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         vec2 wuv = vWPos.xz;
         vec4 nA = texture2D(uDetailTex, wuv * 0.0125);
         vec4 nB = texture2D(uDetailTex, wuv * 0.067);
         vec4 nC = texture2D(uDetailTex, vWPos.xy * 0.052 + vWPos.zz * 0.031 + 0.37);
         float wG = clamp(vMat.x, 0.0, 1.0);
         float wR = clamp(vMat.y, 0.0, 1.0);
         float wS = clamp(vMat.z, 0.0, 1.0);
         float wW = clamp(vMat.w, 0.0, 1.0);
         float organic = (nA.g - 0.5) * 0.38 + (nB.r - 0.5) * 0.28 + (nA.b - 0.5) * 0.16;
         vec3 tinted = diffuseColor.rgb * (1.0 + organic * wG);
         // macro land tint: sun-bleached meadows vs. deeper moors at 250-750 m scales
         vec4 nM = texture2D(uDetailTex, wuv * 0.00135 + vec2(0.17, 0.43));
         vec4 nD = texture2D(uDetailTex, wuv * 0.0041 + vec2(0.61, 0.11));
         float macro = (nM.b - 0.5) * 0.7 + (nD.g - 0.5) * 0.45;
         vec3 warmTint = vec3(1.09, 1.015, 0.83);
         vec3 coolTint = vec3(0.86, 0.985, 1.0);
         vec3 macroTint = mix(coolTint, warmTint, smoothstep(0.34, 0.68, nM.a * 0.55 + nD.b * 0.45));
         float wLand = clamp(wG + wS * 0.7, 0.0, 1.0);
         tinted *= mix(vec3(1.0), macroTint, wLand * 0.78);
         tinted *= 1.0 + macro * 0.22 * wLand;
         // fine turf grain so the near field never looks like flat vinyl
         float fine = texture2D(uDetailTex, wuv * 0.31).r - 0.5;
         tinted *= 1.0 + fine * 0.13 * wG;
         // forest floor clumps / dappled canopy shadow feel
         tinted *= mix(1.0, 0.86 + 0.28 * nB.g, wG * 0.55);
         // stratified rock on slopes
         float rockMix = (0.72 + 0.56 * nC.b) * (0.84 + 0.32 * nA.r);
         float strata = sin(vWPos.y * 0.11 + nA.b * 9.0 + nC.g * 5.5 + nB.g * 2.0) * 0.5 + 0.5;
         tinted *= mix(1.0, rockMix, wR);
         tinted *= mix(1.0, 0.8 + 0.4 * strata, wR * 0.78);
         // wind ripples in sand
         float ripple = sin((wuv.x * 0.74 + wuv.y * 0.67) * 0.21 + nA.b * 11.0 + nB.g * 5.0) * 0.5 + 0.5;
         tinted *= mix(1.0, 0.9 + 0.2 * ripple, wS * 0.75);
         tinted *= mix(1.0, 0.92 + 0.17 * nB.g, wS);
         // snow: blue crease tint + tiny glints
         float ice = (nA.r - 0.5) * 0.15 + (nC.r - 0.5) * 0.11;
         tinted += vec3(ice * 0.62, ice * 0.8, ice * 1.12) * wW;
         float glint = smoothstep(0.965, 0.995, nB.r * 0.55 + nC.a * 0.6) * wW * 0.42;
         tinted += vec3(glint);
         diffuseColor.rgb = max(tinted, vec3(0.0));
        `,
      );
  };
  mat.customProgramCacheKey = () => 'skybound-terrain-v4';
  return mat;
}
