import * as THREE from 'three';

const PROJECTS = {
  tower: {
    id: 'tower',
    stop: 1,
    title: 'Meridian Horizon Tower',
    image: '../assets/skyscraper.png',
    altImage: '../assets/construction.png',
    alt: 'Meridian Horizon Tower contemporary glass and concrete skyscraper at twilight',
    summary:
      'Flagship 42-story commercial and mixed-use tower anchored by a coupled reinforced concrete core and stepped setbacks for superior wind damping.',
    metrics: [
      { label: 'Height & Floors', value: '168 m · 42 floors' },
      { label: 'Built Area', value: '88,000 m²' },
      { label: 'Structural System', value: 'RC core + PT slabs' },
      { label: 'Leadership Role', value: 'Head of Engineering' },
    ],
    challenge:
      'Minimized lateral drift under coastal wind gusts while preserving generous floor-to-ceiling office spans and accelerating typical floor slab cycling.',
    codes: 'ASCE 7 Wind/Seismic · ACI 318 · NFPA 5000 · BIM LOD 400',
  },
  hospital: {
    id: 'hospital',
    stop: 2,
    title: 'Al-Noor Regional Medical City',
    image: '../assets/hospital.png',
    alt: 'Al-Noor Regional Medical City sunlit limestone and glass hospital exterior',
    summary:
      'Tertiary regional hospital integrating twin inpatient wings, a glazed central skybridge atrium, rooftop helipad access, and redundant life-safety systems.',
    metrics: [
      { label: 'Capacity', value: '350 inpatient beds' },
      { label: 'Built Area', value: '62,000 m²' },
      { label: 'Critical Systems', value: 'Neg-pressure HVAC' },
      { label: 'Leadership Role', value: 'Head of Engineering' },
    ],
    challenge:
      'Coordinated uninterrupted sterile air cascades, medical gas risers, and seismic structural isolation without compromising sunlit healing spaces.',
    codes: 'ASHRAE 170 · NFPA 99 & 101 · HTM 03-01 · FGI Guidelines',
  },
  medcenter: {
    id: 'medcenter',
    stop: 3,
    title: 'Apex Diagnostics & Surgical',
    image: '../assets/medcenter.png',
    alt: 'Apex Specialized Diagnostics and Surgical Center exterior with canopy and glass atrium',
    summary:
      'Specialized ambulatory diagnostic and surgical center featuring a cantilevered upper clinical volume over a transparent reception forecourt.',
    metrics: [
      { label: 'Built Area', value: '18,500 m²' },
      { label: 'Power Resilience', value: 'N+1 dual redundancy' },
      { label: 'Imaging Slabs', value: 'VC-D / VC-E isolated' },
      { label: 'Leadership Role', value: 'Head of Engineering' },
    ],
    challenge:
      'Eliminated micro-vibration interference across high-field MRI and surgical suites while achieving a clean cantilevered public entrance.',
    codes: 'NFPA 110 · IEEE Health Power · ASHRAE 170 · ISO Class 5 OR',
  },
  compound: {
    id: 'compound',
    stop: 4,
    title: 'Palm Crest Masterplan',
    image: '../assets/compound.png',
    alt: 'Palm Crest Masterplanned Compound aerial view showing contemporary villas and green boulevard',
    summary:
      'Integrated residential compound masterplan uniting contemporary stone-and-glass villas, a central landscaped park spine, reflecting pools, and phased civil utilities.',
    metrics: [
      { label: 'Site Area', value: '140 acres' },
      { label: 'Residences', value: '620 villas & homes' },
      { label: 'Infrastructure', value: 'Roads, water, power' },
      { label: 'Leadership Role', value: 'Head of Engineering' },
    ],
    challenge:
      'Sequenced earthworks, stormwater drainage, potable water networks, and arterial access so early phases operated safely during ongoing vertical construction.',
    codes: 'AASHTO Roadway · HEC-22 Stormwater · AWWA · Phased QA/QC',
  },
};

const PROJECT_ORDER = ['tower', 'hospital', 'medcenter', 'compound'];
const STOP_ELEVATIONS = ['+0.0m', '+168.0m', '+54.0m', '+32.0m', '+210.0m', '+24.0m'];
const THEME_ORDER = ['night', 'day', 'wire'];
const THEME_LABELS = { night: 'Night', day: 'Day', wire: 'Wire' };
const GITHUB_URL = 'https://github.com/mahmoud7hazem-cloud';
const INQUIRY_EMAIL = 'hazem.mahmoud@eng-portfolio.example';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const THEMES = {
  night: {
    bg: new THREE.Color(0x060b14),
    fog: new THREE.Color(0x0d1626),
    fogDensity: 0.0056,
    skyZenith: new THREE.Color(0x030711),
    skyMid: new THREE.Color(0x0c182c),
    skyHorizon: new THREE.Color(0x1a2840),
    skyGlow: new THREE.Color(0x9fb8e0),
    skyGlowStrength: 0.36,
    accent: new THREE.Color(0xd9b878),
    frame: new THREE.Color(0x232a36),
    podium: new THREE.Color(0x222833),
    trim: new THREE.Color(0x3a4352),
    towerTint: new THREE.Color(0xdce4f0),
    mote: new THREE.Color(0xd9b878),
    hemiSky: new THREE.Color(0x8aa8d4),
    hemiGround: new THREE.Color(0x161c26),
    key: new THREE.Color(0xdfebff),
    keyInt: 1.75,
    rim: new THREE.Color(0xd9b878),
    rimInt: 0.9,
    emissiveInt: 0.85,
    floorRough: 0.78,
    starsOpacity: 0.92,
    sunTarget: 0,
    wireOnly: false,
    meta: '#070A0F',
  },
  day: {
    bg: new THREE.Color(0x9bc2e6),
    fog: new THREE.Color(0xdbe5ef),
    fogDensity: 0.0045,
    skyZenith: new THREE.Color(0x3a72af),
    skyMid: new THREE.Color(0x86b5e0),
    skyHorizon: new THREE.Color(0xedeae1),
    skyGlow: new THREE.Color(0xffe7b8),
    skyGlowStrength: 0.65,
    accent: new THREE.Color(0x1a4d7c),
    frame: new THREE.Color(0xc5cdd6),
    podium: new THREE.Color(0xdad6ce),
    trim: new THREE.Color(0xe6e8eb),
    towerTint: new THREE.Color(0xffffff),
    mote: new THREE.Color(0x1a4d7c),
    hemiSky: new THREE.Color(0xdceeff),
    hemiGround: new THREE.Color(0xc4ccd4),
    key: new THREE.Color(0xfff5e0),
    keyInt: 2.35,
    rim: new THREE.Color(0x8cb8e2),
    rimInt: 1.0,
    emissiveInt: 0.0,
    floorRough: 0.86,
    starsOpacity: 0.0,
    sunTarget: 1,
    wireOnly: false,
    meta: '#E8ECF1',
  },
  wire: {
    bg: new THREE.Color(0x061526),
    fog: new THREE.Color(0x081e38),
    fogDensity: 0.0062,
    skyZenith: new THREE.Color(0x030e1c),
    skyMid: new THREE.Color(0x082240),
    skyHorizon: new THREE.Color(0x113a66),
    skyGlow: new THREE.Color(0x58c4f6),
    skyGlowStrength: 0.34,
    accent: new THREE.Color(0x58c4f6),
    frame: new THREE.Color(0x113054),
    podium: new THREE.Color(0x0d2847),
    trim: new THREE.Color(0x1f5587),
    towerTint: new THREE.Color(0x1c4a7a),
    mote: new THREE.Color(0x58c4f6),
    hemiSky: new THREE.Color(0x58c4f6),
    hemiGround: new THREE.Color(0x051120),
    key: new THREE.Color(0xa6e3ff),
    keyInt: 1.4,
    rim: new THREE.Color(0x58c4f6),
    rimInt: 1.45,
    emissiveInt: 0.08,
    floorRough: 0.82,
    starsOpacity: 0.25,
    sunTarget: 0,
    wireOnly: true,
    meta: '#061526',
  },
};

