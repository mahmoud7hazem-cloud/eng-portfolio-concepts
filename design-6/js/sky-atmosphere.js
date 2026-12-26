import * as THREE from 'three';

/* Route-relative atmospheric sky keyframes, material palettes, NaN-safe volumetric FBM cloud dome,
 * celestial bodies (open MIDNIGHT moon window), and crisp tracking PCFShadowMap lighting rig. */

export const SKY_STOPS = [
  {
    t: 0.0, name: 'DAWN', polarity: 'night',
    zenith: new THREE.Color(0x101c36), mid: new THREE.Color(0x465882), horizon: new THREE.Color(0xdb9466),
    fog: new THREE.Color(0x5a566b), fogDensity: 0.00140,
    sunAzDeg: 20, sunElDeg: 11.5, sunAlpha: 0.94,
    sunColor: new THREE.Color(0xffe1b8), sunGlowColor: new THREE.Color(0xffaa66), sunGlowStrength: 0.78,
    moonAzDeg: -24, moonElDeg: -14, moonAlpha: 0.0,
    moonGlowColor: new THREE.Color(0x96b8e8), moonGlowStrength: 0.0,
    hemiSky: new THREE.Color(0xa8b2d4), hemiGround: new THREE.Color(0x2c2d3d), hemiInt: 0.76,
    key: new THREE.Color(0xffbe85), keyInt: 1.55,
    rim: new THREE.Color(0xffaa68), rimInt: 1.15,
    fill: new THREE.Color(0x6c82b0), fillInt: 0.24,
    envInt: 0.44, exposure: 1.08,
    stars: 0.22, emissive: 0.62, useDayMap: false, cloudOp: 0.78,
    floorTint: new THREE.Color(0xd8c8c0), floorRough: 0.78, moteOp: 0.26, wireOnly: false,
  },
  {
    t: 0.25, name: 'MORNING', polarity: 'day',
    zenith: new THREE.Color(0x2862a6), mid: new THREE.Color(0x76aee0), horizon: new THREE.Color(0xdce6f0),
    fog: new THREE.Color(0xd3e0ec), fogDensity: 0.00105,
    sunAzDeg: 16, sunElDeg: 16.5, sunAlpha: 1.0,
    sunColor: new THREE.Color(0xfff7e4), sunGlowColor: new THREE.Color(0xffe4b5), sunGlowStrength: 0.58,
    moonAzDeg: -28, moonElDeg: -28, moonAlpha: 0.0,
    moonGlowColor: new THREE.Color(0x96b8e8), moonGlowStrength: 0.0,
    hemiSky: new THREE.Color(0xd4e8ff), hemiGround: new THREE.Color(0x9aa6b4), hemiInt: 1.02,
    key: new THREE.Color(0xfff2d8), keyInt: 2.15,
    rim: new THREE.Color(0xffe8c4), rimInt: 0.85,
    fill: new THREE.Color(0x9ec0e4), fillInt: 0.34,
    envInt: 0.82, exposure: 1.00,
    stars: 0.0, emissive: 0.0, useDayMap: true, cloudOp: 0.86,
    floorTint: new THREE.Color(0xf5f7fa), floorRough: 0.86, moteOp: 0.10, wireOnly: false,
  },
  {
    t: 0.50, name: 'MIDDAY', polarity: 'day',
    zenith: new THREE.Color(0x1f569c), mid: new THREE.Color(0x6ea6d8), horizon: new THREE.Color(0xdbe7f2),
    fog: new THREE.Color(0xd5e2ee), fogDensity: 0.00098,
    sunAzDeg: 6, sunElDeg: 28, sunAlpha: 1.0,
    sunColor: new THREE.Color(0xfffcf2), sunGlowColor: new THREE.Color(0xfff2d6), sunGlowStrength: 0.48,
    moonAzDeg: -32, moonElDeg: -36, moonAlpha: 0.0,
    moonGlowColor: new THREE.Color(0x96b8e8), moonGlowStrength: 0.0,
    hemiSky: new THREE.Color(0xe4f1ff), hemiGround: new THREE.Color(0xa6b0ba), hemiInt: 1.10,
    key: new THREE.Color(0xfffaf0), keyInt: 2.35,
    rim: new THREE.Color(0xe8f2ff), rimInt: 0.78,
    fill: new THREE.Color(0xa8c6e8), fillInt: 0.36,
    envInt: 0.95, exposure: 0.98,
    stars: 0.0, emissive: 0.0, useDayMap: true, cloudOp: 0.82,
    floorTint: new THREE.Color(0xf8fafc), floorRough: 0.88, moteOp: 0.08, wireOnly: false,
  },
  {
    t: 0.75, name: 'GOLDEN', polarity: 'day',
    zenith: new THREE.Color(0x1c345e), mid: new THREE.Color(0x966e66), horizon: new THREE.Color(0xeb9e5c),
    fog: new THREE.Color(0xb8866c), fogDensity: 0.00125,
    sunAzDeg: -16, sunElDeg: 13.5, sunAlpha: 0.96,
    sunColor: new THREE.Color(0xffd699), sunGlowColor: new THREE.Color(0xff9f54), sunGlowStrength: 0.86,
    moonAzDeg: 24, moonElDeg: -10, moonAlpha: 0.0,
    moonGlowColor: new THREE.Color(0x96b8e8), moonGlowStrength: 0.0,
    hemiSky: new THREE.Color(0xffd4ad), hemiGround: new THREE.Color(0x524442), hemiInt: 0.84,
    key: new THREE.Color(0xffbd78), keyInt: 2.05,
    rim: new THREE.Color(0xffa058), rimInt: 1.20,
    fill: new THREE.Color(0x7f94ba), fillInt: 0.26,
    envInt: 0.68, exposure: 1.04,
    stars: 0.08, emissive: 0.24, useDayMap: true, cloudOp: 0.90,
    floorTint: new THREE.Color(0xe8cfc0), floorRough: 0.84, moteOp: 0.26, wireOnly: false,
  },
  {
    /* Moon framed at elDeg=12.0, azDeg=17 so it shines in open starry sky below #path-switcher
     * on desktop (Stop 4 y~17.4%) and inside portrait mobile viewports (375x667) */
    t: 1.0, name: 'MIDNIGHT', polarity: 'night',
    zenith: new THREE.Color(0x050a16), mid: new THREE.Color(0x0f1d36), horizon: new THREE.Color(0x1c2d48),
    fog: new THREE.Color(0x121e33), fogDensity: 0.00128,
    sunAzDeg: -30, sunElDeg: -22, sunAlpha: 0.0,
    sunColor: new THREE.Color(0xffd699), sunGlowColor: new THREE.Color(0xff9f54), sunGlowStrength: 0.0,
    moonAzDeg: 17, moonElDeg: 12.0, moonAlpha: 1.0,
    moonGlowColor: new THREE.Color(0x96b8e8), moonGlowStrength: 0.58,
    hemiSky: new THREE.Color(0x6c8ab8), hemiGround: new THREE.Color(0x141b26), hemiInt: 0.58,
    key: new THREE.Color(0xb8d0f5), keyInt: 1.35,
    rim: new THREE.Color(0xd4b274), rimInt: 0.82,
    fill: new THREE.Color(0x4a6490), fillInt: 0.18,
    envInt: 0.26, exposure: 1.06,
    stars: 0.95, emissive: 0.92, useDayMap: false, cloudOp: 0.14,
    floorTint: new THREE.Color(0xffffff), floorRough: 0.78, moteOp: 0.34, wireOnly: false,
  },
];

