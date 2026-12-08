/**
 * ============================================================================
 * BÙI ANH MINH — INTERACTIVE PORTFOLIO CONTROLLER
 * ============================================================================
 */

(function () {
  const DATA = window.SITE_DATA;
  let currentLang = localStorage.getItem("bam_lang") || "vi";
  let currentTheme = localStorage.getItem("bam_theme") || "light";
  let currentFilter = "all";

  // Ambient Web Audio state
  let audioCtx = null;
  let isPlaying = false;
  let currentTrackIdx = 0;
  let chordInterval = null;

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // Theme management
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("bam_theme", theme);
    $("#theme-toggle").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // Render Navigation
  function renderNav(t) {
    const navItems = [
      { href: "#hello", label: t.nav.hello },
      { href: "#journey", label: t.nav.journey },
      { href: "#projects", label: t.nav.projects },
      { href: "#corner", label: t.nav.corner },
      { href: "#contact", label: t.nav.contact }
    ];

    $("#nav-links").innerHTML = navItems
      .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
      .join("");

    $("#mobile-drawer").innerHTML = navItems
      .map((item) => `<a href="${item.href}" class="drawer-link">${item.label}</a>`)
      .join("");

    $$(".drawer-link").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });

    $("#lang-toggle").textContent = currentLang === "vi" ? "🇻🇳 VI" : "🇬🇧 EN";
  }

  // Render Hero & Stats
  function renderHero(t) {
    $("#hero-availability").textContent = DATA.profile.availability[currentLang];
    $("#hero-greeting").textContent = t.hero.greeting;
    $("#hero-name").textContent = DATA.profile.name;
    $("#hero-role").textContent = t.hero.role;
    $("#hero-bio").textContent = t.hero.bio;
    $("#hero-cta-primary").textContent = t.hero.ctaPrimary;
    $("#hero-cta-secondary").textContent = t.hero.ctaSecondary;
    $("#portrait-location").textContent = `📍 ${DATA.profile.location[currentLang]}`;
    $("#portrait-note").textContent = t.hero.portraitNote;

    $("#stats-grid").innerHTML = t.stats
      .map(
        (stat) => `
        <div class="stat-card">
          <div class="stat-value">${stat.value}</div>
          <div class="stat-label">${stat.label}</div>
        </div>`
      )
      .join("");
  }

  // Render Journey & Skills
  function renderJourney(t) {
    $("#journey-eyebrow").textContent = t.journey.eyebrow;
    $("#journey-title").textContent = t.journey.title;
    $("#journey-subtitle").textContent = t.journey.subtitle;
    $("#skills-title").textContent = t.journey.skillsTitle;

    $("#timeline-list").innerHTML = t.journey.timeline
      .map(
        (item) => `
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-meta">
            <span class="timeline-period">${item.period}</span>
            <span class="timeline-org">${item.org}</span>
          </div>
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-desc">${item.desc}</p>
        </article>`
      )
      .join("");

    $("#skills-container").innerHTML = t.journey.skillGroups
      .map(
        (group) => `
        <div class="skill-group">
          <div class="skill-group-title">${group.title}</div>
          <div class="pill-list">
            ${group.items.map((skill) => `<span class="pill">${skill}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // Render Projects
  function renderProjects(t) {
    $("#projects-eyebrow").textContent = t.projects.eyebrow;
    $("#projects-title").textContent = t.projects.title;
    $("#projects-subtitle").textContent = t.projects.subtitle;

    $("#project-filters").innerHTML = t.projects.filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-btn ${currentFilter === f.id ? "active" : ""}"
          data-filter="${f.id}">
          ${f.label}
        </button>`
      )
      .join("");

    $$("#project-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderProjects(DATA.i18n[currentLang]);
      });
    });

    const filtered =
      currentFilter === "all"
        ? t.projects.items
        : t.projects.items.filter((p) => p.category === currentFilter);

    $("#projects-grid").innerHTML = filtered
      .map(
        (proj) => `
        <article class="project-card">
          <div class="project-cover" style="background: ${proj.gradient};">
            <div class="project-cover-top">
              <span class="project-tag">${proj.categoryLabel}</span>
              <span class="project-year">${proj.year}</span>
            </div>
            <div class="project-cover-icon" aria-hidden="true">${proj.icon}</div>
          </div>
          <div class="project-body">
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-summary">${proj.summary}</p>
            <div class="project-impact">✦ ${proj.impact}</div>
            <button type="button" class="project-link-btn" data-project-id="${proj.id}">
              ${t.projects.viewDetail}
            </button>
          </div>
        </article>`
      )
      .join("");

    $$("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  // Project Detail Modal
  function openProjectModal(projectId) {
    const t = DATA.i18n[currentLang];
    const proj = t.projects.items.find((p) => p.id === projectId);
    if (!proj) return;

    $("#modal-body").innerHTML = `
      <div class="project-cover" style="background: ${proj.gradient}; border-radius: 14px; margin-bottom: 20px; height: 150px;">
        <div class="project-cover-top">
          <span class="project-tag">${proj.categoryLabel}</span>
          <span class="project-year">${proj.year}</span>
        </div>
        <div class="project-cover-icon">${proj.icon}</div>
      </div>
      <h2 class="display-font" style="font-size: 1.75rem; margin-bottom: 10px;">${proj.title}</h2>
      <p style="color: var(--text-secondary); margin-bottom: 18px;">${proj.details}</p>
      <div style="display: grid; gap: 12px; margin-bottom: 18px;">
        <div><strong>${t.projects.modalLabels.role}:</strong> ${proj.role}</div>
        <div><strong>${t.projects.modalLabels.impact}:</strong> ${proj.impact}</div>
      </div>
      <div>
        <div style="font-weight: 700; margin-bottom: 8px;">${t.projects.modalLabels.tools}</div>
        <div class="pill-list">
          ${proj.tools.map((tool) => `<span class="pill">${tool}</span>`).join("")}
        </div>
      </div>
    `;

    const modal = $("#project-modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  // Render Cherished Corner
  function renderCorner(t) {
    $("#corner-eyebrow").textContent = t.corner.eyebrow;
    $("#corner-title").textContent = t.corner.title;
    $("#corner-subtitle").textContent = t.corner.subtitle;

    $("#hobbies-grid").innerHTML = t.corner.hobbies
      .map(
        (h) => `
        <article class="hobby-card">
          <div class="hobby-emoji" aria-hidden="true">${h.emoji}</div>
          <h3 class="hobby-title">${h.title}</h3>
          <p class="hobby-desc">${h.desc}</p>
        </article>`
      )
      .join("");

    $("#music-label").textContent = t.corner.musicLabel;
    $("#next-track-btn").textContent = t.corner.nextTrack;
    $("#quote-text").textContent = t.corner.quote;
    $("#quote-author").textContent = t.corner.quoteAuthor;

    updateMusicDisplay();
  }

  function updateMusicDisplay() {
    const tracks = DATA.i18n[currentLang].corner.tracks;
    const track = tracks[currentTrackIdx % tracks.length];
    $("#music-track").textContent = track.title;
    $("#music-artist").textContent = track.artist;
    $("#play-btn").textContent = isPlaying ? "⏸" : "▶";
    $("#equalizer").classList.toggle("playing", isPlaying);
  }

  // Gentle Web Audio API Ambient Chord Synth (self-contained, no broken MP3 links)
  function playSoftChord(freqs) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    freqs.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.6 + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + 3.8);
    });
  }

  function startAmbientMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      showToast("Trình duyệt không hỗ trợ Web Audio.");
      return;
    }
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    isPlaying = true;
    updateMusicDisplay();

    const trigger = () => {
      const tracks = DATA.i18n[currentLang].corner.tracks;
      const track = tracks[currentTrackIdx % tracks.length];
      playSoftChord(track.freqs);
    };

    trigger();
    clearInterval(chordInterval);
    chordInterval = setInterval(trigger, 3500);
  }

  function stopAmbientMusic() {
    isPlaying = false;
    clearInterval(chordInterval);
    updateMusicDisplay();
  }

  // Render Contact & Footer
  function renderContact(t) {
    $("#contact-eyebrow").textContent = t.contact.eyebrow;
    $("#contact-title").textContent = t.contact.title;
    $("#contact-subtitle").textContent = t.contact.subtitle;

    const cardsHtml = [
      `
      <div class="contact-item">
        <div>
          <div class="contact-item-label">Email</div>
          <div class="contact-item-value">${DATA.profile.email}</div>
        </div>
        <button type="button" class="copy-pill" id="copy-email-btn">${t.contact.copyBtn}</button>
      </div>`,
      ...DATA.profile.socials.map(
        (s) => `
        <a class="contact-item" href="${s.url}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="contact-item-label">${s.label}</div>
            <div class="contact-item-value">${s.value}</div>
          </div>
          <span class="copy-pill">↗</span>
        </a>`
      )
    ];

    $("#contact-cards").innerHTML = cardsHtml.join("");

    $("#copy-email-btn").addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(DATA.profile.email).catch(() => {});
      }
      showToast(t.contact.copiedToast);
    });

    $("#label-name").textContent = t.contact.form.nameLabel;
    $("#input-name").placeholder = t.contact.form.namePlaceholder;
    $("#label-email").textContent = t.contact.form.emailLabel;
    $("#input-email").placeholder = t.contact.form.emailPlaceholder;
    $("#label-subject").textContent = t.contact.form.subjectLabel;
    $("#input-subject").placeholder = t.contact.form.subjectPlaceholder;
    $("#label-message").textContent = t.contact.form.messageLabel;
    $("#input-message").placeholder = t.contact.form.messagePlaceholder;
    $("#form-submit-btn").textContent = t.contact.form.submit;

    $("#footer-copyright").textContent = t.footer.copyright;
    $("#footer-note").textContent = t.footer.note;
    $("#footer-top").textContent = t.footer.backToTop;
  }

  function renderAll() {
    const t = DATA.i18n[currentLang];
    document.documentElement.lang = currentLang;
    renderNav(t);
    renderHero(t);
    renderJourney(t);
    renderProjects(t);
    renderCorner(t);
    renderContact(t);
  }

  function toggleDrawer(forceState) {
    const drawer = $("#mobile-drawer");
    const next = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
    drawer.classList.toggle("open", next);
    drawer.setAttribute("aria-hidden", String(!next));
  }

  // Scroll Reveal Observer
  function setupRevealObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    $$(".reveal").forEach((el) => observer.observe(el));
  }

  // Event Listeners
  function init() {
    applyTheme(currentTheme);
    renderAll();
    setupRevealObserver();

    $("#lang-toggle").addEventListener("click", () => {
      currentLang = currentLang === "vi" ? "en" : "vi";
      localStorage.setItem("bam_lang", currentLang);
      renderAll();
    });

    $("#theme-toggle").addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light");
    });

    $("#mobile-menu-btn").addEventListener("click", () => toggleDrawer());

    $("#play-btn").addEventListener("click", () => {
      if (isPlaying) {
        stopAmbientMusic();
      } else {
        startAmbientMusic();
      }
    });

    $("#next-track-btn").addEventListener("click", () => {
      currentTrackIdx = (currentTrackIdx + 1) % DATA.i18n[currentLang].corner.tracks.length;
      updateMusicDisplay();
      if (isPlaying) {
        startAmbientMusic();
      }
    });

    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      showToast(DATA.i18n[currentLang].contact.form.sentToast);
      e.target.reset();
    });

    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") {
        closeProjectModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        toggleDrawer(false);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
