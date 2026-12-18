/* ==========================================================================
   YASH PRAJAPATI — CINEMA TO LIVE STAGE PORTFOLIO
   Step 3 of 3 · Pairs seamlessly with index.html & style.css
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. CASE STUDY DATA (Only kept 3 projects)
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = {
    dineplus: {
      index: '01 / 03',
      name: 'DinePlus POS',
      kicker: '01 · LIVE SAAS · KLYNTRA TECHNOLOGIES',
      title: 'DinePlus POS — Cloud Restaurant & Cafe OS',
      summary:
        'A zero-hardware, cloud-synced POS and QR ordering platform built for cafes and food stalls in Anand. Runs directly on existing phones or laptops with real-time sync, installable PWA support, and daily profit reporting.',
      highlights: [
        'Multi-tenant URL routing (?cafe=, ?table=, ?view=customer, ?admin=klyntra) from a single clean codebase.',
        'Sub-second Firebase Realtime Database sync connecting customer phones, kitchen screens, and owner dashboards.',
        'Synthesized Web Audio double-ring order bell (plays on owner devices; stays quiet on customer QR scans).',
        '3-step live order tracker, 1-click WhatsApp e-invoices, raw material stock, expenses, and Day-End Profit & Loss PDF.',
        'Supports both Full Cafe (Table QR) and Stall/Counter modes with offline-ready PWA icons.'
      ],
      tags: ['Vanilla JS (ES6+)', 'Firebase RTDB', 'PWA / Service Worker', 'Web Audio API', 'Print CSS'],
      actions: [
        { label: 'Launch Live Demo', href: 'https://bunnyprajapati.github.io/dineplus-pos/', primary: true, external: true, icon: 'fa-solid fa-play' },
        { label: 'Source Code', href: 'https://github.com/bunnyprajapati/dineplus-pos', primary: false, external: true, icon: 'fa-brands fa-github' }
      ]
    },
    starlight: {
      index: '02 / 03',
      name: 'Starlight Engine',
      kicker: '02 · CREATIVE CODING · 60FPS CANVAS FX',
      title: 'Starlight Particle Portrait Engine',
      summary:
        'A lightweight HTML5 Canvas physics generator that transforms transparent portraits or photos into thousands of interactive, twinkling cosmic particles — shareable directly as a live web link across phones and desktops.',
      highlights: [
        'Alpha & brightness sampling isolates foreground subjects cleanly on dark Midnight Ink canvases.',
        'Dual render modes: Starry Glow (twinkling cosmic particles) and Matrix Grid (crisp dot-matrix layout).',
        'Spring-physics easing with smooth mouse and touch repulsion plus instant radial burst replay.',
        'Built-in local photo tester inside this display so visitors can try their own image immediately.',
        'Optimized loop pauses off-screen to preserve smooth frame rates on mobile devices.'
      ],
      tags: ['HTML5 Canvas 2D', 'Particle Physics', 'ImageData Sampling', 'Zero-Dependency JS'],
      actions: [
        { label: 'Explore GitHub', href: 'https://github.com/bunnyprajapati', primary: true, external: true, icon: 'fa-brands fa-github' },
        { label: 'Request Similar Build', href: '#contact', primary: false, external: false, icon: 'fa-solid fa-paper-plane' }
      ]
    },
    figma: {
      index: '03 / 03',
      name: 'Dine+ Identity',
      kicker: '03 · BRAND SYSTEM · FIGMA',
      title: 'Dine+ POS Wordmark & Visual Identity',
      summary:
        'Custom brand identity, letter-shaped wordmarks, and reusable visual systems designed in Figma for Dine+ POS and hospitality launches — blending clean software cues with modern cafe aesthetics.',
      highlights: [
        'Custom "DINE+ POS" wordmark combining digital interface clarity with cafe culture.',
        'Unified color palettes (Sapphire, Copper, Jade, Monochrome) and typography hierarchy.',
        'High-contrast digital menu layouts, packaging labels, and web UI component consistency.',
        'Clean Figma-to-HTML/CSS handoff built for fast mobile rendering.'
      ],
      tags: ['Figma', 'Wordmark Design', 'Visual Identity', 'UI Systems', 'Digital Menus'],
      actions: [
        { label: 'Start a Brand Project', href: '#contact', primary: true, external: false, icon: 'fa-solid fa-palette' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. SHARED HELPERS & TOAST
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function hexToRgb(mood) {
  if (mood === 'code') return [122, 143, 166];
  if (mood === 'brand') return [243, 191, 76];
  return [184, 163, 204];
}

  /* ------------------------------------------------------------------------
     3. HERO PORTRAIT LOADER (profile.png -> profile.jpg -> YP fallback)
     ------------------------------------------------------------------------ */
  const portraitImg = document.getElementById('heroPortrait');
  const portraitFallback = document.getElementById('portraitFallback');
  const heroPortraitState = { img: null, isFallbackJpg: false, ready: false };
  const portraitReadyListeners = [];

  function notifyPortraitReady() {
    heroPortraitState.ready = true;
    while (portraitReadyListeners.length) {
      const fn = portraitReadyListeners.shift();
      fn(heroPortraitState.img, heroPortraitState.isFallbackJpg);
    }
  }

  function initHeroPortrait() {
    if (!portraitImg || !portraitFallback) {
      notifyPortraitReady();
      return;
    }

    let triedFallback = false;

    const showFallbackBadge = () => {
      portraitImg.style.display = 'none';
      portraitFallback.style.display = 'grid';
      heroPortraitState.img = null;
      notifyPortraitReady();
    };

    const handleLoad = () => {
      portraitImg.style.display = 'block';
      portraitFallback.style.display = 'none';
      heroPortraitState.img = portraitImg;
      notifyPortraitReady();
    };

    const handleError = () => {
      const fallbackSrc = portraitImg.dataset.fallback;
      if (!triedFallback && fallbackSrc) {
        triedFallback = true;
        heroPortraitState.isFallbackJpg = true;
        portraitImg.src = fallbackSrc;
      } else {
        showFallbackBadge();
      }
    };

    portraitImg.addEventListener('load', handleLoad);
    portraitImg.addEventListener('error', handleError);

    if (portraitImg.complete) {
      if (portraitImg.naturalWidth > 0) handleLoad();
      else handleError();
    }
  }

  /* ------------------------------------------------------------------------
     4. HERO STARLIGHT SWIRL CANVAS (Forms silhouette behind cutout PNG)
     ------------------------------------------------------------------------ */
  let heroMoodRgb = [184, 163, 204];
  let replayStarSwirl = () => {};

  function initStarIntroCanvas() {
    const canvas = document.getElementById('starIntroCanvas');
    const heroSection = document.getElementById('home');
    if (!canvas || !heroSection) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = null;
    let isVisible = true;
    let forming = true;
    let formationAlpha = 1;
    let formStartTime = performance.now();

    let bgStars = [];
    let silhouettePts = [];
    let pointer = { x: -9999, y: -9999, radius: 95 };

    const buildBgStars = () => {
      const count = Math.min(72, Math.max(32, Math.floor((w * h) / 22000)));
      bgStars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.35 + 0.35,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        a: Math.random() * 0.55 + 0.15,
        sp: Math.random() * 0.012 + 0.004,
        tinted: Math.random() > 0.72
      }));
    };

    const makeParticleFromTarget = (tx, ty) => {
      const cx = w * (w <= 860 ? 0.5 : 0.72);
      const cy = h * 0.52;
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * Math.max(w, h) * 0.65 + 90;
      const sx = cx + Math.cos(angle) * dist;
      const sy = cy + Math.sin(angle) * dist;
      return {
        x: sx,
        y: sy,
        tx,
        ty,
        vx: -Math.sin(angle) * (Math.random() * 4 + 2),
        vy: Math.cos(angle) * (Math.random() * 4 + 2),
        size: Math.random() * 1.45 + 0.75,
        ease: 0.048 + Math.random() * 0.036,
        phase: Math.random() * Math.PI * 2,
        accent: Math.random() > 0.8
      };
    };

    const sampleFallbackHalo = () => {
      const pts = [];
      const cx = w * (w <= 860 ? 0.5 : 0.72);
      const cy = h * (w <= 860 ? 0.72 : 0.54);
      const rx = Math.min(w, h) * 0.2;
      const ry = rx * 1.18;

      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, off.width, off.height);

      octx.strokeStyle = '#fff';
      octx.lineWidth = 4;
      octx.beginPath();
      octx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      octx.stroke();

      octx.fillStyle = '#fff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `700 ${Math.round(rx * 0.9)}px "Space Grotesk", system-ui, sans-serif`;
      octx.fillText('YP', cx, cy);

      const step = w < 640 ? 9 : 7;
      try {
        const data = octx.getImageData(0, 0, off.width, off.height).data;
        for (let y = 0; y < off.height; y += step) {
          for (let x = 0; x < off.width; x += step) {
            if (data[(y * off.width + x) * 4 + 3] > 110) {
              pts.push(makeParticleFromTarget(x, y));
            }
          }
        }
      } catch {
        for (let i = 0; i < 160; i++) {
          const a = (i / 160) * Math.PI * 2;
          pts.push(makeParticleFromTarget(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry));
        }
      }
      return pts.slice(0, 720);
    };

    const samplePortraitTargets = (img, isJpgFallback) => {
      if (!img || !img.naturalWidth || w < 60 || h < 60) {
        return sampleFallbackHalo();
      }

      const heroRect = heroSection.getBoundingClientRect();
      const wrap = document.querySelector('.hero-portrait-wrap');
      const wrapRect = wrap ? wrap.getBoundingClientRect() : null;

      let drawW = Math.min(w * 0.42, 420);
      let drawH = (img.naturalHeight / img.naturalWidth) * drawW;
      let drawX = w * 0.72 - drawW / 2;
      let drawY = h - drawH;

      if (wrapRect && wrapRect.width > 40 && wrapRect.height > 40) {
        const natRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = wrapRect.width / wrapRect.height;
        if (natRatio > boxRatio) {
          drawW = wrapRect.width;
          drawH = drawW / natRatio;
        } else {
          drawH = wrapRect.height;
          drawW = drawH * natRatio;
        }
        drawX = wrapRect.left - heroRect.left + (wrapRect.width - drawW) / 2;
        drawY = wrapRect.top - heroRect.top + (wrapRect.height - drawH);
      }

      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, off.width, off.height);
      octx.drawImage(img, drawX, drawY, drawW, drawH);

      const pts = [];
      const step = w < 640 ? 9 : 7;

      try {
        const data = octx.getImageData(0, 0, off.width, off.height).data;
        const minX = Math.max(0, Math.floor(drawX));
        const maxX = Math.min(off.width, Math.ceil(drawX + drawW));
        const minY = Math.max(0, Math.floor(drawY));
        const maxY = Math.min(off.height, Math.ceil(drawY + drawH));
        const cx = drawX + drawW / 2;
        const cy = drawY + drawH * 0.48;

        for (let y = minY; y < maxY; y += step) {
          for (let x = minX; x < maxX; x += step) {
            const idx = (y * off.width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;

            if (isJpgFallback) {
              // Oval soft mask + brightness threshold when photo isn't transparent PNG
              const nx = (x - cx) / (drawW * 0.45);
              const ny = (y - cy) / (drawH * 0.46);
              if (nx * nx + ny * ny < 1 && lum > 78 && Math.random() > 0.35) {
                pts.push(makeParticleFromTarget(x, y));
              }
            } else {
              // Clean transparent PNG silhouette (alpha edge + highlights)
              if (a > 70 && (lum > 48 || Math.random() > 0.55)) {
                pts.push(makeParticleFromTarget(x, y));
              }
            }
          }
        }
      } catch {
        return sampleFallbackHalo();
      }

      if (pts.length < 40) return sampleFallbackHalo();
      // Cap total points so intro stays silky smooth at 60fps
      if (pts.length > 780) {
        const stride = Math.ceil(pts.length / 780);
        return pts.filter((_, i) => i % stride === 0);
      }
      return pts;
    };

    const resize = () => {
      const rect = heroSection.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBgStars();
    };

    const startSwirl = () => {
      if (prefersReducedMotion) return;
      forming = true;
      formationAlpha = 1;
      formStartTime = performance.now();
      const buildTargets = (img, isJpg) => {
        silhouettePts = samplePortraitTargets(img, isJpg);
      };
      if (heroPortraitState.ready) {
        buildTargets(heroPortraitState.img, heroPortraitState.isFallbackJpg);
      } else {
        portraitReadyListeners.push(buildTargets);
      }
    };

    replayStarSwirl = startSwirl;

    const render = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, w, h);

      // Ambient drifting starlight dust
      const [mr, mg, mb] = heroMoodRgb;
      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;
        s.a += s.sp;
        if (s.a > 0.72 || s.a < 0.1) s.sp *= -1;

        ctx.fillStyle = s.tinted
          ? `rgba(${mr}, ${mg}, ${mb}, ${s.a * 0.85})`
          : `rgba(240, 245, 255, ${s.a * 0.78})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Swirl silhouette particles during intro, then softly dissolve behind crisp cutout portrait
      if (forming && silhouettePts.length) {
        const elapsed = now - formStartTime;
        if (elapsed > 2650) {
          formationAlpha = Math.max(0, 1 - (elapsed - 2650) / 1100);
          if (formationAlpha <= 0.01) forming = false;
        }

        for (let i = 0; i < silhouettePts.length; i++) {
          const p = silhouettePts[i];
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < pointer.radius * pointer.radius) {
            const d = Math.sqrt(dSq) || 1;
            const force = (pointer.radius - d) / pointer.radius;
            p.vx -= (dx / d) * force * 4.5;
            p.vy -= (dy / d) * force * 4.5;
          }

          p.vx += (p.tx - p.x) * p.ease;
          p.vy += (p.ty - p.y) * p.ease;
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;

          const twinkle = 0.72 + Math.sin(now * 0.006 + p.phase) * 0.28;
          const alpha = twinkle * formationAlpha;
          ctx.fillStyle = p.accent
            ? `rgba(${mr}, ${mg}, ${mb}, ${alpha * 0.92})`
            : `rgba(245, 248, 255, ${alpha * 0.88})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }, { passive: true });
    heroSection.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId && !prefersReducedMotion) {
          rafId = requestAnimationFrame(render);
        }
      }, { threshold: 0.02 });
      heroObserver.observe(heroSection);
    }

    window.addEventListener('resize', resize);
    resize();
    startSwirl();
    if (prefersReducedMotion) {
      render(0);
    } else {
      rafId = requestAnimationFrame(render);
    }
  }

  /* ------------------------------------------------------------------------
     5. KINETIC WORDMARK MORPH (YASH -> PORTFOLIO) + REPLAY
     ------------------------------------------------------------------------ */
  function initIntroMorph() {
    const wordEl = document.getElementById('morphWord');
    const navReplay = document.getElementById('navReplayBtn');
    const heroReplay = document.getElementById('heroReplayBtn');
    if (!wordEl) {
      document.body.classList.remove('intro-active');
      return;
    }

    const fromText = wordEl.dataset.from || 'YASH';
    const toText = wordEl.dataset.to || 'PORTFOLIO';
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let timers = [];
    let scrambleId = null;

    const clearAll = () => {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
      if (scrambleId) {
        clearInterval(scrambleId);
        scrambleId = null;
      }
    };

    const schedule = (fn, delay) => {
      const id = setTimeout(fn, delay);
      timers.push(id);
    };

    const finishInstant = () => {
      clearAll();
      wordEl.textContent = toText;
      wordEl.classList.remove('is-bloom');
      document.body.classList.remove('intro-active');
    };

    const runSequence = (scrollTopFirst = false) => {
      if (prefersReducedMotion) {
        finishInstant();
        return;
      }

      clearAll();
      if (scrollTopFirst) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      document.body.classList.add('intro-active');
      wordEl.classList.remove('is-bloom');
      wordEl.innerHTML = '';

      // Phase 1: Staggered letter assembly for "YASH"
      fromText.split('').forEach((ch, idx) => {
        const span = document.createElement('span');
        span.className = 'morph-char';
        span.textContent = ch;
        span.style.opacity = '0';
        span.style.filter = 'blur(8px)';
        span.style.transform = `translateY(${idx % 2 === 0 ? -24 : 24}px) rotate(${idx % 2 === 0 ? -6 : 6}deg) scale(1.08)`;
        span.style.transition = 'opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), filter 0.55s ease';
        wordEl.appendChild(span);

        schedule(() => {
          span.style.opacity = '1';
          span.style.filter = 'blur(0px)';
          span.style.transform = 'translateY(0) rotate(0deg) scale(1)';
        }, 120 + idx * 85);
      });

      // Kick off Starlight particle swirl synced with wordmark
      replayStarSwirl();

      // Phase 2: Morph "YASH" -> "PORTFOLIO" with light bloom
      schedule(() => {
        wordEl.classList.add('is-bloom');
        const totalSteps = 20;
        let frame = 0;

        scrambleId = setInterval(() => {
          frame++;
          const progress = frame / totalSteps;
          const currentLen = Math.round(fromText.length + (toText.length - fromText.length) * progress);
          let out = '';

          for (let i = 0; i < currentLen; i++) {
            const settlePoint = (i + 1) / toText.length;
            if (progress >= settlePoint * 0.92 && i < toText.length) {
              out += toText[i];
            } else {
              out += glyphs[Math.floor(Math.random() * glyphs.length)];
            }
          }

          wordEl.textContent = out;

          if (frame >= totalSteps) {
            clearInterval(scrambleId);
            scrambleId = null;
            wordEl.textContent = toText;
          }
        }, 42);
      }, 980);

      // Phase 3: Reveal navbar, mood pills, CTAs, and crisp cutout portrait
      schedule(() => {
        document.body.classList.remove('intro-active');
      }, 2250);

      // Phase 4: Relax bloom glow softly
      schedule(() => {
        wordEl.classList.remove('is-bloom');
      }, 3150);

      // Safety fallback
      schedule(() => {
        document.body.classList.remove('intro-active');
      }, 4200);
    };

    if (navReplay) navReplay.addEventListener('click', () => runSequence(true));
    if (heroReplay) heroReplay.addEventListener('click', () => runSequence(false));

    runSequence(false);
  }

  /* ------------------------------------------------------------------------
     6. HERO MOOD-SHIFT SWITCHER
     ------------------------------------------------------------------------ */
  function initMoodSwitcher() {
    const heroStage = document.getElementById('home');
    const pills = document.querySelectorAll('.mood-pill');
    const roleEl = document.getElementById('morphRole');
    const bgWordEl = document.getElementById('heroBgWord');
    if (!heroStage || !pills.length) return;

    const applyMood = (pill) => {
      const mood = pill.dataset.mood || 'pos';
      const role = pill.dataset.role || '';
      const word = pill.dataset.word || '';

      pills.forEach((p) => p.classList.toggle('active', p === pill));
      heroStage.setAttribute('data-mood', mood);
      heroMoodRgb = hexToRgb(mood);

      if (roleEl && role) {
        roleEl.classList.add('is-swapping');
        setTimeout(() => {
          roleEl.textContent = role;
          roleEl.classList.remove('is-swapping');
        }, 200);
      }

      if (bgWordEl && word) {
        bgWordEl.style.opacity = '0';
        setTimeout(() => {
          bgWordEl.textContent = word;
          bgWordEl.style.opacity = '';
        }, 220);
      }
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => applyMood(pill));
    });
  }

  /* ------------------------------------------------------------------------
     7. ADAPTIVE HEADER, MOBILE MENU & SCROLL HANDLERS
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.classList.toggle('open', open);
      drawer.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
    drawer.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
    });
  }

  function initScrollHandlers() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const lightSections = [
      document.getElementById('work'),
      document.getElementById('about')
    ].filter(Boolean);
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
      .map((l) => document.querySelector(l.getAttribute('href')))
      .filter(Boolean);

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 24);
        const overLight = lightSections.some((sec) => {
          const rect = sec.getBoundingClientRect();
          return rect.top <= 42 && rect.bottom >= 42;
        });
        header.classList.toggle('is-light', overLight);
      }
      if (backToTop) backToTop.classList.toggle('show', scrollY > 460);

      let activeId = '';
      for (const sec of sections) {
        if (scrollY >= sec.offsetTop - 160) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. PINNED LIVE DISPLAY SWITCHER
     ------------------------------------------------------------------------ */
  let activeProjectKey = 'dineplus';
  let wakeStageCanvas = () => {};

  function initLiveDisplay() {
    const workSection = document.getElementById('work');
    const items = Array.from(document.querySelectorAll('.stage-item'));
    const panes = {
      dineplus: document.getElementById('pane-dineplus'),
      starlight: document.getElementById('pane-starlight'),
      figma: document.getElementById('pane-figma')
    };
    const indexEl = document.getElementById('displayIndex');
    const nameEl = document.getElementById('displayName');
    if (!workSection || !items.length) return;

    const selectStage = (key) => {
      if (!PROJECTS_DATA[key]) return;
      activeProjectKey = key;
      workSection.setAttribute('data-active-project', key);

      items.forEach((btn) => {
        const isMatch = btn.dataset.stage === key;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });

      Object.entries(panes).forEach(([pKey, el]) => {
        if (el) el.classList.toggle('is-active', pKey === key);
      });

      if (indexEl) indexEl.textContent = PROJECTS_DATA[key].index;
      if (nameEl) nameEl.textContent = PROJECTS_DATA[key].name;

      if (key === 'starlight') {
        requestAnimationFrame(() => setTimeout(wakeStageCanvas, 40));
      }
    };

    items.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectStage(btn.dataset.stage));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = items[(idx + 1) % items.length];
          next.focus();
          selectStage(next.dataset.stage);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = items[(idx - 1 + items.length) % items.length];
          prev.focus();
          selectStage(prev.dataset.stage);
        }
      });
    });

    selectStage('dineplus');
  }

  /* ------------------------------------------------------------------------
     9. PANE 1: DINEPLUS POS — LIVE BELL & KOT SIMULATOR
     ------------------------------------------------------------------------ */
  function initKotSimulator() {
    const bellBtn = document.getElementById('ringBellBtn');
    const cycleBtn = document.getElementById('cycleOrderBtn');
    const badge = document.getElementById('kotStatusBadge');
    const orderIdEl = document.getElementById('kotOrderId');
    const wave = document.getElementById('bellWave');
    const terminal = document.getElementById('kotTerminal');
    if (!bellBtn && !cycleBtn) return;

    let audioCtx = null;
    let waveTimer = null;

    const getAudioCtx = () => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    };

    const playTone = (ctx, freq, delay, dur, peak = 0.16) => {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      harm.type = 'triangle';
      harm.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      harm.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harm.start(now);
      osc.stop(now + dur + 0.03);
      harm.stop(now + dur + 0.03);
    };

    const triggerRingVisual = () => {
      if (wave) wave.classList.add('ringing');
      if (terminal) {
        terminal.classList.remove('shake');
        void terminal.offsetWidth;
        terminal.classList.add('shake');
      }
      clearTimeout(waveTimer);
      waveTimer = setTimeout(() => {
        if (wave) wave.classList.remove('ringing');
      }, 1050);
    };

    const ringBell = () => {
      try {
        const ctx = getAudioCtx();
        if (ctx) {
          playTone(ctx, 880, 0, 0.34, 0.17);
          playTone(ctx, 1318.5, 0.12, 0.42, 0.14);
          playTone(ctx, 880, 0.42, 0.36, 0.16);
          playTone(ctx, 1318.5, 0.54, 0.46, 0.14);
        }
      } catch {
        // Silent fallback if browser blocks Web Audio
      }
      triggerRingVisual();
      showToast('Incoming order bell chimed!');
    };

    const playTick = (freq = 640) => {
      try {
        const ctx = getAudioCtx();
        if (ctx) playTone(ctx, freq, 0, 0.15, 0.08);
      } catch {
        // ignore
      }
    };

    if (bellBtn) bellBtn.addEventListener('click', ringBell);

    const states = [
      { label: 'PLACED', cls: '' },
      { label: 'COOKING', cls: 'status-cooking' },
      { label: 'READY', cls: 'status-ready' }
    ];
    let idx = 0;
    let orderNum = 104;

    if (cycleBtn && badge) {
      cycleBtn.addEventListener('click', () => {
        idx = (idx + 1) % states.length;
        if (idx === 0) {
          orderNum++;
          if (orderIdEl) orderIdEl.textContent = `#${orderNum}`;
        }
        badge.textContent = states[idx].label;
        badge.className = `kot-badge ${states[idx].cls}`.trim();

        if (states[idx].label === 'PLACED') {
          ringBell();
        } else if (states[idx].label === 'READY') {
          playTick(988);
          triggerRingVisual();
          showToast(`Order #${orderNum} marked READY`);
        } else {
          playTick(587);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. PANE 2: STARLIGHT ENGINE SANDBOX (Live Canvas + Upload Photo)
     ------------------------------------------------------------------------ */
  function initStageStarCanvas() {
    const canvas = document.getElementById('stageStarCanvas');
    const pane = document.getElementById('pane-starlight');
    if (!canvas || !pane) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sandbox = canvas.parentElement;
    const modeBtns = pane.querySelectorAll('[data-star-mode]');
    const burstBtn = document.getElementById('stageBurstBtn');
    const photoInput = document.getElementById('stagePhotoInput');

    let w = 0;
    let h = 0;
    let mode = 'starry';
    let particles = [];
    let bgStars = [];
    let uploadedImg = null;
    let rafId = null;
    const pointer = { x: -9999, y: -9999, radius: 68 };

    const palette = [
      [255, 255, 255],
      [167, 243, 208],
      [43, 182, 138],
      [147, 197, 253],
      [255, 210, 170]
    ];

    const sampleSource = (scatter = true) => {
      if (w < 40 || h < 40) return;

      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, off.width, off.height);

      let usingPhoto = false;
      if (uploadedImg && uploadedImg.naturalWidth > 0) {
        usingPhoto = true;
        const pad = 16;
        const maxW = off.width - pad * 2;
        const maxH = off.height - pad * 2;
        const ratio = Math.min(maxW / uploadedImg.naturalWidth, maxH / uploadedImg.naturalHeight);
        const dw = uploadedImg.naturalWidth * ratio;
        const dh = uploadedImg.naturalHeight * ratio;
        const dx = (off.width - dw) / 2;
        const dy = (off.height - dh) / 2;
        octx.drawImage(uploadedImg, dx, dy, dw, dh);
      } else {
        // Default crisp "YP" monogram emblem
        const cx = off.width / 2;
        const cy = off.height / 2;
        const radius = Math.min(off.width, off.height) * 0.34;

        octx.strokeStyle = '#ffffff';
        octx.lineWidth = Math.max(3, radius * 0.085);
        octx.beginPath();
        octx.arc(cx, cy, radius, 0, Math.PI * 2);
        octx.stroke();

        octx.fillStyle = '#ffffff';
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.font = `700 ${Math.round(radius * 0.9)}px "Space Grotesk", system-ui, sans-serif`;
        octx.fillText('YP', cx, cy + 2);
      }

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const step = mode === 'matrix' ? 8 : 6;
      const cx = off.width / 2;
      const cy = off.height / 2;
      const next = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const i = (y * off.width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          const keep = usingPhoto
            ? (a > 60 && lum > 36)
            : (a > 110);

          if (keep) {
            const c = usingPhoto
              ? [r, g, b]
              : palette[Math.floor(Math.random() * palette.length)];
            const ang = Math.random() * Math.PI * 2;
            const dist = scatter ? Math.random() * Math.max(w, h) * 0.65 + 35 : 0;

            next.push({
              x: scatter ? cx + Math.cos(ang) * dist : x,
              y: scatter ? cy + Math.sin(ang) * dist : y,
              tx: x,
              ty: y,
              vx: scatter ? Math.cos(ang) * (Math.random() * 5 + 2) : 0,
              vy: scatter ? Math.sin(ang) * (Math.random() * 5 + 2) : 0,
              size: mode === 'matrix' ? 2.4 : Math.random() * 1.4 + 0.9,
              sr: c[0],
              sg: c[1],
              sb: c[2],
              ease: 0.07 + Math.random() * 0.04,
              phase: Math.random() * Math.PI * 2
            });
          }
        }
      }

      // Limit particles for crisp performance
      if (next.length > 1400) {
        const stride = Math.ceil(next.length / 1400);
        particles = next.filter((_, idx) => idx % stride === 0);
      } else {
        particles = next;
      }

      bgStars = Array.from({ length: 30 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.35,
        a: Math.random() * 0.45 + 0.12,
        sp: Math.random() * 0.015 + 0.006
      }));
    };

    const renderFrame = (now) => {
      if (!pane.classList.contains('is-active')) {
        rafId = null;
        return;
      }

      if (w > 20 && h > 20) {
        ctx.fillStyle = mode === 'matrix' ? 'rgba(5, 10, 18, 0.38)' : 'rgba(5, 7, 12, 0.34)';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < bgStars.length; i++) {
          const s = bgStars[i];
          s.a += s.sp;
          if (s.a > 0.68 || s.a < 0.12) s.sp *= -1;
          ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
          ctx.fillRect(s.x, s.y, s.r, s.r);
        }

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!prefersReducedMotion) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < pointer.radius * pointer.radius) {
              const d = Math.sqrt(dSq) || 1;
              const f = (pointer.radius - d) / pointer.radius;
              p.vx -= (dx / d) * f * 5.8;
              p.vy -= (dy / d) * f * 5.8;
            }
            p.vx += (p.tx - p.x) * p.ease;
            p.vy += (p.ty - p.y) * p.ease;
            p.vx *= 0.81;
            p.vy *= 0.81;
            p.x += p.vx;
            p.y += p.vy;
          }

          if (mode === 'matrix') {
            ctx.fillStyle = uploadedImg ? `rgb(${p.sr}, ${p.sg}, ${p.sb})` : '#2bb68a';
            ctx.fillRect(p.x - p.size * 0.55, p.y - p.size * 0.55, p.size * 1.25, p.size * 1.25);
          } else {
            const pulse = 0.78 + Math.sin(now * 0.004 + p.phase) * 0.22;
            ctx.fillStyle = `rgba(${p.sr}, ${p.sg}, ${p.sb}, ${pulse})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) rafId = requestAnimationFrame(renderFrame);
    };

    const resize = (scatter = false) => {
      if (!sandbox) return;
      const rect = sandbox.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sampleSource(scatter);

      if (!rafId) {
        if (prefersReducedMotion) renderFrame(0);
        else rafId = requestAnimationFrame(renderFrame);
      }
    };

    wakeStageCanvas = () => resize(particles.length === 0);

    const setPointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
    };

    sandbox.addEventListener('mousemove', (e) => setPointer(e.clientX, e.clientY), { passive: true });
    sandbox.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
    sandbox.addEventListener('touchmove', (e) => {
      if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    sandbox.addEventListener('touchend', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        modeBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.starMode || 'starry';
        sampleSource(false);
      });
    });

    if (burstBtn) {
      burstBtn.addEventListener('click', () => {
        const cx = w / 2;
        const cy = h / 2;
        particles.forEach((p) => {
          const ang = Math.atan2(p.y - cy, p.x - cx) + (Math.random() - 0.5) * 0.6;
          const power = Math.random() * 14 + 8;
          p.vx += Math.cos(ang) * power;
          p.vy += Math.sin(ang) * power;
        });
      });
    }

    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          const img = new Image();
          img.onload = () => {
            uploadedImg = img;
            sampleSource(true);
            showToast('Custom photo converted to starlight!');
          };
          img.src = evt.target.result;
        };
        reader.readAsDataURL(file);
        photoInput.value = '';
      });
    }

    window.addEventListener('resize', () => {
      if (pane.classList.contains('is-active')) resize(false);
    });
  }

  /* ------------------------------------------------------------------------
     11. PANE 3: DINE+ IDENTITY BRAND LAB
     ------------------------------------------------------------------------ */
  function initBrandLab() {
    const stage = document.getElementById('brandLabStage');
    const previewBox = document.getElementById('brandPreviewBox');
    if (!stage) return;

    const popBox = () => {
      if (!previewBox || prefersReducedMotion) return;
      previewBox.animate(
        [{ transform: 'scale(0.975)' }, { transform: 'scale(1)' }],
        { duration: 240, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    };

    stage.querySelectorAll('.swatch[data-theme]').forEach((sw) => {
      sw.addEventListener('click', () => {
        stage.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
        sw.classList.add('active');
        stage.setAttribute('data-active-theme', sw.dataset.theme || 'sapphire');
        popBox();
      });
    });

    stage.querySelectorAll('[data-brand-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stage.querySelectorAll('[data-brand-style]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        stage.setAttribute('data-active-style', btn.dataset.brandStyle || 'solid');
        popBox();
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. SCROLL REVEAL & ANIMATED COUNTERS
     ------------------------------------------------------------------------ */
  function initObservers() {
    const revealEls = document.querySelectorAll('.reveal');
    const counterEls = document.querySelectorAll('.counter-value[data-target]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('active'));
      counterEls.forEach((el) => {
        el.textContent = `${el.dataset.target}${el.dataset.suffix || ''}`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));

    const animateCounter = (el) => {
      const target = Number(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || '';
      const duration = 1000;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(eased * target)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     13. SLIDE-UP CASE STUDY DRAWER
     ------------------------------------------------------------------------ */
  function initCaseDrawer() {
    const drawer = document.getElementById('caseDrawer');
    const backdrop = document.getElementById('caseBackdrop');
    const closeBtn = document.getElementById('closeCaseBtn');
    const openBtn = document.getElementById('openActiveCaseBtn');

    const kickerEl = document.getElementById('caseKicker');
    const titleEl = document.getElementById('caseTitle');
    const summaryEl = document.getElementById('caseSummary');
    const highlightsEl = document.getElementById('caseHighlights');
    const tagsEl = document.getElementById('caseTags');
    const actionsEl = document.getElementById('caseActions');
    if (!drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    const openDrawer = (key) => {
      const data = PROJECTS_DATA[key];
      if (!data) return;

      if (kickerEl) kickerEl.textContent = data.kicker;
      if (titleEl) titleEl.textContent = data.title;
      if (summaryEl) summaryEl.textContent = data.summary;
      if (highlightsEl) {
        highlightsEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
      }
      if (tagsEl) {
        tagsEl.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
      }
      if (actionsEl) {
        actionsEl.innerHTML = data.actions
          .map((act) => {
            const cls = act.primary ? 'case-btn-primary' : 'case-btn-ghost';
            const attrs = act.external ? 'target="_blank" rel="noopener"' : '';
            const iconHtml = act.icon ? `<i class="${act.icon}"></i>` : '';
            return `<a href="${act.href}" class="${cls}" ${attrs}>${iconHtml}<span>${act.label}</span></a>`;
          })
          .join('');
      }

      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    if (openBtn) openBtn.addEventListener('click', () => openDrawer(activeProjectKey));
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a[href^="#"]')) closeDrawer();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     14. LIVE IST CLOCK, COPY NUMBER & WHATSAPP FORM
     ------------------------------------------------------------------------ */
  function initLiveClock() {
    const clockText = document.getElementById('clockText');
    if (!clockText) return;

    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const update = () => {
      clockText.textContent = formatter.format(new Date()).toUpperCase();
    };
    update();
    setInterval(update, 15000);
  }

  function initContactActions() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy || '';
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied: ${value}`);
        } catch {
          const temp = document.createElement('textarea');
          temp.value = value;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
          showToast(`Copied: ${value}`);
        }
      });
    });

    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('inqName')?.value || '').trim();
        const service = document.getElementById('inqService')?.value || 'Web / POS Project';
        const msg = (document.getElementById('inqMsg')?.value || '').trim();

        if (!name || !msg) {
          showToast('Please enter your name and project details.');
          return;
        }

        const whatsappText = [
          `Hi Yash! I visited your portfolio website.`,
          ``,
          `*Name / Brand:* ${name}`,
          `*Looking For:* ${service}`,
          `*Details:* ${msg}`
        ].join('\n');

        window.open(`https://wa.me/919737903340?text=${encodeURIComponent(whatsappText)}`, '_blank', 'noopener');
        showToast('Opening WhatsApp...');
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT ALL MODULES
     ------------------------------------------------------------------------ */
  initHeroPortrait();
  initStarIntroCanvas();
  initIntroMorph();
  initMoodSwitcher();
  initMobileMenu();
  initScrollHandlers();
  initLiveDisplay();
  initKotSimulator();
  initStageStarCanvas();
  initBrandLab();
  initObservers();
  initCaseDrawer();
  initLiveClock();
  initContactActions();
});