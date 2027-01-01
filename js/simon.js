// Simón dice (v4.79): las canciones del mapa, sus reglas y el récord, sin pantalla. Se dibuja en simon, en fun.js
export const MUNDOS = [{ n: 'Fiesta' }, { n: 'Tiovivo' }, { n: 'Espejos' }, { n: 'Gran concierto' }], POR_MUNDO = 5, mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// t: colores que hay que repetir al final; de: con cuántos empieza; giro: el disco da vueltas antes de tocar; reves: del último al primero; seis: seis botones; vivo: más rápido
export const PANTALLAS = [
  { t: 3, de: 1 }, { t: 4, de: 1 }, { t: 5, de: 2 }, { t: 6, de: 2 }, { t: 7, de: 3 },
  { t: 3, de: 1, giro: 1 }, { t: 4, de: 1, giro: 1 }, { t: 5, de: 2, giro: 1 }, { t: 5, de: 2, giro: 1, vivo: 1 }, { t: 6, de: 3, giro: 1, vivo: 1 },
  { t: 3, de: 2, reves: 1 }, { t: 4, de: 2, reves: 1 }, { t: 5, de: 2, reves: 1 }, { t: 5, de: 2, reves: 1, giro: 1 }, { t: 6, de: 3, reves: 1 },
  { t: 4, de: 1, seis: 1 }, { t: 5, de: 2, seis: 1 }, { t: 6, de: 2, seis: 1, vivo: 1 }, { t: 6, de: 3, seis: 1, giro: 1 }, { t: 7, de: 3, seis: 1, vivo: 1 },
];
export const ESPECIALES = { giro: 6, reves: 11, seis: 16 }; // en qué canción se presenta cada cosa
export const AYUDA = { 1: 'Mira los colores y repítelos', 6: 'El disco gira: fíjate en los colores', 11: 'Ahora al revés: del último al primero', 16: '¡Dos colores nuevos!' };
export const titulo = n => `Repite ${PANTALLAS[n - 1].t} colores${PANTALLAS[n - 1].reves ? ' al revés' : ''}`, botones = s => s.P.seis ? 6 : 4;
export const VIDAS = 3;

// fallos: veces seguidas que no ha podido con esta canción; cada vez va más despacio y pide un color menos
function otro(s, azar) { let c; do c = Math.floor(azar() * botones(s)); while (s.seq.length > 1 && s.seq.at(-1) === c && s.seq.at(-2) === c); s.seq.push(c); }
export function crea(n, { azar = Math.random, fallos = 0 } = {}) { const P = PANTALLAS[n - 1], f = Math.min(3, fallos), s = { n, P, meta: Math.max(2, P.t - f), lento: 1 + f * .25, seq: [], paso: 0, vidas: VIDAS }; for (let i = Math.min(P.de, s.meta - 1); i--;) otro(s, azar); return s; }
export const espera = s => s.seq[s.P.reves ? s.seq.length - 1 - s.paso : s.paso];
// 'bien', 'ronda' (acaba la vuelta y suena una más), 'gana', 'falla' (un corazón menos; se repite la misma) o 'pierde'
export function toca(s, i, azar = Math.random) {
  if (i !== espera(s)) { s.paso = 0; return --s.vidas > 0 ? 'falla' : 'pierde'; }
  if (++s.paso < s.seq.length) return 'bien'; s.paso = 0; if (s.seq.length >= s.meta) return 'gana'; otro(s, azar); return 'ronda';
}
// Milisegundos encendido y de un color al siguiente
export const ritmo = s => { const k = s.lento / (s.P.vivo ? 1.25 : 1), l = s.seq.length; return { luz: Math.max(200, 360 - l * 10) * k, paso: Math.max(340, 600 - l * 18) * k }; };
export const premio = s => s.vidas > 0 ? s.vidas + (s.P.t >= 5 ? 2 : 1) : 1;

// Guardado por niño: p.simon = { max: récord sin fin, med }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.min(1e6, Math.floor(x)) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const record = p => nat(obj(p.simon).max);
export const medallas = p => { const o = obj(obj(p.simon).med), r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
export function apuntaMedallas(p, n, v) { const m = medallas(p), k = Math.max(m[n] || 0, Math.min(3, nat(v))); if (k) m[n] = k; p.simon = { max: record(p), med: m }; }
export function apuntaRecord(p, v) { const a = record(p); p.simon = { max: Math.max(a, nat(v)), med: medallas(p) }; return a > 0 && v > a; }
