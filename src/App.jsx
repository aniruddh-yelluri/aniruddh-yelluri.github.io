import { CASE_STUDIES } from './data/portfolioData';
import CaseStudyPage from './components/CaseStudyPage';
import HomePage from './components/HomePage';
import NotFoundPage from './components/NotFoundPage';
import { SiteFooter, SiteHeader } from './components/SiteChrome';

export function normalizeRoute(pathname, baseUrl = '/') {
  let path = pathname || '/';
  if (baseUrl !== '/' && path.startsWith(baseUrl)) {
    path = '/' + path.slice(baseUrl.length);
  }
  if (!path.startsWith('/')) path = '/' + path;
  if (path === '/index.html') return '/';
  if (path !== '/' && !path.endsWith('/') && !path.endsWith('.html')) {
    path = `${path}/`;
  }
  return path;
}

export default function App({ route = '/', baseUrl = '/' }) {
  const cleanRoute = normalizeRoute(route, baseUrl);
  const isHome = cleanRoute === '/';
  const isCaseStudy = Boolean(CASE_STUDIES[cleanRoute]);

  return (
    <div className="page-shell">
      <a href="#top" className="skip-link">
        Skip to content
      </a>

      <SiteHeader baseUrl={baseUrl} isHome={isHome} />

      {isHome && <HomePage baseUrl={baseUrl} />}
      {isCaseStudy && <CaseStudyPage route={cleanRoute} baseUrl={baseUrl} />}
      {!isHome && !isCaseStudy && <NotFoundPage baseUrl={baseUrl} />}

      <SiteFooter baseUrl={baseUrl} />
    </div>
  );
}
