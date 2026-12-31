/* ==========================================================================
   Main Bootstrapper: Header Scroll, Mobile Nav, Reveals, Status,
   Currency Selector, Audio Toggle, Newsletter & Escape Key Handling
   ========================================================================== */

(function () {
  function initHeroStatus() {
    const statusText = document.getElementById('hero-status-text');
    const dot = document.getElementById('hero-status-dot');
    if (!statusText || !dot) return;

    const { openHour, closeHour, closedDay, closedNote } = window.Soliva.DATA.brand;
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const isOpen = day !== closedDay && hour >= openHour && hour < closeHour;

    if (isOpen) {
      dot.classList.remove('is-closed');
      statusText.textContent = 'Abierto hoy hasta las 21:00 · 3 turnos disponibles';
    } else if (day === closedDay) {
      dot.classList.add('is-closed');
      statusText.textContent = closedNote;
    } else {
      dot.classList.add('is-closed');
      statusText.textContent = 'Cerrado ahora · Abrimos a las 09:00';
    }
  }

  function initHeaderAndBar() {
    const header = document.getElementById('site-header');
    const mobileBar = document.getElementById('mobile-bar');
    const hero = document.getElementById('hero');

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 40);
      if (mobileBar) mobileBar.classList.toggle('is-visible', y > 440);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', () => window.setTimeout(onScroll, 60));
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    if (hero) {
      window.requestAnimationFrame(() => hero.classList.add('is-ready'));
    }
    return onScroll;
  }

  function initMobileNav(onScroll) {
    const nav = document.getElementById('mobile-nav');
    const openBtn = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('mobile-nav-close');
    if (!nav || !openBtn) return null;

    const open = () => {
      nav.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      if (closeBtn) closeBtn.focus();
    };
    const close = () => {
      if (!nav.classList.contains('is-open')) return;
      nav.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      openBtn.focus();
      if (onScroll) window.setTimeout(onScroll, 50);
    };

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    nav.querySelectorAll('a, [data-mobile-close]').forEach((el) => el.addEventListener('click', close));

    return { close };
  }

  function initCurrencySelectors() {
    const selectors = document.querySelectorAll('[data-currency-select]');
    selectors.forEach((sel) => {
      sel.value = window.Soliva.state.currency;
      sel.addEventListener('change', (e) => {
        const val = e.target.value;
        selectors.forEach((other) => (other.value = val));
        window.Soliva.setCurrency(val);
        window.Soliva.toast(`Precios mostrados en ${val}`);
      });
    });
  }

  function initAudioToggles() {
    document.querySelectorAll('[data-audio-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => window.Soliva.audio.toggle());
    });
  }

  function revealVisible() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.15 && rect.bottom > -vh * 0.25) {
        el.classList.add('is-visible');
      } else if (rect.top < 0) {
        el.classList.add('is-visible');
      }
    });
  }

  function initReveals() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    items.forEach((el) => obs.observe(el));

    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('resize', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => window.setTimeout(revealVisible, 120));
    revealVisible();
  }

  window.Soliva.revealVisible = revealVisible;

  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value.trim()) return;
      input.value = '';
      window.Soliva.toast('Gracias por suscribirte. Recibirás una carta estacional al mes.');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.Soliva.ui.init();
    window.Soliva.booking.bindEvents();
    initHeroStatus();
    const onScroll = initHeaderAndBar();
    const mobileNav = initMobileNav(onScroll);
    initCurrencySelectors();
    initAudioToggles();
    initNewsletter();
    initReveals();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const anyOpen =
          document.querySelector('.modal-backdrop.is-open, .drawer-backdrop.is-open, .mobile-nav.is-open');
        if (anyOpen) e.preventDefault();
        window.Soliva.booking.close();
        window.Soliva.ui.closeBag();
        window.Soliva.ui.closeMembershipModal();
        window.Soliva.ui.closeLegalModal();
        if (mobileNav) mobileNav.close();
      }
    });
  });
})();
