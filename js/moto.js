// Motocross: física y circuito puros (sin DOM), como trayectoria.js en Penaltis.
// Coordenadas del mundo: x avanza hacia la derecha, y es la altura. Un mismo groundH(x) sirve
// para la física y para el dibujo, así que ruedas, rampas y obstáculos comparten siempre el suelo.
//
// Cada pantalla es una cadena de tramos (zona de habilidad → carrerilla → rampa → obstáculos →
// aterrizaje) y una meta. Solo se salta con las rampas, y los obstáculos solo aparecen detrás de una.
// La habilidad está en el equilibrio: el gas empina la moto y soltarlo la inclina hacia delante.
export const HB = 40;            // media distancia entre ejes
export const PIT = 95;           // profundidad de un foso
export const KMH = .15;          // unidades/s → km/h del marcador
export const MAX_CAIDAS = 3;
const G = 900, VMAX = 580, VTURBO = 820, REBUFO = 1.07;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const wrapPi = a => { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI; };
const smooth = t => t * t * (3 - 2 * t);
// Generación determinista: el recorrido no se acaba y es el mismo para todos.
export const hash = n => { let h = Math.imul(n + 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };

// Rampas: L largo, H alto, top meseta final, exp curva del perfil (1 = recta), giro inicial en el aire.
export const RAMPAS = {
  madera: { L: 220, H: 100, top: 0, exp: 1, giro: 0 },
  tierra: { L: 240, H: 100, top: 0, exp: 1.6, giro: .2 },
  plataforma: { L: 210, H: 92, top: 240, exp: 0, giro: 0 },
  doble: { L: 240, H: 112, top: 0, exp: 1.5, giro: .1 },
  gigante: { L: 300, H: 160, top: 0, exp: 1.8, giro: .7 },
  muelle: { L: 170, H: 90, top: 0, exp: 1, giro: .1 },      // cama elástica: lanza muy alto, vayas como vayas
  camello: { L: 540, H: 112, top: 0, exp: 0, giro: .1 },    // dos jorobas: subir, bajar y volver a subir
  pared: { L: 270, H: 150, top: 0, exp: 2, giro: .5 },      // curva que acaba casi de pie
};
const ALTAS = ['gigante', 'muelle', 'pared'];              // piden más sitio para aterrizar
// Mundos: cambian con cada pantalla. Cada uno trae sus obstáculos, su foso y sus zonas (el dibujo está en moto-escena.js).
export const MUNDOS = [
  { id: 'valle', n: 'El valle', propios: ['troncos', 'paja', 'agua', 'barro'], zonas: ['cuesta', 'barro', 'baches'] },
  { id: 'nieve', n: 'La nieve', propios: ['muneco', 'bloques', 'grieta'], zonas: ['hielo', 'cuesta', 'baches'] },
  { id: 'desierto', n: 'El desierto', propios: ['cactus', 'huesos', 'arenas'], zonas: ['dunas', 'baches', 'cuesta'] },
  { id: 'noche', n: 'La noche', propios: ['calabazas', 'hoguera', 'lava'], zonas: ['cuesta', 'barro', 'baches'] },
];
// Una pantalla es un número o una pista hecha por el niño (v4.72, moto-pistas.js): { m: mundo, t: [[rampa, obstáculo, zona]], nivel: lo que perdona }
const esPista = n => !!n && typeof n === 'object';
export const nivelDe = n => esPista(n) ? n.nivel : n;
export const mundoDe = n => MUNDOS[esPista(n) ? n.m : Math.max(0, n - 1) % MUNDOS.length]; // la 0 es la escuela (moto-escuela.js)
const COMUNES = ['piedras', 'barrera', 'neumaticos', 'barriles', 'coche', 'conos', 'cajas', 'autobus'];
// Obstáculos: w ancho y h alto de cada pieza; los fosos son un hueco de verdad en el suelo.
export const OBSTACULOS = {
  piedras: { w: 78, h: 50 }, troncos: { w: 108, h: 62 }, barrera: { w: 66, h: 56 }, neumaticos: { w: 84, h: 60 },
  barriles: { w: 92, h: 62 }, paja: { w: 96, h: 56 }, coche: { w: 170, h: 68 },
  conos: { w: 72, h: 46 }, cajas: { w: 88, h: 60 }, autobus: { w: 240, h: 74 },
  muneco: { w: 66, h: 64 }, bloques: { w: 90, h: 56 }, cactus: { w: 66, h: 64 }, huesos: { w: 112, h: 58 }, calabazas: { w: 98, h: 54 }, hoguera: { w: 84, h: 60 },
  agua: { foso: true }, barro: { foso: true }, grieta: { foso: true }, arenas: { foso: true }, lava: { foso: true },
};
// Las primeras pantallas van presentando lo nuevo; después, el recorrido sale solo.
const INICIO = [
  [['madera', 'piedras'], ['tierra', 'troncos'], ['plataforma', 'barrera'], ['doble', 'agua'], ['muelle', 'paja'], ['gigante', 'neumaticos'], ['tierra', 'coche']],
  [['gigante', 'muneco'], ['madera', 'grieta'], ['camello', 'bloques']],
  [['camello', 'cactus'], ['tierra', 'arenas'], ['pared', 'huesos']],
  [['muelle', 'calabazas'], ['doble', 'lava'], ['camello', 'hoguera']],
];

const ESCUELA = [['madera', 'conos'], ['tierra', 'troncos'], ['madera', 'piedras'], ['muelle', 'cajas']];

function launchVy(tipo, v) {
  const r = RAMPAS[tipo];
  if (tipo === 'plataforma') return 130;
  if (tipo === 'muelle') return 640;
  if (tipo === 'camello') return Math.min(480, v * .58 + 40);
  return Math.min(ALTAS.includes(tipo) ? 590 : 480, v * (r.exp * r.H / r.L) * 1.1 + 40);
}
// Hasta dónde llega la rueda trasera (medido desde el borde de la rampa) saltando a velocidad v.
export function alcance(tipo, v, yL = 0) {
  const vy = launchVy(tipo, v), y0 = RAMPAS[tipo].H * (tipo === 'plataforma' ? 1 : .85);
  return v * .97 * (vy + Math.sqrt(vy * vy + 2 * G * (y0 - yL))) / G - 2 * HB;
}

// Zonas de habilidad: cada una se pasa bien con un gesto distinto.
export const ZONAS = {
  cuesta: { L: 1250, alto: 300 },   // la pendiente empina la moto: ADELANTE o soltar gas
  barro: { L: 430 },               // la rueda delantera se hunde: pasar en caballito
  baches: { L: 560, n: 5 },        // de prisa rebotan y empinan: soltar gas o echarse ADELANTE
  hielo: { L: 520 },               // con gas la rueda patina y frena: soltarlo y dejarse llevar
  dunas: { L: 1260, alto: 120, n: 3 }, // tres cuestas seguidas: ADELANTE en cada una
  balancin: { L: 520, alto: 62, medio: 200 }, // v4.86: un tronco que vuelca al pasar: quien venga detrás espera a que vuelva
};
// En las pistas propias, la velocidad que pide cada salto: la justa para que el obstáculo quepa debajo. Sin turbo: se pasan siempre.
const SUAVE = 380, FUERTE = 470, hueco = (tipo, v) => Math.max(110, alcance(tipo, v, tipo === 'doble' ? 55 : 0) - 12);
export const cabe = (tipo, obst, v = FUERTE) => !!OBSTACULOS[obst].foso || OBSTACULOS[obst].w <= hueco(tipo, v) - 45;
const pide = (tipo, obst) => { let v = SUAVE; while (v < FUERTE && !cabe(tipo, obst, v)) v += 10; return v; };
// El tronco balancín: el suelo que pisa cada moto es siempre el mismo (sube hasta el centro y baja, porque el tronco vuelca con ella).
// Lo que cambia con el tiempo es si se puede subir. s.vuelco guarda cuándo volcó cada tronco; s.mira, las listas que hay que mirar: en una carrera, las de todos
const sube = d => Math.sqrt(d * d + 900) - 30;
const loma = (z, x) => Math.max(0, ZONAS.balancin.alto * (1 - sube(x - pivote(z)) / sube(ZONAS.balancin.medio)));
export const pivote = z => (z.a + z.b) / 2, ESPERA = 1.2, VUELVE = .5;
const volco = (s, i) => Math.max(-9, ...s.mira.map(l => l[i] ?? -9));
export const libre = (s, i, t = s.t) => t - volco(s, i) >= ESPERA + VUELVE;
// Hacia dónde está echado: -1, listo para subir; 1, volcado al otro lado
export const echado = (s, i, t = s.t) => { const q = t - volco(s, i); return q < 0 || q >= ESPERA + VUELVE ? -1 : q < .15 ? q / .075 - 1 : q < ESPERA ? 1 : 1 - 2 * smooth((q - ESPERA) / VUELVE); };
export const juntos = (...l) => { const v = {}; for (const s of l) { s.vuelco = v; s.mira = [v]; } return v; }; // los que corren a la vez comparten troncos
const tramos = [];
let pantalla = 1;
export const saltosDe = n => esPista(n) ? n.t.length : n ? Math.min(13, 7 + Math.floor(n / 2)) : ESCUELA.length;
export const exigencia = n => Math.min(1, .55 + .09 * (nivelDe(n) - 1)); // las primeras perdonan más
export function usarPantalla(n) { if (n !== pantalla) { pantalla = n; tramos.length = 0; } }
export function tramo(i) {
  while (tramos.length <= i) construir(tramos.length);
  return tramos[i];
}
export const metaX = () => tramo(saltosDe(pantalla) - 1).end + (pantalla ? 520 : 1300);
// Tiempo de la medalla: exige llevar buen ritmo, no perfección.
export const tiempoMedalla = () => Math.round(metaX() / 455 + 1);
function construir(i) {
  const p = tramos[i - 1], n = nivelDe(pantalla), propio = esPista(pantalla) ? pantalla.t[i] : null, h = k => hash((n * 1009 + i) * 131 + k), N = saltosDe(pantalla), fin = i >= N;
  const dif = (n - 1) * 2 + i * .5, M = mundoDe(pantalla), guion = propio || (esPista(pantalla) ? null : pantalla ? INICIO[pantalla - 1]?.[i] : ESCUELA[i]);
  let tipo, obst;
  if (guion) [tipo, obst] = guion;
  else {
    const T = (i === N - 1 ? ['madera', 'tierra', 'doble', 'gigante', 'plataforma'] : Object.keys(RAMPAS)).filter(t => t !== p?.tipo), O = (h(12) < .55 ? M.propios : COMUNES).filter(o => o !== p?.obst);
    tipo = T[Math.floor(h(1) * T.length)]; obst = O[Math.floor(h(2) * O.length)];
  }
  if (tipo === 'plataforma' && obst === 'coche') obst = 'conos';
  const R = RAMPAS[tipo];
  const turbo = esPista(pantalla) ? false : pantalla ? pantalla > 1 && i === N - 1 && tipo !== 'plataforma' : i === 2; // el último salto es el grande
  // Velocidad mínima para pasar: sube poco a poco; los saltos de turbo piden más de la punta normal.
  const vReq = propio ? pide(tipo, obst) : turbo ? (!pantalla ? 600 : tipo === 'gigante' ? 590 : 650) : 320 + Math.min(130, dif * 13) + h(3) * 25;
  const from = p ? p.end : 260, level0 = p ? p.level : 0;
  // Zona de habilidad antes de la carrerilla
  const suelto = j => hash((n * 1009 + j) * 131 + 11) >= .5; // el tronco balancín no quita sitio a los saltos seguidos
  const Z0 = propio ? propio[2] || null : fin || i === 0 || esPista(pantalla) ? null : !pantalla ? [null, 'cuesta'][i] : pantalla === 1 ? [null, 'cuesta', null, 'barro', null, 'cuesta'][i] : i === 1 && pantalla < 4 ? M.zonas[0] : i === 3 && pantalla === 2 ? 'baches' : h(9) < .45 + pantalla * .03 ? M.zonas[Math.floor(h(10) * 3)] : null, Z = !propio && !fin && !esPista(pantalla) && pantalla > 1 && (i % 4 === 0 && i && suelto(i) || i % 4 === 1 && i > 4 && !suelto(i - 1)) ? 'balancin' : Z0;
  const alta = p && ALTAS.includes(p.tipo), za = alta || !pantalla ? 900 : 420; // sitio para aterrizar y leer el cartel
  const zona = Z ? { tipo: Z, a: from + za, b: from + za + ZONAS[Z].L } : null, f2 = zona ? zona.b : from;
  // Salto seguido: la rampa siguiente espera justo detrás del aterrizaje (contando el salto más largo a todo gas)
  const seguido = !fin && !propio && !Z && !turbo && !alta && p && pantalla > 2 && h(11) < .5;
  const r = seguido ? p.zoneEnd + Math.max(460, alcance(p.tipo, VMAX + 20, p.landH) - (p.zoneEnd - p.lip) + 300) : f2 + (fin ? 4000 : 780) + h(4) * 260 + (!zona && (alta || !pantalla && i) ? pantalla ? 350 : 600 : 0);
  const lip = r + R.L + R.top, level = seguido ? level0 : (h(5) - .5) * 110;
  const landH = tipo === 'doble' ? 55 : 0;
  const zoneEnd = lip + Math.max(110, alcance(tipo, vReq, landH) - 12);
  const s = { i, tipo, obst, r, L: R.L, H: R.H, top: R.top, lip, level, level0, from, zoneEnd, vReq, turbo, landH, seguido: !!seguido,
    a1: seguido ? 0 : 14 + h(6) * 24, a2: seguido ? 0 : (h(7) - .5) * 26, zona, f2, fin, items: [], pit: null };
  s.end = zoneEnd + (landH ? 300 : 40);
  if (OBSTACULOS[obst].w > zoneEnd - lip - 45) s.obst = obst = 'conos'; // no cabe
  const O = OBSTACULOS[obst];
  if (O.foso) s.pit = { a: lip + 22, b: zoneEnd, tipo: obst };
  else {
    const a = lip + 45, b = Math.max(a + O.w, zoneEnd - 52), n = clamp(Math.floor((b - a) / (O.w + 6)), 1, 6), step = n > 1 ? O.w + 6 : 0;
    for (let k = 0; k < n; k++) s.items.push({ id: `o${i}_${k}`, tipo: obst, x: b - O.w / 2 - k * step, w: O.w, h: O.h, k });
  }
  // Recogibles: arco de monedas sobre el salto, fila en el llano y rayo de turbo.
  s.pick = [];
  const v = vReq * 1.06, vy = launchVy(tipo, v), T = (zoneEnd - lip + 2 * HB) / v;
  for (let k = 0; k < 5; k++) { const t = T * (k + .6) / 5.4;
    s.pick.push({ id: `c${i}_${k}`, type: 'moneda', x: lip - HB + v * t, y: level + R.H * .85 + vy * t - G / 2 * t * t + 45 }); }
  const mid = f2 + (r - f2) * .14;
  for (let k = 0; k < 3; k++) s.pick.push({ id: `m${i}_${k}`, type: 'moneda', x: mid + k * 62, dy: 58 });
  if (turbo || i % 2 === 1) s.pick.push({ id: 't' + i, type: 'turbo', x: f2 + (r - f2) * .37, dy: 62 });
  // Una caja con una jugada dentro (moto-trampas.js). Solo está cuando se corre contra otros
  if (i % 3 === 1 && !seguido) s.pick.push({ id: 'j' + i, type: 'caja', x: f2 + (r - f2) * .56, dy: 62 });
  if (fin) s.pick = [];
  tramos.push(s);
  for (const q of s.pick) if (q.dy) q.y = groundH(q.x) + q.dy;
}
// Tramo al que pertenece x: desde el final del anterior hasta el final de este.
export function tramoEn(x) {
  let hi = 1; while (tramo(hi).end <= x) hi *= 2;
  let lo = 0; while (lo < hi) { const m = (lo + hi) >> 1; if (tramos[m].end > x) hi = m; else lo = m + 1; }
  return tramos[lo];
}
export function tramosEntre(a, b) { const out = []; let i = tramoEn(a).i; do out.push(tramo(i)); while (tramo(i++).end < b); return out; }

// Nivel del terreno sin rampas ni fosos (el arcén donde se colocan público y árboles).
export function arcen(x, s = tramoEn(x)) {
  if (x >= s.r) return s.level;
  if (x <= s.f2) {
    if (s.zona?.tipo === 'dunas' && x > s.zona.a) return s.level0 + ZONAS.dunas.alto / 2 * (1 - Math.cos((x - s.zona.a) / ZONAS.dunas.L * Math.PI * 2 * ZONAS.dunas.n));
    if (s.zona?.tipo !== 'cuesta' || x <= s.zona.a) return s.level0;
    const u = x - s.zona.a, H = ZONAS.cuesta.alto;       // subida fuerte, cima y bajada larga
    return s.level0 + H * (u < 560 ? smooth(u / 560) : u < 630 ? 1 : 1 - smooth(clamp((u - 630) / 620, 0, 1)));
  }
  const len = s.r - s.f2, t = (x - s.f2) / len, win = Math.sin(Math.PI * t) ** 2;
  let y = s.level0 + (s.level - s.level0) * smooth(t);
  y += win * (s.a1 * Math.sin(t * Math.PI * 4) + s.a2 * Math.sin(t * Math.PI * 7));
  return y;
}
export const perfil = (s, u) => s.tipo === 'plataforma' ? smooth(u) : s.tipo === 'camello' ? (u < .4 ? .85 * smooth(u / .4) : u < .68 ? .85 - .45 * smooth((u - .4) / .28) : .4 + .6 * ((u - .68) / .32) ** 1.4) : Math.pow(u, RAMPAS[s.tipo].exp);
export function groundH(x, s = tramoEn(x)) {
  const b = arcen(x, s);
  if (x < s.r) {
    if (s.zona?.tipo === 'balancin') return x > s.zona.a && x < s.zona.b ? b + loma(s.zona, x) : b;
    if (s.zona?.tipo !== 'baches' || x <= s.zona.a || x >= s.zona.b) return b;
    return b + 9 * (1 - Math.cos((x - s.zona.a) / ZONAS.baches.L * Math.PI * 2 * ZONAS.baches.n));
  }
  if (x < s.lip) return b + s.H * (x < s.r + s.L ? perfil(s, (x - s.r) / s.L) : 1);
  if (s.pit && x > s.pit.a && x < s.pit.b) return b - PIT;
  if (s.landH && x >= s.zoneEnd) {                      // montículo de recepción de los dobles
    const u = x - s.zoneEnd;
    return b + s.landH * (u < 30 ? smooth(.4 + .6 * u / 30) : 1 - smooth(clamp((u - 30) / 270, 0, 1)));
  }
  return b;
}
// Ángulo de la moto apoyada: la recta entre las dos ruedas, para que ambas toquen el suelo.
// La distancia entre ejes es fija, así que en cuesta la delantera cae un poco más cerca: se ajusta en 4 pasadas.
export function slopeAngle(x) {
  const rx = x - HB, ry = groundH(rx); let a = 0;
  for (let i = 0; i < 4; i++) { const f = 2 * HB * Math.cos(a); a = Math.atan2(groundH(rx + f) - ry, f); }
  return a;
}
export const rideY = x => groundH(x - HB) + HB * Math.sin(slopeAngle(x));

// Trucos en el aire: se mantiene el botón y hay que soltarlo a tiempo para volver a sentarse antes de tocar el suelo.
// Con un solo botón salen todos, por turno: cada vez que se completa uno, el siguiente es otro. Se cobran al caer bien.
export const TRUCOS = { volador: { n: '¡Volador!' }, manos: { n: '¡Sin manos!' }, pies: { n: '¡Sin pies!' }, saludo: { n: '¡Hola!' }, pino: { n: '¡El pino!' } };
const TURNO = ['volador', 'manos', 'pino', 'pies', 'saludo'];
export const PAGA_TRUCO = 3, SUELTA = .42;               // monedas por truco; segundos antes de caer en que hay que soltar
const SUBE = 3.8, BAJA = 5;                             // lo rápido que se hace y se deshace
// Segundos que faltan para tocar el suelo
export const faltaCaer = s => { const y = groundH(Math.max(s.x, s.sec.zoneEnd + 60)), h = Math.max(0, s.y - y); return (s.vy + Math.sqrt(s.vy * s.vy + 2 * G * h)) / G; };
function truco(s, input, dt, ev) {
  if (input.truco && !s.truco && !s.pulsado) s.truco = { id: TURNO[s.sig % TURNO.length], p: 0, sigue: true };
  s.pulsado = !!input.truco; const q = s.truco; if (!q) return;
  if (!input.truco) q.sigue = false;
  q.p += (q.sigue ? SUBE : -BAJA) * dt;
  if (q.p >= 1) { q.p = 1; if (!s.hechos.includes(q.id)) { s.hechos.push(q.id); s.sig++; ev.push('truco-' + q.id); } }
  if (q.p <= 0) s.truco = null;
}

// Mejoras de la moto (v4.80): nivel de 0 a 3 de cada una. Ayudan, pero el equilibrio lo sigue poniendo quien conduce
export const MEJORADO = { motor: 0, turbo: 0, ruedas: 0, muelles: 0, iman: 0 }, MAX_MEJORA = 3, HUECOS = 6; // HUECOS: los niveles que caben a la vez en una moto
export const punta = mej => VMAX * (1 + .03 * (mej?.motor || 0) - .008 * (mej?.ruedas || 0) - .01 * (mej?.iman || 0)) * tamano(mej).vmax;
// El tamaño de las ruedas (v4.86) no es mejor ni peor: las grandes corren más y se tragan los baches; las pequeñas salen antes y giran más en el aire.
export const TAMANOS = { nor: { r: 22, vmax: 1, ac: 1, giro: 1, bache: 1, peso: 0, gasto: 1, agarre: 1 }, peq: { r: 17, vmax: .965, ac: 1.22, giro: 1.22, bache: 1.25, peso: -.1, gasto: .8, agarre: .85 }, gra: { r: 28, vmax: 1.03, ac: .86, giro: .84, bache: .5, peso: .12, gasto: 1.25, agarre: 1.25 } };
// El carácter de cada moto (v4.87): cada una es buena para algo y peor para otra cosa. agarre: lo que la frenan barro, hielo, baches y charcos (menos es mejor);
// salto: lo alto que sube; gasto: lo deprisa que gasta el turbo (menos es mejor); perdona: margen al caer
const IGUAL = { vmax: 1, ac: 1, giro: 1, bache: 1, peso: 0, agarre: 1, salto: 1, gasto: 1, perdona: 1 };
export const CARACTER = {
  cross: {},
  retro: { vmax: .97, ac: 1.25, perdona: 1.25, bache: .7 },
  tiburon: { vmax: .98, agarre: .4, ac: .95 },
  dragon: { gasto: .4, peso: .05, agarre: 1.25 },
  cohete: { vmax: 1.12, ac: .95, giro: .9, agarre: 1.5, peso: .22, gasto: 1.7 },
  canguro: { salto: 1.13, giro: 1.15, vmax: .98, peso: -.18 },
  bufalo: { peso: .32, bache: .4, agarre: .75, ac: .85, giro: .85, vmax: 1.01 },
};
const tamano = mej => { const t = TAMANOS[Object.hasOwn(TAMANOS, mej?.tam) ? mej.tam : 'nor'], c = { ...IGUAL, ...(Object.hasOwn(CARACTER, mej?.modelo) ? CARACTER[mej.modelo] : null) };
  return { ...c, r: t.r, vmax: c.vmax * t.vmax, ac: c.ac * t.ac, giro: c.giro * t.giro, bache: c.bache * t.bache, peso: c.peso + t.peso, gasto: c.gasto * t.gasto, agarre: c.agarre * t.agarre }; };
// Cada mejora tiene su pega: el motor pesa, el depósito de turbo quita arranque, los tacos y el imán quitan punta, y los amortiguadores cabecean
const arranque = mej => (1 + .15 * (mej?.motor || 0)) * (1 - .04 * (mej?.turbo || 0)) * tamano(mej).ac, agarra = mej => (1 - .22 * (mej?.ruedas || 0)) * (1 + .1 * (mej?.motor || 0)) * tamano(mej).agarre;
// Cada mundo pide algo (v4.87): en la nieve manda el agarre, en la arena se hunden las pesadas y de noche el turbo se rellena solo a las que lo gastan poco.
// Con la moto de serie todo va igual que siempre. PIDE: la barra (barras) que más cuenta en cada mundo, y cómo se dice
export const PIDE = { valle: ['Velocidad', 'las que corren'], nieve: ['Agarre', 'las que agarran'], desierto: ['Ligera', 'las ligeras'], noche: ['Turbo', 'las que tienen mucho turbo'] };
export function suelo(mundo, mej) {
  const q = (x, a, b) => clamp(1 + x, a, b), a = 1 - agarra(mej), p = 1 - pesoDe(mej);
  if (mundo === 'nieve') return { vmax: q(.2 * a, .9, 1.16), ac: q(.3 * a, .86, 1.3), turbo: 0 };
  if (mundo === 'desierto') return { vmax: q(.8 * p, .87, 1.18), ac: q(.8 * p, .86, 1.3), turbo: 0 };
  if (mundo === 'noche') return { vmax: 1, ac: 1, turbo: clamp(9 * (1 / tamano(mej).gasto - 1), 0, 12) + 3.5 * (mej?.turbo || 0) };
  return { vmax: 1, ac: 1, turbo: 0 };
}
// Cómo es una moto, en barras, de 0 a 1
export function barras(mej) { const t = tamano(mej), q = (x, a, b) => Math.max(.06, Math.min(1, (x - a) / (b - a))); return { Velocidad: q(punta(mej) / VMAX, .88, 1.26), Arranque: q(arranque(mej), .55, 1.9), Salto: q(t.salto * (1 + (t.giro - 1) * .3), .85, 1.22), Agarre: q(-agarra(mej), -1.45, -.1), Ligera: q(-pesoDe(mej), -1.62, -.78), Turbo: q((1 + .22 * (mej?.turbo || 0)) / t.gasto, .6, 2.6) }; }
// Lo que pesa: un motor grande cuesta más de frenar y de girar en el aire, pero empuja más fuerte
export const pesoDe = mej => 1 + .07 * (mej?.motor || 0) + tamano(mej).peso;
export function newMoto(n = 1, mejoras = null) {
  usarPantalla(n); const mej = { ...MEJORADO, ...mejoras };
  const va = suelo(mundoDe(n).id, mej), s = {
    pantalla: esPista(n) ? n.m + 1 : n, exig: exigencia(n), metaX: metaX(), t: 0, meta: 0, ganada: false, combo: 0, bache: -1,
    x: 0, v: 0, y: rideY(0), vy: 0, air: false, airT: 0, airFrom: 0, sec: null, rot: 0,
    pitch: slopeAngle(0), pitchV: 0, rel: 0, relV: 0, wheelie: 0, // rel: rueda delantera levantada
    mej, tam: tamano(mej), peso: pesoDe(mej), arranque: arranque(mej) * va.ac, recarga: va.turbo, agarre: agarra(mej), vuelco: {}, mira: [], cajas: false, caja: '', suerte: 0, golpes: [], escudo: 0, vmax: Math.max(550, punta(mej) * va.vmax), turbo: 40 + 15 * mej.turbo, turboOn: false, coins: 0, score: 0, dist: 0, hits: 0, saltos: 0,
    crash: null, inv: 0, minX: -120, squash: 0, over: false, reason: '', done: {}, shake: 0,
    truco: null, pulsado: false, hechos: [], trucos: 0, sig: Math.max(0, nivelDe(n) - 1),  // truco en marcha, los de este salto y los cobrados
  };
  s.mira = [s.vuelco]; return s;
}

// Aterrizaje según el ángulo de la moto frente al suelo: limpio, brusco o caída.
export const margenes = exig => [.38, .8].map(q => q * (1 + (1 - exig) * .4));
export function landingKind(pitch, ang, exig = 1, muelles = 0, perdona = 1) {
  const diff = Math.abs(wrapPi(pitch - ang)), [bien, justo] = margenes(exig).map(q => q * (1 + .12 * muelles) * perdona);
  return diff < bien ? 'limpio' : diff < justo ? 'brusco' : 'caida';
}
// Suelo donde va a caer: ángulo que hay que buscar en el aire (lo usa también el indicador).
export const anguloCaida = s => slopeAngle(Math.max(s.x + 90, s.sec.zoneEnd + 90));
// Puntos de apoyo de las ruedas {rx, ry, fx, fy}. En el caballito la trasera sigue en el suelo.
export function ruedas(s) {
  const c = Math.cos(s.pitch) * HB, n = Math.sin(s.pitch) * HB;
  if (s.air || s.crash) return { rx: s.x - c, ry: s.y - n, fx: s.x + c, fy: s.y + n };
  const rx = s.x - HB, ry = groundH(rx);
  return { rx, ry, fx: rx + 2 * c, fy: ry + 2 * n };
}

const MOTIVO = { piedras: '¡Contra las piedras!', troncos: '¡Contra los troncos!', barrera: '¡Contra la barrera!', neumaticos: '¡Contra los neumáticos!',
  barriles: '¡Contra los barriles!', paja: '¡Contra la paja!', coche: '¡Contra el coche!', agua: '¡Al agua!', barro: '¡Al barro!',
  conos: '¡Contra los conos!', cajas: '¡Contra las cajas!', autobus: '¡Contra el autobús!', muneco: '¡Contra el muñeco de nieve!', bloques: '¡Contra el hielo!', cactus: '¡Ay, qué pinchos!', huesos: '¡Contra los huesos!',
  calabazas: '¡Contra las calabazas!', hoguera: '¡Contra la hoguera!', grieta: '¡Al agua helada!', arenas: '¡A las arenas movedizas!', lava: '¡Uy, quema!',
  aterrizaje: '¡Mal aterrizaje!', caballito: '¡Te pasaste de caballito!', truco: '¡Suelta antes el truco!' };
// Caída: moto y piloto salen por separado y ruedan; luego se vuelve a la pista pasado el obstáculo.
function caer(s, tipo, ev) {
  const foso = !!OBSTACULOS[tipo]?.foso, v = Math.max(120, s.v);
  const cb = tipo === 'caballito';
  s.crash = { t: 0, tipo, foso,
    moto: { x: s.x, y: s.y + 22, vx: foso ? v * .35 : cb ? v * .6 : tipo === 'aterrizaje' ? v * .5 : -90, vy: foso ? -60 : cb ? 90 : 250, rot: s.pitch, vr: foso ? -2 : cb ? 3 : 4.5, r: 36, b: 0 },
    piloto: { x: s.x - 4, y: s.y + 80, vx: foso ? v * .4 : cb ? v * .15 : v * .55, vy: foso ? 170 : cb ? 150 : 390, rot: s.pitch, vr: cb ? 5 : -8, r: 20, b: 0 } };
  s.truco = null; s.hechos = []; s.hits++; s.shake = .6; s.v = 0; s.vy = 0; s.air = false; s.turboOn = false; s.wheelie = 0; s.rel = 0; s.relV = 0; s.combo = 0;
  s.reason = MOTIVO[tipo]; ev.push('caida', 'choque-' + tipo);
}
function rodar(b, dt, sec, ev, solido) {
  b.vy -= G * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
  let nx = b.x + b.vx * dt;
  if (solido) for (const o of sec.items) if (Math.abs(nx - o.x) < o.w / 2 + 26 && b.y < sec.level + o.h && b.x < o.x) { nx = b.x; b.vx = -Math.abs(b.vx) * .3; }
  if (sec.pit && b.y < sec.level - 5 && b.x > sec.pit.a && b.x < sec.pit.b) { nx = clamp(nx, sec.pit.a + 40, sec.pit.b - 40); b.vx *= .97; }
  b.x = nx;
  let suelo = groundH(b.x) + b.r;
  if (!solido) for (const o of sec.items) if (Math.abs(b.x - o.x) < o.w / 2) suelo = sec.level + o.h + b.r; // el piloto rebota por encima
  if (b.y < suelo) {
    if (b.vy < -160) { ev.push(solido ? 'bote-moto' : 'bote-piloto'); }
    b.y = suelo; b.vy = b.vy < -120 ? -b.vy * .38 : 0; b.vx *= .72; b.vr *= .6; b.b++;
    if (!b.vy) { b.vx *= Math.max(0, 1 - 5 * dt); const q = solido ? 2 * Math.round((b.rot / Math.PI - 1) / 2) + 1 : Math.round(b.rot / Math.PI - .5) + .5; b.vr = 0; b.rot += (q * Math.PI - b.rot) * Math.min(1, 9 * dt); } // la moto acaba ruedas arriba; el piloto, tumbado
  }
}
function stepCaida(s, dt, ev) {
  const c = s.crash, sec = tramoEn(s.x); c.t += dt;
  rodar(c.moto, dt, sec, ev, true); rodar(c.piloto, dt, sec, ev, false);
  s.shake = Math.max(0, s.shake - dt);
  if (c.t < 2.1) return;
  if (s.hits >= MAX_CAIDAS) { s.over = true; return; }
  // Vuelta a la pista: si estaba cerca de la rampa o en ella, después del obstáculo.
  const enZona = sec.zona && s.x > sec.zona.a - 60 && s.x < sec.zona.b;
  const x = s.x > sec.r - 700 ? sec.end + HB + 15 : enZona ? sec.zona.b + HB : Math.max(s.x, s.minX);
  s.crash = null; s.x = x; s.y = rideY(x); s.pitch = slopeAngle(x); s.pitchV = 0; s.v = 260; s.inv = 1.8;
  s.minX = Math.max(s.minX, x); s.reason = ''; ev.push('vuelve');
}

// Medallas al cruzar la meta: llegar, sin caídas y a buen ritmo.
export const medallas = s => s.ganada ? [true, s.hits === 0, s.t <= tiempoMedalla()] : [false, false, false];

// Un paso de física. input: {gas, turbo, lean (atrás), fwd (adelante)}. Devuelve eventos para efectos/sonido.
export function stepMoto(s, input, dt) {
  const ev = [];
  if (s.over) return ev;
  dt = Math.min(dt, .04);
  if (!s.meta) s.t += dt;
  if (s.crash) { stepCaida(s, dt, ev); return ev; }
  // Pasos cortos: a velocidad de turbo no se atraviesa ningún obstáculo.
  const n = Math.ceil(dt / .012);
  for (let k = 0; k < n && !s.crash && !s.over; k++) paso(s, input, dt / n, ev);
  return ev;
}
// Una moto que arranca despacio también tiene que poder con todos los saltos: si no va a llegar a la velocidad que pide la rampa, empuja como la de serie
function justo(s) {
  const k = tramoEn(s.x), d = k.r - s.x, v = Math.min(545, k.vReq * 1.2);
  return s.arranque >= 1 || d < -k.L || s.x < k.f2 - 420 || s.v >= v ? 0 : clamp(((v * v - s.v * s.v) / (1.5 * Math.max(60, d)) + .3 * v) / 350, 0, 2);
}
function paso(s, input, dt, ev) {
  s.inv = Math.max(0, s.inv - dt); s.shake = Math.max(0, s.shake - dt);
  s.squash += (0 - s.squash) * Math.min(1, (7 - 1.3 * s.mej.muelles) * dt); s.escudo = Math.max(0, s.escudo - dt);
  if (s.recarga && !s.meta) s.turbo = Math.min(100, s.turbo + s.recarga * dt);
  s.turboOn = !!(input.turbo && s.turbo > 0 && !s.meta);
  if (s.turboOn) { s.turbo = Math.max(0, s.turbo - 30 * (1 - .15 * s.mej.turbo) * s.tam.gasto * dt); if (s.turbo === 0) ev.push('turbo-fin'); }

  if (!s.air) {
    const ang = slopeAngle(s.x), slope = Math.tan(ang);
    // A rebufo (v4.85): justo detrás de otro se corta el viento. Algo más de punta y el turbo se va llenando (quién va detrás lo dice rebufo() de moto-rivales.js)
    const reb = !!(input.rebufo && input.gas && !s.meta), tope = s.vmax * (reb ? REBUFO : 1); if (reb) { s.turbo = Math.min(100, s.turbo + 8 * dt); if (!s.reb) ev.push('rebufo'); } s.reb = reb;
    if (s.turboOn) s.v += 760 * dt;
    else if (input.gas && s.v < tope && !s.meta) s.v += 350 * Math.max(s.arranque, justo(s)) * dt;
    if (s.meta) s.v -= 520 * dt * Math.sign(s.v || 1);
    const suelta = !input.gas && !s.turboOn && s.zona !== 'hielo' && !s.meta;
    s.v -= s.v * .30 * (suelta ? 1 - .17 * s.mej.motor : 1) * dt + slope * 260 * dt; // rozamiento y pendiente: con más motor, al soltar gas tarda más en pararse
    if (suelta && input.lean && s.rel < .05 && s.v > 0) s.v = Math.max(0, s.v - 420 / s.peso ** 2 * dt); // ATRÁS sin gas: el freno
    if (s.v > tope && !s.turboOn) s.v -= (s.v - tope) * 1.6 * dt;
    s.v = clamp(s.v, -140, VTURBO);
    if (!input.gas && Math.abs(s.v) < 30 && Math.abs(slope) < .3) s.v *= Math.max(0, 1 - 6 * dt);
    const antes = s.x; s.x += s.v * dt;
    if (s.x < s.minX) { s.x = s.minX; s.v = Math.max(0, s.v); }
    { const k = tramoEn(s.x), p = k.zona?.tipo === 'balancin' ? pivote(k.zona) : 0, e = p - ZONAS.balancin.medio - HB;
      if (p && antes < e && s.x >= e && !libre(s, k.i)) { s.x = e - .5; if (s.v > 90) { ev.push('tope'); s.squash = .6; } s.v = s.v > 200 ? -s.v * .2 : 0; s.rel = Math.min(s.rel, .1); s.relV = 0; } // volcado: toca esperar
      else if (p && antes < p && s.x >= p) { s.vuelco[k.i] = s.t; ev.push('vuelca'); } }

    const sec = tramoEn(s.x), z = sec.zona && s.x + HB > sec.zona.a && s.x < sec.zona.b ? sec.zona.tipo : '', agarre = s.agarre;
    s.zona = z;
    if (z === 'barro' && s.rel < .16) {                  // rueda delantera hundida
      s.v -= Math.max(0, s.v - 130) * 2.4 * agarre * dt;
      if (!s.done['h' + sec.i]) { s.done['h' + sec.i] = 1; ev.push('hundida'); }
    }
    if (z === 'hielo') {                                 // sin gas se desliza sin perder velocidad; con gas patina
      s.v += s.v * .27 * dt;
      if (input.gas || s.turboOn) { s.v -= Math.max(0, s.v - 130) * 3.2 * agarre * dt; if (s.v > 160 && !s.done['h' + sec.i]) { s.done['h' + sec.i] = 1; ev.push('patina'); } }
    }
    if (z === 'baches') {
      const k = Math.floor((s.x + HB - sec.zona.a) / (ZONAS.baches.L / ZONAS.baches.n));
      if (k !== s.bache) { s.bache = k; const f = clamp((s.v - 270) / 300, 0, 1) * agarre * s.tam.bache * (1 - .12 * s.mej.muelles);
        if (f > .1) { s.relV += (input.fwd ? .25 : 1.75) * f * (.6 + .4 * s.exig); s.v *= 1 - .07 * f; s.squash = f * .8; ev.push('bache'); } }
    } else s.bache = -1;
    // Equilibrio: el gas levanta la rueda delantera (más a poca velocidad, cuesta arriba y con turbo);
    // el peso la baja, pero cada vez menos cuanto más levantada va.
    const E = .7 + .3 * s.exig, par = s.meta ? 0 : (input.gas || s.turboOn ? 5.6 * (1 - .74 * Math.min(1, Math.abs(s.v) / VMAX)) + (s.turboOn ? .9 : 0) + Math.max(0, slope) * 9 : 0) * E * (1 + .035 * s.mej.muelles); // muy blanda: cabecea más al acelerar
    s.relV += (par - (2.9 - 1.5 * Math.min(1, s.rel)) + (input.lean && s.v > 90 ? 3.4 : 0) - (input.fwd ? 6.5 : 0) - (s.meta ? 6 : 0) - (input.gas || s.rel < .05 ? 0 : 2.2)) * dt;
    s.relV *= Math.max(0, 1 - 2.4 * dt);
    s.rel += s.relV * dt;
    if (s.rel <= 0) { s.rel = 0; s.relV = Math.max(0, s.relV); }
    if (s.rel > .34 && s.v > 130) {
      s.wheelie += dt; s.score += 26 * dt; s.turbo = Math.min(100, s.turbo + 12 * dt);
      if (s.wheelie > .6 && !s._wMsg) { s._wMsg = true; ev.push('caballito'); }
      if (s.rel > .95) ev.push('peligro');
    } else { if (s.wheelie > 1.2) ev.push('caballito-fin'); s.wheelie = 0; s._wMsg = false; }
    if (s.rel > 1.45) { caer(s, 'caballito', ev); return; }

    if (s.x + HB >= sec.lip && s.x < sec.lip) {
      // Despegue: al llegar la rueda delantera al borde de la rampa, y solo ahí.
      s.x = sec.lip - HB; s.y = (groundH(s.x - HB) + groundH(sec.lip - .5)) / 2;
      s.pitch = Math.atan2(groundH(sec.lip - .5) - groundH(s.x - HB), 2 * HB) + s.rel;
      s.v = Math.max(150, s.v); s.vy = launchVy(sec.tipo, s.v) * s.tam.salto;
      s.pitchV = RAMPAS[sec.tipo].giro; s.air = true; s.airT = 0; s.airFrom = s.x; s.sec = sec; s.rot = 0; s.truco = null; s.hechos = []; s.pulsado = !!input.truco; s.rel = 0; s.relV = 0; s.wheelie = 0;
      ev.push('rampa'); if (sec.tipo === 'muelle') ev.push('muelle');
    } else {
      s.y = rideY(s.x); s.pitch = slopeAngle(s.x) + s.rel;
      if (choca(s, sec, ev)) return;
    }
  } else {
    const sec = s.sec;
    s.airT += dt; s.vy -= G * dt; s.v -= s.v * .03 * dt;
    if (s.turboOn) s.v = Math.min(VTURBO, s.v + 160 * dt);
    s.x += s.v * dt; s.y += s.vy * dt;
    // En el aire: con gas la moto se empina, sin gas cae de morro; ATRÁS y ADELANTE la giran más fuerte.
    // En las primeras pantallas queda algo de ayuda para enderezarla.
    const giro = (input.lean ? 1 : 0) - (input.fwd ? 1 : 0), e = s.exig;
    const deriva = (input.gas || s.turboOn ? 1.15 : -.75) * (.55 + .45 * e);
    const ayuda = clamp(wrapPi(anguloCaida(s) - s.pitch) * 2, -1, 1) * (1 - e) * .8;
    s.pitchV += ((giro ? giro * 5.2 * s.tam.giro * (1 - .04 * s.mej.motor) : deriva + ayuda) - s.pitchV) * Math.min(1, (giro ? 6 : 4.5) * dt);
    s.pitch += s.pitchV * dt; s.rot += s.pitchV * dt; truco(s, input, dt, ev);
    if (choca(s, sec, ev)) return;
    aterriza(s, sec, ev); if (s.crash) return;
  }
  s.dist = Math.max(s.dist, s.x);
  s.score += Math.max(0, s.v) * dt * .012;              // puntos por avanzar

  for (const sec of tramosEntre(s.x - 80, s.x + 80)) for (const p of sec.pick) {
    if (s.done[p.id] || p.type === 'caja' && (!s.cajas || s.caja) || Math.hypot(p.x - s.x, p.y - (s.y + 48)) > 72 + 30 * s.mej.iman) continue;
    s.done[p.id] = 1;
    if (p.type === 'moneda') { s.coins++; s.score += 10; ev.push('moneda'); }
    else if (p.type === 'caja') { s.caja = hash(sec.i * 7 + s.suerte) < .5 ? 'charco' : 'globo'; ev.push('caja-' + s.caja); }
    else { s.turbo = Math.min(100, s.turbo + 55); ev.push('turbo-carga'); }
  }
  if (!s.meta && s.x >= s.metaX && !s.air) { s.meta = .001; s.ganada = true; s.reason = '¡Meta!'; s.score += 200; ev.push('meta'); }
  if (s.meta) { s.meta += dt; if (s.meta > 2.2) s.over = true; }
}
function choca(s, sec, ev) {
  const w = ruedas(s);
  for (const [x, y] of [[w.fx, w.fy], [w.rx, w.ry]]) {
    for (const o of sec.items) if (Math.abs(x - o.x) < o.w / 2 && y < sec.level + o.h * .8) { caer(s, o.tipo, ev); return true; }
    if (sec.pit && x > sec.pit.a && x < sec.pit.b && y < sec.level - 16) { caer(s, sec.pit.tipo, ev); return true; }
  }
  return false;
}
function aterriza(s, sec, ev) {
  const w = ruedas(s), toca = (x, y) => x > sec.lip && !(sec.pit && x > sec.pit.a && x < sec.pit.b) && y <= groundH(x);
  const bx = s.x - Math.sin(s.pitch) * 85, by = s.y + Math.cos(s.pitch) * 85;
  if (toca(bx, by)) { caer(s, 'aterrizaje', ev); return; }  // de cabeza
  if (!toca(w.fx, w.fy) && !toca(w.rx, w.ry)) return;
  if (sec.pit && s.x - HB < sec.pit.b && s.x + HB > sec.pit.a) {
    if (sec.pit.b - (s.x - HB) > 46) { caer(s, sec.pit.tipo, ev); return; }
    s.x = sec.pit.b + HB + 1;                               // por los pelos: la rueda trasera sube al borde
  }
  const ang = slopeAngle(s.x), q = s.truco ? s.truco.p : 0, largo = s.x - s.airFrom;
  let kind = landingKind(s.pitch, ang, s.exig, s.mej.muelles, s.tam.perdona);
  if (kind === 'caida') { caer(s, 'aterrizaje', ev); return; }
  if (q > .35 && s.exig > .7) { caer(s, 'truco', ev); return; } // en las dos primeras pantallas solo es un susto
  if (q > .15) kind = 'brusco';
  s.air = false; s.y = rideY(s.x); s.squash = Math.min(1, -s.vy / 520); s.vy = 0;
  ev.push('toma');
  if (s.x - HB >= sec.zoneEnd - 2) {
    s.minX = Math.max(s.minX, sec.zoneEnd + HB + 2);
    if (!s.done['s' + sec.i]) { s.done['s' + sec.i] = 1; s.saltos++; s.score += 25; ev.push('superado-' + sec.obst); }
  }
  const limpio = kind === 'limpio'; s.truco = null;
  if (s.hechos.length && limpio) { const n = s.hechos.length; s.trucos += n; s.coins += PAGA_TRUCO * n; s.score += 50 * n * n; s.turbo = Math.min(100, s.turbo + 20 * n); ev.push('trucos-' + n); }
  s.hechos = [];
  if (limpio) { s.combo++; if (s.tam.salto > 1) s.v = Math.min(Math.max(s.v, s.vmax * 1.08), s.v + 600 * (s.tam.salto - 1)); } else s.combo = 0; // la que salta mucho sale con impulso si cae bien
  if (Math.abs(s.rot) > 5) { s.score += 120; s.turbo = Math.min(100, s.turbo + 30); ev.push('voltereta'); }
  else if (!limpio) { s.v *= .6 + .1 * s.mej.muelles; s.shake = .4; ev.push('brusco'); }
  else if (largo > 900) { s.score += 60; ev.push('salto-largo'); }
  else { s.score += 30 * Math.min(5, s.combo); ev.push('aterrizaje'); }
  s.rel = clamp(wrapPi(s.pitch - ang), 0, .6); s.relV = 0; s.pitch = ang + s.rel; s.pitchV = 0;
}
