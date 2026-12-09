import { contact } from './trips.mjs';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const e = escapeHtml;
const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
const paragraphs = (items) => items.map((text) => `<p>${e(text)}</p>`).join('');
const list = (items) => `<ul>${items.map((text) => `<li>${e(text)}</li>`).join('')}</ul>`;
const pending = (text) => `<div class="pending"><span>Por completar</span><p>${e(text)}</p></div>`;

function whatsapp(trip) {
  const message = `Hola, Emi. Me gustaría saber más sobre el viaje a ${trip.name} en grupo.`;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

function photo(slot, name, extraClass = '') {
  const src = slot.src ? (slot.src.startsWith('/') ? slot.src : `/${slot.src}`) : null;
  const w = slot.width || 800;
  const h = slot.height || 1000;
  const loading = name === 'hero' ? 'eager" fetchpriority="high' : 'lazy';
  const posAttr = slot.position ? ` style="object-position:${e(slot.position)}"` : '';
  const image = src
    ? `<img src="${e(src)}" alt="${e(slot.alt)}" loading="${loading}" decoding="async" width="${w}" height="${h}"${posAttr}>`
    : `<div class="photo-empty" role="img" aria-label="Espacio reservado para ${e(slot.alt)}"><span>Foto por cargar</span></div>`;
  return `<figure class="photo ${extraClass}" data-photo="${name}"><div class="photo-surface">${image}</div><figcaption>${e(slot.caption)}</figcaption></figure>`;
}

function header() {
  return `<a class="skip-link" href="#contenido">Ir al contenido</a>
  <header class="site-header">
    <a class="brand" href="/" aria-label="Andariz Expediciones, viajes que dejan huella — inicio"><img src="/assets/brand/logo.svg" alt="Andariz" width="188" height="58"></a>
    <div class="header-actions">
      <div class="header-social" aria-label="Redes sociales">
        <a class="social-link social-instagram" href="${e(contact.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Andariz">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>
        </a>
        <a class="social-link social-facebook" href="${e(contact.facebook)}" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Andariz">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm2.6 6.2h-1.6c-.5 0-.8.3-.8.9v1.5h2.3l-.3 2.4h-2v6.6h-2.5V13h-2v-2.4h2V8.9c0-2 1.2-3.2 3-3.2.8 0 1.6.1 1.9.2v2.3Z" clip-rule="evenodd"/></svg>
        </a>
      </div>
      <button class="menu-toggle" aria-expanded="false" aria-controls="navigation"><span>Menú</span><span class="menu-lines" aria-hidden="true"></span></button>
    </div>
    <nav id="navigation" aria-label="Navegación principal">
      <a href="/viajes-en-grupo" aria-current="page">Viajes</a>
      <a href="#emi" data-dialog="emi-dialog" aria-haspopup="dialog" aria-controls="emi-dialog">Sobre Emi</a>
      <a href="#bitacora" data-dialog="journal-dialog" aria-haspopup="dialog" aria-controls="journal-dialog">Bitácora</a>
      <a href="#conversemos">Conversemos</a>
    </nav>
  </header>`;
}

function itineraryRow(day, index) {
  const bodyParagraphs = day.paragraphs?.length ? paragraphs(day.paragraphs) : '';
  const stageDays = day.days?.length
    ? `<div class="stage-days">${day.days.map((item) => `<div class="stage-day"><p class="stage-day-heading"><span class="stage-day-num">${e(item.day)}</span> — ${e(item.title)}</p><p class="stage-day-text">${e(item.text)}</p></div>`).join('')}</div>`
    : '';
  const services = [
    day.stay && `<div><dt>Dormimos en</dt><dd>${e(day.stay)}</dd></div>`,
    day.included && `<div><dt>Incluye</dt><dd>${e(day.included)}</dd></div>`,
    day.excluded && `<div><dt>No incluye</dt><dd>${e(day.excluded)}</dd></div>`,
  ].filter(Boolean).join('');
  return `<details class="day" ${index === 0 ? 'open' : ''}>
    <summary><span><span class="day-label">${e(day.label)}</span><span class="day-title">${e(day.title)}</span></span><span class="plus" aria-hidden="true"></span></summary>
    <div class="day-body">${bodyParagraphs}${stageDays}${services ? `<dl class="day-services">${services}</dl>` : ''}${day.note ? `<p class="small-note">${e(day.note)}</p>` : ''}${day.pending ? pending(day.pending) : ''}</div>
  </details>`;
}

function renderPlaceButtons(places, startIndex = 0) {
  return places.map((place, i) => `<button type="button" class="place-button" data-query="${e(place.query)}" data-zoom="${place.zoom}" data-description="${e(place.detail)}" aria-pressed="${startIndex + i === 0}">${e(place.label)}</button>`).join('');
}

function map(trip) {
  const first = trip.places[0];
  const mapUrl = trip.myMapsEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(first.query)}&z=${first.zoom}&hl=es&output=embed`;
  const external = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(first.query)}`;
  let controlsHtml = '';
  if (trip.places.some((place) => place.group)) {
    const groups = [];
    for (const place of trip.places) {
      const last = groups[groups.length - 1];
      if (last && last.name === place.group) last.items.push(place);
      else groups.push({ name: place.group, items: [place] });
    }
    let idx = 0;
    controlsHtml = `<div class="map-groups">${groups.map((group) => {
      const html = `<div class="map-country-group"><p class="map-group-label">${e(group.name)}</p><div class="map-places" role="group" aria-label="Lugares en ${e(group.name)}">${renderPlaceButtons(group.items, idx)}</div></div>`;
      idx += group.items.length;
      return html;
    }).join('')}</div>`;
  } else {
    controlsHtml = `<div class="map-places" role="group" aria-label="Elegir un lugar del recorrido">${renderPlaceButtons(trip.places, 0)}</div>`;
  }
  return `<section class="map-section section-paper" id="mapa" aria-labelledby="map-title">
    <div class="wrap map-layout"><div class="map-copy">
      <p class="eyebrow">Para ubicarnos</p><h2 id="map-title">El viaje <br>en el mapa.</h2><p>${e(trip.mapIntro)}</p>
      ${controlsHtml}
    </div><div class="map-collage"><span class="sheet-tape map-tape" aria-hidden="true"></span><div class="map-paper"><span class="torn-sheet-bg" aria-hidden="true"></span>
      <iframe id="trip-map" src="${e(mapUrl)}" title="Ubicación de ${e(first.label)} en Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <div class="map-caption"><p id="place-description" aria-live="polite">${e(first.detail)}</p><a id="map-external" href="${e(external)}" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a></div>
    </div></div></div>
  </section>`;
}

