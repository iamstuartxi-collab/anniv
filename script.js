// ============================================================
//  CUSTOMIZE ME
// ============================================================
const ANNIVERSARY_START = '2023-04-24T00:00:00'; // April 24, 2023 — Leslie & Carl Stuart
const TAGLINES = [
  'Every day with you is a love story, Leslie.',
  'You are my favorite everything.',
  'Forever feels short with you.',
  'Still choosing you, every single day.',
  'Leslie, you are my once-in-a-lifetime.'
];
const BALLOON_MESSAGES = [
  "Leslie, you are my favorite hello and hardest goodbye.",
  "I'd pick you. In every lifetime.",
  "You make my heart smile, every single day.",
  "Home is wherever you are.",
  "Thank you for being mine since April 24, 2023.",
  "You're my whole world, Leslie. — Carl Stuart"
];

// ============================================================
//  PHOTOS — every picture shows up in the photo wall
// ============================================================
const PHOTOS = [
  'assets/IMG_2037.jpeg',
  'assets/IMG_2167.jpeg',
  'assets/IMG_2168.jpeg',
  'assets/IMG_2169.jpeg',
  'assets/IMG_2170.jpeg',
  'assets/IMG_2171.jpeg',
  'assets/IMG_2172.jpeg',
  'assets/20260111_221925696.jpeg',
  'assets/20260111_221959698.jpeg',
  'assets/20260111_222015035.jpeg',
  'assets/20260111_222030335.jpeg',
  'assets/20260111_222035657.jpeg',
  'assets/IMG_2575.jpeg',
  'assets/IMG_2576.jpeg',
  'assets/IMG_2577.jpeg',
  'assets/IMG_2578.jpeg',
  'assets/IMG_2579.jpeg',
  'assets/IMG_2580.jpeg',
  'assets/IMG_2581.jpeg',
  'assets/IMG_2582.jpeg',
  'assets/IMG_2583.jpeg',
  'assets/IMG_2584.jpeg',
  'assets/IMG_2585.jpeg',
  'assets/IMG_2586.jpeg',
  'assets/IMG_2587.jpeg',
  'assets/IMG_2588.jpeg',
  'assets/IMG_2589.jpeg',
  'assets/IMG_2590.jpeg',
  'assets/IMG_2591.jpeg',
  'assets/IMG_2592.jpeg',
  'assets/IMG_2593.jpeg',
  'assets/IMG_2594.jpeg',
  'assets/IMG_2595.jpeg',
  'assets/IMG_2596.jpeg',
  'assets/IMG_2597.jpeg',
  'assets/IMG_2598.jpeg',
  'assets/IMG_2599.jpeg',
  'assets/IMG_2600.jpeg',
  'assets/IMG_2601.jpeg',
  'assets/IMG_2602.jpeg',
  'assets/IMG_2603.jpeg',
  'assets/IMG_2604.jpeg',
  'assets/IMG_2605.jpeg',
  'assets/IMG_2606.jpeg',
  'assets/IMG_2607.jpeg',
  'assets/IMG_2608.jpeg',
  'assets/IMG_2609.jpeg',
  'assets/IMG_2610.jpeg',
  'assets/IMG_2611.jpeg',
];

// ============================================================
//  SHUFFLE PHOTOS — so pictures from the same moment spread out
// ============================================================
(function shufflePhotos() {
  for (let i = PHOTOS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [PHOTOS[i], PHOTOS[j]] = [PHOTOS[j], PHOTOS[i]];
  }
})();

document.body.classList.add('intro-open');

// ============================================================
//  INTRO LOCKPAD
// ============================================================
const PASSCODE = '241106';

// ============================================================
//  INTRO AMBIENCE — petals, hearts, sparkles
// ============================================================
(function introAmbience() {
  const petalsWrap   = document.getElementById('introPetals');
  const heartsWrap   = document.getElementById('introHearts');
  const sparklesWrap = document.getElementById('introSparkles');
  if (!petalsWrap || !heartsWrap || !sparklesWrap) return;

  // Petal palettes: alternating purple & gold
  const PETAL_VARIANTS = [
    { p1: '#e8d0ff', p2: '#a160e8', p3: '#5b2f8e', glow: 'rgba(122, 63, 181, 0.45)' },  // purple
    { p1: '#fff4b8', p2: '#ffd84d', p3: '#b38a00', glow: 'rgba(255, 200, 60, 0.45)' },  // gold
    { p1: '#d9bdff', p2: '#7a3fb5', p3: '#3d1a6b', glow: 'rgba(61, 26, 107, 0.45)' },   // deep purple
  ];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    const v = PETAL_VARIANTS[i % PETAL_VARIANTS.length];
    p.style.setProperty('--p1', v.p1);
    p.style.setProperty('--p2', v.p2);
    p.style.setProperty('--p3', v.p3);
    const size = 12 + Math.random() * 14;
    p.style.width = p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${9 + Math.random() * 8}s`;
    p.style.animationDelay = `${-Math.random() * 12}s`;
    p.style.opacity = (0.6 + Math.random() * 0.3).toFixed(2);
    p.style.filter = `drop-shadow(0 4px 6px ${v.glow})`;
    petalsWrap.appendChild(p);
  }

  // Rising hearts — mix of gold and violet
  const HEARTS = ['♥', '♡', '❤', '❥'];
  const HEART_COLORS = [
    { c: '#ffe380', g: 'rgba(255, 216, 77, 0.8)' },     // gold
    { c: '#c89aff', g: 'rgba(178, 119, 255, 0.7)' },    // lavender
    { c: '#fff2a3', g: 'rgba(255, 244, 180, 0.8)' },    // pale gold
    { c: '#a160e8', g: 'rgba(122, 63, 181, 0.7)' },     // purple
  ];
  for (let i = 0; i < 12; i++) {
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    const col = HEART_COLORS[i % HEART_COLORS.length];
    h.style.setProperty('--hc', col.c);
    h.style.setProperty('--hg', col.g);
    h.style.left = `${Math.random() * 100}%`;
    h.style.fontSize = `${14 + Math.random() * 18}px`;
    h.style.animationDuration = `${11 + Math.random() * 10}s`;
    h.style.animationDelay = `${-Math.random() * 15}s`;
    h.style.setProperty('--sway', `${(Math.random() - 0.5) * 80}px`);
    heartsWrap.appendChild(h);
  }

  // 28 twinkling sparkles
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.style.left = `${Math.random() * 100}%`;
    s.style.top  = `${Math.random() * 100}%`;
    const scale = 0.5 + Math.random() * 1.2;
    s.style.transform = `scale(${scale})`;
    s.style.animationDuration = `${1.8 + Math.random() * 2.6}s`;
    s.style.animationDelay = `${-Math.random() * 3}s`;
    sparklesWrap.appendChild(s);
  }
})();

(function introLockpad() {
  const intro    = document.getElementById('intro');
  const pad      = document.getElementById('lockpad');
  const comboEl  = document.getElementById('comboLock');
  const msgEl    = document.getElementById('lockMessage');
  const enterBtn = document.getElementById('enterBtn');
  if (!intro || !pad || !comboEl) return;

  const combo = new Array(PASSCODE.length).fill(0);
  let locked = false;
  let focused = 0;

  const WRONG_MESSAGES = [
    "are you sure you're my bb?",
    "hmm… that's not it, baby",
    "nope, try again my love ♥",
    "are you really my bb??",
  ];
  let wrongIdx = 0;

  // Build wheels: each is a vertical reel showing digits 0–9
  const wheels = [];
  for (let i = 0; i < PASSCODE.length; i++) {
    const w = document.createElement('div');
    w.className = 'combo-wheel';
    w.tabIndex = 0;
    w.setAttribute('role', 'spinbutton');
    w.setAttribute('aria-label', `Digit ${i + 1}`);
    w.setAttribute('aria-valuemin', '0');
    w.setAttribute('aria-valuemax', '9');
    w.setAttribute('aria-valuenow', '0');
    w.dataset.idx = i;

    const reel = document.createElement('div');
    reel.className = 'wheel-reel';
    // 10 digits (0–9) + a duplicate 0 at the end for seamless 9→0 roll
    for (let d = 0; d <= 10; d++) {
      const s = document.createElement('span');
      s.textContent = String(d % 10);
      reel.appendChild(s);
    }
    w.appendChild(reel);
    comboEl.appendChild(w);
    wheels.push(w);
  }

  // Measure single digit height from the real CSS var
  function digitHeight(w) {
    const s = getComputedStyle(w).getPropertyValue('--wh').trim() || '34';
    return parseFloat(s) || 34;
  }

  function setWheel(i, value, animate = true) {
    const v = ((value % 10) + 10) % 10;
    const w = wheels[i];
    const reel = w.querySelector('.wheel-reel');
    const h = digitHeight(w);
    reel.style.transition = animate ? '' : 'none';
    reel.style.transform = `translateY(${-v * h}px)`;
    w.dataset.value = String(v);
    w.setAttribute('aria-valuenow', String(v));
    combo[i] = v;
    w.classList.remove('spinning');
    // trigger reflow so animation restarts on repeat spins
    void w.offsetWidth;
    if (animate) w.classList.add('spinning');
    if (!animate) reel.style.transition = '';
  }

  function spin(i, dir) {
    if (locked) return;
    const current = combo[i];
    const next = ((current + dir) % 10 + 10) % 10;
    // Seamless wrap: when going 9 → 0, roll DOWN to the duplicate 0 (position 10), then snap back
    if (dir > 0 && current === 9) {
      const w = wheels[i];
      const reel = w.querySelector('.wheel-reel');
      const h = digitHeight(w);
      reel.style.transition = '';
      reel.style.transform = `translateY(${-10 * h}px)`;
      w.classList.add('spinning');
      setTimeout(() => {
        reel.style.transition = 'none';
        reel.style.transform = 'translateY(0px)';
        void reel.offsetWidth;
        reel.style.transition = '';
        w.classList.remove('spinning');
      }, 360);
      combo[i] = 0;
      w.dataset.value = '0';
      w.setAttribute('aria-valuenow', '0');
    } else {
      setWheel(i, next, true);
    }
    pad.classList.remove('wrong');
    setMessage('');
    // Auto-check when combination is complete & matches
    if (combo.join('') === PASSCODE) unlock();
  }

  function setMessage(text, type = '') {
    msgEl.textContent = text || '\u00A0';
    msgEl.className = 'lock-message' + (type ? ' ' + type : '');
  }

  function tryUnlock() {
    if (locked) return;
    if (combo.join('') === PASSCODE) {
      unlock();
    } else {
      wrong();
    }
  }

  function wrong() {
    locked = true;
    pad.classList.add('shake', 'wrong');
    setMessage(WRONG_MESSAGES[wrongIdx % WRONG_MESSAGES.length], 'error');
    wrongIdx++;
    setTimeout(() => {
      pad.classList.remove('shake');
      locked = false;
    }, 900);
  }

  function unlock() {
    if (locked && !pad.classList.contains('unlocked')) return;
    locked = true;
    pad.classList.remove('wrong');
    pad.classList.add('unlocked');
    setMessage('welcome, my love ♥', 'success');

    if (window.song && window.song.play) window.song.play();

    setTimeout(() => {
      burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 140);
    }, 300);

    setTimeout(() => {
      intro.classList.add('hide');
      document.body.classList.remove('intro-open');
      burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 100);
      startTypewriter();
    }, 1700);
  }

  // Initialise each wheel at 0
  wheels.forEach((_, i) => setWheel(i, 0, false));

  // --- Interactions ---
  wheels.forEach((w, i) => {
    // Click: top half = decrement, bottom half = increment (like a real thumb-wheel)
    w.addEventListener('click', (e) => {
      const rect = w.getBoundingClientRect();
      const y = e.clientY - rect.top;
      focused = i;
      w.focus();
      spin(i, y < rect.height / 2 ? -1 : +1);
    });

    // Mouse wheel / touchpad
    w.addEventListener('wheel', (e) => {
      e.preventDefault();
      focused = i;
      spin(i, e.deltaY > 0 ? +1 : -1);
    }, { passive: false });

    // Vertical drag / swipe — step through digits as you drag
    let dragStartY = null;
    let dragStartVal = 0;
    let lastStep = 0;
    const onDown = (ev) => {
      const p = ev.touches ? ev.touches[0] : ev;
      dragStartY = p.clientY;
      dragStartVal = combo[i];
      lastStep = 0;
      focused = i;
      w.focus();
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onUp);
    };
    const onMove = (ev) => {
      if (dragStartY == null) return;
      if (ev.cancelable) ev.preventDefault();
      const p = ev.touches ? ev.touches[0] : ev;
      const step = Math.round((p.clientY - dragStartY) / 16); // 16px per step
      if (step !== lastStep) {
        const delta = step - lastStep;
        // Drag down increments (wheel rotates so next digit rolls up into view)
        spin(i, delta > 0 ? +1 : -1);
        lastStep = step;
      }
    };
    const onUp = () => {
      dragStartY = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
    w.addEventListener('mousedown', onDown);
    w.addEventListener('touchstart', onDown, { passive: true });

    // Per-wheel keyboard handling
    w.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp')        { e.preventDefault(); spin(i, -1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); spin(i, +1); }
      else if (e.key === 'ArrowLeft')  { e.preventDefault(); if (i > 0) { focused = i - 1; wheels[i - 1].focus(); } }
      else if (e.key === 'ArrowRight') { e.preventDefault(); if (i < wheels.length - 1) { focused = i + 1; wheels[i + 1].focus(); } }
      else if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        const target = Number(e.key);
        setWheel(i, target, true);
        pad.classList.remove('wrong');
        setMessage('');
        if (combo.join('') === PASSCODE) unlock();
        if (i < wheels.length - 1) { focused = i + 1; wheels[i + 1].focus(); }
      }
    });
  });

  // ENTER button inside the heart
  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      tryUnlock();
    });
  }

  // Global keyboard shortcuts (when no wheel focused)
  document.addEventListener('keydown', (e) => {
    if (intro.classList.contains('hide')) return;
    const onWheel = wheels.some(w => document.activeElement === w);
    if (onWheel) return; // per-wheel handler takes over
    if (e.key === 'Enter') { tryUnlock(); }
    else if (/^[0-9]$/.test(e.key)) {
      // Fill next empty position (or first wheel) when typing
      setWheel(focused, Number(e.key), true);
      pad.classList.remove('wrong');
      setMessage('');
      if (combo.join('') === PASSCODE) unlock();
      if (focused < wheels.length - 1) { focused++; wheels[focused].focus(); }
    }
  });
})();

// ============================================================
//  TYPEWRITER TAGLINE
// ============================================================
function startTypewriter() {
  const el = document.getElementById('typed');
  if (!el) return;
  let idx = 0;

  async function typePhrase(text) {
    for (let i = 0; i <= text.length; i++) {
      el.textContent = text.slice(0, i);
      await sleep(55 + Math.random() * 40);
    }
    await sleep(2200);
    for (let i = text.length; i >= 0; i--) {
      el.textContent = text.slice(0, i);
      await sleep(25);
    }
    await sleep(300);
  }
  async function loop() {
    while (true) {
      await typePhrase(TAGLINES[idx]);
      idx = (idx + 1) % TAGLINES.length;
    }
  }
  loop();
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// ============================================================
//  LIVE COUNTER
// ============================================================
function updateCounter() {
  const start = new Date(ANNIVERSARY_START);
  const now = new Date();
  if (isNaN(start)) return;
  let diff = now - start;
  if (diff < 0) diff = 0;

  const totalSeconds = Math.floor(diff / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours   = Math.floor(totalMinutes / 60);

  let years  = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days   = now.getDate()  - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) { years -= 1; months += 12; }

  const hours   = totalHours % 24;
  const minutes = totalMinutes % 60;

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  };
  set('years', years);
  set('months', months);
  set('days', days);
  set('hours', hours);
  set('minutes', minutes);
}
updateCounter();
setInterval(updateCounter, 30000);

// ============================================================
//  FLOATING HEARTS + PETALS (romantic drift)
// ============================================================
(function floaters() {
  const container = document.querySelector('.floaters');
  if (!container) return;
  // Mix of hearts, little flowers, and petals for a more romantic drift
  const glyphs = ['♥', '♡', '❤', '✿', '❀', '❁', '•', '✾'];
  const colors = [
    'rgba(217, 77, 115, 0.55)',  // rose
    'rgba(255, 126, 157, 0.55)', // pink
    'rgba(249, 200, 70, 0.70)',  // gold / yellow tulip
    'rgba(245, 197, 66, 0.70)',  // tulip yellow
    'rgba(200, 162, 90, 0.55)',  // champagne
    'rgba(139, 77, 184, 0.55)',  // purple
    'rgba(145, 85, 196, 0.60)',  // tulip purple
    'rgba(216, 189, 238, 0.75)', // lavender
    'rgba(27, 42, 78, 0.35)',    // navy
    'rgba(255, 215, 224, 0.75)', // blush
  ];

  const make = () => {
    const s = document.createElement('span');
    s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    const size = 12 + Math.random() * 24;
    s.style.left = Math.random() * 100 + 'vw';
    s.style.fontSize = size + 'px';
    s.style.color = colors[Math.floor(Math.random() * colors.length)];
    s.style.animationDuration = 12 + Math.random() * 14 + 's';
    s.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
    container.appendChild(s);
    setTimeout(() => s.remove(), 28000);
  };
  for (let i = 0; i < 8; i++) setTimeout(make, i * 400);
  setInterval(make, 1200);
})();

// ============================================================
//  SPARKLE CURSOR TRAIL (gentle, throttled)
// ============================================================
(function sparkleTrail() {
  // Skip on touch devices — feels laggy and unneeded
  if (matchMedia && matchMedia('(hover: none)').matches) return;
  let last = 0;
  document.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - last < 60) return;
    last = now;
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.style.left = e.clientX + (Math.random() * 10 - 5) + 'px';
    s.style.top  = e.clientY + (Math.random() * 10 - 5) + 'px';
    const hue = Math.random() > 0.5 ? '#ffe6b3' : '#ffd7e0';
    s.style.background = `radial-gradient(circle, #fff 0%, ${hue} 45%, transparent 70%)`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 950);
  });
})();

