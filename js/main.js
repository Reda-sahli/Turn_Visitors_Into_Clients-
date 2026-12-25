/* ==========================================================================
   Sahlireda </> — Main Interactive Engine (Pure Vanilla JS)
   Features:
   - Dark / Light Theme Switcher (localStorage)
   - AR / FR / EN i18n + Dynamic Bootstrap 5 RTL/LTR Stylesheet Swap
   - Typing Effect & Animated Counters
   - Scroll-Triggered Reveal Animations (IntersectionObserver)
   - 24-Project Filter, Pagination (Load More / Show All) & Modal
   - Interactive WhatsApp Quick Brief Builder
   ========================================================================== */

(() => {
  "use strict";

  const BOOTSTRAP_RTL_URL =
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css";
  const BOOTSTRAP_LTR_URL =
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";

  const STORAGE_LANG = "sahlireda_lang";
  const STORAGE_THEME = "sahlireda_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG) || "ar";
  if (!TRANSLATIONS[currentLang]) currentLang = "ar";

  let currentTheme = localStorage.getItem(STORAGE_THEME) || "dark";
  let currentFilter = "all";
  let visibleCount = 6;
  const LOAD_STEP = 6;

  // Typing animation state
  let typingTimer = null;
  let typingWordIdx = 0;
  let typingCharIdx = 0;
  let typingDeleting = false;

  // Builder state
  let selectedService = "landing";
  let selectedGoal = "sales";

  // Helper: nested key lookup
  function t(path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), TRANSLATIONS[currentLang]);
  }

  // Helper: build WhatsApp URL
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${CONTACT_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  /* ----------------------------------------------------------------------
     1. THEME ENGINE (Dark default / Light toggle)
     ---------------------------------------------------------------------- */
  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem(STORAGE_THEME, currentTheme);

    document.querySelectorAll(".theme-toggle i").forEach((icon) => {
      icon.className = currentTheme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    });
  }

  function initTheme() {
    applyTheme(currentTheme);
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    });
  }

  /* ----------------------------------------------------------------------
     2. I18N + DYNAMIC RTL/LTR BOOTSTRAP SWAP
     ---------------------------------------------------------------------- */
  function updatePricing() {
    const cur = PRICING_CONFIG.currency[currentLang] || "";
    const landingEl = document.getElementById("price-landing");
    const wpEl = document.getElementById("price-wordpress");
    const customEl = document.getElementById("price-custom");

    if (landingEl) {
      landingEl.textContent = currentLang === "en" ? PRICING_CONFIG.landing.en : `${PRICING_CONFIG.landing[currentLang]} ${cur}`;
    }
    if (wpEl) {
      wpEl.textContent = currentLang === "en" ? PRICING_CONFIG.wordpress.en : `${PRICING_CONFIG.wordpress[currentLang]} ${cur}`;
    }
    if (customEl) {
      customEl.textContent = currentLang === "en" ? PRICING_CONFIG.custom.en : `${PRICING_CONFIG.custom[currentLang]} ${cur}`;
    }
  }

  function updateWhatsAppLinks() {
    const generalMsg = t("builder.waGeneral") || "Hello Sahlireda!";
    const generalUrl = buildWhatsAppUrl(generalMsg);
    document.querySelectorAll(".js-wa-general").forEach((el) => {
      el.setAttribute("href", generalUrl);
    });
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = "ar";
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG, lang);

    const isRTL = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    // Swap Bootstrap RTL / LTR stylesheet dynamically
    const bsLink = document.getElementById("bootstrap-css");
    const targetHref = isRTL ? BOOTSTRAP_RTL_URL : BOOTSTRAP_LTR_URL;
    if (bsLink && bsLink.getAttribute("href") !== targetHref) {
      bsLink.setAttribute("href", targetHref);
    }

    // Active language button state
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // Update plain text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });

    // Update rich HTML elements
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const value = t(el.dataset.i18nHtml);
      if (typeof value === "string") el.innerHTML = value;
    });

    // Update input placeholder
    const noteInput = document.getElementById("builderNote");
    if (noteInput) {
      noteInput.placeholder = t("builder.placeholder") || "";
    }

    updatePricing();
    updateWhatsAppLinks();
    restartTyping();
    renderFilters();
    renderProjects();
    updateBuilderPreview();
  }

  function initLanguageSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
      });
    });
  }

  /* ----------------------------------------------------------------------
     3. HERO TYPING EFFECT
     ---------------------------------------------------------------------- */
  function restartTyping() {
    if (typingTimer) clearTimeout(typingTimer);
    typingWordIdx = 0;
    typingCharIdx = 0;
    typingDeleting = false;
    runTypingStep();
  }

  function runTypingStep() {
    const el = document.getElementById("typingText");
    const words = t("hero.typingWords");
    if (!el || !Array.isArray(words) || words.length === 0) return;

    const currentWord = words[typingWordIdx % words.length];
    if (!typingDeleting) {
      typingCharIdx++;
      el.textContent = currentWord.slice(0, typingCharIdx);
      if (typingCharIdx === currentWord.length) {
        typingDeleting = true;
        typingTimer = setTimeout(runTypingStep, 1750);
        return;
      }
      typingTimer = setTimeout(runTypingStep, 55);
    } else {
      typingCharIdx--;
      el.textContent = currentWord.slice(0, typingCharIdx);
      if (typingCharIdx === 0) {
        typingDeleting = false;
        typingWordIdx = (typingWordIdx + 1) % words.length;
        typingTimer = setTimeout(runTypingStep, 300);
        return;
      }
      typingTimer = setTimeout(runTypingStep, 30);
    }
  }

  /* ----------------------------------------------------------------------
     4. SCROLL REVEAL, PROGRESS BAR, NAVBAR & COUNTERS
     ---------------------------------------------------------------------- */
  function initScrollEffects() {
    const progressBar = document.getElementById("scroll-progress");
    const nav = document.getElementById("mainNav");

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar && docHeight > 0) {
          progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
        }
        if (nav) {
          nav.classList.toggle("scrolled", scrollTop > 24);
        }
      },
      { passive: true }
    );

    // Reveal IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Animated Counters
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10) || 0;
            const duration = 1100;
            const start = performance.now();

            function tick(now) {
              const progress = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.round(eased * target);
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll(".counter").forEach((el) => counterObserver.observe(el));

    // Auto-collapse mobile navbar on link click
    const navCollapse = document.getElementById("navbarContent");
    if (navCollapse) {
      navCollapse.querySelectorAll("a.nav-link, .btn-nav-wa").forEach((link) => {
        link.addEventListener("click", () => {
          if (navCollapse.classList.contains("show") && window.bootstrap) {
            const instance = bootstrap.Collapse.getInstance(navCollapse);
            if (instance) instance.hide();
          }
        });
      });
    }
  }

  /* ----------------------------------------------------------------------
     5. PORTFOLIO — 24 PROJECTS FILTER, LOAD MORE & MODAL
     ---------------------------------------------------------------------- */
  function getCategoryLabel(cat) {
    const map = {
      all: t("portfolio.filterAll"),
      custom: t("portfolio.filterCustom"),
      ecommerce: t("portfolio.filterEcommerce"),
      landing: t("portfolio.filterLanding"),
      wordpress: t("portfolio.filterWordpress")
    };
    return map[cat] || cat;
  }

  function renderFilters() {
    const container = document.getElementById("portfolioFilters");
    if (!container) return;

    const counts = {
      all: PROJECTS.length,
      custom: PROJECTS.filter((p) => p.category === "custom").length,
      ecommerce: PROJECTS.filter((p) => p.category === "ecommerce").length,
      landing: PROJECTS.filter((p) => p.category === "landing").length,
      wordpress: PROJECTS.filter((p) => p.category === "wordpress").length
    };

    const categories = ["all", "custom", "ecommerce", "landing", "wordpress"];
    container.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="filter-btn ${currentFilter === cat ? "active" : ""}" data-filter="${cat}">
        ${getCategoryLabel(cat)} <span class="opacity-75">(${counts[cat]})</span>
      </button>
    `
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        visibleCount = 6;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("portfolioGrid");
    const statusEl = document.getElementById("portfolioCountStatus");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    const showAllBtn = document.getElementById("showAllBtn");
    if (!grid) return;

    const filtered =
      currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    const toShow = filtered.slice(0, visibleCount);

    grid.innerHTML = toShow
      .map((project) => {
        const title = project.title[currentLang] || project.title.en;
        const desc = project.desc[currentLang] || project.desc.en;
        const catLabel = getCategoryLabel(project.category);

        const visualMarkup = project.image
          ? `<img src="${project.image}" alt="${title}" loading="lazy">`
          : `
            <div class="mini-browser">
              <div class="mini-browser-top">
                <div class="mini-dots"><span></span><span></span><span></span></div>
                <i class="bi bi-arrows-fullscreen small opacity-75"></i>
              </div>
              <div class="project-icon-center"><i class="bi ${project.icon}"></i></div>
              <div class="mini-wire-bars"><span></span><span></span><span></span></div>
            </div>
          `;

        const techHtml = project.tech
          .slice(0, 3)
          .map((item) => `<span class="tech-badge">${item}</span>`)
          .join("");

        return `
          <div class="col-md-6 col-lg-4">
            <article class="project-card" data-project-id="${project.id}" role="button" tabindex="0" aria-label="${title}">
              <div class="project-preview" style="background: ${project.gradient};">
                ${visualMarkup}
                <span class="result-pill">${project.result}</span>
              </div>
              <div class="project-body">
                <span class="project-cat-tag">${catLabel}</span>
                <h3 class="project-title">${title}</h3>
                <p class="project-desc">${desc}</p>
                <div class="project-techs">${techHtml}</div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    // Bind click & keyboard open modal
    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(parseInt(card.dataset.projectId, 10));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    // Update status & buttons
    if (statusEl) {
      const template = t("portfolio.showing") || "Showing {shown} of {total}";
      statusEl.textContent = template
        .replace("{shown}", toShow.length)
        .replace("{total}", filtered.length);
    }

    const hasMore = toShow.length < filtered.length;
    if (loadMoreBtn) loadMoreBtn.style.display = hasMore ? "inline-flex" : "none";
    if (showAllBtn) showAllBtn.style.display = hasMore ? "inline-flex" : "none";
  }

  function initPortfolioControls() {
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    const showAllBtn = document.getElementById("showAllBtn");

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        visibleCount += LOAD_STEP;
        renderProjects();
      });
    }
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        visibleCount = PROJECTS.length;
        renderProjects();
      });
    }
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    const title = project.title[currentLang] || project.title.en;
    const challenge = project.challenge[currentLang] || project.challenge.en;
    const catLabel = getCategoryLabel(project.category);

    const catBadge = document.getElementById("modalCategoryBadge");
    const resBadge = document.getElementById("modalResultBadge");
    const visual = document.getElementById("modalVisual");
    const titleEl = document.getElementById("projectModalLabel");
    const challengeEl = document.getElementById("modalChallenge");
    const techEl = document.getElementById("modalTechStack");
    const similarBtn = document.getElementById("modalSimilarBtn");
    const demoLink = document.getElementById("modalDemoLink");

    if (catBadge) {
      catBadge.textContent = catLabel;
      catBadge.style.background = "rgba(6, 182, 212, 0.16)";
      catBadge.style.color = "#22D3EE";
    }
    if (resBadge) resBadge.textContent = project.result;
    if (visual) {
      visual.style.background = project.gradient;
      visual.innerHTML = project.image
        ? `<img src="${project.image}" alt="${title}">`
        : `<i class="bi ${project.icon}"></i>`;
    }
    if (titleEl) titleEl.textContent = title;
    if (challengeEl) challengeEl.textContent = challenge;
    if (techEl) {
      techEl.innerHTML = project.tech
        .map((item) => `<span class="tech-badge fs-6">${item}</span>`)
        .join("");
    }
    if (demoLink) demoLink.setAttribute("href", project.demoUrl || "#");
    if (similarBtn) {
      similarBtn.onclick = () => {
        const msg = (t("builder.waProjectPrefix") || "").replace("{title}", title);
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      };
    }

    const modalEl = document.getElementById("projectModal");
    if (modalEl && window.bootstrap) {
      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
  }

  /* ----------------------------------------------------------------------
     6. PACKAGE CTA WHATSAPP BUTTONS
     ---------------------------------------------------------------------- */
  function initPackageButtons() {
    document.querySelectorAll(".js-wa-package").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pkg = btn.dataset.package;
        let pkgName = pkg;
        if (pkg === "landing") pkgName = t("packages.landing.name");
        else if (pkg === "wordpress") pkgName = t("packages.wp.name");
        else if (pkg === "custom") pkgName = t("packages.custom.name");
        else if (pkg === "marketing") pkgName = t("marketing.eyebrow") + " / " + t("marketing.c1Title");

        const msg = `${t("builder.waPackagePrefix")}${pkgName}`;
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      });
    });
  }

  /* ----------------------------------------------------------------------
     7. INTERACTIVE "NOT SURE WHICH ONE?" QUICK BRIEF BUILDER
     ---------------------------------------------------------------------- */
  function getServiceText(val) {
    const map = {
      landing: t("builder.sLanding"),
      custom: t("builder.sCustom"),
      store: t("builder.sStore"),
      wordpress: t("builder.sWp"),
      marketing: t("builder.sPhoto")
    };
    return map[val] || val;
  }

  function getGoalText(val) {
    const map = {
      sales: t("builder.gSales"),
      brand: t("builder.gBrand"),
      system: t("builder.gSystem")
    };
    return map[val] || val;
  }

  function composeBuilderMessage() {
    const noteInput = document.getElementById("builderNote");
    const noteVal = noteInput ? noteInput.value.trim() : "";
    const noteLine = noteVal ? `\n${currentLang === "ar" ? "المشروع / الحساب" : currentLang === "fr" ? "Marque / Compte" : "Brand / Handle"}: ${noteVal}` : "";
    return (t("builder.waBuilderTemplate") || "")
      .replace("{service}", getServiceText(selectedService))
      .replace("{goal}", getGoalText(selectedGoal))
      .replace("{note}", noteLine);
  }

  function updateBuilderPreview() {
    const preview = document.getElementById("builderPreviewText");
    if (preview) {
      preview.textContent = composeBuilderMessage();
    }
  }

  function initProjectBuilder() {
    const serviceGroup = document.getElementById("builderServiceOptions");
    const goalGroup = document.getElementById("builderGoalOptions");
    const noteInput = document.getElementById("builderNote");
    const sendBtn = document.getElementById("sendBuilderBtn");

    if (serviceGroup) {
      serviceGroup.querySelectorAll(".builder-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          serviceGroup.querySelectorAll(".builder-pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          selectedService = pill.dataset.value;
          updateBuilderPreview();
        });
      });
    }

    if (goalGroup) {
      goalGroup.querySelectorAll(".builder-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          goalGroup.querySelectorAll(".builder-pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          selectedGoal = pill.dataset.value;
          updateBuilderPreview();
        });
      });
    }

    if (noteInput) {
      noteInput.addEventListener("input", updateBuilderPreview);
    }

    if (sendBtn) {
      sendBtn.addEventListener("click", () => {
        window.open(buildWhatsAppUrl(composeBuilderMessage()), "_blank", "noopener,noreferrer");
      });
    }
  }

  /* ----------------------------------------------------------------------
     INITIALIZE ON DOM READY
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguageSwitcher();
    initPortfolioControls();
    initPackageButtons();
    initProjectBuilder();
    applyLanguage(currentLang);
    initScrollEffects();
  });
})();
