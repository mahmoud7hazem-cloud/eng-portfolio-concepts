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
    bg: new THREE.Color(0x080b10),
    fog: new THREE.Color(0x080b10),
    fogDensity: 0.017,
    floor: new THREE.Color(0x0b0f16),
    gridMajor: new THREE.Color(0xd9b878),
    gridMinor: new THREE.Color(0x283244),
    accent: new THREE.Color(0xd9b878),
    frame: new THREE.Color(0x252c36),
    tower: new THREE.Color(0x111722),
    mote: new THREE.Color(0xd9b878),
    hemiSky: new THREE.Color(0x9cb8df),
    hemiGround: new THREE.Color(0x1a1f28),
    key: new THREE.Color(0xfff1d6),
    keyInt: 1.9,
    rim: new THREE.Color(0x5da9e9),
    rimInt: 1.0,
    wireOnly: false,
    meta: '#080B10',
  },
  day: {
    bg: new THREE.Color(0xeaecef),
    fog: new THREE.Color(0xeaecef),
    fogDensity: 0.013,
    floor: new THREE.Color(0xe1e5ea),
    gridMajor: new THREE.Color(0x1a4d7c),
    gridMinor: new THREE.Color(0xc5cdd6),
    accent: new THREE.Color(0x1a4d7c),
    frame: new THREE.Color(0xcdd3da),
    tower: new THREE.Color(0xd6dbe2),
    mote: new THREE.Color(0x1a4d7c),
    hemiSky: new THREE.Color(0xffffff),
    hemiGround: new THREE.Color(0xcad1d8),
    key: new THREE.Color(0xffffff),
    keyInt: 2.1,
    rim: new THREE.Color(0x9bbfe0),
    rimInt: 0.9,
    wireOnly: false,
    meta: '#EAECEF',
  },
  wire: {
    bg: new THREE.Color(0x071629),
    fog: new THREE.Color(0x071629),
    fogDensity: 0.016,
    floor: new THREE.Color(0x081a30),
    gridMajor: new THREE.Color(0x58c4f6),
    gridMinor: new THREE.Color(0x183c63),
    accent: new THREE.Color(0x58c4f6),
    frame: new THREE.Color(0x123257),
    tower: new THREE.Color(0x0c2440),
    mote: new THREE.Color(0x58c4f6),
    hemiSky: new THREE.Color(0x58c4f6),
    hemiGround: new THREE.Color(0x051120),
    key: new THREE.Color(0x9fe1ff),
    keyInt: 1.5,
    rim: new THREE.Color(0x58c4f6),
    rimInt: 1.4,
    wireOnly: true,
    meta: '#071629',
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
let scrollToStop = (idx) => {
  const el = document.querySelector(`[data-stop="${idx}"]`);
  el?.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
};

/* ---------- Procedural High-Craft Skyscraper Facade Texture ---------- */
function createFacadeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0e141f';
  ctx.fillRect(0, 0, c.width, c.height);

  for (let y = 10; y < c.height - 6; y += 12) {
    for (let x = 6; x < c.width - 6; x += 14) {
      const lit = Math.random() > 0.62;
      if (lit) {
        const warm = Math.random() > 0.28;
        ctx.fillStyle = warm ? 'rgba(217, 184, 120, 0.72)' : 'rgba(148, 198, 240, 0.45)';
        ctx.fillRect(x, y, 8, 5);
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fillRect(x, y, 8, 5);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/* ---------- Procedural Architectural Grid Floor Texture ---------- */
function createGridCanvas(majorHex, minorHex, bgHex) {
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
  tex.repeat.set(32, 32);
  return tex;
}

/* ---------- Full-Viewport Three.js Spatial World ---------- */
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

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 220);

  /* Lighting */
  const hemi = new THREE.HemisphereLight(initialTheme.hemiSky, initialTheme.hemiGround, 0.9);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(initialTheme.key, initialTheme.keyInt);
  keyLight.position.set(18, 28, 22);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(initialTheme.rim, initialTheme.rimInt);
  rimLight.position.set(-20, 14, -18);
  scene.add(rimLight);

  /* Vast Architectural Plaza Floor + Procedural Grid Textures */
  const gridTextures = {
    night: createGridCanvas('rgba(217,184,120,0.28)', 'rgba(130,152,185,0.12)', '#0a0e15'),
    day: createGridCanvas('rgba(26,77,124,0.22)', 'rgba(120,136,154,0.18)', '#e4e8ed'),
    wire: createGridCanvas('rgba(88,196,246,0.42)', 'rgba(42,102,162,0.24)', '#07182d'),
  };
  const floorMat = new THREE.MeshStandardMaterial({
    map: gridTextures.night,
    roughness: 0.48,
    metalness: 0.25,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  scene.add(floor);

  /* Architectural Cityscape Skyline (InstancedMesh) */
  const facadeTex = createFacadeTexture();
  const cityMat = new THREE.MeshStandardMaterial({
    color: initialTheme.tower.clone(),
    emissive: new THREE.Color(0xffffff),
    emissiveMap: facadeTex,
    emissiveIntensity: 0.75,
    roughness: 0.35,
    metalness: 0.55,
  });
  const cityEdgeMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.16,
  });

  const cityCoords = [
    [-22, -4, 4.5, 19, 4.5], [-28, -18, 6, 28, 6], [-20, -32, 5, 22, 5],
    [-26, -48, 7, 34, 7], [-18, -64, 5, 26, 5], [-30, -78, 8, 20, 8],
    [22, -2, 5, 22, 5], [27, -16, 6.5, 31, 6.5], [21, -30, 4.5, 17, 4.5],
    [29, -44, 7, 29, 7], [23, -60, 5.5, 24, 5.5], [32, -74, 8, 21, 8],
    [-38, -28, 6, 18, 6], [-36, -54, 7, 24, 7], [38, -26, 6, 21, 6],
    [36, -52, 7.5, 26, 7.5], [-10, -88, 6, 30, 6], [8, -92, 7, 36, 7],
    [-22, -96, 8, 24, 8], [22, -96, 8, 22, 8], [-44, -8, 6, 14, 6],
    [42, -10, 6, 15, 6], [-16, 14, 5, 16, 5], [16, 16, 5.5, 18, 5.5],
    [-30, 12, 6, 12, 6], [30, 12, 6, 14, 6],
    [-12, -108, 9, 28, 9], [14, -110, 10, 32, 10],
    [0, -116, 12, 42, 10], [-28, -114, 8, 19, 8], [30, -112, 9, 21, 9],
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

  /* Thin glowing architectural wireframe ribs along skyline corridor */
  const wireGroup = new THREE.Group();
  cityCoords.slice(0, 16).forEach(([x, z, w, h, d]) => {
    const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.14, h + 0.14, d + 0.14));
    const lines = new THREE.LineSegments(g, cityEdgeMat);
    lines.position.set(x, h / 2, z);
    wireGroup.add(lines);
  });
  scene.add(wireGroup);

  /* Hero Landmark Spire framing the Arrival Vista */
  const spireGroup = new THREE.Group();
  spireGroup.position.set(0, 0, -90);
  const spireMat = new THREE.MeshStandardMaterial({
    color: initialTheme.frame.clone(),
    roughness: 0.35,
    metalness: 0.65,
  });
  const accentMat = new THREE.MeshBasicMaterial({
    color: initialTheme.accent.clone(),
  });
  const spireShaft = new THREE.Mesh(new THREE.BoxGeometry(4.6, 36, 4.6), spireMat);
  spireShaft.position.y = 18;
  spireGroup.add(spireShaft);
  const spireCrown = new THREE.Mesh(new THREE.BoxGeometry(3.2, 12, 3.2), spireMat);
  spireCrown.position.y = 42;
  spireGroup.add(spireCrown);
  const spireEdge = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(4.8, 36.2, 4.8)),
    new THREE.LineBasicMaterial({ color: initialTheme.accent.clone(), transparent: true, opacity: 0.55 })
  );
  spireEdge.position.y = 18;
  spireGroup.add(spireEdge);
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 11, 12), accentMat);
  beacon.position.y = 53.5;
  spireGroup.add(beacon);
  scene.add(spireGroup);

  /* Architectural Floating Light Motes */
  const moteCount = 160;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 60;
    motePos[i * 3 + 1] = 1.5 + Math.random() * 24;
    motePos[i * 3 + 2] = 12 - Math.random() * 110;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: initialTheme.mote.clone(),
    size: 0.22,
    transparent: true,
    opacity: 0.55,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  /* Sculptural 3D Architectural Gallery Monoliths (Real Photography in 3D Space) */
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  function loadPhotoTex(url) {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  }

  const towerFinishedTex = loadPhotoTex('../assets/skyscraper.png');
  const towerCoreTex = loadPhotoTex('../assets/construction.png');

  const monolithFrameMat = new THREE.MeshStandardMaterial({
    color: initialTheme.frame.clone(),
    roughness: 0.34,
    metalness: 0.6,
  });
  const monolithEdgeMat = new THREE.LineBasicMaterial({
    color: initialTheme.accent.clone(),
    transparent: true,
    opacity: 0.68,
  });
  const xrayCageMat = new THREE.LineBasicMaterial({
    color: 0x58c4f6,
    transparent: true,
    opacity: 0,
  });

  const interactiveMeshes = [];
  const monolithGroups = {};
  let towerScreenMat = null;
  let towerXrayCage = null;

  function buildMonolith({ id, url, tex, pos, rotY = 0, w = 11.2, h = 6.3, elevation = 5.4, addColonnade = false, isCompound = false, isTower = false }) {
    const group = new THREE.Group();
    group.position.set(pos[0], elevation, pos[2]);
    group.rotation.y = rotY;
    if (isCompound) group.rotation.x = -0.32;

    // Beveled metallic backing plate
    const backing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.62, h + 0.62, 0.58), monolithFrameMat);
    backing.userData.projectId = id;
    group.add(backing);

    // High-res photo screen
    const photoTex = tex || loadPhotoTex(url);
    const screenMat = new THREE.MeshBasicMaterial({ map: photoTex });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat);
    screen.position.z = 0.31;
    screen.userData.projectId = id;
    group.add(screen);
    if (id && PROJECT_ORDER.includes(id)) interactiveMeshes.push(screen, backing);

    // Accent frame outline
    const frameEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.72, h + 0.72, 0.68)),
      monolithEdgeMat
    );
    group.add(frameEdge);

    // Architectural pedestal / structural tie-downs
    if (!isCompound) {
      [-w * 0.36, w * 0.36].forEach((x) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, elevation + 1.5, 0.32), monolithFrameMat);
        leg.position.set(x, -h / 2 - (elevation + 1.5) / 2 + 0.8, -0.05);
        group.add(leg);
      });
    } else {
      const baseRing = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 3.2, 0.25, h + 3.2)),
        monolithEdgeMat
      );
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.z = -1.2;
      group.add(baseRing);
    }

    if (addColonnade) {
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, h + 1.3, 0.9), monolithFrameMat);
        fin.position.set(i * (w / 6.2), 0, -0.35);
        group.add(fin);
      }
    }

    // Tower X-Ray structural cage
    if (isTower) {
      towerScreenMat = screenMat;
      towerXrayCage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 1.9, h + 2.4, 2.2, 4, 6, 1)),
        xrayCageMat
      );
      towerXrayCage.position.z = 0.2;
      group.add(towerXrayCage);
    }

    // Floating datum strip on ground directly beneath monolith
    const pad = new THREE.Mesh(
      new THREE.RingGeometry(w * 0.32, w * 0.34, 48),
      accentMat
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(pos[0], 0.03, pos[2]);
    scene.add(pad);

    scene.add(group);
    monolithGroups[id] = group;
    return group;
  }

  buildMonolith({
    id: 'tower',
    tex: towerFinishedTex,
    pos: [-4.5, 0, -14],
    rotY: 0.28,
    w: 9.2,
    h: 5.7,
    elevation: 6.2,
    isTower: true,
  });

  buildMonolith({
    id: 'hospital',
    url: '../assets/hospital.png',
    pos: [5.5, 0, -32],
    rotY: -0.26,
    w: 10.6,
    h: 5.95,
    elevation: 5.0,
    addColonnade: true,
  });

  buildMonolith({
    id: 'medcenter',
    url: '../assets/medcenter.png',
    pos: [-4.8, 0, -50],
    rotY: 0.25,
    w: 10.2,
    h: 5.75,
    elevation: 5.2,
  });

  buildMonolith({
    id: 'compound',
    url: '../assets/compound.png',
    pos: [3.2, 0, -68],
    rotY: -0.18,
    w: 11.4,
    h: 6.4,
    elevation: 6.0,
    isCompound: true,
  });

  buildMonolith({
    id: 'studio',
    url: '../assets/studio.png',
    pos: [0, 0, -82],
    rotY: 0,
    w: 10.8,
    h: 6.05,
    elevation: 5.3,
  });

  /* Subtle floating architectural halo ring around arrival promenade */
  const arrivalHalo = new THREE.Mesh(
    new THREE.TorusGeometry(6.0, 0.05, 16, 96),
    accentMat
  );
  arrivalHalo.position.set(0, 7.6, -5.5);
  scene.add(arrivalHalo);

  /* Continuous 3D Camera Flight Spline (6 stops: t = 0.0, 0.2, 0.4, 0.6, 0.8, 1.0) */
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 4.4, 15.5),    // 0: Arrival hero
    new THREE.Vector3(5.8, 6.1, -0.5),  // 1: Meridian Horizon Tower
    new THREE.Vector3(-4.2, 5.1, -16),  // 2: Al-Noor Regional Medical City
    new THREE.Vector3(5.0, 5.4, -34),   // 3: Apex Diagnostics & Surgical
    new THREE.Vector3(-2.6, 11.2, -50), // 4: Palm Crest Masterplan aerial
    new THREE.Vector3(0, 5.2, -66.5),   // 5: Studio & Builder observatory
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 5.8, -32),     // 0: Down skyline promenade
    new THREE.Vector3(-4.2, 5.4, -14),  // 1: Tower
    new THREE.Vector3(5.0, 4.4, -32),   // 2: Hospital
    new THREE.Vector3(-4.2, 4.5, -50),  // 3: Med Center
    new THREE.Vector3(2.8, 4.8, -68),   // 4: Compound
    new THREE.Vector3(0, 4.5, -82),     // 5: Studio
  ]);

  /* Scroll Progress + Smooth Spring Parallax */
  let targetScrollT = 0;
  let smoothScrollT = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPX = 0;
  let smoothPY = 0;
  let targetTheme = THEMES.night;
  let xrayMix = 0;

  function updateAdaptiveFov() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.72 ? 64 : aspect < 1.0 ? 55 : 44;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  updateAdaptiveFov();
  window.addEventListener('resize', updateAdaptiveFov);

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  /* Direct 3D Raycast click on monoliths opens Spec Sheet */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let downX = 0;
  let downY = 0;
  canvas.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });
  canvas.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return;
    ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
    ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.projectId) {
      openSpecSheet(hits[0].object.userData.projectId);
    }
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
    floorMat.map = gridTextures[themeName];
    floorMat.needsUpdate = true;
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', th.meta);
  };

  toggleXray3D = (enabled) => {
    if (towerScreenMat) {
      towerScreenMat.map = enabled ? towerCoreTex : towerFinishedTex;
      towerScreenMat.needsUpdate = true;
    }
  };

  const posTmp = new THREE.Vector3();
  const lookTmp = new THREE.Vector3();
  let lastNow = performance.now();

  function render(now) {
    requestAnimationFrame(render);
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;

    const dampCam = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.5 * dt);
    const dampTheme = REDUCED_MOTION ? 1 : 1 - Math.exp(-5.0 * dt);

    smoothScrollT += (targetScrollT - smoothScrollT) * dampCam;
    smoothPX += (pointerX - smoothPX) * dampCam;
    smoothPY += (pointerY - smoothPY) * dampCam;

    camCurve.getPointAt(smoothScrollT, posTmp);
    lookCurve.getPointAt(smoothScrollT, lookTmp);

    const driftX = REDUCED_MOTION ? 0 : Math.sin(now * 0.00045) * 0.35;
    const driftY = REDUCED_MOTION ? 0 : Math.cos(now * 0.00035) * 0.22;

    camera.position.set(
      posTmp.x + smoothPX * 1.45 + driftX,
      posTmp.y - smoothPY * 0.65 + driftY,
      posTmp.z
    );
    camera.lookAt(lookTmp);

    /* Subtle alive motion on arrival halo & light motes */
    if (!REDUCED_MOTION) {
      arrivalHalo.rotation.z = now * 0.00018;
      arrivalHalo.rotation.x = Math.sin(now * 0.00022) * 0.08;
      motes.position.y = Math.sin(now * 0.0003) * 0.6;
    }

    /* Smoothly interpolate 3D atmosphere colors */
    scene.background.lerp(targetTheme.bg, dampTheme);
    scene.fog.color.lerp(targetTheme.fog, dampTheme);
    scene.fog.density += (targetTheme.fogDensity - scene.fog.density) * dampTheme;
    cityMat.color.lerp(targetTheme.tower, dampTheme);
    monolithFrameMat.color.lerp(targetTheme.frame, dampTheme);
    spireMat.color.lerp(targetTheme.frame, dampTheme);
    accentMat.color.lerp(targetTheme.accent, dampTheme);
    monolithEdgeMat.color.lerp(targetTheme.accent, dampTheme);
    cityEdgeMat.color.lerp(targetTheme.accent, dampTheme);
    moteMat.color.lerp(targetTheme.mote, dampTheme);
    hemi.color.lerp(targetTheme.hemiSky, dampTheme);
    hemi.groundColor.lerp(targetTheme.hemiGround, dampTheme);
    keyLight.color.lerp(targetTheme.key, dampTheme);
    keyLight.intensity += (targetTheme.keyInt - keyLight.intensity) * dampTheme;
    rimLight.color.lerp(targetTheme.rim, dampTheme);
    rimLight.intensity += (targetTheme.rimInt - rimLight.intensity) * dampTheme;

    const targetWireOpacity = targetTheme.wireOnly ? 0.45 : 0.16;
    cityEdgeMat.opacity += (targetWireOpacity - cityEdgeMat.opacity) * dampTheme;
    const targetEmissive = state.theme === 'night' ? 0.75 : state.theme === 'day' ? 0.08 : 0.18;
    cityMat.emissiveIntensity += (targetEmissive - cityMat.emissiveIntensity) * dampTheme;
    cityMat.wireframe = targetTheme.wireOnly;

    /* Smooth X-Ray structural cage fade */
    const targetXray = state.xray ? 0.92 : 0;
    xrayMix += (targetXray - xrayMix) * dampTheme;
    xrayCageMat.opacity = xrayMix;
    if (towerXrayCage && !REDUCED_MOTION) {
      towerXrayCage.visible = xrayMix > 0.02;
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(render);
}

/* ---------- HUD Sync & Navigation ---------- */
const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));
function syncHudStop(idx) {
  dockBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
  const elev = document.getElementById('telemetry-elev');
  const stopEl = document.getElementById('telemetry-stop');
  if (elev) elev.textContent = STOP_ELEVATIONS[idx] || '+0.0m';
  if (stopEl) stopEl.textContent = `0${idx + 1} / 06`;

  const fallbackBg = document.getElementById('fallback-bg');
  if (fallbackBg) {
    const map = [
      '../assets/skyscraper.png',
      '../assets/skyscraper.png',
      '../assets/hospital.png',
      '../assets/medcenter.png',
      '../assets/compound.png',
      '../assets/studio.png',
    ];
    fallbackBg.src = map[idx] || map[0];
  }
}

document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const idx = Number(el.dataset.jump);
    if (!Number.isNaN(idx)) {
      e.preventDefault();
      scrollToStop(idx);
    }
  });
});

/* Atmosphere Switcher (Night -> Day -> Wire) */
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
  scrollToStop(stop);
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