// ============================================================
//  REVEAL ON SCROLL
// ============================================================
(function revealOnScroll() {
  const targets = document.querySelectorAll(
    '.section-title, .section-sub, .timeline li, .pola, .flip, .counter, .hero-split, .scratch-wrap, .balloons, .finale, .video-wrap, .hero-strip, .anniv-banner, .stat-card, .stats-footer, .envelope, .tulip-garden, .verse-intro, .v-card, .verse-closing, .chapter, .miles-card, .jar-wrap, .stars-card, .stars-wish, .capsule-wrap, .capsule-countdown'
  );
  targets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 40);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(el => io.observe(el));
})();

// ============================================================
//  STATS — animated count up when scrolled into view
// ============================================================
(function animatedStats() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length) return;

  const formatNumber = (n) => n.toLocaleString('en-US');
  const animate = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1800;
    // Big numbers run faster to avoid jank
    const fps = 60;
    const steps = Math.round(duration / (1000 / fps));
    let i = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(target * eased);
      el.textContent = formatNumber(value);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = formatNumber(target);
      i++;
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animate(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.35 });
  nums.forEach(n => io.observe(n));
})();

// ============================================================
//  ENVELOPE — click to open, draw the signature, confetti
// ============================================================
(function envelopeLetter() {
  const env  = document.getElementById('envelope');
  const wrap = env ? env.closest('.envelope-wrap') : null;
  const sig  = document.querySelector('.sig-path');
  const reveal = document.getElementById('letterReveal');
  if (!env || !wrap) return;

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    env.classList.add('open');
    wrap.classList.add('open');
    if (reveal) reveal.setAttribute('aria-hidden', 'false');

    // Kick off the signature stroke draw after the paper has dropped and reveal expanded
    setTimeout(() => { if (sig) sig.classList.add('draw'); }, 2200);

    // Soft confetti burst over the seal
    setTimeout(() => {
      const r = env.getBoundingClientRect();
      if (typeof burstConfetti === 'function') {
        burstConfetti(r.left + r.width / 2, r.top + r.height * 0.4, 60);
      }
    }, 250);

    // Gentle scroll so the full letter comes into view once it's expanded
    setTimeout(() => {
      if (reveal && typeof reveal.scrollIntoView === 'function') {
        reveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1700);
  };

  env.addEventListener('click', open);
  env.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });

  // Gentle wiggle when the envelope comes into view — invites a click
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !opened) {
        env.animate(
          [{ transform: 'translateY(0)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }],
          { duration: 1400, iterations: 1, easing: 'ease-in-out' }
        );
      }
    });
  }, { threshold: 0.5 });
  io.observe(env);
})();

// ============================================================
//  FLIP CARDS
// ============================================================
document.querySelectorAll('.flip').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    const rect = card.getBoundingClientRect();
    if (card.classList.contains('flipped')) {
      burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 25);
    }
  });
});

// ============================================================
//  BALLOONS
// ============================================================
(function balloons() {
  const area = document.getElementById('balloonsArea');
  if (!area) return;
  const colors = ['navy', 'yellow', 'soft-y', 'soft-n', 'yellow', 'navy'];
  const count = BALLOON_MESSAGES.length;

  function layout() {
    area.querySelectorAll('.balloon').forEach(b => b.remove());
    const isMobile = window.innerWidth < 700;
    const cols = isMobile ? 2 : 3;
    const rows = Math.ceil(count / cols);
    const w = area.clientWidth;
    const h = Math.max(area.clientHeight, rows * 180);
    area.style.minHeight = h + 'px';

    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const b = document.createElement('div');
      b.className = 'balloon ' + colors[i % colors.length];
      b.style.left = ((col + 0.5) * (w / cols) - 40) + 'px';
      b.style.top  = (row * 180 + 20) + 'px';
      b.style.animationDelay = (Math.random() * 2) + 's';
      b.dataset.msg = BALLOON_MESSAGES[i];
      b.addEventListener('click', popBalloon);
      area.appendChild(b);
    }
  }

  function popBalloon(e) {
    const b = e.currentTarget;
    if (b.classList.contains('popped')) return;
    b.classList.add('popped');

    const rect = b.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);

    const msg = document.createElement('div');
    msg.className = 'balloon-message';
    msg.textContent = b.dataset.msg;
    msg.style.left = b.style.left;
    msg.style.top  = b.style.top;
    // center relative to balloon
    const left = parseFloat(b.style.left) + 40;
    const top  = parseFloat(b.style.top)  + 50;
    msg.style.left = left + 'px';
    msg.style.top  = top + 'px';
    area.appendChild(msg);
    requestAnimationFrame(() => msg.classList.add('show'));

    // Check if all popped
    const remaining = area.querySelectorAll('.balloon:not(.popped)').length;
    if (remaining === 0) {
      setTimeout(() => burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 150), 400);
    }
  }

  layout();
  window.addEventListener('resize', () => {
    // only relayout if no balloons have been popped yet
    const popped = area.querySelectorAll('.balloon.popped').length;
    if (popped === 0) layout();
  });
})();

// ============================================================
//  SCRATCH CARD
// ============================================================
(function scratch() {
  const canvas = document.getElementById('scratchCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drawing = false, revealed = false;

  function resize() {
    const r = canvas.getBoundingClientRect();
    canvas.width  = r.width;
    canvas.height = r.height;
    // paint the scratch surface
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#1B2A4E');
    grad.addColorStop(1, '#2C4A7F');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Text overlay
    ctx.fillStyle = 'rgba(249,200,70,0.85)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText('SCRATCH ME', canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = '14px Inter, sans-serif';
    ctx.fillStyle = 'rgba(249,200,70,0.55)';
    ctx.fillText('♥ a secret awaits ♥', canvas.width / 2, canvas.height / 2 + 16);

    ctx.globalCompositeOperation = 'destination-out';
  }
  resize();
  window.addEventListener('resize', resize);

  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    return { x: p.clientX - r.left, y: p.clientY - r.top };
  };
  const scratchAt = (x, y) => {
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  };
  const start = (e) => { drawing = true; const { x, y } = pos(e); scratchAt(x, y); };
  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const { x, y } = pos(e);
    scratchAt(x, y);
    checkReveal();
  };
  const end = () => { drawing = false; };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mouseup', end);
  canvas.addEventListener('mouseleave', end);
  canvas.addEventListener('touchstart', start, { passive: true });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);

  function checkReveal() {
    if (revealed) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 40) if (data[i] === 0) clear++;
    const total = data.length / 40;
    if (clear / total > 0.45) {
      revealed = true;
      canvas.style.transition = 'opacity 0.8s ease';
      canvas.style.opacity = '0';
      const r = canvas.getBoundingClientRect();
      burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 80);
    }
  }
})();

// ============================================================
//  FINALE MODAL + FIREWORKS
// ============================================================
(function finale() {
  const btn = document.getElementById('finaleBtn');
  const modal = document.getElementById('finaleModal');
  const closeBtn = document.getElementById('closeModal');
  if (!btn || !modal) return;

  btn.addEventListener('click', () => {
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    fireworks();
  });
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBtn.click();
  });
})();

function fireworks() {
  const shots = 8;
  for (let i = 0; i < shots; i++) {
    setTimeout(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * (window.innerHeight * 0.6) + 60;
      burstConfetti(x, y, 60);
    }, i * 350);
  }
}

