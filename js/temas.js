// Los colores de cada jugador (v4.60): la misma app con otra paleta. Cada cual elige la suya al empezar o en Yo > Mi héroe; no se pregunta si es niña o niño.
// Las paletas están en css/temas.css, que solo cambia las variables de :root. Se guarda en p.tema.
export const TEMAS = [
  { id: 'valle', n: 'Valle', c: ['#6fdcae', '#ffd166', '#ff8a3d'] },
  { id: 'cerezo', n: 'Cerezo', c: ['#ffb3d6', '#ff8fc0', '#c4e8a0'] },
  { id: 'lavanda', n: 'Lavanda', c: ['#cdb4ff', '#ffb8e6', '#8fe3e0'] },
  { id: 'mar', n: 'Mar', c: ['#6fd8e8', '#ff9d8a', '#ffe6a8'] },
  { id: 'volcan', n: 'Volcán', c: ['#ff9a5c', '#ffcf4d', '#c96a5a'] },
];
export const temaDe = p => TEMAS.some(t => t.id === p.tema) ? p.tema : 'valle';
// En Familia y en Administración, los colores de siempre
export function ponTema(id = 'valle') {
  document.body.dataset.tema = id;
  const m = document.querySelector('meta[name=theme-color]');
  if (m) m.content = getComputedStyle(document.body).getPropertyValue('--papel').trim() || '#fff8ec';
}
// Botones para elegir. actual: la que lleva
export const temasHtml = actual => `<div class="colores" role="group" aria-label="Elige tus colores">${TEMAS.map(t => `<button data-tema-c="${t.id}" aria-pressed="${t.id === actual}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="${t.c[0]}"/><path d="M6 42Q18 30 30 40T54 42A27 27 0 0 1 6 42Z" fill="${t.c[2]}"/><circle cx="38" cy="20" r="8" fill="${t.c[1]}" stroke="#1d1440" stroke-width="3"/><circle cx="30" cy="30" r="27" fill="none" stroke="#1d1440" stroke-width="4"/></svg><b>${t.n}</b></button>`).join('')}</div>`;
