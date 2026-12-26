// Las escenas del taller de inventos: lo que hace cada máquina cuando funciona. Cada una se dibuja como está antes y, al acabar, sus piezas van solas a su sitio.
// Una pieza es [dibujo, x, y, tamaño, { cómo queda }, { cómo está antes }]: el dibujo es un archivo de assets (o un trozo de SVG centrado en 0,0) y lo que no cambia no se pone.
// Además de x e y valen r (giro, que al final es 0 si no se dice), s (escala), sx, sy y o (opacidad). La escena mide 320 x 100 y el suelo está en 82.
import { artPath } from './art.js';

const T = '#1d1440', K = `stroke="${T}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const FONDO = {
  campo: ['#aee3ff', '#9bd18b'], mar: ['#aee3ff', '#4dabf7'], noche: ['#2f2b66', '#4b6b57'], casa: ['#ffe8cc', '#d9a066'], teatro: ['#5f3dc4', '#c98f5a'], cueva: ['#bfe6ff', '#c2a878'],
};
const luz = (x, y, ancho, alto, giro = 0) => [`<path d="M0 0L${ancho} ${-alto}V${alto}Z" fill="#ffe066" opacity=".8"/>`, x, y, 0, { o: 1, r: giro }, { o: 0, r: giro }];
const bombillas = (l, r = 5) => l.map(([x, y], i) => [`<circle r="${r}" fill="${['#ffe066', '#ff8787', '#74c0fc'][i % 3]}" ${K}/>`, x, y, 0, { s: 1, o: 1 }, { s: .5, o: .25 }]);
const POZO = `<path d="M-26 30V6H26V30Z" fill="#adb5bd" ${K}/><path d="M-26 18H26M-8 6V18M10 18V30M-14 18V30M16 6V18" fill="none" ${K} stroke-width="2"/><path d="M-21 6V-36M21 6V-36" ${K} stroke-width="5"/><path d="M-32 -34L0 -54L32 -34Z" fill="#e8590c" ${K}/>`;
const CUBO = `<path d="M-9 -8H9L6 9H-6Z" fill="#74c0fc" ${K}/><path d="M-9 -8Q0 -22 9 -8" fill="none" ${K} stroke-width="2"/>`;
const TABLON = `<rect x="0" y="-4" width="74" height="8" rx="2" fill="#b5713a" ${K}/>`;
const NORIA = `<circle r="34" fill="none" ${K} stroke-width="5"/><path d="M-34 0H34M0 -34V34M-24 -24L24 24M24 -24L-24 24" ${K}/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${(Math.cos(i * Math.PI / 4) * 34).toFixed(1)}" cy="${(Math.sin(i * Math.PI / 4) * 34).toFixed(1)}" r="8" fill="${['#ff8787', '#ffd43b', '#69db7c', '#74c0fc'][i % 4]}" ${K}/>`).join('')}<circle r="6" fill="#fff" ${K}/>`;
const COFRE = `<rect x="-26" y="-14" width="52" height="30" rx="4" fill="#b5713a" ${K}/><rect x="-6" y="-14" width="12" height="14" rx="2" fill="#ffd43b" ${K}/>`;
const VENTILA = `<path d="M0 0Q-8 -30 8 -28Q18 -20 0 0Q30 -8 28 8Q20 18 0 0Q8 30 -8 28Q-18 20 0 0Q-30 8 -28 -8Q-20 -18 0 0Z" fill="#74c0fc" ${K}/><circle r="6" fill="#ffd43b" ${K}/>`;
const HORNO = `<rect x="-34" y="-34" width="68" height="64" rx="6" fill="#dee2e6" ${K}/><rect x="-24" y="-14" width="48" height="34" rx="4" fill="#495057" ${K}/><circle cx="-16" cy="-24" r="4" fill="#ff6b6b" ${K}/><circle cx="16" cy="-24" r="4" fill="#ff6b6b" ${K}/>`;
const FOCO = `<path d="M0 0V-50" ${K} stroke-width="6"/><rect x="-14" y="-64" width="28" height="16" rx="4" fill="#ced4da" ${K}/>`;
const telon = lado => `<path d="M0 -50H${lado * 82}V36Q${lado * 72} 44 ${lado * 62} 36T${lado * 41} 36T${lado * 20} 36T0 36Z" fill="#e03131" ${K}/><path d="M${lado * 20} -46V32M${lado * 41} -46V32M${lado * 62} -46V32" ${K} stroke-width="2"/>`;