// ============================================================
//  CONFETTI / PARTICLE ENGINE (on shared canvas)
// ============================================================
const fx = (() => {
  const canvas = document.getElementById('fx');
  const ctx = canvas.getContext('2d');
  const particles = [];
  const COLORS = ['#F9C846', '#FFE8A3', '#1B2A4E', '#2C4A7F', '#E0A82E', '#ffffff'];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function add(x, y, count = 30) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        g: 0.12 + Math.random() * 0.08,
        life: 60 + Math.random() * 40,
        size: 4 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        shape: Math.random() > 0.5 ? 'rect' : 'heart'
      });
    }
    if (!running) tick();
  }

  let running = false;
  function tick() {
    running = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life--;
      if (p.life <= 0 || p.y > canvas.height + 40) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 40));
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        // simple heart
        const s = p.size * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.8);
        ctx.bezierCurveTo(s * 1.4, -s * 0.4, s * 0.4, -s * 1.4, 0, -s * 0.4);
        ctx.bezierCurveTo(-s * 0.4, -s * 1.4, -s * 1.4, -s * 0.4, 0, s * 0.8);
        ctx.fill();
      }
      ctx.restore();
    }
    if (particles.length > 0) {
      requestAnimationFrame(tick);
    } else {
      running = false;
    }
  }

  return { add };
})();

function burstConfetti(x, y, count = 30) { fx.add(x, y, count); }

// ============================================================
//  CLICK-TO-LOVE (every click spawns a floating heart)
// ============================================================
document.addEventListener('click', (e) => {
  // skip clicks that are already handled with their own bursts
  if (e.target.closest('.flip, .balloon, #finaleBtn, #envelope, #scratchCanvas, .pw-item, .pola, .lightbox, .hero-strip, #ourVideo, .video-wrap')) return;
  const burst = document.createElement('span');
  burst.textContent = '♥';
  burst.style.position = 'fixed';
  burst.style.left = e.clientX + 'px';
  burst.style.top  = e.clientY + 'px';
  burst.style.color = Math.random() > 0.5 ? '#F9C846' : '#1B2A4E';
  burst.style.pointerEvents = 'none';
  burst.style.fontSize = '22px';
  burst.style.transform = 'translate(-50%, -50%)';
  burst.style.transition = 'transform 0.9s ease-out, opacity 0.9s ease-out';
  burst.style.zIndex = '9999';
  document.body.appendChild(burst);
  requestAnimationFrame(() => {
    burst.style.transform = 'translate(-50%, -120px) scale(1.8)';
    burst.style.opacity = '0';
  });
  setTimeout(() => burst.remove(), 950);
});

// ============================================================
//  PHOTO WALL + HERO STRIP + LIGHTBOX
// ============================================================
(function photoWall() {
  const wall = document.getElementById('photoWall');
  const strip = document.getElementById('heroStripTrack');

  // Build the photo wall — every photo, lazy loaded
  if (wall) {
    const tiles = [];
    PHOTOS.forEach((src, i) => {
      const a = document.createElement('a');
      a.className = 'pw-item pw-reveal';
      a.href = src;
      a.setAttribute('data-index', String(i));
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Us — memory #${i + 1}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      // If the browser can't decode this file (e.g. HEIC renamed .jpeg),
      // hide the whole tile so we don't show broken image icons.
      img.addEventListener('error', () => {
        a.style.display = 'none';
        a.dataset.broken = '1';
      });
      a.appendChild(img);
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(i);
      });
      wall.appendChild(a);
      tiles.push(a);
    });

    // Stagger-in each tile as it scrolls into view.
    // Because tiles have their own dimensions (the image intrinsically sizes
    // the anchor), the observer can reliably detect each one — unlike the
    // empty container which started at 0 height.
    const tileIO = new IntersectionObserver((entries) => {
      entries.forEach((e, k) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('pw-shown'), k * 60);
          tileIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    tiles.forEach((t) => tileIO.observe(t));
  }

  // Hero strip — a continuous marquee of photos (doubled for seamless loop)
  if (strip) {
    // Use a curated subset for the hero strip so it loads fast; fall back to all
    const stripPhotos = PHOTOS.slice(0, Math.min(18, PHOTOS.length));
    const makeImg = (src, idx) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      // Slight random rotation for a "scattered" feel
      const rot = ((idx * 37) % 7) - 3;
      img.style.setProperty('--r', rot + 'deg');
      // Hide if the file can't be decoded
      img.addEventListener('error', () => { img.style.display = 'none'; });
      img.addEventListener('click', () => {
        const realIndex = PHOTOS.indexOf(src);
        if (realIndex !== -1) openLightbox(realIndex);
      });
      return img;
    };
    // First pass
    stripPhotos.forEach((src, i) => strip.appendChild(makeImg(src, i)));
    // Duplicate for seamless infinite scroll
    stripPhotos.forEach((src, i) => strip.appendChild(makeImg(src, i + 100)));
  }

  // Lightbox
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lbImg');
  const lbClose = document.getElementById('lbClose');
  const lbPrev  = document.getElementById('lbPrev');
  const lbNext  = document.getElementById('lbNext');
  const lbCount = document.getElementById('lbCounter');
  if (!lb || !lbImg) return;

  let current = 0;

  function openLightbox(index) {
    current = index;
    render();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  let skipDirection = 1;
  function render() {
    lbImg.src = PHOTOS[current];
    lbCount.textContent = `${current + 1} / ${PHOTOS.length}`;
  }
  // If the current image fails to load, auto-skip in the current direction
  lbImg.addEventListener('error', () => {
    if (!lb.classList.contains('open')) return;
    current = (current + skipDirection + PHOTOS.length) % PHOTOS.length;
    render();
  });
  function prev() { skipDirection = -1; current = (current - 1 + PHOTOS.length) % PHOTOS.length; render(); }
  function next() { skipDirection =  1; current = (current + 1) % PHOTOS.length; render(); }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', prev);
  lbNext.addEventListener('click', next);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
  });

  // Swipe support for touch
  let touchStartX = 0;
  lb.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend',   (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { if (dx > 0) prev(); else next(); }
  });

  // Expose for polaroid section (so favorites also open the lightbox)
  window.openLightbox = openLightbox;
})();

// Make polaroid "favorites" also pop open the lightbox at the matching photo
document.querySelectorAll('.polaroids .pola').forEach(pola => {
  const img = pola.querySelector('.pola-ph img');
  if (!img) return;

  const findIdx = () => {
    const src = img.getAttribute('src') || '';
    if (!src) return -1;
    // Match by suffix (works for both "assets/IMG_xxxx.jpeg" and relative paths)
    let idx = PHOTOS.indexOf(src);
    if (idx === -1) idx = PHOTOS.findIndex(p => src.endsWith(p) || p.endsWith(src));
    return idx;
  };

  pola.style.cursor = 'zoom-in';
  pola.addEventListener('click', () => {
    const idx = findIdx();
    if (idx !== -1 && window.openLightbox) window.openLightbox(idx);
  });
});

// ============================================================
//  MUSIC — scroll-based playlist
//  The soundtrack shifts with the chapter you're in:
//    1. Can't Help Falling in Love  → lockpad, hero, the three-years stats
//    2. If I Ain't Got You          → reasons, our journey
//    3. Love (Keyshia Cole)         → photos, video, the memory wall
//    4. Bad (wave to earth)         → balloons, verse, letter, finale
// ============================================================
window.song = (() => {
  const SONGS = [
    {
      key: 'cantHelp',
      src: 'assets/music/canthelp.mp3',
      title: "Can't Help Falling in Love",
      artist: 'Elvis Presley',
      trigger: ['intro', 'home', 'stats'],
    },
    {
      key: 'ifIAintGot',
      src: "assets/music/Alicia Keys - If I Ain't Got You (Lyrics).mp3",
      title: "If I Ain't Got You",
      artist: 'Alicia Keys',
      trigger: ['reasons', 'story', 'chapters'],
    },
    {
      key: 'love',
      src: 'assets/music/Keyshia Cole - Love (Lyrics).mp3',
      title: 'Love',
      artist: 'Keyshia Cole',
      trigger: ['gallery', 'video', 'photowall', 'miles'],
    },
    {
      key: 'bad',
      src: 'assets/music/wave to earth - bad (Official Lyric Video).mp3',
      title: 'bad',
      artist: 'wave to earth',
      trigger: ['balloons', 'scratch', 'jar', 'verse', 'letter'],
    },
  ];

  const btn = document.getElementById('musicToggle');
  const panel = document.getElementById('playlistPanel');
  const np = document.getElementById('nowPlaying');
  const npTitle = np ? np.querySelector('.np-title') : null;

  const TARGET_VOLUME = 0.55;
  const audios = {};
  const sectionMap = {};        // section id -> song key
  let activeKey = null;         // song currently playing (or fading in)
  let pendingKey = null;        // song the scroll position currently wants
  let started = false;          // has the user interacted (unlock / any click)
  let userPaused = false;       // user explicitly paused via button
  let autoFollow = true;        // scroll sync on/off

  SONGS.forEach((s) => {
    // encodeURI keeps '/' and ':' but encodes spaces/apostrophes/parens
    const a = new Audio(encodeURI(s.src));
    a.loop = false;                // we advance manually; lets us handle 'ended'
    a.preload = 'auto';
    a.volume = 0;
    audios[s.key] = a;
    // When a song finishes, advance in the playlist order.
    // In auto-follow mode we just re-loop the current section song.
    a.addEventListener('ended', () => {
      if (autoFollow) {
        // Keep looping the song that owns this scroll position
        a.currentTime = 0;
        const p = a.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        // Manual / playlist mode — advance to the next track
        const idx = SONGS.findIndex((x) => x.key === s.key);
        const next = SONGS[(idx + 1) % SONGS.length];
        if (next) switchTo(next.key);
      }
    });
    s.trigger.forEach((id) => { sectionMap[id] = s.key; });
  });

  // Smooth volume ramp with rAF
  function fade(audio, toVol, ms = 1400) {
    if (!audio) return;
    if (audio._fadeRaf) cancelAnimationFrame(audio._fadeRaf);
    const from = audio.volume;
    const t0 = performance.now();
    if (toVol > 0 && audio.paused) {
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    }
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, from + (toVol - from) * t));
      if (t < 1) {
        audio._fadeRaf = requestAnimationFrame(step);
      } else {
        audio._fadeRaf = null;
        if (toVol === 0) audio.pause();
      }
    };
    audio._fadeRaf = requestAnimationFrame(step);
  }

  function showNowPlaying(key) {
    if (!np || !npTitle) return;
    const song = SONGS.find((s) => s.key === key);
    if (!song) return;
    npTitle.textContent = `${song.title} — ${song.artist}`;
    np.classList.add('show');
    clearTimeout(showNowPlaying._t);
    showNowPlaying._t = setTimeout(() => np.classList.remove('show'), 5000);
  }

  function switchTo(key) {
    if (!key || key === activeKey) return;
    if (activeKey && audios[activeKey]) {
      fade(audios[activeKey], 0, 1600);
    }
    activeKey = key;
    const next = audios[key];
    if (!next) return;
    fade(next, TARGET_VOLUME, 1800);
    showNowPlaying(key);
    updatePanelUI();
  }

  // ----- Build the playlist panel UI -----
  let panelItems = {};  // key -> <li> element
  let panelAutoBtn = null;
  let panelPlayPauseBtn = null;

  function buildPanel() {
    if (!panel) return;
    panel.innerHTML = `
      <div class="pl-header">
        <div class="pl-title-wrap">
          <span class="pl-title">Our Playlist</span>
          <span class="pl-sub">three years, four songs ♥</span>
        </div>
        <button class="pl-close" id="plClose" aria-label="Close playlist">×</button>
      </div>
      <ul class="pl-list" id="plList"></ul>
      <div class="pl-footer">
        <button class="pl-playpause" id="plPlayPause" type="button">
          <span class="pp-icon">▶</span>
          <span class="pp-label">Play</span>
        </button>
        <button class="pl-auto" id="plAuto" type="button" aria-pressed="true" title="Change songs as you scroll">
          <span class="auto-dot"></span>
          <span>Auto <span class="auto-state">on</span></span>
        </button>
      </div>
    `;
    const list = panel.querySelector('#plList');
    SONGS.forEach((s, i) => {
      const li = document.createElement('li');
      li.className = 'pl-item';
      li.dataset.key = s.key;
      li.tabIndex = 0;
      li.setAttribute('role', 'button');
      li.innerHTML = `
        <span class="pli-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="pli-wave" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </span>
        <span class="pli-text">
          <span class="pli-title">${s.title}</span>
          <span class="pli-artist">${s.artist}</span>
        </span>
        <span class="pli-play" aria-hidden="true">▶</span>
      `;
      const pick = () => selectManually(s.key);
      li.addEventListener('click', pick);
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
      list.appendChild(li);
      panelItems[s.key] = li;
    });

    panelAutoBtn = panel.querySelector('#plAuto');
    panelPlayPauseBtn = panel.querySelector('#plPlayPause');
    panel.querySelector('#plClose').addEventListener('click', closePanel);
    panelAutoBtn.addEventListener('click', toggleAuto);
    panelPlayPauseBtn.addEventListener('click', togglePlayPause);
  }

  function updatePanelUI() {
    Object.entries(panelItems).forEach(([k, el]) => {
      const isActive = k === activeKey;
      const isPlaying = isActive && started && !userPaused;
      el.classList.toggle('active', isActive);
      el.classList.toggle('playing', isPlaying);
      const playIcon = el.querySelector('.pli-play');
      if (playIcon) playIcon.textContent = isPlaying ? '♫' : '▶';
    });
    if (panelAutoBtn) {
      panelAutoBtn.classList.toggle('on', autoFollow);
      panelAutoBtn.setAttribute('aria-pressed', autoFollow ? 'true' : 'false');
      const s = panelAutoBtn.querySelector('.auto-state');
      if (s) s.textContent = autoFollow ? 'on' : 'off';
    }
    if (panelPlayPauseBtn) {
      const playing = started && !userPaused;
      panelPlayPauseBtn.querySelector('.pp-icon').textContent = playing ? '❚❚' : '▶';
      panelPlayPauseBtn.querySelector('.pp-label').textContent = playing ? 'Pause' : (started ? 'Resume' : 'Play');
    }
  }

  function openPanel() {
    if (!panel) return;
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    updatePanelUI();
  }
  function closePanel() {
    if (!panel) return;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function togglePanel() {
    if (!panel) return;
    if (panel.classList.contains('open')) closePanel(); else openPanel();
  }

  // ----- Selection logic -----
  function selectManually(key) {
    autoFollow = false;          // user took over; stop following scroll
    started = true;
    userPaused = false;
    if (btn) { btn.classList.add('playing'); btn.textContent = '♫'; }
    if (key === activeKey) {
      const a = audios[activeKey];
      if (a) fade(a, TARGET_VOLUME, 700);
      showNowPlaying(activeKey);
    } else {
      switchTo(key);
    }
    updatePanelUI();
  }

  function toggleAuto() {
    autoFollow = !autoFollow;
    updatePanelUI();
    if (autoFollow) pickSongByScroll();
  }

  function togglePlayPause() {
    if (started && !userPaused) pause(); else play();
    updatePanelUI();
  }

  // ----- Scroll-based song picker (robust: scroll + IO + interval safety-net) -----
  const watchedSections = Object.keys(sectionMap)
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((s) => s.el);

  // Primary: work out which section owns the middle of the viewport
  function computeOwningKey() {
    const vCenter = window.innerHeight / 2;
    let owningId = null;
    let bestDist = Infinity;
    for (const { id, el } of watchedSections) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vCenter && rect.bottom >= vCenter) {
        return sectionMap[id] || null;
      }
      const dist = rect.top > vCenter ? rect.top - vCenter : vCenter - rect.bottom;
      if (dist < bestDist) { bestDist = dist; owningId = id; }
    }
    return owningId ? (sectionMap[owningId] || null) : null;
  }

  function pickSongByScroll() {
    const key = computeOwningKey();
    if (!key) return;
    pendingKey = key;
    if (!autoFollow) return;
    if (started && !userPaused) switchTo(key);
  }

  // rAF-throttled scroll + resize
  let scrollRaf = null;
  function onScroll() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      pickSongByScroll();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // Secondary: IntersectionObserver fires when sections cross the middle band.
  // rootMargin collapses the "intersecting" region to a ~20% horizontal band
  // centered in the viewport, so exactly one section is active at a time.
  try {
    const io = new IntersectionObserver(() => {
      // The observer only needs to wake us up — use the scroll picker to decide.
      pickSongByScroll();
    }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
    watchedSections.forEach((s) => io.observe(s.el));
  } catch (_) { /* older browsers — scroll handler is enough */ }

  // Safety-net: even if every other mechanism misfires, a quiet interval
  // re-checks the scroll position and corrects the song if needed.
  setInterval(() => {
    if (!started || userPaused || !autoFollow) return;
    const key = computeOwningKey();
    if (key && key !== activeKey) switchTo(key);
  }, 1500);

  // ----- Public play/pause -----
  function play() {
    started = true;
    userPaused = false;
    if (btn) { btn.classList.add('playing'); btn.textContent = '♫'; }
    const target = pendingKey || SONGS[0].key;
    if (target === activeKey) {
      const a = audios[activeKey];
      if (a) fade(a, TARGET_VOLUME, 900);
      showNowPlaying(activeKey);
    } else {
      switchTo(target);
    }
    updatePanelUI();
  }

  function pause() {
    userPaused = true;
    if (btn) { btn.classList.remove('playing'); btn.textContent = '♪'; }
    Object.values(audios).forEach((a) => fade(a, 0, 600));
    if (np) np.classList.remove('show');
    updatePanelUI();
  }

  // ----- Wire up the music toggle: click opens the playlist panel -----
  buildPanel();
  pickSongByScroll();

  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePanel();
    });
  }
  // Click outside to close
  document.addEventListener('click', (e) => {
    if (!panel || !panel.classList.contains('open')) return;
    if (panel.contains(e.target)) return;
    if (btn && (e.target === btn || btn.contains(e.target))) return;
    closePanel();
  });
  // Escape closes
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel && panel.classList.contains('open')) closePanel();
  });

  return {
    play,
    pause,
    isPlaying: () => started && !userPaused,
    open: openPanel,
    close: closePanel,
  };
})();

