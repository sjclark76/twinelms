// The small map in the guide's "Getting to the lake" section: The Nest, the alley, Scott's Beach and the Esplanade.
// Leaflet only loads when the map is about to scroll into view.
import { lakeAccess } from '../../data/lake-access';

const el = document.getElementById('lake-map');
const { house, alley, scotts, esplanade } = lakeAccess;

async function start(el: HTMLElement) {
  const alleyLabel = el.dataset.alleyLabel ?? alley.name;
  const { default: L } = await import('leaflet');
  await import('leaflet/dist/leaflet.css');
  await import('../../styles/leaflet-theme.css');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const map = L.map(el, {
    zoomAnimation: !calm, fadeAnimation: !calm, markerZoomAnimation: !calm,
    scrollWheelZoom: false, zoomControl: false, maxZoom: 18, zoomSnap: 0.25,
  });
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  map.attributionControl.setPrefix(false);

  L.polyline(esplanade.road, { className: 'lake-route lake-route-road', weight: 5, interactive: false })
    .bindTooltip(esplanade.name, { permanent: true, direction: 'bottom', offset: [0, 6], className: 'lake-label', opacity: 1 })
    .addTo(map);
  L.polyline(alley.path, { className: 'lake-route lake-route-alley', weight: 6, interactive: false })
    .bindTooltip(alleyLabel, { permanent: true, direction: 'left', offset: [-6, 0], className: 'lake-label', opacity: 1 })
    .addTo(map);

  const pin = (at: [number, number], home: boolean, text: string, direction: 'left' | 'right') => {
    const size = home ? 22 : 18;
    const marker = L.marker(at, {
      interactive: false, keyboard: false, alt: text, zIndexOffset: home ? 1000 : 0,
      icon: L.divIcon({
        className: 'pin-icon',
        html: `<span class="nest-pin${home ? ' nest-pin-home' : ''}" style="width:${size}px;height:${size}px"></span>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, Math.round(size * 1.21)],
      }),
    }).addTo(map);
    marker.bindTooltip(text, { permanent: true, direction, offset: [direction === 'right' ? 12 : -12, -Math.round(size * 0.6)], className: 'lake-label', opacity: 1 });
    return marker;
  };
  pin(house.at, true, house.name, 'right');
  pin(scotts.at, false, scotts.name, 'right');

  const bounds = L.latLngBounds([house.at, scotts.at, ...alley.path, ...esplanade.road]);
  map.fitBounds(bounds, { padding: [28, 28] });
}

if (el) {
  const go = () => start(el);
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        go();
      },
      { rootMargin: '400px' },
    );
    seen.observe(el);
  } else go();
}
