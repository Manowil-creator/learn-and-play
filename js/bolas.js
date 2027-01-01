// Ordena las bolas (v4.78): los niveles, las reglas y la pista, sin pantalla. Se dibuja en ballSort, en fun.js.
// Una bola es un número: su color es b >> 2. Un tubo es una lista, de abajo arriba. El último dato de cada tubo está en s.cabe: 4, o 2 si es corto
import { REPARTOS } from './bolas-niveles.js';

export const MUNDOS = [{ n: 'Laboratorio' }, { n: 'Misterio' }, { n: 'Castillo' }, { n: 'Arcoíris' }], POR_MUNDO = 5, mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// c: colores; v: tubos vacíos; tapadas: solo se ve la bola de arriba de cada tubo; cierre: un tubo más, con candado, que se abre al completar esos tubos; corto: un tubo de dos bolas
export const PANTALLAS = [
  { c: 2, v: 1 }, { c: 3, v: 2 }, { c: 4, v: 2 }, { c: 5, v: 2 }, { c: 6, v: 2 },
  { c: 3, v: 2, tapadas: 1 }, { c: 4, v: 2, tapadas: 1 }, { c: 5, v: 2, tapadas: 1 }, { c: 6, v: 2, tapadas: 1 }, { c: 7, v: 2, tapadas: 1 },
  { c: 3, v: 2, cierre: 1 }, { c: 4, v: 1, cierre: 1 }, { c: 5, v: 2, cierre: 2 }, { c: 6, v: 2, cierre: 2 }, { c: 7, v: 2, cierre: 2 },
  { c: 5, v: 2, corto: 1 }, { c: 5, v: 1, corto: 1 }, { c: 6, v: 2, corto: 1, tapadas: 1 }, { c: 7, v: 1, corto: 1, cierre: 1 }, { c: 8, v: 2, tapadas: 1 },
];
export const ESPECIALES = { tapadas: 6, cierre: 11, corto: 16 }; // en qué nivel se presenta cada cosa
export const AYUDA = { 1: 'Toca un tubo y luego otro: cada color, en su tubo', 6: 'Las bolas grises enseñan su color al llegar arriba', 11: 'Completa un tubo y se abrirá el candado', 16: 'En el tubo corto solo caben dos bolas' };
export const titulo = n => `${PANTALLAS[n - 1].c} colores`;
export const PISTA = 3; // movimientos que cuesta una pista

// Estado: tubos, cabe, cierre (qué tubo y cuántos pide) y vistas (qué bolas han enseñado ya su color)
export function crea(n, azar = Math.random) {
  const P = PANTALLAS[n - 1], l = REPARTOS[n - 1], [texto, par] = l[Math.floor(azar() * l.length)], va = {}, s = { n, P, par, cierre: null, mov: 0, hist: [], vistas: new Set() };
  s.tubos = texto.split(' ').map(t => [...t].map(x => { const c = x.charCodeAt(0) - 97; va[c] = va[c] || 0; return c * 4 + va[c]++; })); s.cabe = s.tubos.map(() => 4); for (let i = 0; i < P.v; i++) { s.tubos.push([]); s.cabe.push(4); }
  if (P.corto) { s.tubos.push([]); s.cabe.push(2); } if (P.cierre) { s.cierre = { i: s.tubos.length, k: P.cierre }; s.tubos.push([]); s.cabe.push(4); } descubre(s); return s;
}
export const color = b => b >> 2, lleno = t => t.length === 4 && t.every(b => b >> 2 === t[0] >> 2);
export const completos = s => s.tubos.filter(lleno).length, faltan = s => s.cierre ? Math.max(0, s.cierre.k - completos(s)) : 0, cerrado = (s, i) => !!s.cierre && s.cierre.i === i && faltan(s) > 0;
export const acabado = s => s.tubos.every(t => !t.length || lleno(t));
function descubre(s) { s.tubos.forEach(t => { if (lleno(t)) return t.forEach(b => s.vistas.add(b)); for (let i = t.length - 1; i >= 0 && t[i] >> 2 === t.at(-1) >> 2; i--) { if (i < t.length - 1 && s.P.tapadas && !s.vistas.has(t[i])) break; s.vistas.add(t[i]); } }); }
export const tapada = (s, b) => !!s.P.tapadas && !s.vistas.has(b);
// Cuántas bolas pasarían del tubo a al b: todas las de arriba que se vean iguales y quepan
export function pasan(s, a, b) {
  const x = s.tubos[a], y = s.tubos[b]; if (a === b || !x.length || lleno(x) || cerrado(s, b) || y.length >= s.cabe[b] || y.length && y.at(-1) >> 2 !== x.at(-1) >> 2) return 0;
  let n = 0; while (n < x.length && y.length + n < s.cabe[b] && x[x.length - 1 - n] >> 2 === x.at(-1) >> 2 && !tapada(s, x[x.length - 1 - n])) n++; return n;
}
export function mueve(s, a, b) { const n = pasan(s, a, b); if (!n) return 0; s.hist.push({ a, b, n }); for (let k = 0; k < n; k++) s.tubos[b].push(s.tubos[a].pop()); s.mov++; descubre(s); return n; }
// Deshacer no gasta movimientos ni los devuelve todos: quita el que se deshace. Lo que ya se ha visto, visto queda
export function deshaz(s) { const m = s.hist.pop(); if (!m) return null; for (let k = 0; k < m.n; k++) s.tubos[m.a].push(s.tubos[m.b].pop()); s.mov = Math.max(0, s.mov - 1); return m; }
// Un movimiento que no lleva a nada: pasar un tubo de un solo color a otro vacío igual de grande
const inutil = (s, a, b) => !s.tubos[b].length && s.cabe[b] <= s.cabe[a] && s.tubos[a].every(x => x >> 2 === s.tubos[a][0] >> 2);
export const atascado = s => !acabado(s) && !s.tubos.some((_, a) => s.tubos.some((_, b) => pasan(s, a, b) && !inutil(s, a, b)));

