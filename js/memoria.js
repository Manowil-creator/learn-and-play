// Memoria (v4.77): los animales, los tableros y lo que pasa al tocar una carta, sin pantalla. Se dibuja en emojiMemory, en fun.js.
// Animales: id en inglés (es lo que pone la carta), dibujo y nombre en español. voz: la palabra está grabada y se dice al encontrarla
const A = (id, es, art = id, voz = true) => ({ id, es, art, voz });
const mudo = (id, es, art = id) => A(id, es, art, false);
const pato = A('duck', 'pato'), conejo = A('rabbit', 'conejo', 'rabbit-face'), rana = A('frog', 'rana'), hormiga = A('ant', 'hormiga'), mariposa = A('butterfly', 'mariposa'), tortuga = A('turtle', 'tortuga');
export const MUNDOS = [
  { n: 'Granja', l: [A('cow', 'vaca'), A('pig', 'cerdo'), A('dog', 'perro', 'dog-face'), A('cat', 'gato', 'cat-face'), pato, A('horse', 'caballo', 'horse-face'), A('sheep', 'oveja', 'ewe'), A('goat', 'cabra'), A('mouse', 'ratón', 'mouse-face'), conejo] },
  { n: 'Bosque', l: [A('fox', 'zorro'), A('bear', 'oso'), mudo('owl', 'búho'), mudo('deer', 'ciervo'), mudo('wolf', 'lobo'), rana, A('bee', 'abeja', 'honeybee'), A('bird', 'pájaro'), mudo('chipmunk', 'ardilla listada'), conejo, mariposa, hormiga] },
  { n: 'Mar', l: [A('fish', 'pez', 'tropical-fish'), A('octopus', 'pulpo'), A('dolphin', 'delfín'), A('whale', 'ballena', 'spouting-whale'), A('shark', 'tiburón'), A('crab', 'cangrejo'), tortuga, A('shell', 'concha', 'spiral-shell'), mudo('swan', 'cisne'), pato] },
  { n: 'Selva', l: [A('lion', 'león'), A('elephant', 'elefante'), A('giraffe', 'jirafa'), A('monkey', 'mono', 'monkey-face'), mudo('parrot', 'loro'), mudo('leopard', 'leopardo'), mudo('kangaroo', 'canguro'), rana, tortuga, mariposa, A('dragon', 'dragón'), hormiga] },
];
export const POR_MUNDO = 5, mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// g: cuántos grupos hay que encontrar; k: cartas de cada grupo (3 son tríos). lupa: una carta que las enseña todas un momento;
// mapache: cada tantos fallos cambia dos cartas de sitio; sombra: en cada pareja, una carta es la sombra del animal
export const PANTALLAS = [
  { g: 3 }, { g: 4 }, { g: 5 }, { g: 6, lupa: 1 }, { g: 8, lupa: 1 },
  { g: 6, mapache: 4 }, { g: 7, mapache: 4 }, { g: 8, mapache: 4, lupa: 1 }, { g: 9, mapache: 4, lupa: 1 }, { g: 10, mapache: 4, lupa: 1 },
  { g: 6, sombra: 1 }, { g: 7, sombra: 1, lupa: 1 }, { g: 8, sombra: 1, mapache: 4 }, { g: 9, sombra: 1, lupa: 1 }, { g: 10, sombra: 1, mapache: 4, lupa: 1 },
  { g: 4, k: 3 }, { g: 5, k: 3, lupa: 1 }, { g: 10, mapache: 3, lupa: 1 }, { g: 6, k: 3, mapache: 4, lupa: 1 }, { g: 8, k: 3, lupa: 2 },
].map(P => ({ k: 2, ...P }));
export const ESPECIALES = { lupa: 4, mapache: 6, sombra: 11, trio: 16 }; // en qué tablero se presenta cada cosa
export const AYUDA = { 4: 'La lupa te enseña todas las cartas un momento', 6: 'Si fallas mucho, el mapache cambia dos cartas', 11: 'Une cada animal con su sombra', 16: '¡Tríos! Busca tres cartas iguales' };
export const titulo = n => { const P = PANTALLAS[n - 1]; return `${P.g} ${P.k === 3 ? 'tríos' : 'parejas'}${P.sombra ? ' con sombras' : ''}`; };
// Intentos para tres medallas y para dos. Acabar siempre da una
export const topes = n => { const { g, k } = PANTALLAS[n - 1]; return k === 3 ? [Math.ceil(g * 2.9), Math.ceil(g * 4.2)] : [Math.ceil(g * 1.8), Math.ceil(g * 2.6)]; };
export const medallasCon = (n, intentos) => { const [a, b] = topes(n); return intentos <= a ? 3 : intentos <= b ? 2 : 1; };
export const premio = (n, intentos) => medallasCon(n, intentos) + (PANTALLAS[n - 1].g * PANTALLAS[n - 1].k >= 12 ? 2 : 0);

