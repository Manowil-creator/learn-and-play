// Retos dentro de los juegos, solo en el nivel experto (experto.js): preguntas cortas del temario del niño que forman parte de la partida
// (la burbuja con la respuesta, el carril correcto, el lado de la portería…). Fallar nunca quita vidas ni corta el juego:
// se enseña la solución y se sigue. Lo fallado vuelve a salir en las lecciones y cuenta para el informe de la familia.
import { load, save, cursoActual, recordAnswer } from './progress.js';
import { sinDar } from './aplaza.js';
import { learnState, startLevel, preguntaNueva, huella, anotaVistas, anotaRepaso, entrada, paraDecir } from './subjects.js';
import { cursoPalabra, rellena } from './temario/ingles.js';
import { rnd, pick, shuffle, es } from './temario/util.js';
import { artPath } from './art.js';
import { speak } from './speech.js';
import { nivelVoz, JUSTO } from './voz.js';
import { isMuted } from './audio.js';

const MATERIAS = ['maths', 'ingles', 'lengua', 'natura', 'sociales'];
export const nivelDe = (materia, p = load()) => learnState(p).lvl[materia] || startLevel(materia, cursoActual());

// ---- Preguntas que se leen de un vistazo ----
const PROMPT = 36, OPCION = 9;
export const esCorta = q => !q.fig && !q.lee && !q.oir && !/[<>]|lleva tilde/.test(q.prompt) && q.prompt.length <= PROMPT && q.options.length === 4 && q.options.every(o => String(o).length <= OPCION);
// n opciones (con la correcta). rapido: en los juegos con prisa se practica lo del curso anterior, para responder sin pararse a calcular
export function preguntaCorta(materia, nivel, { n = 3, rapido = false, vistas = [] } = {}) {
  let l = rapido && materia === 'maths' ? Math.max(1, nivel - 2) : nivel, q = null; const no = sinDar(learnState(load()), materia);
  for (let i = 0; i < 200; i++) {
    if (i && i % 40 === 0 && l > 1) l--; // hay niveles casi sin preguntas cortas (lecturas, problemas): se baja uno
    const c = preguntaNueva(materia, l, materia !== 'maths' || i < 160 ? vistas : [], '', true, no);
    if (esCorta(c)) { q = c; break; }
  }
  if (!q) return materia === 'maths' ? null : preguntaCorta('maths', nivel, { n, rapido, vistas });
  const ok = String(q.correct), ops = shuffle([ok, ...shuffle(q.options.map(String).filter(o => o !== ok)).slice(0, n - 1)]);
  return { materia, q, prompt: q.prompt, solucion: solucion(q.prompt, ok), decir: paraDecir(q), idioma: q.idioma || 'es-ES', ...(q.alFinal ? { callada: true } : {}), ops: ops.map(t => ({ t, ok: t === ok })) };
}
// La frase ya resuelta, para enseñarla al acertar o fallar: «6 × 7 = 42», «She has got a cat»
export function solucion(prompt, ok) {
  if (/= \?/.test(prompt)) return prompt.replace('?', ok);
  if (/_/.test(prompt)) return rellena(prompt, ok).replace(/^¿Qué falta en (.*)\?( \(.*\))?$/, '$1');
  return `${prompt.replace(/…$/, '').replace(/:$/, '')} ${ok}`;
}

