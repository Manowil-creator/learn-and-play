// Carreras de coches (v4.62): circuitos y conducción, sin DOM, como moto.js.
// Cada coche va referido a la pista: s es lo recorrido por el centro y d lo que se aparta de él (positivo = derecha).
// Una unidad es un metro. El coche acelera solo: la habilidad está en trazar, derrapar para coger las curvas cerradas
// (y soltar a tiempo para llevarse el turbo), entrar rápido en las rampas y hacer trucos en el aire.
export const W = 8, MURO = 13;                 // media anchura del asfalto; a esa distancia del centro están las vallas
export const DS = 2, KMH = 4.6;                // paso del trazado; m/s → km/h del marcador
export const G = 34;
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mod = (a, n) => ((a % n) + n) % n;
export const wrapPi = a => mod(a + Math.PI, TAU) - Math.PI;
const smooth = t => t * t * (3 - 2 * t), hash = n => { let h = Math.imul(n + 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };

// Cuatro mundos que se turnan. liso: la zona resbaladiza o lenta propia; foso: lo que hay bajo el salto grande
export const MUNDOS = [
  { id: 'playa', n: 'La playa', foso: 'agua', zona: 'arena', obst: ['conos', 'pelota', 'sombrilla'] },
  { id: 'nieve', n: 'La nieve', foso: 'hielo', zona: 'hielo', obst: ['conos', 'muneco', 'bloque'] },
  { id: 'desierto', n: 'El desierto', foso: 'canon', zona: 'arena', obst: ['conos', 'cactus', 'barril'] },
  { id: 'ciudad', n: 'La ciudad de noche', foso: 'agua', zona: 'charco', obst: ['conos', 'barril', 'caja'] },
];
export const mundoDe = n => MUNDOS[(n - 1) % MUNDOS.length];
// Radio de cada obstáculo y si hace trompear. Los conos solo frenan un poco
export const OBST = { conos: { r: 1, leve: 1 }, pelota: { r: 1.4, leve: 1 }, sombrilla: { r: 1.1 }, muneco: { r: 1.3 }, bloque: { r: 1.5 }, cactus: { r: 1.1 }, barril: { r: 1.1 }, caja: { r: 1.4 },
  cangrejo: { r: 1.3, leve: 1 }, bola: { r: 1.5 }, rodadora: { r: 1.3, leve: 1 }, robot: { r: 1.1 } };
// Los que cruzan la pista de lado a lado. t: segundos de carrera
const CRUZA = { playa: 'cangrejo', nieve: 'bola', desierto: 'rodadora', ciudad: 'robot' };
export const dObst = (o, t) => o.mov ? o.d + o.mov.a * Math.sin(o.mov.w * t + o.mov.f) : o.d;

// Cada circuito: nombre, puntos por los que pasa [x, z, altura] (el primero está en la recta de salida) y lo que lleva en las rectas.
// saltos: 'rampa' (pequeña), 'media' (solo medio ancho, se elige) y 'foso' (el grande, que hay que coger con velocidad)
export const CIRCUITOS = [
  { n: 'Bahía Palmera', p: [[0, 0], [70, 0], [135, 14], [165, 65], [140, 118], [80, 125], [20, 118], [-50, 128], [-98, 90], [-90, 30], [-50, 2]], saltos: ['rampa'], obst: 2, zonas: 0 },
  { n: 'Pico Nevado', p: [[0, 0], [80, 0, 1], [140, 20, 3], [150, 80, 6], [100, 105, 7], [85, 150, 7], [30, 170, 5], [-45, 160, 3], [-75, 110, 2], [-40, 75, 1], [-85, 38], [-60, 2]], saltos: ['foso', 'rampa'], obst: 3, zonas: 1 },
  { n: 'Cañón Rojo', p: [[0, 0], [90, 0], [150, -20, 2], [195, 15, 4], [180, 70, 5], [120, 75, 5], [85, 115, 4], [115, 165, 3], [70, 200, 2], [-30, 190, 1], [-75, 150], [-60, 95], [-90, 45], [-55, 4]], saltos: ['foso', 'media'], obst: 4, zonas: 1 },
  { n: 'Neón Central', p: [[0, 0], [85, 0], [125, 25], [125, 90], [160, 125], [155, 180], [100, 195], [55, 165], [45, 95], [0, 75], [-45, 100], [-50, 165], [-100, 185], [-135, 145], [-130, 40], [-90, 2]], saltos: ['rampa', 'foso'], obst: 4, zonas: 2 },
  { n: 'Isla Tortuga', p: [[0, 0], [100, 0, 1], [160, -25, 3], [210, 10, 4], [200, 75, 4], [145, 95, 3], [120, 150, 2], [50, 165, 2], [20, 110, 1], [-35, 100], [-60, 150], [-125, 140], [-140, 70], [-85, 45], [-60, 4]], saltos: ['foso', 'media', 'rampa'], obst: 5, zonas: 1 },
  { n: 'Lago Helado', p: [[0, 0], [70, 0], [120, -30], [175, -10, 1], [185, 50, 3], [135, 80, 4], [145, 140, 5], [95, 175, 5], [35, 145, 4], [25, 85, 3], [-30, 70, 2], [-50, 130, 2], [-110, 145, 1], [-150, 95], [-135, 25], [-70, 0]], saltos: ['rampa', 'foso'], obst: 5, zonas: 3 },
  { n: 'Dunas Locas', p: [[0, 0], [110, 0, 4], [170, 25, 1], [175, 90, 5], [120, 110, 2], [100, 60, 4], [50, 45, 5], [20, 90, 3], [55, 150, 1], [20, 200, 4], [-60, 195, 6], [-95, 145, 3], [-60, 90, 1], [-105, 45, 3], [-70, 4, 1]], saltos: ['foso', 'rampa', 'media'], obst: 6, zonas: 2 },
  { n: 'Puerto Rayo', p: [[0, 0], [95, 0], [150, 0], [185, 35], [165, 85], [105, 90], [90, 135], [135, 170], [120, 225], [50, 235], [10, 195], [25, 130], [-15, 95], [-70, 120], [-75, 190], [-130, 205], [-165, 160], [-150, 60], [-110, 5]], saltos: ['foso', 'media', 'rampa'], obst: 6, zonas: 2 },
  { n: 'Volcán de Coral', p: [[0, 0], [75, 0, 2], [115, -40, 4], [170, -45, 6], [200, 5, 7], [165, 50, 7], [180, 110, 6], [130, 145, 4], [75, 110, 3], [25, 130, 2], [30, 190, 1], [-30, 215], [-85, 180], [-75, 115], [-125, 80], [-120, 15], [-65, 0]], saltos: ['foso', 'rampa', 'media'], obst: 7, zonas: 2 },
  { n: 'Glaciar Azul', p: [[0, 0], [100, 0, 1], [140, 35, 3], [115, 85, 5], [150, 125, 7], [205, 115, 8], [235, 165, 7], [195, 215, 5], [120, 205, 4], [75, 160, 3], [15, 175, 2], [-35, 215, 2], [-90, 185, 2], [-70, 125, 1], [-20, 85], [-60, 45], [-120, 55], [-140, 10], [-80, -8]], saltos: ['foso', 'media', 'rampa'], obst: 7, zonas: 3 },
  { n: 'Ruta del Trueno', p: [[0, 0], [120, 0, 2], [180, -30, 4], [235, 0, 6], [225, 60, 6], [165, 70, 4], [140, 120, 3], [185, 165, 3], [155, 220, 4], [85, 215, 5], [50, 165, 4], [70, 100, 2], [25, 60, 1], [-35, 85], [-30, 150, 1], [-75, 195, 2], [-135, 165, 2], [-130, 100, 1], [-150, 40], [-85, 2]], saltos: ['foso', 'rampa', 'media'], obst: 8, zonas: 3 },
  { n: 'Gran Premio Estelar', p: [[0, 0], [130, 0], [185, 25, 1], [180, 85, 3], [120, 85, 4], [100, 135, 5], [150, 170, 6], [140, 230, 6], [75, 245, 5], [45, 195, 4], [50, 120, 3], [5, 75, 2], [-45, 100, 1], [-40, 170], [-80, 220], [-140, 200], [-145, 135], [-105, 85], [-150, 45], [-135, -10], [-75, -10]], saltos: ['foso', 'media', 'foso'], obst: 8, zonas: 3 },
];
export const TOTAL = CIRCUITOS.length;
export const velDe = n => 36 + Math.min(8, .75 * (n - 1)); // velocidad punta: sube con cada circuito
export const exigencia = n => Math.min(1, .3 + .1 * (n - 1)); // las primeras carreras enderezan un poco el coche

const hechas = new Map();
export function pista(n) {
  if (hechas.has(n)) return hechas.get(n);
  const C = CIRCUITOS[n - 1], M = mundoDe(n), P0 = C.p.map(q => [q[0], q[1], q[2] || 0]), m = P0.length, fino = [];
  for (let i = 0; i < m; i++) for (let k = 0; k < 24; k++) { // curva suave que pasa por los puntos (Catmull-Rom cerrada)
    const t = k / 24, [a, b, c, d] = [-1, 0, 1, 2].map(j => P0[mod(i + j, m)]);
    fino.push([0, 1, 2].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3)));
  }
  let pts = reparte(fino);
  for (let v = 0; v < 26; v++) pts = pts.map((q, i) => { const a = pts[mod(i - 1, pts.length)], b = pts[(i + 1) % pts.length]; return q.map((x, e) => x * .5 + (a[e] + b[e]) * .25); }); // quita picos
  // Ninguna curva más cerrada de 18 m de radio: si la hay, se suaviza solo ese trozo
  for (let v = 0; v < 400; v++) { const n0 = pts.length, mal = new Set(); pts.forEach((q, i) => { const a = pts[mod(i - 2, n0)], b = pts[(i + 2) % n0], g = wrapPi(Math.atan2(b[1] - q[1], b[0] - q[0]) - Math.atan2(q[1] - a[1], q[0] - a[0])) / (2 * DS); if (Math.abs(g) > 1 / 19) for (let j = -8; j <= 8; j++) mal.add(mod(i + j, n0)); });
    if (!mal.size) break; pts = pts.map((q, i) => { if (!mal.has(i)) return q; const a = pts[mod(i - 1, n0)], b = pts[(i + 1) % n0]; return q.map((x, e) => x * .5 + (a[e] + b[e]) * .25); }); }
  pts = reparte(pts);
  const N = pts.length, L = N * DS, h = pts.map((q, i) => { const a = pts[mod(i - 1, N)], b = pts[(i + 1) % N]; return Math.atan2(b[1] - a[1], b[0] - a[0]); });
  let kap = h.map((x, i) => wrapPi(h[(i + 1) % N] - h[mod(i - 1, N)]) / (2 * DS));
  for (let v = 0; v < 3; v++) kap = kap.map((x, i) => (kap[mod(i - 1, N)] + 2 * x + kap[(i + 1) % N]) / 4);
  const T = { n, mundo: M, nombre: C.n, pts, h, kap, N, L, vel: velDe(n), exig: exigencia(n), vueltas: L > 1100 ? 2 : 3, rampas: [], fosos: [], turbos: [], monedas: [], obst: [], zonas: [], baches: [] };
  coloca(T, C); hechas.set(n, T); return T;
}
function reparte(l) { // puntos cada DS metros exactos en planta
  let tot = 0; const c = l.map((q, i) => { const b = l[(i + 1) % l.length], k = Math.hypot(b[0] - q[0], b[1] - q[1]); tot += k; return k; });
  const N = Math.round(tot / DS), paso = tot / N, o = []; let i = 0, ac = 0;
  for (let k = 0; k < N; k++) { const s = k * paso; while (ac + c[i] < s) ac += c[i++]; const t = (s - ac) / c[i], b = l[(i + 1) % l.length]; o.push(l[i].map((x, e) => x + (b[e] - x) * t)); }
  return o;
}
const lee = (T, l, s) => { const x = mod(s, T.L) / DS, i = Math.floor(x) % T.N, t = x - Math.floor(x); return l[i] + (l[(i + 1) % T.N] - l[i]) * t; };
export const curva = (T, s) => lee(T, T.kap, s);
// Punto del mundo: { x, y, z, h (rumbo de la pista) }
export function mundo(T, s, d = 0) {
  const x = mod(s, T.L) / DS, i = Math.floor(x) % T.N, t = x - Math.floor(x), a = T.pts[i], b = T.pts[(i + 1) % T.N], h = T.h[i] + wrapPi(T.h[(i + 1) % T.N] - T.h[i]) * t;
  return { x: a[0] + (b[0] - a[0]) * t - Math.sin(h) * d, y: a[2] + (b[2] - a[2]) * t, z: a[1] + (b[1] - a[1]) * t + Math.cos(h) * d, h };
}
export const pendiente = (T, s) => { const a = T.pts[Math.floor(mod(s - 3, T.L) / DS) % T.N], b = T.pts[Math.floor(mod(s + 3, T.L) / DS) % T.N]; return (b[2] - a[2]) / 6; };