export const LOCKED_SKY = {
  night: SKY_STOPS[4],
  day: {
    ...SKY_STOPS[2],
    name: 'DAY',
    fogDensity: 0.0010,
    sunAzDeg: 14,
    sunElDeg: 28,
    cloudOp: 0.82,
    envInt: 0.94,
    exposure: 0.98,
  },
  wire: {
    t: 0, name: 'WIRE', polarity: 'wire',
    zenith: new THREE.Color(0x041020), mid: new THREE.Color(0x0a2444), horizon: new THREE.Color(0x133b66),
    fog: new THREE.Color(0x0d2a4c), fogDensity: 0.00148,
    sunAzDeg: 20, sunElDeg: -28, sunAlpha: 0.0,
    sunColor: new THREE.Color(0x58c4f6), sunGlowColor: new THREE.Color(0x58c4f6), sunGlowStrength: 0.0,
    moonAzDeg: 17, moonElDeg: 12.6, moonAlpha: 0.22,
    moonGlowColor: new THREE.Color(0x58c4f6), moonGlowStrength: 0.35,
    hemiSky: new THREE.Color(0x66ccff), hemiGround: new THREE.Color(0x08182c), hemiInt: 0.72,
    key: new THREE.Color(0xb0e8ff), keyInt: 1.45,
    rim: new THREE.Color(0x58c4f6), rimInt: 1.25,
    fill: new THREE.Color(0x3888c8), fillInt: 0.28,
    envInt: 0.14, exposure: 1.06,
    stars: 0.25, emissive: 0.0, useDayMap: false, cloudOp: 0.0,
    floorTint: new THREE.Color(0xffffff), floorRough: 0.82, moteOp: 0.28, wireOnly: true,
  },
};

