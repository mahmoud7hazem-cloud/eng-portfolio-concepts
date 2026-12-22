import * as THREE from 'three';

const HUB = { x: 0, z: 14 };
const MAX_STOP = 4;
const CONTACT_PHONE = '+20 122 248 3335 / +20 106 444 8579';
const GITHUB_URL = 'https://github.com/mahmoud7hazem-cloud';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function wingToWorld(rotY, lx, ly, lz) {
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  return [
    HUB.x + lx * c + lz * s,
    ly,
    HUB.z - lx * s + lz * c,
  ];
}

/* ---------- 4 Branching Project Wings (Lines) ---------- */
const WINGS = {
  corporate: {
    id: 'corporate',
    number: '01',
    shortLabel: 'ARQA · B175',
    angleDeg: 36,
    colorHex: 0xd9b878,
    colorCss: '#D9B878',
  },
  commercial: {
    id: 'commercial',
    number: '02',
    shortLabel: 'B58 · MASTRO',
    angleDeg: 12,
    colorHex: 0x58c4f6,
    colorCss: '#58C4F6',
  },
  medical: {
    id: 'medical',
    number: '03',
    shortLabel: 'MEDICAL',
    angleDeg: -12,
    colorHex: 0xb79cff,
    colorCss: '#B79CFF',
  },
  masterplan: {
    id: 'masterplan',
    number: '04',
    shortLabel: 'STODA · VIEW',
    angleDeg: -36,
    colorHex: 0x5fd4a0,
    colorCss: '#5FD4A0',
  },
};

const WING_ORDER = ['corporate', 'commercial', 'medical', 'masterplan'];

/* ---------- 8 Verified Real Projects from Eng. Hazem Mahmoud's CV ---------- */
const PROJECTS = {
  arqa: {
    id: 'arqa',
    wing: 'corporate',
    stop: 1,
    title: 'ARQA Development Group — I Business Park',
    image: '../assets/projects/arqa-ext2.webp',
    secondaryImage: '../assets/projects/arqa-ext1.webp',
    alt: 'ARQA Development Group I Business Park three smart towers in New Administrative Capital',
    summary:
      'Current executive appointment (Oct 2024–Present) as Head of Engineering Departments at ARQA Development Group, leading multidisciplinary engineering across flagship New Administrative Capital and Cairo developments including I Business Park Towers, Annex 26, and Ritz New Zayed.',
    metrics: [
      { label: 'Appointment', value: 'Oct 2024 – Present' },
      { label: 'Role', value: 'Head of Eng. Depts' },
      { label: 'Flagship Hub', value: 'New Admin. Capital' },
      { label: 'Typology', value: 'Smart Mixed-Use Towers' },
    ],
    challenge:
      'Aligning civil, structural, architectural, MEP, and technical office teams across high-rise smart towers and multi-sector commercial/residential developments.',
    codes: 'ARQA Development Group · I Business Park · Annex 26 · Ritz New Zayed',
  },
  bureau175: {
    id: 'bureau175',
    wing: 'corporate',
    stop: 2,
    title: 'Bureau 175 — LEED Gold Certified HQ',
    image: '../assets/projects/bureau-175-alshams.jpg',
    secondaryImage: '../assets/projects/bureau-175-15.jpg',
    altImage: '../assets/projects/bureau-175-12.jpg',
    alt: 'Bureau 175 Fifth Settlement New Cairo exterior facade with Bureau 175 and Siemens signage',
    summary:
      'Flagship LEED Gold Certified Green corporate headquarters on Road 90 South in Fifth Settlement, New Cairo. Served as Owner’s Representative with Everest (Al Shams for Engineering Projects, 2012–2017).',
    metrics: [
      { label: 'Certification', value: 'LEED Gold Green Bldg' },
      { label: 'Contract Value', value: '240M EGP (Al Shams)' },
      { label: 'Location', value: 'Road 90 S · 5th Sett.' },
      { label: 'Role', value: "Owner's Representative" },
    ],
    challenge:
      'Delivered sustainable green building envelope, 9m flexible column bays, double-basement parking, and multinational tenant standards for Siemens, Uber, Mercedes-Benz, and ESRI.',
    codes: 'Everest Properties · Al Shams · Medad Consultants · Siemens · Mercedes · Uber · ESRI',
  },
  bureau58: {
    id: 'bureau58',
    wing: 'commercial',
    stop: 1,
    title: 'Bureau 58 Business Park — Opposite AUC',
    image: '../assets/projects/bureau-58-alshams.jpg',
    secondaryImage: '../assets/projects/bureau-58-b.jpg',
    alt: 'Bureau 58 Business Park contemporary curved stone and glass piazza opposite AUC in Fifth Settlement',
    summary:
      'Premier gated corporate business park in Fifth Settlement City Centre opposite the American University in Cairo (AUC). Oversaw construction with Everest / Al Shams and supervised multinational fit-outs.',
    metrics: [
      { label: 'Built-Up Area', value: '31,000 m² BUA' },
      { label: 'Location', value: 'Opposite AUC · New Cairo' },
      { label: 'Major HQs', value: "AstraZeneca · L'Oréal" },
      { label: 'Additional HQ', value: 'Coca-Cola Egypt' },
    ],
    challenge:
      'Coordinated three standalone administrative buildings around a central stone piazza, ensuring uninterrupted delivery for multinational corporate headquarters.',
    codes: "Everest Properties · Al Shams · AstraZeneca · L'Oréal · Coca-Cola · Seif Heikal Bldg 233 · Hindawi HQ",
  },
  mastro: {
    id: 'mastro',
    wing: 'commercial',
    stop: 2,
    title: 'Maestro (Mastro) Mall — New Capital',
    image: '../assets/projects/mastro-mall.webp',
    alt: 'Mastro Mall Downtown New Administrative Capital contemporary glass facade and open plazas',
    summary:
      'Modern commercial and administrative mall in Downtown New Administrative Capital, supervised in Joint Venture with Alex Consult (Dr. Mohamed Taher Hashem) during 2018–2024 consultancy practice.',
    metrics: [
      { label: 'Location', value: 'Downtown · New Capital' },
      { label: 'Structure', value: 'Ground + 5 Floors' },
      { label: 'JV Consultant', value: 'Alex Consult JV' },
      { label: 'Era', value: '2018 – Oct 2024' },
    ],
    challenge:
      'Supervised structural concrete framing, panoramic glass curtain walls, open terraces, and retail-grade MEP systems in the New Administrative Capital gateway.',
    codes: 'Art City Engineering Consultancy · Alex Consult (Dr. Mohamed Taher Hashem) · Marota Developments',
  },
  hospital: {
    id: 'hospital',
    wing: 'medical',
    stop: 1,
    title: 'Egyptian Union Hospital & Maadi Cardiac Center',
    image: '../assets/hospital.png',
    secondaryImage: '../assets/medcenter.png',
    alt: 'Healthcare and clinical engineering elevation representing Egyptian Union Hospital and Maadi Cardiovascular Center',
    summary:
      'Managed construction of the Egyptian Union Hospital (Egyptian Federation for Construction & Building Contractors Hospital) near Air Force Specialized Hospital in New Cairo, plus full architectural conversion of a residential building in Maadi into a Cardiovascular Center.',
    metrics: [
      { label: 'Hospital Site', value: 'New Cairo (Near Air Hosp.)' },
      { label: 'Consultant', value: 'ACE Moharram Bakhoum' },
      { label: 'Conversion', value: 'Maadi Cardiac Center' },
      { label: 'Scope', value: 'Construction & Budgets' },
    ],
    challenge:
      'Executed hospital-grade structural frames, clinical zoning, medical gas and HVAC provisions, and prepared full design & budgets for multiple medical facilities.',
    codes: 'EFCBC Hospital · Al Shams / Everest · ACE Moharram Bakhoum · Maadi Cardiovascular Center',
  },
  benisuef: {
    id: 'benisuef',
    wing: 'medical',
    stop: 2,
    title: 'Beni Suef University & Food Industries Chamber HQ',
    image: '../assets/projects/beni-suef-uni.jpg',
    alt: 'Beni Suef University main campus building overlooking green landscaped courtyard',
    summary:
      'Served as part-time Technical Office Manager for Beni Suef University projects and directed the renovation of the Food Industries Chamber Headquarters on Corniche El-Nile, Cairo (2018–2024).',
    metrics: [
      { label: 'University Role', value: 'Technical Office Mgr' },
      { label: 'HQ Renovation', value: 'Food Industries Chamber' },
      { label: 'HQ Location', value: '1195 Corniche El-Nile' },
      { label: 'Period', value: '2018 – Oct 2024' },
    ],
    challenge:
      'Managed shop drawings, BOQ verification, variation orders, and live institutional renovation without disrupting executive operations.',
    codes: 'Beni Suef University · Chamber of Food Industries (FEI) · Art City Engineering Consultancy',
  },
  stoda: {
    id: 'stoda',
    wing: 'masterplan',
    stop: 1,
    title: 'STODA Complex & Midway Housing (25 Bldgs)',
    image: '../assets/projects/stoda-ilcazar.jpg',
    secondaryImage: '../assets/projects/stoda-wc.webp',
    alt: 'Aerial view of STODA Mixed-Use Complex in Sheraton Cairo showing circular commercial plaza and residential buildings',
    summary:
      'Supervised two flagship Ministry of Defense mega-developments in Joint Venture with Alex Consult (Dr. Mohamed Taher Hashem): STODA mixed-use complex (commercial, administrative & hotel-residential on Sa’eqa Street) and Midway Housing (25 residential buildings in Mokattam).',
    metrics: [
      { label: 'STODA Scale', value: '119 Feddan · Sheraton' },
      { label: 'Midway Scope', value: '25 Buildings · Mokattam' },
      { label: 'Authority', value: 'Ministry of Defense' },
      { label: 'Supervision', value: 'Alex Consult JV' },
    ],
    challenge:
      'Coordinated multi-contractor structural execution, architectural finishes, and site infrastructure across large-scale residential and mixed-use footprints.',
    codes: 'Ministry of Defense · Alex Consult JV · STODA Sa’eqa St · Midway Mokattam (25 Bldgs)',
  },
  theview: {
    id: 'theview',
    wing: 'masterplan',
    stop: 2,
    title: 'The View Hurghada, Tabarak City & Lavita 5★',
    image: '../assets/projects/the-view-hurghada-b.webp',
    alt: 'The View Hurghada pool deck overlooking palm-lined private Red Sea beach and pier',
    summary:
      'Owner’s Representative for Misr Kuwaiti Company delivering The View Hurghada — a complete mountain-slope residential tourist village (main building, Nubian village, villas, pools, landscaping, pedestrian bridges) — following leadership of Lavita 5-Star Hotel (Sharm El-Sheikh) and Tabarak City (Ring Road).',
    metrics: [
      { label: 'The View (07–10)', value: 'Mountain-Slope Resort' },
      { label: 'Lavita (06–07)', value: '5-Star Hotel · Sharm' },
      { label: 'Tabarak (04–06)', value: 'Ring Road · Utilities' },
      { label: 'Masters HQ', value: 'Hurghada (2010–2012)' },
    ],
    challenge:
      'Engineered terraced hillside grading, pedestrian bridges, resort pool decks, and complete utility networks (water, sewage, firefighting) across Red Sea and Cairo masterplans.',
    codes: 'Misr Kuwaiti Co. · Sharm Tourism Dev. · Tabarak Holding Group · Al-Bahr Al-Mutawasset',
  },
};