// ============================================================
//  CHAPTERS OF US — expand/collapse cards
// ============================================================
(function chaptersOfUs() {
  const row = document.getElementById('chaptersRow');
  if (!row) return;
  const chapters = row.querySelectorAll('.chapter');

  // Auto-open the first chapter so there's immediate content
  chapters[0]?.classList.add('open');
  const firstBtn = chapters[0]?.querySelector('.chapter-toggle');
  if (firstBtn) {
    firstBtn.setAttribute('aria-expanded', 'true');
    firstBtn.textContent = 'close chapter ↑';
  }

  chapters.forEach((ch) => {
    const btn = ch.querySelector('.chapter-toggle');
    const toggle = (e) => {
      if (e) e.stopPropagation();
      const opening = !ch.classList.contains('open');
      ch.classList.toggle('open', opening);
      if (btn) {
        btn.setAttribute('aria-expanded', String(opening));
        btn.textContent = opening ? 'close chapter ↑' : 'open chapter ↓';
      }
    };
    btn?.addEventListener('click', toggle);
    ch.addEventListener('click', (e) => {
      if (e.target.closest('.chapter-toggle')) return; // button handles it
      toggle();
    });
  });
})();

// ============================================================
//  ACROSS THE MILES — dual live clocks + rolling distance counter
// ============================================================
(function acrossTheMiles() {
  const clockHere   = document.getElementById('clockHere');
  const clockThere  = document.getElementById('clockThere');
  const milesCount  = document.getElementById('milesCountNum');
  if (!clockHere || !clockThere) return;

  // Leslie's timezone offset relative to yours. 0 = same time.
  // Change this if she's in a different zone (e.g., -15 means 15 hours behind).
  const LESLIE_OFFSET_HOURS = 0;

  function fmt(d) {
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function tick() {
    const here = new Date();
    const there = new Date(here.getTime() + LESLIE_OFFSET_HOURS * 3600 * 1000);
    clockHere.textContent  = fmt(here);
    clockThere.textContent = fmt(there);
  }
  tick();
  setInterval(tick, 1000 * 15);
  // Also tick at the next minute boundary for sync
  const msToNextMinute = 60000 - (Date.now() % 60000);
  setTimeout(() => { tick(); setInterval(tick, 60000); }, msToNextMinute);

  // Romantic "distance counter" — the specific miles aren't the point, the feeling is.
  if (milesCount) {
    const MILES_PHRASES = [
      '∞ miles',
      '1,095 days',
      'every mile',
      '0 miles',
      'always close',
      'beat · to · beat',
    ];
    let idx = 0;
    const cycle = () => {
      milesCount.style.opacity = '0';
      setTimeout(() => {
        milesCount.textContent = MILES_PHRASES[idx % MILES_PHRASES.length];
        milesCount.style.opacity = '1';
        idx++;
      }, 400);
    };
    milesCount.style.transition = 'opacity 0.4s ease';
    cycle();
    setInterval(cycle, 3200);
  }
})();

// ============================================================
//  JAR OF LOVE NOTES — tap to reveal a random sweet note
// ============================================================
(function jarOfLoveNotes() {
  const jar       = document.getElementById('jarEl');
  const overlay   = document.getElementById('jarNote');
  const textEl    = document.getElementById('jarNoteText');
  const closeBtn  = document.getElementById('jarNoteClose');
  const againBtn  = document.getElementById('jarNoteAgain');
  if (!jar || !overlay || !textEl) return;

  const NOTES = [
    "If I had to pick a favorite thing about today, it would still be you.",
    "Thank you for being my softest place in a loud world, Love.",
    "Even the ordinary feels like a celebration when you're the reason.",
    "Three years in and my heart still skips when you say my name.",
    "You are, without a doubt, the best yes I ever said.",
    "Some days I forget how to breathe — then you text me, and I remember.",
    "Distance is loud, but your love is louder. Always.",
    "You made 'forever' a word I can finally picture.",
    "I hope you know: on your hardest days, I'd carry you across the miles if I could.",
    "There are 7 billion people in this world and my heart still only answers to you.",
    "If love had a sound, mine would just be your laugh on repeat.",
    "You don't need to do anything today, my love — you already make this world a sweeter place just by being in it.",
    "I count the minutes between our calls, but they stop feeling long the moment I hear you.",
    "I didn't know home could be a person until it was you.",
    "Every small thing about you, Leslie, is my favorite thing.",
  ];

  let lastIdx = -1;
  function pickNote() {
    let i = Math.floor(Math.random() * NOTES.length);
    if (NOTES.length > 1 && i === lastIdx) i = (i + 1) % NOTES.length;
    lastIdx = i;
    textEl.textContent = NOTES[i];
  }

  function openJar() {
    jar.classList.remove('shake');
    void jar.offsetWidth;
    jar.classList.add('shake');
    pickNote();
    setTimeout(() => {
      overlay.classList.add('show');
      overlay.setAttribute('aria-hidden', 'false');
    }, 420);
  }

  function closeJar() {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
  }

  jar.addEventListener('click', openJar);
  jar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openJar(); }
  });
  closeBtn?.addEventListener('click', closeJar);
  againBtn?.addEventListener('click', () => {
    textEl.style.opacity = '0';
    setTimeout(() => { pickNote(); textEl.style.opacity = '1'; }, 250);
  });
  textEl.style.transition = 'opacity 0.25s ease';

  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeJar();
  });
  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('show')) closeJar();
  });
})();

