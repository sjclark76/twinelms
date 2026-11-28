// The small visitor map on the home page. Leaflet only loads when the map is about to scroll into view,
// so the rest of the home page stays light.
import type { MapViewConfig } from './text';

const el = document.getElementById('home-map');
const configEl = document.getElementById('home-map-config');
if (el && configEl) {
  const config: MapViewConfig = JSON.parse(configEl.textContent!);
  const start = () => import('./visitor-map').then(({ createVisitorMap }) => createVisitorMap(el, config, { preview: true }));
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        start();
      },
      { rootMargin: '400px' },
    );
    seen.observe(el);
  } else start();
}
