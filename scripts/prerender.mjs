import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const baseUrl = process.env.BASE_PATH || '/';
const siteUrl = process.env.SITE_URL || 'https://aniruddh-yelluri.github.io';

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render } = await import(ssrEntryUrl);

const routes = [
  { route: '/', outFile: 'index.html', inSitemap: true },
  { route: '/work/tracefault/', outFile: 'work/tracefault/index.html', inSitemap: true },
  { route: '/work/helios/', outFile: 'work/helios/index.html', inSitemap: true },
  { route: '/work/vectorforge/', outFile: 'work/vectorforge/index.html', inSitemap: true },
  { route: '/work/tennis/', outFile: 'work/tennis/index.html', inSitemap: true },
  { route: '/404.html', outFile: '404.html', inSitemap: false },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function prefixBase(p) {
  const b = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const clean = p.startsWith('/') ? p.slice(1) : p;
  return `${b}${clean}`;
}

for (const item of routes) {
  const { html, meta } = render(item.route, baseUrl);
  let page = template;

  page = page.replace('<html lang="en" data-route="/">', `<html lang="en" data-route="${item.route}">`);
  page = page.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  page = page.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  page = page.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  page = page.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  page = page.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  page = page.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );

  let headExtras = '';
  if (siteUrl && item.inSitemap) {
    const cleanOrigin = siteUrl.replace(/\/$/, '');
    const canon = `${cleanOrigin}${prefixBase(item.route)}`;
    headExtras += `<link rel="canonical" href="${escapeHtml(canon)}" />\n    `;
  }
  if (item.route === '/') {
    headExtras += `<link rel="preload" as="image" type="image/webp" href="${prefixBase(
      'profile-dp.webp'
    )}" />`;
  }

  page = page.replace('<!--canonical-slot-->', headExtras);
  page = page.replace('<!--app-html-->', html);

  const outPath = path.join(distDir, item.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, page);
}


const sitemapOrigin = siteUrl.replace(/\/$/, '');
const sitemapUrls = routes
  .filter((r) => r.inSitemap)
  .map((r) => `  <url><loc>${sitemapOrigin}${prefixBase(r.route)}</loc></url>`)
  .join('\n');

fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('Prerendered routes:', routes.map((r) => r.outFile).join(', '));
