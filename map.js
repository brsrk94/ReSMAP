// ResMAP — Leaflet treasure-map with wax-seal markers
(function () {
  const papers = window.RESMAP_PAPERS || [];
  const countries = window.RESMAP_COUNTRIES || {};
  const counts = {};
  papers.forEach(p => { counts[p.country] = (counts[p.country] || 0) + 1; });

  // tile layer: OSM standard (cc by SA), heavily filtered to look antique via CSS
  const map = L.map('map', {
    zoomControl: true,
    attributionControl: true,
    minZoom: 2,
    maxZoom: 6,
    worldCopyJump: false,
    maxBounds: [[-85, -200], [85, 200]],
    maxBoundsViscosity: 0.6,
    zoomSnap: 0.25,
    wheelDebounceTime: 30,
    wheelPxPerZoomLevel: 120,
    inertia: true,
    fadeAnimation: false,
  }).setView([24, 12], 2.25);

  // Esri NatGeo: already styled like a vintage expedition map; perfect base for sepia treatment.
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &middot; National Geographic',
    crossOrigin: true,
    noWrap: true,
    maxZoom: 6,
  }).addTo(map);

  // Markers
  const maxCount = Math.max(1, ...Object.values(counts));

  function sizeClass(count) {
    const t = count / maxCount;
    if (t > 0.66) return 'size-lg';
    if (t > 0.33) return 'size-md';
    return 'size-sm';
  }

  const markersByIso = {};
  const markerLayer = L.layerGroup().addTo(map);

  Object.entries(countries).forEach(([iso, c]) => {
    const count = counts[iso] || 0;
    if (count === 0) return;

    const html = `
      <div class="seal-marker ${sizeClass(count)}" data-iso="${iso}" tabindex="0" role="button" aria-label="${c.name}: ${count} papers">
        <svg class="x-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
          <line x1="5" y1="5" x2="19" y2="19"/>
          <line x1="19" y1="5" x2="5" y2="19"/>
        </svg>
        <div class="seal">${count}</div>
        <div class="label">${c.name}</div>
      </div>
    `;
    const icon = L.divIcon({
      html,
      className: 'seal-icon',
      iconSize: [56, 56],
      iconAnchor: [28, 28],
    });
    const m = L.marker([c.lat, c.lng], { icon, riseOnHover: true, keyboard: true })
      .addTo(markerLayer);

    m.on('click', (e) => {
      L.DomEvent.stopPropagation(e);
      if (window.__resmapSelectCountry) window.__resmapSelectCountry(iso, { fromMap: true });
    });
    markersByIso[iso] = m;
  });

  // click on empty map area clears selection
  map.on('click', () => {
    if (window.__resmapClearCountry) window.__resmapClearCountry({ fromMap: true });
  });

  // public: highlight a country (called by side panel)
  window.__resmapHighlight = function (iso) {
    // toggle active class on all markers
    document.querySelectorAll('.seal-marker').forEach(el => el.classList.remove('active'));
    if (iso && markersByIso[iso]) {
      // mark active
      const el = markersByIso[iso].getElement();
      if (el) {
        const inner = el.querySelector('.seal-marker');
        if (inner) inner.classList.add('active');
      }
      // pan/zoom to it
      const c = countries[iso];
      const targetZoom = Math.max(map.getZoom(), 3.5);
      map.flyTo([c.lat, c.lng], targetZoom, { duration: 0.9, easeLinearity: 0.25 });
    }
  };

  // fix map sizing on grid resize
  function fitNow() { setTimeout(() => map.invalidateSize(true), 50); }
  window.addEventListener('resize', fitNow);
  fitNow();

  // Decorative: draw a dashed treasure-route polyline connecting some hot spots
  // for atmosphere only.
  const routePoints = [
    [39.8, -98.6],  // US
    [54.0, -2.0],   // GB
    [51.2, 10.4],   // DE
    [31.5, 34.9],   // IL
    [22.0, 79.0],   // IN
    [1.35, 103.8],  // SG
    [35.8, 104.2],  // CN
    [36.0, 127.8],  // KR
    [36.2, 138.3],  // JP
  ];
  const route = L.polyline(routePoints, {
    color: '#6b2018',
    weight: 2,
    opacity: 0.55,
    dashArray: '2 8',
    lineCap: 'round',
    lineJoin: 'round',
    interactive: false,
  }).addTo(map);

  // expose
  window.__resmap = { map, markersByIso, counts, countries };
})();
