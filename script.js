/* ══════════════════════════════════════════════════
   WQFA — Script
══════════════════════════════════════════════════ */

/* ── INJECT GIFT BOX SVG INTO PRODUCT CARDS ── */
(function () {
  const giftBoxSVG = `<svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gbFront" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1e1a12"/>
        <stop offset="100%" stop-color="#0a0907"/>
      </linearGradient>
      <linearGradient id="gbTop" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#2a2318"/>
        <stop offset="100%" stop-color="#1a1510"/>
      </linearGradient>
      <linearGradient id="gbSide" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#161210"/>
        <stop offset="100%" stop-color="#090706"/>
      </linearGradient>
      <linearGradient id="gbLidF" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#28221a"/>
        <stop offset="100%" stop-color="#171310"/>
      </linearGradient>
      <linearGradient id="gbLidS" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1c1812"/>
        <stop offset="100%" stop-color="#0c0a08"/>
      </linearGradient>
      <linearGradient id="gbGoldH" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8B6914" stop-opacity="0.3"/>
        <stop offset="30%" stop-color="#C9A96E"/>
        <stop offset="50%" stop-color="#F0D080"/>
        <stop offset="70%" stop-color="#C9A96E"/>
        <stop offset="100%" stop-color="#8B6914" stop-opacity="0.3"/>
      </linearGradient>
      <linearGradient id="gbGoldV" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F0D080"/>
        <stop offset="100%" stop-color="#8B6914" stop-opacity="0.4"/>
      </linearGradient>
      <radialGradient id="gbLock" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F0D080"/>
        <stop offset="100%" stop-color="#8B6914"/>
      </radialGradient>
      <filter id="gbGlow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.5" result="b"/>
        <feComposite in="SourceGraphic" in2="b" operator="over"/>
      </filter>
    </defs>
    <!-- Ground shadow -->
    <ellipse cx="36" cy="66" rx="22" ry="3.5" fill="#000" opacity="0.5"/>
    <!-- Box body front -->
    <rect x="10" y="36" width="42" height="26" rx="1.5" fill="url(#gbFront)"/>
    <!-- Box body right side -->
    <polygon points="52,36 62,28 62,54 52,62" fill="url(#gbSide)"/>
    <!-- Box body top face (behind lid) -->
    <polygon points="10,36 20,28 62,28 52,36" fill="url(#gbTop)" opacity="0.5"/>
    <!-- Gold arabesque band on body -->
    <line x1="10" y1="44" x2="52" y2="44" stroke="url(#gbGoldH)" stroke-width="0.7"/>
    <line x1="10" y1="50" x2="52" y2="50" stroke="url(#gbGoldH)" stroke-width="0.7"/>
    <path d="M12 47 Q17 44.5 22 47 Q27 49.5 32 47 Q37 44.5 42 47 Q47 49.5 52 47"
          stroke="#C9A96E" stroke-width="0.7" fill="none" opacity="0.7"/>
    <!-- Vertical gold strap -->
    <line x1="31" y1="36" x2="31" y2="62" stroke="url(#gbGoldV)" stroke-width="0.9" opacity="0.5"/>
    <!-- Corner hardware -->
    <g fill="#C9A96E" opacity="0.65">
      <polygon points="10,36 16,36 10,42"/>
      <polygon points="52,36 46,36 52,42"/>
      <polygon points="10,62 16,62 10,56"/>
      <polygon points="52,62 46,62 52,56"/>
    </g>
    <g fill="#F0D080" opacity="0.6">
      <circle cx="14" cy="39.5" r="1.2"/>
      <circle cx="48" cy="39.5" r="1.2"/>
      <circle cx="14" cy="58" r="1.2"/>
      <circle cx="48" cy="58" r="1.2"/>
    </g>
    <!-- Center clasp / lock -->
    <rect x="27.5" y="47" width="7" height="6" rx="1.5" fill="#111" stroke="#C9A96E" stroke-width="0.7" opacity="0.9"/>
    <circle cx="31" cy="50" r="1.8" fill="none" stroke="#F0D080" stroke-width="0.7" opacity="0.8"/>
    <!-- Lid front face (slightly lifted — glow crack at bottom) -->
    <polygon points="10,36 10,22 52,22 52,36" fill="url(#gbLidF)"/>
    <!-- Lid right side -->
    <polygon points="52,22 62,14 62,28 52,36" fill="url(#gbLidS)"/>
    <!-- Lid top face -->
    <polygon points="10,22 20,14 62,14 52,22" fill="#201c14"/>
    <!-- Lid gold trim -->
    <line x1="10" y1="22" x2="52" y2="22" stroke="url(#gbGoldH)" stroke-width="0.8"/>
    <line x1="10" y1="36" x2="52" y2="36" stroke="url(#gbGoldH)" stroke-width="1.0"/>
    <line x1="10" y1="28" x2="52" y2="28" stroke="url(#gbGoldH)" stroke-width="0.5" opacity="0.45"/>
    <!-- Arabesque on lid -->
    <path d="M12 31 Q17 28.5 22 31 Q27 33.5 32 31 Q37 28.5 42 31 Q47 33.5 52 31"
          stroke="#C9A96E" stroke-width="0.6" fill="none" opacity="0.5"/>
    <!-- GLOWING CRACK at lid-body seam -->
    <line x1="10" y1="36" x2="52" y2="36" stroke="#FFFBE0" stroke-width="1.8" opacity="0.9" filter="url(#gbGlow)"/>
    <line x1="16" y1="36" x2="46" y2="36" stroke="#FFFBE0" stroke-width="2.5" opacity="1" filter="url(#gbGlow)"/>
    <!-- Lid corner hardware -->
    <g fill="#C9A96E" opacity="0.6">
      <polygon points="10,22 16,22 10,28"/>
      <polygon points="52,22 46,22 52,28"/>
    </g>
    <g fill="#F0D080" opacity="0.55">
      <circle cx="14" cy="25" r="1.2"/>
      <circle cx="48" cy="25" r="1.2"/>
    </g>
    <!-- WQFA mark -->
    <text x="31" y="57" text-anchor="middle" font-family="Cinzel,serif" font-size="5.5"
          fill="#C9A96E" opacity="0.45" letter-spacing="2">WQFA</text>
  </svg>`;

  document.querySelectorAll('.teaser-card-icon').forEach(el => {
    el.innerHTML = giftBoxSVG;
  });
})();