function practicalCard(entry) {
  if (Array.isArray(entry)) {
    const [title, text] = entry;
    return `<article><h3>${e(title)}</h3>${text ? `<p>${e(text)}</p>` : pending('Completar lugar, aeropuerto y horarios de encuentro.')}</article>`;
  }
  const bodyHtml = entry.paragraphs?.length
    ? paragraphs(entry.paragraphs)
    : (entry.text ? `<p>${e(entry.text)}</p>` : '');
  const hotelsHtml = entry.hotels?.length
    ? `<ul class="practical-hotels">${entry.hotels.map((h) => `<li><span>${e(h.place)}:</span> <a href="${e(h.href)}" target="_blank" rel="noopener noreferrer">${e(h.name)} ↗</a></li>`).join('')}</ul>`
    : '';
  return `<article><h3>${e(entry.title)}</h3>${bodyHtml}${hotelsHtml}${entry.note ? `<p class="practical-note">${e(entry.note)}</p>` : ''}</article>`;
}

function faq(question) {
  const mainParagraphs = question.paragraphs?.length
    ? paragraphs(question.paragraphs)
    : `${question.a ? `<p>${e(question.a)}</p>` : ''}${question.extra ? `<p>${e(question.extra)}</p>` : ''}`;
  const itemsHtml = question.items?.length ? list(question.items) : '';
  const afterHtml = question.afterItems ? `<p>${e(question.afterItems)}</p>` : '';
  return `<details class="question"><summary><span>${e(question.q)}</span><span class="plus" aria-hidden="true"></span></summary>
    <div class="answer">${mainParagraphs}${itemsHtml}${afterHtml}${question.pending ? pending(question.pending) : ''}${question.links ? `<div class="answer-sources">${question.links.map((link) => `<a href="${e(link.href)}" target="_blank" rel="noopener noreferrer">${e(link.label)}</a>`).join('')}</div>` : ''}</div>
  </details>`;
}