const state = {
  theme: 'night',
  xray: false,
  specId: 'tower',
  activeStop: 0,
  lastFocused: null,
};

let applyTheme3D = () => {};

function jumpToStop(idx) {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (Math.max(0, Math.min(5, idx)) / 5) * maxScroll;
  window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}

/* ---------- Procedural Radial Glow Sprite (Sun Corona, Moon Halo, Stars) ---------- */
function createGlowSpriteTexture(innerColor, midColor, outerAlpha = 0) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.28, midColor);
  g.addColorStop(1, `rgba(0,0,0,${outerAlpha})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------- Procedural Cratered Lunar Surface Texture (512×256) ---------- */
function createMoonTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const base = ctx.createLinearGradient(0, 0, 0, 256);
  base.addColorStop(0, '#E8EEF6');
  base.addColorStop(0.5, '#D7DFEA');
  base.addColorStop(1, '#C3CCD9');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 256);

  // Soft lunar maria patches
  const maria = [
    [150, 95, 58, 0.24], [220, 125, 44, 0.2], [290, 90, 52, 0.22],
    [350, 130, 38, 0.18], [115, 145, 32, 0.16], [260, 155, 46, 0.17],
  ];
  maria.forEach(([x, y, r, a]) => {
    const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
    g.addColorStop(0, `rgba(116, 128, 148, ${a})`);
    g.addColorStop(1, 'rgba(116, 128, 148, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Subtle craters
  for (let i = 0; i < 65; i++) {
    const x = Math.random() * 512;
    const y = 16 + Math.random() * 224;
    const r = 2 + Math.random() * 11;
    ctx.fillStyle = `rgba(118, 128, 145, ${0.08 + Math.random() * 0.14})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.14 + Math.random() * 0.18})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x - 1, y - 1, r * 0.9, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------- High-Craft Paired PBR Curtain-Wall Facade Maps (512×1024) ---------- */
function createBuildingMaps() {
  const W = 512;
  const H = 1024;

  const nightC = document.createElement('canvas');
  nightC.width = W; nightC.height = H;
  const nCtx = nightC.getContext('2d');

  const emitC = document.createElement('canvas');
  emitC.width = W; emitC.height = H;
  const eCtx = emitC.getContext('2d');

  const dayC = document.createElement('canvas');
  dayC.width = W; dayC.height = H;
  const dCtx = dayC.getContext('2d');

  const roughC = document.createElement('canvas');
  roughC.width = W; roughC.height = H;
  const rCtx = roughC.getContext('2d');

  const bumpC = document.createElement('canvas');
  bumpC.width = W; bumpC.height = H;
  const bCtx = bumpC.getContext('2d');

  // Base backgrounds
  const nGrad = nCtx.createLinearGradient(0, 0, 0, H);
  nGrad.addColorStop(0, '#131d2b');
  nGrad.addColorStop(1, '#090e16');
  nCtx.fillStyle = nGrad;
  nCtx.fillRect(0, 0, W, H);

  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, W, H);

  const dGrad = dCtx.createLinearGradient(0, 0, 0, H);
  dGrad.addColorStop(0, '#9db9d6');
  dGrad.addColorStop(0.5, '#7e9fc2');
  dGrad.addColorStop(1, '#c3d3e3');
  dCtx.fillStyle = dGrad;
  dCtx.fillRect(0, 0, W, H);

  // Glossy glass base roughness (dark = shiny) & recessed bump
  rCtx.fillStyle = '#2a2a2a';
  rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = '#404040';
  bCtx.fillRect(0, 0, W, H);

  const floorH = 32;
  const colW = 32;
  for (let row = 0; row < H / floorH; row++) {
    const y = row * floorH;
    const isMech = row === 10 || row === 21; // Mechanical refuge floors
    const isLobby = row === H / floorH - 1 || row === H / floorH - 2;

    if (isMech) {
      nCtx.fillStyle = '#0a0f17';
      nCtx.fillRect(0, y, W, floorH);
      dCtx.fillStyle = '#5c6978';
      dCtx.fillRect(0, y, W, floorH);
      // Louver stripes
      for (let ly = y + 4; ly < y + floorH; ly += 5) {
        dCtx.fillStyle = 'rgba(30,40,52,0.5)';
        dCtx.fillRect(0, ly, W, 2);
        nCtx.fillStyle = 'rgba(255,255,255,0.03)';
        nCtx.fillRect(0, ly, W, 1);
      }
      rCtx.fillStyle = '#d0d0d0';
      rCtx.fillRect(0, y, W, floorH);
      continue;
    }

    // Individual window bays
    for (let col = 0; col < W / colW; col++) {
      const x = col * colW;
      const seed = Math.random();

      if (isLobby) {
        const lobbyLit = seed > 0.15;
        if (lobbyLit) {
          eCtx.fillStyle = 'rgba(255, 224, 166, 0.72)';
          eCtx.fillRect(x + 2, y + 3, colW - 4, floorH - 6);
          nCtx.fillStyle = '#e7ca96';
          nCtx.fillRect(x + 2, y + 3, colW - 4, floorH - 6);
        }
        dCtx.fillStyle = 'rgba(210, 226, 240, 0.72)';
        dCtx.fillRect(x + 2, y + 3, colW - 4, floorH - 6);
        continue;
      }

      // Subtle architectural glass tint variation per bay
      const tint = (seed - 0.5) * 18;
      dCtx.fillStyle = `rgb(${Math.round(122 + tint)}, ${Math.round(156 + tint)}, ${Math.round(190 + tint)})`;
      dCtx.fillRect(x + 2, y + 6, colW - 4, floorH - 8);
      // Slight sky reflection highlight streak on glass
      if (seed > 0.65) {
        dCtx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        dCtx.fillRect(x + 4, y + 8, colW * 0.32, floorH - 12);
      }

      // Realistic night interior office lighting (warm clusters & occasional cool bays)
      if (seed > 0.62) {
        const isWarm = Math.random() > 0.28;
        const bright = 0.28 + Math.random() * 0.52;
        const color = isWarm
          ? `rgba(255, 214, 146, ${bright})`
          : `rgba(165, 210, 248, ${bright * 0.78})`;
        eCtx.fillStyle = color;
        eCtx.fillRect(x + 3, y + 8, colW - 6, floorH - 12);
        nCtx.fillStyle = color;
        nCtx.fillRect(x + 3, y + 8, colW - 6, floorH - 12);
      }
    }

    // Matte concrete/aluminum horizontal spandrel slabs
    nCtx.fillStyle = '#1b2432';
    nCtx.fillRect(0, y, W, 6);
    dCtx.fillStyle = '#e5e9ee';
    dCtx.fillRect(0, y, W, 6);
    rCtx.fillStyle = '#d8d8d8';
    rCtx.fillRect(0, y, W, 6);
    bCtx.fillStyle = '#ffffff';
    bCtx.fillRect(0, y, W, 6);
  }

  // Vertical curtain-wall mullions
  for (let x = 0; x < W; x += colW) {
    nCtx.fillStyle = '#0c121b';
    nCtx.fillRect(x, 0, 2, H);
    dCtx.fillStyle = 'rgba(235, 240, 245, 0.85)';
    dCtx.fillRect(x, 0, 2, H);
    rCtx.fillStyle = '#c8c8c8';
    rCtx.fillRect(x, 0, 2, H);
    bCtx.fillStyle = '#e0e0e0';
    bCtx.fillRect(x, 0, 2, H);
  }

  const makeTex = (canvas, isColor = true) => {
    const t = new THREE.CanvasTexture(canvas);
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    return t;
  };

  return {
    nightMap: makeTex(nightC, true),
    emissiveMap: makeTex(emitC, true),
    dayMap: makeTex(dayC, true),
    roughnessMap: makeTex(roughC, false),
    bumpMap: makeTex(bumpC, false),
  };
}

