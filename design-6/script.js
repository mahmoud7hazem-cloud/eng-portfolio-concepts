import {
  stepSpringScalar,
  stepSpringAngle,
  stepSpringVec3,
  easeInOutQuint,
  createScrollTweenController,
  createCrossLineArc,
} from './js/motion.js';

const HUB = { x: 0, z: 14 };
const MAX_STOP = 4;
const CONTACT_PHONE = '+20 122 248 3335 / +20 106 444 8579';
const GITHUB_URL = 'https://github.com/mahmoud7hazem-cloud';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SKY_MODES = ['auto', 'night', 'day', 'wire'];
const SKY_LABELS = { auto: 'Auto', night: 'Night', day: 'Day', wire: 'Wire' };

const STOP_ELEV_LABELS = ['DAY 1', 'FRAME', 'BUILD', 'FINAL', '50 / 50'];
const FALLBACK_SKY_BY_STOP = [
  { name: 'DAWN', polarity: 'night' },
  { name: 'MORNING', polarity: 'day' },
  { name: 'MIDDAY', polarity: 'day' },
  { name: 'GOLDEN', polarity: 'day' },
  { name: 'MIDNIGHT', polarity: 'night' },
];

/* ---------- 8 Single-Project Chronological Lines (Verified CV Data Only) ---------- */
const PROJECTS = {
  arqa: {
    id: 'arqa',
    number: '01',
    shortLabel: 'ARQA',
    signLabel: 'ARQA',
    angleDeg: 63,
    colorHex: 0xd9b878,
    colorCss: '#D9B878',
    archetype: 'tower',
    title: 'ARQA — I Business Park',
    period: 'Oct 2024–Present',
    location: 'New Admin. Capital',
    role: 'Head of Engineering Departments',
    shortRole: 'Head of Eng.',
    image: '../assets/projects/arqa-ext2.webp',
    imageCaption: 'Exterior architectural visualization — ARQA I Business Park',
    secondaryImage: '../assets/projects/arqa-ext1.webp',
    secondaryCaption: 'Podium & plaza visualization — ARQA I Business Park',
    alt: 'ARQA Development Group I Business Park three smart towers in New Administrative Capital',
    summary:
      'Executive appointment (Oct 2024–Present) as Head of Engineering Departments at ARQA Development Group, leading multidisciplinary engineering across flagship New Administrative Capital and Cairo developments including I Business Park (Plot MU3-21, ~21,450 m², three 20-story towers reaching ~91m), Annex 26, and Ritz New Zayed.',
    metrics: [
      { label: 'Appointment', value: 'Oct 2024–Present' },
      { label: 'Tower Spec', value: '3 × 20F · ~91m Height' },
      { label: 'Land Plot', value: '~21,450 m² · MU3-21' },
      { label: 'Consultants', value: 'Hussein Sabbour · KAD' },
    ],
    challenge:
      'Aligning civil, structural, architectural, MEP, and technical office teams across three integrated 91m smart towers, 28+ elevators, and multi-sector commercial, medical, administrative, and hotel levels.',
    codes: 'ARQA Development Group · Hussein Sabbour Consulting · KAD · I Business Park · Annex 26 · Ritz New Zayed',
    stages: {
      day1Copy:
        'Executive mandate at ARQA Development Group (Oct 2024–Present): leading engineering departments across I Business Park (Plot MU3-21, ~21,450 m²), Annex 26, and Ritz New Zayed.',
      structureSpec: '3 × 20F · ~91m Cores',
      structureCopy:
        'Coordinating civil, structural, and technical office engineering across three 20-story high-rise towers (~91m) and shared commercial podium with Hussein Sabbour Consulting.',
      deliverySpec: 'Smart MEP & 28+ Lifts',
      deliveryCopy:
        'Integrating 360° glass curtain-wall facades, 28+ high-speed and panoramic elevators, central HVAC, and smart facility systems with KAD.',
      finishedSpec: 'Smart Mixed-Use Towers',
      finishedCopy:
        'Three integrated towers linking retail piazzas, medical/office levels, and serviced hospitality overlooking the Green River and Iconic Tower.',
      compareCopy:
        'Day 1 mandate alongside the archived I Business Park three-tower architectural visualization.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: 'Oct 2024–Present · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/arqa-ext2.webp',
      afterBadge: 'After · Render',
      afterCaption: 'I Business Park exterior visualization',
      afterAlt: 'ARQA I Business Park completed exterior visualization',
    },
  },

  bureau175: {
    id: 'bureau175',
    number: '02',
    shortLabel: 'Bureau 175',
    signLabel: 'BUREAU 175',
    angleDeg: 45,
    colorHex: 0xe5a96d,
    colorCss: '#E5A96D',
    archetype: 'corporate',
    title: 'Bureau 175 — LEED Gold HQ',
    period: '2012–2017',
    location: 'Road 90 South · New Cairo',
    role: "Owner's Representative (Everest / Al Shams)",
    shortRole: "Owner's Rep.",
    image: '../assets/projects/bureau-175-alshams.jpg',
    imageCaption: 'Completed exterior facade on Road 90 South with Siemens signage',
    secondaryImage: '../assets/projects/bureau-175-12.jpg',
    secondaryCaption: 'Completed courtyard & curtain-wall elevation — Bureau 175',
    extraImages: [
      { src: '../assets/projects/bureau-175-15.jpg', alt: 'Bureau 175 curved glass and stone facade', caption: 'Curved exterior elevation — Bureau 175' },
      { src: '../assets/projects/bureau-175-14.jpg', alt: 'Bureau 175 lobby floating timber staircase', caption: 'Completed double-height lobby & floating stair — Bureau 175' },
    ],
    alt: 'Bureau 175 Fifth Settlement New Cairo exterior facade with Bureau 175 and Siemens signage',
    summary:
      "Flagship LEED Gold (NC v3) Certified Green corporate headquarters on South 90th Street, 2nd Sector, Fifth Settlement, New Cairo (28,000 m² BUA; 2 Basements + Ground + 6 Typical Floors). Served as Owner's Representative with Everest / Al Shams (2012–2017).",
    metrics: [
      { label: 'Certification', value: 'LEED Gold (NC v3)' },
      { label: 'Scale & Value', value: '28,000 m² · 240M EGP' },
      { label: 'Configuration', value: '2B + G + 6 Typical' },
      { label: 'Role', value: "Owner's Representative" },
    ],
    challenge:
      'Delivered sustainable green building envelope, 9m flexible column bays, double-basement parking, and dual office wings for Siemens, Uber, Mercedes-Benz, and ESRI.',
    codes: 'Everest Urban Development · Al Shams · Medad Consultants · Siemens · Mercedes-Benz · Uber · ESRI',
    stages: {
      day1Copy:
        "Owner's Representative with Everest / Al Shams (2012–2017) on Road 90 South, New Cairo — 28,000 m² BUA, 240M EGP contract value.",
      structureSpec: '2B + G + 6F · 9m Bays',
      structureCopy:
        'Executed two basement parking levels, 9m flexible structural column bays, and dual curved office wings linked by a central core with Medad Consultants.',
      deliverySpec: 'LEED Gold Envelope',
      deliveryCopy:
        'Delivered the LEED Gold sustainable facade, white limestone cladding, blue reflective curtain wall, and granite courtyard.',
      finishedSpec: 'LEED Gold · 28,000 m²',
      finishedCopy:
        'Completed LEED Gold Certified corporate headquarters hosting Siemens, Mercedes-Benz, Uber, and ESRI on Road 90 South.',
      compareCopy:
        'Day 1 archive status alongside the verified finished exterior photograph of Bureau 175.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2012–2017 · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/bureau-175-alshams.jpg',
      afterBadge: 'Finished · After',
      afterCaption: 'Completed LEED Gold facade, Road 90 South',
      afterAlt: 'Bureau 175 completed exterior facade in Fifth Settlement',
    },
  },

  bureau58: {
    id: 'bureau58',
    number: '03',
    shortLabel: 'Bureau 58',
    signLabel: 'BUREAU 58',
    angleDeg: 27,
    colorHex: 0x58c4f6,
    colorCss: '#58C4F6',
    archetype: 'corporate',
    title: 'Bureau 58 Business Park',
    period: '2016–Oct 2024',
    location: 'Opposite AUC, Cairo',
    role: 'Oversight & HQ Supervision',
    shortRole: 'HQ Supervision',
    image: '../assets/projects/bureau-58-alshams.jpg',
    imageCaption: 'Completed curved stone and glass piazza — Bureau 58 Business Park',
    secondaryImage: '../assets/projects/bureau-58-b.jpg',
    secondaryCaption: 'Exterior aerial overview — Bureau 58 opposite AUC',
    alt: 'Bureau 58 Business Park contemporary curved stone and glass piazza opposite AUC in Fifth Settlement',
    summary:
      'LEED Gold (v4 Core & Shell, ~21% energy savings) gated corporate business park in Sector 4 City Centre opposite the American University in Cairo (AUC) — 31,000 m² total BUA across Basement + Ground + 2 Typical Floors in 3 standalone buildings around a central stone piazza. Oversaw civil, MEP & finishing with Everest / Al Shams (awarded 2016) and supervised multinational HQ fit-outs (2018–Oct 2024).',
    metrics: [
      { label: 'Built-Up Area', value: '31,000 m² · B+G+2F' },
      { label: 'Certification', value: 'LEED Gold (~21% Save)' },
      { label: 'Major HQs', value: "AstraZeneca · L'Oréal" },
      { label: 'Additional HQ', value: 'Coca-Cola Egypt' },
    ],
    challenge:
      'Coordinated three standalone administrative buildings (Civil, Electromechanical & Finishing) around a central paved stone piazza for multinational corporate headquarters.',
    codes: "Everest Properties · Al Shams (2016) · Art City · AstraZeneca · L'Oréal · Coca-Cola Egypt",
    stages: {
      day1Copy:
        '31,000 m² BUA LEED Gold business park opposite AUC (Sector 4, New Cairo) — civil, MEP & finishing oversight with Everest / Al Shams (awarded 2016) and HQ fit-out supervision through Oct 2024.',
      structureSpec: '3 Bldgs · B + G + 2F',
      structureCopy:
        'Coordinated reinforced concrete execution across three standalone administrative buildings arranged around a central gated stone piazza.',
      deliverySpec: 'LEED v4 MEP & Piazza',
      deliveryCopy:
        'Delivered curved composite-panel and reflective-glass facades, energy-saving MEP (~21% reduction), checkered stone piazza, and tenant HQ fit-outs.',
      finishedSpec: 'LEED Gold · 31,000 m²',
      finishedCopy:
        "Completed operational business park housing AstraZeneca, L'Oréal Egypt, and Coca-Cola Egypt headquarters opposite AUC.",
      compareCopy:
        'Day 1 archive status alongside the verified finished stone piazza photograph of Bureau 58.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2016–Oct 2024 · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/bureau-58-alshams.jpg',
      afterBadge: 'Finished · After',
      afterCaption: 'Stone piazza opposite AUC',
      afterAlt: 'Bureau 58 Business Park completed stone piazza opposite AUC',
    },
  },

  maestro: {
    id: 'maestro',
    number: '04',
    shortLabel: 'Maestro Mall',
    signLabel: 'MAESTRO MALL',
    angleDeg: 9,
    colorHex: 0x76a8ff,
    colorCss: '#76A8FF',
    archetype: 'corporate',
    title: 'Maestro Mall — New Capital',
    period: '2018–Oct 2024',
    location: 'Downtown · New Capital',
    role: 'Supervision · Alex Consult JV',
    shortRole: 'Alex Consult JV',
    image: '../assets/projects/mastro-mall.webp',
    imageCaption: 'Exterior visualization — Maestro Mall, Downtown New Capital',
    secondaryImage: null,
    alt: 'Maestro Mall Downtown New Administrative Capital contemporary glass facade and open plazas',
    summary:
      'Commercial and administrative landmark at Plot 1 (Western Entrance of Downtown New Administrative Capital, facing Misr Mosque near the Monorail & Green River) — ~5,300 m² land (30% footprint, ~1,600 m² floorplates, Ground + 5 Floors). Supervised in Joint Venture with Alex Consult (Dr. Mohamed Taher Hashem, 2018–Oct 2024).',
    metrics: [
      { label: 'Site & Footprint', value: '~5,300 m² · 30% Built' },
      { label: 'Structure', value: 'G + 5F (~1,600 m²/fl)' },
      { label: 'Supervision', value: 'Alex Consult JV' },
      { label: 'Design & MEP', value: 'Raef Fahmy · HTCO · KAD' },
    ],
    challenge:
      'Supervised structural concrete framing, panoramic glass curtain walls, exposed rooftop V-truss skybridge, solar-assisted roof systems, and open retail plazas.',
    codes: 'Art City Engineering Consultancy · Alex Consult (Dr. Mohamed Taher Hashem) · Marota Developments · Raef Fahmy · Sabbour · HTCO · KAD',
    stages: {
      day1Copy:
        'Supervision mandate in Joint Venture with Alex Consult (2018–Oct 2024) for Maestro Mall on Plot 1 (~5,300 m²), Downtown New Administrative Capital.',
      structureSpec: 'G + 5F · V-Truss Bridge',
      structureCopy:
        'Supervised Ground + 5 Floors reinforced concrete framing (~1,600 m² floorplates) and the signature steel V-truss bridge spanning the open central courtyard.',
      deliverySpec: 'Panoramic Glass & Solar',
      deliveryCopy:
        'Oversaw undulating white-ribbon floor edges, panoramic curtain-wall glazing, open cafe terraces, mechanical parking, and solar-assisted rooftop systems.',
      finishedSpec: 'Plot 1 · Downtown NAC',
      finishedCopy:
        'Completed architectural vision for Maestro Mall uniting 70% open landscaped plazas with glazed commercial and administrative levels.',
      compareCopy:
        'Day 1 archive status alongside the Maestro Mall exterior visualization.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2018–Oct 2024 · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/mastro-mall.webp',
      afterBadge: 'After · Render',
      afterCaption: 'Maestro Mall exterior visualization, New Capital',
      afterAlt: 'Maestro Mall Downtown New Administrative Capital exterior visualization',
    },
  },

  hospital: {
    id: 'hospital',
    number: '05',
    shortLabel: 'Union Hospital',
    signLabel: 'UNION HOSP.',
    angleDeg: -9,
    colorHex: 0xb79cff,
    colorCss: '#B79CFF',
    archetype: 'clinical',
    title: 'Egyptian Union Hospital',
    period: '2012–2017',
    location: 'New Cairo',
    role: 'Construction Manager (Everest / Al Shams)',
    shortRole: 'Const. Manager',
    image: null,
    imageCaption: null,
    secondaryImage: null,
    alt: 'Egyptian Union Hospital (EFCBC) civil engineering record in New Cairo',
    summary:
      'Managed construction of the Egyptian Union Hospital (Egyptian Federation for Construction & Building Contractors — EFCBC Hospital, awarded 2012) in New Cairo near Air Force Specialized Hospital with Everest / Al Shams (2012–2017). Scope covered hospital civil works (concrete & masonry) under consultant ACE Consulting Engineers — Moharram Bakhoum.',
    metrics: [
      { label: 'Owner & Award', value: 'EFCBC · Awarded 2012' },
      { label: 'Consultant', value: 'ACE Moharram Bakhoum' },
      { label: 'Civil Scope', value: 'Concrete & Masonry' },
      { label: 'Location', value: 'New Cairo · Air Force Vic.' },
    ],
    challenge:
      'Executed hospital-grade reinforced concrete structural frames, masonry partitioning, clinical floor zoning, and provisions for medical gas and HVAC systems.',
    codes: 'EFCBC Hospital · Everest / Al Shams · ACE Moharram Bakhoum (Also: Maadi Cardiovascular Center 2018–2024)',
    stages: {
      day1Copy:
        'Construction Manager (2012–2017) with Everest / Al Shams for EFCBC Hospital (awarded 2012) near Air Force Specialized Hospital, New Cairo.',
      structureSpec: 'Concrete & Masonry · ACE',
      structureCopy:
        'Executed hospital-grade reinforced concrete structural frames and clinical masonry works under consultant ACE Moharram Bakhoum.',
      deliverySpec: 'Clinical Zoning & MEP',
      deliveryCopy:
        'Coordinated clinical floor zoning, medical gas routing provisions, and hospital HVAC service shafts for specialized healthcare delivery.',
      finishedSpec: 'New Cairo Healthcare',
      finishedCopy:
        'Delivered civil construction scope for EFCBC Hospital, later expanding into Maadi Cardiovascular Center conversion and medical facility budgets (2018–2024).',
      compareCopy:
        'Verified Day 1 and completion photographs for EFCBC Hospital are not yet archived — both halves display archive-pending plates.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2012–2017 · Day 1 site photo not yet archived',
      afterImage: null,
      afterBadge: 'Finished · After',
      afterTitle: 'Site photo pending',
      afterCaption: 'New Cairo · Verified completion photo not yet archived',
      afterAlt: '',
    },
  },

  benisuef: {
    id: 'benisuef',
    number: '06',
    shortLabel: 'Beni Suef Uni',
    signLabel: 'BENI SUEF',
    angleDeg: -27,
    colorHex: 0xe096d4,
    colorCss: '#E096D4',
    archetype: 'clinical',
    title: 'Beni Suef University',
    period: '2018–Oct 2024',
    location: 'Beni Suef · Campus',
    role: 'Technical Office Manager (Part-Time)',
    shortRole: 'Tech. Office Mgr',
    image: '../assets/projects/beni-suef-uni.jpg',
    imageCaption: 'Beni Suef University main campus overlooking landscaped courtyard',
    secondaryImage: null,
    alt: 'Beni Suef University main campus building overlooking green landscaped courtyard',
    summary:
      'Served as part-time Technical Office Manager for Beni Suef University projects during 2018–Oct 2024 consultancy practice with Art City Engineering Consultancy, overseeing shop drawings, BOQ verification, and variation orders.',
    metrics: [
      { label: 'Role', value: 'Technical Office Mgr' },
      { label: 'Institution', value: 'Beni Suef University' },
      { label: 'Practice', value: 'Art City Consultancy' },
      { label: 'Period', value: '2018–Oct 2024' },
    ],
    challenge:
      'Managed shop drawings, bill-of-quantities (BOQ) verification, variation orders, and institutional technical coordination across university facilities.',
    codes: 'Beni Suef University · Art City Engineering Consultancy (Also: Food Industries Chamber HQ)',
    stages: {
      day1Copy:
        'Appointed part-time Technical Office Manager for Beni Suef University projects during 2018–Oct 2024 consultancy practice.',
      structureSpec: 'Shop Drawings & Specs',
      structureCopy:
        'Reviewed and coordinated technical shop drawings and structural/architectural documentation for university project execution.',
      deliverySpec: 'BOQ & Variation Control',
      deliveryCopy:
        'Managed BOQ verification, variation orders, and institutional compliance to keep academic campus works on track.',
      finishedSpec: 'Operational Campus',
      finishedCopy:
        "Completed technical office delivery supporting Beni Suef University's main academic campus and landscaped grounds.",
      compareCopy:
        'Day 1 archive status alongside the verified Beni Suef University campus photograph.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2018–Oct 2024 · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/beni-suef-uni.jpg',
      afterBadge: 'Finished · After',
      afterCaption: 'Beni Suef University main campus & courtyard',
      afterAlt: 'Beni Suef University completed main campus building',
    },
  },

  stoda: {
    id: 'stoda',
    number: '07',
    shortLabel: 'STODA',
    signLabel: 'STODA',
    angleDeg: -45,
    colorHex: 0x5fd4a0,
    colorCss: '#5FD4A0',
    archetype: 'masterplan',
    title: 'STODA Mixed-Use Complex',
    period: '2018–Oct 2024',
    location: "Sa'eqa St · Sheraton",
    role: 'Supervision · Alex Consult JV',
    shortRole: 'Alex Consult JV',
    image: '../assets/projects/stoda-ilcazar.jpg',
    imageCaption: 'Aerial view of STODA circular commercial plaza and residential blocks',
    secondaryImage: '../assets/projects/stoda-wc.webp',
    secondaryCaption: 'Completed residential block elevation — STODA Complex',
    alt: 'Aerial view of STODA Mixed-Use Complex in Sheraton Cairo showing circular commercial plaza and residential buildings',
    summary:
      "Supervised the 119-Feddan STODA mixed-use compound at the intersection of Sheraton (Sa'eqa St), Suez Road, and Autostrad (5 min from Cairo International Airport) for the Ministry of Defense in Joint Venture with Alex Consult (Dr. Mohamed Taher Hashem, 2018–Oct 2024).",
    metrics: [
      { label: 'Masterplan', value: '119 Feddan · Sheraton' },
      { label: 'Authority', value: 'Ministry of Defense' },
      { label: 'Supervision', value: 'Alex Consult JV' },
      { label: 'Typology', value: 'Mixed-Use & Residential' },
    ],
    challenge:
      'Coordinated multi-contractor structural execution, dark/light-grey architectural exterior finishes, aluminum glazing, circular commercial horseshoe plaza, and full site infrastructure across 119 feddans.',
    codes: "Ministry of Defense · Alex Consult JV · STODA Sa'eqa St · Suez Rd / Autostrad (Also: Midway Housing 25 Bldgs)",
    stages: {
      day1Copy:
        "Ministry of Defense supervision mandate with Alex Consult JV (2018–Oct 2024) for the 119-Feddan STODA mixed-use complex on Sa'eqa Street, Sheraton.",
      structureSpec: 'Multi-Contractor Framing',
      structureCopy:
        'Supervised multi-contractor reinforced concrete execution across residential, commercial, and administrative building clusters.',
      deliverySpec: 'Finishes & Infrastructure',
      deliveryCopy:
        'Coordinated architectural exterior finishes, internal road networks, landscaping, and the signature circular commercial plaza.',
      finishedSpec: '119 Feddan · Completed',
      finishedCopy:
        'Completed mixed-use complex uniting the circular retail ring, residential blocks, and Sheraton corridor access.',
      compareCopy:
        'Day 1 archive status alongside the verified aerial photograph of the completed STODA Complex.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2018–Oct 2024 · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/stoda-ilcazar.jpg',
      afterBadge: 'Finished · After',
      afterCaption: 'Completed STODA circular plaza & residential aerial',
      afterAlt: 'Completed STODA Mixed-Use Complex aerial view in Sheraton Cairo',
    },
  },

  theview: {
    id: 'theview',
    number: '08',
    shortLabel: 'The View',
    signLabel: 'THE VIEW',
    angleDeg: -63,
    colorHex: 0x45d3c2,
    colorCss: '#45D3C2',
    archetype: 'resort',
    title: 'The View Hurghada',
    period: '2007–2010',
    location: 'Old Sheraton · Hurghada',
    role: "Owner's Rep · Misr Kuwaiti Co.",
    shortRole: "Owner's Rep.",
    image: '../assets/projects/the-view-hurghada-b.webp',
    imageCaption: 'The View Hurghada terraced cliffside residences, stone retaining walls & pools overlooking the Red Sea',
    secondaryImage: '../assets/projects/the-view-hurghada-nubian.jpg',
    secondaryCaption: 'The View Hurghada — Nubian Village phase arched courtyard & turquoise pool',
    alt: 'The View Hurghada cliffside terraced terracotta-sandstone residential buildings, stepped stone retaining walls, and pools overlooking the Red Sea',
    summary:
      "Owner's Representative for Egyptian Kuwaiti Developers / Misr Kuwaiti Company (2007–2010), overseeing complete execution of The View Hurghada on Old Sheraton Road — a ~200,000 m² cliffside mountain-slope residential tourist compound overlooking the Red Sea and Abu Minqar Island, spanning the Main Building, Nubian Village, The Hill, Villas, cascading pools, landscaping, and pedestrian bridges.",
    metrics: [
      { label: 'Developer', value: 'Misr Kuwaiti (EKD)' },
      { label: 'Masterplan', value: '~200,000 m² Cliffside' },
      { label: 'Phases', value: 'Nubian · Hill · Villas' },
      { label: 'Period', value: '2007–2010' },
    ],
    challenge:
      'Engineered steep mountain-slope grading, stepped natural-stone retaining walls, pedestrian bridges linking upper cliff terraces to the beachfront, Nubian-arched courtyard residences, and multi-level swimming pools.',
    codes: 'Misr Kuwaiti Co. (Egyptian Kuwaiti Developers / EK Holding) · Old Sheraton Rd · Hurghada (Earlier: Lavita 5★ Sharm · Tabarak City)',
    stages: {
      day1Copy:
        "Owner's Representative for Misr Kuwaiti Co. (2007–2010) on Old Sheraton Road, Hurghada — ~200,000 m² cliffside tourist compound overlooking the Red Sea & Abu Minqar Island.",
      structureSpec: 'Cliff Terraces & Bridges',
      structureCopy:
        'Engineered steep mountain-slope grading, stepped stone retaining walls, concrete frames for cliffside residential blocks, and pedestrian bridges.',
      deliverySpec: 'Nubian Village & Pools',
      deliveryCopy:
        'Delivered warm terracotta-sandstone arched facades, the Nubian Village courtyard phase, terraced pools, and lush cliffside landscaping.',
      finishedSpec: 'Cliffside Red Sea Resort',
      finishedCopy:
        'Handed over the completed tiered clifftop community descending from Old Sheraton Road down to the private Red Sea beachfront.',
      compareCopy:
        'Day 1 archive status alongside the verified cliffside exterior photograph of The View Hurghada.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2007–2010 · Day 1 site photo not yet archived',
      afterImage: '../assets/projects/the-view-hurghada-b.webp',
      afterBadge: 'Finished · After',
      afterCaption: 'The View Hurghada cliffside residences & terraced pools',
      afterAlt: 'The View Hurghada terraced cliffside residences and pools overlooking the Red Sea',
    },
  },
};

