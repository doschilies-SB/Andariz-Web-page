import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { siteConfig, visualAssets } from '../src/config.js';
import { trips } from '../src/trips.mjs';
import { renderTrip } from '../src/trip-template.mjs';
import { renderSitemap } from '../src/sitemap.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const staticPages = ['index.html', 'viajes-en-grupo.html', 'amazonas-a-tu-medida.html'];
const routePaths = new Set(['/', '/viajes-en-grupo', '/amazonas-a-tu-medida', ...trips.map((trip) => `/${trip.slug}`)]);
const css = [
  await readFile(path.join(root, 'src/styles.css'), 'utf8'),
  await readFile(path.join(root, 'src/group-travel.css'), 'utf8'),
  await readFile(path.join(root, 'src/trip-detail.css'), 'utf8'),
  await readFile(path.join(root, 'src/amazonas-medida.css'), 'utf8'),
].join('\n');
const errors = [];
const resources = new Set([
  '/assets/brand/whatsapp-float.png',
  '/assets/photos/emi-portrait-800.webp',
  ...Object.values(visualAssets).filter(Boolean),
  ...trips.flatMap((trip) => Object.values(trip.photos).map((photo) => photo.src).filter(Boolean).map((src) => (src.startsWith('/') ? src : `/${src}`))),
  ...[...css.matchAll(/url\(['"]?(\/[^'"\)]+)['"]?\)/g)].map((m) => m[1]),
]);

const pageEntries = [
  ...(await Promise.all(staticPages.map(async (name) => ({ name, html: await readFile(path.join(root, name), 'utf8') })))),
  ...trips.map((trip) => ({ name: `${trip.slug}.html`, html: renderTrip(trip) })),
];

for (const { name: page, html } of pageEntries) {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) errors.push(`Hay IDs duplicados en ${page}.`);
  for (const m of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    if (routePaths.has(m[1])) continue;
    resources.add(m[1]);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) resources.add(part.trim().split(' ')[0]);
  }
  for (const match of html.matchAll(/data-dialog="([^"]+)"/g)) {
    if (!ids.includes(match[1])) errors.push(`Falta el diálogo ${match[1]} en ${page}`);
  }
  for (const match of html.matchAll(/<img\b([^>]+)>/g)) {
    if (!/\balt=/.test(match[1])) errors.push(`Imagen sin texto alternativo en ${page}.`);
    if (!/\bwidth=/.test(match[1]) || !/\bheight=/.test(match[1])) errors.push(`Imagen sin dimensiones en ${page}.`);
  }
  if (/Thakhi|lorem ipsum|\bTODO:\s|example\.com/i.test(html)) errors.push(`Hay contenido provisional en ${page}.`);
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) errors.push(`Bloqueo SEO noindex detectado en ${page}.`);
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonical || !canonical[1].startsWith(`${siteConfig.url}/`)) errors.push(`Falta o es inválida la URL canónica en ${page}.`);
  const ogImg = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  if (!ogImg || !ogImg[1].startsWith(`${siteConfig.url}/`)) errors.push(`og:image debe ser URL absoluta de ${siteConfig.url} en ${page}.`);
  const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (!jsonLdMatches.length) errors.push(`Falta JSON-LD en ${page}.`);
  for (const jm of jsonLdMatches) {
    try { JSON.parse(jm[1]); } catch { errors.push(`JSON-LD inválido en ${page}.`); }
  }
}
const sitemapXml = renderSitemap();
if (!sitemapXml.includes('<urlset')) errors.push('Falta sitemap.xml válido.');
for (const route of routePaths) {
  const expectedLoc = `<loc>${siteConfig.url}${route}</loc>`;
  if (!sitemapXml.includes(expectedLoc)) errors.push(`Falta ${expectedLoc} en sitemap.xml.`);
}
const robotsTxt = await readFile(path.join(root, 'robots.txt'), 'utf8').catch(() => '');
if (!robotsTxt.includes(`Sitemap: ${siteConfig.url}/sitemap.xml`)) errors.push('Falta declaración Sitemap en robots.txt.');
const llmsTxt = await readFile(path.join(root, 'llms.txt'), 'utf8').catch(() => '');
if (!llmsTxt.includes(siteConfig.url)) errors.push('Falta llms.txt válido.');
for (const resource of resources) {
  try { if (!(await stat(path.join(root, resource))).isFile()) throw new Error(); }
  catch { errors.push(`Falta el recurso ${resource}`); }
}
for (const file of ['src/main.js','src/whatsapp-widget.js','src/group-travel.js','src/trip-detail.js','src/testimonios.js','src/config.js','src/trips.mjs','src/trip-template.mjs','src/sitemap.mjs','scripts/build.mjs','scripts/serve.mjs']) {
  try { execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio:'pipe' }); }
  catch { errors.push(`Error de sintaxis en ${file}`); }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${pageEntries.length} páginas, ${resources.size} recursos locales, diálogos, imágenes y sintaxis JavaScript.`);
