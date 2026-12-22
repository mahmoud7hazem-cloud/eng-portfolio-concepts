import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const PROJECTS = {
  tower: {
    id: 'tower',
    code: 'M-01',
    scale: '1:500',
    title: 'Meridian Horizon Tower',
    specLine: '42F · 88,000 m² · Post-tensioned core',
    image: '../assets/skyscraper.png',
    alt: 'Meridian Horizon Tower contemporary glass and concrete skyscraper at twilight',
    summary:
      'Flagship 42-story commercial and mixed-use tower anchored by a coupled reinforced concrete core and stepped architectural setbacks for superior wind damping.',
    metrics: [
      { label: 'Height & Floors', value: '168 m · 42 floors' },
      { label: 'Built Area', value: '88,000 m²' },
      { label: 'Structural System', value: 'RC core + PT slabs' },
      { label: 'Leadership Role', value: 'Head of Engineering' },
    ],
    challenge:
      'Minimized lateral drift under coastal wind gusts while preserving generous floor-to-ceiling office spans and accelerating typical floor slab cycling.',
    codes: 'ASCE 7 Wind/Seismic · ACI 318 · NFPA 5000 · BIM LOD 400',
    camDist: 15.8,
    camElev: 0.24,
    targetY: 3.1,
  },
  hospital: {
    id: 'hospital',
    code: 'M-02',
    scale: '1:400',
    title: 'Al-Noor Regional Medical City',
    specLine: '350 beds · 62,000 m² · Clinical MEP',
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
    camDist: 12.6,
    camElev: 0.34,
    targetY: 1.25,
  },
  medcenter: {
    id: 'medcenter',
    code: 'M-03',
    scale: '1:300',
    title: 'Apex Diagnostics & Surgical',
    specLine: '18,500 m² · Vibration-isolated slabs',
    image: '../assets/medcenter.png',
    alt: 'Apex Specialized Diagnostics and Surgical Center exterior with canopy and glass atrium',
    summary:
      'Specialized ambulatory diagnostic and surgical center highlighted by a bold cantilevered upper clinical volume hovering over a transparent reception forecourt.',
    metrics: [
      { label: 'Built Area', value: '18,500 m²' },
      { label: 'Power Resilience', value: 'N+1 dual redundancy' },
      { label: 'Imaging Slabs', value: 'VC-D / VC-E isolated' },
      { label: 'Leadership Role', value: 'Head of Engineering' },
    ],
    challenge:
      'Eliminated micro-vibration interference across high-field MRI and surgical suites while achieving a clean, column-free cantilevered public canopy.',
    codes: 'NFPA 110 · IEEE Health Power · ASHRAE 170 · ISO Class 5 OR',
    camDist: 11.4,
    camElev: 0.3,
    targetY: 1.15,
  },
  compound: {
    id: 'compound',
    code: 'M-04',
    scale: '1:1000',
    title: 'Palm Crest Masterplan',
    specLine: '140 ac · 620 villas · Full civil works',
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
    camDist: 12.8,
    camElev: 0.48,
    targetY: 0.4,
  },
};

const ORDER = ['tower', 'hospital', 'medcenter', 'compound'];
const GITHUB_URL = 'https://github.com/mahmoud7hazem-cloud';
const INQUIRY_EMAIL = 'hazem.mahmoud@eng-portfolio.example';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  activeModel: 'tower',
  wireframe: false,
  specProjectId: 'tower',
  lastFocused: null,
  hintDismissed: false,
};

/* ---------- Utility: Smooth Glider Positioning ---------- */
function setGlider(el, index) {
  if (!el) return;
  el.style.transform = `translateX(${index * 100}%)`;
}

