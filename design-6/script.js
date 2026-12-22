import * as THREE from 'three';

const PROJECTS = {
  tower: {
    id: 'tower',
    stop: 1,
    path: 'timeline',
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
    path: 'timeline',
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
    path: 'timeline',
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
    path: 'timeline',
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
const SKY_MODES = ['auto', 'night', 'day', 'wire'];
const SKY_LABELS = { auto: 'Auto', night: 'Night', day: 'Day', wire: 'Wire' };
const GITHUB_URL = 'https://github.com/mahmoud7hazem-cloud';
const INQUIRY_EMAIL = 'hazem.mahmoud@eng-portfolio.example';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Three Distinct Selectable 3D Flight Paths ---------- */
const PATHS = {
  timeline: {
    id: 'timeline',
    ribbonColor: 0xd9b878,
    ribbonRadius: 0.065,
    ribbonPoints: [
      [0, 0.06, 16], [0, 0.06, -24], [-1.4, 0.06, -56],
      [1.4, 0.06, -90], [-1.2, 0.06, -124], [0, 0.06, -168],
    ],
    camPoints: [
      [0, 5.2, 16], [1.6, 5.8, -13.5], [-1.4, 5.7, -47.5],
      [1.4, 5.8, -81.5], [-1.2, 9.4, -113], [0, 5.9, -149.5],
    ],
    lookPoints: [
      [0, 6.4, -22], [-2.4, 5.2, -32], [3.2, 5.0, -66],
      [-2.8, 5.0, -100], [3.2, 5.1, -134], [0, 5.0, -168],
    ],
    stops: [
      {
        dock: '2004',
        timeLabel: 'Dawn · 2004',
        spec: 'Head of Engineering',
        elev: '+0.0m',
        title: 'Eng. Hazem Mahmoud',
        copy: 'Civil & Architectural Engineer — scroll to fly across two decades of landmarks as the sun and moon arc through the sky.',
        showStats: true,
        fallback: '../assets/skyscraper.png',
        actions: [
          { label: 'Enter timeline', kind: 'solid', jump: 1 },
          { label: 'Built by Mahmoud', kind: 'ghost', creator: true },
        ],
      },
      {
        dock: '2008',
        timeLabel: 'Morning · 2008',
        spec: '42F · 88,000 m² · 168 m',
        elev: '+168.0m',
        title: 'Meridian Horizon Tower',
        copy: 'Coupled reinforced concrete shear core and post-tensioned slabs engineered for lateral stability and rapid floor cycling.',
        fallback: '../assets/skyscraper.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'tower' },
          { label: 'X-Ray core', kind: 'ghost', xray: true },
        ],
      },
      {
        dock: '2014',
        timeLabel: 'Midday · 2014',
        spec: '350 BEDS · 62,000 m²',
        elev: '+54.0m',
        title: 'Al-Noor Regional Medical City',
        copy: 'Tertiary hospital campus uniting seismic structure, negative-pressure HVAC zoning, medical gas redundancy, and life-safety compliance.',
        fallback: '../assets/hospital.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'hospital' },
          { label: 'Next milestone', kind: 'ghost', jump: 3 },
        ],
      },
      {
        dock: '2018',
        timeLabel: 'Golden Hour · 2018',
        spec: '18,500 m² · N+1 POWER',
        elev: '+32.0m',
        title: 'Apex Diagnostics & Surgical',
        copy: 'Precision ambulatory facility with vibration-isolated MRI foundations, clean-room operating suites, and uninterrupted backup power.',
        fallback: '../assets/medcenter.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'medcenter' },
          { label: 'Aerial estates', kind: 'ghost', jump: 4 },
        ],
      },
      {
        dock: '2022',
        timeLabel: 'Twilight · 2022',
        spec: '140 AC · 620 VILLAS',
        elev: '+210.0m',
        title: 'Palm Crest Masterplan',
        copy: 'Full-site civil grading, arterial corridors, stormwater utilities, central landscaped parks, and phased turnkey residential delivery.',
        fallback: '../assets/compound.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'compound' },
          { label: 'Present day', kind: 'ghost', jump: 5 },
        ],
      },
      {
        dock: 'Now',
        timeLabel: 'Midnight · Present',
        spec: 'Representative Archive',
        elev: '+24.0m',
        title: 'Two decades of built landmarks',
        copy: 'From site civil engineering to Head of Engineering. Records are structured for quick replacement with final verified project archives.',
        showCreatorStrip: true,
        fallback: '../assets/studio.png',
        actions: [
          { label: 'Career & practice', kind: 'solid', practice: true },
          { label: 'Copy email', kind: 'ghost', copyEmail: true },
        ],
      },
    ],
  },

  towers: {
    id: 'towers',
    ribbonColor: 0x58c4f6,
    ribbonRadius: 0.085,
    ribbonPoints: [
      [0, 14, 18], [1.4, 5.2, -14], [-4.5, 6.8, -22],
      [7.5, 28, -56], [8.5, 44, -148], [0, 4.8, -152],
    ],
    camPoints: [
      [0, 18, 22], [1.6, 5.8, -13.5], [-5.2, 7.2, -16],
      [8.5, 30, -56], [10, 46, -150], [0, 5.9, -149.5],
    ],
    lookPoints: [
      [0, 14, -40], [-2.4, 5.2, -32], [-2.4, 5.8, -32],
      [-22, 26, -86], [0, 56, -206], [0, 5.0, -168],
    ],
    stops: [
      {
        dock: 'Skyline',
        timeLabel: 'Sky Corridor',
        spec: 'High-Rise Route · 24+ Towers',
        elev: '+45.0m',
        title: 'Vertical Engineering Route',
        copy: 'Ascend through the high-rise corridor past setback shafts, twin skybridges, lateral cores, and the flagship supertall crown.',
        fallback: '../assets/skyscraper.png',
        actions: [
          { label: 'Fly to tower', kind: 'solid', jump: 1 },
          { label: 'Switch to Timeline', kind: 'ghost', path: 'timeline' },
        ],
      },
      {
        dock: 'Tower',
        timeLabel: 'Elevation +168m',
        spec: '42F · RC Core + PT Slabs',
        elev: '+168.0m',
        title: 'Meridian Horizon Tower',
        copy: 'Stepped wind-damped facade backed by a high-modulus reinforced concrete core and streamlined typical floor cycles.',
        fallback: '../assets/skyscraper.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'tower' },
          { label: 'Open X-Ray stop', kind: 'ghost', jump: 2 },
        ],
      },
      {
        dock: 'X-Ray',
        timeLabel: 'Structural Core',
        spec: 'Lateral Load Analysis',
        elev: '+168.0m',
        title: 'Core & Steel Dissection',
        copy: 'Live structural overlay exposing the central shear core, perimeter deck framing, and crane staging behind the finished glass curtain wall.',
        autoXray: true,
        fallback: '../assets/construction.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'tower' },
          { label: 'Toggle facade', kind: 'ghost', xray: true },
        ],
      },
      {
        dock: 'Bridges',
        timeLabel: 'Mid-Sky Pass',
        spec: 'Twin Skybridge Span',
        elev: '+112.0m',
        title: 'Skybridges & Brise-Soleil Fins',
        copy: 'Elevated pass between twin skybridge-linked towers and fin-clad curtain-wall facades demonstrating multi-tower wind & drift coordination.',
        fallback: '../assets/skyscraper.png',
        actions: [
          { label: 'Climb to crown', kind: 'solid', jump: 4 },
          { label: 'Career & practice', kind: 'ghost', practice: true },
        ],
      },
      {
        dock: 'Crown',
        timeLabel: 'Apex Ascent',
        spec: 'Supertall Flagship · +240m',
        elev: '+240.0m',
        title: 'Horizon Supertall Crown',
        copy: 'Four-tier setback supertall crowned with tuned spire steelwork and aviation beacons anchoring the metropolitan axis.',
        fallback: '../assets/skyscraper.png',
        actions: [
          { label: 'Descend to Studio', kind: 'solid', jump: 5 },
          { label: 'Built by Mahmoud', kind: 'ghost', creator: true },
        ],
      },
      {
        dock: 'Studio',
        timeLabel: 'Observatory',
        spec: 'Digital Craft & Leadership',
        elev: '+24.0m',
        title: 'Structural Precision at Scale',
        copy: 'Every elevation is coordinated from concept massing through BIM clash resolution and final commissioning sign-off.',
        showCreatorStrip: true,
        fallback: '../assets/studio.png',
        actions: [
          { label: 'Career & practice', kind: 'solid', practice: true },
          { label: 'Explore Campuses', kind: 'ghost', path: 'campuses' },
        ],
      },
    ],
  },

  campuses: {
    id: 'campuses',
    ribbonColor: 0x7bc8a4,
    ribbonRadius: 0.068,
    ribbonPoints: [
      [-8, 0.12, 8], [-2.5, 0.12, -46], [9.5, 0.12, -56],
      [2.2, 0.12, -82], [-2.4, 2.4, -112], [0, 0.12, -156],
    ],
    camPoints: [
      [-8.5, 7.6, 8], [-1.4, 5.7, -47.5], [11.8, 7.2, -52],
      [1.4, 5.8, -81.5], [-2.8, 13.8, -112], [0, 5.9, -149.5],
    ],
    lookPoints: [
      [0, 6.2, -26], [3.2, 5.0, -66], [3.2, 5.6, -66],
      [-2.8, 5.0, -100], [3.2, 5.2, -134], [0, 5.0, -168],
    ],
    stops: [
      {
        dock: 'Entry',
        timeLabel: 'Campus Loop',
        spec: 'Healthcare & Estates',
        elev: '+12.0m',
        title: 'Civic & Clinical Campuses',
        copy: 'Wide boulevard flythrough dedicated to tertiary hospitals, precision surgical centers, and masterplanned residential communities.',
        fallback: '../assets/hospital.png',
        actions: [
          { label: 'Visit Hospital', kind: 'solid', jump: 1 },
          { label: 'Switch to Towers', kind: 'ghost', path: 'towers' },
        ],
      },
      {
        dock: 'Hospital',
        timeLabel: 'Healthcare Hub',
        spec: '350 BEDS · 62,000 m²',
        elev: '+54.0m',
        title: 'Al-Noor Regional Medical City',
        copy: 'Main clinical frontage designed for sunlit patient healing spaces supported by robust seismic frames and life-safety zoning.',
        fallback: '../assets/hospital.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'hospital' },
          { label: 'Clinical angle', kind: 'ghost', jump: 2 },
        ],
      },
      {
        dock: 'Clinical',
        timeLabel: 'MEP & Safety',
        spec: 'ASHRAE 170 · NFPA 99/101',
        elev: '+42.0m',
        title: 'Negative-Pressure & Redundancy',
        copy: 'Colonnade perspective highlighting coordinated medical gas risers, sterile air pressure cascades, and uninterrupted emergency power.',
        fallback: '../assets/hospital.png',
        actions: [
          { label: 'Inspect Hospital', kind: 'solid', spec: 'hospital' },
          { label: 'Next: Med Center', kind: 'ghost', jump: 3 },
        ],
      },
      {
        dock: 'Medical',
        timeLabel: 'Ambulatory Care',
        spec: '18,500 m² · VC-D / VC-E',
        elev: '+32.0m',
        title: 'Apex Diagnostics & Surgical',
        copy: 'Vibration-isolated MRI foundations, ISO Class 5 operating suites, and column-free cantilevered reception glazing.',
        fallback: '../assets/medcenter.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'medcenter' },
          { label: 'Aerial Estates', kind: 'ghost', jump: 4 },
        ],
      },
      {
        dock: 'Estates',
        timeLabel: 'Masterplan View',
        spec: '140 AC · 620 VILLAS',
        elev: '+210.0m',
        title: 'Palm Crest Masterplan',
        copy: 'Elevated aerial vantage across site grading, arterial roads, stormwater utilities, central parks, and phased villa handover.',
        fallback: '../assets/compound.png',
        actions: [
          { label: 'Inspect specs', kind: 'solid', spec: 'compound' },
          { label: 'Studio close', kind: 'ghost', jump: 5 },
        ],
      },
      {
        dock: 'Studio',
        timeLabel: 'Observatory',
        spec: 'End-to-End Delivery',
        elev: '+24.0m',
        title: 'Engineered for Real People',
        copy: 'From mission-critical operating rooms to entire neighborhoods, every system is engineered to serve communities safely for decades.',
        showCreatorStrip: true,
        fallback: '../assets/studio.png',
        actions: [
          { label: 'Career & practice', kind: 'solid', practice: true },
          { label: 'Copy email', kind: 'ghost', copyEmail: true },
        ],
      },
    ],
  },
};

