// Todo el inglés en un sitio: el camino (camino.js), las palabras por temas, los cuentos y los sonidos.
import { cursoTema } from './temario/ingles.js';
import { cuentosDe, cuentoHtml } from './stories.js';
import { icon } from './art.js';

export const ZONAS = [['camino', 'map', 'Camino'], ['palabras', 'letters', 'Palabras'], ['cuentos', 'book', 'Cuentos'], ['sonidos', 'speaker', 'Sonidos']];
const SUYOS = 6;

// Temas a la vista: los de su curso y, si son pocos, los anteriores más cercanos. El resto, tras «Ver más».
export function temasDe(temas, curso) {
  const l = temas.map(t => ({ t, c: cursoTema(t.words) })), orden = l.filter(x => x.c <= +curso).sort((a, b) => b.c - a.c);
  const suyos = orden.filter((x, i) => x.c === +curso || i < SUYOS), otros = orden.filter(x => !suyos.includes(x)), luego = l.filter(x => x.c > +curso).sort((a, b) => a.c - b.c);
  return { suyos: suyos.map(x => x.t), repasar: otros.map(x => x.t), luego: luego.map(x => x.t) };
}

export const pestanasIngles = zona => `<div class="pestanas" role="tablist" aria-label="Inglés">${ZONAS.map(([id, ic, t]) => `<button role="tab" data-zona="${id}" aria-selected="${id === zona}">${icon(ic)} ${t}</button>`).join('')}</div>`;
const mas = (id, texto, html, abierto) => html ? `<details class="ver-mas" data-mas="${id}" ${abierto ? 'open' : ''}><summary>${texto}</summary>${html}</details>` : '';

// dibujo(tema) -> clave del icono; abiertos: los «Ver más» que el niño dejó abiertos
export function zonaHtml(zona, temas, curso, dibujo, abiertos) {
  const tema = t => `<button class="tema" data-tema="${t.theme}">${icon(dibujo(t.theme))}<b>${t.title_es}</b></button>`;
  if (zona === 'palabras') {
    const { suyos, repasar, luego } = temasDe(temas, curso), grupo = (n, l) => l.length ? `<h3>${n}</h3><div class="temas">${l.map(tema).join('')}</div>` : '';
    return `<button class="fila-b" data-ir="mision:ingles">${icon('rocket')}<span><b>Misión de inglés</b><small>Mezcla palabras de todos los temas</small></span><em>▶</em></button>
      <div class="titulo"><h3>Tus temas</h3><p>Elige uno y juega con sus palabras.</p></div><div class="temas">${suyos.map(tema).join('')}</div>
      ${mas('palabras', 'Ver más temas', grupo('Para repasar', repasar) + grupo('Para más adelante', luego), abiertos.has('palabras'))}`;
  }
  if (zona === 'cuentos') {
    const [suyos, otros] = cuentosDe(curso);
    return `<div class="titulo"><h3>Tus cuentos</h3><p>Elige uno. Puedes tocar cada palabra para escucharla.</p></div><div class="temas">${suyos.map(cuentoHtml).join('')}</div>
      ${mas('cuentos', 'Ver más cuentos', `<div class="temas">${otros.map(cuentoHtml).join('')}</div>`, abiertos.has('cuentos'))}`;
  }
  return `<div class="nivel-ahora"><div><b>Sonidos del inglés</b><small>Escucha una palabra y elige su sonido.</small></div><button id="phonics" class="play-big">▶ Empezar</button></div>`;
}