export const RAMPAS = { rampa: { L: 9, h: 1.7 }, media: { L: 9, h: 2 }, foso: { L: 12, h: 3 } };
// Reparte rampas, turbos, monedas y obstáculos. Siempre igual para el mismo circuito
function coloca(T, C) {
  const { L } = T, h = k => hash(T.n * 997 + k), libre = (a, b) => ocupado.every(([x, y]) => b < x || a > y), ocupado = [[-20, 62], [L - 45, L + 20]];
  // Rectas: tramos seguidos con poca curva, de más larga a más corta
  const rectas = []; let ini = -1; const lim = .0115;
  for (let i = 0; i <= T.N; i++) { const r = i < T.N && Math.abs(T.kap[i]) < lim; if (r && ini < 0) ini = i; if (!r && ini >= 0) { rectas.push([ini * DS, i * DS]); ini = -1; } }
  const usa = rectas.map(([a, b]) => [Math.max(a, 64), Math.min(b, L - 46)]).filter(([a, b]) => b - a > 26).sort((x, y) => (y[1] - y[0]) - (x[1] - x[0]));
  const orden = [...C.saltos].sort((a, b) => (b === 'foso') - (a === 'foso')); let nf = 0;
  for (const tipo of orden) {
    const R = RAMPAS[tipo], k = usa.findIndex(([a, b]) => libre(a, b)); if (k < 0) continue; const [a, b] = usa[k];
    const hueco = tipo === 'foso' ? T.n < 5 ? 19 : 22 + Math.min(5, T.n * .45) : 0, r = Math.max(a + 6, Math.min((a + b) / 2 - (hueco ? 26 : 16), a + 26)), lip = r + R.L, lado = h(40 + k) < .5 ? -1 : 1;
    T.rampas.push({ tipo, a: r, b: lip, h: R.h, d0: tipo === 'media' ? (lado < 0 ? -W : .5) : -W, d1: tipo === 'media' ? (lado < 0 ? -.5 : W) : W });
    if (hueco) { T.fosos.push({ a: lip + 1.5, b: lip + 1.5 + hueco, tipo: T.mundo.foso }); T.turbos.push({ s: r - 22, d: nf++ ? 0 : (h(50 + k) - .5) * 6 }); }
    if (tipo === 'media') { T.turbos.push({ s: lip + 34, d: lado * 4 }); }
    for (let j = 0; j < 5; j++) { const t = (j + 1) / 6, vy = lanza({ h: R.h, a: r, b: lip }, T.vel), Tm = (vy + Math.sqrt(vy * vy + 2 * G * R.h)) / G * t; T.monedas.push({ s: lip + T.vel * Tm, d: tipo === 'media' ? lado * 4 : 0, y: Math.max(.9, R.h + vy * Tm - G / 2 * Tm * Tm + .6) }); }
    ocupado.push([r - 34, lip + 62]);
  }
  // Monedas por el interior de las curvas y en las rectas libres; un turbo a la salida de alguna curva
  for (let s = 40, k = 0; s < L - 40; s += 46 + h(100 + k) * 22, k++) {
    if (!libre(s - 6, s + 14)) continue; const kk = curva(T, s + 6), d = Math.abs(kk) > .012 ? Math.sign(kk) * 4.5 : (h(130 + k) - .5) * 10;
    if (k % 4 === 2 && Math.abs(kk) < .02) { T.turbos.push({ s: s + 4, d: d * .8 }); ocupado.push([s - 14, s + 10]); }
    else for (let j = 0; j < 4; j++) T.monedas.push({ s: s + j * 4, d, y: .9 });
  }
  let z = 0; for (let k = 0; z < C.zonas && k < 60; k++) { const s = 70 + h(200 + k) * (L - 140), l = T.mundo.zona === 'hielo' ? 24 : 14, d = (h(260 + k) - .5) * 9; if (!libre(s - 8, s + l + 8)) continue; T.zonas.push({ a: s, b: s + l, d0: d - 3.4, d1: d + 3.4, tipo: T.mundo.zona }); ocupado.push([s - 14, s + l + 14]); z++; }
  // Algo que cruza la pista de lado a lado: hay que calcular el momento
  for (let k = 0, m = 0; m < 1 + Math.floor(T.n / 3) && k < 60; k++) { const s = 110 + h(500 + k) * (L - 190); if (!libre(s - 14, s + 14)) continue; const tipo = CRUZA[T.mundo.id]; T.obst.push({ id: T.obst.length, tipo, s, d: 0, r: OBST[tipo].r, mov: { a: 5.8, w: 1.1 + .06 * T.n, f: h(520 + k) * TAU } }); ocupado.push([s - 18, s + 18]); m++; }
  let o = 0; for (let k = 0; o < C.obst + 4 && k < 200; k++) {
    const s = 80 + h(300 + k) * (L - 150), zigzag = T.n > 1 && h(480 + k) < .3; if (!libre(s - 10, s + (zigzag ? 46 : 10))) continue;
    if (zigzag) { const l = h(490 + k) < .5 ? -1 : 1, tipo = o % 2 ? 'conos' : T.mundo.obst[1]; for (let j = 0; j < 3; j++) { T.obst.push({ id: T.obst.length, tipo, s: s + j * 17, d: l * (j % 2 ? -3.2 : 3.2), r: OBST[tipo].r }); T.monedas.push({ s: s + j * 17, d: l * (j % 2 ? 2.4 : -2.4), y: .9 }); } ocupado.push([s - 22, s + 58]); o++; continue; }
    const tipo = T.mundo.obst[o % 3], d = (h(400 + k) - .5) * 12, dos = T.n > 3 && h(450 + k) < .5;
    T.obst.push({ id: T.obst.length, tipo, s, d, r: OBST[tipo].r }); if (dos) T.obst.push({ id: T.obst.length, tipo, s: s + 1, d: d > 0 ? d - 7.5 : d + 7.5, r: OBST[tipo].r });
    if (tipo === 'conos') [-1, 1].forEach(q => T.obst.push({ id: T.obst.length, tipo, s: s + Math.abs(q), d: d + q * 2, r: 1 }));
    ocupado.push([s - 16, s + 16]); o++;
  }
  // Charcos en todos los mundos, badenes que hacen dar un saltito y baches. Caben más cerca unos de otros que lo demás
  const duro = [[-20, 40], [L - 25, L + 20], ...T.rampas.map(r => [r.a - 26, r.b + 46]), ...T.obst.map(q => [q.s - 7, q.s + 5]), ...T.zonas.map(q => [q.a - 5, q.b + 5]), ...T.turbos.map(q => [q.s - 5, q.s + 5])], cabe = (a, b) => duro.every(([x, y]) => b < x || a > y);
  const reparto = (n, k0, f) => { for (let k = 0, m = 0; m < n && k < 140; k++) if (f(55 + h(k0 + k) * (L - 95), h(k0 + 150 + k))) m++; };
  reparto(1 + Math.floor(L / 480), 1000, s => { if (!cabe(s - 4, s + 16) || Math.abs(curva(T, s + 6)) > .016) return false; T.baches.push({ s, d: 0, tipo: 'baden' }); if (T.n > 2) T.baches.push({ s: s + 12, d: 0, tipo: 'baden' }); duro.push([s - 14, s + 26]); return true; });
  reparto(2 + Math.floor(L / 330), 1400, (s, r) => { if (!cabe(s, s + 10)) return false; const d = (r - .5) * 9; T.zonas.push({ a: s, b: s + 10, d0: d - 2.7, d1: d + 2.7, tipo: 'charco' }); duro.push([s - 8, s + 18]); return true; });
  reparto(2 + Math.floor(L / 170), 1800, (s, r) => { if (!cabe(s - 1, s + 6)) return false; const d = (r - .5) * 11; T.baches.push({ s, d, tipo: 'bache' }); if (h(s) < .6) T.baches.push({ s: s + 5, d: d > 0 ? d - 5 : d + 5, tipo: 'bache' }); duro.push([s - 9, s + 14]); return true; });
  T.monedas.forEach((q, i) => { q.id = i; }); T.obst = T.obst.filter(q => Math.abs(q.d) < W - .6);
}
const lanza = (r, v) => clamp(v * (1.6 * r.h / (r.b - r.a)) * .84, 5, 15);
// ¿Hay suelo ahí? Devuelve la altura sobre la pista, o null en el hueco de un foso
export function suelo(T, s, d) {
  const x = mod(s, T.L);
  for (const r of T.rampas) if (x >= r.a && x < r.b && d > r.d0 - .6 && d < r.d1 + .6) return r.h * ((x - r.a) / (r.b - r.a)) ** 1.6;
  for (const f of T.fosos) if (x > f.a && x < f.b) return null;
  return 0;
}

