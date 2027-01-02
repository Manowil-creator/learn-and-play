// v4.68 Que el ejercicio quepa en la pantalla: si las respuestas quedan tapadas, se aprieta lo que las rodea, de menos a más
// (data-encaja 1, 2 y 3 en css/styles.css), y si ni así caben se dice con un botón que baja hasta ellas.
// Vale para todas las pantallas con respuestas: lecciones, sesión, misión, prueba de nivel, lectura, memoria, cuentos y preguntas entre partidas.
const CAJAS = '.lesson,.session-screen,.viaje,.entre-caja,.game-screen:has(.answers)';
// Lo que hay que ver para contestar, y los botones de ayuda, que van detrás y solo si queda sitio
export const RESPUESTAS = '.answers .answer,.entre-ops .answer,.busca .answer,.ex-ops .answer,.ex-sig,.teclado button,.escribe-r #ok,#check-spell,.piezas #ok,.guia-t #ok,.clasifica #ok,.un,.mt-c,#said,.nuevas~.seguir,.fb.pista';
const AYUDAS = '.ayudas,#pr-ns,.ayudas~button';
export const NIVELES = 3, AIRE = 6;

// El primer nivel en el que cabe todo; si ninguno, el primero en el que caben las respuestas; si tampoco, el último. mide(n): [hasta dónde llegan las respuestas, hasta dónde llega todo]
export function nivelQueCabe(mide, alto, desde = 0) {
  let valen = -1;
  for (let n = desde; n <= NIVELES; n++) { const [r, t] = mide(n); if (t <= alto) return n; if (valen < 0 && r <= alto) valen = n; }
  return valen < 0 ? NIVELES : valen;
}

let caja = null, boton = null;
const visibles = (c, s) => [...c.querySelectorAll(s)].filter(x => x.getClientRects().length && !x.closest('.mesa'));
const rueda = c => c.closest('.entre'); // las preguntas entre partidas se desplazan dentro de su ventana
const seguro = () => parseFloat(getComputedStyle(document.body).getPropertyValue('--abajo')) || 0; // la raya de abajo del iPhone
const alto = () => innerHeight - seguro() - AIRE;
// En las explicaciones, la barra de «Siguiente» está siempre abajo: lo que queda detrás de ella no se ve
const hasta = c => { const pie = c.querySelector('.ex-pie'); return pie ? Math.min(alto(), pie.getBoundingClientRect().top) : alto(); };
const fondo = l => Math.max(0, ...l.map(x => x.getBoundingClientRect().bottom));
const escribiendo = () => document.activeElement?.matches('#txt,#spell'); // con el teclado del móvil abierto no se cambia nada de tamaño

function ajusta(c, desde) {
  if (c.querySelector('.globos>:nth-child(3)')) return; // una conversación crece hacia abajo y ya baja sola
  const r = rueda(c), y = r ? r.scrollTop : scrollY, pon = n => { if (n) c.dataset.encaja = n; else delete c.dataset.encaja; };
  const mide = n => { pon(n); if (c.querySelector('.ex-pie')) { const b = c.getBoundingClientRect().bottom + scrollY; return [b, b]; } const l = visibles(c, RESPUESTAS), a = fondo(l) + (r ? r.scrollTop : scrollY); return [a, Math.max(a, fondo(visibles(c, AYUDAS)) + (r ? r.scrollTop : scrollY))]; };
  pon(nivelQueCabe(mide, alto(), desde));
  if (r) r.scrollTop = y; else if (scrollY !== y) scrollTo(0, y);
}

function aviso() {
  const l = caja && caja.isConnected && !caja.querySelector('.mesa,#next,.fb .seguir') && !document.querySelector('.ex-capa') ? visibles(caja, RESPUESTAS).filter(x => !x.matches('.fb,.ex-sig,.ex-ops :disabled')) : [];
  const h = caja ? hasta(caja) : 0, bajo = l.filter(x => x.getBoundingClientRect().bottom > h + 8);
  if (!bajo.length) { if (boton) boton.remove(); return; }
  if (!boton) { boton = document.createElement('button'); boton.className = 'mas-abajo'; boton.onclick = baja; }
  const opciones = l.some(x => x.matches('.answer,.un')), texto = !opciones ? 'Sigue abajo' : l.some(x => x.getBoundingClientRect().bottom <= h) ? 'Hay más respuestas abajo' : 'Las respuestas están abajo';
  if (boton.dataset.t !== texto) { boton.dataset.t = texto; boton.innerHTML = `<i aria-hidden="true">▼</i> ${texto}`; }
  const donde = rueda(caja) || document.body; if (boton.parentNode !== donde) donde.append(boton);
}
// Baja lo justo para ver la última respuesta, sin que la primera se salga por arriba si no hace falta
function baja() {
  const l = visibles(caja, RESPUESTAS).filter(x => !x.matches('.ex-sig')), r = rueda(caja), quieto = document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const arriba = Math.min(...l.map(x => x.getBoundingClientRect().top)) - 12, d = Math.max(0, Math.min(fondo(l) - hasta(caja) + 12, Math.max(arriba, innerHeight / 2)));
  (r || window).scrollBy({ top: d, behavior: quieto ? 'auto' : 'smooth' });
}

function mira(cambios) {
  if (cambios.every(c => boton && (c.target === boton || [...c.addedNodes, ...c.removedNodes].every(n => n === boton)))) return;
  const c = document.querySelector('.entre-caja') || document.querySelector(CAJAS);
  if (!c) { caja = null; return aviso(); }
  const nueva = c !== caja; caja = c;
  // Una pregunta nueva se ve siempre desde arriba, aunque la anterior se dejara desplazada
  if (nueva && !rueda(c) && !c.matches('.leccion-nueva')) scrollTo(0, 0);
  if (nueva || !escribiendo()) {
    const pista = !nueva && cambios.some(x => x.target.matches?.('.fb')) && c.querySelector('.fb.pista');
    // En la misma pregunta solo se aprieta más, nunca se agranda: los botones no bailan bajo el dedo
    if (!c.querySelector('#next,.fb .seguir,.mesa')) ajusta(c, nueva ? 0 : +(c.dataset.encaja || 0));
    if (pista) pista.scrollIntoView({ block: 'nearest' });
  }
  aviso();
}

if (typeof document !== 'undefined' && document.body && typeof MutationObserver !== 'undefined') {
  new MutationObserver(mira).observe(document.body, { childList: true, subtree: true });
  const otra = () => { if (caja && caja.isConnected && !escribiendo()) { if (!caja.querySelector('#next,.fb .seguir,.mesa')) ajusta(caja, 0); aviso(); } };
  addEventListener('resize', otra); document.fonts?.ready.then(otra);
  addEventListener('scroll', aviso, { passive: true, capture: true });
}
