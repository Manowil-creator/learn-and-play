// Las pistas que hacen los niños en la moto (v4.72), sin DOM: las piezas, qué cabe con qué y cómo se guardan.
// Cada salto es [rampa, obstáculo, camino de antes]. Todo lo que deja montar se puede pasar (lo comprueba tests/moto-pistas.test.mjs).
import { RAMPAS, OBSTACULOS, ZONAS, MUNDOS, cabe } from './moto.js';

export const MAX_PISTAS = 6, MIN_SALTOS = 3, MAX_SALTOS = 10, NIVEL = 2; // NIVEL: perdonan como la pantalla 2
export const N_RAMPA = { madera: 'Madera', tierra: 'Tierra', plataforma: 'Mesa', doble: 'Doble', gigante: 'Gigante', muelle: 'Cama elástica', camello: 'Camello', pared: 'Pared' };
export const N_OBST = { conos: 'Conos', piedras: 'Piedras', cajas: 'Cajas', troncos: 'Troncos', barrera: 'Barrera', neumaticos: 'Ruedas', barriles: 'Barriles', paja: 'Paja', coche: 'Coche', autobus: 'Autobús',
  muneco: 'Muñeco', bloques: 'Hielo', cactus: 'Cactus', huesos: 'Huesos', calabazas: 'Calabazas', hoguera: 'Hoguera', agua: 'Agua', barro: 'Barro', grieta: 'Grieta', arenas: 'Arenas', lava: 'Lava' };
export const N_ZONA = { '': 'Llano', cuesta: 'Cuesta', baches: 'Baches', barro: 'Barro', hielo: 'Hielo', dunas: 'Dunas' };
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
export function nueva(o, ahora = Date.now()) {
  if (!puedeNueva(o)) return ''; let id = Math.floor(ahora).toString(36); while (Object.hasOwn(o, id)) id = (parseInt(id, 36) + 1).toString(36);
  o[id] = { n: libre(o, Object.keys(o).length), m: 0, t: [['madera', 'conos', ''], ['tierra', 'troncos', ''], ['muelle', 'coche', '']], r: 0, c: Math.floor(ahora) }; return id;
}
export const otroNombre = (o, id) => { const p = o[id]; p.n = libre(o, p.n + 1); };

// Cambios: devuelven el salto que queda elegido. Al cambiar la pista, el récord ya no vale
const RUEDA = ['tierra', 'gigante', 'madera', 'camello', 'pared', 'doble', 'muelle', 'plataforma'];
export function anade(p, i) { if (p.t.length >= MAX_SALTOS) return i; const r = RUEDA[p.t.length % RUEDA.length], o = Object.keys(N_OBST).filter(k => cabe(r, k)); p.t.splice(i + 1, 0, [r, o[p.t.length * 5 % o.length], '']); p.r = 0; return i + 1; }
export function quita(p, i) { if (p.t.length <= MIN_SALTOS) return i; p.t.splice(i, 1); p.r = 0; return Math.min(i, p.t.length - 1); }
export function mueve(p, i, d) { const j = i + d; if (j < 0 || j >= p.t.length) return i;[p.t[i], p.t[j]] = [p.t[j], p.t[i]]; p.r = 0; return j; }
// que: 0 rampa, 1 obstáculo, 2 camino. Si con la rampa nueva no cabe el obstáculo, se cambia por conos
export function pon(p, i, que, id) { const s = p.t[i]; if (s[que] === id || que === 1 && !cabe(s[0], id)) return; s[que] = id; if (!cabe(s[0], s[1])) s[1] = 'conos'; p.r = 0; }
export const ponMundo = (p, m) => { if (p.m !== m) { p.m = m; p.r = 0; } };
// Apunta el tiempo; dice si mejora uno anterior
export function apuntaTiempo(p, t) { const antes = p.r; if (!antes || t < antes) p.r = Math.round(t * 100) / 100; return antes > 0 && t < antes; }
// Lo que entiende la física: una copia, para que cambiar la pista no toque la carrera en marcha
export const paraCorrer = (p, id) => ({ id, nombre: nombre(p), m: p.m, t: p.t.map(s => [...s]), nivel: NIVEL });