// ---- Un coche ----
export const nuevoCoche = (T, puesto = 0) => ({ s: -7 - puesto * 6.5, d: puesto % 2 ? 3.4 : -3.4, v: 0, psi: 0, st: 0, der: 0, carga: 0, yaw: 0, y: 0, vy: 0, aire: false, vuelo: 0, botaba: false,
  turbo: 35, turboOn: false, empuje: 0, trompo: 0, inv: 0, agua: 0, truco: 0, trucos: 0, hechos: 0, monedas: 0, golpes: 0, derrapes: 0, reb: 0, squash: 0, fuera: false, zona: '', vib: 0, bache: -1, saltito: false, pelos: {}, ritmo: 1, llega: 0, cogidas: {}, pisado: -1 });
export const NIVEL_CARGA = [.55, 1.25, 2.1], PREMIO_DERRAPE = [.55, 1, 1.6]; // segundos de derrape para cada color de chispa y turbo que da
export const nivelCarga = c => c.carga >= NIVEL_CARGA[2] ? 3 : c.carga >= NIVEL_CARGA[1] ? 2 : c.carga >= NIVEL_CARGA[0] ? 1 : 0;
export const GIRO = .8, DERRAPA = [1.12, .68], T_TRUCO = .5; // giro normal y derrapando (base y lo que añade el volante), en rad/s; lo que dura un truco

