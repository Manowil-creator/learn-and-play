// Rivales de las carreras de coches (v4.62), sin DOM: cuatro pilotos de los campeonatos con la misma física que el jugador.
// No hacen trampas: también derrapan, saltan, chocan y se caen al agua. Lo que cambia es el ritmo y lo que se equivocan.
import { W, OBST, dObst, GIRO, DERRAPA, T_TRUCO, G, pista, curva, nuevoCoche, pasoCoche, obstaculos, monedas, empujones, rebufo, nivelCarga, wrapPi } from './coches.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mod = (a, n) => ((a % n) + n) % n;

// Los cuatro están en js/rivales.js. linea: por dónde prefiere ir; fallo: probabilidad de no ver un obstáculo; aspecto: claves de coches-prendas.js
export const CORREDORES = [
  { id: 'zum', n: 'Piloto Zum', corto: 'Zum', ritmo: 1, fallo: .06, linea: 0, color: 'amarillo', modelo: 'cohete', piloto: 'zum' },
  { id: 'tiburon', n: 'Turbo el Tiburón', corto: 'Turbo', ritmo: .975, fallo: .1, linea: 1.6, color: 'azul', modelo: 'tiburon', piloto: 'tiburon' },
  { id: 'husky', n: 'Kira la Husky', corto: 'Kira', ritmo: .95, fallo: .12, linea: -1.6, color: 'verde', modelo: 'buggy', piloto: 'husky' },
  { id: 'traffic', n: 'Lobo Bocina', corto: 'Lobo', ritmo: .925, fallo: .16, linea: 2.6, color: 'morado', modelo: 'clasico', piloto: 'lobo' },
];

// fallos: carreras seguidas sin podio en este circuito; con cada una los rivales aflojan un poco. facil: en los campeonatos
export function nuevaCarrera(n, { azar = Math.random, facil = false, fallos = 0, solo = false } = {}) {
  const T = pista(n), base = .9 + Math.min(.09, .012 * (n - 1)) - (facil ? .035 : 0) - .02 * Math.min(3, fallos);
  const rivales = solo ? [] : CORREDORES.map((q, i) => ({ ...q, c: { ...nuevoCoche(T, i), ritmo: base * q.ritmo }, base: base * q.ritmo, visto: -1, malo: false, pinta: 0 }));
  return { T, n, azar, t: 0, yo: nuevoCoche(T, solo ? 1 : 4), rivales, caidos: {}, vuelan: [], total: T.vueltas * T.L, fin: false };
}

// Qué pulsa un piloto automático. r: { linea, fallo, visto, malo } del rival (el jugador de la portada va con uno perfecto)
export function conduce(C, c, r) {
  const { T } = C, I = { volante: 0 }, k = T.vel / 32;
  if (c.agua || c.trompo) return I;
  if (c.aire && !c.saltito) { const caida = (c.vy + Math.sqrt(Math.max(0, c.vy * c.vy + 2 * G * c.y))) / G; I.truco = !!r.pinta && !c.truco && !c.pulsado && c.hechos < r.pinta && caida > T_TRUCO + .12; return I; }
  let lejos = 0; for (let j = 1; j <= 6; j++) lejos += curva(T, c.s + j * 6 * k) / 6;
  let dT = clamp(lejos * 170, -5.2, 5.2) + (Math.abs(lejos) < .01 ? r.linea : 0);
  const x = mod(c.s, T.L);
  for (const o of T.obst) { const e = mod(o.s - x, T.L); if (e > 48 || e < 0 || C.caidos[o.id] > C.t) continue; const m = o.r + 2, od = dObst(o, C.t + e / Math.max(12, c.v));
    if (r.visto !== o.id) { r.visto = o.id; r.malo = C.azar() < r.fallo; } if (r.malo) continue;
    if (Math.abs(dT - od) < m) { const a = od - m - .4, b = od + m + .4; dT = b > W - 1 ? a : a < 1 - W ? b : Math.abs(c.d - a) < Math.abs(c.d - b) ? a : b; } }
  for (const [i, q] of T.baches.entries()) { if (q.tipo !== 'bache') continue; const e = mod(q.s - x, T.L); if (e > 30 || r.fallo && (i * 7 + C.n) % 5 < 2) continue; if (Math.abs(dT - q.d) < 2) dT = q.d > 0 ? q.d - 2.3 : q.d + 2.3; }
  for (const f of T.rampas) { const e = mod(f.a - x, T.L); if (e < 45 && f.tipo === 'media') dT = r.linea >= 0 ? (f.d0 + f.d1) / 2 : -Math.sign(f.d0 + f.d1) * 4; if (e < 60 && f.tipo === 'foso') dT = clamp(dT, -4, 4); }
  const kap = curva(T, c.s + c.v * .12), psiT = clamp((dT - c.d) * .055, -.34, .34), w = kap * c.v + (psiT - c.psi) * 3.2;
  const cerca = T.fosos.some(f => { const e = mod(f.a - x, T.L); return e < 34; });
  if (!c.der) { I.volante = clamp(w / (GIRO * k), -1, 1); I.derrapa = Math.abs(w) > GIRO * k * .97 && Math.abs(lejos) > .017 && !cerca; if (I.derrapa) I.volante = Math.sign(w); }
  else { const q = w * c.der / k; I.volante = c.der * clamp((q - DERRAPA[0]) / DERRAPA[1], -1, 1); I.derrapa = q > .35 && !(Math.abs(lejos) < .012 && nivelCarga(c) > 0) && !cerca; }
  I.turbo = c.turbo > 30 && Math.abs(lejos) < .012 && Math.abs(c.psi) < .2 && !c.empuje || cerca && c.v < T.vel * .85;
  return I;
}