// El camino más corto (o casi, si prisa > 1) hasta ordenar todo: lista de [de, a], o null si no hay o si es demasiado largo de buscar
// bloques - colores es lo mínimo que falta: cada movimiento junta, como mucho, dos bloques
export function resuelve(s, { tope = 30000, prisa = 1.6 } = {}) {
  const P = s.P, texto = s.tubos.map(t => t.map(b => String.fromCharCode(97 + (b >> 2))).join('')), K = s.cabe, ci = s.cierre ? s.cierre.i : -1, ck = s.cierre ? s.cierre.k : 0, hecho = t => t.length === 4 && t === t[0].repeat(4);
  const bloques = T => { let n = 0; for (const t of T) for (let i = 0; i < t.length; i++) if (!i || t[i] !== t[i - 1]) n++; return n; }, clave = T => T.map((t, i) => t + (i === ci ? '!' : K[i])).sort().join(), C = new Set(texto.join('')).size;
  const colas = [], mete = x => { const f = Math.round((x.g + prisa * x.h) * 4); (colas[f] = colas[f] || []).push(x); }, mejor = new Map(); let f = 0, n = 0;
  mete({ T: texto, g: 0, h: bloques(texto) - C, de: null }); mejor.set(clave(texto), 0);
  while (f < colas.length) {
    const l = colas[f]; if (!l || !l.length) { f++; continue; } const x = l.pop(), T = x.T; if (mejor.get(clave(T)) < x.g) continue;
    if (T.every(t => !t || hecho(t))) { const r = []; for (let y = x; y.de; y = y.de) r.unshift(y.m); return r; } if (++n > tope) return null;
    const ab = ci < 0 || T.filter(t => t && hecho(t)).length >= ck; let vacio = {};
    for (let a = 0; a < T.length; a++) { const A = T[a]; if (!A || hecho(A)) continue; const c = A.at(-1); let k = 1; while (k < A.length && A[A.length - 1 - k] === c) k++; vacio = {};
      for (let b = 0; b < T.length; b++) { const B = T[b]; if (a === b || b === ci && !ab || B.length >= K[b] || B && B.at(-1) !== c) continue; if (!B) { if (vacio[K[b]] || k === A.length && K[b] <= K[a]) continue; vacio[K[b]] = 1; }
        const m = Math.min(k, K[b] - B.length), N = T.slice(); N[a] = A.slice(0, A.length - m); N[b] = B + c.repeat(m); const q = clave(N), g = x.g + 1; if (mejor.has(q) && mejor.get(q) <= g) continue; mejor.set(q, g); const h = bloques(N) - C; mete({ T: N, g, h, de: x, m: [a, b] }); f = Math.min(f, Math.round((g + prisa * h) * 4)); } }
  }
  return null;
}
// La pista: cuántos pasos hay que deshacer para que se pueda ordenar (0 si se va bien) y el siguiente movimiento bueno desde ahí
export function pista(s) {
  const c = { ...s, tubos: s.tubos.map(t => t.slice()), hist: s.hist.slice(), vistas: new Set(s.vistas) }; let atras = 0, r;
  while (!(r = resuelve(c)) && c.hist.length) { deshaz(c); atras++; } return { atras, va: r && r[0] || null };
}

// Movimientos para tres medallas y para dos; ordenar todo siempre da una. Con bolas tapadas o con el tubo corto se perdona más
export const topes = s => { const k = s.P.tapadas || s.P.corto ? [1.25, 1.8] : [1.1, 1.45]; return k.map(x => Math.ceil(s.par * x) + 1); };
export const medallasCon = (s, mov) => { const [a, b] = topes(s); return mov <= a ? 3 : mov <= b ? 2 : 1; };
export const premio = (s, mov) => medallasCon(s, mov) + (s.P.c >= 4 ? 2 : 1);
// Filas de tubos para que las bolas salgan lo más grandes posible. b: lo que mide una bola
export function reparte(total, w, h, tope) { let m = null; for (const f of [1, 2]) { const col = Math.ceil(total / f), b = Math.min(tope, h / (f * 5.9), w / (col * 1.6)); if (!m || b > m.b * 1.08) m = { b, f, col }; } return m; }

// Guardado por niño: p.bolas = { med }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.floor(x) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const medallas = p => { const o = obj(obj(p.bolas).med), r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
export function apuntaMedallas(p, n, v) { const m = medallas(p), k = Math.max(m[n] || 0, Math.min(3, nat(v))); if (k) m[n] = k; p.bolas = { med: m }; }
