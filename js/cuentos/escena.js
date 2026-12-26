// Piezas para dibujar las viñetas de los cuentos (v4.13): fondos, personajes, castañas en bolsas de diez, cuentas escritas, fichas y etiquetas.
// Cada escena mide 360 x 200. El suelo está en y = 160: los personajes pisan ahí. Con d se retrasa la entrada de una pieza (en segundos).
import { artPath } from '../art.js';
import { rivalSVG } from '../rivales.js';
import { characterArt } from '../characters.js';

const K = '#1d1440', st = (w = 3) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const C = { azul: '#7dbbff', nar: '#ff8a3d', amar: '#ffd166', verde: '#4ee06b', gris: '#eceaf5', blanco: '#ffffff', morado: '#c3a9ff', rojo: '#d92b45', cas: '#a5562a', cas2: '#e08a3c', papel: '#fff8ec' };
export const veces = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
export const an = (d, x) => `<g class="an" style="--d:${d}s">${x}</g>`;

const FONDO = {
  bosque: `<rect width="360" height="200" fill="#bfe6ff"/><circle cx="326" cy="32" r="17" fill="#ffd166"/><path d="M0 128Q60 92 130 122T270 116T360 126V200H0Z" fill="#8fdc9b"/><path d="M0 158Q90 144 180 156T360 152V200H0Z" fill="#58c46c"/>`,
  noche: `<rect width="360" height="200" fill="#2b3fb8"/>${[[40, 24], [96, 50], [170, 18], [232, 44], [300, 22], [340, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}<path d="M0 158Q90 144 180 156T360 152V200H0Z" fill="#1a7536"/>`,
  aula: `<rect width="360" height="200" fill="#fff3c4"/><rect y="156" width="360" height="44" fill="#e9b872"/><path d="M0 156H360" ${st()}/>`,
  mar: `<rect width="360" height="200" fill="#bfe6ff"/><circle cx="326" cy="32" r="17" fill="#ffd166"/><path d="M0 104H360V200H0Z" fill="#7dbbff"/><path d="M0 200V166Q120 138 360 160V200Z" fill="#ffe2a8"/>`,
  casa: `<rect width="360" height="200" fill="#ebe1ff"/><rect y="156" width="360" height="44" fill="#c3a9ff"/><path d="M0 156H360" ${st()}/>`,
  espacio: `<rect width="360" height="200" fill="#1d1440"/>${[[30, 30], [80, 70], [140, 20], [205, 60], [262, 26], [330, 58], [310, 110], [120, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}<path d="M0 168Q180 140 360 168V200H0Z" fill="#7b3fd1"/>`,
};
// La viñeta entera. alt: lo que se ve, para quien usa lector de pantalla (el cuento ya lo dice su texto)
export const E = (fondo, ...x) => `<svg class="vineta" viewBox="0 0 360 200" aria-hidden="true">${FONDO[fondo]}${x.flat().join('')}</svg>`;

export const Q = (id, x = 6, s = 92, animo = 'feliz', y = 172 - s) => rivalSVG(id, s, animo).replace('<svg ', `<svg x="${x}" y="${y}" `);
export const H = (id, x, s = 92, y = 172 - s) => characterArt(id, '').replace('<svg ', `<svg x="${x}" y="${y}" width="${s}" height="${s}" `);
export const A = (slug, x, y, s = 44, d) => { const i = `<image href="${artPath(slug)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`; return d === undefined ? i : an(d, i); };