const PROJECT_ORDER = ['arqa', 'bureau175', 'bureau58', 'maestro', 'hospital', 'benisuef', 'stoda', 'theview'];

function wingToWorld(rotY, lx, ly, lz) {
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  return [HUB.x + lx * c + lz * s, ly, HUB.z - lx * s + lz * c];
}

function getNextProjectId(id) {
  const i = PROJECT_ORDER.indexOf(id);
  return PROJECT_ORDER[(i + 1) % PROJECT_ORDER.length];
}

function buildProjectStops(p, webglActive) {
  const nextP = PROJECTS[getNextProjectId(p.id)];
  const day1NavHint = webglActive
    ? 'Click any glowing line or scroll forward to trace Day 1 through finished product.'
    : 'Scroll or use the dock below to step from Day 1 to finished product and 50/50 comparison.';

  return [
    {
      timeLabel: `Line ${p.number} · Day 1`,
      spec: p.period,
      elev: STOP_ELEV_LABELS[0],
      title: p.title,
      copy: `${p.stages.day1Copy} ${day1NavHint}`,
      showStats: true,
      fallback: p.image,
      actions: [
        { label: webglActive ? 'Walk Day 1 → Finish' : 'Start Day 1 → Finish', kind: 'solid', jump: 1 },
        { label: 'Full CV (1992–Present)', kind: 'ghost', practice: true },
      ],
    },
    {
      timeLabel: `Line ${p.number} · Structure`,
      spec: p.stages.structureSpec,
      elev: STOP_ELEV_LABELS[1],
      title: `${p.shortLabel} — Structural Stage`,
      copy: p.stages.structureCopy,
      fallback: p.image,
      actions: [
        { label: 'Next: Delivery', kind: 'solid', jump: 2 },
        { label: 'Project specs', kind: 'ghost', spec: p.id },
      ],
    },
    {
      timeLabel: `Line ${p.number} · Delivery`,
      spec: p.stages.deliverySpec,
      elev: STOP_ELEV_LABELS[2],
      title: `${p.shortLabel} — Envelope & Systems`,
      copy: p.stages.deliveryCopy,
      fallback: p.image,
      actions: p.secondaryImage
        ? [
            { label: 'Next: Finished', kind: 'solid', jump: 3 },
            { label: 'Alternate view', kind: 'ghost', altView: true },
            { label: 'Project specs', kind: 'ghost', spec: p.id },
          ]
        : [
            { label: 'Next: Finished', kind: 'solid', jump: 3 },
            { label: 'Project specs', kind: 'ghost', spec: p.id },
          ],
    },
    {
      timeLabel: `Line ${p.number} · Finished`,
      spec: p.stages.finishedSpec,
      elev: STOP_ELEV_LABELS[3],
      title: `${p.shortLabel} — Finished Product`,
      copy: p.stages.finishedCopy,
      fallback: p.image,
      actions: [
        { label: '50/50 Before / After', kind: 'solid', jump: 4 },
        { label: 'Project specs', kind: 'ghost', spec: p.id },
      ],
    },
    {
      timeLabel: `Line ${p.number} · 50/50`,
      spec: p.location,
      elev: STOP_ELEV_LABELS[4],
      title: `${p.shortLabel} — Day 1 vs. Finished`,
      copy: p.stages.compareCopy,
      showCompare: true,
      showCreatorStrip: true,
      fallback: p.image,
      actions: [
        { label: 'Project specs', kind: 'solid', spec: p.id },
        { label: `Next: ${nextP.shortLabel}`, kind: 'ghost', path: nextP.id, startAt: 0 },
        { label: 'Full CV', kind: 'ghost', practice: true },
        { label: 'Share link', kind: 'ghost', shareLink: true },
        { label: 'Copy phone', kind: 'ghost', copyPhone: true },
      ],
    },
  ];
}

/* ---------- Shared Application State ---------- */
const state = {
  pathId: 'arqa',
  skyMode: 'auto',
  activePolarity: 'night',
  activeStop: 0,
  targetScrollT: 0,
  altView: false,
  specId: 'arqa',
  webglActive: false,
  lastFocused: null,
  tourActive: false,
  compareSplit: 50,
};

let switchPath3D = () => {};
let applyPolarity3D = () => {};
let hudRenderToken = 0;
let altSwapToken = 0;
let hudSwapTimer = null;
let currentFallbackSrc = null;
let bootVeilDismissed = false;
let hasUserNavigated = false;
let tourTimer = null;
let rafId = 0;
let navFromBoot = true;
let isHandlingResize = false;

/* Architectural Boot Entrance Veil */
function dismissBootVeil() {
  if (bootVeilDismissed) return;
  bootVeilDismissed = true;
  const veil = document.getElementById('boot-veil');
  if (veil) {
    veil.classList.add('is-ready');
    window.setTimeout(() => {
      if (veil) veil.hidden = true;
    }, 520);
  }
}

/* URL Hash Deep-Linking (#projectId/stop/skyMode) */
function syncHashUrl() {
  if (!hasUserNavigated) return;
  const parts = [state.pathId, String(state.activeStop)];
  if (state.skyMode !== 'auto') parts.push(state.skyMode);
  const nextHash = `#${parts.join('/')}`;
  if (window.location.hash !== nextHash) {
    try {
      window.history.replaceState(null, '', nextHash);
    } catch {
      /* ignore history restriction on file:// origins */
    }
  }
}

function parseInitialHash() {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw) return null;
  const [rawId, rawStop, rawSky] = raw.split('/').map((s) => s.toLowerCase());
  const result = {};
  if (rawId && PROJECTS[rawId]) result.pathId = rawId;
  if (rawStop !== undefined && rawStop !== '' && /^\d+$/.test(rawStop)) {
    const parsedStop = Number(rawStop);
    if (Number.isInteger(parsedStop) && parsedStop >= 0 && parsedStop <= MAX_STOP) {
      result.stop = parsedStop;
    }
  }
  if (rawSky && SKY_MODES.includes(rawSky)) {
    result.skyMode = rawSky;
  }
  return Object.keys(result).length ? result : null;
}

/* Guided Architectural Auto-Tour */
const tourBtnEl = document.getElementById('tour-btn');
const tourLabelEl = tourBtnEl?.querySelector('.tour-label');

function syncTourButton() {
  if (!tourBtnEl) return;
  tourBtnEl.setAttribute('aria-pressed', String(state.tourActive));
  tourBtnEl.setAttribute('aria-label', state.tourActive ? 'Pause guided architectural tour' : 'Start guided architectural tour');
  if (tourLabelEl) tourLabelEl.textContent = state.tourActive ? 'Pause' : 'Tour';
}

function stopTour() {
  if (tourTimer) {
    window.clearTimeout(tourTimer);
    tourTimer = null;
  }
  if (!state.tourActive) return;
  state.tourActive = false;
  syncTourButton();
}

function scheduleTourStep() {
  if (tourTimer) {
    window.clearTimeout(tourTimer);
    tourTimer = null;
  }
  if (!state.tourActive) return;
  const delayMs = state.activeStop === MAX_STOP ? 4800 : 3600;
  tourTimer = window.setTimeout(() => {
    tourTimer = null;
    if (!state.tourActive || openSheetEl || isLightboxOpen()) {
      stopTour();
      return;
    }
    if (state.activeStop < MAX_STOP) {
      jumpToStop(state.activeStop + 1, { fromTour: true });
    } else {
      selectPath(getNextProjectId(state.pathId), 0, { fromTour: true });
    }
    scheduleTourStep();
  }, delayMs);
}

function startTour() {
  if (openSheetEl || isLightboxOpen() || document.hidden) return;
  state.tourActive = true;
  syncTourButton();
  scheduleTourStep();
}

function toggleTour() {
  if (state.tourActive) stopTour();
  else startTour();
}

tourBtnEl?.addEventListener('click', (e) => {
  e.preventDefault();
  toggleTour();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopTour();
});

/* Smooth-scroll lock + pure-JS quintic scroll tween controller (no CSS scroll-behavior fighting rAF) */
const scrollLock = {
  active: false,
  targetStop: 0,
  targetY: 0,
  timer: null,
};

function clearScrollLock() {
  if (!scrollLock.active) return;
  scrollLock.active = false;
  if (scrollLock.timer) {
    window.clearTimeout(scrollLock.timer);
    scrollLock.timer = null;
  }
}

function startScrollLock(targetStop, targetY) {
  clearScrollLock();
  if (REDUCED_MOTION) return;
  scrollLock.active = true;
  scrollLock.targetStop = targetStop;
  scrollLock.targetY = targetY;
  scrollLock.timer = window.setTimeout(clearScrollLock, 950);
}

const scrollTween = createScrollTweenController({
  onComplete: clearScrollLock,
  onCancel: clearScrollLock,
});

window.addEventListener('scrollend', () => {
  if (!scrollTween.isActive()) clearScrollLock();
}, { passive: true });
window.addEventListener('wheel', () => {
  scrollTween.cancel();
  clearScrollLock();
  stopTour();
}, { passive: true });
window.addEventListener('touchstart', (e) => {
  if (e.target?.closest?.('#tour-btn')) return;
  scrollTween.cancel();
  clearScrollLock();
  stopTour();
}, { passive: true });
window.addEventListener('pointerdown', (e) => {
  if (e.target?.closest?.('#tour-btn')) return;
  scrollTween.cancel();
  clearScrollLock();
}, { passive: true });
window.addEventListener('keydown', (e) => {
  const isNavKey = (
    e.key === 'ArrowDown' || e.key === 'ArrowUp' ||
    e.key === 'PageDown' || e.key === 'PageUp' ||
    e.key === 'Home' || e.key === 'End' || e.key === ' '
  );
  if (!isNavKey) return;
  if (e.key === ' ' && e.target?.closest?.('button, a, [role="button"], [role="tab"], [role="slider"]')) {
    return;
  }
  scrollTween.cancel();
  clearScrollLock();
  if (!openSheetEl && !isLightboxOpen()) stopTour();
});

