/* services.js */
const SERVICES = [
  {
    id: 'preventive',
    title: 'Προληπτική Συντήρηση',
    subtitle: 'Τακτικοί έλεγχοι & πρόληψη βλαβών',
    desc: 'Η προληπτική συντήρηση διασφαλίζει ότι ο εξοπλισμός σου λειτουργεί αδιάλειπτα, μειώνει τον κίνδυνο απρόσμενων βλαβών και παρατείνει τη διάρκεια ζωής των μηχανημάτων. Εφαρμόζουμε τυποποιημένα πρωτόκολλα ελέγχου και λίπανσης σε τακτά χρονικά διαστήματα.',
    includes: [
      'Τακτικοί έλεγχοι λίπανσης και φθοράς',
      'Θερμογραφία ηλεκτρικών πινάκων',
      'Μέτρηση δονήσεων κινητήρων',
      'Αντικατάσταση φίλτρων και ιμάντων',
      'Λεπτομερής αναφορά κατάστασης εξοπλισμού',
    ],
    responseTime: 'Χρόνος απόκρισης: Εντός 24 ωρών',
    keywords: 'συντήρηση maintenance προληπτική preventive έλεγχος λίπανση φθορά',
  },
  {
    id: 'repair',
    title: 'Επισκευές Εξοπλισμού',
    subtitle: 'Άμεση αποκατάσταση βλαβών',
    desc: 'Διαθέτουμε εξειδικευμένη ομάδα τεχνικών για την άμεση επισκευή βλαβών σε βιομηχανικό εξοπλισμό. Από ηλεκτροκινητήρες και αντλίες έως CNC μηχανές και ρομποτικά συστήματα, καλύπτουμε ένα ευρύ φάσμα βιομηχανικού εξοπλισμού.',
    includes: [
      'Επισκευή ηλεκτροκινητήρων και μετασχηματιστών',
      'Αντικατάσταση ρουλεμάν και μηχανολογικών εξαρτημάτων',
      'Ρύθμιση και βαθμονόμηση μηχανών CNC',
      'Αποκατάσταση ζημιών σε ρομποτικούς βραχίονες',
      'Δοκιμαστική λειτουργία και πιστοποίηση επισκευής',
    ],
    responseTime: 'Χρόνος απόκρισης: Εντός 4 ωρών (Επείγον)',
    keywords: 'επισκευή repair βλάβη damage ηλεκτροκινητήρας motor αντλία pump CNC ρομποτικός',
  },
  {
    id: 'diagnosis',
    title: 'Τεχνική Διάγνωση',
    subtitle: 'Προηγμένη ανάλυση & αξιολόγηση',
    desc: 'Χρησιμοποιούμε εξελιγμένα εργαλεία και μεθόδους ανάλυσης για την ακριβή διάγνωση προβλημάτων. Η τεχνική μας ομάδα αξιοποιεί ανάλυση δονήσεων, θερμογραφία και ηλεκτρολογικές δοκιμές για να εντοπίσει την αιτία της βλάβης.',
    includes: [
      'Ανάλυση δονήσεων με φορητό αναλυτή FFT',
      'Θερμογραφική επιθεώρηση υπερύθρων',
      'Ηλεκτρολογικές δοκιμές μόνωσης (Megger)',
      'Ανάλυση ελαίου λίπανσης και φθοράς',
      'Πλήρης τεχνική έκθεση με συστάσεις',
    ],
    responseTime: 'Χρόνος απόκρισης: Εντός 48 ωρών',
    keywords: 'διάγνωση diagnosis ανάλυση analysis θερμογραφία vibration δονήσεις έλεγχος τεχνική',
  },
];

