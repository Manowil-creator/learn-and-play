// «El taller de inventos», sin pantalla: ocho bancos de trabajo con ocho máquinas cada uno, sus reglas, y cómo encontrar la siguiente jugada para dar una pista.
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

// ---------- La grúa ----------
// Con n poleas la carga cuelga de n tramos de cuerda: cada uno aguanta su parte, pero hay que tirar n metros por cada metro que sube.
// Carga: c dibujo, n nombre, w lo que pesa, f la fuerza de quien tira, h el piso (en metros). El nivel pone cuántas poleas (poleas) y cuánta cuerda (cuerda) hay
export const ALTO = 4;
export const sube = (c, poleas, metros) => c.w / poleas > c.f ? -1 : Math.min(ALTO, metros / poleas);
export function solGrua(v, c) { for (let n = 1; n <= v.poleas; n++) if (sube(c, n, n * c.h) === c.h && n * c.h <= v.cuerda) return [n, n * c.h]; return null; }

// ---------- Las averías ----------
// Un cuadro eléctrico: cada fila es un camino entre los dos lados de la pila, y «comun» es el trozo por el que pasa toda la corriente.
// 'h': cable roto (hay que poner algo que deje pasar la corriente), 'p': cable pelado (pasa solo, y se tapa con cinta aislante), 'i0' e 'i1': interruptor abierto o cerrado, y un aparato: { c, n, va: 1 si tiene que funcionar }
// Objetos: [nombre, deja pasar la corriente, sirve para tapar un cable pelado]. Solo cosas de reparar de verdad: nada de llaves, monedas ni ropa, que un niño podría copiar en casa
export const OBJETOS = { 'own:cable': ['Un cable nuevo', 1, 0], 'own:cinta': ['La cinta aislante', 0, 1], 'own:cuerda': ['Una cuerda', 0, 0] };
export const AVISO = 'Es una maqueta con pilas. En casa no toques cables ni enchufes: avisa a un adulto.';
const partes = v => [...v.filas.map((l, r) => [r, l]), ['c', v.comun || []]].flatMap(([r, l]) => l.map((e, k) => [`${r}-${k}`, e]));
export const sitiosDe = v => partes(v).filter(([, e]) => e === 'h' || e === 'p').map(([k]) => k);
export const interDe = v => Object.fromEntries(partes(v).filter(([, e]) => e[0] === 'i').map(([k, e]) => [k, +e[1]]));
export function enciende(v, puestas, inter) {
  const pasa = (e, k) => e === 'h' ? !!OBJETOS[puestas[k]]?.[1] : e === 'p' ? !OBJETOS[puestas[k]]?.[2] : e[0] === 'i' ? !!inter[k] : true;
  const todo = (v.comun || []).every((e, k) => pasa(e, `c-${k}`)), filas = v.filas.map((l, r) => todo && l.every((e, k) => pasa(e, `${r}-${k}`)));
  const corto = filas.some((x, r) => x && !v.filas[r].some(e => e.c)); return { corto, filas: corto ? filas.map(() => false) : filas, camino: filas };
}
export const aparato = l => l.find(e => e.c);
export const arreglada = (v, puestas, inter) => { const r = enciende(v, puestas, inter); return !r.corto && v.filas.every((l, k) => !aparato(l) || r.filas[k] === !!aparato(l).va); };
// Arreglos que usan las menos cosas posibles
export function arreglos(v) {
  const s = sitiosDe(v), ks = Object.keys(interDe(v)), l = []; let menos = 99;
  const va = (k, pu, q, n) => {
    if (n > menos) return;
    if (k === s.length) { for (let b = 0; b < 2 ** ks.length; b++) { const inter = Object.fromEntries(ks.map((x, i) => [x, b >> i & 1])); if (arreglada(v, pu, inter)) { if (n < menos) { menos = n; l.length = 0; } l.push({ pu, inter }); } } return; }
    va(k + 1, pu, q, n); q.forEach((x, i) => va(k + 1, { ...pu, [s[k]]: x }, q.filter((_, j) => j !== i), n + 1));
  };
  va(0, {}, v.obj, 0); return l;
}

