// Las pistas que hacen los niños en la moto (v4.72), sin DOM: las piezas, qué cabe con qué y cómo se guardan.
// Cada salto es [rampa, obstáculo, camino de antes]; las de la v4.72 pueden mezclar piezas sueltas. Todo lo que cabe se puede pasar (lo comprueba tests/moto-pistas.test.mjs).
import { RAMPAS, OBSTACULOS, ZONAS, MUNDOS, cabe } from './moto.js';

export const MAX_PISTAS = 6, MIN_SALTOS = 3, MAX_SALTOS = 10, NIVEL = 2; // NIVEL: perdonan como la pantalla 2
export const N_MUNDO = ['Valle', 'Nieve', 'Desierto', 'Noche'];
// El nombre se elige tocando: así no hace falta escribir ni se guarda nada personal
export const NOMBRES = ['Rayo', 'Dragón', 'Cohete', 'Trueno', 'Volcán', 'Tiburón', 'Huracán', 'Canguro', 'Cometa', 'Gigante', 'Relámpago', 'Pirata'];
export const nombre = p => 'Pista ' + NOMBRES[p.n];
const tiene = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), ent = (x, a, b) => Math.max(a, Math.min(b, Math.floor(+x) || 0));

// p: { n: nombre, m: mundo, t: saltos, r: mejor tiempo en segundos (0, sin correr), c: cuándo se hizo }. Lo guardado puede venir roto: se arregla o se tira
export function leePista(p) {
  if (!p || typeof p !== 'object' || !Array.isArray(p.t)) return null;
  const t = p.t.slice(0, MAX_SALTOS).filter(s => Array.isArray(s) && tiene(RAMPAS, s[0]) && tiene(OBSTACULOS, s[1]) && cabe(s[0], s[1])).map(s => [s[0], s[1], tiene(ZONAS, s[2]) ? s[2] : '']);
  if (t.length < MIN_SALTOS) return null;
  return { n: ent(p.n, 0, NOMBRES.length - 1), m: ent(p.m, 0, MUNDOS.length - 1), t, r: Math.max(0, Math.min(3600, +p.r || 0)), c: Math.max(0, Math.floor(+p.c) || 0) };
}
export function leePistas(o) {
  const r = {}; if (!o || typeof o !== 'object' || Array.isArray(o)) return r;
  // Al unir dos dispositivos puede haber más de seis: se conservan, pero no se añaden nuevas
  for (const id of Object.keys(o).filter(k => /^[a-z0-9]{1,12}$/.test(k)).slice(0, MAX_PISTAS * 3)) { const p = leePista(o[id]); if (p) r[id] = p; }
  return r;
}
export const lista = o => Object.keys(o).sort((a, b) => o[a].c - o[b].c || (a < b ? -1 : 1));
export const puedeNueva = o => Object.keys(o).length < MAX_PISTAS;
const libre = (o, desde) => { const u = new Set(Object.values(o).map(p => p.n)); for (let k = 0; k < NOMBRES.length; k++) { const n = (desde + k) % NOMBRES.length; if (!u.has(n)) return n; } return desde % NOMBRES.length; };
// Una pista nueva empieza vacía y no se guarda hasta que tiene tres saltos
export const vacia = (o, m, ahora = Date.now()) => ({ n: libre(o, Object.keys(o).length), m, t: [], r: 0, c: Math.floor(ahora) });
export const corrible = p => p.t.length >= MIN_SALTOS;
export function guardaPista(o, id, p) {
  if (!corrible(p)) return id; if (!id) { if (!puedeNueva(o)) return ''; id = Math.floor(p.c).toString(36); while (Object.hasOwn(o, id)) id = (parseInt(id, 36) + 1).toString(36); }
  o[id] = { ...p, t: p.t.map(s => [...s]) }; return id;
}
// Saltos ya hechos (v4.80): se pone cada uno con un toque, sin elegir piezas sueltas. [nombre, rampa, obstáculo, camino]
const COMUNES = [['Conos', 'madera', 'conos', ''], ['Ruedas', 'tierra', 'neumaticos', ''], ['Coche', 'muelle', 'coche', ''], ['Autobús', 'gigante', 'autobus', ''], ['Camello', 'camello', 'barriles', ''], ['Mesa', 'plataforma', 'barrera', ''], ['Pared', 'pared', 'cajas', ''], ['Cuesta', 'madera', 'piedras', 'cuesta'], ['Baches', 'tierra', 'conos', 'baches']];
const PROPIOS = [
  [['Troncos', 'doble', 'troncos', ''], ['Agua', 'tierra', 'agua', ''], ['Barro', 'madera', 'paja', 'barro']],
  [['Muñeco', 'doble', 'muneco', ''], ['Grieta', 'tierra', 'grieta', ''], ['Hielo', 'madera', 'bloques', 'hielo']],
  [['Cactus', 'doble', 'cactus', ''], ['Arenas', 'tierra', 'arenas', ''], ['Dunas', 'madera', 'huesos', 'dunas']],
  [['Calabazas', 'doble', 'calabazas', ''], ['Lava', 'tierra', 'lava', ''], ['Hoguera', 'muelle', 'hoguera', '']],
];
export const saltos = m => [...PROPIOS[m], ...COMUNES];
// Cambios. Al cambiar la pista, el récord ya no vale
export function anade(p, s) { if (p.t.length >= MAX_SALTOS) return false; p.t.push(s.slice(-3)); p.r = 0; return true; }
export function quita(p, i) { p.t.splice(i, 1); p.r = 0; }
// Sorpresa: completa hasta cinco saltos; si ya los hay, añade uno. Nunca dos iguales seguidos ni borra lo puesto
export function sorpresa(p, azar = Math.random) { const n = Math.max(1, 5 - p.t.length); for (let k = 0; k < n; k++) { const l = saltos(p.m).filter(s => String(s.slice(1)) !== String(p.t.at(-1))); if (!anade(p, l[Math.floor(azar() * l.length)])) return; } }
export const ponMundo = (p, m) => { if (p.m !== m) { p.m = m; p.r = 0; } };
// Apunta el tiempo; dice si mejora uno anterior
export function apuntaTiempo(p, t) { const antes = p.r; if (!antes || t < antes) p.r = Math.round(t * 100) / 100; return antes > 0 && t < antes; }
// Lo que entiende la física: una copia, para que cambiar la pista no toque la carrera en marcha
export const paraCorrer = (p, id) => ({ id, nombre: nombre(p), m: p.m, t: p.t.map(s => [...s]), nivel: NIVEL });