// ---- Palabras de inglés con dibujo ----
const TEMAS = ['animals', 'food', 'farm', 'sea', 'transport', 'house', 'clothes', 'nature', 'sports', 'school', 'body', 'music'];
let bolsa = null, lista = [];
// Sin palabras repetidas ni dos con el mismo dibujo
export const unicas = l => { const v = new Set(); return l.filter(w => w.art && !v.has(w.en) && !v.has(w.art) && v.add(w.en) && v.add(w.art)); };
// Se piden una vez; mientras llegan (o sin conexión ni caché) los juegos usan las demás materias
export function cargarPalabras() {
  if (!bolsa) bolsa = Promise.all(TEMAS.map(t => fetch(`data/${t}.json`).then(r => r.json()).then(d => d.words).catch(() => [])))
    .then(l => { const r = unicas(l.flat()); if (!r.length) bolsa = null; lista = r; return r; });
  return bolsa;
}
export const palabrasDe = (todas, curso, filtro = () => true) => { const l = todas.filter(w => cursoPalabra(w.en) <= curso && filtro(w)); return l.length >= 12 ? l : todas.filter(filtro); };
export const huellaDe = r => huella(r.q);
export function preguntaPalabra(todas, curso, { n = 3, evitar = [] } = {}) {
  const l = palabrasDe(todas, curso), libres = l.filter(w => !evitar.includes(w.en)), w = pick(libres.length ? libres : l);
  const otras = shuffle(l.filter(x => x.en !== w.en && x.es !== w.es && x.art !== w.art)).slice(0, n - 1), todasOps = shuffle([w, ...otras]);
  const base = { materia: 'ingles', palabra: w.en, solucion: `${w.en} = ${w.es}`, decir: w.en, idioma: 'en-GB' };
  // De la palabra al dibujo; desde 3.º, a veces del dibujo a la palabra escrita (sin decirla antes: sería dar la respuesta)
  if (curso >= 3 && todasOps.every(x => x.en.length <= OPCION) && Math.random() < .5) return { ...base, prompt: w.es, art: w.art, callada: true, ops: todasOps.map(x => ({ t: x.en, ok: x === w })) };
  return { ...base, prompt: w.en, ops: todasOps.map(x => ({ art: x.art, ok: x === w })) };
}

// ---- Reglas para cortar fruta: «corta los múltiplos de 3» ----
const primo = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const numeros = (texto, ok, lo, hi, porque) => ({ materia: 'maths', texto, si: () => { let n; do n = rnd(lo, hi); while (!ok(n)); return es(n); }, no: () => { let n; do n = rnd(lo, hi); while (ok(n)); return es(n); }, porque });
const cuentas = (texto, bien, mal, porque) => ({ materia: 'maths', texto, si: () => pick(bien), no: () => pick(mal), porque });
export function reglaMates(nivel) {
  const c = Math.ceil(nivel / 2);
  if (c === 1) { const k = rnd(4, 9) + (nivel > 1 ? 5 : 0); return pick([() => numeros(`los mayores que ${k}`, n => n > k, 1, k * 2, `más de ${k}`), () => numeros(`los menores que ${k}`, n => n < k, 1, k * 2, `menos de ${k}`)])(); }
  if (c === 2) { const k = rnd(3, 7) * 10; return pick([() => numeros('los números pares', n => n % 2 === 0, 1, 40, 'acaba en 0, 2, 4, 6 u 8'), () => numeros('los números impares', n => n % 2 === 1, 1, 40, 'acaba en 1, 3, 5, 7 o 9'), () => numeros(`los mayores que ${k}`, n => n > k, 10, 99, `más de ${k}`)])(); }
  if (c === 3) { const k = pick([2, 3, 4, 5]); return numeros(`la tabla del ${k}`, n => n % k === 0, k, k * 10, `${k}, ${2 * k}, ${3 * k}…`); }
  if (c === 4) { const k = pick([6, 7, 8, 9]); return numeros(`los múltiplos de ${k}`, n => n % k === 0, k, k * 10, `${k}, ${2 * k}, ${3 * k}…`); }
  if (c === 5) return pick([
    () => cuentas('lo que vale la mitad', ['1/2', '2/4', '3/6', '4/8', '5/10', '0,5'], ['1/3', '3/4', '2/5', '0,2', '1/4', '5/6'], 'vale 1/2'),
    () => { const k = pick([24, 36, 40, 48]); return numeros(`los divisores de ${k}`, n => k % n === 0, 1, 14, `divide a ${k} justo`); },
    () => numeros('los números primos', primo, 2, 30, 'solo se divide entre 1 y él')])();
  return pick([
    () => numeros('los números primos', primo, 2, 50, 'solo se divide entre 1 y él'),
    () => cuentas('lo que vale un cuarto', ['1/4', '25 %', '0,25', '2/8', '3/12', '5/20'], ['0,4', '40 %', '1/5', '2/4', '4/10', '14 %'], 'vale 1/4'),
    () => cuentas('los menores que cero', ['−3', '−8', '2 − 5', '4 − 9', '−1', '−12'], ['3', '5 − 2', '0,5', '9 − 4', '1', '7 − 7'], 'está bajo cero')])();
}
const GRUPOS = { animals: 'dog,cat,bird,horse,duck,lion,frog,cow,pig,bear,sheep', food: 'apple,banana,milk,egg,cake,pizza,bread,cheese,carrot', clothes: 'hat,shoes,shirt,dress,socks,coat', colours: 'red,blue,green,yellow,pink,orange' };
const VERBOS = 'saltar,correr,leer,comer,jugar,dormir,cantar,nadar,pintar,volar'.split(','), NOMBRES = 'mesa,gato,flor,libro,playa,árbol,queso,barco,nube,lápiz'.split(','), ADJETIVOS = 'alto,feliz,rojo,suave,fuerte,dulce,rápido,limpio,frío,triste'.split(',');
export function reglaPalabras(curso) {
  const k = pick(Object.keys(GRUPOS)), l = GRUPOS[k].split(',').filter(w => w !== 'orange'), otras = Object.entries(GRUPOS).filter(([g]) => g !== k).flatMap(([, v]) => v.split(',')).filter(w => w !== 'orange');
  const ingles = { materia: 'ingles', texto: { animals: 'los animales (animals)', food: 'la comida (food)', clothes: 'la ropa (clothes)', colours: 'los colores (colours)' }[k], decir: k, si: () => pick(l), no: () => pick(otras), porque: k };
  if (curso < 3 || Math.random() < .5) return ingles;
  const [texto, si, no, porque] = pick([['los verbos', VERBOS, [...NOMBRES, ...ADJETIVOS], 'es una acción'], ['los sustantivos', NOMBRES, [...VERBOS, ...ADJETIVOS], 'es un nombre'], ...(curso > 3 ? [['los adjetivos', ADJETIVOS, [...VERBOS, ...NOMBRES], 'dice cómo es']] : [])]);
  return { materia: 'lengua', texto, si: () => pick(si), no: () => pick(no), porque };
}

