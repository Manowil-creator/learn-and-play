// Medallas de cada niño: qué se cuenta, cuánto falta y qué créditos dan. Sin pantalla (está en panel.js): se prueba con node.
// Todas salen de datos que la app ya guardaba, así que quien llevaba tiempo jugando las encuentra ganadas al abrir el panel.
import { avance, trofeos, COPAS } from './campeonatos.js';
import { juegos } from './retos.js';
import { totalDias } from './progress.js';
import { sellos } from './viaje.js';

export const RANGOS = [null, { n: 'Bronce', premio: 10 }, { n: 'Plata', premio: 20 }, { n: 'Oro', premio: 40 }]; // premio: créditos de Friends Stars
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const nat = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
const largo = v => Array.isArray(v) ? new Set(v).size : nat(v); // el ajedrez guarda una lista de lecciones y las damas, un número
const ganados = v => Array.isArray(v) ? v.filter(x => nat(x)).length : 0;
export const MATERIAS = ['ingles', 'maths', 'lengua', 'natura', 'sociales'];
// Hasta la v3.24, Naturaleza y Sociales eran una sola materia, «medio»: sus lecciones siguen contando
const DE_CLASE = new Set([...MATERIAS, 'medio', 'taller', 'programar', 'dinero', 'enigmas', 'internet', 'inventos', 'musica', 'story', 'phonics', 'listen', 'memory', 'sentence', 'arcade']); // lo demás de p.played son partidas a los juegos
const jugadas = p => Object.entries(obj(p.played)).filter(([k, v]) => !DE_CLASE.has(k) && nat(v));
const veces = (p, k) => nat(obj(p.played)[k]);
// Lecciones hechas de una materia, contando las de «medio» para sus dos herederas
export const lecciones = (p, k) => veces(p, k) + (k === 'natura' || k === 'sociales' ? veces(p, 'medio') : 0);

