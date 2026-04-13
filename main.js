/* ========================================
   Landing Page — Interactions & Scroll Reveal
   ======================================== */

// Menu mobile
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
});

// Fermer le menu au clic sur un lien
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll reveal avec IntersectionObserver
const revealElements = document.querySelectorAll(
  '.formation-card, .methode__step, .temoignage, .faq__item, .formateur__inner'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => observer.observe(el));

// Ombre navbar au scroll
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 50
    ? '0 2px 20px rgba(33,33,33,0.1)'
    : 'none';
}, { passive: true });
