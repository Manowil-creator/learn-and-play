// Lo que se ve en las carreras de coches (v4.62): los coches con sus pilotos y los cuatro mundos, hechos con las piezas de coches-gl.js.
import { W, MURO, DS, mundo, curva } from './coches.js';
import { Malla, M4, mezcla, TINTA } from './coches-gl.js';
const mod = (a, n) => ((a % n) + n) % n, hash = n => { let h = Math.imul(n + 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; }, smooth = t => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
const B = '#ffffff';

// ---- El coche. El morro mira a +x y la derecha es +z ----
const RUEDA = { kart: [1.12, .42, .36], buggy: [1.15, .56, .4], clasico: [1.15, .48, .3], tiburon: [1.18, .43, .36], cohete: [1.05, .42, .36] };
export const ruedasDe = m => { const [x, r, a] = RUEDA[m] || RUEDA.kart; return { r, sitios: [[x, .84], [x, -.84], [-x, .88], [-x, -.88]], a }; };
export function mallaRueda(modelo, piel) { const { r, a } = ruedasDe(modelo), M = new Malla(); M.con(M4.rotX(Math.PI / 2), q => { q.tubo(0, -a / 2, 0, r, r, a, '#2b2733', { n: 10 }); q.tubo(0, a / 2, 0, r * .58, r * .5, .04, '#e8edf3', { n: 10 }); q.tubo(0, -a / 2 - .04, 0, r * .5, r * .58, .04, '#e8edf3', { n: 10 }); q.caja(0, a / 2 + .03, 0, r * .9, .04, .1, piel.a); q.caja(0, -a / 2 - .07, 0, r * .9, .04, .1, piel.a); }); return M; }
const CARA = { // cabezas de los rivales: [pelo, hocico, orejas]
  zum: M => { M.bola(0, .05, 0, .36, '#7ee06b', { ry: .4 }); M.bola(.3, .1, .13, .11, TINTA, { n: 6, m: 4 }); M.bola(.3, .1, -.13, .11, TINTA, { n: 6, m: 4 }); for (const z of [.2, -.2]) M.con(M4.por(M4.mueve(0, .35, z), M4.rotX(z)), q => { q.tubo(0, 0, 0, .03, .03, .28, '#7ee06b', { n: 5 }); q.bola(0, .32, 0, .08, '#ffd23f', { n: 6, m: 4, brillo: 1 }); }); },
  tiburon: M => { M.bola(0, .05, 0, .4, '#74889c', { ry: .4, abajo: '#f1f5f9' }); M.caja(-.05, .32, 0, .36, .34, .07, '#74889c', { s: .2, dx: -.16 }); ojos(M, .33); M.caja(.36, -.12, 0, .06, .07, .3, B); },
  husky: M => { M.bola(0, .05, 0, .38, '#5c6f8f', { ry: .38 }); M.bola(.2, -.02, 0, .26, B, { rz: .3 }); M.bola(.44, 0, 0, .08, TINTA, { n: 6, m: 4 }); for (const z of [.2, -.2]) M.tubo(-.02, .3, z, .13, .01, .3, '#5c6f8f', { n: 4 }); ojos(M, .36); },
  lobo: M => { M.bola(0, .05, 0, .38, '#6c757d', { ry: .38 }); M.caja(.36, -.14, 0, .36, .2, .26, '#dee2e6', { s: .8, t: .7 }); M.bola(.54, .06, 0, .08, TINTA, { n: 6, m: 4 }); for (const z of [.22, -.22]) M.tubo(-.02, .3, z, .14, .01, .34, '#6c757d', { n: 4 }); ojos(M, .33); },
};
const ojos = (M, x) => { for (const z of [.14, -.14]) { M.bola(x - .02, .14, z, .1, B, { n: 6, m: 4 }); M.bola(x + .06, .14, z, .05, TINTA, { n: 5, m: 4 }); } };
function cabeza(M, piel) {
  if (CARA[piel.piloto]) return CARA[piel.piloto](M);
  const { casco: k } = piel, c = k === 'dino' ? '#4ec46a' : k === 'gato' ? '#ff9f4a' : k === 'unicornio' ? '#ffffff' : piel.c;
  M.bola(0, .05, 0, .4, c, { ry: .4 }); M.caja(.24, -.06, 0, .3, .24, .56, '#2b2545', { s: .8, t: .9 }); M.caja(.375, .07, .1, .05, .07, .2, '#9fe6ff', { brillo: 1 });
  if (k === 'carrera') M.caja(-.05, .32, 0, .6, .16, .16, B, { s: .5 });
  if (k === 'estrella') { M.caja(0, .4, 0, .14, .2, .14, '#ffd23f'); for (let i = 0; i < 5; i++) M.con(M4.por(M4.mueve(0, .68, 0), M4.rotX(i * Math.PI * .4)), q => q.caja(0, .04, 0, .1, .22, .17, '#ffd23f', { t: .05 })); }
  if (k === 'gato') for (const z of [.22, -.22]) M.tubo(0, .3, z, .15, .01, .28, '#ff9f4a', { n: 4 });
  if (k === 'cresta') for (let i = 0; i < 5; i++) M.con(M4.rotZ(-.6 + i * .42), q => q.caja(0, .34, 0, .16, .34, .1, piel.a, { s: .4 }));
  if (k === 'dino') for (let i = 0; i < 4; i++) M.con(M4.rotZ(-.2 + i * .5), q => q.tubo(0, .36, 0, .12, .01, .24, '#ffd23f', { n: 4 }));
  if (k === 'unicornio') { M.con(M4.por(M4.mueve(.16, .38, 0), M4.rotZ(-.5)), q => q.tubo(0, 0, 0, .09, .01, .5, '#ffd23f', { n: 6 })); ['#ff8fc7', '#b67bff', '#5fd6ff'].forEach((q, i) => M.bola(-.18 - i * .1, .36 - i * .17, 0, .15, q, { n: 6, m: 4 })); }
  if (k === 'corona') { M.tubo(0, .36, 0, .28, .3, .14, '#ffc62e', { n: 8 }); for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4; M.tubo(Math.cos(a) * .25, .5, Math.sin(a) * .25, .09, .01, .18, '#ffc62e', { n: 4 }); } }
}
export function mallaCoche(piel) {
  const M = new Malla(), { c, d, a, p, modelo } = piel, g = '#c9d3df', o = '#2b2733';
  if (modelo === 'buggy') {
    M.caja(0, .42, 0, 2.3, .34, 1.05, c, { s: .94 }); M.caja(1.05, .56, 0, .8, .3, .8, d, { s: .5, t: .7, dx: -.15 }); M.caja(-.95, .6, 0, .7, .5, .9, d, { s: .7 });
    for (const z of [.52, -.52]) { M.con(M4.por(M4.mueve(-.72, .74, z), M4.rotZ(-.28)), q => q.caja(0, 0, 0, .11, 1.25, .11, a)); M.con(M4.por(M4.mueve(.62, .74, z), M4.rotZ(.42)), q => q.caja(0, 0, 0, .11, 1.3, .11, a)); M.caja(-.22, 1.88, z, .8, .11, .11, a); M.caja(1.3, .5, z * .7, .16, .24, .24, '#fff3b0', { brillo: 1 }); }
    M.caja(-.55, 1.88, 0, .11, .11, 1.1, a); M.caja(.12, 1.88, 0, .11, .11, 1.1, a); M.caja(1.5, .36, 0, .14, .16, 1.5, g); M.caja(-1.42, .4, 0, .14, .16, 1.4, g);
  } else if (modelo === 'clasico') {
    M.con(M4.rotZ(0), q => { q.caja(.75, .36, 0, 1.6, .56, .8, c, { s: .92, t: .8 }); q.caja(-.55, .36, 0, 1.4, .72, 1.12, c, { s: .86, t: .82 }); q.caja(.8, .93, 0, 1.3, .06, .22, a, { tapa: a }); });
    M.caja(1.58, .34, 0, .12, .6, .74, g); M.caja(-1.35, .5, 0, .34, .7, .7, d, { s: .5 }); for (const z of [.86, -.86]) { M.caja(1.12, .84, z, 1, .12, .42, d, { s: .7 }); M.caja(-1.15, .9, z, 1.05, .12, .42, d, { s: .7 }); M.bola(1.5, .92, z * .62, .19, '#fff3b0', { n: 7, brillo: 1 }); M.con(M4.por(M4.mueve(-.2, .42, z * .74), M4.rotZ(Math.PI / 2)), q => q.tubo(0, 0, 0, .08, .08, 1.1, g, { n: 6 })); }
    M.caja(.18, .98, 0, .08, .34, .9, '#9fe6ff', { dx: -.12, brillo: 1 });
  } else if (modelo === 'tiburon') {
    M.caja(.1, .3, 0, 3, .46, 1.1, c, { s: .8, t: .72 }); M.caja(1.35, .28, 0, .9, .34, .9, c, { s: .3, t: .5, dx: -.1 }); M.caja(1.5, .24, 0, .7, .12, .95, B, { s: .8 }); M.caja(-1.05, .7, 0, .8, .85, .12, d, { s: .3, dx: -.3 });
    for (const z of [.66, -.66]) { M.caja(-.1, .36, z, 1.1, .18, .5, d, { s: .5, dx: -.2 }); M.bola(1.18, .62, z * .55, .15, B, { n: 6, m: 4 }); M.bola(1.29, .63, z * .55, .08, TINTA, { n: 5, m: 4 }); }
    for (let i = 0; i < 5; i++) M.tubo(1.62, .22, -.32 + i * .16, .06, .01, -.001 + .14, B, { n: 4 });
  } else if (modelo === 'cohete') {
    M.con(M4.por(M4.mueve(-1.35, .62, 0), M4.rotZ(-Math.PI / 2)), q => { q.tubo(0, 0, 0, .46, .56, 1.5, B, { n: 10 }); q.tubo(0, 1.5, 0, .56, .42, .8, c, { n: 10 }); q.tubo(0, 2.3, 0, .42, .02, .75, c, { n: 10 }); q.tubo(0, -.3, 0, .52, .34, .3, o, { n: 10 }); q.tubo(0, .5, 0, .555, .575, .16, a, { n: 10 }); });
    for (const z of [1, -1]) M.con(M4.mueve(-1, .55, z * .5), q => q.caja(-.1, 0, z * .25, .9, .12, .6, c, { s: .4, dx: -.2 })); M.caja(-1.2, 1.05, 0, .7, .6, .12, c, { s: .3, dx: -.28 });
  } else {
    M.caja(.1, .28, 0, 2.9, .34, .72, c, { s: .96, t: .8 }); M.caja(1.35, .28, 0, .7, .3, .5, c, { s: .3, t: .6, dx: -.15 }); M.caja(1.6, .2, 0, .34, .1, 1.6, a); for (const z of [.77, -.77]) M.caja(1.6, .2, z, .4, .3, .08, d);
    for (const z of [.52, -.52]) M.caja(-.15, .28, z, 1.35, .38, .42, d, { s: .8, t: .7 }); M.caja(-.95, .5, 0, .85, .42, .56, c, { s: .6, t: .6, dx: -.05 }); M.caja(.62, .62, 0, .9, .05, .2, a);
    for (const z of [.45, -.45]) M.caja(-1.36, .5, z, .14, .5, .08, o); M.caja(-1.42, .98, 0, .5, .09, 1.7, a); for (const z of [.85, -.85]) M.caja(-1.42, .84, z, .56, .34, .07, d); for (const z of [.2, -.2]) M.con(M4.por(M4.mueve(-1.2, .46, z), M4.rotZ(Math.PI / 2)), q => q.tubo(0, 0, 0, .1, .13, .42, g, { n: 7 }));
  }
  // Piloto: tronco, brazos, volante y cabeza
  const y = modelo === 'cohete' ? 1 : modelo === 'buggy' ? .72 : .66, x = modelo === 'clasico' ? -.45 : -.3, tr = CARA[piel.piloto] ? a : p;
  M.caja(x, y, 0, .42, .52, .56, tr, { s: .8, t: .8 }); for (const z of [.3, -.3]) M.con(M4.por(M4.mueve(x + .08, y + .32, z), M4.rotZ(-1.25)), q => q.caja(0, 0, 0, .15, .5, .15, tr)); M.con(M4.por(M4.mueve(x + .56, y + .36, 0), M4.rotZ(.5)), q => q.caja(0, 0, 0, .07, .3, .46, o));
  M.con(M4.mueve(x + .02, y + .86, 0), q => cabeza(q, piel)); return M;
}
export function mallaCasco(piel) { const M = new Malla(); M.con(M4.mueve(0, .4, 0), q => cabeza(q, piel)); return M; }

