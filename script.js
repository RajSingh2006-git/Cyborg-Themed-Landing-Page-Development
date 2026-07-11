'use strict';
/* ══════════════════════════════════════════════════════════
   NEXUS-7 3D EDITION — UI Script (cursor, tilt, counters…)
   ══════════════════════════════════════════════════════════ */

// ── 1. CUSTOM CURSOR ──────────────────────────────────────
const cursorOuter = document.getElementById('cursor-outer');
const cursorInner = document.getElementById('cursor-inner');
let mouseX = 0, mouseY = 0, outerX = 0, outerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorInner.style.left = mouseX + 'px';
  cursorInner.style.top  = mouseY + 'px';
});

(function animateCursor() {
  outerX += (mouseX - outerX) * 0.12;
  outerY += (mouseY - outerY) * 0.12;
  cursorOuter.style.left = outerX + 'px';
  cursorOuter.style.top  = outerY + 'px';
  requestAnimationFrame(animateCursor);
})();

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


// ── 2. NAVBAR SCROLL ──────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ── 3. HAMBURGER MENU ─────────────────────────────────────
const hamburger  = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
});
mobileMenu.querySelectorAll('.mobile-link').forEach(l => {
  l.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});


// ── 4. 3D CARD TILT (CSS perspective transform) ───────────
const TILT_MAX = 15; // degrees

document.querySelectorAll('.tilt-card').forEach(card => {
  card.style.transition = 'transform 0.08s ease, border-color 0.4s, box-shadow 0.4s';

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);
    const rotX = -dy * TILT_MAX;
    const rotY =  dx * TILT_MAX;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s ease, border-color 0.4s, box-shadow 0.4s';
    card.style.transform  = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  });
});


// ── 5. COUNTER ANIMATION ──────────────────────────────────
function animateCounter(el, target) {
  const duration = 2200;
  const start    = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(e * target).toLocaleString();
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(step);
}

let statsAnimated = false;
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target));
    });
  }
}, { threshold: 0.5 });
const statsSection = document.getElementById('hero-stats');
if (statsSection) statsObserver.observe(statsSection);


// ── 6. SCROLL REVEAL ──────────────────────────────────────
const revealMap = [
  { sel: '.aug-card',       cls: 'reveal'       },
  { sel: '.tech-step',      cls: 'reveal'       },
  { sel: '.test-card',      cls: 'reveal'       },
  { sel: '.section-header', cls: 'reveal'       },
  { sel: '.specs-table',    cls: 'reveal-left'  },
  { sel: '.specs-visual',   cls: 'reveal-right' },
  { sel: '.contact-text',   cls: 'reveal-left'  },
  { sel: '.contact-form',   cls: 'reveal-right' },
  { sel: '.terminal',       cls: 'reveal'       },
  { sel: '.tech-canvas-wrap', cls: 'reveal'     },
];

revealMap.forEach(({ sel, cls }) => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add(cls);
    el.style.transitionDelay = (i * 0.1) + 's';
  });
});

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObs.observe(el));


// ── 7. SPEC BAR ANIMATION ─────────────────────────────────
const specBarObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
}, { threshold: 0.3 });
document.querySelectorAll('.aug-card').forEach(c => specBarObs.observe(c));


// ── 8. TERMINAL TYPING ────────────────────────────────────
const termLines = [
  { type: 'cmd',  text: 'nexus7 --boot-sequence' },
  { type: 'out',  text: 'Initializing NEXUS-OS v8.1.3...' },
  { type: 'ok',   text: '[OK] 3D render engine loaded' },
  { type: 'ok',   text: '[OK] Kernel modules active' },
  { type: 'ok',   text: '[OK] Neural driver stack online' },
  { type: 'ok',   text: '[OK] Quantum encryption layer online' },
  { type: 'cmd',  text: 'nexus7 --run-diagnostics --full' },
  { type: 'out',  text: 'Running 247 diagnostic routines...' },
  { type: 'ok',   text: '[OK] Biometric sync: 99.97%' },
  { type: 'ok',   text: '[OK] Neural bandwidth: 10.4 Tb/s' },
  { type: 'warn', text: '[WARN] Satellite uplink: standby mode' },
  { type: 'ok',   text: '[OK] Memory expansion: 128TB mounted' },
  { type: 'cmd',  text: 'nexus7 --status' },
  { type: 'out',  text: 'Subject enhancement: ACTIVE' },
  { type: 'ok',   text: 'All systems nominal. Evolution in progress.' },
];

