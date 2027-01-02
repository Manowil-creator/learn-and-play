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

// Una cuenta suelta, sin pregunta: la de un problema, por ejemplo. En las multiplicaciones, el número largo va arriba. Lo que se sabe de cabeza (tablas, sumas hasta 20) no va en columna
export function cuentaSuelta(a, op, b) {
  const n = x => +String(x).replace(/\u00a0/g, '').replace(',', '.'); if (op === '×' && n(a) < n(b)) [a, b] = [b, a];
  if (op === '×' ? n(a) <= 10 : op === '÷' ? n(a) <= n(b) * 10 : op === '+' ? n(a) + n(b) <= 20 : n(a) <= 20) return null;
  return cuentaDe({ guia: 'sumar100', prompt: `${a} ${op} ${b} = ?` });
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
// ---- Guiada (v4.83): dice cada cuenta pequeña, pide la llevada cuando toca y corrige en el momento ----
const sumandosDe = C => C.op === '+' ? [C.a, C.b] : C.p, hayCifra = (C, n, c) => c < Math.max(String(n).length, C.dec + 1);
// La cuenta pequeña de una celda de sumar o multiplicar: { l: lo que se suma o [cifra de abajo, cifra de arriba], ll: lo que venía, total, sube: columna de arriba donde se apunta la llevada, o null si ya no queda nada a la izquierda }
function chica(C, k) {
  const { f, c } = C.celdas[k]; let ll = 0;
  if (C.op === '+' || (C.p && f === 'r')) {
    const S = sumandosDe(C), col = x => S.filter(n => hayCifra(C, n, x)).map(n => cifras(n, x + 1)[x]), suma = x => col(x).reduce((t, n) => t + n, 0);
    for (let x = 0; x < c; x++) ll = Math.floor((suma(x) + ll) / 10);
    return { l: col(c), ll, total: suma(c) + ll, sube: col(c + 1).length ? c + 1 : null };
  }
  const A = cifras(C.a), m = C.m[f === 'p1' ? 1 : 0], i = f === 'p1' ? c - 1 : c; if (i < 0) return { cero: true, total: 0, sube: null };
  for (let x = 0; x < i; x++) ll = Math.floor((A[x] * m + ll) / 10);
  return { l: i < A.length ? [m, A[i]] : [], por: true, i, ll, total: (i < A.length ? m * A[i] : 0) + ll, sube: i + 1 < A.length ? i + 1 : null };
}
// En la resta guiada, coger una de al lado va en tres gestos, como en el cuaderno: tachar la cifra, escribir arriba las que quedan y llevar la cogida a la derecha.
// S.pr: { k: columna de la que se coge, fase: 'tacha' | 'queda' | 'lleva', t: las cifras de arriba según va }. Con ceros en medio se repite: 304 → la centena a las decenas y una decena a las unidades
function prestamo(C, S) {
  if (C.op !== '−' || S.v[S.i] !== null) return S.pr = null;
  const { c } = C.celdas[S.i], t = arriba(C, S.ab), b = cifras(C.b, C.ancho)[c]; if (t[c] >= b) return S.pr = null;
  if (!S.pr) { let k = c + 1; while (!t[k]) k++; S.pr = { k, fase: 'tacha', t }; }
  return S.pr;
}
// Hecho el gesto de ahora, al siguiente
function siguePrestamo(C, S) {
  const p = S.pr, { c } = C.celdas[S.i];
  if (p.fase === 'tacha') p.fase = 'queda'; else if (p.fase === 'queda') { p.t[p.k]--; p.fase = 'lleva'; }
  else { p.t[p.k - 1] += 10; if (--p.k === c) { S.pr = null; abre(C, S, c); } else p.fase = 'tacha'; }
}
const plural = (C, c) => sitio(C, c)[0].replace(/^l[ao]s /, ''), una = (C, c) => sitio(C, c)[1], sola = (C, c) => una(C, c).replace(/^una? /, ''), esEl = (C, c) => una(C, c).startsWith('un ');
function pasoPrestamo(C, S) {
  const { k, fase, t } = S.pr, { c } = C.celdas[S.i], b = cifras(C.b, C.ancho)[c], el = esEl(C, k);
  if (fase === 'queda') return { t: `${t[k] === 1 ? `Tenías ${una(C, k)} y la coges`.replace(/la coges$/, el ? 'lo coges' : 'la coges') : `Tenías ${t[k]} ${plural(C, k)} y coges ${el ? 'uno' : 'una'}`}. ¿${el ? 'Cuántos' : 'Cuántas'} quedan?` };
  if (fase === 'lleva') return { t: `${el ? 'Llévalo' : 'Llévala'} a la derecha: ${una(C, k)} son 10 ${plural(C, k - 1)}.`, lleva: true };
  if (t[k] === 10) return { t: `Ahora tienes 10 ${plural(C, k)}. Toca el 10 para coger ${una(C, k)}.`, tacha: true };
  return { t: `${may(plural(C, c))}: ${t[c]} − ${b}. No llega. Toca el ${t[k]} para coger ${una(C, k)}.`, tacha: true };
}
// Qué se hace ahora: { t: el texto, tacha: hay que tocar la cifra de al lado, lleva: hay que pasar la cogida a la derecha }
export function pasoGuiado(C, S) {
  if (prestamo(C, S)) return pasoPrestamo(C, S);
  const { f, c, j } = C.celdas[S.i];
  if (C.op === '÷') {
    const { p, x } = C.pasos[j]; if (f !== 'q') {
      const varias = C.pasos[j].r > 9, primera = c === C.pasos[j].col;
      return { t: varias && !primera ? `Sigue con la resta: ${p} − ${C.b * x}. Ahora, ${sitio(C, c - C.pasos[j].col)[0]}.` : `${C.b} × ${x} = ${C.b * x}. ${p} − ${C.b * x}: ¿cuánto sobra?${varias ? ' Empieza por las unidades.' : ''}` };
    }
    return { t: `${j ? `Bajas el ${cifras(C.a)[C.pasos[j].col]}. ` : ''}¿Cuántas veces cabe ${C.b} en ${p}?` };
  }
  const donde = may(sitio(C, c)[0].replace(/^l[ao]s /, ''));
  if (C.op === '−') {
    const t = arriba(C, S.ab)[c], b = cifras(C.b, C.ancho)[c];
    if (!hayCifra(C, C.b, c)) return { t: `${donde}: no se quita nada. Baja el ${t}.` };
    return { t: `${donde}: ${t} − ${b}` };
  }
  if (S.lc !== null) { const y = chica(C, S.i - 1); return { t: `Son ${y.total}. Has escrito el ${y.total % 10}. ¿Cuántas te llevas?` }; }
  const y = chica(C, S.i), fila = f === 'p0' ? 'Primera fila: ' : f === 'p1' ? 'Segunda fila: ' : y.por ? '' : C.p ? 'Suma las filas: ' : `${donde}: `;
  if (y.cero) return { t: 'Segunda fila: vas por las decenas. Empieza con un 0.' };
  if (!y.l.length) return { t: 'Falta la que te llevabas. Va delante de todo.' };
  if (!y.por && y.l.length === 1 && !y.ll) return { t: `${fila}baja el ${y.l[0]}` };
  return { t: `${fila}${y.l.join(y.por ? ' × ' : ' + ')}${y.ll ? ` y ${y.ll} que te llevabas` : ''}` };
}
const quedaNada = (C, S, k) => C.celdas.slice(k).every(x => x.ini && !x.x && (C.op !== '−' || (!hayCifra(C, C.b, x.c) && !arriba(C, S.ab)[x.c])));
export const acabada = (C, S) => S.lc === null && (S.v[C.celdas.length - 1] !== null || quedaNada(C, S, S.v[S.i] === null ? S.i : S.i + 1));
// Lo que va ahora: la cifra, la llevada o las que quedan al coger una; -1 si no es escribir, sino tachar o llevar
export const toca = (C, S) => prestamo(C, S) ? (S.pr.fase === 'queda' ? S.pr.t[S.pr.k] - 1 : -1) : S.lc !== null ? Math.floor(chica(C, S.i - 1).total / 10) : C.celdas[S.i].x;
// Escribe una cifra buena y pasa a lo siguiente. Devuelve si la cuenta ya está
export function avanza(C, S) {
  const d = toca(C, S); if (S.pr) { siguePrestamo(C, S); return false; } if (S.lc !== null) { escribe(C, S, d); return false; }
  const k = S.i;
  escribe(C, S, d);
  if (acabada(C, S)) return true;
  if (C.op === '+' || C.op === '×') { const y = chica(C, k); if (y.total > 9 && y.sube !== null && C.celdas[S.i].f === C.celdas[k].f) S.lc = y.sube; }
  return false;
}
// Por qué no es esa cifra
export const LLEVA_MAL = 'Mira cuántas decenas salen. Esas te llevas.';
export function falloGuiado(C, S, d) {
  if (S.lc !== null) return LLEVA_MAL;
  if (prestamo(C, S)) return `Mira ${sitio(C, S.pr.k)[0]}: ${S.pr.t[S.pr.k]} − 1.`;
  const v = [...S.v]; v[S.i] = d; const x = diagnostico(C, { ...S, v }); if (x && S.ab.includes(C.celdas[x.k].c) && /^Has restado al revés/.test(x.t)) { const { c } = C.celdas[x.k]; return `Mira ${sitio(C, c)[0]}: ${arriba(C, S.ab)[c]} − ${cifras(C.b, C.ancho)[c]}.`; } // ya ha cogido la decena
  return x ? x.t : '';
}
// La tabla que hace falta: la del divisor, siempre; la de la cifra que multiplica, cuando se ha equivocado
export function tablaDe(C, S, fallo) {
  if (C.op === '÷') return C.celdas[S.i].f === 'q' ? C.b : 0;
  return fallo && C.op === '×' && S.lc === null && !(C.p && C.celdas[S.i].f === 'r') ? (chica(C, S.i).l || [])[0] || 0 : 0;
}
// Las cifras con las que se trabaja: [columna de arriba, columna de abajo]
function miradas(C, S) {
  const c = C.celdas[S.i].c; if (C.op !== '×') return [c, c]; if (C.p && C.celdas[S.i].f === 'r') return [-1, -1];
  if (S.lc !== null) return [-1, -1]; const y = chica(C, S.i); return y.cero || !y.l.length ? [-1, -1] : [y.i, C.celdas[S.i].f === 'p1' ? 1 : 0];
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
export function columnaHtml(C, S, { cerrada = false, mira = -1, guiada = false } = {}) {
  const coma = c => C.dec && c === C.dec ? ' coma' : '', act = C.celdas[S.i], ojos = guiada && !cerrada && C.op !== '÷' ? miradas(C, S) : null, ojo = (c, f = 0) => !cerrada && C.op !== '÷' && (ojos ? ojos[f] : act.c) === c ? ' ojo' : '';
  const celda = k => { const x = C.celdas[k], v = S.v[k], nombre = C.op === '÷' ? (x.f === 'q' ? `Cociente, cifra ${x.j + 1}` : 'Lo que sobra') : `${x.f === 'p0' ? 'Primera fila' : x.f === 'p1' ? 'Segunda fila' : 'Resultado'}, ${sitio(C, x.c)[0]}`;
    return `<button class="cc cr${coma(x.c)}${!cerrada && S.lc === null && k === S.i ? ' aqui' : ''}${k === mira ? ' mira' : ''}" data-k="${k}"${cerrada || guiada ? ' disabled' : ''} aria-label="${nombre}: ${v ?? 'vacía'}">${v ?? ''}</button>`; };
  const nada = '<span class="cc"></span>', cols = [...Array(C.ancho)].map((_, k) => C.ancho - 1 - k), fila = (cls, op, f) => `<div class="cf ${cls}"><span class="cc op">${op}</span>${cols.map(f).join('')}</div>`;
  if (C.op === '÷') {
    const d = cifras(C.a), b = [...String(C.b)], n = C.pasos.length;
    const resto = j => { const ks = C.celdas.map((x, k) => k).filter(k => C.celdas[k].f === 'r' + j), { col } = C.pasos[j], baja = col > 0 && ks.every(k => S.v[k] !== null); return `<div class="cf">${cols.map(c => { const k = ks.find(i => C.celdas[i].c === c); return k !== undefined ? celda(k) : c === col - 1 && baja ? `<span class="cc baja">${d[c]}</span>` : nada; }).join('')}</div>`; };
    return `<div class="columna divide"><div><div class="cf">${cols.map((c, i) => `<span class="cc${i < C.k ? ' coge' : ''}">${d[c]}</span>`).join('')}</div>${C.pasos.map((_, j) => resto(j)).join('')}</div><div><div class="cf caja-d">${b.map(x => `<span class="cc">${x}</span>`).join('')}</div><div class="cf">${C.pasos.map((_, j) => celda(C.celdas.findIndex(x => x.f === 'q' && x.j === j))).join('')}</div></div></div>`;
  }
  const num = (n, f) => { const t = cifras(n, C.dec + 1); return c => c < t.length ? `<span class="cc${coma(c)}${ojo(c, f)}">${t[c]}</span>` : `<span class="cc${ojo(c, f)}"></span>`; };
  const A = cifras(C.a, C.dec + 1);
  // Lo cogido se escribe como un 1 pequeño delante de la cifra: 3 y una decena, 13. Solo se tacha la cifra que ha cambiado
  const pr = guiada && !cerrada ? S.pr : null, T = C.op === '−' ? (pr ? pr.t : arriba(C, S.ab)) : [], cambia = c => c < A.length && T[c] % 10 !== A[c], con = c => `${T[c] > 9 ? '<i class="uno">1</i>' : ''}`;
  const encima = c => { const aqui = pr && pr.k === c ? pr.fase : ''; if (aqui === 'queda') return '<button class="cc ll aqui" disabled aria-label="Las que quedan"></button>';
    return `<span class="cc${pr && pr.fase === 'lleva' && pr.k - 1 === c && cambia(c) ? ' destino' : ''}">${cambia(c) ? con(c) + T[c] % 10 : ''}${aqui === 'lleva' ? `<button class="diez" aria-label="Llevar ${una(C, c)} a la derecha">1</button>` : ''}</span>`; };
  const deArriba = c => { if (c >= A.length) return `<span class="cc${ojo(c)}"></span>`; const k = pr && pr.k === c, dentro = (cambia(c) ? '' : con(c)) + A[c];
    return k && pr.fase === 'tacha' ? `<button class="cc${coma(c)} tocar" data-tacha aria-label="Tachar el ${T[c]} y coger ${una(C, c)}">${dentro}</button>` : `<span class="cc${coma(c)}${ojo(c)}${cambia(c) || k ? ' tacha' : ''}${pr && pr.fase === 'lleva' && pr.k - 1 === c && !cambia(c) ? ' destino' : ''}">${dentro}</span>`; };
  const van = columnasLleva(C, S);
  const lleva = C.op === '−' ? fila('ayuda', '', encima)
    : fila('ayuda', '', c => van.includes(c) && (!guiada || S.lc === c || S.ll[c]) ? (cerrada ? `<span class="cc">${S.ll[c] ?? ''}</span>` : `<button class="cc ll${S.lc === c ? ' aqui' : ''}" data-ll="${c}"${guiada ? ' disabled' : ''} aria-label="Me llevo, en ${sitio(C, c)[0]}: ${S.ll[c] ?? 'nada'}">${S.ll[c] ?? ''}</button>`) : nada);
  const pon = f => c => { const k = C.celdas.findIndex(x => x.f === f && x.c === c); return k < 0 ? nada : celda(k); };
  return `<div class="columna${guiada ? ' va-sola' : ''}">${lleva}${fila('', '', C.op === '−' ? deArriba : num(C.a, 0))}${fila('raya', C.op, num(C.b, 1))}${C.p ? fila('', '', pon('p0')) + fila('raya', '+', pon('p1')) : ''}${fila('', '', pon('r'))}</div>`;
}
export const tecladoHtml = (C, guiada = false) => `<div class="teclado de-columna${guiada ? ' guiada' : ''}"><p id="paso" class="paso-c" aria-live="polite"></p><div>${[...'12345'].map(t => `<button data-d="${t}">${t}</button>`).join('')}${guiada ? '' : '<button data-d="x" aria-label="Borrar">⌫</button>'}${[...'67890'].map(t => `<button data-d="${t}">${t}</button>`).join('')}</div>${guiada ? '' : `<p class="pie-c">${C.op === '−' ? '<button id="abre" class="ghost"></button>' : ''}<button id="ok">Comprobar</button></p>`}</div>`;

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

export const tablaHtml = (n, hasta = 9) => `<p class="tabla-c" aria-label="Tabla del ${n}"><b>Tabla del ${n}</b>${[...Array(hasta)].map((_, i) => `<span><small>×${i + 1}</small>${n * (i + 1)}</span>`).join('')}</p>`;
// La cuenta guiada: una cifra cada vez, y cada una se corrige al escribirla. A la tercera que no sale, se pone y se sigue
// falla(texto, v): un fallo; acaba(bien, v): terminada, y si ha salido sin que hubiera que poner ninguna
export const INTENTOS = 3;
export function columnaGuiada(el, caja, C, S, { falla, acaba, sale = () => {} }) {
  const $ = s => el.querySelector(s), pie = $('.de-columna'); let mal = 0, puestas = 0, fin = false, volando = false;
  function pinta() {
    const p = pasoGuiado(C, S), t = tablaDe(C, S, mal > 0), foco = caja.contains(document.activeElement);
    caja.innerHTML = columnaHtml(C, S, { guiada: true, mira: mal && S.lc === null ? S.i : -1 });
    $('#paso').textContent = p.t; pie.querySelector('.tabla-c')?.remove(); if (t) $('#paso').insertAdjacentHTML('afterend', tablaHtml(t));
    el.querySelectorAll('.de-columna [data-d]').forEach(b => { b.disabled = !!(p.tacha || p.lleva); }); // ahora no toca escribir
    const x = caja.querySelector('[data-tacha]'), d = caja.querySelector('.diez');
    if (x) x.onclick = () => { avanza(C, S); sale(); pinta(); }; if (d) llevaDiez(d);
    if (foco) (x || d)?.focus({ preventScroll: true });
  }
  // La cogida se arrastra a la columna de la derecha; con un toque va sola
  function llevaDiez(d) {
    const meta = caja.querySelector('.destino'), va = () => { const a = d.getBoundingClientRect(), b = meta.getBoundingClientRect(); return [b.left + b.width * .25 - a.left - a.width / 2, b.top + b.height / 2 - a.top - a.height / 2]; };
    let de = null, x = 0, y = 0; const pon = (i, j) => { x = i; y = j; d.style.transform = i || j ? `translate(${i}px,${j}px)` : ''; };
    const llega = () => { if (volando) return; volando = true; const [i, j] = va(), t = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 380; d.classList.add('va'); pon(x + i, y + j); setTimeout(() => { volando = false; if (!caja.isConnected || !d.isConnected) return; avanza(C, S); sale(); pinta(); }, t); };
    d.onpointerdown = e => { if (volando) return; de = [e.clientX, e.clientY]; try { d.setPointerCapture(e.pointerId); } catch {} };
    d.onpointermove = e => { if (de && !volando) { pon(e.clientX - de[0], e.clientY - de[1]); meta.classList.toggle('cerca', Math.hypot(...va()) < 46); } };
    d.onpointerup = () => { if (!de) return; const corto = Math.hypot(x, y) < 8, cerca = Math.hypot(...va()) < 46; de = null; if (corto || cerca) llega(); else pon(0, 0); };
    d.onpointercancel = () => { de = null; if (!volando) pon(0, 0); };
    d.onclick = llega; meta.onclick = llega;
  }
  const sigue = (suya = true) => { mal = 0; if (suya) sale(); if (!avanza(C, S)) return pinta(); fin = true; document.removeEventListener('keydown', tecla); el.querySelectorAll('.de-columna button').forEach(b => { b.disabled = true; }); pie.querySelector('.tabla-c')?.remove(); $('#paso').textContent = ''; acaba(!puestas, S); };
  const teclea = d => {
    if (fin || toca(C, S) < 0) return; if (d === toca(C, S)) return sigue();
    const t = falloGuiado(C, S, d); mal++;
    if (mal >= INTENTOS) { puestas++; falla(`Ahí va un ${toca(C, S)}.`, S, false); return sigue(false); }
    pinta(); falla(t, S);
  };
  function tecla(e) {
    if (!caja.isConnected) return document.removeEventListener('keydown', tecla);
    if (!e.ctrlKey && !e.metaKey && !e.altKey && /^\d$/.test(e.key) && !document.querySelector('.ex-capa')) teclea(+e.key);
  }
  el.querySelectorAll('[data-d]').forEach(b => { b.onclick = () => teclea(+b.dataset.d); });
  document.addEventListener('keydown', tecla); pinta();
}