const PROJECT_ORDER = ['arqa', 'bureau175', 'bureau58', 'mastro', 'hospital', 'benisuef', 'stoda', 'theview'];
const SKY_MODES = ['auto', 'night', 'day', 'wire'];
const SKY_LABELS = { auto: 'Auto', night: 'Night', day: 'Day', wire: 'Wire' };

/* ---------- Build 4 Branching Project Flight Paths from Arrival Hub ---------- */
function buildWingPath(wing, localCam, localLook, stops) {
  const rotY = THREE.MathUtils.degToRad(wing.angleDeg);
  const hubLookBiasX = -Math.sin(rotY) * 4.2;
  const camPoints = [
    [0, 14.2, 46],
    ...localCam.map(([x, y, z]) => wingToWorld(rotY, x, y, z)),
  ];
  const lookPoints = [
    [hubLookBiasX, 4.8, -30],
    ...localLook.map(([x, y, z]) => wingToWorld(rotY, x, y, z)),
  ];
  const ribbonPoints = [
    [HUB.x, 0.16, HUB.z],
    wingToWorld(rotY, 0, 0.16, -24),
    wingToWorld(rotY, 0, 0.16, -68),
    wingToWorld(rotY, 0, 0.16, -118),
    wingToWorld(rotY, 0, 0.16, -158),
  ];
  return {
    id: wing.id,
    rotY,
    ribbonColor: wing.colorHex,
    ribbonPoints,
    camPoints,
    lookPoints,
    signpostPos: wingToWorld(rotY, 0, 4.9, -28),
    stops,
  };
}

const PATHS = {
  corporate: buildWingPath(
    WINGS.corporate,
    [
      [2.6, 6.4, -40],
      [-2.4, 6.4, -82],
      [9.5, 30.0, -124],
      [6.5, 16.5, -134],
    ],
    [
      [0, 6.2, -62],
      [0, 6.2, -104],
      [0, 48.0, -168],
      [0, 32.0, -168],
    ],
    [
      {
        dock: 'Hub',
        timeLabel: 'Line 01 · Dawn · 1992–Now',
        spec: 'Head of Engineering · ARQA',
        elev: '34+ YRS',
        title: 'Eng. Hazem Mahmoud',
        copy: 'B.Sc. Civil & Structural Engineering (Ain Shams, 1991). Click any of the 4 glowing 3D lines or scroll forward to fly the ARQA & Bureau 175 wing.',
        showStats: true,
        fallback: '../assets/projects/bureau-175-alshams.jpg',
        actions: [
          { label: 'Fly ARQA & B175', kind: 'solid', jump: 1 },
          { label: 'Full CV (1992–Now)', kind: 'ghost', practice: true },
        ],
      },
      {
        dock: 'ARQA',
        timeLabel: 'Morning · Oct 2024–Present',
        spec: 'ARQA Development Group',
        elev: '2024–NOW',
        title: 'ARQA — I Business Park',
        copy: 'Leading all engineering departments at ARQA Development Group across New Administrative Capital smart towers, Annex 26, and Ritz New Zayed.',
        fallback: '../assets/projects/arqa-ext2.webp',
        actions: [
          { label: 'Inspect ARQA', kind: 'solid', spec: 'arqa' },
          { label: 'Next: Bureau 175', kind: 'ghost', jump: 2 },
        ],
      },
      {
        dock: 'B175',
        timeLabel: 'Midday · 2012–2017 · LEED Gold',
        spec: 'Siemens · Mercedes · Uber',
        elev: '240M EGP',
        title: 'Bureau 175 — Fifth Settlement',
        copy: "Owner's Representative (Everest / Al Shams) for the LEED Gold Certified corporate HQ on Road 90 South hosting Siemens, Mercedes-Benz, Uber & ESRI.",
        autoXray: true,
        fallback: '../assets/projects/bureau-175-alshams.jpg',
        actions: [
          { label: 'Inspect Bureau 175', kind: 'solid', spec: 'bureau175' },
          { label: 'Exterior facade', kind: 'ghost', xray: true },
        ],
      },
      {
        dock: 'Crown',
        timeLabel: 'Golden Hour · High-Rise Wing',
        spec: 'Structural Core & Curtain Wall',
        elev: '+168.0m',
        title: 'Executive Tower Leadership',
        copy: '34+ years combining structural concrete specialization (Ain Shams 1991) with LEED Gold sustainability and multinational corporate delivery.',
        fallback: '../assets/projects/bureau-175-15.jpg',
        actions: [
          { label: 'Inspect Bureau 175', kind: 'solid', spec: 'bureau175' },
          { label: 'Wing summary', kind: 'ghost', jump: 4 },
        ],
      },
      {
        dock: 'Specs',
        timeLabel: 'Midnight · Corporate & Towers',
        spec: 'New Cairo · New Admin. Capital',
        elev: 'LINE 01',
        title: 'ARQA & Bureau 175 Wing',
        copy: 'Explore full career milestones from 1992 to Present or jump across to the Bureau 58 & Mastro Mall wing.',
        showCreatorStrip: true,
        fallback: '../assets/projects/bureau-175-alshams.jpg',
        actions: [
          { label: 'Full CV & Contact', kind: 'solid', practice: true },
          { label: 'Next: B58 & Mall', kind: 'ghost', path: 'commercial', startAt: 1 },
          { label: 'Copy phone', kind: 'ghost', copyPhone: true },
        ],
      },
    ]
  ),

  commercial: buildWingPath(
    WINGS.commercial,
    [
      [-2.4, 6.4, -40],
      [2.6, 6.3, -82],
      [-12.5, 31.0, -124],
      [5.5, 11.5, -132],
    ],
    [
      [0, 6.1, -62],
      [0, 6.1, -104],
      [-4.0, 14.0, -164],
      [0, 10.5, -164],
    ],
    [
      {
        dock: 'Hub',
        timeLabel: 'Line 02 · Dawn · Business Parks',
        spec: 'Bureau 58 · Maestro Mall · HQs',
        elev: '31K m²',
        title: 'Bureau 58 & Mastro Mall',
        copy: "Locked onto the Commercial wing. Scroll forward to visit Bureau 58 (AstraZeneca, L'Oréal, Coca-Cola) and Maestro Mall in the New Administrative Capital.",
        showStats: true,
        fallback: '../assets/projects/bureau-58-alshams.jpg',
        actions: [
          { label: 'Fly Commercial line', kind: 'solid', jump: 1 },
          { label: 'Inspect Bureau 58', kind: 'ghost', spec: 'bureau58' },
        ],
      },
      {
        dock: 'B58',
        timeLabel: 'Morning · Opposite AUC',
        spec: "31,000 m² · AstraZeneca · L'Oréal",
        elev: '5TH SETT.',
        title: 'Bureau 58 Business Park',
        copy: "Oversaw construction & corporate delivery for Bureau 58 opposite AUC — home to AstraZeneca, L'Oréal Egypt, and Coca-Cola headquarters.",
        fallback: '../assets/projects/bureau-58-alshams.jpg',
        actions: [
          { label: 'Inspect Bureau 58', kind: 'solid', spec: 'bureau58' },
          { label: 'Next: Mastro Mall', kind: 'ghost', jump: 2 },
        ],
      },
      {
        dock: 'Mastro',
        timeLabel: 'Midday · 2018–2024 · Alex Consult JV',
        spec: 'Downtown · New Capital',
        elev: 'G + 5F',
        title: 'Maestro (Mastro) Mall',
        copy: 'Supervised structural execution and glass-facade retail delivery in Downtown New Administrative Capital in Joint Venture with Alex Consult.',
        fallback: '../assets/projects/mastro-mall.webp',
        actions: [
          { label: 'Inspect Mastro Mall', kind: 'solid', spec: 'mastro' },
          { label: 'Aerial complex pass', kind: 'ghost', jump: 3 },
        ],
      },
      {
        dock: 'HQs',
        timeLabel: 'Golden Hour · Corporate Portfolio',
        spec: 'Seif Heikal · Hindawi · Masters',
        elev: '2010–2024',
        title: 'Administrative HQs Across Egypt',
        copy: 'Includes Seif Heikal Companies Bldg 233 (Fifth Settlement), Hindawi Publishing HQ (Cairo), and Masters Travelers HQ (Hurghada).',
        fallback: '../assets/projects/bureau-58-b.jpg',
        actions: [
          { label: 'Inspect Bureau 58', kind: 'solid', spec: 'bureau58' },
          { label: 'Wing summary', kind: 'ghost', jump: 4 },
        ],
      },
      {
        dock: 'Specs',
        timeLabel: 'Midnight · Commercial Wing',
        spec: 'Everest · Al Shams · Alex Consult',
        elev: 'LINE 02',
        title: 'Commercial & Corporate Parks',
        copy: 'From turnkey headquarters finishing to multi-building business parks and New Capital retail landmarks.',
        showCreatorStrip: true,
        fallback: '../assets/projects/bureau-58-alshams.jpg',
        actions: [
          { label: 'Full CV & Contact', kind: 'solid', practice: true },
          { label: 'Next: Medical wing', kind: 'ghost', path: 'medical', startAt: 1 },
          { label: 'Copy phone', kind: 'ghost', copyPhone: true },
        ],
      },
    ]
  ),

  medical: buildWingPath(
    WINGS.medical,
    [
      [2.4, 6.4, -40],
      [-2.4, 6.3, -82],
      [7.8, 12.2, -124],
      [-5.2, 10.0, -134],
    ],
    [
      [0, 6.1, -62],
      [0, 6.1, -104],
      [0, 8.8, -164],
      [0, 8.2, -164],
    ],
    [
      {
        dock: 'Hub',
        timeLabel: 'Line 03 · Dawn · Healthcare & Civic',
        spec: 'Hospitals · Cardiac · University',
        elev: 'CLINICAL',
        title: 'Healthcare & Institutional',
        copy: 'Locked onto the Medical & Institutional wing — Egyptian Union Hospital (EFCBC), Maadi Cardiovascular Center, Beni Suef University, and Food Industries Chamber HQ.',
        showStats: true,
        fallback: '../assets/hospital.png',
        actions: [
          { label: 'Fly Medical line', kind: 'solid', jump: 1 },
          { label: 'Inspect Hospital', kind: 'ghost', spec: 'hospital' },
        ],
      },
      {
        dock: 'Hospital',
        timeLabel: 'Morning · New Cairo & Maadi',
        spec: 'EFCBC Hospital · Cardiac Center',
        elev: '2012–2024',
        title: 'Egyptian Union Hospital & Maadi Cardiac',
        copy: 'Managed construction of Egyptian Union Hospital (near Air Hospital; Consultant: ACE Moharram Bakhoum) and converted a Maadi building into a Cardiovascular Center.',
        fallback: '../assets/hospital.png',
        actions: [
          { label: 'Inspect Healthcare', kind: 'solid', spec: 'hospital' },
          { label: 'Next: Beni Suef Uni', kind: 'ghost', jump: 2 },
        ],
      },
      {
        dock: 'Campus',
        timeLabel: 'Midday · Institutional Technical Office',
        spec: 'Beni Suef Uni · Corniche El-Nile',
        elev: 'CIVIC HQ',
        title: 'Beni Suef Univ. & Food Chamber HQ',
        copy: 'Technical Office Manager (part-time) for Beni Suef University and full renovation delivery for the Food Industries Chamber HQ on Corniche El-Nile.',
        fallback: '../assets/projects/beni-suef-uni.jpg',
        actions: [
          { label: 'Inspect Civic', kind: 'solid', spec: 'benisuef' },
          { label: 'Cantilevered suites', kind: 'ghost', jump: 3 },
        ],
      },
      {
        dock: 'Suites',
        timeLabel: 'Golden Hour · Clinical Precision',
        spec: 'Medical Budgets & Structural Rehab',
        elev: 'MEP / ISO',
        title: 'Medical Facility Design & Budgeting',
        copy: 'Designed, budgeted, and structurally adapted specialized medical centers with strict MEP, infection control, and life-safety compliance.',
        fallback: '../assets/medcenter.png',
        actions: [
          { label: 'Inspect Healthcare', kind: 'solid', spec: 'hospital' },
          { label: 'Wing summary', kind: 'ghost', jump: 4 },
        ],
      },
      {
        dock: 'Specs',
        timeLabel: 'Midnight · Medical & Civic Wing',
        spec: 'ACE Moharram Bakhoum · FEI · BSU',
        elev: 'LINE 03',
        title: 'Healthcare & Public Institutions',
        copy: 'Delivering hospitals, cardiovascular conversions, university technical offices, and Nile-front headquarters.',
        showCreatorStrip: true,
        fallback: '../assets/projects/beni-suef-uni.jpg',
        actions: [
          { label: 'Full CV & Contact', kind: 'solid', practice: true },
          { label: 'Next: Resorts wing', kind: 'ghost', path: 'masterplan', startAt: 1 },
          { label: 'Copy phone', kind: 'ghost', copyPhone: true },
        ],
      },
    ]
  ),

  masterplan: buildWingPath(
    WINGS.masterplan,
    [
      [-2.6, 6.8, -40],
      [2.6, 7.2, -82],
      [-9.0, 26.0, -118],
      [6.5, 14.5, -130],
    ],
    [
      [0, 6.0, -62],
      [0, 6.0, -104],
      [0, 4.2, -162],
      [0, 5.5, -166],
    ],
    [
      {
        dock: 'Hub',
        timeLabel: 'Line 04 · Dawn · Mega-Projects',
        spec: 'STODA · Midway · View Hurghada',
        elev: '119 FED.',
        title: 'Compounds & Red Sea Resorts',
        copy: 'Locked onto the Masterplans & Resorts wing — STODA Complex, Midway Housing (25 buildings), The View Hurghada, Tabarak City, and Lavita 5-Star Hotel.',
        showStats: true,
        fallback: '../assets/projects/stoda-ilcazar.jpg',
        actions: [
          { label: 'Fly Resorts line', kind: 'solid', jump: 1 },
          { label: 'Inspect STODA', kind: 'ghost', spec: 'stoda' },
        ],
      },
      {
        dock: 'STODA',
        timeLabel: 'Morning · Ministry of Defense · JV',
        spec: '119 Feddan · 25 Bldgs',
        elev: '2018–2024',
        title: 'STODA & Midway Mokattam',
        copy: "Supervised STODA mixed-use complex (Sa'eqa St) and Midway Housing (25 buildings, Mokattam) for the Ministry of Defense with Alex Consult JV.",
        fallback: '../assets/projects/stoda-ilcazar.jpg',
        actions: [
          { label: 'Inspect STODA', kind: 'solid', spec: 'stoda' },
          { label: 'Next: The View', kind: 'ghost', jump: 2 },
        ],
      },
      {
        dock: 'The View',
        timeLabel: 'Midday · 2007–2010 · Red Sea',
        spec: 'Misr Kuwaiti · Hurghada · Sharm',
        elev: 'RESORTS',
        title: 'The View Hurghada & Lavita 5★',
        copy: "Owner's Representative executing The View mountain-slope village in Hurghada (villas, Nubian village, pools, bridges) plus Lavita 5-Star Hotel in Sharm El-Sheikh.",
        fallback: '../assets/projects/the-view-hurghada-b.webp',
        actions: [
          { label: 'Inspect Resorts', kind: 'solid', spec: 'theview' },
          { label: 'Aerial masterplan', kind: 'ghost', jump: 3 },
        ],
      },
      {
        dock: 'Aerial',
        timeLabel: 'Golden Hour · Infrastructure & Villas',
        spec: 'Tabarak City · Art City · Mafa',
        elev: '1992–2006',
        title: 'Tabarak City & Civil Infrastructure',
        copy: 'Concrete, finishing, procurement & full utility networks (water, sewage, firefighting) for Tabarak City (Ring Road) and turnkey villas & factories.',
        fallback: '../assets/projects/stoda-wc.webp',
        actions: [
          { label: 'Inspect Resorts', kind: 'solid', spec: 'theview' },
          { label: 'Wing summary', kind: 'ghost', jump: 4 },
        ],
      },
      {
        dock: 'Specs',
        timeLabel: 'Midnight · 34 Years of Landmarks',
        spec: 'New Cairo · Red Sea · Sharm',
        elev: 'LINE 04',
        title: 'Eng. Hazem Mahmoud Ahmed',
        copy: 'Head of Engineering Departments (ARQA Development Group) · First Settlement, New Cairo · 01222483335 / 01064448579.',
        showCreatorStrip: true,
        fallback: '../assets/projects/the-view-hurghada-b.webp',
        actions: [
          { label: 'Full CV & Contact', kind: 'solid', practice: true },
          { label: 'Back to ARQA line', kind: 'ghost', path: 'corporate', startAt: 1 },
          { label: 'Copy phone', kind: 'ghost', copyPhone: true },
        ],
      },
    ]
  ),
};