// ---- Bolas con el mismo valor: cuatro familias de cuatro ----
const FAM = [
  () => { const v = shuffle([5, 6, 7, 8, 9, 10]).slice(0, 4); return v.map(x => ({ n: `${x}`, l: shuffle([...Array(x - 1)].map((_, i) => `${i + 1}+${x - 1 - i}`)).slice(0, 4) })); },
  () => { const v = shuffle([10, 12, 14, 15, 16, 18, 20]).slice(0, 4); return v.map(x => { const a = shuffle([1, 2, 3, 4, 5, 6, 7]); return { n: `${x}`, l: [`${x - a[0]}+${a[0]}`, `${x - a[1]}+${a[1]}`, `${x + a[2]}−${a[2]}`, `${x + a[3]}−${a[3]}`] }; }); },
  () => shuffle([['12', '3×4', '2×6', '6+6', '10+2'], ['18', '3×6', '2×9', '9+9', '20−2'], ['20', '4×5', '2×10', '10+10', '25−5'], ['24', '4×6', '3×8', '12+12', '20+4'], ['16', '4×4', '2×8', '8+8', '20−4'], ['30', '5×6', '3×10', '15+15', '35−5']]).slice(0, 4).map(([n, ...l]) => ({ n, l })),
  () => shuffle([['6', '36÷6', '42÷7', '2×3', '54÷9'], ['8', '64÷8', '56÷7', '2×4', '72÷9'], ['7', '49÷7', '63÷9', '35÷5', '28÷4'], ['9', '81÷9', '54÷6', '3×3', '72÷8'], ['4', '32÷8', '28÷7', '2×2', '36÷9'], ['5', '45÷9', '40÷8', '35÷7', '30÷6']]).slice(0, 4).map(([n, ...l]) => ({ n, l })),
  () => shuffle([['1/2', '1/2', '2/4', '0,5', '5/10'], ['1/4', '1/4', '2/8', '0,25', '3/12'], ['3/4', '3/4', '6/8', '0,75', '9/12'], ['1/5', '1/5', '2/10', '0,2', '3/15'], ['1', '2/2', '5/5', '1,0', '8/8']]).slice(0, 4).map(([n, ...l]) => ({ n, l })),
  () => shuffle([['1/2', '50 %', '0,5', '3/6', '5/10'], ['1/4', '25 %', '0,25', '2/8', '5/20'], ['3/4', '75 %', '0,75', '6/8', '9/12'], ['1/5', '20 %', '0,2', '2/10', '4/20'], ['1/10', '10 %', '0,1', '2/20', '5/50']]).slice(0, 4).map(([n, ...l]) => ({ n, l })),
];
const FAM_EN = () => shuffle([['animals', 'dog', 'cat', 'cow', 'pig'], ['food', 'egg', 'cake', 'milk', 'rice'], ['body', 'arm', 'leg', 'nose', 'foot'], ['clothes', 'hat', 'coat', 'shoe', 'sock']]).map(([n, ...l]) => ({ n, l }));
export const familias = (nivel, ingles) => ingles ? FAM_EN() : FAM[Math.max(0, Math.min(5, Math.ceil(nivel / 2) - 1))]();

