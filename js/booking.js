/* ==========================================================================
   4-Step Booking Wizard with Real Calendar, Sensory Preferences,
   Client-Side .ICS Export, Pre-filled WhatsApp & Accessible Focus Restore
   ========================================================================== */

window.Soliva = window.Soliva || {};

(function () {
  const { DATA, formatPrice, escapeHTML } = window.Soliva;
  const TIME_SLOTS = ['09:30', '11:00', '12:30', '14:30', '16:00', '17:30', '19:00'];
  const MONTH_NAMES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let lastTriggerEl = null;

  function getNextOpenDate() {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    if (d.getDay() === DATA.brand.closedDay) d.setDate(d.getDate() + 1);
    return d;
  }

  const draft = {
    step: 1,
    treatmentId: DATA.treatments[0].id,
    variantIdx: 0,
    addonIds: [],
    therapistId: 'any',
    date: getNextOpenDate(),
    calYear: getNextOpenDate().getFullYear(),
    calMonth: getNextOpenDate().getMonth(),
    time: '11:00',
    pressure: 'Media',
    oil: 'Ciprés & almendra',
    bedTemp: 'Tibia (32 °C)',
    notes: '',
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    refCode: ''
  };

  function getTreatment() {
    return DATA.treatments.find((t) => t.id === draft.treatmentId) || DATA.treatments[0];
  }

  function getVariant() {
    const t = getTreatment();
    return t.variants[draft.variantIdx] || t.variants[0];
  }

  function getTotal() {
    const base = getVariant().price;
    const extras = draft.addonIds.reduce((sum, id) => {
      const a = DATA.addons.find((x) => x.id === id);
      return sum + (a ? a.price : 0);
    }, 0);
    return base + extras;
  }

  function formatDateES(d) {
    return `${d.getDate()} de ${MONTH_NAMES[d.getMonth()]} de ${d.getFullYear()}`;
  }

  function open(opts = {}, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    if (opts.treatmentId && DATA.treatments.some((t) => t.id === opts.treatmentId)) {
      draft.treatmentId = opts.treatmentId;
      draft.variantIdx = opts.variantIdx || 0;
    }
    if (opts.therapistId) {
      draft.therapistId = opts.therapistId;
    }
    draft.step = 1;
    draft.refCode = '';
    const modal = document.getElementById('booking-modal');
    if (!modal) return;
    render();
    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
    const closeBtn = modal.querySelector('[data-close-booking]');
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    const modal = document.getElementById('booking-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');

    // Limpiar estado transitorio y devolver foco al disparador
    draft.step = 1;
    draft.refCode = '';

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function renderStepper() {
    const labels = ['Ritual', 'Fecha', 'Sensorial', 'Confirmar'];
    const wrap = document.getElementById('booking-stepper');
    if (!wrap) return;
    wrap.hidden = draft.step === 5;
    wrap.innerHTML = labels
      .map(
        (lbl, i) => `
      <div class="booking-step-item ${i + 1 === draft.step ? 'is-active' : ''} ${i + 1 < draft.step ? 'is-done' : ''}">
        <span>0${i + 1} · ${lbl}</span>
      </div>`
      )
      .join('');
  }

  function buildCalendarHTML() {
    const y = draft.calYear;
    const m = draft.calMonth;
    const firstDay = new Date(y, m, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const dows = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

    let cells = dows.map((d) => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < startOffset; i++) cells += '<div></div>';

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(y, m, day);
      cellDate.setHours(0, 0, 0, 0);
      const isPast = cellDate < today;
      const isMonday = cellDate.getDay() === DATA.brand.closedDay;
      const isSelected =
        draft.date &&
        draft.date.getFullYear() === y &&
        draft.date.getMonth() === m &&
        draft.date.getDate() === day;
      const disabled = isPast || isMonday;
      cells += `<button type="button" class="cal-day ${isSelected ? 'is-selected' : ''}" data-cal-day="${day}" ${disabled ? 'disabled' : ''} ${isMonday ? 'title="Cerrado los lunes por mantenimiento termal"' : ''}>${day}</button>`;
    }

    const canPrev = y > today.getFullYear() || (y === today.getFullYear() && m > today.getMonth());
    return `
      <div class="cal-box">
        <div class="cal-head">
          <button type="button" class="icon-btn" data-cal-nav="-1" ${!canPrev ? 'disabled style="opacity:0.25"' : ''} aria-label="Mes anterior">‹</button>
          <strong>${MONTH_NAMES[m]} ${y}</strong>
          <button type="button" class="icon-btn" data-cal-nav="1" aria-label="Mes siguiente">›</button>
        </div>
        <div class="cal-grid">${cells}</div>
        <p style="font-size:0.72rem;color:var(--ink-muted);margin-top:0.65rem;">Lunes cerrado por mantenimiento y filtración termal.</p>
      </div>`;
  }

  function render() {
    renderStepper();
    const body = document.getElementById('booking-body');
    const foot = document.getElementById('booking-foot');
    const totalEl = document.getElementById('booking-total');
    const backBtn = document.getElementById('booking-back');
    const nextBtn = document.getElementById('booking-next');
    if (!body) return;

    if (totalEl) totalEl.textContent = formatPrice(getTotal());
    if (foot) foot.hidden = draft.step === 5;
    if (backBtn) backBtn.style.visibility = draft.step > 1 ? 'visible' : 'hidden';

    if (draft.step === 1) {
      const t = getTreatment();
      if (nextBtn) nextBtn.textContent = 'Elegir fecha';
      body.innerHTML = `
        <div class="field-group" style="margin-bottom:1.15rem;">
          <label for="bk-treatment">Tratamiento o ritual</label>
          <select id="bk-treatment" class="select">
            ${DATA.treatments
              .map(
                (item) => `<option value="${item.id}" ${item.id === draft.treatmentId ? 'selected' : ''}>${escapeHTML(item.title)} (${escapeHTML(item.tag)})</option>`
              )
              .join('')}
          </select>
        </div>
        <div class="field-group" style="margin-bottom:1.25rem;">
          <label>Duración</label>
          <div class="amount-chips">
            ${t.variants
              .map(
                (v, i) => `
              <button type="button" class="amount-chip ${i === draft.variantIdx ? 'is-active' : ''}" data-bk-variant="${i}">
                ${v.duration} min · ${formatPrice(v.price)}
              </button>`
              )
              .join('')}
          </div>
        </div>
        <div class="field-group">
          <label>Complementos opcionales</label>
          <div class="addons-grid">
            ${DATA.addons
              .map((a) => {
                const checked = draft.addonIds.includes(a.id);
                return `
              <label class="addon-check ${checked ? 'is-selected' : ''}">
                <input type="checkbox" data-bk-addon="${a.id}" ${checked ? 'checked' : ''}>
                <span class="addon-check__text">
                  <strong>${escapeHTML(a.label)}</strong>
                  <span style="color:var(--ink-muted);font-size:0.74rem;">${escapeHTML(a.extra)}</span>
                  <span class="addon-check__price">+ ${formatPrice(a.price)}</span>
                </span>
              </label>`;
              })
              .join('')}
          </div>
        </div>`;

      document.getElementById('bk-treatment').addEventListener('change', (e) => {
        draft.treatmentId = e.target.value;
        draft.variantIdx = 0;
        render();
      });
      body.querySelectorAll('[data-bk-variant]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draft.variantIdx = Number(btn.getAttribute('data-bk-variant'));
          render();
        });
      });
      body.querySelectorAll('[data-bk-addon]').forEach((chk) => {
        chk.addEventListener('change', () => {
          const id = chk.getAttribute('data-bk-addon');
          if (chk.checked) {
            if (!draft.addonIds.includes(id)) draft.addonIds.push(id);
          } else {
            draft.addonIds = draft.addonIds.filter((x) => x !== id);
          }
          chk.closest('.addon-check').classList.toggle('is-selected', chk.checked);
          if (totalEl) totalEl.textContent = formatPrice(getTotal());
        });
      });
    } else if (draft.step === 2) {
      if (nextBtn) nextBtn.textContent = 'Personalizar ritual';
      const busyIdx = draft.date ? draft.date.getDate() % TIME_SLOTS.length : -1;
      body.innerHTML = `
        <div class="field-group" style="margin-bottom:1.1rem;">
          <label for="bk-therapist">Especialista</label>
          <select id="bk-therapist" class="select">
            <option value="any" ${draft.therapistId === 'any' ? 'selected' : ''}>Sin preferencia (primer disponible)</option>
            ${DATA.therapists
              .map(
                (th) => `<option value="${th.id}" ${draft.therapistId === th.id ? 'selected' : ''}>${escapeHTML(th.name)} — ${escapeHTML(th.role)}</option>`
              )
              .join('')}
          </select>
        </div>
        <div style="margin-bottom:1.1rem;">
          ${buildCalendarHTML()}
        </div>
        <div class="field-group">
          <label>Horario para el ${formatDateES(draft.date)}</label>
          <div class="slots-grid">
            ${TIME_SLOTS.map((slot, i) => {
              const busy = i === busyIdx;
              return `<button type="button" class="slot-btn ${draft.time === slot && !busy ? 'is-selected' : ''}" data-bk-slot="${slot}" ${busy ? 'disabled title="Horario completo"' : ''}>${slot}</button>`;
            }).join('')}
          </div>
        </div>`;

      document.getElementById('bk-therapist').addEventListener('change', (e) => {
        draft.therapistId = e.target.value;
      });
      body.querySelectorAll('[data-cal-nav]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const delta = Number(btn.getAttribute('data-cal-nav'));
          const nd = new Date(draft.calYear, draft.calMonth + delta, 1);
          draft.calYear = nd.getFullYear();
          draft.calMonth = nd.getMonth();
          render();
        });
      });
      body.querySelectorAll('[data-cal-day]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draft.date = new Date(draft.calYear, draft.calMonth, Number(btn.getAttribute('data-cal-day')));
          const newBusy = TIME_SLOTS[draft.date.getDate() % TIME_SLOTS.length];
          if (draft.time === newBusy) draft.time = TIME_SLOTS.find((s) => s !== newBusy);
          render();
        });
      });
      body.querySelectorAll('[data-bk-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draft.time = btn.getAttribute('data-bk-slot');
          body.querySelectorAll('[data-bk-slot]').forEach((b) => b.classList.toggle('is-selected', b === btn));
        });
      });
    } else if (draft.step === 3) {
      if (nextBtn) nextBtn.textContent = 'Revisar y confirmar';
      body.innerHTML = `
        <p style="font-size:0.9rem;color:var(--ink-secondary);margin-bottom:1.25rem;">
          Preparamos tu cabina antes de que llegues. Cuéntanos cómo prefieres vivir tu sesión.
        </p>
        <div class="field-group" style="margin-bottom:1.15rem;">
          <label>Intensidad de presión</label>
          <div class="amount-chips">
            ${['Suave', 'Media', 'Firme'].map((p) => `<button type="button" class="amount-chip ${draft.pressure === p ? 'is-active' : ''}" data-bk-pressure="${p}">${p}</button>`).join('')}
          </div>
        </div>
        <div class="field-row" style="margin-bottom:1.15rem;">
          <div class="field-group">
            <label for="bk-oil">Aceite botánico</label>
            <select id="bk-oil" class="select">
              ${['Ciprés & almendra', 'Lavanda fina & salvia', 'Romero & árnica', 'Sin fragancia (hipoalergénico)'].map((o) => `<option ${draft.oil === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
          <div class="field-group">
            <label for="bk-temp">Temperatura de camilla</label>
            <select id="bk-temp" class="select">
              ${['Neutra (ambiente)', 'Tibia (32 °C)', 'Cálida (36 °C)'].map((tp) => `<option ${draft.bedTemp === tp ? 'selected' : ''}>${tp}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field-group">
          <label for="bk-notes">Zonas de atención o notas de salud (opcional)</label>
          <textarea id="bk-notes" class="textarea" placeholder="Ej. Tensión en cuello derecho, embarazo de 22 semanas, alergias...">${escapeHTML(draft.notes)}</textarea>
        </div>`;

      body.querySelectorAll('[data-bk-pressure]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draft.pressure = btn.getAttribute('data-bk-pressure');
          body.querySelectorAll('[data-bk-pressure]').forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
      document.getElementById('bk-oil').addEventListener('change', (e) => (draft.oil = e.target.value));
      document.getElementById('bk-temp').addEventListener('change', (e) => (draft.bedTemp = e.target.value));
      document.getElementById('bk-notes').addEventListener('input', (e) => (draft.notes = e.target.value));
    } else if (draft.step === 4) {
      if (nextBtn) nextBtn.textContent = 'Confirmar reserva';
      const t = getTreatment();
      const v = getVariant();
      const th = DATA.therapists.find((x) => x.id === draft.therapistId);
      const selectedAddons = draft.addonIds.map((id) => DATA.addons.find((a) => a.id === id)).filter(Boolean);

      body.innerHTML = `
        <div class="summary-box" style="margin-bottom:1.35rem;">
          <div class="summary-row"><span>Ritual</span><strong>${escapeHTML(t.title)} · ${v.duration} min</strong></div>
          <div class="summary-row"><span>Fecha y hora</span><strong>${formatDateES(draft.date)} · ${draft.time} h</strong></div>
          <div class="summary-row"><span>Especialista</span><span>${th ? escapeHTML(th.name) : 'Sin preferencia'}</span></div>
          <div class="summary-row"><span>Preferencias</span><span>Presión ${escapeHTML(draft.pressure)} · ${escapeHTML(draft.oil)}</span></div>
          ${selectedAddons.length ? `<div class="summary-row"><span>Complementos</span><span>${selectedAddons.map((a) => escapeHTML(a.label)).join(', ')}</span></div>` : ''}
          <div class="summary-row"><span>Total estimado (pago en recepción)</span><strong class="summary-total">${formatPrice(getTotal())}</strong></div>
        </div>
        <div class="field-row" style="margin-bottom:0.95rem;">
          <div class="field-group">
            <label for="bk-name">Nombre completo *</label>
            <input id="bk-name" class="input" type="text" required value="${escapeHTML(draft.guestName)}" placeholder="Tu nombre">
          </div>
          <div class="field-group">
            <label for="bk-phone">Teléfono / WhatsApp *</label>
            <input id="bk-phone" class="input" type="tel" required value="${escapeHTML(draft.guestPhone)}" placeholder="+57 316 ...">
          </div>
        </div>
        <div class="field-group">
          <label for="bk-email">Correo electrónico *</label>
          <input id="bk-email" class="input" type="email" required value="${escapeHTML(draft.guestEmail)}" placeholder="nombre@correo.com">
        </div>
        <p style="font-size:0.75rem;color:var(--ink-muted);margin-top:0.8rem;">
          Sin cargo inmediato. Puedes modificar o cancelar sin costo hasta 24 h antes de tu cita.
        </p>`;

      document.getElementById('bk-name').addEventListener('input', (e) => (draft.guestName = e.target.value));
      document.getElementById('bk-phone').addEventListener('input', (e) => (draft.guestPhone = e.target.value));
      document.getElementById('bk-email').addEventListener('input', (e) => (draft.guestEmail = e.target.value));
    } else if (draft.step === 5) {
      const t = getTreatment();
      const v = getVariant();
      const waText = encodeURIComponent(
        `Hola Sóliva, acabo de solicitar la reserva ${draft.refCode} para ${t.title} (${v.duration} min) el ${formatDateES(draft.date)} a las ${draft.time} h. Nombre: ${draft.guestName}.`
      );
      body.innerHTML = `
        <div class="confirmation-box">
          <span class="confirmation-ref">Folio · ${draft.refCode}</span>
          <h3 class="section-heading" style="margin-top:0;">Tu pausa está reservada</h3>
          <p class="section-lead" style="font-size:0.95rem;text-align:center;">
            Gracias, ${escapeHTML(draft.guestName)}. Preparamos tu cabina para <strong>${escapeHTML(t.title)}</strong> el <strong>${formatDateES(draft.date)}</strong> a las <strong>${draft.time} h</strong>.
          </p>
          <div style="font-size:0.83rem;color:var(--ink-muted);">
            Hemos registrado tus preferencias: presión ${escapeHTML(draft.pressure.toLowerCase())}, ${escapeHTML(draft.oil.toLowerCase())} y camilla ${escapeHTML(draft.bedTemp.toLowerCase())}.
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;justify-content:center;margin-top:0.65rem;">
            <button type="button" class="btn btn--primary" id="bk-download-ics">Añadir a calendario (.ics)</button>
            <a class="btn btn--outline" target="_blank" rel="noopener noreferrer" href="https://wa.me/${DATA.brand.whatsapp}?text=${waText}">Confirmar por WhatsApp</a>
          </div>
          <button type="button" class="btn--link" data-close-booking style="margin-top:0.75rem;">Volver al sitio</button>
        </div>`;

      document.getElementById('bk-download-ics').addEventListener('click', downloadICS);
    }
  }

  function downloadICS() {
    const t = getTreatment();
    const v = getVariant();
    const [hh, mm] = draft.time.split(':').map(Number);
    const start = new Date(draft.date.getFullYear(), draft.date.getMonth(), draft.date.getDate(), hh, mm, 0);
    const end = new Date(start.getTime() + v.duration * 60000);
    const pad = (n) => String(n).padStart(2, '0');
    const toICS = (d) =>
      `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SOLIVA Casa Termal//Reserva//CO',
      'BEGIN:VEVENT',
      `UID:${draft.refCode}@solivaspa.co`,
      `DTSTART:${toICS(start)}`,
      `DTEND:${toICS(end)}`,
      `SUMMARY:SÓLIVA — ${t.title}`,
      `LOCATION:${DATA.brand.address}`,
      `DESCRIPTION:Folio ${draft.refCode}. Te sugerimos llegar 20 min antes. Presión: ${draft.pressure}. Aceite: ${draft.oil}.`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `soliva-${draft.refCode.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    window.Soliva.toast('Archivo de calendario descargado.');
  }

  function bindEvents() {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;

    document.querySelectorAll('[data-open-booking]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-open-booking');
        open(tid && tid !== 'default' ? { treatmentId: tid } : {}, btn);
      });
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close-booking]')) {
        close();
      }
    });

    document.getElementById('booking-back').addEventListener('click', () => {
      if (draft.step > 1) {
        draft.step -= 1;
        render();
      }
    });

    document.getElementById('booking-next').addEventListener('click', () => {
      if (draft.step === 4) {
        if (!draft.guestName.trim() || !draft.guestEmail.trim() || !draft.guestPhone.trim()) {
          window.Soliva.toast('Por favor completa nombre, teléfono y correo para confirmar.');
          return;
        }
        draft.refCode = `SLV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        draft.step = 5;
        render();
        return;
      }
      draft.step += 1;
      render();
    });

    document.addEventListener('soliva:currency-change', () => {
      if (modal.classList.contains('is-open')) render();
    });
  }

  window.Soliva.booking = { open, close, bindEvents };
})();