/* ── PARTICLE SYSTEM ── */
(function () {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animFrame;
  const GOLD = { r: 201, g: 169, b: 110 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function createParticle() {
    return {
      x:     rand(0, W),
      y:     rand(0, H),
      r:     rand(0.3, 1.8),
      alpha: rand(0.05, 0.3),
      speed: rand(0.1, 0.4),
      angle: rand(0, Math.PI * 2),
      pulse: rand(0, Math.PI * 2),
      pulseSpeed: rand(0.005, 0.015),
    };
  }

  function init() {
    resize();
    particles = [];
    const count = Math.floor((W * H) / 12000);
    for (let i = 0; i < Math.min(count, 80); i++) {
      particles.push(createParticle());
    }
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.pulse += p.pulseSpeed;
      const a = p.alpha * (0.5 + 0.5 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${GOLD.r},${GOLD.g},${GOLD.b},${a})`;
      ctx.fill();

      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed * 0.5 - 0.15;

      if (p.y < -10 || p.x < -10 || p.x > W + 10) {
        Object.assign(p, createParticle(), { y: H + 10, x: rand(0, W) });
      }
    });
    animFrame = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => { init(); });
  init();
  tick();
})();


/* ── NAVBAR SCROLL ── */
(function () {
  const navbar = document.getElementById('navbar');
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Active nav link highlight
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  function highlightNav() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
})();


/* ── HAMBURGER MENU ── */
(function () {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  let scrollY = 0;

  function openMenu() {
    scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    btn.classList.add('open');
    links.classList.add('open');
  }

  function closeMenu() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    window.scrollTo(0, scrollY);
    btn.classList.remove('open');
    links.classList.remove('open');
  }

  btn.addEventListener('click', () => {
    links.classList.contains('open') ? closeMenu() : openMenu();
  });

  links.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
      closeMenu();
    });
  });
})();


/* ── COUNTDOWN TIMER ── */
(function () {
  const launchDate = new Date();
  launchDate.setDate(launchDate.getDate() + 2); // 2 days from now
  launchDate.setHours(0, 0, 0, 0);

  const els = {
    days:  document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins:  document.getElementById('cd-mins'),
    secs:  document.getElementById('cd-secs'),
  };

  const sEls = {
    days:  document.getElementById('scd-days'),
    hours: document.getElementById('scd-hours'),
    mins:  document.getElementById('scd-mins'),
    secs:  document.getElementById('scd-secs'),
  };

  function pad(n) { return String(n).padStart(2, '0'); }

  function update() {
    const now  = new Date();
    let diff   = launchDate - now;

    if (diff <= 0) {
      [...Object.values(els), ...Object.values(sEls)].forEach(el => { if (el) el.textContent = '00'; });
      return;
    }

    const days  = Math.floor(diff / 86400000); diff -= days  * 86400000;
    const hours = Math.floor(diff / 3600000);  diff -= hours * 3600000;
    const mins  = Math.floor(diff / 60000);    diff -= mins  * 60000;
    const secs  = Math.floor(diff / 1000);

    const dStr = pad(days), hStr = pad(hours), mStr = pad(mins), sStr = pad(secs);

    if (els.days)  els.days.textContent  = dStr;
    if (els.hours) els.hours.textContent = hStr;
    if (els.mins)  els.mins.textContent  = mStr;
    if (els.secs)  els.secs.textContent  = sStr;

    if (sEls.days)  sEls.days.textContent  = dStr;
    if (sEls.hours) sEls.hours.textContent = hStr;
    if (sEls.mins)  sEls.mins.textContent  = mStr;
    if (sEls.secs)  sEls.secs.textContent  = sStr;
  }

  update();
  setInterval(update, 1000);
})();


/* ── STICKY COUNTDOWN VISIBILITY ── */
(function () {
  const sticky   = document.getElementById('stickyCountdown');
  const heroSect = document.getElementById('home');
  if (!sticky || !heroSect) return;

  let ticking = false;

  function check() {
    const heroBottom = heroSect.offsetTop + heroSect.offsetHeight;
    sticky.classList.toggle('visible', window.scrollY > heroBottom - 120);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(check); ticking = true; }
  }, { passive: true });
})();


/* ── NOTIFY FORM ── */
(function () {
  const form    = document.getElementById('notifyForm');
  const success = document.getElementById('notifySuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    if (success) success.classList.add('show');
  });
})();


/* ── CONTACT FORM ── */
(function () {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.textContent = 'Sending…';
      btn.disabled = true;
    }
    setTimeout(() => {
      if (btn) { btn.style.display = 'none'; }
      if (success) success.classList.add('show');
      form.querySelectorAll('input, textarea').forEach(el => el.value = '');
    }, 1000);
  });
})();


/* ── INTERSECTION OBSERVER — fade-up & card reveal ── */
(function () {
  const fadeEls = document.querySelectorAll(
    '.about-container, .products-container, .verse-container, .contact-container, .about-quote-block, .about-teaser-block'
  );

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
    obs.observe(el);
  });

  // Teaser cards with staggered delay
  const cards = document.querySelectorAll('.teaser-card');
  const cardObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0');
        setTimeout(() => {
          entry.target.classList.add('visible');
          entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease, border-color 0.45s ease, box-shadow 0.45s ease, background 0.45s ease';
        }, delay);
        cardObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  cards.forEach(c => cardObs.observe(c));
})();


/* ── REVIEWS SLIDER ── */
(function () {
  const track     = document.getElementById('reviewsTrack');
  const dotsWrap  = document.getElementById('reviewsDots');
  if (!track || !dotsWrap) return;

  const cards    = Array.from(track.children);
  const cardW    = () => cards[0].getBoundingClientRect().width + 16;
  let   current  = 0;
  let   autoPlay;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'review-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Review ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * cardW()}px)`;
    dotsWrap.querySelectorAll('.review-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function startAuto() {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => goTo(current + 1), 4000);
  }

  // Touch drag
  let startX = 0, dragging = false;
  track.parentElement.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    dragging = true;
    clearInterval(autoPlay);
  }, { passive: true });

  track.parentElement.addEventListener('touchend', e => {
    if (!dragging) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
    dragging = false;
    startAuto();
  });

  // Mouse drag
  let mouseStartX = 0, mouseDragging = false;
  track.parentElement.addEventListener('mousedown', e => {
    mouseStartX = e.clientX;
    mouseDragging = true;
    clearInterval(autoPlay);
  });
  window.addEventListener('mouseup', e => {
    if (!mouseDragging) return;
    const dx = e.clientX - mouseStartX;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
    mouseDragging = false;
    startAuto();
  });

  startAuto();
})();


