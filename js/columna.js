// Cuentas en columna (v4.17): sumar, restar, multiplicar y dividir cifra a cifra, y decir en qué paso está el fallo.
// Arriba, la lógica, sin pantalla (se prueba con node); abajo, la cuadrícula y su teclado.
// Las restas se hacen como en los cuentos: se abre una decena (o una centena…) y se tacha la cifra. Las divisiones, solo con el resto escrito.

const decimales = s => (s.split('.')[1] || '').length;

// Los temas que se hacen en columna. Los de cálculo mental y las tablas no están: ahí se trata de hacerlo de cabeza
const TEMAS = new Set(['sumar100', 'restar100', 'hasta999', 'llevar999', 'sumar999', 'restar999', 'sumar4', 'multiplicar', 'multiplicar2', 'dividir2', 'dividir3', 'decSuma']);
const CUENTA = /^([\d\u00a0,]+) ([+−×÷]) ([\d\u00a0,]+) = \?$/;
export const VECES = .6; // de cada diez cuentas de esos temas, seis en columna; el resto, como antes

const SITIOS = [['las centésimas', 'una centésima'], ['las décimas', 'una décima'], ['las unidades', 'una unidad'], ['las decenas', 'una decena'], ['las centenas', 'una centena'], ['los millares', 'un millar'], ['las decenas de millar', 'una decena de millar'], ['las centenas de millar', 'una centena de millar']];
const cifras = (n, largo = 0) => [...String(n).padStart(largo, '0')].map(Number).reverse(); // la primera, las unidades

// La cuenta de una pregunta lista para la cuadrícula, o null si no va en columna.
// celdas: en el orden en que se rellenan; cada una { f: fila, c: columna desde la derecha, x: lo que va, ini: puede quedar vacía si es un 0 delante, res: es del resultado }
export function cuentaDe(q) {
  const t = q && TEMAS.has(q.guia) && !q.guiada && !q.extra && String(q.prompt).match(CUENTA); if (!t) return null;
  const [A, B] = [t[1], t[3]].map(s => s.replace(/\u00a0/g, '').replace(',', '.')), op = t[2], dec = Math.max(decimales(A), decimales(B));
  if (dec && op !== '+' && op !== '−') return null;
  const a = Math.round(A * 10 ** dec), b = Math.round(B * 10 ** dec), C = { op, a, b, dec, celdas: [], filas: [] };
  const fila = (f, n, largo, res, ini) => cifras(n, largo).forEach((x, c) => C.celdas.push({ f, c, x, res, ini: ini && c >= Math.max(String(n).length, dec + 1) }));
  if (op === '÷') return divide(C);
  const n = Math.max(String(a).length, String(b).length, dec + 1); C.n = n;
  if (op === '+') { C.ancho = n + 1; C.filas = [a, b]; fila('r', a + b, n + 1, true, true); }
  else if (op === '−') { if (a < b) return null; C.ancho = n; C.filas = [a, b]; fila('r', a - b, n, true, true); }
  else {
    const m = cifras(b); if (m.length > 2 || !m.every(Boolean) || b < 2) return null; // por 20 o por 10 no hace falta la columna
    C.m = m; C.ancho = String(a).length + m.length; C.filas = [a, b]; C.n = String(a).length;
    if (m.length === 1) fila('r', a * b, C.ancho, true, true);
    else { C.p = [a * m[0], a * m[1] * 10]; fila('p0', C.p[0]); fila('p1', C.p[1]); fila('r', a * b, C.ancho, true, true); }
  }
  return C;
}
function divide(C) {
  const { a, b } = C, d = String(a); if (!b || a % b || a < b) return null;
  let k = String(b).length; if (+d.slice(0, k) < b) k++;
  C.pasos = []; C.ancho = d.length; C.k = k;
  for (let i = k - 1, p = +d.slice(0, k); i < d.length; i++) {
    const x = Math.floor(p / b), r = p - x * b, j = C.pasos.length, col = d.length - 1 - i;
    C.pasos.push({ p, x, r, col });
    C.celdas.push({ f: 'q', c: j, x, res: true, j }); cifras(r).forEach((y, h) => C.celdas.push({ f: 'r' + j, c: col + h, x: y, j }));
    p = r * 10 + +d[i + 1];
  }
  return C;
}