// ============================================================
//  OUR STARS — twinkling sky + constellation spelling L + C
// ============================================================
(function ourStars() {
  const canvas  = document.getElementById('starsCanvas');
  const section = document.getElementById('stars');
  const shoot   = document.getElementById('starsShooting');
  const wishBtn = document.getElementById('starsWish');
  const wishMsg = document.getElementById('starsWishMsg');
  if (!canvas || !section) return;

  const ctx = canvas.getContext('2d');
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  let twinkle = [];

  // Constellation — two glyphs "L" (left) and "C" (right), joined by a heart.
  // Points defined on a virtual 100x60 canvas, then scaled.
  const CONSTELLATION = {
    // Relative coords (x: 0-100, y: 0-60). Two shapes drawn in sequence.
    shapes: [
      // L
      [ [10,8], [10,44], [32,44] ],
      // Heart between them
      [ [42,22], [46,14], [52,16], [52,26], [46,38], [40,26], [40,16], [46,14] ],
      // C
      [ [88,16], [74,10], [66,22], [66,40], [74,50], [88,44] ],
    ],
  };
  const CONSTELLATION_COLOR = '#ffe380';
  const CONSTELLATION_GLOW  = 'rgba(255, 216, 77, 0.9)';

  function resize() {
    const rect = section.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width  = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width  = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Re-seed twinkling stars based on area
    const count = Math.max(90, Math.floor((W * H) / 9000));
    twinkle = [];
    for (let i = 0; i < count; i++) {
      twinkle.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.2 + 0.3,
        a: Math.random() * Math.PI * 2,
        s: 0.4 + Math.random() * 1.2,
      });
    }
  }

  // Map a constellation point (0-100, 0-60) to canvas coords (centered, ~60% width)
  function mapPoint([px, py]) {
    const cw = Math.min(W * 0.72, 640);
    const ch = cw * 0.6;
    const ox = (W - cw) / 2;
    const oy = H * 0.18;
    return [ox + (px / 100) * cw, oy + (py / 60) * ch];
  }

  function drawConstellation(t) {
    // Soft glow pass for lines + points
    ctx.lineCap = 'round';
    CONSTELLATION.shapes.forEach((shape, si) => {
      // Animate a slow pulse per shape so the heart in the middle "beats"
      const pulse = si === 1
        ? 1 + Math.sin(t / 600) * 0.18
        : 1 + Math.sin(t / 2200 + si) * 0.05;

      // Line between points (dashed-ish glow)
      ctx.strokeStyle = 'rgba(255, 216, 77, 0.28)';
      ctx.lineWidth = 1.1 * pulse;
      ctx.beginPath();
      for (let i = 0; i < shape.length; i++) {
        const [x, y] = mapPoint(shape[i]);
        if (i === 0) ctx.moveTo(x, y);
        else         ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Brighter connecting line
      ctx.strokeStyle = 'rgba(255, 244, 180, 0.55)';
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // Points — glowing dots
      for (let i = 0; i < shape.length; i++) {
        const [x, y] = mapPoint(shape[i]);
        const flick = 0.75 + Math.sin(t / 500 + i * 1.3 + si * 2) * 0.25;
        ctx.beginPath();
        ctx.arc(x, y, (2.4 + (si === 1 ? 0.6 : 0)) * flick * pulse, 0, Math.PI * 2);
        ctx.fillStyle = CONSTELLATION_COLOR;
        ctx.shadowColor = CONSTELLATION_GLOW;
        ctx.shadowBlur = 18 * flick * pulse;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });

    // Labels under the shapes
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255, 244, 200, 0.45)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    const labelY = H * 0.18 + Math.min(W * 0.72, 640) * 0.6 + 28;
    ctx.fillText('LESLIE', mapPoint([18, 0])[0], labelY);
    ctx.fillText('US',     mapPoint([46, 0])[0], labelY);
    ctx.fillText('CARL',   mapPoint([78, 0])[0], labelY);
  }

  function drawStars(t) {
    ctx.clearRect(0, 0, W, H);
    // Soft nebula wash
    const grad = ctx.createRadialGradient(W/2, H*0.35, 20, W/2, H*0.35, Math.max(W, H));
    grad.addColorStop(0, 'rgba(178, 119, 255, 0.05)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Twinkles
    for (const s of twinkle) {
      const flick = 0.4 + (Math.sin(t * 0.002 * s.s + s.a) + 1) * 0.3;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 244, 200, ${flick})`;
      ctx.shadowColor = 'rgba(255, 244, 200, 0.8)';
      ctx.shadowBlur = 6 * flick;
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    drawConstellation(t);
  }

  let running = false;
  function tick(t) {
    drawStars(t);
    if (running) requestAnimationFrame(tick);
  }

  // Pause the canvas when the section is offscreen to save CPU
  const vis = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !running) {
        running = true;
        requestAnimationFrame(tick);
      } else if (!e.isIntersecting) {
        running = false;
      }
    });
  }, { threshold: 0.05 });
  vis.observe(section);

  resize();
  window.addEventListener('resize', resize);

  // Shooting stars every 6-12s
  function launchShooting() {
    if (!shoot) return;
    const star = document.createElement('span');
    star.className = 'shooting';
    star.style.top = `${Math.random() * 40}%`;
    star.style.left = `${-10 + Math.random() * 30}%`;
    star.style.animationDuration = `${1.2 + Math.random() * 0.8}s`;
    shoot.appendChild(star);
    setTimeout(() => star.remove(), 2200);
  }
  setInterval(launchShooting, 7000);
  setTimeout(launchShooting, 1500);

  // "Make a wish" button — picks a little love line
  const WISHES = [
    "shhh… the stars heard you. they're on it ♥",
    "wish received — granted in 3 years, 365 days, and one more lifetime.",
    "i asked the stars once too. they gave me Leslie.",
    "the universe is writing us back. check your heart.",
    "your wish just became a constellation.",
    "every star in the sky already loves you. i'm just the loudest one.",
    "whatever you wished — i wished for you.",
  ];
  let wishIdx = -1;
  if (wishBtn && wishMsg) {
    wishBtn.addEventListener('click', () => {
      let i;
      do { i = Math.floor(Math.random() * WISHES.length); } while (i === wishIdx && WISHES.length > 1);
      wishIdx = i;
      wishMsg.textContent = WISHES[i];
      wishMsg.classList.remove('show');
      void wishMsg.offsetWidth;
      wishMsg.classList.add('show');
      // Three bonus shooting stars
      for (let k = 0; k < 3; k++) setTimeout(launchShooting, k * 260);
    });
  }
})();

// ============================================================
//  TIME CAPSULE — live countdown to next anniversary + hidden letter
// ============================================================
(function timeCapsule() {
  const capsule = document.getElementById('capsule3d');
  const letter  = document.getElementById('capsuleLetter');
  const closeBtn = document.getElementById('clClose');
  const nums    = document.querySelectorAll('#capsuleCountdown .cc-num');
  if (!capsule || !letter || nums.length === 0) return;

  // Target: next anniversary on April 24 (following the current year's anniversary)
  function nextAnniversary() {
    const now = new Date();
    // Use the original anniversary month/day
    const start = new Date(ANNIVERSARY_START);
    const m = start.getMonth();
    const d = start.getDate();
    // Find the next occurrence of MM/DD that is AFTER today
    let year = now.getFullYear();
    const thisYear = new Date(year, m, d, 0, 0, 0);
    if (thisYear <= now) year += 1;
    return new Date(year, m, d, 0, 0, 0);
  }

  function pad(n, w = 2) { return String(n).padStart(w, '0'); }

  function update() {
    const target = nextAnniversary();
    const diff = Math.max(0, target - new Date());
    const days = Math.floor(diff / 86400000);
    const hrs  = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    nums.forEach((el) => {
      const u = el.dataset.u;
      let val;
      if (u === 'd') val = pad(days, 3);
      else if (u === 'h') val = pad(hrs);
      else if (u === 'm') val = pad(mins);
      else val = pad(secs);
      if (el.textContent !== val) {
        el.textContent = val;
        if (u === 's') {
          el.classList.remove('tick');
          void el.offsetWidth;
          el.classList.add('tick');
        }
      }
    });
  }
  update();
  setInterval(update, 1000);

  let openAtY = 0;
  function openCapsule() {
    openAtY = window.scrollY;
    capsule.classList.add('open');
    setTimeout(() => {
      letter.classList.add('show');
      letter.setAttribute('aria-hidden', 'false');
    }, 550);
    if (typeof burstConfetti === 'function') {
      const rect = capsule.getBoundingClientRect();
      burstConfetti(rect.left + rect.width/2, rect.top + rect.height/2, 60);
    }
  }
  function closeCapsule() {
    letter.classList.remove('show');
    letter.setAttribute('aria-hidden', 'true');
    setTimeout(() => capsule.classList.remove('open'), 500);
  }

  capsule.addEventListener('click', openCapsule);
  capsule.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCapsule(); }
  });
  closeBtn?.addEventListener('click', closeCapsule);
  letter.addEventListener('click', (e) => { if (e.target === letter) closeCapsule(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && letter.classList.contains('show')) closeCapsule();
  });
  // Auto-close if the user scrolls away — keeps the fixed modal from
  // getting stranded on top of other sections.
  window.addEventListener('scroll', () => {
    if (letter.classList.contains('show') && Math.abs(window.scrollY - openAtY) > 120) {
      closeCapsule();
    }
  }, { passive: true });
})();

// ============================================================
//  SECRET EASTER EGG — type "leslie" anywhere to trigger
// ============================================================
(function secretWord() {
  const overlay = document.getElementById('secretRain');
  const hint    = document.getElementById('secretHint');
  if (!overlay) return;

  const topEl  = overlay.querySelector('.sr-top');
  const mainEl = overlay.querySelector('.sr-main');
  const botEl  = overlay.querySelector('.sr-bot');

  // Each passphrase has its own banner text, falling glyphs, and color palette
  const VARIANTS = {
    leslie: {
      top: '— secret message unlocked —',
      main: 'I&nbsp;<span class="sr-heart">❤</span>&nbsp;YOU,&nbsp;LESLIE',
      bot: '(you just typed my heart open ♥)',
      glyphs: ['♥', '♡', '❤', '❥'],
      colors: ['#ff5d8f', '#ffd84d', '#c89aff', '#ffe380', '#ff8ab4', '#b277ff'],
      accent: '#ff5d8f',
    },
    forever: {
      top: '— forever, unlocked —',
      main: 'FOREVER&nbsp;<span class="sr-heart">∞</span>&nbsp;YOURS',
      bot: 'three years down · infinite to go',
      glyphs: ['∞', '♥', '✦', '✧', '❥'],
      colors: ['#ffe380', '#fff7da', '#c89aff', '#b277ff', '#ffd84d'],
      accent: '#ffd84d',
    },
    marryme: {
      top: "— the question i wasn't supposed to ask yet —",
      main: 'WILL&nbsp;YOU,&nbsp;LESLIE?&nbsp;<span class="sr-heart">💍</span>',
      bot: 'someday soon · for real · for always ♥',
      glyphs: ['💍', '♥', '✨', '✦', '❤'],
      colors: ['#ffe380', '#ff5d8f', '#ffd84d', '#fff7da', '#c89aff'],
      accent: '#ffd84d',
    },
    iloveyou: {
      top: '— said in every language —',
      main: 'I&nbsp;LOVE&nbsp;YOU,&nbsp;LESLIE&nbsp;<span class="sr-heart">♥</span>',
      bot: 'mahal kita · te amo · je t\'aime · saranghae · ti amo',
      glyphs: ['♥', '❤', '♡', '❥', '✿'],
      colors: ['#ff5d8f', '#c89aff', '#ffd84d', '#b277ff', '#ff8ab4', '#ffe380'],
      accent: '#b277ff',
    },
  };

  const TARGETS = Object.keys(VARIANTS);
  let buffer = '';
  let shown = false;

  // Show a gentle hint 18s after page load (only if the user hasn't triggered yet)
  setTimeout(() => {
    if (!shown && hint) {
      hint.classList.add('show');
      setTimeout(() => hint.classList.remove('show'), 8000);
    }
  }, 18000);

  let dismissTimer = null;
  function dismiss() {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    if (dismissTimer) { clearTimeout(dismissTimer); dismissTimer = null; }
  }

  function triggerShower(word) {
    const v = VARIANTS[word] || VARIANTS.leslie;
    shown = true;
    if (hint) hint.classList.remove('show');

    // Swap in the variant's text (use innerHTML so the inline <span class="sr-heart"> works)
    if (topEl)  topEl.textContent = v.top;
    if (mainEl) mainEl.innerHTML  = v.main;
    if (botEl)  botEl.textContent = v.bot;
    overlay.style.setProperty('--sr-accent', v.accent);
    overlay.dataset.variant = word;

    // Build a burst of falling glyphs in the variant's palette
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 60; i++) {
      const h = document.createElement('span');
      h.className = 'sr-heart-fall';
      h.textContent = v.glyphs[Math.floor(Math.random() * v.glyphs.length)];
      h.style.left = `${Math.random() * 100}%`;
      h.style.top  = `-${Math.random() * 20}vh`;
      h.style.fontSize = `${16 + Math.random() * 28}px`;
      h.style.color = v.colors[Math.floor(Math.random() * v.colors.length)];
      h.style.animationDuration = `${3.2 + Math.random() * 3}s`;
      h.style.animationDelay = `${Math.random() * 1.2}s`;
      frag.appendChild(h);
    }
    [...overlay.querySelectorAll('.sr-heart-fall')].forEach(n => n.remove());
    overlay.appendChild(frag);

    // If the overlay was already showing, punch a little scale-in animation on the banner
    const banner = overlay.querySelector('.sr-banner');
    if (banner) {
      banner.classList.remove('rebound');
      void banner.offsetWidth;
      banner.classList.add('rebound');
    }

    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    if (dismissTimer) clearTimeout(dismissTimer);
    dismissTimer = setTimeout(dismiss, 7200);
  }

  // One-time listener: any click on the overlay closes it
  overlay.addEventListener('click', dismiss);

  document.addEventListener('keydown', (e) => {
    // Ignore keys with modifiers / non-printable keys
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // Escape cancels an open overlay
    if (e.key === 'Escape' && overlay.classList.contains('show')) {
      dismiss();
      return;
    }
    if (!/^[a-zA-Z]$/.test(e.key)) { buffer = ''; return; }
    buffer = (buffer + e.key.toLowerCase()).slice(-12);
    for (const t of TARGETS) {
      if (buffer.endsWith(t)) {
        buffer = '';
        triggerShower(t);
        break;
      }
    }
  });
})();

// ============================================================
//  KISSES — double-click anywhere to leave a lipstick kiss
// ============================================================
(function kissMarks() {
  const counter = document.getElementById('kissCounter');
  const kcNum   = document.getElementById('kcNum');
  if (!counter || !kcNum) return;

  let kisses = 0;
  try {
    const saved = parseInt(localStorage.getItem('lc_kisses') || '0', 10);
    if (Number.isFinite(saved)) kisses = saved;
  } catch (_) { /* ignore */ }
  if (kisses > 0) {
    kcNum.textContent = String(kisses);
    counter.classList.add('show');
    counter.setAttribute('aria-hidden', 'false');
  }

  function leaveKiss(x, y) {
    const mark = document.createElement('span');
    mark.className = 'kiss-mark';
    mark.style.left = `${x}px`;
    mark.style.top  = `${y}px`;
    document.body.appendChild(mark);
    setTimeout(() => mark.remove(), 3500);

    kisses += 1;
    kcNum.textContent = String(kisses);
    try { localStorage.setItem('lc_kisses', String(kisses)); } catch (_) {}
    counter.classList.add('show');
    counter.setAttribute('aria-hidden', 'false');
    counter.classList.remove('pop');
    void counter.offsetWidth;
    counter.classList.add('pop');
  }

  // Skip dbl-clicks on actual controls (buttons, inputs, links, interactive cards)
  const IGNORE_SELECTORS = 'button, a, input, textarea, select, label, .enter-btn, .combo-wheel, .jar, .capsule, .envelope, .modal, .modal-card, .playlist-panel, .music-toggle, .intro';
  function isInteractive(target) {
    if (!target) return false;
    return !!target.closest(IGNORE_SELECTORS);
  }

  document.addEventListener('dblclick', (e) => {
    if (isInteractive(e.target)) return;
    // Ignore if lock screen is still up
    const intro = document.getElementById('intro');
    if (intro && !intro.classList.contains('hide')) return;
    leaveKiss(e.clientX, e.clientY);
  });

  // Mobile: double-tap detection (since iOS doesn't fire dblclick reliably)
  let lastTap = 0;
  let lastX = 0, lastY = 0;
  document.addEventListener('touchend', (e) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const now = Date.now();
    const t = e.changedTouches[0];
    const dx = Math.abs(t.clientX - lastX);
    const dy = Math.abs(t.clientY - lastY);
    if (now - lastTap < 350 && dx < 24 && dy < 24) {
      if (isInteractive(e.target)) return;
      const intro = document.getElementById('intro');
      if (intro && !intro.classList.contains('hide')) return;
      leaveKiss(t.clientX, t.clientY);
      lastTap = 0;
    } else {
      lastTap = now;
      lastX = t.clientX;
      lastY = t.clientY;
    }
  }, { passive: true });
})();

// ============================================================
//  BUCKET LIST — persistent "things we'll do" checklist
// ============================================================
(function bucketList() {
  const ul = document.getElementById('bucketList');
  const fill = document.getElementById('bucketFill');
  const doneEl = document.getElementById('bucketDone');
  const totalEl = document.getElementById('bucketTotal');
  const pctEl = document.getElementById('bucketPct');
  if (!ul) return;

  const ITEMS = [
    { id: 'beach',      text: 'Walk on a quiet beach at sunset — just us two.' },
    { id: 'rain',       text: 'Dance in the rain, shoes off, giggling like kids.' },
    { id: 'cook',       text: 'Cook dinner together — we keep burning something.' },
    { id: 'stargaze',   text: 'Lie under the stars until we forget what time it is.' },
    { id: 'roadtrip',   text: 'Take a long, map-less road trip with all our favorite songs.' },
    { id: 'concert',    text: 'See one of our songs performed live.' },
    { id: 'passport',   text: 'Get our first passport stamps side by side.' },
    { id: 'sunrise',    text: 'Catch a sunrise together after staying up all night.' },
    { id: 'home',       text: 'Have a kitchen that smells like us — coffee and laughter.' },
    { id: 'plane',      text: 'Hold hands on a plane ride home — finally the same home.' },
    { id: 'wedding',    text: 'Say "I do" in front of everyone we love.' },
    { id: 'forever',    text: 'Grow old — still stealing kisses in grocery aisles.' },
  ];

  const STORAGE_KEY = 'lc_bucket_v1';
  let done = {};
  try { done = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (_) { done = {}; }

  totalEl.textContent = String(ITEMS.length);

  function render() {
    ul.innerHTML = '';
    ITEMS.forEach((it) => {
      const li = document.createElement('li');
      li.className = 'bucket-item' + (done[it.id] ? ' done' : '');
      li.dataset.id = it.id;
      li.tabIndex = 0;
      li.setAttribute('role', 'checkbox');
      li.setAttribute('aria-checked', done[it.id] ? 'true' : 'false');
      li.innerHTML = `
        <span class="bucket-check" aria-hidden="true">✓</span>
        <span class="bucket-text">${it.text}</span>
      `;
      ul.appendChild(li);
    });
    updateProgress(false);
  }

  function updateProgress(animate) {
    const count = ITEMS.reduce((n, it) => n + (done[it.id] ? 1 : 0), 0);
    const pct = Math.round((count / ITEMS.length) * 100);
    doneEl.textContent = String(count);
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fill) fill.style.width = `${pct}%`;
    if (animate && count === ITEMS.length && typeof burstConfetti === 'function') {
      burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 120);
    }
  }

  function toggle(li) {
    const id = li.dataset.id;
    done[id] = !done[id];
    li.classList.toggle('done', !!done[id]);
    li.setAttribute('aria-checked', done[id] ? 'true' : 'false');
    if (done[id]) {
      li.classList.remove('just-checked');
      void li.offsetWidth;
      li.classList.add('just-checked');
    }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(done)); } catch (_) {}
    updateProgress(true);
  }

  ul.addEventListener('click', (e) => {
    const li = e.target.closest('.bucket-item');
    if (li) toggle(li);
  });
  ul.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const li = e.target.closest('.bucket-item');
      if (li) { e.preventDefault(); toggle(li); }
    }
  });

  render();
})();

// ============================================================
//  "OPEN WHEN..." — envelope cards
// ============================================================
(function openWhen() {
  const grid     = document.getElementById('owGrid');
  const modal    = document.getElementById('owModal');
  const whenEl   = document.getElementById('owlWhen');
  const titleEl  = document.getElementById('owlTitle');
  const bodyEl   = document.getElementById('owlBody');
  const closeBtn = document.getElementById('owlClose');
  const xBtn     = document.getElementById('owlX');
  if (!grid || !modal) return;

  const ENVELOPES = [
    {
      id: 'miss',  label: 'when you miss me', title: 'come here, my love.',
      body: `close your eyes. i'm pressing my forehead to yours right now — can you feel it? every time you miss me, know that i'm missing you back twice as hard. the miles are temporary. <em>us</em> is not.`
    },
    {
      id: 'sad',   label: 'when you\'re sad', title: 'you are not alone in this.',
      body: `you don't have to be okay right now, Leslie. cry if you need to. scream into a pillow. i'll sit with you through all of it. whatever this is, we survive it — because we're <em>us</em>, and that's strong enough for anything.`
    },
    {
      id: 'sleep', label: 'when you can\'t sleep', title: 'lay back, baby.',
      body: `close your eyes. imagine my arm around you, my breathing slow against your back. hear me whispering you're safe, you're loved, tomorrow will be kinder. now breathe in for four. out for six. again. i'm with you — until morning.`
    },
    {
      id: 'mad',   label: 'when you\'re mad at me', title: 'i love you anyway.',
      body: `i'm sorry — truly. even if i don't know yet what i did. you can be mad at me AND still loved by me at the same time. take your space. breathe. when you're ready, come back. i'll be right here, learning to be better for you.`
    },
    {
      id: 'proud', label: 'when you did something amazing', title: 'i knew you could.',
      body: `i need you to pause and feel this: <em>you did that.</em> the brilliant, brave, stubborn heart i love — that's the one that made this happen. i am so, so proud of you. tell me everything tonight. i want every single detail.`
    },
    {
      id: 'smile', label: 'when you need a smile', title: 'okay, dork, ready?',
      body: `remember the time you laughed so hard you snorted and then got mad at me for laughing at your snort? i think about it weekly. you are my favorite person in the world and also the silliest and i adore both of those things. smile, baby. you're ridiculous. i love it.`
    },
    {
      id: 'tired', label: 'when you\'re tired', title: 'rest, my love.',
      body: `the world can wait. turn off your phone (after this, obviously). make tea. take the bath. watch the dumb show twice. nothing out there is more important than you being okay. you've been carrying so much — put it down for tonight. i'll hold it for you.`
    },
    {
      id: 'doubt', label: 'when you\'re doubting us', title: 'let me answer that doubt.',
      body: `it's me. it's always going to be me. three years in and you're still the first thing i think about when i wake up and the last face i picture before i sleep. if the distance is whispering lies to you — don't listen. listen to <em>me</em>. i choose you. today, tomorrow, always.`
    },
    {
      id: 'reason', label: 'when you need a reason', title: 'okay, just one?',
      body: `because you laugh with your whole chest. because you remember what i said months ago. because you fight for the people you love. because you make even tuesday feel like a celebration. because you exist. that's reason enough, Leslie. you are reason enough.`
    },
    {
      id: 'future', label: 'when you need hope', title: 'look ahead with me.',
      body: `i see it so clearly, love. mornings where you don't have to log off to sleep. shared coffee mugs. your laugh waking me up, not a notification. a home that smells like both of us. we're walking toward it every day. keep walking. i'm coming to meet you.`
    },
  ];

  // Build envelopes
  ENVELOPES.forEach((env) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'ow-env';
    el.dataset.id = env.id;
    el.setAttribute('aria-label', `Open when ${env.label}`);
    el.innerHTML = `<span class="owe-label">${env.label}</span>`;
    grid.appendChild(el);
  });

  let openAtY = 0;
  function openEnv(env, el) {
    openAtY = window.scrollY;
    whenEl.textContent = `open when ${env.label}`;
    titleEl.textContent = env.title;
    bodyEl.innerHTML = env.body;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    if (el) el.classList.add('opened');
  }
  function closeEnv() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }

  grid.addEventListener('click', (e) => {
    const el = e.target.closest('.ow-env');
    if (!el) return;
    const id = el.dataset.id;
    const env = ENVELOPES.find((x) => x.id === id);
    if (env) openEnv(env, el);
  });
  closeBtn?.addEventListener('click', closeEnv);
  xBtn?.addEventListener('click', closeEnv);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeEnv(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) closeEnv();
  });
  window.addEventListener('scroll', () => {
    if (modal.classList.contains('show') && Math.abs(window.scrollY - openAtY) > 120) closeEnv();
  }, { passive: true });
})();

