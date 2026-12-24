// «El taller de inventos», sin pantalla: cinco bancos de trabajo con ocho máquinas cada uno, sus reglas, y cómo encontrar la siguiente jugada para dar una pista.
// La física es sencilla y exacta: engranajes que se tocan giran al revés, la palanca se equilibra con peso × distancia y la corriente solo pasa si el camino es un círculo cerrado.
const rango = n => Array.from({ length: n }, (_, i) => i);
export function azar(semilla) { let a = semilla >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- La máquina loca ----------
// Tablero por filas: '.' libre, '#' bloque, 'P' salida de la pelota, 'C' cesta. Piezas: R y L cuestas (a la derecha y a la izquierda), > y < cintas, T trampolín
export const PIEZAS = { R: 'Cuesta a la derecha', L: 'Cuesta a la izquierda', '>': 'Cinta a la derecha', '<': 'Cinta a la izquierda', T: 'Trampolín' };
export const lee = t => { const f = t.split('/'); return { w: f[0].length, h: f.length, c: f.join('').split('') }; };
export const SALTO = 3;
// Suelta la pelota. Devuelve por dónde pasa [x, y] y cómo acaba: 'cesta', 'fuera', 'parada' o 'bucle'
export function suelta(M, puestas = {}) {
  const { w, h } = M, en = (x, y) => x < 0 || x >= w || y < 0 ? '#' : y >= h ? '_' : puestas[y * w + x] || M.c[y * w + x], libre = q => '.PC_'.includes(q);
  const p = M.c.indexOf('P'); let x = p % w, y = Math.floor(p / w), d = 0, sube = 0; const via = [[x, y]], visto = new Set();
  for (;;) {
    if (y >= h) return { via, fin: 'fuera' }; if (en(x, y) === 'C') return { via, fin: 'cesta' };
    const k = [x, y, d, sube].join(); if (visto.has(k)) return { via, fin: 'bucle' }; visto.add(k);
    if (sube) { if (libre(en(x, y - 1))) { y--; sube--; } else sube = 0; if (!sube && d && libre(en(x + d, y))) { via.push([x, y]); x += d; } via.push([x, y]); continue; }
    const q = en(x, y + 1);
    if (libre(q)) y++;
    else if (q === 'T') { sube = SALTO; continue; }
    else {
      const ramp = q === 'R' || q === 'L', n = q === 'R' || q === '>' ? 1 : q === 'L' || q === '<' ? -1 : d; d = n;
      if (!n || !libre(en(x + n, y))) return { via, fin: 'parada' };
      if (ramp && libre(en(x + n, y + 1))) { x += n; y++; } else x += n;
    }
    via.push([x, y]);
  }
}
// Completa lo que haya puesto con las piezas que quedan. Solo tiene sentido poner algo donde la pelota se apoya o cae
export function resuelve(M, quedan, puestas = {}, tope = 200000) {
  let n = 0; const hondo = Object.values(quedan).reduce((s, v) => s + v, 0);
  const va = (q, pu, resto) => {
    const r = suelta(M, pu); if (r.fin === 'cesta') return pu; if (!resto || n++ > tope) return null;
    const sitios = [...new Set(r.via.filter(([, y]) => y + 1 < M.h).map(([x, y]) => (y + 1) * M.w + x))].filter(i => M.c[i] === '.' && !pu[i] && !r.via.some(([x, y], k) => y * M.w + x === i && k < 1));
    for (const i of sitios) for (const t of Object.keys(q)) if (q[t]) { const s = va({ ...q, [t]: q[t] - 1 }, { ...pu, [i]: t }, resto - 1); if (s) return s; }
    return null;
  };
  for (let k = 0; k <= hondo; k++) { n = 0; const s = va(quedan, puestas, k); if (s) return s; } // primero con las menos piezas
  return null;
}

// ---------- Los engranajes ----------
// ejes: [x, y] y, si ya lleva rueda, su tamaño. El 0 es el motor y el último lo que hay que mover
const TOLERA = .12;
export function gira(P, puestas = {}) {
  const r = P.ejes.map(([, , t], i) => t || puestas[i] || 0), dir = P.ejes.map(() => 0), choca = []; let traba = false;
  const lejos = (a, b) => Math.hypot(P.ejes[a][0] - P.ejes[b][0], P.ejes[a][1] - P.ejes[b][1]);
  r.forEach((a, i) => { for (let j = i + 1; j < r.length; j++) if (a && r[j] && lejos(i, j) < a + r[j] - TOLERA) choca.push(i, j); });
  dir[0] = 1; const cola = [0];
  for (const i of cola) r.forEach((t, j) => { if (j !== i && t && Math.abs(lejos(i, j) - r[i] - t) <= TOLERA) { if (!dir[j]) { dir[j] = -dir[i]; cola.push(j); } else if (dir[j] === dir[i]) traba = true; } });
  return { dir, choca: [...new Set(choca)], traba, r };
}
export function funciona(P, puestas) { const g = gira(P, puestas), u = P.ejes.length - 1; return !g.choca.length && !g.traba && !!g.dir[u] && (!P.quiere || g.dir[u] === P.quiere); }
export function solucionesGiro(P) {
  const huecos = P.ejes.map((e, i) => e[2] ? -1 : i).filter(i => i >= 0), l = [];
  const va = (k, pu, q) => { if (k === huecos.length) { if (funciona(P, pu)) l.push(pu); return; } va(k + 1, pu, q); for (const t of new Set(q)) { const r = [...q]; r.splice(r.indexOf(t), 1); va(k + 1, { ...pu, [huecos[k]]: t }, r); } };
  va(0, {}, P.ruedas); return l.sort((a, b) => Object.keys(a).length - Object.keys(b).length);
}

// ---------- La palanca ----------
// fijos y puestos: { posición: peso }, con posiciones de -4 a 4 sin el 0
export const fuerza = o => Object.entries(o).reduce((s, [p, w]) => s + p * w, 0);
export function solPalanca(P, puestos = {}) {
  const quedan = [...P.pesos]; for (const w of Object.values(puestos)) quedan.splice(quedan.indexOf(w), 1);
  const libres = [-4, -3, -2, -1, 1, 2, 3, 4].filter(p => !P.fijos[p] && !puestos[p] && (P.dos || p > 0));
  const va = (k, pu) => { if (k === quedan.length) return fuerza(P.fijos) + fuerza(pu) === 0 ? pu : null; for (const p of libres) if (!pu[p]) { const s = va(k + 1, { ...pu, [p]: quedan[k] }); if (s) return s; } return null; };
  return va(0, puestos);
}

// ---------- El circuito ----------
// Cada pieza une dos lados: 0 arriba, 1 derecha, 2 abajo, 3 izquierda. g = giros de un cuarto. b: pila, l: bombilla, i: interruptor
const LADOS = { r: [1, 3], c: [0, 1] };
export const lados = (t, g) => LADOS[t].map(l => (l + g) % 4);
const vecino = (n, i, l) => l === 0 ? (i >= n ? i - n : -1) : l === 2 ? (i < n * n - n ? i + n : -1) : l === 1 ? (i % n < n - 1 ? i + 1 : -1) : i % n ? i - 1 : -1;
// Sigue el cable desde la pila. cerrado: ha vuelto a la pila; via: por dónde ha pasado
export function corriente(P, g) {
  const pila = P.t.findIndex(x => x && x.q === 'b'), via = [pila]; let i = pila, sale = lados(P.t[i].t, g[i])[0];
  for (;;) { const j = vecino(P.n, i, sale), entra = (sale + 2) % 4; if (j < 0 || !P.t[j]) return { via, cerrado: false }; const l = lados(P.t[j].t, g[j]); if (!l.includes(entra)) return { via, cerrado: false }; if (j === pila) return { via, cerrado: true }; if (via.includes(j)) return { via, cerrado: false }; via.push(j); i = j; sale = l[0] === entra ? l[1] : l[0]; }
}
export const luce = (P, g, dado = true) => { const c = corriente(P, g); return c.cerrado && P.t.every((x, i) => !x || x.q !== 'l' || c.via.includes(i)) && (dado || !P.t.some((x, i) => x && x.q === 'i' && c.via.includes(i))); };
function circuito({ n, largo, luces, llave, sobra }, r) {
  for (;;) {
    // Un paseo cerrado al azar por la cuadrícula
    const via = [Math.floor(r() * n * n)];
    while (via.length < largo) { const op = rango(4).map(l => vecino(n, via.at(-1), l)).filter(j => j >= 0 && !via.includes(j)); if (!op.length) break; via.push(op[Math.floor(r() * op.length)]); }
    if (via.length < largo || !rango(4).some(l => vecino(n, via.at(-1), l) === via[0])) continue;
    const t = Array(n * n).fill(null), sol = Array(n * n).fill(0), g = Array(n * n).fill(0);
    via.forEach((i, k) => { const a = via[(k + largo - 1) % largo], b = via[(k + 1) % largo], l = rango(4).filter(x => [a, b].includes(vecino(n, i, x))), recta = (l[1] - l[0]) === 2; t[i] = { t: recta ? 'r' : 'c' }; sol[i] = rango(4).find(x => lados(t[i].t, x).every(y => l.includes(y))); });
    const rectas = via.filter(i => t[i].t === 'r'); if (rectas.length < 1 + luces + (llave ? 1 : 0)) continue;
    const saca = () => rectas.splice(Math.floor(r() * rectas.length), 1)[0]; t[saca()].q = 'b'; rango(luces).forEach(() => { t[saca()].q = 'l'; }); if (llave) t[saca()].q = 'i';
    const vacias = rango(n * n).filter(i => !t[i]); for (let k = 0; k < sobra && vacias.length; k++) t[vacias.splice(Math.floor(r() * vacias.length), 1)[0]] = { t: r() < .5 ? 'r' : 'c' };
    t.forEach((x, i) => { if (x) g[i] = x.q === 'b' ? sol[i] : Math.floor(r() * 4); });
    const mal = via.filter(i => !lados(t[i].t, g[i]).every(l => lados(t[i].t, sol[i]).includes(l))); if (mal.length < Math.min(largo - 2, Math.ceil(largo * .6))) continue;
    return { n, t, g, sol, via, llave: !!llave };
  }
}
export const malPuesta = (P, g) => P.via.find(i => !lados(P.t[i].t, g[i]).every(l => lados(P.t[i].t, P.sol[i]).includes(l))) ?? -1;

// ---------- La línea del tiempo ----------
// [nombre, dibujo, año, cómo se dice el año, curiosidad]. Cotejado con fuentes; «hacia» = fecha aproximada. Fuera los inventos de autoría o fecha discutida que cambien el orden
export const COSAS = {
  rueda: ['La rueda', 'wheel', -3500, 'hace unos 5500 años', 'Las primeras ruedas de carro eran de madera maciza.'],
  brujula: ['La brújula', 'compass', -200, 'hace unos 2000 años', 'Se inventó en China, y al principio no se usaba para viajar.'],
  papel: ['El papel de escribir', 'scroll', 105, 'hacia el año 105', 'En China lo hacían con corteza de árbol, trapos y redes de pescar viejas.'],
  gafas: ['Las gafas', 'glasses', 1290, 'hacia 1290', 'No tenían patillas: había que sujetarlas delante de los ojos.'],
  imprenta: ['La imprenta de Gutenberg', 'newspaper', 1450, 'hacia 1450', 'Usaba letras de metal que se podían cambiar de sitio.'],
  telescopio: ['El telescopio', 'telescope', 1608, 'en 1608', 'Poco después, Galileo hizo el suyo y vio montañas en la Luna.'],
  globo: ['El globo de aire caliente', 'globo', 1783, 'en 1783', 'Sus primeros pasajeros fueron una oveja, un pato y un gallo.'],
  tren: ['La locomotora de vapor', 'locomotive', 1804, 'en 1804', 'Iba a unos 8 kilómetros por hora: corriendo la adelantas.'],
  bici: ['La bicicleta', 'bici', 1817, 'en 1817', 'La primera no tenía pedales: se empujaba con los pies.'],
  foto: ['La fotografía', 'camera', 1827, 'hacia 1827', 'Hacer una de las primeras fotos llevaba horas, o quizá días.'],
  telefono: ['El teléfono', 'telephone', 1876, 'en 1876', 'Lo patentó Alexander Graham Bell.'],
  bombilla: ['La bombilla de Edison', 'bulb', 1879, 'en 1879', 'Su equipo probó miles de plantas para hacer el hilo que da la luz.'],
  coche: ['El coche', 'car', 1886, 'en 1886', 'Lo patentó Karl Benz y tenía tres ruedas.'],
  submarino: ['El submarino de Peral', 'submarino', 1888, 'en 1888', 'Era eléctrico. Isaac Peral nació en Cartagena.'],
  cine: ['El cine', 'projector', 1895, 'en 1895', 'Los hermanos Lumière cobraron la primera entrada en un café de París.'],
  avion: ['El avión', 'airplane', 1903, 'en 1903', 'El primer vuelo de los hermanos Wright duró 12 segundos.'],
  teleferico: ['El teleférico de pasajeros', 'cableway', 1907, 'en 1907', 'Leonardo Torres Quevedo lo abrió en San Sebastián.'],
  autogiro: ['El autogiro', 'autogiro', 1923, 'en 1923', 'Lo inventó Juan de la Cierva, de Murcia. Sus ideas ayudaron a crear el helicóptero.'],
  tele: ['La televisión', 'television', 1926, 'en 1926', 'La primera pantalla era pequeñísima y se veía borrosa.'],
  satelite: ['El primer satélite', 'satelite', 1957, 'en 1957', 'Se llamaba Sputnik y era como un balón de playa.'],
  chupachups: ['El Chupa Chups', 'lollipop', 1958, 'hacia 1958', 'Enric Bernat vio que los niños se manchaban los dedos con los caramelos.'],
  luna: ['El viaje a la Luna', 'rocket', 1969, 'en 1969', 'Neil Armstrong fue el primero en pisarla.'],
  movil: ['El teléfono móvil', 'movil', 1973, 'en 1973', 'El primero pesaba más de un kilo.'],
  web: ['La web', 'globe', 1989, 'en 1989', 'Tim Berners-Lee la ideó para que los científicos compartieran información.'],
};
// Sitio que le toca a una cosa en la línea: cuántas hay antes
export const sitio = (linea, x) => linea.filter(y => COSAS[y][2] < COSAS[x][2]).length;

// ---------- Bancos y niveles ----------
const LUCES = [{ n: 3, largo: 8, luces: 1, sobra: 0 }, { n: 3, largo: 8, luces: 2, sobra: 1 }, { n: 4, largo: 10, luces: 1, sobra: 2 }, { n: 4, largo: 10, luces: 2, sobra: 3 }, { n: 4, largo: 12, luces: 2, sobra: 4 }, { n: 4, largo: 12, luces: 2, llave: 1, sobra: 3 }, { n: 5, largo: 14, luces: 2, llave: 1, sobra: 6 }, { n: 5, largo: 16, luces: 3, llave: 1, sobra: 8 }];
export const BANCOS = [
  { id: 'giro', n: 'Engranajes', ic: 'gear', color: '#ffd8a8', lema: 'Haz que todo gire', regla: 'Pon ruedas en los ejes vacíos hasta que gire la estrella.', oro: 'Dos ruedas que se tocan giran al revés una de otra. Así funcionan los relojes de agujas y las cajas de cambios.', niveles: [
    { ejes: [[3.6, 3.6, 3], [6.2, 7.9], [10.4, 5.3, 3]], ruedas: [2] },
    { ejes: [[3.6, 3.6, 3], [7, 7.3], [4, 7.9], [11.7, 5.9, 3]], ruedas: [2, 4] },
    { ejes: [[3.6, 9, 3], [8.6, 9.1], [10.4, 4.4], [16.4, 3.6, 3]], ruedas: [2, 3] },
    { ejes: [[3.6, 5.9, 3], [8.6, 9.2], [12.9, 6.7], [13.5, 2.6], [15.2, 11.2, 3]], ruedas: [2, 3, 3] },
    { ejes: [[3.6, 3.6, 3], [6.6, 9.9], [10.5, 4.2], [13.9, 7.8], [7.3, 5.8], [15.8, 12.5, 3]], ruedas: [2, 3, 4] },
    { ejes: [[3.6, 9, 3], [5.9, 4.6], [10.5, 6.4], [8.7, 4.1], [5.1, 13.4], [15.8, 3.6, 3]], ruedas: [2, 3, 4], quiere: -1 },
    { ejes: [[3.6, 11.7, 3], [6.5, 6.4], [9.7, 2.6], [13.6, 3.4], [9.7, 10.9], [11.4, 5.9], [15.9, 7.8, 3]], ruedas: [2, 2, 3, 4], quiere: 1 },
    { ejes: [[3.6, 11.3, 3], [8.3, 7.6], [11.8, 13.6], [13.7, 7.9], [9.6, 10.6], [10.7, 5.1], [14.9, 15], [16.2, 3.6, 3]], ruedas: [2, 3, 3, 3, 4], quiere: 1 }] },
  { id: 'palanca', n: 'Balancín', ic: 'scale', color: '#b2f2bb', lema: 'Que no se incline', regla: 'Coloca todas las cajas para que el balancín quede recto. Lejos del centro pesan más.', oro: 'Lejos del centro, una caja pequeña puede con una grande. Por eso ayudan tanto las palancas: un abridor, unas tijeras o un cascanueces.', niveles: [
    { fijos: { '-2': 3 }, pesos: [3] }, { fijos: { '-4': 1 }, pesos: [2] }, { fijos: { '-2': 6 }, pesos: [3] }, { fijos: { '-3': 4 }, pesos: [2, 4] }, { fijos: { '-4': 5 }, pesos: [3, 4] },
    { fijos: { '-4': 3, '-1': 2 }, pesos: [1, 2, 4] }, { fijos: { '-3': 5, 2: 2 }, pesos: [1, 3, 5], dos: true }, { fijos: { '-4': 6, '-1': 3, 3: 1 }, pesos: [1, 4, 6], dos: true }] },
  { id: 'circuito', n: 'Circuitos', ic: 'plug', color: '#fff3bf', lema: 'Enciende las bombillas', regla: 'Toca los cables para girarlos. La corriente sale de la pila, pasa por las bombillas y vuelve a la pila.', oro: 'La corriente solo pasa si el camino está cerrado: eso hace un interruptor, abrirlo y cerrarlo. ¡Con los enchufes de casa no se juega!', niveles: LUCES },
  { id: 'loca', n: 'Máquina loca', ic: 'gift', color: '#eebefa', lema: 'Lleva la bola a la cesta', regla: 'Coloca las piezas en los huecos y suelta la bola. Tiene que acabar en la cesta.', oro: 'Has hecho una máquina en cadena: cada pieza empuja a la siguiente. Ahora inventa la tuya en «Inventa tu máquina».', niveles: [
    { m: 'P...../....../....../....../.###../....../....../....C.', q: { R: 1 } },
    { m: '.....P/....../...##./....../.##.../....../....../...C..', q: { R: 1, L: 1 } },
    { m: 'P...../....../##..../....../..###./....../.#..../..C...', q: { R: 2, L: 1 } },
    { m: 'P...../....../#...../....../.####./.....#/.#..../C.....', q: { '>': 1, L: 1 } },
    { m: 'P...../....../....../....../.###../.###../..#.../.....C', q: { R: 1, T: 1 } },
    { m: '.....P/....../.#####/....../....../....../.##..#/....C.', q: { '>': 1, T: 1, L: 1 } },
    { m: '.....P/....../.#####/...#../....../##..../...#.C/.....#', q: { R: 1, '>': 1, '<': 1, T: 1 } },
    { m: '.....P/....../..###./....../...#.#/..##../...##./....#C', q: { R: 2, '<': 1, T: 1 } }] },
  { id: 'linea', n: 'Línea del tiempo', ic: 'reloj', color: '#a5d8ff', lema: '¿Qué se inventó antes?', regla: 'Toca el hueco donde va cada invento: los más antiguos, primero.', oro: 'Casi ningún invento nace solo: sin rueda no hay coche, y sin teléfono no hay móvil. El siguiente puede ser tuyo.', niveles: [
    { pon: ['avion'], van: ['rueda', 'movil', 'telescopio'] }, { pon: ['tren'], van: ['papel', 'satelite', 'coche'] }, { pon: ['bombilla'], van: ['imprenta', 'tele', 'bici', 'web'] },
    { pon: ['autogiro'], van: ['submarino', 'chupachups', 'teleferico'], t: 'Todos son inventos de aquí.' }, { pon: ['foto'], van: ['brujula', 'telefono', 'luna', 'globo', 'cine'] },
    { pon: ['tren'], van: ['gafas', 'submarino', 'movil', 'papel', 'autogiro'] }, { pon: ['luna'], van: ['imprenta', 'chupachups', 'bici', 'gafas', 'web', 'teleferico'] },
    { pon: ['coche'], van: ['telescopio', 'cine', 'foto', 'satelite', 'telefono', 'movil', 'autogiro'] }] },
];
BANCOS.forEach((b, k) => b.niveles.forEach((x, i) => { x.id = b.id.slice(0, 2) + (i + 1); x.banco = b.id; x.s = 100 * k + i + 1; }));
export const NIVELES = BANCOS.flatMap(b => b.niveles);
export const hazCircuito = v => circuito(v, azar(v.s));

// ---------- Inventa tu máquina ----------
export const HUECOS = 3, VACIA = 'P...../....../....../....../....../....../....../.....C';
export const mia = t => typeof t === 'string' && /^([.#PCRL<>T]{6}\/){7}[.#PCRL<>T]{6}$/.test(t) && t.split('P').length === 2 && t.split('C').length === 2 ? t : VACIA;