// ---- Por dónde va: { v: lo escrito en cada celda, i: la celda elegida, ll: lo que se lleva, por columna, ab: columnas en las que ha abierto una de al lado, lc: columna de llevadas elegida } ----
export const estadoNuevo = C => ({ v: C.celdas.map(() => null), i: 0, ll: {}, ab: [], lc: null });
// Las cifras de arriba en una resta, después de abrir: 304 abriendo en las unidades es 2, 9, 14
export function arriba(C, ab) {
  const t = cifras(C.a, C.ancho);
  for (const c of [...ab].sort((x, y) => x - y)) { let k = c + 1; while (k < t.length && !t[k]) k++; if (k >= t.length) continue; t[k]--; while (--k > c) t[k] = 9; t[c] += 10; }
  return t;
}
export const puedeAbrir = (C, ab, c) => ab.includes(c) || arriba(C, ab).slice(c + 1).some(x => x > 0);
export function abre(C, S, c = C.celdas[S.i].c) { if (C.op !== '−' || !puedeAbrir(C, S.ab, c)) return; S.ab = S.ab.includes(c) ? S.ab.filter(x => x !== c) : [...S.ab, c]; }
const bien = (C, S, k) => (S.v[k] ?? 0) === C.celdas[k].x && (S.v[k] !== null || C.celdas[k].ini);
// Dónde se puede apuntar lo que se lleva ahora mismo
const fase = (C, S) => C.op === '×' && !(C.p && C.celdas[S.i].f === 'r') ? 'por' : 'mas';
export const columnasLleva = (C, S) => C.op === '+' || C.op === '×' ? [...Array((fase(C, S) === 'por' ? C.n : C.ancho) - 1)].map((_, k) => k + 1) : [];
export function lleva(C, S, c) { if (fase(C, S) === 'mas') { if (S.ll[c]) delete S.ll[c]; else S.ll[c] = 1; S.lc = null; } else S.lc = S.lc === c ? null : c; }
export function elige(C, S, i) { if (C.celdas[S.i].f !== C.celdas[i].f) S.ll = {}; S.i = i; S.lc = null; }
export function escribe(C, S, d) {
  if (S.lc !== null) { S.ll[S.lc] = d; if (!d) delete S.ll[S.lc]; S.lc = null; return; }
  S.v[S.i] = d; if (S.i < C.celdas.length - 1) elige(C, S, S.i + 1);
}
export function borra(C, S) {
  if (S.lc !== null) { delete S.ll[S.lc]; S.lc = null; return; }
  if (S.v[S.i] === null && S.i) elige(C, S, S.i - 1);
  S.v[S.i] = null;
}
// Se puede comprobar cuando el resultado no tiene huecos: lo de en medio (filas y restos) ayuda, pero no se exige
export function lista(C, S) {
  const r = C.celdas.map((x, k) => ({ ...x, v: S.v[k] })).filter(x => x.res), ult = r.findLastIndex(x => x.v !== null);
  return C.op === '÷' ? r.every(x => x.v !== null) : ult >= 0 && r.slice(0, ult + 1).every(x => x.v !== null);
}
export const acertada = (C, S) => C.celdas.every((x, k) => !x.res || bien(C, S, k));

