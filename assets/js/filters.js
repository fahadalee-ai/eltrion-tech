/**
 * ELTRION TECH — Reusable Search & Category Filter Utility
 * Used on products.html, projects.html, student-projects.html, and resources.html.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const filterGroups = document.querySelectorAll('[data-filter-group]');
    filterGroups.forEach((group) => {
      const groupName = group.getAttribute('data-filter-group');
      const items = document.querySelectorAll(`[data-filter-item="${groupName}"]`);
      const buttons = group.querySelectorAll('[data-filter-value]');
      const searchInput = document.querySelector(`[data-filter-search="${groupName}"]`);
      const emptyMsg = document.querySelector(`[data-filter-empty="${groupName}"]`);

      let activeCategory = 'all';

      function applyFilter() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        let visibleCount = 0;

        items.forEach((item) => {
          const itemCat = (item.getAttribute('data-category') || '').toLowerCase();
          const itemText = item.textContent.toLowerCase();
          const catMatch = activeCategory === 'all' || itemCat.split(',').map((s) => s.trim()).includes(activeCategory);
          const textMatch = !query || itemText.includes(query);
          const show = catMatch && textMatch;

          item.classList.toggle('d-none', !show);
          if (show) visibleCount += 1;
        });

        if (emptyMsg) {
          emptyMsg.classList.toggle('d-none', visibleCount > 0);
        }
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategory = (btn.getAttribute('data-filter-value') || 'all').toLowerCase();
          applyFilter();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', applyFilter);
      }
    });
  });
})();
