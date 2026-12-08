/**
 * ============================================================================
 * FIRST TECH CHALLENGE VIETNAM 2026–2027 — INTERACTIVE CONTROLLER
 * ============================================================================
 */

(function () {
  const DATA = window.FTC_DATA;
  let lang = localStorage.getItem("ftc_lang") || "vi";
  let activeTab = "auto";
  let checklistState = JSON.parse(localStorage.getItem("ftc_checklist") || "{}");

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 3000);
  }

  function openModal() {
    $("#register-modal").classList.add("open");
    $("#register-modal").setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    $("#register-modal").classList.remove("open");
    $("#register-modal").setAttribute("aria-hidden", "true");
  }

  function toggleDrawer(force) {
    const drawer = $("#mobile-drawer");
    const next = typeof force === "boolean" ? force : !drawer.classList.contains("open");
    drawer.classList.toggle("open", next);
    drawer.setAttribute("aria-hidden", String(!next));
  }

  function updateCountdown() {
    const target = new Date(DATA.countdownTargetISO).getTime();
    const diff = Math.max(0, target - Date.now());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    $("#cd-days").textContent = String(days).padStart(2, "0");
    $("#cd-hours").textContent = String(hours).padStart(2, "0");
    $("#cd-mins").textContent = String(mins).padStart(2, "0");
    $("#cd-secs").textContent = String(secs).padStart(2, "0");
  }

  function renderSeasonTab(t) {
    const tab = t.season.tabs.find((x) => x.id === activeTab) || t.season.tabs[0];
    $("#season-tabs").innerHTML = t.season.tabs
      .map(
        (item) => `
        <button type="button" class="tab-btn ${item.id === tab.id ? "active" : ""}" data-tab="${item.id}">
          ${item.label}
        </button>`
      )
      .join("");

    $("#season-tab-panel").innerHTML = `
      <h3>${tab.title}</h3>
      <p>${tab.desc}</p>
      <ul class="tab-bullets">
        ${tab.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    `;

    $$("#season-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderSeasonTab(DATA.i18n[lang]);
      });
    });
  }

  function renderChecklist(t) {
    const items = t.start.checklistItems;
    const doneCount = items.filter((_, idx) => checklistState[idx]).length;
    $("#checklist-progress").textContent = `${doneCount} / ${items.length}`;

    $("#checklist-items").innerHTML = items
      .map(
        (text, idx) => `
        <label class="check-row ${checklistState[idx] ? "checked" : ""}">
          <input type="checkbox" data-check-idx="${idx}" ${checklistState[idx] ? "checked" : ""} />
          <span>${text}</span>
        </label>`
      )
      .join("");

    $$("[data-check-idx]").forEach((input) => {
      input.addEventListener("change", () => {
        checklistState[input.dataset.checkIdx] = input.checked;
        localStorage.setItem("ftc_checklist", JSON.stringify(checklistState));
        renderChecklist(DATA.i18n[lang]);
      });
    });
  }

  function renderAll() {
    const t = DATA.i18n[lang];
    document.documentElement.lang = lang;

    // Banner & Nav
    $("#banner-text").textContent = t.bannerText;
    $("#banner-link").textContent = t.bannerLink;
    $("#brand-title").textContent = t.brandTitle;
    $("#brand-sub").textContent = t.brandSub;
    $("#lang-btn").textContent = lang === "vi" ? "🇻🇳 VI" : "🇬🇧 EN";
    $("#nav-register-btn").textContent = t.nav.registerBtn;

    const navItems = [
      { href: "#overview", label: t.nav.overview },
      { href: "#season", label: t.nav.season },
      { href: "#roadmap", label: t.nav.roadmap },
      { href: "#start", label: t.nav.start },
      { href: "#community", label: t.nav.community }
    ];

    $("#nav-links").innerHTML = navItems
      .map((i) => `<li><a href="${i.href}">${i.label}</a></li>`)
      .join("");

    $("#mobile-drawer").innerHTML =
      navItems.map((i) => `<a href="${i.href}" class="drawer-item">${i.label}</a>`).join("") +
      `<button type="button" class="btn btn-primary" id="drawer-reg-btn" style="margin-top: 12px;">${t.nav.registerBtn}</button>`;

    $$(".drawer-item").forEach((el) => el.addEventListener("click", () => toggleDrawer(false)));
    $("#drawer-reg-btn").addEventListener("click", () => {
      toggleDrawer(false);
      openModal();
    });

    // Hero
    $("#hero-pill").textContent = t.hero.pill;
    $("#hero-title-start").textContent = t.hero.titleStart;
    $("#hero-title-blue").textContent = t.hero.titleBlue;
    $("#hero-title-orange").textContent = t.hero.titleOrange;
    $("#hero-desc").textContent = t.hero.desc;
    $("#hero-cta-primary").textContent = t.hero.ctaPrimary;
    $("#hero-cta-secondary").textContent = t.hero.ctaSecondary;
    $("#hero-organizer").textContent = t.hero.organizer;

    $("#card-badge").textContent = t.hero.cardBadge;
    $("#emblem-title").textContent = t.hero.emblemTitle;
    $("#emblem-sub").textContent = t.hero.emblemSub;
    $("#countdown-label").textContent = t.hero.countdownLabel;
    t.hero.cdUnits.forEach((u, i) => {
      $(`#cd-unit-${i}`).textContent = u;
    });
    $("#spec-left").textContent = t.hero.specLeft;
    $("#spec-right").textContent = t.hero.specRight;

    $("#stats-strip").innerHTML = t.stats
      .map(
        (s) => `
        <div class="stat-box">
          <div class="stat-num">${s.num}</div>
          <div class="stat-label">${s.label}</div>
        </div>`
      )
      .join("");

    // Overview
    $("#overview-eyebrow").textContent = t.overview.eyebrow;
    $("#overview-title").textContent = t.overview.title;
    $("#overview-subtitle").textContent = t.overview.subtitle;
    $("#pillars-grid").innerHTML = t.overview.pillars
      .map(
        (p) => `
        <article class="pillar-card">
          <div class="pillar-icon" aria-hidden="true">${p.icon}</div>
          <h3 class="pillar-title">${p.title}</h3>
          <p class="pillar-desc">${p.desc}</p>
        </article>`
      )
      .join("");

    // Season Spotlight
    $("#season-eyebrow").textContent = t.season.eyebrow;
    $("#season-title").textContent = t.season.title;
    $("#season-subtitle").textContent = t.season.subtitle;
    renderSeasonTab(t);

    $("#docs-title").textContent = t.season.docsTitle;
    $("#docs-list").innerHTML = t.season.docs
      .map(
        (d) => `
        <a class="doc-link" href="${d.url}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="doc-link-title">${d.title}</div>
            <div class="doc-link-sub">${d.sub}</div>
          </div>
          <span>↗</span>
        </a>`
      )
      .join("");

    // Roadmap
    $("#roadmap-eyebrow").textContent = t.roadmap.eyebrow;
    $("#roadmap-title").textContent = t.roadmap.title;
    $("#roadmap-subtitle").textContent = t.roadmap.subtitle;
    $("#roadmap-grid").innerHTML = t.roadmap.steps
      .map(
        (step) => `
        <article class="roadmap-step">
          <span class="roadmap-date">${step.date}</span>
          <h3 class="roadmap-title">${step.title}</h3>
          <p class="roadmap-desc">${step.desc}</p>
        </article>`
      )
      .join("");

    // Start a Team
    $("#start-eyebrow").textContent = t.start.eyebrow;
    $("#start-title").textContent = t.start.title;
    $("#start-subtitle").textContent = t.start.subtitle;
    $("#start-steps").innerHTML = t.start.steps
      .map(
        (s, idx) => `
        <div class="step-item">
          <div class="step-num">${idx + 1}</div>
          <div>
            <div class="step-title">${s.title}</div>
            <div class="step-desc">${s.desc}</div>
          </div>
        </div>`
      )
      .join("");

    $("#checklist-title").textContent = t.start.checklistTitle;
    renderChecklist(t);

    // Community
    $("#community-eyebrow").textContent = t.community.eyebrow;
    $("#community-title").textContent = t.community.title;
    $("#community-subtitle").textContent = t.community.subtitle;
    $("#community-grid").innerHTML = t.community.cards
      .map(
        (c) => `
        <article class="community-card">
          <div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
          <a class="btn btn-outline btn-sm" href="${c.url}" target="_blank" rel="noopener noreferrer">${c.btn}</a>
        </article>`
      )
      .join("");

    // Modal
    $("#modal-title").textContent = t.modal.title;
    $("#modal-sub").textContent = t.modal.sub;
    $("#label-team").textContent = t.modal.teamLabel;
    $("#reg-team").placeholder = t.modal.teamPlaceholder;
    $("#label-role").textContent = t.modal.roleLabel;
    $("#reg-role").innerHTML = t.modal.roles.map((r) => `<option>${r}</option>`).join("");
    $("#label-email").textContent = t.modal.emailLabel;
    $("#reg-email").placeholder = t.modal.emailPlaceholder;
    $("#label-note").textContent = t.modal.noteLabel;
    $("#reg-note").placeholder = t.modal.notePlaceholder;
    $("#modal-submit").textContent = t.modal.submit;

    // Footer
    $("#footer-copy").textContent = t.footer.copy;
    $("#footer-fanpage").textContent = t.footer.fanpage;
    $("#footer-community").textContent = t.footer.communityGroup;
    $("#footer-official").textContent = t.footer.official;
    $("#footer-top").textContent = t.footer.top;
  }

  function init() {
    renderAll();
    updateCountdown();
    setInterval(updateCountdown, 1000);

    $("#lang-btn").addEventListener("click", () => {
      lang = lang === "vi" ? "en" : "vi";
      localStorage.setItem("ftc_lang", lang);
      renderAll();
    });

    $("#mobile-btn").addEventListener("click", () => toggleDrawer());
    $("#nav-register-btn").addEventListener("click", openModal);
    $("#hero-cta-primary").addEventListener("click", openModal);
    $("#modal-close").addEventListener("click", closeModal);
    $("#register-modal").addEventListener("click", (e) => {
      if (e.target.id === "register-modal") closeModal();
    });

    $("#register-form").addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      e.target.reset();
      showToast(DATA.i18n[lang].modal.toast);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        toggleDrawer(false);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