/* ── PARALLAX DEPTH SCROLL ── */
(function () {
  const layer1 = document.querySelector('.layer-depth-1');
  const layer2 = document.querySelector('.layer-depth-2');
  const layer3 = document.querySelector('.layer-depth-3');
  const heroArabesque = document.querySelector('.hero-bg-arabesque');
  const eyebrowWrap   = document.querySelector('.hero-eyebrow-wrap');
  const revealStage   = document.getElementById('revealStage');
  const heroText      = document.querySelector('.hero-text-block');
  const countdown     = document.querySelector('.countdown-wrapper');

  let ticking = false;
  let lastY    = 0;

  function applyParallax() {
    const y = window.scrollY;
    lastY = y;

    /* ── Background layers (fixed, move at fraction of scroll) ── */
    if (layer1) layer1.style.transform = `translateY(${y * 0.08}px)`;
    if (layer2) layer2.style.transform = `translateY(${y * 0.14}px)`;
    if (layer3) layer3.style.transform = `translateY(${y * 0.22}px)`;

    /* ── Hero elements — each on its own depth plane ── */
    /* eyebrow: barely moves (sky-far plane) */
    if (eyebrowWrap) eyebrowWrap.style.transform = `translateX(-50%) translateY(${y * -0.06}px)`;

    /* hero arabesque ring: very slow */
    if (heroArabesque) {
      heroArabesque.style.transform =
        `translate(-50%, calc(-50% + ${y * -0.12}px)) scale(${1 + y * 0.0001})`;
    }

    /* treasure chest: mid depth — moves up faster creating 3D separation */
    if (revealStage) {
      revealStage.style.transform = `translateY(${y * -0.18}px) scale(${1 + y * 0.00015})`;
    }

    /* hero text: slower than chest — feels like text is on glass in front */
    if (heroText) {
      heroText.style.transform = `translateY(${y * -0.06}px)`;
    }

    /* countdown: nearly static — feels pinned to front glass */
    if (countdown) {
      countdown.style.transform = `translateY(${y * -0.03}px)`;
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(applyParallax);
      ticking = true;
    }
  }, { passive: true });
})();


