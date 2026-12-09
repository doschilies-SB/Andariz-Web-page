import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { trips } from '../src/trips.mjs';
import { renderTrip } from '../src/trip-template.mjs';
import { renderSitemap } from '../src/sitemap.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'viajes-en-grupo.html', 'amazonas-a-tu-medida.html', '404.html', 'robots.txt', 'llms.txt']) {
  await cp(path.join(root, file), path.join(output, file));
}
// Exclude unused mockup reference images from the production bundle.
const referenceDir = path.join(root, 'assets', 'reference');
await cp(path.join(root, 'assets'), path.join(output, 'assets'), {
  recursive: true,
  filter: (src) => src !== referenceDir && !src.startsWith(`${referenceDir}${path.sep}`),
});
await mkdir(path.join(output, 'src'), { recursive: true });
for (const file of ['styles.css', 'group-travel.css', 'trip-detail.css', 'amazonas-medida.css', 'main.js', 'whatsapp-widget.js', 'group-travel.js', 'trip-detail.js', 'testimonios.js', 'config.js']) {
  await cp(path.join(root, 'src', file), path.join(output, 'src', file));
}
for (const trip of trips) {
  await writeFile(path.join(output, `${trip.slug}.html`), renderTrip(trip));
}
await writeFile(path.join(output, 'sitemap.xml'), renderSitemap());
console.log(`Sitio generado en dist/ (home, viajes-en-grupo, amazonas-a-tu-medida, ${trips.length} viajes, sitemap.xml y llms.txt). Sin dependencias de producción.`);
