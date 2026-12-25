/**
 * Masonry Portfolio Gallery
 * Renders all tabs from `window.PORTFOLIO_TABS` (mapped to `assets/images/portfolio/<folder>/`),
 * handles smooth tab filtering, lazy loading, empty folder states, and lightbox integration.
 */
(function () {
  const grid = document.getElementById('gallery-grid');
  const filterBar = document.getElementById('filter-bar');
  const tabs = window.PORTFOLIO_TABS || [];
  const items = window.PORTFOLIO_ITEMS || [];

  if (!grid || !filterBar) return;

  let activeFilter = tabs.length ? tabs[0].id : 'presentation';

  function getFilteredItems(filter) {
    if (filter === 'presentation') {
      return items.filter((item) => item.category === 'presentation' || item.featured);
    }
    return items.filter((item) => item.category === filter);
  }

  function renderTabs() {
    filterBar.innerHTML = '';
    tabs.forEach((tab) => {
      const count = getFilteredItems(tab.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (tab.id === activeFilter ? ' active' : '');
      btn.dataset.filter = tab.id;
      btn.setAttribute('aria-pressed', String(tab.id === activeFilter));
      btn.innerHTML = `${tab.label} <span class="filter-count" data-count="${tab.id}">${count}</span>`;
      filterBar.appendChild(btn);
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

  function buildCard(item, currentList, index) {
    const article = document.createElement('article');
    article.className = 'portfolio-item is-entering';
    article.dataset.category = item.category;
    article.dataset.id = item.id;

    const isVideo = item.category === 'videaste';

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
      if (window.PortfolioLightbox) {
        window.PortfolioLightbox.open(currentList, index, trigger);
      }
    });

    return article;
  }

  function renderEmptyState(tab) {
    const folderPath = tab ? tab.folder : `assets/images/portfolio/${activeFilter}`;
    const label = tab ? tab.label : activeFilter;
    grid.classList.add('is-empty');
    grid.innerHTML = `
      <div class="gallery-empty">
        <div class="gallery-empty-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
        <h3>${label} gallery is ready</h3>
        <p>Add your images to <code>${folderPath}/</code> and list them in <code>assets/js/data.js</code> to display them in this tab.</p>
      </div>
    `;
  }

  function renderGallery() {
    const filtered = getFilteredItems(activeFilter);
    const activeTab = tabs.find((t) => t.id === activeFilter);

    if (filtered.length === 0) {
      renderEmptyState(activeTab);
      return;
    }

    grid.classList.remove('is-empty');
    const fragment = document.createDocumentFragment();
    filtered.forEach((item, index) => {
      fragment.appendChild(buildCard(item, filtered, index));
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

    renderGallery();
  }

  filterBar.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button || !button.dataset.filter) return;
    applyFilter(button.dataset.filter);
  });

  renderTabs();
  renderGallery();
})();
