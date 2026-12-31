/* ==========================================================================
   Reactive State, Persistence & Formatting Helpers (Colombia — COP / USD)
   ========================================================================== */

window.Soliva = window.Soliva || {};

(function () {
  const BAG_KEY = 'soliva_bag_co_v1';
  const CURRENCY_KEY = 'soliva_currency_co_v1';

  function loadJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore storage quota or file:// restrictions */
    }
  }

  const state = {
    currency: loadJSON(CURRENCY_KEY, 'COP'),
    activeCategory: 'all',
    searchQuery: '',
    durationFilter: 'all',
    billingAnnual: false,
    bag: loadJSON(BAG_KEY, []),
    gift: {
      mode: 'experience', // 'experience' | 'amount'
      format: 'digital', // 'digital' | 'physical'
      experienceId: 'ritual-respiracion',
      amount: 400000,
      to: '',
      from: '',
      message: ''
    }
  };

  if (!window.Soliva.DATA.currencies[state.currency]) {
    state.currency = 'COP';
  }

  function formatPrice(copAmount) {
    const cur = window.Soliva.DATA.currencies[state.currency] || window.Soliva.DATA.currencies.COP;
    const raw = copAmount * cur.rate;
    const rounded = Math.round(raw);
    if (cur.code === 'COP') {
      const formatted = rounded.toLocaleString('es-CO', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
      return `${cur.symbol}${formatted}`;
    }
    const formatted = rounded.toLocaleString('en-US', {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    });
    return `${cur.symbol}${formatted}`;
  }

  function setCurrency(code) {
    if (!window.Soliva.DATA.currencies[code]) return;
    state.currency = code;
    saveJSON(CURRENCY_KEY, code);
    document.dispatchEvent(new CustomEvent('soliva:currency-change', { detail: code }));
  }

  function persistBag() {
    saveJSON(BAG_KEY, state.bag);
    document.dispatchEvent(new CustomEvent('soliva:bag-change', { detail: state.bag }));
  }

  function addToBag(item) {
    const existing = state.bag.find((b) => b.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push(Object.assign({ qty: 1 }, item));
    }
    persistBag();
    window.Soliva.toast(`Añadido a tu bolsa: ${item.title}`);
  }

  function updateBagQty(key, delta) {
    const idx = state.bag.findIndex((b) => b.key === key);
    if (idx === -1) return;
    state.bag[idx].qty += delta;
    if (state.bag[idx].qty <= 0) {
      state.bag.splice(idx, 1);
    }
    persistBag();
  }

  function removeFromBag(key) {
    state.bag = state.bag.filter((b) => b.key !== key);
    persistBag();
  }

  function clearBag() {
    state.bag = [];
    persistBag();
  }

  function getBagCount() {
    return state.bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function getBagSubtotal() {
    return state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function toast(message) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.textContent = message;
    stack.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'opacity 260ms ease, transform 260ms ease';
      window.setTimeout(() => el.remove(), 280);
    }, 3200);
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.Soliva.state = state;
  window.Soliva.formatPrice = formatPrice;
  window.Soliva.setCurrency = setCurrency;
  window.Soliva.addToBag = addToBag;
  window.Soliva.updateBagQty = updateBagQty;
  window.Soliva.removeFromBag = removeFromBag;
  window.Soliva.clearBag = clearBag;
  window.Soliva.getBagCount = getBagCount;
  window.Soliva.getBagSubtotal = getBagSubtotal;
  window.Soliva.toast = toast;
  window.Soliva.escapeHTML = escapeHTML;
})();