/* ---------- Procedural Architectural Plaza Grid ---------- */
function createGridTexture(majorHex, minorHex, bgHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = minorHex;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  ctx.strokeStyle = majorHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  return tex;
}

/* ---------- Floating Registration L-Brackets ---------- */
function createCornerBrackets(w, h, len = 0.85) {
  const hw = w / 2;
  const hh = h / 2;
  const pts = [
    -hw, hh, 0, -hw + len, hh, 0, -hw, hh, 0, -hw, hh - len, 0,
    hw, hh, 0, hw - len, hh, 0, hw, hh, 0, hw, hh - len, 0,
    -hw, -hh, 0, -hw + len, -hh, 0, -hw, -hh, 0, -hw, -hh + len, 0,
    hw, -hh, 0, hw - len, -hh, 0, hw, -hh, 0, hw, -hh + len, 0,
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

/* ---------- Full-Viewport Three.js Architectural World ---------- */
function initSpatialWorld() {
  const canvas = document.getElementById('world-3d');
  const fallback = document.getElementById('webgl-fallback');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    canvas.hidden = true;
    if (fallback) fallback.hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const initialTheme = THEMES.night;
  scene.background = initialTheme.bg.clone();
  scene.fog = new THREE.FogExp2(initialTheme.fog.getHex(), initialTheme.fogDensity);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 520);

  /* ---- 1. Atmospheric Shader Sky Dome ---- */
  const skyUniforms = {
    uZenith: { value: initialTheme.skyZenith.clone() },
    uMid: { value: initialTheme.skyMid.clone() },
    uHorizon: { value: initialTheme.skyHorizon.clone() },
    uGlowColor: { value: initialTheme.skyGlow.clone() },
    uGlowDir: { value: new THREE.Vector3(0.32, 0.38, -0.87).normalize() },
    uGlowStrength: { value: initialTheme.skyGlowStrength },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(320, 40, 28),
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
        uniform vec3 uGlowColor;
        uniform vec3 uGlowDir;
        uniform float uGlowStrength;
        varying vec3 vWorldDir;
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
          col = mix(col, uZenith, smoothstep(0.24, 0.88, h));
          float glow = pow(max(dot(d, normalize(uGlowDir)), 0.0), 10.0);
          col += uGlowColor * glow * uGlowStrength;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  scene.add(skyDome);

  /* ---- 2. Celestial Group (Follows Camera so Sun, Moon & Stars stay framed) ---- */
  const celestialGroup = new THREE.Group();
  scene.add(celestialGroup);

  // Starfield hemisphere
  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.14 + Math.random() * 0.86); // Upper sky dome
    const r = 250 + Math.random() * 25;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    map: createGlowSpriteTexture('rgba(255,255,255,1)', 'rgba(215,230,255,0.55)'),
    size: 2.3,
    transparent: true,
    opacity: initialTheme.starsOpacity,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(starGeo, starMat);
  celestialGroup.add(stars);

  // 3D Cratered Moon + Halo (toneMapped: false for crisp true-white luminance)
  const moonGroup = new THREE.Group();
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(8.2, 36, 36),
    new THREE.MeshBasicMaterial({
      map: createMoonTexture(),
      color: 0xf4f7fc,
      fog: false,
      toneMapped: false,
    })
  );
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(215,232,255,0.48)', 'rgba(115,155,215,0.16)'),
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      blending: THREE.AdditiveBlending,
    })
  );
  moonHalo.scale.set(52, 52, 1);
  moonGroup.add(moonMesh, moonHalo);
  celestialGroup.add(moonGroup);

  // Seamless Radiant Sun + Dual-Layer Solar Corona (no flat grey disc!)
  const sunGroup = new THREE.Group();
  const sunCore = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,255,244,1)', 'rgba(255,242,190,0.92)'),
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    })
  );
  sunCore.scale.set(28, 28, 1);
  const sunInnerGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,248,214,0.78)', 'rgba(255,208,120,0.32)'),
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      blending: THREE.AdditiveBlending,
    })
  );
  sunInnerGlow.scale.set(68, 68, 1);
  const sunOuterGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,228,166,0.34)', 'rgba(255,196,110,0.10)'),
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      blending: THREE.AdditiveBlending,
    })
  );
  sunOuterGlow.scale.set(145, 145, 1);
  sunGroup.add(sunOuterGlow, sunInnerGlow, sunCore);
  celestialGroup.add(sunGroup);

  /* ---- 3. Scene Lighting ---- */
  const hemi = new THREE.HemisphereLight(initialTheme.hemiSky, initialTheme.hemiGround, 0.95);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(initialTheme.key, initialTheme.keyInt);
  keyLight.position.set(60, 88, -110);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(initialTheme.rim, initialTheme.rimInt);
  rimLight.position.set(-48, 28, 36);
  scene.add(rimLight);

  /* ---- 4. Architectural Plaza Floor ---- */
  const gridTex = {
    night: createGridTexture('rgba(217,184,120,0.24)', 'rgba(130,152,185,0.09)', '#090e16'),
    day: createGridTexture('rgba(26,77,124,0.18)', 'rgba(110,128,148,0.14)', '#dfe5ec'),
    wire: createGridTexture('rgba(88,196,246,0.38)', 'rgba(38,98,158,0.2)', '#06182c'),
  };
  const floorMat = new THREE.MeshStandardMaterial({
    map: gridTex.night,
    roughness: initialTheme.floorRough,
    metalness: 0.08,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(520, 520), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  /* ---- 5. Realistic Multi-Tier Architectural Skyscrapers ---- */
  const bMaps = createBuildingMaps();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  Object.values(bMaps).forEach((t) => {
    t.anisotropy = maxAniso;
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: initialTheme.towerTint.clone(),
    map: bMaps.nightMap,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: bMaps.emissiveMap,
    emissiveIntensity: initialTheme.emissiveInt,
    roughnessMap: bMaps.roughnessMap,
    roughness: 0.85,
    bumpMap: bMaps.bumpMap,
    bumpScale: 0.08,
    metalness: 0.58,
  });

  const podiumMat = new THREE.MeshStandardMaterial({
    color: initialTheme.podium.clone(),
    roughness: 0.72,
    metalness: 0.14,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: initialTheme.trim.clone(),
    roughness: 0.38,
    metalness: 0.65,
  });

  const bEdgeMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.12,
  });

  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff4a4a, fog: false });
  const beaconMeshes = [];
  const cityGroup = new THREE.Group();
  scene.add(cityGroup);

  function addEdgeOutline(parent, geo, yOffset = 0) {
    const line = new THREE.LineSegments(new THREE.EdgesGeometry(geo), bEdgeMat);
    line.position.y = yOffset;
    parent.add(line);
  }

  function buildSkyscraper({ x, z, w, d, h, type = 'setback', rotY = 0 }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;

    // Podium base common to realistic high-rises
    const podH = Math.min(5.2, h * 0.13);
    const podW = w + 1.5;
    const podD = d + 1.5;
    const pod = new THREE.Mesh(new THREE.BoxGeometry(podW, podH, podD), podiumMat);
    pod.position.y = podH / 2;
    g.add(pod);
    const podCap = new THREE.Mesh(new THREE.BoxGeometry(podW + 0.3, 0.35, podD + 0.3), trimMat);
    podCap.position.y = podH + 0.17;
    g.add(podCap);

    let topY = podH + 0.35;

    if (type === 'octagonal') {
      const r = Math.min(w, d) * 0.56;
      const shaftH = h * 0.72;
      const shaftGeo = new THREE.CylinderGeometry(r * 0.94, r, shaftH, 8);
      const shaft = new THREE.Mesh(shaftGeo, glassMat);
      shaft.position.y = topY + shaftH / 2;
      g.add(shaft);
      addEdgeOutline(g, shaftGeo, topY + shaftH / 2);

      // Crown collar + upper tier
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.98, r * 0.98, 0.7, 8), trimMat);
      collar.position.y = topY + shaftH;
      g.add(collar);

      const upperH = h * 0.14;
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.64, r * 0.82, upperH, 8), glassMat);
      upper.position.y = topY + shaftH + upperH / 2;
      g.add(upper);
      topY += shaftH + upperH;

      // Illuminated crown ring
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.35, 8), accentMat);
      crown.position.y = topY + 0.18;
      g.add(crown);
    } else if (type === 'fins') {
      const shaftH = h * 0.82;
      const shaftGeo = new THREE.BoxGeometry(w, shaftH, d);
      const shaft = new THREE.Mesh(shaftGeo, glassMat);
      shaft.position.y = topY + shaftH / 2;
      g.add(shaft);
      addEdgeOutline(g, shaftGeo, topY + shaftH / 2);

      // Vertical architectural brise-soleil fins along front/back facades
      const finCount = Math.max(3, Math.floor(w / 2.2));
      for (let i = 0; i < finCount; i++) {
        const fx = -w / 2 + 0.45 + (i / (finCount - 1)) * (w - 0.9);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, shaftH + 1.0, d + 0.75), trimMat);
        fin.position.set(fx, topY + shaftH / 2 + 0.5, 0);
        g.add(fin);
      }

      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 1.1, d + 0.9), trimMat);
      cap.position.y = topY + shaftH + 0.55;
      g.add(cap);
      topY += shaftH + 1.1;
    } else if (type === 'twins') {
      const tW = w * 0.48;
      const h1 = h * 0.86;
      const h2 = h * 0.76;
      const offset = w * 0.42;

      [-1, 1].forEach((side, idx) => {
        const th = idx === 0 ? h1 : h2;
        const geo = new THREE.BoxGeometry(tW, th, d * 0.9);
        const tower = new THREE.Mesh(geo, glassMat);
        tower.position.set(side * offset, topY + th / 2, 0);
        g.add(tower);
        addEdgeOutline(g, geo, topY + th / 2);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(tW + 0.35, 0.85, d * 0.9 + 0.35), trimMat);
        cap.position.set(side * offset, topY + th + 0.42, 0);
        g.add(cap);
      });

      // Glazed architectural skybridge linking both towers
      const bridgeY = topY + h2 * 0.68;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(offset * 2.0, 2.2, d * 0.48), glassMat);
      bridge.position.set(0, bridgeY, 0);
      g.add(bridge);
      const bridgeTrim = new THREE.Mesh(new THREE.BoxGeometry(offset * 2.0, 0.32, d * 0.54), trimMat);
      bridgeTrim.position.set(0, bridgeY + 1.2, 0);
      g.add(bridgeTrim);
      topY += h1 + 0.85;
    } else {
      // Stepped setback corporate skyscraper
      const t1H = h * 0.54;
      const t1Geo = new THREE.BoxGeometry(w, t1H, d);
      const t1 = new THREE.Mesh(t1Geo, glassMat);
      t1.position.y = topY + t1H / 2;
      g.add(t1);
      addEdgeOutline(g, t1Geo, topY + t1H / 2);
      topY += t1H;

      const ledge1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.45, d + 0.4), trimMat);
      ledge1.position.y = topY + 0.22;
      g.add(ledge1);
      topY += 0.45;

      const t2H = h * 0.24;
      const t2Geo = new THREE.BoxGeometry(w * 0.78, t2H, d * 0.78);
      const t2 = new THREE.Mesh(t2Geo, glassMat);
      t2.position.y = topY + t2H / 2;
      g.add(t2);
      addEdgeOutline(g, t2Geo, topY + t2H / 2);
      topY += t2H;

      const t3H = h * 0.14;
      const t3 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.54, t3H, d * 0.54), trimMat);
      t3.position.y = topY + t3H / 2;
      g.add(t3);
      topY += t3H;

      // Subtle glowing crown band
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.28, d * 0.56), accentMat);
      crown.position.y = topY;
      g.add(crown);
    }

    // Mechanical penthouse + slender spire + pulsing aviation beacon on tall towers
    if (h >= 34) {
      const spireH = 6 + (h - 34) * 0.3;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, spireH, 10), trimMat);
      spire.position.y = topY + spireH / 2;
      g.add(spire);

      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), beaconMat);
      dot.position.y = topY + spireH + 0.2;
      g.add(dot);
      beaconMeshes.push(dot);
    }

    cityGroup.add(g);
    return g;
  }

  /* Shared Accent Materials (initialized before skyscraper crown trim uses them) */
  const accentMat = new THREE.MeshBasicMaterial({ color: initialTheme.accent.clone() });
  const accentLineMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.55,
  });

  // Flanking realistic avenue towers (26 multi-tier buildings across 5 archetypes)
  const skylineSpecs = [
    { x: -24, z: -12, w: 7.2, d: 7.2, h: 32, type: 'fins' },
    { x: -31, z: -36, w: 8.6, d: 8.6, h: 48, type: 'setback' },
    { x: -25, z: -62, w: 7.8, d: 7.8, h: 39, type: 'octagonal' },
    { x: -33, z: -88, w: 10.0, d: 7.2, h: 46, type: 'twins' },
    { x: -26, z: -116, w: 8.0, d: 8.0, h: 42, type: 'setback' },
    { x: -34, z: -144, w: 9.0, d: 9.0, h: 52, type: 'fins' },
    { x: -27, z: -170, w: 8.2, d: 8.2, h: 36, type: 'octagonal' },
    { x: 24, z: -10, w: 7.4, d: 7.4, h: 36, type: 'setback' },
    { x: 31, z: -34, w: 10.0, d: 7.0, h: 45, type: 'twins' },
    { x: 25, z: -60, w: 7.6, d: 7.6, h: 34, type: 'fins' },
    { x: 32, z: -86, w: 8.6, d: 8.6, h: 50, type: 'octagonal' },
    { x: 26, z: -114, w: 8.2, d: 8.2, h: 40, type: 'setback' },
    { x: 34, z: -142, w: 8.8, d: 8.8, h: 44, type: 'fins' },
    { x: 27, z: -168, w: 8.4, d: 8.4, h: 38, type: 'setback' },
    // Second background depth row
    { x: -50, z: -48, w: 10, d: 10, h: 56, type: 'setback' },
    { x: -52, z: -102, w: 10, d: 10, h: 62, type: 'octagonal' },
    { x: -48, z: -160, w: 9.5, d: 9.5, h: 48, type: 'fins' },
    { x: 50, z: -46, w: 10, d: 10, h: 54, type: 'fins' },
    { x: 52, z: -104, w: 10, d: 10, h: 64, type: 'setback' },
    { x: 48, z: -162, w: 9.5, d: 9.5, h: 50, type: 'octagonal' },
    // Framing entrance & distant skyline
    { x: -21, z: 14, w: 6.8, d: 6.8, h: 24, type: 'setback' },
    { x: 21, z: 14, w: 7.0, d: 7.0, h: 26, type: 'fins' },
    { x: -16, z: -194, w: 9.2, d: 9.2, h: 54, type: 'setback' },
    { x: 16, z: -194, w: 9.6, d: 9.6, h: 60, type: 'octagonal' },
  ];
  skylineSpecs.forEach(buildSkyscraper);

  /* Sculptural Flagship Supertall anchoring the Horizon */
  const heroTower = new THREE.Group();
  heroTower.position.set(0, 0, -206);
  const htTiers = [
    [13.5, 22, 13.5],
    [10.8, 22, 10.8],
    [8.2, 20, 8.2],
    [5.6, 16, 5.6],
  ];
  let htY = 0;
  htTiers.forEach(([w, h, d], idx) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const tier = new THREE.Mesh(geo, idx === 3 ? trimMat : glassMat);
    tier.position.y = htY + h / 2;
    heroTower.add(tier);
    addEdgeOutline(heroTower, geo, htY + h / 2);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 0.55, d + 0.45), idx % 2 === 0 ? trimMat : accentMat);
    collar.position.y = htY + h;
    heroTower.add(collar);
    htY += h;
  });
  const htSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.42, 22, 12), trimMat);
  htSpire.position.y = htY + 11;
  heroTower.add(htSpire);
  const htBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), beaconMat);
  htBeacon.position.y = htY + 22.3;
  heroTower.add(htBeacon);
  beaconMeshes.push(htBeacon);
  scene.add(heroTower);

  /* Dual Counter-Rotating Arrival Portal Rings */
  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 7.2, -3.5);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(6.1, 0.048, 16, 96), accentMat);
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.15, 0.028, 12, 96),
    new THREE.MeshBasicMaterial({ color: initialTheme.accent.clone(), transparent: true, opacity: 0.45 })
  );
  portalGroup.add(outerRing, innerRing);
  scene.add(portalGroup);

  /* Glowing Promenade Path Ribbon on Floor */
  const pathCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.05, 16),
    new THREE.Vector3(0, 0.05, -24),
    new THREE.Vector3(-1.4, 0.05, -56),
    new THREE.Vector3(1.4, 0.05, -90),
    new THREE.Vector3(-1.2, 0.05, -124),
    new THREE.Vector3(0, 0.05, -168),
  ]);
  const pathRibbon = new THREE.Mesh(
    new THREE.TubeGeometry(pathCurve, 120, 0.06, 6, false),
    accentMat
  );
  scene.add(pathRibbon);

  /* Subtle Floating Light Motes */
  const moteCount = 110;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 68;
    motePos[i * 3 + 1] = 2 + Math.random() * 28;
    motePos[i * 3 + 2] = 12 - Math.random() * 195;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: initialTheme.mote.clone(),
    size: 0.18,
    transparent: true,
    opacity: 0.42,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  /* ---- 6. Sculptural Floating 3D Architectural Exhibition Monoliths ---- */
  const loader = new THREE.TextureLoader();
  function loadTex(url) {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  }

  const monolithFrameMat = new THREE.MeshStandardMaterial({
    color: initialTheme.frame.clone(),
    roughness: 0.32,
    metalness: 0.65,
  });
  const monolithEdgeMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.72,
  });
  const xrayCageMat = new THREE.LineBasicMaterial({
    color: 0x58c4f6,
    transparent: true,
    opacity: 0,
  });

  const interactiveMeshes = [];
  const monolithEntries = [];
  let towerXrayOverlayMat = null;
  let towerXrayCage = null;

  function buildMonolith({ id, url, pos, rotY = 0, rotX = 0, w = 9.4, h = 5.3, elev = 6.0, style = 'standard' }) {
    const root = new THREE.Group();
    root.position.set(pos[0], elev, pos[2]);
    root.rotation.set(rotX, rotY, 0);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.42, h + 0.42, 0.36), monolithFrameMat);
    housing.userData.projectId = id;
    root.add(housing);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: loadTex(url) })
    );
    screen.position.z = 0.2;
    screen.userData.projectId = id;
    root.add(screen);

    const brackets = new THREE.LineSegments(
      createCornerBrackets(w + 0.95, h + 0.95, 0.85),
      monolithEdgeMat
    );
    brackets.position.z = 0.56;
    root.add(brackets);

    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.44)),
      monolithEdgeMat
    );
    root.add(outline);

    if (style === 'tower') {
      towerXrayOverlayMat = new THREE.MeshBasicMaterial({
        map: loadTex('../assets/construction.png'),
        transparent: true,
        opacity: 0,
      });
      const xrayPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), towerXrayOverlayMat);
      xrayPlane.position.z = 0.22;
      root.add(xrayPlane);

      towerXrayCage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 1.4, h + 1.8, 1.8, 4, 6, 1)),
        xrayCageMat
      );
      towerXrayCage.position.z = 0.25;
      root.add(towerXrayCage);
    } else if (style === 'hospital') {
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.11, h + 1.15, 0.6), monolithFrameMat);
        fin.position.set(i * (w / 6.3), 0, -0.35);
        root.add(fin);
      }
    } else if (style === 'medcenter') {
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(w + 1.9, 0.16, 0.7), monolithFrameMat);
      topBar.position.set(0.55, h / 2 + 0.55, 0.08);
      const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, h + 0.85, 0.7), monolithFrameMat);
      sideBar.position.set(w / 2 + 1.4, 0.15, 0.08);
      root.add(topBar, sideBar);
    } else if (style === 'compound') {
      const c1 = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 2.4, 0.06, h + 2.2)),
        monolithEdgeMat
      );
      c1.rotation.x = Math.PI / 2;
      c1.position.z = -1.0;
      root.add(c1);
      const c2 = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 4.0, 0.06, h + 3.6)),
        accentLineMat
      );
      c2.rotation.x = Math.PI / 2;
      c2.position.z = -1.9;
      root.add(c2);
    }

    const tetherPts = new Float32Array([pos[0], 0.05, pos[2], pos[0], elev - h / 2 - 0.35, pos[2]]);
    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute('position', new THREE.BufferAttribute(tetherPts, 3));
    scene.add(new THREE.Line(tetherGeo, accentLineMat));

    const beaconOuter = new THREE.Mesh(
      new THREE.RingGeometry(w * 0.24, w * 0.255, 64),
      accentMat
    );
    beaconOuter.rotation.x = -Math.PI / 2;
    beaconOuter.position.set(pos[0], 0.03, pos[2]);
    scene.add(beaconOuter);

    const entry = { id, root, baseZ: pos[2], hovered: false };
    monolithEntries.push(entry);
    if (id && PROJECT_ORDER.includes(id)) {
      screen.userData.entry = entry;
      housing.userData.entry = entry;
      interactiveMeshes.push(screen, housing);
    }

    scene.add(root);
    return root;
  }

  buildMonolith({ id: 'tower', url: '../assets/skyscraper.png', pos: [-2.4, 0, -32], rotY: 0.12, w: 9.0, h: 5.55, elev: 6.2, style: 'tower' });
  buildMonolith({ id: 'hospital', url: '../assets/hospital.png', pos: [3.2, 0, -66], rotY: -0.12, w: 9.2, h: 5.2, elev: 6.0, style: 'hospital' });
  buildMonolith({ id: 'medcenter', url: '../assets/medcenter.png', pos: [-2.8, 0, -100], rotY: 0.12, w: 9.2, h: 5.2, elev: 6.0, style: 'medcenter' });
  buildMonolith({ id: 'compound', url: '../assets/compound.png', pos: [3.2, 0, -134], rotY: -0.14, rotX: -0.22, w: 9.4, h: 5.25, elev: 6.1, style: 'compound' });
  buildMonolith({ id: 'studio', url: '../assets/studio.png', pos: [0, 0, -168], rotY: 0, w: 9.4, h: 5.25, elev: 6.0, style: 'standard' });

  /* Spaced 6-Stop Camera Flight Spline */
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 5.2, 16),
    new THREE.Vector3(1.6, 5.8, -13.5),
    new THREE.Vector3(-1.4, 5.7, -47.5),
    new THREE.Vector3(1.4, 5.8, -81.5),
    new THREE.Vector3(-1.2, 9.4, -113),
    new THREE.Vector3(0, 5.9, -149.5),
  ]);
  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 6.4, -22),
    new THREE.Vector3(-2.4, 5.2, -32),
    new THREE.Vector3(3.2, 5.0, -66),
    new THREE.Vector3(-2.8, 5.0, -100),
    new THREE.Vector3(3.2, 5.1, -134),
    new THREE.Vector3(0, 5.0, -168),
  ]);

  let targetScrollT = 0;
  let smoothScrollT = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPX = 0;
  let smoothPY = 0;
  let dragOrbitYaw = 0;
  let smoothDragYaw = 0;
  let introOffsetZ = REDUCED_MOTION ? 0 : 9.5;
  let targetTheme = THEMES.night;
  let sunMix = 0; // 0 = Night/Moon high, 1 = Day/Sun high
  let xrayMix = 0;

  function updateAdaptiveFov() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.72 ? 68 : aspect < 1.0 ? 58 : 44;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  updateAdaptiveFov();
  window.addEventListener('resize', updateAdaptiveFov);

  /* Mouse Parallax + Hover Raycasting + Touch Horizontal Orbit */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let isDragging = false;
  let downX = 0;
  let downY = 0;
  let lastX = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
  });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        dragOrbitYaw = THREE.MathUtils.clamp(dragOrbitYaw + dx * 0.012, -3.2, 3.2);
      }
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;

      ndc.x = pointerX;
      ndc.y = -pointerY;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const hitEntry = hits[0]?.object?.userData?.entry || null;
      monolithEntries.forEach((m) => {
        m.hovered = m === hitEntry;
      });
      canvas.style.cursor = hitEntry ? 'pointer' : isDragging ? 'grabbing' : 'grab';
    },
    { passive: true }
  );

  window.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (isDragging && moved < 9 && e.target === canvas) {
      ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
      ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits[0]?.object?.userData?.projectId) {
        openSpecSheet(hits[0].object.userData.projectId);
      }
    }
    isDragging = false;
  });
  window.addEventListener('pointercancel', () => {
    isDragging = false;
  });

  function readScrollT() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScrollT = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

    const stopIdx = Math.min(5, Math.max(0, Math.round(targetScrollT * 5)));
    if (stopIdx !== state.activeStop) {
      state.activeStop = stopIdx;
      syncHudStop(stopIdx);
    }
    const dockFill = document.getElementById('dock-progress-fill');
    if (dockFill) dockFill.style.transform = `scaleX(${targetScrollT.toFixed(4)})`;
    const telFill = document.getElementById('telemetry-fill');
    if (telFill) telFill.style.transform = `scaleY(${Math.max(0.08, targetScrollT).toFixed(4)})`;
  }
  window.addEventListener('scroll', readScrollT, { passive: true });
  readScrollT();

  applyTheme3D = (themeName) => {
    const th = THEMES[themeName];
    if (!th) return;
    targetTheme = th;
    floorMat.map = gridTex[themeName];
    floorMat.needsUpdate = true;

    glassMat.map = themeName === 'day' ? bMaps.dayMap : bMaps.nightMap;
    glassMat.needsUpdate = true;

    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', th.meta);
  };

  const posTmp = new THREE.Vector3();
  const lookTmp = new THREE.Vector3();
  const moonDir = new THREE.Vector3();
  const sunDir = new THREE.Vector3();
  let lastNow = performance.now();

  function render(now) {
    requestAnimationFrame(render);
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;

    const dampCam = REDUCED_MOTION ? 1 : 1 - Math.exp(-8.5 * dt);
    const dampTheme = REDUCED_MOTION ? 1 : 1 - Math.exp(-5.0 * dt);
    const dampXray = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.0 * dt);

    introOffsetZ *= REDUCED_MOTION ? 0 : Math.exp(-2.6 * dt);
    if (!isDragging) dragOrbitYaw *= Math.exp(-2.2 * dt);

    smoothScrollT += (targetScrollT - smoothScrollT) * dampCam;
    smoothPX += (pointerX - smoothPX) * dampCam;
    smoothPY += (pointerY - smoothPY) * dampCam;
    smoothDragYaw += (dragOrbitYaw - smoothDragYaw) * dampCam;

    camCurve.getPointAt(smoothScrollT, posTmp);
    lookCurve.getPointAt(smoothScrollT, lookTmp);

    const driftX = REDUCED_MOTION ? 0 : Math.sin(now * 0.00042) * 0.25;
    const driftY = REDUCED_MOTION ? 0 : Math.cos(now * 0.00032) * 0.14;

    camera.position.set(
      posTmp.x + smoothPX * 1.3 + smoothDragYaw + driftX,
      posTmp.y - smoothPY * 0.5 + driftY,
      posTmp.z + introOffsetZ
    );
    camera.lookAt(lookTmp);

    // Keep sky dome & celestial bodies centered relative to camera
    skyDome.position.copy(camera.position);
    celestialGroup.position.copy(camera.position);

    // Smooth Sun <-> Moon orbital arc across sky
    sunMix += (targetTheme.sunTarget - sunMix) * dampTheme;
    const moonY = THREE.MathUtils.lerp(72, -32, sunMix);
    const moonX = THREE.MathUtils.lerp(-42, -95, sunMix);
    moonGroup.position.set(moonX, moonY, -195);
    moonGroup.visible = sunMix < 0.85;
    moonHalo.material.opacity = 1 - sunMix;

    const sunY = THREE.MathUtils.lerp(-36, 78, sunMix);
    const sunX = THREE.MathUtils.lerp(95, 48, sunMix);
    sunGroup.position.set(sunX, sunY, -195);
    sunGroup.visible = sunMix > 0.08;
    sunCore.material.opacity = sunMix;
    sunInnerGlow.material.opacity = sunMix;
    sunOuterGlow.material.opacity = sunMix;

    // Sync sky dome glow direction & key light with active celestial body
    moonDir.set(moonX, Math.max(4, moonY), -195).normalize();
    sunDir.set(sunX, Math.max(4, sunY), -195).normalize();
    skyUniforms.uGlowDir.value.lerpVectors(moonDir, sunDir, sunMix).normalize();
    keyLight.position.copy(skyUniforms.uGlowDir.value).multiplyScalar(140);

    // Subtle alive motion
    if (!REDUCED_MOTION) {
      outerRing.rotation.z = now * 0.00014;
      innerRing.rotation.z = -now * 0.00022;
      portalGroup.rotation.y = Math.sin(now * 0.0002) * 0.12;
      motes.position.y = Math.sin(now * 0.00028) * 0.55;
      moonMesh.rotation.y = now * 0.00004;
      const pulse = 0.55 + 0.45 * Math.sin(now * 0.0038);
      beaconMat.color.setRGB(1.0 * pulse, 0.22 * pulse, 0.22 * pulse);
    }

    // Hover nudge on 3D monoliths
    monolithEntries.forEach((m) => {
      const targetZ = m.hovered ? m.baseZ + 0.65 : m.baseZ;
      m.root.position.z += (targetZ - m.root.position.z) * dampCam;
    });

    // Smooth atmosphere interpolation
    scene.background.lerp(targetTheme.bg, dampTheme);
    scene.fog.color.lerp(targetTheme.fog, dampTheme);
    scene.fog.density += (targetTheme.fogDensity - scene.fog.density) * dampTheme;
    skyUniforms.uZenith.value.lerp(targetTheme.skyZenith, dampTheme);
    skyUniforms.uMid.value.lerp(targetTheme.skyMid, dampTheme);
    skyUniforms.uHorizon.value.lerp(targetTheme.skyHorizon, dampTheme);
    skyUniforms.uGlowColor.value.lerp(targetTheme.skyGlow, dampTheme);
    skyUniforms.uGlowStrength.value += (targetTheme.skyGlowStrength - skyUniforms.uGlowStrength.value) * dampTheme;
    starMat.opacity += (targetTheme.starsOpacity - starMat.opacity) * dampTheme;

    glassMat.color.lerp(targetTheme.towerTint, dampTheme);
    glassMat.emissiveIntensity += (targetTheme.emissiveInt - glassMat.emissiveIntensity) * dampTheme;
    glassMat.wireframe = targetTheme.wireOnly;
    podiumMat.color.lerp(targetTheme.podium, dampTheme);
    podiumMat.wireframe = targetTheme.wireOnly;
    trimMat.color.lerp(targetTheme.trim, dampTheme);
    bEdgeMat.color.lerp(targetTheme.accent, dampTheme);
    bEdgeMat.opacity += ((targetTheme.wireOnly ? 0.55 : 0.12) - bEdgeMat.opacity) * dampTheme;
    floorMat.roughness += (targetTheme.floorRough - floorMat.roughness) * dampTheme;

    monolithFrameMat.color.lerp(targetTheme.frame, dampTheme);
    accentMat.color.lerp(targetTheme.accent, dampTheme);
    accentLineMat.color.lerp(targetTheme.accent, dampTheme);
    monolithEdgeMat.color.lerp(targetTheme.accent, dampTheme);
    moteMat.color.lerp(targetTheme.mote, dampTheme);
    hemi.color.lerp(targetTheme.hemiSky, dampTheme);
    hemi.groundColor.lerp(targetTheme.hemiGround, dampTheme);
    keyLight.color.lerp(targetTheme.key, dampTheme);
    keyLight.intensity += (targetTheme.keyInt - keyLight.intensity) * dampTheme;
    rimLight.color.lerp(targetTheme.rim, dampTheme);
    rimLight.intensity += (targetTheme.rimInt - rimLight.intensity) * dampTheme;

    beaconMeshes.forEach((b) => {
      b.visible = !targetTheme.wireOnly;
    });

    // Smooth X-Ray Core crossfade
    const targetXray = state.xray ? 1 : 0;
    xrayMix += (targetXray - xrayMix) * dampXray;
    if (towerXrayOverlayMat) towerXrayOverlayMat.opacity = xrayMix;
    xrayCageMat.opacity = xrayMix * 0.92;
    if (towerXrayCage) towerXrayCage.visible = xrayMix > 0.02;

    renderer.render(scene, camera);
  }

  requestAnimationFrame(render);
}

