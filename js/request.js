/* ============================================================
   industra. — request.js  (support request form)
   Nothing is stored or sent — demo only.
   ============================================================ */
(function () {
  'use strict';

  const SERVICE_LABELS = {
    preventive: 'Προληπτική Συντήρηση',
    repair: 'Επισκευές Εξοπλισμού',
    diagnosis: 'Τεχνική Διάγνωση',
  };
  const POINT_LABELS = {
    athens: 'Σημείο Αθήνας',
    piraeus: 'Σημείο Πειραιά',
  };

  const form = document.getElementById('request-form');
  const confirmation = document.getElementById('confirmation');
  const announcer = document.getElementById('form-announcer');
  const chipsWrap = document.getElementById('context-chips');
  const submitBtn = document.getElementById('submit-btn');
  const charCount = document.getElementById('char-count');
  if (!form) return;

  const ERROR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>';

  // ── Context chips from URL params ─────────────────────────
  const params = new URLSearchParams(location.search);
  const context = {};
  const svc = params.get('service');
  const pt = params.get('point');
  if (svc && SERVICE_LABELS[svc]) context.service = { label: 'Υπηρεσία', value: SERVICE_LABELS[svc] };
  if (pt && POINT_LABELS[pt]) context.point = { label: 'Σημείο', value: POINT_LABELS[pt] };

  function renderChips() {
    if (!chipsWrap) return;
    chipsWrap.innerHTML = '';
    Object.entries(context).forEach(([key, item]) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.innerHTML = `<span>${item.label}: <strong>${item.value}</strong></span>`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'chip-remove';
      rm.setAttribute('aria-label', `Αφαίρεση: ${item.value}`);
      rm.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
      rm.addEventListener('click', () => {
        delete context[key];
        renderChips();
        announce(`Αφαιρέθηκε: ${item.value}`);
      });
      chip.appendChild(rm);
      chipsWrap.appendChild(chip);
    });
    chipsWrap.hidden = Object.keys(context).length === 0;
  }
  renderChips();

  // ── Validation rules ──────────────────────────────────────
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const fields = {
    'equip-type': el => el.value ? '' : 'Επίλεξε τύπο εξοπλισμού.',
    'problem-desc': el => {
      const v = el.value.trim();
      if (!v) return 'Περίγραψε το πρόβλημα.';
      if (v.length < 10) return `Η περιγραφή πρέπει να έχει τουλάχιστον 10 χαρακτήρες (τώρα: ${v.length}).`;
      return '';
    },
    'full-name': el => {
      const v = el.value.trim();
      if (!v) return 'Συμπλήρωσε το ονοματεπώνυμό σου.';
      if (v.length < 3) return 'Το ονοματεπώνυμο πρέπει να έχει τουλάχιστον 3 χαρακτήρες.';
      return '';
    },
    'email': el => {
      const v = el.value.trim();
      if (!v) return 'Συμπλήρωσε το email σου.';
      if (!EMAIL_RE.test(v)) return 'Μη έγκυρη μορφή email (π.χ. onoma@etaireia.gr).';
      return '';
    },
    'phone': el => {
      const v = el.value.replace(/\s+/g, '');
      if (!v) return '';
      if (!/^(\+30)?\d{10}$/.test(v)) return 'Το τηλέφωνο πρέπει να έχει 10 ψηφία (προαιρετικά με +30).';
      return '';
    },
  };

  function getPriority() {
    const c = form.querySelector('input[name="priority"]:checked');
    return c ? c.value : '';
  }

  function errorEl(id) { return document.getElementById(`${id}-error`); }

  function setError(id, msg) {
    const input = document.getElementById(id);
    const err = errorEl(id);
    if (!err) return;
    if (msg) {
      err.innerHTML = `${ERROR_ICON}<span>${msg}</span>`;
      err.classList.add('visible');
      if (input) input.setAttribute('aria-invalid', 'true');
    } else {
      err.innerHTML = '';
      err.classList.remove('visible');
      if (input) input.removeAttribute('aria-invalid');
    }
  }

  function validateField(id) {
    const el = document.getElementById(id);
    const msg = fields[id](el);
    setError(id, msg);
    return !msg;
  }

  function validatePriority() {
    const ok = !!getPriority();
    const group = document.getElementById('priority');
    const err = errorEl('priority');
    if (ok) {
      err.innerHTML = ''; err.classList.remove('visible');
      group && group.removeAttribute('aria-invalid');
    } else {
      err.innerHTML = `${ERROR_ICON}<span>Επίλεξε προτεραιότητα.</span>`;
      err.classList.add('visible');
      group && group.setAttribute('aria-invalid', 'true');
    }
    return ok;
  }

  Object.keys(fields).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => validateField(id));
    // Clear error live once user fixes the value
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') validateField(id);
    });
    el.addEventListener('change', () => {
      if (el.tagName === 'SELECT') validateField(id);
    });
  });
  form.querySelectorAll('input[name="priority"]').forEach(r =>
    r.addEventListener('change', validatePriority));

  // ── Char counter ──────────────────────────────────────────
  const desc = document.getElementById('problem-desc');
  const MAX = parseInt(desc.getAttribute('maxlength') || '1000', 10);
  function updateCounter() {
    const n = desc.value.trim().length;
    charCount.textContent = `${desc.value.length} / ${MAX}`;
    charCount.classList.toggle('ok', n >= 10);
    charCount.classList.toggle('warn', n > 0 && n < 10);
  }
  desc.addEventListener('input', updateCounter);
  updateCounter();

  function announce(msg) {
    if (!announcer) return;
    announcer.textContent = '';
    setTimeout(() => { announcer.textContent = msg; }, 50);
  }

  // ── Stepper ───────────────────────────────────────────────
  function setStep(n) {
    document.querySelectorAll('.stepper-step').forEach((s, i) => {
      const idx = i + 1;
      s.classList.toggle('done', idx < n);
      s.classList.toggle('active', idx === n);
      if (idx === n) s.setAttribute('aria-current', 'step');
      else s.removeAttribute('aria-current');
    });
  }

  // ── Submit ────────────────────────────────────────────────
  form.addEventListener('submit', e => {
    e.preventDefault();
    const order = ['equip-type', 'problem-desc', 'priority', 'full-name', 'email', 'phone'];
    const invalid = [];
    order.forEach(id => {
      const ok = id === 'priority' ? validatePriority() : validateField(id);
      if (!ok) invalid.push(id);
    });
    if (invalid.length) {
      announce(`Η φόρμα έχει ${invalid.length} ${invalid.length === 1 ? 'σφάλμα' : 'σφάλματα'}. Διόρθωσε τα επισημασμένα πεδία.`);
      const first = invalid[0] === 'priority'
        ? form.querySelector('input[name="priority"]')
        : document.getElementById(invalid[0]);
      first && first.focus();
      return;
    }

    submitBtn.classList.add('btn-loading');
    submitBtn.setAttribute('aria-disabled', 'true');
    submitBtn.disabled = true;
    announce('Υποβολή σε εξέλιξη…');

    setTimeout(() => {
      submitBtn.classList.remove('btn-loading');
      submitBtn.removeAttribute('aria-disabled');
      submitBtn.disabled = false;
      showConfirmation();
    }, 800);
  });

  function refCode() {
    const n = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    return `IND-${new Date().getFullYear()}-${n}`;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function showConfirmation() {
    const equip = document.getElementById('equip-type');
    const code = refCode();
    const rows = [];
    if (context.service) rows.push(['Υπηρεσία', context.service.value]);
    if (context.point) rows.push(['Σημείο', context.point.value]);
    rows.push(['Εξοπλισμός', equip.options[equip.selectedIndex].text]);
    rows.push(['Προτεραιότητα', getPriority()]);
    rows.push(['Ονοματεπώνυμο', document.getElementById('full-name').value.trim()]);
    rows.push(['Email', document.getElementById('email').value.trim()]);
    const phone = document.getElementById('phone').value.trim();
    if (phone) rows.push(['Τηλέφωνο', phone]);
    const d = desc.value.trim();
    rows.push(['Περιγραφή', d.length > 120 ? d.slice(0, 120) + '…' : d]);

    confirmation.innerHTML = `
      <div class="confirmation-check" aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7" style="stroke-dasharray:24;stroke-dashoffset:24;animation:drawCheck .5s .25s ease-out forwards"/>
        </svg>
      </div>
      <h2 id="confirm-title" tabindex="-1">Το αίτημά σου καταχωρήθηκε</h2>
      <p class="text-muted mt-2">Δοκιμαστική λειτουργία — κανένα στοιχείο δεν αποθηκεύτηκε ή στάλθηκε.</p>
      <div class="ref-code" aria-label="Κωδικός αναφοράς">${code}</div>
      <dl class="summary-card">
        ${rows.map(([k, v]) => `<div class="summary-row"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
      <div class="confirmation-actions">
        <button type="button" class="btn btn-primary" id="new-request">Νέο αίτημα</button>
        <a href="./index.html" class="btn btn-secondary">Επιστροφή στην αρχική</a>
      </div>`;

    form.hidden = true;
    if (chipsWrap) chipsWrap.hidden = true;
    confirmation.classList.add('visible');
    setStep(4);
    announce(`Το αίτημα καταχωρήθηκε με κωδικό ${code}.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const title = document.getElementById('confirm-title');
    title && title.focus({ preventScroll: true });

    document.getElementById('new-request').addEventListener('click', resetAll);
  }

  function resetAll() {
    form.reset();
    Object.keys(fields).forEach(id => setError(id, ''));
    validatePriorityClear();
    updateCounter();
    confirmation.classList.remove('visible');
    confirmation.innerHTML = '';
    form.hidden = false;
    renderChips();
    setStep(3);
    document.getElementById('equip-type').focus();
    announce('Νέο κενό αίτημα.');
  }

  function validatePriorityClear() {
    const err = errorEl('priority');
    err.innerHTML = ''; err.classList.remove('visible');
    const g = document.getElementById('priority');
    g && g.removeAttribute('aria-invalid');
  }

  // Inject check-draw keyframes once (animation only, no layout styles)
  const kf = document.createElement('style');
  kf.textContent = '@keyframes drawCheck{to{stroke-dashoffset:0}}@media (prefers-reduced-motion:reduce){.confirmation-check path{animation:none!important;stroke-dashoffset:0!important}}';
  document.head.appendChild(kf);

  setStep(3);
})();