/* ---------- Live Auto Time-of-Day Keyframes (Dawn -> Morning -> Midday -> Golden -> Twilight -> Midnight) ---------- */
const AUTO_SKY_KEYS = [
  {
    t: 0.0, name: 'DAWN', polarity: 'night',
    zenith: new THREE.Color(0x13203a), mid: new THREE.Color(0x525d7e), horizon: new THREE.Color(0xdc9a68),
    glow: new THREE.Color(0xffbe7d), glowStrength: 0.62,
    fog: new THREE.Color(0x3a3f56), fogDensity: 0.0052,
    hemiSky: new THREE.Color(0xb8a4c2), hemiGround: new THREE.Color(0x282733),
    key: new THREE.Color(0xffc994), keyInt: 1.45, rim: new THREE.Color(0x7d96c4), rimInt: 0.85,
    sunX: 92, sunY: 18, sunAlpha: 0.88,
    moonX: -68, moonY: -22, moonAlpha: 0.0,
    stars: 0.22, emissive: 0.42, useDayMap: false, floorRough: 0.78, accent: new THREE.Color(0xd9b878),
  },
  {
    t: 0.2, name: 'MORNING', polarity: 'day',
    zenith: new THREE.Color(0x3c76b5), mid: new THREE.Color(0x88b9e2), horizon: new THREE.Color(0xede9df),
    glow: new THREE.Color(0xffe8ba), glowStrength: 0.58,
    fog: new THREE.Color(0xdce5ef), fogDensity: 0.0044,
    hemiSky: new THREE.Color(0xe0f0ff), hemiGround: new THREE.Color(0xc4ccd4),
    key: new THREE.Color(0xfff5e0), keyInt: 2.15, rim: new THREE.Color(0x8ebae2), rimInt: 0.95,
    sunX: 66, sunY: 56, sunAlpha: 1.0,
    moonX: -84, moonY: -36, moonAlpha: 0.0,
    stars: 0.0, emissive: 0.0, useDayMap: true, floorRough: 0.86, accent: new THREE.Color(0x1a4d7c),
  },
  {
    t: 0.4, name: 'MIDDAY', polarity: 'day',
    zenith: new THREE.Color(0x2b65a8), mid: new THREE.Color(0x7db1df), horizon: new THREE.Color(0xe6eef6),
    glow: new THREE.Color(0xfff6dd), glowStrength: 0.55,
    fog: new THREE.Color(0xdbe6f0), fogDensity: 0.004,
    hemiSky: new THREE.Color(0xffffff), hemiGround: new THREE.Color(0xc9d2da),
    key: new THREE.Color(0xfffbf0), keyInt: 2.4, rim: new THREE.Color(0x9ac4e8), rimInt: 1.0,
    sunX: 16, sunY: 94, sunAlpha: 1.0,
    moonX: -92, moonY: -40, moonAlpha: 0.0,
    stars: 0.0, emissive: 0.0, useDayMap: true, floorRough: 0.88, accent: new THREE.Color(0x1a4d7c),
  },
  {
    t: 0.6, name: 'GOLDEN', polarity: 'day',
    zenith: new THREE.Color(0x284570), mid: new THREE.Color(0xb68568), horizon: new THREE.Color(0xf0ad66),
    glow: new THREE.Color(0xffc67d), glowStrength: 0.72,
    fog: new THREE.Color(0xbf9c8a), fogDensity: 0.0049,
    hemiSky: new THREE.Color(0xffdfbf), hemiGround: new THREE.Color(0x6e625c),
    key: new THREE.Color(0xffc88a), keyInt: 2.05, rim: new THREE.Color(0x88a2cc), rimInt: 0.8,
    sunX: -72, sunY: 22, sunAlpha: 0.96,
    moonX: 62, moonY: -12, moonAlpha: 0.0,
    stars: 0.08, emissive: 0.22, useDayMap: true, floorRough: 0.84, accent: new THREE.Color(0x1a4d7c),
  },
  {
    t: 0.8, name: 'TWILIGHT', polarity: 'night',
    zenith: new THREE.Color(0x0a1428), mid: new THREE.Color(0x1b2c4c), horizon: new THREE.Color(0x3f3e5c),
    glow: new THREE.Color(0xa6b9dd), glowStrength: 0.36,
    fog: new THREE.Color(0x1a2236), fogDensity: 0.0054,
    hemiSky: new THREE.Color(0x7c97c4), hemiGround: new THREE.Color(0x1d202e),
    key: new THREE.Color(0xcfdfff), keyInt: 1.55, rim: new THREE.Color(0xd9a870), rimInt: 0.95,
    sunX: -98, sunY: -26, sunAlpha: 0.0,
    moonX: -54, moonY: 44, moonAlpha: 0.82,
    stars: 0.58, emissive: 0.65, useDayMap: false, floorRough: 0.8, accent: new THREE.Color(0xd9b878),
  },
  {
    t: 1.0, name: 'MIDNIGHT', polarity: 'night',
    zenith: new THREE.Color(0x030711), mid: new THREE.Color(0x0c182c), horizon: new THREE.Color(0x1a2840),
    glow: new THREE.Color(0x9fb8e0), glowStrength: 0.36,
    fog: new THREE.Color(0x0d1626), fogDensity: 0.0056,
    hemiSky: new THREE.Color(0x8aa8d4), hemiGround: new THREE.Color(0x161c26),
    key: new THREE.Color(0xdfebff), keyInt: 1.75, rim: new THREE.Color(0xd9b878), rimInt: 0.9,
    sunX: -110, sunY: -40, sunAlpha: 0.0,
    moonX: -38, moonY: 74, moonAlpha: 1.0,
    stars: 0.95, emissive: 0.9, useDayMap: false, floorRough: 0.78, accent: new THREE.Color(0xd9b878),
  },
];

