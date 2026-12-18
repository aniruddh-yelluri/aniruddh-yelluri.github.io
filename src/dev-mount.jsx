import { CASE_STUDIES, SITE_META } from './data/portfolioData';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App, { normalizeRoute } from './App';

export function mountDev(rootEl) {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const route = normalizeRoute(window.location.pathname, baseUrl);
  document.documentElement.dataset.route = route;
  document.title = CASE_STUDIES[route]?.title ?? SITE_META.defaultTitle;
  createRoot(rootEl).render(
    <StrictMode>
      <App route={route} baseUrl={baseUrl} />
    </StrictMode>
  );
}
