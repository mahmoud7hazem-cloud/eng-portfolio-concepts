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
    bg: new THREE.Color(0x070a0f),
    fog: new THREE.Color(0x070a0f),
    fogDensity: 0.0082,
    accent: new THREE.Color(0xd9b878),
    frame: new THREE.Color(0x232934),
    towerTint: new THREE.Color(0xffffff),
    mote: new THREE.Color(0xd9b878),
    hemiSky: new THREE.Color(0x8faed8),
    hemiGround: new THREE.Color(0x161b24),
    key: new THREE.Color(0xfff1d6),
    keyInt: 1.9,
    rim: new THREE.Color(0x5da9e9),
    rimInt: 1.1,
    emissiveInt: 0.65,
    wireOnly: false,
    meta: '#070A0F',
  },
  day: {
    bg: new THREE.Color(0xe6ebf0),
    fog: new THREE.Color(0xe6ebf0),
    fogDensity: 0.0068,
    accent: new THREE.Color(0x1a4d7c),
    frame: new THREE.Color(0xc5cdd6),
    towerTint: new THREE.Color(0xffffff),
    mote: new THREE.Color(0x1a4d7c),
    hemiSky: new THREE.Color(0xffffff),
    hemiGround: new THREE.Color(0xc9d1d9),
    key: new THREE.Color(0xffffff),
    keyInt: 2.1,
    rim: new THREE.Color(0x9bc0e2),
    rimInt: 0.95,
    emissiveInt: 0.0,
    wireOnly: false,
    meta: '#E8ECF1',
  },
  wire: {
    bg: new THREE.Color(0x061526),
    fog: new THREE.Color(0x061526),
    fogDensity: 0.0085,
    accent: new THREE.Color(0x58c4f6),
    frame: new THREE.Color(0x113054),
    towerTint: new THREE.Color(0x143c69),
    mote: new THREE.Color(0x58c4f6),
    hemiSky: new THREE.Color(0x58c4f6),
    hemiGround: new THREE.Color(0x051120),
    key: new THREE.Color(0xa6e3ff),
    keyInt: 1.4,
    rim: new THREE.Color(0x58c4f6),
    rimInt: 1.5,
    emissiveInt: 0.08,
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
let toggleXray3D = () => {};

function jumpToStop(idx) {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (Math.max(0, Math.min(5, idx)) / 5) * maxScroll;
  window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}

/* ---------- High-Res Curtain-Wall Skyscraper Textures (512×1024) ---------- */
function createCurtainWallTexture(mode) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d');

  if (mode === 'day') {
    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#c8d6e5');
    grad.addColorStop(0.55, '#a8bccc');
    grad.addColorStop(1, '#dce3ea');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle sunlit glass reflection bands
    for (let y = 0; y < c.height; y += 32) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fillRect(0, y, c.width, 4);
      ctx.fillStyle = y % 96 === 0 ? 'rgba(255, 255, 255, 0.22)' : 'rgba(26, 56, 86, 0.08)';
      ctx.fillRect(0, y + 4, c.width, 28);
    }
    // Vertical architectural mullions
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    for (let x = 0; x < c.width; x += 32) {
      ctx.fillRect(x, 0, 2, c.height);
    }
  } else {
    // Sleek dark architectural glass curtain wall with thin glowing horizontal floor bands
    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#101824');
    grad.addColorStop(1, '#080c13');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    for (let y = 0; y < c.height; y += 28) {
      // Crisp floor spandrel
      ctx.fillStyle = 'rgba(217, 184, 120, 0.14)';
      ctx.fillRect(0, y, c.width, 2);
      // Sparse wide interior ribbon lighting per floor
      const rowLit = Math.random();
      if (rowLit > 0.36) {
        const startX = Math.floor(Math.random() * 6) * 48;
        const spanW = (2 + Math.floor(Math.random() * 5)) * 48;
        const warm = Math.random() > 0.22;
        ctx.fillStyle = warm ? 'rgba(217, 184, 120, 0.42)' : 'rgba(138, 192, 236, 0.28)';
        ctx.fillRect(startX, y + 8, spanW, 5);
      }
      if (rowLit > 0.72) {
        ctx.fillStyle = 'rgba(217, 184, 120, 0.24)';
        ctx.fillRect(24, y + 17, c.width - 48, 2);
      }
    }
    // Delicate vertical mullions
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let x = 0; x < c.width; x += 48) {
      ctx.fillRect(x, 0, 1.5, c.height);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/* ---------- Procedural Architectural Plaza Grid Texture ---------- */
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
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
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

/* ---------- Floating Registration Bracket Corners (3D Parallax Glass Plate) ---------- */
function createCornerBrackets(w, h, len = 0.95) {
  const hw = w / 2;
  const hh = h / 2;
  const pts = [
    // TL
    -hw, hh, 0, -hw + len, hh, 0,
    -hw, hh, 0, -hw, hh - len, 0,
    // TR
    hw, hh, 0, hw - len, hh, 0,
    hw, hh, 0, hw, hh - len, 0,
    // BL
    -hw, -hh, 0, -hw + len, -hh, 0,
    -hw, -hh, 0, -hw, -hh + len, 0,
    // BR
    hw, -hh, 0, hw - len, -hh, 0,
    hw, -hh, 0, hw, -hh + len, 0,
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

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 320);

  /* Lighting */
  const hemi = new THREE.HemisphereLight(initialTheme.hemiSky, initialTheme.hemiGround, 0.95);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(initialTheme.key, initialTheme.keyInt);
  keyLight.position.set(22, 34, 20);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(initialTheme.rim, initialTheme.rimInt);
  rimLight.position.set(-24, 16, -24);
  scene.add(rimLight);

  /* Architectural Plaza Floor */
  const gridTex = {
    night: createGridTexture('rgba(217,184,120,0.24)', 'rgba(130,152,185,0.09)', '#090d14'),
    day: createGridTexture('rgba(26,77,124,0.18)', 'rgba(110,128,148,0.14)', '#e1e6ec'),
    wire: createGridTexture('rgba(88,196,246,0.38)', 'rgba(38,98,158,0.2)', '#06182c'),
  };
  const floorMat = new THREE.MeshStandardMaterial({
    map: gridTex.night,
    roughness: 0.44,
    metalness: 0.28,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  /* Sleek Glass Curtain-Wall Cityscape Skyline */
  const facadeTex = {
    night: createCurtainWallTexture('night'),
    day: createCurtainWallTexture('day'),
  };
  const cityMat = new THREE.MeshStandardMaterial({
    color: initialTheme.towerTint.clone(),
    map: facadeTex.night,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: facadeTex.night,
    emissiveIntensity: initialTheme.emissiveInt,
    roughness: 0.28,
    metalness: 0.55,
  });
  const cityEdgeMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.14,
  });

  const cityCoords = [
    [-25, -10, 5.4, 28, 5.4], [-31, -34, 7.2, 38, 7.2], [-24, -58, 5.8, 30, 5.8],
    [-32, -84, 7.8, 44, 7.8], [-25, -110, 6.2, 32, 6.2], [-33, -138, 8.2, 36, 8.2],
    [-26, -162, 6.8, 28, 6.8], [-34, -184, 8.5, 24, 8.5],
    [25, -8, 5.6, 30, 5.6], [30, -32, 7.0, 40, 7.0], [24, -56, 5.6, 26, 5.6],
    [32, -82, 7.6, 38, 7.6], [25, -108, 6.2, 34, 6.2], [33, -136, 8.2, 32, 8.2],
    [26, -160, 6.6, 30, 6.6], [34, -182, 8.4, 26, 8.4],
    [-46, -44, 8, 26, 8], [-46, -104, 8.5, 34, 8.5], [-46, -158, 8, 28, 8],
    [46, -44, 8, 28, 8], [46, -104, 8.5, 32, 8.5], [46, -158, 8, 26, 8],
    [-14, -196, 8, 40, 8], [14, -196, 8, 46, 8],
    [-20, 14, 5.5, 20, 5.5], [20, 14, 5.8, 22, 5.8],
  ];
  const towerGeo = new THREE.BoxGeometry(1, 1, 1);
  const cityMesh = new THREE.InstancedMesh(towerGeo, cityMat, cityCoords.length);
  const dummy = new THREE.Object3D();
  cityCoords.forEach(([x, z, w, h, d], i) => {
    dummy.position.set(x, h / 2, z);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    cityMesh.setMatrixAt(i, dummy.matrix);
  });
  cityMesh.instanceMatrix.needsUpdate = true;
  scene.add(cityMesh);

  // Subtle architectural outline ribs on skyline foreground
  const cityEdges = new THREE.Group();
  cityCoords.slice(0, 14).forEach(([x, z, w, h, d]) => {
    const lines = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.14, h + 0.14, d + 0.14)),
      cityEdgeMat
    );
    lines.position.set(x, h / 2, z);
    cityEdges.add(lines);
  });
  scene.add(cityEdges);

  /* Dual Counter-Rotating Arrival Portal Rings + Distant Spire */
  const accentMat = new THREE.MeshBasicMaterial({ color: initialTheme.accent.clone() });
  const accentLineMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.55,
  });

  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 7.2, -3.5);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(6.1, 0.048, 16, 96), accentMat);
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.15, 0.028, 12, 96),
    new THREE.MeshBasicMaterial({ color: initialTheme.accent.clone(), transparent: true, opacity: 0.45 })
  );
  portalGroup.add(outerRing, innerRing);
  scene.add(portalGroup);

  /* Distant Hero Landmark Spire anchoring the horizon */
  const spireFrameMat = new THREE.MeshStandardMaterial({
    color: initialTheme.frame.clone(),
    roughness: 0.3,
    metalness: 0.65,
  });
  const spire = new THREE.Group();
  spire.position.set(0, 0, -196);
  const spireShaft = new THREE.Mesh(new THREE.BoxGeometry(6.5, 48, 6.5), spireFrameMat);
  spireShaft.position.y = 24;
  const spireTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 16, 4.2), spireFrameMat);
  spireTop.position.y = 56;
  const spireNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.3, 14, 12), accentMat);
  spireNeedle.position.y = 71;
  spire.add(spireShaft, spireTop, spireNeedle);
  const spireWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(6.8, 48.2, 6.8)),
    accentLineMat
  );
  spireWire.position.y = 24;
  spire.add(spireWire);
  scene.add(spire);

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
  const moteCount = 130;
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
    opacity: 0.48,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  /* Sculptural Floating 3D Architectural Exhibition Monoliths (ZERO Stick Legs!) */
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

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

  function buildMonolith({ id, url, pos, rotY = 0, rotX = 0, w = 10.6, h = 6.0, elev = 6.0, style = 'standard' }) {
    const root = new THREE.Group();
    root.position.set(pos[0], elev, pos[2]);
    root.rotation.set(rotX, rotY, 0);

    // Thin brushed-metal housing
    const housing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.42, h + 0.42, 0.36), monolithFrameMat);
    housing.userData.projectId = id;
    root.add(housing);

    // Crisp backlit photograph face
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: loadTex(url) })
    );
    screen.position.z = 0.2;
    screen.userData.projectId = id;
    root.add(screen);

    // Floating front L-bracket registration plane (real 3D parallax offset)
    const brackets = new THREE.LineSegments(
      createCornerBrackets(w + 0.95, h + 0.95, 0.85),
      monolithEdgeMat
    );
    brackets.position.z = 0.56;
    root.add(brackets);

    // Housing accent outline
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.44)),
      monolithEdgeMat
    );
    root.add(outline);

    // Bespoke architectural surround (no clumsy stick legs!)
    if (style === 'tower') {
      // Smooth crossfade X-Ray construction layer hovering directly over photo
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
      // Subtle vertical colonnade fins floating behind the wings
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.11, h + 1.15, 0.6), monolithFrameMat);
        fin.position.set(i * (w / 6.3), 0, -0.35);
        root.add(fin);
      }
    } else if (style === 'medcenter') {
      // Clean cantilevered architectural L-canopy framing the top & right edge
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(w + 1.9, 0.16, 0.7), monolithFrameMat);
      topBar.position.set(0.55, h / 2 + 0.55, 0.08);
      const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, h + 0.85, 0.7), monolithFrameMat);
      sideBar.position.set(w / 2 + 1.4, 0.15, 0.08);
      root.add(topBar, sideBar);
    } else if (style === 'compound') {
      // Elevated masterplan contour frame below floating aerial sheet
      const contour1 = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 2.4, 0.06, h + 2.2)),
        monolithEdgeMat
      );
      contour1.rotation.x = Math.PI / 2;
      contour1.position.z = -1.0;
      root.add(contour1);
      const contour2 = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 4.0, 0.06, h + 3.6)),
        accentLineMat
      );
      contour2.rotation.x = Math.PI / 2;
      contour2.position.z = -1.9;
      root.add(contour2);
    }

    // Delicate vertical luminous plumb-line tether down to concentric ground beacon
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

  buildMonolith({
    id: 'tower',
    url: '../assets/skyscraper.png',
    pos: [-2.4, 0, -32],
    rotY: 0.12,
    w: 9.0,
    h: 5.55,
    elev: 6.2,
    style: 'tower',
  });

  buildMonolith({
    id: 'hospital',
    url: '../assets/hospital.png',
    pos: [3.2, 0, -66],
    rotY: -0.12,
    w: 9.2,
    h: 5.2,
    elev: 6.0,
    style: 'hospital',
  });

  buildMonolith({
    id: 'medcenter',
    url: '../assets/medcenter.png',
    pos: [-2.8, 0, -100],
    rotY: 0.12,
    w: 9.2,
    h: 5.2,
    elev: 6.0,
    style: 'medcenter',
  });

  buildMonolith({
    id: 'compound',
    url: '../assets/compound.png',
    pos: [3.2, 0, -134],
    rotY: -0.14,
    rotX: -0.22,
    w: 9.4,
    h: 5.25,
    elev: 6.1,
    style: 'compound',
  });

  buildMonolith({
    id: 'studio',
    url: '../assets/studio.png',
    pos: [0, 0, -168],
    rotY: 0,
    w: 9.4,
    h: 5.25,
    elev: 6.0,
    style: 'standard',
  });

  /* Spaced 6-Stop Camera Flight Spline (16-unit clear buffer behind every camera!) */
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 5.2, 16),       // 0: Arrival hero through dual portal
    new THREE.Vector3(1.6, 5.8, -13.5),  // 1: Meridian Horizon Tower
    new THREE.Vector3(-1.4, 5.7, -47.5), // 2: Al-Noor Regional Medical City
    new THREE.Vector3(1.4, 5.8, -81.5),  // 3: Apex Diagnostics & Surgical
    new THREE.Vector3(-1.2, 9.4, -113),  // 4: Palm Crest Masterplan aerial
    new THREE.Vector3(0, 5.9, -149.5),   // 5: Studio observatory
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 6.4, -22),      // 0: Center dual portal & glowing corridor
    new THREE.Vector3(-2.4, 5.2, -32),   // 1: Tower dead-center
    new THREE.Vector3(3.2, 5.0, -66),    // 2: Hospital dead-center
    new THREE.Vector3(-2.8, 5.0, -100),  // 3: Med Center dead-center
    new THREE.Vector3(3.2, 5.1, -134),   // 4: Compound dead-center
    new THREE.Vector3(0, 5.0, -168),     // 5: Studio dead-center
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

  window.addEventListener('pointermove', (e) => {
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
  }, { passive: true });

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

  /* Scroll Progress Sync */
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

    const cityMap = themeName === 'day' ? facadeTex.day : facadeTex.night;
    cityMat.map = cityMap;
    cityMat.emissiveMap = facadeTex.night;
    cityMat.needsUpdate = true;

    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', th.meta);
  };

  toggleXray3D = () => {};

  const posTmp = new THREE.Vector3();
  const lookTmp = new THREE.Vector3();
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

    /* Alive motion */
    if (!REDUCED_MOTION) {
      outerRing.rotation.z = now * 0.00014;
      innerRing.rotation.z = -now * 0.00022;
      portalGroup.rotation.y = Math.sin(now * 0.0002) * 0.12;
      motes.position.y = Math.sin(now * 0.00028) * 0.55;
    }

    /* Hover spring nudge on 3D monoliths */
    monolithEntries.forEach((m) => {
      const targetZ = m.hovered ? m.baseZ + 0.65 : m.baseZ;
      m.root.position.z += (targetZ - m.root.position.z) * dampCam;
    });

    /* Smooth atmosphere cross-interpolation */
    scene.background.lerp(targetTheme.bg, dampTheme);
    scene.fog.color.lerp(targetTheme.fog, dampTheme);
    scene.fog.density += (targetTheme.fogDensity - scene.fog.density) * dampTheme;
    cityMat.color.lerp(targetTheme.towerTint, dampTheme);
    cityMat.emissiveIntensity += (targetTheme.emissiveInt - cityMat.emissiveIntensity) * dampTheme;
    cityMat.wireframe = targetTheme.wireOnly;
    monolithFrameMat.color.lerp(targetTheme.frame, dampTheme);
    spireFrameMat.color.lerp(targetTheme.frame, dampTheme);
    accentMat.color.lerp(targetTheme.accent, dampTheme);
    accentLineMat.color.lerp(targetTheme.accent, dampTheme);
    monolithEdgeMat.color.lerp(targetTheme.accent, dampTheme);
    cityEdgeMat.color.lerp(targetTheme.accent, dampTheme);
    moteMat.color.lerp(targetTheme.mote, dampTheme);
    hemi.color.lerp(targetTheme.hemiSky, dampTheme);
    hemi.groundColor.lerp(targetTheme.hemiGround, dampTheme);
    keyLight.color.lerp(targetTheme.key, dampTheme);
    keyLight.intensity += (targetTheme.keyInt - keyLight.intensity) * dampTheme;
    rimLight.color.lerp(targetTheme.rim, dampTheme);
    rimLight.intensity += (targetTheme.rimInt - rimLight.intensity) * dampTheme;
    cityEdgeMat.opacity += ((targetTheme.wireOnly ? 0.5 : 0.14) - cityEdgeMat.opacity) * dampTheme;

    /* Smooth X-Ray Core crossfade */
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
  toggleXray3D(state.xray);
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
