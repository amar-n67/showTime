/* Presentation enhancements only. Existing application scripts own filtering,
   sorting, sessions, permissions, booking actions and all network requests. */
(() => {
  'use strict';

  const path = window.location.pathname.toLowerCase().replace(/\/$/, '');
  document.querySelectorAll('.film-navigation-links a[href], .admin-nav a[href]').forEach(link => {
    const target = new URL(link.getAttribute('href'), window.location.origin);
    if (target.pathname.toLowerCase().replace(/\/$/, '') === path) {
      link.setAttribute('aria-current', 'page');
    }
  });

  const counter = document.querySelector('[data-ui-show-count]');
  const board = document.querySelector('.schedule-board');
  const showType = document.getElementById('showTypeFilter');
  const updateCategoryTabs = () => {
    if (!showType) return;
    document.querySelectorAll('[data-ui-category]').forEach(tab => {
      const active = tab.dataset.uiCategory === showType.value;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
  };
  updateCategoryTabs();
  showType?.addEventListener('change', updateCategoryTabs);
  if (counter && board) {
    const updateCount = () => {
      counter.textContent = String(Array.from(board.querySelectorAll('.show-card')).filter(card => !card.hidden).length);
      updateCategoryTabs();
    };
    updateCount();
    new MutationObserver(updateCount).observe(board, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['hidden']
    });
  }

  // Give existing placeholder-only search fields an accessible name.
  document.querySelectorAll('.admin-search input, .app-page-search input').forEach(input => {
    if (!input.labels?.length && !input.hasAttribute('aria-label')) {
      input.setAttribute('aria-label', input.placeholder || 'Search this page');
    }
  });

  // Reflect the existing seat-selection state without changing booking logic.
  const seatBoard = document.querySelector('.seat-board');
  const checkoutBar = document.getElementById('seatCheckoutBar');
  if (seatBoard && checkoutBar) {
    const selectionLabel = checkoutBar.querySelector('[data-ui-seat-summary]');
    const priceLabel = checkoutBar.querySelector('[data-ui-seat-prices]');
    const totalLabel = checkoutBar.querySelector('[data-ui-seat-total]');
    const updateCheckoutBar = () => {
      const selected = Array.from(seatBoard.querySelectorAll('.seat-btn.selected'));
      const hasSelection = selected.length > 0;
      checkoutBar.hidden = !hasSelection;
      document.body.classList.toggle('has-seat-selection', hasSelection);
      if (selectionLabel) {
        const names = selected.map(seat => seat.dataset.name).filter(Boolean).join(', ');
        selectionLabel.textContent = hasSelection
          ? `${selected.length} ${selected.length === 1 ? 'seat' : 'seats'} · ${names}`
          : '';
      }
      if (totalLabel) {
        totalLabel.textContent = hasSelection
          ? document.getElementById('totalAmount')?.textContent.trim() || ''
          : '';
      }
      if (priceLabel) {
        priceLabel.textContent = selected.map(seat => {
          const price = seat.querySelector('.seat-price')?.textContent.trim()
            || `₹${seat.dataset.price || '0'}`;
          return `${seat.dataset.name || ''} ${price}`.trim();
        }).join(' · ');
      }
    };
    updateCheckoutBar();
    new MutationObserver(updateCheckoutBar).observe(seatBoard, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }
})();

// Keep the non-modal assistant keyboard accessible without changing its commands.
document.querySelectorAll('[data-amaro-widget]').forEach(widget => {
  const launcher = widget.querySelector('[data-amaro-toggle]');
  const close = widget.querySelector('[data-amaro-close]');
  const panel = widget.querySelector('.amaro-panel, .admin-amaro-panel');
  const input = widget.querySelector('[data-amaro-input]');
  input?.setAttribute('aria-label', 'Message Amaro');
  panel?.setAttribute('role', 'region');
  close?.addEventListener('click', () => launcher?.focus());
  widget.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel && !panel.hidden) {
      event.preventDefault();
      close?.click();
    }
  });
});
