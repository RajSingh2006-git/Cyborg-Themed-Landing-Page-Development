/* ══════════════════════════════════════════════
   NEXUS-7 LANDING PAGE — JavaScript
   ══════════════════════════════════════════════ */

'use strict';

// ── 1. CUSTOM CURSOR ──────────────────────────────────
const cursorOuter = document.getElementById('cursor-outer');
const cursorInner = document.getElementById('cursor-inner');
let mouseX = 0, mouseY = 0;
let outerX = 0, outerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorInner.style.left = mouseX + 'px';
  cursorInner.style.top  = mouseY + 'px';
});

function animateCursor() {
  outerX += (mouseX - outerX) * 0.12;
  outerY += (mouseY - outerY) * 0.12;
  cursorOuter.style.left = outerX + 'px';
  cursorOuter.style.top  = outerY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect on interactive elements
document.querySelectorAll('a, button, .aug-card, .test-card, .tech-step').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOuter.classList.add('cursor--active');
    cursorInner.classList.add('cursor-dot--active');
  });
  el.addEventListener('mouseleave', () => {
    cursorOuter.classList.remove('cursor--active');
    cursorInner.classList.remove('cursor-dot--active');
  });
});


// ── 2. PARTICLE CANVAS ───────────────────────────────
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.3;
    this.alpha  = Math.random() * 0.5 + 0.1;
    this.life   = 0;
    this.maxLife = Math.random() * 300 + 150;
    const palette = ['#00e5ff', '#00e5ff', '#a855f7', '#ff2d55'];
    this.color = palette[Math.floor(Math.random() * palette.length)];
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life++;
    if (this.life > this.maxLife || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha * (1 - this.life / this.maxLife);
    ctx.fillStyle   = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur  = 6;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Create particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

// Connect nearby particles with lines
function drawConnections() {
  const maxDist = 100;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / maxDist) * 0.08;
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth   = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();


// ── 3. NAVBAR SCROLL ─────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });


// ── 4. HAMBURGER MENU ────────────────────────────────
const hamburger  = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
});

// Close on link click
mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});


// ── 5. COUNTER ANIMATION ─────────────────────────────
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const start    = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    const current  = Math.floor(startVal + (target - startVal) * ease);
    el.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(step);
}

// Observe hero stats
const statsSection = document.getElementById('hero-stats');
let statsAnimated = false;
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target));
    });
  }
}, { threshold: 0.5 });

if (statsSection) statsObserver.observe(statsSection);


// ── 6. SCROLL REVEAL ─────────────────────────────────
function addRevealClasses() {
  const revealSelectors = [
    { sel: '.aug-card',     cls: 'reveal',       delay: 0 },
    { sel: '.tech-step',    cls: 'reveal',       delay: 0 },
    { sel: '.test-card',    cls: 'reveal',       delay: 0 },
    { sel: '.section-header', cls: 'reveal',    delay: 0 },
    { sel: '.specs-table',  cls: 'reveal-left',  delay: 0 },
    { sel: '.specs-visual', cls: 'reveal-right', delay: 0 },
    { sel: '.contact-text', cls: 'reveal-left',  delay: 0 },
    { sel: '.contact-form', cls: 'reveal-right', delay: 0 },
    { sel: '.terminal',     cls: 'reveal',       delay: 0 },
  ];

  revealSelectors.forEach(({ sel, cls }) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add(cls);
      el.style.transitionDelay = (i * 0.12) + 's';
    });
  });
}
addRevealClasses();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});


// ── 7. AUG CARDS SPEC BARS (needs in-view) ───────────
const specBarObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.aug-card').forEach(card => {
  specBarObserver.observe(card);
});


// ── 8. TERMINAL TYPING ANIMATION ─────────────────────
const terminalLines = [
  { type: 'cmd', content: 'nexus7 --boot-sequence' },
  { type: 'out', content: 'Initializing NEXUS-OS v8.1.3...' },
  { type: 'ok',  content: '[OK] Kernel loaded' },
  { type: 'ok',  content: '[OK] Neural driver modules active' },
  { type: 'ok',  content: '[OK] Quantum encryption layer online' },
  { type: 'cmd', content: 'nexus7 --run-diagnostics --full' },
  { type: 'out', content: 'Running 247 diagnostic routines...' },
  { type: 'ok',  content: '[OK] Biometric sync: 99.97%' },
  { type: 'ok',  content: '[OK] Neural bandwidth: 10.4 Tb/s' },
  { type: 'warn', content: '[WARN] Satellite uplink: standby mode' },
  { type: 'ok',  content: '[OK] Memory expansion: 128TB mounted' },
  { type: 'cmd', content: 'nexus7 --status' },
  { type: 'out', content: 'Subject enhancement: ACTIVE' },
  { type: 'ok',  content: 'All systems nominal. Evolution in progress.' },
];

