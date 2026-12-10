// Datos públicos. No colocar claves ni credenciales en este archivo.
export const siteConfig = Object.freeze({
  brand: 'Andariz Expediciones',
  url: 'https://www.andariz.com',
  whatsapp: '5493537327836',
  whatsappDisplay: '+54 9 3537 32-7836',
  email: 'andarizexpediciones@gmail.com',
  instagram: 'https://www.instagram.com/andarizxemigarcia?evlk=MTZ0anowdnppc3pibg%3D%3D&utm_source=qr',
  facebook: 'https://www.facebook.com/share/19wA8hNPBF/?mibextid=wwXIfr',
});

export const interests = Object.freeze({
  egipto: 'Egipto y Jordania en grupo',
  amazonas: 'Amazonas en grupo',
  medida: 'Amazonas a mi medida',
  general: 'Todavía estoy descubriendo',
});

// Las fotografías exactas del boceto NO están en el ZIP de identidad.
// null conserva la escena del PNG aprobado como referencia provisional.
// Para sustituirla, indicar una ruta local; ver docs/RECURSOS_PENDIENTES.md.
// El marco, la posición y la superposición se conservan en CSS.
export const visualAssets = Object.freeze({
  hero: '/assets/photos/hero-amazonas.webp',
  nile: '/assets/photos/hero-nilo.webp',
  lodge: '/assets/photos/emi-laguna.webp',
  egypt: '/assets/photos/home-esfinge.webp',
  amazon: '/assets/photos/home-amazonas-atardecer.webp',
  custom: '/assets/photos/home-amazonas-medida.webp',
});

export const visualFocalPoints = Object.freeze({
  hero: '0% 50%',
  nile: '34% 55%',
  lodge: '50% 45%',
  egypt: '50% 56%',
  amazon: '50% 50%',
  custom: '50% 58%',
});

export function buildWhatsAppUrl({ name = '', interest = 'general', message = '' } = {}) {
  const selectedInterest = Object.hasOwn(interests, interest) ? interest : 'general';
  const subject = interests[selectedInterest];
  const greeting = name.trim() ? `Hola, Emi. Soy ${name.trim()}.` : 'Hola, Emi.';
  const request = selectedInterest === 'general'
    ? 'Me gustaría conversar sobre los viajes de Andariz.'
    : `Me gustaría saber más sobre ${subject}.`;
  const text = [greeting, request, message.trim()].filter(Boolean).join('\n\n');
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function buildDirectWhatsAppUrl(message = '') {
  const trimmed = String(message ?? '').trim();
  const text = trimmed || 'Hola, Emi. Estoy pensando en viajar con Andariz y me gustaría consultarte.';
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}