export const MAT_PALETTES = {
  night: {
    glass: 0xdce4f0, glassEm: 0xffffff,
    podium: 0x333c4d, trim: 0x5c6a80, stone: 0x4b5668, concrete: 0x5c6778,
    whiteClad: 0x7a8596, charcoal: 0x2b323d, steel: 0x76859b,
    bronze: 0x5c4b37, darkGranite: 0x1b2029, warmGlow: 0xe8b976,
    sand: 0x8e795e, terracotta: 0x9c6e4e, rust: 0x683c30, timber: 0x5d4432,
    solar: 0x1b4273, villaGlass: 0xaad0ee, villaEm: 0xffd79e, villaEmInt: 0.68,
    water: 0x1b6380, waterEm: 0x0f3b52, waterEmInt: 0.42,
    park: 0x245c44, foliage: 0x2d6e50, frame: 0x2d3544, worklight: 0xffe0a8,
  },
  day: {
    glass: 0xe6eff8, glassEm: 0xffffff,
    podium: 0xcfd4db, trim: 0xd9dfe6, stone: 0xd8d3c9, concrete: 0xbec5ce,
    whiteClad: 0xeae6de, charcoal: 0x49515d, steel: 0x8f9cae,
    bronze: 0x6e5940, darkGranite: 0x2c323b, warmGlow: 0xf4dca8,
    sand: 0xd4bb93, terracotta: 0xd19468, rust: 0x8c4f3d, timber: 0x825d42,
    solar: 0x22528f, villaGlass: 0x9cc7e6, villaEm: 0xffe4b8, villaEmInt: 0.10,
    water: 0x2482a4, waterEm: 0x124b63, waterEmInt: 0.16,
    park: 0x3e8462, foliage: 0x45926b, frame: 0xc5cdd6, worklight: 0xfff0cc,
  },
  wire: {
    glass: 0x3fa8e0, glassEm: 0x2278b8,
    podium: 0x16426e, trim: 0x3898d4, stone: 0x1a4d7e, concrete: 0x246298,
    whiteClad: 0x6ad0ff, charcoal: 0x12385e, steel: 0x4eb8ee,
    bronze: 0x4ca8dc, darkGranite: 0x123254, warmGlow: 0x7ad8ff,
    sand: 0x266c9e, terracotta: 0x3284bc, rust: 0x1e5c8c, timber: 0x286e9e,
    solar: 0x3290cc, villaGlass: 0x62ccff, villaEm: 0x3298d8, villaEmInt: 0.42,
    water: 0x2a88c4, waterEm: 0x1a6ca6, waterEmInt: 0.45,
    park: 0x1c5c88, foliage: 0x2674a6, frame: 0x1d5284, worklight: 0x7ad8ff,
  },
};