function sharedDialogs(trip) {
  const interest = trip.id === 'amazonas' ? 'amazonas' : 'egipto';
  return `
  <dialog id="emi-dialog" class="editorial-dialog" aria-labelledby="emi-dialog-title">
    <button class="dialog-close" data-close aria-label="Cerrar historia"><span aria-hidden="true">×</span></button>
    <div class="dialog-layout">
      <div class="dialog-visual"><img src="/assets/photos/emi-amazonas.webp" alt="Emi en la Amazonía" width="977" height="1341" loading="lazy"><p class="handwritten">Un lugar que se convirtio en casa.</p></div>
      <div class="dialog-body">
        <p class="eyebrow">Mi historia</p><h2 id="emi-dialog-title">Hola, soy Emi.</h2>
        <p>Soy Emilia, pero casi todos me dicen Emi. Soy cordobesa, estudié Turismo y desde chica me encanta conocer lugares. Entre los viajes con mi familia, los mapas que seguía con mi papá en las rutas y el globo terráqueo de mi abuela, fui descubriendo que había un mundo enorme que quería recorrer.</p>
        <p>Cuando terminé de estudiar, me fui de mochilera por Sudamérica. Después llegó la Patagonia, donde trabajé como guía, y más tarde Brasil. Me fui con la idea de aprender portugués y lo que parecía un viaje por un tiempo terminó convirtiéndose en trece años de vida en la Amazonía.</p>
        <p>Ahí crecí profesionalmente hasta ser gerente de un hotel de selva. Fueron años de recibir viajeros, organizar estadías, acompañar equipos y resolver los imprevistos que aparecen cuando trabajás en un lugar así.</p>
        <p>Después de volver a Argentina y hacer la mochila una vez más, empecé a darle forma a algo propio. Quería juntar mi experiencia trabajando en turismo con mi manera de viajar y mis ganas de compartirla.</p>
        <p><strong>Así nació Andariz.</strong> De todo ese recorrido y de la ilusión de seguir descubriendo lugares con otras personas.</p>
        <a class="button button-burgundy" href="#conversemos" data-contact="${interest}" aria-haspopup="dialog" aria-controls="contact-dialog">Conversemos <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </dialog>

  <dialog id="contact-dialog" class="editorial-dialog contact-dialog" aria-labelledby="contact-dialog-title">
    <button class="dialog-close" data-close aria-label="Cerrar contacto"><span aria-hidden="true">×</span></button>
    <div class="dialog-body">
      <p class="eyebrow">Conversemos</p><h2 id="contact-dialog-title">¿Que viaje tenes<br>en mente?</h2>
      <p>Contame un poquito y seguimos la charla por WhatsApp.</p>
      <form id="contact-form" action="https://wa.me/${e(contact.whatsapp)}" method="get" target="_blank" rel="noopener noreferrer">
        <label for="traveler-name">Tu nombre <span>(opcional)</span></label>
        <input id="traveler-name" name="name" autocomplete="given-name" maxlength="80" placeholder="¿Cómo te llamás?">
        <label for="travel-interest">Me gustaría saber más de...</label>
        <select id="travel-interest" name="interest"><option value="general">Todavía estoy descubriendo</option><option value="egipto" ${interest === 'egipto' ? 'selected' : ''}>Egipto y Jordania en grupo</option><option value="amazonas" ${interest === 'amazonas' ? 'selected' : ''}>Amazonas en grupo</option><option value="medida">Amazonas a mi medida</option></select>
        <label for="travel-message">¿Algo que quieras contarme? <span>(opcional)</span></label>
        <textarea id="travel-message" name="message" rows="3" maxlength="1500" placeholder="Tengo ganas de viajar... "></textarea>
        <button type="submit" class="button button-burgundy">Seguir por WhatsApp <span aria-hidden="true">↗</span></button>
        <p class="form-note">Se abrirá WhatsApp con tu mensaje preparado. Vos decidís cuándo enviarlo.</p>
        <p id="contact-status" class="form-status" role="status"></p>
      </form>
      <a class="email-link" href="mailto:${e(contact.email)}">Prefiero escribir por mail ↗</a>
    </div>
  </dialog>

  <dialog id="privacy-dialog" class="editorial-dialog text-dialog" aria-labelledby="privacy-title">
    <button class="dialog-close" data-close aria-label="Cerrar privacidad"><span aria-hidden="true">×</span></button>
    <div class="dialog-body">
      <p class="eyebrow">Tu información</p><h2 id="privacy-title">Privacidad</h2>
      <p>Esta página no utiliza cookies de publicidad ni herramientas de seguimiento y no guarda las respuestas del formulario en una base de datos.</p>
      <p>Lo que escribís se usa en tu navegador para preparar un mensaje. Al elegir “Seguir por WhatsApp” se abre ese servicio y el texto se comparte con él mediante el enlace. El mensaje a Andariz lo enviás vos desde WhatsApp. Si elegís el correo, se abre tu aplicación de mail.</p>
      <p>Esos servicios y el proveedor de alojamiento pueden procesar datos técnicos de acuerdo con sus propias políticas. Evitá incluir información sensible en el mensaje inicial.</p>
      <p>Para consultas sobre tus datos, escribí a <a href="mailto:${e(contact.email)}">${e(contact.email)}</a>.</p>
    </div>
  </dialog>

  <dialog id="journal-dialog" class="editorial-dialog text-dialog" aria-labelledby="journal-title">
    <button class="dialog-close" data-close aria-label="Cerrar bitácora"><span aria-hidden="true">×</span></button>
    <div class="dialog-body">
      <p class="eyebrow">Bitácora · Notas de Emi</p>
      <h2 id="journal-title">Me deje tiempo<br>para la sorpresa.</h2>
      <p>Cuando voy a un lugar investigo antes. Miro el mapa. Necesito saber dónde estoy parada. Entiendo cómo se llega y cuáles son las cosas que realmente me interesa conocer.</p>
      <p>Pero no quiero llevar todo absolutamente cerrado. Me gusta sentarme a tomar un café y observar lo que pasa alrededor. Tener tiempo para quedarme un rato más donde estoy tranquila y disfrutando, conversar con alguien o cambiar de plan porque apareció algo que me dio curiosidad.</p>
      <p>Muchos de mis mejores recuerdos vienen de esos momentos.</p>
      <h3>Que el viaje siga siendo viaje despues del viaje.</h3>
      <p>Cuando termina un viaje, me gustaría que quede algo. No solamente las fotos. Que quede conocimiento. Una amistad. Una conversación. Un sabor. Una pregunta. Una historia. Algo que meses después todavía aparezca.</p>
      <p class="handwritten">Emi</p>
    </div>
  </dialog>`;
}