// ---- Cartas de Memoria: cada pareja son dos cartas distintas que significan lo mismo ----
export function parejasMates(nivel, n = 6) {
  const m = new Map(), no = sinDar(learnState(load()), 'maths');
  for (let i = 0; m.size < n && i < 4000; i++) {
    const q = preguntaNueva('maths', Math.max(1, nivel - (i > 1000 ? 4 : i > 300 ? 2 : 0)), [], '', true, no), x = /^(.{3,9}) = \?$/.exec(q.prompt);
    if (x && !/[a-z]/i.test(q.prompt) && !m.has(q.correct) && ![...m.values()].includes(x[1])) m.set(q.correct, x[1]);
  }
  while (m.size < n) { const a = rnd(2, 9), b = rnd(2, 9); if (!m.has(String(a + b))) m.set(String(a + b), `${a} + ${b}`); }
  return [...m].map(([r, t]) => ({ id: t, a: { t }, b: { t: r }, dice: `${t} = ${r}` }));
}
export const parejasPalabras = (todas, curso, n = 6) => shuffle(palabrasDe(todas, curso, w => w.en.length <= 10)).slice(0, n).map(w => ({ id: w.en, a: { art: w.art }, b: { t: w.en, voz: true }, dice: `${w.en} = ${w.es}`, palabra: w.en }));

// ---- 2048: misiones cuya respuesta es la ficha que hay que fabricar ----
export function misionFicha(nivel, v) {
  const c = Math.ceil(nivel / 2), m = v / 2, l = [];
  if (c <= 2) { const a = rnd(1, Math.min(9, v - 1)); l.push(`${m} + ${m}`, `${v - a} + ${a}`); if (c === 2) l.push(`${v + a} − ${a}`); }
  else {
    for (const k of [2, 4, 8]) if (v / k >= 2) l.push(`${k} × ${v / k}`);
    if (c >= 4) l.push(`${v * 3} ÷ 3`, `${v * 5} ÷ 5`);
    if (c >= 5) l.push(`2${[...String(Math.log2(v))].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')}`, `50 % de ${v * 2}`);
    if (c >= 6) l.push(`25 % de ${v * 4}`, `${v + 12} − 3 × 4`);
  }
  return pick(l);
}

// ---- Palabras por letras (motocross) y en tres trozos (rana) ----
export const trozos = en => { const n = en.length, a = Math.ceil(n / 3), b = Math.ceil((n - a) / 2); return [en.slice(0, a), en.slice(a, a + b), en.slice(a + b)]; };
export const deletreable = w => /^[a-z]{3,8}$/.test(w.en);