/* ---------- Live Auto Time-of-Day Keyframes ---------- */
const AUTO_SKY_KEYS = [
  {
    t: 0.0, name: 'DAWN', polarity: 'night',
    zenith: new THREE.Color(0x111c36), mid: new THREE.Color(0x475578), horizon: new THREE.Color(0xdc9866),
    glow: new THREE.Color(0xffbe7d), glowStrength: 0.62,
    fog: new THREE.Color(0x323952), fogDensity: 0.0038,
    hemiSky: new THREE.Color(0xb8a4c2), hemiGround: new THREE.Color(0x282733),
    key: new THREE.Color(0xffc994), keyInt: 1.5, rim: new THREE.Color(0x7d96c4), rimInt: 0.9,
    sunX: 112, sunY: 22, sunAlpha: 0.88,
    moonX: -82, moonY: -24, moonAlpha: 0.0,
    stars: 0.25, emissive: 0.45, useDayMap: false, floorRough: 0.78,
  },
  {
    t: 0.25, name: 'MORNING', polarity: 'day',
    zenith: new THREE.Color(0x3872b2), mid: new THREE.Color(0x88b9e2), horizon: new THREE.Color(0xede9df),
    glow: new THREE.Color(0xffe8ba), glowStrength: 0.58,
    fog: new THREE.Color(0xdce5ef), fogDensity: 0.0032,
    hemiSky: new THREE.Color(0xe0f0ff), hemiGround: new THREE.Color(0xc4ccd4),
    key: new THREE.Color(0xfff5e0), keyInt: 2.2, rim: new THREE.Color(0x8ebae2), rimInt: 0.95,
    sunX: 78, sunY: 64, sunAlpha: 1.0,
    moonX: -94, moonY: -36, moonAlpha: 0.0,
    stars: 0.0, emissive: 0.0, useDayMap: true, floorRough: 0.86,
  },
  {
    t: 0.5, name: 'MIDDAY', polarity: 'day',
    zenith: new THREE.Color(0x2862a6), mid: new THREE.Color(0x7db1df), horizon: new THREE.Color(0xe6eef6),
    glow: new THREE.Color(0xfff6dd), glowStrength: 0.55,
    fog: new THREE.Color(0xdbe6f0), fogDensity: 0.0029,
    hemiSky: new THREE.Color(0xffffff), hemiGround: new THREE.Color(0xc9d2da),
    key: new THREE.Color(0xfffbf0), keyInt: 2.45, rim: new THREE.Color(0x9ac4e8), rimInt: 1.0,
    sunX: 18, sunY: 102, sunAlpha: 1.0,
    moonX: -102, moonY: -40, moonAlpha: 0.0,
    stars: 0.0, emissive: 0.0, useDayMap: true, floorRough: 0.88,
  },
  {
    t: 0.75, name: 'GOLDEN', polarity: 'day',
    zenith: new THREE.Color(0x26416c), mid: new THREE.Color(0xb68568), horizon: new THREE.Color(0xf0ad66),
    glow: new THREE.Color(0xffc67d), glowStrength: 0.74,
    fog: new THREE.Color(0xbe9a88), fogDensity: 0.0036,
    hemiSky: new THREE.Color(0xffdfbf), hemiGround: new THREE.Color(0x6e625c),
    key: new THREE.Color(0xffc88a), keyInt: 2.1, rim: new THREE.Color(0x88a2cc), rimInt: 0.85,
    sunX: -84, sunY: 26, sunAlpha: 0.96,
    moonX: 74, moonY: -12, moonAlpha: 0.0,
    stars: 0.1, emissive: 0.26, useDayMap: true, floorRough: 0.84,
  },
  {
    t: 1.0, name: 'MIDNIGHT', polarity: 'night',
    zenith: new THREE.Color(0x030711), mid: new THREE.Color(0x0c182c), horizon: new THREE.Color(0x1a2840),
    glow: new THREE.Color(0x9fb8e0), glowStrength: 0.38,
    fog: new THREE.Color(0x0d1626), fogDensity: 0.004,
    hemiSky: new THREE.Color(0x8aa8d4), hemiGround: new THREE.Color(0x161c26),
    key: new THREE.Color(0xdfebff), keyInt: 1.8, rim: new THREE.Color(0xd9b878), rimInt: 0.95,
    sunX: -120, sunY: -42, sunAlpha: 0.0,
    moonX: -46, moonY: 76, moonAlpha: 1.0,
    stars: 0.95, emissive: 0.92, useDayMap: false, floorRough: 0.78,
  },
];