/* ---------- HUD Sync ---------- */
const hudCards = Array.from(document.querySelectorAll('.hud-card'));
const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));

function syncHudStop(idx) {
  hudCards.forEach((card, i) => {
    const active = i === idx;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-hidden', String(!active));
    if (active) card.removeAttribute('inert');
    else card.setAttribute('inert', '');
  });
  dockBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));

  const elev = document.getElementById('telemetry-elev');
  const stopEl = document.getElementById('telemetry-stop');
  if (elev) elev.textContent = STOP_ELEVATIONS[idx] || '+0.0m';
  if (stopEl) stopEl.textContent = `0${idx + 1} / 06`;

  const fallbackBg = document.getElementById('fallback-bg');
  if (fallbackBg) {
    const imgs = [
      '../assets/skyscraper.png',
      '../assets/skyscraper.png',
      '../assets/hospital.png',
      '../assets/medcenter.png',
      '../assets/compound.png',
      '../assets/studio.png',
    ];
    fallbackBg.src = imgs[idx] || imgs[0];
  }
}

document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const idx = Number(el.dataset.jump);
    if (!Number.isNaN(idx)) {
      e.preventDefault();
      jumpToStop(idx);
    }
  });
});

/* Atmosphere Switcher */
const modeBtn = document.getElementById('mode-cycle-btn');
const modeLabel = document.getElementById('mode-label');
modeBtn?.addEventListener('click', () => {
  const next = THEME_ORDER[(THEME_ORDER.indexOf(state.theme) + 1) % THEME_ORDER.length];
  state.theme = next;
  document.documentElement.setAttribute('data-theme', next);
  if (modeLabel) modeLabel.textContent = THEME_LABELS[next];
  applyTheme3D(next);
});

