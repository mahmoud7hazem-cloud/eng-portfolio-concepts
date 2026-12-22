const HUB = { x: 0, z: 14 };
const MAX_STOP = 4;
const CONTACT_PHONE = '+20 122 248 3335 / +20 106 444 8579';
const GITHUB_URL = 'https://github.com/mahmoud7hazem-cloud';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SKY_MODES = ['auto', 'night', 'day', 'wire'];
const SKY_LABELS = { auto: 'Auto', night: 'Night', day: 'Day', wire: 'Wire' };

const STOP_DOCK_LABELS = ['Day 1', 'Structure', 'Delivery', 'Finished', 'Before/After'];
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
    image: '../assets/projects/arqa-ext2.webp',
    imageCaption: 'Exterior architectural visualization — ARQA I Business Park',
    secondaryImage: '../assets/projects/arqa-ext1.webp',
    secondaryCaption: 'Podium & plaza visualization — ARQA I Business Park',
    alt: 'ARQA Development Group I Business Park three smart towers in New Administrative Capital',
    summary:
      'Executive appointment (Oct 2024–Present) as Head of Engineering Departments at ARQA Development Group, leading multidisciplinary engineering across flagship New Administrative Capital and Cairo developments including I Business Park (Plot MU3-21, ~21,450 m², three 20-story towers reaching ~91m), Annex 26, and Ritz New Zayed.',
    metrics: [
      { label: 'Appointment', value: 'Oct 2024 – Present' },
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
        'Day 1 mandate versus the I Business Park three-tower architectural visualization from the repository.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: 'Oct 2024–Present · No Day 1 site photo in repo',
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
    location: 'Road 90 S · 5th Sett.',
    role: "Owner's Representative (Everest / Al Shams)",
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
      'Flagship LEED Gold (NC v3) Certified Green corporate headquarters on South 90th Street, 2nd Sector, Fifth Settlement, New Cairo (28,000 m² BUA; 2 Basements + Ground + 6 Typical Floors). Served as Owner’s Representative with Everest / Al Shams (2012–2017).',
    metrics: [
      { label: 'Certification', value: 'LEED Gold (NC v3)' },
      { label: 'Scale & Value', value: '28,000 m² · 240M EGP' },
      { label: 'Configuration', value: '2B + G + 6 Typical' },
      { label: 'Role', value: "Owner's Representative" },
    ],
    challenge:
      'Delivered sustainable green building envelope, 9m flexible column bays, double-basement parking, and dual office wings for Siemens, Uber, Mercedes-Benz, and ESRI.',
    codes: 'Everest Urban Development · Al Shams · Medad Consultants · Siemens · Mercedes · Uber · ESRI',
    stages: {
      day1Copy:
        "Owner's Representative with Everest / Al Shams (2012–2017) on South 90th Street, 5th Settlement — 28,000 m² BUA, 240M EGP contract value.",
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
      beforeCaption: '2012–2017 · No Day 1 site photo in repo',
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
    period: '2012–2024',
    location: 'Opposite AUC · New Cairo',
    role: 'Oversight & HQ Supervision',
    image: '../assets/projects/bureau-58-alshams.jpg',
    imageCaption: 'Completed curved stone and glass piazza — Bureau 58 Business Park',
    secondaryImage: '../assets/projects/bureau-58-b.jpg',
    secondaryCaption: 'Exterior aerial overview — Bureau 58 opposite AUC',
    alt: 'Bureau 58 Business Park contemporary curved stone and glass piazza opposite AUC in Fifth Settlement',
    summary:
      'LEED Gold (v4 Core & Shell, ~21% energy savings) gated corporate business park in Sector 4 City Centre opposite the American University in Cairo (AUC) — 31,000 m² total BUA across Basement + Ground + 2 Typical Floors in 3 standalone buildings around a central stone piazza. Oversaw civil, MEP & finishing with Everest / Al Shams (awarded 2016) and supervised multinational HQ fit-outs (2018–2024).',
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
        '31,000 m² BUA LEED Gold business park opposite AUC (Sector 4, 5th Settlement) — civil, MEP & finishing oversight with Everest / Al Shams and HQ fit-out supervision.',
      structureSpec: '3 Bldgs · B + G + 2F',
      structureCopy:
        'Coordinated reinforced concrete execution across three standalone administrative buildings arranged around a central gated stone piazza.',
      deliverySpec: 'LEED v4 MEP & Piazza',
      deliveryCopy:
        'Delivered curved composite-panel and reflective-glass facades, energy-saving MEP (~21% reduction), checkered stone piazza, and tenant HQ fit-outs.',
      finishedSpec: "LEED Gold · 31,000 m²",
      finishedCopy:
        "Completed operational business park housing AstraZeneca, L'Oréal Egypt, and Coca-Cola Egypt headquarters opposite AUC.",
      compareCopy:
        'Day 1 archive status alongside the verified finished stone piazza photograph of Bureau 58.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2012–2024 · No Day 1 site photo in repo',
      afterImage: '../assets/projects/bureau-58-alshams.jpg',
      afterBadge: 'Finished · After',
      afterCaption: 'Completed central stone piazza, opposite AUC',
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
        'Day 1 archive status alongside the Maestro Mall exterior visualization from the repository.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2018–Oct 2024 · No Day 1 site photo in repo',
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
    location: 'New Cairo · Near Air Hosp.',
    role: 'Construction Manager (Everest / Al Shams)',
    image: '../assets/hospital.png',
    imageCaption: 'Architectural elevation reference (verified site photos pending archive)',
    secondaryImage: null,
    alt: 'Architectural healthcare elevation study representing Egyptian Union Hospital in New Cairo',
    summary:
      'Managed construction of the Egyptian Union Hospital (Egyptian Federation for Construction & Building Contractors — EFCBC Hospital, awarded 2012) in New Cairo near Air Force Specialized Hospital with Everest / Al Shams (2012–2017). Scope covered hospital civil works (concrete & masonry) under consultant ACE Consulting Engineers — Moharram Bakhoum.',
    metrics: [
      { label: 'Owner & Award', value: 'EFCBC · Awarded 2012' },
      { label: 'Consultant', value: 'ACE Moharram Bakhoum' },
      { label: 'Civil Scope', value: 'Concrete & Masonry' },
      { label: 'Location', value: 'New Cairo (Near Air Hosp.)' },
    ],
    challenge:
      'Executed hospital-grade reinforced concrete structural frames, masonry partitioning, clinical floor zoning, and provisions for medical gas and HVAC systems.',
    codes: 'EFCBC Hospital · Everest / Al Shams · ACE Moharram Bakhoum (Also: Maadi Cardiac Center 2018–2024)',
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
        'No verified Day 1 or finished exterior photographs for EFCBC Hospital exist in the archive — both halves show honest archive-pending plates.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2012–2017 · No Day 1 site photo in repo',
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
      { label: 'Period', value: '2018 – Oct 2024' },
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
        'Completed technical office delivery supporting Beni Suef University’s main academic campus and landscaped grounds.',
      compareCopy:
        'Day 1 archive status alongside the verified Beni Suef University campus photograph in the repository.',
    },
    comparison: {
      beforeImage: null,
      beforeBadge: 'Day 1 · Before',
      beforeTitle: 'Day 1 photo pending',
      beforeCaption: '2018–Oct 2024 · No Day 1 site photo in repo',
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
    image: '../assets/projects/stoda-ilcazar.jpg',
    imageCaption: 'Aerial view of STODA circular commercial plaza and residential blocks',
    secondaryImage: '../assets/projects/stoda-wc.webp',
    secondaryCaption: 'Completed residential block elevation — STODA Complex',
    alt: 'Aerial view of STODA Mixed-Use Complex in Sheraton Cairo showing circular commercial plaza and residential buildings',
    summary:
      'Supervised the 119-Feddan STODA mixed-use compound at the intersection of Sheraton (Sa’eqa St), Suez Road, and Autostrad (5 min from Cairo International Airport) for the Ministry of Defense in Joint Venture with Alex Consult (Dr. Mohamed Taher Hashem, 2018–Oct 2024).',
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
      beforeCaption: '2018–Oct 2024 · No Day 1 site photo in repo',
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
    image: '../assets/projects/the-view-hurghada-b.webp',
    imageCaption: 'The View Hurghada terraced cliffside residences, stone retaining walls & pools overlooking the Red Sea',
    secondaryImage: '../assets/projects/the-view-hurghada-nubian.jpg',
    secondaryCaption: 'The View Hurghada — Nubian Village phase arched courtyard & turquoise pool',
    alt: 'The View Hurghada cliffside terraced terracotta-sandstone residential buildings, stepped stone retaining walls, and pools overlooking the Red Sea',
    summary:
      'Owner’s Representative for Egyptian Kuwaiti Developers / Misr Kuwaiti Company (2007–2010), overseeing complete execution of The View Hurghada on Old Sheraton Road — a ~200,000 m² cliffside mountain-slope residential tourist compound overlooking the Red Sea and Abu Minqar Island, spanning the Main Building, Nubian Village, The Hill, Villas, cascading pools, landscaping, and pedestrian bridges.',
    metrics: [
      { label: 'Developer', value: 'Misr Kuwaiti (EKD)' },
      { label: 'Masterplan', value: '~200,000 m² Cliffside' },
      { label: 'Phases', value: 'Nubian · Hill · Villas' },
      { label: 'Period', value: '2007 – 2010' },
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
      beforeCaption: '2007–2010 · No Day 1 site photo in repo',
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
      dock: STOP_DOCK_LABELS[0],
      timeLabel: `Line ${p.number} · Day 1`,
      spec: p.period,
      elev: STOP_ELEV_LABELS[0],
      title: p.title,
      copy: `${p.stages.day1Copy} ${day1NavHint}`,
      showStats: true,
      fallback: p.image,
      actions: [
        { label: webglActive ? 'Walk Day 1 → Finish' : 'Start Day 1 → Finish', kind: 'solid', jump: 1 },
        { label: 'Full CV (1992–Now)', kind: 'ghost', practice: true },
      ],
    },
    {
      dock: STOP_DOCK_LABELS[1],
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
      dock: STOP_DOCK_LABELS[2],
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
      dock: STOP_DOCK_LABELS[3],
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
      dock: STOP_DOCK_LABELS[4],
      timeLabel: `Line ${p.number} · Before / After`,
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
};

let switchPath3D = () => {};
let applyPolarity3D = () => {};
let hudRenderToken = 0;
let hudSwapTimer = null;
let currentFallbackSrc = null;

/* ---------- Image Preloader Cache (prevents HUD/backdrop desync) ---------- */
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
    img.onerror = () => resolve(false);
    img.src = url;
  });
  imageLoadCache.set(url, p);
  return p;
}

function waitImageWithTimeout(url, maxMs = 380) {
  if (!url) return Promise.resolve(false);
  return Promise.race([
    preloadImage(url),
    new Promise((resolve) => window.setTimeout(() => resolve(false), maxMs)),
  ]);
}

/* Warm all project cover images quietly on boot */
PROJECT_ORDER.forEach((id) => {
  const proj = PROJECTS[id];
  preloadImage(proj.image);
  if (proj.secondaryImage) preloadImage(proj.secondaryImage);
});

/* ---------- Shared Theme & Scroll Controller (Works in WebGL + Fallback) ---------- */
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
  const telTime = document.getElementById('telemetry-time');
  if (state.skyMode === 'auto') {
    const key = FALLBACK_SKY_BY_STOP[state.activeStop] || FALLBACK_SKY_BY_STOP[0];
    applyPolarity(key.polarity);
    if (telTime) telTime.textContent = key.name;
  } else {
    applyPolarity(state.skyMode);
    if (telTime) telTime.textContent = SKY_LABELS[state.skyMode].toUpperCase();
  }
}

function jumpToStop(idx) {
  const clamped = Math.max(0, Math.min(MAX_STOP, idx));
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = (clamped / MAX_STOP) * maxScroll;

  if (clamped !== state.activeStop) {
    state.activeStop = clamped;
    renderStopHud();
  }
  window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}

function readScrollT() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const t = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  state.targetScrollT = t;

  const stopIdx = Math.min(MAX_STOP, Math.max(0, Math.round(t * MAX_STOP)));
  if (stopIdx !== state.activeStop) {
    state.activeStop = stopIdx;
    renderStopHud();
  }

  const dockFill = document.getElementById('dock-progress-fill');
  if (dockFill) dockFill.style.transform = `scaleX(${t.toFixed(4)})`;
  const telFill = document.getElementById('telemetry-fill');
  if (telFill) telFill.style.transform = `scaleY(${Math.max(0.08, t).toFixed(4)})`;
  syncFallbackTheme();
}