/* ---------- Image Preloader Cache (prevents HUD/backdrop desync & evicts failed URLs) ---------- */
const imageLoadCache = new Map();

function preloadImage(url) {
  if (!url) return Promise.resolve(false);
  if (imageLoadCache.has(url)) return imageLoadCache.get(url);

  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve(true), () => resolve(true));
      } else {
        resolve(true);
      }
    };
    img.onerror = () => {
      imageLoadCache.delete(url);
      resolve(false);
    };
    img.src = url;
  });
  imageLoadCache.set(url, p);
  return p;
}

function waitImageWithTimeout(url, maxMs = 380) {
  if (!url) return Promise.resolve(false);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(tid);
      resolve(ok);
    };
    const tid = window.setTimeout(() => finish(false), maxMs);
    preloadImage(url).then(finish, () => finish(false));
  });
}

PROJECT_ORDER.forEach((id) => {
  const proj = PROJECTS[id];
  if (proj.image) preloadImage(proj.image);
  if (proj.secondaryImage) preloadImage(proj.secondaryImage);
});

/* ---------- Shared Theme & Scroll Controller (Works in WebGL + Fallback) ---------- */
const telTimeEl = document.getElementById('telemetry-time');
const telElevEl = document.getElementById('telemetry-elev');
const telFillEl = document.getElementById('telemetry-fill');
const dockFillEl = document.getElementById('dock-progress-fill');
const liveStatusEl = document.getElementById('hud-live-status');
const hudFeedbackEl = document.getElementById('hud-feedback');

function applyPolarity(polarity) {
  if (polarity === state.activePolarity) return;
  state.activePolarity = polarity;
  document.documentElement.setAttribute('data-theme', polarity);
  const meta = document.getElementById('theme-color-meta');
  if (meta) {
    meta.setAttribute('content', polarity === 'day' ? '#E6EBF0' : polarity === 'wire' ? '#061526' : '#070A0F');
  }
  applyPolarity3D(polarity);
}

function syncFallbackTheme() {
  if (state.webglActive) return;
  if (state.skyMode === 'auto') {
    const key = FALLBACK_SKY_BY_STOP[state.activeStop] || FALLBACK_SKY_BY_STOP[0];
    applyPolarity(key.polarity);
    if (telTimeEl) telTimeEl.textContent = key.name;
  } else {
    applyPolarity(state.skyMode);
    if (telTimeEl) telTimeEl.textContent = SKY_LABELS[state.skyMode].toUpperCase();
  }
}

function jumpToStop(idx, opts = {}) {
  if (!opts.fromTour) stopTour();
  if (!opts.fromBoot && !opts.fromTour) hasUserNavigated = true;
  const clamped = Math.max(0, Math.min(MAX_STOP, idx));
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (clamped / MAX_STOP) * maxScroll;

  if (clamped !== state.activeStop) {
    state.activeStop = clamped;
    renderStopHud();
  }
  syncHashUrl();
  if (Math.abs(window.scrollY - targetY) > 2) {
    startScrollLock(clamped, targetY);
    scrollTween.start(targetY, {
      durationMs: 740,
      instant: Boolean(opts.instant || REDUCED_MOTION),
    });
  } else {
    scrollTween.cancel();
    clearScrollLock();
  }
}

function readScrollT() {
  if (isHandlingResize) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const t = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  state.targetScrollT = Number.isFinite(t) ? t : 0;

  if (scrollLock.active) {
    if (!scrollTween.isActive() && Math.abs(window.scrollY - scrollLock.targetY) <= 6) {
      clearScrollLock();
    }
  } else {
    const stopIdx = Math.min(MAX_STOP, Math.max(0, Math.round(state.targetScrollT * MAX_STOP)));
    if (stopIdx !== state.activeStop) {
      state.activeStop = stopIdx;
      if (!navFromBoot && !state.tourActive) {
        hasUserNavigated = true;
      }
      renderStopHud();
      syncHashUrl();
    }
  }

  if (dockFillEl) dockFillEl.style.transform = `scaleX(${state.targetScrollT.toFixed(4)})`;
  if (telFillEl) telFillEl.style.transform = `scaleY(${Math.max(0.08, state.targetScrollT).toFixed(4)})`;
  updateRadialCompass(state.targetScrollT);
  syncFallbackTheme();
}

function handleViewportResize() {
  const lockedStop = state.activeStop;
  isHandlingResize = true;
  scrollTween.cancel();
  clearScrollLock();
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const anchoredY = (lockedStop / MAX_STOP) * maxScroll;
  window.scrollTo({ top: anchoredY, behavior: 'auto' });
  state.targetScrollT = lockedStop / MAX_STOP;
  isHandlingResize = false;
  if (dockFillEl) dockFillEl.style.transform = `scaleX(${state.targetScrollT.toFixed(4)})`;
  if (telFillEl) telFillEl.style.transform = `scaleY(${Math.max(0.08, state.targetScrollT).toFixed(4)})`;
  updateRadialCompass(state.targetScrollT);
  syncFallbackTheme();
}

window.addEventListener('scroll', readScrollT, { passive: true });
window.addEventListener('resize', handleViewportResize, { passive: true });

/* ---------- Interactive 50/50 Halved Before / After Split Comparison ---------- */
const compareFrameEl = document.getElementById('compare-frame');
const compareDividerEl = document.getElementById('compare-divider');
const compareDividerTagEl = document.getElementById('compare-divider-tag');

function setCompareSplit(pct) {
  const clamped = Math.max(10, Math.min(90, pct));
  const rounded = Math.round(clamped);
  state.compareSplit = clamped;
  if (compareFrameEl) compareFrameEl.style.setProperty('--split', `${clamped.toFixed(1)}%`);
  if (compareDividerEl) {
    compareDividerEl.setAttribute('aria-valuenow', String(rounded));
    compareDividerEl.setAttribute('aria-valuetext', `${rounded}% Before, ${100 - rounded}% After`);
  }
  if (compareDividerTagEl) {
    compareDividerTagEl.textContent = Math.abs(clamped - 50) <= 2 ? '50/50' : `${rounded}%`;
  }
}

if (compareFrameEl && compareDividerEl) {
  let isScrubbing = false;
  let capturedPointerId = null;
  const updateFromClientX = (clientX) => {
    const rect = compareFrameEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    setCompareSplit(((clientX - rect.left) / rect.width) * 100);
  };
  const safeCapture = (pointerId) => {
    capturedPointerId = pointerId;
    try {
      compareDividerEl.setPointerCapture?.(pointerId);
    } catch {
      /* ignore synthetic or invalid pointer capture */
    }
  };
  const safeRelease = () => {
    if (capturedPointerId === null) return;
    const pid = capturedPointerId;
    capturedPointerId = null;
    try {
      if (compareDividerEl.hasPointerCapture?.(pid)) {
        compareDividerEl.releasePointerCapture?.(pid);
      }
    } catch {
      /* ignore release on detached or lost pointer */
    }
  };

  compareDividerEl.addEventListener('pointerdown', (e) => {
    isScrubbing = true;
    stopTour();
    safeCapture(e.pointerId);
    updateFromClientX(e.clientX);
    e.stopPropagation();
  });
  compareFrameEl.addEventListener('pointerdown', (e) => {
    if (e.target === compareDividerEl || compareDividerEl.contains(e.target)) return;
    isScrubbing = true;
    stopTour();
    safeCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  window.addEventListener('pointermove', (e) => {
    if (!isScrubbing) return;
    updateFromClientX(e.clientX);
  }, { passive: true });
  const endScrub = () => {
    isScrubbing = false;
    safeRelease();
  };
  window.addEventListener('pointerup', endScrub);
  window.addEventListener('pointercancel', endScrub);

  compareDividerEl.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    stopTour();
    setCompareSplit(50);
  });
  compareDividerEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); stopTour(); setCompareSplit(state.compareSplit - 5); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stopTour(); setCompareSplit(state.compareSplit + 5); }
    else if (e.key === 'Home') { e.preventDefault(); stopTour(); setCompareSplit(10); }
    else if (e.key === 'End') { e.preventDefault(); stopTour(); setCompareSplit(90); }
  });
}

function renderComparePlaceholder(container, { badge, title, caption, isBefore }) {
  container.innerHTML = '';
  const plate = document.createElement('div');
  plate.className = 'compare-placeholder';

  const badgeEl = document.createElement('span');
  badgeEl.className = 'compare-badge mono-num';
  badgeEl.textContent = badge;

  const center = document.createElement('div');
  center.className = 'compare-placeholder-center';
  center.innerHTML = isBefore
    ? '<svg class="compare-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M5 20V8l7-4 7 4v12"/><path d="M9 20v-6h6v6" stroke-dasharray="2 2"/></svg>'
    : '<svg class="compare-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-4 4 3 4-4 5 5"/></svg>';

  const titleEl = document.createElement('span');
  titleEl.className = 'compare-placeholder-title';
  titleEl.textContent = title || 'Archive pending';

  const subEl = document.createElement('span');
  subEl.className = 'compare-placeholder-sub mono-num';
  subEl.textContent = caption;

  center.append(titleEl, subEl);
  plate.append(badgeEl, center);
  container.appendChild(plate);
}

function renderCompareHalf(container, opts) {
  const { image, alt, badge, caption } = opts;
  container.innerHTML = '';

  if (image) {
    const img = document.createElement('img');
    img.className = 'compare-img';
    img.src = image;
    img.alt = alt || caption || badge;
    img.onerror = () => {
      if (!container.contains(img)) return;
      renderComparePlaceholder(container, opts);
    };

    const scrim = document.createElement('div');
    scrim.className = 'compare-scrim';
    scrim.setAttribute('aria-hidden', 'true');

    const badgeEl = document.createElement('span');
    badgeEl.className = 'compare-badge mono-num';
    badgeEl.textContent = badge;

    const capEl = document.createElement('span');
    capEl.className = 'compare-caption';
    capEl.textContent = caption;

    container.append(img, scrim, badgeEl, capEl);
    return;
  }

  renderComparePlaceholder(container, opts);
}

function syncComparisonFrame(project, visible) {
  const frame = document.getElementById('compare-frame');
  const beforeEl = document.getElementById('compare-before');
  const afterEl = document.getElementById('compare-after');
  if (!frame || !beforeEl || !afterEl) return;

  if (!visible) {
    frame.hidden = true;
    beforeEl.innerHTML = '';
    afterEl.innerHTML = '';
    return;
  }

  const cmp = project.comparison;
  renderCompareHalf(beforeEl, {
    image: cmp.beforeImage,
    alt: cmp.beforeAlt,
    badge: cmp.beforeBadge,
    title: cmp.beforeTitle,
    caption: cmp.beforeCaption,
    isBefore: true,
  });
  renderCompareHalf(afterEl, {
    image: cmp.afterImage,
    alt: cmp.afterAlt,
    badge: cmp.afterBadge,
    title: cmp.afterTitle,
    caption: cmp.afterCaption,
    isBefore: false,
  });
  setCompareSplit(50);
  frame.hidden = false;
}

/* ---------- Live Desktop SVG Radial Compass ---------- */
const compassSvg = document.getElementById('radial-compass');
const compassSpokeEls = {};
let compassBeaconEl = null;

function buildRadialCompass() {
  if (!compassSvg) return;
  const ns = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs = {}) => {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };

  compassSvg.innerHTML = '';
  compassSvg.appendChild(mk('circle', { r: 50, class: 'compass-ring' }));
  compassSvg.appendChild(mk('circle', { r: 28, class: 'compass-ring', 'stroke-dasharray': '2 3' }));

  PROJECT_ORDER.forEach((id) => {
    const p = PROJECTS[id];
    const rad = (p.angleDeg * Math.PI) / 180;
    const dx = -Math.sin(rad);
    const dy = -Math.cos(rad);
    const g = mk('g', {
      class: 'compass-spoke',
      role: 'button',
      tabindex: '0',
      'aria-label': `Jump to Line ${p.number}: ${p.shortLabel}`,
      'data-compass-path': id,
    });
    g.appendChild(mk('line', {
      x1: (dx * 10).toFixed(2), y1: (dy * 10).toFixed(2),
      x2: (dx * 48).toFixed(2), y2: (dy * 48).toFixed(2),
      class: 'compass-spoke-hit',
    }));
    g.appendChild(mk('line', {
      x1: (dx * 10).toFixed(2), y1: (dy * 10).toFixed(2),
      x2: (dx * 48).toFixed(2), y2: (dy * 48).toFixed(2),
      stroke: p.colorCss,
      class: 'compass-spoke-line',
    }));
    g.appendChild(mk('circle', {
      cx: (dx * 49).toFixed(2), cy: (dy * 49).toFixed(2),
      r: '3.2',
      fill: p.colorCss,
      class: 'compass-spoke-node',
    }));
    const title = mk('title');
    title.textContent = `Line ${p.number} · ${p.shortLabel}`;
    g.appendChild(title);

    g.addEventListener('click', () => selectPath(id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPath(id);
      }
    });
    compassSvg.appendChild(g);
    compassSpokeEls[id] = g;
  });

  compassSvg.appendChild(mk('circle', { r: 7, class: 'compass-center' }));
  compassBeaconEl = mk('circle', { r: 4, cx: 0, cy: -12, class: 'compass-beacon' });
  compassSvg.appendChild(compassBeaconEl);
  updateRadialCompass(state.targetScrollT);
}

function updateRadialCompass(t = state.targetScrollT) {
  const active = PROJECTS[state.pathId];
  if (!active || !compassBeaconEl) return;
  Object.entries(compassSpokeEls).forEach(([id, el]) => {
    const isAct = id === state.pathId;
    el.classList.toggle('is-active', isAct);
    el.setAttribute('aria-current', isAct ? 'true' : 'false');
    const node = el.querySelector('.compass-spoke-node');
    if (node) node.setAttribute('r', isAct ? '4.8' : '3.2');
  });
  const rad = (active.angleDeg * Math.PI) / 180;
  const dist = 12 + Math.max(0, Math.min(1, t)) * 36;
  compassBeaconEl.setAttribute('cx', (-Math.sin(rad) * dist).toFixed(2));
  compassBeaconEl.setAttribute('cy', (-Math.cos(rad) * dist).toFixed(2));
}

/* ---------- Fallback Backdrop Mount & Synchronized Swap (handles null photo cleanly) ---------- */
function mountFallbackImage(url, altText) {
  const fallbackWrap = document.getElementById('webgl-fallback');
  const media = document.getElementById('fallback-media');
  if (!fallbackWrap || !media) return;

  if (!url) {
    media.innerHTML = '';
    currentFallbackSrc = null;
    return;
  }

  let img = media.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.id = 'fallback-bg';
    img.onerror = () => {
      if (media.contains(img)) media.innerHTML = '';
      currentFallbackSrc = null;
    };
    media.appendChild(img);
  }
  if (img.getAttribute('src') !== url) {
    img.src = url;
  }
  img.alt = altText || '';
  currentFallbackSrc = url;
}

function activateFallback() {
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
  state.webglActive = false;
  document.documentElement.setAttribute('data-webgl', 'fallback');

  const canvas = document.getElementById('world-3d');
  const fallback = document.getElementById('webgl-fallback');
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.hidden = false;

  const practiceCta = document.getElementById('practice-close-cta');
  if (practiceCta) practiceCta.textContent = 'Return to portfolio';

  const specFlyBtn = document.getElementById('spec-fly-btn');
  if (specFlyBtn) specFlyBtn.textContent = 'Open project line';

  const proj = PROJECTS[state.pathId];
  mountFallbackImage(proj.image, proj.alt);
  syncFallbackTheme();
  renderStopHud(true);
  dismissBootVeil();
}

/* ---------- Data-Driven HUD & Project Line Switching ---------- */
const hudCard = document.getElementById('active-hud');
const dockRail = document.getElementById('dock-rail');
const pathSwitcher = document.getElementById('path-switcher');
const pathBtns = Array.from(document.querySelectorAll('.path-btn'));
const heroStatsEl = document.getElementById('hero-stats');

function renderHeroStats(proj, visible) {
  if (!heroStatsEl) return;
  heroStatsEl.hidden = !visible;
  if (!visible) return;

  const items = proj.id === 'arqa'
    ? [
        { label: 'Experience', value: '34+ years' },
        { label: 'Education', value: "Ain Shams '91" },
        { label: 'Role', value: 'Head of Eng.' },
      ]
    : [
        { label: 'Period', value: proj.period },
        { label: 'Location', value: proj.location },
        { label: 'Role', value: proj.shortRole || proj.role },
      ];

  heroStatsEl.innerHTML = '';
  items.forEach((it) => {
    const wrap = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = it.label;
    const dd = document.createElement('dd');
    dd.className = 'mono-num';
    dd.textContent = it.value;
    wrap.append(dt, dd);
    heroStatsEl.appendChild(wrap);
  });
}

function renderDockState() {
  if (!dockRail) return;
  const stopBtns = Array.from(dockRail.querySelectorAll('[data-jump]'));
  stopBtns.forEach((btn, i) => {
    const active = i === state.activeStop;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'step');
    else btn.removeAttribute('aria-current');
  });
}