// ============================================================
//  "I MISS YOU" BUTTON — full-screen hug overlay
// ============================================================
(function missYou() {
  const btn    = document.getElementById('missBtn');
  const hug    = document.getElementById('missHug');
  const titleEl= document.getElementById('mhTitle');
  const bodyEl = document.getElementById('mhBody');
  const againBtn = document.getElementById('mhAgain');
  const closeBtn = document.getElementById('mhClose');
  if (!btn || !hug) return;

  const HUGS = [
    { title: 'come here, baby.',       body: `<em>deep breath in.</em> now out. i'm right here, Leslie — and i'm squeezing you so tight the miles don't matter. you are loved. you are mine. always.` },
    { title: 'i\'ve got you.',         body: `whatever happened today, put it down for a second. rest your head on my chest. i'll carry it with you. <em>you're not alone in this — not ever.</em>` },
    { title: 'i miss you too, love.',  body: `right now, somewhere in the same sky, i'm thinking about your laugh. that exact one. i'd fly to wherever you are just to hear it. <em>soon, my forever. soon.</em>` },
    { title: 'breathe with me.',       body: `in — 1, 2, 3, 4. hold. out — 1, 2, 3, 4, 5, 6. again. <em>you are safe. you are loved. you are mine.</em> we make it through everything, baby. always.` },
    { title: 'you\'re my favorite.',   body: `i know today is heavy. i know the distance feels cruel some days. but you're still my favorite everything. the world doesn't get to take that from us. <em>not ever.</em>` },
    { title: 'sending you a kiss.',    body: `put your hand on your cheek. right there — that's me. a quiet kiss, delivered express. i love you, Leslie. more today than yesterday, which i didn't think was possible.` },
    { title: 'close your eyes.',       body: `imagine us on the couch — you between my arms, my chin on your head, that soft blanket we always fight over. we're there. we've always been there. whenever you need it, we're there.` },
  ];

  let lastIdx = -1;
  function pickHug() {
    let i;
    do { i = Math.floor(Math.random() * HUGS.length); } while (i === lastIdx && HUGS.length > 1);
    lastIdx = i;
    const h = HUGS[i];
    titleEl.textContent = h.title;
    bodyEl.innerHTML = h.body;
  }

  let openAtY = 0;
  function openHug() {
    openAtY = window.scrollY;
    pickHug();
    hug.classList.add('show');
    hug.setAttribute('aria-hidden', 'false');
  }
  function closeHug() {
    hug.classList.remove('show');
    hug.setAttribute('aria-hidden', 'true');
  }
  window.addEventListener('scroll', () => {
    if (hug.classList.contains('show') && Math.abs(window.scrollY - openAtY) > 120) closeHug();
  }, { passive: true });

  btn.addEventListener('click', openHug);
  closeBtn?.addEventListener('click', closeHug);
  againBtn?.addEventListener('click', () => {
    pickHug();
    const card = hug.querySelector('.mh-card');
    if (card) {
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = '';
    }
  });
  hug.addEventListener('click', (e) => { if (e.target === hug) closeHug(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hug.classList.contains('show')) closeHug();
  });
})();