window.addEventListener('scroll', readScrollT, { passive: true });
window.addEventListener('resize', readScrollT, { passive: true });

/* ---------- 50/50 Halved Before / After Comparison Renderer ---------- */
function renderCompareHalf(container, { image, alt, badge, title, caption, isBefore }) {
  container.innerHTML = '';

  if (image) {
    const img = document.createElement('img');
    img.className = 'compare-img';
    img.src = image;
    img.alt = alt || caption || badge;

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

  const plate = document.createElement('div');
  plate.className = 'compare-placeholder';

  const badgeEl = document.createElement('span');
  badgeEl.className = 'compare-badge mono-num';
  badgeEl.textContent = badge;

  const center = document.createElement('div');
  center.className = 'compare-placeholder-center';
  center.innerHTML = isBefore
    ? `<svg class="compare-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M5 20V8l7-4 7 4v12"/><path d="M9 20v-6h6v6" stroke-dasharray="2 2"/></svg>`
    : `<svg class="compare-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-4 4 3 4-4 5 5"/></svg>`;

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
  frame.hidden = false;
}

/* ---------- Fallback Backdrop Mount & Synchronized Swap ---------- */
function mountFallbackImage(url, altText) {
  const fallbackWrap = document.getElementById('webgl-fallback');
  const media = document.getElementById('fallback-media');
  if (!fallbackWrap || !media || !url) return;

  let img = media.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.id = 'fallback-bg';
    media.appendChild(img);
  }
  if (img.getAttribute('src') !== url) {
    img.src = url;
  }
  img.alt = altText || '';
  currentFallbackSrc = url;
}

function activateFallback() {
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
}

/* ---------- Data-Driven HUD & Project Line Switching ---------- */
const hudCard = document.getElementById('active-hud');
const dockRail = document.getElementById('dock-rail');
const pathBtns = Array.from(document.querySelectorAll('.path-btn'));

function renderDockState() {
  const stopBtns = Array.from(dockRail.querySelectorAll('[data-jump]'));
  stopBtns.forEach((btn, i) => {
    btn.textContent = STOP_DOCK_LABELS[i] || btn.textContent;
    btn.classList.toggle('is-active', i === state.activeStop);
  });
}

function renderStopHud(immediate = false) {
  const proj = PROJECTS[state.pathId];
  if (!proj) return;
  const stops = buildProjectStops(proj, state.webglActive);
  const stop = stops[state.activeStop];
  if (!stop) return;

  const token = ++hudRenderToken;
  if (hudSwapTimer) {
    window.clearTimeout(hudSwapTimer);
    hudSwapTimer = null;
  }

  state.altView = false;
  renderDockState();

  const fallbackVisible = !state.webglActive && !document.getElementById('webgl-fallback')?.hidden;
  const targetBg = stop.fallback || proj.image;
  const bgNeedsSwap = fallbackVisible && targetBg && targetBg !== currentFallbackSrc;
  const fallbackMedia = document.getElementById('fallback-media');

  const commit = () => {
    if (token !== hudRenderToken) return;

    /* Commit accent theme, fallback backdrop photo, and HUD content together in one atomic step */
    document.documentElement.setAttribute('data-line', state.pathId);
    pathBtns.forEach((b) => {
      const active = b.dataset.path === state.pathId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    if (fallbackVisible && targetBg) {
      mountFallbackImage(targetBg, proj.alt);
    }

    document.getElementById('hud-time').textContent = stop.timeLabel;
    document.getElementById('hud-spec').textContent = stop.spec;
    document.getElementById('hud-title').textContent = stop.title;
    document.getElementById('hud-copy').textContent = stop.copy;
    document.getElementById('hero-stats').hidden = !stop.showStats;
    document.getElementById('creator-strip').hidden = !stop.showCreatorStrip;
    hudCard.classList.toggle('is-compare-view', !!stop.showCompare);
    syncComparisonFrame(proj, !!stop.showCompare);

    const telElev = document.getElementById('telemetry-elev');
    if (telElev) telElev.textContent = stop.elev;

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
            const nextImg = state.altView ? (proj.secondaryImage || proj.image) : proj.image;
            waitImageWithTimeout(nextImg, 320).then(() => {
              if (token === hudRenderToken) mountFallbackImage(nextImg, proj.alt);
            });
          }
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

    syncFallbackTheme();
    hudCard.classList.remove('is-swapping');
    fallbackMedia?.classList.remove('is-swapping');
  };

  if (immediate || REDUCED_MOTION) {
    if (bgNeedsSwap) {
      waitImageWithTimeout(targetBg).then(commit);
    } else {
      commit();
    }
    return;
  }

  hudCard.classList.add('is-swapping');
  if (bgNeedsSwap) fallbackMedia?.classList.add('is-swapping');

  const delayPromise = new Promise((resolve) => {
    hudSwapTimer = window.setTimeout(resolve, 65);
  });
  const bgPromise = bgNeedsSwap ? waitImageWithTimeout(targetBg, 380) : Promise.resolve(true);

  Promise.all([delayPromise, bgPromise]).then(() => {
    hudSwapTimer = null;
    commit();
  });
}

function selectPath(pathId, targetStop = null) {
  if (!PROJECTS[pathId]) return;
  state.pathId = pathId;
  state.altView = false;
  switchPath3D(pathId);
  document.getElementById('hud-feedback').textContent = '';

  const activeBtn = pathBtns.find((b) => b.dataset.path === pathId);
  activeBtn?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: REDUCED_MOTION ? 'auto' : 'smooth' });

  if (typeof targetStop === 'number') {
    const clamped = Math.max(0, Math.min(MAX_STOP, targetStop));
    state.activeStop = clamped;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: (clamped / MAX_STOP) * maxScroll, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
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

/* Dedicated Dock Specs Tab: ALWAYS opens #spec-sheet for the currently active project */
document.querySelectorAll('[data-open-active-spec]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openSpecSheet(state.pathId);
  });
});

/* Sky Mode Switcher (Auto -> Night -> Day -> Wire) */
const modeBtn = document.getElementById('mode-cycle-btn');
const modeLabel = document.getElementById('mode-label');
modeBtn?.addEventListener('click', () => {
  const next = SKY_MODES[(SKY_MODES.indexOf(state.skyMode) + 1) % SKY_MODES.length];
  state.skyMode = next;
  if (modeLabel) modeLabel.textContent = SKY_LABELS[next];
  syncFallbackTheme();
});

/* ---------- Spring Bottom Sheets / Dialogs (Zero Bleed & Race-Safe) ---------- */
const backdrop = document.getElementById('sheet-backdrop');
const specSheet = document.getElementById('spec-sheet');
const practiceSheet = document.getElementById('practice-sheet');
const creatorSheet = document.getElementById('creator-sheet');
let openSheetEl = null;
let sheetCloseTimer = null;

function populateSpecSheet(id) {
  const p = PROJECTS[id];
  if (!p) return;
  state.specId = id;
  document.getElementById('spec-title').textContent = p.title;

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

  photos.forEach((item) => {
    const fig = document.createElement('figure');
    fig.className = 'spec-figure';
    const img = document.createElement('img');
    img.className = item.secondary ? 'spec-photo spec-photo-secondary' : 'spec-photo';
    img.src = item.src;
    img.alt = item.alt;
    fig.appendChild(img);

    if (item.caption) {
      const cap = document.createElement('figcaption');
      cap.className = 'spec-figcap mono-num';
      cap.textContent = item.caption;
      fig.appendChild(cap);
    }
    media.appendChild(fig);
  });

  document.getElementById('spec-summary').textContent = p.summary;
  document.getElementById('spec-challenge').textContent = p.challenge;
  document.getElementById('spec-codes').textContent = p.codes;
  document.getElementById('spec-grid').innerHTML = p.metrics
    .map((m) => `<div><dt>${m.label}</dt><dd class="mono-num">${m.value}</dd></div>`)
    .join('');

  const specFlyBtn = document.getElementById('spec-fly-btn');
  if (specFlyBtn) {
    specFlyBtn.textContent = state.webglActive ? 'Fly this line' : 'Open project line';
  }
}