const termBody  = document.getElementById('terminal-body');
let termIdx     = 0;
let termStarted = false;

function typeNext() {
  if (termIdx >= termLines.length) {
    const cur = document.createElement('span');
    cur.className = 'term-cursor';
    termBody.appendChild(cur);
    return;
  }
  const { type, text } = termLines[termIdx++];
  const line = document.createElement('div');
  line.className = 'term-line';
  const colorClass = { cmd: 'term-cmd', ok: 'term-ok', warn: 'term-warn', err: 'term-err', out: 'term-out' }[type] || 'term-out';
  line.innerHTML = type === 'cmd'
    ? `<span class="term-prompt">nexus@7:~$</span><span class="term-cmd"> ${text}</span>`
    : `<span class="${colorClass}">${text}</span>`;
  termBody.appendChild(line);
  termBody.scrollTop = termBody.scrollHeight;
  setTimeout(typeNext, type === 'cmd' ? 620 : 190);
}

const termObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !termStarted) { termStarted = true; setTimeout(typeNext, 600); }
}, { threshold: 0.5 });
if (termBody) termObs.observe(termBody);


// ── 9. FORM SUBMISSION ────────────────────────────────────
const form  = document.getElementById('contact-form');
const toast = document.getElementById('form-toast');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = document.getElementById('form-submit-btn');
    const txt  = document.getElementById('submit-btn-text');
    txt.textContent = 'TRANSMITTING...';
    btn.style.opacity = '0.7';
    btn.style.pointerEvents = 'none';
    setTimeout(() => {
      txt.textContent = 'SUBMIT REQUEST';
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4500);
      form.reset();
    }, 1800);
  });
}


// ── 10. FOOTER TIMESTAMP ──────────────────────────────────
function updateTs() {
  const el = document.getElementById('footer-timestamp');
  if (el) el.textContent = 'TIMESTAMP: ' + new Date().toUTCString().toUpperCase();
}
updateTs();
setInterval(updateTs, 1000);


// ── 11. SMOOTH SCROLL ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ── 12. ACTIVE NAV SECTION ────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id ? 'var(--cyan)' : '';
      });
    }
  });
}, { threshold: 0.4 }).observe.call(
  { observe: el => new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id ? 'var(--cyan)' : '';
      });
    }), { threshold: 0.4 }).observe(el) },
  ...sections
);

// Simpler active-nav implementation
const sectionNavObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id ? 'var(--cyan)' : '';
      });
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => sectionNavObs.observe(s));


// ── 13. PARALLAX HERO IMAGE ───────────────────────────────
window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) {
    const img = document.querySelector('.hero-img');
    if (img) img.style.transform = `translateY(${window.scrollY * 0.14}px)`;
  }
}, { passive: true });


// ── 14. MAGNETIC BUTTONS ──────────────────────────────────
document.querySelectorAll('.btn-primary, .btn-nav-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r   = btn.getBoundingClientRect();
    const relX = e.clientX - r.left  - r.width  / 2;
    const relY = e.clientY - r.top   - r.height / 2;
    btn.style.transform = `translate(${relX * 0.1}px, ${relY * 0.1}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});


// ── 15. GLITCH RANDOM RE-TRIGGER ──────────────────────────
function randomGlitch() {
  const el = document.querySelector('.glitch');
  if (!el) return;
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
  setTimeout(randomGlitch, Math.random() * 5000 + 2500);
}
randomGlitch();