// ============================================================
//  LOVE FORTUNE COOKIE — click to crack, random fortunes
// ============================================================
(function fortuneCookie() {
  const btn = document.getElementById('fortuneBtn');
  const panel = document.getElementById('fortunePanel');
  const msg = document.getElementById('fpMsg');
  const again = document.getElementById('fpAgain');
  const xBtn = document.getElementById('fpX');
  if (!btn || !panel) return;

  const FORTUNES = [
    "today is a good day to remember that i love you.",
    "somewhere, Carl is thinking about you right this second. it's true.",
    "a gentle reminder: you are someone's entire reason.",
    "the universe wrote you into my story on purpose.",
    "you will be kissed soon. i'm already planning where.",
    "loved. chosen. missed. adored. — that's you, Leslie.",
    "three years ago, the best thing ever started. it's still going.",
    "check your heart — i left a note there this morning.",
    "you're allowed to feel everything you're feeling. i'm here for all of it.",
    "forever is not a long time when it's with you.",
    "you are the 'yes' to every question i didn't know i was asking.",
    "somewhere between 'hi' and 'i love you', you became home.",
    "rest well tonight. you are deeply, thoroughly, stubbornly loved.",
    "tiny secret: i'd pick you in every lifetime. every one.",
    "the stars are jealous of how brightly you shine.",
    "expect sweetness in unexpected places today.",
    "a carl-shaped hug is on its way to you — delivery pending.",
    "today's assignment: feel adored. due immediately. graded easy.",
    "the best love story is the one where you still choose each other after the miles.",
    "you are everything i was waiting for and didn't know how to describe.",
  ];

  let lastIdx = -1;
  function pickFortune() {
    let i;
    do { i = Math.floor(Math.random() * FORTUNES.length); } while (i === lastIdx && FORTUNES.length > 1);
    lastIdx = i;
    msg.textContent = `"${FORTUNES[i]}"`;
  }
  function open() {
    pickFortune();
    panel.classList.add('show');
    panel.setAttribute('aria-hidden', 'false');
    btn.style.transform = 'rotate(-12deg) scale(0.95)';
    setTimeout(() => btn.style.transform = '', 300);
  }
  function close() {
    panel.classList.remove('show');
    panel.setAttribute('aria-hidden', 'true');
  }
  btn.addEventListener('click', () => {
    if (panel.classList.contains('show')) close();
    else open();
  });
  again?.addEventListener('click', pickFortune);
  xBtn?.addEventListener('click', close);
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) close();
  });
})();

// ============================================================
//  FIREFLIES — soft glowing trail following the cursor
// ============================================================
(function fireflies() {
  const canvas = document.getElementById('firefliesCanvas');
  if (!canvas) return;
  // Respect reduced-motion / touch devices (skip on phones for battery)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const isTouchOnly = window.matchMedia('(hover: none)').matches;
  if (isTouchOnly) return;

  const ctx = canvas.getContext('2d');
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  const flies = [];
  const mouse = { x: -9999, y: -9999, has: false };

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(x, y, kind) {
    flies.push({
      x, y,
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6 - 0.2,
      life: 1,
      decay: 0.012 + Math.random() * 0.01,
      size: 1.5 + Math.random() * 2,
      hue: kind === 'gold' ? 48 : 280 + Math.random() * 30,
      phase: Math.random() * Math.PI * 2,
    });
  }

  let lastSpawn = 0;
  let lastX = 0, lastY = 0;
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.has = true;
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    const now = performance.now();
    if (dist > 8 && now - lastSpawn > 30) {
      lastSpawn = now;
      // Small chance for a gold (yellow) firefly
      const kind = Math.random() < 0.25 ? 'gold' : 'purple';
      spawn(e.clientX + (Math.random() - 0.5) * 8, e.clientY + (Math.random() - 0.5) * 8, kind);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  // Ambient fireflies — sprinkle a few wandering ones from time to time
  setInterval(() => {
    if (document.hidden) return;
    if (flies.length > 80) return;
    const kind = Math.random() < 0.3 ? 'gold' : 'purple';
    spawn(Math.random() * W, Math.random() * H, kind);
  }, 900);

  function tick(t) {
    ctx.clearRect(0, 0, W, H);
    for (let i = flies.length - 1; i >= 0; i--) {
      const f = flies[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.006;         // soft gravity
      f.vx *= 0.985;         // gentle drag
      f.vy *= 0.985;
      f.life -= f.decay;
      if (f.life <= 0) { flies.splice(i, 1); continue; }

      const flick = 0.55 + Math.sin(t * 0.006 + f.phase) * 0.45;
      const alpha = Math.max(0, f.life) * flick;

      // Glow
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 14);
      grad.addColorStop(0, `hsla(${f.hue}, 100%, 75%, ${alpha})`);
      grad.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 14, 0, Math.PI * 2);
      ctx.fill();

      // Core
      ctx.fillStyle = `hsla(${f.hue}, 100%, 90%, ${alpha})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(tick);
})();

// ============================================================
//  MEMORY MATCH — find us again
// ============================================================
(function memoryMatch() {
  const grid = document.getElementById('matchGrid');
  const movesEl = document.getElementById('matchMoves');
  const pairsEl = document.getElementById('matchPairs');
  const timerEl = document.getElementById('matchTimer');
  const restartBtn = document.getElementById('matchRestart');
  const winEl = document.getElementById('matchWin');
  const winText = document.getElementById('matchWinText');
  const winAgain = document.getElementById('matchAgain');
  if (!grid) return;

  // Pick 8 images from PHOTOS if available, with safe fallbacks
  const POOL = (typeof PHOTOS !== 'undefined' && PHOTOS.length >= 8)
    ? PHOTOS.slice(0, 24)
    : [
        'assets/IMG_2586.jpeg','assets/IMG_2167.jpeg','assets/IMG_2591.jpeg',
        'assets/IMG_2599.jpeg','assets/IMG_2595.jpeg','assets/IMG_2605.jpeg',
        'assets/IMG_2575.jpeg','assets/IMG_2170.jpeg'
      ];

  const PAIR_COUNT = 8; // 4×4 grid
  let flipped = [];     // cards currently face-up and unresolved
  let matched = 0;
  let moves = 0;
  let locked = false;
  let startAt = 0;
  let timerId = null;

  function pickCards() {
    const shuffled = [...POOL].sort(() => Math.random() - 0.5).slice(0, PAIR_COUNT);
    const doubled = shuffled.flatMap((s, i) => [
      { id: i + 'a', src: s, pairKey: String(i) },
      { id: i + 'b', src: s, pairKey: String(i) },
    ]);
    // Shuffle the doubled array
    for (let i = doubled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
    }
    return doubled;
  }

  function fmt(t) {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function startTimer() {
    startAt = performance.now();
    clearInterval(timerId);
    timerId = setInterval(() => {
      const t = (performance.now() - startAt) / 1000;
      timerEl.textContent = fmt(t);
    }, 500);
  }
  function stopTimer() { clearInterval(timerId); timerId = null; }

  function render(cards) {
    grid.innerHTML = '';
    cards.forEach((c) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'mc-card';
      el.dataset.id = c.id;
      el.dataset.pair = c.pairKey;
      el.setAttribute('aria-label', 'memory card, face down');
      el.innerHTML = `
        <span class="mc-inner">
          <span class="mc-face mc-back" aria-hidden="true"></span>
          <span class="mc-face mc-front"><img src="${c.src}" alt="a memory" onerror="this.onerror=null;this.src='assets/IMG_2167.jpeg'"/></span>
        </span>
      `;
      grid.appendChild(el);
    });
  }

  function flip(card) {
    if (locked) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
    if (!startAt) startTimer();

    card.classList.add('flipped');
    flipped.push(card);

    if (flipped.length === 2) {
      moves++;
      movesEl.textContent = String(moves);

      const [a, b] = flipped;
      if (a.dataset.pair === b.dataset.pair && a.dataset.id !== b.dataset.id) {
        // Match!
        setTimeout(() => {
          a.classList.add('matched');
          b.classList.add('matched');
          flipped = [];
          matched++;
          pairsEl.textContent = String(matched);
          if (matched === PAIR_COUNT) onWin();
        }, 300);
      } else {
        locked = true;
        setTimeout(() => {
          a.classList.remove('flipped');
          b.classList.remove('flipped');
          flipped = [];
          locked = false;
        }, 900);
      }
    }
  }

  function reset() {
    matched = 0; moves = 0; locked = false; flipped = [];
    startAt = 0;
    movesEl.textContent = '0';
    pairsEl.textContent = '0';
    timerEl.textContent = '0:00';
    stopTimer();
    winEl.classList.remove('show');
    winEl.setAttribute('aria-hidden', 'true');
    render(pickCards());
  }

  function onWin() {
    stopTimer();
    const total = Math.floor((performance.now() - startAt) / 1000);
    winText.textContent = `matched all ${PAIR_COUNT} pairs in ${fmt(total)} · ${moves} flips ♥`;
    winEl.classList.add('show');
    winEl.setAttribute('aria-hidden', 'false');
    try {
      const best = parseInt(localStorage.getItem('lc_match_best') || '0', 10) || 0;
      if (!best || total < best) localStorage.setItem('lc_match_best', String(total));
    } catch (_) {}
    if (typeof burstConfetti === 'function') {
      burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 100);
    }
  }

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.mc-card');
    if (card) flip(card);
  });
  restartBtn?.addEventListener('click', reset);
  winAgain?.addEventListener('click', reset);

  reset();
})();

// ============================================================
//  SNOW GLOBE OF US — tap or shake to make it snow
// ============================================================
(function snowGlobe() {
  const globe = document.getElementById('snowGlobe');
  const snow  = document.getElementById('globeSnow');
  const caption = document.getElementById('globeCaption');
  const img   = document.getElementById('globeImg');
  if (!globe || !snow) return;

  const CAPTIONS = [
    'you + me',
    'our little world ♥',
    'still us',
    'forever, shaken & stirred',
    'every snowfall is for you',
    '3 years of snow',
  ];
  // Use a random photo from PHOTOS when available for variety
  const IMAGES = (typeof PHOTOS !== 'undefined' && PHOTOS.length > 0)
    ? PHOTOS
    : [img.getAttribute('src')];

  function shake() {
    // Rotate image/caption for variety each shake
    const src = IMAGES[Math.floor(Math.random() * IMAGES.length)];
    if (img && src) {
      img.src = src;
    }
    if (caption) caption.textContent = CAPTIONS[Math.floor(Math.random() * CAPTIONS.length)];

    globe.classList.remove('shake');
    void globe.offsetWidth;
    globe.classList.add('shake');

    // Build snowfall inside the glass
    [...snow.querySelectorAll('.flake')].forEach(n => n.remove());
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 80; i++) {
      const f = document.createElement('span');
      f.className = 'flake' + (Math.random() < 0.2 ? ' gold' : '');
      f.style.left = `${Math.random() * 100}%`;
      f.style.top = `-${Math.random() * 10}%`;
      f.style.setProperty('--sway', `${(Math.random() - 0.5) * 40}px`);
      f.style.animationDuration = `${2.4 + Math.random() * 2.8}s`;
      f.style.animationDelay = `${Math.random() * 1.0}s`;
      const s = 3 + Math.random() * 6;
      f.style.width = f.style.height = `${s}px`;
      frag.appendChild(f);
    }
    snow.appendChild(frag);
    // Clean up after animations end
    setTimeout(() => {
      [...snow.querySelectorAll('.flake')].forEach(n => n.remove());
    }, 6500);
  }

  globe.addEventListener('click', shake);
  globe.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shake(); }
  });
  // Let the first shake happen when it scrolls into view
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { shake(); io.disconnect(); }
    });
  }, { threshold: 0.35 });
  io.observe(globe);

  // Mobile: real shake detection via DeviceMotion (requires user gesture on iOS)
  if (window.DeviceMotionEvent) {
    let lastShake = 0;
    window.addEventListener('devicemotion', (e) => {
      const a = e.accelerationIncludingGravity || e.acceleration;
      if (!a) return;
      const mag = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
      const now = Date.now();
      if (mag > 22 && now - lastShake > 1200) {
        lastShake = now;
        shake();
      }
    });
  }
})();

// ============================================================
//  PHOTO SCRATCH CARDS — scratch a canvas to reveal a photo
// ============================================================
(function photoScratch() {
  const grid = document.getElementById('pscratchGrid');
  if (!grid) return;

  // Pick 4 different photos (use PHOTOS if available)
  const POOL = (typeof PHOTOS !== 'undefined' && PHOTOS.length >= 4)
    ? PHOTOS
    : [
        'assets/IMG_2586.jpeg','assets/IMG_2167.jpeg',
        'assets/IMG_2591.jpeg','assets/IMG_2595.jpeg'
      ];
  const picks = [...POOL].sort(() => Math.random() - 0.5).slice(0, 4);
  const CAPTIONS = [
    'my favorite frame ♥',
    'look at us, look at us',
    'that smile, always',
    'the one i keep close',
  ];

  picks.forEach((src, i) => {
    const card = document.createElement('div');
    card.className = 'ps-card';
    card.innerHTML = `
      <div class="ps-photo"><img src="${src}" alt="a scratched memory" onerror="this.onerror=null;this.src='assets/IMG_2167.jpeg'"/></div>
      <div class="ps-caption">${CAPTIONS[i] || 'a little memory ♥'}</div>
      <div class="ps-hint">scratch ♥</div>
      <canvas class="ps-cover"></canvas>
    `;
    grid.appendChild(card);
    wireCanvas(card);
  });

  function wireCanvas(card) {
    const canvas = card.querySelector('canvas.ps-cover');
    const ctx = canvas.getContext('2d');
    let isDown = false;
    let w = 0, h = 0;
    let scratched = false;

    function drawCover() {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#7a3fb5');
      g.addColorStop(0.5, '#3d1a6b');
      g.addColorStop(1, '#1a1658');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Gold speckle for "scratch here" feel
      ctx.fillStyle = 'rgba(255, 216, 77, 0.18)';
      for (let k = 0; k < 40; k++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        ctx.beginPath();
        ctx.arc(x, y, 1 + Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255, 244, 200, 0.45)';
      ctx.font = `${Math.max(14, w * 0.06)}px 'Cormorant Garamond', serif`;
      ctx.textAlign = 'center';
      ctx.fillText('♥ tap & drag ♥', w/2, h/2);
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.floor(r.width);
      h = canvas.height = Math.floor(r.height);
      drawCover();
    }

    function scratch(x, y) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, Math.max(18, w * 0.08), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      if (!card.classList.contains('touched')) card.classList.add('touched');
    }

    function checkRevealed() {
      // Sample alpha channel to see how much has been cleared
      const sample = ctx.getImageData(0, 0, w, h).data;
      let cleared = 0;
      const step = 24; // count every Nth pixel for speed
      for (let i = 3; i < sample.length; i += 4 * step) {
        if (sample[i] === 0) cleared++;
      }
      const ratio = cleared / (sample.length / (4 * step));
      if (ratio > 0.5 && !scratched) {
        scratched = true;
        card.classList.add('revealed');
        // Fully clear the cover
        ctx.clearRect(0, 0, w, h);
      }
    }

    function posFromEvent(e) {
      const r = canvas.getBoundingClientRect();
      const p = e.touches ? e.touches[0] : e;
      return [p.clientX - r.left, p.clientY - r.top];
    }

    canvas.addEventListener('mousedown', (e) => { isDown = true; const [x,y] = posFromEvent(e); scratch(x,y); });
    canvas.addEventListener('mousemove', (e) => { if (!isDown) return; const [x,y] = posFromEvent(e); scratch(x,y); });
    window.addEventListener('mouseup',   () => { if (isDown) { isDown = false; checkRevealed(); } });
    canvas.addEventListener('touchstart', (e) => { isDown = true; const [x,y] = posFromEvent(e); scratch(x,y); }, { passive: true });
    canvas.addEventListener('touchmove',  (e) => { if (!isDown) return; const [x,y] = posFromEvent(e); scratch(x,y); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchend',   () => { if (isDown) { isDown = false; checkRevealed(); } });

    window.addEventListener('resize', resize);
    resize();
  }
})();

// ============================================================
//  PERSONALIZED LOVE LETTER GENERATOR
// ============================================================
(function letterGenerator() {
  const form = document.getElementById('genForm');
  const btn  = document.getElementById('genBtn');
  const nameI  = document.getElementById('genName');
  const moodI  = document.getElementById('genMood');
  const wordI  = document.getElementById('genWord');
  const thingI = document.getElementById('genThing');
  const letter = document.getElementById('genLetter');
  const dateEl = document.getElementById('glDate');
  const nameO  = document.getElementById('glName');
  const bodyO  = document.getElementById('glBody');
  if (!form || !letter) return;

  const OPENINGS = [
    "i sat down to write this and the first thing that happened was my heart got louder.",
    "i'm not a poet, but you make me sound like one.",
    "every time i start a letter to you, i run out of room before i run out of words.",
    "this is going to be a love letter. you've been warned.",
    "i picked up a pen today because my heart had something to say.",
  ];
  const MOOD_LINES = {
    'happy':   "i'm so glad you're happy today, love. that's my favorite weather.",
    'tired':   "rest tonight, okay? let me carry the heavy part of today for you.",
    'missing': "i miss you in a way that no distance could measure. i miss you in <em>rooms</em>.",
    'sad':     "you don't have to be okay today. i'll sit in the quiet with you. i'm here.",
    'excited': "your excitement is the best soundtrack — play it loud, my love.",
    'in-love': "in love with you too, Leslie — still. again. more.",
  };
  const CLOSINGS = [
    "when the world feels a little too big, come find me — i'm the steady part.",
    "stay close to me, even when miles say otherwise.",
    "if we get one thing right in this life, let it be <em>us</em>.",
    "choose me tomorrow too. i'll spend today earning it.",
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function sanitize(s) {
    return (s || '').replace(/[<>]/g, '').trim() || null;
  }
  function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }

  function write() {
    const name  = sanitize(nameI?.value) || 'Leslie';
    const mood  = moodI?.value || 'happy';
    const word  = sanitize(wordI?.value) || 'forever';
    const thing = sanitize(thingI?.value) || 'your laugh';

    const today = new Date();
    const fmt = today.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    dateEl.textContent = fmt;
    nameO.textContent = name;

    const openingLine = pick(OPENINGS);
    const moodLine = MOOD_LINES[mood] || MOOD_LINES['in-love'];
    const closing = pick(CLOSINGS);

    const paragraphs = [
      `${openingLine} it's ${fmt.toLowerCase()}, and i'm thinking about you — <em>${cap(name)}</em>, my <strong>${word}</strong>.`,
      `${moodLine} it's easy to love you on the good days — ${thing} makes me fall all over again. but it's on the heavy days that i realize i'd still choose you. every time.`,
      `three years in, and you're still the first face my heart pictures when anything — good, bad, silly, strange — happens. i collect tiny details about you the way people collect seashells. ${cap(thing)}. the way you say my name when you're sleepy. the way you roll your eyes at my bad jokes but laugh anyway.`,
      `so here's what i promise you, ${name}: i'll keep showing up. i'll keep choosing us. i'll keep writing you letters until my handwriting is shaky and gray. ${closing}`,
    ];

    bodyO.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
    letter.classList.remove('pop');
    void letter.offsetWidth;
    letter.classList.add('pop');
    letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  btn?.addEventListener('click', write);
  form.addEventListener('submit', (e) => { e.preventDefault(); write(); });
  [nameI, wordI, thingI].forEach((el) => {
    el?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); write(); } });
  });
})();

