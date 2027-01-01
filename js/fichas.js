// 2048 (v4.79): los tableros del mapa, sus reglas y el récord, sin pantalla. Se dibuja en game2048, en fun.js
export const MUNDOS = [{ n: 'Juguetes' }, { n: 'Cantera' }, { n: 'Magia' }, { n: 'Espacio' }], POR_MUNDO = 5, mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// l: casillas de lado; m: la ficha que hay que fabricar; piedras: no se mueven y se rompen juntando fichas al lado; comodin: se junta con cualquiera; sale: la ficha que va saliendo
export const PANTALLAS = [
  { l: 4, m: 16 }, { l: 4, m: 32 }, { l: 4, m: 64 }, { l: 3, m: 32 }, { l: 4, m: 128 },
  { l: 4, m: 32, piedras: 1 }, { l: 4, m: 64, piedras: 3 }, { l: 4, m: 128, piedras: 3 }, { l: 4, m: 128, piedras: 5 }, { l: 4, m: 256, piedras: 4 },
  { l: 3, m: 32, comodin: 1 }, { l: 4, m: 64, comodin: 1 }, { l: 3, m: 64, comodin: 1 }, { l: 4, m: 256, comodin: 1 }, { l: 3, m: 128, comodin: 1 },
  { l: 5, m: 128, sale: 4 }, { l: 5, m: 256, sale: 4 }, { l: 5, m: 512, sale: 4, piedras: 6 }, { l: 5, m: 512, sale: 4, comodin: 1 }, { l: 5, m: 1024, sale: 4, piedras: 6, comodin: 1 },
];
export const ESPECIALES = { piedras: 6, comodin: 11, sale: 16 }; // en qué tablero se presenta cada cosa
export const AYUDA = { 1: 'Junta dos iguales y se suman', 6: 'Junta fichas al lado de la piedra para romperla', 11: 'La ficha mágica se junta con cualquiera', 16: '¡Tablero gigante!' };
export const titulo = n => `Fabrica la ficha ${PANTALLAS[n - 1].m}`, PIEDRA = -2, ROTA = -1, COMODIN = 1, CADA = 10; // CADA: movimientos entre comodines

const huecos = s => s.g.flatMap((v, i) => v ? [] : [i]), azarDe = (l, azar) => l[Math.floor(azar() * l.length)];
function sale(s, azar) { const h = huecos(s); if (!h.length) return -1; const i = azarDe(h, azar), b = s.P.sale || 2; s.g[i] = s.P.comodin && s.mov > 0 && s.mov % CADA === 0 && !s.g.includes(COMODIN) ? COMODIN : azar() < .9 ? b : b * 2; return i; }
export function crea(n, azar = Math.random) { const P = PANTALLAS[n - 1], s = { n, P, l: P.l, g: Array(P.l * P.l).fill(0), mov: 0, barridas: 0, puntos: 0 }; for (let i = P.piedras || 0; i--;) s.g[azarDe(huecos(s), azar)] = PIEDRA; sale(s, azar); sale(s, azar); return s; }
const casan = (a, b) => a > 0 && b > 0 && (a === b ? a > 1 : a === COMODIN || b === COMODIN), une = (a, b) => 2 * Math.max(a, b);
export const filas = (l, dir) => Array.from({ length: l }, (_, i) => Array.from({ length: l }, (_, k) => { const q = dir === 'right' || dir === 'down' ? l - 1 - k : k; return dir === 'left' || dir === 'right' ? i * l + q : q * l + i; }));
const vecinas = (i, l) => [i % l ? i - 1 : -1, i % l < l - 1 ? i + 1 : -1, i - l, i + l].filter(j => j >= 0 && j < l * l);
// Devuelve null si nada se mueve; si no, lo que hay que animar: movs (de, a, v), sumas (i, v), rotas (piedras tocadas) y nueva
export function mueve(s, dir, azar = Math.random) {
  const g = s.g.slice(), movs = [], sumas = []; let cambia = false;
  for (const idx of filas(s.l, dir)) { let pon = 0, libre = true; for (let k = 0; k < idx.length; k++) { const v = s.g[idx[k]]; if (!v) continue; if (v < 0) { pon = k + 1; libre = true; continue; }
    g[idx[k]] = 0; const ant = pon ? idx[pon - 1] : -1; if (ant >= 0 && !libre && casan(g[ant], v)) { g[ant] = une(g[ant], v); sumas.push({ i: ant, v: g[ant] }); movs.push({ v, de: idx[k], a: ant }); libre = true; cambia = true; continue; }
    const a = idx[pon++]; g[a] = v; libre = false; movs.push({ v, de: idx[k], a }); if (a !== idx[k]) cambia = true; } }
  if (!cambia) return null; const rotas = [...new Set(sumas.flatMap(q => vecinas(q.i, s.l)).filter(j => g[j] < 0))]; rotas.forEach(j => g[j]++);
  s.g = g; s.mov++; s.puntos += sumas.reduce((t, q) => t + q.v, 0); return { movs, sumas, rotas, nueva: sale(s, azar) };
}
export const mayor = s => Math.max(...s.g), acabado = s => mayor(s) >= s.P.m;
export const puede = s => ['left', 'up', 'right', 'down'].some(d => mueve({ ...s }, d)); // un hueco encerrado entre piedras no cuenta
// Sin movimientos: la escoba barre las fichas más pequeñas hasta dejar libre medio tablero, y una piedra. Cuesta una medalla
export function barre(s) { const fuera = [], M = mayor(s), l = s.g.map((v, i) => ({ v, i })).filter(q => q.v > 0 && q.v < M).sort((a, b) => a.v - b.v); while (l.length && huecos(s).length < s.g.length / 2) { const q = l.shift(); s.g[q.i] = 0; fuera.push(q); } const i = s.g.findIndex(v => v < 0); if (i >= 0) { s.g[i] = 0; fuera.push({ v: PIEDRA, i }); } s.barridas++; return fuera; }
export const medallasCon = s => Math.max(1, 3 - s.barridas), premio = s => medallasCon(s) + (s.P.m >= 128 ? 3 : s.P.m >= 64 ? 2 : 1);

// Guardado por niño: p.g2048 = { max: récord de puntos sin fin, med }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.min(1e7, Math.floor(x)) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const record = p => nat(obj(p.g2048).max);
export const medallas = p => { const o = obj(obj(p.g2048).med), r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
export function apuntaMedallas(p, n, v) { const m = medallas(p), k = Math.max(m[n] || 0, Math.min(3, nat(v))); if (k) m[n] = k; p.g2048 = { max: record(p), med: m }; }
export function apuntaRecord(p, v) { const a = record(p); p.g2048 = { max: Math.max(a, nat(v)), med: medallas(p) }; return a > 0 && v > a; }
