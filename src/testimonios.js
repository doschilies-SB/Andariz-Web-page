// Los relatos y fotos aprobados se cargan en #datos-viajeros, dentro de la página.
(() => {
  const data = document.getElementById('datos-viajeros');
  const section = document.getElementById('viajeros');
  const list = document.getElementById('relatos');
  const template = document.getElementById('plantilla-relato');
  const photoTemplate = document.getElementById('plantilla-foto-viajero');
  if (!data || !section || !list || !template || !photoTemplate) return;

  const isText = (value) => typeof value === 'string' && value.trim().length > 0;
  let items = [];
  try {
    const parsed = JSON.parse(data.textContent || '[]');
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    items = [];
  }

  for (const relato of items) {
    if (!relato || relato.autorizado !== true) continue;
    if (![relato.nombre, relato.procedencia, relato.texto].every(isText)) continue;
    if (!/^[0-9]{4}$/.test(String(relato.anio)) || !Array.isArray(relato.fotos)) continue;
    const fotos = relato.fotos.filter((foto) => foto && isText(foto.src) && isText(foto.alt));
    if (fotos.length === 0) continue;

    const card = template.content.cloneNode(true);
    card.querySelector('blockquote').textContent = relato.texto;
    card.querySelector('.firma-viajero').textContent = [relato.nombre, relato.procedencia, relato.anio].join(' · ');
    const gallery = card.querySelector('.fotos-relato');
    for (const foto of fotos) {
      const frame = photoTemplate.content.cloneNode(true);
      const img = document.createElement('img');
      img.src = foto.src;
      img.alt = foto.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      frame.querySelector('.ventana').append(img);
      gallery.append(frame);
    }
    list.append(card);
  }
  section.hidden = list.childElementCount === 0;
})();