function openSheet(el) {
  if (!el || !backdrop) return;
  if (sheetCloseTimer) {
    window.clearTimeout(sheetCloseTimer);
    sheetCloseTimer = null;
  }

  if (el === practiceSheet) {
    const pMedia = document.getElementById('practice-media');
    if (pMedia && !pMedia.querySelector('img')) {
      const img = document.createElement('img');
      img.className = 'spec-photo';
      img.src = '../assets/projects/bureau-175-12.jpg';
      img.alt = 'Bureau 175 courtyard and glass curtain wall in New Cairo';
      pMedia.appendChild(img);
    }
  }

  [specSheet, practiceSheet, creatorSheet].forEach((s) => {
    if (s && s !== el) {
      s.classList.remove('is-open');
      s.hidden = true;
    }
  });

  state.lastFocused = document.activeElement;
  document.body.classList.add('has-sheet-open');
  document.body.style.overflow = 'hidden';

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

  closing.classList.remove('is-open');
  backdrop.classList.remove('is-open');

  const finish = () => {
    sheetCloseTimer = null;
    closing.hidden = true;
    if (closing === specSheet) {
      const media = document.getElementById('spec-media');
      if (media) media.innerHTML = '';
    } else if (closing === practiceSheet) {
      const pMedia = document.getElementById('practice-media');
      if (pMedia) pMedia.innerHTML = '';
    }
    if (!openSheetEl) {
      backdrop.hidden = true;
      document.body.classList.remove('has-sheet-open');
      document.body.style.overflow = '';
    }
  };

  if (REDUCED_MOTION) finish();
  else sheetCloseTimer = window.setTimeout(finish, 290);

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
  const targetId = state.specId;
  closeSheets();
  if (PROJECTS[targetId]) {
    selectPath(targetId, 0);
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

/* ---------- Full-Viewport 8-Line Chronological Three.js World ---------- */
async function initSpatialWorld() {
  const canvas = document.getElementById('world-3d');
  const forceFallback = new URLSearchParams(window.location.search).get('fallback') === '1';
  if (!canvas || forceFallback) {
    activateFallback();
    return;
  }

  let THREE;
  let renderer;
  try {
    THREE = await import('three');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    activateFallback();
    return;
  }

  state.webglActive = true;
  document.documentElement.setAttribute('data-webgl', 'live');
  const practiceCta = document.getElementById('practice-close-cta');
  if (practiceCta) practiceCta.textContent = 'Return to 3D world';
  renderStopHud(true);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  /* ---------- Sky Keyframes ---------- */
  const AUTO_SKY_KEYS = [
    {
      t: 0.0, name: 'DAWN', polarity: 'night',
      zenith: new THREE.Color(0x111c36), mid: new THREE.Color(0x475578), horizon: new THREE.Color(0xdc9866),
      glow: new THREE.Color(0xffbe7d), glowStrength: 0.62,
      fog: new THREE.Color(0x323952), fogDensity: 0.0015,
      hemiSky: new THREE.Color(0xc8b8d6), hemiGround: new THREE.Color(0x363646),
      key: new THREE.Color(0xffcfa0), keyInt: 1.75, rim: new THREE.Color(0x8ba6d4), rimInt: 1.05,
      sunX: 112, sunY: 22, sunAlpha: 0.88,
      moonX: -82, moonY: -24, moonAlpha: 0.0,
      stars: 0.25, emissive: 0.68, useDayMap: false, floorRough: 0.78,
    },
    {
      t: 0.25, name: 'MORNING', polarity: 'day',
      zenith: new THREE.Color(0x3872b2), mid: new THREE.Color(0x88b9e2), horizon: new THREE.Color(0xede9df),
      glow: new THREE.Color(0xffe8ba), glowStrength: 0.58,
      fog: new THREE.Color(0xdce5ef), fogDensity: 0.0013,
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
      fog: new THREE.Color(0xdbe6f0), fogDensity: 0.0012,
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
      fog: new THREE.Color(0xbe9a88), fogDensity: 0.0015,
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
      fog: new THREE.Color(0x0d1626), fogDensity: 0.0016,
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
      fog: new THREE.Color(0x081e38), fogDensity: 0.004,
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

    ctx.fillStyle = 'rgba(10, 15, 24, 0.92)';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = colorCss;
    ctx.stroke();

    ctx.fillStyle = colorCss;
    ctx.beginPath();
    ctx.arc(68, 88, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 34px "JetBrains Mono", monospace';
    ctx.fillStyle = colorCss;
    ctx.textBaseline = 'middle';
    ctx.fillText(num, 98, 89);

    ctx.font = '700 40px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F5F7FA';
    ctx.fillText(label, 168, 90);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  function createStagePanelTexture({ eyebrow, title, subtitle, metrics = [], colorCss, maxAniso = 4 }) {
    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 440;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#0B1018';
    ctx.fillRect(0, 0, 768, 440);

    /* Crisp architectural drafting grid */
    ctx.strokeStyle = 'rgba(244, 246, 249, 0.055)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 768; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 440); ctx.stroke();
    }
    for (let y = 0; y <= 440; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(768, y); ctx.stroke();
    }

    /* Accent frame & header bar */
    ctx.strokeStyle = colorCss;
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 732, 404);

    ctx.fillStyle = colorCss;
    ctx.fillRect(18, 18, 732, 8);

    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillStyle = colorCss;
    ctx.textAlign = 'left';
    ctx.fillText(eyebrow.toUpperCase(), 48, 74);

    ctx.font = '700 38px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F5F7FA';
    ctx.fillText(title.slice(0, 32), 48, 130);

    ctx.font = '500 23px "Onest", "Segoe UI", sans-serif';
    ctx.fillStyle = '#B8C4D4';
    ctx.fillText(subtitle.slice(0, 48), 48, 174);

    /* Divider hairline */
    ctx.strokeStyle = 'rgba(244, 246, 249, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(48, 206);
    ctx.lineTo(720, 206);
    ctx.stroke();

    /* 2x2 verified engineering metrics grid */
    metrics.slice(0, 4).forEach((m, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const mx = 48 + col * 344;
      const my = 248 + row * 82;
      ctx.font = '500 17px "JetBrains Mono", monospace';
      ctx.fillStyle = '#8C9AB0';
      ctx.fillText(m.label.toUpperCase(), mx, my);
      ctx.font = '600 23px "JetBrains Mono", monospace';
      ctx.fillStyle = '#F5F7FA';
      ctx.fillText(m.value.slice(0, 24), mx, my + 32);
    });

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  function createArchivePlateTexture(badge, title, sub, colorCss, maxAniso = 4) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#0D131D';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(244, 246, 249, 0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }

    ctx.strokeStyle = colorCss;
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, 460, 460);

    /* Minimal blueprint datum frame icon */
    ctx.strokeStyle = colorCss;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(176, 152, 160, 122);
    ctx.beginPath();
    ctx.moveTo(156, 274); ctx.lineTo(356, 274);
    ctx.moveTo(256, 130); ctx.lineTo(256, 294);
    ctx.stroke();

    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillStyle = colorCss;
    ctx.textAlign = 'center';
    ctx.fillText(badge.toUpperCase(), 256, 86);

    ctx.font = '700 30px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F5F7FA';
    ctx.fillText(title, 256, 350);

    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#A8B3C2';
    ctx.fillText(sub.slice(0, 32), 256, 396);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  function createMoonTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    const base = ctx.createLinearGradient(0, 0, 0, 256);
    base.addColorStop(0, '#E8EEF6'); base.addColorStop(0.5, '#D7DFEA'); base.addColorStop(1, '#C3CCD9');
    ctx.fillStyle = base; ctx.fillRect(0, 0, 512, 256);
    [[150, 95, 58, 0.24], [220, 125, 44, 0.2], [290, 90, 52, 0.22], [350, 130, 38, 0.18]].forEach(([x, y, r, a]) => {
      const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
      g.addColorStop(0, `rgba(116,128,148,${a})`); g.addColorStop(1, 'rgba(116,128,148,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createBuildingMaps() {
    const W = 512; const H = 1024;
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

    const floorH = 32; const colW = 32;
    for (let row = 0; row < H / floorH; row++) {
      const y = row * floorH;
      const isMech = row === 10 || row === 21;
      const isLobby = row === H / floorH - 1 || row === H / floorH - 2;
      if (isMech) {
        nCtx.fillStyle = '#0a0f17'; nCtx.fillRect(0, y, W, floorH);
        dCtx.fillStyle = '#5c6978'; dCtx.fillRect(0, y, W, floorH);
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
    t.repeat.set(56, 56);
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

  /* ---------- Scene, Camera, Sky Dome & Lights ---------- */
  const scene = new THREE.Scene();
  const skyInit = AUTO_SKY_KEYS[0];
  scene.background = skyInit.zenith.clone();
  scene.fog = new THREE.FogExp2(skyInit.fog.getHex(), skyInit.fogDensity);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 980);

  const skyUniforms = {
    uZenith: { value: skyInit.zenith.clone() },
    uMid: { value: skyInit.mid.clone() },
    uHorizon: { value: skyInit.horizon.clone() },
    uGlowColor: { value: skyInit.glow.clone() },
    uGlowDir: { value: new THREE.Vector3(0.42, 0.1, -0.9).normalize() },
    uGlowStrength: { value: skyInit.glowStrength },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(640, 40, 28),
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

  const celestialGroup = new THREE.Group();
  scene.add(celestialGroup);

  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.14 + Math.random() * 0.86);
    const r = 300 + Math.random() * 25;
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
    new THREE.SphereGeometry(8.6, 32, 32),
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

  const hemi = new THREE.HemisphereLight(skyInit.hemiSky, skyInit.hemiGround, 1.18);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(skyInit.key, skyInit.keyInt);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(skyInit.rim, skyInit.rimInt);
  rimLight.position.set(-54, 42, 68);
  scene.add(rimLight);
  const frontFill = new THREE.DirectionalLight(0xdce8fa, 0.65);
  frontFill.position.set(18, 28, 95);
  scene.add(frontFill);

  /* Wide Plaza Floor */
  const gridTex = {
    night: createGridTexture('rgba(217,184,120,0.2)', 'rgba(130,152,185,0.08)', '#090e16'),
    day: createGridTexture('rgba(26,77,124,0.16)', 'rgba(110,128,148,0.13)', '#dfe5ec'),
    wire: createGridTexture('rgba(88,196,246,0.38)', 'rgba(38,98,158,0.2)', '#06182c'),
  };
  const floorMat = new THREE.MeshStandardMaterial({ map: gridTex.night, roughness: 0.78, metalness: 0.08 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  /* Shared Materials */
  const activeAccentColor = new THREE.Color(PROJECTS[state.pathId].colorHex);
  const accentMat = new THREE.MeshBasicMaterial({ color: activeAccentColor.clone() });
  const bMaps = createBuildingMaps();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  Object.values(bMaps).forEach((t) => { t.anisotropy = maxAniso; });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdce4f0, map: bMaps.nightMap, emissive: new THREE.Color(0xffffff), emissiveMap: bMaps.emissiveMap,
    emissiveIntensity: 0.65, roughnessMap: bMaps.roughnessMap, roughness: 0.85,
    bumpMap: bMaps.bumpMap, bumpScale: 0.08, metalness: 0.58,
  });
  const podiumMat = new THREE.MeshStandardMaterial({ color: 0x343e4f, roughness: 0.72, metalness: 0.14 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x627086, roughness: 0.38, metalness: 0.62 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4c5668, roughness: 0.74, metalness: 0.1 });
  const whiteCladMat = new THREE.MeshStandardMaterial({ color: 0xcbd2dc, roughness: 0.62, metalness: 0.08 });
  const charcoalMat = new THREE.MeshStandardMaterial({ color: 0x2c323b, roughness: 0.76, metalness: 0.12 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x5c6778, roughness: 0.82, metalness: 0.08 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x76859b, roughness: 0.42, metalness: 0.68 });
  const sandMat = new THREE.MeshStandardMaterial({ color: 0xc29e6d, roughness: 0.92, metalness: 0.02 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xc68e63, roughness: 0.8, metalness: 0.04 });
  const rustMat = new THREE.MeshStandardMaterial({ color: 0x7e4635, roughness: 0.78, metalness: 0.06 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x6e4e35, roughness: 0.82, metalness: 0.05 });
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x1b4273, roughness: 0.24, metalness: 0.72 });
  const villaGlassMat = new THREE.MeshStandardMaterial({
    color: 0xaad0ee, emissive: new THREE.Color(0xffd79e), emissiveIntensity: 0.52, roughness: 0.22, metalness: 0.45,
  });
  const worklightMat = new THREE.MeshBasicMaterial({ color: 0xffe0a8 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x1b6380, emissive: new THREE.Color(0x0f3b52), emissiveIntensity: 0.45, roughness: 0.12, metalness: 0.72,
  });
  const parkMat = new THREE.MeshStandardMaterial({ color: 0x245c44, roughness: 0.88, metalness: 0.02 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x2d6e50, roughness: 0.84, metalness: 0.04 });
  const monolithFrameMat = new THREE.MeshStandardMaterial({ color: 0x2d3544, roughness: 0.32, metalness: 0.65 });
  const wireSwitchableMats = [
    glassMat, podiumMat, trimMat, stoneMat, whiteCladMat, charcoalMat,
    concreteMat, steelMat, sandMat, terracottaMat, rustMat, timberMat, solarMat, villaGlassMat, waterMat, parkMat, foliageMat,
  ];

  const bEdgeMat = new THREE.LineBasicMaterial({ color: activeAccentColor.clone(), transparent: true, opacity: 0.16 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff4a4a, fog: false });
  const beaconMeshes = [];

  function createHelipadTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#242c38'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#B79CFF'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(128, 128, 102, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#F5F7FA'; ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(86, 70); ctx.lineTo(86, 186);
    ctx.moveTo(170, 70); ctx.lineTo(170, 186);
    ctx.moveTo(86, 128); ctx.lineTo(170, 128);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* Helper: Curved Arc Structural Skeleton (for Bureau 175, Bureau 58, STODA) */
  function addCurvedStructuralArc(parent, { x, z, radius, arcStart, arcLen, floors, floorH, radialCols = 6, accentMat: aMat, edgeMat }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const totalH = floors * floorH;
    const innerR = radius - 2.4;

    /* Radial RC columns along inner & outer arc */
    for (let i = 0; i < radialCols; i++) {
      const a = arcStart + (i / (radialCols - 1)) * arcLen;
      [radius, innerR].forEach((r) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, totalH, 10), concreteMat);
        col.position.set(Math.sin(a) * r, totalH / 2 + 0.3, Math.cos(a) * r);
        g.add(col);
      });
    }
    /* Curved floor slab rings */
    for (let f = 1; f <= floors; f++) {
      const fy = 0.3 + f * floorH;
      const slabGeo = new THREE.RingGeometry(innerR - 0.25, radius + 0.3, 22, 1, arcStart - Math.PI / 2, arcLen);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.rotation.x = -Math.PI / 2;
      slab.rotation.z = -Math.PI / 2;
      slab.position.y = fy;
      slab.material.side = THREE.DoubleSide;
      g.add(slab);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius + 0.34, radius + 0.34, 0.24, 22, 1, true, arcStart, arcLen), f === floors ? aMat : concreteMat);
      rim.position.y = fy;
      g.add(rim);
    }
    /* Diagonal steel chord bracing along outer curve */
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

  /* Helper: Box Structural Frame (customizable with round columns, diagrid, cantilevers, buttress fins) */
  function addStructuralFrame(parent, {
    x, z, w = 7.4, d = 7.4, colsX = 3, colsZ = 3, floors = 4, floorH = 3.0,
    coreExtra = 3.2, roundCols = false, diagrid = false, cantileverZ = 0, buttressFins = false,
    accentMat: aMat, edgeMat,
  }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const totalH = floors * floorH;

    const raft = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.42, d + 1.0), podiumMat);
    raft.position.y = 0.21;
    g.add(raft);

    const colGeo = roundCols
      ? new THREE.CylinderGeometry(0.24, 0.26, totalH, 10)
      : new THREE.BoxGeometry(0.34, totalH, 0.34);
    for (let ix = 0; ix < colsX; ix++) {
      const cx = -w / 2 + 0.3 + (colsX > 1 ? (ix / (colsX - 1)) * (w - 0.6) : 0);
      for (let iz = 0; iz < colsZ; iz++) {
        const cz = -d / 2 + 0.3 + (colsZ > 1 ? (iz / (colsZ - 1)) * (d - 0.6) : 0);
        const col = new THREE.Mesh(colGeo, concreteMat);
        col.position.set(cx, 0.42 + totalH / 2, cz);
        g.add(col);
      }
    }

    for (let f = 1; f <= floors; f++) {
      const fy = 0.42 + f * floorH;
      const isCant = cantileverZ > 0 && f >= Math.ceil(floors / 2);
      const sd = isCant ? d + cantileverZ : d;
      const zOff = isCant ? cantileverZ / 2 : 0;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, sd), concreteMat);
      slab.position.set(0, fy, zOff);
      g.add(slab);
      const edgeRim = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.05, 0.26, sd + 0.05)), edgeMat);
      edgeRim.position.set(0, fy, zOff);
      g.add(edgeRim);
      if (f < floors) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.48, 0.08, 0.14), worklightMat);
        strip.position.set(0, fy - 0.17, zOff + sd / 2 - 0.55);
        g.add(strip);
      }
    }

    if (buttressFins) {
      for (let iz = -d / 2 + 0.6; iz <= d / 2 - 0.6; iz += 1.65) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, totalH, 0.24), concreteMat);
        fin.position.set(0, 0.42 + totalH / 2, iz);
        g.add(fin);
      }
    }

    if (coreExtra > 0) {
      const coreH = totalH + coreExtra;
      const coreW = Math.min(2.2, w * 0.3);
      const coreD = Math.min(2.2, d * 0.3);
      const core = new THREE.Mesh(new THREE.BoxGeometry(coreW, coreH, coreD), stoneMat);
      core.position.set(0, 0.42 + coreH / 2, -d * 0.1);
      g.add(core);
      const topBand = new THREE.Mesh(new THREE.BoxGeometry(coreW + 0.14, 0.18, coreD + 0.14), aMat);
      topBand.position.set(0, 0.42 + coreH + 0.09, -d * 0.1);
      g.add(topBand);
    }

    /* True diagonal steel bracing (or diamond diagrid on ARQA) */
    const bracePts = [];
    const hx = w / 2 - 0.25; const hz = d / 2 - 0.25;
    for (let f = 0; f < floors; f++) {
      const y0 = 0.42 + f * floorH;
      const y1 = 0.42 + (f + 1) * floorH;
      if (diagrid) {
        const ym = (y0 + y1) / 2;
        bracePts.push(
          -hx, y0, hz, 0, ym, hz, 0, ym, hz, hx, y0, hz,
          -hx, y1, hz, 0, ym, hz, 0, ym, hz, hx, y1, hz,
          hx, y0, -hz, hx, ym, 0, hx, ym, 0, hx, y0, hz,
          hx, y1, -hz, hx, ym, 0, hx, ym, 0, hx, y1, hz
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

  /* Helper: Exposed Zig-Zag V-Truss Bridge (signature of Maestro Mall photo!) */
  function addVTrussBridge(parent, { y, z, span = 16.0, h = 2.6, depth = 3.2, mat = whiteCladMat, accentMat: aMat }) {
    const g = new THREE.Group();
    g.position.set(0, y, z);
    const topChord = new THREE.Mesh(new THREE.BoxGeometry(span, 0.34, depth), mat);
    topChord.position.y = h / 2;
    const botChord = new THREE.Mesh(new THREE.BoxGeometry(span, 0.34, depth), mat);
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
        const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, diagLen, 0.24), mat);
        s1.position.set(x0 + bayW * 0.25, 0, dz);
        s1.rotation.z = -diagAngle;
        const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, diagLen, 0.24), mat);
        s2.position.set(x0 + bayW * 0.75, 0, dz);
        s2.rotation.z = diagAngle;
        g.add(s1, s2);
      }
    });
    parent.add(g);
  }

  /* Slender Lattice Tower Crane */
  function addTowerCrane(parent, { x, z, height = 21, jibLen = 12.5, rotY = -0.35, accentMat: aMat, edgeMat }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.45, 2.0), podiumMat);
    pad.position.y = 0.22;
    g.add(pad);

    const mW = 0.5;
    [[-mW, -mW], [mW, -mW], [-mW, mW], [mW, mW]].forEach(([mx, mz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, height, 0.1), steelMat);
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
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.1, 1.2), trimMat);
    cab.position.set(0.5, -0.35, 0.3);
    const jib = new THREE.Mesh(new THREE.BoxGeometry(jibLen, 0.4, 0.5), steelMat);
    jib.position.set(jibLen / 2 - 2.4, 0.32, 0);
    const jibStripe = new THREE.Mesh(new THREE.BoxGeometry(jibLen, 0.1, 0.56), aMat);
    jibStripe.position.set(jibLen / 2 - 2.4, 0.56, 0);
    const cwt = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 0.95), stoneMat);
    cwt.position.set(-3.2, 0.32, 0);
    const apex = new THREE.Mesh(new THREE.ConeGeometry(0.6, 2.2, 4), steelMat);
    apex.position.set(0, 1.45, 0);
    const guyPts = [0, 2.5, 0, jibLen - 3.0, 0.5, 0, 0, 2.5, 0, -3.4, 0.5, 0];
    const guyGeo = new THREE.BufferGeometry();
    guyGeo.setAttribute('position', new THREE.Float32BufferAttribute(guyPts, 3));
    const tipBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), beaconMat);
    tipBeacon.position.set(jibLen - 2.4, 0.8, 0);
    beaconMeshes.push(tipBeacon);
    top.add(cab, jib, jibStripe, cwt, apex, new THREE.LineSegments(guyGeo, edgeMat), tipBeacon);

    g.add(top);
    parent.add(g);
  }

  function addPalmTree(parent, x, z, scale = 1, yBase = 0.14) {
    const tg = new THREE.Group();
    tg.position.set(x, yBase, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.2 * scale, 3.6 * scale, 7), timberMat);
    trunk.position.y = 1.8 * scale;
    tg.add(trunk);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.32 * scale, 2.2 * scale, 4), foliageMat);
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
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.18 * scale, 2.0 * scale, 6), podiumMat);
    trunk.position.y = 1.0 * scale;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.15 * scale, 8, 7), foliageMat);
    crown.position.y = 2.7 * scale;
    tg.add(trunk, crown);
    parent.add(tg);
  }

  /* Central Arrival Hub Rings */
  const hubGroup = new THREE.Group();
  hubGroup.position.set(HUB.x, 0, HUB.z);
  const hubPad = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 10.2, 0.26, 64), podiumMat);
  hubPad.position.y = 0.13;
  const hubRingOuter = new THREE.Mesh(new THREE.RingGeometry(9.4, 9.9, 72), accentMat);
  hubRingOuter.rotation.x = -Math.PI / 2;
  hubRingOuter.position.y = 0.28;
  const hubRingInner = new THREE.Mesh(
    new THREE.RingGeometry(5.2, 5.5, 64),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
  );
  hubRingInner.rotation.x = -Math.PI / 2;
  hubRingInner.position.y = 0.28;
  hubGroup.add(hubPad, hubRingOuter, hubRingInner);
  scene.add(hubGroup);

  const loader = new THREE.TextureLoader();
  function loadTex(url) {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  }

  const interactiveMeshes = [];
  const monolithEntries = [];
  const altOverlayMats = {};
  const routeObjects = {};
  const lineInteractables = [];
  const pulseGlowTex = createGlowSpriteTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0.35)');
  const helipadTex = createHelipadTexture();

  /* ---------- Build Each Single-Project Photo-Faithful 3D Line ---------- */
  PROJECT_ORDER.forEach((id, idx) => {
    const p = PROJECTS[id];
    const rotY = THREE.MathUtils.degToRad(p.angleDeg);
    const wing = new THREE.Group();
    wing.position.set(HUB.x, 0, HUB.z);
    wing.rotation.y = rotY;
    scene.add(wing);

    const lineAccentMat = new THREE.MeshBasicMaterial({ color: p.colorHex });
    const lineEdgeMat = new THREE.LineBasicMaterial({ color: p.colorHex, transparent: true, opacity: 0.78 });
    const softEdgeMat = new THREE.LineBasicMaterial({ color: p.colorHex, transparent: true, opacity: 0.34 });

    /* Sleek Entry Portal Arch at line threshold */
    const archMat = new THREE.MeshBasicMaterial({ color: p.colorHex, transparent: true, opacity: 0.58 });
    const archL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.6, 0.14), archMat);
    archL.position.set(-3.6, 1.8, -28);
    const archR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.6, 0.14), archMat);
    archR.position.set(3.6, 1.8, -28);
    const archBar = new THREE.Mesh(new THREE.BoxGeometry(7.34, 0.1, 0.14), archMat);
    archBar.position.set(0, 3.6, -28);
    wing.add(archL, archR, archBar);

    /* Reusable clickable framed architectural 3D display panel for every project stop */
    function addStagePanel({ tex, lx = 0, ly = 4.6, lz = -96, w = 6.4, h = 3.6, rotX = 0, stanchions = false }) {
      const root = new THREE.Group();
      root.position.set(lx, ly, lz);
      root.rotation.x = rotX;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.26), monolithFrameMat);
      frame.userData.projectId = id;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
      face.position.z = 0.15;
      face.userData.projectId = id;
      const brk = new THREE.LineSegments(createCornerBrackets(w + 0.62, h + 0.62, 0.56), lineEdgeMat);
      brk.position.z = 0.32;
      root.add(frame, face, brk);
      wing.add(root);

      if (stanchions) {
        [-w * 0.34, w * 0.34].forEach((sx) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, ly - h / 2 + 0.1, 0.14), steelMat);
          post.position.set(lx + sx, (ly - h / 2) / 2, lz);
          wing.add(post);
        });
      } else {
        const tg = new THREE.BufferGeometry();
        tg.setAttribute('position', new THREE.Float32BufferAttribute([lx, 0.16, lz, lx, ly - h / 2 - 0.18, lz]));
        wing.add(new THREE.Line(tg, softEdgeMat));
        const rMesh = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.48, 32), lineAccentMat);
        rMesh.rotation.x = -Math.PI / 2;
        rMesh.position.set(lx, 0.06, lz);
        wing.add(rMesh);
      }

      const entry = { id, root, baseZ: lz, hovered: false };
      monolithEntries.push(entry);
      face.userData.entry = entry;
      frame.userData.entry = entry;
      interactiveMeshes.push(face, frame);
    }

    /* ZONE 1 (z = -54): Day 1 Stepped Foundation Datum + Site Mandate Board Panel */
    const datumOuter = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.18, 9.8), podiumMat);
    datumOuter.position.set(0, 0.09, -54);
    const datumInner = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.32, 7.2), concreteMat);
    datumInner.position.set(0, 0.16, -54);
    const datumFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10.2, 0.28, 10.2)), lineEdgeMat);
    datumFrame.position.set(0, 0.2, -54);
    wing.add(datumOuter, datumInner, datumFrame);
    [[-4.6, -58.6], [4.6, -58.6], [-4.6, -49.4], [4.6, -49.4]].forEach(([px, pz]) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.5), stoneMat);
      pier.position.set(px, 0.3, pz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.85, 0.22), lineAccentMat);
      cap.position.set(px, 0.8, pz);
      wing.add(pier, cap);
    });
    /* Stop 0 (Day 1) Site Mandate Panel on stanchions */
    addStagePanel({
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
        maxAniso,
      }),
      lx: 0, ly: 2.85, lz: -54, w: 5.4, h: 3.05, rotX: -0.14, stanchions: true,
    });

    /* ==================== ZONE 2 (z = -96): PHOTO-DERIVED STRUCTURAL STAGE ==================== */
    if (id === 'arqa') {
      /* ARQA I Business Park (from arqa-ext2.webp): 3-tower rising skeleton (diagrid center + outer towers) + curved sky-bridge steelwork + crane */
      addStructuralFrame(wing, { x: -7.6, z: -96, w: 5.2, d: 5.2, colsX: 3, colsZ: 3, floors: 6, floorH: 2.7, coreExtra: 3.4, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addStructuralFrame(wing, { x: 7.6, z: -96, w: 5.2, d: 5.2, colsX: 3, colsZ: 3, floors: 5, floorH: 2.7, coreExtra: 3.0, diagrid: true, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      /* High steel falsework linking towers cleanly above boulevard */
      const skyFalsework = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(15.2, 2.2, 3.6)), lineEdgeMat);
      skyFalsework.position.set(0, 15.2, -96);
      wing.add(skyFalsework);
      addTowerCrane(wing, { x: -12.2, z: -92, height: 22, jibLen: 14.0, rotY: -0.1, accentMat: lineAccentMat, edgeMat: softEdgeMat });
    } else if (id === 'bureau175') {
      /* Bureau 175 (from bureau-175-alshams.jpg & 15.jpg): Sweeping curved radial column-and-slab crescent + cylindrical colonnade + overhead bridge formwork */
      addCurvedStructuralArc(wing, { x: -6.8, z: -98, radius: 6.4, arcStart: -Math.PI * 0.38, arcLen: Math.PI * 0.78, floors: 5, floorH: 2.6, radialCols: 6, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addStructuralFrame(wing, { x: 7.4, z: -96, w: 5.6, d: 7.2, colsX: 3, colsZ: 3, floors: 5, floorH: 2.6, coreExtra: 2.0, roundCols: true, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      /* Elevated bridge beam steel truss connecting the two wings */
      const beamForm = new THREE.Mesh(new THREE.BoxGeometry(12.2, 1.1, 1.5), steelMat);
      beamForm.position.set(0.5, 11.8, -94);
      const beamRim = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12.6, 1.3, 1.8)), lineEdgeMat);
      beamRim.position.set(0.5, 11.8, -94);
      wing.add(beamForm, beamRim);
    } else if (id === 'bureau58') {
      /* Bureau 58 (from bureau-58-alshams.jpg & b.jpg): Low-rise 3-story sweeping curved crescent skeleton + central square core block */
      addCurvedStructuralArc(wing, { x: -6.6, z: -98, radius: 7.2, arcStart: -Math.PI * 0.42, arcLen: Math.PI * 0.84, floors: 3, floorH: 2.6, radialCols: 7, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addStructuralFrame(wing, { x: 7.2, z: -96, w: 6.4, d: 5.4, colsX: 4, colsZ: 2, floors: 3, floorH: 2.6, coreExtra: 2.8, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
    } else if (id === 'maestro') {
      /* Maestro Mall (from mastro-mall.webp): U-shaped 5-story courtyard slab skeleton + signature exposed top zig-zag V-truss bridge! */
      addStructuralFrame(wing, { x: -7.6, z: -96, w: 5.8, d: 8.6, colsX: 3, colsZ: 4, floors: 5, floorH: 2.4, coreExtra: 1.5, roundCols: true, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addStructuralFrame(wing, { x: 7.6, z: -96, w: 5.8, d: 8.6, colsX: 3, colsZ: 4, floors: 5, floorH: 2.4, coreExtra: 1.5, roundCols: true, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addVTrussBridge(wing, { y: 12.2, z: -96, span: 15.2, h: 2.4, depth: 2.6, mat: steelMat, accentMat: lineAccentMat });
    } else if (id === 'hospital') {
      /* Egyptian Union Hospital (from hospital.png): Clinical structural frame with bold projecting cantilevered upper transfer box + skybridge steelwork */
      addStructuralFrame(wing, { x: -7.2, z: -98, w: 6.2, d: 6.4, colsX: 3, colsZ: 3, floors: 4, floorH: 2.7, coreExtra: 1.8, cantileverZ: 3.2, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addStructuralFrame(wing, { x: 7.4, z: -96, w: 5.8, d: 7.2, colsX: 3, colsZ: 3, floors: 4, floorH: 2.7, coreExtra: 1.6, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      const sbTruss = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(11.6, 2.2, 2.8)), lineEdgeMat);
      sbTruss.position.set(0.2, 9.6, -96);
      wing.add(sbTruss);
    } else if (id === 'benisuef') {
      /* Beni Suef University (from beni-suef-uni.jpg): Long monumental 5-story academic frame with rhythmic full-height concrete buttress fin ribs */
      addStructuralFrame(wing, { x: -7.6, z: -96, w: 5.4, d: 11.2, colsX: 2, colsZ: 6, floors: 5, floorH: 2.3, coreExtra: 0, buttressFins: true, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addStructuralFrame(wing, { x: 7.6, z: -96, w: 5.4, d: 11.2, colsX: 2, colsZ: 6, floors: 5, floorH: 2.3, coreExtra: 0, buttressFins: true, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
    } else if (id === 'stoda') {
      /* STODA Complex (from stoda-ilcazar.jpg): Curved semicircular horseshoe commercial arcade skeleton + cylindrical rotunda dome steel rib cage */
      addCurvedStructuralArc(wing, { x: 0, z: -96, radius: 9.8, arcStart: Math.PI * 0.14, arcLen: Math.PI * 0.44, floors: 2, floorH: 2.6, radialCols: 6, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      addCurvedStructuralArc(wing, { x: 0, z: -96, radius: 9.8, arcStart: -Math.PI * 0.58, arcLen: Math.PI * 0.44, floors: 2, floorH: 2.6, radialCols: 6, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      /* Rotunda dome steel wireframe ribs at right lip of horseshoe */
      const domeFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.SphereGeometry(2.6, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2)), lineEdgeMat);
      domeFrame.position.set(8.6, 5.4, -88);
      const rotCyl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(2.6, 2.6, 5.2, 12)), softEdgeMat);
      rotCyl.position.set(8.6, 2.7, -88);
      wing.add(domeFrame, rotCyl);
    } else {
      /* The View Hurghada (the-view-hurghada-b.webp & nubian.jpg): Stepped cliffside stone retaining walls, arched terracotta residential RC skeleton, elevated pedestrian footbridge steel truss, and curved terraced pool excavation */
      [0, 1, 2].forEach((tier) => {
        const th = 1.6 + tier * 1.4;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(5.8 - tier * 0.6, th, 9.6), stoneMat);
        wall.position.set(-8.6 + tier * 0.4, th / 2, -96 - tier * 2.4);
        const wallEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.9 - tier * 0.6, th + 0.06, 9.68)), softEdgeMat);
        wallEdge.position.set(-8.6 + tier * 0.4, th / 2, -96 - tier * 2.4);
        wing.add(wall, wallEdge);
      });
      /* Right hillside 4-story terraced residential concrete frame */
      addStructuralFrame(wing, { x: 8.2, z: -96, w: 6.4, d: 8.6, colsX: 3, colsZ: 4, floors: 4, floorH: 2.4, coreExtra: 1.4, accentMat: lineAccentMat, edgeMat: lineEdgeMat });
      /* Elevated hillside pedestrian footbridge steel truss spanning above the slope */
      const pedDeck = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.38, 1.8), steelMat);
      pedDeck.position.set(0, 8.2, -96);
      const pedTruss = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12.2, 1.4, 1.9)), lineEdgeMat);
      pedTruss.position.set(0, 8.9, -96);
      wing.add(pedDeck, pedTruss);
      /* Excavated curved freeform pool shell on lower terrace */
      const poolShell = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.25, 28), concreteMat);
      poolShell.position.set(-1.2, 0.14, -95);
      const poolOutline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(4.7, 4.7, 0.35, 24)), lineEdgeMat);
      poolOutline.position.set(-1.2, 0.2, -95);
      wing.add(poolShell, poolOutline);
    }

    /* Stop 1 (Structure) Blueprint Panel centered cleanly between structural frames */
    addStagePanel({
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
        maxAniso,
      }),
      lx: 0, ly: 4.5, lz: -92, w: 6.2, h: 3.55,
    });

    /* ZONE 3 (z = -138): Sleek Architectural Framing Pylons + Clickable Project Photo Monolith */
    [-9.6, 9.6].forEach((px) => {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.2, 0.45), trimMat);
      pylon.position.set(px, 3.6, -138);
      const pylonCap = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.25, 0.55), lineAccentMat);
      pylonCap.position.set(px, 7.35, -138);
      wing.add(pylon, pylonCap);
    });

    const monoW = 8.4; const monoH = 4.9;
    const monoRoot = new THREE.Group();
    monoRoot.position.set(0, 6.2, -138);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(monoW + 0.38, monoH + 0.38, 0.34), monolithFrameMat);
    housing.userData.projectId = id;
    monoRoot.add(housing);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(monoW, monoH), new THREE.MeshBasicMaterial({ map: loadTex(p.image) }));
    screen.position.z = 0.19;
    screen.userData.projectId = id;
    monoRoot.add(screen);
    if (p.secondaryImage) {
      const altMat = new THREE.MeshBasicMaterial({ map: loadTex(p.secondaryImage), transparent: true, opacity: 0 });
      const altScreen = new THREE.Mesh(new THREE.PlaneGeometry(monoW, monoH), altMat);
      altScreen.position.z = 0.21;
      monoRoot.add(altScreen);
      altOverlayMats[id] = altMat;
    }
    const brackets = new THREE.LineSegments(createCornerBrackets(monoW + 0.8, monoH + 0.8, 0.72), lineEdgeMat);
    brackets.position.z = 0.45;
    monoRoot.add(brackets);
    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.18, -138, 0, 3.4, -138], 3));
    wing.add(new THREE.Line(tetherGeo, softEdgeMat));
    const monoRing = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.1, 40), lineAccentMat);
    monoRing.rotation.x = -Math.PI / 2;
    monoRing.position.set(0, 0.06, -138);
    wing.add(monoRing, monoRoot);

    const monoEntry = { id, root: monoRoot, baseZ: -138, hovered: false };
    monolithEntries.push(monoEntry);
    screen.userData.entry = monoEntry;
    housing.userData.entry = monoEntry;
    interactiveMeshes.push(screen, housing);

    /* ==================== ZONE 4 (z = -182): PHOTO-FAITHFUL COMPLETED LANDMARK ==================== */
    if (id === 'arqa') {
      /* ARQA I Business Park (arqa-ext2.webp & ext1.webp): Curved 2-level retail podium + sunken courtyard lagoon + 3 distinct blue-glass towers (center diagrid!) + curved rooftop sky-crown */
      const lagoon = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.18, 12.0), waterMat);
      lagoon.position.set(0, 0.09, -174);
      wing.add(lagoon);
      /* Sweeping white podium wings wrapping sunken plaza */
      [-12.5, 12.5].forEach((px) => {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(9.5, 4.6, 20.0), whiteCladMat);
        pod.position.set(px, 2.3, -180);
        const podGl = new THREE.Mesh(new THREE.BoxGeometry(9.7, 2.2, 18.0), glassMat);
        podGl.position.set(px, 2.1, -180);
        wing.add(pod, podGl);
      });
      /* Outer vertical-fin twin towers */
      [[-12.8, 42, -180], [12.8, 39, -180]].forEach(([tx, th, tz]) => {
        const shaft = new THREE.Mesh(new THREE.BoxGeometry(7.6, th, 7.6), glassMat);
        shaft.position.set(tx, 4.6 + th / 2, tz);
        wing.add(shaft);
        for (let fi = -3; fi <= 3; fi += 2) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, th + 0.4, 8.0), whiteCladMat);
          fin.position.set(tx + fi * 1.05, 4.6 + th / 2, tz);
          wing.add(fin);
        }
        const roofGreen = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.4, 7.2), parkMat);
        roofGreen.position.set(tx, 4.6 + th + 0.2, tz);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), beaconMat);
        dot.position.set(tx, 4.6 + th + 2.2, tz);
        wing.add(roofGreen, dot);
        beaconMeshes.push(dot);
      });
      /* Third center diamond-diagrid tower rising behind lagoon (matching arqa-ext2.webp) */
      const midTower = new THREE.Mesh(new THREE.BoxGeometry(9.2, 31, 6.2), glassMat);
      midTower.position.set(0, 15.5 + 10.5, -191);
      const dgPts = [];
      for (let y = 10.5; y < 41.5; y += 3.1) {
        const ym = y + 1.55;
        for (let x = -4.6; x < 4.5; x += 2.3) {
          dgPts.push(
            x, y, -187.85, x + 1.15, ym, -187.85,
            x + 1.15, ym, -187.85, x + 2.3, y, -187.85,
            x, y + 3.1, -187.85, x + 1.15, ym, -187.85,
            x + 1.15, ym, -187.85, x + 2.3, y + 3.1, -187.85
          );
        }
      }
      const dgGeo = new THREE.BufferGeometry();
      dgGeo.setAttribute('position', new THREE.Float32BufferAttribute(dgPts, 3));
      wing.add(midTower, new THREE.LineSegments(dgGeo, lineEdgeMat));
      /* Signature sweeping curved rooftop sky-bridge crown connecting all 3 towers */
      const skyBridge = new THREE.Mesh(new THREE.BoxGeometry(27.0, 5.2, 5.4), glassMat);
      skyBridge.position.set(0, 40.5, -180);
      const sbRimTop = new THREE.Mesh(new THREE.BoxGeometry(27.4, 0.4, 5.8), lineAccentMat);
      sbRimTop.position.set(0, 43.3, -180);
      const sbRimBot = new THREE.Mesh(new THREE.BoxGeometry(27.4, 0.45, 5.8), whiteCladMat);
      sbRimBot.position.set(0, 37.7, -180);
      wing.add(skyBridge, sbRimTop, sbRimBot);
      addPalmTree(wing, -6.8, -168, 0.9);
      addPalmTree(wing, 6.8, -168, 0.9);
    } else if (id === 'bureau175') {
      /* Bureau 175 (bureau-175-alshams.jpg, 15.jpg, 12.jpg): Sweeping curved white limestone & blue-glass wings, thick cylindrical ground columns, elevated white bridge beam, granite courtyard */
      const court = new THREE.Mesh(new THREE.BoxGeometry(28, 0.16, 26), podiumMat);
      court.position.set(0, 0.08, -182);
      wing.add(court);
      /* Left sweeping curved glass & white-limestone ribbon wing */
      const leftCurve = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 7.6, 15.5, 24, 1, false, -Math.PI * 0.48, Math.PI * 0.95), glassMat);
      leftCurve.position.set(-12.0, 8.2, -182);
      wing.add(leftCurve);
      [3.0, 6.2, 9.4, 12.6, 15.6].forEach((sy) => {
        const band = new THREE.Mesh(new THREE.CylinderGeometry(7.85, 7.85, 0.78, 24, 1, false, -Math.PI * 0.5, Math.PI * 0.98), whiteCladMat);
        band.position.set(-12.0, sy, -182);
        wing.add(band);
      });
      /* Thick cylindrical white entrance columns at ground floor (signature of bureau-175-alshams.jpg) */
      [-15.2, -11.5, -7.8].forEach((cx) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 4.0, 12), whiteCladMat);
        col.position.set(cx, 2.0, -173.8);
        wing.add(col);
      });
      /* Right taller curved wedge wing */
      const rightWing = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 6.8, 17.5, 22, 1, false, Math.PI * 0.52, Math.PI * 0.92), whiteCladMat);
      rightWing.position.set(11.8, 8.85, -182);
      const rightGl = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 7.0, 11.5, 18, 1, false, Math.PI * 0.7, Math.PI * 0.45), glassMat);
      rightGl.position.set(11.8, 9.6, -182);
      wing.add(rightWing, rightGl);
      /* Iconic elevated white limestone sky-beam spanning between the two wings */
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(16.2, 1.85, 2.0), whiteCladMat);
      bridge.position.set(0, 14.6, -176.5);
      const bridgeAccent = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.22, 2.15), lineAccentMat);
      bridgeAccent.position.set(0, 15.65, -176.5);
      wing.add(bridge, bridgeAccent);
      addPalmTree(wing, -6.5, -172, 0.85);
      addPalmTree(wing, 6.5, -172, 0.85);
    } else if (id === 'bureau58') {
      /* Bureau 58 (bureau-58-alshams.jpg & b.jpg): Sweeping 3-story curved grey-panel & dark-glass wing + taller central grey-paneled core + paved piazza + mushroom lamp poles */
      const piazza = new THREE.Mesh(new THREE.BoxGeometry(32, 0.16, 28), stoneMat);
      piazza.position.set(0, 0.08, -182);
      wing.add(piazza);
      /* Left sweeping 3-story curved corporate wing */
      const arcBody = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 8.6, 24, 1, false, -Math.PI * 0.46, Math.PI * 0.92), charcoalMat);
      arcBody.position.set(-12.6, 4.4, -182);
      wing.add(arcBody);
      [2.6, 5.4, 7.9].forEach((gy) => {
        const band = new THREE.Mesh(new THREE.CylinderGeometry(8.72, 8.72, 1.35, 24, 1, false, -Math.PI * 0.46, Math.PI * 0.92), glassMat);
        band.position.set(-12.6, gy, -182);
        wing.add(band);
      });
      const arcRoof = new THREE.Mesh(new THREE.CylinderGeometry(8.75, 8.75, 0.25, 24, 1, false, -Math.PI * 0.46, Math.PI * 0.92), lineAccentMat);
      arcRoof.position.set(-12.6, 8.85, -182);
      wing.add(arcRoof);
      /* Right rectilinear staggered-panel wing + taller square grey-panel entrance block (exact signature from bureau-58-alshams.jpg) */
      const coreBlock = new THREE.Mesh(new THREE.BoxGeometry(6.8, 11.4, 8.2), whiteCladMat);
      coreBlock.position.set(9.4, 5.8, -179);
      const rightWing = new THREE.Mesh(new THREE.BoxGeometry(7.2, 8.6, 18.0), charcoalMat);
      rightWing.position.set(13.8, 4.4, -184);
      const rightGl = new THREE.Mesh(new THREE.BoxGeometry(7.45, 5.4, 16.0), glassMat);
      rightGl.position.set(13.8, 4.6, -184);
      const rRim = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.24, 18.2), lineAccentMat);
      rRim.position.set(13.8, 8.82, -184);
      wing.add(coreBlock, rightWing, rightGl, rRim);
      /* Signature Bureau 58 tall mushroom-cap piazza light poles & circular planted bed */
      const planter = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.45, 20), stoneMat);
      planter.position.set(-3.2, 0.3, -177);
      wing.add(planter);
      [[-5.2, -173], [5.2, -173], [-5.2, -188], [5.2, -188]].forEach(([lx, lz]) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 5.2, 8), steelMat);
        pole.position.set(lx, 2.6, lz);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.14, 0.2, 14), whiteCladMat);
        cap.position.set(lx, 5.25, lz);
        const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 12), lineAccentMat);
        glow.position.set(lx, 5.12, lz);
        wing.add(pole, cap, glow);
      });
    } else if (id === 'maestro') {
      /* Maestro Mall (mastro-mall.webp): Rounded-corner 5-story panoramic glass & white-ribbon mall + iconic top white zig-zag V-truss bridge + angled solar panels! */
      [-11.8, 11.8].forEach((mx) => {
        for (let fl = 0; fl < 5; fl++) {
          const fy = 0.2 + fl * 2.55;
          const gl = new THREE.Mesh(new THREE.BoxGeometry(8.6, 2.05, 19.2), glassMat);
          gl.position.set(mx, fy + 1.05, -182);
          /* Rounded corner white undulating floor ribbon */
          const ribbon = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.42, 20.0), whiteCladMat);
          ribbon.position.set(mx, fy + 2.28, -182);
          wing.add(gl, ribbon);
        }
        /* Rows of angled blue rooftop solar panels (exact detail from mastro-mall.webp!) */
        for (let sz = -175; sz >= -189; sz -= 3.5) {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.12, 1.8), solarMat);
          panel.position.set(mx, 13.7, sz);
          panel.rotation.x = 0.28;
          wing.add(panel);
        }
      });
      /* Iconic exposed white zig-zag V-truss bridge spanning over the open central courtyard */
      addVTrussBridge(wing, { y: 12.9, z: -179, span: 16.4, h: 2.5, depth: 3.4, mat: whiteCladMat, accentMat: lineAccentMat });
      addPalmTree(wing, -5.6, -170, 0.9);
      addPalmTree(wing, 5.6, -170, 0.9);
    } else if (id === 'hospital') {
      /* Egyptian Union Hospital (hospital.png): Warm limestone wings + bold projecting cantilevered horizontal-louver ward box + glazed skybridge + linear reflecting pool + helipad */
      /* Linear reflecting pool down arrival court */
      const pool = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 18.0), waterMat);
      pool.position.set(0, 0.08, -178);
      const poolEdge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 18.6), whiteCladMat);
      poolEdge.position.set(0, 0.05, -178);
      wing.add(poolEdge, pool);
      /* Left wing with bold projecting cantilevered upper clinical box fitted with dense horizontal solar louvers */
      const lBase = new THREE.Mesh(new THREE.BoxGeometry(9.2, 5.6, 16.0), glassMat);
      lBase.position.set(-11.8, 2.9, -182);
      const lCant = new THREE.Mesh(new THREE.BoxGeometry(10.6, 6.4, 18.5), whiteCladMat);
      lCant.position.set(-11.2, 9.0, -180.5);
      wing.add(lBase, lCant);
      /* Horizontal architectural shading louvers across projecting box */
      for (let ly = 6.6; ly <= 11.4; ly += 0.72) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(11.1, 0.18, 14.2), trimMat);
        louver.position.set(-11.2, ly, -180.5);
        wing.add(louver);
      }
      const heli = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.8, 0.4, 28), new THREE.MeshBasicMaterial({ map: helipadTex }));
      heli.position.set(-11.2, 12.45, -180.5);
      wing.add(heli);
      /* Right glazed clinical wing */
      const rBody = new THREE.Mesh(new THREE.BoxGeometry(9.6, 12.0, 17.5), whiteCladMat);
      rBody.position.set(11.8, 6.1, -182);
      const rGl = new THREE.Mesh(new THREE.BoxGeometry(9.9, 8.6, 14.5), glassMat);
      rGl.position.set(11.8, 6.2, -182);
      const rRim = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.28, 17.8), lineAccentMat);
      rRim.position.set(11.8, 12.25, -182);
      wing.add(rBody, rGl, rRim);
      /* Glazed overhead clinical skybridge */
      const clinBridge = new THREE.Mesh(new THREE.BoxGeometry(14.0, 2.8, 4.4), glassMat);
      clinBridge.position.set(0.3, 10.6, -184);
      const cbTrim = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.24, 4.6), lineAccentMat);
      cbTrim.position.set(0.3, 12.15, -184);
      wing.add(clinBridge, cbTrim);
      addTree(wing, -5.2, -172, 0.85);
      addTree(wing, 5.2, -172, 0.85);
    } else if (id === 'benisuef') {
      /* Beni Suef University (beni-suef-uni.jpg): Monumental cream-limestone 5-story academic wings with rhythmic tapered vertical concrete buttress fins, central loggia balconies, tall lattice mast & lush green campus park */
      const lawn = new THREE.Mesh(new THREE.BoxGeometry(34, 0.14, 30), parkMat);
      lawn.position.set(0, 0.07, -182);
      wing.add(lawn);
      [-12.4, 12.4].forEach((ux) => {
        const body = new THREE.Mesh(new THREE.BoxGeometry(8.2, 13.8, 24.0), whiteCladMat);
        body.position.set(ux, 7.0, -182);
        const winGrid = new THREE.Mesh(new THREE.BoxGeometry(8.4, 10.4, 21.8), glassMat);
        winGrid.position.set(ux, 7.1, -182);
        wing.add(body, winGrid);
        /* Signature rhythmic full-height tapered vertical buttress pilasters (exact match to beni-suef-uni.jpg) */
        for (let iz = -10.8; iz <= 10.8; iz += 2.16) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(9.1, 13.9, 0.48), whiteCladMat);
          fin.position.set(ux, 7.0, -182 + iz);
          wing.add(fin);
        }
        /* Recessed loggia balcony ledges */
        [3.6, 6.2, 8.8, 11.4].forEach((by) => {
          const ledge = new THREE.Mesh(new THREE.BoxGeometry(9.35, 0.28, 7.4), concreteMat);
          ledge.position.set(ux, by, -182);
          wing.add(ledge);
        });
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.36, 24.4), lineAccentMat);
        cornice.position.set(ux, 14.1, -182);
        wing.add(cornice);
      });
      /* Signature tall slender lattice communications mast rising behind central campus roof (beni-suef-uni.jpg) */
      const mast = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.25, 0.95, 16, 4, 6)), lineEdgeMat);
      mast.position.set(12.4, 22.0, -184);
      wing.add(mast);
      [[-5.8, -172], [5.8, -172], [-4.5, -184], [4.5, -184], [-6.2, -193], [6.2, -193]].forEach(([tx, tz]) => addTree(wing, tx, tz, 1.1));
    } else if (id === 'stoda') {
      /* STODA Complex (stoda-ilcazar.jpg & stoda-wc.webp): Iconic giant semicircular white/grey commercial horseshoe ring + circular compass plaza + dark-domed corner glass rotunda + charcoal/grey 5-story apartment blocks */
      const park = new THREE.Mesh(new THREE.BoxGeometry(36, 0.12, 36), parkMat);
      park.position.set(0, 0.06, -182);
      const compassPlaza = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, 0.16, 36), whiteCladMat);
      compassPlaza.position.set(0, 0.1, -180);
      const compassRing = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.7, 36), lineAccentMat);
      compassRing.rotation.x = -Math.PI / 2;
      compassRing.position.set(0, 0.2, -180);
      wing.add(park, compassPlaza, compassRing);
      /* Smooth segmented semicircular 2-story commercial horseshoe ring (zero roof seam) */
      const segCount = 12;
      for (let s = 0; s < segCount; s++) {
        const a = -Math.PI * 0.72 + (s / (segCount - 1)) * (Math.PI * 1.44);
        /* Leave front central avenue open so camera glides smoothly into the circular compass plaza */
        if (Math.abs(a) < 0.34) continue;
        const sx = Math.sin(a) * 12.2;
        const sz = -180 + Math.cos(a) * 12.2;
        const bay = new THREE.Group();
        bay.position.set(sx, 0, sz);
        bay.rotation.y = a;
        const blk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.6, 3.0), whiteCladMat);
        blk.position.y = 2.3;
        const shopGl = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 3.15), glassMat);
        shopGl.position.y = 1.65;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.24, 3.2), lineAccentMat);
        cap.position.y = 4.72;
        bay.add(blk, shopGl, cap);
        wing.add(bay);
      }
      /* Exact corner glazed cylindrical rotunda with dark dome & flanking portal pillars (stoda-ilcazar.jpg) */
      const rotBase = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 4.8, 20), glassMat);
      rotBase.position.set(9.8, 2.5, -170.5);
      const rotDome = new THREE.Mesh(new THREE.SphereGeometry(3.0, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), charcoalMat);
      rotDome.position.set(9.8, 4.9, -170.5);
      const rotFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7.2, 6.2, 0.6)), lineEdgeMat);
      rotFrame.position.set(9.8, 3.2, -168.0);
      wing.add(rotBase, rotDome, rotFrame);
      /* Signature STODA dark-charcoal & light-grey 5-story recessed-balcony apartment blocks (stoda-wc.webp) */
      [[-16.2, -175], [16.2, -175], [-16.2, -191], [16.2, -191]].forEach(([rx, rz]) => {
        const blk = new THREE.Mesh(new THREE.BoxGeometry(8.4, 10.2, 11.4), charcoalMat);
        blk.position.set(rx, 5.2, rz);
        const lightBand = new THREE.Mesh(new THREE.BoxGeometry(8.65, 8.8, 4.4), whiteCladMat);
        lightBand.position.set(rx, 5.2, rz);
        const balc = new THREE.Mesh(new THREE.BoxGeometry(8.75, 7.6, 8.8), glassMat);
        balc.position.set(rx, 5.2, rz);
        const rim = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.22, 11.6), lineAccentMat);
        rim.position.set(rx, 10.42, rz);
        wing.add(blk, lightBand, balc, rim);
      });
    } else {
      /* The View Hurghada (the-view-hurghada-b.webp & the-view-hurghada-nubian.jpg): Stepped natural-stone cliffside retaining terraces, cascading curved turquoise pools, warm terracotta & rust-brown 4-story arched hillside residences, 2-story Nubian domed courtyard wing, and distant Red Sea */
      const sea = new THREE.Mesh(new THREE.BoxGeometry(40, 0.14, 14), waterMat);
      sea.position.set(0, 0.07, -198);
      const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(32, 0.28, 26), sandMat);
      upperDeck.position.set(0, 0.14, -178);
      /* Two cascading freeform turquoise swimming pools (matching the-view-hurghada-b.webp) */
      const poolUpper = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 0.3, 32), waterMat);
      poolUpper.scale.set(1.25, 1, 0.85);
      poolUpper.position.set(-1.5, 0.2, -172);
      const poolLower = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.3, 30), waterMat);
      poolLower.position.set(0.8, 0.2, -184);
      const lawnStrip = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.2, 18), parkMat);
      lawnStrip.position.set(-4.2, 0.16, -178);
      wing.add(sea, upperDeck, poolUpper, poolLower, lawnStrip);

      /* Stepped natural-stone cliff retaining walls descending on the left (signature of the-view-hurghada-b.webp!) */
      [0, 1, 2].forEach((tier) => {
        const retWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8 + tier * 1.1, 22 - tier * 3), stoneMat);
        retWall.position.set(-12.5 - tier * 2.2, (1.8 + tier * 1.1) / 2, -180);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.18, 22.2 - tier * 3), sandMat);
        cap.position.set(-12.5 - tier * 2.2, 1.8 + tier * 1.1 + 0.09, -180);
        wing.add(retWall, cap);
      });

      /* Left Nubian Village 2-story arched courtyard wing with small Nubian domes (matching the-view-hurghada-nubian.jpg!) */
      const nubian = new THREE.Group();
      nubian.position.set(-10.8, 0.2, -178);
      const nBody = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.4, 18.0), terracottaMat);
      nBody.position.y = 2.7;
      const nGl = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.6, 15.8), villaGlassMat);
      nGl.position.y = 2.6;
      nubian.add(nBody, nGl);
      for (let dz = -6.5; dz <= 6.5; dz += 4.3) {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), terracottaMat);
        dome.position.set(0, 5.4, dz);
        nubian.add(dome);
      }
      wing.add(nubian);

      /* Right signature terracotta-sandstone & deep rust-brown 4-story terraced hillside residences (exact match to the-view-hurghada-b.webp!) */
      [[-174, 11.5], [-186, 9.6]].forEach(([bz, bh]) => {
        const bldg = new THREE.Group();
        bldg.position.set(11.8, 0.2, bz);
        const body = new THREE.Mesh(new THREE.BoxGeometry(8.2, bh, 10.6), terracottaMat);
        body.position.y = bh / 2;
        bldg.add(body);
        /* Recessed rust-brown balcony boxes & timber pergola roofs */
        for (let fy = 2.4; fy < bh; fy += 2.6) {
          const balc = new THREE.Mesh(new THREE.BoxGeometry(8.8, 1.15, 8.8), rustMat);
          balc.position.y = fy;
          const gl = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.35, 7.6), villaGlassMat);
          gl.position.y = fy + 0.6;
          bldg.add(balc, gl);
        }
        const pergola = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.26, 11.0), timberMat);
        pergola.position.y = bh + 0.2;
        const accentRim = new THREE.Mesh(new THREE.BoxGeometry(8.7, 0.16, 11.1), lineAccentMat);
        accentRim.position.y = bh + 0.42;
        bldg.add(pergola, accentRim);
        wing.add(bldg);
      });

      /* Elevated pedestrian footbridge connecting upper hillside terrace cleanly above camera */
      const footBridge = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.55, 2.2), terracottaMat);
      footBridge.position.set(0.5, 9.8, -180);
      const fbRim = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.18, 2.35), lineAccentMat);
      fbRim.position.set(0.5, 10.2, -180);
      wing.add(footBridge, fbRim);

      [[-7.2, -172], [6.6, -172], [-7.2, -185], [6.6, -185]].forEach(([px, pz]) => addPalmTree(wing, px, pz, 0.95, 0.2));
    }

    const isTower = p.archetype === 'tower';
    /* Stop 3 (Finished) Showcase Panel — secondary verified photo when available, otherwise completed metrics plate */
    const finishedPanelTex = p.secondaryImage
      ? loadTex(p.secondaryImage)
      : createStagePanelTexture({
          eyebrow: `Line ${p.number} · Stage 04 · Finished`,
          title: p.stages.finishedSpec,
          subtitle: p.title,
          metrics: p.metrics,
          colorCss: p.colorCss,
          maxAniso,
        });
    addStagePanel({
      tex: finishedPanelTex,
      lx: isTower ? 3.2 : 0,
      ly: isTower ? 19.6 : 5.3,
      lz: isTower ? -170 : -175,
      w: 6.8,
      h: 3.9,
    });

    /* ZONE 5 (z = -218): 3D 50/50 Halved Before / After Comparison Monument */
    const cmpW = 10.4; const cmpH = 5.4; const halfW = cmpW / 2;
    const cmpRoot = new THREE.Group();
    cmpRoot.position.set(0, 6.4, -218);

    const cmpHousing = new THREE.Mesh(new THREE.BoxGeometry(cmpW + 0.45, cmpH + 0.45, 0.4), monolithFrameMat);
    cmpHousing.userData.projectId = id;
    cmpRoot.add(cmpHousing);

    const beforeTex = p.comparison.beforeImage
      ? loadTex(p.comparison.beforeImage)
      : createArchivePlateTexture(p.comparison.beforeBadge, p.comparison.beforeTitle, p.period, p.colorCss, maxAniso);
    const afterTex = p.comparison.afterImage
      ? loadTex(p.comparison.afterImage)
      : createArchivePlateTexture(p.comparison.afterBadge, p.comparison.afterTitle || 'Photo pending', p.location, p.colorCss, maxAniso);

    const leftPlane = new THREE.Mesh(new THREE.PlaneGeometry(halfW - 0.04, cmpH), new THREE.MeshBasicMaterial({ map: beforeTex }));
    leftPlane.position.set(-halfW / 2, 0, 0.22);
    leftPlane.userData.projectId = id;
    cmpRoot.add(leftPlane);

    const rightPlane = new THREE.Mesh(new THREE.PlaneGeometry(halfW - 0.04, cmpH), new THREE.MeshBasicMaterial({ map: afterTex }));
    rightPlane.position.set(halfW / 2, 0, 0.22);
    rightPlane.userData.projectId = id;
    cmpRoot.add(rightPlane);

    const seamBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, cmpH + 0.56, 0.52), lineAccentMat);
    seamBar.position.set(0, 0, 0.08);
    cmpRoot.add(seamBar);

    const cmpBrackets = new THREE.LineSegments(createCornerBrackets(cmpW + 0.9, cmpH + 0.9, 0.85), lineEdgeMat);
    cmpBrackets.position.z = 0.5;
    cmpRoot.add(cmpBrackets);
    wing.add(cmpRoot);

    const cmpEntry = { id, root: cmpRoot, baseZ: -218, hovered: false };
    monolithEntries.push(cmpEntry);
    leftPlane.userData.entry = cmpEntry;
    rightPlane.userData.entry = cmpEntry;
    cmpHousing.userData.entry = cmpEntry;
    interactiveMeshes.push(leftPlane, rightPlane, cmpHousing);

    /* Glowing Clickable Ribbon, Signpost, Camera & Look Splines */
    const signZ = idx % 2 === 0 ? -28 : -37;
    const hubLookBiasX = -Math.sin(rotY) * 6.5;

    const camPoints = [
      [0, 19.5, 58],
      wingToWorld(rotY, -1.8, 9.2, -66),
      wingToWorld(rotY, -2.2, 6.8, -116),
      wingToWorld(rotY, 4.8, isTower ? 25.0 : 14.5, -152),
      wingToWorld(rotY, -5.8, 6.8, -193),
    ];
    const lookPoints = [
      [hubLookBiasX, 5.6, -42],
      wingToWorld(rotY, 0.4, 6.8, -96),
      wingToWorld(rotY, 0, 6.2, -138),
      wingToWorld(rotY, 0, isTower ? 23.0 : 8.2, -182),
      wingToWorld(rotY, -6.0, 5.2, -218),
    ];
    const ribbonPoints = [
      [HUB.x, 0.16, HUB.z],
      wingToWorld(rotY, 0, 0.16, -28),
      wingToWorld(rotY, 0, 0.16, -96),
      wingToWorld(rotY, 0, 0.16, -160),
      wingToWorld(rotY, 0, 0.16, -216),
    ];

    const camCurve = new THREE.CatmullRomCurve3(camPoints.map((v) => new THREE.Vector3(...v)));
    const lookCurve = new THREE.CatmullRomCurve3(lookPoints.map((v) => new THREE.Vector3(...v)));
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints.map((v) => new THREE.Vector3(...v)));

    const coreMat = new THREE.MeshBasicMaterial({
      color: p.colorHex, transparent: true, opacity: id === state.pathId ? 0.98 : 0.62,
    });
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 84, 0.16, 8, false), coreMat));

    const haloMat = new THREE.MeshBasicMaterial({
      color: p.colorHex, transparent: true, opacity: id === state.pathId ? 0.34 : 0.12,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 64, 0.42, 8, false), haloMat));

    const hitMesh = new THREE.Mesh(
      new THREE.TubeGeometry(ribbonCurve, 40, 1.65, 6, false),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hitMesh.userData.lineId = id;
    scene.add(hitMesh);
    lineInteractables.push(hitMesh);

    const signMat = new THREE.SpriteMaterial({
      map: createSignpostTexture(p.number, p.signLabel, p.colorCss, maxAniso),
      transparent: true, depthWrite: false, fog: false,
    });
    const signpost = new THREE.Sprite(signMat);
    signpost.position.set(...wingToWorld(rotY, 0, 4.7, signZ));
    signpost.scale.set(7.6, 1.98, 1);
    signpost.userData.lineId = id;
    scene.add(signpost);
    lineInteractables.push(signpost);

    const pulses = [0.1, 0.6].map((phase) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: pulseGlowTex, color: p.colorHex, transparent: true, opacity: 0.9,
          depthWrite: false, blending: THREE.AdditiveBlending,
        })
      );
      sprite.scale.set(2.2, 2.2, 1);
      scene.add(sprite);
      return { sprite, phase };
    });

    routeObjects[id] = {
      camCurve, lookCurve, ribbonCurve, coreMat, haloMat, signpost, pulses, hovered: false,
    };
  });

  /* ==================== DENSE 3-LAYER LEGACY DESIGN-6 METROPOLITAN SKYLINE ==================== */
  /* Preserves the original multi-tier skyscrapers, octagonal towers, finned towers, twin bridges & 4-tier hero towers packed densely into a 3-ring metropolitan horizon behind all 8 project lines */
  const skylineGroup = new THREE.Group();
  scene.add(skylineGroup);
  const skylineAccentCache = new Map();
  function getSkylineAccentMat(hex) {
    if (!skylineAccentCache.has(hex)) {
      skylineAccentCache.set(hex, new THREE.MeshBasicMaterial({ color: hex }));
    }
    return skylineAccentCache.get(hex);
  }

  function addLegacySkyscraper({ x, z, w, d, h, type = 'setback', accentHex = 0xd9b878, rotY = 0 }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const localAccent = getSkylineAccentMat(accentHex);
    const podH = Math.min(5.2, h * 0.13);
    const pod = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, podH, d + 1.4), podiumMat);
    pod.position.y = podH / 2;
    const podCap = new THREE.Mesh(new THREE.BoxGeometry(w + 1.7, 0.34, d + 1.7), trimMat);
    podCap.position.y = podH + 0.17;
    g.add(pod, podCap);
    let topY = podH + 0.34;

    if (type === 'octagonal') {
      const r = Math.min(w, d) * 0.56;
      const sH = h * 0.72;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.94, r, sH, 8), glassMat);
      shaft.position.y = topY + sH / 2;
      const uH = h * 0.14;
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.64, r * 0.82, uH, 8), glassMat);
      upper.position.y = topY + sH + uH / 2;
      topY += sH + uH;
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.42, 8), localAccent);
      crown.position.y = topY + 0.21;
      g.add(shaft, upper, crown);
    } else if (type === 'fins') {
      const sH = h * 0.84;
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(w, sH, d), glassMat);
      shaft.position.y = topY + sH / 2;
      g.add(shaft);
      for (let i = 0; i < 4; i++) {
        const fx = -w / 2 + 0.6 + (i / 3) * (w - 1.2);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.28, sH + 1.0, d + 0.7), trimMat);
        fin.position.set(fx, topY + sH / 2 + 0.5, 0);
        g.add(fin);
      }
      topY += sH + 1.0;
    } else if (type === 'twins') {
      const tW = w * 0.45;
      const h1 = h * 0.88;
      const h2 = h * 0.78;
      const off = w * 0.42;
      [-1, 1].forEach((side, i) => {
        const th = i === 0 ? h1 : h2;
        const t = new THREE.Mesh(new THREE.BoxGeometry(tW, th, d * 0.9), glassMat);
        t.position.set(side * off, topY + th / 2, 0);
        g.add(t);
      });
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(off * 2.0, 2.4, d * 0.5), glassMat);
      bridge.position.set(0, topY + h2 * 0.68, 0);
      g.add(bridge);
      topY += h1 + 0.8;
    } else if (type === 'hero') {
      [[w, h * 0.32, d], [w * 0.8, h * 0.28, d * 0.8], [w * 0.6, h * 0.24, d * 0.6], [w * 0.42, h * 0.16, d * 0.42]].forEach(([tw, th, td], idx) => {
        const tier = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), idx === 3 ? trimMat : glassMat);
        tier.position.y = topY + th / 2;
        const collar = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.45, 0.52, td + 0.45), idx % 2 === 0 ? trimMat : localAccent);
        collar.position.y = topY + th;
        g.add(tier, collar);
        topY += th;
      });
    } else {
      const t1H = h * 0.56;
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(w, t1H, d), glassMat);
      t1.position.y = topY + t1H / 2;
      topY += t1H;
      const t2H = h * 0.24;
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, t2H, d * 0.78), glassMat);
      t2.position.y = topY + t2H / 2;
      topY += t2H;
      const t3H = h * 0.14;
      const t3 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.54, t3H, d * 0.54), trimMat);
      t3.position.y = topY + t3H / 2;
      topY += t3H;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.36, d * 0.56), localAccent);
      crown.position.y = topY;
      g.add(t1, t2, t3, crown);
    }

    if (h >= 54) {
      const sH = 10 + (h - 54) * 0.32;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.32, sH, 8), trimMat);
      spire.position.y = topY + sH / 2;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), beaconMat);
      dot.position.y = topY + sH + 0.25;
      g.add(spire, dot);
      beaconMeshes.push(dot);
    }
    skylineGroup.add(g);
  }

  /* Deterministic dense 3-ring metropolitan skyline sweeping -96° .. +96° behind all 8 lines */
  const skylinePalette = [0xd9b878, 0xe5a96d, 0x58c4f6, 0x76a8ff, 0xb79cff, 0xe096d4, 0x5fd4a0, 0x45d3c2];
  const skylineTypes = ['setback', 'fins', 'octagonal', 'twins', 'hero'];

  /* Layer 1: Inner Urban Streetwall (R = 262..294, every ~4.8°) */
  for (let i = 0, deg = -92; deg <= 92; deg += 4.8, i++) {
    const r = 264 + ((i * 19) % 30);
    const h = 28 + ((i * 17 + 7) % 32);
    const w = 10 + ((i * 7) % 5);
    const d = 10 + ((i * 5) % 5);
    const type = skylineTypes[i % 4];
    const hex = skylinePalette[i % skylinePalette.length];
    const rad = THREE.MathUtils.degToRad(deg);
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addLegacySkyscraper({ x: wx, z: wz, w, d, h, type, accentHex: hex, rotY: rad });
  }

  /* Layer 2: Main Skyline Crest (R = 308..354, every ~5.6°) */
  for (let i = 0, deg = -96; deg <= 96; deg += 5.6, i++) {
    const r = 310 + ((i * 23) % 44);
    const h = 50 + ((i * 29 + 11) % 42);
    const w = 13 + ((i * 3) % 5);
    const d = 12 + ((i * 5) % 5);
    const type = skylineTypes[(i * 2 + 1) % skylineTypes.length];
    const hex = skylinePalette[(i + 2) % skylinePalette.length];
    const rad = THREE.MathUtils.degToRad(deg);
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addLegacySkyscraper({ x: wx, z: wz, w, d, h, type, accentHex: hex, rotY: rad });
  }

  /* Layer 3: Far Horizon Mega-Tower Ring (R = 376..430, every ~8.5°) */
  for (let i = 0, deg = -90; deg <= 90; deg += 8.5, i++) {
    const r = 378 + ((i * 31) % 52);
    const h = 68 + ((i * 37 + 13) % 46);
    const w = 15 + ((i * 4) % 6);
    const d = 15 + ((i * 3) % 5);
    const type = i % 3 === 0 ? 'hero' : i % 3 === 1 ? 'octagonal' : 'twins';
    const hex = skylinePalette[(i + 4) % skylinePalette.length];
    const rad = THREE.MathUtils.degToRad(deg);
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addLegacySkyscraper({ x: wx, z: wz, w, d, h, type, accentHex: hex, rotY: rad });
  }

  /* Subtle Floating Light Motes */
  const moteCount = 100;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 260;
    motePos[i * 3 + 1] = 2 + Math.random() * 44;
    motePos[i * 3 + 2] = 20 - Math.random() * 210;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({ color: activeAccentColor.clone(), size: 0.22, transparent: true, opacity: 0.34 });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  let smoothScrollT = state.targetScrollT;
  let pointerX = 0; let pointerY = 0;
  let smoothPX = 0; let smoothPY = 0;
  let dragOrbitYaw = 0; let smoothDragYaw = 0;
  let introOffsetZ = REDUCED_MOTION ? 0 : 7.5;
  let lastUseDayMap = null;

  const camPos = new THREE.Vector3(0, 19.5, 58);
  const lookPos = new THREE.Vector3(0, 5.6, -42);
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
    camera.fov = aspect < 0.72 ? 68 : aspect < 1.0 ? 58 : 46;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  updateAdaptiveFov();
  window.addEventListener('resize', updateAdaptiveFov);

  /* Pointer Parallax + Raycast */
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

  switchPath3D = (pathId) => {
    if (PROJECTS[pathId]) activeAccentColor.setHex(PROJECTS[pathId].colorHex);
  };

  applyPolarity3D = (polarity) => {
    floorMat.map = gridTex[polarity] || gridTex.night;
    floorMat.needsUpdate = true;
  };

  let lastNow = performance.now();
  function render(now) {
    requestAnimationFrame(render);
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;

    const dampCam = REDUCED_MOTION ? 1 : 1 - Math.exp(-6.5 * dt);
    const dampSky = REDUCED_MOTION ? 1 : 1 - Math.exp(-4.5 * dt);

    introOffsetZ *= REDUCED_MOTION ? 0 : Math.exp(-2.6 * dt);
    if (!isDragging) dragOrbitYaw *= Math.exp(-2.2 * dt);

    smoothScrollT += (state.targetScrollT - smoothScrollT) * dampCam;
    smoothPX += (pointerX - smoothPX) * dampCam;
    smoothPY += (pointerY - smoothPY) * dampCam;
    smoothDragYaw += (dragOrbitYaw - smoothDragYaw) * dampCam;

    const route = routeObjects[state.pathId];
    route.camCurve.getPoint(smoothScrollT, desiredCam);
    route.lookCurve.getPoint(smoothScrollT, desiredLook);

    const driftX = REDUCED_MOTION ? 0 : Math.sin(now * 0.00042) * 0.22;
    const driftY = REDUCED_MOTION ? 0 : Math.cos(now * 0.00032) * 0.12;
    desiredCam.x += smoothPX * 1.2 + smoothDragYaw + driftX;
    desiredCam.y -= smoothPY * 0.4 - driftY;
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

    targetPodiumCol.setHex(sky.wireOnly ? 0x0d2847 : sky.useDayMap ? 0xdad6ce : 0x333c4d);
    targetTrimCol.setHex(sky.wireOnly ? 0x1f5587 : sky.useDayMap ? 0xe6e8eb : 0x5c6a80);
    targetStoneCol.setHex(sky.wireOnly ? 0x103159 : sky.useDayMap ? 0xe8e4dc : 0x4b5668);
    targetFrameCol.setHex(sky.wireOnly ? 0x113054 : sky.useDayMap ? 0xc5cdd6 : 0x2d3544);

    podiumMat.color.lerp(targetPodiumCol, dampSky);
    trimMat.color.lerp(targetTrimCol, dampSky);
    stoneMat.color.lerp(targetStoneCol, dampSky);
    concreteMat.color.lerp(targetTrimCol, dampSky);
    monolithFrameMat.color.lerp(targetFrameCol, dampSky);

    glassMat.emissiveIntensity += (sky.emissive - glassMat.emissiveIntensity) * dampSky;
    villaGlassMat.emissiveIntensity += ((sky.useDayMap ? 0.12 : 0.72) - villaGlassMat.emissiveIntensity) * dampSky;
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
    bEdgeMat.color.lerp(currentAccent, dampSky);
    bEdgeMat.opacity += ((sky.wireOnly ? 0.55 : 0.14) - bEdgeMat.opacity) * dampSky;
    moteMat.color.lerp(currentAccent, dampSky);
    beaconMeshes.forEach((b) => { b.visible = !sky.wireOnly; });

    const pulseTime = now * 0.00013;
    Object.entries(routeObjects).forEach(([id, obj]) => {
      const isActive = id === state.pathId;
      const targetCoreOp = isActive ? 1.0 : obj.hovered ? 0.9 : 0.58;
      const targetHaloOp = isActive ? 0.36 : obj.hovered ? 0.26 : 0.12;
      obj.coreMat.opacity += (targetCoreOp - obj.coreMat.opacity) * dampCam;
      obj.haloMat.opacity += (targetHaloOp - obj.haloMat.opacity) * dampCam;

      const sFactor = isActive ? 1.12 : obj.hovered ? 1.08 : 0.94;
      signTargetScale.set(7.6 * sFactor, 1.98 * sFactor, 1);
      obj.signpost.scale.lerp(signTargetScale, dampCam);
      obj.signpost.material.opacity += ((isActive || obj.hovered ? 1.0 : 0.8) - obj.signpost.material.opacity) * dampCam;

      obj.pulses.forEach((pItem) => {
        const u = REDUCED_MOTION ? pItem.phase : (pItem.phase + pulseTime) % 1;
        obj.ribbonCurve.getPointAt(u, pulsePos);
        pItem.sprite.position.set(pulsePos.x, pulsePos.y + 0.35, pulsePos.z);
        const s = isActive ? 2.5 : 1.55;
        pItem.sprite.scale.set(s, s, 1);
        pItem.sprite.material.opacity = isActive ? 0.96 : 0.55;
      });
    });

    /* Alternate photo crossfade on Zone 3 monolith when toggled on Stop 2 */
    Object.entries(altOverlayMats).forEach(([id, mat]) => {
      const target = id === state.pathId && state.activeStop === 2 && state.altView ? 1 : 0;
      mat.opacity += (target - mat.opacity) * dampCam;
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

    renderer.render(scene, camera);
  }

  requestAnimationFrame(render);
  readScrollT();
}

/* ---------- Boot ---------- */
document.documentElement.setAttribute('data-line', state.pathId);
renderStopHud(true);
readScrollT();
initSpatialWorld();
