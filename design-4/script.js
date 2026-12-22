(() => {
  "use strict";

  const SECTORS = {
    "high-rise": {
      id: "high-rise",
      tabId: "tab-high-rise",
      title: "Meridian Horizon Tower",
      summary:
        "A 42-floor commercial and mixed-use high-rise engineered around a central reinforced concrete core with post-tensioned flat slabs to maximize clear leasing heights and control lateral drift under wind and seismic loads.",
      image: "../assets/skyscraper.png",
      alt: "Meridian Horizon Tower completed glass and sculptural concrete high-rise exterior",
      caption: "Meridian Horizon Tower: Completed exterior",
      altImage: "../assets/construction.png",
      altImageAlt: "High-rise tower under construction showing reinforced concrete core and steel framing",
      altCaption: "Meridian Horizon Tower: Core and structural frame",
      metrics: [
        ["Gross floor area", "88,000 m²"],
        ["Height / floors", "42 floors"],
        ["Primary system", "RC core + PT slabs"],
        ["Principal scope", "Lateral optimization & delivery"],
      ],
      standards: [
        [
          "ASCE 7 Wind & Seismic",
          "Lateral drift control, wind-tunnel pressure calibration, and response-spectrum verification.",
        ],
        [
          "ACI 318 Structural Concrete",
          "High-strength core wall coupling beams and tendon stressing sequences for post-tensioned slabs.",
        ],
        [
          "NFPA 5000 / IBC Life Safety",
          "Pressurized egress cores, fire-rated shaft coordination, and facade curtain-wall spandrel seals.",
        ],
      ],
    },
    hospitals: {
      id: "hospitals",
      tabId: "tab-hospitals",
      title: "Al-Noor Regional Medical City",
      summary:
        "A 350-bed tertiary hospital campus coordinating clinical planning, acute structural spans, and life-safety MEP systems to support uninterrupted inpatient care, surgical theaters, and isolation suites.",
      image: "../assets/hospital.png",
      alt: "Al-Noor Regional Medical City limestone and structural glass exterior facade",
      caption: "Al-Noor Regional Medical City: Acute care pavilion",
      metrics: [
        ["Gross floor area", "62,000 m²"],
        ["Clinical capacity", "350 inpatient beds"],
        ["Primary focus", "Clinical MEP & life safety"],
        ["Principal scope", "Design leadership & commissioning"],
      ],
      standards: [
        [
          "ASHRAE 170 Ventilation",
          "Negative- and positive-pressure room cascades, HEPA surgical suites, and dedicated exhaust redundancy.",
        ],
        [
          "NFPA 99 / 101 Health Care",
          "Essential electrical systems, medical gas zone valves, and smoke-compartment horizontal egress.",
        ],
        [
          "HTM 03-01 & 02-01 Guidance",
          "Specialist ventilation verification, manifold backup sizing, and infection-control maintenance access.",
        ],
      ],
    },
    medcenters: {
      id: "medcenters",
      tabId: "tab-medcenters",
      title: "Apex Diagnostics & Surgical Center",
      summary:
        "An 18,500 m² outpatient surgical and diagnostic facility built around vibration-isolated heavy imaging bays, shielded procedural rooms, and zero-downtime power backup for critical equipment.",
      image: "../assets/medcenter.png",
      alt: "Apex Specialized Diagnostics and Surgical Center cantilevered canopy and stone-and-glass facade",
      caption: "Apex Diagnostics & Surgical Center: Entry forecourt",
      metrics: [
        ["Gross floor area", "18,500 m²"],
        ["Imaging resilience", "Vibration-isolated slabs"],
        ["Power architecture", "N+1 generator & UPS"],
        ["Principal scope", "Structural & MEP integration"],
      ],
      standards: [
        [
          "VC-D / VC-E Vibration Criteria",
          "Structurally isolated mat foundations and tuned slab stiffness for MRI and high-precision imaging.",
        ],
        [
          "IEEE / NFPA 110 Backup Power",
          "Automatic transfer switching, dual-feeder redundancy, and zero-downtime UPS bridging for theaters.",
        ],
        [
          "Radiation & Clinical Shielding",
          "Lead-lined structural interfaces, controlled service penetrations, and ASHRAE 170 air balancing.",
        ],
      ],
    },
    compounds: {
      id: "compounds",
      tabId: "tab-compounds",
      title: "Palm Crest Masterplanned Compound",
      summary:
        "A 140-acre residential community delivering 620 villas and residences with full civil infrastructure, balanced earthworks, potable and drainage networks, internal arterial roads, and phased utility handover.",
      image: "../assets/compound.png",
      alt: "Aerial perspective of Palm Crest Masterplanned Compound with villas, boulevards, and central park",
      caption: "Palm Crest Masterplanned Compound: Aerial masterplan",
      metrics: [
        ["Site footprint", "140 acres"],
        ["Residential yield", "620 villas & residences"],
        ["Civil systems", "Roads, utilities & grading"],
        ["Principal scope", "Phased infrastructure delivery"],
      ],
      standards: [
        [
          "AASHTO Roadway Geometry",
          "Boulevard alignment, pedestrian-priority junctions, and emergency-service turning templates.",
        ],
        [
          "HEC-22 Stormwater Control",
          "Cut-and-fill watershed balancing, detention basins, and overland flood-routing protection.",
        ],
        [
          "AWWA / IPC Utility Networks",
          "Looped potable mains, gravity sewerage coordination, irrigation recycling, and staged plot tie-ins.",
        ],
      ],
    },
  };

  const GATE_NOTES = {
    all: "<strong>Active gate view:</strong> Showing full end-to-end oversight across four disciplines and four mandatory stage gates.",
    concept:
      "<strong>Concept &amp; Feasibility gate:</strong> Confirm framing, site grading, egress cores, and plantroom footprints before schematic freeze.",
    coordination:
      "<strong>Multidisciplinary Coordination gate:</strong> Resolve structural, architectural, civil, and MEP clashes prior to issued-for-construction sets.",
    ve: "<strong>Value Engineering gate:</strong> Test material, tendon, facade, and plant alternatives without eroding safety factors or clinical redundancy.",
    qa: "<strong>Site QA/QC &amp; Handover gate:</strong> Close inspection logs, pressure/TAB certifications, and municipal dossiers before occupancy.",
  };

  const SECTOR_KEYS = Object.keys(SECTORS);
  let activeSector = "high-rise";
  let activeView = "primary";

  const sectorTabs = Array.from(document.querySelectorAll("[data-sector-tab]"));
  const sectorJumps = Array.from(document.querySelectorAll("[data-sector-jump]"));
  const triptychPanels = Array.from(document.querySelectorAll("[data-triptych-target]"));
  const sectorPanel = document.querySelector("[data-sector-panel]");
  const sectorImage = document.querySelector("[data-sector-image]");
  const sectorFigLabel = document.querySelector("[data-sector-fig-label]");
  const sectorTitle = document.querySelector("[data-sector-title]");
  const sectorSummary = document.querySelector("[data-sector-summary]");
  const sectorMetrics = document.querySelector("[data-sector-metrics]");
  const sectorStandards = document.querySelector("[data-sector-standards]");
  const viewSwitch = document.querySelector("[data-view-switch]");
  const viewBtns = Array.from(document.querySelectorAll("[data-view-btn]"));

  function clearAndBuildMetrics(container, rows) {
    container.innerHTML = "";
    rows.forEach(([label, value]) => {
      const cell = document.createElement("div");
      cell.className = "spec-cell";
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      if (/\d/.test(value)) dd.className = "tabular";
      cell.append(dt, dd);
      container.appendChild(cell);
    });
  }

  function clearAndBuildStandards(container, items) {
    container.innerHTML = "";
    items.forEach(([title, desc]) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = title;
      const span = document.createElement("span");
      span.textContent = desc;
      li.append(strong, span);
      container.appendChild(li);
    });
  }

  function applySectorImage(data) {
    const showAlt = activeView === "alt" && Boolean(data.altImage);
    sectorImage.src = showAlt ? data.altImage : data.image;
    sectorImage.alt = showAlt ? data.altImageAlt : data.alt;
    sectorFigLabel.textContent = showAlt ? data.altCaption : data.caption;

    viewBtns.forEach((btn) => {
      const isSelected = btn.dataset.viewBtn === (showAlt ? "alt" : "primary");
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  }

  function setActiveSector(key, { scrollToSection = false } = {}) {
    const data = SECTORS[key];
    if (!data) return;

    activeSector = key;
    activeView = "primary";

    sectorTabs.forEach((tab) => {
      const isMatch = tab.dataset.sectorTab === key;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      tab.tabIndex = isMatch ? 0 : -1;
    });

    sectorJumps.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sectorJump === key);
    });

    triptychPanels.forEach((panel) => {
      const isMatch = panel.dataset.triptychTarget === key;
      panel.classList.toggle("is-active", isMatch);
      panel.setAttribute("aria-pressed", String(isMatch));
    });

    sectorPanel.setAttribute("aria-labelledby", data.tabId);
    sectorPanel.classList.add("is-switching");

    window.setTimeout(() => {
      sectorTitle.textContent = data.title;
      sectorSummary.textContent = data.summary;
      clearAndBuildMetrics(sectorMetrics, data.metrics);
      clearAndBuildStandards(sectorStandards, data.standards);
      viewSwitch.hidden = !data.altImage;
      applySectorImage(data);
      sectorPanel.classList.remove("is-switching");
    }, 90);

    if (scrollToSection) {
      const section = document.getElementById("sectors");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  sectorTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActiveSector(tab.dataset.sectorTab);
    });

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % SECTOR_KEYS.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + SECTOR_KEYS.length) % SECTOR_KEYS.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = SECTOR_KEYS.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        const nextTab = sectorTabs[nextIndex];
        nextTab.focus();
        setActiveSector(nextTab.dataset.sectorTab);
      }
    });
  });

  sectorJumps.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveSector(btn.dataset.sectorJump);
    });
  });

  triptychPanels.forEach((panel) => {
    panel.addEventListener("click", () => {
      setActiveSector(panel.dataset.triptychTarget, { scrollToSection: true });
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = SECTORS[activeSector];
      if (!data || !data.altImage) return;
      activeView = btn.dataset.viewBtn;
      applySectorImage(data);
    });
  });

  // Governance phase highlight filter
  const phaseBtns = Array.from(document.querySelectorAll("[data-phase-filter]"));
  const matrix = document.querySelector("[data-governance-matrix]");
  const gateText = document.querySelector("[data-gate-text]");

  phaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const phase = btn.dataset.phaseFilter;

      phaseBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      const cells = matrix.querySelectorAll("[data-col]");
      if (phase === "all") {
        matrix.classList.remove("is-filtered");
        cells.forEach((cell) => cell.classList.remove("is-highlighted"));
      } else {
        matrix.classList.add("is-filtered");
        cells.forEach((cell) => {
          cell.classList.toggle("is-highlighted", cell.dataset.col === phase);
        });
      }

      gateText.innerHTML = GATE_NOTES[phase] || GATE_NOTES.all;
    });
  });

  // Copy helper
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    helper.remove();
    return ok;
  }

  const copyEmailBtn = document.querySelector("[data-copy-email]");
  const copyLabel = document.querySelector("[data-copy-label]");
  const copyStatus = document.querySelector("[data-copy-status]");
  const iconCopy = copyEmailBtn?.querySelector(".icon-copy");
  const iconCheck = copyEmailBtn?.querySelector(".icon-check");
  let emailTimer = null;

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copyEmail;
      try {
        await copyText(email);
        copyEmailBtn.classList.add("is-copied");
        if (copyLabel) copyLabel.textContent = "Copied";
        if (iconCopy) iconCopy.setAttribute("hidden", "");
        if (iconCheck) iconCheck.removeAttribute("hidden");
        copyStatus.textContent = "Email address copied to clipboard.";
      } catch {
        copyStatus.textContent = `Copy unavailable — use ${email} directly.`;
      }
      window.clearTimeout(emailTimer);
      emailTimer = window.setTimeout(() => {
        copyEmailBtn.classList.remove("is-copied");
        if (copyLabel) copyLabel.textContent = "Copy email";
        if (iconCopy) iconCopy.removeAttribute("hidden");
        if (iconCheck) iconCheck.setAttribute("hidden", "");
        copyStatus.textContent = "";
      }, 2800);
    });
  }

  // Inquiry form validation & preview confirmation
  const inquiryForm = document.querySelector("[data-inquiry-form]");
  const formConfirmation = document.querySelector("[data-form-confirmation]");

  function setFieldError(name, message) {
    const input = inquiryForm.elements[name];
    const errorEl = inquiryForm.querySelector(`[data-error-for="${name}"]`);
    if (errorEl) errorEl.textContent = message;
    if (input) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
    }
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameVal = inquiryForm.elements.name.value.trim();
      const orgVal = inquiryForm.elements.organization.value.trim();
      const sectorVal = inquiryForm.elements.sector.value;
      const briefVal = inquiryForm.elements.brief.value.trim();

      let valid = true;
      if (!nameVal) {
        setFieldError("name", "Enter your full name.");
        valid = false;
      } else {
        setFieldError("name", "");
      }

      if (briefVal.length < 10) {
        setFieldError("brief", "Provide a short scope note (at least 10 characters).");
        valid = false;
      } else {
        setFieldError("brief", "");
      }

      if (!valid) {
        formConfirmation.hidden = true;
        const firstInvalid = inquiryForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const orgFragment = orgVal ? ` from ${orgVal}` : "";
      formConfirmation.textContent = `Inquiry draft ready for ${nameVal}${orgFragment} (${sectorVal}). Because this is a static design concept, connect the form to your preferred mail handler to send live messages.`;
      formConfirmation.hidden = false;
      inquiryForm.reset();
    });
  }

  // Mobile navigation toggle
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  const mobileLinks = Array.from(document.querySelectorAll("[data-mobile-link]"));

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) setMobileMenu(false);
    });
  }

  // Creator Studio Drawer (Mahmoud Hazem)
  const openCreatorBtn = document.querySelector("[data-open-creator]");
  const closeCreatorBtn = document.querySelector("[data-close-creator]");
  const creatorDrawer = document.querySelector("[data-creator-drawer]");
  const creatorBackdrop = document.querySelector("[data-creator-backdrop]");
  const copyGithubBtn = document.querySelector("[data-copy-github]");
  const githubLabel = document.querySelector("[data-github-label]");
  const githubStatus = document.querySelector("[data-github-status]");
  let lastFocusedElement = null;
  let githubTimer = null;

  function openDrawer() {
    if (!creatorDrawer || !creatorBackdrop) return;
    lastFocusedElement = document.activeElement;
    creatorBackdrop.hidden = false;
    creatorDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    closeCreatorBtn?.focus();
  }

  function closeDrawer() {
    if (!creatorDrawer || !creatorBackdrop) return;
    creatorBackdrop.hidden = true;
    creatorDrawer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (openCreatorBtn) openCreatorBtn.addEventListener("click", openDrawer);
  if (closeCreatorBtn) closeCreatorBtn.addEventListener("click", closeDrawer);
  if (creatorBackdrop) creatorBackdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (creatorDrawer && !creatorDrawer.hidden) {
        closeDrawer();
      } else if (mobileNav && !mobileNav.hidden) {
        setMobileMenu(false);
      }
    }

    if (event.key === "Tab" && creatorDrawer && !creatorDrawer.hidden) {
      const focusable = Array.from(
        creatorDrawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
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

  if (copyGithubBtn) {
    copyGithubBtn.addEventListener("click", async () => {
      const url = copyGithubBtn.dataset.copyGithub;
      try {
        await copyText(url);
        if (githubLabel) githubLabel.textContent = "Copied";
        githubStatus.textContent = "GitHub profile URL copied to clipboard.";
      } catch {
        githubStatus.textContent = `Copy unavailable — visit ${url}`;
      }
      window.clearTimeout(githubTimer);
      githubTimer = window.setTimeout(() => {
        if (githubLabel) githubLabel.textContent = "Copy GitHub URL";
        githubStatus.textContent = "";
      }, 2800);
    });
  }
})();
