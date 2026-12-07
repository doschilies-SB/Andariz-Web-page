import { buildDirectWhatsAppUrl, siteConfig } from './config.js';

export function initWhatsAppWidget() {
  if (document.getElementById('wa-float-widget')) return null;

  const root = document.createElement('aside');
  root.id = 'wa-float-widget';
  root.className = 'wa-float';
  root.setAttribute('aria-label', 'Chat rápido de WhatsApp con Emi');

  root.innerHTML = `
    <div id="wa-float-panel" class="wa-float-panel" role="dialog" aria-labelledby="wa-float-title" aria-describedby="wa-float-greeting" hidden>
      <div class="wa-float-header">
        <div class="wa-float-profile">
          <div class="wa-float-avatar-wrap">
            <img class="wa-float-avatar" src="/assets/photos/emi-portrait-800.webp" alt="Emi de Andariz" width="44" height="44" loading="lazy" decoding="async">
            <span class="wa-float-dot" aria-hidden="true"></span>
          </div>
          <div class="wa-float-meta">
            <p id="wa-float-title" class="wa-float-title">Emi · Andariz</p>
            <p class="wa-float-subtitle">Charlemos por WhatsApp</p>
          </div>
        </div>
        <button type="button" class="wa-float-close" aria-label="Cerrar conversación">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="wa-float-body">
        <div class="wa-float-bubble" id="wa-float-greeting">
          <p class="wa-float-sender">Emi</p>
          <p class="wa-float-msg">¿Cómo puedo ayudarte?<br>¿Estás pensando en viajar conmigo?</p>
        </div>
      </div>
      <form class="wa-float-form" action="https://wa.me/${siteConfig.whatsapp}" method="get" target="_blank" rel="noopener noreferrer">
        <label class="wa-float-sr" for="wa-float-input">Escribí tu mensaje para Emi</label>
        <div class="wa-float-row">
          <textarea id="wa-float-input" name="text" rows="2" maxlength="1000" placeholder="Escribí tu mensaje..."></textarea>
          <button type="submit" class="wa-float-send" aria-label="Enviar mensaje por WhatsApp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3.4 20.4 21 12 3.4 3.6 3.3 10.1 15.8 12 3.3 13.9l.1 6.5Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        <p class="wa-float-note">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
        <p class="wa-float-status" role="status"></p>
      </form>
    </div>
    <button type="button" class="wa-float-trigger" aria-expanded="false" aria-controls="wa-float-panel" aria-label="Abrir chat de WhatsApp con Emi">
      <img src="/assets/brand/whatsapp-float.png" alt="" width="62" height="62" decoding="async" aria-hidden="true">
    </button>
  `;

  document.body.append(root);

  const panel = root.querySelector('#wa-float-panel');
  const trigger = root.querySelector('.wa-float-trigger');
  const closeBtn = root.querySelector('.wa-float-close');
  const form = root.querySelector('.wa-float-form');
  const input = root.querySelector('#wa-float-input');
  const statusEl = root.querySelector('.wa-float-status');

  function setOpen(open, { restoreFocus = false } = {}) {
    panel.hidden = !open;
    root.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    trigger.setAttribute(
      'aria-label',
      open ? 'Cerrar chat de WhatsApp con Emi' : 'Abrir chat de WhatsApp con Emi',
    );
    if (open) {
      statusEl.replaceChildren();
      requestAnimationFrame(() => input.focus({ preventScroll: true }));
    } else if (restoreFocus) {
      trigger.focus({ preventScroll: true });
    }
  }

  function close() {
    if (!panel.hidden) setOpen(false);
  }

  trigger.addEventListener('click', () => {
    setOpen(panel.hidden);
  });

  closeBtn.addEventListener('click', () => {
    setOpen(false, { restoreFocus: true });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.stopPropagation();
      setOpen(false, { restoreFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !root.contains(event.target)) {
      setOpen(false);
    }
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const href = buildDirectWhatsAppUrl(input.value);
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir WhatsApp ↗';
    statusEl.replaceChildren('Te llevamos a WhatsApp con tu mensaje. ', link);
    link.click();
    input.value = '';
  });

  return { close };
}