// ---------- Los cerebros electrónicos ----------
// Un sensor dice sí o no; el chip junta uno o dos con Y (los dos) o con O (basta uno), y NO le da la vuelta. [cuando sí, dibujo, cuando no, dibujo, nombre]
export const SENSORES = {
  noche: ['Es de noche.', 'crescent-moon', 'Es de día.', 'sun', 'Noche'], gente: ['Hay alguien.', 'bust-in-silhouette', 'No hay nadie.', '', 'Gente'], lluvia: ['Llueve.', 'cloud-with-rain', 'No llueve.', '', 'Lluvia'],
  puerta: ['Puerta abierta.', 'door', 'Puerta cerrada.', '', 'Puerta abierta'], ventana: ['Ventana abierta.', 'window', 'Ventana cerrada.', '', 'Ventana abierta'], frio: ['Hace frío.', 'snowflake', 'No hace frío.', '', 'Frío'],
  seca: ['Tierra seca.', 'desert', 'Tierra mojada.', 'seedling', 'Tierra seca'], cinturon: ['Cinturón puesto.', 'check-mark-button', 'Cinturón suelto.', '', 'Cinturón puesto'],
};
export const casos = v => rango(2 ** v.sens.length).map(b => Object.fromEntries(v.sens.map((s, i) => [s, !!(b >> i & 1)])));
// chip: { a, na, y, b, nb }: sensor y si va con NO; y: 'Y' u 'O'
export const piensa = (v, q, caso) => { const a = caso[q.a] !== !!q.na, b = caso[q.b] !== !!q.nb; return v.una ? a : q.y === 'Y' ? a && b : a || b; };
export const entero = (v, q) => !!q.a && (v.una || !!q.b && !!q.y);
export const falla = (v, q) => casos(v).find(c => piensa(v, q, c) !== v.quiere(c)) || null;
export function chips(v) {
  const l = [], nos = v.no ? [false, true] : [false];
  for (const a of v.sens) for (const na of nos) { if (v.una) { l.push({ a, na }); continue; } for (const y of ['Y', 'O']) for (const b of v.sens) if (b !== a) for (const nb of nos) l.push({ a, na, y, b, nb }); }
  return l.filter(q => !falla(v, q));
}

