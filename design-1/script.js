(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'meridian-horizon-tower',
      code: 'DWG-SK-01',
      category: 'skyscrapers',
      sectorLabel: 'Skyscrapers / High-Rise',
      layout: 'wide',
      title: 'Meridian Horizon Tower',
      scale: '42 Floors · 88,000 m²',
      image: '../assets/skyscraper.png',
      alt: 'Completed Meridian Horizon Tower with glass curtain wall and concrete geometry',
      objectPosition: 'center 25%',
      status: 'Representative Case Study',
      summary:
        'Flagship 42-story commercial high-rise combining a central reinforced concrete core with post-tensioned floor plates engineered for lateral wind and seismic resilience.',
      specs: [
        { label: 'Gross Built Area', value: '88,000 m²' },
        { label: 'Vertical Profile', value: '42 Floors + 4 Basements' },
        { label: 'Principal Role', value: 'Head of Engineering' },
        { label: 'Primary System', value: 'RC Core + PT Slabs' },
        { label: 'Facade Envelope', value: 'Unitized Low-E Curtain Wall' },
        { label: 'Delivery Model', value: 'Multidisciplinary Design-Build' }
      ],
      challenges: [
        'Optimized lateral stiffness-to-weight ratio across upper wind-sensitive levels without sacrificing net leasable slab depth.',
        'Sequenced core jumping ahead of post-tensioned perimeter slabs to maintain tight floor-to-floor cycle schedules.',
        'Coordinated high-rise water pressure zoning, smoke management risers, and express elevator core geometry.'
      ],
      codes: ['ACI 318', 'ASCE 7 Wind/Seismic', 'NFPA 101', 'ASHRAE 90.1'],
      deliverables: [
        'Structural core & lateral stability peer review',
        'Post-tensioning deflection and vibration validation',
        'Curtain wall thermal and acoustic interface control',
        'Commissioning sign-off across life-safety and vertical transport'
      ]
    },
    {
      id: 'al-noor-medical-city',
      code: 'DWG-HC-01',
      category: 'healthcare',
      sectorLabel: 'Hospitals',
      layout: 'tall',
      title: 'Al-Noor Regional Medical City',
      scale: '350 Beds · 62,000 m²',
      image: '../assets/hospital.png',
      alt: 'Al-Noor Regional Medical City limestone and structural glass exterior plaza',
      objectPosition: 'center 42%',
      status: 'Representative Case Study',
      summary:
        'Tertiary regional hospital integrating surgical suites, intensive care wings, and inpatient towers under strict clinical MEP, negative-pressure isolation, and life-safety compliance.',
      specs: [
        { label: 'Gross Built Area', value: '62,000 m²' },
        { label: 'Clinical Capacity', value: '350 Inpatient Beds' },
        { label: 'Principal Role', value: 'Head of Engineering' },
        { label: 'Critical MEP', value: 'HEPA / Negative-Pressure HVAC' },
        { label: 'Power Redundancy', value: 'N+1 Generators + UPS' },
        { label: 'Delivery Focus', value: 'Clinical Compliance & Handover' }
      ],
      challenges: [
        'Engineered airtight air-handling zoning across isolation wards, operating theaters, and central sterile processing.',
        'Resolved heavy above-ceiling medical gas, pneumatic tube, and duct routing within fixed structural floor-to-floor heights.',
        'Delivered fire-compartmented horizontal evacuation zones supporting defend-in-place hospital protocols.'
      ],
      codes: ['FGI Hospital Guidelines', 'ASHRAE 170', 'NFPA 99', 'NFPA 101'],
      deliverables: [
        'Clinical airflow pressure-cascade verification',
        'Medical gas distribution & emergency power load shedding',
        'Integrated BIM clash clearance for surgical floors',
        'Authority-having-jurisdiction readiness and testing dossiers'
      ]
    },
    {
      id: 'apex-diagnostics-center',
      code: 'DWG-HC-02',
      category: 'healthcare',
      sectorLabel: 'Medical Centers',
      layout: 'tall',
      title: 'Apex Specialized Diagnostics & Surgical Center',
      scale: '18,500 m² · Outpatient',
      image: '../assets/medcenter.png',
      alt: 'Apex Specialized Diagnostics & Surgical Center cantilevered canopy and stone facade',
      objectPosition: 'center 45%',
      status: 'Representative Case Study',
      summary:
        'Specialized ambulatory diagnostics and day-surgery facility built with vibration-isolated imaging foundations, radiation shielding, and zero-downtime power redundancy.',
      specs: [
        { label: 'Gross Built Area', value: '18,500 m²' },
        { label: 'Facility Type', value: 'Diagnostics & Day Surgery' },
        { label: 'Principal Role', value: 'Head of Engineering' },
        { label: 'Specialized Base', value: 'Isolated MRI/CT Foundations' },
        { label: 'Envelope Feature', value: 'Cantilevered Steel Entry Canopy' },
        { label: 'Continuity', value: 'Dual-Feed Automatic Transfer' }
      ],
      challenges: [
        'Decoupled structural imaging slabs from surrounding vehicular and mechanical vibration paths to meet scanner tolerances.',
        'Balanced deep cantilevered entrance canopy geometry with daylight atrium glazing and concealed rainwater drainage.',
        'Integrated radiation-shielded walls and quench-venting ducts without restricting future equipment swap-out routes.'
      ],
      codes: ['ASHRAE 170', 'IEC 60364-7-710', 'NFPA 99', 'IBC'],
      deliverables: [
        'Vibration isolation and RF shielding technical review',
        'Equipment rigging path and structural slab capacity planning',
        'Zero-downtime electrical redundancy testing',
        'Turnkey clinical commissioning and operator training'
      ]
    },
    {
      id: 'palm-crest-compound',
      code: 'DWG-CP-01',
      category: 'compounds',
      sectorLabel: 'Residential Compounds',
      layout: 'wide',
      title: 'Palm Crest Masterplanned Compound',
      scale: '140 Acres · 620 Villas',
      image: '../assets/compound.png',
      alt: 'Aerial view of Palm Crest masterplanned residential compound with villas and central park',
      objectPosition: 'center 45%',
      status: 'Representative Case Study',
      summary:
        'Low-rise gated community spanning 140 acres with 620 stone-and-glass villas, complete civil utilities, road hierarchy, stormwater networks, and phased residential delivery.',
      specs: [
        { label: 'Masterplan Area', value: '140 Acres' },
        { label: 'Residential Units', value: '620 Villas & Residences' },
        { label: 'Principal Role', value: 'Head of Engineering' },
        { label: 'Civil Scope', value: 'Roads, Utilities & Stormwater' },
        { label: 'Landscape Core', value: 'Central Park & Water Spine' },
        { label: 'Execution Mode', value: 'Multi-Phase Handover' }
      ],
      challenges: [
        'Coordinated earthworks grading, potable water loops, medium-voltage substations, and fiber corridors ahead of villa packages.',
        'Sequenced construction logistics so occupied early phases stayed safely isolated from ongoing infrastructure zones.',
        'Standardized architectural and structural villa typologies while accommodating stepped plot elevations.'
      ],
      codes: ['AASHTO Geometric Design', 'IPC / UPC', 'IEEE C2', 'Local Urban Code'],
      deliverables: [
        'Site-wide grading, drainage, and utility master coordination',
        'Phased handover boundaries and temporary access engineering',
        'Villa typology structural standardization & QA/QC audits',
        'Water feature hydraulic balancing and landscape irrigation review'
      ]
    },
    {
      id: 'harborline-core-tower',
      code: 'DWG-SK-02',
      category: 'skyscrapers',
      sectorLabel: 'Skyscrapers / High-Rise',
      layout: 'even',
      title: 'Harborline Structural Core Tower',
      scale: '36 Floors · Core & Shell',
      image: '../assets/construction.png',
      alt: 'High-rise tower reinforced concrete core and steel framing with cranes during construction',
      objectPosition: 'center 28%',
      status: 'Representative Case Study',
      summary:
        'Core-and-shell high-rise superstructure showcasing disciplined crane logistics, composite steel-concrete deck framing, and accelerated vertical envelope staging.',
      specs: [
        { label: 'Gross Built Area', value: '71,000 m²' },
        { label: 'Vertical Profile', value: '36 Floors' },
        { label: 'Principal Role', value: 'Engineering Director' },
        { label: 'Primary System', value: 'Composite Frame + Slip Core' },
        { label: 'Site Focus', value: 'Dual-Crane Lift Sequencing' },
        { label: 'QA/QC Metric', value: 'Zero Structural Non-Conformity' }
      ],
      challenges: [
        'Balanced overlapping tower-crane arcs against wind-speed shutdown windows and constrained urban laydown areas.',
        'Integrated embedded façade anchor plates directly into concrete shear walls to eliminate post-pour drilling.',
        'Maintained real-time verticality monitoring and slab flatness verification during peak casting cycles.'
      ],
      codes: ['ACI 318', 'AISC 360', 'OSHA 1926', 'EN 1992'],
      deliverables: [
        'Temporary works and climbing formwork sign-off',
        'Structural steel erection tolerance inspections',
        'High-rise concrete mix thermal control review',
        'Core-and-shell closeout verification package'
      ]
    },
    {
      id: 'gardenia-terraces-phase-2',
      code: 'DWG-CP-02',
      category: 'compounds',
      sectorLabel: 'Residential Compounds',
      layout: 'even',
      title: 'Gardenia Terraces Infrastructure Quarter',
      scale: '62 Acres · Phase II Civil',
      image: '../assets/compound.png',
      alt: 'Close architectural aerial focus on residential villa clusters, tree-lined boulevards, and water features',
      objectPosition: '82% 68%',
      status: 'Representative Case Study',
      summary:
        'Dedicated infrastructure and residential cluster expansion delivering shaded pedestrian boulevards, district utility tie-ins, and terraced villa plots.',
      specs: [
        { label: 'Phase Footprint', value: '62 Acres' },
        { label: 'Housing Cluster', value: '240 Contemporary Villas' },
        { label: 'Principal Role', value: 'Head of Engineering' },
        { label: 'Key Package', value: 'Dry/Wet Utilities Tie-In' },
        { label: 'Public Realm', value: 'Tree-Lined Boulevards' },
        { label: 'Handover Status', value: 'Phased Infrastructure Release' }
      ],
      challenges: [
        'Connected new gravity sewer and pressurized water mains into live Phase I rings without service disruption.',
        'Controlled thermal expansion joints across continuous stone-paved residential streets and courtyard plazas.',
        'Aligned recessed utility chambers and street-lighting bollards cleanly with architectural facade setbacks.'
      ],
      codes: ['ASTM Civil Specs', 'AASHTO', 'NFPA 1141', 'Local Municipality'],
      deliverables: [
        'Live tie-in shutdown plans and hydraulic testing logs',
        'Pavement cross-section & kerb alignment supervision',
        'Utility corridor as-built verification surveys',
        'Final infrastructure acceptance dossier'
      ]
    }
  ];

  // Utility: DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Set current year
  const yearEl = $('#current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile Menu
  const mobileMenuBtn = $('#mobile-menu-btn');
  const mobileNav = $('#mobile-nav');

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) setMobileMenu(false);
    });
  }

  // Before / After Comparison Slider
  const stage = $('#comparison-stage');
  const rangeInput = $('#comparison-range');
  const readout = $('#comparison-readout');
  const presetBtns = $$('.preset-btn');

  function setComparison(val) {
    if (!stage || !rangeInput) return;
    const clamped = Math.max(0, Math.min(100, Math.round(Number(val))));
    stage.style.setProperty('--split', `${clamped}%`);
    rangeInput.value = String(clamped);
    if (readout) {
      readout.textContent = `SPLIT ${clamped}%`;
    }
    presetBtns.forEach((btn) => {
      const target = Number(btn.getAttribute('data-compare-set'));
      btn.classList.toggle('is-active', target === clamped);
    });
  }

  if (rangeInput && stage) {
    rangeInput.addEventListener('input', (e) => {
      setComparison(e.target.value);
    });

    // Pointer drag enhancement across stage
    let dragging = false;

    const updateFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setComparison(pct);
    };

    stage.addEventListener('pointerdown', (e) => {
      if (e.target === rangeInput) return;
      dragging = true;
      updateFromClientX(e.clientX);
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    window.addEventListener('pointerup', () => {
      dragging = false;
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setComparison(btn.getAttribute('data-compare-set'));
      });
    });

    setComparison(50);
  }

  // Archive Rendering & Filtering
  const archiveGrid = $('#archive-grid');
  const worksStatus = $('#works-status');
  const filterBtns = $$('.filter-btn');
  let activeFilter = 'all';
  let visibleProjects = [...PROJECTS];

  function renderProjects() {
    if (!archiveGrid) return;
    visibleProjects =
      activeFilter === 'all'
        ? [...PROJECTS]
        : PROJECTS.filter((p) => p.category === activeFilter);

    archiveGrid.classList.toggle('is-filtered', activeFilter !== 'all');
    archiveGrid.innerHTML = visibleProjects
      .map(
        (project) => `
      <button
        type="button"
        class="project-plate"
        data-layout="${project.layout}"
        data-project-id="${project.id}"
        aria-haspopup="dialog"
        aria-controls="spec-drawer"
      >
        <div class="project-media">
          <img
            src="${project.image}"
            alt="${project.alt}"
            width="1200"
            height="750"
            loading="lazy"
            style="object-position: ${project.objectPosition};"
          />
        </div>
        <div class="project-meta-strip">
          <span class="project-sector">${project.sectorLabel}</span>
          <span class="mono-meta">${project.scale}</span>
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-summary">${project.summary}</p>
        <div class="project-foot">
          <span class="mono-meta">${project.code}</span>
          <span class="project-open-label">
            <span>Inspect Specification</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M5.5 3.5H12.5V10.5M12.5 3.5L3.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
            </svg>
          </span>
        </div>
      </button>
    `
      )
      .join('');

    if (worksStatus) {
      const label = activeFilter === 'all' ? 'representative entries' : `${activeFilter} entries`;
      worksStatus.textContent = `Showing ${visibleProjects.length} of ${PROJECTS.length} ${label}`;
    }

    $$('.project-plate', archiveGrid).forEach((card) => {
      card.addEventListener('click', () => {
        openSpecDrawer(card.getAttribute('data-project-id'), card);
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((item) => {
        const selected = item === btn;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      renderProjects();
    });
  });

  renderProjects();

  // Accessible Drawer Controller
  let lastTriggerEl = null;
  let activeDrawerId = null;

  function openDrawer(drawerEl, backdropEl, triggerEl) {
    if (!drawerEl || !backdropEl) return;
    closeAllDrawers(false);
    lastTriggerEl = triggerEl || document.activeElement;
    activeDrawerId = drawerEl.id;

    backdropEl.hidden = false;
    drawerEl.hidden = false;
    document.body.classList.add('drawer-open');
    void drawerEl.offsetWidth;

    requestAnimationFrame(() => {
      backdropEl.classList.add('is-open');
      drawerEl.classList.add('is-open');
      const closeBtn = $('.drawer-close', drawerEl);
      if (closeBtn) closeBtn.focus();
    });
  }

  function closeDrawer(drawerEl, backdropEl, restoreFocus = true) {
    if (!drawerEl || !backdropEl || drawerEl.hidden) return;
    backdropEl.classList.remove('is-open');
    drawerEl.classList.remove('is-open');

    const finalize = () => {
      drawerEl.hidden = true;
      backdropEl.hidden = true;
      if (activeDrawerId === drawerEl.id) activeDrawerId = null;
      if (!activeDrawerId) {
        document.body.classList.remove('drawer-open');
      }
      if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
        lastTriggerEl = null;
      }
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finalize();
    } else {
      window.setTimeout(finalize, 280);
    }
  }

  function closeAllDrawers(restoreFocus = true) {
    closeDrawer($('#spec-drawer'), $('#spec-backdrop'), restoreFocus);
    closeDrawer($('#creator-drawer'), $('#creator-backdrop'), restoreFocus);
  }

  // Engineering Spec Drawer
  const specDrawer = $('#spec-drawer');
  const specBackdrop = $('#spec-backdrop');
  const closeSpecBtn = $('#close-spec-btn');
  const specPrevBtn = $('#spec-prev-btn');
  const specNextBtn = $('#spec-next-btn');
  let currentProjectIndex = 0;

  function populateSpecDrawer(project) {
    $('#spec-drawer-code').textContent = project.code;
    const imgEl = $('#spec-img');
    imgEl.src = project.image;
    imgEl.alt = project.alt;
    imgEl.style.objectPosition = project.objectPosition;
    imgEl.hidden = false;
    $('#spec-typology').textContent = project.sectorLabel;
    $('#spec-status').textContent = project.status;
    $('#spec-drawer-title').textContent = project.title;
    $('#spec-summary').textContent = project.summary;

    $('#spec-table').innerHTML = project.specs
      .map(
        (item) => `
      <div class="spec-item">
        <dt>${item.label}</dt>
        <dd>${item.value}</dd>
      </div>
    `
      )
      .join('');

    $('#spec-challenges').innerHTML = project.challenges.map((c) => `<li>${c}</li>`).join('');
    $('#spec-codes').innerHTML = project.codes
      .map((code) => `<span class="code-chip">${code}</span>`)
      .join('');
    $('#spec-deliverables').innerHTML = project.deliverables.map((d) => `<li>${d}</li>`).join('');

    const bodyEl = $('#spec-drawer-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  }

  function openSpecDrawer(projectId, triggerEl) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    currentProjectIndex = idx;
    populateSpecDrawer(PROJECTS[currentProjectIndex]);
    openDrawer(specDrawer, specBackdrop, triggerEl);
  }

  if (specPrevBtn) {
    specPrevBtn.addEventListener('click', () => {
      currentProjectIndex = (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      populateSpecDrawer(PROJECTS[currentProjectIndex]);
    });
  }

  if (specNextBtn) {
    specNextBtn.addEventListener('click', () => {
      currentProjectIndex = (currentProjectIndex + 1) % PROJECTS.length;
      populateSpecDrawer(PROJECTS[currentProjectIndex]);
    });
  }

  if (closeSpecBtn) {
    closeSpecBtn.addEventListener('click', () => closeDrawer(specDrawer, specBackdrop));
  }
  if (specBackdrop) {
    specBackdrop.addEventListener('click', () => closeDrawer(specDrawer, specBackdrop));
  }

  // Creator Studio Drawer
  const creatorDrawer = $('#creator-drawer');
  const creatorBackdrop = $('#creator-backdrop');
  const openCreatorBtn = $('#open-creator-btn');
  const closeCreatorBtn = $('#close-creator-btn');
  const copyBriefBtn = $('#copy-brief-btn');
  const copyFeedback = $('#copy-feedback');

  if (openCreatorBtn) {
    openCreatorBtn.addEventListener('click', () => {
      if (copyFeedback) copyFeedback.textContent = '';
      openDrawer(creatorDrawer, creatorBackdrop, openCreatorBtn);
    });
  }

  if (closeCreatorBtn) {
    closeCreatorBtn.addEventListener('click', () => closeDrawer(creatorDrawer, creatorBackdrop));
  }

  if (creatorBackdrop) {
    creatorBackdrop.addEventListener('click', () => closeDrawer(creatorDrawer, creatorBackdrop));
  }

  if (copyBriefBtn && copyFeedback) {
    const briefText =
      'Hello Mahmoud Hazem — I saw the Skyline Monograph portfolio designed for Eng. Hazem Mahmoud and would like to discuss a bespoke site at this standard. Project overview: ';

    copyBriefBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(briefText);
          copyFeedback.textContent = 'Inquiry brief copied to clipboard.';
        } else {
          const area = document.createElement('textarea');
          area.value = briefText;
          area.setAttribute('readonly', '');
          area.style.position = 'absolute';
          area.style.left = '-9999px';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
          copyFeedback.textContent = 'Inquiry brief copied to clipboard.';
        }
      } catch {
        copyFeedback.textContent = 'Clipboard unavailable — reach out via GitHub: github.com/mahmoud7hazem-cloud';
      }
    });
  }

  // Keyboard Escape & Basic Focus Containment
  document.addEventListener('keydown', (e) => {
    if (!activeDrawerId) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAllDrawers(true);
      return;
    }

    if (e.key === 'Tab') {
      const activeDrawer = document.getElementById(activeDrawerId);
      if (!activeDrawer) return;
      const focusable = $$(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        activeDrawer
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
