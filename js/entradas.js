// La entrada de cada juego (v4.5): un dibujo en marcha con el gesto que hay que hacer, una frase corta y un solo botón.
// Un niño que no lee puede jugar en dos toques: el juego y «Jugar». Las reglas completas siguen en Pausa > Cómo se juega.
import { artPath } from './art.js';

const T = 'stroke="var(--tinta)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const im = (s, x, y, t = 60) => `<image href="${artPath(s)}" x="${x - t / 2}" y="${y - t / 2}" width="${t}" height="${t}"/>`;
const caja = (x, y, w, h, c, r = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="var(--${c})" ${T}/>`;
const bola = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})" ${T}/>`;
const letra = (t, x, y, s = 30, c = 'tinta') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="var(--${c})" font-family="'Lilita One',system-ui">${t}</text>`;
const tablero = [0, 1, 2, 3, 4].flatMap(i => [0, 1, 2].map(j => `<rect x="${45 + i * 46}" y="${26 + j * 46}" width="46" height="46" fill="var(--${(i + j) % 2 ? 'amarc' : 'natura'})" stroke="var(--tinta)" stroke-width="3"/>`)).join('');
const tubo = (x, l) => `<path d="M${x - 24} 24V140Q${x - 24} 164 ${x} 164T${x + 24} 140V24" fill="var(--gris)" ${T}/>${l.map((c, i) => bola(x, 144 - i * 36, 16, c)).join('')}`;
const PADS = [[116, 60, 'rojo'], [204, 60, 'azul'], [116, 138, 'amar'], [204, 138, 'verde']], pads = PADS.map(([x, y, c]) => caja(x - 40, y - 35, 80, 70, c, 16)).join('');
const burbuja = (x, y, s) => `<circle cx="${x}" cy="${y}" r="34" fill="var(--cielo)" ${T}/>${im(s, x, y, 42)}`;
const carta = (x, s) => caja(x - 36, 46, 72, 98, s ? 'blanco' : 'morado') + (s ? im(s, x, 95, 54) : letra('?', x, 107, 38, 'blanco'));
const ficha = (x, y, n) => caja(x - 30, y - 30, 60, 60, n > 2 ? 'amar' : 'amarc') + letra(n, x, y + 11);
const estallido = (x, y) => `<g stroke="var(--amar)" stroke-width="6" stroke-linecap="round">${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(x + c * 24).toFixed(0)} ${(y + s * 24).toFixed(0)}L${(x + c * 42).toFixed(0)} ${(y + s * 42).toFixed(0)}"/>`; }).join('')}</g>`;

// f: la frase (está grabada: tools/voces); fijo: lo que no cambia; antes y luego: lo que hay antes y después del gesto; de y a: por dónde va el dedo (iguales: un toque)
export const ENTRADAS = {
  'Corta la fruta': { f: 'Desliza el dedo y corta la fruta. ¡Las bombas, no!', fijo: im('bomb', 268, 56, 56), antes: im('watermelon', 160, 96, 92), luego: `<g transform="translate(-26 10) rotate(-16 160 96)">${im('watermelon', 160, 96, 74)}</g><g transform="translate(30 -8) rotate(24 160 96)">${im('watermelon', 160, 96, 74)}</g>`, de: [70, 130], a: [240, 104] },
  Burbujas: { f: 'Toca las estrellas. ¡Las bombas, no!', fijo: burbuja(66, 66, 'bomb') + burbuja(258, 128, 'bomb'), antes: burbuja(160, 84, 'star'), luego: estallido(160, 84), de: [160, 136], a: [160, 92], toque: 1 },
  'Memoria de animales': { f: 'Busca las parejas iguales.', fijo: carta(64, 'dog-face') + carta(148), antes: carta(232), luego: carta(232, 'dog-face'), de: [276, 138], a: [232, 104], toque: 1 },
  'Simón dice': { f: 'Mira los colores y repite.', fijo: pads, antes: '', luego: `<rect x="164" y="25" width="80" height="70" rx="16" fill="var(--blanco)" opacity=".65"/>${estallido(204, 60)}`, de: [280, 138], a: [204, 66], toque: 1 },
  'Alimenta a la rana': { f: 'Corta la cuerda y da el caramelo a la rana.', fijo: caja(124, 6, 72, 14, 'naranja', 5) + im('frog', 160, 150, 72), antes: `<path d="M160 20V66" fill="none" ${T}/>${im('candy', 160, 82, 44)}`, luego: `<path d="M160 20V36" fill="none" ${T}/>${im('candy', 160, 118, 38)}`, de: [90, 52], a: [226, 44] },
  'Ordena las bolas': { f: 'Cada tubo, de un solo color.', fijo: tubo(90, ['azul', 'azul']) + tubo(230, ['rojo', 'rojo']), antes: bola(90, 72, 16, 'rojo'), luego: bola(230, 72, 16, 'rojo'), de: [90, 84], a: [230, 90] },
  2048: { f: 'Desliza y junta los números iguales.', fijo: caja(54, 56, 212, 78, 'gris', 16), antes: ficha(96, 95, 2) + ficha(224, 95, 2), luego: ficha(224, 95, 4), de: [96, 116], a: [224, 116] },
  Penaltis: { f: 'Desliza del balón a la portería.', fijo: `<path d="M70 92V18H250V92" fill="var(--cielo)" ${T}/><path d="M100 20V90M130 20V90M160 20V90M190 20V90M220 20V90M72 44H248M72 68H248" stroke="var(--blanco)" stroke-width="3"/>`, antes: im('soccer-ball', 160, 152, 48), luego: im('soccer-ball', 218, 46, 36), de: [160, 150], a: [222, 60] },
  Motocross: { f: 'Pulsa GAS para correr y llega a la meta.', fijo: `<path d="M0 150Q70 150 110 128T210 128L320 150V210H0Z" fill="var(--natura)" ${T}/>` + bola(270, 66, 34, 'verde') + letra('GAS', 270, 75, 24), antes: im('motorcycle', 50, 122, 66), luego: im('motorcycle', 170, 92, 66), de: [286, 138], a: [270, 78], toque: 1 },
  'Carreras de coches': { f: 'Gira con las flechas y sube al podio.', fijo: `<path d="M96 206L138 40H182L224 206Z" fill="var(--gris2)" ${T}/><path d="M160 46V200" stroke="var(--blanco)" stroke-width="5" stroke-dasharray="16 12"/>${bola(250, 146, 30, 'cielo')}<path d="M244 134l12 12-12 12" fill="none" ${T}/>`, antes: im('automobile', 142, 150, 58), luego: im('automobile', 184, 120, 58), de: [286, 176], a: [254, 156], toque: 1 },
  'Carrera de puentes': { f: 'Coge las fichas azules y haz tu puente.', fijo: `${caja(170, 60, 70, 150, 'cielo', 4)}${caja(40, 26, 34, 18, 'azul', 4)}${caja(94, 40, 34, 18, 'azul', 4)}<circle cx="72" cy="138" r="40" fill="var(--gris)" ${T}/>`, antes: bola(72, 138, 18, 'blanco'), luego: bola(92, 128, 18, 'blanco') + [172, 196, 220].map(x => caja(x, 112, 22, 26, 'azul', 3)).join(''), de: [72, 142], a: [94, 132] },
  Ajedrez: { f: 'Toca tu pieza y luego el círculo verde.', fijo: tablero + bola(206, 49, 11, 'verde'), antes: im('own:ajedrez', 114, 95, 44), luego: im('own:ajedrez', 206, 49, 44), de: [114, 104], a: [206, 62], toque: 1 },
  Damas: { f: 'Toca tu ficha y luego el círculo. ¡Salta para comer!', fijo: tablero + bola(206, 49, 11, 'verde'), antes: bola(114, 141, 17, 'amar') + bola(160, 95, 17, 'morado'), luego: bola(206, 49, 17, 'amar'), de: [114, 146], a: [206, 62], toque: 1 },
};
export function entradaHtml(titulo) {
  const e = ENTRADAS[titulo]; if (!e) return '';
  const [x, y] = e.de, [a, b] = e.a;
  return `<svg class="entrada" viewBox="0 0 320 206" aria-hidden="true" style="--x0:${x}px;--y0:${y}px;--x1:${a}px;--y1:${b}px">${e.fijo}<g class="e-antes">${e.antes}</g><g class="e-luego">${e.luego}</g>${e.toque ? '' : `<path class="e-rastro" d="M${x} ${y}L${a} ${b}"/>`}<g class="e-mano${e.toque ? ' e-tap' : ''}"><image href="${artPath('index-pointing-up')}" x="-31" y="-3" width="66" height="66"/></g></svg>`;
}
// Se enseña las tres primeras veces que se abre cada juego. Se apunta en este dispositivo
const K = 'lp-entradas', VECES = 3;
const vistas = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
export const tocaEntrada = t => !!ENTRADAS[t] && (vistas()[t] || 0) < VECES;
export function apuntaEntrada(t) { const v = vistas(); v[t] = (v[t] || 0) + 1; try { localStorage.setItem(K, JSON.stringify(v)); } catch {} }