// ============================================================
//  PAPER PLANE MESSAGES — love notes that fly across
// ============================================================
(function paperPlanes() {
  const layer = document.getElementById('planeLayer');
  const note  = document.getElementById('planeNote');
  const msgEl = document.getElementById('pnMsg');
  const xBtn  = document.getElementById('pnX');
  if (!layer || !note) return;

  const NOTES = [
    "just flew past your heart — love you, Leslie ♥",
    "caught a breeze your way. hope it reaches by tonight.",
    "note to self: send you one of these every day.",
    "paper plane delivery · contents: one Carl, slightly smitten.",
    "i folded this with both hands. one for love, one for luck.",
    "if you catch me — keep me?",
    "flying over all the miles just to remind you: <em>i'm yours</em>.",
    "eastbound with a kiss. ETA: however long you need.",
    "tiny plane, big mission — make Leslie smile.",
    "three years ago today, a paper plane just like me found you too.",
    "this plane is carrying one extremely serious message: i love you.",
    "caught any hearts lately? mine's been circling yours for years.",
  ];

  // Inline SVG paper plane — three folded panels for a true origami look
  const PLANE_SVG = `
    <svg viewBox="0 0 90 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ppTop" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%"  stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#fff3c4"/>
          <stop offset="100%" stop-color="#ffe380"/>
        </linearGradient>
        <linearGradient id="ppBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c89aff"/>
          <stop offset="100%" stop-color="#7a3fb5"/>
        </linearGradient>
        <linearGradient id="ppFold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe380"/>
          <stop offset="100%" stop-color="#c89aff"/>
        </linearGradient>
      </defs>
      <!-- Top wing (lit from above) — from back-left to the nose, down to the crease point -->
      <path d="M3 33 L85 5 L44 34 Z"
        fill="url(#ppTop)" stroke="#5a2a8a" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- Back fold (the little visible triangle between the wings and nose) -->
      <path d="M44 34 L85 5 L56 44 Z"
        fill="url(#ppFold)" stroke="#5a2a8a" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- Bottom wing (shadow underside) — darker purple for depth -->
      <path d="M3 33 L44 34 L24 58 Z"
        fill="url(#ppBack)" stroke="#5a2a8a" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- Center crease highlight — the fold line running from back-left up to the nose -->
      <path d="M3 33 L85 5" stroke="#ffffff" stroke-width="0.6" fill="none" opacity="0.75"/>
    </svg>`;

  let idx = -1;
  function pickNote() {
    let i;
    do { i = Math.floor(Math.random() * NOTES.length); } while (i === idx && NOTES.length > 1);
    idx = i;
    return NOTES[i];
  }

  let openAtY = 0;
  function openNote(text) {
    openAtY = window.scrollY;
    msgEl.innerHTML = text;
    note.classList.add('show');
    note.setAttribute('aria-hidden', 'false');
  }
  function closeNote() {
    note.classList.remove('show');
    note.setAttribute('aria-hidden', 'true');
  }
  xBtn?.addEventListener('click', closeNote);
  note.addEventListener('click', (e) => { if (e.target === note) closeNote(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && note.classList.contains('show')) closeNote();
  });
  window.addEventListener('scroll', () => {
    if (note.classList.contains('show') && Math.abs(window.scrollY - openAtY) > 120) closeNote();
  }, { passive: true });

  function launchPlane() {
    if (document.hidden) return;
    // Skip launching while the lock is still on screen
    const intro = document.getElementById('intro');
    if (intro && !intro.classList.contains('hide')) return;

    const plane = document.createElement('div');
    plane.className = 'plane';
    const topPct = 8 + Math.random() * 64;     // vertical start position
    const drift  = (Math.random() - 0.5) * 30; // vertical drift in vh
    const rot    = (Math.random() * 14) - 2;   // slight tilt
    const fly    = 18 + Math.random() * 10;    // seconds
    plane.style.top = `${topPct}vh`;
    plane.style.setProperty('--drift', `${drift}vh`);
    plane.style.setProperty('--rot', `${rot}deg`);
    plane.style.setProperty('--fly', `${fly}s`);
    plane.innerHTML = PLANE_SVG;
    const msg = pickNote();
    plane.addEventListener('click', () => {
      openNote(msg);
      plane.remove();
    });
    layer.appendChild(plane);
    setTimeout(() => plane.remove(), fly * 1000 + 500);
  }

  // Launch every 45–75 seconds
  function scheduleNext() {
    const delay = 45000 + Math.random() * 30000;
    setTimeout(() => { launchPlane(); scheduleNext(); }, delay);
  }
  // First plane appears ~20s after intro is dismissed
  setTimeout(() => { launchPlane(); scheduleNext(); }, 20000);
})();