/* ---------- UI Sync for Active 3D Project ---------- */
const stageCode = document.getElementById('stage-code');
const stageScale = document.getElementById('stage-scale');
const activeTitle = document.getElementById('active-model-title');
const activeSpec = document.getElementById('active-model-spec');
const switcherGlider = document.getElementById('switcher-glider');
const switcherButtons = Array.from(document.querySelectorAll('.switcher-btn'));
const fallbackImg = document.getElementById('maquette-fallback');
const activeSpecBtn = document.getElementById('active-spec-btn');

let switchModelIn3D = () => {};
let setWireframeIn3D = () => {};
let resetOrbitIn3D = () => {};

function selectModel(id, { scrollToStage = false } = {}) {
  const project = PROJECTS[id];
  if (!project) return;
  state.activeModel = id;

  const idx = ORDER.indexOf(id);
  setGlider(switcherGlider, idx);
  switcherButtons.forEach((btn) => {
    const active = btn.dataset.model === id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (stageCode) stageCode.textContent = project.code;
  if (stageScale) stageScale.textContent = project.scale;
  if (activeTitle) activeTitle.textContent = project.title;
  if (activeSpec) activeSpec.textContent = project.specLine;
  if (fallbackImg && !fallbackImg.hidden) {
    fallbackImg.src = project.image;
    fallbackImg.alt = `${project.title} architectural preview`;
  }

  switchModelIn3D(id);

  if (scrollToStage) {
    const stageEl = document.getElementById('stage');
    stageEl?.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
  }
}

switcherButtons.forEach((btn) => {
  btn.addEventListener('click', () => selectModel(btn.dataset.model));
});

activeSpecBtn?.addEventListener('click', () => openSpecSheet(state.activeModel));

document.querySelectorAll('[data-load-3d]').forEach((btn) => {
  btn.addEventListener('click', () => selectModel(btn.dataset.load3d, { scrollToStage: true }));
});

/* ---------- Three.js Procedural Architectural Maquette Engine ---------- */
function initThreeStage() {
  const canvas = document.getElementById('maquette-canvas');
  const frame = document.getElementById('stage-frame');
  const hint = document.getElementById('stage-hint');
  if (!canvas || !frame) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    canvas.hidden = true;
    if (fallbackImg) fallbackImg.hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

  /* Studio Lighting */
  const hemi = new THREE.HemisphereLight(0xfcfdfb, 0xcad1d8, 0.92);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.55);
  keyLight.position.set(9, 14, 10);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 36;
  const s = 7.5;
  keyLight.shadow.camera.left = -s;
  keyLight.shadow.camera.right = s;
  keyLight.shadow.camera.top = s;
  keyLight.shadow.camera.bottom = -s;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd4e6f8, 0.72);
  rimLight.position.set(-10, 7, -8);
  scene.add(rimLight);

  /* Shared Architectural Scale-Model Materials */
  const matConcrete = new THREE.MeshStandardMaterial({
    color: 0xf4f3ef,
    roughness: 0.76,
    metalness: 0.02,
  });
  const matConcreteAlt = new THREE.MeshStandardMaterial({
    color: 0xe2e4e1,
    roughness: 0.82,
    metalness: 0.03,
  });
  const matPlinth = new THREE.MeshStandardMaterial({
    color: 0xdce0e2,
    roughness: 0.88,
    metalness: 0.02,
  });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0x3b6e9b,
    roughness: 0.14,
    metalness: 0.18,
    transmission: 0.25,
    transparent: true,
    opacity: 0.84,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
  });
  const matCobalt = new THREE.MeshStandardMaterial({
    color: 0x1a4d7c,
    roughness: 0.42,
    metalness: 0.35,
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0x6f7c88,
    roughness: 0.42,
    metalness: 0.55,
  });
  const matGreenery = new THREE.MeshStandardMaterial({
    color: 0x6b8f74,
    roughness: 0.9,
    metalness: 0.0,
  });
  const matWater = new THREE.MeshPhysicalMaterial({
    color: 0x4f84ad,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.82,
    clearcoat: 0.9,
  });

  const edgeLineMat = new THREE.LineBasicMaterial({
    color: 0x1a4d7c,
    transparent: true,
    opacity: 0.24,
  });
  const edgeLineStrongMat = new THREE.LineBasicMaterial({
    color: 0x1a4d7c,
    transparent: true,
    opacity: 0.72,
  });

  const solidMeshes = [];
  const wireEdgeMeshes = [];
  const solidMaterials = [
    matConcrete,
    matConcreteAlt,
    matPlinth,
    matGlass,
    matCobalt,
    matSteel,
    matGreenery,
    matWater,
  ];
  const ghostMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  function addBox(parent, w, h, d, x, y, z, mat = matConcrete, edges = true) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.solidMat = mat;
    parent.add(mesh);
    solidMeshes.push(mesh);
    if (edges) {
      const line = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeLineMat);
      mesh.add(line);
      wireEdgeMeshes.push(line);
    }
    return mesh;
  }

  /* Rotating World Root + Ground Turntable Ring */
  const stageRoot = new THREE.Group();
  scene.add(stageRoot);

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(4.45, 72),
    new THREE.ShadowMaterial({ opacity: 0.14 })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -0.002;
  shadowDisc.receiveShadow = true;
  stageRoot.add(shadowDisc);

  const dialOuter = new THREE.Mesh(
    new THREE.RingGeometry(3.85, 3.885, 96),
    new THREE.MeshBasicMaterial({ color: 0x1a4d7c, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
  );
  dialOuter.rotation.x = -Math.PI / 2;
  dialOuter.position.y = 0.002;
  stageRoot.add(dialOuter);

  const dialInner = new THREE.Mesh(
    new THREE.RingGeometry(3.25, 3.265, 96),
    new THREE.MeshBasicMaterial({ color: 0x4f5661, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
  );
  dialInner.rotation.x = -Math.PI / 2;
  dialInner.position.y = 0.002;
  stageRoot.add(dialInner);

  /* Compass degree ticks on architectural turntable */
  const tickPts = [];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const inner = i % 9 === 0 ? 3.68 : 3.76;
    const outer = 3.86;
    tickPts.push(new THREE.Vector3(Math.cos(a) * inner, 0.004, Math.sin(a) * inner));
    tickPts.push(new THREE.Vector3(Math.cos(a) * outer, 0.004, Math.sin(a) * outer));
  }
  const tickLines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(tickPts),
    new THREE.LineBasicMaterial({ color: 0x1a4d7c, transparent: true, opacity: 0.28 })
  );
  stageRoot.add(tickLines);

  /* ---- Model 1: Meridian Horizon Tower ---- */
  function buildTower() {
    const g = new THREE.Group();
    addBox(g, 3.9, 0.22, 3.9, 0, 0.11, 0, matPlinth);
    addBox(g, 2.75, 0.52, 2.65, 0, 0.48, 0.1, matConcreteAlt);
    addBox(g, 2.55, 0.36, 2.45, 0, 0.52, 0.1, matGlass, false);

    // Core spine
    addBox(g, 0.92, 5.25, 0.92, -0.1, 3.1, -0.1, matConcrete);

    // Tier 1 main shaft
    addBox(g, 1.85, 2.5, 1.55, 0.05, 1.98, 0.02, matGlass);
    // Floor slab fins tier 1
    for (let i = 0; i < 7; i++) {
      addBox(g, 1.94, 0.055, 1.64, 0.05, 1.0 + i * 0.36, 0.02, matConcrete, false);
    }
    // Corner structural piers
    addBox(g, 0.16, 2.58, 0.16, -0.88, 2.0, 0.78, matConcrete);
    addBox(g, 0.16, 2.58, 0.16, 0.98, 2.0, 0.78, matConcrete);
    addBox(g, 0.16, 2.58, 0.16, -0.88, 2.0, -0.74, matConcrete);
    addBox(g, 0.16, 2.58, 0.16, 0.98, 2.0, -0.74, matConcrete);

    // Tier 2 setback
    addBox(g, 1.48, 1.85, 1.26, -0.12, 4.15, -0.12, matGlass);
    for (let i = 0; i < 5; i++) {
      addBox(g, 1.56, 0.05, 1.34, -0.12, 3.4 + i * 0.37, -0.12, matConcrete, false);
    }

    // Tier 3 crown
    addBox(g, 1.08, 0.92, 0.96, -0.18, 5.52, -0.18, matGlass);
    addBox(g, 1.18, 0.12, 1.06, -0.18, 5.96, -0.18, matCobalt);

    // Spire
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.065, 1.05, 12), matSteel);
    spire.position.set(-0.18, 6.48, -0.18);
    spire.castShadow = true;
    g.add(spire);

    // Forecourt trees
    [[-1.4, -1.2], [-1.45, -0.4], [1.42, 1.15]].forEach(([x, z]) => {
      addBox(g, 0.24, 0.28, 0.24, x, 0.36, z, matGreenery, false);
    });
    addBox(g, 0.72, 0.04, 1.2, 1.1, 0.24, 1.15, matWater, false);
    return g;
  }

  /* ---- Model 2: Al-Noor Regional Medical City ---- */
  function buildHospital() {
    const g = new THREE.Group();
    addBox(g, 4.9, 0.2, 3.9, 0, 0.1, 0, matPlinth);

    // Twin inpatient wings
    addBox(g, 3.7, 1.95, 1.05, 0, 1.17, -0.95, matConcrete);
    addBox(g, 3.4, 1.45, 0.1, 0, 1.22, -0.42, matGlass, false);

    addBox(g, 3.7, 1.5, 1.05, 0, 0.95, 0.95, matConcrete);
    addBox(g, 3.4, 1.05, 0.1, 0, 1.0, 0.42, matGlass, false);

    // Horizontal brise-soleil louvers
    for (let i = 0; i < 4; i++) {
      addBox(g, 3.78, 0.055, 1.12, 0, 0.65 + i * 0.42, -0.95, matConcreteAlt, false);
    }
    for (let i = 0; i < 3; i++) {
      addBox(g, 3.78, 0.055, 1.12, 0, 0.6 + i * 0.42, 0.95, matConcreteAlt, false);
    }

    // Central glazed skybridge atrium
    addBox(g, 1.25, 1.72, 1.15, -0.25, 1.18, 0, matGlass);
    addBox(g, 1.38, 0.12, 1.28, -0.25, 2.04, 0, matCobalt);

    // Vertical clinical circulation tower
    addBox(g, 0.82, 2.75, 0.86, 1.32, 1.57, -0.95, matConcrete);
    addBox(g, 0.86, 0.14, 0.9, 1.32, 2.95, -0.95, matCobalt);

    // Rooftop helipad
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.08, 32), matSteel);
    pad.position.set(-1.15, 2.2, -0.95);
    pad.receiveShadow = true;
    g.add(pad);
    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(0.3, 0.36, 32),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.set(-1.15, 2.245, -0.95);
    g.add(padRing);

    // Healing courtyard garden + canopy
    addBox(g, 1.1, 0.06, 0.8, 1.05, 0.23, 0, matGreenery, false);
    addBox(g, 0.95, 0.06, 0.72, -1.52, 0.23, 0, matGreenery, false);
    addBox(g, 1.35, 0.08, 0.65, 0, 0.56, 1.65, matCobalt);
    return g;
  }

  /* ---- Model 3: Apex Diagnostics & Surgical ---- */
  function buildMedCenter() {
    const g = new THREE.Group();
    addBox(g, 4.3, 0.2, 3.5, 0, 0.1, 0, matPlinth);

    // Recessed double-height lobby
    addBox(g, 2.65, 1.05, 1.85, -0.15, 0.72, -0.12, matGlass);
    addBox(g, 0.95, 1.18, 1.65, -1.15, 0.79, -0.18, matConcreteAlt);

    // Bold cantilevered upper clinical mass
    addBox(g, 3.65, 1.12, 2.15, 0.18, 1.78, 0.16, matConcrete);
    addBox(g, 3.4, 0.58, 0.1, 0.18, 1.78, 1.24, matGlass, false);

    // Rhythmic vertical facade blades
    for (let i = -5; i <= 5; i++) {
      addBox(g, 0.055, 0.92, 0.18, 0.18 + i * 0.3, 1.78, 1.26, matConcreteAlt, false);
    }

    // Precision upper mechanical screen
    addBox(g, 1.8, 0.36, 1.1, -0.3, 2.52, -0.15, matCobalt);

    // Sleek entry piers & plaza water
    addBox(g, 0.12, 1.04, 0.12, 1.48, 0.72, 1.02, matSteel);
    addBox(g, 0.12, 1.04, 0.12, 1.48, 0.72, -0.58, matSteel);
    addBox(g, 1.5, 0.04, 0.48, -0.55, 0.22, 1.22, matWater, false);
    addBox(g, 0.52, 0.16, 0.42, 1.4, 0.28, 1.22, matGreenery, false);
    return g;
  }

  /* ---- Model 4: Palm Crest Masterplan ---- */
  function buildCompound() {
    const g = new THREE.Group();
    addBox(g, 5.2, 0.24, 4.4, 0, 0.12, 0, matPlinth);

    // Central park spine & reflecting basin
    addBox(g, 1.18, 0.05, 3.85, 0, 0.26, 0, matGreenery, false);
    addBox(g, 0.52, 0.06, 2.35, 0, 0.275, 0, matWater, false);

    // Cross boulevard strips
    addBox(g, 4.9, 0.03, 0.28, 0, 0.255, 0, matConcreteAlt, false);

    // Contemporary villa clusters
    const villas = [
      [-1.78, -1.25, 0.78, 0.46, 0.62],
      [-1.08, -1.28, 0.58, 0.56, 0.54],
      [-1.82, -0.56, 0.64, 0.42, 0.56],
      [-1.12, -0.58, 0.56, 0.62, 0.5],
      [-1.8, 0.66, 0.72, 0.52, 0.62],
      [-1.08, 0.68, 0.58, 0.44, 0.54],
      [-1.74, 1.42, 0.84, 0.46, 0.56],
      [1.14, -1.26, 0.62, 0.58, 0.58],
      [1.82, -1.22, 0.66, 0.44, 0.54],
      [1.12, -0.56, 0.58, 0.48, 0.52],
      [1.82, -0.54, 0.72, 0.62, 0.58],
      [1.18, 0.68, 0.66, 0.5, 0.56],
      [1.86, 0.7, 0.6, 0.42, 0.52],
      [1.45, 1.4, 1.05, 0.54, 0.58],
    ];
    villas.forEach(([x, z, w, h, d], idx) => {
      addBox(g, w, h, d, x, 0.24 + h / 2, z, idx % 4 === 0 ? matConcreteAlt : matConcrete);
      addBox(g, w * 0.78, h * 0.34, d * 0.68, x + 0.05, 0.24 + h + h * 0.17, z, matGlass, false);
    });

    // Clubhouse focal pavilion
    addBox(g, 0.86, 0.52, 0.58, -1.0, 0.5, 1.46, matCobalt);
    return g;
  }

  const models = {
    tower: buildTower(),
    hospital: buildHospital(),
    medcenter: buildMedCenter(),
    compound: buildCompound(),
  };

  Object.entries(models).forEach(([id, group]) => {
    group.visible = id === state.activeModel;
    group.position.y = 0;
    group.scale.setScalar(id === state.activeModel ? 1 : 0.88);
    stageRoot.add(group);
  });

  /* Orbit & Transition Animation State */
  let currentGroup = models[state.activeModel];
  let outgoingGroup = null;
  let morphProgress = 1;

  let targetYaw = -0.58;
  let currentYaw = targetYaw;
  let targetPitch = PROJECTS[state.activeModel].camElev;
  let currentPitch = targetPitch;
  let targetDist = PROJECTS[state.activeModel].camDist;
  let currentDist = targetDist;
  let targetY = PROJECTS[state.activeModel].targetY;
  let currentY = targetY;

  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let idleTime = 0;

  function dismissHint() {
    if (state.hintDismissed || !hint) return;
    state.hintDismissed = true;
    hint.classList.add('is-dismissed');
  }

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    idleTime = 0;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    dismissHint();
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    targetYaw += dx * 0.0085;
    if (e.pointerType === 'mouse') {
      targetPitch = Math.max(0.16, Math.min(0.95, targetPitch + dy * 0.005));
    }
    idleTime = 0;
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });
  window.addEventListener('pointercancel', () => {
    isDragging = false;
  });

  switchModelIn3D = (id) => {
    const next = models[id];
    const cfg = PROJECTS[id];
    if (!next || !cfg) return;
    targetDist = cfg.camDist;
    targetPitch = cfg.camElev;
    targetY = cfg.targetY;

    if (next === currentGroup) return;

    if (REDUCED_MOTION) {
      Object.values(models).forEach((m) => {
        m.visible = false;
      });
      next.visible = true;
      next.position.y = 0;
      next.scale.setScalar(1);
      currentGroup = next;
      outgoingGroup = null;
      morphProgress = 1;
      return;
    }

    if (outgoingGroup && outgoingGroup !== currentGroup) {
      outgoingGroup.visible = false;
    }
    outgoingGroup = currentGroup;
    currentGroup = next;
    currentGroup.visible = true;
    currentGroup.position.y = -0.5;
    currentGroup.scale.setScalar(0.9);
    morphProgress = 0;
  };

  setWireframeIn3D = (enabled) => {
    state.wireframe = enabled;
    solidMeshes.forEach((mesh) => {
      mesh.material = enabled ? ghostMat : mesh.userData.solidMat;
      mesh.castShadow = !enabled;
    });
    wireEdgeMeshes.forEach((line) => {
      line.material = enabled ? edgeLineStrongMat : edgeLineMat;
    });
  };

  resetOrbitIn3D = () => {
    const cfg = PROJECTS[state.activeModel];
    targetYaw = -0.58;
    targetPitch = cfg.camElev;
    targetDist = cfg.camDist;
    targetY = cfg.targetY;
    idleTime = 0;
  };

  function resize() {
    const rect = frame.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(frame);

  let lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!isDragging && !REDUCED_MOTION) {
      idleTime += dt;
      if (idleTime > 0.6) {
        targetYaw += dt * 0.24;
      }
    }

    const damp = REDUCED_MOTION ? 1 : 1 - Math.exp(-8 * dt);
    currentYaw += (targetYaw - currentYaw) * damp;
    currentPitch += (targetPitch - currentPitch) * damp;
    currentDist += (targetDist - currentDist) * damp;
    currentY += (targetY - currentY) * damp;

    stageRoot.rotation.y = currentYaw;

    const camZ = Math.cos(currentPitch) * currentDist;
    const camY = Math.sin(currentPitch) * currentDist + currentY * 0.45;
    camera.position.set(0, camY, camZ);
    camera.lookAt(0, currentY, 0);

    if (morphProgress < 1) {
      morphProgress = Math.min(1, morphProgress + dt * 2.6);
      const ease = 1 - Math.pow(1 - morphProgress, 3);
      if (currentGroup) {
        currentGroup.position.y = -0.5 * (1 - ease);
        currentGroup.scale.setScalar(0.9 + 0.1 * ease);
      }
      if (outgoingGroup) {
        outgoingGroup.position.y = 0.4 * ease;
        outgoingGroup.scale.setScalar(1 - 0.16 * ease);
        if (morphProgress >= 1) {
          outgoingGroup.visible = false;
          outgoingGroup.position.y = 0;
          outgoingGroup.scale.setScalar(1);
          outgoingGroup = null;
        }
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

/* ---------- 3D Controls Wiring ---------- */
const wireframeBtn = document.getElementById('wireframe-toggle');
const wireframeLabel = document.getElementById('wireframe-label');
wireframeBtn?.addEventListener('click', () => {
  const next = !state.wireframe;
  wireframeBtn.setAttribute('aria-pressed', String(next));
  if (wireframeLabel) wireframeLabel.textContent = next ? 'Solid' : 'Lines';
  setWireframeIn3D(next);
});

document.getElementById('reset-orbit-btn')?.addEventListener('click', () => resetOrbitIn3D());

/* ---------- Topbar Elevation on Scroll ---------- */
const topbar = document.getElementById('topbar');
window.addEventListener(
  'scroll',
  () => {
    topbar?.classList.toggle('is-scrolled', window.scrollY > 12);
  },
  { passive: true }
);

/* ---------- Swipeable Flagship Works Reel Dots & Arrows ---------- */
const reel = document.getElementById('works-reel');
const reelDots = Array.from(document.querySelectorAll('.reel-dot'));
const workCards = Array.from(document.querySelectorAll('.work-card'));

function scrollToCard(idx) {
  const card = workCards[Math.max(0, Math.min(workCards.length - 1, idx))];
  if (!card || !reel) return;
  reel.scrollTo({
    left: card.offsetLeft - parseFloat(getComputedStyle(reel).paddingLeft || '0'),
    behavior: REDUCED_MOTION ? 'auto' : 'smooth',
  });
}

reelDots.forEach((dot) => {
  dot.addEventListener('click', () => scrollToCard(Number(dot.dataset.slide)));
});

if (reel && workCards.length) {
  let activeSlide = 0;
  const updateReelDots = () => {
    const center = reel.scrollLeft + reel.clientWidth * 0.35;
    let best = 0;
    let bestDist = Infinity;
    workCards.forEach((c, i) => {
      const dist = Math.abs(c.offsetLeft + c.offsetWidth * 0.3 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    if (best !== activeSlide) {
      activeSlide = best;
      reelDots.forEach((d, i) => d.classList.toggle('is-active', i === best));
    }
  };
  reel.addEventListener('scroll', updateReelDots, { passive: true });
  document.getElementById('reel-prev')?.addEventListener('click', () => scrollToCard(activeSlide - 1));
  document.getElementById('reel-next')?.addEventListener('click', () => scrollToCard(activeSlide + 1));
}

/* ---------- Construction ↔ Delivered Comparison Slider ---------- */
const compareFrame = document.getElementById('compare-frame');
const compareRange = document.getElementById('compare-range');
const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));

function setSplit(val) {
  const clamped = Math.max(4, Math.min(96, Number(val)));
  compareFrame?.style.setProperty('--split', `${clamped}%`);
  if (compareRange) compareRange.value = String(clamped);
  presetBtns.forEach((b) => {
    b.classList.toggle('is-active', Math.abs(Number(b.dataset.split) - clamped) <= 6);
  });
}

compareRange?.addEventListener('input', (e) => setSplit(e.target.value));
presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => setSplit(btn.dataset.split));
});

