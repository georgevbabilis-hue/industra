/* ============================================================
   industra. — map.js  (Leaflet, local vendor build)
   ============================================================ */
(function () {
  'use strict';
  if (typeof L === 'undefined') {
    const b = document.getElementById('map-error-banner');
    if (b) { b.classList.add('visible'); }
    return;
  }

  const POINTS = [
    {
      id: 'athens',
      name: 'Σημείο Αθήνας',
      address: 'Λεωφ. Κηφισού, Αθήνα',
      hours: 'Δευ–Παρ 08:00–18:00',
      latlng: [37.9924, 23.6839],
    },
    {
      id: 'piraeus',
      name: 'Σημείο Πειραιά',
      address: 'Βιομηχανική Ζώνη, Πειραιάς',
      hours: 'Δευ–Σαβ 07:00–19:00',
      latlng: [37.9663, 23.6894],
    },
  ];

  const mapEl = document.getElementById('map');
  const banner = document.getElementById('map-error-banner');

  const map = L.map(mapEl, {
    scrollWheelZoom: false,
    keyboard: true,
    zoomControl: true,
  });

  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  // Tile error handling
  let tileErrors = 0;
  tiles.on('tileerror', () => {
    tileErrors++;
    if (tileErrors > 5) {
      banner && banner.classList.add('visible');
      mapEl.classList.add('tile-error-bg');
    }
  });

  // Enable scroll zoom only after explicit interaction
  const enableWheel = () => map.scrollWheelZoom.enable();
  map.on('click focus', enableWheel);
  mapEl.addEventListener('focus', enableWheel);
  map.on('mouseout', () => map.scrollWheelZoom.disable());

  const pinSvg = `<svg width="34" height="44" viewBox="0 0 34 44" aria-hidden="true">
    <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D6A0"/><stop offset="1" stop-color="#C9A24B"/></linearGradient></defs>
    <ellipse cx="17" cy="42" rx="7" ry="2" fill="rgba(0,0,0,0.25)"/>
    <path d="M17 1C8.2 1 1 8 1 16.6 1 28 17 42 17 42s16-14 16-25.4C33 8 25.8 1 17 1z" fill="url(#pg)" stroke="#8A6B22" stroke-width="1.2"/>
    <circle cx="17" cy="16.5" r="6" fill="#0B0F17"/><circle cx="17" cy="16.5" r="2.4" fill="#C9A24B"/>
  </svg>`;

  const icon = L.divIcon({
    className: 'gold-marker',
    html: pinSvg,
    iconSize: [44, 44],
    iconAnchor: [22, 42],
    popupAnchor: [0, -38],
  });

  const markers = {};
  const cards = {};

  function popupHtml(p) {
    return `<div class="popup-inner">
      <h3>${p.name}</h3>
      <p>${p.address}</p>
      <p>${p.hours}</p>
      <a class="btn btn-primary" href="./request.html?point=${p.id}">Αίτημα από αυτό το σημείο</a>
    </div>`;
  }

  function highlight(id) {
    Object.entries(cards).forEach(([k, c]) => {
      c.classList.toggle('active', k === id);
      c.setAttribute('aria-pressed', String(k === id));
    });
  }

  POINTS.forEach(p => {
    const m = L.marker(p.latlng, { icon, title: p.name, alt: p.name, keyboard: true })
      .addTo(map)
      .bindPopup(popupHtml(p), { closeButton: true, maxWidth: 300 });
    m.on('click popupopen', () => highlight(p.id));
    markers[p.id] = m;

    const card = document.getElementById(`card-${p.id}`);
    if (card) {
      cards[p.id] = card;
      card.addEventListener('click', () => {
        map.flyTo(p.latlng, 15, { duration: 0.6 });
        setTimeout(() => m.openPopup(), 650);
        highlight(p.id);
        if (window.matchMedia('(max-width: 1023px)').matches) {
          mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  });

  map.on('popupclose', () => highlight(null));

  const bounds = L.latLngBounds(POINTS.map(p => p.latlng));
  map.fitBounds(bounds, { padding: [60, 60], maxZoom: 14 });

  // Make sure size is right after layout settles
  window.addEventListener('load', () => map.invalidateSize());
  window.addEventListener('resize', () => map.invalidateSize());
})();
