import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { publicFile } from '../scripts/serve.mjs';

test('La ruta raíz, /viajes-en-grupo y los detalles de viaje resuelven sus HTML correspondientes', () => {
  assert.equal(path.basename(publicFile('/')), 'index.html');
  assert.equal(path.basename(publicFile('/viajes-en-grupo')), 'viajes-en-grupo.html');
  assert.equal(path.basename(publicFile('/viajes-en-grupo/')), 'viajes-en-grupo.html');
  assert.equal(path.basename(publicFile('/viajes-en-grupo.html')), 'viajes-en-grupo.html');
  assert.equal(path.basename(publicFile('/amazonas-a-tu-medida')), 'amazonas-a-tu-medida.html');
  assert.equal(path.basename(publicFile('/amazonas-a-tu-medida/')), 'amazonas-a-tu-medida.html');
  assert.equal(path.basename(publicFile('/amazonas-a-tu-medida.html')), 'amazonas-a-tu-medida.html');
  assert.equal(path.basename(publicFile('/egipto-en-grupo')), 'egipto-en-grupo.html');
  assert.equal(path.basename(publicFile('/egipto-en-grupo/')), 'egipto-en-grupo.html');
  assert.equal(path.basename(publicFile('/egipto-en-grupo.html')), 'egipto-en-grupo.html');
  assert.equal(path.basename(publicFile('/amazonas-en-grupo')), 'amazonas-en-grupo.html');
  assert.equal(path.basename(publicFile('/amazonas-en-grupo/')), 'amazonas-en-grupo.html');
  assert.equal(path.basename(publicFile('/amazonas-en-grupo.html')), 'amazonas-en-grupo.html');
  assert.equal(path.basename(publicFile('/robots.txt')), 'robots.txt');
  assert.equal(path.basename(publicFile('/sitemap.xml')), 'sitemap.xml');
});

test('Las rutas inexistentes o fuera del sitio devuelven null', () => {
  assert.equal(publicFile('/otra-cosa'), null);
  assert.equal(publicFile('/../package.json'), null);
  assert.equal(publicFile('/scripts/serve.mjs'), null);
});
