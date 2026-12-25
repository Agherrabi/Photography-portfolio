/**
 * Masonry Portfolio Gallery
 * Renders items dynamically, handles smooth category filtering,
 * native + progressive lazy loading, and connects each card to the lightbox.
 */
(function () {
  const grid = document.getElementById('gallery-grid');
  const filterBar = document.getElementById('filter-bar');
  const items = window.PORTFOLIO_ITEMS || [];

  if (!grid || !filterBar) return;

  let activeFilter = 'all';

  function getFilteredItems(filter) {
    if (filter === 'all') return items;
    return items.filter((item) => item.category === filter);
  }

  function updateCounts() {
    const counts = {
      all: items.length,
      photography: items.filter((i) => i.category === 'photography').length,
      videography: items.filter((i) => i.category === 'videography').length,
      'graphic-design': items.filter((i) => i.category === 'graphic-design').length
    };

    Object.entries(counts).forEach(([key, count]) => {
      const badge = filterBar.querySelector(`[data-count="${key}"]`);
      if (badge) badge.textContent = String(count);
    });
  }

  function createIcon(isVideo) {
    if (isVideo) {
      return `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <polygon points="6 4 20 12 6 20 6 4"></polygon>
        </svg>
      `;
    }
    return `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 3 21 3 21 9"></polyline>
        <polyline points="9 21 3 21 3 15"></polyline>
        <line x1="21" y1="3" x2="14" y2="10"></line>
        <line x1="3" y1="21" x2="10" y2="14"></line>
      </svg>
    `;
  }

  function buildCard(item) {
    const article = document.createElement('article');
    article.className = 'portfolio-item';
    article.dataset.category = item.category;
    article.dataset.id = item.id;

    const isVideo = item.category === 'videography';

    article.innerHTML = `
      <button type="button" class="portfolio-trigger" aria-label="View ${item.title} — ${item.categoryLabel}">
        <div class="portfolio-media">
          <img
            src="${item.src}"
            alt="${item.alt}"
            width="${item.width}"
            height="${item.height}"
            loading="lazy"
            decoding="async"
          >
          ${isVideo ? `<span class="video-pill" aria-hidden="true">${createIcon(true)}</span>` : ''}
          <div class="portfolio-overlay">
            <div class="overlay-top">
              <span class="overlay-badge">${item.categoryLabel}</span>
              <span class="overlay-expand" aria-hidden="true">${createIcon(isVideo)}</span>
            </div>
            <div class="overlay-bottom">
              <h3 class="overlay-title">${item.title}</h3>
              <p class="overlay-meta">${item.subcategory} &middot; ${item.year}</p>
            </div>
          </div>
        </div>
      </button>
    `;

    const img = article.querySelector('img');
    const markLoaded = () => img.classList.add('is-loaded');
    if (img.complete) {
      markLoaded();
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }

    const trigger = article.querySelector('.portfolio-trigger');
    trigger.addEventListener('click', () => {
      const visibleList = getFilteredItems(activeFilter);
      const indexInList = visibleList.findIndex((i) => i.id === item.id);
      if (window.PortfolioLightbox) {
        window.PortfolioLightbox.open(visibleList, Math.max(0, indexInList), trigger);
      }
    });

    return article;
  }

  function renderGallery() {
    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      fragment.appendChild(buildCard(item));
    });
    grid.innerHTML = '';
    grid.appendChild(fragment);
  }

  function applyFilter(filter) {
    activeFilter = filter;

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const cards = grid.querySelectorAll('.portfolio-item');
    cards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      if (matches) {
        card.classList.remove('is-hidden', 'is-entering');
        // Force reflow so the subtle entrance animation replays cleanly
        void card.offsetWidth;
        card.classList.add('is-entering');
      } else {
        card.classList.add('is-hidden');
        card.classList.remove('is-entering');
      }
    });
  }

  filterBar.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button || !button.dataset.filter) return;
    applyFilter(button.dataset.filter);
  });

  updateCounts();
  renderGallery();
})();
