// Lo que da vida a las lecciones (v4.4): el héroe que pregunta con su bocadillo, y el final con una escena, una frase, un premio y el paso siguiente.
import { load, PREMIO_PLAN } from './progress.js';
import { characterArt } from './characters.js';
import { personajeDe } from './panel.js';
import { escenaFinal } from './valle.js';
import { icon } from './art.js';
import { sfx } from './audio.js';

// ---------- La pregunta la hace el héroe ----------
export const pide = html => `<div class="pide"><span class="pide-h" aria-hidden="true">${characterArt(personajeDe(load()), 'hero-art')}</span><div class="bocadillo">${html}</div></div>`;
// Cómo reacciona: salta al acertar, ladea la cabeza con la pista o el fallo. El sonido va con el gesto
export function reacciona(el, que) {
  const h = el.querySelector('.pide-h');
  if (h) { h.classList.remove('bien', 'casi'); void h.offsetWidth; h.classList.add(que); }
  sfx(que === 'bien' ? 'good' : 'casi');
}

// ---------- El final ----------
// Qué toca después lo sabe app.js, que lo da al arrancar: () => ({ b: texto del botón, ir: función })
let siguiente = () => null;
export const ponSiguiente = f => { siguiente = f; };
const COLORES = ['amar', 'rojo', 'azul', 'morado', 'cielo'];
const confeti = () => `<span class="confeti-f" aria-hidden="true">${[...Array(24)].map((_, i) => `<i style="--x:${(i * 37 + 9) % 100}%;--t:${(i * 7 % 12) / 10}s;--g:${i * 53 % 360}deg;background:var(--${COLORES[i % COLORES.length]})"></i>`).join('')}</span>`;

// m: la materia, 'mision' o 'repaso'; frase: una sola; mas: lo demás, plegado; otra: { b, ir, antes } para repetir (antes: es lo que se propone)
export function pantallaFinal(el, { m, curso, titulo, frase, luces = 0, estrellas, minutos = 0, plan = false, reto = false, diplomas = [], mas = '', volver, back, otra = null, clase = 'game-screen' }) {
  const p = load(), s = siguiente(), sigue = s && { ...s, id: 'sigue' }, repite = otra && { ...otra, id: 'again' };
  const [a, b] = repite && (repite.antes || !sigue) ? [repite, sigue] : [sigue, repite], total = estrellas + (plan ? PREMIO_PLAN : 0);
  const boton = (x, cls) => x ? `<button id="${x.id}" class="${cls}">${x.b}</button>` : '';
  el.innerHTML = `<section class="${clase} final">${escenaFinal({ p, m, curso, luces, titulo, heroe: characterArt(personajeDe(p), 'hero-art') })}${confeti()}
    <div class="final-pie"><p class="resumen">${frase}</p>
    ${total || minutos || diplomas.length ? `<p class="final-premio"><span>${icon('star', 'art-icon', 'estrellas')} +${total}</span>${minutos ? `<span>${icon('stopwatch')} +${minutos} min</span>` : ''}${reto ? `<span>${icon('trophy')} Reto</span>` : ''}${diplomas.map(d => `<span>${icon('scroll')} Diploma: ${d.n}</span>`).join('')}</p>` : ''}
    ${boton(a, 'play-big')}<div class="row">${boton(b, 'ghost')}<button id="back" class="${a ? 'ghost' : 'play-big'}">${volver}</button></div>
    ${mas ? `<details class="ver-mas"><summary>Ver más</summary>${mas}</details>` : ''}</div></section>`;
  [a, b].forEach(x => { if (x) el.querySelector('#' + x.id).onclick = x.ir; });
  el.querySelector('#back').onclick = back;
  window.scrollTo({ top: 0 });
  sfx('win');
}
