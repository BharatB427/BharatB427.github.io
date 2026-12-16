(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function sfx(name) {
    try {
      if (window.PortfolioSFX && typeof window.PortfolioSFX[name] === "function") {
        window.PortfolioSFX[name]();
      }
    } catch (e) {}
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Sound Toggle (Web Audio Micro-SFX)
     ------------------------------------------------------------------------ */
  function initSoundToggle() {
    const btn = document.getElementById("soundToggle");
    if (!btn) return;

    function sync() {
      const active = window.PortfolioSFX ? window.PortfolioSFX.isEnabled() : false;
      btn.classList.toggle("is-muted", !active);
      btn.setAttribute("aria-pressed", String(active));
      btn.setAttribute("aria-label", active ? "Mute tactile UI sound effects" : "Enable tactile UI sound effects");
    }

    sync();
    btn.addEventListener("click", () => {
      if (window.PortfolioSFX) {
        const next = window.PortfolioSFX.toggle();
        sync();
        showToast(next ? "Tactile UI audio enabled" : "Tactile UI audio muted");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Paris CET Live Clock & Print Resume
     ------------------------------------------------------------------------ */
  function initParisClock() {
    const clockEl = document.getElementById("parisClock");
    if (!clockEl) return;
    function updateClock() {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Paris",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        clockEl.textContent = `${fmt.format(new Date())} CET`;
      } catch (e) {
        clockEl.textContent = "Paris, FR";
      }
    }
    updateClock();
    window.setInterval(updateClock, 30000);
  }

  function initPrintResume() {
    const btn = document.getElementById("printResumeBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      sfx("tick");
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     Theme Toggle ("pro" = Apple Space Black + Silver, "light" = Pure Light)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggle = document.getElementById("themeToggle");
    const label = document.getElementById("themeLabel");
    const root = document.documentElement;

    function syncLabel(theme) {
      const isLight = theme === "light";
      if (label) label.textContent = isLight ? "Pro Dark" : "Light";
      if (toggle) {
        toggle.setAttribute(
          "aria-label",
          isLight ? "Switch to Apple Pro Dark mode" : "Switch to Pure Light mode"
        );
      }
    }

    syncLabel(root.getAttribute("data-theme") || "pro");

    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") || "pro";
        const next = current === "pro" ? "light" : "pro";
        root.setAttribute("data-theme", next);
        try {
          localStorage.setItem("portfolio-theme", next);
        } catch (e) {}
        sfx("tick");
        syncLabel(next);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const btn = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;

    drawer.querySelectorAll(".mobile-link").forEach((link, idx) => {
      link.style.setProperty("--drawer-delay", `${idx * 42}ms`);
    });

    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     Hydrate Hero, Bento, Contact & Footer from PORTFOLIO_DATA
     ------------------------------------------------------------------------ */
  function hydrateStaticText() {
    document.title = data.meta.siteTitle;
    const navBrand = document.getElementById("navBrand");
    if (navBrand) navBrand.textContent = data.meta.brandMark;

    const badge = document.getElementById("availabilityBadge");
    if (badge) badge.textContent = data.meta.availabilityBadge;

    const eyebrow = document.getElementById("heroEyebrow");
    const line1 = document.getElementById("heroLine1");
    const line2 = document.getElementById("heroLine2");
    const subtitle = document.getElementById("heroSubtitle");
    const primaryCta = document.getElementById("heroPrimaryCta");
    const secondaryCta = document.getElementById("heroSecondaryCta");
    const navLinkedin = document.getElementById("navLinkedinCta");

    if (eyebrow) eyebrow.textContent = data.hero.eyebrow;
    if (line1) line1.textContent = data.hero.headlineLine1;
    if (line2) line2.textContent = data.hero.headlineLine2;
    if (subtitle) subtitle.textContent = data.hero.subheadline;
    if (primaryCta) {
      primaryCta.querySelector("span").textContent = data.hero.primaryCta.label;
      primaryCta.setAttribute("href", data.hero.primaryCta.href);
    }
    if (secondaryCta) {
      secondaryCta.querySelector("span").textContent = data.hero.secondaryCta.label;
      secondaryCta.setAttribute("href", data.hero.secondaryCta.href);
    }
    if (navLinkedin && data.contact.linkedinUrl) {
      navLinkedin.setAttribute("href", data.contact.linkedinUrl);
    }

    const factsContainer = document.getElementById("heroFacts");
    if (factsContainer && Array.isArray(data.hero.quickFacts)) {
      factsContainer.replaceChildren();
      data.hero.quickFacts.forEach((fact) => {
        const item = el("div", "fact-item");
        item.appendChild(el("span", "fact-label", fact.label));
        item.appendChild(el("span", "fact-value", fact.value));
        factsContainer.appendChild(item);
      });
    }

    // Contact & Footer
    const contactEyebrow = document.getElementById("contactEyebrow");
    const contactHeadline = document.getElementById("contactHeadline");
    const contactSubheadline = document.getElementById("contactSubheadline");
    const mailtoBtn = document.getElementById("mailtoBtn");
    const contactLinkedin = document.getElementById("contactLinkedin");
    const contactGithub = document.getElementById("contactGithub");
    const footerYear = document.getElementById("footerYear");
    const footerAuthor = document.getElementById("footerAuthor");
    const footerLinkedin = document.getElementById("footerLinkedin");
    const footerGithub = document.getElementById("footerGithub");

    if (contactEyebrow) contactEyebrow.textContent = data.contact.eyebrow;
    if (contactHeadline) contactHeadline.textContent = data.contact.headline;
    if (contactSubheadline) contactSubheadline.textContent = data.contact.subheadline;
    if (mailtoBtn) mailtoBtn.setAttribute("href", `mailto:${data.contact.email}`);
    if (contactLinkedin) contactLinkedin.setAttribute("href", data.contact.linkedinUrl);
    if (contactGithub) contactGithub.setAttribute("href", data.contact.githubUrl);
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
    if (footerAuthor) footerAuthor.textContent = data.meta.author;
    if (footerLinkedin) footerLinkedin.setAttribute("href", data.contact.linkedinUrl);
    if (footerGithub) footerGithub.setAttribute("href", data.contact.githubUrl);
  }

  /* ------------------------------------------------------------------------
     Bento Overview Grid + Animated Counters
     ------------------------------------------------------------------------ */
  function renderBento() {
    const heading = document.getElementById("bentoHeading");
    const subheading = document.getElementById("bentoSubheading");
    const grid = document.getElementById("bentoGrid");
    if (!grid) return;

    if (heading) heading.textContent = data.bento.heading;
    if (subheading) subheading.textContent = data.bento.subheading;

    grid.replaceChildren();

    // About Card
    const aboutCard = el("article", "bento-card bento-about spotlight-card reveal-up");
    const aboutTop = el("div");
    aboutTop.appendChild(el("p", "bento-kicker", "Profile Summary"));

    const profileHeader = el("div", "bento-profile-header");
    const avatarWrap = el("div", "bento-avatar");
    if (data.meta.avatarUrl) {
      const img = document.createElement("img");
      img.src = data.meta.avatarUrl;
      img.alt = data.meta.author;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        avatarWrap.textContent = data.meta.initials || "BB";
      });
      avatarWrap.appendChild(img);
    } else {
      avatarWrap.textContent = data.meta.initials || "BB";
    }
    profileHeader.appendChild(avatarWrap);

    const profileText = el("div");
    profileText.appendChild(el("h3", "", data.bento.aboutTitle));
    profileText.appendChild(el("p", "bento-profile-role", "Paris, Île-de-France · 258 connections"));
    profileHeader.appendChild(profileText);

    aboutTop.appendChild(profileHeader);
    aboutTop.appendChild(el("p", "", data.bento.aboutBody));
    aboutCard.appendChild(aboutTop);

    const metaRow = el("div", "bento-meta-row");
    metaRow.appendChild(el("span", "pill-chip", "Verified LinkedIn Profile"));
    metaRow.appendChild(el("span", "pill-chip", "Open to Work · Paris"));
    aboutCard.appendChild(metaRow);
    grid.appendChild(aboutCard);

    // Focus Card (Space Black contrast block inside Light section)
    const focusCard = el("article", "bento-card bento-focus spotlight-card reveal-up");
    focusCard.appendChild(el("p", "bento-kicker", "Core Focus Areas"));
    const focusHeading = el("h3", "", "Where I create leverage");
    focusHeading.style.margin = "0";
    focusHeading.style.fontSize = "1.4rem";
    focusHeading.style.letterSpacing = "-0.025em";
    focusCard.appendChild(focusHeading);

    const list = el("ul", "focus-list");
    data.bento.focusAreas.forEach((area) => {
      const li = el("li");
      li.appendChild(el("span", "focus-bullet"));
      li.appendChild(document.createTextNode(area));
      list.appendChild(li);
    });
    focusCard.appendChild(list);
    grid.appendChild(focusCard);

    // Stat Cards
    data.bento.stats.forEach((stat) => {
      const card = el("article", "bento-card bento-stat spotlight-card reveal-up");
      const num = el("div", "stat-number", `0${stat.suffix || ""}`);
      num.setAttribute("data-target", String(stat.value));
      num.setAttribute("data-suffix", stat.suffix || "");
      card.appendChild(num);
      card.appendChild(el("div", "stat-label", stat.label));
      card.appendChild(el("p", "stat-detail", stat.detail));
      grid.appendChild(card);
    });
  }

  function animateCounter(node) {
    if (node.dataset.animated === "true") return;
    node.dataset.animated = "true";

    const target = Number(node.getAttribute("data-target") || 0);
    const suffix = node.getAttribute("data-suffix") || "";

    if (prefersReducedMotion || target <= 0) {
      node.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      node.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Sticky Pillars Storytelling ("Craft")
     ------------------------------------------------------------------------ */
  function initPillars() {
    const stepsContainer = document.getElementById("pillarsSteps");
    const dotsContainer = document.getElementById("pillarDots");
    const visualCard = document.getElementById("pillarVisualCard");
    if (!stepsContainer || !visualCard || !Array.isArray(data.pillars)) return;

    let activeIndex = 0;
    let switchTimer = null;

    stepsContainer.replaceChildren();
    if (dotsContainer) dotsContainer.replaceChildren();

    data.pillars.forEach((pillar, idx) => {
      const step = el("article", `pillar-step${idx === 0 ? " is-active" : ""}`);
      step.setAttribute("tabindex", "0");
      step.setAttribute("data-index", String(idx));
      step.appendChild(el("span", "pillar-tag", pillar.tag));
      step.appendChild(el("h3", "", pillar.title));
      step.appendChild(el("p", "", pillar.summary));
      step.addEventListener("click", () => {
        setActivePillar(idx);
        if (window.innerWidth <= 960) {
          step.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
      step.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActivePillar(idx);
        }
      });
      stepsContainer.appendChild(step);

      if (dotsContainer) {
        const dotBtn = el("button", `device-dot-btn${idx === 0 ? " is-active" : ""}`);
        dotBtn.type = "button";
        dotBtn.setAttribute("aria-label", `Show pillar ${idx + 1}: ${pillar.title}`);
        dotBtn.addEventListener("click", () => {
          setActivePillar(idx);
          if (window.innerWidth <= 960) {
            const targetStep = stepsContainer.children[idx];
            if (targetStep) {
              targetStep.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            }
          }
        });
        dotsContainer.appendChild(dotBtn);
      }
    });

    function renderVisual(pillar) {
      const tag = document.getElementById("pillarVisualTag");
      const metric = document.getElementById("pillarVisualMetric");
      const title = document.getElementById("pillarVisualTitle");
      const caption = document.getElementById("pillarVisualCaption");
      const pipelineEl = document.getElementById("pillarPipeline");
      const pipelineDetail = document.getElementById("pillarPipelineDetail");
      const list = document.getElementById("pillarVisualList");

      if (tag) tag.textContent = pillar.tag;
      if (metric) metric.textContent = pillar.visualMetric;
      if (title) title.textContent = pillar.visualTitle;
      if (caption) caption.textContent = pillar.visualCaption;

      if (pipelineEl && Array.isArray(pillar.pipelineNodes)) {
        pipelineEl.replaceChildren();
        const activeSet = new Set(pillar.pipelineActive || [0]);
        const firstActiveIdx = pillar.pipelineActive && pillar.pipelineActive.length ? pillar.pipelineActive[0] : 0;
        if (pipelineDetail && pillar.pipelineNodes[firstActiveIdx]) {
          pipelineDetail.textContent = `> ${pillar.pipelineNodes[firstActiveIdx].label}: ${pillar.pipelineNodes[firstActiveIdx].detail}`;
        }
        pillar.pipelineNodes.forEach((node, nIdx) => {
          const btn = el("button", `pipeline-node${activeSet.has(nIdx) ? " is-highlighted" : ""}`);
          btn.type = "button";
          btn.appendChild(el("span", "pipeline-node-status", node.status));
          btn.appendChild(el("span", "pipeline-node-label", node.label));
          btn.addEventListener("click", () => {
            sfx("tick");
            pipelineEl.querySelectorAll(".pipeline-node").forEach((n, i) => {
              n.classList.toggle("is-highlighted", i === nIdx);
            });
            if (pipelineDetail) {
              pipelineDetail.textContent = `> ${node.label}: ${node.detail}`;
            }
          });
          pipelineEl.appendChild(btn);
        });
      } else if (pipelineEl) {
        pipelineEl.replaceChildren();
        if (pipelineDetail) pipelineDetail.textContent = "";
      }

      if (list) {
        list.replaceChildren();
        pillar.highlights.forEach((item) => {
          list.appendChild(el("li", "", item));
        });
      }
    }

    function setActivePillar(index, immediate) {
      if (index === activeIndex && !immediate) return;
      activeIndex = index;

      stepsContainer.querySelectorAll(".pillar-step").forEach((node, i) => {
        node.classList.toggle("is-active", i === index);
      });

      if (dotsContainer) {
        dotsContainer.querySelectorAll(".device-dot-btn").forEach((node, i) => {
          node.classList.toggle("is-active", i === index);
        });
      }

      const targetPillar = data.pillars[index];
      if (!targetPillar) return;

      if (immediate || prefersReducedMotion) {
        renderVisual(targetPillar);
        return;
      }

      visualCard.classList.add("is-switching");
      window.clearTimeout(switchTimer);
      switchTimer = window.setTimeout(() => {
        renderVisual(targetPillar);
        visualCard.classList.remove("is-switching");
      }, 170);
    }

    renderVisual(data.pillars[0]);

    // Scroll observer: vertical on desktop, horizontal snap container on mobile/tablet
    if ("IntersectionObserver" in window) {
      let stepObserver = null;

      function bindStepObserver() {
        if (stepObserver) stepObserver.disconnect();
        const isHorizontal = window.innerWidth <= 960;
        stepObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const idx = Number(entry.target.getAttribute("data-index"));
                if (!Number.isNaN(idx)) setActivePillar(idx);
              }
            });
          },
          isHorizontal
            ? { root: stepsContainer, threshold: 0.6 }
            : { rootMargin: "-38% 0px -42% 0px", threshold: 0.1 }
        );

        stepsContainer.querySelectorAll(".pillar-step").forEach((step) => {
          stepObserver.observe(step);
        });
      }

      bindStepObserver();
      let resizeTimer = null;
      window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(bindStepObserver, 180);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Experience / Education / Certifications Segmented Switcher
     ------------------------------------------------------------------------ */
  function initTimelineTabs() {
    const stage = document.getElementById("timelineStage");
    const buttons = document.querySelectorAll(".segment-btn");
    const indicator = document.querySelector(".segment-indicator");
    if (!stage || !buttons.length) return;

    function renderTab(tab) {
      stage.replaceChildren();

      if (tab === "experience") {
        data.experience.forEach((item) => {
          const card = el("article", "timeline-card reveal-up is-visible");
          const head = el("div", "timeline-head");
          head.appendChild(el("h3", "timeline-role", item.role));
          head.appendChild(el("span", "timeline-period", item.period));
          card.appendChild(head);

          card.appendChild(el("p", "timeline-org", `${item.company} · ${item.location}`));
          card.appendChild(el("p", "timeline-summary", item.summary));

          if (Array.isArray(item.bullets) && item.bullets.length) {
            const ul = el("ul", "timeline-bullets");
            item.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
            card.appendChild(ul);
          }

          if (Array.isArray(item.tags) && item.tags.length) {
            const tags = el("div", "tag-row");
            item.tags.forEach((t) => tags.appendChild(el("span", "tech-tag", t)));
            card.appendChild(tags);
          }

          stage.appendChild(card);
        });
      } else if (tab === "education") {
        data.education.forEach((edu) => {
          const card = el("article", "timeline-card reveal-up is-visible");
          const head = el("div", "timeline-head");
          head.appendChild(el("h3", "timeline-role", edu.degree));
          head.appendChild(el("span", "timeline-period", edu.period));
          card.appendChild(head);
          card.appendChild(el("p", "timeline-org", edu.institution));
          card.appendChild(el("p", "timeline-summary", edu.details));
          stage.appendChild(card);
        });
      } else if (tab === "certifications") {
        data.certifications.forEach((cert) => {
          const card = el("article", "timeline-card reveal-up is-visible");
          const head = el("div", "timeline-head");
          head.appendChild(el("h3", "timeline-role", cert.name));
          head.appendChild(el("span", "timeline-period", cert.year));
          card.appendChild(head);
          card.appendChild(el("p", "timeline-org", cert.issuer));
          if (cert.credentialUrl) {
            const link = el("a", "project-more", "View credential on LinkedIn →");
            link.href = cert.credentialUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            card.appendChild(link);
          }
          stage.appendChild(card);
        });
      }
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        sfx("tick");
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        if (indicator) {
          indicator.style.transform = `translateX(${idx * 100}%)`;
        }
        renderTab(btn.getAttribute("data-tab"));
      });
    });

    renderTab("experience");
  }

  /* ------------------------------------------------------------------------
     Shared Project / Lab Modal Sheet + Projects Grid + GitHub Telemetry
     ------------------------------------------------------------------------ */
  let openProjectModalGlobal = null;

  function initGithubTelemetry() {
    const strip = document.getElementById("githubTelemetry");
    const heroGh = document.getElementById("heroGithubStat");
    const username = (data.meta && data.meta.githubUsername) || "BharatB427";
    if (!strip) return;

    function renderStrip(repos, isLive) {
      strip.replaceChildren();
      const summary = el("div", "gh-summary");
      summary.appendChild(
        el("span", "gh-pill", isLive ? `LIVE GITHUB · @${username}` : `GITHUB · @${username}`)
      );
      if (Array.isArray(repos) && repos.length) {
        const langs = [...new Set(repos.map((r) => r.language).filter(Boolean))].slice(0, 4);
        summary.appendChild(
          el("span", "", `${repos.length} active repos${langs.length ? " · " + langs.join(" / ") : ""}`)
        );
        if (heroGh) {
          heroGh.textContent = `@${username} (${repos.length} repos)`;
        }
      } else {
        summary.appendChild(el("span", "", "Enterprise Java, Full-Stack & AI Labs"));
      }
      strip.appendChild(summary);

      if (Array.isArray(repos) && repos.length) {
        const chips = el("div", "gh-repo-chips");
        repos.slice(0, 3).forEach((repo) => {
          const a = el("a", "gh-repo-chip", `${repo.name}${repo.language ? ` [${repo.language}]` : ""}`);
          a.href = repo.html_url || `https://github.com/${username}`;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          chips.appendChild(a);
        });
        strip.appendChild(chips);
      }
    }

    const CACHE_KEY = "portfolio-gh-cache-v1";
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached && Array.isArray(cached.repos) && Date.now() - cached.ts < 3600000) {
        renderStrip(cached.repos, true);
        return;
      }
    } catch (e) {}

    renderStrip([], false);

    if (typeof fetch === "function") {
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`, {
        headers: { Accept: "application/vnd.github+json" },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((repos) => {
          if (Array.isArray(repos) && repos.length) {
            const slim = repos.map((r) => ({
              name: r.name,
              language: r.language,
              html_url: r.html_url,
            }));
            try {
              localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: slim }));
            } catch (e) {}
            renderStrip(slim, true);
          }
        })
        .catch(() => {});
    }
  }

  function initProjects() {
    const grid = document.getElementById("projectsGrid");
    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementById("modalClose");
    if (!grid || !modal) return;

    let lastFocused = null;

    function openModal(project) {
      sfx("chime");
      lastFocused = document.activeElement;
      const banner = document.getElementById("modalBanner");
      const category = document.getElementById("modalCategory");
      const title = document.getElementById("modalTitle");
      const tagline = document.getElementById("modalTagline");
      const problem = document.getElementById("modalProblem");
      const solution = document.getElementById("modalSolution");
      const impactList = document.getElementById("modalImpact");
      const stackRow = document.getElementById("modalStack");
      const linksRow = document.getElementById("modalLinks");

      if (banner) banner.style.background = project.gradient || "linear-gradient(135deg, #0a84ff 0%, #5e5ce6 100%)";
      if (category) category.textContent = `${project.category || project.tag || "Project"} · ${project.year || "2026"}`;
      if (title) title.textContent = project.title;
      if (tagline) tagline.textContent = project.tagline || project.summary || "";
      if (problem) problem.textContent = project.problem || "";
      if (solution) solution.textContent = project.solution || "";

      if (impactList) {
        impactList.replaceChildren();
        (project.impact || []).forEach((line) => impactList.appendChild(el("li", "", line)));
      }

      if (stackRow) {
        stackRow.replaceChildren();
        (project.stack || []).forEach((tech) => stackRow.appendChild(el("span", "tech-tag", tech)));
      }

      if (linksRow) {
        linksRow.replaceChildren();
        if (project.githubUrl) {
          const gh = el("a", "btn btn-primary", "View on GitHub");
          gh.href = project.githubUrl;
          gh.target = "_blank";
          gh.rel = "noopener noreferrer";
          linksRow.appendChild(gh);
        }
        if (project.liveUrl) {
          const live = el("a", "btn btn-glass", "Live Demo");
          live.href = project.liveUrl;
          live.target = "_blank";
          live.rel = "noopener noreferrer";
          linksRow.appendChild(live);
        }
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    openProjectModalGlobal = openModal;

    function closeModal() {
      sfx("dismiss");
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    grid.replaceChildren();
    data.projects.forEach((project) => {
      const card = el("button", "project-card spotlight-card reveal-up");
      card.type = "button";

      const visual = el("div", "project-visual");
      visual.style.background = project.gradient;

      const top = el("div", "project-visual-top");
      top.appendChild(el("span", "project-badge", project.category));
      top.appendChild(el("span", "", project.year));
      visual.appendChild(top);
      card.appendChild(visual);

      const body = el("div", "project-body");
      body.appendChild(el("h3", "project-title", project.title));
      body.appendChild(el("p", "project-tagline", project.tagline));

      const stack = el("div", "tag-row");
      project.stack.slice(0, 3).forEach((s) => stack.appendChild(el("span", "tech-tag", s)));
      body.appendChild(stack);

      body.appendChild(el("span", "project-more", "Inspect case study →"));
      card.appendChild(body);

      card.addEventListener("click", () => openModal(project));
      grid.appendChild(card);
    });

    // Horizontal snap carousel dots & active card scaling on mobile
    if (data.projects.length > 1 && grid.parentElement) {
      const dotsWrap = el("div", "carousel-dots");
      dotsWrap.setAttribute("aria-label", "Project slides");
      const cards = Array.from(grid.querySelectorAll(".project-card"));

      const dots = cards.map((card, idx) => {
        if (idx === 0) card.classList.add("is-carousel-active");
        const dot = el("button", `carousel-dot${idx === 0 ? " is-active" : ""}`);
        dot.type = "button";
        dot.setAttribute("aria-label", `Show project ${idx + 1}`);
        dot.addEventListener("click", () => {
          card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        });
        dotsWrap.appendChild(dot);
        return dot;
      });

      grid.parentElement.appendChild(dotsWrap);

      if ("IntersectionObserver" in window) {
        const cardObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const activeIdx = cards.indexOf(entry.target);
                cards.forEach((c, i) => c.classList.toggle("is-carousel-active", i === activeIdx));
                dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIdx));
              }
            });
          },
          { root: grid, threshold: 0.62 }
        );
        cards.forEach((c) => cardObserver.observe(c));
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    // Swipe-down-to-close gesture on mobile bottom sheet
    const sheet = document.getElementById("modalSheet");
    if (sheet) {
      let startY = 0;
      let deltaY = 0;
      let dragging = false;

      sheet.addEventListener(
        "touchstart",
        (e) => {
          if (sheet.scrollTop <= 0 && e.touches.length === 1) {
            startY = e.touches[0].clientY;
            deltaY = 0;
            dragging = true;
            sheet.style.transition = "none";
          }
        },
        { passive: true }
      );

      sheet.addEventListener(
        "touchmove",
        (e) => {
          if (!dragging) return;
          const dy = e.touches[0].clientY - startY;
          if (dy > 0) {
            deltaY = dy;
            sheet.style.transform = `translateY(${dy}px)`;
          } else {
            dragging = false;
            sheet.style.transition = "";
            sheet.style.transform = "";
          }
        },
        { passive: true }
      );

      sheet.addEventListener("touchend", () => {
        if (!dragging) return;
        dragging = false;
        sheet.style.transition = "";
        sheet.style.transform = "";
        if (deltaY > 95) {
          closeModal();
        }
        deltaY = 0;
      });
    }
  }

  /* ------------------------------------------------------------------------
     Vibecoded Projects (Brief Compact Cards)
     ------------------------------------------------------------------------ */
  function initVibecoded() {
    const grid = document.getElementById("vibecodedGrid");
    const eyebrow = document.getElementById("vibecodedEyebrow");
    const heading = document.getElementById("vibecodedHeading");
    const subheading = document.getElementById("vibecodedSubheading");
    if (!grid || !data.vibecoded) return;

    if (eyebrow) eyebrow.textContent = data.vibecoded.eyebrow;
    if (heading) heading.textContent = data.vibecoded.heading;
    if (subheading) subheading.textContent = data.vibecoded.subheading;

    grid.replaceChildren();
    data.vibecoded.items.forEach((item) => {
      const card = el("button", "vibecoded-card spotlight-card reveal-up");
      card.type = "button";

      const top = el("div", "vibecoded-top");
      top.appendChild(el("span", "vibecoded-tag", item.tag));
      top.appendChild(el("span", "vibecoded-year", item.year));
      card.appendChild(top);

      card.appendChild(el("h3", "vibecoded-title", item.title));
      card.appendChild(el("p", "vibecoded-summary", item.summary));

      if (Array.isArray(item.stack) && item.stack.length) {
        const tags = el("div", "tag-row");
        item.stack.forEach((tech) => tags.appendChild(el("span", "tech-tag", tech)));
        card.appendChild(tags);
      }

      card.appendChild(el("span", "vibecoded-more", "Open architecture & outcomes →"));
      card.addEventListener("click", () => {
        if (openProjectModalGlobal) {
          openProjectModalGlobal(item);
        }
      });

      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Filterable Skills Matrix
     ------------------------------------------------------------------------ */
  function initSkills() {
    const filtersEl = document.getElementById("skillFilters");
    const gridEl = document.getElementById("skillsGrid");
    if (!filtersEl || !gridEl) return;

    const categories = ["All", ...new Set(data.skills.map((s) => s.category))];
    let current = "All";

    function renderGrid() {
      gridEl.replaceChildren();
      const filtered =
        current === "All"
          ? data.skills
          : data.skills.filter((s) => s.category === current);

      filtered.forEach((skill) => {
        const card = el("article", "skill-card spotlight-card");
        card.appendChild(el("span", "skill-category", skill.category));
        card.appendChild(el("div", "skill-name", skill.name));
        card.appendChild(el("span", "skill-level", skill.level));
        gridEl.appendChild(card);
      });

      bindSpotlightCards();
    }

    filtersEl.replaceChildren();
    categories.forEach((cat) => {
      const btn = el("button", `filter-pill${cat === current ? " is-active" : ""}`, cat);
      btn.type = "button";
      btn.addEventListener("click", () => {
        sfx("tick");
        current = cat;
        filtersEl.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("is-active", p.textContent === cat);
        });
        renderGrid();
      });
      filtersEl.appendChild(btn);
    });

    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Copy Email Action
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const btn = document.getElementById("copyEmailBtn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const email = data.contact.email;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        sfx("success");
        showToast(`Copied ${email}`);
      } catch (e) {
        showToast(email);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Command Palette (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  function initCommandPalette() {
    const backdrop = document.getElementById("cmdPalette");
    const input = document.getElementById("cmdInput");
    const resultsEl = document.getElementById("cmdResults");
    const triggerBtn = document.getElementById("cmdBtn");
    const heroTrigger = document.getElementById("heroCmdShortcut");
    if (!backdrop || !input || !resultsEl) return;

    let selectedIdx = 0;
    let filtered = [];

    function buildCommands() {
      const items = [
        { label: "Jump to Overview", meta: "Section", run: () => document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" }) },
        { label: "Jump to Craft & Pipeline", meta: "Section", run: () => document.getElementById("pillars")?.scrollIntoView({ behavior: "smooth" }) },
        { label: "Jump to Experience & Education", meta: "Section", run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
        { label: "Jump to Projects", meta: "Section", run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
        { label: "Jump to Vibecoded Labs", meta: "Section", run: () => document.getElementById("vibecoded")?.scrollIntoView({ behavior: "smooth" }) },
        { label: "Jump to Skills Matrix", meta: "Section", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
        { label: "Toggle Pro Dark / Pure Light Theme", meta: "Action", run: () => document.getElementById("themeToggle")?.click() },
        { label: "Toggle Tactile UI Audio", meta: "Action", run: () => document.getElementById("soundToggle")?.click() },
        { label: "Copy Email Address", meta: "Action", run: () => document.getElementById("copyEmailBtn")?.click() },
        { label: "Print / Save PDF Resume", meta: "Action", run: () => window.print() },
      ];

      (data.projects || []).forEach((p) => {
        items.push({
          label: `Project: ${p.title}`,
          meta: p.category,
          run: () => openProjectModalGlobal && openProjectModalGlobal(p),
        });
      });

      (data.vibecoded?.items || []).forEach((v) => {
        items.push({
          label: `Lab: ${v.title}`,
          meta: v.tag,
          run: () => openProjectModalGlobal && openProjectModalGlobal(v),
        });
      });

      return items;
    }

    function renderResults() {
      resultsEl.replaceChildren();
      if (!filtered.length) {
        resultsEl.appendChild(el("div", "cmd-empty", "No matching commands or projects."));
        return;
      }
      if (selectedIdx >= filtered.length) selectedIdx = 0;
      if (selectedIdx < 0) selectedIdx = filtered.length - 1;

      filtered.forEach((cmd, idx) => {
        const row = el("button", `cmd-item${idx === selectedIdx ? " is-selected" : ""}`);
        row.type = "button";
        row.setAttribute("role", "option");
        row.appendChild(el("span", "", cmd.label));
        row.appendChild(el("span", "cmd-item-meta", cmd.meta));
        row.addEventListener("click", () => {
          close();
          sfx("tick");
          cmd.run();
        });
        resultsEl.appendChild(row);
      });
    }

    function filterCommands() {
      const q = input.value.trim().toLowerCase();
      const all = buildCommands();
      filtered = q
        ? all.filter((c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q))
        : all.slice(0, 8);
      selectedIdx = 0;
      renderResults();
    }

    function open() {
      sfx("chime");
      input.value = "";
      filterCommands();
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      window.setTimeout(() => input.focus(), 20);
    }

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (triggerBtn) triggerBtn.addEventListener("click", open);
    if (heroTrigger) heroTrigger.addEventListener("click", open);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    input.addEventListener("input", filterCommands);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % Math.max(filtered.length, 1);
        renderResults();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1);
        renderResults();
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        const chosen = filtered[selectedIdx];
        close();
        sfx("tick");
        chosen.run();
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("is-open")) {
          close();
        } else {
          open();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Spotlight Pointer Sheen
     ------------------------------------------------------------------------ */
  function bindSpotlightCards() {
    if (prefersReducedMotion) return;
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound === "true") return;
      card.dataset.spotlightBound = "true";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Choreography (Progress bar, Hero Parallax, Reveal Observers)
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const progressEl = document.getElementById("scrollProgress");
    const heroStage = document.getElementById("heroStage");
    const heroSection = document.getElementById("hero");

    let ticking = false;

    function updateScroll() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

      if (progressEl) {
        progressEl.style.transform = `scaleX(${ratio})`;
      }

      if (!prefersReducedMotion && heroStage && heroSection) {
        const heroHeight = heroSection.offsetHeight || window.innerHeight;
        const heroProgress = Math.min(Math.max(scrollY / heroHeight, 0), 1);
        const translateY = heroProgress * 44;
        const opacity = Math.max(1 - heroProgress * 1.15, 0);

        heroStage.style.transform = `translate3d(0, ${translateY}px, 0)`;
        heroStage.style.opacity = String(opacity);
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );
    updateScroll();

    // IntersectionObserver for reveal-up, staggered cards, stat counters, and active nav links
    if ("IntersectionObserver" in window) {
      document
        .querySelectorAll(".bento-grid, .projects-grid, .vibecoded-grid, .skills-grid")
        .forEach((group) => {
          group.querySelectorAll(".reveal-up").forEach((item, idx) => {
            item.style.setProperty("--stagger", `${Math.min(idx * 65, 260)}ms`);
          });
        });

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              entry.target.querySelectorAll(".stat-number").forEach(animateCounter);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -12px 0px" }
      );

      document.querySelectorAll(".reveal-up").forEach((elNode) => {
        revealObserver.observe(elNode);
      });

      // Touch/handheld scroll-center spotlight glow (since touch screens have no mouse hover)
      const isTouchLike = window.matchMedia("(hover: none)").matches || window.innerWidth <= 960;
      if (isTouchLike && !prefersReducedMotion) {
        const focusObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              entry.target.classList.toggle("is-in-focus", entry.isIntersecting);
            });
          },
          { rootMargin: "-30% 0px -30% 0px", threshold: 0.18 }
        );

        document.querySelectorAll(".spotlight-card").forEach((card) => {
          focusObserver.observe(card);
        });
      }

      // Active navigation section highlight
      const navLinks = document.querySelectorAll(".nav-link");
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );

      document.querySelectorAll("main section[id]").forEach((sec) => {
        sectionObserver.observe(sec);
      });
    } else {
      document.querySelectorAll(".reveal-up").forEach((node) => node.classList.add("is-visible"));
      document.querySelectorAll(".stat-number").forEach(animateCounter);
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initTheme();
  initSoundToggle();
  initParisClock();
  initPrintResume();
  initMobileMenu();
  hydrateStaticText();
  renderBento();
  initPillars();
  initTimelineTabs();
  initProjects();
  initGithubTelemetry();
  initVibecoded();
  initSkills();
  initCopyEmail();
  initCommandPalette();
  bindSpotlightCards();
  initScrollEffects();

  function updateOverflowCheck() {
    document.documentElement.dataset.overflowX = String(
      document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
  }
  updateOverflowCheck();
  window.addEventListener("resize", updateOverflowCheck, { passive: true });
})();