// Cinco marchas: fracción de la velocidad punta a la que entra cada una. Devuelve [marcha, revoluciones de 0 a 1]
const MARCHAS = [0, .2, .4, .6, .8, 1.02];
export function marcha(v, vel) { const x = Math.max(0, v / vel); let m = 0; while (m < 4 && x >= MARCHAS[m + 1]) m++; return [m + 1, Math.min(1, (m ? .4 : .1) + (m ? .6 : .9) * (x - MARCHAS[m]) / (MARCHAS[m + 1] - MARCHAS[m]))]; }

// Un paso de física. I: { izq, der, derrapa, turbo, truco }. Los eventos salen en ev
export function pasoCoche(T, c, I, dt, ev) {
  c.inv = Math.max(0, c.inv - dt); c.vib = Math.max(0, c.vib - dt); const antesZona = c.zona; c.squash += -c.squash * Math.min(1, 8 * dt);
  if (c.agua > 0) { // cayó al foso: una grúa lo deja al otro lado
    c.agua -= dt; if (c.agua <= 0) { const x = mod(c.s, T.L), f = T.fosos.find(q => x > q.a - 4 && x < q.b + 4); if (f) c.s += f.b + 5 - x; Object.assign(c, { agua: 0, d: 0, psi: 0, v: 14, y: 2.4, vy: 0, aire: true, vuelo: 0, inv: 1.8, saltito: false, st: 0, der: 0, carga: 0, truco: 0, hechos: 0 }); ev.push('vuelve'); } return;
  }
  const k = T.vel / 32, vmax = T.vel * c.ritmo, quiere = c.trompo > 0 || c.llega ? 0 : clamp((I.derecha ? 1 : 0) - (I.izquierda ? 1 : 0) + (I.volante || 0), -1, 1);
  c.st += (quiere - c.st) * Math.min(1, (quiere ? 9 : 12) * dt);
  const kap = curva(T, c.s), x = mod(c.s, T.L);
  c.fuera = !c.aire && Math.abs(c.d) > W + .4; c.zona = '';
  if (!c.aire) for (const z of T.zonas) if (x > z.a && x < z.b && c.d > z.d0 && c.d < z.d1) c.zona = z.tipo; if (c.zona === 'charco' && antesZona !== 'charco' && c.v > 8) ev.push('charco');
  // Turbo del depósito: se gasta mientras se pulsa
  c.turboOn = !!(I.turbo && c.turbo > 0 && !c.aire && !c.trompo && !c.llega); if (c.turboOn) { c.turbo = Math.max(0, c.turbo - 34 * dt); if (!c.turbo) ev.push('turbo-fin'); }
  c.empuje = Math.max(0, c.empuje - dt);
  const rapido = c.empuje > 0 || c.turboOn;
  if (c.trompo > 0) { c.trompo = Math.max(0, c.trompo - dt); c.yaw += 11 * dt; if (!c.trompo) c.yaw = 0; }
  // ---- Volante ----
  let w;
  if (!c.aire && I.derrapa && !c.der && !c.trompo && !c.llega && c.v > T.vel * .45 && Math.abs(quiere) > .25) { c.der = Math.sign(quiere); c.carga = 0; ev.push('derrapa'); }
  if (c.der && (!I.derrapa || c.trompo || c.llega || c.v < T.vel * .3 || c.fuera && !rapido)) {
    const n = I.derrapa ? 0 : nivelCarga(c); c.der = 0; c.carga = 0; if (n) { c.empuje = Math.max(c.empuje, PREMIO_DERRAPE[n - 1]); c.turbo = Math.min(100, c.turbo + 6 * n); c.derrapes++; ev.push('mini-' + n); } }
  const agarre = c.zona === 'hielo' ? .42 : c.zona === 'charco' ? .55 : 1; // en un charco las ruedas flotan
  if (c.der) { w = c.der * (DERRAPA[0] + DERRAPA[1] * c.st * c.der) * k * agarre; const antes = nivelCarga(c); if (!c.aire) c.carga += dt * (.75 + .4 * c.st * c.der); const n = nivelCarga(c); if (n > antes) ev.push('chispa-' + n); }
  else w = c.st * GIRO * k * agarre * clamp(c.v / 9, 0, 1) * (c.aire ? .35 : 1);
  if (c.trompo) w = 0;
  // Ayuda: sin tocar el volante, el coche se va poniendo recto con la pista. Cuanto más avanzado el circuito, menos
  if (!c.aire && !c.der && c.zona !== 'hielo') { if (Math.abs(quiere) < .1) w += -c.psi * (1.1 + 1.6 * (1 - T.exig)); w += kap * c.v * .45 * (1 - T.exig); }
  if (c.llega) w += kap * c.v - c.psi * 3 - c.d * .03;
  const av = c.v * Math.cos(c.psi) / Math.max(.35, 1 - kap * c.d);
  c.psi = clamp(c.psi + (w - (c.aire ? 0 : kap * av)) * dt, -1.2, 1.2); if (c.aire) c.psi -= kap * av * dt * .8;
  // ---- Velocidad ----
  const frena = I.derrapa && !c.der && !c.aire && Math.abs(quiere) < .25;
  let tope = vmax * (c.der ? .95 : 1) * (1 - .1 * Math.abs(c.der ? 0 : c.st)); if (c.fuera && !rapido) tope = vmax * .5; if (c.zona === 'arena' && !rapido) tope = vmax * .62; if (c.zona === 'charco' && !rapido) tope = vmax * .74;
  if (rapido) tope = vmax * 1.32; if (frena) tope = vmax * .5; if (c.trompo) tope = 7; if (c.llega) tope = vmax * .45;
  tope -= c.aire ? 0 : pendiente(T, c.s) * 26;
  // Acelera poco a poco: fuerte al salir y cada vez menos
  if (!c.aire) c.v += c.v < tope ? Math.min(tope - c.v, (rapido ? 30 : 3 + 11 * Math.max(0, 1 - c.v / vmax)) * dt) : Math.max(tope - c.v, -(frena ? 26 : c.fuera || c.zona ? 24 : c.trompo ? 40 : 11) * dt);
  c.s += av * dt; c.d += c.v * Math.sin(c.psi) * dt;
  if (Math.abs(c.d) > MURO) { const l = Math.sign(c.d); c.d = l * MURO; if (c.psi * l > 0) { if (c.psi * l > .25 && !c.inv) { ev.push('valla'); c.v *= .72; c.inv = .5; c.der = 0; c.carga = 0; } c.psi *= -.35; } }
  if (!c.aire && !c.llega) T.baches.forEach((q, i) => {
    const e = mod(c.s - q.s + T.L / 2, T.L) - T.L / 2; if (Math.abs(e) > 5) { if (c.bache === i) c.bache = -1; return; } if (c.bache === i || Math.abs(e) > 1.5 || q.tipo === 'bache' && Math.abs(c.d - q.d) > 1.75) return; c.bache = i;
    if (q.tipo === 'bache') { c.v *= rapido ? .93 : .84; c.vib = .4; c.squash = 1; c.carga *= .5; if (!c.inv) ev.push('bache'); }
    else if (c.v > T.vel * .4) { c.aire = c.saltito = true; c.vuelo = 0; c.vy = 3.4 + 2.2 * Math.min(1.3, c.v / T.vel); c.y = .1; c.enRampa = null; ev.push('baden'); } });
  c.yaw = c.trompo ? c.yaw : c.yaw + ((c.der ? c.der * (.42 + .22 * c.st * c.der) : c.st * .1) - c.yaw) * Math.min(1, 9 * dt);
  // ---- Suelo, rampas y aire ----
  const y1 = suelo(T, c.s, c.d);
  if (!c.aire) {
    const x2 = mod(c.s, T.L), r = T.rampas.find(q => x2 >= q.b && x2 < q.b + 3 && c.enRampa === q);
    if (r) { c.aire = true; c.vuelo = 0; c.vy = lanza(r, c.v); c.y = r.h; c.truco = 0; c.hechos = 0; c.enRampa = null; ev.push('salta'); }
    else if (y1 === null) { c.aire = true; c.vuelo = 0; c.vy = 0; c.enRampa = null; }
    else { if (y1 > c.y + 1) { c.v *= .7; if (!c.inv) { ev.push('valla'); c.inv = .6; } } c.enRampa = T.rampas.find(q => x2 >= q.a && x2 < q.b && c.d > q.d0 - .6 && c.d < q.d1 + .6) || null; if (y1 < c.y - .8) { c.aire = true; c.vuelo = 0; c.vy = 0; } else c.y = y1; }
  } else {
    c.vuelo += dt; c.vy -= G * dt; c.y += c.vy * dt;
    if (I.truco && !c.truco && !c.pulsado && !c.saltito) { c.truco = .001; ev.push('truco'); }
    if (c.truco) { c.truco += dt / T_TRUCO; if (c.truco >= 1) { c.truco = 0; c.hechos++; ev.push('truco-hecho'); } }
    if (y1 === null ? c.y < -2.6 : c.y <= y1) {
      if (y1 === null) { c.agua = 1.5; c.v = 0; c.golpes++; c.der = 0; c.truco = 0; c.hechos = 0; ev.push('foso'); }
      else { c.aire = c.saltito = false; c.y = y1; c.squash = clamp(-c.vy / 16, 0, 1); const mal = c.truco > .12 && c.truco < .9; ev.push('toma');
        if (mal) { c.v *= .55; ev.push('mal'); } else if (c.hechos) { c.trucos += c.hechos; c.empuje = Math.max(c.empuje, .7 + .35 * c.hechos); c.turbo = Math.min(100, c.turbo + 12 * c.hechos); ev.push('trucos-' + c.hechos); }
        c.vy = 0; c.truco = 0; c.hechos = 0; }
    }
  }
  c.pulsado = !!I.truco;
  // ---- Turbos del suelo ----
  if (!c.aire && !c.llega) T.turbos.forEach((q, i) => { const e = mod(c.s - q.s + T.L / 2, T.L) - T.L / 2; if (Math.abs(e) < 3 && Math.abs(c.d - q.d) < 2.6) { if (c.pisado !== i) { c.pisado = i; c.empuje = Math.max(c.empuje, 1); ev.push('acelera'); } } else if (c.pisado === i && Math.abs(e) > 5) c.pisado = -1; });
}