function normalize(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function renderServices(list) {
  const container = document.getElementById('accordion-list');
  const empty = document.getElementById('empty-state');
  container.innerHTML = '';
  if (list.length === 0) {
    empty.classList.add('visible');
    return;
  }
  empty.classList.remove('visible');
  list.forEach(svc => {
    const item = document.createElement('div');
    item.className = 'accordion-item reveal';
    item.id = `svc-${svc.id}`;
    item.setAttribute('data-service-id', svc.id);
    item.innerHTML = `
      <button class="accordion-trigger" aria-expanded="false" aria-controls="body-${svc.id}" id="trigger-${svc.id}">
        <div class="accordion-trigger-left">
          <div class="accordion-icon">${iconFor(svc.id)}</div>
          <div>
            <div class="accordion-title">${svc.title}</div>
            <div class="accordion-subtitle">${svc.subtitle}</div>
          </div>
        </div>
        <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="accordion-body" id="body-${svc.id}" role="region" aria-labelledby="trigger-${svc.id}">
        <div class="accordion-body-inner">
          <p>${svc.desc}</p>
          <div class="includes-title">Τι περιλαμβάνεται</div>
          <ul class="includes-list">${svc.includes.map(i => `<li>${i}</li>`).join('')}</ul>
          <div class="response-time">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            ${svc.responseTime}
          </div>
          <a href="./request.html?service=${svc.id}" class="btn btn-primary">Αίτημα για αυτή την υπηρεσία</a>
        </div>
      </div>`;
    container.appendChild(item);
    // reveal observer
    const ro = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
    }, { threshold: 0.1 });
    ro.observe(item);
  });
  initAccordions();
}

function iconFor(id) {
  const icons = {
    preventive: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    repair:     `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    diagnosis:  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v3l2 2"/></svg>`,
  };
  return icons[id] || '';
}

function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(btn => {
    btn.addEventListener('click', () => toggleAccordion(btn));
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAccordion(btn); }
    });
  });
}

function toggleAccordion(btn, forceOpen = null) {
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  const open = forceOpen !== null ? forceOpen : !expanded;
  const bodyId = btn.getAttribute('aria-controls');
  const body = document.getElementById(bodyId);
  if (!body) return;
  btn.setAttribute('aria-expanded', String(open));
  if (open) {
    body.style.height = body.scrollHeight + 'px';
    body.addEventListener('transitionend', () => { if (btn.getAttribute('aria-expanded') === 'true') body.style.height = 'auto'; }, { once: true });
  } else {
    body.style.height = body.scrollHeight + 'px';
    requestAnimationFrame(() => { body.style.height = '0'; });
  }
}

function openById(id) {
  const trigger = document.querySelector(`#trigger-${id}`);
  if (trigger && trigger.getAttribute('aria-expanded') !== 'true') {
    toggleAccordion(trigger, true);
    setTimeout(() => trigger.closest('.accordion-item')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }
}

// Search
const searchInput = document.getElementById('service-search');
const clearBtn = document.getElementById('search-clear');

function filterServices(q) {
  const nq = normalize(q);
  const filtered = nq ? SERVICES.filter(s =>
    normalize(s.title).includes(nq) ||
    normalize(s.desc).includes(nq) ||
    normalize(s.keywords).includes(nq) ||
    normalize(s.subtitle).includes(nq)
  ) : SERVICES;
  renderServices(filtered);
  if (nq) {
    clearBtn.classList.add('visible');
  } else {
    clearBtn.classList.remove('visible');
    // Re-open hash
    const hash = location.hash.replace('#svc-', '').replace('#', '');
    if (hash) setTimeout(() => openById(hash), 100);
  }
}

searchInput?.addEventListener('input', e => filterServices(e.target.value));
clearBtn?.addEventListener('click', () => {
  searchInput.value = '';
  filterServices('');
  searchInput.focus();
});

// Init
renderServices(SERVICES);

// Deep-link: ?service= or #svc-
(function handleHash() {
  const params = new URLSearchParams(location.search);
  const svcParam = params.get('service');
  const hash = location.hash.replace('#svc-', '').replace('#', '');
  const target = svcParam || hash;
  if (target) {
    setTimeout(() => openById(target), 200);
  }
})();