// ---- Qué ha pasado ----
const sitio = (C, c) => SITIOS[c - C.dec + 2], may = s => s[0].toUpperCase() + s.slice(1);
const ultimas = n => n === 1 ? 'la que te llevabas' : `las ${n} que te llevabas`;
function deSuma(C, sumandos, c, g) {
  const s = k => sumandos.reduce((t, n) => t + (cifras(n, C.ancho)[k] || 0), 0); let ll = 0;
  for (let k = 0; k < c; k++) ll = Math.floor((s(k) + ll) / 10);
  const x = (s(c) + ll) % 10, col = sitio(C, c)[0];
  if (ll && !s(c)) return `Te falta escribir ${ultimas(ll)}. Va delante, en ${col}.`;
  if (ll && g === (x + 9) % 10) return `Te has olvidado de la llevada. En ${col} hay que sumar también ${ultimas(ll)}.`;
  if (!ll && g === (x + 1) % 10) return `En ${col} has sumado una de más: ahí no te llevabas nada.`;
  return `Mira ${col}: ${sumandos.map(n => cifras(n, C.ancho)[c]).join(' + ')}${ll ? `, y ${ll} que te llevabas` : ''}.`;
}
function deResta(C, c, g) {
  const A = cifras(C.a, C.ancho), B = cifras(C.b, C.ancho), ab = [];
  for (let k = 0; k < C.ancho; k++) if (arriba(C, ab)[k] < B[k]) ab.push(k);
  const t = arriba(C, ab)[c], antes = arriba(C, ab.filter(k => k < c))[c], [col, una] = sitio(C, c), alLado = sitio(C, c + 1)?.[1];
  if (ab.includes(c) && (g === B[c] - antes || g === B[c] - A[c])) return `Has restado al revés. En ${col}, ${antes} no llega para quitar ${B[c]}: abre ${alLado}.`;
  if (antes !== A[c] && g === (C.celdas[c].x + 1) % 10) return `Abriste ${una} y te has olvidado de quitarla. En ${col} ahora queda una menos.`.replace(/una menos\.$/, una.startsWith('un ') ? 'uno menos.' : 'una menos.');
  return `Mira ${col}: ${t} − ${B[c]}.`;
}
function deFila(C, m, c, g, decenas) {
  if (decenas && !c) return 'Ahora multiplicas por decenas: esta fila empieza con un 0.';
  const A = cifras(C.a), k = decenas ? c - 1 : c; let ll = 0; for (let i = 0; i < k; i++) ll = Math.floor((A[i] * m + ll) / 10);
  if (k >= A.length) return `Te falta escribir ${ultimas(ll)}, delante de todo.`;
  if (ll && g === A[k] * m % 10) return `Te has olvidado de la llevada. Después de multiplicar, suma ${ultimas(ll)}.`;
  return `Mira esta cifra: ${m} × ${A[k]}${ll ? `, y suma ${ll} que te llevabas` : ''}.`;
}
// La primera celda mal y su porqué: { k, t }. Si solo se ha parado antes de acabar: { k, t, falta: true }, que no cuenta como fallo
export function diagnostico(C, S) {
  const llena = C.celdas.map((_, k) => S.v[k] !== null), k = C.celdas.findIndex((x, i) => (llena[i] || x.res) && !bien(C, S, i));
  if (k < 0) return null;
  const { f, c, j } = C.celdas[k], g = S.v[k], hay = (l, x) => l.some(n => cifras(n, C.ancho)[x]), falta = (i, x) => ({ k: i, falta: true, t: `Vas bien. Te faltan ${sitio(C, x)[0]}.` });
  if (C.op === '÷') {
    const { p, x, r } = C.pasos[j];
    if (f !== 'q') return { k, t: `Mira lo que sobra: ${p} − ${x * C.b}.` };
    return { k, t: g > x ? `${C.b} × ${g} = ${C.b * g}, y se pasa de ${p}. Prueba con menos.` : `Prueba con más: aún queda sitio para otro ${C.b}.` };
  }
  if (C.op === '−') return g === null ? falta(k, c) : { k, t: deResta(C, c, g) };
  if (C.op === '+') return g === null && hay([C.a, C.b], c) ? falta(k, c) : { k, t: deSuma(C, [C.a, C.b], c, g) };
  if (f === 'r' && C.p) {
    const vacia = C.celdas.findIndex((x, i) => x.f !== 'r' && !llena[i]);
    return vacia >= 0 ? { k: vacia, t: 'Escribe antes las dos filas y después súmalas.' } : g === null && hay(C.p, c) ? falta(k, c) : { k, t: deSuma(C, C.p, c, g) };
  }
  return g === null && c < C.n ? falta(k, c) : { k, t: deFila(C, C.m[f === 'p1' ? 1 : 0], c, g, f === 'p1') };
}
// Tras la pista se queda lo que estaba bien y se sigue desde el fallo. Al abrir de más o de menos, se vuelve a empezar a abrir desde ahí
export function corrige(C, S, k) { for (let i = k; i < S.v.length; i++) S.v[i] = null; if (C.op === '−') S.ab = S.ab.filter(c => c < C.celdas[k].c); S.ll = {}; elige(C, S, k); }
// La cuenta acabada, con sus tachados y sus llevadas
export function resuelta(C) {
  const S = estadoNuevo(C); S.v = C.celdas.map(x => x.ini ? null : x.x); S.i = C.celdas.length - 1;
  if (C.op === '−') { const B = cifras(C.b, C.ancho); for (let k = 0; k < C.ancho; k++) if (arriba(C, S.ab)[k] < B[k]) S.ab.push(k); }
  if (C.op === '+' || C.op === '×') { const l = C.op === '+' ? [C.a, C.b] : C.p; let ll = 0; for (const c of columnasLleva(C, S)) { ll = Math.floor(((l ? l.reduce((t, n) => t + (cifras(n, C.ancho)[c - 1] || 0), 0) : cifras(C.a)[c - 1] * C.m[0]) + ll) / 10); if (ll) S.ll[c] = ll; } }
  return S;
}
export const LLEVADAS = C => C.op === '+' ? 'Toca un hueco de arriba para apuntar la que te llevas.' : 'Toca un hueco de arriba para apuntar las que te llevas.';

