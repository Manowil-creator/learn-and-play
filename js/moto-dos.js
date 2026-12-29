// Dos jugadores por turnos en la moto (v4.42), sin DOM. Corre uno, se pasa el móvil y el otro corre la misma pantalla
// contra la moto del primero. No es una imitación: se guardan sus mandos y la misma física repite la carrera exacta.
import { newMoto, stepMoto } from './moto.js';

export const EQUIPOS = [{ n: 'Rojo', color: 'rojo', c: '#e63946' }, { n: 'Azul', color: 'azul', c: '#2f6fe4' }];
export const RONDAS = 3;
const TECLAS = ['gas', 'turbo', 'lean', 'fwd', 'truco'];

export const nuevaGrabacion = n => ({ n, pasos: [] });
export function graba(g, input, dt) { g.pasos.push([dt, TECLAS.reduce((s, k, i) => s | (input[k] ? 1 << i : 0), 0)]); }

// La moto del primero, como un rival más de la escena (js/moto-rivales.js)
export const repite = (g, equipo) => ({ id: 'dos', corto: EQUIPOS[equipo].n, s: newMoto(g.n), g, i: 0, t: 0, llega: 0, delante: false });
export function avanza(r, reloj) {
  const ev = [];
  for (const P = r.g.pasos; r.i < P.length && r.t + P[r.i][0] <= reloj + 1e-6; r.i++) {
    const [dt, m] = P[r.i], I = {}; TECLAS.forEach((k, i) => { I[k] = !!(m & 1 << i); }); r.t += dt;
    for (const e of stepMoto(r.s, I, dt)) { if (e === 'meta') r.llega = r.s.t; ev.push({ r, e }); }
  }
  return ev;
}

// Tres rondas en pantallas seguidas. Sale primero cada vez uno, y así quien acaba una ronda sigue con el móvil.
// base: pantalla de la primera ronda; las tres primeras se pueden correr siempre, sin abrirlas para el jugador del perfil
export const nuevoDuelo = (nivel, max) => ({ base: Math.max(1, Math.min(nivel, Math.max(3, max) - RONDAS + 1)), ronda: 0, turno: 0, puntos: [0, 0], corre: [null, null], ultimo: null, fin: false });
export const quien = D => (D.ronda + D.turno) % 2;
export const pantalla = D => D.base + D.ronda;
// Gana quien llega; si llegan los dos, el más rápido; si no llega ninguno, el que más lejos ha ido. 0, 1 o null (empate)
export function mejor([a, b]) {
  if (a.ganada !== b.ganada) return a.ganada ? 0 : 1;
  const x = a.ganada ? b.t - a.t : a.dist - b.dist, casi = a.ganada ? .01 : 1; return Math.abs(x) < casi ? null : x > 0 ? 0 : 1;
}
// Apunta la carrera de quien acaba de correr. Devuelve 'pasa' (le toca al otro), 'ronda' o 'final'
export function apunta(D, s) {
  D.corre[quien(D)] = { ganada: s.ganada, t: s.t, dist: Math.min(s.dist, s.metaX), parte: Math.min(100, Math.floor(100 * s.dist / s.metaX)) };
  if (!D.turno) { D.turno = 1; return 'pasa'; }
  D.ultimo = mejor(D.corre); if (D.ultimo !== null) D.puntos[D.ultimo]++;
  const quedan = RONDAS - 1 - D.ronda; D.fin = !quedan || Math.abs(D.puntos[0] - D.puntos[1]) > quedan;
  return D.fin ? 'final' : 'ronda';
}
export function sigue(D) { D.ronda++; D.turno = 0; D.corre = [null, null]; }
export const campeon = D => D.puntos[0] === D.puntos[1] ? null : D.puntos[0] > D.puntos[1] ? 0 : 1;
