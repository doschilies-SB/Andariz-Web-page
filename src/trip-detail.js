// Interacciones pequeñas sobre HTML estático, disponible también sin JavaScript.
const expandButton = document.querySelector('#expand-days');
const days = [...document.querySelectorAll('.day')];

function updateExpandButton() {
  if (!expandButton) return;
  const allOpen = days.every((day) => day.open);
  expandButton.setAttribute('aria-expanded', String(allOpen));
  expandButton.textContent = allOpen ? 'Cerrar todo el recorrido' : 'Abrir todo el recorrido';
}

expandButton?.addEventListener('click', () => {
  const shouldOpen = !days.every((day) => day.open);
  days.forEach((day) => { day.open = shouldOpen; });
  updateExpandButton();
});
days.forEach((day) => day.addEventListener('toggle', updateExpandButton));

const mapFrame = document.querySelector('#trip-map');
const placeDescription = document.querySelector('#place-description');
const externalMap = document.querySelector('#map-external');
const placeButtons = [...document.querySelectorAll('.place-button')];

placeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const query = encodeURIComponent(button.dataset.query);
    if (mapFrame) {
      mapFrame.src = `https://maps.google.com/maps?q=${query}&z=${button.dataset.zoom}&hl=es&output=embed`;
      mapFrame.title = `Ubicación de ${button.textContent} en Google Maps`;
    }
    if (externalMap) externalMap.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    if (placeDescription) placeDescription.textContent = button.dataset.description;
    placeButtons.forEach((place) => place.setAttribute('aria-pressed', String(place === button)));
  });
});
