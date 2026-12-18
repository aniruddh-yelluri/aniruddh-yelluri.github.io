import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve('dist');
const requiredFiles = [
  'index.html',
  'work/tracefault/index.html',
  'work/helios/index.html',
  'work/vectorforge/index.html',
  'work/tennis/index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'favicon.png',
  'github-profile.webp',
  'Aniruddh_Yelluri_Resume.pdf',
  'profile-dp.webp',
  'projects/tennis-dashboard.webp',
  'projects/tennis-pose.webp',
  'projects/i2c-hub-art.webp',
  'projects/oss-art.webp',
  'projects/caterpillar-crater.jpg',
  'projects/robocon-bot.jpeg',
  'og-preview.png',
];

for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  assert.ok(fs.existsSync(full), `Missing build output: ${rel}`);
}

const titles = new Set();
const htmlRoutes = [
  'index.html',
  'work/tracefault/index.html',
  'work/helios/index.html',
  'work/vectorforge/index.html',
  'work/tennis/index.html',
  '404.html',
];

for (const rel of htmlRoutes) {
  const html = fs.readFileSync(path.join(distDir, rel), 'utf8');
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  assert.equal(h1Matches.length, 1, `${rel} must have exactly one <h1>, found ${h1Matches.length}`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  assert.ok(titleMatch, `${rel} missing <title>`);
  assert.ok(!titles.has(titleMatch[1]), `Duplicate <title> on ${rel}: ${titleMatch[1]}`);
  titles.add(titleMatch[1]);

  assert.ok(html.includes('<meta name="description"'), `${rel} missing meta description`);
  assert.ok(!html.includes('Private Source Map'), `Private notes leaked into ${rel}`);
  assert.ok(!html.includes('SOURCE_MAP'), `Private reference leaked into ${rel}`);
  assert.ok(!html.includes('<!--app-html-->'), `Unrendered placeholder in ${rel}`);
  assert.ok(!html.includes('\u2014') && !html.includes('\u2013'), `Long dash found in ${rel}`);
  assert.ok(!/\bCV\b/.test(html), `Legacy CV label found in ${rel}`);

  const refs = [...html.matchAll(/\b(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (ref === '/') continue;
    let target = path.join(distDir, ref.slice(1));
    if (ref.endsWith('/')) target = path.join(target, 'index.html');
    assert.ok(fs.existsSync(target), `Broken local asset/route in ${rel}: ${ref}`);
  }
}

const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
for (const expected of ['Aniruddh Yelluri', 'TraceFault', 'Helios', 'VectorForge', 'Tennis Analysis', 'RecoveryLab', 'REQUEST_TIMEOUT', 'yelluriani@gmail.com']) {
  assert.ok(homeHtml.includes(expected), `Homepage missing SSR text: ${expected}`);
}
for (const slug of ['tracefault', 'helios', 'vectorforge', 'tennis']) {
  const route = '/work/' + slug + '/';
  assert.ok(homeHtml.includes('href="' + route + '"'), 'Missing case study link ' + route);
  const page = fs.readFileSync(path.join(distDir, route, 'index.html'), 'utf8');
  assert.ok(page.includes('class="study-figure'), 'Missing case study visual ' + route);
}
const tennisPage = fs.readFileSync(path.join(distDir, 'work/tennis/index.html'), 'utf8');
for (const topic of ['shot', 'rally', 'game', 'set point', 'scoreboard']) {
  assert.ok(tennisPage.toLowerCase().includes(topic), 'Tennis case study missing ' + topic);
}
assert.ok(!homeHtml.includes('chapter-rail'), 'Side rail should be removed');

const assetFiles = fs.readdirSync(path.join(distDir, 'assets')).filter((f) => f.endsWith('.js'));
let totalJsGzip = 0;
for (const f of assetFiles) {
  const buf = fs.readFileSync(path.join(distDir, 'assets', f));
  totalJsGzip += zlib.gzipSync(buf).length;
}
assert.ok(totalJsGzip < 75 * 1024, `Initial JS gzipped (${totalJsGzip} B) exceeds 75 KB target`);
assert.ok(!fs.existsSync(path.join(distDir, 'SOURCE_MAP.md')), 'SOURCE_MAP.md must not be in dist/');

console.log(`All build & content assertions passed. Initial JS gzipped: ${totalJsGzip} B across ${assetFiles.length} file(s).`);