export const ESCENAS = {
  // Engranajes: la rueda de la estrella tira de algo
  gi1: ['campo', [['sunflower', 44, 60, 44, { y: 54, s: 1.2 }], ['<rect x="-1.500" y="0" width="3" height="50" fill="#1d1440"/>', 220, 18, 0, { sy: .3 }], [CUBO, 220, 76, 0, { y: 42 }], [POZO, 220, 54, 0], ['farmer', 150, 62, 48], ['cow', 90, 66, 38, { x: 104 }]]],
  gi2: ['campo', [['<rect x="0" y="0" width="76" height="30" fill="#4dabf7"/>', 122, 80, 0], ['castle', 254, 48, 84], [TABLON, 200, 80, 0, { r: -180 }, { r: -98 }], ['horse-face', 40, 60, 40, { x: 176, y: 56 }]]],
  gi3: ['campo', [['<path d="M-6 0V-34H6V0Z" fill="#495057" stroke="#1d1440" stroke-width="3"/>', 206, 86, 0], [`<rect x="-92" y="-4" width="98" height="8" rx="4" fill="#fff" ${K}/><path d="M-80 0H-64M-48 0H-32M-16 0H0" stroke="#e03131" stroke-width="6"/>`, 206, 54, 0, { r: 78 }], ['delivery-truck', 62, 64, 52, { x: 268, y: 64 }, { sx: -1 }]]],
  gi4: ['campo', [['<path d="M0 -36L-26 36M0 -36L26 36" stroke="#1d1440" stroke-width="6" stroke-linecap="round"/>', 200, 50, 0], [NORIA, 200, 46, 0, { r: 360 }], ['boy', 60, 66, 36, { y: 56 }], ['girl', 98, 66, 36, { y: 58 }], ['admission-tickets', 78, 26, 26]]],
  gi5: ['teatro', [['woman-dancing', 160, 52, 58, { s: 1.15 }, { s: .8 }], ['musical-note', 110, 32, 24, { y: 22, o: 1 }, { o: 0 }], ['musical-note', 212, 34, 24, { y: 22, o: 1 }, { o: 0 }], [telon(1), 78, 40, 0, { sx: .2 }], [telon(-1), 242, 40, 0, { sx: .2 }], [`<path d="M60 -46H260V-32H60Z" fill="#c92a2a" ${K}/>`, 0, 46, 0]]],
  gi6: ['mar', [['<rect x="-1.500" y="0" width="3" height="44" fill="#1d1440"/>', 124, 48, 0, { sy: .15 }], ['anchor', 124, 92, 26, { y: 62 }], ['ship', 160, 50, 72, { x: 166 }], ['tropical-fish', 236, 91, 20, { x: 284 }], ['desert-island', 286, 62, 46]]],
  gi7: ['campo', [[`<path d="M-4 6V-70H40V6" fill="#ced4da" ${K}/><rect x="6" y="-58" width="24" height="24" fill="#ffe066" ${K}/>`, 220, 78, 0], ['old-woman', 238, 33, 22], ['<rect x="-1.500" y="0" width="3" height="56" fill="#1d1440"/>', 194, 6, 0, { sy: .28 }], [`<path d="M-18 -16V18H18V-16Z" fill="#ffd8a8" ${K}/><path d="M-18 -16L0 -24L18 -16" fill="none" ${K} stroke-width="2"/>`, 194, 66, 0, { y: 42 }], ['cat-face', 194, 62, 26, { y: 36 }], ['dog-face', 84, 66, 38]]],
  gi8: ['campo', [[`<path d="M-30 6H34M-6 6V-46M-6 -10H10" ${K} stroke-width="6"/>`, 190, 78, 0], ['cloud', 60, 24, 34], ['fire', 208, 88, 26, { y: 76, o: 1, r: 180 }, { o: 0, r: 180 }], ['rocket', 214, 62, 54, { r: -45, y: 38 }, { r: 45 }], ['astronaut', 110, 62, 42]]],
  // Balancín: con la fuerza igual a los dos lados, algo se levanta o se queda recto
  pa1: ['cueva', [['gem-stone', 200, 64, 30, { y: 34, s: 1.2 }, { s: .7 }], [`<path d="M0 0V-10Q0 -24 26 -24T52 -10V0Z" fill="#c98f5a" ${K}/>`, 174, 54, 0, { r: -70 }], [COFRE, 200, 66, 0], ['pirate-flag', 270, 44, 48], ['parrot', 90, 58, 44, { y: 48 }]]],
  pa2: ['cueva', [[`<path d="M-56 40Q-60 -40 0 -44Q60 -40 56 40Z" fill="#868e96" ${K}/><path d="M-26 40Q-28 -14 0 -16Q28 -14 26 40Z" fill="${T}"/>`, 200, 46, 0], ['bear', 200, 66, 36, { x: 200, y: 62, s: 1.1 }, { s: .6 }], ['rock', 200, 64, 62, { x: 284, y: 68, s: .8 }], ['honey-pot', 80, 68, 32]]],
  pa3: ['campo', [['<rect x="0" y="0" width="86" height="30" fill="#4dabf7"/>', 118, 80, 0], [`<rect x="-52" y="-4" width="104" height="8" rx="2" fill="#b5713a" ${K}/>`, 161, 78, 0, {}, { r: 22 }], ['goat', 60, 58, 44, { x: 226 }, { sx: -1 }], ['leaf-fluttering-in-wind', 278, 64, 30]]],
  pa4: ['mar', [['shark', 60, 92, 30, { x: 20 }], ['ship', 170, 52, 78, { y: 48 }, { r: 24 }], ['spouting-whale', 276, 74, 40, { y: 66 }]]],
  pa5: ['campo', [['automobile', 180, 62, 68, { y: 50 }], [`<path d="M-46 0L46 -14" ${K} stroke-width="7"/><path d="M-14 12L-4 -6L8 12Z" fill="#8c6bd6" ${K}/>`, 120, 74, 0, { r: 0 }, { r: 16 }], ['wheel', 270, 72, 26, { x: 206, y: 74, r: -180 }], ['construction-worker', 62, 58, 44]]],
  pa6: ['casa', [[`<rect x="-34" y="0" width="68" height="7" rx="3" fill="#ced4da" ${K}/>`, 110, 58, 0, { x: 196 }, { r: 18 }], ['birthday-cake', 110, 38, 40, { x: 196 }, { r: 18 }], ['cook', 60, 60, 48], ['boy', 262, 62, 40, { y: 54 }], ['party-popper', 300, 30, 26, { o: 1, s: 1.2 }, { o: 0 }]]],
  pa7: ['campo', [['<path d="M20 0H300" stroke="#1d1440" stroke-width="4"/><path d="M20 0V40M300 0V40" stroke="#1d1440" stroke-width="7" stroke-linecap="round"/>', 0, 58, 0], ['monkey-face', 70, 38, 36, { x: 262 }, { r: 20 }], [`<rect x="-34" y="-3" width="68" height="6" rx="3" fill="#ffd43b" ${K}/>`, 70, 48, 0, { x: 262 }, { r: 20 }], ['banana', 296, 32, 26], ['clapping-hands', 160, 80, 26, { s: 1.4 }]]],
  pa8: ['campo', [['cloud', 262, 22, 38, { x: 210 }], ['airplane', 110, 60, 62, { x: 236, y: 38 }, { r: 100 }], ['pilot', 40, 60, 44]]],
  // Circuitos: la corriente pone algo en marcha
  ci1: ['noche', [luz(214, 32, 200, 30, 180), ['own:lighthouse', 226, 48, 84], ['sailboat', 60, 68, 42, { x: 110 }]]],
  ci2: ['noche', [luz(170, 64, 160, 14), luz(170, 70, 160, 18), ['automobile', 140, 60, 72, {}, { sx: -1 }], ['deer', 284, 58, 42, { x: 296 }]]],
  ci3: ['casa', [['hot-face', 80, 54, 50, { o: 0 }], ['smiling-face-with-smiling-eyes', 80, 54, 50, { o: 1 }, { o: 0 }], ['<path d="M0 0V34M-20 36H20" stroke="#1d1440" stroke-width="7" stroke-linecap="round"/>', 214, 46, 0], [VENTILA, 214, 42, 0, { r: 1080 }], ['dashing-away', 150, 42, 34, { o: 1, x: 134 }, { o: 0, sx: 1 }]]],
  ci4: ['noche', [['christmas-tree', 160, 46, 88], ...bombillas([[146, 44], [174, 54], [160, 64], [138, 68], [184, 70]]), ['wrapped-gift', 224, 70, 34], ['snowman', 78, 58, 50]]],
  ci5: ['casa', [[`<rect x="-24" y="-36" width="48" height="68" rx="6" fill="#495057" ${K}/><circle cy="-18" r="9" fill="#ced4da" ${K}/><circle cy="12" r="15" fill="#ced4da" ${K}/>`, 74, 48, 0, { s: 1.08 }], ['musical-notes', 126, 30, 32, { o: 1, y: 22 }, { o: 0 }], ['woman-dancing', 190, 56, 54, { r: 12 }], ['person-elf', 254, 58, 48, { r: -12 }]]],
  ci6: ['casa', [[HORNO, 170, 48, 0], ['<rect x="-23" y="-13" width="46" height="32" rx="3" fill="#ff922b"/>', 170, 48, 0, { o: 1 }, { o: 0 }], ['pizza', 170, 52, 26, { s: 1.15 }, { s: .85 }], ['cook', 90, 56, 52], ['face-savoring-food', 260, 54, 42, { s: 1.15 }]]],
  ci7: ['casa', [['own:robot', 180, 64, 62, { r: 0, y: 50 }, { r: 80 }], ['high-voltage', 236, 34, 30, { o: 1, s: 1.2 }, { o: 0 }], ['cat-face', 70, 64, 36, { x: 90, y: 58 }]]],
  ci8: ['noche', [luz(60, 20, 90, 22, 40), luz(160, 20, 80, 24, 90), luz(260, 20, 90, 22, 140), [FOCO, 50, 84, 0], [FOCO, 160, 84, 0, {}, { o: .95 }], [FOCO, 270, 84, 0], ['soccer-ball', 120, 78, 22, { x: 210, r: 360 }], ['trophy', 230, 76, 26, { s: 1.2 }]]],
};
const mueve = ({ x, y, r = 0, s = 1, sx = 1, sy = 1 }) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${+(s * sx).toFixed(3)},${+(s * sy).toFixed(3)})`;
export const pieza = ([d, x, y, t, va = {}, de = {}]) => { const a = { x, y, ...de }, b = { ...a, r: 0, ...va }; return `<g class="ac" style="--a:${mueve(a)};--b:${mueve(b)};--oa:${a.o ?? 1};--ob:${b.o ?? 1}">${d[0] === '<' ? d : `<image href="${artPath(d)}" x="${-t / 2}" y="${-t / 2}" width="${t}" height="${t}"/>`}</g>`; };
export const hayEscena = id => !!ESCENAS[id];
export function escena(id, hecho = false) {
  const [f, l] = ESCENAS[id], [cielo, suelo] = FONDO[f];
  return `<svg class="iv-esc ${hecho ? 'hecho' : ''}" viewBox="0 0 320 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="100" fill="${cielo}"/><rect y="82" width="320" height="18" fill="${suelo}"/>${l.map(pieza).join('')}</svg>`;
}
// Las metas de la máquina loca: cómo están antes y después de que llegue la bola
const bolo = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-7 26Q-13 8 -5 -6Q-9 -22 0 -24Q9 -22 5 -6Q13 8 7 26Z" fill="#fff" ${K} stroke-width="4"/><path d="M-5 -6H5" stroke="#e03131" stroke-width="5"/></g>`;
const caja = (a, b) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="no">${a}</g><g class="si">${b}</g></svg>`, foto = (s, t = 88, o = '') => `<image href="${artPath(s)}" x="${(100 - t) / 2}" y="${(100 - t) / 2}" width="${t}" height="${t}" ${o}/>`;
const AGUJERO = `<ellipse cx="50" cy="82" rx="42" ry="13" fill="${T}"/><path d="M72 80V16" ${K} stroke-width="6"/><path d="M72 16L34 30L72 44Z" fill="#e03131" ${K} stroke-width="5"/>`, JAULA = '<path d="M16 90V44Q16 10 50 10T84 44V90Z M33 90V18M50 90V10M67 90V18" fill="none" stroke="#1d1440" stroke-width="6" stroke-linejoin="round"/>';
const METAS = {
  lo1: () => caja(AGUJERO, `${AGUJERO}<circle cx="46" cy="74" r="13" fill="#d92b45" ${K} stroke-width="5"/>`),
  lo2: () => caja(foto('bell'), `<g transform="rotate(-22 50 50)">${foto('bell')}</g><path d="M8 30Q2 44 8 58M92 30Q98 44 92 58" fill="none" ${K} stroke-width="6"/>`),
  lo3: () => caja(foto('basket'), `<circle cx="50" cy="34" r="16" fill="#d92b45" ${K} stroke-width="5"/>${foto('basket')}`),
  lo4: () => caja(bolo(24, 64, 0) + bolo(76, 64, 0) + bolo(50, 58, 0), bolo(26, 78, -80) + bolo(76, 76, 76) + bolo(50, 46, 35)),
  lo5: () => caja(foto('balloon'), foto('party-popper')),
  lo6: () => caja(`<circle cx="50" cy="50" r="46" fill="#554d78"/>${foto('light-bulb', 78, 'opacity=".45"')}`, `<circle cx="50" cy="50" r="48" fill="#ffe066"/>${foto('light-bulb', 78)}`),
  lo7: () => caja(foto('parrot', 56) + JAULA, foto('parrot', 92)),
  lo8: () => caja(foto('rocket', 84), `<g transform="translate(6 -8)">${foto('rocket', 84)}</g><g transform="translate(-32 34) rotate(225 50 50)">${foto('fire', 40)}</g>`),
};
export const metaDe = id => METAS[id]?.();
