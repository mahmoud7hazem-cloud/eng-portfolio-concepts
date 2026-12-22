/* Design 2: Blueprint & Elevation — Interactive Drafting Studio Controls */

(function () {
  'use strict';

  const PROJECTS = {
    meridian: {
      id: 'meridian',
      title: 'Meridian Horizon Tower',
      sector: 'Skyscrapers / Commercial High-Rise · Representative Entry',
      mapSector: 'High-Rise Commercial Tower',
      image: '../assets/skyscraper.png',
      alt: 'Meridian Horizon Tower contemporary glass and concrete high-rise exterior',
      datumTag: '+168.0 M · HIGH-RISE',
      heightValue: '168 m (42 Floors)',
      heightLabel: '168.0 M',
      datumY: 62,
      scale: '88,000 m² GFA',
      mapScale: '42 Floors · 88,000 m²',
      system: 'RC Core + PT Slabs',
      constraint: 'Wind & Seismic Lateral Drift',
      summary:
        'Forty-two-story flagship tower engineered around a stiffened reinforced concrete central core and post-tensioned flat-slab floor plates to maximize column-free commercial floor efficiency while controlling lateral drift.',
      loadPath:
        'Gravity loads transfer from 250 mm post-tensioned slabs through perimeter composite columns and core walls into deep piled raft foundations. Coupled outrigger trusses at mechanical levels reduce peak wind acceleration and limit inter-story drift ratios below code thresholds.',
      pinCode: 'PIN P-01 · CBD SECTOR',
      coords: '30.0620° N  |  31.2398° E  |  ZONE D2',
      coordsShort: '30.0620° N, 31.2398° E',
      scope:
        'Directed structural optimization, curtain-wall coordination, wind-tunnel verification, and executive contractor governance from schematic design through topping out.'
    },
    alnoor: {
      id: 'alnoor',
      title: 'Al-Noor Regional Medical City',
      sector: 'Tertiary Hospitals / Healthcare · Representative Entry',
      mapSector: 'Tertiary Regional Hospital',
      image: '../assets/hospital.png',
      alt: 'Al-Noor Regional Medical City sunlit limestone and glass hospital exterior',
      datumTag: '+54.0 M · HOSPITAL',
      heightValue: '54 m (350 Beds)',
      heightLabel: '54.0 M',
      datumY: 271,
      scale: '62,000 m² Clinical Complex',
      mapScale: '350 Beds · 62,000 m²',
      system: 'RC Frame + Isolated Service Floor',
      constraint: 'Negative-Pressure HVAC & Life Safety',
      summary:
        'Tertiary 350-bed regional hospital designed around strict clinical zoning, clean/dirty vertical separation, pressurized surgical suites, and dedicated interstitial MEP service decks enabling maintenance without shutting down patient care.',
      loadPath:
        'Long-span reinforced concrete beams clear diagnostic and emergency podium zones without intrusive columns. Twin bed-tower wings tie into a continuous base diaphragm engineered for immediate-occupancy seismic performance and helipad point loads.',
      pinCode: 'PIN P-02 · MEDICAL CORRIDOR',
      coords: '30.0564° N  |  31.2682° E  |  ZONE E2',
      coordsShort: '30.0564° N, 31.2682° E',
      scope:
        'Led multidisciplinary integration of architecture, structural frame, medical gas distribution, negative-pressure HVAC zoning, fire/life-safety egress, and commissioning protocols.'
    },
    apex: {
      id: 'apex',
      title: 'Apex Specialized Diagnostics & Surgical Center',
      sector: 'Medical Centers / Specialized Care · Representative Entry',
      mapSector: 'Specialized Diagnostics Center',
      image: '../assets/medcenter.png',
      alt: 'Apex Specialized Diagnostics and Surgical Center cantilevered canopy and stone facade',
      datumTag: '+32.0 M · MED CENTER',
      heightValue: '32 m (6 Levels)',
      heightLabel: '32.0 M',
      datumY: 311,
      scale: '18,500 m² GFA',
      mapScale: '18,500 m² · Day-Surgery',
      system: 'Long-Span RC + Steel Canopy',
      constraint: 'Vibration Isolation & Zero-Downtime Power',
      summary:
        'Precision outpatient surgical and imaging hub anchored by a cantilevered arrival canopy, high-shielding radiology suites, and N+1 backup power redundancy ensuring uninterrupted diagnostic and operative continuity.',
      loadPath:
        'Sensitivity-critical MRI and CT bays rest on structurally decoupled reinforced mat plinths isolated from main building frames via elastomeric bearings, eliminating footfall and traffic-induced micro-vibrations.',
      pinCode: 'PIN P-03 · MEDICAL CORRIDOR',
      coords: '30.0398° N  |  31.2740° E  |  ZONE E4',
      coordsShort: '30.0398° N, 31.2740° E',
      scope:
        'Oversaw vibration-isolated foundation engineering, radiation shielding details, dual-feed electrical redundancy, and fast-track handover of sterile operating theaters.'
    },
    palmcrest: {
      id: 'palmcrest',
      title: 'Palm Crest Masterplanned Compound',
      sector: 'Residential Compounds / Urban Delivery · Representative Entry',
      mapSector: 'Masterplanned Residential Compound',
      image: '../assets/compound.png',
      alt: 'Palm Crest Masterplanned Compound aerial view of villas, boulevards, and landscaped park',
      datumTag: '140 ACRES · LOW-RISE',
      heightValue: '14 m Typ. (G+2 Villas)',
      heightLabel: '140 AC',
      datumY: 344,
      scale: '140 Acres · 620 Residences',
      mapScale: '140 Acres · 620 Villas',
      system: 'Masterplanned Civil & Villa Frames',
      constraint: 'Phased Utilities & Road Delivery',
      summary:
        'Integrated residential community uniting 620 villas and low-rise residences with arterial boulevards, stormwater drainage networks, potable water loops, district cabling, and a central landscaped spine.',
      loadPath:
        'Engineered standardized modular villa foundations suited to variable site soil strata, paired with gravity-fed underground utility corridors graded along natural site contours for efficient long-term maintenance.',
      pinCode: 'PIN P-04 · RESIDENTIAL DISTRICT',
      coords: '30.0485° N  |  31.3095° E  |  ZONE G3',
      coordsShort: '30.0485° N, 31.3095° E',
      scope:
        'Directed civil masterplanning, grading and stormwater strategy, utility corridor sequencing, and phased multi-package villa construction across 620 residential units.'
    }
  };

  const DISCIPLINES = {
    structural: {
      code: 'DISC-ST-01',
      title: 'Civil & Structural Engineering',
      description:
        'High-rise lateral stability, deep geotechnical foundations, post-tensioned slab engineering, and vibration-isolated concrete mats engineered for sensitive hospital imaging suites and seismic resilience.',
      deliverables: [
        'Lateral wind and seismic performance modeling for high-rise cores',
        'Piled raft foundation verification and settlement monitoring plans',
        'Vibration-isolated plinths for MRI, CT, and surgical suites',
        'Independent third-party design audits and structural value engineering'
      ],
      codes: 'ACI 318 · ASCE 7 · Eurocode 2'
    },
    architecture: {
      code: 'DISC-AR-02',
      title: 'Architectural Design & Coordination',
      description:
        'Translating functional program briefs into buildable envelopes, efficient floor plates, clinical separation layouts, and facade assemblies reconciled directly with structural and MEP grids.',
      deliverables: [
        'Core-to-envelope efficiency audits and floor-plate optimization',
        'Clinical flow diagrams balancing infection control and patient clarity',
        'Curtain-wall thermal, acoustic, and wind-load detail coordination',
        'Masterplan parcel zoning, setbacks, and pedestrian boulevard integration'
      ],
      codes: 'IBC · NFPA 101 · FGI Guidelines'
    },
    mep: {
      code: 'DISC-ME-03',
      title: 'Clinical MEP & Life-Safety Systems',
      description:
        'Mission-critical mechanical, electrical, plumbing, and medical gas architectures engineered for healthcare uptime, negative-pressure isolation zones, and high-rise vertical distribution.',
      deliverables: [
        'Negative- and positive-pressure HVAC cascades for clinical zones',
        'N+1 backup generator, UPS, and zero-downtime transfer switches',
        'Medical gas piping redundancy and central plant capacity modeling',
        'Integrated smoke control, sprinkler zoning, and fire-alarm testing'
      ],
      codes: 'ASHRAE 170 · NFPA 99 · IEEE'
    },
    program: {
      code: 'DISC-PM-04',
      title: 'Multidisciplinary Program Direction',
      description:
        'Executive leadership aligning developers, consultants, regulatory authorities, and main contractors around disciplined schedules, risk registers, and verified construction tolerances.',
      deliverables: [
        'Cross-discipline clash resolution governance before site mobilization',
        'Phased tender packaging and contractor technical pre-qualification',
        'Executive progress reporting across cost, quality, and critical path',
        'Substantial completion walkthroughs and snag-free handover governance'
      ],
      codes: 'ISO 9001 · PMBOK · FIDIC'
    }
  };

  const PHASES = {
    '1': {
      badge: 'GATE 1 OF 4 ACTIVE',
      title: 'Phase 01 — Concept & Feasibility',
      text:
        'Geotechnical desk reviews, massing studies, vertical core ratio benchmarks, clinical/residential adjacency planning, and regulatory setback verification prior to capital commitment.',
      holdPoint: 'Concept Scheme & Budget Freeze',
      output: 'Feasibility Report & Basis of Design'
    },
    '2': {
      badge: 'GATE 2 OF 4 ACTIVE',
      title: 'Phase 02 — Structural & MEP Design',
      text:
        'Full finite-element lateral modeling, post-tensioned slab detailing, HVAC pressure-zone schedules, civil utility profiles, and federated clash-detection sign-offs across all disciplines.',
      holdPoint: 'Issued-for-Construction (IFC) Sign-off',
      output: 'Stamped Drawings & Technical Specs'
    },
    '3': {
      badge: 'GATE 3 OF 4 ACTIVE',
      title: 'Phase 03 — Construction Execution',
      text:
        'On-site QA/QC supervision across concrete core lifts, rebar inspections, MEP shaft coordination, crane logistics, and schedule recovery checkpoints aligned with safety and life-safety compliance.',
      holdPoint: 'Core Sign-off & Mockup Approval',
      output: 'RFI / Submittal & QA Logs'
    },
    '4': {
      badge: 'GATE 4 OF 4 ACTIVE',
      title: 'Phase 04 — Commissioning & Handover',
      text:
        'Integrated systems testing across emergency power transfer, pressure-differential balancing, fire-life-safety cause-and-effect matrices, as-built record drawings, and operator training.',
      holdPoint: 'Occupancy & Authority Clearance',
      output: 'O&M Manuals & As-Built Archive'
    }
  };

  function selectComparatorProject(key) {
    const project = PROJECTS[key];
    if (!project) return;

    document.querySelectorAll('.comp-building').forEach((node) => {
      const active = node.dataset.project === key;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('.comp-tab').forEach((btn) => {
      const active = btn.dataset.project === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const line = document.getElementById('active-elevation-line');
    const pill = document.getElementById('active-elevation-pill');
    const label = document.getElementById('active-elevation-label');
    const readout = document.getElementById('active-datum-readout');

    if (line && pill && label) {
      line.setAttribute('y1', String(project.datumY));
      line.setAttribute('y2', String(project.datumY));
      const pillY = Math.max(24, project.datumY - 14);
      pill.setAttribute('y', String(pillY));
      label.setAttribute('y', String(pillY + 15));
      label.textContent = project.heightLabel;
    }

    if (readout) {
      readout.textContent = `ACTIVE: ${project.datumTag.split('·')[0].trim()}`;
    }

    const img = document.getElementById('comp-img');
    if (img) {
      img.src = project.image;
      img.alt = project.alt;
    }

    setText('comp-datum-tag', project.datumTag);
    setText('comp-title', project.title);
    setText('comp-sector', project.sector);
    setText('comp-summary', project.summary);
    setText('comp-metric-height', project.heightValue);
    setText('comp-metric-scale', project.scale);
    setText('comp-metric-system', project.system);
    setText('comp-metric-constraint', project.constraint);
    setText('comp-load-path', project.loadPath);
  }

  function selectMapProject(key) {
    const project = PROJECTS[key];
    if (!project) return;

    document.querySelectorAll('.map-pin').forEach((pin) => {
      const active = pin.dataset.project === key;
      pin.classList.toggle('is-active', active);
      pin.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('.pin-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.project === key);
    });

    const img = document.getElementById('map-img');
    if (img) {
      img.src = project.image;
      img.alt = `${project.title} project photograph`;
    }

    setText('map-live-coords', project.coordsShort);
    setText('map-pin-code', project.pinCode);
    setText('map-title', project.title);
    setText('map-coords', project.coords);
    setText('map-sector', project.mapSector);
    setText('map-scale', project.mapScale);
    setText('map-scope', project.scope);
  }

  function selectDiscipline(key) {
    const disc = DISCIPLINES[key];
    if (!disc) return;

    document.querySelectorAll('.disc-tab').forEach((btn) => {
      const active = btn.dataset.discipline === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    setText('disc-code-tag', disc.code);
    setText('disc-title', disc.title);
    setText('disc-description', disc.description);
    setText('disc-codes', disc.codes);

    const list = document.getElementById('disc-deliverables');
    if (list) {
      list.innerHTML = '';
      disc.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      });
    }
  }

  function selectPhase(key) {
    const phase = PHASES[key];
    if (!phase) return;

    document.querySelectorAll('.phase-step').forEach((btn) => {
      const active = btn.dataset.phase === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    setText('active-phase-badge', phase.badge);
    setText('phase-detail-title', phase.title);
    setText('phase-detail-text', phase.text);
    setText('phase-hold-point', phase.holdPoint);
    setText('phase-output', phase.output);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function bindSvgActivate(selector, handler) {
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('click', () => handler(el.dataset.project));
      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handler(el.dataset.project);
        }
      });
    });
  }

  bindSvgActivate('.comp-building', selectComparatorProject);
  document.querySelectorAll('.comp-tab').forEach((btn) => {
    btn.addEventListener('click', () => selectComparatorProject(btn.dataset.project));
  });

  bindSvgActivate('.map-pin', selectMapProject);
  document.querySelectorAll('.pin-chip').forEach((chip) => {
    chip.addEventListener('click', () => selectMapProject(chip.dataset.project));
  });

  document.querySelectorAll('.disc-tab').forEach((btn) => {
    btn.addEventListener('click', () => selectDiscipline(btn.dataset.discipline));
  });

  document.querySelectorAll('.phase-step').forEach((btn) => {
    btn.addEventListener('click', () => selectPhase(btn.dataset.phase));
  });

  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  const creatorDialog = document.getElementById('creator-dialog');
  const copyFeedback = document.getElementById('copy-feedback');

  document.querySelectorAll('[data-open-creator]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (creatorDialog && typeof creatorDialog.showModal === 'function') {
        if (copyFeedback) copyFeedback.textContent = '';
        creatorDialog.showModal();
      }
    });
  });

  document.querySelectorAll('[data-close-creator]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (creatorDialog && creatorDialog.open) {
        creatorDialog.close();
      }
    });
  });

  if (creatorDialog) {
    creatorDialog.addEventListener('click', (event) => {
      if (event.target === creatorDialog) {
        creatorDialog.close();
      }
    });
  }

  const copyBtn = document.querySelector('[data-copy-github]');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const url = 'https://github.com/mahmoud7hazem-cloud';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          () => {
            if (copyFeedback) copyFeedback.textContent = `Copied: ${url}`;
          },
          () => {
            if (copyFeedback) copyFeedback.textContent = `Copy manually: ${url}`;
          }
        );
      } else if (copyFeedback) {
        copyFeedback.textContent = `URL: ${url}`;
      }
    });
  }
})();