const LOCKED_SKY = {
  night: AUTO_SKY_KEYS[4],
  day: { ...AUTO_SKY_KEYS[2], sunX: 54, sunY: 82, name: 'DAY' },
  wire: {
    t: 0, name: 'WIRE', polarity: 'wire',
    zenith: new THREE.Color(0x030e1c), mid: new THREE.Color(0x082240), horizon: new THREE.Color(0x113a66),
    glow: new THREE.Color(0x58c4f6), glowStrength: 0.34,
    fog: new THREE.Color(0x081e38), fogDensity: 0.0044,
    hemiSky: new THREE.Color(0x58c4f6), hemiGround: new THREE.Color(0x051120),
    key: new THREE.Color(0xa6e3ff), keyInt: 1.45, rim: new THREE.Color(0x58c4f6), rimInt: 1.45,
    sunX: 84, sunY: -40, sunAlpha: 0.0,
    moonX: -52, moonY: 62, moonAlpha: 0.25,
    stars: 0.28, emissive: 0.08, useDayMap: false, floorRough: 0.82,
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
  pathId: 'corporate',
  skyMode: 'auto',
  activePolarity: 'night',
  activeStop: 0,
  xray: false,
  specId: 'arqa',
  lastFocused: null,
};

let switchPath3D = () => {};

function jumpToStop(idx) {
  const clamped = Math.max(0, Math.min(MAX_STOP, idx));
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (clamped / MAX_STOP) * maxScroll;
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

function createSignpostTexture(num, label, colorCss, maxAniso = 4) {
  const c = document.createElement('canvas');
  c.width = 680;
  c.height = 176;
  const ctx = c.getContext('2d');

  const r = 56;
  const x = 18; const y = 20; const w = 644; const h = 136;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();

  ctx.fillStyle = 'rgba(10, 15, 24, 0.9)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = colorCss;
  ctx.stroke();

  ctx.fillStyle = colorCss;
  ctx.beginPath();
  ctx.arc(70, 88, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 36px "JetBrains Mono", monospace';
  ctx.fillStyle = colorCss;
  ctx.textBaseline = 'middle';
  ctx.fillText(num, 102, 89);

  ctx.font = '700 44px "Sora", "Segoe UI", sans-serif';
  ctx.fillStyle = '#F5F7FA';
  ctx.fillText(label, 174, 90);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createHelipadTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#242c38';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#58C4F6';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 102, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#F5F7FA';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(86, 70); ctx.lineTo(86, 186);
  ctx.moveTo(170, 70); ctx.lineTo(170, 186);
  ctx.moveTo(86, 128); ctx.lineTo(170, 128);
  ctx.stroke();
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
      if (seed > 0.6) {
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
  t.repeat.set(48, 48);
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

/* ---------- Full-Viewport 4-Line Three.js World ---------- */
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

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 620);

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
    new THREE.SphereGeometry(380, 40, 28),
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

  /* Celestial Group: Stars + Moon + Radiant Sun */
  const celestialGroup = new THREE.Group();
  scene.add(celestialGroup);

  const starCount = 440;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.14 + Math.random() * 0.86);
    const r = 285 + Math.random() * 25;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    map: createGlowSpriteTexture('rgba(255,255,255,1)', 'rgba(215,230,255,0.55)'),
    size: 2.5, transparent: true, opacity: skyInit.stars, depthWrite: false, fog: false,
    blending: THREE.AdditiveBlending,
  });
  celestialGroup.add(new THREE.Points(starGeo, starMat));

  const moonGroup = new THREE.Group();
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(8.6, 36, 36),
    new THREE.MeshBasicMaterial({ map: createMoonTexture(), color: 0xf4f7fc, fog: false, toneMapped: false })
  );
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(215,232,255,0.48)', 'rgba(115,155,215,0.16)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending,
    })
  );
  moonHalo.scale.set(54, 54, 1);
  moonGroup.add(moonMesh, moonHalo);
  celestialGroup.add(moonGroup);

  const sunGroup = new THREE.Group();
  const sunCore = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,255,244,1)', 'rgba(255,240,184,0.92)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false,
    })
  );
  sunCore.scale.set(30, 30, 1);
  const sunInnerGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,248,214,0.78)', 'rgba(255,208,120,0.32)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending,
    })
  );
  sunInnerGlow.scale.set(72, 72, 1);
  const sunOuterGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(255,224,158,0.36)', 'rgba(255,190,104,0.12)'),
      transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending,
    })
  );
  sunOuterGlow.scale.set(156, 156, 1);
  sunGroup.add(sunOuterGlow, sunInnerGlow, sunCore);
  celestialGroup.add(sunGroup);

  /* Lights */
  const hemi = new THREE.HemisphereLight(skyInit.hemiSky, skyInit.hemiGround, 0.98);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(skyInit.key, skyInit.keyInt);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(skyInit.rim, skyInit.rimInt);
  rimLight.position.set(-54, 34, 40);
  scene.add(rimLight);

  /* Wide Plaza Floor */
  const gridTex = {
    night: createGridTexture('rgba(217,184,120,0.2)', 'rgba(130,152,185,0.08)', '#090e16'),
    day: createGridTexture('rgba(26,77,124,0.16)', 'rgba(110,128,148,0.13)', '#dfe5ec'),
    wire: createGridTexture('rgba(88,196,246,0.38)', 'rgba(38,98,158,0.2)', '#06182c'),
  };
  const floorMat = new THREE.MeshStandardMaterial({ map: gridTex.night, roughness: 0.78, metalness: 0.08 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(760, 760), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  /* Shared Materials */
  const activeAccentColor = new THREE.Color(WINGS.corporate.colorHex);
  const accentMat = new THREE.MeshBasicMaterial({ color: activeAccentColor.clone() });
  const accentLineMat = new THREE.LineBasicMaterial({ color: activeAccentColor.clone(), transparent: true, opacity: 0.55 });
  const bMaps = createBuildingMaps();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  Object.values(bMaps).forEach((t) => { t.anisotropy = maxAniso; });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdce4f0, map: bMaps.nightMap, emissive: new THREE.Color(0xffffff), emissiveMap: bMaps.emissiveMap,
    emissiveIntensity: 0.48, roughnessMap: bMaps.roughnessMap, roughness: 0.85,
    bumpMap: bMaps.bumpMap, bumpScale: 0.08, metalness: 0.58,
  });
  const podiumMat = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.72, metalness: 0.14 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x454f60, roughness: 0.38, metalness: 0.65 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x353c48, roughness: 0.78, metalness: 0.08 });
  const villaGlassMat = new THREE.MeshStandardMaterial({
    color: 0xaad0ee, emissive: new THREE.Color(0xffd79e), emissiveIntensity: 0.45, roughness: 0.22, metalness: 0.5,
  });
  const parkMat = new THREE.MeshStandardMaterial({ color: 0x1e4a38, roughness: 0.9, metalness: 0.02 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x194d66, emissive: new THREE.Color(0x0c2c3c), emissiveIntensity: 0.35, roughness: 0.12, metalness: 0.75,
  });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x245d44, roughness: 0.86, metalness: 0.04 });
  const wireSwitchableMats = [glassMat, podiumMat, trimMat, stoneMat, villaGlassMat, parkMat, waterMat, foliageMat];

  const bEdgeMat = new THREE.LineBasicMaterial({ color: activeAccentColor.clone(), transparent: true, opacity: 0.14 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff4a4a, fog: false });
  const beaconMeshes = [];

  function addEdgeOutline(parent, geo, x = 0, y = 0, z = 0, edgeMat = bEdgeMat) {
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
    l.position.set(x, y, z);
    parent.add(l);
  }

  /* Central Arrival Hub Rings */
  const hubGroup = new THREE.Group();
  hubGroup.position.set(HUB.x, 0, HUB.z);
  const hubPad = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 9.4, 0.26, 64), podiumMat);
  hubPad.position.y = 0.13;
  const hubRingOuter = new THREE.Mesh(new THREE.RingGeometry(8.6, 9.1, 72), accentMat);
  hubRingOuter.rotation.x = -Math.PI / 2;
  hubRingOuter.position.y = 0.28;
  const hubRingInner = new THREE.Mesh(
    new THREE.RingGeometry(4.8, 5.1, 64),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
  );
  hubRingInner.rotation.x = -Math.PI / 2;
  hubRingInner.position.y = 0.28;
  hubGroup.add(hubPad, hubRingOuter, hubRingInner);
  scene.add(hubGroup);

  /* Shared Monolith Builder */
  const loader = new THREE.TextureLoader();
  function loadTex(url) {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  }
  const monolithFrameMat = new THREE.MeshStandardMaterial({ color: 0x252c38, roughness: 0.32, metalness: 0.65 });
  const xrayCageMat = new THREE.LineBasicMaterial({ color: 0x58c4f6, transparent: true, opacity: 0 });
  const interactiveMeshes = [];
  const monolithEntries = [];
  let b175AltOverlayMat = null;
  let b175XrayCage = null;
  let heroTowerXrayCage = null;

  function buildWingMonolith(parent, { id, url, altUrl = null, colorHex, lx = 0, lz = -62, rotY = 0, rotX = 0, w = 8.8, h = 5.1, elev = 6.0, style = 'standard' }) {
    const lineEdgeMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85 });
    const lineSolidMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const root = new THREE.Group();
    root.position.set(lx, elev, lz);
    root.rotation.set(rotX, rotY, 0);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.42, h + 0.42, 0.36), monolithFrameMat);
    housing.userData.projectId = id;
    root.add(housing);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: loadTex(url) }));
    screen.position.z = 0.2;
    screen.userData.projectId = id;
    root.add(screen);
    const brackets = new THREE.LineSegments(createCornerBrackets(w + 0.9, h + 0.9, 0.8), lineEdgeMat);
    brackets.position.z = 0.56;
    root.add(brackets);
    root.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.44)), lineEdgeMat));

    if (style === 'xray' && altUrl) {
      b175AltOverlayMat = new THREE.MeshBasicMaterial({ map: loadTex(altUrl), transparent: true, opacity: 0 });
      const xp = new THREE.Mesh(new THREE.PlaneGeometry(w, h), b175AltOverlayMat);
      xp.position.z = 0.22;
      root.add(xp);
      b175XrayCage = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 1.4, h + 1.8, 1.8, 4, 6, 1)), xrayCageMat);
      b175XrayCage.position.z = 0.25;
      root.add(b175XrayCage);
    } else if (style === 'fins') {
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.11, h + 1.1, 0.6), monolithFrameMat);
        fin.position.set(i * (w / 6.3), 0, -0.35);
        root.add(fin);
      }
    } else if (style === 'cantilever') {
      const tb = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, 0.16, 0.7), monolithFrameMat);
      tb.position.set(0.55, h / 2 + 0.55, 0.08);
      const sb = new THREE.Mesh(new THREE.BoxGeometry(0.16, h + 0.85, 0.7), monolithFrameMat);
      sb.position.set(w / 2 + 1.35, 0.15, 0.08);
      root.add(tb, sb);
    } else if (style === 'contour') {
      const c1 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 2.2, 0.06, h + 2.0)), lineEdgeMat);
      c1.rotation.x = Math.PI / 2; c1.position.z = -1.0; root.add(c1);
      const c2 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 3.8, 0.06, h + 3.4)), lineEdgeMat);
      c2.rotation.x = Math.PI / 2; c2.position.z = -1.9; root.add(c2);
    }

    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([lx, 0.18, lz, lx, elev - h / 2 - 0.35, lz]), 3));
    parent.add(new THREE.Line(tGeo, lineEdgeMat));
    const bRing = new THREE.Mesh(new THREE.RingGeometry(w * 0.22, w * 0.24, 48), lineSolidMat);
    bRing.rotation.x = -Math.PI / 2;
    bRing.position.set(lx, 0.05, lz);
    parent.add(bRing);

    const entry = { id, root, baseZ: lz, hovered: false };
    monolithEntries.push(entry);
    screen.userData.entry = entry;
    housing.userData.entry = entry;
    interactiveMeshes.push(screen, housing);
    parent.add(root);
  }

  /* Skyscraper Builder for Corporate Wing */
  function addSkyscraper(parent, { x, z, w, d, h, type = 'setback', accentHex = 0xd9b878 }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const localAccent = new THREE.MeshBasicMaterial({ color: accentHex });
    const podH = Math.min(4.8, h * 0.13);
    const pod = new THREE.Mesh(new THREE.BoxGeometry(w + 1.3, podH, d + 1.3), podiumMat);
    pod.position.y = podH / 2;
    g.add(pod);
    const podCap = new THREE.Mesh(new THREE.BoxGeometry(w + 1.6, 0.32, d + 1.6), trimMat);
    podCap.position.y = podH + 0.16;
    g.add(podCap);
    let topY = podH + 0.32;

    if (type === 'octagonal') {
      const r = Math.min(w, d) * 0.56;
      const sH = h * 0.72;
      const geo = new THREE.CylinderGeometry(r * 0.94, r, sH, 8);
      const shaft = new THREE.Mesh(geo, glassMat);
      shaft.position.y = topY + sH / 2;
      g.add(shaft);
      addEdgeOutline(g, geo, 0, topY + sH / 2, 0);
      const uH = h * 0.14;
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.64, r * 0.82, uH, 8), glassMat);
      upper.position.y = topY + sH + uH / 2;
      g.add(upper);
      topY += sH + uH;
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.36, 8), localAccent);
      crown.position.y = topY + 0.18;
      g.add(crown);
    } else if (type === 'fins') {
      const sH = h * 0.82;
      const geo = new THREE.BoxGeometry(w, sH, d);
      const shaft = new THREE.Mesh(geo, glassMat);
      shaft.position.y = topY + sH / 2;
      g.add(shaft);
      addEdgeOutline(g, geo, 0, topY + sH / 2, 0);
      const finCount = Math.max(3, Math.floor(w / 2.2));
      for (let i = 0; i < finCount; i++) {
        const fx = -w / 2 + 0.45 + (i / (finCount - 1)) * (w - 0.9);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.22, sH + 0.9, d + 0.65), trimMat);
        fin.position.set(fx, topY + sH / 2 + 0.45, 0);
        g.add(fin);
      }
      topY += sH + 0.9;
    } else if (type === 'twins') {
      const tW = w * 0.46;
      const h1 = h * 0.86;
      const h2 = h * 0.76;
      const offset = w * 0.4;
      [-1, 1].forEach((side, idx) => {
        const th = idx === 0 ? h1 : h2;
        const geo = new THREE.BoxGeometry(tW, th, d * 0.9);
        const t = new THREE.Mesh(geo, glassMat);
        t.position.set(side * offset, topY + th / 2, 0);
        g.add(t);
        addEdgeOutline(g, geo, side * offset, topY + th / 2, 0);
      });
      const bY = topY + h2 * 0.66;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(offset * 2.0, 2.1, d * 0.48), glassMat);
      bridge.position.set(0, bY, 0);
      g.add(bridge);
      topY += h1 + 0.8;
    } else {
      const t1H = h * 0.56;
      const t1Geo = new THREE.BoxGeometry(w, t1H, d);
      const t1 = new THREE.Mesh(t1Geo, glassMat);
      t1.position.y = topY + t1H / 2;
      g.add(t1);
      addEdgeOutline(g, t1Geo, 0, topY + t1H / 2, 0);
      topY += t1H;
      const t2H = h * 0.24;
      const t2Geo = new THREE.BoxGeometry(w * 0.78, t2H, d * 0.78);
      const t2 = new THREE.Mesh(t2Geo, glassMat);
      t2.position.y = topY + t2H / 2;
      g.add(t2);
      addEdgeOutline(g, t2Geo, 0, topY + t2H / 2, 0);
      topY += t2H;
      const t3H = h * 0.14;
      const t3 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.54, t3H, d * 0.54), trimMat);
      t3.position.y = topY + t3H / 2;
      g.add(t3);
      topY += t3H;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.3, d * 0.56), localAccent);
      crown.position.y = topY;
      g.add(crown);
    }

    if (h >= 34) {
      const sH = 6 + (h - 34) * 0.28;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, sH, 10), trimMat);
      spire.position.y = topY + sH / 2;
      g.add(spire);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), beaconMat);
      dot.position.y = topY + sH + 0.2;
      g.add(dot);
      beaconMeshes.push(dot);
    }
    parent.add(g);
  }

  function createWing(wing) {
    const g = new THREE.Group();
    g.position.set(HUB.x, 0, HUB.z);
    g.rotation.y = THREE.MathUtils.degToRad(wing.angleDeg);
    scene.add(g);

    const archMat = new THREE.MeshBasicMaterial({ color: wing.colorHex, transparent: true, opacity: 0.72 });
    const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.0, 0.16), archMat);
    leftPost.position.set(-4.1, 2.0, -28);
    const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.0, 0.16), archMat);
    rightPost.position.set(4.1, 2.0, -28);
    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(8.36, 0.12, 0.16), archMat);
    crossBar.position.set(0, 4.0, -28);
    g.add(leftPost, rightPost, crossBar);
    return g;
  }

  /* ==================== WING 1: ARQA & BUREAU 175 (+36°, GOLD) ==================== */
  const corporateWing = createWing(WINGS.corporate);
  [
    { x: -13.5, z: -58, w: 6.4, d: 6.4, h: 28, type: 'fins' },
    { x: 13.5, z: -62, w: 6.2, d: 6.2, h: 26, type: 'setback' },
    { x: -17.5, z: -102, w: 7.4, d: 7.4, h: 40, type: 'octagonal' },
    { x: 17.0, z: -106, w: 8.6, d: 6.6, h: 38, type: 'twins' },
    { x: -20.5, z: -138, w: 8.2, d: 8.2, h: 48, type: 'setback' },
    { x: 20.0, z: -140, w: 8.0, d: 8.0, h: 46, type: 'fins' },
    { x: -16.0, z: -178, w: 7.6, d: 7.6, h: 42, type: 'octagonal' },
    { x: 16.0, z: -178, w: 7.8, d: 7.8, h: 44, type: 'setback' },
  ].forEach((b) => addSkyscraper(corporateWing, { ...b, accentHex: WINGS.corporate.colorHex }));

  const heroTower = new THREE.Group();
  heroTower.position.set(0, 0, -168);
  const goldMat = new THREE.MeshBasicMaterial({ color: WINGS.corporate.colorHex });
  let htY = 0;
  [[12.8, 20, 12.8], [10.2, 20, 10.2], [7.8, 18, 7.8], [5.4, 14, 5.4]].forEach(([w, h, d], idx) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const tier = new THREE.Mesh(geo, idx === 3 ? trimMat : glassMat);
    tier.position.y = htY + h / 2;
    heroTower.add(tier);
    addEdgeOutline(heroTower, geo, 0, htY + h / 2, 0);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 0.52, d + 0.45), idx % 2 === 0 ? trimMat : goldMat);
    collar.position.y = htY + h;
    heroTower.add(collar);
    htY += h;
  });
  const htSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.4, 22, 12), trimMat);
  htSpire.position.y = htY + 11;
  heroTower.add(htSpire);
  const htBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), beaconMat);
  htBeacon.position.y = htY + 22.3;
  heroTower.add(htBeacon);
  beaconMeshes.push(htBeacon);
  heroTowerXrayCage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(14.8, htY + 4, 14.8, 3, 10, 3)),
    xrayCageMat
  );
  heroTowerXrayCage.position.y = (htY + 4) / 2;
  heroTower.add(heroTowerXrayCage);
  corporateWing.add(heroTower);

  buildWingMonolith(corporateWing, {
    id: 'arqa', url: '../assets/projects/arqa-ext2.webp', colorHex: WINGS.corporate.colorHex,
    lx: 0, lz: -62, w: 8.6, h: 5.0, elev: 6.0, style: 'standard',
  });
  buildWingMonolith(corporateWing, {
    id: 'bureau175', url: '../assets/projects/bureau-175-alshams.jpg', altUrl: '../assets/projects/bureau-175-12.jpg',
    colorHex: WINGS.corporate.colorHex, lx: 0, lz: -104, w: 9.0, h: 5.4, elev: 6.2, style: 'xray',
  });

  /* ==================== WING 2: BUREAU 58 & MASTRO MALL (+12°, CYAN) ==================== */
  const commercialWing = createWing(WINGS.commercial);
  const cyanAccentMat = new THREE.MeshBasicMaterial({ color: WINGS.commercial.colorHex });
  const cyanEdgeMat = new THREE.LineBasicMaterial({ color: WINGS.commercial.colorHex, transparent: true, opacity: 0.35 });

  [
    { x: -12.5, z: -64, w: 7.5, h: 10.5, d: 18 },
    { x: 12.5, z: -64, w: 7.5, h: 10.5, d: 18 },
    { x: -16.5, z: -124, w: 9.0, h: 12.5, d: 20 },
    { x: 16.5, z: -124, w: 9.0, h: 12.5, d: 20 },
  ].forEach(({ x, z, w, h, d }) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const blk = new THREE.Mesh(geo, stoneMat);
    blk.position.set(x, h / 2, z);
    commercialWing.add(blk);
    addEdgeOutline(commercialWing, geo, x, h / 2, z, cyanEdgeMat);
    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 1.8, d - 1.5), glassMat);
    band.position.set(x, h * 0.62, z);
    commercialWing.add(band);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.25, d + 0.4), cyanAccentMat);
    strip.position.set(x, h + 0.14, z);
    commercialWing.add(strip);
  });

  const commercialHero = new THREE.Group();
  commercialHero.position.set(0, 0, -164);
  [-11.5, 11.5].forEach((wx) => {
    const wingGeo = new THREE.BoxGeometry(11.5, 17.5, 22);
    const wing = new THREE.Mesh(wingGeo, stoneMat);
    wing.position.set(wx, 8.75, 0);
    commercialHero.add(wing);
    addEdgeOutline(commercialHero, wingGeo, wx, 8.75, 0, cyanEdgeMat);
    [4.5, 9.5, 14.2].forEach((gy) => {
      const gl = new THREE.Mesh(new THREE.BoxGeometry(11.8, 2.2, 19.5), glassMat);
      gl.position.set(wx, gy, 0);
      commercialHero.add(gl);
    });
    for (let iz = -8; iz <= 8; iz += 4) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(12.2, 17.6, 0.28), trimMat);
      fin.position.set(wx, 8.8, iz);
      commercialHero.add(fin);
    }
    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(12.1, 0.4, 22.6), cyanAccentMat);
    roofTrim.position.set(wx, 17.7, 0);
    commercialHero.add(roofTrim);
  });
  const skybridge = new THREE.Mesh(new THREE.BoxGeometry(13.0, 4.6, 9.0), glassMat);
  skybridge.position.set(0, 11.2, 0);
  commercialHero.add(skybridge);
  const sbTop = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.36, 9.4), cyanAccentMat);
  sbTop.position.set(0, 13.7, 0);
  const sbBot = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.36, 9.4), trimMat);
  sbBot.position.set(0, 8.8, 0);
  commercialHero.add(sbTop, sbBot);
  const helipadDeck = new THREE.Mesh(
    new THREE.CylinderGeometry(4.4, 4.6, 0.55, 36),
    new THREE.MeshBasicMaterial({ map: createHelipadTexture() })
  );
  helipadDeck.position.set(-11.5, 18.2, 0);
  commercialHero.add(helipadDeck);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const hLight = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), cyanAccentMat);
    hLight.position.set(-11.5 + Math.cos(a) * 4.7, 18.6, Math.sin(a) * 4.7);
    commercialHero.add(hLight);
  }
  commercialWing.add(commercialHero);

  buildWingMonolith(commercialWing, {
    id: 'bureau58', url: '../assets/projects/bureau-58-alshams.jpg', colorHex: WINGS.commercial.colorHex,
    lx: 0, lz: -62, w: 8.8, h: 5.0, elev: 6.0, style: 'fins',
  });
  buildWingMonolith(commercialWing, {
    id: 'mastro', url: '../assets/projects/mastro-mall.webp', colorHex: WINGS.commercial.colorHex,
    lx: 0, lz: -104, w: 9.0, h: 5.1, elev: 6.0, style: 'standard',
  });

  /* ==================== WING 3: MEDICAL & INSTITUTIONAL (-12°, VIOLET) ==================== */
  const medicalWing = createWing(WINGS.medical);
  const violetAccentMat = new THREE.MeshBasicMaterial({ color: WINGS.medical.colorHex });
  const violetEdgeMat = new THREE.LineBasicMaterial({ color: WINGS.medical.colorHex, transparent: true, opacity: 0.38 });

  [
    { x: -12.5, z: -64, w: 7.2, h: 7.5, d: 15 },
    { x: 12.5, z: -64, w: 7.2, h: 7.5, d: 15 },
    { x: -16.0, z: -124, w: 8.8, h: 9.0, d: 16 },
    { x: 16.0, z: -124, w: 8.8, h: 9.0, d: 16 },
  ].forEach(({ x, z, w, h, d }) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 1.2, d + 1.4), podiumMat);
    plinth.position.set(x, 0.6, z);
    medicalWing.add(plinth);
    const geo = new THREE.BoxGeometry(w, h, d);
    const vol = new THREE.Mesh(geo, stoneMat);
    vol.position.set(x, 1.2 + h / 2, z);
    medicalWing.add(vol);
    addEdgeOutline(medicalWing, geo, x, 1.2 + h / 2, z, violetEdgeMat);
    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.24, d + 0.35), violetAccentMat);
    band.position.set(x, 1.2 + h, z);
    medicalWing.add(band);
  });

  const medicalHero = new THREE.Group();
  medicalHero.position.set(0, 0, -164);
  const isoPlinth = new THREE.Mesh(new THREE.BoxGeometry(26, 1.4, 22), podiumMat);
  isoPlinth.position.set(0, 0.7, 0);
  const isoLine = new THREE.Mesh(new THREE.BoxGeometry(26.4, 0.22, 22.4), violetAccentMat);
  isoLine.position.set(0, 1.45, 0);
  medicalHero.add(isoPlinth, isoLine);
  const atriumGeo = new THREE.BoxGeometry(17.5, 6.8, 13.5);
  const atrium = new THREE.Mesh(atriumGeo, glassMat);
  atrium.position.set(0, 4.9, -2.2);
  medicalHero.add(atrium);
  addEdgeOutline(medicalHero, atriumGeo, 0, 4.9, -2.2, violetEdgeMat);
  const cantGeo = new THREE.BoxGeometry(25.5, 7.6, 16.5);
  const cantBox = new THREE.Mesh(cantGeo, stoneMat);
  cantBox.position.set(0, 12.1, 1.6);
  medicalHero.add(cantBox);
  addEdgeOutline(medicalHero, cantGeo, 0, 12.1, 1.6, violetEdgeMat);
  const cantGlass = new THREE.Mesh(new THREE.BoxGeometry(25.8, 3.0, 14.0), glassMat);
  cantGlass.position.set(0, 12.1, 2.0);
  medicalHero.add(cantGlass);
  const cantRim = new THREE.Mesh(new THREE.BoxGeometry(26.0, 0.32, 17.0), violetAccentMat);
  cantRim.position.set(0, 16.0, 1.6);
  medicalHero.add(cantRim);
  const mechPent = new THREE.Mesh(new THREE.BoxGeometry(14, 3.4, 9.5), trimMat);
  mechPent.position.set(0, 17.8, -0.5);
  medicalHero.add(mechPent);
  medicalWing.add(medicalHero);

  buildWingMonolith(medicalWing, {
    id: 'hospital', url: '../assets/hospital.png', colorHex: WINGS.medical.colorHex,
    lx: 0, lz: -62, w: 8.8, h: 5.0, elev: 6.0, style: 'cantilever',
  });
  buildWingMonolith(medicalWing, {
    id: 'benisuef', url: '../assets/projects/beni-suef-uni.jpg', colorHex: WINGS.medical.colorHex,
    lx: 0, lz: -104, w: 8.8, h: 5.2, elev: 6.0, style: 'standard',
  });

  /* ==================== WING 4: STODA & THE VIEW HURGHADA (-36°, EMERALD) ==================== */
  const masterplanWing = createWing(WINGS.masterplan);
  const emeraldAccentMat = new THREE.MeshBasicMaterial({ color: WINGS.masterplan.colorHex });
  const emeraldEdgeMat = new THREE.LineBasicMaterial({ color: WINGS.masterplan.colorHex, transparent: true, opacity: 0.35 });

  const parkPad1 = new THREE.Mesh(new THREE.BoxGeometry(26, 0.14, 48), parkMat);
  parkPad1.position.set(0, 0.07, -64);
  const parkPad2 = new THREE.Mesh(new THREE.BoxGeometry(44, 0.14, 62), parkMat);
  parkPad2.position.set(0, 0.07, -148);
  const pool1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 22), waterMat);
  pool1.position.set(0, 0.1, -66);
  const pool2 = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.18, 26), waterMat);
  pool2.position.set(0, 0.1, -144);
  masterplanWing.add(parkPad1, parkPad2, pool1, pool2);

  function addVilla(vx, vz, rot = 0) {
    const vg = new THREE.Group();
    vg.position.set(vx, 0.14, vz);
    vg.rotation.y = rot;
    const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.0, 5.4), stoneMat);
    base.position.y = 1.5;
    const gl1 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.2, 5.56), villaGlassMat);
    gl1.position.y = 1.4;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.7, 4.8), stoneMat);
    upper.position.set(0.4, 4.35, 0);
    const gl2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.8, 4.96), villaGlassMat);
    gl2.position.set(0.4, 4.3, 0);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.34, 6.2), trimMat);
    roof.position.set(0.2, 5.85, 0);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(7.3, 0.14, 6.3), emeraldAccentMat);
    rim.position.set(0.2, 6.06, 0);
    vg.add(base, gl1, upper, gl2, roof, rim);
    addEdgeOutline(vg, new THREE.BoxGeometry(6.4, 3.0, 5.4), 0, 1.5, 0, emeraldEdgeMat);
    masterplanWing.add(vg);
  }

  function addTree(tx, tz, scale = 1) {
    const tg = new THREE.Group();
    tg.position.set(tx, 0.14, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * scale, 0.22 * scale, 2.4 * scale, 6), podiumMat);
    trunk.position.y = 1.2 * scale;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(1.15 * scale, 3.6 * scale, 7), foliageMat);
    crown.position.y = 3.4 * scale;
    tg.add(trunk, crown);
    masterplanWing.add(tg);
  }

  [
    [-11.5, -56, 0.12], [11.5, -56, -0.12],
    [-12.5, -74, 0.08], [12.5, -74, -0.08],
    [-15.0, -122, 0.1], [15.0, -122, -0.1],
    [-17.0, -140, 0.06], [17.0, -140, -0.06],
    [-18.0, -158, 0.04], [18.0, -158, -0.04],
    [-9.5, -172, 0], [9.5, -172, 0],
  ].forEach(([vx, vz, vr]) => addVilla(vx, vz, vr));

  const club = new THREE.Group();
  club.position.set(0, 0.14, -166);
  const cBase = new THREE.Mesh(new THREE.BoxGeometry(14, 4.4, 8.5), villaGlassMat);
  cBase.position.y = 2.2;
  const cRoof = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.55, 11.2), trimMat);
  cRoof.position.y = 4.65;
  const cGlow = new THREE.Mesh(new THREE.BoxGeometry(17.7, 0.2, 11.4), emeraldAccentMat);
  cGlow.position.y = 5.0;
  club.add(cBase, cRoof, cGlow);
  masterplanWing.add(club);

  for (let tz = -46; tz >= -162; tz -= 14) {
    addTree(-6.2, tz, 0.95);
    addTree(6.2, tz, 0.95);
  }

  buildWingMonolith(masterplanWing, {
    id: 'stoda', url: '../assets/projects/stoda-ilcazar.jpg', colorHex: WINGS.masterplan.colorHex,
    lx: 0, lz: -62, rotX: -0.1, w: 8.8, h: 4.9, elev: 6.0, style: 'contour',
  });
  buildWingMonolith(masterplanWing, {
    id: 'theview', url: '../assets/projects/the-view-hurghada-b.webp', colorHex: WINGS.masterplan.colorHex,
    lx: 0, lz: -104, rotX: -0.16, w: 9.0, h: 5.2, elev: 6.2, style: 'standard',
  });

  /* ==================== BUILD ALL 4 GLOWING CLICKABLE 3D PROJECT LINES ==================== */
  const routeObjects = {};
  const pulseGlowTex = createGlowSpriteTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0.35)');
  const lineInteractables = [];

  WING_ORDER.forEach((id) => {
    const p = PATHS[id];
    const wing = WINGS[id];
    const camCurve = new THREE.CatmullRomCurve3(p.camPoints.map((v) => new THREE.Vector3(...v)));
    const lookCurve = new THREE.CatmullRomCurve3(p.lookPoints.map((v) => new THREE.Vector3(...v)));
    const ribbonCurve = new THREE.CatmullRomCurve3(p.ribbonPoints.map((v) => new THREE.Vector3(...v)));

    const coreMat = new THREE.MeshBasicMaterial({
      color: p.ribbonColor,
      transparent: true,
      opacity: id === state.pathId ? 0.98 : 0.65,
    });
    const coreMesh = new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 96, 0.17, 8, false), coreMat);
    scene.add(coreMesh);

    const haloMat = new THREE.MeshBasicMaterial({
      color: p.ribbonColor,
      transparent: true,
      opacity: id === state.pathId ? 0.34 : 0.13,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const haloMesh = new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 72, 0.44, 8, false), haloMat);
    scene.add(haloMesh);

    const hitMesh = new THREE.Mesh(
      new THREE.TubeGeometry(ribbonCurve, 48, 1.75, 6, false),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hitMesh.userData.lineId = id;
    scene.add(hitMesh);
    lineInteractables.push(hitMesh);

    const signMat = new THREE.SpriteMaterial({
      map: createSignpostTexture(wing.number, wing.shortLabel, wing.colorCss, maxAniso),
      transparent: true,
      depthWrite: false,
      fog: false,
    });
    const signpost = new THREE.Sprite(signMat);
    signpost.position.set(...p.signpostPos);
    signpost.scale.set(9.8, 2.55, 1);
    signpost.userData.lineId = id;
    scene.add(signpost);
    lineInteractables.push(signpost);

    const pulses = [0.08, 0.58].map((phase) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: pulseGlowTex,
          color: p.ribbonColor,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      sprite.scale.set(2.4, 2.4, 1);
      scene.add(sprite);
      return { sprite, phase };
    });

    routeObjects[id] = {
      camCurve,
      lookCurve,
      ribbonCurve,
      coreMat,
      haloMat,
      signpost,
      pulses,
      hovered: false,
      baseColor: new THREE.Color(p.ribbonColor),
    };
  });

  /* Subtle Floating Light Motes */
  const moteCount = 110;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 210;
    motePos[i * 3 + 1] = 2 + Math.random() * 44;
    motePos[i * 3 + 2] = 20 - Math.random() * 190;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({ color: activeAccentColor.clone(), size: 0.22, transparent: true, opacity: 0.36 });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  let targetScrollT = 0;
  let smoothScrollT = 0;
  let pointerX = 0; let pointerY = 0;
  let smoothPX = 0; let smoothPY = 0;
  let dragOrbitYaw = 0; let smoothDragYaw = 0;
  let introOffsetZ = REDUCED_MOTION ? 0 : 8.5;
  let xrayMix = 0;
  let lastUseDayMap = null;

  const camPos = new THREE.Vector3(0, 14.2, 46);
  const lookPos = new THREE.Vector3(0, 4.8, -30);
  const desiredCam = new THREE.Vector3();
  const desiredLook = new THREE.Vector3();
  const pulsePos = new THREE.Vector3();
  const sunDir = new THREE.Vector3();
  const moonDir = new THREE.Vector3();
  const targetPodiumCol = new THREE.Color();
  const targetTrimCol = new THREE.Color();
  const targetStoneCol = new THREE.Color();
  const targetFrameCol = new THREE.Color();
  const wireAccentColor = new THREE.Color(0x58c4f6);
  const signTargetScale = new THREE.Vector3();

  function updateAdaptiveFov() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.72 ? 68 : aspect < 1.0 ? 58 : 45;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  updateAdaptiveFov();
  window.addEventListener('resize', updateAdaptiveFov);

  /* Pointer Parallax + Raycast (8 Project Monoliths + All 4 3D Lines & Signposts) + Touch Orbit */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const allRayTargets = [...interactiveMeshes, ...lineInteractables];
  let isDragging = false;
  let downX = 0; let downY = 0; let lastX = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true; downX = e.clientX; downY = e.clientY; lastX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - lastX; lastX = e.clientX;
      dragOrbitYaw = THREE.MathUtils.clamp(dragOrbitYaw + dx * 0.015, -4.5, 4.5);
    }
    if (e.pointerType !== 'mouse') return;
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    ndc.set(pointerX, -pointerY);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(allRayTargets, false);
    const first = hits[0]?.object?.userData || null;
    const hitEntry = first?.entry || null;
    const hitLineId = first?.lineId || null;

    monolithEntries.forEach((m) => { m.hovered = m === hitEntry; });
    Object.entries(routeObjects).forEach(([id, r]) => { r.hovered = id === hitLineId; });
    canvas.style.cursor = hitEntry || hitLineId ? 'pointer' : isDragging ? 'grabbing' : 'grab';
  }, { passive: true });

  window.addEventListener('pointerup', (e) => {
    if (isDragging && Math.hypot(e.clientX - downX, e.clientY - downY) < 9 && e.target === canvas) {
      ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(allRayTargets, false);
      const first = hits[0]?.object?.userData || null;
      if (first?.projectId) {
        openSpecSheet(first.projectId);
      } else if (first?.lineId) {
        const targetStop = state.activeStop === 0 ? 1 : state.activeStop;
        selectPath(first.lineId, targetStop);
      }
    }
    isDragging = false;
  });
  window.addEventListener('pointercancel', () => { isDragging = false; });

  function readScrollT() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScrollT = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    const stopIdx = Math.min(MAX_STOP, Math.max(0, Math.round(targetScrollT * MAX_STOP)));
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
    activeAccentColor.setHex(WINGS[pathId].colorHex);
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

    const dampCam = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.5 * dt);
    const dampSky = REDUCED_MOTION ? 1 : 1 - Math.exp(-4.5 * dt);
    const dampXray = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.0 * dt);

    introOffsetZ *= REDUCED_MOTION ? 0 : Math.exp(-2.6 * dt);
    if (!isDragging) dragOrbitYaw *= Math.exp(-2.2 * dt);

    smoothScrollT += (targetScrollT - smoothScrollT) * dampCam;
    smoothPX += (pointerX - smoothPX) * dampCam;
    smoothPY += (pointerY - smoothPY) * dampCam;
    smoothDragYaw += (dragOrbitYaw - smoothDragYaw) * dampCam;

    const route = routeObjects[state.pathId];
    route.camCurve.getPoint(smoothScrollT, desiredCam);
    route.lookCurve.getPoint(smoothScrollT, desiredLook);

    const driftX = REDUCED_MOTION ? 0 : Math.sin(now * 0.00042) * 0.24;
    const driftY = REDUCED_MOTION ? 0 : Math.cos(now * 0.00032) * 0.14;
    desiredCam.x += smoothPX * 1.4 + smoothDragYaw + driftX;
    desiredCam.y -= smoothPY * 0.45 - driftY;
    desiredCam.z += introOffsetZ;

    camPos.lerp(desiredCam, dampCam);
    lookPos.lerp(desiredLook, dampCam);
    camera.position.copy(camPos);
    camera.lookAt(lookPos);

    skyDome.position.copy(camera.position);
    celestialGroup.position.copy(camera.position);

    const sky = state.skyMode === 'auto' ? sampleAutoSky(smoothScrollT) : LOCKED_SKY[state.skyMode];
    applyPolarity(sky.polarity);

    const telTime = document.getElementById('telemetry-time');
    if (telTime) telTime.textContent = sky.name;

    sunGroup.position.set(sky.sunX, sky.sunY, -225);
    sunGroup.visible = sky.sunAlpha > 0.03;
    sunCore.material.opacity = sky.sunAlpha;
    sunInnerGlow.material.opacity = sky.sunAlpha;
    sunOuterGlow.material.opacity = sky.sunAlpha;

    moonGroup.position.set(sky.moonX, sky.moonY, -225);
    moonGroup.visible = sky.moonAlpha > 0.03;
    moonHalo.material.opacity = sky.moonAlpha;
    moonMesh.material.opacity = sky.moonAlpha;
    moonMesh.material.transparent = sky.moonAlpha < 0.99;

    sunDir.set(sky.sunX, Math.max(4, sky.sunY), -225).normalize();
    moonDir.set(sky.moonX, Math.max(4, sky.moonY), -225).normalize();
    skyUniforms.uGlowDir.value.lerpVectors(moonDir, sunDir, THREE.MathUtils.clamp(sky.sunAlpha, 0, 1)).normalize();
    keyLight.position.copy(skyUniforms.uGlowDir.value).multiplyScalar(150);

    scene.background.lerp(sky.zenith, dampSky);
    scene.fog.color.lerp(sky.fog, dampSky);
    scene.fog.density += (sky.fogDensity - scene.fog.density) * dampSky;
    skyUniforms.uZenith.value.lerp(sky.zenith, dampSky);
    skyUniforms.uMid.value.lerp(sky.mid, dampSky);
    skyUniforms.uHorizon.value.lerp(sky.horizon, dampSky);
    skyUniforms.uGlowColor.value.lerp(sky.glow, dampSky);
    skyUniforms.uGlowStrength.value += (sky.glowStrength - skyUniforms.uGlowStrength.value) * dampSky;
    starMat.opacity += (sky.stars - starMat.opacity) * dampSky;

    if (lastUseDayMap !== sky.useDayMap) {
      lastUseDayMap = sky.useDayMap;
      glassMat.map = sky.useDayMap ? bMaps.dayMap : bMaps.nightMap;
      glassMat.needsUpdate = true;
    }
    targetPodiumCol.setHex(sky.wireOnly ? 0x0d2847 : sky.useDayMap ? 0xdad6ce : 0x222833);
    targetTrimCol.setHex(sky.wireOnly ? 0x1f5587 : sky.useDayMap ? 0xe6e8eb : 0x3b4454);
    targetStoneCol.setHex(sky.wireOnly ? 0x103159 : sky.useDayMap ? 0xe8e4dc : 0x2d3542);
    targetFrameCol.setHex(sky.wireOnly ? 0x113054 : sky.useDayMap ? 0xc5cdd6 : 0x232a36);

    podiumMat.color.lerp(targetPodiumCol, dampSky);
    trimMat.color.lerp(targetTrimCol, dampSky);
    stoneMat.color.lerp(targetStoneCol, dampSky);
    monolithFrameMat.color.lerp(targetFrameCol, dampSky);

    glassMat.emissiveIntensity += (sky.emissive - glassMat.emissiveIntensity) * dampSky;
    villaGlassMat.emissiveIntensity += ((sky.useDayMap ? 0.08 : 0.72) - villaGlassMat.emissiveIntensity) * dampSky;
    wireSwitchableMats.forEach((m) => { m.wireframe = !!sky.wireOnly; });
    floorMat.roughness += (sky.floorRough - floorMat.roughness) * dampSky;

    hemi.color.lerp(sky.hemiSky, dampSky);
    hemi.groundColor.lerp(sky.hemiGround, dampSky);
    keyLight.color.lerp(sky.key, dampSky);
    keyLight.intensity += (sky.keyInt - keyLight.intensity) * dampSky;
    rimLight.color.lerp(sky.rim, dampSky);
    rimLight.intensity += (sky.rimInt - rimLight.intensity) * dampSky;

    const currentAccent = sky.wireOnly ? wireAccentColor : activeAccentColor;
    accentMat.color.lerp(currentAccent, dampSky);
    accentLineMat.color.lerp(currentAccent, dampSky);
    bEdgeMat.color.lerp(currentAccent, dampSky);
    bEdgeMat.opacity += ((sky.wireOnly ? 0.55 : 0.14) - bEdgeMat.opacity) * dampSky;
    moteMat.color.lerp(currentAccent, dampSky);
    beaconMeshes.forEach((b) => { b.visible = !sky.wireOnly; });

    const pulseTime = now * 0.00014;
    Object.entries(routeObjects).forEach(([id, obj]) => {
      const isActive = id === state.pathId;
      const targetCoreOp = isActive ? 1.0 : obj.hovered ? 0.92 : 0.68;
      const targetHaloOp = isActive ? 0.36 : obj.hovered ? 0.28 : 0.14;
      obj.coreMat.opacity += (targetCoreOp - obj.coreMat.opacity) * dampCam;
      obj.haloMat.opacity += (targetHaloOp - obj.haloMat.opacity) * dampCam;

      const targetSignScale = isActive ? 1.12 : obj.hovered ? 1.08 : 0.95;
      signTargetScale.set(9.8 * targetSignScale, 2.55 * targetSignScale, 1);
      obj.signpost.scale.lerp(signTargetScale, dampCam);
      obj.signpost.material.opacity += ((isActive || obj.hovered ? 1.0 : 0.84) - obj.signpost.material.opacity) * dampCam;

      obj.pulses.forEach((pItem) => {
        const u = REDUCED_MOTION ? pItem.phase : (pItem.phase + pulseTime) % 1;
        obj.ribbonCurve.getPointAt(u, pulsePos);
        pItem.sprite.position.set(pulsePos.x, pulsePos.y + 0.35, pulsePos.z);
        const s = isActive ? 2.8 : 1.75;
        pItem.sprite.scale.set(s, s, 1);
        pItem.sprite.material.opacity = isActive ? 0.96 : 0.62;
      });
    });

    if (!REDUCED_MOTION) {
      motes.position.y = Math.sin(now * 0.00028) * 0.55;
      moonMesh.rotation.y = now * 0.00004;
      const pulse = 0.55 + 0.45 * Math.sin(now * 0.0038);
      beaconMat.color.setRGB(1.0 * pulse, 0.22 * pulse, 0.22 * pulse);
    }

    monolithEntries.forEach((m) => {
      const targetZ = m.hovered ? m.baseZ + 0.75 : m.baseZ;
      m.root.position.z += (targetZ - m.root.position.z) * dampCam;
    });

    const targetXray = state.xray ? 1 : 0;
    xrayMix += (targetXray - xrayMix) * dampXray;
    if (b175AltOverlayMat) b175AltOverlayMat.opacity = xrayMix;
    xrayCageMat.opacity = xrayMix * 0.92;
    if (b175XrayCage) b175XrayCage.visible = xrayMix > 0.02;
    if (heroTowerXrayCage) heroTowerXrayCage.visible = xrayMix > 0.02;

    renderer.render(scene, camera);
  }

  requestAnimationFrame(render);
  readScrollT();
}

