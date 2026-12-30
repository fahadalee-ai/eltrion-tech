/**
 * ELTRION TECH — Core UI JavaScript
 * Handles sticky header state, active nav highlighting, scroll reveals,
 * back-to-top button, timeline draw, and dynamic copyright year.
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.site-nav a.nav-link, .offcanvas-eltrion a.nav-link');
    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });

    // Highlight Solutions dropdown if on any division page
    const divisionPages = [
      'solutions.html',
      'industrial-automation.html',
      'electrical-control-systems.html',
      'electronics-embedded.html',
      'iot-smart-technology.html',
      'engineering-services.html'
    ];
    if (divisionPages.includes(path)) {
      const solutionsToggle = document.querySelector('[data-nav-solutions]');
      if (solutionsToggle) solutionsToggle.classList.add('active');
    }
  }

  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    const onScroll = () => {
      btn.classList.toggle('is-visible', window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal, .timeline-line-fill');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initCopyrightYear() {
    const yearEl = document.querySelectorAll('[data-current-year]');
    const year = new Date().getFullYear();
    yearEl.forEach((el) => {
      el.textContent = year;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initActiveNav();
    initBackToTop();
    initScrollReveals();
    initCopyrightYear();
  });
})();