const LOCKED_SKY = {
  night: AUTO_SKY_KEYS[5],
  day: { ...AUTO_SKY_KEYS[2], sunX: 48, sunY: 78, name: 'DAY' },
  wire: {
    t: 0, name: 'WIRE', polarity: 'wire',
    zenith: new THREE.Color(0x030e1c), mid: new THREE.Color(0x082240), horizon: new THREE.Color(0x113a66),
    glow: new THREE.Color(0x58c4f6), glowStrength: 0.34,
    fog: new THREE.Color(0x081e38), fogDensity: 0.0062,
    hemiSky: new THREE.Color(0x58c4f6), hemiGround: new THREE.Color(0x051120),
    key: new THREE.Color(0xa6e3ff), keyInt: 1.4, rim: new THREE.Color(0x58c4f6), rimInt: 1.45,
    sunX: 80, sunY: -40, sunAlpha: 0.0,
    moonX: -48, moonY: 58, moonAlpha: 0.25,
    stars: 0.28, emissive: 0.08, useDayMap: false, floorRough: 0.82, accent: new THREE.Color(0x58c4f6),
    wireOnly: true,
  },
};

function lerpSky(a, b, f) {
  return {
    name: f < 0.5 ? a.name : b.name,
    polarity: f < 0.5 ? a.polarity : b.polarity,
    zenith: a.zenith.clone().lerp(b.zenith, f),
    mid: a.mid.clone().lerp(b.mid, f),
    horizon: a.horizon.clone().lerp(b.horizon, f),
    glow: a.glow.clone().lerp(b.glow, f),
    glowStrength: THREE.MathUtils.lerp(a.glowStrength, b.glowStrength, f),
    fog: a.fog.clone().lerp(b.fog, f),
    fogDensity: THREE.MathUtils.lerp(a.fogDensity, b.fogDensity, f),
    hemiSky: a.hemiSky.clone().lerp(b.hemiSky, f),
    hemiGround: a.hemiGround.clone().lerp(b.hemiGround, f),
    key: a.key.clone().lerp(b.key, f),
    keyInt: THREE.MathUtils.lerp(a.keyInt, b.keyInt, f),
    rim: a.rim.clone().lerp(b.rim, f),
    rimInt: THREE.MathUtils.lerp(a.rimInt, b.rimInt, f),
    sunX: THREE.MathUtils.lerp(a.sunX, b.sunX, f),
    sunY: THREE.MathUtils.lerp(a.sunY, b.sunY, f),
    sunAlpha: THREE.MathUtils.lerp(a.sunAlpha, b.sunAlpha, f),
    moonX: THREE.MathUtils.lerp(a.moonX, b.moonX, f),
    moonY: THREE.MathUtils.lerp(a.moonY, b.moonY, f),
    moonAlpha: THREE.MathUtils.lerp(a.moonAlpha, b.moonAlpha, f),
    stars: THREE.MathUtils.lerp(a.stars, b.stars, f),
    emissive: THREE.MathUtils.lerp(a.emissive, b.emissive, f),
    useDayMap: f < 0.5 ? a.useDayMap : b.useDayMap,
    floorRough: THREE.MathUtils.lerp(a.floorRough, b.floorRough, f),
    accent: a.accent.clone().lerp(b.accent, f),
    wireOnly: false,
  };
}

function sampleAutoSky(t) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  for (let i = 0; i < AUTO_SKY_KEYS.length - 1; i++) {
    const a = AUTO_SKY_KEYS[i];
    const b = AUTO_SKY_KEYS[i + 1];
    if (clamped >= a.t && clamped <= b.t) {
      return lerpSky(a, b, (clamped - a.t) / (b.t - a.t));
    }
  }
  return AUTO_SKY_KEYS[AUTO_SKY_KEYS.length - 1];
}

const state = {
  pathId: 'timeline',
  skyMode: 'auto',
  activePolarity: 'night',
  activeStop: 0,
  xray: false,
  specId: 'tower',
  lastFocused: null,
};

let switchPath3D = () => {};

function jumpToStop(idx) {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (Math.max(0, Math.min(5, idx)) / 5) * maxScroll;
  window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}