const terminalBody = document.getElementById('terminal-body');
let termIndex = 0;
let termStarted = false;

function typeNextLine() {
  if (termIndex >= terminalLines.length) {
    // Show cursor at end
    const cursorEl = document.createElement('span');
    cursorEl.className = 'term-cursor';
    terminalBody.appendChild(cursorEl);
    return;
  }

  const lineData = terminalLines[termIndex];
  termIndex++;

  const lineEl = document.createElement('div');
  lineEl.className = 'term-line';

  if (lineData.type === 'cmd') {
    lineEl.innerHTML = `<span class="term-prompt">nexus@7:~$</span><span class="term-cmd"> ${lineData.content}</span>`;
  } else if (lineData.type === 'ok') {
    lineEl.innerHTML = `<span class="term-ok">${lineData.content}</span>`;
  } else if (lineData.type === 'warn') {
    lineEl.innerHTML = `<span class="term-warn">${lineData.content}</span>`;
  } else if (lineData.type === 'err') {
    lineEl.innerHTML = `<span class="term-err">${lineData.content}</span>`;
  } else {
    lineEl.innerHTML = `<span class="term-out">${lineData.content}</span>`;
  }

  terminalBody.appendChild(lineEl);
  terminalBody.scrollTop = terminalBody.scrollHeight;

  const delay = lineData.type === 'cmd' ? 600 : 200;
  setTimeout(typeNextLine, delay);
}

const termObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !termStarted) {
    termStarted = true;
    setTimeout(typeNextLine, 500);
  }
}, { threshold: 0.5 });

if (terminalBody) termObserver.observe(terminalBody);


// ── 9. FORM SUBMISSION ────────────────────────────────
const form  = document.getElementById('contact-form');
const toast = document.getElementById('form-toast');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn     = document.getElementById('form-submit-btn');
    const btnText = document.getElementById('submit-btn-text');

    // Loading state
    btnText.textContent = 'TRANSMITTING...';
    btn.style.opacity   = '0.7';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      btnText.textContent = 'SUBMIT REQUEST';
      btn.style.opacity   = '1';
      btn.style.pointerEvents = 'auto';

      // Show toast
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4500);

      form.reset();
    }, 1800);
  });
}


// ── 10. FOOTER TIMESTAMP ─────────────────────────────
function updateTimestamp() {
  const el = document.getElementById('footer-timestamp');
  if (!el) return;
  const now = new Date();
  el.textContent = 'TIMESTAMP: ' + now.toUTCString().toUpperCase();
}
updateTimestamp();
setInterval(updateTimestamp, 1000);


// ── 11. SMOOTH ANCHOR NAVIGATION ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = document.getElementById('navbar').offsetHeight;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ── 12. ACTIVE NAV HIGHLIGHT ─────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--cyan)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));


// ── 13. PARALLAX ON HERO ─────────────────────────────
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const hero = document.getElementById('hero');
  if (hero && scrolled < window.innerHeight) {
    const img = document.querySelector('.hero-img');
    if (img) img.style.transform = `translateY(${scrolled * 0.15}px)`;
  }
}, { passive: true });


// ── 14. MAGNETIC BUTTON EFFECT ───────────────────────
document.querySelectorAll('.btn-primary, .btn-nav-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect  = btn.getBoundingClientRect();
    const relX  = e.clientX - rect.left - rect.width  / 2;
    const relY  = e.clientY - rect.top  - rect.height / 2;
    btn.style.transform = `translate(${relX * 0.12}px, ${relY * 0.12}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});


// ── 15. GLITCH RANDOM TRIGGER ────────────────────────
function randomGlitch() {
  const glitchEl = document.querySelector('.glitch');
  if (!glitchEl) return;

  glitchEl.style.animation = 'none';
  void glitchEl.offsetWidth; // reflow
  glitchEl.style.animation = '';

  const wait = Math.random() * 6000 + 2000;
  setTimeout(randomGlitch, wait);
}
randomGlitch();