/* ---------- Practice Accordion ---------- */
const accItems = Array.from(document.querySelectorAll('.acc-item'));
accItems.forEach((item) => {
  const trigger = item.querySelector('.acc-trigger');
  trigger?.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    accItems.forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('.acc-trigger')?.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ---------- Floating Mobile Bottom Dock Glider ---------- */
const dockItems = Array.from(document.querySelectorAll('.dock-item'));
const dockGlider = document.getElementById('dock-glider');
const dockSections = ['stage', 'works', 'practice'];

function setDockActive(key) {
  const idx = dockItems.findIndex((el) => el.dataset.dock === key);
  if (idx < 0) return;
  setGlider(dockGlider, idx);
  dockItems.forEach((el, i) => el.classList.toggle('is-active', i === idx));
}

if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && dockSections.includes(entry.target.id)) {
          setDockActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
  );
  dockSections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
}

/* ---------- Spring Bottom Sheets / Dialogs ---------- */
const backdrop = document.getElementById('sheet-backdrop');
const specSheet = document.getElementById('spec-sheet');
const creatorSheet = document.getElementById('creator-sheet');
let openSheetEl = null;

function populateSpecSheet(id) {
  const p = PROJECTS[id];
  if (!p) return;
  state.specProjectId = id;

  document.getElementById('spec-title').textContent = p.title;
  const img = document.getElementById('spec-img');
  img.hidden = false;
  img.src = p.image;
  img.alt = p.alt;

  document.getElementById('spec-summary').textContent = p.summary;
  document.getElementById('spec-challenge').textContent = p.challenge;
  document.getElementById('spec-codes').textContent = p.codes;

  const grid = document.getElementById('spec-grid');
  grid.innerHTML = p.metrics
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
  if (REDUCED_MOTION) {
    finish();
  } else {
    window.setTimeout(finish, 320);
  }
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

function openSpecSheet(id) {
  populateSpecSheet(id);
  openSheet(specSheet);
}

document.querySelectorAll('[data-open-spec]').forEach((btn) => {
  btn.addEventListener('click', () => openSpecSheet(btn.dataset.openSpec));
});

document.querySelectorAll('[data-open-creator]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openSheet(creatorSheet);
    setDockActive('builder');
  });
});