// ---- La carrera entera ----
// Contra los obstáculos: quien los toca los manda volando y vuelven a los cuatro segundos
export function obstaculos(C, c, ev) {
  if (c.agua || c.inv || c.y > 1.6 || c.llega) return; const T = C.T, lejos = o => Math.abs(c.d - dObst(o, C.t));
  for (const o of T.obst) { if (C.caidos[o.id] > C.t) continue; const e = mod(c.s - o.s + T.L / 2, T.L) - T.L / 2; if (Math.abs(e) > o.r + 1.7 || lejos(o) > o.r + .75) { if (c === C.yo && Math.abs(e) < 1 && lejos(o) < o.r + 1.75 && c.v > T.vel * .55 && !c.fuera && c.pelos[o.id] !== Math.floor(c.s / T.L)) { c.pelos[o.id] = Math.floor(c.s / T.L); c.turbo = Math.min(100, c.turbo + 8); ev.push('pelos'); } continue; }
    C.caidos[o.id] = C.t + 4; C.vuelan.push({ o, t: C.t, v: c.v, d: dObst(o, C.t), l: Math.sign(dObst(o, C.t) - c.d) || 1 });
    if (OBST[o.tipo].leve) { c.v *= .82; c.inv = .25; ev.push('roce-' + o.tipo); } else { c.trompo = .85; c.v *= .45; c.inv = 2; c.golpes++; c.der = 0; c.carga = 0; ev.push('choque-' + o.tipo); }
    return; }
}
export function monedas(T, c, ev) {
  const v = Math.floor(c.s / T.L);
  for (const m of T.monedas) { const e = mod(c.s - m.s + T.L / 2, T.L) - T.L / 2; if (Math.abs(e) > 2.2 || Math.abs(c.d - m.d) > 1.9 || Math.abs(c.y + .8 - m.y) > 2.2 || c.cogidas[m.id] === v) continue; c.cogidas[m.id] = v; c.monedas++; c.turbo = Math.min(100, c.turbo + 5); ev.push('moneda'); }
}
// Coches que se tocan: se empujan hacia los lados, sin daño
export function empujones(cs, evs) {
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = cs[i], b = cs[j], e = a.s - b.s, f = a.d - b.d; if (a.agua || b.agua || Math.abs(e) > 3.7 || Math.abs(f) > 2 || Math.abs(a.y - b.y) > 1.4) continue;
    const l = Math.sign(f) || 1, m = (2 - Math.abs(f)) / 2; a.d += l * m * .5; b.d -= l * m * .5; if (Math.abs(e) > 2.4) { const [t, p] = e > 0 ? [b, a] : [a, b]; if (t.v > p.v) { const x = t.v; t.v = p.v * .98; p.v = Math.min(x, p.v + 2.5); } }
    if (!(a.toque > 0) && !(b.toque > 0)) { a.toque = b.toque = .5; evs[i].push('toque'); evs[j].push('toque'); } }
}
// Rebufo: ir pegado detrás de otro un rato da un empujón
export function rebufo(c, otros, dt, ev) {
  const si = !c.aire && !c.fuera && otros.some(o => { const e = o.s - c.s; return e > 4 && e < 17 && Math.abs(o.d - c.d) < 1.8; });
  c.reb = si ? c.reb + dt : Math.max(0, c.reb - 2 * dt); if (c.reb > 1) { c.reb = 0; c.empuje = Math.max(c.empuje, .8); ev.push('rebufo'); }
}
