// Cuánto lee la app en voz alta. Hay cuatro niveles y cada jugador tiene el suyo (se cambia en Familia):
// 0 nada, solo lo que hay que escuchar en inglés · 1 al tocar un altavoz · 2 lo justo: además, la idea de un tema nuevo, la pista y
// qué hay que hacer · 3 todo: también preguntas, respuestas y pantallas. En 1.º y 2.º viene puesto «lo justo»; en los demás, nada.
import { icon } from './art.js';
import { cursoActual } from './progress.js';
import { decir, calla, paraVoz } from './speech.js';
import { isMuted } from './audio.js';

const clave = () => { const p = localStorage.getItem('learn-and-play-profile'); return 'lp-voz' + (p ? '-' + p : ''); };
export const NADA = 0, TOCA = 1, JUSTO = 2, TODO = 3;
export const NIVELES_VOZ = [['Nada', 'Solo suena lo que hay que escuchar en inglés.'], ['Al tocar', 'Lee cuando toca un altavoz o mantiene pulsado un dibujo.'], ['Lo justo', 'Además, dice qué hay que hacer y las pistas.'], ['Todo', 'Lee también las preguntas y las respuestas. Para quien aún no lee.']];
const GUARDADO = { 0: NADA, 1: JUSTO, t: TOCA, 3: TODO }; // «0» y «1» son el no y el sí de antes de la v3.37
export const nivelVoz = () => { const v = localStorage.getItem(clave()); return v !== null && Object.hasOwn(GUARDADO, v) ? GUARDADO[v] : +cursoActual() <= 2 ? JUSTO : NADA; };
export const ponNivelVoz = n => localStorage.setItem(clave(), Object.keys(GUARDADO).find(k => GUARDADO[k] === +n) ?? '1');
export const conVoz = () => nivelVoz() > NADA;
// Lo que se lee solo, sin tocar nada, a partir del nivel que se diga. Calla si el sonido está quitado
export const avisa = (partes, desde = TODO, voz) => { if (nivelVoz() >= desde && !isMuted()) decir(partes, voz); };

// Lo que se puede escuchar en los menús. De cada uno se leen sus títulos y textos, en orden.
const TARJETAS = '.mapa-d summary,.diplomas button,.lugar,.puesto,.a-calle,.parada,.paso-b,.tema,.juego,.fila-b,.nivel-ahora,.sabidas li,.copa-banner,.aviso-logros,.cm-path li:not(.cm-curso),.proxima,.recoger,.materias button,.medallero li,.camp,.quien-l button,.damas-modos button,.damas-rivales button,.aj-lecciones button,.rb-sigue,.rb-mundo>summary,.rb-mios button,.ti-difs button';
const TEXTOS = 'h1,h2,h3,p,b,strong,small,.ya li';
const trozo = x => [paraVoz(x.textContent.replace(/v\d+\.\d+\.\d+/, '')), x.lang === 'en' ? 'en-GB' : 'es-ES'];
export function partesDe(el) {
  const l = [...el.querySelectorAll(TEXTOS)];
  return l.filter(x => !l.some(y => y !== x && y.contains(x))).map(trozo).filter(([t]) => t).slice(0, 2); // el título y una línea: lo demás son contadores
}
// Un altavoz por pantalla (v4.3), en su título: lee el título y después las tarjetas, una a una y marcando la que suena. Otro toque lo calla.
// Mantener pulsada una tarjeta la lee solo a ella.
let turno = 0;
const para = () => { turno++; document.querySelectorAll('.leyendo,.oir.suena').forEach(x => x.classList.remove('leyendo', 'suena')); };
async function lee(el, partes, mio) {
  if (mio !== turno) return;
  if (el.matches(TARJETAS)) { el.classList.add('leyendo'); if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
  await decir(partes); el.classList.remove('leyendo');
}
export function ponVoz(caja, siempre = false) {
  if (!siempre && !conVoz() || caja.querySelector('#oir-paso')) return; // Hoy ya lleva el suyo, junto a lo que toca hacer
  const h = [...caja.querySelectorAll('h1,h2,h3')].find(x => !x.closest(TARJETAS)); if (!h) return;
  const sig = h.nextElementSibling, titulo = [trozo(h), sig && sig.matches('p') && trozo(sig)].filter(x => x && x[0]);
  // Es un <span> sin nombre: el lector de pantalla no lo necesita, ya lee la página
  const s = document.createElement('span'); s.className = 'oir'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = icon('speaker');
  s.onclick = async e => {
    e.stopPropagation(); e.preventDefault();
    if (s.classList.contains('suena')) { para(); return calla(); }
    para(); const mio = turno; s.classList.add('suena');
    await lee(h, titulo, mio);
    for (const el of caja.querySelectorAll(TARJETAS)) if (mio === turno && el.isConnected && el.offsetParent && !el.closest('details:not([open])')) await lee(el, partesDe(el), mio);
    if (mio === turno) para();
  };
  h.append(s);
}
if (typeof document !== 'undefined' && document.addEventListener) {
  const PULSA = 550; let reloj = 0, x0 = 0, y0 = 0, leida = false;
  const suelta = () => { clearTimeout(reloj); reloj = 0; };
  document.addEventListener('pointerdown', e => {
    suelta(); leida = false; if (!e.target.closest || e.target.closest('.oir')) return;
    if (document.querySelector('.leyendo,.oir.suena')) { para(); calla(); } // tocar en cualquier sitio la calla
    const el = e.target.closest(TARJETAS); if (!el || !conVoz()) return;
    x0 = e.clientX; y0 = e.clientY; reloj = setTimeout(() => { leida = true; para(); lee(el, partesDe(el), turno); }, PULSA);
  }, true);
  document.addEventListener('pointermove', e => { if (reloj && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) suelta(); }, true);
  for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, suelta, true);
  document.addEventListener('click', e => { if (leida) { leida = false; e.preventDefault(); e.stopPropagation(); } }, true); // escuchar no es entrar
  document.addEventListener('contextmenu', e => { if (conVoz() && e.target.closest && e.target.closest(TARJETAS)) e.preventDefault(); });
}
