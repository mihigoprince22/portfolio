/* ============================================================
   BESPOKE SOLUTIONS LIMITED — MAIN JAVASCRIPT
   ============================================================ */
'use strict';

// 1. NAV scroll effect
const nav = document.getElementById('main-nav');
function handleNavScroll() {
  nav && (window.scrollY > 60 ? nav.classList.add('nav--scrolled') : nav.classList.remove('nav--scrolled'));
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// 2. Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// 3. Hero Particles
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const left = Math.random() * 100;
    const duration = 10 + Math.random() * 16;
    const delay = Math.random() * -25;
    const drift = (Math.random() - 0.5) * 60;
    const size = 1 + Math.random() * 2;
    p.style.cssText = `left:${left}%;bottom:-10px;width:${size}px;height:${size}px;--drift:${drift}px;animation-duration:${duration}s;animation-delay:${delay}s;`;
    container.appendChild(p);
  }
})();

// 4. Scroll reveal observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// 5. Attach reveal classes
(function addRevealClasses() {
  const groups = [
    { selector: '.hero__eyebrow, .hero__headline, .hero__sub, .hero__actions, .btn--offwhite', prefix: 'hero' },
    { selector: '.services__eyebrow, .services__title, .services__intro-right', prefix: 'svc' },
    { selector: '.svc-card', prefix: 'card', stagger: true },
    { selector: '.ai-platform__eyebrow, .ai-platform__title, .ai-platform__text, .ai-platform__features, .ai-platform__screen', prefix: 'ai' },
    { selector: '.work__eyebrow, .work__title, .work__sub', prefix: 'work' },
    { selector: '.case-card', prefix: 'case', stagger: true },
    { selector: '.footer__eyebrow, .footer__headline, .footer__sub', prefix: 'footer' },
  ];
  groups.forEach(g => {
    document.querySelectorAll(g.selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (g.stagger) el.style.transitionDelay = `${i * 0.07}s`;
      else el.classList.add(`reveal--delay-${Math.min(i + 1, 4)}`);
    });
  });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
})();

// 6. Hero visual fade-in on load
(function heroEntrance() {
  const visual = document.getElementById('hero-visual');
  if (!visual) return;
  visual.style.cssText = 'opacity:0;transform:translateY(24px) scale(0.98);transition:opacity 1.2s ease 0.5s,transform 1.2s ease 0.5s;';
  window.addEventListener('load', () => {
    requestAnimationFrame(() => { visual.style.opacity = '1'; visual.style.transform = 'translateY(0) scale(1)'; });
  });
})();

// 7. Service card hover accents
document.querySelectorAll('.svc-card').forEach(card => {
  card.addEventListener('mouseenter', () => { card.style.boxShadow = 'inset 0 0 60px rgba(60,184,60,0.04)'; });
  card.addEventListener('mouseleave', () => { card.style.boxShadow = ''; });
});

// 8. Mobile Nav Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('nav--mobile-open');
    navLinks.classList.toggle('nav--mobile-open', !isOpen);
    if (!isOpen) {
      navLinks.style.cssText = 'display:flex;flex-direction:column;position:absolute;top:var(--nav-h);left:0;right:0;background:rgba(20,77,20,0.99);padding:24px 40px;gap:18px;border-bottom:1px solid rgba(60,184,60,0.15);';
    } else {
      navLinks.style.display = 'none';
      navLinks.classList.remove('nav--mobile-open');
    }
  });
}

// 9. About page specific — active nav link
if (window.location.pathname.includes('about')) {
  document.querySelectorAll('.nav__links a').forEach(a => {
    if (a.getAttribute('href') === 'about.html') a.style.color = 'var(--off-white)';
  });
}

console.log('%cBespoke Solutions Limited', 'font-family:Georgia;font-style:italic;font-size:16px;font-weight:bold;color:#3cb83c;background:#1c6b1c;padding:8px 16px;border-radius:4px;');
console.log('%cCreativity Unlocked. Production Redefined.', 'font-size:11px;color:#888;');
