/**
 * Accessible Fullscreen Image Lightbox
 * Supports prev/next buttons, keyboard navigation (Esc, Left, Right),
 * backdrop click close, focus restoration, and mobile touch swipe.
 */
window.PortfolioLightbox = (function () {
  const modal = document.getElementById('lightbox');
  const imageEl = document.getElementById('lightbox-image');
  const categoryEl = document.getElementById('lightbox-category');
  const titleEl = document.getElementById('lightbox-title');
  const descEl = document.getElementById('lightbox-desc');
  const counterEl = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let items = [];
  let currentIndex = 0;
  let lastTrigger = null;
  let touchStartX = 0;
  let touchEndX = 0;

  function updateView() {
    const item = items[currentIndex];
    if (!item) return;

    imageEl.style.opacity = '0.35';
    imageEl.style.transform = 'scale(0.985)';

    const nextImg = new Image();
    nextImg.onload = function () {
      imageEl.src = item.src;
      imageEl.alt = item.alt;
      imageEl.style.opacity = '1';
      imageEl.style.transform = 'scale(1)';
    };
    nextImg.onerror = function () {
      imageEl.src = item.src;
      imageEl.alt = item.alt;
      imageEl.style.opacity = '1';
      imageEl.style.transform = 'scale(1)';
    };
    nextImg.src = item.src;

    categoryEl.textContent = `${item.categoryLabel} · ${item.subcategory} · ${item.year}`;
    titleEl.textContent = item.title;
    descEl.textContent = item.description;
    counterEl.textContent = `${currentIndex + 1} / ${items.length}`;

    const hasMultiple = items.length > 1;
    prevBtn.style.visibility = hasMultiple ? 'visible' : 'hidden';
    nextBtn.style.visibility = hasMultiple ? 'visible' : 'hidden';
  }

  function open(itemList, startIndex, triggerEl) {
    if (!Array.isArray(itemList) || itemList.length === 0) return;
    items = itemList;
    currentIndex = Math.max(0, Math.min(startIndex, itemList.length - 1));
    lastTrigger = triggerEl || document.activeElement;

    updateView();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function showNext() {
    if (items.length <= 1) return;
    currentIndex = (currentIndex + 1) % items.length;
    updateView();
  }

  function showPrev() {
    if (items.length <= 1) return;
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateView();
  }

  function handleKeydown(event) {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrev();
    }
  }

  function handleTouchStart(event) {
    if (!event.changedTouches || event.changedTouches.length === 0) return;
    touchStartX = event.changedTouches[0].screenX;
  }

  function handleTouchEnd(event) {
    if (!event.changedTouches || event.changedTouches.length === 0) return;
    touchEndX = event.changedTouches[0].screenX;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) {
      showNext();
    } else {
      showPrev();
    }
  }

  function init() {
    if (!modal) return;
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    modal.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', close);
    });

    document.addEventListener('keydown', handleKeydown);
    modal.addEventListener('touchstart', handleTouchStart, { passive: true });
    modal.addEventListener('touchend', handleTouchEnd, { passive: true });
  }

  init();

  return { open, close, showNext, showPrev };
})();