// Un paso de todos. I: mandos del jugador. Devuelve [{ c, r, e }]: a quién (r = rival, o null si es el jugador) le pasa qué
export function pasoCarrera(C, I, dt) {
  const { T, yo } = C, n = Math.max(1, Math.ceil(dt / .017)), out = []; dt /= n;
  for (let q = 0; q < n; q++) {
    C.t += dt; const cs = [yo, ...C.rivales.map(r => r.c)], evs = cs.map(() => []);
    pasoCoche(T, yo, I, dt, evs[0]); obstaculos(C, yo, evs[0]); if (!yo.llega) monedas(T, yo, evs[0]);
    C.rivales.forEach((r, i) => { const c = r.c, ev = evs[i + 1];
      // Goma: quien se escapa afloja un poco y quien se queda atrás aprieta. Así siempre hay carrera
      const d = c.s - yo.s; c.ritmo = r.base * (d > 90 ? .9 : d > 35 ? .95 : d < -120 ? 1.09 : d < -45 ? 1.04 : 1);
      pasoCoche(T, c, conduce(C, c, r), dt, ev); obstaculos(C, c, ev); if (ev.includes('salta')) r.pinta = C.azar() < .35 ? 1 : 0; });
    empujones(cs, evs); if (!yo.llega) rebufo(yo, cs.slice(1), dt, evs[0]);
    cs.forEach((c, i) => { c.toque = Math.max(0, (c.toque || 0) - dt); if (!c.llega && c.s >= C.total) { c.llega = C.t; evs[i].push('meta'); } evs[i].forEach(e => out.push({ c, r: i ? C.rivales[i - 1] : null, e })); });
  }
  C.vuelan = C.vuelan.filter(v => C.t - v.t < 1.6);
  return out;
}
const antes = (a, b) => a.llega && b.llega ? a.llega < b.llega : a.llega ? true : b.llega ? false : a.s > b.s;
export const puesto = C => 1 + C.rivales.filter(r => antes(r.c, C.yo)).length;
export const clasificacion = C => [{ id: 'yo', n: 'Tú', c: C.yo }, ...C.rivales.map(r => ({ id: r.id, n: r.corto, c: r.c }))].sort((a, b) => antes(a.c, b.c) ? -1 : 1);
// Tres medallas: podio, ganar y buen tiempo
export const tiempoMedalla = T => Math.round(T.L * T.vueltas / T.vel + 3);
export const medallas = C => C.yo.llega ? [puesto(C) <= 3, puesto(C) === 1, C.yo.llega <= tiempoMedalla(C.T)] : [false, false, false];