// ---- Cosas sueltas de la pista ----
export const PIEZAS = {
  moneda: M => M.con(M4.rotX(Math.PI / 2), q => { q.tubo(0, -.09, 0, .62, .62, .18, '#ffc21a', { n: 12, brillo: 0, tapa: '#ffd94d' }); q.tubo(0, .09, 0, .36, .33, .05, '#fff3b0', { n: 5, brillo: 1 }); q.tubo(0, -.14, 0, .33, .36, .05, '#fff3b0', { n: 5, brillo: 1 }); }),
  conos: M => { M.caja(0, 0, 0, 1.1, .12, 1.1, '#e0561a'); M.tubo(0, .12, 0, .42, .28, .5, '#ff7b1c'); M.tubo(0, .62, 0, .28, .19, .3, B); M.tubo(0, .92, 0, .19, .07, .4, '#ff7b1c'); },
  barril: M => { for (const [y, h, c] of [[0, .4, '#e63946'], [.4, .4, B], [.8, .4, '#e63946'], [1.2, .3, B]]) M.tubo(0, y, 0, .85, .85, h, c, { n: 10 }); },
  caja: M => { M.caja(0, 0, 0, 1.9, 1.7, 1.9, '#d99a55', { tapa: '#e9b377' }); for (const z of [.96, -.96]) { M.caja(0, .1, z, 1.7, .22, .08, '#a86d32'); M.caja(0, 1.4, z, 1.7, .22, .08, '#a86d32'); } for (const x of [.96, -.96]) { M.caja(x, .1, 0, .08, .22, 1.7, '#a86d32'); M.caja(x, 1.4, 0, .08, .22, 1.7, '#a86d32'); } },
  pelota: M => { const l = ['#ff5964', B, '#3fa7ff', B, '#ffd23f', B]; M.grupo++; const r = 1.2, q = (i, j) => { const a = -i / 12 * Math.PI * 2, b = (j / 6 - .5) * Math.PI; return [Math.cos(a) * Math.cos(b) * r, r + Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r]; }; for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) { const c = l[i >> 1]; if (j) M.tri(q(i, j), q(i + 1, j), q(i + 1, j + 1), c); if (j < 5) M.tri(q(i, j), q(i + 1, j + 1), q(i, j + 1), c); } },
  sombrilla: M => { M.tubo(0, 0, 0, .09, .09, 2.6, B, { n: 6 }); M.grupo++; for (let i = 0; i < 10; i++) { const a = -i / 10 * Math.PI * 2, b = -(i + 1) / 10 * Math.PI * 2, p = [Math.cos(a) * 1.6, 2.2, Math.sin(a) * 1.6], q = [Math.cos(b) * 1.6, 2.2, Math.sin(b) * 1.6], c = i % 2 ? B : '#ff5964'; M.tri(p, q, [0, 3, 0], c); M.tri(q, p, [0, 2.3, 0], mezcla(c, TINTA, .25)); } },
  muneco: M => { M.bola(0, .8, 0, 1, B); M.bola(0, 2.05, 0, .68, B); M.con(M4.por(M4.mueve(-.6, 2.05, 0), M4.rotZ(Math.PI / 2)), q => q.tubo(0, 0, 0, .13, .01, .6, '#ff7b1c', { n: 6 })); for (const z of [.22, -.22]) M.bola(-.6, 2.25, z, .09, TINTA, { n: 5, m: 4 }); M.tubo(0, 2.55, 0, .62, .62, .1, TINTA); M.tubo(0, 2.65, 0, .42, .42, .5, TINTA, { n: 8 }); M.tubo(0, 1.42, 0, .62, .6, .2, '#e63946', { n: 8 }); },
  bloque: M => { M.caja(0, 0, 0, 2.2, 1.7, 2.2, '#8fd8f5', { s: .85, t: .85, tapa: '#d9f5ff' }); M.caja(.5, 1.7, -.3, .8, .5, .8, '#b8e9fb', { s: .7, t: .7, tapa: B }); },
  cactus: M => { M.tubo(0, 0, 0, .5, .44, 2.6, '#3ba676', { n: 7 }); M.bola(0, 2.6, 0, .44, '#3ba676', { n: 7, m: 4 }); for (const [z, y] of [[1, 1], [-1, .7]]) { M.con(M4.por(M4.mueve(0, y, 0), M4.rotX(z * Math.PI / 2)), q => q.tubo(0, .2, 0, .26, .26, .75, '#3ba676', { n: 6 })); M.tubo(0, y - .2, z * .95, .27, .24, 1, '#3ba676', { n: 6 }); } M.bola(0, 3, 0, .22, '#ff8fc7', { n: 6, m: 4 }); },
};
export const malla = (f, ...a) => { const M = new Malla(); f(M, ...a); return M; };