/* Tower X-Ray Core Toggle */
const xrayBtn = document.getElementById('xray-toggle-btn');
const xrayLabel = document.getElementById('xray-label');
xrayBtn?.addEventListener('click', () => {
  state.xray = !state.xray;
  xrayBtn.setAttribute('aria-pressed', String(state.xray));
  if (xrayLabel) xrayLabel.textContent = state.xray ? 'Finished facade' : 'X-Ray core';
});

/* ---------- Spring Bottom Sheets / Dialogs ---------- */
const backdrop = document.getElementById('sheet-backdrop');
const specSheet = document.getElementById('spec-sheet');
const practiceSheet = document.getElementById('practice-sheet');
const creatorSheet = document.getElementById('creator-sheet');
let openSheetEl = null;

function populateSpecSheet(id) {
  const p = PROJECTS[id];
  if (!p) return;
  state.specId = id;
  document.getElementById('spec-title').textContent = p.title;
  const img = document.getElementById('spec-img');
  img.hidden = false;
  img.src = id === 'tower' && state.xray ? p.altImage : p.image;
  img.alt = p.alt;
  document.getElementById('spec-summary').textContent = p.summary;
  document.getElementById('spec-challenge').textContent = p.challenge;
  document.getElementById('spec-codes').textContent = p.codes;
  document.getElementById('spec-grid').innerHTML = p.metrics
    .map((m) => `<div><dt>${m.label}</dt><dd class="mono-num">${m.value}</dd></div>`)
    .join('');
}