// ---------- Bancos y niveles ----------
// meta: lo que hay que conseguir, y es el título; si: lo que pasa cuando funciona; ic: el dibujo de su botón
const LUCES = [
  { meta: 'Enciende el faro', si: '¡Faro encendido! El barco ya ve la costa.', ic: 'own:lighthouse', n: 3, largo: 8, luces: 1, sobra: 0 },
  { meta: 'Enciende las luces del coche', si: '¡Luces! Cuidado con el ciervo.', ic: 'automobile', n: 3, largo: 8, luces: 2, sobra: 1 },
  { meta: 'Pon en marcha el ventilador', si: '¡Qué fresquito! El ventilador gira.', ic: 'hot-face', n: 4, largo: 10, luces: 1, sobra: 2 },
  { meta: 'Enciende el árbol de Navidad', si: '¡El árbol brilla!', ic: 'christmas-tree', n: 4, largo: 10, luces: 2, sobra: 3 },
  { meta: 'Pon la música de la fiesta', si: '¡Suena la música! A bailar.', ic: 'musical-notes', n: 4, largo: 12, luces: 2, sobra: 4 },
  { meta: 'Enciende el horno', si: '¡Horno caliente! La pizza está lista.', ic: 'pizza', n: 4, largo: 12, luces: 2, llave: 1, sobra: 3 },
  { meta: 'Despierta al robot', si: '¡El robot se ha levantado!', ic: 'own:robot', n: 5, largo: 14, luces: 2, llave: 1, sobra: 6 },
  { meta: 'Ilumina el estadio', si: '¡Focos encendidos! Empieza el partido.', ic: 'soccer-ball', n: 5, largo: 16, luces: 3, llave: 1, sobra: 8 }
];
export const BANCOS = [
  { id: 'giro', n: 'Engranajes', ic: 'gear', color: '#ffd8a8', lema: 'Mueve cosas con ruedas', regla: 'Pon ruedas en los ejes vacíos hasta que gire la de la estrella.', oro: 'Dos ruedas que se tocan giran al revés una de otra. Así funcionan los relojes de agujas y las cajas de cambios.', niveles: [
    { meta: 'Sube el cubo del pozo', si: '¡Arriba! El cubo ha subido lleno de agua.', ic: 'droplet', ejes: [[3.6, 3.6, 3], [6.2, 7.9], [10.4, 5.3, 3]], ruedas: [2] },
    { meta: 'Baja el puente del castillo', si: '¡Puente abajo! El caballo ya puede entrar.', ic: 'castle', ejes: [[3.6, 3.6, 3], [7, 7.3], [4, 7.9], [11.7, 5.9, 3]], ruedas: [2, 4] },
    { meta: 'Levanta la barrera del camión', si: '¡Barrera arriba! El camión ya pasa.', ic: 'delivery-truck', ejes: [[3.6, 9, 3], [8.6, 9.1], [10.4, 4.4], [16.4, 3.6, 3]], ruedas: [2, 3] },
    { meta: 'Haz girar la noria', si: '¡La noria da vueltas! Todos a bordo.', ic: 'admission-tickets', ejes: [[3.6, 5.9, 3], [8.6, 9.2], [12.9, 6.7], [13.5, 2.6], [15.2, 11.2, 3]], ruedas: [2, 3, 3] },
    { meta: 'Abre el telón del teatro', si: '¡Telón arriba! Empieza la función.', ic: 'performing-arts', ejes: [[3.6, 3.6, 3], [6.6, 9.9], [10.5, 4.2], [13.9, 7.8], [7.3, 5.8], [15.8, 12.5, 3]], ruedas: [2, 3, 4] },
    { meta: 'Sube el ancla del barco', si: '¡Ancla arriba! El barco puede zarpar.', ic: 'anchor', ejes: [[3.6, 9, 3], [5.9, 4.6], [10.5, 6.4], [8.7, 4.1], [5.1, 13.4], [15.8, 3.6, 3]], ruedas: [2, 3, 4], quiere: -1 },
    { meta: 'Sube al gato en el ascensor', si: '¡El gato ha llegado a casa!', ic: 'cat-face', ejes: [[3.6, 11.7, 3], [6.5, 6.4], [9.7, 2.6], [13.6, 3.4], [9.7, 10.9], [11.4, 5.9], [15.9, 7.8, 3]], ruedas: [2, 2, 3, 4], quiere: 1 },
    { meta: 'Pon de pie el cohete', si: '¡Cohete listo! Tres, dos, uno…', ic: 'rocket', ejes: [[3.6, 11.3, 3], [8.3, 7.6], [11.8, 13.6], [13.7, 7.9], [9.6, 10.6], [10.7, 5.1], [14.9, 15], [16.2, 3.6, 3]], ruedas: [2, 3, 3, 3, 4], quiere: 1 }] },
  { id: 'palanca', n: 'Balancín', ic: 'scale', color: '#b2f2bb', lema: 'Levanta y endereza cosas', regla: 'Coloca todas las cajas para que el balancín quede recto. Lejos del centro pesan más.', oro: 'Lejos del centro, una caja pequeña puede con una grande. Por eso ayudan tanto las palancas: un abridor, unas tijeras o un cascanueces.', niveles: [
    { meta: 'Abre el cofre del tesoro', si: '¡Cofre abierto! Los dos lados hacen la misma fuerza.', ic: 'gem-stone', fijos: { '-2': 3 }, pesos: [3] },
    { meta: 'Mueve la roca de la cueva', si: '¡Roca fuera! El oso ya puede salir.', ic: 'rock', fijos: { '-4': 1 }, pesos: [2] },
    { meta: 'Pon recto el puente', si: '¡Recto! La cabra ha cruzado el río.', ic: 'goat', fijos: { '-2': 6 }, pesos: [3] },
    { meta: 'Endereza el barco', si: '¡Barco recto! Ya no se hunde.', ic: 'ship', fijos: { '-3': 4 }, pesos: [2, 4] },
    { meta: 'Levanta el coche', si: '¡Coche arriba! Ya se puede cambiar la rueda.', ic: 'automobile', fijos: { '-4': 5 }, pesos: [3, 4] },
    { meta: 'Lleva la tarta sin que se caiga', si: '¡Tarta entera! Empieza la fiesta.', ic: 'birthday-cake', fijos: { '-4': 3, '-1': 2 }, pesos: [1, 2, 4] },
    { meta: 'Ayuda al mono equilibrista', si: '¡Qué equilibrio! El mono ha cruzado.', ic: 'monkey-face', fijos: { '-3': 5, 2: 2 }, pesos: [1, 3, 5], dos: true },
    { meta: 'Endereza el avión', si: '¡Alas rectas! El avión despega.', ic: 'airplane', fijos: { '-4': 6, '-1': 3, 3: 1 }, pesos: [1, 4, 6], dos: true }] },
  { id: 'grua', n: 'Grúas y poleas', ic: 'crane', color: '#ffc9c9', lema: 'Sube cargas a su piso', regla: 'Elige las poleas y los metros de cuerda. Cada piso mide un metro.', oro: 'Con más poleas, la carga pesa menos en tus manos, pero tienes que tirar de más cuerda. Así levantan las grúas cosas enormes.', niveles: [
    { meta: 'Sube la maleta al piso 2', si: '¡Maleta en su piso!', ic: 'luggage', poleas: 1, cuerda: 4, cargas: [{ c: 'luggage', n: 'La maleta', w: 2, f: 2, h: 2 }] },
    { meta: 'Sube la tele al piso 1', si: '¡Tele en su sitio! Con dos poleas cuesta la mitad.', ic: 'television', poleas: 2, cuerda: 6, cargas: [{ c: 'television', n: 'La tele', w: 4, f: 2, h: 1 }] },
    { meta: 'Sube la bañera al piso 2', si: '¡Bañera arriba! Hora del baño.', ic: 'bathtub', poleas: 3, cuerda: 9, cargas: [{ c: 'bathtub', n: 'La bañera', w: 6, f: 2, h: 2 }] },
    { meta: 'Sube la campana a la torre', si: '¡Campana en la torre!', ic: 'bell', poleas: 4, cuerda: 6, cargas: [{ c: 'bell', n: 'La campana', w: 6, f: 3, h: 3 }] },
    { meta: 'Rescata a la vaca', si: '¡Vaca a salvo! Muuu.', ic: 'cow', poleas: 4, cuerda: 9, cargas: [{ c: 'cow', n: 'La vaca', w: 8, f: 2, h: 2 }] },
    { meta: 'Sube la cama y la guitarra', si: '¡Mudanza terminada!', ic: 'bed', poleas: 4, cuerda: 9, cargas: [{ c: 'bed', n: 'La cama', w: 9, f: 3, h: 3 }, { c: 'guitar', n: 'La guitarra', w: 3, f: 3, h: 2 }] },
    { meta: 'Sube al elefante y al ratón', si: '¡Los dos amigos ya están juntos!', ic: 'elephant', poleas: 4, cuerda: 12, cargas: [{ c: 'elephant', n: 'El elefante', w: 12, f: 3, h: 3 }, { c: 'mouse-face', n: 'El ratón', w: 1, f: 3, h: 3 }] },
    { meta: 'Monta el museo', si: '¡Museo montado! Ya se puede visitar.', ic: 'classical-building', poleas: 4, cuerda: 8, cargas: [{ c: 'crown', n: 'La corona', w: 4, f: 2, h: 4 }, { c: 'bone', n: 'El hueso de dinosaurio', w: 7, f: 2, h: 2 }, { c: 'gem-stone', n: 'El diamante gigante', w: 5, f: 2, h: 1 }] }] },
  { id: 'loca', n: 'Máquina loca', ic: 'gift', color: '#eebefa', lema: 'Suelta la bola y mira', regla: 'Coloca las piezas en los huecos y suelta la bola. Tiene que llegar a la meta.', oro: 'Has hecho una máquina en cadena: cada pieza empuja a la siguiente. Ahora inventa la tuya en «Inventa tu máquina».', niveles: [
    { meta: 'Mete la bola en el agujero', si: '¡Dentro! La bola está en el agujero.', ic: 'chequered-flag', m: 'P...../....../....../....../.###../....../....../....C.', q: { R: 1 } },
    { meta: 'Toca la campana', si: '¡Talán, talán! La campana ha sonado.', ic: 'bell', m: '.....P/....../...##./....../.##.../....../....../...C..', q: { R: 1, L: 1 } },
    { meta: 'Mete la bola en la cesta', si: '¡Canasta! La bola está en la cesta.', ic: 'basket', m: 'P...../....../##..../....../..###./....../.#..../..C...', q: { R: 2, L: 1 } },
    { meta: 'Tira los bolos', si: '¡Pleno! No queda ni un bolo de pie.', ic: 'volleyball', m: 'P...../....../#...../....../.####./.....#/.#..../C.....', q: { '>': 1, L: 1 } },
    { meta: 'Explota el globo', si: '¡Pum! El globo ha explotado.', ic: 'balloon', m: 'P...../....../....../....../.###../.###../..#.../.....C', q: { R: 1, T: 1 } },
    { meta: 'Enciende la bombilla', si: '¡Luz! La bola ha dado al botón.', ic: 'light-bulb', m: '.....P/....../.#####/....../....../....../.##..#/....C.', q: { '>': 1, T: 1, L: 1 } },
    { meta: 'Abre la jaula del loro', si: '¡Libre! El loro ya puede volar.', ic: 'parrot', m: '.....P/....../.#####/...#../....../##..../...#.C/.....#', q: { R: 1, '>': 1, '<': 1, T: 1 } },
    { meta: 'Lanza el cohete', si: '¡Despegue! El cohete ha salido volando.', ic: 'rocket', m: '.....P/....../..###./....../...#.#/..##../...##./....#C', q: { R: 2, '<': 1, T: 1 } }] },
  { id: 'circuito', n: 'Circuitos', ic: 'plug', color: '#fff3bf', lema: 'Lleva la corriente', regla: 'Gira las piezas del tablero. La corriente sale de la pila, pasa por las bombillas y vuelve.', oro: 'La corriente solo pasa si el camino está cerrado: eso hace un interruptor, abrirlo y cerrarlo. ¡Con los enchufes de casa no se juega!', niveles: LUCES },
  { id: 'averia', n: 'Averías', ic: 'toolbox', color: '#c5f6fa', lema: 'Arregla los cables', regla: 'Arregla los cables y toca los interruptores. Solo tiene que funcionar lo que lleva la marca verde.', oro: 'El metal de dentro del cable deja pasar la corriente: es conductor. El plástico de fuera no: es aislante. En casa no toques cables ni enchufes. Si ves uno roto, avisa a un adulto.', niveles: [
    { meta: 'Arregla la linterna', si: '¡Linterna arreglada! El cable nuevo deja pasar la corriente.', ic: 'light-bulb', obj: ['own:cuerda', 'own:cable'], filas: [['h', { c: 'light-bulb', n: 'La linterna', va: 1 }]] },
    { meta: 'Enciende la tele y apaga la radio', si: '¡Silencio! Empieza la película.', ic: 'television', obj: ['own:cuerda', 'own:cable'], filas: [['i0', 'h', { c: 'television', n: 'La tele', va: 1 }], ['i1', { c: 'musical-notes', n: 'La radio' }]] },
    { meta: 'Arregla el timbre', si: '¡Ding, dong! El timbre suena.', ic: 'bell', t: 'El cable pelado se tapa con cinta.', obj: ['own:cable', 'own:cinta', 'own:cuerda'], filas: [['h', { c: 'bell', n: 'El timbre', va: 1 }], ['p']] },
    { meta: 'Calla la alarma', si: '¡Por fin! La alarma se ha callado.', ic: 'speaker-high-volume', obj: ['own:cinta', 'own:cable', 'own:cable'], filas: [['p', { c: 'speaker-high-volume', n: 'La alarma' }], ['h', { c: 'light-bulb', n: 'La luz', va: 1 }], ['i0', 'h', { c: 'video-camera', n: 'La cámara', va: 1 }]] },
    { meta: 'Despierta al robot sin poner la tele', si: '¡El robot está en marcha!', ic: 'own:robot', obj: ['own:cinta', 'own:cable', 'own:cuerda'], comun: ['h'], filas: [['i1', { c: 'television', n: 'La tele' }], ['i0', { c: 'own:robot', n: 'El robot', va: 1 }], ['p']] },
    { meta: 'Pon en marcha el tren', si: '¡Chu, chu! El tren ya anda.', ic: 'locomotive', obj: ['own:cable', 'own:cinta', 'own:cable', 'own:cinta'], filas: [['h', 'i0', 'h', { c: 'locomotive', n: 'El tren', va: 1 }], ['p', { c: 'fire', n: 'La estufa' }], ['h', { c: 'bell', n: 'La campana' }], ['p']] },
    { meta: 'Salva los helados', si: '¡Helados salvados! La nevera vuelve a enfriar.', ic: 'ice-cream', obj: ['own:cable', 'own:cinta', 'own:cable', 'own:cinta'], comun: ['h', 'i0'], filas: [['h', { c: 'ice-cream', n: 'La nevera', va: 1 }], ['p', { c: 'fire', n: 'La estufa' }], ['i1', { c: 'light-bulb', n: 'La luz', va: 1 }], ['p']] },
    { meta: 'Devuelve la luz al hospital', si: '¡Hospital en marcha! Se te da genial la electricidad.', ic: 'hospital', obj: ['own:cable', 'own:cinta', 'own:cable', 'own:cuerda', 'own:cable'], comun: ['i0', 'h'], filas: [['i0', 'h', { c: 'ambulance', n: 'La ambulancia', va: 1 }], ['h', 'p', { c: 'light-bulb', n: 'La luz', va: 1 }], ['p', 'i1', { c: 'speaker-high-volume', n: 'La alarma' }], ['p']] }] },
  { id: 'cerebro', n: 'Electrónica', ic: 'chip', color: '#d0bfff', lema: 'Dale un cerebro a la máquina', regla: 'Elige los sensores del chip.', oro: 'Los ordenadores, los móviles y los robots piensan así: con millones de interruptores diminutos que solo saben decir sí o no.', niveles: [
    { meta: 'La luz de la nevera', orden: 'La luz se enciende cuando la puerta está abierta.', si: '¡Funciona! Se enciende sola al abrir.', ic: 'door', una: 1, sens: ['noche', 'puerta', 'lluvia'], sal: ['light-bulb', 'La luz'], quiere: c => c.puerta },
    { meta: 'El ventilador listo', orden: 'El ventilador funciona cuando no hace frío.', si: '¡Funciona! NO le da la vuelta al sensor.', ic: 'dashing-away', una: 1, no: 1, sens: ['frio', 'lluvia'], sal: ['dashing-away', 'El ventilador'], quiere: c => !c.frio },
    { meta: 'La farola que ahorra', orden: 'La farola se enciende si es de noche y además hay alguien.', si: '¡Funciona! Con Y tienen que cumplirse las dos cosas.', ic: 'crescent-moon', sens: ['noche', 'gente'], sal: ['light-bulb', 'La farola'], quiere: c => c.noche && c.gente },
    { meta: 'La alarma del museo', orden: 'La alarma suena si se abre la puerta o si se abre la ventana.', si: '¡Funciona! Con O basta con una de las dos.', ic: 'raccoon', sens: ['puerta', 'gente', 'ventana'], sal: ['speaker-high-volume', 'La alarma'], quiere: c => c.puerta || c.ventana },
    { meta: 'El riego del huerto', orden: 'El riego se abre si la tierra está seca, pero nunca cuando llueve.', si: '¡Funciona! Ni una gota de más.', ic: 'seedling', no: 1, sens: ['lluvia', 'seca'], sal: ['droplet', 'El riego'], quiere: c => c.seca && !c.lluvia },
    { meta: 'El tendedero automático', orden: 'El tendedero recoge la ropa si llueve o si es de noche.', si: '¡Funciona! La ropa siempre seca.', ic: 't-shirt', no: 1, sens: ['gente', 'lluvia', 'noche'], sal: ['t-shirt', 'El tendedero'], quiere: c => c.lluvia || c.noche },
    { meta: 'El aviso del cinturón', orden: 'El coche pita si hay alguien sentado sin el cinturón puesto.', si: '¡Funciona! Ahora nadie se olvida.', ic: 'automobile', no: 1, sens: ['lluvia', 'cinturon', 'gente'], sal: ['speaker-high-volume', 'El pitido'], quiere: c => c.gente && !c.cinturon },
    { meta: 'El robot que limpia', orden: 'El robot limpia solo si no hay nadie y no es de noche.', si: '¡Funciona! Limpia sin molestar.', ic: 'own:robot', no: 1, sens: ['noche', 'puerta', 'gente'], sal: ['own:robot', 'El robot'], quiere: c => !c.gente && !c.noche }] },
  { id: 'linea', n: 'Línea del tiempo', ic: 'reloj', color: '#a5d8ff', lema: '¿Qué se inventó antes?', regla: 'Toca el hueco donde va cada invento: los más antiguos, primero.', oro: 'Casi ningún invento nace solo: sin rueda no hay coche, y sin teléfono no hay móvil. El siguiente puede ser tuyo.', niveles: [
    { pon: ['avion'], van: ['rueda', 'movil', 'telescopio'] }, { pon: ['tren'], van: ['papel', 'satelite', 'coche'] }, { pon: ['bombilla'], van: ['imprenta', 'tele', 'bici', 'web'] },
    { pon: ['autogiro'], van: ['submarino', 'chupachups', 'teleferico'], t: 'Todos son inventos de aquí.' }, { pon: ['foto'], van: ['brujula', 'telefono', 'luna', 'globo', 'cine'] },
    { pon: ['tren'], van: ['gafas', 'submarino', 'movil', 'papel', 'autogiro'] }, { pon: ['luna'], van: ['imprenta', 'chupachups', 'bici', 'gafas', 'web', 'teleferico'] },
    { pon: ['coche'], van: ['telescopio', 'cine', 'foto', 'satelite', 'telefono', 'movil', 'autogiro'] }] },
];
BANCOS.forEach(b => b.niveles.forEach((x, i) => { x.id = b.id.slice(0, 2) + (i + 1); x.banco = b.id; x.s = 201 + i; })); // s: la semilla de los circuitos; cambiarla cambia el nivel
export const NIVELES = BANCOS.flatMap(b => b.niveles);
export const hazCircuito = v => circuito(v, azar(v.s));

// ---------- Inventa tu máquina ----------
export const HUECOS = 3, VACIA = 'P...../....../....../....../....../....../....../.....C';
export const mia = t => typeof t === 'string' && /^([.#PCRL<>T]{6}\/){7}[.#PCRL<>T]{6}$/.test(t) && t.split('P').length === 2 && t.split('C').length === 2 ? t : VACIA;