export function sampleAutoSky(t, out) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  let a = SKY_STOPS[SKY_STOPS.length - 1];
  let b = a;
  let f = 0;
  for (let i = 0; i < SKY_STOPS.length - 1; i++) {
    if (clamped >= SKY_STOPS[i].t && clamped <= SKY_STOPS[i + 1].t) {
      a = SKY_STOPS[i];
      b = SKY_STOPS[i + 1];
      f = (clamped - a.t) / (b.t - a.t);
      break;
    }
  }
  out.name = f < 0.5 ? a.name : b.name;
  out.polarity = f < 0.5 ? a.polarity : b.polarity;
  out.zenith.lerpColors(a.zenith, b.zenith, f);
  out.mid.lerpColors(a.mid, b.mid, f);
  out.horizon.lerpColors(a.horizon, b.horizon, f);
  out.fog.lerpColors(a.fog, b.fog, f);
  out.fogDensity = THREE.MathUtils.lerp(a.fogDensity, b.fogDensity, f);
  out.sunAzDeg = THREE.MathUtils.lerp(a.sunAzDeg, b.sunAzDeg, f);
  out.sunElDeg = THREE.MathUtils.lerp(a.sunElDeg, b.sunElDeg, f);
  out.sunAlpha = THREE.MathUtils.lerp(a.sunAlpha, b.sunAlpha, f);
  out.sunColor.lerpColors(a.sunColor, b.sunColor, f);
  out.sunGlowColor.lerpColors(a.sunGlowColor, b.sunGlowColor, f);
  out.sunGlowStrength = THREE.MathUtils.lerp(a.sunGlowStrength, b.sunGlowStrength, f);
  out.moonAzDeg = THREE.MathUtils.lerp(a.moonAzDeg, b.moonAzDeg, f);
  out.moonElDeg = THREE.MathUtils.lerp(a.moonElDeg, b.moonElDeg, f);
  out.moonAlpha = THREE.MathUtils.lerp(a.moonAlpha, b.moonAlpha, f);
  out.moonGlowColor.lerpColors(a.moonGlowColor, b.moonGlowColor, f);
  out.moonGlowStrength = THREE.MathUtils.lerp(a.moonGlowStrength, b.moonGlowStrength, f);
  out.hemiSky.lerpColors(a.hemiSky, b.hemiSky, f);
  out.hemiGround.lerpColors(a.hemiGround, b.hemiGround, f);
  out.hemiInt = THREE.MathUtils.lerp(a.hemiInt, b.hemiInt, f);
  out.key.lerpColors(a.key, b.key, f);
  out.keyInt = THREE.MathUtils.lerp(a.keyInt, b.keyInt, f);
  out.rim.lerpColors(a.rim, b.rim, f);
  out.rimInt = THREE.MathUtils.lerp(a.rimInt, b.rimInt, f);
  out.fill.lerpColors(a.fill, b.fill, f);
  out.fillInt = THREE.MathUtils.lerp(a.fillInt, b.fillInt, f);
  out.envInt = THREE.MathUtils.lerp(a.envInt, b.envInt, f);
  out.exposure = THREE.MathUtils.lerp(a.exposure, b.exposure, f);
  out.stars = THREE.MathUtils.lerp(a.stars, b.stars, f);
  out.emissive = THREE.MathUtils.lerp(a.emissive, b.emissive, f);
  out.useDayMap = f < 0.5 ? a.useDayMap : b.useDayMap;
  out.cloudOp = THREE.MathUtils.lerp(a.cloudOp, b.cloudOp, f);
  out.floorTint.lerpColors(a.floorTint, b.floorTint, f);
  out.floorRough = THREE.MathUtils.lerp(a.floorRough, b.floorRough, f);
  out.moteOp = THREE.MathUtils.lerp(a.moteOp, b.moteOp, f);
  out.wireOnly = false;
  return out;
}

function sphericalDir(azDeg, elDeg) {
  const az = THREE.MathUtils.degToRad(azDeg);
  const el = THREE.MathUtils.degToRad(elDeg);
  const cEl = Math.cos(el);
  return new THREE.Vector3(cEl * Math.sin(az), Math.sin(el), -cEl * Math.cos(az)).normalize();
}

