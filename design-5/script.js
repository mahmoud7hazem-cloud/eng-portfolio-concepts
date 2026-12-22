(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'meridian',
      title: 'Meridian Horizon Tower',
      sector: 'High-Rise Tower',
      specs: [
        { label: 'Typology', value: 'High-Rise Tower' },
        { label: 'Elevation', value: '42 Floors' },
        { label: 'Built Area', value: '88,000 m²' },
        { label: 'Primary System', value: 'RC Core & Post-Tensioned Slabs' }
      ],
      narrative:
        'Full structural, architectural, and MEP coordination for a slender commercial tower engineered around wind-damping geometry and seismic lateral stability.',
      images: [
        {
          src: '../assets/skyscraper.png',
          alt: 'Meridian Horizon Tower glass and concrete facade at twilight',
          caption: 'Completed facade rising 42 levels with sculpted concrete fins and curtain-wall glazing.'
        },
        {
          src: '../assets/construction.png',
          alt: 'Reinforced concrete core and steel framing during vertical erection',
          caption: 'Active structural sequencing showing the reinforced concrete core, slab cycles, and crane layout.'
        }
      ],
      scope:
        'Directed multidisciplinary engineering delivery from schematic structural optimization through vertical construction oversight, facade integration, core life-safety systems, and tenant handover standards.',
      systems: [
        'Central reinforced concrete shear core paired with perimeter moment-resisting frames',
        'Post-tensioned flat slabs maximizing clear floor-to-ceiling height and column-free lease spans',
        'Wind-tunnel verified lateral drift damping and seismic base shear distribution',
        'High-zone/low-zone pressurized stairwells, vertical transport shafts, and BMS-integrated MEP risers'
      ],
      challenges:
        'Reduced slab-to-slab depth through post-tensioning without sacrificing acoustic or deflection limits, unlocking two additional leasable floors within the strict municipal height envelope while cutting overall concrete volume.'
    },
    {
      id: 'alnoor',
      title: 'Al-Noor Regional Medical City',
      sector: 'Tertiary Hospital',
      specs: [
        { label: 'Typology', value: 'Tertiary Hospital' },
        { label: 'Capacity', value: '350 Inpatient Beds' },
        { label: 'Built Area', value: '62,000 m²' },
        { label: 'Primary System', value: 'Clinical MEP & Negative-Pressure HVAC' }
      ],
      narrative:
        'A flagship tertiary hospital combining resilient limestone-and-glass architecture with strict infection-control zoning, medical gas networks, and continuous life-safety compliance.',
      images: [
        {
          src: '../assets/hospital.png',
          alt: 'Al-Noor Regional Medical City exterior courtyard and glass atrium',
          caption: 'Primary arrival plaza engineered for calm daylight orientation and segregated ambulance access.'
        }
      ],
      scope:
        'Led civil, architectural, structural, and healthcare MEP teams across emergency, surgical suites, ICU wards, and central utility buildings—managing phased commissioning to satisfy hospital accreditation protocols.',
      systems: [
        'Dedicated negative-pressure isolation wings and HEPA-filtered positive-pressure operating theaters',
        'Redundant medical gas manifolds (oxygen, vacuum, medical air) with zone-level alarm monitoring',
        'N+1 central chiller plant, dual-feed medium-voltage substations, and automatic generator transfer',
        'Fire compartmentalization, smoke-control dampers, and horizontal bed-evacuation corridors'
      ],
      challenges:
        'Coordinated dense overhead clinical ductwork, pneumatic tube runs, and structural transfer beams above surgical floors through federated clash reviews before slab pours, keeping ceiling heights intact for boom-mounted theater gear.'
    },
    {
      id: 'apex',
      title: 'Apex Specialized Diagnostics & Surgical Center',
      sector: 'Medical Center',
      specs: [
        { label: 'Typology', value: 'Medical Center' },
        { label: 'Built Area', value: '18,500 m²' },
        { label: 'Key Standard', value: 'Vibration-Isolated Imaging' },
        { label: 'Power', value: 'Zero-Downtime Redundancy' }
      ],
      narrative:
        'High-precision outpatient diagnostics and surgical facility engineered around vibration-isolated MRI and CT foundations, cantilevered arrival architecture, and uninterrupted power resilience.',
      images: [
        {
          src: '../assets/medcenter.png',
          alt: 'Apex Specialized Diagnostics and Surgical Center cantilevered canopy',
          caption: 'Cantilevered stone-and-glass entrance canopy framing a column-free patient arrival atrium.'
        }
      ],
      scope:
        'Oversaw specialized structural foundations, radio-frequency shielding coordination, clean-room HVAC architecture, sensitive-equipment power quality, and fast-track construction quality assurance.',
      systems: [
        'Independent inertia-block foundations isolating high-field MRI and CT suites from ground vibration',
        'Faraday-cage RF shielding integrated cleanly within structural perimeter framing',
        'Double-conversion UPS and isolated power systems guaranteeing zero-transfer interruption during procedures',
        'Structural steel cantilever supporting the primary drop-off canopy with thermal-break detailing'
      ],
      challenges:
        'Decoupled sensitive diagnostic imaging bays from adjacent arterial traffic harmonics while achieving an open, welcoming atrium free of visual structural clutter.'
    },
    {
      id: 'palmcrest',
      title: 'Palm Crest Masterplanned Compound',
      sector: 'Residential Compound',
      specs: [
        { label: 'Typology', value: 'Residential Compound' },
        { label: 'Masterplan', value: '140 Acres' },
        { label: 'Residences', value: '620 Villas & Units' },
        { label: 'Primary System', value: 'Full Civil Infrastructure & Phasing' }
      ],
      narrative:
        'Comprehensive civil infrastructure, utility networks, landscaped boulevards, and multi-phase delivery governance uniting 620 contemporary villas within a cohesive residential estate.',
      images: [
        {
          src: '../assets/compound.png',
          alt: 'Aerial view of Palm Crest Masterplanned Compound villas and parklands',
          caption: 'Tree-lined boulevards, central landscaped park spine, and water features serving 620 residences.'
        }
      ],
      scope:
        'Directed masterplan civil engineering, bulk earthworks, road geometry, potable water and stormwater infrastructure, electrical substations, landscape irrigation, and multi-contractor parcel handovers.',
      systems: [
        'Primary and secondary arterial road hierarchy with calmed residential loops and pedestrian spines',
        'Loop-fed potable water network, greywater irrigation distribution, and stormwater attenuation basins',
        'Underground medium-voltage cabling, package substations, and fiber-optic duct banks',
        'Phased construction fencing and independent utility tie-ins for live-estate occupancy'
      ],
      challenges:
        'Sequenced trunk utilities, drainage outfalls, and substation energization ahead of villa superstructure contracts so initial residential clusters entered full occupancy cleanly while subsequent phases remained under construction.'
    }
  ];

  const AUTOPLAY_DURATION_MS = 8200;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeIndex = 0;
  let isAutoplayPaused = prefersReducedMotion;
  let progressStart = performance.now();
  let rafId = null;
  let lastFocusedBeforeModal = null;
  let currentModalIndex = 0;

  // DOM References
  const siteHeader = document.getElementById('site-header');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const stageSlides = Array.from(document.querySelectorAll('.stage-slide'));
  const stageForeground = document.getElementById('stage-foreground');
  const stageTitle = document.getElementById('stage-title');
  const stageSpecs = document.getElementById('stage-specs');
  const stageNarrative = document.getElementById('stage-narrative');
  const stageOpenModalBtn = document.getElementById('stage-open-modal');

  const chapterTabs = Array.from(document.querySelectorAll('.chapter-tab'));
  const chapterPrevBtn = document.getElementById('chapter-prev');
  const chapterNextBtn = document.getElementById('chapter-next');
  const chapterAutoplayBtn = document.getElementById('chapter-autoplay');
  const progressFill = document.getElementById('progress-fill');

  const modalBackdrop = document.getElementById('case-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalSector = document.getElementById('modal-sector');
  const modalTitle = document.getElementById('modal-title');
  const modalGallery = document.getElementById('modal-gallery');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalScope = document.getElementById('modal-scope');
  const modalSystems = document.getElementById('modal-systems');
  const modalChallenges = document.getElementById('modal-challenges');
  const modalPrevBtn = document.getElementById('modal-prev');
  const modalNextBtn = document.getElementById('modal-next');

  const creatorToggleBtn = document.getElementById('creator-toggle');
  const creatorDrawer = document.getElementById('creator-drawer');
  const copyGithubBtn = document.getElementById('copy-github-btn');
  const copyPageBtn = document.getElementById('copy-page-btn');
  const creatorStatus = document.getElementById('creator-status');

  // Sticky Header State
  function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  // Mobile Menu Toggle
  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenuToggle.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileNav.hidden = true;
      });
    });
  }

  // Render Flagship Chapter Stage
  function renderStageSpecs(specs) {
    stageSpecs.textContent = '';
    specs.forEach(({ label, value }) => {
      const wrapper = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      wrapper.append(dt, dd);
      stageSpecs.appendChild(wrapper);
    });
  }

  function setChapter(nextIndex, { resetTimer = true } = {}) {
    const normalized = ((nextIndex % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    if (normalized === activeIndex && !resetTimer) return;

    activeIndex = normalized;
    const project = PROJECTS[activeIndex];

    stageSlides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === activeIndex);
    });

    chapterTabs.forEach((tab, idx) => {
      const isActive = idx === activeIndex;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    const applyTextUpdate = () => {
      stageTitle.textContent = project.title;
      stageNarrative.textContent = project.narrative;
      renderStageSpecs(project.specs);
      stageOpenModalBtn.dataset.projectId = project.id;
      stageForeground.classList.remove('is-transitioning');
    };

    if (prefersReducedMotion) {
      applyTextUpdate();
    } else {
      stageForeground.classList.add('is-transitioning');
      window.setTimeout(applyTextUpdate, 190);
    }

    if (resetTimer) {
      progressStart = performance.now();
      progressFill.style.width = '0%';
    }
  }

  function syncAutoplayButton() {
    if (!chapterAutoplayBtn) return;
    chapterAutoplayBtn.setAttribute('aria-pressed', String(isAutoplayPaused));
    const label = isAutoplayPaused ? 'Resume automatic chapter advance' : 'Pause automatic chapter advance';
    chapterAutoplayBtn.setAttribute('aria-label', label);
    chapterAutoplayBtn.setAttribute('title', label);
  }

  function tickProgress(now) {
    if (!isAutoplayPaused && modalBackdrop.hidden) {
      const elapsed = now - progressStart;
      const pct = Math.min(100, (elapsed / AUTOPLAY_DURATION_MS) * 100);
      progressFill.style.width = `${pct}%`;

      if (elapsed >= AUTOPLAY_DURATION_MS) {
        setChapter(activeIndex + 1);
      }
    } else if (isAutoplayPaused) {
      progressStart = now - ((parseFloat(progressFill.style.width) || 0) / 100) * AUTOPLAY_DURATION_MS;
    }
    rafId = window.requestAnimationFrame(tickProgress);
  }

  syncAutoplayButton();
  if (!prefersReducedMotion) {
    rafId = window.requestAnimationFrame(tickProgress);
  } else {
    progressFill.style.width = '100%';
  }

  chapterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.index);
      if (Number.isInteger(idx)) {
        setChapter(idx);
      }
    });
  });

  if (chapterPrevBtn) {
    chapterPrevBtn.addEventListener('click', () => setChapter(activeIndex - 1));
  }
  if (chapterNextBtn) {
    chapterNextBtn.addEventListener('click', () => setChapter(activeIndex + 1));
  }
  if (chapterAutoplayBtn) {
    chapterAutoplayBtn.addEventListener('click', () => {
      isAutoplayPaused = !isAutoplayPaused;
      if (!isAutoplayPaused && !rafId) {
        progressStart = performance.now();
        rafId = window.requestAnimationFrame(tickProgress);
      }
      syncAutoplayButton();
    });
  }

  // Keyboard arrow navigation when focus is on chapter tablist
  const chapterTabList = document.querySelector('.chapter-tabs');
  if (chapterTabList) {
    chapterTabList.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (activeIndex + 1) % PROJECTS.length;
        setChapter(next);
        chapterTabs[next].focus();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
        setChapter(prev);
        chapterTabs[prev].focus();
      }
    });
  }

  // Case Study Modal
  function populateModal(index) {
    currentModalIndex = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    const project = PROJECTS[currentModalIndex];

    modalSector.textContent = project.sector;
    modalTitle.textContent = project.title;

    modalGallery.textContent = '';
    modalGallery.classList.toggle('is-single', project.images.length === 1);
    project.images.forEach((imgData) => {
      const fig = document.createElement('figure');
      const img = document.createElement('img');
      img.src = imgData.src;
      img.alt = imgData.alt;
      const cap = document.createElement('figcaption');
      cap.textContent = imgData.caption;
      fig.append(img, cap);
      modalGallery.appendChild(fig);
    });

    modalMetrics.textContent = '';
    project.specs.forEach(({ label, value }) => {
      const wrap = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      wrap.append(dt, dd);
      modalMetrics.appendChild(wrap);
    });

    modalScope.textContent = project.scope;
    modalChallenges.textContent = project.challenges;

    modalSystems.textContent = '';
    project.systems.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalSystems.appendChild(li);
    });

    const modalBody = document.getElementById('modal-body');
    if (modalBody) modalBody.scrollTop = 0;
  }

  function openModalById(projectId) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    lastFocusedBeforeModal = document.activeElement;
    populateModal(idx);
    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');

    window.requestAnimationFrame(() => {
      modalBackdrop.classList.add('is-open');
      modalCloseBtn.focus();
    });
  }

  function closeModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.classList.remove('is-open');
    document.body.classList.remove('modal-open');

    const finishClose = () => {
      modalBackdrop.hidden = true;
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
    };

    if (prefersReducedMotion) {
      finishClose();
    } else {
      window.setTimeout(finishClose, 260);
    }
  }

  document.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openModalById(btn.dataset.projectId));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => populateModal(currentModalIndex - 1));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => populateModal(currentModalIndex + 1));

  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (modalBackdrop.hidden) return;

    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    if (event.key === 'ArrowRight') {
      populateModal(currentModalIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      populateModal(currentModalIndex - 1);
    } else if (event.key === 'Tab') {
      const focusable = Array.from(
        modalBackdrop.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.disabled && el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Print Executive Dossier Triggers
  document.querySelectorAll('[data-action="print-dossier"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modalBackdrop.hidden) {
        modalBackdrop.classList.remove('is-open');
        modalBackdrop.hidden = true;
        document.body.classList.remove('modal-open');
      }
      window.print();
    });
  });

  // Creator Commission Drawer
  if (creatorToggleBtn && creatorDrawer) {
    creatorToggleBtn.addEventListener('click', () => {
      const isExpanded = creatorToggleBtn.getAttribute('aria-expanded') === 'true';
      creatorToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
      creatorDrawer.hidden = isExpanded;
      if (!isExpanded && creatorStatus) {
        creatorStatus.textContent = '';
      }
    });
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      if (creatorStatus) creatorStatus.textContent = successMessage;
    } catch {
      if (creatorStatus) creatorStatus.textContent = `Copy unavailable. Address: ${text}`;
    }
  }

  if (copyGithubBtn) {
    copyGithubBtn.addEventListener('click', () =>
      copyText('https://github.com/mahmoud7hazem-cloud', 'Copied GitHub profile link to clipboard.')
    );
  }
  if (copyPageBtn) {
    copyPageBtn.addEventListener('click', () =>
      copyText(window.location.href, 'Copied Nocturne Skyline Cinema concept link to clipboard.')
    );
  }
})();