// ---------- Pantalla ----------
const queToca = (C, S) => {
  const { f, c, j } = C.celdas[S.i];
  if (S.lc !== null) return '¿Cuántas te llevas?';
  if (C.op === '÷') return f === 'q' ? `¿Cuántas veces cabe ${C.b} en ${C.pasos[j].p}?` : '¿Cuánto sobra?';
  if (f === 'p0') return `Primera fila: por ${C.m[0]}`; if (f === 'p1') return `Segunda fila: por ${C.m[1]} decenas`.replace(/por 1 decenas/, 'por 1 decena');
  return (C.p ? 'Suma las filas: ' : '') + (C.p ? sitio(C, c)[0] : may(sitio(C, c)[0].replace(/^l[ao]s /, '')));
};
// cerrada: ya respondida, sin botones; mira: la celda del fallo
export function columnaHtml(C, S, { cerrada = false, mira = -1 } = {}) {
  const coma = c => C.dec && c === C.dec ? ' coma' : '', act = C.celdas[S.i], ojo = c => !cerrada && C.op !== '÷' && act.c === c ? ' ojo' : '';
  const celda = k => { const x = C.celdas[k], v = S.v[k], nombre = C.op === '÷' ? (x.f === 'q' ? `Cociente, cifra ${x.j + 1}` : 'Lo que sobra') : `${x.f === 'p0' ? 'Primera fila' : x.f === 'p1' ? 'Segunda fila' : 'Resultado'}, ${sitio(C, x.c)[0]}`;
    return `<button class="cc cr${coma(x.c)}${!cerrada && S.lc === null && k === S.i ? ' aqui' : ''}${k === mira ? ' mira' : ''}" data-k="${k}"${cerrada ? ' disabled' : ''} aria-label="${nombre}: ${v ?? 'vacía'}">${v ?? ''}</button>`; };
  const nada = '<span class="cc"></span>', cols = [...Array(C.ancho)].map((_, k) => C.ancho - 1 - k), fila = (cls, op, f) => `<div class="cf ${cls}"><span class="cc op">${op}</span>${cols.map(f).join('')}</div>`;
  if (C.op === '÷') {
    const d = cifras(C.a), b = [...String(C.b)], n = C.pasos.length;
    const resto = j => { const ks = C.celdas.map((x, k) => k).filter(k => C.celdas[k].f === 'r' + j), { col } = C.pasos[j], baja = col > 0 && ks.every(k => S.v[k] !== null); return `<div class="cf">${cols.map(c => { const k = ks.find(i => C.celdas[i].c === c); return k !== undefined ? celda(k) : c === col - 1 && baja ? `<span class="cc baja">${d[c]}</span>` : nada; }).join('')}</div>`; };
    return `<div class="columna divide"><div><div class="cf">${cols.map((c, i) => `<span class="cc${i < C.k ? ' coge' : ''}">${d[c]}</span>`).join('')}</div>${C.pasos.map((_, j) => resto(j)).join('')}</div><div><div class="cf caja-d">${b.map(x => `<span class="cc">${x}</span>`).join('')}</div><div class="cf">${C.pasos.map((_, j) => celda(C.celdas.findIndex(x => x.f === 'q' && x.j === j))).join('')}</div></div></div>`;
  }
  const num = n => { const t = cifras(n, C.dec + 1); return c => c < t.length ? `<span class="cc${coma(c)}${ojo(c)}">${t[c]}</span>` : `<span class="cc${ojo(c)}"></span>`; };
  const T = C.op === '−' ? arriba(C, S.ab) : [], A = cifras(C.a, C.dec + 1), van = columnasLleva(C, S);
  const lleva = C.op === '−' ? (S.ab.length ? fila('ayuda', '', c => `<span class="cc">${c < A.length && T[c] !== A[c] ? T[c] : ''}</span>`) : fila('ayuda', '', () => nada))
    : fila('ayuda', '', c => van.includes(c) ? (cerrada ? `<span class="cc">${S.ll[c] ?? ''}</span>` : `<button class="cc ll${S.lc === c ? ' aqui' : ''}" data-ll="${c}" aria-label="Me llevo, en ${sitio(C, c)[0]}: ${S.ll[c] ?? 'nada'}">${S.ll[c] ?? ''}</button>`) : nada);
  const pon = f => c => { const k = C.celdas.findIndex(x => x.f === f && x.c === c); return k < 0 ? nada : celda(k); };
  return `<div class="columna">${lleva}${fila('', '', C.op === '−' ? c => c < A.length ? `<span class="cc${coma(c)}${ojo(c)}${T[c] !== A[c] ? ' tacha' : ''}">${A[c]}</span>` : `<span class="cc${ojo(c)}"></span>` : num(C.a))}${fila('raya', C.op, num(C.b))}${C.p ? fila('', '', pon('p0')) + fila('raya', '+', pon('p1')) : ''}${fila('', '', pon('r'))}</div>`;
}
export const tecladoHtml = C => `<div class="teclado de-columna"><p id="paso" class="paso-c" aria-live="polite"></p><div>${[...'12345'].map(t => `<button data-d="${t}">${t}</button>`).join('')}<button data-d="x" aria-label="Borrar">⌫</button>${[...'67890'].map(t => `<button data-d="${t}">${t}</button>`).join('')}</div><p class="pie-c">${C.op === '−' ? '<button id="abre" class="ghost"></button>' : ''}<button id="ok">Comprobar</button></p></div>`;

