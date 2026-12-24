// Voz en los menús para quien aún no lee con soltura: un altavoz en cada tarjeta y el nombre de cada pestaña al tocarla.
// Viene puesta en 1.º y 2.º; la familia puede encenderla o apagarla para cada jugador.
import { icon } from './art.js';
import { cursoActual } from './progress.js';
import { decir, paraVoz } from './speech.js';
import { isMuted } from './audio.js';

const clave = () => { const p = localStorage.getItem('learn-and-play-profile'); return 'lp-voz' + (p ? '-' + p : ''); };
export const conVoz = () => { const v = localStorage.getItem(clave()); return v === '1' || v === '0' ? v === '1' : +cursoActual() <= 2; };
export const cambiaVoz = () => localStorage.setItem(clave(), conVoz() ? '0' : '1');
// Avisos que se leen solos, sin tocar el altavoz: callan si el sonido está quitado
export const avisa = partes => { if (conVoz() && !isMuted()) decir(partes); };

// Lo que se puede escuchar en los menús. De cada uno se leen sus títulos y textos, en orden.
const TARJETAS = '.materia,.paso-b,.tema,.juego,.fila-b,.nivel-ahora,.sabidas li,.copa-banner,.aviso-logros,.cm-path li:not(.cm-curso),.proxima,.recoger,.materias button,.medallero li,.camp,.quien-l button,.damas-modos button,.damas-rivales button,.aj-lecciones button,.rb-sigue,.rb-mundo>summary,.rb-mios button,.ti-difs button';
const TITULOS = '.titulo>h2,.titulo>h3,.friends-stars h2';
const TEXTOS = 'h1,h2,h3,p,b,strong,small,.ya li';
const trozo = x => [paraVoz(x.textContent.replace(/v\d+\.\d+\.\d+/, '')), x.lang === 'en' ? 'en-GB' : 'es-ES'];
export function partesDe(el) {
  const l = [...el.querySelectorAll(TEXTOS)];
  return l.filter(x => !l.some(y => y !== x && y.contains(x))).map(trozo).filter(([t]) => t);
}
function altavoz(el, partes) {
  // Es un <span> porque muchas tarjetas ya son botones. El lector de pantalla no lo necesita: ya lee la tarjeta.
  const s = document.createElement('span'); s.className = 'oir'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = icon('speaker');
  s.onclick = e => { e.stopPropagation(); e.preventDefault(); decir(partes()); };
  el.append(s);
}
export function ponVoz(caja, siempre = false) {
  if (!siempre && !conVoz()) return;
  caja.querySelectorAll(TARJETAS).forEach(el => { const p = partesDe(el); altavoz(el, () => p); });
  caja.querySelectorAll(TITULOS).forEach(h => { const sig = h.nextElementSibling, p = [trozo(h), sig && sig.matches('p') && trozo(sig)].filter(x => x && x[0]); altavoz(h, () => p); });
}
