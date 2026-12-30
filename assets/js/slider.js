/**
 * ELTRION TECH — Hero Slider Controller
 * Controls Bootstrap 5 carousel autoplay (6s), pause/resume toggle,
 * progress indicator animation, Ken Burns trigger, touch swipe,
 * and prefers-reduced-motion support.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const carouselEl = document.getElementById('heroCarousel');
    if (!carouselEl || typeof bootstrap === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTERVAL = 6000;
    let isPaused = prefersReducedMotion;

    const carousel = new bootstrap.Carousel(carouselEl, {
      interval: prefersReducedMotion ? false : INTERVAL,
      ride: prefersReducedMotion ? false : 'carousel',
      pause: 'hover',
      touch: true,
      wrap: true
    });

    const pauseBtn = document.getElementById('heroPauseBtn');
    const items = carouselEl.querySelectorAll('.carousel-item');

    function setSlideActiveClass() {
      items.forEach((item) => {
        item.classList.toggle('hero-slide-active', item.classList.contains('active'));
      });
    }

    function updatePauseUI() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', String(isPaused));
      pauseBtn.setAttribute('aria-label', isPaused ? 'Resume slideshow' : 'Pause slideshow');
      pauseBtn.innerHTML = isPaused
        ? '<i class="bi bi-play-fill" aria-hidden="true"></i>'
        : '<i class="bi bi-pause-fill" aria-hidden="true"></i>';
    }

    setSlideActiveClass();
    updatePauseUI();

    carouselEl.addEventListener('slid.bs.carousel', () => {
      setSlideActiveClass();
    });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        if (isPaused) {
          carousel.pause();
        } else {
          carousel.cycle();
        }
        updatePauseUI();
      });
    }
  });
})();