// ---- Los mundos ----
const LUZ = { sol: [.46, .78, .42], luz: '#ffffff', lejos: 330 };
export const AIRE = {
  playa: { ...LUZ, arriba: '#2f9df0', abajo: '#d4f3ff', mar: '#39bfdc', niebla: '#cdeffb', sombra: '#a9b4dc', via: ['#8a8ea6', '#82869e'], borde: ['#ff5964', '#ffffff'], arcen: ['#f7dfa0', '#f1d48c'], suelo: ['#8fd672', '#7fcb66', '#f7dfa0'], valla: ['#ffffff', '#3fa7ff'], corte: '#d9b26a', liquido: '#2fb4e0', linea: '#ffffff' },
  nieve: { ...LUZ, arriba: '#5aa9ee', abajo: '#eaf6ff', mar: '#dcebf8', niebla: '#e3f1fc', sombra: '#a3b6e6', via: ['#8290b4', '#7a88ac'], borde: ['#2f8fe4', '#ffffff'], arcen: ['#ffffff', '#e9f3fc'], suelo: ['#f6fbff', '#e6f0fa', '#d3e4f4'], valla: ['#e63946', '#ffffff'], corte: '#9cc8ea', liquido: '#57b9ea', linea: '#ffffff' },
  desierto: { ...LUZ, luz: '#fff6e0', arriba: '#38a5e8', abajo: '#ffe9bd', mar: '#eebb76', niebla: '#fbe0b0', sombra: '#c9a3b4', via: ['#a08c94', '#97838b'], borde: ['#e0561a', '#fff3d0'], arcen: ['#f0c078', '#e9b468'], suelo: ['#ecb566', '#e3a655', '#d98f4a'], valla: ['#c8643c', '#fff3d0'], corte: '#b9552f', liquido: '#8f3f2a', linea: '#fff3d0' },
  ciudad: { sol: [-.4, .8, .45], luz: '#dfe2ff', sombra: '#a3a8ec', lejos: 330, arriba: '#120f3d', abajo: '#7b4fb8', mar: '#2a2560', niebla: '#4a3a90', via: ['#474b76', '#42466f'], borde: ['#ff4fa8', '#3fe0ff'], arcen: ['#5b5f96', '#555990'], suelo: ['#3b3f74', '#363a6c', '#31356a'], valla: ['#ff4fa8', '#3fe0ff'], corte: '#2a2560', liquido: '#2f6fe4', linea: '#ffe066', noche: 1 },
};
const ventanas = (M, x, z, w, h, d, r) => { const cols = ['#ffe066', '#ffd23f', '#9fe6ff', '#ffb3dd']; for (const [ax, az, lx, lz, an] of [[0, d / 2 + .05, 1, 0, w], [0, -d / 2 - .05, -1, 0, w], [w / 2 + .05, 0, 0, -1, d], [-w / 2 - .05, 0, 0, 1, d]]) for (let y = 3; y < h - 2; y += 4.2) for (let k = -an / 2 + 1.8; k < an / 2 - 1.2; k += 3) { if (hash(Math.round(x * 7 + z * 13 + y * 31 + k * 17 + ax * 3 + az) + r) < .42) continue; const c = cols[Math.floor(hash(Math.round(x + z * 3 + y * 5 + k * 11)) * 4)], p = u => [x + ax + lx * (k + u), 0, z + az + lz * (k + u)], a = p(-.8), b = p(.8); M.cara([[a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + 2.2, b[2]], [a[0], y + 2.2, a[2]]], c, 1); } };
// Adornos de los lados: [lo que ocupa, a qué distancia mínima de la pista, dibujo(M, azar)]
const ADORNO = {
  palmera: [2, 17, (M, r) => { let x = 0, y = 0; const h = 5 + r * 3; for (let i = 0; i < 5; i++) { M.tubo(x, y, 0, .42 - i * .04, .36 - i * .04, h / 5 + .1, i % 2 ? '#a9713c' : '#bb8248', { n: 6 }); x += .12 * i * (r > .5 ? 1 : -1); y += h / 5; } for (let i = 0; i < 7; i++) M.con(M4.por(M4.mueve(x, y, 0), M4.rumbo(i * .9 + r)), q => { const c = i % 2 ? '#3fae5a' : '#55c46a'; q.grupo++; q.cara([[0, 0, .1], [1.6, .7, .55], [1.6, .75, 0], [0, .1, 0]], c); q.cara([[0, .1, 0], [1.6, .75, 0], [1.6, .7, -.55], [0, 0, -.1]], c); q.tri([1.6, .7, .55], [3.4, -.5, 0], [1.6, .75, 0], c); q.tri([1.6, .75, 0], [3.4, -.5, 0], [1.6, .7, -.55], c); q.tri([0, 0, .1], [1.6, .55, 0], [1.6, .7, .55], c); q.tri([0, 0, -.1], [1.6, .7, -.55], [1.6, .55, 0], c); q.tri([1.6, .7, .55], [1.6, .55, 0], [3.4, -.5, 0], c); q.tri([1.6, .7, -.55], [3.4, -.5, 0], [1.6, .55, 0], c); }); for (const z of [.3, -.3]) M.bola(x, y - .15, z, .28, '#8a5426', { n: 6, m: 4 }); }],
  tumbona: [2, 16, (M, r) => { PIEZAS.sombrilla(M); M.con(M4.mueve(1.8, 0, .6), q => { q.caja(0, .4, 0, 2.2, .16, .9, r > .5 ? '#ffd23f' : '#3fa7ff'); q.caja(-.9, .5, 0, .16, .8, .9, r > .5 ? '#ffd23f' : '#3fa7ff', { dx: -.4 }); q.caja(.8, 0, 0, .12, .4, .8, B); q.caja(-.8, 0, 0, .12, .4, .8, B); }); }],
  caseta: [4, 21, (M, r) => { const c = ['#ff8fc7', '#5fd6ff', '#ffd23f', '#8ee06b'][Math.floor(r * 4)]; M.caja(0, 0, 0, 4, 3.4, 3.6, c); M.caja(0, 0, 1.85, 1.3, 2.3, .12, B); M.prisma([[-2.5, 3.4, 2.3], [2.5, 3.4, 2.3], [2.5, 3.4, -2.3], [-2.5, 3.4, -2.3]], [[-2.5, 5.2, .05], [2.5, 5.2, .05], [2.5, 5.2, -.05], [-2.5, 5.2, -.05]], '#ff5964'); }],
  faro: [5, 34, M => { for (let i = 0; i < 5; i++) M.tubo(0, i * 3.4, 0, 2.5 - i * .25, 2.25 - i * .25, 3.4, i % 2 ? '#ff5964' : B, { n: 10 }); M.tubo(0, 17, 0, 1.9, 1.9, .4, TINTA, { n: 10 }); M.tubo(0, 17.4, 0, 1, 1, 1.8, '#fff3b0', { n: 8, brillo: 1 }); M.tubo(0, 19.2, 0, 1.6, .05, 1.5, '#ff5964', { n: 10 }); }],
  roca: [2.5, 17, (M, r) => { M.bola(0, .5, 0, 1.6 + r, '#a7adc0', { n: 6, m: 4, ry: 1.2 + r }); M.bola(1.6, .2, .9, 1 + r * .4, '#959bb0', { n: 6, m: 4 }); }],
  arbusto: [2, 16, (M, r) => { const c = r > .5 ? '#4fb85e' : '#3fa553'; M.bola(0, .6, 0, 1.3, c, { n: 7, m: 4 }); M.bola(1.1, .4, .5, .9, mezcla(c, B, .15), { n: 7, m: 4 }); }],
  pino: [2.4, 17, (M, r) => { const k = .8 + r * .7; M.tubo(0, 0, 0, .45 * k, .38 * k, 1.3 * k, '#7a4b2a', { n: 6 }); for (let i = 0; i < 3; i++) { const y = (1 + i * 1.6) * k, a = (2.3 - i * .55) * k; M.tubo(0, y, 0, a, a * .42, 1.5 * k, '#2f9165', { n: 8 }); M.tubo(0, y + 1.5 * k, 0, a * .55, i === 2 ? .02 : a * .3, (i === 2 ? 1 : .35) * k, B, { n: 8 }); } }],
  iglu: [4, 21, M => { M.bola(0, 0, 0, 3.2, '#ffffff', { n: 10, m: 6, ry: 3 }); M.con(M4.por(M4.mueve(2.6, 1, 0), M4.rotZ(-Math.PI / 2)), q => { q.tubo(0, 0, 0, 1.4, 1.4, 1.6, '#dcecf8', { n: 10, tapa: '#dcecf8' }); q.tubo(0, 1.6, 0, 1, 1, .06, '#33507f', { n: 10 }); }); }],
  cristal: [2.4, 18, (M, r) => { for (const [x, z, h, a] of [[0, 0, 4 + r * 2, .1], [1, .5, 2.6, .5], [-.9, .4, 2.2, -.5]]) M.con(M4.por(M4.mueve(x, 0, z), M4.rotZ(-a)), q => { q.tubo(0, 0, 0, .7, .8, h * .7, '#7fd3f7', { n: 5 }); q.tubo(0, h * .7, 0, .8, .02, h * .45, '#c4effe', { n: 5 }); }); }],
  muneco: [2, 17, M => PIEZAS.muneco(M)],
  cactus: [2, 17, (M, r) => M.con(M4.escala(1 + r * .8), q => PIEZAS.cactus(q))],
  mesa: [15, 44, (M, r) => { const h = 13 + r * 14; let y = 0, a = 13 + r * 5; ['#b9552f', '#cf6f3f', '#c2613a', '#e08a50'].forEach((c, i) => { const k = [.35, .25, .22, .18][i] * h; M.tubo(0, y, 0, a, a * .9, k, c, { n: 9, giro: r, tapa: '#eaa35f' }); y += k; a *= .84; }); }],
  huesos: [3, 19, M => { for (let i = 0; i < 4; i++) for (const z of [1, -1]) M.con(M4.por(M4.mueve(i * 1.3 - 2, 0, z * 1.2), M4.rotX(-z * .5)), q => q.caja(0, 0, 0, .3, 2.4 - Math.abs(i - 1.5) * .4, .3, '#fff6df', { s: .6, t: .6 })); M.con(M4.por(M4.mueve(-2.6, 2, 0), M4.rotZ(-Math.PI / 2)), q => q.tubo(0, 0, 0, .25, .2, 5.2, '#fff6df', { n: 6 })); M.bola(3.4, 1.2, 0, 1, '#fff6df', { n: 7, m: 5 }); }],
  edificio: [9, 27, (M, r, x, z) => { const h = 14 + r * 34, w = 10 + (r * 97 % 1) * 6, d = 10 + (r * 31 % 1) * 6, c = ['#4a4f9a', '#6a4aa8', '#3f5fa8', '#7a4a90'][Math.floor(r * 53 % 1 * 4)]; M.caja(0, -2, 0, w, h + 2, d, c, { tapa: mezcla(c, B, .2) }); M.caja(0, h, 0, w * .5, 2.4, d * .5, mezcla(c, TINTA, .2)); ventanas(M, 0, 0, w, h, d, Math.floor(r * 9999)); if (r > .55) { M.tubo(0, h + 2.4, 0, .16, .1, 5, '#cfd3ff', { n: 5 }); M.bola(0, h + 7.6, 0, .4, '#ff5964', { n: 6, m: 4, brillo: 1 }); } else M.caja(0, h, d / 2, w * .8, .5, .3, ['#ff4fa8', '#3fe0ff', '#ffe066'][Math.floor(r * 71 % 1 * 3)], { brillo: 1 }); }],
  farola: [1, 15.4, M => { M.tubo(0, 0, 0, .22, .16, 6, '#8d93d6', { n: 6 }); M.bola(0, 6.4, 0, .75, '#fff0a8', { n: 8, brillo: 1 }); }],
  cartel: [4, 19, (M, r) => { const c = ['#ff4fa8', '#3fe0ff', '#ffe066', '#7dff9a'][Math.floor(r * 4)]; for (const x of [-2, 2]) M.tubo(x, 0, 0, .2, .2, 4, '#8d93d6', { n: 5 }); M.caja(0, 4, 0, 6.4, 3.4, .5, '#241f5c'); for (const z of [.3, -.3]) { M.caja(0, 4.2, z, 5.9, .25, .1, c, { brillo: 1 }); M.caja(0, 6.9, z, 5.9, .25, .1, c, { brillo: 1 }); for (let i = 0; i < 3; i++) M.con(M4.mueve(-1.8 + i * 1.8, 5.2, z), q => q.caja(0, 0, 0, 1, .9, .1, c, { s: i === 1 ? .1 : 1, brillo: 1 })); } }],
  arbolN: [2, 17, (M, r) => { M.tubo(0, 0, 0, .3, .25, 2, '#5a3f78', { n: 6 }); M.bola(0, 3, 0, 1.6 + r * .5, '#2f8f86', { n: 7, m: 5 }); for (let i = 0; i < 6; i++) M.bola(Math.cos(i) * 1.6, 3 + Math.sin(i * 2) * .9, Math.sin(i) * 1.6, .16, '#ffe066', { n: 4, m: 3, brillo: 1 }); }],
};
const PLAN = { playa: ['palmera', 'palmera', 'arbusto', 'tumbona', 'palmera', 'roca', 'caseta', 'arbusto'], nieve: ['pino', 'pino', 'pino', 'cristal', 'pino', 'muneco', 'iglu', 'pino'], desierto: ['cactus', 'roca', 'cactus', 'arbusto', 'cactus', 'huesos', 'roca', 'cactus'], ciudad: ['farola', 'arbolN', 'farola', 'cartel', 'arbolN', 'farola'] };
const LEJOS = { playa: ['palmera', 'palmera', 'caseta'], nieve: ['pino', 'pino', 'cristal'], desierto: ['mesa', 'cactus'], ciudad: ['edificio'] };

