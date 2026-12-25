// Cuánto lee la app en voz alta. Hay cuatro niveles y cada jugador tiene el suyo (se cambia en Familia):
// 0 nada, solo lo que hay que escuchar en inglés · 1 al tocar un altavoz · 2 lo justo: además, la idea de un tema nuevo, la pista y
// qué hay que hacer · 3 todo: también preguntas, respuestas y pantallas. En 1.º y 2.º viene puesto «lo justo»; en los demás, nada.
import { icon } from './art.js';
import { cursoActual } from './progress.js';
import { decir, calla, paraVoz } from './speech.js';
import { isMuted } from './audio.js';

const clave = () => { const p = localStorage.getItem('learn-and-play-profile'); return 'lp-voz' + (p ? '-' + p : ''); };
export const NADA = 0, TOCA = 1, JUSTO = 2, TODO = 3;
export const NIVELES_VOZ = [['Nada', 'Solo suena lo que hay que escuchar en inglés.'], ['Al tocar', 'Lee cuando toca un altavoz.'], ['Lo justo', 'Además, dice qué hay que hacer y las pistas.'], ['Todo', 'Lee también las preguntas y las respuestas. Para quien aún no lee.']];
const GUARDADO = { 0: NADA, 1: JUSTO, t: TOCA, 3: TODO }; // «0» y «1» son el no y el sí de antes de la v3.37
export const nivelVoz = () => { const v = localStorage.getItem(clave()); return v !== null && Object.hasOwn(GUARDADO, v) ? GUARDADO[v] : +cursoActual() <= 2 ? JUSTO : NADA; };
export const ponNivelVoz = n => localStorage.setItem(clave(), Object.keys(GUARDADO).find(k => GUARDADO[k] === +n) ?? '1');
export const conVoz = () => nivelVoz() > NADA;
// Lo que se lee solo, sin tocar nada, a partir del nivel que se diga. Calla si el sonido está quitado
export const avisa = (partes, desde = TODO, voz) => { if (nivelVoz() >= desde && !isMuted()) decir(partes, voz); };

// Lo que se puede escuchar en los menús. De cada uno se leen sus títulos y textos, en orden.
const TARJETAS = '.materia,.paso-b,.tema,.juego,.fila-b,.nivel-ahora,.sabidas li,.copa-banner,.aviso-logros,.cm-path li:not(.cm-curso),.proxima,.recoger,.materias button,.medallero li,.camp,.quien-l button,.damas-modos button,.damas-rivales button,.aj-lecciones button,.rb-sigue,.rb-mundo>summary,.rb-mios button,.ti-difs button';
const TITULOS = '.titulo>h2,.titulo>h3,.friends-stars h2';
const TEXTOS = 'h1,h2,h3,p,b,strong,small,.ya li';
const trozo = x => [paraVoz(x.textContent.replace(/v\d+\.\d+\.\d+/, '')), x.lang === 'en' ? 'en-GB' : 'es-ES'];
export function partesDe(el) {
  const l = [...el.querySelectorAll(TEXTOS)];
  return l.filter(x => !l.some(y => y !== x && y.contains(x))).map(trozo).filter(([t]) => t).slice(0, 2); // el título y una línea: lo demás son contadores
}
function altavoz(el, partes) {
  // Es un <span> porque muchas tarjetas ya son botones. El lector de pantalla no lo necesita: ya lee la tarjeta.
  const s = document.createElement('span'); s.className = 'oir'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = icon('speaker');
  s.onclick = e => {
    e.stopPropagation(); e.preventDefault();
    if (s.classList.contains('suena')) return calla(); // otro toque lo calla
    s.classList.add('suena'); decir(partes()).then(() => s.classList.remove('suena'));
  };
  el.append(s);
}
export function ponVoz(caja, siempre = false) {
  if (!siempre && !conVoz()) return;
  caja.querySelectorAll(TARJETAS).forEach(el => { const p = partesDe(el); altavoz(el, () => p); });
  caja.querySelectorAll(TITULOS).forEach(h => { const sig = h.nextElementSibling, p = [trozo(h), sig && sig.matches('p') && trozo(sig)].filter(x => x && x[0]); altavoz(h, () => p); });
}
