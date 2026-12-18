import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { CASE_STUDIES, SITE_META } from './data/portfolioData';

export function getRouteMeta(route) {
  if (route === '/') {
    return {
      title: SITE_META.defaultTitle,
      description: SITE_META.defaultDescription,
    };
  }
  if (CASE_STUDIES[route]) {
    return {
      title: CASE_STUDIES[route].title,
      description: CASE_STUDIES[route].description,
    };
  }
  return {
    title: 'Page not found - Aniruddh Yelluri',
    description: SITE_META.defaultDescription,
  };
}

export function render(route, baseUrl = '/') {
  const html = renderToStaticMarkup(<App route={route} baseUrl={baseUrl} />);
  return { html, meta: getRouteMeta(route) };
}