document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
  btn.addEventListener('click', closeSheets);
});

backdrop?.addEventListener('click', closeSheets);

document.getElementById('spec-prev')?.addEventListener('click', () => {
  const idx = ORDER.indexOf(state.specProjectId);
  populateSpecSheet(ORDER[(idx - 1 + ORDER.length) % ORDER.length]);
});

document.getElementById('spec-next')?.addEventListener('click', () => {
  const idx = ORDER.indexOf(state.specProjectId);
  populateSpecSheet(ORDER[(idx + 1) % ORDER.length]);
});

document.getElementById('spec-load-3d')?.addEventListener('click', () => {
  const id = state.specProjectId;
  closeSheets();
  selectModel(id, { scrollToStage: true });
});

window.addEventListener('keydown', (e) => {
  if (!openSheetEl) return;
  if (e.key === 'Escape') {
    closeSheets();
  } else if (openSheetEl === specSheet && e.key === 'ArrowRight') {
    const idx = ORDER.indexOf(state.specProjectId);
    populateSpecSheet(ORDER[(idx + 1) % ORDER.length]);
  } else if (openSheetEl === specSheet && e.key === 'ArrowLeft') {
    const idx = ORDER.indexOf(state.specProjectId);
    populateSpecSheet(ORDER[(idx - 1 + ORDER.length) % ORDER.length]);
  }
});

/* ---------- Clipboard Copy Helpers ---------- */
async function copyText(text, feedbackEl, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    if (feedbackEl) feedbackEl.textContent = okMsg;
  } catch {
    if (feedbackEl) feedbackEl.textContent = text;
  }
}

document.getElementById('copy-email-btn')?.addEventListener('click', () => {
  copyText(
    INQUIRY_EMAIL,
    document.getElementById('footer-feedback'),
    `Copied: ${INQUIRY_EMAIL} (placeholder — swap with final email)`
  );
  const label = document.getElementById('copy-email-label');
  if (label) {
    label.textContent = 'Email copied';
    window.setTimeout(() => {
      label.textContent = 'Copy inquiry email';
    }, 2200);
  }
});

document.getElementById('copy-github-btn')?.addEventListener('click', () => {
  copyText(GITHUB_URL, document.getElementById('creator-feedback'), `Copied: ${GITHUB_URL}`);
});

/* ---------- Boot ---------- */
initThreeStage();
selectModel('tower');