export function construye(T) {
  const id = T.mundo.id, A = AIRE[id], n0 = T.n * 7919, P = [], CELDA = 78, zonas = new Map(), enFoso = (s, m = 0) => T.fosos.some(f => mod(s, T.L) > f.a - m && mod(s, T.L) < f.b + m);
  for (let i = 0; i < T.N; i += 2) P.push(T.pts[i]);
  // Las mallas se parten en cuadros para no dibujar los que no se ven
  const zona = (x, z, plana) => { const k = `${Math.floor(x / CELDA)},${Math.floor(z / CELDA)},${plana ? 1 : 0}`; if (!zonas.has(k)) { const M = new Malla(); M.borde = !plana; zonas.set(k, { M, plana }); } return zonas.get(k).M; };
  const cerca = (x, z) => { let m = 1e9; for (const p of P) { const e = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (e < m) m = e; } return Math.sqrt(m); };
  // ---- Terreno: sigue la altura de la pista cerca de ella y se ondula lejos ----
  const ondas = (x, z) => Math.sin(x * .031 + T.n) * Math.cos(z * .027 - T.n * 2) + .5 * Math.sin(x * .07 + z * .05), F = T.fosos.map(f => ({ ...f, p: mundo(T, (f.a + f.b) / 2) }));
  const altura = (x, z) => {
    let m = 1e9, sw = 0, sy = 0; for (const p of P) { const e = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (e < m) m = e; const w = 1 / (e + 12) ** 2; sw += w; sy += w * p[2]; } m = Math.sqrt(m); const b = sy / sw - .55, l = smooth((m - 19) / 45);
    let y = id === 'playa' ? b * (1 - l) + (1.6 * ondas(x, z) + (m > 62 ? -(m - 62) * .16 : 0)) * l : id === 'nieve' ? b + l * (6 + 7 * ondas(x, z)) : id === 'desierto' ? b + l * (1 + 3.4 * ondas(x, z)) : b * (1 - l);
    for (const f of F) { const dx = x - f.p.x, dz = z - f.p.z, u = Math.abs(dx * Math.cos(f.p.h) + dz * Math.sin(f.p.h)), v = Math.abs(-dx * Math.sin(f.p.h) + dz * Math.cos(f.p.h)), q = (1 - smooth((u - (f.b - f.a) / 2 + 3) / 5)) * (1 - smooth((v - 30) / 26)); y += (Math.min(y, f.p.y - 9) - y) * q; }
    return y;
  };
  const X = T.pts.map(p => p[0]), Z = T.pts.map(p => p[1]), x0 = Math.min(...X) - 150, x1 = Math.max(...X) + 150, z0 = Math.min(...Z) - 150, z1 = Math.max(...Z) + 150, C = 7, nx = Math.ceil((x1 - x0) / C), nz = Math.ceil((z1 - z0) / C), H = new Float32Array((nx + 1) * (nz + 1));
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) H[j * (nx + 1) + i] = altura(x0 + i * C, z0 + j * C);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * C, z = z0 + j * C, h = (a, b) => H[(j + b) * (nx + 1) + i + a], q = (a, b) => [x + a * C, h(a, b), z + b * C], y = (h(0, 0) + h(1, 1)) / 2; if (id === 'playa' && Math.max(h(0, 0), h(1, 0), h(0, 1), h(1, 1)) < -3) continue;
    const r = hash(i * 131 + j * 977), c = id === 'playa' ? (y < .1 && cerca(x, z) > 40 ? A.suelo[2] : r < .5 ? A.suelo[0] : A.suelo[1]) : r < .45 ? A.suelo[0] : r < .85 ? A.suelo[1] : A.suelo[2], M = zona(x, z, true); M.tri(q(0, 1), q(1, 1), q(1, 0), c); M.tri(q(0, 1), q(1, 0), q(0, 0), mezcla(c, B, .03)); }
  // ---- Asfalto, bordillos, arcén y vallas ----
  const pt = (s, d, y = 0) => { const m = mundo(T, s, d); return [m.x, m.y + y, m.z]; };
  const tira = (s, a, d0, d1, y, col, br = 0, M) => { const m = mundo(T, s); (M || zona(m.x, m.z, true)).cara([pt(s, d1, y), pt(s + a, d1, y), pt(s + a, d0, y), pt(s, d0, y)], col, br); };
  for (let i = 0; i < T.N; i++) {
    const s = i * DS, banda = Math.floor(s / 8) % 2, k = Math.abs(curva(T, s + 1)); 
    for (const l of [-1, 1]) { const a = pt(s, l * (MURO + .7)), b = pt(s + DS, l * (MURO + .7)), v = A.valla[Math.floor(s / 6) % 2], M = zona(a[0], a[2], false); // valla: una tira con grosor
      M.grupo = 5000 + (l > 0 ? 1 : 2); const o = pt(s, l * (MURO + 1.05)), p = pt(s + DS, l * (MURO + 1.05)), up = (q, y) => [q[0], q[1] + y, q[2]], h = .95, w = id === 'ciudad' ? 1 : 0;
      const f = q => l < 0 ? q : [...q].reverse(); if (!enFoso(s + 1)) { M.cara(f([up(b, -.5), up(a, -.5), up(a, h), up(b, h)].reverse()), v, w); M.cara(f([up(a, h), up(b, h), up(p, h), up(o, h)].reverse()), w ? B : mezcla(v, B, .4), w); M.cara(f([up(o, -.5), up(p, -.5), up(p, h), up(o, h)].reverse()), mezcla(v, TINTA, .2)); } }
    if (enFoso(s + 1)) continue;
    tira(s, DS, -W, W, 0, A.via[banda]); for (const l of [-1, 1]) { const q = (a, b) => l > 0 ? [a, b] : [-b, -a]; tira(s, DS, ...q(W, W + 1), .02, A.borde[k > .012 ? Math.floor(s / 4) % 2 : 1], A.noche); tira(s, DS, ...q(W + 1, MURO + .8), -.03, A.arcen[banda]); }
    if (Math.floor(s / 4) % 3 === 0) tira(s, DS, -.16, .16, .03, A.linea, A.noche);
  }
  // Salida a cuadros
  for (let a = 0; a < 2; a++) for (let j = 0; j < 16; j++) tira(a * 1.2 - 1.2, 1.2, -W + j, -W + j + 1, .035, (a + j) % 2 ? TINTA : B);
  // Rampas: madera con flechas
  for (const r of T.rampas) { const m = mundo(T, r.a), M = zona(m.x, m.z, false); M.grupo++; const N = 5, al = u => r.h * u ** 1.6, S = u => r.a + (r.b - r.a) * u; for (let j = 0; j < N; j++) { const u = j / N, v = (j + 1) / N; M.cara([pt(S(u), r.d1, al(u) + .02), pt(S(v), r.d1, al(v) + .02), pt(S(v), r.d0, al(v) + .02), pt(S(u), r.d0, al(u) + .02)], j % 2 ? '#ffb03a' : '#ff9326'); M.cara([pt(S(u), r.d1, 0), pt(S(v), r.d1, 0), pt(S(v), r.d1, al(v)), pt(S(u), r.d1, al(u))], '#c9560a'); M.cara([pt(S(v), r.d0, 0), pt(S(u), r.d0, 0), pt(S(u), r.d0, al(u)), pt(S(v), r.d0, al(v))], '#c9560a'); }
    M.cara([pt(r.b, r.d1, -.5), pt(r.b, r.d0, -.5), pt(r.b, r.d0, r.h), pt(r.b, r.d1, r.h)], '#a8480a');
    const c = (r.d0 + r.d1) / 2; for (const u of [.2, .55]) flecha(zona(m.x, m.z, true), (a, d) => pt(S(u + a * .09), c + d, al(Math.max(0, u + a * .09)) + .09), B); }
  function flecha(M, q, col) { M.cara([q(0, 0), q(1, 0), q(-.6, -2.2), q(-1.6, -2.2)], col, 1); M.cara([q(0, 0), q(1, 0), q(-.6, 2.2), q(-1.6, 2.2)].reverse(), col, 1); }
  for (const t of T.turbos) { const m = mundo(T, t.s, t.d), M = zona(m.x, m.z, true); tira(t.s - 3.4, 6.8, t.d - 2.4, t.d + 2.4, .05, '#2b2545', 0, M); for (let i = 0; i < 3; i++) flecha(M, (a, d) => pt(t.s - 2 + i * 2 + a * .8, t.d + d * .92, .09), ['#ff9f1c', '#ffd23f', '#fff3b0'][i]); }
  for (const z of T.zonas) { const c = { hielo: '#a9e6ff', arena: '#f0cf86', charco: '#5b8cff' }[z.tipo], M = zona(mundo(T, z.a).x, mundo(T, z.a).z, true), c0 = (z.d0 + z.d1) / 2, r = (z.d1 - z.d0) / 2, n = 18, m = (z.a + z.b) / 2, e = (z.b - z.a) / 2; for (let i = 0; i < n; i++) { const q = j => { const a = j / n * Math.PI * 2, w = 1 + .1 * Math.sin(j * 3.7) * (j % n ? 1 : 0); return pt(m + Math.cos(a) * e * w, c0 + Math.sin(a) * r * w, .045); }; M.tri(pt(m, c0, .045), q((i + 1) % n), q(i), c, z.tipo === 'arena' ? 0 : 1); } if (z.tipo !== 'arena') for (let i = 0; i < 3; i++) tira(m - e * .5 + i * e * .4, 1.6, c0 - .9 + i * .5, c0 - .6 + i * .5, .06, B, 1, M); }
  // Los fosos: paredes y agua (o fondo del cañón)
  for (const f of T.fosos) { const m = mundo(T, f.a), M = zona(m.x, m.z, true), an = MURO + .9; for (let j = -an; j < an; j += an / 4) { const e = j + an / 4; M.cara([pt(f.a, e, 0), pt(f.a, j, 0), pt(f.a, j, -8), pt(f.a, e, -8)].reverse(), A.corte); M.cara([pt(f.b, j, 0), pt(f.b, e, 0), pt(f.b, e, -8), pt(f.b, j, -8)].reverse(), A.corte); }
    const c = (f.a + f.b) / 2, p = mundo(T, c), L2 = (f.b - f.a) / 2 + 2, q = (a, b) => [p.x + Math.cos(p.h) * a - Math.sin(p.h) * b, p.y - (f.tipo === 'canon' ? 7.5 : 3.2), p.z + Math.sin(p.h) * a + Math.cos(p.h) * b]; M.cara([q(-L2, 52), q(L2, 52), q(L2, -52), q(-L2, -52)], A.liquido, f.tipo === 'canon' ? 0 : 1); }
  // ---- Adornos ----
  const puestos = [], pon = (tipo, x, z, r, giro) => { const [oc, lejos, f] = ADORNO[tipo]; if (cerca(x, z) < lejos || puestos.some(q => (q[0] - x) ** 2 + (q[1] - z) ** 2 < (q[2] + oc) ** 2) || F.some(q => Math.hypot(q.p.x - x, q.p.z - z) < 34)) return false; const y = altura(x, z); if (id === 'playa' && y < -1) return false; puestos.push([x, z, oc]); zona(x, z, false).con(M4.por(M4.mueve(x, y - .15, z), M4.rumbo(giro)), M => f(M, r, x, z)); return true; };
  let k = 0; for (let s = 6; s < T.L; s += 7, k++) for (const l of [-1, 1]) { const h = j => hash(n0 + k * 53 + (l > 0 ? 17 : 0) + j), t = PLAN[id][Math.floor(h(1) * PLAN[id].length)], m = mundo(T, s, l * (ADORNO[t][1] + .6 + (t === 'farola' ? 0 : h(2) * 14))); if (t === 'farola' && k % 2) continue; pon(t, m.x, m.z, h(3), t === 'cartel' ? m.h + Math.PI / 2 : t === 'caseta' ? m.h + (l > 0 ? Math.PI : 0) : h(4) * 6.28); }
  const L3 = LEJOS[id], total = { playa: 90, nieve: 150, desierto: 60, ciudad: 170 }[id]; if (id === 'playa') for (let j = 0; j < 40; j++) if (pon('faro', x0 + 90 + hash(n0 + j * 3) * (x1 - x0 - 180), z0 + 90 + hash(n0 + j * 3 + 1) * (z1 - z0 - 180), 0, 0)) break;
  for (let j = 0; j < total; j++) pon(L3[j % L3.length], x0 + 20 + hash(n0 + 5000 + j * 3) * (x1 - x0 - 40), z0 + 20 + hash(n0 + 5001 + j * 3) * (z1 - z0 - 40), hash(n0 + 5002 + j * 3), id === 'ciudad' ? Math.floor(hash(j) * 4) * Math.PI / 2 : hash(j) * 6.28);
  // Flechas de aviso por fuera de las curvas cerradas
  for (let s = 10; s < T.L; s += 7) { const q = curva(T, s + 4); if (Math.abs(q) < .021 || enFoso(s, 8)) continue; const l = -Math.sign(q), m = mundo(T, s, l * (MURO + 1.9)); zona(m.x, m.z, false).con(M4.por(M4.mueve(m.x, m.y, m.z), M4.rumbo(m.h + l * .5)), M => { M.caja(0, -.5, 0, .2, 1.6, .2, '#8a8f9e'); M.caja(0, 1, 0, 3, 1.9, .24, '#e63946'); const z = l > 0 ? -.16 : .16; for (const o of [-.7, .35]) { const p = (x, y) => [(o + x), 1.95 + y, z], c = [p(0, .7), p(.45, .7), p(.95, 0), p(.45, -.7), p(0, -.7), p(.5, 0)]; const L = [[c[0], c[1], c[2], c[5]], [c[5], c[2], c[3], c[4]]]; for (const t of L) M.cara(z < 0 ? t : [...t].reverse(), B, 1); } }); }
  // Arco de salida, gradas con público y banderas
  const g = mundo(T, 0); zona(g.x, g.z, false).con(M4.por(M4.mueve(g.x, g.y, g.z), M4.rumbo(g.h)), M => {
    for (const z of [-1, 1]) { M.caja(0, -.5, z * (W + 2.2), 1.3, 9, 1.3, '#3fa7ff'); M.caja(0, 8.5, z * (W + 2.2), 1.7, .6, 1.7, '#ffd23f'); }
    M.caja(0, 6.4, 0, 1, 2.1, W * 2 + 3.4, '#e63946'); const n = 18, a = (W * 2 + 3) / n; for (const x of [-.55, .55]) for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) { const z = -W - 1.5 + i * a, y = 6.65 + f * .8, c = (i + f) % 2 ? TINTA : B, q = [[x, y, z], [x, y, z + a], [x, y + .8, z + a], [x, y + .8, z]]; M.cara(x > 0 ? q.reverse() : q, c, 1); }
    const COL = ['#ff5964', '#ffd23f', '#3fa7ff', '#4ee06b', '#ff8fc7', '#ff9f1c', '#b67bff'], PEL = ['#ffd9b8', '#e8b088', '#a8693f', '#ffe4cc'];
    for (const l of [-1, 1]) for (let f = 0; f < 4; f++) { M.caja(10, -.5, l * (MURO + 4.4 + f * 1.7), 32, 1.5 + f * 1.1, 1.7, f % 2 ? '#dfe5f2' : '#c8d0e4'); for (let i = 0; i < 15; i++) { const h = hash(i * 7 + f * 31 + l); if (h < .14) continue; const x = -4.5 + i * 2.05 + h, y = 1 + f * 1.1, z = l * (MURO + 4.4 + f * 1.7); M.caja(x, y, z, .62, .85, .5, COL[Math.floor(h * 97 % 7)], { t: .8 }); M.bola(x, y + 1.15, z, .34, PEL[Math.floor(h * 41 % 4)], { n: 5, m: 4 }); if (h > .55) for (const q of [-.4, .4]) M.caja(x + q, y + .7, z, .14, .9, .14, PEL[Math.floor(h * 41 % 4)]); } }
  });
  // Lo que se ve a lo lejos: montañas y nubes
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, fondo = new Malla(); fondo.borde = false; const R0 = Math.max(x1 - x0, z1 - z0) * .5 + 170, tono = { playa: ['#86cfd8', '#9adbe0'], nieve: ['#b9d3f0', '#d4e6f8'], desierto: ['#e39a68', '#eeb080'], ciudad: ['#3d3486', '#4a3f98'] }[id];
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, h = hash(n0 + i * 11), r = R0 + h * 90, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (id === 'ciudad') fondo.caja(x, -5, z, 26 + h * 30, 40 + h * 85, 26 + h * 30, tono[i % 2], { brillo: 1 }); else if (id === 'desierto') fondo.tubo(x, -8, z, 50 + h * 30, 34 + h * 20, 34 + h * 34, tono[i % 2], { n: 8, brillo: 1, tapa: '#f4c391' }); else if (id === 'nieve') { const H1 = 70 + h * 60; fondo.tubo(x, -8, z, 78, 26, H1 * .66, tono[i % 2], { n: 7, brillo: 1, giro: h * 6 }); fondo.tubo(x, -8 + H1 * .66, z, 26, .1, H1 * .34, B, { n: 7, brillo: 1, giro: h * 6 }); } else if (i % 3 === 0) { fondo.tubo(x, -8, z, 60, 22, 26 + h * 20, tono[0], { n: 8, brillo: 1 }); fondo.tubo(x, 18 + h * 20, z, 22, .1, 10, tono[1], { n: 8, brillo: 1 }); } }
  if (!A.noche) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + 1, h = hash(n0 + i * 5), r = R0 * (.75 + h * .5), y = 95 + h * 70; for (let j = 0; j < 4; j++) fondo.bola(cx + Math.cos(a) * r + (j - 1.5) * 15, y + (j % 3) * 4, cz + Math.sin(a) * r, 13 - Math.abs(j - 1.5) * 2.6, B, { n: 8, m: 5, ry: 8, brillo: 1 }); }
  const globos = new Malla(); if (id !== 'ciudad') for (let i = 0; i < 5; i++) { const h = hash(n0 + 900 + i), x = x0 + 120 + h * (x1 - x0 - 240), z = z0 + 120 + hash(n0 + 950 + i) * (z1 - z0 - 240), y = 34 + h * 26, c = ['#ff5964', '#ffd23f', '#b67bff', '#4ee06b', '#ff8fc7'][i]; globos.bola(x, y, z, 6, c, { n: 10, m: 7, ry: 7 }); globos.tubo(x, y - 9.5, z, 1, 3, 3.6, B, { n: 8 }); globos.caja(x, y - 12.5, z, 2, 1.7, 2, '#a86d32'); }
  if (globos.vertices) zonas.set('globos', { M: globos, plana: false });
  const estrellas = A.noche ? Array.from({ length: 90 }, (_, i) => { const a = hash(i) * 6.28, b = .12 + hash(i + 500) * .9; return [Math.cos(a) * Math.cos(b) * 900, Math.sin(b) * 900, Math.sin(a) * Math.cos(b) * 900, 1.6 + hash(i + 900) * 3]; }) : null;
  // Cada trozo con su centro y su radio
  const trozos = [...zonas.values()].filter(q => q.M.vertices).map(({ M, plana }) => { let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < M.p.length; i += 3) for (let e = 0; e < 3; e++) { a[e] = Math.min(a[e], M.p[i + e]); b[e] = Math.max(b[e], M.p[i + e]); } return { m: M.cierra(), plana, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2, r: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2 }; });
  return { aire: A, trozos, fondo: fondo.cierra(), estrellas, cx, cz, mar: id === 'playa' };
}