/* ---------- Data-Driven HUD & Project Line Switching ---------- */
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

  state.xray = !!stop.autoXray;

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
        btn.textContent = state.xray ? 'Exterior facade' : 'Courtyard & X-Ray';
        btn.addEventListener('click', () => {
          state.xray = !state.xray;
          btn.setAttribute('aria-pressed', String(state.xray));
          btn.textContent = state.xray ? 'Exterior facade' : 'Courtyard & X-Ray';
        });
      } else if (a.spec) {
        btn.addEventListener('click', () => openSpecSheet(a.spec));
      } else if (a.practice) {
        btn.addEventListener('click', () => openSheet(practiceSheet));
      } else if (a.creator) {
        btn.addEventListener('click', () => openSheet(creatorSheet));
      } else if (a.copyPhone) {
        btn.addEventListener('click', () => {
          copyText(CONTACT_PHONE, document.getElementById('hud-feedback'), `Copied: ${CONTACT_PHONE}`);
          btn.textContent = 'Phone copied';
          window.setTimeout(() => { btn.textContent = 'Copy phone'; }, 2200);
        });
      } else if (typeof a.jump === 'number') {
        btn.addEventListener('click', () => jumpToStop(a.jump));
      } else if (a.path) {
        btn.addEventListener('click', () => selectPath(a.path, typeof a.startAt === 'number' ? a.startAt : 0));
      }
      actionsEl.appendChild(btn);
    });

    hudCard.classList.remove('is-swapping');
  }, REDUCED_MOTION ? 0 : 75);

  renderDockLabels();
}

function selectPath(pathId, targetStop = null) {
  if (!PATHS[pathId]) return;
  state.pathId = pathId;
  state.xray = false;
  document.documentElement.setAttribute('data-line', pathId);
  pathBtns.forEach((b) => {
    const active = b.dataset.path === pathId;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  switchPath3D(pathId);
  document.getElementById('hud-feedback').textContent = '';

  if (typeof targetStop === 'number') {
    state.activeStop = Math.max(0, Math.min(MAX_STOP, targetStop));
    jumpToStop(state.activeStop);
  }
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
  img.src = p.image;
  img.alt = p.alt;

  const img2 = document.getElementById('spec-img-secondary');
  if (img2) {
    if (p.secondaryImage) {
      img2.hidden = false;
      img2.src = p.secondaryImage;
      img2.alt = `${p.title} additional view`;
    } else {
      img2.hidden = true;
    }
  }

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
  if (p && PATHS[p.wing]) {
    selectPath(p.wing, p.stop);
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
document.documentElement.setAttribute('data-line', state.pathId);
renderStopHud();
initSpatialWorld();