function renderStopHud(immediate = false) {
  const proj = PROJECTS[state.pathId];
  if (!proj) return;
  const stops = buildProjectStops(proj, state.webglActive);
  const stop = stops[state.activeStop];
  if (!stop) return;

  const token = ++hudRenderToken;
  altSwapToken++;
  if (hudSwapTimer) {
    window.clearTimeout(hudSwapTimer);
    hudSwapTimer = null;
  }

  state.altView = false;
  if (hudFeedbackEl) hudFeedbackEl.textContent = '';
  renderDockState();

  const fallbackVisible = !state.webglActive && !document.getElementById('webgl-fallback')?.hidden;
  const targetBg = stop.fallback ?? proj.image ?? null;
  const bgNeedsSwap = fallbackVisible && targetBg !== currentFallbackSrc;
  const fallbackMedia = document.getElementById('fallback-media');

  const commit = () => {
    if (token !== hudRenderToken) return;

    document.documentElement.setAttribute('data-line', state.pathId);
    hudCard.setAttribute('aria-labelledby', `tab-${state.pathId}`);
    pathBtns.forEach((b) => {
      const active = b.dataset.path === state.pathId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });

    if (fallbackVisible) {
      mountFallbackImage(targetBg, proj.alt);
    }

    document.getElementById('hud-time').textContent = stop.timeLabel;
    document.getElementById('hud-spec').textContent = stop.spec;
    document.getElementById('hud-title').textContent = stop.title;
    document.getElementById('hud-copy').textContent = stop.copy;
    renderHeroStats(proj, !!stop.showStats);
    document.getElementById('creator-strip').hidden = !stop.showCreatorStrip;
    hudCard.classList.toggle('is-compare-view', !!stop.showCompare);
    syncComparisonFrame(proj, !!stop.showCompare);

    if (telElevEl) telElevEl.textContent = stop.elev;
    if (liveStatusEl) liveStatusEl.textContent = `${stop.timeLabel}: ${stop.title}`;
    updateRadialCompass(state.targetScrollT);

    const actionsEl = document.getElementById('hud-actions');
    actionsEl.innerHTML = '';
    stop.actions.forEach((a) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = a.kind === 'solid' ? 'btn-solid' : 'btn-ghost';
      btn.textContent = a.label;

      if (a.altView) {
        btn.setAttribute('aria-pressed', String(state.altView));
        btn.addEventListener('click', () => {
          state.altView = !state.altView;
          btn.setAttribute('aria-pressed', String(state.altView));
          btn.textContent = state.altView ? 'Primary view' : 'Alternate view';
          if (fallbackVisible) {
            const swapTok = ++altSwapToken;
            const nextImg = state.altView ? (proj.secondaryImage || proj.image) : proj.image;
            waitImageWithTimeout(nextImg, 320).then(() => {
              if (token === hudRenderToken && swapTok === altSwapToken) {
                mountFallbackImage(nextImg, proj.alt);
              }
            });
          }
        });
      } else if (a.spec) {
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.addEventListener('click', () => openSpecSheet(a.spec));
      } else if (a.practice) {
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.addEventListener('click', () => openSheet(practiceSheet));
      } else if (a.shareLink) {
        btn.addEventListener('click', async () => {
          hasUserNavigated = true;
          syncHashUrl();
          const hashSuffix = state.skyMode !== 'auto' ? `/${state.skyMode}` : '';
          const copied = await copyText(
            window.location.href,
            hudFeedbackEl,
            `Link copied: #${state.pathId}/${state.activeStop}${hashSuffix}`
          );
          if (copied) {
            btn.textContent = 'Link copied';
            window.setTimeout(() => { btn.textContent = 'Share link'; }, 2200);
          }
        });
      } else if (a.copyPhone) {
        btn.addEventListener('click', async () => {
          const copied = await copyText(CONTACT_PHONE, hudFeedbackEl, `Copied: ${CONTACT_PHONE}`);
          if (copied) {
            btn.textContent = 'Phone copied';
            window.setTimeout(() => { btn.textContent = 'Copy phone'; }, 2200);
          }
        });
      } else if (typeof a.jump === 'number') {
        btn.addEventListener('click', () => jumpToStop(a.jump));
      } else if (a.path) {
        btn.addEventListener('click', () => selectPath(a.path, typeof a.startAt === 'number' ? a.startAt : 0));
      }
      actionsEl.appendChild(btn);
    });

    syncFallbackTheme();
    hudCard.classList.remove('is-swapping');
    fallbackMedia?.classList.remove('is-swapping');
  };

  if (immediate || REDUCED_MOTION) {
    if (bgNeedsSwap && targetBg) {
      waitImageWithTimeout(targetBg).then(commit);
    } else {
      commit();
    }
    return;
  }

  hudCard.classList.add('is-swapping');
  if (bgNeedsSwap && targetBg) fallbackMedia?.classList.add('is-swapping');

  const delayPromise = new Promise((resolve) => {
    hudSwapTimer = window.setTimeout(resolve, 65);
  });
  const bgPromise = bgNeedsSwap && targetBg ? waitImageWithTimeout(targetBg, 380) : Promise.resolve(true);

  Promise.all([delayPromise, bgPromise]).then(() => {
    hudSwapTimer = null;
    commit();
  });
}

function centerPathTab(activeBtn) {
  if (!pathSwitcher || !activeBtn) return;
  const targetLeft = activeBtn.offsetLeft - (pathSwitcher.clientWidth - activeBtn.offsetWidth) / 2;
  pathSwitcher.scrollTo({
    left: Math.max(0, targetLeft),
    behavior: REDUCED_MOTION ? 'auto' : 'smooth',
  });
}

function selectPath(pathId, targetStop = null, opts = {}) {
  if (!PROJECTS[pathId]) return;
  if (!opts.fromTour) stopTour();
  if (!opts.fromBoot && !opts.fromTour) hasUserNavigated = true;
  state.pathId = pathId;
  state.altView = false;
  switchPath3D(pathId);
  if (hudFeedbackEl) hudFeedbackEl.textContent = '';

  const activeBtn = pathBtns.find((b) => b.dataset.path === pathId);
  centerPathTab(activeBtn);

  if (typeof targetStop === 'number') {
    const clamped = Math.max(0, Math.min(MAX_STOP, targetStop));
    state.activeStop = clamped;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = (clamped / MAX_STOP) * maxScroll;
    if (Math.abs(window.scrollY - targetY) > 2) {
      startScrollLock(clamped, targetY);
      scrollTween.start(targetY, {
        durationMs: 740,
        instant: Boolean(opts.instant || REDUCED_MOTION),
      });
    } else {
      scrollTween.cancel();
      clearScrollLock();
    }
  }
  syncHashUrl();
  renderStopHud();
}

pathBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => selectPath(btn.dataset.path));
  btn.addEventListener('keydown', (e) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (i + 1) % pathBtns.length;
    else if (e.key === 'ArrowLeft') nextIdx = (i - 1 + pathBtns.length) % pathBtns.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = pathBtns.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const target = pathBtns[nextIdx];
      target.focus();
      selectPath(target.dataset.path);
    }
  });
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

document.querySelectorAll('[data-open-active-spec]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openSpecSheet(state.pathId);
  });
});

/* Sky Mode Switcher (Auto -> Night -> Day -> Wire) */
const modeBtn = document.getElementById('mode-cycle-btn');
const modeLabel = document.getElementById('mode-label');
function setSkyMode(mode, persistHash = true) {
  if (!SKY_MODES.includes(mode)) return;
  state.skyMode = mode;
  if (modeLabel) modeLabel.textContent = SKY_LABELS[mode];
  modeBtn?.setAttribute('aria-label', `Atmosphere mode: ${SKY_LABELS[mode]}. Click to switch.`);
  if (persistHash) {
    hasUserNavigated = true;
    syncHashUrl();
  }
  syncFallbackTheme();
}
modeBtn?.addEventListener('click', () => {
  const next = SKY_MODES[(SKY_MODES.indexOf(state.skyMode) + 1) % SKY_MODES.length];
  setSkyMode(next);
});

/* ---------- Live Same-Document URL Hash Navigation ---------- */
window.addEventListener('hashchange', () => {
  const h = parseInitialHash();
  if (!h) {
    setSkyMode('auto', false);
    return;
  }
  setSkyMode(h.skyMode || 'auto', false);
  const nextPath = h.pathId || state.pathId;
  const nextStop = typeof h.stop === 'number' ? h.stop : state.activeStop;
  if (nextPath !== state.pathId || nextStop !== state.activeStop) {
    selectPath(nextPath, nextStop, { instant: false });
  }
});

/* ---------- Spring Bottom Sheets / Dialogs & Full-Resolution Photo Lightbox ---------- */
const backdrop = document.getElementById('sheet-backdrop');
const specSheet = document.getElementById('spec-sheet');
const practiceSheet = document.getElementById('practice-sheet');
const creatorSheet = document.getElementById('creator-sheet');
const shortcutsSheet = document.getElementById('shortcuts-sheet');
const lightboxEl = document.getElementById('photo-lightbox');
const lightboxStageEl = document.getElementById('lightbox-stage');
const lightboxCounterEl = document.getElementById('lightbox-counter');
const lightboxCaptionEl = document.getElementById('lightbox-caption');
const lightboxPrevBtn = document.getElementById('lightbox-prev');
const lightboxNextBtn = document.getElementById('lightbox-next');
const lightboxCloseBtn = document.getElementById('lightbox-close');

const bgInertEls = [
  document.querySelector('.skip-link'),
  document.getElementById('world-3d'),
  document.getElementById('hud-top'),
  document.getElementById('hud-stage'),
  document.getElementById('spatial-dock'),
  document.getElementById('compass-dock'),
].filter(Boolean);

let openSheetEl = null;
let sheetCloseTimer = null;
let lightboxPhotos = [];
let lightboxIndex = 0;
let lightboxTrigger = null;

function isLightboxOpen() {
  return Boolean(lightboxEl && !lightboxEl.hidden);
}

function syncLightboxChrome() {
  const multi = lightboxPhotos.length > 1;
  if (lightboxPrevBtn) lightboxPrevBtn.hidden = !multi;
  if (lightboxNextBtn) lightboxNextBtn.hidden = !multi;
  if (lightboxCounterEl) {
    lightboxCounterEl.textContent = lightboxPhotos.length
      ? `${lightboxIndex + 1} / ${lightboxPhotos.length}`
      : '0 / 0';
  }
}

function renderLightboxImage() {
  if (!lightboxStageEl) return;
  lightboxStageEl.innerHTML = '';
  if (!lightboxPhotos.length) {
    const empty = document.createElement('div');
    empty.className = 'spec-archive-notice mono-num';
    empty.textContent = 'No project photographs available.';
    lightboxStageEl.appendChild(empty);
    if (lightboxCaptionEl) lightboxCaptionEl.textContent = '';
    syncLightboxChrome();
    return;
  }
  lightboxIndex = ((lightboxIndex % lightboxPhotos.length) + lightboxPhotos.length) % lightboxPhotos.length;
  const item = lightboxPhotos[lightboxIndex];
  const img = document.createElement('img');
  img.src = item.src;
  img.alt = item.alt || item.caption || 'Project photograph';
  img.onerror = () => {
    if (!lightboxStageEl.contains(img)) return;
    const failedIdx = lightboxPhotos.indexOf(item);
    if (failedIdx >= 0) {
      lightboxPhotos.splice(failedIdx, 1);
      if (lightboxPhotos.length > 0) {
        if (failedIdx < lightboxIndex) lightboxIndex--;
        renderLightboxImage();
        return;
      }
    }
    lightboxStageEl.innerHTML = '';
    const err = document.createElement('div');
    err.className = 'spec-archive-notice mono-num';
    err.textContent = 'Unable to load this photograph.';
    lightboxStageEl.appendChild(err);
    if (lightboxCaptionEl) lightboxCaptionEl.textContent = '';
    syncLightboxChrome();
  };
  lightboxStageEl.appendChild(img);
  if (lightboxCaptionEl) lightboxCaptionEl.textContent = item.caption || item.alt || '';
  syncLightboxChrome();
}

function openLightbox(idx, triggerBtn) {
  if (!lightboxEl || !lightboxPhotos.length) return;
  stopTour();
  lightboxIndex = ((idx % lightboxPhotos.length) + lightboxPhotos.length) % lightboxPhotos.length;
  lightboxTrigger = triggerBtn || document.activeElement;
  renderLightboxImage();
  if (specSheet) specSheet.inert = true;
  lightboxEl.hidden = false;
  lightboxCloseBtn?.focus();
}

function closeLightbox() {
  if (!isLightboxOpen()) return;
  lightboxEl.hidden = true;
  if (lightboxStageEl) lightboxStageEl.innerHTML = '';
  if (specSheet) specSheet.inert = false;
  if (lightboxTrigger && typeof lightboxTrigger.focus === 'function' && document.contains(lightboxTrigger)) {
    lightboxTrigger.focus();
  }
  lightboxTrigger = null;
}

function stepLightbox(delta) {
  if (lightboxPhotos.length <= 1) return;
  lightboxIndex = (lightboxIndex + delta + lightboxPhotos.length) % lightboxPhotos.length;
  renderLightboxImage();
}

lightboxCloseBtn?.addEventListener('click', closeLightbox);
lightboxPrevBtn?.addEventListener('click', () => stepLightbox(-1));
lightboxNextBtn?.addEventListener('click', () => stepLightbox(1));
lightboxEl?.addEventListener('click', (e) => {
  if (e.target === lightboxEl || e.target === lightboxStageEl) closeLightbox();
});

function setBackgroundInert(inert) {
  bgInertEls.forEach((el) => { el.inert = inert; });
}

function clearSheetMedia(sheetEl) {
  if (sheetEl === specSheet) {
    const media = document.getElementById('spec-media');
    if (media) media.innerHTML = '';
  } else if (sheetEl === practiceSheet) {
    const pMedia = document.getElementById('practice-media');
    if (pMedia) pMedia.innerHTML = '';
  } else if (sheetEl === creatorSheet) {
    const fb = document.getElementById('creator-feedback');
    if (fb) fb.textContent = '';
  }
}

function populateSpecSheet(id) {
  const p = PROJECTS[id];
  if (!p) return;
  state.specId = id;
  document.getElementById('spec-title').textContent = p.title;

  const specBody = document.getElementById('spec-sheet-body');
  if (specBody) specBody.scrollTop = 0;

  const media = document.getElementById('spec-media');
  media.innerHTML = '';

  const photos = [];
  if (p.image) photos.push({ src: p.image, alt: p.alt, caption: p.imageCaption, secondary: false });
  if (p.secondaryImage) {
    photos.push({
      src: p.secondaryImage,
      alt: `${p.title} additional view`,
      caption: p.secondaryCaption || '',
      secondary: true,
    });
  }
  if (Array.isArray(p.extraImages)) {
    p.extraImages.forEach((item) => {
      if (item.src) photos.push({ ...item, secondary: true });
    });
  }

  lightboxPhotos = photos;
  if (photos.length === 0) {
    const notice = document.createElement('div');
    notice.className = 'spec-archive-notice mono-num';
    notice.textContent = 'Verified site photographs for this project are pending archival — specifications below reflect the engineering record.';
    media.appendChild(notice);
  } else {
    photos.forEach((item) => {
      const fig = document.createElement('figure');
      fig.className = 'spec-figure';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spec-photo-btn';
      btn.setAttribute('aria-label', `View full-size photo: ${item.caption || item.alt}`);
      btn.addEventListener('click', () => {
        const curIdx = lightboxPhotos.indexOf(item);
        if (curIdx >= 0) openLightbox(curIdx, btn);
      });

      const img = document.createElement('img');
      img.className = item.secondary ? 'spec-photo spec-photo-secondary' : 'spec-photo';
      img.src = item.src;
      img.alt = item.alt;
      img.onerror = () => {
        const deadIdx = lightboxPhotos.indexOf(item);
        if (deadIdx >= 0) lightboxPhotos.splice(deadIdx, 1);
        fig.remove();
        syncLightboxChrome();
      };
      btn.appendChild(img);
      fig.appendChild(btn);

      if (item.caption) {
        const cap = document.createElement('figcaption');
        cap.className = 'spec-figcap mono-num';
        cap.textContent = item.caption;
        fig.appendChild(cap);
      }
      media.appendChild(fig);
    });
  }

  document.getElementById('spec-summary').textContent = p.summary;
  document.getElementById('spec-challenge').textContent = p.challenge;
  document.getElementById('spec-codes').textContent = p.codes;

  const specGrid = document.getElementById('spec-grid');
  specGrid.innerHTML = '';
  p.metrics.forEach((m) => {
    const cell = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = m.label;
    const dd = document.createElement('dd');
    dd.className = 'mono-num';
    dd.textContent = m.value;
    cell.append(dt, dd);
    specGrid.appendChild(cell);
  });

  const specFlyBtn = document.getElementById('spec-fly-btn');
  if (specFlyBtn) {
    specFlyBtn.textContent = state.webglActive ? 'Fly this line' : 'Open project line';
  }
}

function openSheet(el) {
  if (!el || !backdrop) return;
  stopTour();
  closeLightbox();
  const wasClosing = Boolean(sheetCloseTimer);
  if (sheetCloseTimer) {
    window.clearTimeout(sheetCloseTimer);
    sheetCloseTimer = null;
  }

  if (el === practiceSheet) {
    const pMedia = document.getElementById('practice-media');
    if (pMedia && !pMedia.querySelector('figure')) {
      const fig = document.createElement('figure');
      fig.className = 'spec-figure';
      const img = document.createElement('img');
      img.className = 'spec-photo';
      img.src = '../assets/projects/bureau-175-12.jpg';
      img.alt = 'Bureau 175 courtyard and glass curtain wall in New Cairo';
      img.onerror = () => fig.remove();
      const cap = document.createElement('figcaption');
      cap.className = 'spec-figcap mono-num';
      cap.textContent = 'Bureau 175 courtyard & curtain wall — Fifth Settlement, New Cairo';
      fig.append(img, cap);
      pMedia.appendChild(fig);
    }
  }

  [specSheet, practiceSheet, creatorSheet, shortcutsSheet].forEach((s) => {
    if (s && s !== el) {
      s.classList.remove('is-open');
      s.hidden = true;
      clearSheetMedia(s);
    }
  });

  if (!openSheetEl && !wasClosing) {
    state.lastFocused = document.activeElement;
  }
  document.documentElement.classList.add('sheet-open');
  document.body.classList.add('has-sheet-open');
  document.body.style.overflow = 'hidden';
  setBackgroundInert(true);

  backdrop.hidden = false;
  el.hidden = false;
  void el.offsetWidth;
  backdrop.classList.add('is-open');
  el.classList.add('is-open');
  openSheetEl = el;
  el.querySelector('.sheet-close')?.focus();
}