// caja: donde va la cuadrícula; el: la pantalla, con el teclado. comprueba(S) devuelve la celda desde la que se sigue, 'sigue' si solo faltaba acabar, o -1 si ya está respondida
export function columnaActiva(el, caja, C, S, comprueba) {
  const $ = s => el.querySelector(s), ok = $('#ok'), bAbre = $('#abre'); let mira = -1, fin = false;
  function pinta() {
    const foco = caja.contains(document.activeElement);
    caja.innerHTML = columnaHtml(C, S, { mira });
    if (foco) caja.querySelector('.aqui')?.focus({ preventScroll: true });
    $('#paso').textContent = queToca(C, S); ok.disabled = !lista(C, S);
    if (bAbre) { const c = C.celdas[S.i].c, s = sitio(C, c + 1); bAbre.disabled = !puedeAbrir(C, S.ab, c); bAbre.textContent = S.ab.includes(c) ? 'Deshacer' : `Abrir ${s && c < C.ancho - 1 ? s[1] : 'otra'}`; }
    caja.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => { elige(C, S, +b.dataset.k); pinta(); }; });
    caja.querySelectorAll('[data-ll]').forEach(b => { b.onclick = () => { lleva(C, S, +b.dataset.ll); pinta(); }; });
  }
  const teclea = d => { if (fin) return; if (d === 'x') borra(C, S); else { if (S.i === mira) mira = -1; escribe(C, S, +d); } pinta(); };
  const acaba = () => {
    if (fin || ok.disabled) return;
    const r = comprueba(S);
    if (r === -1) { fin = true; document.removeEventListener('keydown', tecla); el.querySelectorAll('.de-columna button').forEach(b => { b.disabled = true; }); return; }
    mira = r; pinta();
  };
  function tecla(e) { // con teclado de verdad
    if (!caja.isConnected) return document.removeEventListener('keydown', tecla);
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.ex-capa')) return;
    if (/^\d$/.test(e.key)) teclea(e.key); else if (e.key === 'Backspace') { e.preventDefault(); teclea('x'); } else if (e.key === 'Enter' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); acaba(); }
  }
  el.querySelectorAll('[data-d]').forEach(b => { b.onclick = () => teclea(b.dataset.d); });
  if (bAbre) bAbre.onclick = () => { abre(C, S); pinta(); };
  ok.onclick = acaba; document.addEventListener('keydown', tecla); pinta();
  return { mira: k => { mira = k; pinta(); } };
}
