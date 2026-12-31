/* ==========================================================================
   UI Renderers & Interactive Modules:
   Circuit, Ledger Menu, Ritual Quiz, Suites, Gift Customizer,
   Memberships, Apothecary & Bag Drawer, Team, Pillars, FAQ & Legal Modals
   ========================================================================== */

window.Soliva = window.Soliva || {};

(function () {
  const { DATA, state, formatPrice, escapeHTML } = window.Soliva;
  const selectedVariantByTreatment = {};
  DATA.treatments.forEach((t) => {
    selectedVariantByTreatment[t.id] = 0;
  });

  let circuitFadeTimer = null;
  let lastBagTrigger = null;
  let lastMembershipTrigger = null;
  let lastLegalTrigger = null;

  /* ---------- 1. Thermal Circuit ---------- */
  function renderCircuit() {
    const tabsEl = document.getElementById('circuit-tabs');
    if (!tabsEl) return;

    // Precarga de las 5 fotografías únicas del circuito para cambios fluidos
    DATA.thermalStations.forEach((st) => {
      const pre = new Image();
      pre.src = st.image;
    });

    tabsEl.innerHTML = DATA.thermalStations
      .map(
        (s, idx) => `
      <button type="button" class="circuit-tab ${idx === 0 ? 'is-active' : ''}" data-station-id="${s.id}" role="tab" aria-selected="${idx === 0}">
        <span class="circuit-tab__num">${s.num}</span>
        <span class="circuit-tab__name">${escapeHTML(s.name)}</span>
        <span class="circuit-tab__temp">${escapeHTML(s.temp)}</span>
      </button>`
      )
      .join('');

    updateCircuitStage(DATA.thermalStations[0].id, false);

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-station-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-station-id');
      tabsEl.querySelectorAll('.circuit-tab').forEach((t) => {
        const active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      updateCircuitStage(id, true);
    });
  }

  function updateCircuitStage(stationId, animate) {
    const s = DATA.thermalStations.find((x) => x.id === stationId);
    if (!s) return;
    const img = document.getElementById('circuit-image');
    const tempEl = document.getElementById('circuit-temp');
    const nameEl = document.getElementById('circuit-stage-name');
    const descEl = document.getElementById('circuit-desc');
    const durEl = document.getElementById('circuit-duration');
    const atmEl = document.getElementById('circuit-atmosphere');
    const benEl = document.getElementById('circuit-benefits');

    if (circuitFadeTimer) {
      window.clearTimeout(circuitFadeTimer);
      circuitFadeTimer = null;
    }

    const apply = () => {
      if (img) {
        img.src = s.image;
        img.alt = s.alt;
        img.classList.remove('is-fading');
      }
      if (tempEl) tempEl.textContent = s.temp;
      if (nameEl) nameEl.textContent = s.name;
      if (descEl) descEl.textContent = s.description;
      if (durEl) durEl.textContent = s.duration;
      if (atmEl) atmEl.textContent = s.atmosphere;
      if (benEl) {
        benEl.innerHTML = s.benefits.map((b) => `<li>${escapeHTML(b)}</li>`).join('');
      }
    };

    if (animate && img) {
      img.classList.add('is-fading');
      circuitFadeTimer = window.setTimeout(() => {
        apply();
        circuitFadeTimer = null;
      }, 150);
    } else {
      apply();
    }
  }

  /* ---------- 2. Treatment Menu (Editorial Ledger) ---------- */
  function renderMenuTabs() {
    const wrap = document.getElementById('menu-tabs');
    if (!wrap) return;
    wrap.innerHTML = DATA.categories
      .map(
        (c) => `
      <button type="button" class="menu-tab ${state.activeCategory === c.id ? 'is-active' : ''}" data-category="${c.id}" role="tab" aria-selected="${state.activeCategory === c.id}">
        ${escapeHTML(c.label)}
      </button>`
      )
      .join('');

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.activeCategory = btn.getAttribute('data-category');
      wrap.querySelectorAll('.menu-tab').forEach((t) => {
        const active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderTreatments();
    });
  }

  function renderTreatments() {
    const list = document.getElementById('treatment-list');
    if (!list) return;
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = DATA.treatments.filter((t) => {
      const catOk = state.activeCategory === 'all' || t.category === state.activeCategory;
      const queryOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.botanicals.toLowerCase().includes(q);
      const durOk =
        state.durationFilter === 'all' ||
        t.variants.some((v) => {
          if (state.durationFilter === '60') return v.duration === 60;
          if (state.durationFilter === '90') return v.duration === 90;
          return true;
        });
      return catOk && queryOk && durOk;
    });

    if (filtered.length === 0) {
      list.innerHTML = `<div class="menu-empty">No encontramos tratamientos con ese criterio. Prueba otra categoría o limpia la búsqueda.</div>`;
      return;
    }

    const catLabelMap = {};
    DATA.categories.forEach((c) => (catLabelMap[c.id] = c.label));

    list.innerHTML = filtered
      .map((t) => {
        const vIdx = selectedVariantByTreatment[t.id] || 0;
        const activeVar = t.variants[vIdx] || t.variants[0];
        const pills = t.variants
          .map(
            (v, i) => `
          <button type="button" class="variant-pill ${i === vIdx ? 'is-active' : ''}" data-variant-treatment="${t.id}" data-variant-idx="${i}">
            ${v.duration} min
          </button>`
          )
          .join('');

        return `
      <article class="treatment-row" data-treatment-card="${t.id}">
        <div class="treatment-row__media">
          <img src="${t.image}" alt="${escapeHTML(t.alt)}" loading="lazy" width="112" height="140">
        </div>
        <div class="treatment-row__body">
          <div class="treatment-row__kicker">
            <span>${escapeHTML(catLabelMap[t.category] || t.category)}</span>
            <span class="treatment-row__note-tag">· ${escapeHTML(t.tag)}</span>
          </div>
          <h3 class="treatment-row__title">${escapeHTML(t.title)}</h3>
          <p class="treatment-row__desc">${escapeHTML(t.summary)}</p>
          <div class="treatment-row__meta-inline">
            <span>Presión: ${escapeHTML(t.pressure)}</span>
            <button type="button" class="treatment-row__toggle" data-toggle-details="${t.id}" aria-expanded="false">
              Notas del ritual +
            </button>
          </div>
          <div class="treatment-row__details">
            <div>
              <div class="treatment-detail__label">Botánicos</div>
              <div>${escapeHTML(t.botanicals)}</div>
            </div>
            <div>
              <div class="treatment-detail__label">Ideal para</div>
              <div>${escapeHTML(t.idealFor)}</div>
            </div>
            <div>
              <div class="treatment-detail__label">Incluye</div>
              <div>${escapeHTML(t.includes)}</div>
            </div>
          </div>
        </div>
        <div class="treatment-row__side">
          <div class="variant-pills">${pills}</div>
          <div class="treatment-row__price" data-price-for="${t.id}">${formatPrice(activeVar.price)}</div>
          <button type="button" class="btn btn--outline btn--sm treatment-row__actions" data-book-treatment="${t.id}" data-book-variant="${vIdx}">
            Reservar
          </button>
        </div>
      </article>`;
      })
      .join('');
  }

  function bindMenuEvents() {
    const search = document.getElementById('menu-search-input');
    if (search) {
      search.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderTreatments();
      });
    }

    const durFilter = document.getElementById('menu-duration-filter');
    if (durFilter) {
      durFilter.addEventListener('change', (e) => {
        state.durationFilter = e.target.value;
        renderTreatments();
      });
    }

    const printBtn = document.getElementById('print-menu-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    const list = document.getElementById('treatment-list');
    if (list) {
      list.addEventListener('click', (e) => {
        const pill = e.target.closest('[data-variant-treatment]');
        if (pill) {
          const tid = pill.getAttribute('data-variant-treatment');
          const idx = Number(pill.getAttribute('data-variant-idx'));
          selectedVariantByTreatment[tid] = idx;
          const card = pill.closest('.treatment-row');
          card.querySelectorAll('.variant-pill').forEach((p) => p.classList.toggle('is-active', p === pill));
          const t = DATA.treatments.find((x) => x.id === tid);
          const priceEl = card.querySelector(`[data-price-for="${tid}"]`);
          const bookBtn = card.querySelector(`[data-book-treatment="${tid}"]`);
          if (t && priceEl) priceEl.textContent = formatPrice(t.variants[idx].price);
          if (bookBtn) bookBtn.setAttribute('data-book-variant', String(idx));
          return;
        }

        const toggle = e.target.closest('[data-toggle-details]');
        if (toggle) {
          const card = toggle.closest('.treatment-row');
          const expanded = card.classList.toggle('is-expanded');
          toggle.setAttribute('aria-expanded', String(expanded));
          toggle.textContent = expanded ? 'Ocultar notas −' : 'Notas del ritual +';
          return;
        }

        const bookBtn = e.target.closest('[data-book-treatment]');
        if (bookBtn) {
          const tid = bookBtn.getAttribute('data-book-treatment');
          const vIdx = Number(bookBtn.getAttribute('data-book-variant') || 0);
          window.Soliva.booking.open({ treatmentId: tid, variantIdx: vIdx }, bookBtn);
        }
      });
    }
  }

  /* ---------- 3. Suites / Experiencias ---------- */
  function renderSuites(immediate) {
    const wrap = document.getElementById('suites-list');
    if (!wrap) return;
    wrap.innerHTML = DATA.suites
      .map(
        (s, idx) => `
      <article class="suite-row ${idx % 2 === 1 ? 'suite-row--reverse' : ''} ${immediate ? 'is-visible' : ''}" data-reveal>
        <div class="suite-row__media ${idx === 1 ? 'suite-row__media--tall' : ''}">
          <img src="${s.image}" alt="${escapeHTML(s.alt)}" loading="lazy">
        </div>
        <div class="suite-row__body">
          <div class="suite-row__meta">
            <span>${escapeHTML(s.kicker)}</span>
            <span>·</span>
            <span>${escapeHTML(s.duration)}</span>
          </div>
          <h3 class="suite-row__title">${escapeHTML(s.title)}</h3>
          <p class="section-lead">${escapeHTML(s.description)}</p>
          <ul class="suite-row__list">
            ${s.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join('')}
          </ul>
          <div class="suite-row__footer">
            <div class="suite-row__price">
              <span>Desde</span>
              <strong>${formatPrice(s.price)}</strong>
            </div>
            <button type="button" class="btn btn--primary" data-book-suite="${s.id}">
              Reservar experiencia
            </button>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  function bindSuiteEvents() {
    const wrap = document.getElementById('suites-list');
    if (!wrap) return;
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-book-suite]');
      if (!btn) return;
      const sid = btn.getAttribute('data-book-suite');
      window.Soliva.booking.open({ treatmentId: sid, variantIdx: 0 }, btn);
    });
  }

  /* ---------- 4. Ritual Concierge Quiz ---------- */
  let quizStep = 0;
  let quizAnswers = {};

  function resolveQuizRecommendation() {
    const { state: st, temp, time } = quizAnswers;
    if (st === 'couple' || temp === 'private') {
      return {
        treatmentId: 'suite-pareja',
        variantIdx: time === 'short' ? 0 : 1,
        addon: 'Degustación de infusión & fruta',
        infusion: 'Té de azahar, manzana verde y cardamomo'
      };
    }
    if (st === 'skin') {
      return {
        treatmentId: temp === 'gentle' ? 'facial-arquitectonico' : 'facial-arcilla',
        variantIdx: time === 'short' ? 0 : 1,
        addon: 'Masaje craneal & cuello tibio',
        infusion: 'Infusión tibia de manzanilla azul y pétalos de rosa'
      };
    }
    if (st === 'tension') {
      if (temp === 'warm') {
        return {
          treatmentId: 'piedras-basalto',
          variantIdx: time === 'short' ? 0 : 1,
          addon: 'Circuito hidrotermal previo',
          infusion: 'Té de jengibre fresco, limón y romero'
        };
      }
      return {
        treatmentId: 'descontracturante',
        variantIdx: time === 'short' ? 0 : 1,
        addon: 'Circuito hidrotermal previo',
        infusion: 'Infusión de hierbabuena y eucalipto ligero'
      };
    }
    if (temp === 'contrast' || time === 'long') {
      return {
        treatmentId: 'ritual-respiracion',
        variantIdx: time === 'long' ? 1 : 0,
        addon: 'Aceite esencial a medida (10 ml)',
        infusion: 'Té de limoncillo, verbena y cáscara de naranja'
      };
    }
    return {
      treatmentId: 'masaje-soliva',
      variantIdx: time === 'short' ? 0 : 1,
      addon: 'Masaje craneal & cuello tibio',
      infusion: 'Té de lavanda dulce y manzanilla'
    };
  }

  function renderQuiz() {
    const panel = document.getElementById('concierge-panel');
    if (!panel) return;

    if (quizStep >= DATA.quizSteps.length) {
      const rec = resolveQuizRecommendation();
      const t = DATA.treatments.find((x) => x.id === rec.treatmentId) || DATA.treatments[0];
      const v = t.variants[rec.variantIdx] || t.variants[0];
      panel.innerHTML = `
        <div class="quiz-progress">
          <span class="quiz-progress__label">Recomendación personal</span>
          <div class="quiz-dots">${DATA.quizSteps.map(() => '<span class="quiz-dot is-active"></span>').join('')}</div>
        </div>
        <div class="quiz-result">
          <div class="quiz-result__media">
            <img src="${t.image}" alt="${escapeHTML(t.alt)}">
          </div>
          <div class="quiz-result__body">
            <span class="eyebrow eyebrow--plain">${escapeHTML(t.tag)} · ${v.duration} min</span>
            <h3 class="section-heading" style="margin-top:0;">${escapeHTML(t.title)}</h3>
            <p class="section-lead" style="font-size:0.95rem;">${escapeHTML(t.summary)}</p>
            <div class="quiz-result__pairing">
              <div><strong>Complemento sugerido:</strong> ${escapeHTML(rec.addon)}</div>
              <div><strong>Infusión al finalizar:</strong> ${escapeHTML(rec.infusion)}</div>
              <div><strong>Valor estimado:</strong> ${formatPrice(v.price)}</div>
            </div>
            <div class="quiz-result__actions">
              <button type="button" class="btn btn--primary" id="quiz-book-btn">Reservar esta recomendación</button>
              <button type="button" class="btn btn--outline" id="quiz-restart-btn">Volver a empezar</button>
            </div>
          </div>
        </div>`;

      const quizBookBtn = document.getElementById('quiz-book-btn');
      quizBookBtn.addEventListener('click', () => {
        window.Soliva.booking.open({ treatmentId: t.id, variantIdx: rec.variantIdx }, quizBookBtn);
      });
      document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        quizStep = 0;
        quizAnswers = {};
        renderQuiz();
      });
      return;
    }

    const step = DATA.quizSteps[quizStep];
    panel.innerHTML = `
      <div class="quiz-progress">
        <span class="quiz-progress__label">Paso ${quizStep + 1} de ${DATA.quizSteps.length}</span>
        <div class="quiz-dots">
          ${DATA.quizSteps.map((_, i) => `<span class="quiz-dot ${i <= quizStep ? 'is-active' : ''}"></span>`).join('')}
        </div>
      </div>
      <h3 class="quiz-question">${escapeHTML(step.question)}</h3>
      <div class="quiz-options">
        ${step.options
          .map(
            (opt) => `
          <button type="button" class="quiz-option" data-quiz-val="${opt.value}">
            <strong>${escapeHTML(opt.title)}</strong>
            <span>${escapeHTML(opt.desc)}</span>
          </button>`
          )
          .join('')}
      </div>
      <div class="quiz-nav">
        ${quizStep > 0 ? '<button type="button" class="btn--link" id="quiz-back-btn">← Anterior</button>' : '<span></span>'}
        <span class="eyebrow eyebrow--plain" style="color:var(--ink-muted);">Sin compromiso</span>
      </div>`;

    panel.querySelectorAll('[data-quiz-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizAnswers[step.id] = btn.getAttribute('data-quiz-val');
        quizStep += 1;
        renderQuiz();
      });
    });

    const back = document.getElementById('quiz-back-btn');
    if (back) {
      back.addEventListener('click', () => {
        quizStep -= 1;
        renderQuiz();
      });
    }
  }

  /* ---------- 5. Gift Voucher Live Customizer ---------- */
  function initGiftCustomizer() {
    const expSelect = document.getElementById('gift-experience-select');
    if (!expSelect) return;

    const giftExperiences = DATA.treatments.filter((t) =>
      ['ritual-respiracion', 'masaje-soliva', 'facial-arquitectonico', 'suite-pareja', 'ritual-circuito-libre'].includes(t.id)
    );
    expSelect.innerHTML = giftExperiences
      .map((t) => {
        const v = t.variants[0];
        return `<option value="${t.id}">${escapeHTML(t.title)} (${v.duration} min — ${formatPrice(v.price)})</option>`;
      })
      .join('');
    expSelect.value = state.gift.experienceId;

    const toInput = document.getElementById('gift-to');
    const fromInput = document.getElementById('gift-from');
    const msgInput = document.getElementById('gift-message');
    const addBtn = document.getElementById('gift-add-btn');

    document.querySelectorAll('[data-gift-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gift.mode = btn.getAttribute('data-gift-mode');
        document.querySelectorAll('[data-gift-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        document.getElementById('gift-exp-wrap').hidden = state.gift.mode !== 'experience';
        document.getElementById('gift-amt-wrap').hidden = state.gift.mode !== 'amount';
        updateGiftPreview();
      });
    });

    document.querySelectorAll('[data-gift-format]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gift.format = btn.getAttribute('data-gift-format');
        document.querySelectorAll('[data-gift-format]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updateGiftPreview();
      });
    });

    document.querySelectorAll('[data-gift-amount]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gift.amount = Number(btn.getAttribute('data-gift-amount'));
        document.querySelectorAll('[data-gift-amount]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updateGiftPreview();
      });
    });

    expSelect.addEventListener('change', (e) => {
      state.gift.experienceId = e.target.value;
      updateGiftPreview();
    });

    [toInput, fromInput, msgInput].forEach((inp) => {
      inp.addEventListener('input', () => {
        state.gift.to = toInput.value;
        state.gift.from = fromInput.value;
        state.gift.message = msgInput.value;
        updateGiftPreview();
      });
    });

    addBtn.addEventListener('click', () => {
      const details = getActiveGiftDetails();
      const recipient = (state.gift.to || 'Invitado especial').trim();
      const fmtLabel = state.gift.format === 'physical' ? 'Sobre en papel algodón' : 'Invitación digital';
      window.Soliva.addToBag({
        key: `gift-${details.id}-${recipient.toLowerCase().slice(0, 12)}-${state.gift.format}`,
        type: 'voucher',
        title: `Certificado · ${details.label}`,
        subtitle: `Para ${recipient} · ${fmtLabel}`,
        price: details.price
      });
      openBag(addBtn);
    });

    updateGiftPreview();
  }

  function getActiveGiftDetails() {
    if (state.gift.mode === 'experience') {
      const t = DATA.treatments.find((x) => x.id === state.gift.experienceId) || DATA.treatments[0];
      return { id: t.id, label: t.title, price: t.variants[0].price };
    }
    return {
      id: `amt-${state.gift.amount}`,
      label: 'Saldo abierto para rituales',
      price: state.gift.amount
    };
  }

  function updateGiftPreview() {
    const expSelect = document.getElementById('gift-experience-select');
    if (expSelect) {
      Array.from(expSelect.options).forEach((opt) => {
        const t = DATA.treatments.find((x) => x.id === opt.value);
        if (t) {
          const v = t.variants[0];
          opt.textContent = `${t.title} (${v.duration} min — ${formatPrice(v.price)})`;
        }
      });
    }
    document.querySelectorAll('[data-gift-amount]').forEach((btn) => {
      btn.textContent = formatPrice(Number(btn.getAttribute('data-gift-amount')));
    });

    const card = document.getElementById('voucher-preview-card');
    if (!card) return;
    const details = getActiveGiftDetails();
    card.classList.toggle('voucher-card--linen', state.gift.format === 'physical');
    document.getElementById('voucher-format-label').textContent =
      state.gift.format === 'physical' ? 'Sobre en papel algodón' : 'Invitación digital';
    document.getElementById('voucher-recipient').textContent =
      (state.gift.to || '').trim() || 'Laura Sofía Gómez';
    document.getElementById('voucher-message').textContent =
      (state.gift.message || '').trim() || 'Una tarde sin prisa para descansar entre agua tibia, piedra y silencio.';
    document.getElementById('voucher-exp').textContent = details.label;
    document.getElementById('voucher-val').textContent = formatPrice(details.price);
  }

  /* ---------- 6. Memberships ---------- */
  function renderMemberships() {
    const grid = document.getElementById('memberships-grid');
    if (!grid) return;
    grid.innerHTML = DATA.memberships
      .map((m) => {
        const price = state.billingAnnual ? m.annualMonthlyPrice : m.monthlyPrice;
        return `
      <article class="membership-tier ${m.featured ? 'membership-tier--featured' : ''}">
        <span class="membership-tier__kicker">${escapeHTML(m.kicker)}</span>
        <h3 class="membership-tier__name">${escapeHTML(m.name)}</h3>
        <div class="membership-tier__price">
          <strong>${formatPrice(price)}</strong>
          <span>/ mes${state.billingAnnual ? ' · anual' : ''}</span>
        </div>
        <ul class="membership-tier__list">
          ${m.features.map((f) => `<li>${escapeHTML(f)}</li>`).join('')}
        </ul>
        <button type="button" class="btn ${m.featured ? 'btn--ivory' : 'btn--outline'} btn--block" data-membership-inquire="${m.id}">
          Solicitar ingreso
        </button>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-membership-inquire]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = DATA.memberships.find((x) => x.id === btn.getAttribute('data-membership-inquire'));
        openMembershipModal(m ? m.name : 'Club Termal', btn);
      });
    });
  }

  function bindBillingToggle() {
    const btn = document.getElementById('billing-switch');
    if (!btn) return;
    btn.addEventListener('click', () => {
      state.billingAnnual = !state.billingAnnual;
      btn.classList.toggle('is-annual', state.billingAnnual);
      btn.setAttribute('aria-checked', String(state.billingAnnual));
      renderMemberships();
    });
  }

  function openMembershipModal(planName, triggerEl) {
    const modal = document.getElementById('membership-modal');
    if (!modal) return;
    lastMembershipTrigger = triggerEl || document.activeElement;
    document.getElementById('membership-plan-input').value = planName;
    document.getElementById('membership-modal-plan').textContent = planName;
    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
    const closeBtn = modal.querySelector('[data-close-membership]');
    if (closeBtn) closeBtn.focus();
  }

  function closeMembershipModal() {
    const modal = document.getElementById('membership-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (lastMembershipTrigger && typeof lastMembershipTrigger.focus === 'function') {
      lastMembershipTrigger.focus();
      lastMembershipTrigger = null;
    }
  }

  function bindMembershipModal() {
    const modal = document.getElementById('membership-modal');
    if (!modal) return;
    modal.querySelectorAll('[data-close-membership]').forEach((b) => b.addEventListener('click', closeMembershipModal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeMembershipModal();
    });
    const form = document.getElementById('membership-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('[name="memberName"]').value.trim();
        const plan = form.querySelector('[name="planName"]').value;
        form.reset();
        closeMembershipModal();
        window.Soliva.toast(`Gracias, ${name}. Nuestro equipo te contactará sobre ${plan}.`);
      });
    }
  }

  /* ---------- 7. Apothecary & Slide-Over Bag Drawer ---------- */
  function renderApothecary(immediate) {
    const grid = document.getElementById('apothecary-grid');
    if (!grid) return;
    grid.innerHTML = DATA.apothecary
      .map(
        (p) => `
      <article class="product-card ${immediate ? 'is-visible' : ''}" data-reveal>
        <div class="product-card__media">
          <img src="${p.image}" alt="${escapeHTML(p.alt)}" loading="lazy">
        </div>
        <div class="product-card__meta">
          <span class="product-card__vol">${escapeHTML(p.volume)}</span>
          <span class="product-card__price">${formatPrice(p.price)}</span>
        </div>
        <h3 class="product-card__title">${escapeHTML(p.title)}</h3>
        <p class="product-card__notes">${escapeHTML(p.notes)}</p>
        <button type="button" class="btn btn--outline btn--sm btn--block" data-add-product="${p.id}">
          Añadir a la bolsa
        </button>
      </article>`
      )
      .join('');
  }

  function bindApothecaryEvents() {
    const grid = document.getElementById('apothecary-grid');
    if (!grid) return;
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-product]');
      if (!btn) return;
      const p = DATA.apothecary.find((x) => x.id === btn.getAttribute('data-add-product'));
      if (!p) return;
      window.Soliva.addToBag({
        key: `prod-${p.id}`,
        type: 'product',
        title: p.title,
        subtitle: p.volume,
        price: p.price,
        image: p.image
      });
    });
  }

  function renderBag() {
    const count = window.Soliva.getBagCount();
    document.querySelectorAll('[data-bag-count]').forEach((badge) => {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    });

    const body = document.getElementById('bag-drawer-body');
    const subtotalEl = document.getElementById('bag-subtotal');
    const foot = document.getElementById('bag-drawer-foot');
    if (!body) return;

    if (state.bag.length === 0) {
      body.innerHTML = `
        <div class="bag-empty">
          <p>Tu bolsa está vacía por ahora.</p>
          <p style="font-size:0.84rem;color:var(--ink-muted);">Explora nuestra apoteca botánica o personaliza una tarjeta de regalo.</p>
          <button type="button" class="btn btn--outline btn--sm" data-close-bag>Seguir explorando</button>
        </div>`;
      if (foot) foot.hidden = true;
      return;
    }

    if (foot) foot.hidden = false;
    body.innerHTML = state.bag
      .map(
        (item) => `
      <div class="bag-item">
        <div class="bag-item__thumb ${item.type === 'voucher' ? 'bag-item__thumb--voucher' : ''}">
          ${item.image ? `<img src="${item.image}" alt="${escapeHTML(item.title)}">` : '<span>SÓLIVA</span>'}
        </div>
        <div>
          <div class="bag-item__title">${escapeHTML(item.title)}</div>
          <div class="bag-item__sub">${escapeHTML(item.subtitle || '')}</div>
          <div class="bag-item__controls">
            <div class="qty-control">
              <button type="button" data-bag-qty="${escapeHTML(item.key)}" data-delta="-1" aria-label="Disminuir cantidad">−</button>
              <span>${item.qty}</span>
              <button type="button" data-bag-qty="${escapeHTML(item.key)}" data-delta="1" aria-label="Aumentar cantidad">+</button>
            </div>
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <strong style="font-family:var(--font-serif);font-size:1.2rem;font-weight:400;">${formatPrice(item.price * item.qty)}</strong>
              <button type="button" data-bag-remove="${escapeHTML(item.key)}" style="font-size:0.72rem;color:var(--ink-muted);text-decoration:underline;">Quitar</button>
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');

    if (subtotalEl) subtotalEl.textContent = formatPrice(window.Soliva.getBagSubtotal());
  }

  function openBag(triggerEl) {
    renderBag();
    const drawer = document.getElementById('bag-drawer');
    if (!drawer) return;
    lastBagTrigger = triggerEl || document.activeElement;
    drawer.classList.add('is-open');
    document.body.classList.add('is-locked');
    const closeBtn = drawer.querySelector('[data-close-bag]');
    if (closeBtn) closeBtn.focus();
  }

  function closeBag() {
    const drawer = document.getElementById('bag-drawer');
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (lastBagTrigger && typeof lastBagTrigger.focus === 'function') {
      lastBagTrigger.focus();
      lastBagTrigger = null;
    }
  }

  function bindBagEvents() {
    document.querySelectorAll('[data-open-bag]').forEach((b) => {
      b.addEventListener('click', () => openBag(b));
    });
    const drawer = document.getElementById('bag-drawer');
    if (!drawer) return;
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer || e.target.closest('[data-close-bag]')) {
        closeBag();
        return;
      }
      const qBtn = e.target.closest('[data-bag-qty]');
      if (qBtn) {
        window.Soliva.updateBagQty(qBtn.getAttribute('data-bag-qty'), Number(qBtn.getAttribute('data-delta')));
        return;
      }
      const rBtn = e.target.closest('[data-bag-remove]');
      if (rBtn) {
        window.Soliva.removeFromBag(rBtn.getAttribute('data-bag-remove'));
      }
    });

    const checkoutBtn = document.getElementById('bag-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const ref = `SLV-AP-${Math.floor(1000 + Math.random() * 9000)}`;
        const count = window.Soliva.getBagCount();
        window.Soliva.clearBag();
        closeBag();
        window.Soliva.toast(`Pedido reservado (${ref}) · ${count} artículo(s) listo para recoger o envío.`);
      });
    }
  }

  /* ---------- 8. Team ---------- */
  function renderTeam() {
    const grid = document.getElementById('team-grid');
    if (!grid) return;
    grid.innerHTML = DATA.therapists
      .map(
        (t) => `
      <article class="therapist-card" data-reveal>
        <div class="therapist-card__media">
          <img src="${t.image}" alt="${escapeHTML(t.alt)}" loading="lazy">
        </div>
        <span class="therapist-card__role">${escapeHTML(t.role)}</span>
        <h3 class="therapist-card__name">${escapeHTML(t.name)}</h3>
        <p class="therapist-card__bio">${escapeHTML(t.bio)} <span style="display:block;margin-top:4px;color:var(--ink-muted);font-size:0.78rem;">${escapeHTML(t.years)}</span></p>
        <button type="button" class="btn--link" data-book-therapist="${t.id}" style="align-self:flex-start;margin-top:auto;padding-top:0.4rem;">
          Agendar · ${escapeHTML(t.name.split(' ')[0])}
        </button>
      </article>`
      )
      .join('');

    grid.querySelectorAll('[data-book-therapist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Soliva.booking.open({ therapistId: btn.getAttribute('data-book-therapist') }, btn);
      });
    });
  }

  /* ---------- 9. Testimonials & 4 Pillars ---------- */
  function renderTestimonials() {
    const grid = document.getElementById('testimonials-grid');
    if (grid) {
      grid.innerHTML = DATA.testimonials
        .map(
          (item) => `
        <figure class="quote-block" data-reveal>
          <blockquote>“${escapeHTML(item.quote)}”</blockquote>
          <figcaption>
            <strong>${escapeHTML(item.author)}</strong>
            ${escapeHTML(item.context)}
          </figcaption>
        </figure>`
        )
        .join('');
    }
    const pillarsEl = document.getElementById('pillars-items');
    if (pillarsEl && DATA.pillars) {
      pillarsEl.innerHTML = DATA.pillars.map((p) => `<span>${escapeHTML(p)}</span>`).join('');
    }
  }

  /* ---------- 10. FAQ Accordion ---------- */
  function renderFAQ() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = DATA.faqs
      .map(
        (f, i) => `
      <div class="faq-item">
        <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-panel-${i}" id="faq-btn-${i}">
          <span>${escapeHTML(f.q)}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <div class="faq-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}">
          <div class="faq-panel__inner">${escapeHTML(f.a)}</div>
        </div>
      </div>`
      )
      .join('');

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-trigger');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const panel = item.querySelector('.faq-panel');
      const willOpen = !item.classList.contains('is-open');

      list.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-panel').style.maxHeight = null;
      });

      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  }

  /* ---------- 11. Colombian Legal Modals (Ley 1581 & Términos) ---------- */
  function openLegalModal(type, triggerEl) {
    const doc = DATA.legal && DATA.legal[type];
    const modal = document.getElementById('legal-modal');
    if (!doc || !modal) return;

    lastLegalTrigger = triggerEl || document.activeElement;
    document.getElementById('legal-modal-title').textContent = doc.title;
    document.getElementById('legal-modal-subtitle').textContent = doc.subtitle;
    document.getElementById('legal-modal-body').innerHTML = doc.sections
      .map(
        (sec) => `
      <div class="legal-section">
        <h4>${escapeHTML(sec.heading)}</h4>
        <p>${escapeHTML(sec.body)}</p>
      </div>`
      )
      .join('');

    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
    const closeBtn = modal.querySelector('[data-close-legal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeLegalModal() {
    const modal = document.getElementById('legal-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (lastLegalTrigger && typeof lastLegalTrigger.focus === 'function') {
      lastLegalTrigger.focus();
      lastLegalTrigger = null;
    }
  }

  function bindLegalModals() {
    document.querySelectorAll('[data-open-legal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLegalModal(btn.getAttribute('data-open-legal'), btn);
      });
    });

    const modal = document.getElementById('legal-modal');
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close-legal]')) {
        closeLegalModal();
      }
    });
  }

  function refreshPrices() {
    renderTreatments();
    renderSuites(true);
    updateGiftPreview();
    renderMemberships();
    renderApothecary(true);
    renderBag();
    if (quizStep >= DATA.quizSteps.length) renderQuiz();
    if (window.Soliva.revealVisible) window.Soliva.revealVisible();
  }

  function init() {
    renderCircuit();
    renderMenuTabs();
    renderTreatments();
    bindMenuEvents();
    renderSuites();
    bindSuiteEvents();
    renderQuiz();
    initGiftCustomizer();
    renderMemberships();
    bindBillingToggle();
    bindMembershipModal();
    renderApothecary();
    bindApothecaryEvents();
    renderBag();
    bindBagEvents();
    renderTeam();
    renderTestimonials();
    renderFAQ();
    bindLegalModals();

    document.addEventListener('soliva:currency-change', refreshPrices);
    document.addEventListener('soliva:bag-change', renderBag);
  }

  window.Soliva.ui = {
    init,
    openBag,
    closeBag,
    closeMembershipModal,
    openLegalModal,
    closeLegalModal
  };
})();
