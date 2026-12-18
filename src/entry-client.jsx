import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles/codex.css';
import { enhanceCodex } from './enhance';

const rootEl = document.getElementById('root');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis;

function syncScrolling() {
  lenis?.destroy();
  lenis = reducedMotion.matches ? null : new Lenis({ autoRaf: true, anchors: true });
}
syncScrolling();
reducedMotion.addEventListener('change', syncScrolling);

// Let keyboard navigation interrupt an in-flight scroll.
function interruptScroll({ key }) {
  if (lenis?.isScrolling === 'smooth' && ['Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', ' ', 'Tab'].includes(key)) {
    lenis.reset();
  }
}
window.addEventListener('keydown', interruptScroll);
if (import.meta.hot) import.meta.hot.dispose(() => {
  window.removeEventListener('keydown', interruptScroll);
  reducedMotion.removeEventListener('change', syncScrolling);
  lenis?.destroy();
});

if (rootEl && rootEl.firstElementChild) {
  enhanceCodex();
} else if (import.meta.env.DEV && rootEl) {
  import('./dev-mount.jsx').then(({ mountDev }) => mountDev(rootEl));
}
