import './styles/codex.css';
import { enhanceCodex } from './enhance';

const rootEl = document.getElementById('root');

if (rootEl && rootEl.firstElementChild) {
  enhanceCodex();
} else if (import.meta.env.DEV && rootEl) {
  import('./dev-mount.jsx').then(({ mountDev }) => mountDev(rootEl));
}
