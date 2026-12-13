(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const CACHE_KEY = 'miku_porto_gh_repos_v3';
  const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
  const PAGE_SIZE = 6;

  /* -----------------------------------------------------------------------
   * Helpers: Toast, Modal, Synth Chime, Image Slot
   * ----------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast-banner');
  const toastText = document.getElementById('toast-text');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  const modalEl = document.getElementById('app-modal');
  const modalTitleEl = document.getElementById('modal-title');
  const modalBodyEl = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');

  function openModal(title, htmlContent) {
    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = htmlContent;
    modalEl.hidden = false;
  }

  function closeModal() {
    modalEl.hidden = true;
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalEl.hidden) closeModal();
  });

  function playMikuChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.28);
      });
    } catch (_) {
      // Audio playback blocked
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderImageSlot(container, asset, lazy = true) {
    if (!container || !asset) return;
    const img = document.createElement('img');
    img.src = asset.src;
    img.alt = asset.alt || '';
    if (lazy) img.loading = 'lazy';
    container.innerHTML = '';
    container.appendChild(img);
  }

  /* -----------------------------------------------------------------------
   * Header, Mobile Drawer, Scroll Progress & Active Section Observer
   * ----------------------------------------------------------------------- */
  const headerEl = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('btn-hamburger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const progressFill = document.getElementById('scroll-progress-fill');
  const timelineWrap = document.getElementById('journey-timeline');
  const timelineFill = document.getElementById('timeline-line-fill');

  // Wire avatar, background, hero, student icon from data.js
  const headerAvatar = document.getElementById('header-avatar');
  if (headerAvatar && DATA.images.avatar) {
    headerAvatar.src = DATA.images.avatar.src;
    headerAvatar.alt = DATA.images.avatar.alt;
  }
  const bgImg = document.getElementById('bg-ambient-img');
  if (bgImg && DATA.images.background) {
    bgImg.src = DATA.images.background.src;
  }
  const studentIconEl = document.getElementById('student-card-icon');
  if (studentIconEl && DATA.images.studentIcon) {
    studentIconEl.src = DATA.images.studentIcon.src;
    studentIconEl.alt = DATA.images.studentIcon.alt;
  }
  ['hero-miku-img', 'hero-miku-img-mobile'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && DATA.images.hero) {
      el.src = DATA.images.hero.src;
      el.alt = DATA.images.hero.alt;
    }
  });

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    hamburgerBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset;
    headerEl.classList.toggle('is-scrolled', scrollY > 24);

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
    progressFill.style.width = `${pct.toFixed(2)}%`;

    // Draw Journey timeline line on scroll
    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height)));
      timelineFill.style.height = `${(progress * 100).toFixed(1)}%`;
    }
  }

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  window.addEventListener('resize', updateScrollEffects, { passive: true });

  // Conditional Download CV buttons (only shown when a real CV file exists)
  async function setupCvButtons() {
    const cvBtns = [
      document.getElementById('header-cv-btn'),
      document.getElementById('mobile-cv-btn')
    ].filter(Boolean);
    const cvUrl = (DATA.profile.cvUrl || '').trim();
    if (!cvBtns.length || !cvUrl) return;
    try {
      const check = await fetch(cvUrl, { method: 'HEAD' });
      if (!check.ok) return;
      cvBtns.forEach((btn) => {
        btn.href = cvUrl;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
        btn.hidden = false;
      });
    } catch (_) {
      // Keep CV button hidden when file is absent
    }
  }
  setupCvButtons();

  // Active nav link following current section
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const observedSections = document.querySelectorAll('#home, #about, #skills, #projects, #journey, #contact');

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));

    // Reveal animations for sections, peeking chibis & section stickers
    const revealEls = document.querySelectorAll('.reveal-slide-left, .reveal-slide-right, .reveal-pop, .peek-chibi, .section-sticker');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.02 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal-slide-left, .reveal-slide-right, .reveal-pop, .peek-chibi, .section-sticker')
      .forEach((el) => el.classList.add('is-visible'));
  }

  /* -----------------------------------------------------------------------
   * Angled Running Ribbons ("初音ミク ♪ FATAR GAZA ♪")
   * ----------------------------------------------------------------------- */
  document.querySelectorAll('[data-ribbon-track]').forEach((track) => {
    const unit = `<span class="ribbon-item">${escapeHtml(DATA.ribbonText)} <span class="ribbon-dot">★</span></span>`;
    track.innerHTML = unit.repeat(12);
  });

  /* -----------------------------------------------------------------------
   * Section 1: Home Hero Slider & Interactive Miku Heart/Note Burst
   * ----------------------------------------------------------------------- */
  const heroBadgeEl = document.getElementById('hero-slide-badge');
  const heroRoleEl = document.getElementById('hero-role');
  const heroTitleEl = document.getElementById('hero-title');
  const heroDescEl = document.getElementById('hero-desc');
  const heroCtaEl = document.getElementById('hero-cta-btn');
  const heroTextBlock = document.getElementById('hero-text-block');
  const slideDots = document.querySelectorAll('.slide-dot');

  function setSlide(index) {
    const slide = DATA.heroSlides[index];
    if (!slide) return;
    heroTextBlock.classList.add('is-switching');
    setTimeout(() => {
      heroBadgeEl.textContent = slide.badge;
      heroRoleEl.textContent = slide.role;
      heroTitleEl.textContent = slide.title;
      heroDescEl.textContent = slide.desc;
      heroCtaEl.textContent = slide.ctaLabel;
      heroCtaEl.setAttribute('href', slide.ctaTarget);
      heroTextBlock.classList.remove('is-switching');
    }, 150);

    slideDots.forEach((dot, idx) => {
      const active = idx === index;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  slideDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      setSlide(Number(dot.dataset.slide));
    });
  });

  setSlide(0);

  // Spawn hearts & musical notes when clicking hero Miku
  const burstLayer = document.getElementById('hero-burst-layer');
  function spawnHeroBurst() {
    if (!burstLayer) return;
    const icons = ['assets/img/icons/heart-pink.png', 'assets/img/icons/icon-music-note.png'];
    for (let i = 0; i < 7; i++) {
      const p = document.createElement('img');
      p.src = icons[i % icons.length];
      p.alt = '';
      p.className = 'burst-particle';
      p.style.left = `${35 + Math.random() * 45}%`;
      p.style.top = `${25 + Math.random() * 35}%`;
      p.style.setProperty('--tx', `${(Math.random() - 0.5) * 140}px`);
      p.style.setProperty('--ty', `${-45 - Math.random() * 90}px`);
      p.style.setProperty('--rot', `${(Math.random() - 0.5) * 60}deg`);
      burstLayer.appendChild(p);
      setTimeout(() => p.remove(), 980);
    }
    playMikuChime();
    showToast('Miku cheered for you! ♪');
  }

  document.querySelectorAll('.hero-miku-trigger').forEach((btn) => {
    btn.addEventListener('click', spawnHeroBurst);
  });

  /* -----------------------------------------------------------------------
   * Dashboard Gallery (existing images only), Quick Search, Chibi Stickers
   * ----------------------------------------------------------------------- */
  const galleryPairEl = document.getElementById('dashboard-gallery-cards');
  DATA.images.dashboardCards.forEach((card, idx) => {
    const hasArtist = Boolean(card.artist && card.artist.trim());
    const art = document.createElement('article');
    art.className = 'artwork-card';
    art.innerHTML = `
      <img src="${escapeHtml(card.src)}" alt="${escapeHtml(card.title)}" loading="lazy" />
    `;
    art.addEventListener('click', () => {
      const modalTitle = hasArtist ? `${card.title} — ${card.artist}` : card.title;
      const modalLeftLabel = hasArtist ? `Artist: ${escapeHtml(card.artist)}` : escapeHtml(card.title);
      openModal(
        modalTitle,
        `
          <div style="max-width:260px;margin:0 auto 14px;border-radius:18px;overflow:hidden;border:1px solid #e3f2f4;">
            <img src="${escapeHtml(card.src)}" alt="${escapeHtml(card.title)}" style="width:100%;height:auto;" />
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:14px;">
            ${card.tags.map((t) => `<span style="padding:4px 12px;border-radius:999px;background:#e8f8f8;color:#17575b;font-size:12px;font-weight:700;">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid #edf5f6;">
            <strong>${modalLeftLabel}</strong>
            <button id="modal-like-btn" type="button" class="btn-aqua-pill" style="background:#ff5c93;color:#fff;">♥ ${card.likes}</button>
          </div>
        `
      );
      const likeBtn = document.getElementById('modal-like-btn');
      likeBtn.addEventListener('click', () => {
        DATA.images.dashboardCards[idx].likes += 1;
        likeBtn.textContent = `♥ ${DATA.images.dashboardCards[idx].likes}`;
        showToast(`Liked ${card.title}!`);
      });
    });
    galleryPairEl.appendChild(art);
  });

  function openGalleryModal() {
    const allItems = [
      ...DATA.images.dashboardCards.map((c) => ({ src: c.src, title: c.title, artist: c.artist })),
      ...DATA.images.galleryExtras
    ];
    const gridHtml = allItems
      .map((item) => {
        const caption = item.artist && item.artist.trim()
          ? `${escapeHtml(item.title)} · ${escapeHtml(item.artist)}`
          : escapeHtml(item.title);
        return `
        <div class="modal-gallery-item">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <div class="modal-gallery-caption">${caption}</div>
        </div>
      `;
      })
      .join('');

    openModal(
      'Miku Gallery',
      `
        <p style="margin:0 0 10px;">Curated Hatsune Miku illustrations and icons in this portfolio.</p>
        <div class="modal-gallery-grid">${gridHtml}</div>
      `
    );
  }

  document.getElementById('btn-gallery-header').addEventListener('click', openGalleryModal);
  document.getElementById('btn-view-more-gallery').addEventListener('click', openGalleryModal);

  // Quick Search Pills -> filter #projects and scroll there
  const quickSearchList = document.getElementById('quick-search-list');
  const projectSearchInput = document.getElementById('project-search');

  DATA.quickSearches.forEach((pill) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-pill';
    btn.style.backgroundColor = pill.bg;
    btn.style.color = pill.darkText ? '#14262e' : '#ffffff';
    if (pill.border) btn.style.borderColor = '#e2eff1';
    const iconSrc = pill.darkText
      ? 'assets/img/icons/icon-search-dark.png'
      : 'assets/img/icons/icon-search-white.png';
    btn.innerHTML = `<img src="${iconSrc}" alt="" aria-hidden="true" /><span>${escapeHtml(pill.label)}</span>`;
    btn.addEventListener('click', () => {
      projectSearchInput.value = pill.query;
      applyProjectFilters();
      document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtering projects by "${pill.query}"`);
    });
    quickSearchList.appendChild(btn);
  });

  // Chibi Stickers click bounce (no × buttons)
  document.querySelectorAll('.chibi-sticker').forEach((img) => {
    img.addEventListener('click', () => {
      img.classList.remove('is-bouncing');
      void img.offsetWidth;
      img.classList.add('is-bouncing');
      showToast('Miku says hi! ♪');
    });
  });

  // Philosophy / Status cards
  document.getElementById('card-status-title').textContent = DATA.profile.status;
  document.getElementById('card-tagline-text').textContent = DATA.profile.tagline;
  document.getElementById('btn-tagline-chime').addEventListener('click', () => {
    playMikuChime();
    showToast(DATA.profile.tagline);
  });

  /* -----------------------------------------------------------------------
   * Peeking Chibis, Section Stickers, About, Skills Bento, Journey, Contact, Footer
   * ----------------------------------------------------------------------- */
  renderImageSlot(document.getElementById('peek-left-slot'), DATA.images.peekLeft, true);
  renderImageSlot(document.getElementById('peek-right-slot'), DATA.images.peekRight, true);
  renderImageSlot(document.getElementById('about-image-slot'), DATA.images.about, true);
  renderImageSlot(document.getElementById('contact-image-slot'), DATA.images.contact, true);
  renderImageSlot(document.getElementById('empty-image-slot'), DATA.images.empty, true);

  // Wire section sticker paths from data.js
  const stickerMap = [
    ['sticker-about', DATA.images.sectionStickers.about],
    ['sticker-about-her', DATA.images.sectionStickers.aboutHer],
    ['sticker-skills', DATA.images.sectionStickers.skills],
    ['sticker-projects', DATA.images.sectionStickers.projects],
    ['sticker-journey', DATA.images.sectionStickers.journey],
    ['sticker-contact', DATA.images.sectionStickers.contact]
  ];
  stickerMap.forEach(([id, cfg]) => {
    const el = document.getElementById(id);
    if (el && cfg) {
      el.src = cfg.src;
    }
  });

  // About section (Slide 1: About Me + Slide 2: Favorite Person)
  document.getElementById('about-heading').textContent = DATA.about.heading;
  document.getElementById('about-subtitle').textContent = DATA.about.subtitle;
  document.getElementById('about-paragraphs').innerHTML = DATA.about.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');
  document.getElementById('about-fun-facts').innerHTML = DATA.about.funFacts
    .map(
      (f) => `
      <div class="fun-fact-card">
        <span class="fun-fact-label">${escapeHtml(f.label)}</span>
        <span class="fun-fact-value">${escapeHtml(f.value)}</span>
      </div>
    `
    )
    .join('');

  (function initAboutSlider() {
    const shell = document.getElementById('about-slider-shell');
    const viewport = document.getElementById('about-slider-viewport');
    const track = document.getElementById('about-slider-track');
    const slideFav = document.getElementById('about-slide-favorite');
    const controlsWrap = document.getElementById('about-controls');
    const prevBtn = document.getElementById('about-prev-btn');
    const nextBtn = document.getElementById('about-next-btn');
    const dotsWrap = document.getElementById('about-dots');
    const dots = document.querySelectorAll('.about-dot');
    const fav = DATA.favoritePerson;

    const isEnabled = Boolean(fav && fav.enabled);
    if (!isEnabled) {
      if (shell) shell.classList.add('is-single');
      if (slideFav) slideFav.hidden = true;
      if (controlsWrap) controlsWrap.hidden = true;
      if (prevBtn) prevBtn.hidden = true;
      if (nextBtn) nextBtn.hidden = true;
      if (dotsWrap) dotsWrap.hidden = true;
      return;
    }

    // Populate Slide 2: My Favorite Person
    document.getElementById('fav-heading').textContent = fav.name || 'My Favorite Person';
    document.getElementById('fav-subtitle').textContent = fav.subtitle || '';
    document.getElementById('fav-paragraphs').innerHTML = (Array.isArray(fav.paragraphs) ? fav.paragraphs : [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');
    document.getElementById('fav-info-cards').innerHTML = (Array.isArray(fav.infoCards) ? fav.infoCards : [])
      .map(
        (c) => `
        <div class="fun-fact-card">
          <span class="fun-fact-label">${escapeHtml(c.label)}</span>
          <span class="fun-fact-value">${escapeHtml(c.value)}</span>
        </div>
      `
      )
      .join('');

    const favSlot = document.getElementById('fav-image-slot');
    const photoSrc = typeof fav.photo === 'string' ? fav.photo : (fav.photo && fav.photo.src) || 'assets/img/favorite.webp';
    const photoAlt = (fav.photo && fav.photo.alt) || `Photo of ${fav.name || 'favorite person'}`;

    function renderFavPlaceholder() {
      if (!favSlot) return;
      favSlot.innerHTML = `
        <div class="fav-photo-placeholder">
          <img src="assets/img/icons/heart-pink.png" alt="" aria-hidden="true" loading="lazy" />
          <span class="fav-placeholder-path">${escapeHtml(photoSrc)}</span>
          <p class="fav-placeholder-note">Placeholder photo — add your image file and set photoReady: true in data.js</p>
        </div>
      `;
    }

    if (favSlot) {
      if (fav.photoReady && photoSrc) {
        const img = document.createElement('img');
        img.src = photoSrc;
        img.alt = photoAlt;
        img.loading = 'lazy';
        img.addEventListener('error', renderFavPlaceholder, { once: true });
        favSlot.innerHTML = '';
        favSlot.appendChild(img);
      } else {
        renderFavPlaceholder();
      }
    }

    let currentSlide = 0;
    const totalSlides = 2;
    const slideMeEl = document.querySelector('.about-slide-me');

    function setAboutSlide(index) {
      const target = ((index % totalSlides) + totalSlides) % totalSlides;
      currentSlide = target;
      if (track) {
        track.style.transform = target === 0 ? 'translateX(0%)' : 'translateX(-50%)';
      }
      if (shell) {
        shell.classList.toggle('is-slide-2', target === 1);
      }
      if (slideMeEl) slideMeEl.setAttribute('aria-hidden', String(target !== 0));
      if (slideFav) slideFav.setAttribute('aria-hidden', String(target !== 1));
      dots.forEach((d, idx) => {
        const active = idx === target;
        d.classList.toggle('active', active);
        d.setAttribute('aria-selected', String(active));
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => setAboutSlide(currentSlide - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => setAboutSlide(currentSlide + 1));
    }
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        setAboutSlide(Number(dot.dataset.aboutSlide));
      });
    });

    // Keyboard Left / Right arrow navigation when inside About slider
    if (shell) {
      shell.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setAboutSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setAboutSlide(currentSlide + 1);
        }
      });
    }

    // Touch swipe support on mobile
    if (viewport) {
      let startX = 0;
      let startY = 0;
      viewport.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      viewport.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          setAboutSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
        }
      }, { passive: true });
    }

    // Menu About links always open Slide 1
    document.querySelectorAll('a[href="#about"]').forEach((link) => {
      link.addEventListener('click', () => setAboutSlide(0));
    });

    setAboutSlide(0);
  })();

  // Skills Bento Track Grid + Running Logo Strip
  document.getElementById('skills-grid').innerHTML = DATA.skills
    .map(
      (group) => `
      <article class="skill-cat-card ${escapeHtml(group.sizeClass)}" style="--track-accent:${escapeHtml(group.accent)}">
        <div class="skill-track-header">
          <div class="track-meta">
            <span class="track-badge">${escapeHtml(group.track)}</span>
            <h3>${escapeHtml(group.category)}</h3>
            <p class="track-subtitle">${escapeHtml(group.subtitle)}</p>
          </div>
          <div class="track-eq" aria-hidden="true">
            <span class="eq-bar" style="--h:45%; --d:0s;"></span>
            <span class="eq-bar" style="--h:85%; --d:0.15s;"></span>
            <span class="eq-bar" style="--h:60%; --d:0.3s;"></span>
            <span class="eq-bar" style="--h:92%; --d:0.45s;"></span>
          </div>
        </div>
        <div class="skill-pills-wrap">
          ${group.items
            .map(
              (item) => `
              <span class="skill-pill">
                <img src="${escapeHtml(item.icon)}" alt="" aria-hidden="true" loading="lazy" />
                <span>${escapeHtml(item.name)}</span>
              </span>
            `
            )
            .join('')}
        </div>
      </article>
    `
    )
    .join('');

  const allSkills = DATA.skills.flatMap((g) => g.items);
  const marqueeItemsHtml = allSkills
    .map(
      (item) => `
      <span class="marquee-tech-item">
        <img src="${escapeHtml(item.icon)}" alt="" aria-hidden="true" />
        <span>${escapeHtml(item.name)}</span>
      </span>
    `
    )
    .join('');
  document.getElementById('skills-marquee-track').innerHTML = marqueeItemsHtml + marqueeItemsHtml;

  // Journey section
  document.getElementById('journey-items').innerHTML = DATA.journey
    .map(
      (item) => `
      <article class="timeline-item ${item.isPlaceholder ? 'is-placeholder-item' : ''}">
        <span class="timeline-period">${escapeHtml(item.period)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p class="timeline-sub">${escapeHtml(item.subtitle)}</p>
        <p class="timeline-desc">${escapeHtml(item.description)}</p>
      </article>
    `
    )
    .join('');

  // Contact section
  document.getElementById('contact-email-text').textContent = DATA.profile.email;
  const copyBtn = document.getElementById('btn-copy-email');
  const emailHeartsLayer = document.getElementById('email-hearts-layer');

  function spawnEmailHearts() {
    for (let i = 0; i < 6; i++) {
      const h = document.createElement('img');
      h.src = 'assets/img/icons/heart-pink.png';
      h.alt = '';
      h.className = 'burst-particle';
      h.style.left = `${20 + Math.random() * 60}%`;
      h.style.top = '10%';
      h.style.setProperty('--tx', `${(Math.random() - 0.5) * 90}px`);
      h.style.setProperty('--ty', `${-35 - Math.random() * 55}px`);
      h.style.setProperty('--rot', `${(Math.random() - 0.5) * 45}deg`);
      emailHeartsLayer.appendChild(h);
      setTimeout(() => h.remove(), 950);
    }
  }

  copyBtn.addEventListener('click', async () => {
    const email = DATA.profile.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      spawnEmailHearts();
      showToast(`Copied ${email}! ♥`);
    } catch (_) {
      showToast(`Email: ${email}`);
    }
  });

  const contactLinksEl = document.getElementById('contact-links');
  const linkItems = [
    { label: `GitHub (@${DATA.profile.githubUsername})`, url: DATA.profile.githubUrl, icon: 'assets/img/icons/icon-github.png' },
    ...DATA.profile.websites.map((w) => ({
      label: w.label,
      url: w.url,
      icon: w.icon || 'assets/img/icons/icon-external.png'
    }))
  ];

  contactLinksEl.innerHTML = linkItems
    .map(
      (l) => `
      <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="contact-link-pill">
        <img src="${escapeHtml(l.icon)}" alt="" aria-hidden="true" loading="lazy" />
        <span>${escapeHtml(l.label)}</span>
      </a>
    `
    )
    .join('');

  // Footer: full 初音ミク logo, optional artist credits & Negi back-to-top
  document.getElementById('footer-logo-jp').textContent = DATA.footer.logoJp;
  document.getElementById('footer-logo-sub').textContent = DATA.footer.logoSub;
  document.getElementById('footer-copyright').textContent = DATA.footer.copyright;
  const footerArtistEl = document.getElementById('footer-artist-credit');
  if (footerArtistEl) {
    if (DATA.footer.artistCredit) {
      footerArtistEl.textContent = DATA.footer.artistCredit;
    } else {
      footerArtistEl.remove();
    }
  }
  document.getElementById('btn-back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------------------------------------------------
   * GitHub API Projects (No Token, 1-hour Cache, Featured Pinned, Filter/Sort)
   * ----------------------------------------------------------------------- */
  const projectsGrid = document.getElementById('projects-grid');
  const projectsEmpty = document.getElementById('projects-empty');
  const projectsStatusPill = document.getElementById('projects-status-pill');
  const repoCountBadge = document.getElementById('repo-count-badge');
  const langSelect = document.getElementById('project-lang');
  const sortSelect = document.getElementById('project-sort');
  const loadMoreBtn = document.getElementById('btn-load-more-projects');
  const resetProjectsBtn = document.getElementById('btn-reset-projects');

  let allRepos = [];
  let visibleCount = PAGE_SIZE;

  function formatUpdatedDate(iso) {
    if (!iso) return 'Featured';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Recent';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function populateLanguageFilter(repos) {
    const langs = new Set();
    repos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    const sorted = Array.from(langs).sort((a, b) => a.localeCompare(b));
    langSelect.innerHTML = `<option value="ALL">All Languages</option>` +
      sorted.map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`).join('');
  }

  function orderAndFilterRepos() {
    const q = (projectSearchInput.value || '').trim().toLowerCase();
    const lang = langSelect.value;
    const sortBy = sortSelect.value;
    const featuredNames = DATA.featuredRepoNames;

    const filtered = allRepos.filter((repo) => {
      if (repo.fork) return false;
      if (lang !== 'ALL' && (repo.language || 'Unknown') !== lang) return false;
      if (!q) return true;
      const haystack = `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase();
      return haystack.includes(q);
    });

    filtered.sort((a, b) => {
      const aFeatIdx = featuredNames.indexOf(a.name);
      const bFeatIdx = featuredNames.indexOf(b.name);
      const aIsFeat = aFeatIdx !== -1;
      const bIsFeat = bFeatIdx !== -1;

      if (aIsFeat && !bIsFeat) return -1;
      if (!aIsFeat && bIsFeat) return 1;
      if (aIsFeat && bIsFeat) return aFeatIdx - bFeatIdx;

      if (sortBy === 'stars') {
        const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (starDiff !== 0) return starDiff;
      }
      const timeA = a.updated_at ? new Date(a.updated_at).getTime() : 0;
      const timeB = b.updated_at ? new Date(b.updated_at).getTime() : 0;
      return timeB - timeA;
    });

    return filtered;
  }

  function renderProjects() {
    const filtered = orderAndFilterRepos();

    if (filtered.length === 0) {
      projectsGrid.innerHTML = '';
      projectsEmpty.hidden = false;
      loadMoreBtn.hidden = true;
      return;
    }

    projectsEmpty.hidden = true;
    const slice = filtered.slice(0, visibleCount);

    projectsGrid.innerHTML = slice
      .map((repo, idx) => {
        const isFeatured = DATA.featuredRepoNames.includes(repo.name);
        const langLabel = repo.language || 'Misc';
        const desc = repo.description || 'No repository description provided.';
        const stars = Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0;
        const trackNum = String(idx + 1).padStart(2, '0');

        return `
          <article class="project-album-card">
            <div>
              <div class="album-stage">
                <div class="album-cd" aria-hidden="true"></div>
                <div class="album-cover ${isFeatured ? 'is-featured' : ''}">
                  <div class="album-cover-top">
                    <span class="album-track-badge ${isFeatured ? 'featured' : ''}">
                      ${isFeatured ? '★ Featured' : `Track ${trackNum}`}
                    </span>
                    <span class="album-lang-pill">${escapeHtml(langLabel)}</span>
                  </div>
                  <h3 class="album-title">${escapeHtml(repo.name)}</h3>
                </div>
              </div>
              <p class="album-desc">${escapeHtml(desc)}</p>
            </div>

            <div class="album-meta-row">
              <div class="album-stats">
                <span class="album-star" title="GitHub Stars">
                  <img src="assets/img/icons/icon-star.png" alt="" aria-hidden="true" loading="lazy" />
                  <span>${stars}</span>
                </span>
                <span>${escapeHtml(formatUpdatedDate(repo.updated_at))}</span>
              </div>
              <div class="album-actions">
                ${
                  repo.homepage && /^https?:\/\//i.test(repo.homepage)
                    ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="album-link album-demo-link" aria-label="Demo: Open live preview for ${escapeHtml(repo.name)}"><span>Demo</span><img src="assets/img/icons/icon-external.png" alt="" aria-hidden="true" loading="lazy" /></a>`
                    : ''
                }
                <a
                  href="${escapeHtml(repo.html_url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="album-link"
                  aria-label="Repo: Open ${escapeHtml(repo.name)} on GitHub"
                >
                  <span>Repo</span>
                  <img src="assets/img/icons/icon-external.png" alt="" aria-hidden="true" loading="lazy" />
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    loadMoreBtn.hidden = filtered.length <= visibleCount;
  }

  function applyProjectFilters() {
    visibleCount = PAGE_SIZE;
    renderProjects();
  }

  projectSearchInput.addEventListener('input', applyProjectFilters);
  langSelect.addEventListener('change', applyProjectFilters);
  sortSelect.addEventListener('change', applyProjectFilters);

  loadMoreBtn.addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderProjects();
  });

  resetProjectsBtn.addEventListener('click', () => {
    projectSearchInput.value = '';
    langSelect.value = 'ALL';
    sortSelect.value = 'updated';
    applyProjectFilters();
  });

  function mergeWithPinnedRepos(rawRepos) {
    const clean = rawRepos.filter((r) => !r.fork);
    const byName = new Map(clean.map((r) => [r.name, r]));
    DATA.fallbackProjects.forEach((fb) => {
      if (!DATA.featuredRepoNames.includes(fb.name)) return;
      const existing = byName.get(fb.name);
      if (!existing) {
        clean.push(fb);
      } else if (!existing.homepage && fb.homepage) {
        existing.homepage = fb.homepage;
      }
    });
    return clean;
  }

  async function loadGitHubProjects() {
    const username = DATA.profile.githubUsername;
    const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`;

    // Check 1-hour localStorage cache
    try {
      const rawCache = localStorage.getItem(CACHE_KEY);
      if (rawCache) {
        const parsed = JSON.parse(rawCache);
        if (parsed && Array.isArray(parsed.repos) && Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          allRepos = mergeWithPinnedRepos(parsed.repos);
          repoCountBadge.textContent = String(allRepos.length);
          projectsStatusPill.textContent = `${allRepos.length} repositories`;
          populateLanguageFilter(allRepos);
          renderProjects();
          return;
        }
      }
    } catch (_) {
      // Ignore storage access errors
    }

    // Fetch live from GitHub API
    try {
      const response = await fetch(apiUrl, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const json = await response.json();
      if (!Array.isArray(json)) throw new Error('Unexpected response');

      allRepos = mergeWithPinnedRepos(json);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), repos: allRepos }));
      } catch (_) {
        // Ignore quota errors
      }
      repoCountBadge.textContent = String(allRepos.length);
      projectsStatusPill.textContent = `${allRepos.length} repositories`;
      populateLanguageFilter(allRepos);
      renderProjects();
    } catch (_) {
      // Fallback to synced non-fork Shiki-12 repository snapshot from data.js
      allRepos = mergeWithPinnedRepos(DATA.fallbackProjects);
      repoCountBadge.textContent = String(allRepos.length);
      projectsStatusPill.textContent = `${allRepos.length} repositories`;
      populateLanguageFilter(allRepos);
      renderProjects();
    }
  }

  /* -----------------------------------------------------------------------
   * Service Worker Lifecycle & Real Asset Preloading Screen
   * ----------------------------------------------------------------------- */
  function initLoadingAndServiceWorker() {
    const ASSETS = window.PORTFOLIO_ASSETS || {};
    const cacheVersion = ASSETS.cacheVersion || 'v1';
    const cacheName = `miku-porto-${cacheVersion}`;

    const loadingScreen = document.getElementById('loading-screen');
    const loadingBarFill = document.getElementById('loading-bar-fill');
    const loadingChibi = document.getElementById('loading-chibi');
    const loadingStatusText = document.getElementById('loading-status-text');
    const loadingPercent = document.getElementById('loading-percent');

    const hostname = window.location.hostname;
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
    const swForceEnabled = new URLSearchParams(window.location.search).get('sw') === '1';
    const shouldUseSW = !isLocalhost || swForceEnabled;

    function delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async function setupServiceWorker() {
      if (!('serviceWorker' in navigator)) return;

      if (!shouldUseSW) {
        try {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((reg) => reg.unregister()));
          if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(
              keys.filter((k) => k.startsWith('miku-porto-')).map((k) => caches.delete(k))
            );
          }
        } catch (_) {
          // Ignore SW cleanup errors in dev
        }
        return;
      }

      try {
        await navigator.serviceWorker.register('./sw.js', { scope: './' });
        if (!navigator.serviceWorker.controller) {
          await Promise.race([
            new Promise((resolve) => {
              const onChange = () => {
                navigator.serviceWorker.removeEventListener('controllerchange', onChange);
                resolve();
              };
              navigator.serviceWorker.addEventListener('controllerchange', onChange);
              navigator.serviceWorker.ready.then(() => {
                if (navigator.serviceWorker.controller) onChange();
              }).catch(() => resolve());
            }),
            delay(700)
          ]);
        }
      } catch (_) {
        // Proceed even if SW registration fails
      }
    }

    async function checkWarmCache(imageList) {
      if (!shouldUseSW || !('caches' in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller) {
        return false;
      }
      try {
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        if (!keys || keys.length === 0) return false;
        const pathSet = new Set(keys.map((req) => new URL(req.url).pathname.replace(/^\/+/, '')));
        let cachedCount = 0;
        for (const imgUrl of imageList) {
          const clean = String(imgUrl).replace(/^\.?\//, '');
          if (pathSet.has(clean)) cachedCount += 1;
        }
        return cachedCount >= Math.max(1, Math.floor(imageList.length * 0.9));
      } catch (_) {
        return false;
      }
    }

    async function syncMissingCacheEntries(urls) {
      if (!shouldUseSW || !('caches' in window)) return;
      try {
        const cache = await caches.open(cacheName);
        const checks = await Promise.all(
          urls.map(async (url) => ({
            url,
            hit: Boolean(await cache.match(url, { ignoreSearch: true }))
          }))
        );
        const missing = checks.filter((item) => !item.hit).map((item) => item.url);
        if (!missing.length) return;
        await Promise.all(
          missing.map((url) =>
            fetch(new Request(url, { cache: 'force-cache' }))
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => null)
          )
        );
      } catch (_) {
        // Non-fatal cache sync error
      }
    }

    const MIN_DURATION_MS = 320; // Fast real-asset loading (no artificial 3-4s wait)
    const HARD_CAP_MS = 9000;
    const bootTs = window.__MIKU_BOOT_TS || Date.now();

    const images = Array.from(new Set(Array.isArray(ASSETS.images) ? ASSETS.images : []));
    const stylesheets = Array.isArray(ASSETS.stylesheets) ? ASSETS.stylesheets : [];
    const scripts = Array.isArray(ASSETS.scripts) ? ASSETS.scripts : [];
    const messages = Array.isArray(ASSETS.loadingMessages) && ASSETS.loadingMessages.length
      ? ASSETS.loadingMessages
      : ['Tuning voice...', 'Preparing stage...'];

    let dismissed = false;
    let rafId = 0;
    let msgTimer = window.__MIKU_MSG_TIMER || null;
    let hardTimeout = null;
    let realPct = 0;
    let assetsComplete = false;

    function updateProgressUI(pct) {
      const clamped = Math.max(0, Math.min(100, Math.round(pct)));
      if (loadingBarFill) loadingBarFill.style.width = `${clamped}%`;
      if (loadingChibi) loadingChibi.style.left = `calc(${clamped}% - ${(clamped * 0.34).toFixed(2)}px)`;
      if (loadingPercent) loadingPercent.textContent = `${clamped}%`;
    }

    function setStatusMessage(text) {
      if (typeof window.__MIKU_SET_STATUS === 'function') {
        window.__MIKU_SET_STATUS(text);
      } else if (loadingStatusText) {
        loadingStatusText.textContent = text;
      }
    }

    function finishLoading(isQuickWarm) {
      if (dismissed) return;
      dismissed = true;
      cancelAnimationFrame(rafId);
      clearInterval(msgTimer);
      clearInterval(window.__MIKU_MSG_TIMER);
      clearTimeout(hardTimeout);
      clearTimeout(window.__MIKU_HARD_CAP);

      updateProgressUI(100);
      setStatusMessage('Stage ready!');

      const allLocalAssets = Array.from(
        new Set([...(Array.isArray(ASSETS.shell) ? ASSETS.shell : []), ...images])
      );
      if (shouldUseSW) {
        syncMissingCacheEntries(allLocalAssets);
      }

      if (!loadingScreen) {
        document.body.classList.remove('is-loading');
        return;
      }

      if (isQuickWarm) {
        loadingScreen.classList.add('is-quick-leave');
        document.body.classList.remove('is-loading');
        loadingScreen.hidden = true;
        return;
      }

      setTimeout(() => {
        loadingScreen.classList.add('is-leaving');
        setTimeout(() => {
          document.body.classList.remove('is-loading');
        }, 80);
        setTimeout(() => {
          loadingScreen.hidden = true;
        }, 520);
      }, 90);
    }

    window.__MIKU_FINISH_LOADING = finishLoading;

    function waitForStylesheet(href) {
      return new Promise((resolve) => {
        const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
        const match = links.find((l) => (l.getAttribute('href') || '') === href);
        if (!match || match.sheet) {
          resolve();
          return;
        }
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        match.addEventListener('load', finish, { once: true });
        match.addEventListener('error', finish, { once: true });
        setTimeout(finish, 3000);
      });
    }

    function preloadSingleImage(url, timeoutMs) {
      return new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve();
        };
        const timer = setTimeout(finish, timeoutMs);
        const img = new Image();
        img.onload = finish;
        img.onerror = finish;
        img.src = url;
        if (img.complete) finish();
      });
    }

    if (!msgTimer && loadingStatusText) {
      let msgIdx = 0;
      loadingStatusText.textContent = messages[0];
      msgTimer = setInterval(() => {
        if (dismissed) return;
        msgIdx = (msgIdx + 1) % messages.length;
        setStatusMessage(messages[msgIdx]);
      }, 650);
    }

    // Hard safety cap anchored to initial page boot so Slow 3G never stalls
    const elapsedAtStart = Date.now() - bootTs;
    hardTimeout = setTimeout(() => finishLoading(false), Math.max(100, HARD_CAP_MS - elapsedAtStart));

    // Smooth visual pacing matched to real asset load speed
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetDuration = prefersReduced ? 120 : MIN_DURATION_MS;

    function tickProgress() {
      if (dismissed) return;
      const elapsed = Date.now() - bootTs;
      const timePct = Math.min(100, (elapsed / targetDuration) * 100);
      const visualPct = assetsComplete ? timePct : Math.min(realPct, timePct);
      updateProgressUI(visualPct);

      if (assetsComplete && elapsed >= targetDuration) {
        finishLoading(false);
        return;
      }
      rafId = requestAnimationFrame(tickProgress);
    }

    (async () => {
      if (window.__MIKU_WARM_SKIPPED) {
        setupServiceWorker();
        finishLoading(true);
        return;
      }

      const earlyWarm = await Promise.race([checkWarmCache(images), delay(140).then(() => false)]);
      if (earlyWarm) {
        setupServiceWorker();
        finishLoading(true);
        return;
      }

      rafId = requestAnimationFrame(tickProgress);
      await setupServiceWorker();

      const fontTask = document.fonts && document.fonts.ready
        ? Promise.race([document.fonts.ready, delay(2500)])
        : Promise.resolve();

      const totalCount = Math.max(1, images.length + stylesheets.length + scripts.length + 1);
      let loadedCount = 0;

      const stepDone = () => {
        loadedCount += 1;
        realPct = (loadedCount / totalCount) * 100;
      };

      const tasks = [
        fontTask.then(stepDone),
        ...stylesheets.map((href) => waitForStylesheet(href).then(stepDone)),
        ...scripts.map(() => Promise.resolve().then(stepDone)),
        ...images.map((url) => preloadSingleImage(url, 3800).then(stepDone))
      ];

      await Promise.all(tasks);
      realPct = 100;
      assetsComplete = true;
    })();
  }

  initLoadingAndServiceWorker();
  updateScrollEffects();
  loadGitHubProjects();
})();