export function renderTrip(trip) {
  const contactUrl = whatsapp(trip);
  const otherSlug = trip.id === 'egipto' ? 'amazonas-en-grupo' : 'egipto-en-grupo';
  const otherName = trip.id === 'egipto' ? 'Amazonas' : 'Egipto y Jordania';
  const interest = trip.id === 'amazonas' ? 'amazonas' : 'egipto';
  const includedTitle = trip.includedTitle || 'Qué incluye';
  const excludedTitle = trip.excludedTitle || 'Qué no incluye';
  const mealsHtml = trip.includedMeals
    ? `<div class="service-subblock"><h4>${e(trip.includedMeals.title)}</h4><ul>${trip.includedMeals.items.map((m) => `<li><span class="meal-place">${e(m.place)}</span> ${e(m.text)}</li>`).join('')}</ul></div>`
    : '';
  const bookingHtml = Array.isArray(trip.booking)
    ? paragraphs(trip.booking)
    : (trip.booking ? `<p>${e(trip.booking)}</p>` : '<p>Contame qué te gustaría saber y conversamos sobre esta propuesta.</p>');
  const confirmationHtml = trip.groupConfirmation
    ? `<div class="group-confirmation"><h3>${e(trip.groupConfirmation.title)}</h3>${trip.groupConfirmation.paragraphs?.length ? paragraphs(trip.groupConfirmation.paragraphs) : `<p>${e(trip.groupConfirmation.text)}</p>`}</div>`
    : '';
  const priceHeading = trip.price || trip.priceHeadline || 'Por completar';
  const priceBodyHtml = trip.priceParagraphs?.length
    ? paragraphs(trip.priceParagraphs)
    : (trip.priceBasis ? `<p>${e(trip.priceBasis)}</p>` : '');

  const pageTitle = trip.seoTitle || `${trip.name} en grupo · Andariz Expediciones`;
  const pageDescription = trip.seoDescription || trip.subtitle;
  const canonicalUrl = `${contact.siteUrl}/${trip.slug}`;
  const heroSrc = trip.photos.hero?.src ? (trip.photos.hero.src.startsWith('/') ? trip.photos.hero.src : `/${trip.photos.hero.src}`) : '/assets/photos/amazon-canoe.webp';
  const ogImage = `${contact.siteUrl}${heroSrc}`;
  const faqAnswerText = (item) => [
    ...(item.paragraphs || []),
    item.a,
    ...(item.items || []),
    item.afterItems,
    item.extra,
  ].filter(Boolean).join(' ');
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: `${trip.name} en grupo`,
        description: pageDescription,
        url: canonicalUrl,
        image: ogImage,
        inLanguage: 'es-AR',
        touristType: 'Viajeros en grupos reducidos desde Argentina',
        ...(trip.startDate ? { departureTime: trip.startDate } : {}),
        ...(trip.endDate ? { arrivalTime: trip.endDate } : {}),
        provider: {
          '@type': 'TravelAgency',
          '@id': `${contact.siteUrl}/#organization`,
          name: 'Andariz Expediciones',
          url: `${contact.siteUrl}/`,
        },
        itinerary: {
          '@type': 'ItemList',
          itemListElement: (trip.places || []).map((place, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Place',
              name: place.label,
              description: place.detail,
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${contact.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Viajes en grupo', item: `${contact.siteUrl}/viajes-en-grupo` },
          { '@type': 'ListItem', position: 3, name: `${trip.name} en grupo`, item: canonicalUrl },
        ],
      },
      ...(trip.faq?.length ? [{
        '@type': 'FAQPage',
        mainEntity: trip.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faqAnswerText(item),
          },
        })),
      }] : []),
    ],
  };

  return `<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ebe5d5">
  <title>${e(pageTitle)}</title>
  <meta name="description" content="${e(pageDescription)}">
  <link rel="canonical" href="${e(canonicalUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_AR">
  <meta property="og:site_name" content="Andariz Expediciones">
  <meta property="og:url" content="${e(canonicalUrl)}">
  <meta property="og:title" content="${e(pageTitle)}">
  <meta property="og:description" content="${e(pageDescription)}">
  <meta property="og:image" content="${e(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${e(pageTitle)}">
  <meta name="twitter:description" content="${e(pageDescription)}">
  <meta name="twitter:image" content="${e(ogImage)}">
  <link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/ranberg-web.woff" as="font" type="font/woff" crossorigin>
  <link rel="preload" href="/assets/fonts/reislust-web.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/src/styles.css">
  <link rel="stylesheet" href="/src/trip-detail.css">
  <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>
  <script src="/src/main.js" type="module"></script>
  <script src="/src/trip-detail.js" defer></script>
</head>
<body class="trip-page ${e(trip.id)}">
  <div class="page">
  ${header()}
  <main id="contenido">
    <section class="hero section-paper" aria-labelledby="trip-title">
      <div class="wrap">
        <a class="back-link" href="/viajes-en-grupo">← Viajes en grupo / ${e(trip.country)}</a>
        <div class="hero-grid">
          <div class="hero-copy"><p class="eyebrow">Un viaje con Emi</p><h1 id="trip-title">${e(trip.name)}<span>en grupo</span></h1><p class="hero-subtitle">${e(trip.subtitle)}</p><p class="hero-intro">${e(trip.intro)}</p><a class="button" href="#recorrido">Descubrí el recorrido</a></div>
          <div class="hero-collage"><span class="brand-motif motif-river" aria-hidden="true"></span>${photo(trip.photos.hero, 'hero', 'hero-photo')}<p class="hand-note">${e(trip.note).replaceAll('\n', '<br>')}</p></div>
        </div>
        <div class="trip-ticket-wrap"><dl class="trip-ticket"><span class="trip-ticket-surface" aria-hidden="true"><span class="trip-ticket-paper"></span></span>${trip.facts.map(([label, value]) => `<div><dt>${e(label)}</dt><dd>${value ? e(value) : '<span class="pending-inline">Por completar</span>'}</dd></div>`).join('')}</dl></div>
      </div>
      <div class="hero-bottom-tear" aria-hidden="true"></div>
    </section>
    <nav class="section-nav" aria-label="Secciones del viaje"><div class="wrap"><a href="#propuesta">La propuesta</a><a href="#recorrido">Recorrido</a><a href="#mapa">Mapa</a><a href="#incluye">Servicios</a><a href="#valor">Valor</a><a href="#preguntas">Preguntas</a></div></nav>
    <section class="proposal section-paper" id="propuesta" aria-labelledby="proposal-title">
      <div class="wrap proposal-grid"><div class="proposal-copy"><p class="eyebrow">La propuesta</p><h2 id="proposal-title">${e(trip.proposalTitle)}</h2>${paragraphs(trip.proposal)}<p class="signature">Emi</p></div><div class="story-collage">${photo(trip.photos.story, 'story', 'story-photo')}${photo(trip.photos.detail, 'detail', 'detail-photo')}<span class="brand-motif motif-connection" aria-hidden="true"></span></div></div>
      <div class="wrap experience-list">${trip.experiences.map(([title, text]) => `<article><h3>${e(title)}</h3><p>${e(text)}</p></article>`).join('')}</div>
    </section>
    <section class="itinerary section-paper" id="recorrido" aria-labelledby="itinerary-title">
      <div class="wrap itinerary-layout"><div class="itinerary-heading"><p class="eyebrow">Nuestro recorrido</p><h2 id="itinerary-title">El viaje, <br>paso a paso.</h2><p>${e(trip.itineraryIntro)}</p><button class="text-button" type="button" id="expand-days" aria-expanded="false">Abrir todo el recorrido</button><span class="brand-motif motif-fingerprint" aria-hidden="true"></span></div><div class="itinerary-days">${trip.itineraryPending ? pending(trip.itineraryPending) : ''}${trip.itinerary.map(itineraryRow).join('')}${trip.itineraryClosing ? `<p class="itinerary-closing">${e(trip.itineraryClosing)}</p>` : ''}${trip.itineraryNote ? `<p class="itinerary-note">${e(trip.itineraryNote)}</p>` : ''}</div></div>
    </section>
    ${map(trip)}
    <section class="gallery section-paper" aria-label="Fotografías del viaje"><div class="wrap"><blockquote>${e(trip.quote)}<cite>Emi</cite></blockquote><div class="gallery-photos">${['gallery1', 'gallery2', 'gallery3'].map((key) => photo(trip.photos[key], key)).join('')}</div></div></section>
    <section class="services section-paper" id="incluye" aria-labelledby="services-title"><div class="wrap"><p class="eyebrow">Para organizarte</p><h2 id="services-title">Tu viaje, en detalle.</h2><div class="services-grid"><div class="service-sheet-wrap"><span class="sheet-tape tape-included" aria-hidden="true"></span><article class="service-sheet included"><span class="torn-sheet-bg" aria-hidden="true"></span><h3>${e(includedTitle)}</h3>${trip.included ? list(trip.included) : pending(trip.includedPending)}${mealsHtml}</article></div><div class="service-sheet-wrap"><span class="sheet-tape tape-excluded" aria-hidden="true"></span><article class="service-sheet excluded"><span class="torn-sheet-bg" aria-hidden="true"></span><h3>${e(excludedTitle)}</h3>${trip.excluded ? list(trip.excluded) : pending(trip.excludedPending)}${trip.servicePending ? pending(trip.servicePending) : ''}</article></div></div><div class="practical-grid">${trip.practical.map(practicalCard).join('')}</div></div></section>
    <section class="price-section section-paper" id="valor" aria-labelledby="price-title"><div class="wrap price-layout"><div><p class="eyebrow">Para sumarte</p><h2 id="price-title">Hablemos<br>de tu lugar.</h2>${bookingHtml}${confirmationHtml}</div><div class="price-collage"><span class="sheet-tape tape-price" aria-hidden="true"></span><div class="price-paper"><span class="torn-sheet-bg" aria-hidden="true"></span><p class="eyebrow">${e(trip.priceEyebrow || 'Valor del viaje')}</p><p class="price-value">${e(priceHeading)}</p>${priceBodyHtml}${trip.bookingPending ? pending(trip.bookingPending) : ''}<a class="button" href="${e(contactUrl)}" data-contact="${interest}" aria-haspopup="dialog" aria-controls="contact-dialog" target="_blank" rel="noopener noreferrer">Consultar con Emi</a></div></div></div></section>
    <section class="faq-section section-paper" id="preguntas" aria-labelledby="faq-title"><div class="wrap faq-layout"><div><p class="eyebrow">Antes de viajar</p><h2 id="faq-title">Lo que quizás<br>te estés preguntando.</h2><p>Si te queda alguna duda, escribime y lo conversamos.</p><a class="trip-text-link" href="${e(contactUrl)}" data-contact="${interest}" aria-haspopup="dialog" aria-controls="contact-dialog" target="_blank" rel="noopener noreferrer">Hacerle una pregunta a Emi</a></div><div class="questions">${trip.faq.map(faq).join('')}</div></div></section>
    <section class="contact-section section-paper" id="conversemos" aria-labelledby="contact-title"><div class="wrap contact-layout"><div><p class="eyebrow">El viaje empieza con una charla</p><h2 id="contact-title">${e(trip.closing)}</h2></div><div><p>${e(trip.closingText)}</p><a class="button" href="${e(contactUrl)}" data-contact="${interest}" aria-haspopup="dialog" aria-controls="contact-dialog" target="_blank" rel="noopener noreferrer">Escribime por WhatsApp</a><a class="email-link" href="mailto:${e(contact.email)}">${e(contact.email)}</a></div><span class="brand-motif motif-birds" aria-hidden="true"></span></div></section>
  </main>
  <footer class="site-footer"><div class="wrap"><div class="footer-identity"><a href="/" class="footer-brand" aria-label="Andariz Expediciones, inicio"><span class="motif footer-isotipo" aria-hidden="true"></span><span class="motif footer-wordmark" aria-hidden="true"></span></a><a class="footer-credit" href="https://www.doschilies.com/" target="_blank" rel="noopener noreferrer">by <span>DOS CHILIES</span></a></div><div class="footer-meta"><a href="/${otherSlug}">Conocé también ${otherName}</a><span aria-hidden="true">|</span><a href="#privacidad" data-dialog="privacy-dialog" aria-haspopup="dialog" aria-controls="privacy-dialog">Privacidad</a><span aria-hidden="true">|</span><a href="mailto:${e(contact.email)}">Contacto</a></div></div></footer>
  </div>
  ${sharedDialogs(trip)}
  <noscript><p class="noscript-note">Podés recorrer la propuesta completa y escribirnos por <a href="${e(contactUrl)}">WhatsApp</a> o por <a href="mailto:${e(contact.email)}">correo</a>.</p></noscript>
</body>
</html>`;
}