function closeSheets() {
  if (!openSheetEl || !backdrop) return;
  const closing = openSheetEl;
  openSheetEl = null;

  document.body.style.overflow = '';
  closing.classList.remove('is-open');
  backdrop.classList.remove('is-open');

  const finish = () => {
    sheetCloseTimer = null;
    closing.hidden = true;
    clearSheetMedia(closing);
    if (!openSheetEl) {
      backdrop.hidden = true;
      document.documentElement.classList.remove('sheet-open');
      document.body.classList.remove('has-sheet-open');
      setBackgroundInert(false);
      const active = document.activeElement;
      const safeToRestore = !active || active === document.body || closing.contains(active);
      if (safeToRestore && state.lastFocused && typeof state.lastFocused.focus === 'function' && document.contains(state.lastFocused)) {
        state.lastFocused.focus();
      }
      state.lastFocused = null;
    }
  };

  if (REDUCED_MOTION) finish();
  else sheetCloseTimer = window.setTimeout(finish, 340);
}

function openSpecSheet(id) {
  populateSpecSheet(id);
  openSheet(specSheet);
}

document.querySelectorAll('[data-open-creator]').forEach((b) => {
  b.addEventListener('click', () => openSheet(creatorSheet));
});
document.getElementById('shortcuts-btn')?.addEventListener('click', () => openSheet(shortcutsSheet));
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
  const targetId = state.specId;
  closeSheets();
  if (PROJECTS[targetId]) {
    selectPath(targetId, 0);
  }
});