// ---- Lo que pasa en las partidas se apunta y se guarda de una vez al terminar ----
let apuntes = [];
export function apuntar(r, ok) { if (r) apuntes.push({ materia: r.materia, q: r.q, palabra: r.palabra, ok }); }
export function guardarRetos() {
  if (!apuntes.length) return 0;
  const l = apuntes; apuntes = [];
  l.forEach(a => { if (a.palabra) recordAnswer(a.palabra, a.ok); });
  const p = load(), L = learnState(p), j = juegos(p);
  for (const m of MATERIAS) {
    const suyas = l.filter(a => a.materia === m); if (!suyas.length) continue;
    const mal = suyas.filter(a => !a.ok && a.q).map(a => a.q);
    j[m] = { ok: (j[m] ? j[m].ok : 0) + suyas.filter(a => a.ok).length, n: (j[m] ? j[m].n : 0) + suyas.length };
    anotaVistas(L, m, suyas.filter(a => a.q).map(a => a.q));
    anotaRepaso(L, m, mal);
    if (mal.length) L.miss[m] = [...new Set([...(L.miss[m] || []), ...mal.map(entrada)])].slice(-20);
  }
  p.juegos = j; p.learn = L; save(p);
  return l.filter(a => a.ok).length;
}
// Aciertos dentro de los juegos por materia (se valida: puede venir de un archivo importado)
// «medio» es lo de antes de la v3.25, cuando Naturaleza y Sociales eran una: se conserva y ya no crece
export function juegos(p) {
  const r = {}, o = p.juegos && typeof p.juegos === 'object' ? p.juegos : {};
  for (const m of [...MATERIAS, 'medio']) { const x = Object.hasOwn(o, m) ? o[m] : null; if (x && Number.isFinite(x.ok) && Number.isFinite(x.n) && x.n > 0) { const n = Math.min(1e7, Math.floor(x.n)); r[m] = { n, ok: Math.max(0, Math.min(n, Math.floor(x.ok))) }; } }
  return r;
}

// ---- La pizarra: el cartel con el reto encima del juego ----
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const dibujo = slug => `<img src="${artPath(slug)}" alt="" draggable="false">`;
export function retos(box, { n = 3, rapido = true, textos = true } = {}) {
  const curso = +cursoActual(), p = load(), L = learnState(p), nivel = m => Math.min(L.lvl[m] || startLevel(m, String(curso)), curso * 2); // nunca por encima de su curso
  const vistas = {}, dichas = []; MATERIAS.forEach(m => { vistas[m] = [...(L.vis[m] || [])]; });
  let turno = Math.floor(Math.random() * 2), reloj = 0;
  const el = document.createElement('div'); el.className = 'lp-reto'; el.hidden = true; box.appendChild(el);
  const TURNOS = curso <= 2 ? ['maths', 'palabra'] : ['maths', 'palabra', 'maths', 'lengua', 'palabra', 'ingles', 'maths', 'natura', 'maths', 'palabra', 'maths', 'lengua', 'palabra', 'ingles', 'maths', 'sociales'];
  const R = {
    q: null, el, curso, nivel, get palabras() { if (!lista.length) cargarPalabras(); return lista; },
    html(h, clase = '') { clearTimeout(reloj); el.hidden = false; el.className = 'lp-reto ' + clase; el.innerHTML = h; box.classList.add('con-reto'); },
    pon(q) { // muestra un reto ya hecho
      R.q = q; R.html(`${q.art ? dibujo(q.art) : ''}<span>${esc(q.prompt)}</span>`); R.di(q); return q;
    },
    di(q = R.q) { if (q && !isMuted() && !q.callada && q.decir && (q.palabra || q.voz || nivelVoz() >= JUSTO)) speak(q.decir, q.idioma || 'es-ES'); },
    nueva() {
      let m = TURNOS[turno++ % TURNOS.length], q;
      if (m === 'palabra' && !R.palabras.length) m = 'maths';
      if (!textos && m !== 'maths' && m !== 'palabra') m = 'maths';
      if (m === 'palabra') { q = preguntaPalabra(R.palabras, curso, { n, evitar: dichas.slice(-12) }); dichas.push(q.palabra); }
      else { q = preguntaCorta(m, nivel(m), { n, rapido, vistas: vistas[m] }); vistas[q.materia].push(huellaDe(q)); }
      return R.pon(q);
    },
    // Marca el resultado y enseña la solución un momento
    responde(ok, seg = ok ? 1.1 : 2.4) {
      const q = R.q; if (!q) return; R.q = null; apuntar(q, ok); R.aviso(q.solucion, ok, seg);
      if (q.callada && !isMuted()) speak(q.decir, q.idioma);
      return q;
    },
    aviso(texto, ok = true, seg = 2) { R.html(`<b>${ok ? '✓' : '→'}</b><span>${esc(texto)}</span>`, ok ? 'bien' : 'mal'); reloj = setTimeout(R.quita, seg * 1000); },
    quita() { clearTimeout(reloj); R.q = null; el.hidden = true; box.classList.remove('con-reto'); },
  };
  return R;
}