/* ── BUTTERFLY — fly in when about section scrolls into view ── */
(function () {
  const butterfly   = document.getElementById('butterfly');
  const aboutSect   = document.getElementById('about');
  if (!butterfly || !aboutSect) return;

  let triggered = false;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        obs.disconnect();

        /* Wait for the section to be comfortably in view before butterfly enters */
        setTimeout(() => {
          butterfly.classList.add('fly-in');

          /* After fly-in completes, switch to perched state (slow sway + slower wing flap) */
          butterfly.addEventListener('animationend', () => {
            butterfly.classList.remove('fly-in');
            butterfly.classList.add('perched');
          }, { once: true });
        }, 600);
      }
    });
  }, { threshold: 0.35 });

  obs.observe(aboutSect);
})();


/* ── SMOOTH ANCHOR SCROLL (iOS fix) ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── TREASURE CHEST — light flicker on crack line ── */
(function () {
  const svg = document.getElementById('drapeSvg');
  if (!svg) return;

  const crackLines = svg.querySelectorAll('line');
  let t = 0;

  function flicker() {
    t += 0.018;
    crackLines.forEach((line, i) => {
      const base = parseFloat(line.getAttribute('opacity') || 1);
      const flick = 0.85 + 0.15 * Math.sin(t * 2.2 + i * 0.9);
      line.style.opacity = Math.min(1, base * flick);
    });
    requestAnimationFrame(flicker);
  }
  flicker();
})();