window.addEventListener('keydown', (e) => {
  if (isLightboxOpen()) {
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
    else if (e.key === 'Tab') {
      const focusables = Array.from(lightboxEl.querySelectorAll('button:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!lightboxEl.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    return;
  }

  if (openSheetEl) {
    if (e.key === 'Escape') {
      closeSheets();
    } else if (openSheetEl === shortcutsSheet && e.key === '?') {
      e.preventDefault();
      closeSheets();
    } else if (e.key === 'Tab') {
      const focusables = Array.from(
        openSheetEl.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!openSheetEl.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    } else if (openSheetEl === specSheet && e.key === 'ArrowRight') {
      const i = PROJECT_ORDER.indexOf(state.specId);
      populateSpecSheet(PROJECT_ORDER[(i + 1) % PROJECT_ORDER.length]);
    } else if (openSheetEl === specSheet && e.key === 'ArrowLeft') {
      const i = PROJECT_ORDER.indexOf(state.specId);
      populateSpecSheet(PROJECT_ORDER[(i - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length]);
    }
    return;
  }

  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;

  if (e.key >= '1' && e.key <= '8') {
    const targetId = PROJECT_ORDER[Number(e.key) - 1];
    if (targetId) { e.preventDefault(); selectPath(targetId); }
  } else if (e.key === 'j' || e.key === 'J') {
    e.preventDefault(); jumpToStop(state.activeStop + 1);
  } else if (e.key === 'k' || e.key === 'K') {
    e.preventDefault(); jumpToStop(state.activeStop - 1);
  } else if (e.key === 'm' || e.key === 'M') {
    e.preventDefault();
    setSkyMode(SKY_MODES[(SKY_MODES.indexOf(state.skyMode) + 1) % SKY_MODES.length]);
  } else if (e.key === 't' || e.key === 'T') {
    e.preventDefault(); toggleTour();
  } else if (e.key === 's' || e.key === 'S') {
    e.preventDefault(); openSpecSheet(state.pathId);
  } else if (e.key === 'c' || e.key === 'C') {
    e.preventDefault(); openSheet(practiceSheet);
  } else if (e.key === '?') {
    e.preventDefault(); openSheet(shortcutsSheet);
  } else if (e.key === 'Escape' && state.tourActive) {
    stopTour();
  }
});

async function copyText(text, el, msg) {
  try {
    await navigator.clipboard.writeText(text);
    if (el) el.textContent = msg;
    return true;
  } catch {
    if (el) el.textContent = text;
    return false;
  }
}

document.getElementById('copy-github-btn')?.addEventListener('click', () => {
  copyText(GITHUB_URL, document.getElementById('creator-feedback'), `Copied: ${GITHUB_URL}`);
});

/* ---------- Full-Viewport 8-Line Chronological Three.js World ---------- */
async function importThreeWithTimeout(ms = 6000) {
  let tid;
  try {
    return await Promise.race([
      import('three'),
      new Promise((_, reject) => {
        tid = window.setTimeout(() => reject(new Error('Three.js import timeout')), ms);
      }),
    ]);
  } finally {
    window.clearTimeout(tid);
  }
}

function isFinitePoint3(pt) {
  return Array.isArray(pt) && pt.length === 3 && Number.isFinite(pt[0]) && Number.isFinite(pt[1]) && Number.isFinite(pt[2]);
}

async function initSpatialWorld() {
  const canvas = document.getElementById('world-3d');
  const forceFallback = new URLSearchParams(window.location.search).get('fallback') === '1';
  if (!canvas || forceFallback) {
    activateFallback();
    return;
  }

  let THREE;
  let texturesMod;
  let plinthsMod;
  let skyMod;
  let bureau58Mod;
  let corpMod;
  let civicMod;
  let envMod;
  try {
    THREE = await importThreeWithTimeout(6000);
    [
      texturesMod,
      plinthsMod,
      skyMod,
      bureau58Mod,
      corpMod,
      civicMod,
      envMod,
    ] = await Promise.all([
      import('./js/textures.js'),
      import('./js/plinths.js'),
      import('./js/sky-atmosphere.js'),
      import('./js/bureau58.js'),
      import('./js/landmarks-corporate.js'),
      import('./js/landmarks-civic.js'),
      import('./js/environment.js'),
    ]);
  } catch (err) {
    console.error('[design-6] Failed to load Three.js or 3D modules', err);
    activateFallback();
    return;
  }

  const {
    createGaussianGlowTexture,
    createMoonTexture,
    createBuildingMaps,
    createGridTexture,
    createHelipadTexture,
    createArchitecturalMaps,
    createSignpostTexture,
    createStagePanelTexture,
    createArchivePlateTexture,
    createTextureFallbackPlate,
  } = texturesMod;
  const {
    createEntryPortal,
    createDatumBase,
    createGroundedStagePlinth,
    createGroundedPhotoMonolith,
    createGroundedCompareMonument,
  } = plinthsMod;
  const {
    SKY_STOPS,
    LOCKED_SKY,
    MAT_PALETTES,
    sampleAutoSky,
    createSkyAndLighting,
  } = skyMod;
  const { buildBureau58Zone2, buildBureau58Zone4 } = bureau58Mod;
  const { buildCorporateZone2, buildCorporateZone4 } = corpMod;
  const { buildCivicZone2, buildCivicZone4 } = civicMod;
  const { buildEnvironment } = envMod;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      activateFallback();
    });

    state.webglActive = true;
    document.documentElement.setAttribute('data-webgl', 'live');
    const practiceCta = document.getElementById('practice-close-cta');
    if (practiceCta) practiceCta.textContent = 'Return to 3D world';
    renderStopHud(true);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const skyInit = SKY_STOPS[0];

    const scene = new THREE.Scene();
    scene.background = skyInit.zenith.clone();
    scene.fog = new THREE.FogExp2(skyInit.fog.getHex(), skyInit.fogDensity);
    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / Math.max(1, window.innerHeight), 0.5, 1600);

    const {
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
    } = createSkyAndLighting({
      scene,
      renderer,
      maxAniso,
      createGaussianGlowTexture,
      createMoonTexture,
    });

    /* Pre-allocated zero-GC sky sample container */
    const sampledSky = {
      name: 'DAWN', polarity: 'night',
      zenith: new THREE.Color(), mid: new THREE.Color(), horizon: new THREE.Color(),
      fog: new THREE.Color(), fogDensity: 0.0014,
      sunAzDeg: 20, sunElDeg: 11.5, sunAlpha: 0.94,
      sunColor: new THREE.Color(), sunGlowColor: new THREE.Color(), sunGlowStrength: 0.78,
      moonAzDeg: -24, moonElDeg: -14, moonAlpha: 0,
      moonGlowColor: new THREE.Color(), moonGlowStrength: 0,
      hemiSky: new THREE.Color(), hemiGround: new THREE.Color(), hemiInt: 0.76,
      key: new THREE.Color(), keyInt: 1.55,
      rim: new THREE.Color(), rimInt: 1.15,
      fill: new THREE.Color(), fillInt: 0.24,
      envInt: 0.44, exposure: 1.08,
      stars: 0.22, emissive: 0.62, useDayMap: false, cloudOp: 0.78,
      floorTint: new THREE.Color(), floorRough: 0.78, moteOp: 0.26, wireOnly: false,
    };

    /* ---------- Shared Architectural Materials & Wire Registry ---------- */
    const activeAccentColor = new THREE.Color(PROJECTS[state.pathId].colorHex);
    const wireAccentColor = new THREE.Color(0x58c4f6);
    const accentMat = new THREE.MeshBasicMaterial({ color: activeAccentColor.clone() });

    const bMaps = createBuildingMaps();
    Object.values(bMaps).forEach((t) => {
      if (t) t.anisotropy = maxAniso;
    });
    const archMaps = createArchitecturalMaps(maxAniso);

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xdce4f0,
      map: bMaps.nightMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: bMaps.emissiveMap,
      emissiveIntensity: skyInit.emissive,
      roughnessMap: bMaps.roughMap,
      roughness: 0.85,
      bumpMap: bMaps.bumpMap,
      bumpScale: 0.08,
      metalness: 0.58,
    });
    const podiumMat = new THREE.MeshStandardMaterial({ color: 0x333c4d, roughness: 0.72, metalness: 0.14 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x5c6a80, roughness: 0.38, metalness: 0.62 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4b5668, roughness: 0.74, metalness: 0.1 });
    const whiteCladMat = new THREE.MeshStandardMaterial({ color: 0x7a8596, roughness: 0.62, metalness: 0.08 });
    const charcoalMat = new THREE.MeshStandardMaterial({ color: 0x2b323d, roughness: 0.76, metalness: 0.12 });
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x5c6778, roughness: 0.82, metalness: 0.08 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x76859b, roughness: 0.42, metalness: 0.68 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x5c4b37, roughness: 0.34, metalness: 0.72 });
    const darkGraniteMat = new THREE.MeshStandardMaterial({ color: 0x1b2029, roughness: 0.28, metalness: 0.14 });
    const warmGlowMat = new THREE.MeshStandardMaterial({
      color: 0xe8b976,
      emissive: new THREE.Color(0xffd79a),
      emissiveIntensity: 0.65,
      roughness: 0.35,
      metalness: 0.05,
    });
    const sandMat = new THREE.MeshStandardMaterial({ color: 0x8e795e, roughness: 0.92, metalness: 0.02 });
    const terracottaMat = new THREE.MeshStandardMaterial({ color: 0x9c6e4e, roughness: 0.8, metalness: 0.04 });
    const rustMat = new THREE.MeshStandardMaterial({ color: 0x683c30, roughness: 0.78, metalness: 0.06 });
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x5d4432, roughness: 0.82, metalness: 0.05 });
    const solarMat = new THREE.MeshStandardMaterial({ color: 0x1b4273, roughness: 0.24, metalness: 0.72 });
    const villaGlassMat = new THREE.MeshStandardMaterial({
      color: 0xaad0ee,
      emissive: new THREE.Color(0xffd79e),
      emissiveIntensity: 0.68,
      roughness: 0.22,
      metalness: 0.45,
    });
    const worklightMat = new THREE.MeshBasicMaterial({ color: 0xffe0a8 });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x1b6380,
      emissive: new THREE.Color(0x0f3b52),
      emissiveIntensity: 0.42,
      roughness: 0.12,
      metalness: 0.72,
    });
    const parkMat = new THREE.MeshStandardMaterial({ color: 0x245c44, roughness: 0.88, metalness: 0.02 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x2d6e50, roughness: 0.84, metalness: 0.04 });
    const monolithFrameMat = new THREE.MeshStandardMaterial({ color: 0x2d3544, roughness: 0.32, metalness: 0.65 });
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff4a4a, fog: false });
    const bollardLampMat = new THREE.MeshBasicMaterial({ color: 0xffdba0 });

    const mats = {
      accentMat,
      glassMat,
      podiumMat,
      trimMat,
      stoneMat,
      whiteCladMat,
      charcoalMat,
      concreteMat,
      steelMat,
      bronzeMat,
      darkGraniteMat,
      warmGlowMat,
      sandMat,
      terracottaMat,
      rustMat,
      timberMat,
      solarMat,
      villaGlassMat,
      worklightMat,
      waterMat,
      parkMat,
      foliageMat,
      monolithFrameMat,
      beaconMat,
      bollardLampMat,
    };

    const sharedWireMats = [
      glassMat, podiumMat, trimMat, stoneMat, whiteCladMat, charcoalMat,
      concreteMat, steelMat, bronzeMat, darkGraniteMat, warmGlowMat,
      sandMat, terracottaMat, rustMat, timberMat, solarMat,
      villaGlassMat, waterMat, parkMat, foliageMat,
    ];
    const sharedWireSet = new Set(sharedWireMats);
    const wireSwitchableMats = [...sharedWireMats];
    const customWireMats = [];
    const customWireSet = new Set();
    const wireMatSnapshots = new Map();
    const lineColorRegistry = [];
    const beaconMeshes = [];
    const craneTops = [];

    function registerLineMat(mat, baseHex) {
      lineColorRegistry.push({ mat, baseColor: new THREE.Color(baseHex) });
      return mat;
    }

    function snapshotWireMat(m) {
      if (!m || wireMatSnapshots.has(m)) return;
      const hasEmissive = 'emissive' in m && m.emissive && typeof m.emissive.clone === 'function';
      wireMatSnapshots.set(m, {
        color: m.color && typeof m.color.clone === 'function' ? m.color.clone() : null,
        map: m.map ?? null,
        emissive: hasEmissive ? m.emissive.clone() : null,
        emissiveMap: 'emissiveMap' in m ? (m.emissiveMap ?? null) : null,
        emissiveIntensity: 'emissiveIntensity' in m ? m.emissiveIntensity : null,
        roughnessMap: 'roughnessMap' in m ? (m.roughnessMap ?? null) : null,
        bumpMap: 'bumpMap' in m ? (m.bumpMap ?? null) : null,
        vertexColors: 'vertexColors' in m ? Boolean(m.vertexColors) : false,
        wireframe: Boolean(m.wireframe),
      });
    }

    function collectWireAndBeacons(root) {
      root.traverse((child) => {
        const list = Array.isArray(child.material) ? child.material : [child.material];
        for (let i = 0; i < list.length; i++) {
          const m = list[i];
          if (m && m.userData?.wireSwitchable === true && !sharedWireSet.has(m) && !customWireSet.has(m)) {
            customWireSet.add(m);
            customWireMats.push(m);
            snapshotWireMat(m);
          }
        }
        if (child.isMesh && child.material === beaconMat) {
          beaconMeshes.push(child);
        }
      });
    }

    /* ---------- Shared Structural & Landscape Helpers (Zero EdgesGeometry leaks) ---------- */
    function registerShadow(obj) {
      if (!obj) return obj;
      if ((obj.isMesh || obj.isInstancedMesh) && !obj.isLine && !obj.isSprite && !obj.isPoints) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
      return obj;
    }

    function addEdgesDisposed(parent, sourceGeo, mat, x = 0, y = 0, z = 0) {
      const edgesGeo = new THREE.EdgesGeometry(sourceGeo);
      sourceGeo.dispose();
      const lines = new THREE.LineSegments(edgesGeo, mat);
      lines.position.set(x, y, z);
      parent.add(lines);
      return lines;
    }

    function createSolidArcGeo(innerR, outerR, height, arcStart, arcLen, segs = 24) {
      const shape = new THREE.Shape();
      const step = arcLen / segs;
      for (let i = 0; i <= segs; i++) {
        const a = arcStart + i * step;
        const sx = Math.sin(a) * outerR;
        const sy = -Math.cos(a) * outerR;
        if (i === 0) shape.moveTo(sx, sy);
        else shape.lineTo(sx, sy);
      }
      for (let i = segs; i >= 0; i--) {
        const a = arcStart + i * step;
        shape.lineTo(Math.sin(a) * innerR, -Math.cos(a) * innerR);
      }
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 1 });
      geo.rotateX(-Math.PI / 2);
      return geo;
    }

    function addCurvedStructuralArc(parent, { x, z, radius, arcStart, arcLen, floors, floorH, radialCols = 6, accentMat: aMat, edgeMat }) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const totalH = floors * floorH;
      const innerR = radius - 2.4;

      const baseRaft = registerShadow(new THREE.Mesh(createSolidArcGeo(innerR - 0.45, radius + 0.45, 0.34, arcStart, arcLen, 22), podiumMat));
      baseRaft.position.y = -0.04;
      g.add(baseRaft);

      for (let i = 0; i < radialCols; i++) {
        const a = arcStart + (i / (radialCols - 1)) * arcLen;
        [radius - 0.15, innerR + 0.15].forEach((r) => {
          const col = registerShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, totalH + 0.3, 10), concreteMat));
          col.position.set(Math.sin(a) * r, (totalH + 0.3) / 2, Math.cos(a) * r);
          g.add(col);
        });
      }

      const slabGeo = createSolidArcGeo(innerR - 0.25, radius + 0.3, 0.24, arcStart, arcLen, 22);
      const topRimGeo = createSolidArcGeo(radius + 0.31, radius + 0.46, 0.28, arcStart, arcLen, 22);
      for (let f = 1; f <= floors; f++) {
        const fy = 0.3 + f * floorH;
        const slab = registerShadow(new THREE.Mesh(slabGeo, concreteMat));
        slab.position.y = fy - 0.12;
        g.add(slab);
        if (f === floors) {
          const rim = new THREE.Mesh(topRimGeo, aMat);
          rim.position.y = fy - 0.10;
          g.add(rim);
        }
      }

      const pts = [];
      for (let i = 0; i < radialCols - 1; i++) {
        const a0 = arcStart + (i / (radialCols - 1)) * arcLen;
        const a1 = arcStart + ((i + 1) / (radialCols - 1)) * arcLen;
        for (let f = 0; f < floors; f++) {
          const y0 = 0.3 + f * floorH;
          const y1 = 0.3 + (f + 1) * floorH;
          pts.push(
            Math.sin(a0) * radius, y0, Math.cos(a0) * radius,
            Math.sin(a1) * radius, y1, Math.cos(a1) * radius
          );
        }
      }
      const bg = new THREE.BufferGeometry();
      bg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      g.add(new THREE.LineSegments(bg, edgeMat));
      parent.add(g);
    }

    function addStructuralFrame(parent, {
      x, z, w = 7.4, d = 7.4, colsX = 3, colsZ = 3, floors = 4, floorH = 3.0,
      coreExtra = 3.2, roundCols = false, diagrid = false, cantileverZ = 0, buttressFins = false,
      accentMat: aMat, edgeMat,
    }) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const totalH = floors * floorH;

      const raft = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.50, d + 1.0), podiumMat));
      raft.position.y = 0.17;
      g.add(raft);

      const colGeo = roundCols
        ? new THREE.CylinderGeometry(0.24, 0.26, totalH, 10)
        : new THREE.BoxGeometry(0.34, totalH, 0.34);
      for (let ix = 0; ix < colsX; ix++) {
        const cx = -w / 2 + 0.3 + (colsX > 1 ? (ix / (colsX - 1)) * (w - 0.6) : 0);
        for (let iz = 0; iz < colsZ; iz++) {
          const cz = -d / 2 + 0.3 + (colsZ > 1 ? (iz / (colsZ - 1)) * (d - 0.6) : 0);
          const col = registerShadow(new THREE.Mesh(colGeo, concreteMat));
          col.position.set(cx, 0.42 + totalH / 2, cz);
          g.add(col);
        }
      }

      for (let f = 1; f <= floors; f++) {
        const fy = 0.42 + f * floorH;
        const isCant = cantileverZ > 0 && f >= Math.ceil(floors / 2);
        const sd = isCant ? d + cantileverZ : d;
        const zOff = isCant ? cantileverZ / 2 : 0;
        const slab = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, sd), concreteMat));
        slab.position.set(0, fy, zOff);
        g.add(slab);
        addEdgesDisposed(g, new THREE.BoxGeometry(w + 0.05, 0.26, sd + 0.05), edgeMat, 0, fy, zOff);
        if (f < floors) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.48, 0.08, 0.14), worklightMat);
          strip.position.set(0, fy - 0.17, zOff + sd / 2 - 0.55);
          g.add(strip);
        }
      }

      if (buttressFins) {
        [-w / 2 - 0.22, w / 2 + 0.22].forEach((fx) => {
          for (let iz = -d / 2 + 0.6; iz <= d / 2 - 0.6; iz += 1.65) {
            const fin = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(0.42, totalH, 0.26), concreteMat));
            fin.position.set(fx, 0.42 + totalH / 2, iz);
            g.add(fin);
          }
        });
      }

      if (coreExtra > 0) {
        const coreH = totalH + coreExtra;
        const coreW = Math.min(2.2, w * 0.3);
        const coreD = Math.min(2.2, d * 0.3);
        const core = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(coreW, coreH, coreD), stoneMat));
        core.position.set(0, 0.42 + coreH / 2, -d * 0.1);
        g.add(core);
        const topBand = new THREE.Mesh(new THREE.BoxGeometry(coreW + 0.14, 0.18, coreD + 0.14), aMat);
        topBand.position.set(0, 0.42 + coreH + 0.09, -d * 0.1);
        g.add(topBand);
      }

      const bracePts = [];
      const hx = w / 2 - 0.25;
      const hz = d / 2 - 0.25;
      for (let f = 0; f < floors; f++) {
        const y0 = 0.42 + f * floorH;
        const y1 = 0.42 + (f + 1) * floorH;
        if (diagrid) {
          const ym = (y0 + y1) / 2;
          bracePts.push(
            -hx, y0, hz, 0, ym, hz, 0, ym, hz, hx, y0, hz,
            -hx, y1, hz, 0, ym, hz, 0, ym, hz, hx, y1, hz,
            hx, y0, -hz, hx, ym, 0, hx, ym, 0, hx, y0, hz,
            hx, y1, -hz, hx, ym, 0, hx, ym, 0, hx, y1, hz,
            -hx, y0, -hz, -hx, ym, 0, -hx, ym, 0, -hx, y0, hz,
            -hx, y1, -hz, -hx, ym, 0, -hx, ym, 0, -hx, y1, hz
          );
        } else {
          bracePts.push(-hx, y0, hz, hx, y1, hz, hx, y0, hz, -hx, y1, hz);
        }
      }
      const braceGeo = new THREE.BufferGeometry();
      braceGeo.setAttribute('position', new THREE.Float32BufferAttribute(bracePts, 3));
      g.add(new THREE.LineSegments(braceGeo, edgeMat));

      parent.add(g);
    }

    function addVTrussBridge(parent, { y, z, span = 16.0, h = 2.6, depth = 3.2, mat = whiteCladMat, accentMat: aMat }) {
      const g = new THREE.Group();
      g.position.set(0, y, z);
      const topChord = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(span, 0.34, depth), mat));
      topChord.position.y = h / 2;
      const botChord = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(span, 0.34, depth), mat));
      botChord.position.y = -h / 2;
      const glow = new THREE.Mesh(new THREE.BoxGeometry(span + 0.2, 0.14, depth + 0.12), aMat);
      glow.position.y = h / 2 + 0.24;
      g.add(topChord, botChord, glow);

      const bays = 6;
      const bayW = span / bays;
      const diagLen = Math.hypot(bayW / 2, h);
      const diagAngle = Math.atan2(bayW / 2, h);
      [-depth / 2 + 0.16, depth / 2 - 0.16].forEach((dz) => {
        for (let i = 0; i < bays; i++) {
          const x0 = -span / 2 + i * bayW;
          const s1 = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(0.24, diagLen, 0.24), mat));
          s1.position.set(x0 + bayW * 0.25, 0, dz);
          s1.rotation.z = -diagAngle;
          const s2 = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(0.24, diagLen, 0.24), mat));
          s2.position.set(x0 + bayW * 0.75, 0, dz);
          s2.rotation.z = diagAngle;
          g.add(s1, s2);
        }
      });
      parent.add(g);
    }

    function addTowerCrane(parent, { x, z, height = 21, jibLen = 12.5, rotY = -0.35, accentMat: aMat, edgeMat }) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const pad = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.53, 2.0), podiumMat));
      pad.position.y = 0.185;
      g.add(pad);

      const mW = 0.5;
      [[-mW, -mW], [mW, -mW], [-mW, mW], [mW, mW]].forEach(([mx, mz]) => {
        const leg = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(0.1, height, 0.1), steelMat));
        leg.position.set(mx, 0.45 + height / 2, mz);
        g.add(leg);
      });
      const latPts = [];
      for (let y = 0.45; y < height; y += 1.8) {
        const y2 = Math.min(height + 0.45, y + 1.8);
        latPts.push(-mW, y, mW, mW, y2, mW, mW, y, mW, -mW, y2, mW);
        latPts.push(-mW, y, -mW, mW, y2, -mW, mW, y, -mW, -mW, y2, -mW);
      }
      const latGeo = new THREE.BufferGeometry();
      latGeo.setAttribute('position', new THREE.Float32BufferAttribute(latPts, 3));
      g.add(new THREE.LineSegments(latGeo, edgeMat));

      const top = new THREE.Group();
      top.position.y = 0.45 + height;
      top.rotation.y = rotY;
      const cab = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.1, 1.2), trimMat));
      cab.position.set(0.5, -0.35, 0.3);
      const jib = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(jibLen, 0.4, 0.5), steelMat));
      jib.position.set(jibLen / 2 - 2.4, 0.32, 0);
      const jibStripe = new THREE.Mesh(new THREE.BoxGeometry(jibLen, 0.1, 0.56), aMat);
      jibStripe.position.set(jibLen / 2 - 2.4, 0.56, 0);
      const cwt = registerShadow(new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 0.95), stoneMat));
      cwt.position.set(-3.2, 0.32, 0);
      const apex = registerShadow(new THREE.Mesh(new THREE.ConeGeometry(0.6, 2.2, 4), steelMat));
      apex.position.set(0, 1.45, 0);
      const guyPts = [0, 2.5, 0, jibLen - 3.0, 0.5, 0, 0, 2.5, 0, -3.4, 0.5, 0];
      const guyGeo = new THREE.BufferGeometry();
      guyGeo.setAttribute('position', new THREE.Float32BufferAttribute(guyPts, 3));
      const tipBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), beaconMat);
      tipBeacon.position.set(jibLen - 2.4, 0.8, 0);
      top.add(cab, jib, jibStripe, cwt, apex, new THREE.LineSegments(guyGeo, edgeMat), tipBeacon);

      g.add(top);
      parent.add(g);
      return { group: top, baseRot: rotY };
    }

    function addPalmTree(parent, x, z, scale = 1, yBase = 0.14) {
      const tg = new THREE.Group();
      tg.position.set(x, yBase, z);
      const trunk = registerShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.2 * scale, 3.6 * scale, 7), timberMat));
      trunk.position.y = 1.8 * scale;
      tg.add(trunk);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const frond = registerShadow(new THREE.Mesh(new THREE.ConeGeometry(0.32 * scale, 2.2 * scale, 4), foliageMat));
        frond.position.set(Math.cos(a) * 0.85 * scale, 3.65 * scale, Math.sin(a) * 0.85 * scale);
        frond.rotation.z = -Math.cos(a) * 1.1;
        frond.rotation.x = Math.sin(a) * 1.1;
        tg.add(frond);
      }
      parent.add(tg);
    }

    function addTree(parent, x, z, scale = 1, yBase = 0.12) {
      const tg = new THREE.Group();
      tg.position.set(x, yBase, z);
      const trunk = registerShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.18 * scale, 2.0 * scale, 6), podiumMat));
      trunk.position.y = 1.0 * scale;
      const crown = registerShadow(new THREE.Mesh(new THREE.SphereGeometry(1.15 * scale, 8, 7), foliageMat));
      crown.position.y = 2.7 * scale;
      tg.add(trunk, crown);
      parent.add(tg);
    }

    const helpers = {
      registerShadow,
      createHelipadTexture,
      createSolidArcGeo,
      addCurvedStructuralArc,
      addStructuralFrame,
      addVTrussBridge,
      addTowerCrane,
      addPalmTree,
      addTree,
    };

    /* ---------- Grounded Environment (Hub, Boulevards, Bollards, 3-Tier Skyline, Motes) ---------- */
    const projectList = PROJECT_ORDER.map((id) => PROJECTS[id]);
    const env = buildEnvironment({
      scene,
      mats,
      bMaps,
      createGridTexture,
      projectList,
      HUB,
      maxAniso,
    });
    const {
      floorMat,
      skylineCrownMat,
      skylineCrownInst,
      skylineBeaconsInst,
      crownColors,
      motes,
      moteMat,
      gridTex,
    } = env;
    if (skylineCrownMat && !sharedWireSet.has(skylineCrownMat)) {
      sharedWireSet.add(skylineCrownMat);
      wireSwitchableMats.push(skylineCrownMat);
    }

    /* ---------- Texture Loader with Safe Non-Black Fallback Plate ---------- */
    const loader = new THREE.TextureLoader();
    function loadTex(url, fallbackLabel = 'Image Unavailable', colorCss = '#D9B878') {
      const t = loader.load(url, undefined, undefined, () => {
        const fb = createTextureFallbackPlate(fallbackLabel, colorCss, maxAniso);
        t.image = fb.image;
        t.colorSpace = THREE.SRGBColorSpace;
        t.needsUpdate = true;
        fb.dispose();
      });
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      return t;
    }

    const interactiveMeshes = [];
    const monolithEntries = [];
    const altOverlayMats = {};
    const routeObjects = {};
    const lineInteractables = [];
    const pulseGlowTex = createGaussianGlowTexture([
      [0, 'rgba(255,255,255,0.95)'],
      [0.34, 'rgba(255,255,255,0.38)'],
      [1, 'rgba(255,255,255,0)'],
    ]);

    /* ---------- Build Each Single-Project Grounded 3D Exhibition Line ---------- */
    PROJECT_ORDER.forEach((id, idx) => {
      const p = PROJECTS[id];
      const rotY = THREE.MathUtils.degToRad(p.angleDeg);
      const wing = new THREE.Group();
      wing.position.set(HUB.x, 0, HUB.z);
      wing.rotation.y = rotY;
      scene.add(wing);

      const lineAccentMat = registerLineMat(new THREE.MeshBasicMaterial({ color: p.colorHex }), p.colorHex);
      const lineEdgeMat = registerLineMat(new THREE.LineBasicMaterial({ color: p.colorHex, transparent: true, opacity: 0.78 }), p.colorHex);
      const softEdgeMat = registerLineMat(new THREE.LineBasicMaterial({ color: p.colorHex, transparent: true, opacity: 0.34 }), p.colorHex);
      const lineMats = { accentMat: lineAccentMat, edgeMat: lineEdgeMat, softEdgeMat };
      const ctx = { mats, lineMats, archMaps, helpers };

      /* Entry Threshold Portal (z = -28) */
      createEntryPortal({ wing, lz: -28, mats, lineMats, helpers });

      /* Zone 1 Day 1 Benchmark Datum + Grounded Lectern Plinth (z = -54) */
      createDatumBase({ wing, lz: -54, mats, helpers });
      createGroundedStagePlinth({
        wing,
        id,
        tex: createStagePanelTexture({
          eyebrow: `Line ${p.number} · Day 1 Mandate`,
          title: p.shortLabel,
          subtitle: `${p.period} · ${p.location}`,
          metrics: [
            { label: 'Role', value: p.role },
            { label: 'Period', value: p.period },
            p.metrics[0],
            p.metrics[1],
          ],
          colorCss: p.colorCss,
          plateCode: `ARC / ${p.number}·00`,
          maxAniso,
        }),
        lx: 0,
        lz: -54,
        w: 5.4,
        h: 3.05,
        tiltX: -0.10,
        floorY: 0.28,
        mats,
        lineMats,
        helpers,
        monolithEntries,
        interactiveMeshes,
      });

      /* Zone 2 Structure (z = -96) via modular architects */
      let z2Result = null;
      if (id === 'bureau58') {
        buildBureau58Zone2(wing, ctx);
      } else if (id === 'arqa' || id === 'bureau175' || id === 'maestro') {
        z2Result = buildCorporateZone2(id, wing, ctx);
      } else {
        buildCivicZone2(id, wing, ctx);
      }
      if (Array.isArray(z2Result?.craneTops)) {
        for (let ci = 0; ci < z2Result.craneTops.length; ci++) {
          const cr = z2Result.craneTops[ci];
          if (cr && cr.group) craneTops.push(cr);
        }
      }

      createGroundedStagePlinth({
        wing,
        id,
        tex: createStagePanelTexture({
          eyebrow: `Line ${p.number} · Stage 02 · Structure`,
          title: p.stages.structureSpec,
          subtitle: p.title,
          metrics: [
            p.metrics[1] || p.metrics[0],
            p.metrics[2] || p.metrics[0],
            { label: 'Location', value: p.location },
            { label: 'Timeline', value: p.period },
          ],
          colorCss: p.colorCss,
          plateCode: `ARC / ${p.number}·01`,
          maxAniso,
        }),
        lx: 3.8,
        lz: -84.2,
        w: 5.6,
        h: 3.2,
        tiltX: -0.04,
        floorY: 0,
        mats,
        lineMats,
        helpers,
        monolithEntries,
        interactiveMeshes,
      });

      /* Zone 3 Delivery Photo Monolith (z = -138) */
      const primaryMonolithTex = p.image
        ? loadTex(p.image, p.shortLabel, p.colorCss)
        : createStagePanelTexture({
            eyebrow: `Line ${p.number} · Stage 03 · Archive Plate`,
            title: p.title,
            subtitle: 'Verified site photographs pending archive',
            metrics: p.metrics,
            colorCss: p.colorCss,
            plateCode: `ARC / ${p.number}·02`,
            maxAniso,
          });
      const secondaryMonolithTex = p.secondaryImage
        ? loadTex(p.secondaryImage, `${p.shortLabel} Alt View`, p.colorCss)
        : null;
      createGroundedPhotoMonolith({
        wing,
        id,
        primaryTex: primaryMonolithTex,
        secondaryTex: secondaryMonolithTex,
        lx: 0,
        lz: -138,
        mats,
        lineMats,
        helpers,
        monolithEntries,
        interactiveMeshes,
        altOverlayMats,
      });

      /* Zone 4 Finished Landmark (z = -182) via modular architects */
      if (id === 'bureau58') {
        buildBureau58Zone4(wing, ctx);
      } else if (id === 'arqa' || id === 'bureau175' || id === 'maestro') {
        buildCorporateZone4(id, wing, ctx);
      } else {
        buildCivicZone4(id, wing, ctx);
      }

      /* Grounded foreground-right side plaque clearing curbs (z<=-162), bollards (6.4,-159), streetlamps (15.8,-160) & all Z4 aprons (z<=-163.8) */
      const finishedPanelTex = p.secondaryImage
        ? loadTex(p.secondaryImage, p.shortLabel, p.colorCss)
        : createStagePanelTexture({
            eyebrow: `Line ${p.number} · Stage 04 · Finished`,
            title: p.stages.finishedSpec,
            subtitle: p.title,
            metrics: p.metrics,
            colorCss: p.colorCss,
            plateCode: `ARC / ${p.number}·03`,
            maxAniso,
          });
      createGroundedStagePlinth({
        wing,
        id,
        tex: finishedPanelTex,
        lx: 5.8,
        lz: -163.0,
        w: 3.0,
        h: 1.75,
        tiltX: -0.06,
        floorY: 0,
        mats,
        lineMats,
        helpers,
        monolithEntries,
        interactiveMeshes,
      });

      /* Zone 5 50/50 Compare Diptych Monument (z = -226) */
      const beforeTex = p.comparison.beforeImage
        ? loadTex(p.comparison.beforeImage, p.comparison.beforeTitle || p.shortLabel, p.colorCss)
        : createArchivePlateTexture(p.comparison.beforeBadge, p.comparison.beforeTitle, p.period, p.colorCss, maxAniso);
      const afterTex = p.comparison.afterImage
        ? loadTex(p.comparison.afterImage, p.comparison.afterAlt || p.shortLabel, p.colorCss)
        : createArchivePlateTexture(p.comparison.afterBadge, p.comparison.afterTitle || 'Photo pending', p.location, p.colorCss, maxAniso);
      createGroundedCompareMonument({
        wing,
        id,
        beforeTex,
        afterTex,
        lz: -226,
        mats,
        lineMats,
        helpers,
        monolithEntries,
        interactiveMeshes,
      });

      /* Wire Mode & Beacon sweep for all modular child materials */
      collectWireAndBeacons(wing);

      /* Collision-Free Segmented Architectural Ribbon, Signpost, Camera & Look Splines */
      const isTower = p.archetype === 'tower';
      const isBureau58 = id === 'bureau58';
      const isBureau175 = id === 'bureau175';
      const isMaestro = id === 'maestro';
      const signZ = idx % 2 === 0 ? -28 : -37;
      const hubLookBiasX = -Math.sin(rotY) * 6.5;

      const stop3Cam = isTower
        ? [-1.8, 12.6, -141.0]
        : isBureau175
          ? [-2.2, 8.2, -143.5]
          : isBureau58
            ? [-0.6, 8.0, -145.5]
            : isMaestro
              ? [-2.0, 9.6, -143.0]
              : [-2.6, 12.4, -146.5];
      const stop3Look = isTower
        ? [0.0, 12.2, -182]
        : isBureau175
          ? [0.0, 6.0, -182]
          : isBureau58
            ? [0.0, 5.4, -182]
            : isMaestro
              ? [0.8, 7.6, -182]
              : [0.6, 6.8, -182];

      const camPoints = [
        [0, 19.5, 58],
        wingToWorld(rotY, -3.4, 8.2, -68),
        wingToWorld(rotY, -3.2, 6.8, -118),
        wingToWorld(rotY, stop3Cam[0], stop3Cam[1], stop3Cam[2]),
        wingToWorld(rotY, -4.8, 6.2, -203),
      ];
      const lookPoints = [
        [hubLookBiasX, 5.2, -42],
        wingToWorld(rotY, 0.4, 5.6, -96),
        wingToWorld(rotY, -0.8, 4.7, -138),
        wingToWorld(rotY, stop3Look[0], stop3Look[1], stop3Look[2]),
        wingToWorld(rotY, -3.2, 3.8, -226),
      ];
      /* Segmented ribbon avoids slicing across Zone 4 piazzas, pools & compass plazas */
      const approachPoints = [
        [HUB.x, 0.09, HUB.z],
        wingToWorld(rotY, 0, 0.09, -28),
        wingToWorld(rotY, 0, 0.09, -96),
        wingToWorld(rotY, 0, 0.09, -166.5),
      ];
      const rearConnectorPoints = [
        wingToWorld(rotY, 0, 0.09, -196.5),
        wingToWorld(rotY, 0, 0.09, -210.0),
        wingToWorld(rotY, 0, 0.09, -223.5),
      ];
      const hitPoints = [
        [HUB.x, 0.16, HUB.z],
        wingToWorld(rotY, 0, 0.16, -28),
        wingToWorld(rotY, 0, 0.16, -96),
        wingToWorld(rotY, 0, 0.16, -160),
        wingToWorld(rotY, 0, 0.16, -224),
      ];

      const validCam = camPoints.filter(isFinitePoint3);
      const validLook = lookPoints.filter(isFinitePoint3);
      const validApproach = approachPoints.filter(isFinitePoint3);
      const validRear = rearConnectorPoints.filter(isFinitePoint3);
      const validHit = hitPoints.filter(isFinitePoint3);
      const camCurve = new THREE.CatmullRomCurve3(validCam.map((v) => new THREE.Vector3(v[0], v[1], v[2])));
      const lookCurve = new THREE.CatmullRomCurve3(validLook.map((v) => new THREE.Vector3(v[0], v[1], v[2])));
      const ribbonCurve = new THREE.CatmullRomCurve3(validApproach.map((v) => new THREE.Vector3(v[0], v[1], v[2])));
      const rearRibbonCurve = new THREE.CatmullRomCurve3(validRear.map((v) => new THREE.Vector3(v[0], v[1], v[2])));
      const hitCurve = new THREE.CatmullRomCurve3(validHit.map((v) => new THREE.Vector3(v[0], v[1], v[2])));

      const coreMat = registerLineMat(
        new THREE.MeshBasicMaterial({ color: p.colorHex, transparent: true, opacity: id === state.pathId ? 0.98 : 0.62 }),
        p.colorHex
      );
      scene.add(
        new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 64, 0.095, 8, false), coreMat),
        new THREE.Mesh(new THREE.TubeGeometry(rearRibbonCurve, 18, 0.095, 8, false), coreMat)
      );

      const haloMat = registerLineMat(
        new THREE.MeshBasicMaterial({
          color: p.colorHex,
          transparent: true,
          opacity: id === state.pathId ? 0.34 : 0.12,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
        p.colorHex
      );
      scene.add(
        new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 48, 0.21, 8, false), haloMat),
        new THREE.Mesh(new THREE.TubeGeometry(rearRibbonCurve, 14, 0.21, 8, false), haloMat)
      );

      const hitMesh = new THREE.Mesh(
        new THREE.TubeGeometry(hitCurve, 40, 1.65, 6, false),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
      );
      hitMesh.userData.lineId = id;
      scene.add(hitMesh);
      lineInteractables.push(hitMesh);

      const signMat = new THREE.SpriteMaterial({
        map: createSignpostTexture(p.number, p.signLabel, p.colorCss, maxAniso),
        transparent: true,
        depthWrite: false,
        fog: false,
      });
      const signpost = new THREE.Sprite(signMat);
      signpost.position.set(...wingToWorld(rotY, 0, 4.9, signZ));
      signpost.scale.set(7.6, 2.02, 1);
      signpost.userData.lineId = id;
      scene.add(signpost);
      lineInteractables.push(signpost);

      const pulses = [0.1, 0.6].map((phase) => {
        const pMat = registerLineMat(
          new THREE.SpriteMaterial({
            map: pulseGlowTex,
            color: p.colorHex,
            transparent: true,
            opacity: 0.9,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
          p.colorHex
        );
        const sprite = new THREE.Sprite(pMat);
        sprite.scale.set(2.2, 2.2, 1);
        scene.add(sprite);
        return { sprite, phase };
      });

      routeObjects[id] = {
        rotY, isTower, camCurve, lookCurve, ribbonCurve, coreMat, haloMat, signpost, pulses, hovered: false,
      };
    });

    const routeEntries = Object.entries(routeObjects);
    const altOverlayEntries = Object.entries(altOverlayMats);

    /* ---------- Critically Damped Spring Motion State & Pre-Allocated Scratch Vectors ---------- */
    const initT = THREE.MathUtils.clamp(Number.isFinite(state.targetScrollT) ? state.targetScrollT : 0, 0, 1);
    const scrollSpring = { value: initT, velocity: 0 };
    const yawSpring = { value: 0, velocity: 0 };
    const camVel = { x: 0, y: 0, z: 0 };
    const lookVel = { x: 0, y: 0, z: 0 };
    const crossLineArc = createCrossLineArc();

    let pointerX = 0; let pointerY = 0;
    let smoothPX = 0; let smoothPY = 0;
    let dragOrbitYaw = 0; let smoothDragYaw = 0;
    let introOffsetZ = REDUCED_MOTION ? 0 : 7.5;
    let lastUseDayMap = null;
    let lastWireOnly = null;
    let lastSkyName = null;
    let lastPathId = state.pathId;

    let smoothSide = 1;
    let curSunAz = skyInit.sunAzDeg;
    let curSunEl = skyInit.sunElDeg;
    let curSunAlpha = skyInit.sunAlpha;
    let curMoonAz = skyInit.moonAzDeg;
    let curMoonEl = skyInit.moonElDeg;
    let curMoonAlpha = skyInit.moonAlpha;

    const camPos = new THREE.Vector3(0, 19.5, 58);
    const lookPos = new THREE.Vector3(0, 5.2, -42);
    const baseCam = new THREE.Vector3();
    const baseLook = new THREE.Vector3();
    const desiredCam = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    const camFwd = new THREE.Vector3();
    const camRight = new THREE.Vector3();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const pulsePos = new THREE.Vector3();
    const sunDir = new THREE.Vector3();
    const moonDir = new THREE.Vector3();
    const celestDir = new THREE.Vector3();
    const keyDir = new THREE.Vector3();
    const fillDir = new THREE.Vector3();
    const _lsFwd = new THREE.Vector3();
    const _lsRight = new THREE.Vector3();
    const _lsUp = new THREE.Vector3();
    const _lsCenter = new THREE.Vector3();
    const signTargetScale = new THREE.Vector3();
    const panelTargetScale = new THREE.Vector3();
    const _tmpCol = new THREE.Color();
    const _crownCol = new THREE.Color();
    const _whiteCol = new THREE.Color(0xffffff);

    /* Snap initial camera straight onto deep-linked route & stop (e.g. #theview/3 reload) */
    const initRoute = routeObjects[state.pathId] || routeObjects[PROJECT_ORDER[0]];
    initRoute.camCurve.getPoint(initT, camPos);
    initRoute.lookCurve.getPoint(initT, lookPos);
    yawSpring.value = Math.atan2(-(lookPos.x - camPos.x), -(lookPos.z - camPos.z));

    const PORTRAIT_DX = [0, 4.4, 3.4, 5.0, 5.2];
    const PORTRAIT_CAM_DX_TWR = [0, 4.4, 3.4, 0.0, 0.0];
    const PORTRAIT_LOOK_DX_TWR = [0, 4.4, 3.4, 1.4, 5.0];
    const PORTRAIT_DY_STD = [0, -2.6, -2.6, -3.0, -4.2];
    const PORTRAIT_DY_TWR = [0, -2.6, -2.6, -4.6, -4.2];

    function sampleStopArray(arr, t) {
      const pos = THREE.MathUtils.clamp(t, 0, 1) * MAX_STOP;
      const i0 = Math.min(MAX_STOP, Math.floor(pos));
      const i1 = Math.min(MAX_STOP, i0 + 1);
      return THREE.MathUtils.lerp(arr[i0], arr[i1], pos - i0);
    }

    function setSphericalDir(out, routeYaw, azDeg, elDeg) {
      const az = -routeYaw + THREE.MathUtils.degToRad(azDeg);
      const el = THREE.MathUtils.degToRad(elDeg);
      const cEl = Math.cos(el);
      out.set(cEl * Math.sin(az), Math.sin(el), -cEl * Math.cos(az)).normalize();
    }

    function updateAdaptiveFov() {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = aspect < 0.72 ? 68 : aspect < 1.0 ? 58 : 46;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    updateAdaptiveFov();
    if (typeof initialHash?.stop === 'number') {
      const bootMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: (initialHash.stop / MAX_STOP) * bootMaxScroll, behavior: 'auto' });
      state.activeStop = initialHash.stop;
      state.targetScrollT = initialHash.stop / MAX_STOP;
      scrollSpring.value = state.targetScrollT;
      scrollSpring.velocity = 0;
      initRoute.camCurve.getPoint(state.targetScrollT, camPos);
      initRoute.lookCurve.getPoint(state.targetScrollT, lookPos);
      yawSpring.value = Math.atan2(-(lookPos.x - camPos.x), -(lookPos.z - camPos.z));
      yawSpring.velocity = 0;
      renderStopHud(true);
    }
    window.addEventListener('resize', updateAdaptiveFov);

    /* Pointer Parallax + Camera-Local Drag + Raycast */
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const allRayTargets = [...interactiveMeshes, ...lineInteractables];
    let isDragging = false;
    let downX = 0; let downY = 0; let lastX = 0;

    canvas.addEventListener('pointerdown', (e) => {
      stopTour();
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
    });
    window.addEventListener('pointermove', (e) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        dragOrbitYaw = THREE.MathUtils.clamp(dragOrbitYaw + dx * 0.012, -2.2, 2.2);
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

      for (let i = 0; i < monolithEntries.length; i++) monolithEntries[i].hovered = monolithEntries[i] === hitEntry;
      for (let i = 0; i < routeEntries.length; i++) routeEntries[i][1].hovered = routeEntries[i][0] === hitLineId;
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

    switchPath3D = (pathId) => {
      if (!PROJECTS[pathId]) return;
      activeAccentColor.setHex(PROJECTS[pathId].colorHex);
      if (pathId !== lastPathId) {
        lastPathId = pathId;
        crossLineArc.trigger(1.15);
      }
    };

    applyPolarity3D = (polarity) => {
      if (gridTex && floorMat) {
        floorMat.map = gridTex[polarity] || gridTex.night;
        floorMat.needsUpdate = true;
      }
    };
    applyPolarity3D(state.activePolarity);

    function lerpMatHex(mat, hex, alpha) {
      if (!mat?.color) return;
      _tmpCol.setHex(hex);
      mat.color.lerp(_tmpCol, alpha);
    }
    function lerpEmissiveHex(mat, hex, alpha) {
      if (!mat?.emissive) return;
      _tmpCol.setHex(hex);
      mat.emissive.lerp(_tmpCol, alpha);
    }

    let lastNow = performance.now();
    function render(now) {
      if (!state.webglActive) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(render);
      const dt = Math.min(Math.max((now - lastNow) / 1000, 0), 0.033);
      lastNow = now;

      const dampFast = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.5 * dt);
      const dampSky = REDUCED_MOTION ? 1 : 1 - Math.exp(-4.5 * dt);

      const arc = crossLineArc.step(dt);
      const camOmega = 4.8 * arc.omegaScale;
      const lookOmega = 5.8 * arc.omegaScale;
      const scrollOmega = 5.4;
      const yawOmega = 3.8;

      introOffsetZ *= REDUCED_MOTION ? 0 : Math.exp(-2.6 * dt);
      if (!isDragging) dragOrbitYaw *= Math.exp(-2.2 * dt);

      if (REDUCED_MOTION) {
        scrollSpring.value = state.targetScrollT;
        scrollSpring.velocity = 0;
      } else {
        stepSpringScalar(scrollSpring, state.targetScrollT, scrollOmega, dt);
      }
      const smoothScrollT = THREE.MathUtils.clamp(Number.isFinite(scrollSpring.value) ? scrollSpring.value : 0, 0, 1);

      smoothPX += (pointerX - smoothPX) * dampFast;
      smoothPY += (pointerY - smoothPY) * dampFast;
      smoothDragYaw += (dragOrbitYaw - smoothDragYaw) * dampFast;

      const route = routeObjects[state.pathId] || routeObjects[PROJECT_ORDER[0]];
      route.camCurve.getPoint(smoothScrollT, baseCam);
      route.lookCurve.getPoint(smoothScrollT, baseLook);

      /* Route-relative horizontal yaw driven by shortest-path angular spring */
      const targetRouteYaw = Math.atan2(-(baseLook.x - baseCam.x), -(baseLook.z - baseCam.z));
      if (REDUCED_MOTION) {
        yawSpring.value = targetRouteYaw;
        yawSpring.velocity = 0;
      } else {
        stepSpringAngle(yawSpring, targetRouteYaw, yawOmega, dt);
      }
      const smoothRouteYaw = yawSpring.value;

      /* Camera-local right & forward axes */
      camFwd.subVectors(baseLook, baseCam);
      camFwd.y = 0;
      if (camFwd.lengthSq() > 1e-6) camFwd.normalize();
      else camFwd.set(0, 0, -1);
      camRight.crossVectors(camFwd, worldUp).normalize();

      desiredCam.copy(baseCam);
      desiredLook.copy(baseLook);

      if (camera.aspect < 0.85) {
        const portraitWeight = THREE.MathUtils.clamp((0.85 - camera.aspect) / 0.30, 0, 1);
        const camDx = sampleStopArray(route.isTower ? PORTRAIT_CAM_DX_TWR : PORTRAIT_DX, smoothScrollT) * portraitWeight;
        const lookDx = sampleStopArray(route.isTower ? PORTRAIT_LOOK_DX_TWR : PORTRAIT_DX, smoothScrollT) * portraitWeight;
        const lookDy = sampleStopArray(route.isTower ? PORTRAIT_DY_TWR : PORTRAIT_DY_STD, smoothScrollT) * portraitWeight;
        const cRot = Math.cos(route.rotY);
        const sRot = Math.sin(route.rotY);
        desiredCam.x += camDx * cRot;
        desiredCam.z -= camDx * sRot;
        desiredLook.x += lookDx * cRot;
        desiredLook.z -= lookDx * sRot;
        desiredLook.y += lookDy;
      }

      const driftX = REDUCED_MOTION ? 0 : Math.sin(now * 0.00042) * 0.22;
      const driftY = REDUCED_MOTION ? 0 : Math.cos(now * 0.00032) * 0.12;
      const lateralShift = THREE.MathUtils.clamp(smoothPX * 1.1 + smoothDragYaw, -2.2, 2.2) + driftX;

      desiredCam.addScaledVector(camRight, lateralShift);
      desiredCam.addScaledVector(camFwd, -introOffsetZ);
      desiredCam.y += -smoothPY * 0.36 + driftY + arc.liftY;

      if (REDUCED_MOTION) {
        camPos.copy(desiredCam);
        lookPos.copy(desiredLook);
        camVel.x = camVel.y = camVel.z = 0;
        lookVel.x = lookVel.y = lookVel.z = 0;
      } else {
        stepSpringVec3(camPos, camVel, desiredCam, camOmega, dt);
        stepSpringVec3(lookPos, lookVel, desiredLook, lookOmega, dt);
      }
      camera.position.copy(camPos);
      camera.lookAt(lookPos);

      skyDome.position.copy(camera.position);
      celestialGroup.position.copy(camera.position);

      const sky = state.skyMode === 'auto' ? sampleAutoSky(smoothScrollT, sampledSky) : LOCKED_SKY[state.skyMode];
      applyPolarity(sky.polarity);

      if (lastSkyName !== sky.name) {
        lastSkyName = sky.name;
        if (telTimeEl) telTimeEl.textContent = sky.name;
      }

      /* Smoothly damped route-synced spherical celestial directions */
      curSunAz += (sky.sunAzDeg - curSunAz) * dampSky;
      curSunEl += (sky.sunElDeg - curSunEl) * dampSky;
      curSunAlpha += (sky.sunAlpha - curSunAlpha) * dampSky;
      curMoonAz += (sky.moonAzDeg - curMoonAz) * dampSky;
      curMoonEl += (sky.moonElDeg - curMoonEl) * dampSky;
      curMoonAlpha += (sky.moonAlpha - curMoonAlpha) * dampSky;

      setSphericalDir(sunDir, smoothRouteYaw, curSunAz, curSunEl);
      setSphericalDir(moonDir, smoothRouteYaw, curMoonAz, curMoonEl);

      sunGroup.position.copy(sunDir).multiplyScalar(800);
      sunGroup.visible = curSunAlpha > 0.02 && curSunEl > -5;
      sunGlare.material.opacity = 0.16 * curSunAlpha;
      sunGlare.material.color.lerp(sky.sunGlowColor, dampSky);

      moonGroup.position.copy(moonDir).multiplyScalar(790);
      moonGroup.visible = curMoonAlpha > 0.02 && curMoonEl > -5;
      moonUniforms.uAlpha.value = curMoonAlpha;
      moonHalo.material.opacity = 0.26 * curMoonAlpha;
      moonHalo.material.color.lerp(sky.moonGlowColor, dampSky);

      skyUniforms.uSunDir.value.copy(sunDir);
      skyUniforms.uMoonDir.value.copy(moonDir);
      skyUniforms.uSunAlpha.value = curSunAlpha;
      skyUniforms.uMoonAlpha.value = curMoonAlpha;
      skyUniforms.uZenith.value.lerp(sky.zenith, dampSky);
      skyUniforms.uMid.value.lerp(sky.mid, dampSky);
      skyUniforms.uHorizon.value.lerp(sky.horizon, dampSky);
      skyUniforms.uFogColor.value.lerp(sky.fog, dampSky);
      skyUniforms.uSunColor.value.lerp(sky.sunColor, dampSky);
      skyUniforms.uSunGlowColor.value.lerp(sky.sunGlowColor, dampSky);
      skyUniforms.uSunGlowStrength.value += (sky.sunGlowStrength - skyUniforms.uSunGlowStrength.value) * dampSky;
      skyUniforms.uMoonGlowColor.value.lerp(sky.moonGlowColor, dampSky);
      skyUniforms.uMoonGlowStrength.value += (sky.moonGlowStrength - skyUniforms.uMoonGlowStrength.value) * dampSky;
      skyUniforms.uCloudOpacity.value += (sky.cloudOp - skyUniforms.uCloudOpacity.value) * dampSky;
      if (!REDUCED_MOTION && skyUniforms.uCloudOpacity.value > 0.008) {
        skyUniforms.uTime.value = now * 0.001;
      }

      scene.background.lerp(sky.zenith, dampSky);
      scene.fog.color.lerp(sky.fog, dampSky);
      scene.fog.density += (sky.fogDensity - scene.fog.density) * dampSky;
      starMat.opacity += (sky.stars - starMat.opacity) * dampSky;
      scene.environmentIntensity += (sky.envInt - scene.environmentIntensity) * dampSky;
      renderer.toneMappingExposure += (sky.exposure - renderer.toneMappingExposure) * dampSky;

      /* 4-Light Architectural Rig with light-space texel-snapped key shadow frustum */
      celestDir.lerpVectors(moonDir, sunDir, THREE.MathUtils.clamp(curSunAlpha, 0, 1)).normalize();
      rimLight.position.copy(celestDir).multiplyScalar(200);

      const targetSide = curSunAz >= 0 ? 1 : -1;
      smoothSide += (targetSide - smoothSide) * dampSky;
      const keyAzRad = -smoothRouteYaw + Math.PI - smoothSide * THREE.MathUtils.degToRad(56);
      const keyElRad = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(Math.max(curSunEl, curMoonEl) + 16, 26, 56));
      keyDir.set(Math.cos(keyElRad) * Math.sin(keyAzRad), Math.sin(keyElRad), -Math.cos(keyElRad) * Math.cos(keyAzRad)).normalize();

      const shadowMapW = keyLight.shadow.mapSize.x || 1024;
      const frustumSpan = (keyLight.shadow.camera.right - keyLight.shadow.camera.left) || 192;
      const texelWorld = frustumSpan / shadowMapW;
      _lsFwd.copy(keyDir).negate();
      _lsRight.crossVectors(worldUp, _lsFwd);
      if (_lsRight.lengthSq() < 1e-6) _lsRight.set(1, 0, 0);
      else _lsRight.normalize();
      _lsUp.crossVectors(_lsFwd, _lsRight).normalize();

      _lsCenter.set(lookPos.x, 0, lookPos.z);
      const uProj = Math.round(_lsCenter.dot(_lsRight) / texelWorld) * texelWorld;
      const vProj = Math.round(_lsCenter.dot(_lsUp) / texelWorld) * texelWorld;
      const wProj = _lsCenter.dot(_lsFwd);
      keyLight.target.position
        .set(0, 0, 0)
        .addScaledVector(_lsRight, uProj)
        .addScaledVector(_lsUp, vProj)
        .addScaledVector(_lsFwd, wProj);
      keyLight.position.copy(keyLight.target.position).addScaledVector(keyDir, 180);
      keyLight.target.updateMatrixWorld();

      const fillAzRad = -smoothRouteYaw + Math.PI + smoothSide * THREE.MathUtils.degToRad(52);
      const fillElRad = THREE.MathUtils.degToRad(24);
      fillDir.set(Math.cos(fillElRad) * Math.sin(fillAzRad), Math.sin(fillElRad), -Math.cos(fillElRad) * Math.cos(fillAzRad));
      frontFill.position.copy(fillDir).multiplyScalar(180);

      hemi.color.lerp(sky.hemiSky, dampSky);
      hemi.groundColor.lerp(sky.hemiGround, dampSky);
      hemi.intensity += (sky.hemiInt - hemi.intensity) * dampSky;
      keyLight.color.lerp(sky.key, dampSky);
      keyLight.intensity += (sky.keyInt - keyLight.intensity) * dampSky;
      rimLight.color.lerp(sky.rim, dampSky);
      rimLight.intensity += (sky.rimInt - rimLight.intensity) * dampSky;
      frontFill.color.lerp(sky.fill, dampSky);
      frontFill.intensity += (sky.fillInt - frontFill.intensity) * dampSky;

      /* Full Material Palette & Wire Mode Transition */
      const isWire = !!sky.wireOnly;
      if (lastUseDayMap !== sky.useDayMap || lastWireOnly !== isWire) {
        const wireChanged = lastWireOnly !== isWire;
        lastUseDayMap = sky.useDayMap;
        lastWireOnly = isWire;
        glassMat.map = isWire ? null : (sky.useDayMap ? bMaps.dayMap : bMaps.nightMap);
        glassMat.emissiveMap = isWire ? null : bMaps.emissiveMap;
        glassMat.needsUpdate = true;
        if (wireChanged) {
          for (let i = 0; i < wireSwitchableMats.length; i++) {
            wireSwitchableMats[i].wireframe = isWire;
          }
          for (let i = 0; i < customWireMats.length; i++) {
            const m = customWireMats[i];
            const snap = wireMatSnapshots.get(m);
            if (!snap) continue;
            if (isWire) {
              if (m.color) m.color.setHex(0x58c4f6);
              if ('map' in m) m.map = null;
              if ('emissiveMap' in m) m.emissiveMap = null;
              if ('roughnessMap' in m) m.roughnessMap = null;
              if ('bumpMap' in m) m.bumpMap = null;
              if ('vertexColors' in m) m.vertexColors = false;
              if (snap.emissive && m.emissive) {
                m.emissive.setHex(0x0a2d4c);
                if ('emissiveIntensity' in m) m.emissiveIntensity = 0.42;
              }
              m.wireframe = true;
            } else {
              if (snap.color && m.color) m.color.copy(snap.color);
              if ('map' in m) m.map = snap.map;
              if ('emissiveMap' in m) m.emissiveMap = snap.emissiveMap;
              if ('roughnessMap' in m) m.roughnessMap = snap.roughnessMap;
              if ('bumpMap' in m) m.bumpMap = snap.bumpMap;
              if ('vertexColors' in m) m.vertexColors = snap.vertexColors;
              if (snap.emissive && m.emissive) {
                m.emissive.copy(snap.emissive);
                if ('emissiveIntensity' in m && snap.emissiveIntensity !== null) {
                  m.emissiveIntensity = snap.emissiveIntensity;
                }
              }
              m.wireframe = snap.wireframe;
            }
            m.needsUpdate = true;
          }
          for (let i = 0; i < beaconMeshes.length; i++) {
            beaconMeshes[i].visible = !isWire;
          }
          if (skylineBeaconsInst) skylineBeaconsInst.visible = !isWire;
          if (skylineCrownInst && Array.isArray(crownColors)) {
            for (let i = 0; i < crownColors.length; i++) {
              _crownCol.setHex(isWire ? 0xffffff : crownColors[i]);
              skylineCrownInst.setColorAt(i, _crownCol);
            }
            if (skylineCrownInst.instanceColor) skylineCrownInst.instanceColor.needsUpdate = true;
          }
        }
      }

      const pal = isWire ? MAT_PALETTES.wire : sky.useDayMap ? MAT_PALETTES.day : MAT_PALETTES.night;
      keyLight.castShadow = !isWire;
      lerpMatHex(glassMat, pal.glass, dampSky);
      lerpEmissiveHex(glassMat, pal.glassEm, dampSky);
      glassMat.emissiveIntensity += ((isWire ? 0.42 : sky.emissive) - glassMat.emissiveIntensity) * dampSky;

      lerpMatHex(podiumMat, pal.podium, dampSky);
      lerpMatHex(trimMat, pal.trim, dampSky);
      lerpMatHex(stoneMat, pal.stone, dampSky);
      lerpMatHex(concreteMat, pal.concrete, dampSky);
      lerpMatHex(whiteCladMat, pal.whiteClad, dampSky);
      lerpMatHex(charcoalMat, pal.charcoal, dampSky);
      lerpMatHex(steelMat, pal.steel, dampSky);
      lerpMatHex(bronzeMat, pal.bronze, dampSky);
      lerpMatHex(darkGraniteMat, pal.darkGranite, dampSky);
      lerpMatHex(warmGlowMat, pal.warmGlow, dampSky);
      lerpEmissiveHex(warmGlowMat, pal.warmGlow, dampSky);
      warmGlowMat.emissiveIntensity += ((isWire ? 0.45 : sky.useDayMap ? 0.22 : 0.65) - warmGlowMat.emissiveIntensity) * dampSky;
      lerpMatHex(sandMat, pal.sand, dampSky);
      lerpMatHex(terracottaMat, pal.terracotta, dampSky);
      lerpMatHex(rustMat, pal.rust, dampSky);
      lerpMatHex(timberMat, pal.timber, dampSky);
      lerpMatHex(solarMat, pal.solar, dampSky);
      lerpMatHex(villaGlassMat, pal.villaGlass, dampSky);
      lerpEmissiveHex(villaGlassMat, pal.villaEm, dampSky);
      villaGlassMat.emissiveIntensity += (pal.villaEmInt - villaGlassMat.emissiveIntensity) * dampSky;
      lerpMatHex(waterMat, pal.water, dampSky);
      lerpEmissiveHex(waterMat, pal.waterEm, dampSky);
      const waterShimmer = (!REDUCED_MOTION && !isWire) ? Math.sin(now * 0.0018) * 0.06 : 0;
      waterMat.emissiveIntensity += ((pal.waterEmInt + waterShimmer) - waterMat.emissiveIntensity) * dampSky;
      lerpMatHex(parkMat, pal.park, dampSky);
      lerpMatHex(foliageMat, pal.foliage, dampSky);
      lerpMatHex(monolithFrameMat, pal.frame, dampSky);
      lerpMatHex(worklightMat, pal.worklight, dampSky);
      lerpMatHex(bollardLampMat, isWire ? 0x58c4f6 : sky.useDayMap ? 0xd9dfe6 : 0xffdba0, dampSky);

      floorMat.color.lerp(sky.floorTint, dampSky);
      floorMat.roughness += (sky.floorRough - floorMat.roughness) * dampSky;

      const currentAccent = isWire ? wireAccentColor : activeAccentColor;
      accentMat.color.lerp(currentAccent, dampSky);
      moteMat.color.lerp(currentAccent, dampSky);
      moteMat.opacity += (sky.moteOp - moteMat.opacity) * dampSky;
      skylineCrownMat.color.lerp(isWire ? wireAccentColor : _whiteCol, dampSky);
      for (let i = 0; i < lineColorRegistry.length; i++) {
        const entry = lineColorRegistry[i];
        entry.mat.color.lerp(isWire ? wireAccentColor : entry.baseColor, dampSky);
      }

      const pulseTime = now * 0.00013;
      for (let i = 0; i < routeEntries.length; i++) {
        const [id, obj] = routeEntries[i];
        const isActive = id === state.pathId;
        const targetCoreOp = isActive ? 1.0 : obj.hovered ? 0.9 : 0.58;
        const targetHaloOp = isActive ? 0.36 : obj.hovered ? 0.26 : 0.12;
        obj.coreMat.opacity += (targetCoreOp - obj.coreMat.opacity) * dampFast;
        obj.haloMat.opacity += (targetHaloOp - obj.haloMat.opacity) * dampFast;

        const sFactor = isActive ? 1.12 : obj.hovered ? 1.08 : 0.94;
        signTargetScale.set(7.6 * sFactor, 2.02 * sFactor, 1);
        obj.signpost.scale.lerp(signTargetScale, dampFast);
        obj.signpost.material.opacity += ((isActive || obj.hovered ? 1.0 : 0.8) - obj.signpost.material.opacity) * dampFast;

        for (let j = 0; j < obj.pulses.length; j++) {
          const pItem = obj.pulses[j];
          const u = REDUCED_MOTION ? pItem.phase : (pItem.phase + pulseTime) % 1;
          obj.ribbonCurve.getPointAt(u, pulsePos);
          pItem.sprite.position.set(pulsePos.x, pulsePos.y + 0.35, pulsePos.z);
          const s = isActive ? 2.5 : 1.55;
          pItem.sprite.scale.set(s, s, 1);
          pItem.sprite.material.opacity = isActive ? 0.96 : 0.55;
        }
      }

      for (let i = 0; i < altOverlayEntries.length; i++) {
        const [id, mat] = altOverlayEntries[i];
        const target = id === state.pathId && state.activeStop === 2 && state.altView ? 1 : 0;
        mat.opacity += (target - mat.opacity) * dampFast;
      }

      if (!REDUCED_MOTION) {
        motes.position.y = Math.sin(now * 0.00028) * 0.55;
        moonMesh.rotation.y = now * 0.00004;
        const pulse = 0.55 + 0.45 * Math.sin(now * 0.0038);
        beaconMat.color.setRGB(1.0 * pulse, 0.068 * pulse, 0.068 * pulse);
        for (let i = 0; i < craneTops.length; i++) {
          craneTops[i].group.rotation.y = craneTops[i].baseRot + Math.sin(now * 0.00035 + i) * 0.28;
        }
      }

      /* Restrained hover breath (<= 1.015 clears diptych end stelae cleanly) */
      for (let i = 0; i < monolithEntries.length; i++) {
        const m = monolithEntries[i];
        const ts = m.hovered ? 1.015 : 1.0;
        panelTargetScale.set(ts, ts, 1.0);
        m.root.scale.lerp(panelTargetScale, dampFast);
      }

      renderer.render(scene, camera);
      dismissBootVeil();
    }

    rafId = window.requestAnimationFrame(render);
    readScrollT();
  } catch (err) {
    console.error('[design-6] Spatial world init/render failure', err);
    activateFallback();
  }
}

/* ---------- Boot (with URL Hash Deep-Link Support) ---------- */
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}
buildRadialCompass();
const initialHash = parseInitialHash();
if (initialHash?.skyMode) setSkyMode(initialHash.skyMode, false);
if (initialHash?.pathId) state.pathId = initialHash.pathId;
document.documentElement.setAttribute('data-line', state.pathId);
const forceFallbackBoot = new URLSearchParams(window.location.search).get('fallback') === '1';
if (typeof initialHash?.stop === 'number') {
  state.activeStop = initialHash.stop;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const bootY = (initialHash.stop / MAX_STOP) * maxScroll;
  window.scrollTo({ top: bootY, behavior: 'auto' });
  state.targetScrollT = initialHash.stop / MAX_STOP;
}
if (!forceFallbackBoot) {
  renderStopHud(true);
}
readScrollT();
navFromBoot = false;
initSpatialWorld();
