import { siteConfig } from './config.js';
import { trips } from './trips.mjs';

export function renderSitemap(lastmod = new Date().toISOString().slice(0, 10)) {
  const routes = [
    { path: '/', priority: '1.0' },
    { path: '/viajes-en-grupo', priority: '0.9' },
    { path: '/amazonas-a-tu-medida', priority: '0.9' },
    ...trips.map((trip) => ({ path: `/${trip.slug}`, priority: '0.9' })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((entry) => `  <url>\n    <loc>${siteConfig.url}${entry.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${entry.priority}</priority>\n  </url>`).join('\n')}\n</urlset>\n`;
}