// ir: adónde lleva el botón «Ir». v(p): cuánto lleva. m: metas de bronce, plata y oro. t(n): qué hay que hacer
export const MEDALLAS = [
  { id: 'misiones', g: 'Aprender', n: 'A explorar', i: 'rocket', ir: 'mision', m: [1, 10, 40], v: p => nat(p.sessions), t: n => n === 1 ? 'Termina tu primera misión de inglés' : `Termina ${n} misiones de inglés` },
  { id: 'viaje', g: 'Aprender', n: 'Viaje del inglés', i: 'map', ir: 'mision', m: [1, 6, 18], v: p => sellos(p).length, t: n => n === 1 ? 'Consigue un sello en tu pasaporte de inglés' : `Consigue ${n} sellos en tu pasaporte de inglés` },
  { id: 'lecciones', g: 'Aprender', n: 'Mochila llena', i: 'backpack', ir: 'learn', m: [5, 50, 200], v: p => [...MATERIAS, 'medio'].reduce((s, k) => s + veces(p, k), 0), t: n => `Haz ${n} lecciones o ejercicios` },
  { id: 'materias', g: 'Aprender', n: 'Todas las materias', i: 'books', ir: 'learn', m: [1, 5, 20], v: p => Math.min(...MATERIAS.map(k => lecciones(p, k))), t: n => n === 1 ? 'Haz una lección de cada materia' : `Haz ${n} lecciones de cada materia` },
  { id: 'palabras', g: 'Aprender', n: 'Coleccionista de palabras', i: 'letters', ir: 'mision', m: [10, 60, 200], v: p => Object.values(obj(p.mastery)).filter(m => m && m.level >= 4).length, t: n => `Apréndete ${n} palabras en inglés` },
  { id: 'programar', g: 'Aprender', n: 'Código Tuerca', i: 'robot', ir: 'programar', m: [5, 20, 48], v: p => Object.values(obj(obj(p.robot).n)).filter(v => v === 1 || v === 2).length, t: n => `Supera ${n} niveles del robot Tuerca` },
  { id: 'dinero', g: 'Aprender', n: 'Mi negocio', i: 'tienda', ir: 'dinero', m: [1, 5, 10], v: p => Math.min(10, nat(obj(p.tienda).est)), t: n => n === 1 ? 'Ahorra para la primera mejora de tu tienda' : `Consigue ${n} mejoras para tu tienda` },
  { id: 'enigmas', g: 'Aprender', n: 'Mente brillante', i: 'enigmas', ir: 'enigmas', m: [5, 20, 48], v: p => Object.values(obj(obj(p.enigmas).n)).filter(v => v === 1 || v === 2).length, t: n => `Resuelve ${n} enigmas de la mansión` },
  { id: 'internet', g: 'Aprender', n: 'Escudo en la red', i: 'escudo', ir: 'internet', m: [5, 18, 36], v: p => Object.values(obj(obj(p.internet).n)).filter(v => v === 1 || v === 2).length, t: n => `Supera ${n} niveles de internet` },
  { id: 'inventos', g: 'Aprender', n: 'Grandes inventos', i: 'toolbox', ir: 'inventos', m: [5, 20, 40], v: p => Object.values(obj(obj(p.inventos).n)).filter(v => v === 1 || v === 2).length, t: n => `Haz funcionar ${n} máquinas del taller` },
  { id: 'musica', g: 'Aprender', n: 'Alma de músico', i: 'musica', ir: 'musica', m: [5, 15, 30], v: p => Object.values(obj(obj(p.musica).n)).filter(v => v === 1 || v === 2).length, t: n => `Supera ${n} niveles o canciones de música` },
  { id: 'historias', g: 'Aprender', n: 'Cuentacuentos', i: 'book', ir: 'stories', m: [1, 6, 20], v: p => veces(p, 'story'), t: n => n === 1 ? 'Lee una historia y acierta la pregunta' : `Lee ${n} historias y acierta la pregunta` },
  { id: 'partidas', g: 'Jugar', n: 'A jugar', i: 'game', ir: 'games', m: [5, 40, 150], v: p => jugadas(p).reduce((s, [, v]) => s + nat(v), 0), t: n => `Termina ${n} partidas` },
  { id: 'variedad', g: 'Jugar', n: 'Lo pruebo todo', i: 'joystick', ir: 'games', m: [4, 8, 13], v: p => jugadas(p).length, t: n => `Juega a ${n} juegos distintos` },
  { id: 'retos', g: 'Aprender', n: 'Cerebro rápido', i: 'brain', ir: 'learn', m: [20, 150, 600], v: p => nat(p.aciertos) + Object.values(juegos(p)).reduce((s, x) => s + x.ok, 0), t: n => `Acierta ${n} preguntas` },
  { id: 'rivales', g: 'Jugar', n: 'Copas y más copas', i: 'flag', ir: 'copa', m: [3, 15, 41], v: p => COPAS.reduce((s, c) => s + avance(p, c.id).w.filter(Boolean).length, 0), t: n => `Gana a ${n} rivales de las copas` },
  { id: 'trofeos', g: 'Jugar', n: 'Vitrina llena', i: 'trophy', ir: 'copa', m: [1, 3, 7], v: p => trofeos(p).filter(x => x.ganado > 0).length, t: n => n === 1 ? 'Gana un campeonato' : `Gana ${n} campeonatos distintos` },
  { id: 'tablero', g: 'Jugar', n: 'Cabeza de estratega', i: 'ajedrez', ir: 'ajedrez', m: [3, 12, 24], v: p => largo(obj(p.ajedrez).lec) + largo(obj(p.damas).lec), t: n => `Supera ${n} lecciones de ajedrez o damas` },
  { id: 'maestros', g: 'Jugar', n: 'Jaque a los maestros', i: 'damas', ir: 'damas', m: [1, 5, 10], v: p => ganados(obj(p.ajedrez).w) + ganados(obj(p.damas).w), t: n => n === 1 ? 'Gana a un rival de ajedrez o damas' : `Gana a ${n} rivales de ajedrez y damas` },
  { id: 'racha', g: 'Cada día', n: 'Día a día', i: 'calendar', ir: 'learn', m: [3, 7, 30], v: totalDias, t: n => `Aprende algo en ${n} días distintos` },
  { id: 'completos', g: 'Cada día', n: 'Sesión completa', i: 'rainbow', ir: 'mision', m: [1, 7, 30], v: p => nat(p.comboDays), t: n => n === 1 ? 'Completa la sesión de hoy' : `Completa la sesión del día ${n} veces` },
  { id: 'estrellas', g: 'Cada día', n: 'Lluvia de estrellas', i: 'star', ir: 'games', m: [50, 250, 1000], v: p => nat(p.stars), t: n => `Consigue ${n} estrellas` },
];

const recogido = (p, id) => { const o = obj(p.medallas); return Object.hasOwn(o, id) ? Math.min(3, nat(o[id])) : 0; };
// Estado de las medallas: rango ganado (0-3), lo que lleva, la siguiente meta y si hay premio sin recoger
export function medallas(p) {
  return MEDALLAS.map(M => {
    const v = M.v(p), ya = recogido(p, M.id), rango = Math.max(ya, M.m.filter(x => v >= x).length), meta = M.m[rango] || null;
    return { ...M, valor: v, rango, meta, nueva: rango > ya, texto: M.t(meta || M.m[2]), pct: meta ? Math.min(99, Math.floor(100 * v / meta)) : 100 };
  });
}
// Las que están más cerca, sin repetir destino para que haya variedad
export function siguientes(p, n = 3) {
  const vistos = new Set();
  return medallas(p).filter(m => m.meta).sort((a, b) => b.pct - a.pct).filter(m => !vistos.has(m.ir) && vistos.add(m.ir)).slice(0, n);
}
// Recoge los premios pendientes. Cambia p (quien llama lo guarda) y dice qué se ha ganado
export function recoger(p) {
  const nuevas = medallas(p).filter(m => m.nueva), antes = obj(p.medallas);
  const creditos = nuevas.reduce((s, m) => { for (let r = recogido(p, m.id) + 1; r <= m.rango; r++) s += RANGOS[r].premio; return s; }, 0);
  p.medallas = Object.fromEntries(MEDALLAS.map(m => [m.id, recogido({ medallas: antes }, m.id)]).filter(([, r]) => r));
  nuevas.forEach(m => { p.medallas[m.id] = m.rango; });
  return { nuevas, creditos };
}