function openSheet(el) {
  if (!el || !backdrop) return;
  if (openSheetEl && openSheetEl !== el) {
    openSheetEl.classList.remove('is-open');
    openSheetEl.hidden = true;
  }
  state.lastFocused = document.activeElement;
  backdrop.hidden = false;
  el.hidden = false;
  void el.offsetWidth;
  backdrop.classList.add('is-open');
  el.classList.add('is-open');
  openSheetEl = el;
  document.body.style.overflow = 'hidden';
  el.querySelector('.sheet-close')?.focus();
}

function closeSheets() {
  if (!openSheetEl || !backdrop) return;
  const closing = openSheetEl;
  openSheetEl = null;
  closing.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  document.body.style.overflow = '';
  const finish = () => {
    closing.hidden = true;
    if (!openSheetEl) backdrop.hidden = true;
  };
  if (REDUCED_MOTION) finish();
  else window.setTimeout(finish, 320);
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

function openSpecSheet(id) {
  populateSpecSheet(id);
  openSheet(specSheet);
}

document.querySelectorAll('[data-open-spec]').forEach((b) => {
  b.addEventListener('click', () => openSpecSheet(b.dataset.openSpec));
});
document.querySelectorAll('[data-open-practice]').forEach((b) => {
  b.addEventListener('click', () => openSheet(practiceSheet));
});
document.querySelectorAll('[data-open-creator]').forEach((b) => {
  b.addEventListener('click', () => openSheet(creatorSheet));
});
document.querySelectorAll('[data-close-sheet]').forEach((b) => {
  b.addEventListener('click', closeSheets);
});
backdrop?.addEventListener('click', closeSheets);

document.getElementById('spec-prev')?.addEventListener('click', () => {
  const i = PROJECT_ORDER.indexOf(state.specId);
  populateSpecSheet(PROJECT_ORDER[(i - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length]);
});
document.getElementById('spec-next')?.addEventListener('click', () => {
  const i = PROJECT_ORDER.indexOf(state.specId);
  populateSpecSheet(PROJECT_ORDER[(i + 1) % PROJECT_ORDER.length]);
});
document.getElementById('spec-fly-btn')?.addEventListener('click', () => {
  const stop = PROJECTS[state.specId]?.stop ?? 1;
  closeSheets();
  jumpToStop(stop);
});

window.addEventListener('keydown', (e) => {
  if (!openSheetEl) return;
  if (e.key === 'Escape') closeSheets();
  else if (openSheetEl === specSheet && e.key === 'ArrowRight') {
    const i = PROJECT_ORDER.indexOf(state.specId);
    populateSpecSheet(PROJECT_ORDER[(i + 1) % PROJECT_ORDER.length]);
  } else if (openSheetEl === specSheet && e.key === 'ArrowLeft') {
    const i = PROJECT_ORDER.indexOf(state.specId);
    populateSpecSheet(PROJECT_ORDER[(i - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length]);
  }
});

/* ---------- Clipboard Actions ---------- */
async function copyText(text, el, msg) {
  try {
    await navigator.clipboard.writeText(text);
    if (el) el.textContent = msg;
  } catch {
    if (el) el.textContent = text;
  }
}

document.getElementById('copy-email-btn')?.addEventListener('click', () => {
  copyText(INQUIRY_EMAIL, document.getElementById('hud-feedback'), `Copied: ${INQUIRY_EMAIL}`);
  const lbl = document.getElementById('copy-email-label');
  if (lbl) {
    lbl.textContent = 'Email copied';
    window.setTimeout(() => { lbl.textContent = 'Copy email'; }, 2200);
  }
});

document.getElementById('copy-github-btn')?.addEventListener('click', () => {
  copyText(GITHUB_URL, document.getElementById('creator-feedback'), `Copied: ${GITHUB_URL}`);
});

/* ---------- Boot ---------- */
syncHudStop(0);
initSpatialWorld();