const baraja = (l, azar) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// antes: los animales del tablero anterior; se prefieren los que no acaban de salir
export function crea(n, { azar = Math.random, antes = [] } = {}) {
  const P = PANTALLAS[n - 1], l = baraja(MUNDOS[mundoDe(n)].l, azar).sort((a, b) => antes.includes(a.id) - antes.includes(b.id)).slice(0, P.g), c = l.flatMap(a => Array.from({ length: P.k }, (_, i) => ({ id: a.id, animal: a, sombra: !!P.sombra && i === 1 })));
  for (let i = 0; i < (P.lupa || 0); i++) c.push({ id: 'lupa' + i, lupa: true });
  return { n, P, cartas: baraja(c, azar).map((c, i) => ({ ...c, sitio: i, vista: false, hecha: false })), abiertas: [], intentos: 0, fallos: 0, hechos: 0, cierra: false };
}
// Lo que pasa al tocar: 'lupa', 'abre', 'grupo' (encontrado) o 'falla' (hay que llamar a tapa() cuando se hayan visto)
export function toca(s, c) {
  if (s.cierra || !c || c.vista || c.hecha) return '';
  if (c.lupa) { c.hecha = true; return 'lupa'; }
  c.vista = true; s.abiertas.push(c); if (s.abiertas.length < 2) return 'abre';
  if (c.id !== s.abiertas[0].id) { s.intentos++; s.fallos++; s.cierra = true; return 'falla'; }
  if (s.abiertas.length < s.P.k) return 'abre';
  s.intentos++; s.hechos++; s.abiertas.forEach(o => o.hecha = true); s.abiertas = []; return 'grupo';
}
export const acabado = s => s.hechos === s.P.g;
// Vuelve a tapar las que no eran iguales. Si le toca, el mapache cambia dos tapadas de sitio: devuelve cuáles
export function tapa(s, azar = Math.random) {
  s.abiertas.forEach(c => c.vista = false); s.abiertas = []; s.cierra = false; const m = s.P.mapache; if (!m || s.fallos % m || s.intentos > topes(s.n)[1]) return null; // a quien se atasca ya no le molesta
  const l = baraja(s.cartas.filter(c => !c.hecha && !c.lupa), azar); if (l.length < 4) return null; // al final, no: sería solo mala suerte
  const [a, b] = [l[0], l.find(c => c.id !== l[0].id)]; [a.sitio, b.sitio] = [b.sitio, a.sitio]; return [a, b];
}
// Quien se atasca también acaba: pasados los intentos de dos medallas, cada tres se enseñan todas un momento; más adelante, en cada fallo
export const ayuda = s => { const b = topes(s.n)[1], de = s.intentos - b; return de >= 0 && de % (de > b * .4 ? 1 : 3) === 0; };
// Cuántas cartas van en cada fila para que salgan lo más grandes posible; la fila corta queda centrada. ar: ancho entre alto de una carta
export function reparte(total, w, h, hueco, ar = .84) {
  let m = null; for (let f = 1; f <= total; f++) { const col = Math.ceil(total / f), a = Math.min((w - hueco * (col + 1)) / col, (h - hueco * (f + .6)) / f * ar); if (a > 0 && (!m || a > m.a + .5)) m = { a, f, col }; }
  const filas = Array.from({ length: m.f }, (_, i) => Math.floor(total / m.f) + (i < total % m.f ? 1 : 0)), al = m.a / ar, y0 = (h - al * m.f - hueco * (m.f - 1)) / 2, r = [];
  filas.forEach((k, i) => { const x0 = (w - m.a * k - hueco * (k - 1)) / 2; for (let j = 0; j < k; j++) r.push([x0 + j * (m.a + hueco), y0 + i * (al + hueco)]); }); return { w: m.a, h: al, sitios: r };
}

// Guardado por niño: p.memoria = { med }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.floor(x) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const medallas = p => { const o = obj(obj(p.memoria).med), r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
export function apuntaMedallas(p, n, v) { const m = medallas(p), k = Math.max(m[n] || 0, Math.min(3, nat(v))); if (k) m[n] = k; p.memoria = { med: m }; }