/* ---------- Procedural Textures ---------- */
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
  [
    [150, 95, 58, 0.24], [220, 125, 44, 0.2], [290, 90, 52, 0.22],
    [350, 130, 38, 0.18], [115, 145, 32, 0.16], [260, 155, 46, 0.17],
  ].forEach(([x, y, r, a]) => {
    const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
    g.addColorStop(0, `rgba(116, 128, 148, ${a})`);
    g.addColorStop(1, 'rgba(116, 128, 148, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  });
  for (let i = 0; i < 65; i++) {
    const x = Math.random() * 512;
    const y = 16 + Math.random() * 224;
    const r = 2 + Math.random() * 11;
    ctx.fillStyle = `rgba(118, 128, 145, ${0.08 + Math.random() * 0.14})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.14 + Math.random() * 0.18})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x - 1, y - 1, r * 0.9, 0, Math.PI * 2); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBuildingMaps() {
  const W = 512;
  const H = 1024;
  const nightC = document.createElement('canvas'); nightC.width = W; nightC.height = H;
  const emitC = document.createElement('canvas'); emitC.width = W; emitC.height = H;
  const dayC = document.createElement('canvas'); dayC.width = W; dayC.height = H;
  const roughC = document.createElement('canvas'); roughC.width = W; roughC.height = H;
  const bumpC = document.createElement('canvas'); bumpC.width = W; bumpC.height = H;

  const nCtx = nightC.getContext('2d');
  const eCtx = emitC.getContext('2d');
  const dCtx = dayC.getContext('2d');
  const rCtx = roughC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  const nGrad = nCtx.createLinearGradient(0, 0, 0, H);
  nGrad.addColorStop(0, '#131d2b'); nGrad.addColorStop(1, '#090e16');
  nCtx.fillStyle = nGrad; nCtx.fillRect(0, 0, W, H);
  eCtx.fillStyle = '#000000'; eCtx.fillRect(0, 0, W, H);
  const dGrad = dCtx.createLinearGradient(0, 0, 0, H);
  dGrad.addColorStop(0, '#9db9d6'); dGrad.addColorStop(0.5, '#7e9fc2'); dGrad.addColorStop(1, '#c3d3e3');
  dCtx.fillStyle = dGrad; dCtx.fillRect(0, 0, W, H);
  rCtx.fillStyle = '#2a2a2a'; rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = '#404040'; bCtx.fillRect(0, 0, W, H);

  const floorH = 32;
  const colW = 32;
  for (let row = 0; row < H / floorH; row++) {
    const y = row * floorH;
    const isMech = row === 10 || row === 21;
    const isLobby = row === H / floorH - 1 || row === H / floorH - 2;
    if (isMech) {
      nCtx.fillStyle = '#0a0f17'; nCtx.fillRect(0, y, W, floorH);
      dCtx.fillStyle = '#5c6978'; dCtx.fillRect(0, y, W, floorH);
      for (let ly = y + 4; ly < y + floorH; ly += 5) {
        dCtx.fillStyle = 'rgba(30,40,52,0.5)'; dCtx.fillRect(0, ly, W, 2);
        nCtx.fillStyle = 'rgba(255,255,255,0.03)'; nCtx.fillRect(0, ly, W, 1);
      }
      rCtx.fillStyle = '#d0d0d0'; rCtx.fillRect(0, y, W, floorH);
      continue;
    }
    for (let col = 0; col < W / colW; col++) {
      const x = col * colW;
      const seed = Math.random();
      if (isLobby) {
        if (seed > 0.15) {
          eCtx.fillStyle = 'rgba(255, 224, 166, 0.72)'; eCtx.fillRect(x + 2, y + 3, colW - 4, floorH - 6);
          nCtx.fillStyle = '#e7ca96'; nCtx.fillRect(x + 2, y + 3, colW - 4, floorH - 6);
        }
        dCtx.fillStyle = 'rgba(210, 226, 240, 0.72)'; dCtx.fillRect(x + 2, y + 3, colW - 4, floorH - 6);
        continue;
      }
      const tint = (seed - 0.5) * 18;
      dCtx.fillStyle = `rgb(${Math.round(122 + tint)}, ${Math.round(156 + tint)}, ${Math.round(190 + tint)})`;
      dCtx.fillRect(x + 2, y + 6, colW - 4, floorH - 8);
      if (seed > 0.65) {
        dCtx.fillStyle = 'rgba(255, 255, 255, 0.25)'; dCtx.fillRect(x + 4, y + 8, colW * 0.32, floorH - 12);
      }
      if (seed > 0.62) {
        const warm = Math.random() > 0.28;
        const bright = 0.28 + Math.random() * 0.52;
        const colStr = warm ? `rgba(255,214,146,${bright})` : `rgba(165,210,248,${bright * 0.78})`;
        eCtx.fillStyle = colStr; eCtx.fillRect(x + 3, y + 8, colW - 6, floorH - 12);
        nCtx.fillStyle = colStr; nCtx.fillRect(x + 3, y + 8, colW - 6, floorH - 12);
      }
    }
    nCtx.fillStyle = '#1b2432'; nCtx.fillRect(0, y, W, 6);
    dCtx.fillStyle = '#e5e9ee'; dCtx.fillRect(0, y, W, 6);
    rCtx.fillStyle = '#d8d8d8'; rCtx.fillRect(0, y, W, 6);
    bCtx.fillStyle = '#ffffff'; bCtx.fillRect(0, y, W, 6);
  }
  for (let x = 0; x < W; x += colW) {
    nCtx.fillStyle = '#0c121b'; nCtx.fillRect(x, 0, 2, H);
    dCtx.fillStyle = 'rgba(235,240,245,0.85)'; dCtx.fillRect(x, 0, 2, H);
    rCtx.fillStyle = '#c8c8c8'; rCtx.fillRect(x, 0, 2, H);
    bCtx.fillStyle = '#e0e0e0'; bCtx.fillRect(x, 0, 2, H);
  }
  const make = (cv, srgb = true) => {
    const t = new THREE.CanvasTexture(cv);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  return {
    nightMap: make(nightC, true),
    emissiveMap: make(emitC, true),
    dayMap: make(dayC, true),
    roughnessMap: make(roughC, false),
    bumpMap: make(bumpC, false),
  };
}

function createGridTexture(majorHex, minorHex, bgHex) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = minorHex; ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  ctx.strokeStyle = majorHex; ctx.lineWidth = 2; ctx.strokeRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(36, 36);
  return t;
}

function createCornerBrackets(w, h, len = 0.85) {
  const hw = w / 2; const hh = h / 2;
  const pts = [
    -hw, hh, 0, -hw + len, hh, 0, -hw, hh, 0, -hw, hh - len, 0,
    hw, hh, 0, hw - len, hh, 0, hw, hh, 0, hw, hh - len, 0,
    -hw, -hh, 0, -hw + len, -hh, 0, -hw, -hh, 0, -hw, -hh + len, 0,
    hw, -hh, 0, hw - len, -hh, 0, hw, -hh, 0, hw, -hh + len, 0,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return g;
}

/* ---------- Full-Viewport Multi-Path Three.js World ---------- */
function initSpatialWorld() {
  const canvas = document.getElementById('world-3d');
  const fallback = document.getElementById('webgl-fallback');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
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
  const skyInit = AUTO_SKY_KEYS[0];
  scene.background = skyInit.zenith.clone();
  scene.fog = new THREE.FogExp2(skyInit.fog.getHex(), skyInit.fogDensity);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 540);

  /* Sky Dome Shader */
  const skyUniforms = {
    uZenith: { value: skyInit.zenith.clone() },
    uMid: { value: skyInit.mid.clone() },
    uHorizon: { value: skyInit.horizon.clone() },
    uGlowColor: { value: skyInit.glow.clone() },
    uGlowDir: { value: new THREE.Vector3(0.42, 0.1, -0.9).normalize() },
    uGlowStrength: { value: skyInit.glowStrength },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(330, 40, 28),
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

  /* Celestial Group: Stars + Moon + Seamless Radiant Sun */
  const celestialGroup = new THREE.Group();
  scene.add(celestialGroup);

  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.14 + Math.random() * 0.86);
    const r = 250 + Math.random() * 25;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    map: createGlowSpriteTexture('rgba(255,255,255,1)', 'rgba(215,230,255,0.55)'),
    size: 2.3, transparent: true, opacity: skyInit.stars, depthWrite: false, fog: false,
    blending: THREE.AdditiveBlending,
  });
  celestialGroup.add(new THREE.Points(starGeo, starMat));

  const moonGroup = new THREE.Group();
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(8.2, 36, 36),
    new THREE.MeshBasicMaterial({ map: createMoonTexture(), color: 0xf4f7fc, fog: false, toneMapped: false })
  );
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(215,232,255,0.48)', 'rgba(115,155,215,0.16)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending,
    })
  );
  moonHalo.scale.set(52, 52, 1);
  moonGroup.add(moonMesh, moonHalo);
  celestialGroup.add(moonGroup);

  const sunGroup = new THREE.Group();
  const sunCore = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,255,244,1)', 'rgba(255,240,184,0.92)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false,
    })
  );
  sunCore.scale.set(28, 28, 1);
  const sunInnerGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,248,214,0.78)', 'rgba(255,208,120,0.32)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending,
    })
  );
  sunInnerGlow.scale.set(68, 68, 1);
  const sunOuterGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,224,158,0.36)', 'rgba(255,190,104,0.12)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending,
    })
  );
  sunOuterGlow.scale.set(148, 148, 1);
  sunGroup.add(sunOuterGlow, sunInnerGlow, sunCore);
  celestialGroup.add(sunGroup);

  /* Lights */
  const hemi = new THREE.HemisphereLight(skyInit.hemiSky, skyInit.hemiGround, 0.95);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(skyInit.key, skyInit.keyInt);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(skyInit.rim, skyInit.rimInt);
  rimLight.position.set(-48, 28, 36);
  scene.add(rimLight);

  /* Plaza Floor */
  const gridTex = {
    night: createGridTexture('rgba(217,184,120,0.22)', 'rgba(130,152,185,0.08)', '#090e16'),
    day: createGridTexture('rgba(26,77,124,0.18)', 'rgba(110,128,148,0.14)', '#dfe5ec'),
    wire: createGridTexture('rgba(88,196,246,0.38)', 'rgba(38,98,158,0.2)', '#06182c'),
  };
  const floorMat = new THREE.MeshStandardMaterial({ map: gridTex.night, roughness: 0.78, metalness: 0.08 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(540, 540), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  /* Shared Materials */
  const accentMat = new THREE.MeshBasicMaterial({ color: skyInit.accent.clone() });
  const accentLineMat = new THREE.LineBasicMaterial({ color: skyInit.accent.clone(), transparent: true, opacity: 0.55 });
  const bMaps = createBuildingMaps();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  Object.values(bMaps).forEach((t) => { t.anisotropy = maxAniso; });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdce4f0, map: bMaps.nightMap, emissive: new THREE.Color(0xffffff), emissiveMap: bMaps.emissiveMap,
    emissiveIntensity: 0.45, roughnessMap: bMaps.roughnessMap, roughness: 0.85,
    bumpMap: bMaps.bumpMap, bumpScale: 0.08, metalness: 0.58,
  });
  const podiumMat = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.72, metalness: 0.14 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x454f60, roughness: 0.38, metalness: 0.65 });
  const bEdgeMat = new THREE.LineBasicMaterial({ color: skyInit.accent.clone(), transparent: true, opacity: 0.12 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff4a4a, fog: false });
  const beaconMeshes = [];
  const cityGroup = new THREE.Group();
  scene.add(cityGroup);

  function addEdgeOutline(parent, geo, yOffset = 0) {
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), bEdgeMat);
    l.position.y = yOffset;
    parent.add(l);
  }

  function buildSkyscraper({ x, z, w, d, h, type = 'setback' }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const podH = Math.min(5.2, h * 0.13);
    const pod = new THREE.Mesh(new THREE.BoxGeometry(w + 1.5, podH, d + 1.5), podiumMat);
    pod.position.y = podH / 2;
    g.add(pod);
    const podCap = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, 0.35, d + 1.8), trimMat);
    podCap.position.y = podH + 0.17;
    g.add(podCap);
    let topY = podH + 0.35;

    if (type === 'octagonal') {
      const r = Math.min(w, d) * 0.56;
      const sH = h * 0.72;
      const geo = new THREE.CylinderGeometry(r * 0.94, r, sH, 8);
      const shaft = new THREE.Mesh(geo, glassMat);
      shaft.position.y = topY + sH / 2;
      g.add(shaft);
      addEdgeOutline(g, geo, topY + sH / 2);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.98, r * 0.98, 0.7, 8), trimMat);
      collar.position.y = topY + sH;
      g.add(collar);
      const uH = h * 0.14;
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.64, r * 0.82, uH, 8), glassMat);
      upper.position.y = topY + sH + uH / 2;
      g.add(upper);
      topY += sH + uH;
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.35, 8), accentMat);
      crown.position.y = topY + 0.18;
      g.add(crown);
    } else if (type === 'fins') {
      const sH = h * 0.82;
      const geo = new THREE.BoxGeometry(w, sH, d);
      const shaft = new THREE.Mesh(geo, glassMat);
      shaft.position.y = topY + sH / 2;
      g.add(shaft);
      addEdgeOutline(g, geo, topY + sH / 2);
      const finCount = Math.max(3, Math.floor(w / 2.2));
      for (let i = 0; i < finCount; i++) {
        const fx = -w / 2 + 0.45 + (i / (finCount - 1)) * (w - 0.9);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, sH + 1.0, d + 0.75), trimMat);
        fin.position.set(fx, topY + sH / 2 + 0.5, 0);
        g.add(fin);
      }
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 1.1, d + 0.9), trimMat);
      cap.position.y = topY + sH + 0.55;
      g.add(cap);
      topY += sH + 1.1;
    } else if (type === 'twins') {
      const tW = w * 0.48;
      const h1 = h * 0.86;
      const h2 = h * 0.76;
      const offset = w * 0.42;
      [-1, 1].forEach((side, idx) => {
        const th = idx === 0 ? h1 : h2;
        const geo = new THREE.BoxGeometry(tW, th, d * 0.9);
        const t = new THREE.Mesh(geo, glassMat);
        t.position.set(side * offset, topY + th / 2, 0);
        g.add(t);
        addEdgeOutline(g, geo, topY + th / 2);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(tW + 0.35, 0.85, d * 0.9 + 0.35), trimMat);
        cap.position.set(side * offset, topY + th + 0.42, 0);
        g.add(cap);
      });
      const bY = topY + h2 * 0.68;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(offset * 2.0, 2.2, d * 0.48), glassMat);
      bridge.position.set(0, bY, 0);
      g.add(bridge);
      const bTrim = new THREE.Mesh(new THREE.BoxGeometry(offset * 2.0, 0.32, d * 0.54), trimMat);
      bTrim.position.set(0, bY + 1.2, 0);
      g.add(bTrim);
      topY += h1 + 0.85;
    } else {
      const t1H = h * 0.54;
      const t1Geo = new THREE.BoxGeometry(w, t1H, d);
      const t1 = new THREE.Mesh(t1Geo, glassMat);
      t1.position.y = topY + t1H / 2;
      g.add(t1);
      addEdgeOutline(g, t1Geo, topY + t1H / 2);
      topY += t1H;
      const l1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.45, d + 0.4), trimMat);
      l1.position.y = topY + 0.22;
      g.add(l1);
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
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.28, d * 0.56), accentMat);
      crown.position.y = topY;
      g.add(crown);
    }

    if (h >= 34) {
      const sH = 6 + (h - 34) * 0.3;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, sH, 10), trimMat);
      spire.position.y = topY + sH / 2;
      g.add(spire);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), beaconMat);
      dot.position.y = topY + sH + 0.2;
      g.add(dot);
      beaconMeshes.push(dot);
    }
    cityGroup.add(g);
  }

  [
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
    { x: -50, z: -48, w: 10, d: 10, h: 56, type: 'setback' },
    { x: -52, z: -102, w: 10, d: 10, h: 62, type: 'octagonal' },
    { x: -48, z: -160, w: 9.5, d: 9.5, h: 48, type: 'fins' },
    { x: 50, z: -46, w: 10, d: 10, h: 54, type: 'fins' },
    { x: 52, z: -104, w: 10, d: 10, h: 64, type: 'setback' },
    { x: 48, z: -162, w: 9.5, d: 9.5, h: 50, type: 'octagonal' },
    { x: -21, z: 14, w: 6.8, d: 6.8, h: 24, type: 'setback' },
    { x: 21, z: 14, w: 7.0, d: 7.0, h: 26, type: 'fins' },
    { x: -16, z: -194, w: 9.2, d: 9.2, h: 54, type: 'setback' },
    { x: 16, z: -194, w: 9.6, d: 9.6, h: 60, type: 'octagonal' },
  ].forEach(buildSkyscraper);

  /* Sculptural Horizon Supertall */
  const heroTower = new THREE.Group();
  heroTower.position.set(0, 0, -206);
  let htY = 0;
  [[13.5, 22, 13.5], [10.8, 22, 10.8], [8.2, 20, 8.2], [5.6, 16, 5.6]].forEach(([w, h, d], idx) => {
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

  /* Arrival Dual Portal Rings */
  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 7.2, -3.5);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(6.1, 0.048, 16, 96), accentMat);
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.15, 0.028, 12, 96),
    new THREE.MeshBasicMaterial({ color: skyInit.accent.clone(), transparent: true, opacity: 0.45 })
  );
  portalGroup.add(outerRing, innerRing);
  scene.add(portalGroup);

  /* Build All 3 Physical 3D Flight Ribbons + Camera Splines */
  const routeObjects = {};
  Object.values(PATHS).forEach((p) => {
    const camCurve = new THREE.CatmullRomCurve3(p.camPoints.map((v) => new THREE.Vector3(...v)));
    const lookCurve = new THREE.CatmullRomCurve3(p.lookPoints.map((v) => new THREE.Vector3(...v)));
    const ribbonCurve = new THREE.CatmullRomCurve3(p.ribbonPoints.map((v) => new THREE.Vector3(...v)));
    const mat = new THREE.MeshBasicMaterial({
      color: p.ribbonColor,
      transparent: true,
      opacity: p.id === state.pathId ? 0.92 : 0.16,
    });
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 120, p.ribbonRadius, 6, false), mat);
    scene.add(mesh);
    routeObjects[p.id] = { camCurve, lookCurve, ribbonMat: mat, baseColor: new THREE.Color(p.ribbonColor) };
  });

  /* Subtle Floating Light Motes */
  const moteCount = 100;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 68;
    motePos[i * 3 + 1] = 2 + Math.random() * 44;
    motePos[i * 3 + 2] = 12 - Math.random() * 195;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({ color: skyInit.accent.clone(), size: 0.18, transparent: true, opacity: 0.38 });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  /* Sculptural Floating Exhibition Monoliths */
  const loader = new THREE.TextureLoader();
  function loadTex(url) {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  }
  const monolithFrameMat = new THREE.MeshStandardMaterial({ color: 0x252c38, roughness: 0.32, metalness: 0.65 });
  const monolithEdgeMat = new THREE.LineBasicMaterial({ color: skyInit.accent.clone(), transparent: true, opacity: 0.72 });
  const xrayCageMat = new THREE.LineBasicMaterial({ color: 0x58c4f6, transparent: true, opacity: 0 });
  const interactiveMeshes = [];
  const monolithEntries = [];
  let towerXrayOverlayMat = null;
  let towerXrayCage = null;

  function buildMonolith({ id, url, pos, rotY = 0, rotX = 0, w = 9.2, h = 5.2, elev = 6.0, style = 'standard' }) {
    const root = new THREE.Group();
    root.position.set(pos[0], elev, pos[2]);
    root.rotation.set(rotX, rotY, 0);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.42, h + 0.42, 0.36), monolithFrameMat);
    housing.userData.projectId = id;
    root.add(housing);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: loadTex(url) }));
    screen.position.z = 0.2;
    screen.userData.projectId = id;
    root.add(screen);
    const brackets = new THREE.LineSegments(createCornerBrackets(w + 0.95, h + 0.95, 0.85), monolithEdgeMat);
    brackets.position.z = 0.56;
    root.add(brackets);
    root.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.44)), monolithEdgeMat));

    if (style === 'tower') {
      towerXrayOverlayMat = new THREE.MeshBasicMaterial({ map: loadTex('../assets/construction.png'), transparent: true, opacity: 0 });
      const xp = new THREE.Mesh(new THREE.PlaneGeometry(w, h), towerXrayOverlayMat);
      xp.position.z = 0.22;
      root.add(xp);
      towerXrayCage = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 1.4, h + 1.8, 1.8, 4, 6, 1)), xrayCageMat);
      towerXrayCage.position.z = 0.25;
      root.add(towerXrayCage);
    } else if (style === 'hospital') {
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.11, h + 1.15, 0.6), monolithFrameMat);
        fin.position.set(i * (w / 6.3), 0, -0.35);
        root.add(fin);
      }
    } else if (style === 'medcenter') {
      const tb = new THREE.Mesh(new THREE.BoxGeometry(w + 1.9, 0.16, 0.7), monolithFrameMat);
      tb.position.set(0.55, h / 2 + 0.55, 0.08);
      const sb = new THREE.Mesh(new THREE.BoxGeometry(0.16, h + 0.85, 0.7), monolithFrameMat);
      sb.position.set(w / 2 + 1.4, 0.15, 0.08);
      root.add(tb, sb);
    } else if (style === 'compound') {
      const c1 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 2.4, 0.06, h + 2.2)), monolithEdgeMat);
      c1.rotation.x = Math.PI / 2; c1.position.z = -1.0; root.add(c1);
      const c2 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 4.0, 0.06, h + 3.6)), accentLineMat);
      c2.rotation.x = Math.PI / 2; c2.position.z = -1.9; root.add(c2);
    }

    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([pos[0], 0.05, pos[2], pos[0], elev - h / 2 - 0.35, pos[2]]), 3));
    scene.add(new THREE.Line(tGeo, accentLineMat));
    const bRing = new THREE.Mesh(new THREE.RingGeometry(w * 0.24, w * 0.255, 64), accentMat);
    bRing.rotation.x = -Math.PI / 2; bRing.position.set(pos[0], 0.03, pos[2]);
    scene.add(bRing);

    const entry = { id, root, baseZ: pos[2], hovered: false };
    monolithEntries.push(entry);
    if (id && PROJECT_ORDER.includes(id)) {
      screen.userData.entry = entry;
      housing.userData.entry = entry;
      interactiveMeshes.push(screen, housing);
    }
    scene.add(root);
  }

  buildMonolith({ id: 'tower', url: '../assets/skyscraper.png', pos: [-2.4, 0, -32], rotY: 0.12, w: 9.0, h: 5.55, elev: 6.2, style: 'tower' });
  buildMonolith({ id: 'hospital', url: '../assets/hospital.png', pos: [3.2, 0, -66], rotY: -0.12, w: 9.2, h: 5.2, elev: 6.0, style: 'hospital' });
  buildMonolith({ id: 'medcenter', url: '../assets/medcenter.png', pos: [-2.8, 0, -100], rotY: 0.12, w: 9.2, h: 5.2, elev: 6.0, style: 'medcenter' });
  buildMonolith({ id: 'compound', url: '../assets/compound.png', pos: [3.2, 0, -134], rotY: -0.14, rotX: -0.22, w: 9.4, h: 5.25, elev: 6.1, style: 'compound' });
  buildMonolith({ id: 'studio', url: '../assets/studio.png', pos: [0, 0, -168], rotY: 0, w: 9.4, h: 5.25, elev: 6.0, style: 'standard' });

  let targetScrollT = 0;
  let smoothScrollT = 0;
  let pointerX = 0; let pointerY = 0;
  let smoothPX = 0; let smoothPY = 0;
  let dragOrbitYaw = 0; let smoothDragYaw = 0;
  let introOffsetZ = REDUCED_MOTION ? 0 : 9.0;
  let xrayMix = 0;
  let lastUseDayMap = null;

  const camPos = new THREE.Vector3(0, 5.2, 16);
  const lookPos = new THREE.Vector3(0, 6.4, -22);
  const desiredCam = new THREE.Vector3();
  const desiredLook = new THREE.Vector3();
  const sunDir = new THREE.Vector3();
  const moonDir = new THREE.Vector3();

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

  /* Pointer Parallax + Raycast + Touch Orbit */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let isDragging = false;
  let downX = 0; let downY = 0; let lastX = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true; downX = e.clientX; downY = e.clientY; lastX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - lastX; lastX = e.clientX;
      dragOrbitYaw = THREE.MathUtils.clamp(dragOrbitYaw + dx * 0.012, -3.2, 3.2);
    }
    if (e.pointerType !== 'mouse') return;
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    ndc.set(pointerX, -pointerY);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    const hitEntry = hits[0]?.object?.userData?.entry || null;
    monolithEntries.forEach((m) => { m.hovered = m === hitEntry; });
    canvas.style.cursor = hitEntry ? 'pointer' : isDragging ? 'grabbing' : 'grab';
  }, { passive: true });
  window.addEventListener('pointerup', (e) => {
    if (isDragging && Math.hypot(e.clientX - downX, e.clientY - downY) < 9 && e.target === canvas) {
      ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits[0]?.object?.userData?.projectId) openSpecSheet(hits[0].object.userData.projectId);
    }
    isDragging = false;
  });
  window.addEventListener('pointercancel', () => { isDragging = false; });

  function readScrollT() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScrollT = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    const stopIdx = Math.min(5, Math.max(0, Math.round(targetScrollT * 5)));
    if (stopIdx !== state.activeStop) {
      state.activeStop = stopIdx;
      renderStopHud();
    }
    const dockFill = document.getElementById('dock-progress-fill');
    if (dockFill) dockFill.style.transform = `scaleX(${targetScrollT.toFixed(4)})`;
    const telFill = document.getElementById('telemetry-fill');
    if (telFill) telFill.style.transform = `scaleY(${Math.max(0.08, targetScrollT).toFixed(4)})`;
  }
  window.addEventListener('scroll', readScrollT, { passive: true });

  switchPath3D = (pathId) => {
    Object.entries(routeObjects).forEach(([id, obj]) => {
      obj.ribbonMat.opacity = id === pathId ? 0.94 : 0.16;
    });
  };

  function applyPolarity(polarity) {
    if (polarity === state.activePolarity) return;
    state.activePolarity = polarity;
    document.documentElement.setAttribute('data-theme', polarity);
    floorMat.map = gridTex[polarity];
    floorMat.needsUpdate = true;
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', polarity === 'day' ? '#E6EBF0' : polarity === 'wire' ? '#061526' : '#070A0F');
  }

  let lastNow = performance.now();
  function render(now) {
    requestAnimationFrame(render);
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;

    const dampCam = REDUCED_MOTION ? 1 : 1 - Math.exp(-7.0 * dt);
    const dampSky = REDUCED_MOTION ? 1 : 1 - Math.exp(-4.5 * dt);
    const dampXray = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.0 * dt);

    introOffsetZ *= REDUCED_MOTION ? 0 : Math.exp(-2.6 * dt);
    if (!isDragging) dragOrbitYaw *= Math.exp(-2.2 * dt);

    smoothScrollT += (targetScrollT - smoothScrollT) * dampCam;
    smoothPX += (pointerX - smoothPX) * dampCam;
    smoothPY += (pointerY - smoothPY) * dampCam;
    smoothDragYaw += (dragOrbitYaw - smoothDragYaw) * dampCam;

    const route = routeObjects[state.pathId];
    route.camCurve.getPointAt(smoothScrollT, desiredCam);
    route.lookCurve.getPointAt(smoothScrollT, desiredLook);

    const driftX = REDUCED_MOTION ? 0 : Math.sin(now * 0.00042) * 0.24;
    const driftY = REDUCED_MOTION ? 0 : Math.cos(now * 0.00032) * 0.14;
    desiredCam.x += smoothPX * 1.25 + smoothDragYaw + driftX;
    desiredCam.y -= smoothPY * 0.45 - driftY;
    desiredCam.z += introOffsetZ;

    camPos.lerp(desiredCam, dampCam);
    lookPos.lerp(desiredLook, dampCam);
    camera.position.copy(camPos);
    camera.lookAt(lookPos);

    skyDome.position.copy(camera.position);
    celestialGroup.position.copy(camera.position);

    // Sample sky (live Dawn->Midnight in Auto mode, or locked override)
    const sky = state.skyMode === 'auto' ? sampleAutoSky(smoothScrollT) : LOCKED_SKY[state.skyMode];
    applyPolarity(sky.polarity);

    const telTime = document.getElementById('telemetry-time');
    if (telTime) telTime.textContent = sky.name;

    // Celestial Sun & Moon smooth orbital arc
    sunGroup.position.set(sky.sunX, sky.sunY, -195);
    sunGroup.visible = sky.sunAlpha > 0.03;
    sunCore.material.opacity = sky.sunAlpha;
    sunInnerGlow.material.opacity = sky.sunAlpha;
    sunOuterGlow.material.opacity = sky.sunAlpha;

    moonGroup.position.set(sky.moonX, sky.moonY, -195);
    moonGroup.visible = sky.moonAlpha > 0.03;
    moonHalo.material.opacity = sky.moonAlpha;
    moonMesh.material.opacity = sky.moonAlpha;
    moonMesh.material.transparent = sky.moonAlpha < 0.99;

    sunDir.set(sky.sunX, Math.max(4, sky.sunY), -195).normalize();
    moonDir.set(sky.moonX, Math.max(4, sky.moonY), -195).normalize();
    skyUniforms.uGlowDir.value.lerpVectors(moonDir, sunDir, THREE.MathUtils.clamp(sky.sunAlpha, 0, 1)).normalize();
    keyLight.position.copy(skyUniforms.uGlowDir.value).multiplyScalar(140);

    // Sky dome & fog
    scene.background.lerp(sky.zenith, dampSky);
    scene.fog.color.lerp(sky.fog, dampSky);
    scene.fog.density += (sky.fogDensity - scene.fog.density) * dampSky;
    skyUniforms.uZenith.value.lerp(sky.zenith, dampSky);
    skyUniforms.uMid.value.lerp(sky.mid, dampSky);
    skyUniforms.uHorizon.value.lerp(sky.horizon, dampSky);
    skyUniforms.uGlowColor.value.lerp(sky.glow, dampSky);
    skyUniforms.uGlowStrength.value += (sky.glowStrength - skyUniforms.uGlowStrength.value) * dampSky;
    starMat.opacity += (sky.stars - starMat.opacity) * dampSky;

    // Buildings & material day/night switch
    if (lastUseDayMap !== sky.useDayMap) {
      lastUseDayMap = sky.useDayMap;
      glassMat.map = sky.useDayMap ? bMaps.dayMap : bMaps.nightMap;
      glassMat.needsUpdate = true;
    }
    const targetPodium = sky.wireOnly ? 0x0d2847 : sky.useDayMap ? 0xdad6ce : 0x222833;
    const targetTrim = sky.wireOnly ? 0x1f5587 : sky.useDayMap ? 0xe6e8eb : 0x3b4454;
    const targetFrame = sky.wireOnly ? 0x113054 : sky.useDayMap ? 0xc5cdd6 : 0x232a36;
    podiumMat.color.lerp(new THREE.Color(targetPodium), dampSky);
    trimMat.color.lerp(new THREE.Color(targetTrim), dampSky);
    monolithFrameMat.color.lerp(new THREE.Color(targetFrame), dampSky);

    glassMat.emissiveIntensity += (sky.emissive - glassMat.emissiveIntensity) * dampSky;
    glassMat.wireframe = !!sky.wireOnly;
    podiumMat.wireframe = !!sky.wireOnly;
    floorMat.roughness += (sky.floorRough - floorMat.roughness) * dampSky;

    hemi.color.lerp(sky.hemiSky, dampSky);
    hemi.groundColor.lerp(sky.hemiGround, dampSky);
    keyLight.color.lerp(sky.key, dampSky);
    keyLight.intensity += (sky.keyInt - keyLight.intensity) * dampSky;
    rimLight.color.lerp(sky.rim, dampSky);
    rimLight.intensity += (sky.rimInt - rimLight.intensity) * dampSky;

    accentMat.color.lerp(sky.accent, dampSky);
    accentLineMat.color.lerp(sky.accent, dampSky);
    monolithEdgeMat.color.lerp(sky.accent, dampSky);
    bEdgeMat.color.lerp(sky.accent, dampSky);
    bEdgeMat.opacity += ((sky.wireOnly ? 0.55 : 0.12) - bEdgeMat.opacity) * dampSky;
    moteMat.color.lerp(sky.accent, dampSky);
    beaconMeshes.forEach((b) => { b.visible = !sky.wireOnly; });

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

    monolithEntries.forEach((m) => {
      const targetZ = m.hovered ? m.baseZ + 0.65 : m.baseZ;
      m.root.position.z += (targetZ - m.root.position.z) * dampCam;
    });

    const targetXray = state.xray ? 1 : 0;
    xrayMix += (targetXray - xrayMix) * dampXray;
    if (towerXrayOverlayMat) towerXrayOverlayMat.opacity = xrayMix;
    xrayCageMat.opacity = xrayMix * 0.92;
    if (towerXrayCage) towerXrayCage.visible = xrayMix > 0.02;

    renderer.render(scene, camera);
  }

  requestAnimationFrame(render);
  readScrollT();
}

/* ---------- Data-Driven HUD & Path Switching ---------- */
const hudCard = document.getElementById('active-hud');
const dockRail = document.getElementById('dock-rail');
const pathBtns = Array.from(document.querySelectorAll('.path-btn'));

function renderDockLabels() {
  const path = PATHS[state.pathId];
  const btns = Array.from(dockRail.querySelectorAll('.dock-btn'));
  path.stops.forEach((s, i) => {
    if (btns[i]) {
      btns[i].textContent = s.dock;
      btns[i].classList.toggle('is-active', i === state.activeStop);
    }
  });
}

function renderStopHud() {
  const path = PATHS[state.pathId];
  const stop = path.stops[state.activeStop];
  if (!stop) return;

  // Auto X-Ray when visiting the dedicated structural X-Ray stop on Towers path
  if (stop.autoXray) {
    state.xray = true;
  } else if (state.pathId === 'towers' && state.activeStop !== 1) {
    state.xray = false;
  }

  hudCard.classList.add('is-swapping');
  window.setTimeout(() => {
    document.getElementById('hud-time').textContent = stop.timeLabel;
    document.getElementById('hud-spec').textContent = stop.spec;
    document.getElementById('hud-title').textContent = stop.title;
    document.getElementById('hud-copy').textContent = stop.copy;
    document.getElementById('hero-stats').hidden = !stop.showStats;
    document.getElementById('creator-strip').hidden = !stop.showCreatorStrip;

    const telElev = document.getElementById('telemetry-elev');
    if (telElev) telElev.textContent = stop.elev;

    const fallbackBg = document.getElementById('fallback-bg');
    if (fallbackBg && stop.fallback) fallbackBg.src = stop.fallback;

    const actionsEl = document.getElementById('hud-actions');
    actionsEl.innerHTML = '';
    stop.actions.forEach((a) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = a.kind === 'solid' ? 'btn-solid' : 'btn-ghost';
      btn.textContent = a.label;
      if (a.xray) {
        btn.setAttribute('aria-pressed', String(state.xray));
        btn.textContent = state.xray ? 'Finished facade' : 'X-Ray core';
        btn.addEventListener('click', () => {
          state.xray = !state.xray;
          btn.setAttribute('aria-pressed', String(state.xray));
          btn.textContent = state.xray ? 'Finished facade' : 'X-Ray core';
        });
      } else if (a.spec) {
        btn.addEventListener('click', () => openSpecSheet(a.spec));
      } else if (a.practice) {
        btn.addEventListener('click', () => openSheet(practiceSheet));
      } else if (a.creator) {
        btn.addEventListener('click', () => openSheet(creatorSheet));
      } else if (a.copyEmail) {
        btn.addEventListener('click', () => {
          copyText(INQUIRY_EMAIL, document.getElementById('hud-feedback'), `Copied: ${INQUIRY_EMAIL}`);
          btn.textContent = 'Email copied';
          window.setTimeout(() => { btn.textContent = 'Copy email'; }, 2200);
        });
      } else if (typeof a.jump === 'number') {
        btn.addEventListener('click', () => jumpToStop(a.jump));
      } else if (a.path) {
        btn.addEventListener('click', () => selectPath(a.path));
      }
      actionsEl.appendChild(btn);
    });

    hudCard.classList.remove('is-swapping');
  }, REDUCED_MOTION ? 0 : 75);

  renderDockLabels();
}

function selectPath(pathId) {
  if (!PATHS[pathId]) return;
  state.pathId = pathId;
  state.activeStop = 0;
  state.xray = false;
  pathBtns.forEach((b) => {
    const active = b.dataset.path === pathId;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  switchPath3D(pathId);
  document.getElementById('hud-feedback').textContent = '';
  window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  renderStopHud();
}

pathBtns.forEach((btn) => {
  btn.addEventListener('click', () => selectPath(btn.dataset.path));
});

document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const idx = Number(el.dataset.jump);
    if (!Number.isNaN(idx)) {
      e.preventDefault();
      jumpToStop(idx);
    }
  });
});

/* Sky Mode Switcher (Auto -> Night -> Day -> Wire) */
const modeBtn = document.getElementById('mode-cycle-btn');
const modeLabel = document.getElementById('mode-label');
modeBtn?.addEventListener('click', () => {
  const next = SKY_MODES[(SKY_MODES.indexOf(state.skyMode) + 1) % SKY_MODES.length];
  state.skyMode = next;
  if (modeLabel) modeLabel.textContent = SKY_LABELS[next];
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
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') state.lastFocused.focus();
}

function openSpecSheet(id) {
  populateSpecSheet(id);
  openSheet(specSheet);
}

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
  const p = PROJECTS[state.specId];
  closeSheets();
  if (p) {
    if (state.pathId !== p.path) selectPath(p.path);
    window.setTimeout(() => jumpToStop(p.stop), 80);
  }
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

async function copyText(text, el, msg) {
  try {
    await navigator.clipboard.writeText(text);
    if (el) el.textContent = msg;
  } catch {
    if (el) el.textContent = text;
  }
}

document.getElementById('copy-github-btn')?.addEventListener('click', () => {
  copyText(GITHUB_URL, document.getElementById('creator-feedback'), `Copied: ${GITHUB_URL}`);
});

/* ---------- Boot ---------- */
renderStopHud();
initSpatialWorld();