export const txt = (x, y, s, z = 24, c = K, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" font-family="Lilita One,system-ui,sans-serif" fill="${c}">${s}</text>`;
const ancho = (s, z) => [...String(s)].reduce((w, c) => w + (/[ilj.,:'¡!|]/.test(c) ? .32 : /[mwMW]/.test(c) ? .86 : c === ' ' ? .26 : .58), 0) * z;
// Que nada se salga por los lados
const dentro = (x, w) => Math.max(w / 2 + 6, Math.min(354 - w / 2, x));
// Etiqueta con texto, centrada en x
export const L = (x, y, s, { z = 24, f = C.blanco, c = K, d } = {}) => { const w = Math.max(ancho(s, z) + 20, 38), h = z + 14; x = dentro(x, w); const o = `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" fill="${f}" ${st()}/>${txt(x, y + z * .35, s, z, c)}`; return d === undefined ? o : an(d, o); };
// Fichas en fila, centradas en x: ['pe', 'lo', 'ta']. hl: las que van en amarillo
export const F = (x, y, l, { z = 28, hl = [], gap = 8, d, f = C.blanco } = {}) => { const ws = l.map(s => Math.max(ancho(s, z) + 18, 34)), t = ws.reduce((a, b) => a + b, 0) + gap * (l.length - 1); let p = dentro(x, t) - t / 2; return l.map((s, i) => { const o = `<rect x="${p}" y="${y - z * .75}" width="${ws[i]}" height="${z * 1.5}" rx="9" fill="${hl.includes(i) ? C.amar : f}" ${st()}/>${txt(p + ws[i] / 2, y + z * .34, s, z)}`; p += ws[i] + gap; return d === undefined ? o : an(d + i * .25, o); }).join(''); };
export const flecha = (x, y, x2, y2, c = K) => { const a = Math.atan2(y2 - y, x2 - x), q = (g, r = 12) => `${x2 - r * Math.cos(a + g)} ${y2 - r * Math.sin(a + g)}`; return `<path d="M${x} ${y}L${x2} ${y2}M${q(.5)}L${x2} ${y2}L${q(-.5)}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`; };
export const arco = (x, x2, y, c = C.rojo) => `<path d="M${x} ${y}Q${(x + x2) / 2} ${y - 34} ${x2} ${y}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;

// ---------- Castañas: sueltas (unidades), bolsas de diez (decenas) y carros de cien (centenas) ----------
const cas = (x, y, c = C.cas, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${st(2.5)}/><path d="M${x - r * .55} ${y - r * .45}Q${x} ${y - r * 1.05} ${x + r * .55} ${y - r * .45}" fill="none" stroke="#ffe2bd" stroke-width="2.5" stroke-linecap="round"/>`;
const cruz = (x, y, r = 9) => `<path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${C.rojo}" stroke-width="4" stroke-linecap="round"/>`;
// n sueltas desde la esquina (x, y), en filas de col. otra: cuántas del final van en naranja; q: cuántas del final se tachan
export const S = (n, x, y, { col = 5, otra = 0, q = 0, c = C.cas, d } = {}) => veces(n, i => { const X = x + 9 + i % col * 20, Y = y + 9 + Math.floor(i / col) * 20, o = cas(X, Y, i >= n - otra ? C.cas2 : c) + (i >= n - q ? cruz(X, Y) : ''); return d === undefined ? o : an(d + i * .07, o); });
// Una bolsa con sus diez a la vista: 56 x 34
export const bolsa = (x, y, { q = false, d, c = C.amar } = {}) => { const o = `<path d="M${x + 4} ${y + 6}h48l4 24q0 4-4 4h-48q-4 0-4-4z" fill="${c}" ${st()}/><path d="M${x + 10} ${y + 6}q18-9 36 0" fill="none" ${st()}/>${veces(10, i => `<circle cx="${x + 12 + i % 5 * 8}" cy="${y + 15 + Math.floor(i / 5) * 10}" r="3.4" fill="${C.cas}"/>`)}${q ? cruz(x + 28, y + 19, 14) : ''}`; return d === undefined ? o : an(d, o); };
export const D = (n, x, y, { col = 2, q = 0, d, c } = {}) => veces(n, i => bolsa(x + i % col * 60, y + Math.floor(i / col) * 38, { q: i >= n - q, c, d: d === undefined ? undefined : d + i * .12 }));
// Un carro: diez bolsas, cien castañas. 74 x 62
export const carro = (x, y, { q = false, d } = {}) => { const o = `<rect x="${x}" y="${y}" width="70" height="46" rx="6" fill="${C.morado}" ${st()}/>${veces(10, i => `<rect x="${x + 6 + i % 5 * 12}" y="${y + 6 + Math.floor(i / 5) * 18}" width="10" height="14" rx="3" fill="${C.amar}" ${st(1.5)}/>`)}<circle cx="${x + 17}" cy="${y + 50}" r="8" fill="${C.blanco}" ${st()}/><circle cx="${x + 53}" cy="${y + 50}" r="8" fill="${C.blanco}" ${st()}/>${q ? cruz(x + 35, y + 24, 18) : ''}`; return d === undefined ? o : an(d, o); };
// Una caja abierta de diez huecos con n llenos: 116 x 52
export const huecos = (n, x, y, { otra = 0, d } = {}) => `<rect x="${x}" y="${y}" width="116" height="52" rx="8" fill="${C.amar}" ${st()}/>${veces(10, i => `<circle cx="${x + 14 + i % 5 * 22}" cy="${y + 15 + Math.floor(i / 5) * 22}" r="9" fill="${C.papel}" ${st(2)}/>`)}${veces(n, i => { const o = cas(x + 14 + i % 5 * 22, y + 15 + Math.floor(i / 5) * 22, i >= n - otra ? C.cas2 : C.cas, 8.5); return i >= n - otra && d !== undefined ? an(d + (i - n + otra) * .3, o) : o; })}`;

// ---------- La cuenta escrita, en una hoja ----------
// nums: ['27', '15']; r: lo que ya está escrito del resultado; l: lo que se lleva, encima; c: { columna desde la derecha: lo que pone al cambiarla }; hl: columna que se mira
export const cuenta = (x, y, nums, op, { r = '', l = '', c = {}, hl = -1, titulos = true } = {}) => {
  const n = Math.max(...nums.map(s => s.length), r.length), w = 28, ini = x + 34, X = i => ini + (n - 1 - i) * w + w / 2, W = 42 + n * w, coma = nums.some(s => s.includes(','));
  const fila = (s, Y, z = 27, col = K) => [...s].reverse().map((k, i) => k === ' ' ? '' : txt(X(i), Y, k, z, col)).join('');
  return `<rect x="${x}" y="${y}" width="${W}" height="146" rx="8" fill="${C.blanco}" ${st()}/>${hl >= 0 ? `<rect x="${X(hl) - w / 2}" y="${y + 4}" width="${w}" height="138" rx="6" fill="${C.amar}" opacity=".75"/>` : ''}${titulos && !coma ? [...'UDC'].slice(0, n).map((t, i) => txt(X(i), y + 18, t, 13, ['#7a4b00', '#2b3fb8', '#7b3fd1'][i])).join('') : ''}
    ${fila(l, y + 37, 18, C.rojo)}${fila(nums[0], y + 64)}${Object.entries(c).map(([i, t]) => `<path d="M${X(+i) - 9} ${y + 66}l18-22" stroke="${C.rojo}" stroke-width="3.5" stroke-linecap="round"/>${txt(X(+i), y + 38, t, 18, C.rojo)}`).join('')}${txt(x + 18, y + 94, op, 26)}${fila(nums[1], y + 94)}<path d="M${x + 10} ${y + 103}H${x + W - 8}" ${st()}/>${fila(r, y + 132)}`;
};

// ---------- Otras ----------
// Pizza de n trozos con k puestos
export const pizza = (cx, cy, R, n, k, { c = C.nar, d } = {}) => { const p = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return `${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`; }; const o = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${C.blanco}" ${st()}/>` + veces(n, i => i < k ? (n === 1 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c}" ${st()}/>` : `<path d="M${cx} ${cy}L${p(i)}A${R} ${R} 0 0 1 ${p(i + 1)}Z" fill="${c}" ${st()}/>`) : '') + (n > 1 ? `<path d="${veces(n, i => `M${cx} ${cy}L${p(i)}`)}" ${st(2.5)}/>` : ''); return d === undefined ? o : an(d, o); };
// Barra de n partes con k pintadas
export const barra = (x, y, w, h, n, k, c = C.nar) => veces(n, i => `<rect x="${x + i * w / n}" y="${y}" width="${w / n}" height="${h}" fill="${i < k ? c : C.blanco}" ${st(2.5)}/>`);
// Cuadrícula de a columnas por b filas, con k cuadros pintados
export const cuadros = (x, y, a, b, t, k = a * b, { c = C.azul, g = 2.5, v = C.blanco } = {}) => veces(a * b, i => `<rect x="${x + i % a * t}" y="${y + Math.floor(i / a) * t}" width="${t}" height="${t}" fill="${i < k ? c : v}" ${st(g)}/>`);
export const reloj = (cx, cy, R, h, m, { corta = true, larga = true } = {}) => { const q = (a, r) => `${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}`, m1 = (h % 12 + m / 60) * Math.PI / 6, m2 = m * Math.PI / 30; return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${C.blanco}" ${st(4)}/>${veces(12, i => { const a = (i + 1) * Math.PI / 6; return txt(cx + R * .78 * Math.sin(a), cy - R * .78 * Math.cos(a) + R * .09, i + 1, R * .26); })}${larga ? `<path d="M${cx} ${cy}L${q(m2, R * .64)}" stroke="${C.rojo}" stroke-width="5" stroke-linecap="round"/>` : ''}${corta ? `<path d="M${cx} ${cy}L${q(m1, R * .4)}" stroke="${K}" stroke-width="8" stroke-linecap="round"/>` : ''}<circle cx="${cx}" cy="${cy}" r="5" fill="${K}"/>`; };
export const plato = (x, y, n, { c = C.cas, d } = {}) => `<ellipse cx="${x}" cy="${y}" rx="36" ry="13" fill="${C.blanco}" ${st()}/>` + veces(n, i => { const o = cas(x - Math.min(n, 3) * 9 + 9 + i % 3 * 18, y - 6 - Math.floor(i / 3) * 15, c); return d === undefined ? o : an(d + i * .3, o); });
export const linea = (x, x2, y, marcas) => `<path d="M${x} ${y}H${x2}" ${st(4)}/>` + marcas.map(([t, p, z = 18]) => { const X = x + (x2 - x) * p; return `<path d="M${X} ${y - 8}v16" ${st()}/>${t === '' ? '' : txt(X, y + 27, t, z)}`; }).join('');
export const caja = (x, y, w, h, f = C.blanco, r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${st()}/>`;
export const camino = (d, c = K, w = 4, f = 'none') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

// Una viñeta: texto, escena y, si hace falta, lo que se dice en inglés (en), lo que hay que contestar (haz) o el rótulo del botón (b)
export const v = (t, e, mas = {}) => ({ t, e, ...mas });
// Pregunta dentro del cuento. si: lo que se cuenta al acertar; pista: al fallar; e2: la escena después de acertar
export const haz = (p, ok, no, pista, si, e2) => ({ haz: { p, ok, no, pista, si, e2 } });
