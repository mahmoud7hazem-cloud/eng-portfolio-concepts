(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'meridian-horizon',
      title: 'Meridian Horizon Tower',
      typology: 'High-Rise Commercial Tower (Representative Portfolio Entry)',
      category: 'high-rise',
      plates: [
        {
          label: 'Exterior Elevation',
          src: '../assets/skyscraper.png',
          alt: 'Meridian Horizon Tower soaring glass and sculptural concrete high-rise facade at twilight'
        },
        {
          label: 'Structural Core Construction',
          src: '../assets/construction.png',
          alt: 'High-rise tower under construction showing reinforced concrete core and steel framing against dramatic sky'
        }
      ],
      brief:
        'Deliver a 42-floor landmark commercial tower spanning 88,000 m² within a tight urban footprint while maximizing column-free floor plate efficiency and meeting strict wind-drift comfort criteria.',
      solution:
        'Engineered a slip-formed reinforced concrete central core paired with post-tensioned flat slabs and outrigger transfer stiffness zones. Lateral wind and seismic analyses trimmed structural tonnage without sacrificing stiffness, while phased core-first sequencing accelerated facade enclosure.',
      specs: [
        ['Typology', 'High-Rise Commercial Tower'],
        ['Height & Area', '42 Floors, 88,000 m² gross built-up area'],
        ['Structural System', 'Slip-formed RC core with post-tensioned slabs'],
        ['Lateral Optimization', 'Wind-tunnel tuned damping & seismic shear balance'],
        ['Facade Coordination', 'Unitized structural curtain wall and architectural fins'],
        ['Portfolio Note', 'Representative case study ready for archive replacement']
      ]
    },
    {
      id: 'al-noor-medical',
      title: 'Al-Noor Regional Medical City',
      typology: 'Tertiary Hospital Complex (Representative Portfolio Entry)',
      category: 'healthcare',
      plates: [
        {
          label: 'Campus Elevation',
          src: '../assets/hospital.png',
          alt: 'Al-Noor Regional Medical City modern sunlit limestone facade and structural glass curtain wall'
        },
        {
          label: 'Engineering Studio Plate',
          src: '../assets/studio.png',
          alt: 'Architectural blueprints, white high-rise scale model, and brass scale ruler on basalt drafting table'
        }
      ],
      brief:
        'Establish a 350-bed regional tertiary hospital covering 62,000 m² capable of uninterrupted clinical operations, sterile airflow separation, and rapid emergency triage routing across all departments.',
      solution:
        'Integrated durable sunlit limestone cladding with modular interstitial MEP zones separating clinical maintenance from patient corridors. Designed negative-pressure HVAC isolation cascades, dual medical gas loops, fire compartmentalization, and full life-safety code verification.',
      specs: [
        ['Typology', 'Tertiary Hospital Complex'],
        ['Capacity & Area', '350 Inpatient Beds, 62,000 m²'],
        ['Critical MEP Scope', 'Negative-pressure HVAC isolation & HEPA zones'],
        ['Life Safety', 'Compartmented smoke control & redundant egress'],
        ['Envelope Material', 'Limestone rainscreen with solar-controlled glazing'],
        ['Portfolio Note', 'Representative case study ready for archive replacement']
      ]
    },
    {
      id: 'apex-diagnostics',
      title: 'Apex Specialized Diagnostics & Surgical Center',
      typology: 'Specialized Medical Center (Representative Portfolio Entry)',
      category: 'healthcare',
      plates: [
        {
          label: 'Entrance Canopy & Atrium',
          src: '../assets/medcenter.png',
          alt: 'Apex Specialized Diagnostics and Surgical Center cantilevered canopy, stone cladding, and atrium glazing'
        },
        {
          label: 'Engineering Studio Plate',
          src: '../assets/studio.png',
          alt: 'Rolled blueprints, white scale model, and solid brass scale ruler on dark basalt stone'
        }
      ],
      brief:
        'Construct an 18,500 m² high-acuity diagnostic and surgical facility housing sensitive MRI/CT imaging suites alongside ambulatory operating theaters requiring strict vibration and power continuity thresholds.',
      solution:
        'Detailed vibration-isolated reinforced foundation mats decoupled from adjacent structural framing and primary vehicular zones. Coordinated a bold cantilevered entrance canopy above the sunlit atrium alongside zero-downtime dual-feed generators and UPS medical power redundancy.',
      specs: [
        ['Typology', 'Specialized Diagnostics & Surgical Center'],
        ['Gross Area', '18,500 m²'],
        ['Foundation System', 'Vibration-isolated imaging equipment mats'],
        ['Power Redundancy', 'Zero-downtime dual-feed switchgear & UPS'],
        ['Architectural Feature', 'Cantilevered entrance canopy & glazed atrium'],
        ['Portfolio Note', 'Representative case study ready for archive replacement']
      ]
    },
    {
      id: 'palm-crest',
      title: 'Palm Crest Masterplanned Compound',
      typology: 'Residential Compound & Infrastructure (Representative Portfolio Entry)',
      category: 'residential',
      plates: [
        {
          label: 'Masterplan Aerial',
          src: '../assets/compound.png',
          alt: 'Aerial view of Palm Crest Masterplanned Compound featuring stone-and-glass villas and landscaped central park'
        },
        {
          label: 'Field Execution Plate',
          src: '../assets/construction.png',
          alt: 'Large-scale structural construction site showing reinforced concrete and steel deck framing'
        }
      ],
      brief:
        'Deliver a 140-acre masterplanned luxury residential compound comprising 620 villas and residences, sequenced across phased handover zones with complete backbone civil infrastructure.',
      solution:
        'Engineered site-wide grading, arterial boulevards, potable water loops, stormwater attenuation basins, and underground telecom/electrical corridors prior to vertical construction. Phased procurement balanced infrastructure readiness with architectural consistency across stone-and-glass villa typologies.',
      specs: [
        ['Typology', 'Masterplanned Residential Compound'],
        ['Land Area & Units', '140 Acres, 620 Villas & Residences'],
        ['Civil Infrastructure', 'Roads, potable water, stormwater & power networks'],
        ['Delivery Strategy', 'Multi-phase handover with coordinated utility tie-ins'],
        ['Landscape Integration', 'Central park spine, boulevards & water features'],
        ['Portfolio Note', 'Representative case study ready for archive replacement']
      ]
    }
  ];

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      navToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileNav.hidden = true;
      });
    });
  }

  // Project typology filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectBands = document.querySelectorAll('.project-band');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectBands.forEach((band) => {
        const matches = selected === 'all' || band.dataset.category === selected;
        band.classList.toggle('is-filtered-out', !matches);
      });
    });
  });

  // Career chronology accordion
  const chronoTriggers = document.querySelectorAll('.chrono-trigger');

  chronoTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
    });
  });

  // Full-height Project Dossier Overlay
  const dossierOverlay = document.getElementById('dossier-overlay');
  const dossierDialog = dossierOverlay ? dossierOverlay.querySelector('.dossier-dialog') : null;
  const dossierImg = document.getElementById('dossier-img');
  const dossierPlateTabs = document.getElementById('dossier-plate-tabs');
  const dossierTitle = document.getElementById('dossier-title');
  const dossierTypology = document.getElementById('dossier-typology');
  const dossierBrief = document.getElementById('dossier-brief');
  const dossierSolution = document.getElementById('dossier-solution');
  const dossierSpecsBody = document.getElementById('dossier-specs-body');
  const dossierCounter = document.getElementById('dossier-counter');
  const dossierPrevBtn = document.getElementById('dossier-prev');
  const dossierNextBtn = document.getElementById('dossier-next');
  const dossierBottomPrev = document.getElementById('dossier-bottom-prev');
  const dossierBottomNext = document.getElementById('dossier-bottom-next');
  const dossierPrevName = document.getElementById('dossier-prev-name');
  const dossierNextName = document.getElementById('dossier-next-name');
  const dossierCloseBtn = document.getElementById('dossier-close');

  let activeProjectIndex = 0;
  let lastTriggerEl = null;

  function renderPlate(project, plateIndex) {
    const plate = project.plates[plateIndex] || project.plates[0];
    if (!dossierImg || !plate) return;
    dossierImg.src = plate.src;
    dossierImg.alt = plate.alt;

    if (dossierPlateTabs) {
      dossierPlateTabs.querySelectorAll('.plate-tab').forEach((tab, idx) => {
        tab.setAttribute('aria-selected', String(idx === plateIndex));
      });
    }
  }

  function renderDossier(index) {
    const total = PROJECTS.length;
    activeProjectIndex = (index + total) % total;
    const project = PROJECTS[activeProjectIndex];
    const prevProject = PROJECTS[(activeProjectIndex - 1 + total) % total];
    const nextProject = PROJECTS[(activeProjectIndex + 1) % total];

    if (dossierTitle) dossierTitle.textContent = project.title;
    if (dossierTypology) dossierTypology.textContent = project.typology;
    if (dossierBrief) dossierBrief.textContent = project.brief;
    if (dossierSolution) dossierSolution.textContent = project.solution;
    if (dossierCounter) dossierCounter.textContent = `${activeProjectIndex + 1} of ${total}`;
    if (dossierPrevName) dossierPrevName.textContent = prevProject.title;
    if (dossierNextName) dossierNextName.textContent = nextProject.title;

    if (dossierPlateTabs) {
      dossierPlateTabs.innerHTML = '';
      project.plates.forEach((plate, idx) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'plate-tab';
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-selected', String(idx === 0));
        tab.textContent = plate.label;
        tab.addEventListener('click', () => renderPlate(project, idx));
        dossierPlateTabs.appendChild(tab);
      });
    }

    renderPlate(project, 0);

    if (dossierSpecsBody) {
      dossierSpecsBody.innerHTML = '';
      project.specs.forEach(([label, value]) => {
        const row = document.createElement('tr');
        const th = document.createElement('th');
        th.scope = 'row';
        th.textContent = label;
        const td = document.createElement('td');
        td.textContent = value;
        row.appendChild(th);
        row.appendChild(td);
        dossierSpecsBody.appendChild(row);
      });
    }

    const scrollBody = dossierOverlay ? dossierOverlay.querySelector('.dossier-scroll-body') : null;
    if (scrollBody) scrollBody.scrollTop = 0;
  }

  function openDossier(projectId, triggerEl) {
    if (!dossierOverlay || !dossierDialog) return;
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    lastTriggerEl = triggerEl || document.activeElement;
    renderDossier(idx >= 0 ? idx : 0);
    dossierOverlay.hidden = false;
    dossierOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    dossierDialog.focus();
  }

  function closeDossier() {
    if (!dossierOverlay || dossierOverlay.hidden) return;
    dossierOverlay.hidden = true;
    dossierOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-dossier]').forEach((el) => {
    el.addEventListener('click', () => {
      openDossier(el.dataset.openDossier, el);
    });
  });

  if (dossierCloseBtn) dossierCloseBtn.addEventListener('click', closeDossier);
  if (dossierPrevBtn) dossierPrevBtn.addEventListener('click', () => renderDossier(activeProjectIndex - 1));
  if (dossierNextBtn) dossierNextBtn.addEventListener('click', () => renderDossier(activeProjectIndex + 1));
  if (dossierBottomPrev) dossierBottomPrev.addEventListener('click', () => renderDossier(activeProjectIndex - 1));
  if (dossierBottomNext) dossierBottomNext.addEventListener('click', () => renderDossier(activeProjectIndex + 1));

  if (dossierOverlay) {
    dossierOverlay.addEventListener('click', (event) => {
      if (event.target === dossierOverlay) closeDossier();
    });
  }

  // Creator Studio Card Modal
  const openCreatorBtn = document.getElementById('open-creator-btn');
  const creatorOverlay = document.getElementById('creator-overlay');
  const creatorDialog = creatorOverlay ? creatorOverlay.querySelector('.creator-dialog') : null;
  const creatorCloseBtn = document.getElementById('creator-close');
  const copyGithubBtn = document.getElementById('copy-github-btn');
  const copyGithubLabel = document.getElementById('copy-github-label');
  let creatorLastTrigger = null;

  function openCreatorCard() {
    if (!creatorOverlay || !creatorDialog) return;
    creatorLastTrigger = document.activeElement;
    creatorOverlay.hidden = false;
    creatorOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    creatorDialog.focus();
  }

  function closeCreatorCard() {
    if (!creatorOverlay || creatorOverlay.hidden) return;
    creatorOverlay.hidden = true;
    creatorOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (creatorLastTrigger && typeof creatorLastTrigger.focus === 'function') {
      creatorLastTrigger.focus();
    }
  }

  if (openCreatorBtn) openCreatorBtn.addEventListener('click', openCreatorCard);
  if (creatorCloseBtn) creatorCloseBtn.addEventListener('click', closeCreatorCard);
  if (creatorOverlay) {
    creatorOverlay.addEventListener('click', (event) => {
      if (event.target === creatorOverlay) closeCreatorCard();
    });
  }

  if (copyGithubBtn && copyGithubLabel) {
    copyGithubBtn.addEventListener('click', async () => {
      const value = copyGithubBtn.dataset.copyValue || 'https://github.com/mahmoud7hazem-cloud';
      try {
        await navigator.clipboard.writeText(value);
        copyGithubLabel.textContent = 'URL Copied';
        setTimeout(() => {
          copyGithubLabel.textContent = 'Copy Profile URL';
        }, 2200);
      } catch {
        copyGithubLabel.textContent = 'Copy Unavailable';
        setTimeout(() => {
          copyGithubLabel.textContent = 'Copy Profile URL';
        }, 2200);
      }
    });
  }

  // Global keyboard navigation for overlays
  document.addEventListener('keydown', (event) => {
    const dossierOpen = dossierOverlay && !dossierOverlay.hidden;
    const creatorOpen = creatorOverlay && !creatorOverlay.hidden;

    if (event.key === 'Escape') {
      if (dossierOpen) {
        event.preventDefault();
        closeDossier();
      } else if (creatorOpen) {
        event.preventDefault();
        closeCreatorCard();
      } else if (navToggle && navToggle.getAttribute('aria-expanded') === 'true') {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
        if (mobileNav) mobileNav.hidden = true;
        navToggle.focus();
      }
      return;
    }

    if (dossierOpen) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderDossier(activeProjectIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderDossier(activeProjectIndex + 1);
      }
    }
  });
})();
