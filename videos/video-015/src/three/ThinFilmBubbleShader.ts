import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uWobble;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec3 p = position;
    float w1 = sin(p.x * 3.1 + uTime * 1.65) * cos(p.y * 2.7 - uTime * 1.15);
    float w2 = sin(p.z * 3.6 - uTime * 1.40) * cos(p.x * 2.2 + uTime * 0.95);
    p += normal * (w1 * 0.018 + w2 * 0.012) * uWobble;

    vec4 worldPos = modelMatrix * vec4(p, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = `
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uBaseThickness;
  uniform float uThicknessRange;
  uniform float uDrainage;
  uniform float uSwirlAmount;
  uniform float uBlackFilm;
  uniform float uOpacity;
  uniform float uSlabMode;
  uniform float uManualCosTheta;
  uniform float uTearProgress;
  uniform float uLightBg;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = p * 2.04 + vec2(13.7, 7.3);
      a *= 0.5;
    }
    return v;
  }

  // Exact two-interface Airy intensity reflectance for soap film (n=1.33) in air (n=1.0).
  float airyReflectance(float lambdaNm, float thicknessNm, float cosThetaI) {
    float nFilm = 1.33;
    float sin2I = max(0.0, 1.0 - cosThetaI * cosThetaI);
    float cosThetaT = sqrt(max(0.0, 1.0 - sin2I / (nFilm * nFilm)));
    float r1 = (1.0 - nFilm) / (1.0 + nFilm);
    float r2 = -r1;
    float delta = 12.5663706 * nFilm * thicknessNm * cosThetaT / lambdaNm;
    float c = cos(delta);
    float num = r1 * r1 + r2 * r2 + 2.0 * r1 * r2 * c;
    float den = 1.0 + r1 * r1 * r2 * r2 + 2.0 * r1 * r2 * c;
    return clamp(num / max(1e-5, den), 0.0, 1.0);
  }

  vec3 thinFilmColor(float thicknessNm, float cosThetaI) {
    vec3 xyz = vec3(0.0);
    float R;
    R = airyReflectance(410.0, thicknessNm, cosThetaI); xyz += R * vec3(0.043, 0.001, 0.207);
    R = airyReflectance(445.0, thicknessNm, cosThetaI); xyz += R * vec3(0.348, 0.031, 1.772);
    R = airyReflectance(475.0, thicknessNm, cosThetaI); xyz += R * vec3(0.142, 0.113, 1.042);
    R = airyReflectance(505.0, thicknessNm, cosThetaI); xyz += R * vec3(0.002, 0.407, 0.212);
    R = airyReflectance(535.0, thicknessNm, cosThetaI); xyz += R * vec3(0.226, 0.914, 0.030);
    R = airyReflectance(565.0, thicknessNm, cosThetaI); xyz += R * vec3(0.678, 0.978, 0.002);
    R = airyReflectance(595.0, thicknessNm, cosThetaI); xyz += R * vec3(1.056, 0.695, 0.001);
    R = airyReflectance(625.0, thicknessNm, cosThetaI); xyz += R * vec3(0.751, 0.321, 0.000);
    R = airyReflectance(660.0, thicknessNm, cosThetaI); xyz += R * vec3(0.165, 0.061, 0.000);

    xyz *= 1.85;
    vec3 rgb = vec3(
       3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
      -0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
       0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z
    );
    return max(rgb, vec3(0.0));
  }

  void main() {
    // Use exact vertex normal and compute camera view vector cleanly.
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(vViewDir);
    float ndotv = max(0.0, dot(N, V));
    float cosTheta = mix(ndotv, uManualCosTheta, uSlabMode);

    // Tear opening spreads downward from the crown during S08 rupture.
    float tearRim = 0.0;
    if (uTearProgress > 0.001) {
      vec3 pDir = normalize(vLocalPos);
      float crownDist = (1.0 - pDir.y) * 1.15;
      float holeRadius = uTearProgress * 2.45;
      float wobbleEdge = (vnoise(pDir.xz * 7.5 + uTime * 2.4) - 0.5) * 0.14;
      if (crownDist + wobbleEdge < holeRadius) discard;
      tearRim = smoothstep(holeRadius + 0.14, holeRadius, crownDist + wobbleEdge);
    }

    // Avoid equirectangular pole pinching on SphereGeometry.
    vec3 pS = normalize(vLocalPos);
    float height01 = clamp(pS.y * 0.5 + 0.5, 0.0, 1.0);
    float warp = fbm(pS.xy * 2.2 + vec2(pS.z * 1.4, -uTime * 0.16));
    float eddy = fbm(pS.yz * 2.6 + vec2(warp * 1.2 + uTime * 0.10, -uTime * 0.12));

    float thicknessNm = uBaseThickness;
    if (uSlabMode < 0.5) {
      float gravGrad = (1.0 - height01) * uDrainage * 520.0;
      float swirl = (eddy - 0.5) * uThicknessRange * uSwirlAmount;
      thicknessNm = uBaseThickness + gravGrad + swirl;

      // Local Newton black film forms at the upper crown where d drains below 30 nm.
      float crownMask = smoothstep(0.46, 0.90, height01 + (warp - 0.5) * 0.18) * uBlackFilm;
      thicknessNm = mix(thicknessNm, 14.0 + 10.0 * warp, crownMask);
    } else {
      thicknessNm = uBaseThickness + (vUv.x - 0.5) * uThicknessRange;
    }

    thicknessNm = clamp(thicknessNm, 8.0, 1400.0);
    vec3 filmRgb = thinFilmColor(thicknessNm, cosTheta);

    // Subtle studio softbox reflections give realistic bubble curvature without neon bloom.
    vec3 L1 = normalize(vec3(0.55, 0.72, 0.48));
    vec3 L2 = normalize(vec3(-0.68, 0.25, 0.55));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(0.0, dot(N, H1)), 96.0) * 1.45;
    float spec2 = pow(max(0.0, dot(N, H2)), 36.0) * 0.34;
    float fresnel = pow(1.0 - ndotv, 2.8);

    float blackMask = smoothstep(55.0, 18.0, thicknessNm);
    vec3 envTint = vec3(0.76, 0.85, 0.94);
    vec3 col = filmRgb * (0.85 + fresnel * 0.85) + envTint * fresnel * 0.22 * (1.0 - blackMask * 0.72);
    col += vec3(1.0, 0.98, 0.94) * (spec1 + spec2) * (1.0 - blackMask * 0.55);
    col += vec3(0.95, 0.98, 1.0) * tearRim * 0.95;

    // On daylight backdrops, deepen the Fresnel rim so the transparent film stays vivid.
    vec3 lightEdge = mix(col, col * 0.84 + vec3(0.16, 0.28, 0.42) * fresnel, uLightBg * 0.55);
    col = mix(col, lightEdge, uLightBg);

    float alphaBoost = uLightBg * 0.16;
    float alpha = clamp(uOpacity * (0.28 + alphaBoost + fresnel * 0.66 + length(filmRgb) * 0.26 + spec1 * 0.45 + tearRim * 0.8), 0.06, 0.96);
    if (uSlabMode > 0.5) {
      alpha = clamp(0.84 + length(filmRgb) * 0.14, 0.75, 0.96);
    }

    // Render front hemisphere slightly stronger and skip noisy backface stacking.
    gl_FragColor = vec4(col, alpha);
  }
`;

export const createThinFilmBubbleMaterial = (opts?: {
  baseThickness?: number;
  thicknessRange?: number;
  drainage?: number;
  swirlAmount?: number;
  blackFilm?: number;
  opacity?: number;
  slabMode?: number;
  wobble?: number;
}): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uBaseThickness: { value: opts?.baseThickness ?? 340 },
      uThicknessRange: { value: opts?.thicknessRange ?? 460 },
      uDrainage: { value: opts?.drainage ?? 0.55 },
      uSwirlAmount: { value: opts?.swirlAmount ?? 1.0 },
      uBlackFilm: { value: opts?.blackFilm ?? 0.0 },
      uOpacity: { value: opts?.opacity ?? 0.88 },
      uSlabMode: { value: opts?.slabMode ?? 0.0 },
      uManualCosTheta: { value: 0.92 },
      uWobble: { value: opts?.wobble ?? 1.0 },
      uTearProgress: { value: 0.0 },
      uLightBg: { value: 0.0 },
    },
  });
