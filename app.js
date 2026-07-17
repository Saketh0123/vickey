/* ─── app.js — SMAITS Technologies ───────────────────────── */
'use strict';

/* ═══ 1. DOM REFERENCES ═══════════════════════════════════ */
const header      = document.getElementById('header');
const hamburger   = document.getElementById('hamburger-btn');
const navMenu     = document.getElementById('nav-menu');
const backToTop   = document.getElementById('back-to-top');
const navLinks    = document.querySelectorAll('.nav__link');
const sections    = document.querySelectorAll('section[id]');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const statNums    = document.querySelectorAll('.stat__number');
const yearSpan    = document.getElementById('year');

/* ═══ 2. CURRENT YEAR ══════════════════════════════════════ */
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

/* ═══ 3. STICKY HEADER SHADOW ══════════════════════════════ */
function onScroll() {
  const y = window.scrollY;

  // Header shadow
  header.classList.toggle('scrolled', y > 20);

  // Back to top
  backToTop.classList.toggle('visible', y > 400);

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    if (y >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load

/* ═══ 4. HAMBURGER MENU ════════════════════════════════════ */
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu when a link is clicked
navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ═══ 5. BACK TO TOP ═══════════════════════════════════════ */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ═══ 6. SCROLL REVEAL ════════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

// Add reveal class to cards and items
document.querySelectorAll(
  '.service-card, .why__item, .wcard, .contact-item, .section-header'
).forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 4 === 1) el.classList.add('reveal-delay-1');
  if (i % 4 === 2) el.classList.add('reveal-delay-2');
  if (i % 4 === 3) el.classList.add('reveal-delay-3');
  revealObserver.observe(el);
});

/* ═══ 7. COUNTER ANIMATION ════════════════════════════════ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

statNums.forEach(num => statsObserver.observe(num));

/* ═══ 8. CONTACT FORM ════════════════════════════════════ */
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = this.querySelector('#form-submit');
    const name    = this.querySelector('#form-name').value.trim();
    const email   = this.querySelector('#form-email').value.trim();
    const message = this.querySelector('#form-message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      // Shake invalid fields
      [this.querySelector('#form-name'), this.querySelector('#form-email'), this.querySelector('#form-message')]
        .forEach(field => {
          if (!field.value.trim()) shakeField(field);
        });
      return;
    }

    // Simulate submission
    btn.textContent = 'Sending…';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      btn.style.opacity = '1';
      formSuccess.hidden = false;
      contactForm.reset();
      setTimeout(() => { formSuccess.hidden = true; }, 5000);
    }, 1600);
  });
}

function shakeField(el) {
  el.style.borderColor = '#E53E3E';
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => {
    el.style.animation = '';
  }, { once: true });
  el.addEventListener('input', () => {
    el.style.borderColor = '';
  }, { once: true });
}

// Inject shake keyframe
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%       { transform: translateX(-5px); }
  40%       { transform: translateX(5px); }
  60%       { transform: translateX(-4px); }
  80%       { transform: translateX(4px); }
}`;
document.head.appendChild(style);

/* ═══ 9. HERO BADGE ENTRANCE ANIMATION ══════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero__content');
  if (hero) {
    hero.style.opacity = '0';
    hero.style.transform = 'translateY(20px)';
    hero.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        hero.style.opacity = '1';
        hero.style.transform = 'none';
      });
    });
  }
});