export function createSkyAndLighting({
  scene,
  renderer,
  maxAniso = 4,
  createGaussianGlowTexture,
  createMoonTexture,
}) {
  const skyInit = SKY_STOPS[0];

  if (renderer && renderer.shadowMap) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  }

  /* Lightweight procedural PMREM environment baked once if not already present */
  if (renderer && !scene.environment) {
    const pmremGen = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envDome = new THREE.Mesh(
      new THREE.SphereGeometry(20, 24, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vDir;
          void main() {
            float y = clamp(vDir.y, -1.0, 1.0);
            vec3 ground = vec3(0.18, 0.21, 0.26);
            vec3 horizon = vec3(0.76, 0.84, 0.94);
            vec3 zenith = vec3(0.28, 0.52, 0.82);
            vec3 col = y >= 0.0
              ? mix(horizon, zenith, pow(max(y, 1e-4), 0.65))
              : mix(horizon * 0.72, ground, smoothstep(0.0, -0.35, y));
            float sunHint = pow(max(dot(vDir, normalize(vec3(0.35, 0.45, -0.82))), 1e-4), 18.0);
            col += vec3(1.1, 0.98, 0.82) * sunHint;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    envScene.add(envDome);
    const envRT = pmremGen.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = skyInit.envInt;
    envDome.geometry.dispose();
    envDome.material.dispose();
    pmremGen.dispose();
  }

  const initSunDir = sphericalDir(skyInit.sunAzDeg, skyInit.sunElDeg);
  const initMoonDir = sphericalDir(skyInit.moonAzDeg, skyInit.moonElDeg);

  /* NaN-safe volumetric 4-octave FBM cloud sky dome with Mie scatter, solar disc, lunar aureole & horizon fog fusion */
  const skyUniforms = {
    uZenith: { value: skyInit.zenith.clone() },
    uMid: { value: skyInit.mid.clone() },
    uHorizon: { value: skyInit.horizon.clone() },
    uFogColor: { value: skyInit.fog.clone() },
    uSunDir: { value: initSunDir.clone() },
    uSunColor: { value: skyInit.sunColor.clone() },
    uSunGlowColor: { value: skyInit.sunGlowColor.clone() },
    uSunAlpha: { value: skyInit.sunAlpha },
    uSunGlowStrength: { value: skyInit.sunGlowStrength },
    uSunSize: { value: 0.0175 },
    uMoonDir: { value: initMoonDir.clone() },
    uMoonGlowColor: { value: skyInit.moonGlowColor.clone() },
    uMoonAlpha: { value: skyInit.moonAlpha },
    uMoonGlowStrength: { value: skyInit.moonGlowStrength },
    uTime: { value: 0 },
    uCloudOpacity: { value: skyInit.cloudOp },
  };

  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(1150, 48, 32),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uZenith;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uFogColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uSunGlowColor;
        uniform float uSunAlpha;
        uniform float uSunGlowStrength;
        uniform float uSunSize;
        uniform vec3 uMoonDir;
        uniform vec3 uMoonGlowColor;
        uniform float uMoonAlpha;
        uniform float uMoonGlowStrength;
        uniform float uTime;
        uniform float uCloudOpacity;
        varying vec3 vWorldDir;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float vNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
            mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float sum = 0.0;
          float amp = 0.5;
          mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
          for (int i = 0; i < 4; i++) {
            sum += amp * vNoise(p);
            p = rot * p * 2.02 + vec2(1.7, 9.2);
            amp *= 0.5;
          }
          return sum;
        }

        void main() {
          vec3 d = normalize(vWorldDir);
          float y = d.y;
          float h = clamp(y, 0.0, 1.0);

          /* Continuous Rayleigh atmospheric gradient (pow bases clamped >= 1e-4 for mobile GLSL ES safety) */
          float midMix = 1.0 - pow(max(1.0 - h, 1e-4), 3.2);
          float zenMix = pow(max(h, 1e-4), 0.72);
          vec3 col = mix(uHorizon, uMid, midMix);
          col = mix(col, uZenith, zenMix);

          float aboveHorizon = smoothstep(-0.015, 0.035, y);

          /* Solar Mie scattering, optical corona, and crisp HDR limb-darkened disc */
          vec3 sDir = normalize(uSunDir);
          if (uSunAlpha > 0.005) {
            float cosA = clamp(dot(d, sDir), -1.0, 1.0);
            float ang = 2.0 * asin(clamp(length(d - sDir) * 0.5, 0.0, 1.0));
            float horizonBoost = 1.0 + 0.85 * (1.0 - smoothstep(0.0, 0.35, max(sDir.y, 0.0)));

            float mieWide = pow(max(cosA, 1e-4), 5.5) * 0.24 * horizonBoost;
            float mieMid = pow(max(cosA, 1e-4), 42.0) * 0.42 * horizonBoost;
            float corona = exp(-ang / max(uSunSize * 3.8, 1e-4)) * 0.65;

            float discMask = 1.0 - smoothstep(uSunSize * 0.88, uSunSize * 1.12, ang);
            float radial = clamp(ang / max(uSunSize, 1e-4), 0.0, 1.0);
            float limb = pow(max(1.0 - radial * radial, 1e-4), 0.28);

            vec3 solarScatter = uSunGlowColor * (mieWide + mieMid) * uSunGlowStrength;
            vec3 solarCorona = mix(uSunGlowColor, uSunColor, 0.62) * corona * uSunGlowStrength;
            vec3 solarDisc = uSunColor * discMask * (0.45 + 0.55 * limb) * 5.5;

            col += (solarScatter + solarCorona + solarDisc) * uSunAlpha * aboveHorizon;
          }

          /* Soft lunar aureole */
          vec3 mDir = normalize(uMoonDir);
          if (uMoonAlpha > 0.005) {
            float mCos = max(dot(d, mDir), 1e-4);
            float mGlow = (pow(mCos, 16.0) * 0.22 + pow(mCos, 96.0) * 0.35) * uMoonGlowStrength;
            col += uMoonGlowColor * mGlow * uMoonAlpha * aboveHorizon;
          }

          /* Volumetric 4-octave FBM stratocumulus/cirrus clouds with directional silver-lining & sunlit crests */
          if (uCloudOpacity > 0.008 && y > 0.020) {
            vec2 cloudUv = d.xz / (y + 0.16) * 1.06 + vec2(uTime * 0.0038, uTime * 0.0019);
            float cBase = fbm(cloudUv);
            float cDetail = fbm(cloudUv * 2.25 + vec2(-uTime * 0.0024, 3.7));
            float cloudField = cBase * 0.74 + cDetail * 0.30;
            float cloudShape = smoothstep(0.35, 0.75, cloudField);
            float cloudMask = cloudShape * smoothstep(0.025, 0.19, y) * uCloudOpacity;

            /* Directional sample toward sun XZ gives billow shading depth */
            vec2 sXZ = sDir.xz;
            float sLen = length(sXZ);
            vec2 sunStep = (sLen > 1e-4 ? sXZ / sLen : vec2(0.0, -1.0)) * 0.075;
            float cTowardSun = fbm(cloudUv + sunStep) * 0.74 + fbm((cloudUv + sunStep) * 2.25 + vec2(-uTime * 0.0024, 3.7)) * 0.30;
            float litSide = clamp((cloudField - cTowardSun) * 2.6 + 0.56, 0.0, 1.0);
            float thick = smoothstep(0.42, 0.84, cloudField);

            vec3 shadowTone = mix(uMid * 0.74, uHorizon * 0.90, 0.38);
            vec3 sunCrest = mix(vec3(1.0, 0.985, 0.95), uSunColor, 0.42) * 1.12;
            vec3 cloudDay = mix(shadowTone, sunCrest, litSide * (1.0 - thick * 0.28));

            float silverLining = pow(max(dot(d, sDir), 1e-4), 8.0) * (1.0 - thick * 0.55) * uSunAlpha;
            float sunWarm = pow(max(dot(d, sDir), 1e-4), 3.0) * uSunAlpha;
            vec3 cloudSunBoost = mix(uSunGlowColor, uSunColor, 0.55) * (0.14 * sunWarm + 0.62 * silverLining) * uSunAlpha;

            float moonLit = pow(max(dot(d, mDir), 1e-4), 6.0) * uMoonAlpha;
            vec3 cloudNightBoost = uMoonGlowColor * (0.12 + 0.42 * moonLit) * uMoonAlpha * 0.42;

            vec3 cloudCol = mix(uMid * 0.86, cloudDay, clamp(uSunAlpha, 0.0, 1.0)) + cloudSunBoost + cloudNightBoost;
            col = mix(col, cloudCol, clamp(cloudMask * 0.86, 0.0, 0.92));
          }

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>

          /* Post-tonemap horizon veil matching Three.js fog_fragment exactly (zero brightness seam) */
          float horizonVeil = 1.0 - smoothstep(-0.01, 0.065, y);
          vec3 fogOut = linearToOutputTexel(vec4(uFogColor, 1.0)).rgb;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogOut, horizonVeil);

          /* 1-LSB triangular dither eliminates 8-bit gradient banding */
          float n = (hash12(gl_FragCoord.xy) + hash12(gl_FragCoord.xy + 17.3) - 1.0) / 255.0;
          gl_FragColor.rgb += n;
        }
      `,
    })
  );
  skyDome.renderOrder = -100;
  scene.add(skyDome);

  /* Celestial Dome Group — strictly behind the pushed-out skyline */
  const celestialGroup = new THREE.Group();
  scene.add(celestialGroup);

  /* 480 Color-Tempered Stars strictly above horizon at R = 880..930 */
  const starCount = 480;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const starPalette = [new THREE.Color(0xcfe2ff), new THREE.Color(0xffffff), new THREE.Color(0xffecd0)];
  let sSeed = 9187;
  const sRand = () => {
    sSeed = (sSeed * 1664525 + 1013904223) >>> 0;
    return sSeed / 4294967296;
  };
  for (let i = 0; i < starCount; i++) {
    const theta = sRand() * Math.PI * 2;
    const phi = Math.acos(0.08 + sRand() * 0.92);
    const r = 880 + sRand() * 50;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = starPalette[i % starPalette.length];
    const lum = 0.65 + sRand() * 0.35;
    starCol[i * 3] = c.r * lum;
    starCol[i * 3 + 1] = c.g * lum;
    starCol[i * 3 + 2] = c.b * lum;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({
    map: createGaussianGlowTexture([
      [0, 'rgba(255,255,255,1)'],
      [0.32, 'rgba(220,235,255,0.52)'],
      [0.7, 'rgba(180,210,255,0.12)'],
      [1, 'rgba(180,210,255,0)'],
    ]),
    size: 4.8,
    vertexColors: true,
    transparent: true,
    opacity: skyInit.stars,
    depthTest: true,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
  });
  celestialGroup.add(new THREE.Points(starGeo, starMat));

  /* Waxing-Gibbous Phased Lunar Sphere + 1 Restrained Halo Sprite */
  const moonTex = createMoonTexture();
  if (moonTex) moonTex.anisotropy = Math.min(maxAniso || 1, 4);

  const moonGroup = new THREE.Group();
  const moonUniforms = {
    uMap: { value: moonTex },
    uAlpha: { value: skyInit.moonAlpha },
    uTint: { value: new THREE.Color(0xf0f4fb) },
    uPhaseDir: { value: new THREE.Vector3(0.62, 0.24, 0.75).normalize() },
  };
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(13.5, 36, 36),
    new THREE.ShaderMaterial({
      uniforms: moonUniforms,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNorm;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vNorm = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uAlpha;
        uniform vec3 uTint;
        uniform vec3 uPhaseDir;
        varying vec2 vUv;
        varying vec3 vNorm;
        varying vec3 vViewDir;
        void main() {
          vec3 albedo = texture2D(uMap, vUv).rgb * uTint;
          float ndl = dot(normalize(vNorm), normalize(uPhaseDir));
          float sunlit = smoothstep(-0.14, 0.24, ndl);
          float phase = mix(0.14, 1.0, sunlit);
          float limb = pow(max(dot(normalize(vNorm), normalize(vViewDir)), 1e-4), 0.22);
          vec3 col = albedo * phase * (0.72 + 0.38 * limb) * 1.18;
          gl_FragColor = vec4(col, uAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
  );
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGaussianGlowTexture([
        [0, 'rgba(218,234,255,0.75)'],
        [0.24, 'rgba(170,206,248,0.38)'],
        [0.56, 'rgba(130,175,232,0.12)'],
        [1, 'rgba(130,175,232,0)'],
      ]),
      transparent: true,
      opacity: 0.26 * skyInit.moonAlpha,
      depthTest: true,
      depthWrite: false,
      fog: false,
      toneMapped: true,
      blending: THREE.AdditiveBlending,
    })
  );
  moonHalo.scale.set(54, 54, 1);
  moonGroup.add(moonMesh, moonHalo);
  moonGroup.position.copy(initMoonDir).multiplyScalar(790);
  moonGroup.visible = skyInit.moonAlpha > 0.02 && skyInit.moonElDeg > -5;
  celestialGroup.add(moonGroup);

  /* Single Restrained Solar Glare Sprite (core solar disc rendered in skyDome shader) */
  const sunGroup = new THREE.Group();
  const sunGlare = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGaussianGlowTexture([
        [0, 'rgba(255,250,234,0.92)'],
        [0.18, 'rgba(255,236,194,0.52)'],
        [0.44, 'rgba(255,212,150,0.20)'],
        [0.74, 'rgba(255,196,128,0.05)'],
        [1, 'rgba(255,196,128,0)'],
      ]),
      transparent: true,
      opacity: 0.16 * skyInit.sunAlpha,
      depthTest: true,
      depthWrite: false,
      fog: false,
      toneMapped: true,
      blending: THREE.AdditiveBlending,
    })
  );
  sunGlare.scale.set(66, 66, 1);
  sunGroup.add(sunGlare);
  sunGroup.position.copy(initSunDir).multiplyScalar(800);
  sunGroup.visible = skyInit.sunAlpha > 0.02 && skyInit.sunElDeg > -5;
  celestialGroup.add(sunGroup);

  /* 4-Light Architectural Rig with Crisp Tracking PCFShadowMap (2048 desktop / 1024 mobile, ±96 frustum) */
  const hemi = new THREE.HemisphereLight(skyInit.hemiSky, skyInit.hemiGround, skyInit.hemiInt);
  scene.add(hemi);

  const shadowSize = (typeof window !== 'undefined' && window.innerWidth >= 900) ? 2048 : 1024;
  const keyLight = new THREE.DirectionalLight(skyInit.key, skyInit.keyInt);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(shadowSize, shadowSize);
  keyLight.shadow.bias = -0.00035;
  keyLight.shadow.normalBias = 0.032;
  keyLight.shadow.radius = 2.2;
  keyLight.shadow.camera.left = -96;
  keyLight.shadow.camera.right = 96;
  keyLight.shadow.camera.top = 96;
  keyLight.shadow.camera.bottom = -96;
  keyLight.shadow.camera.near = 10;
  keyLight.shadow.camera.far = 420;
  keyLight.shadow.camera.updateProjectionMatrix();
  scene.add(keyLight);
  scene.add(keyLight.target);

  const rimLight = new THREE.DirectionalLight(skyInit.rim, skyInit.rimInt);
  scene.add(rimLight);
  const frontFill = new THREE.DirectionalLight(skyInit.fill, skyInit.fillInt);
  scene.add(frontFill);

  return {
    skyDome,
    skyUniforms,
    celestialGroup,
    sunGroup,
    sunGlare,
    moonGroup,
    moonMesh,
    moonHalo,
    moonUniforms,
    starMat,
    hemi,
    keyLight,
    rimLight,
    frontFill,
  };
}
