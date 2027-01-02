// Ejercicios guiados (v4.83): al empezar un tema, y después de fallar, el ejercicio viene a medias y solo hay que rellenar los huecos.
// Cuentas: cuadrito a cuadrito (js/columna.js). Lo demás de Mates: los pasos de la explicación, uno a uno. Otras materias: la palabra con letras puestas o la frase
// con una o dos palabras por poner. Cuando el tema va saliendo, la ayuda se retira y el ejercicio sale como siempre.
// Arriba, la lógica, sin pantalla (se prueba con node); abajo, las pantallas.
import { shuffle } from './temario/util.js';
import { formaSola, partes, palabras } from './formas.js';
import { cuentaDe, cuentaSuelta } from './columna.js';

const sinHtml = s => String(s).replace(/<[^>]*>/g, '').replace(/\s*\n\s*/g, ' ').trim();
export const CON_APOYO = 3; // aciertos de un tema que se hacen siempre guiados; el siguiente, a medias; después, sin ayuda

// ¿Toca guiar? e: lo que lleva del tema (js/dominio.js); hoy: [acierto a la primera, …] de este tema en la lección, que aún no está apuntado en e
export function tocaGuiar(e, hoy = [], azar = Math.random()) {
  const l = [...(e.n ? [] : e.r.map(x => x[0])), ...hoy.map(Number)];
  if (l.length && !l.at(-1) && (!e.n || hoy.length)) return true; // la última no ha salido: otra con ayuda
  if (e.n) return false;
  const bien = l.filter(Boolean).length; return bien < CON_APOYO || (bien === CON_APOYO && azar < .5);
}

// ---------- Mates: los pasos ----------
const NUM = /\d+(?:\u00a0\d{3})*(?:,\d+)?/g, num = s => String(s).replace(/\u00a0/g, '');
const SUELTO = (t, i, n) => !/[/:.,\d°^²³]$/.test(t.slice(0, i)) && !/^(?:[²³°^]|[/:]\d|\.?[ºª]|[.,]\d)/.test(t.slice(i + n)); // ni fracciones, ni horas, ni ordinales
// La explicación partida en trozos: textos y huecos { v: lo que va }. El último hueco es la respuesta. null si no se puede
export function pasosDe(q) {
  const c = sinHtml(q.correct).replace(/\s*€$/, ''); if (!/^\d+(?:\u00a0\d{3})*(?:,\d+)?$/.test(c)) return null;
  if (!formaSola({ ...q, correct: c, options: q.options.map(o => sinHtml(o).replace(/\s*€$/, '')) }, 6)) return null;
  const t = sinHtml(q.why || ''); if (/\d caras, \d+ vértices/.test(t)) return null; // da varios números seguidos y no se sabría cuál se pide
  const dados = new Set((`${sinHtml(q.prompt)} ${q.lee || ''}`.match(NUM) || []).map(num));
  const l = [...t.matchAll(NUM)].filter(m => SUELTO(t, m.index, m[0].length)).map(m => ({ i: m.index, v: m[0], igual: /=\s*$/.test(t.slice(0, m.index)) }));
  const suyos = l.filter(x => num(x.v) === num(c)); if (!suyos.length) return null;
  const fin = dados.has(num(c)) ? suyos.find(x => x.igual) || suyos.at(-1) : /está entre/.test(t) ? suyos.at(-1) : suyos[0];
  const vistos = new Set(dados), huecos = [];
  for (const x of l) { if (x.i > fin.i) break; if (x === fin || (x.igual && (!vistos.has(num(x.v)) || /\d [+−×÷] \d[\d\u00a0,]*\s*=\s*$/.test(t.slice(0, x.i))))) huecos.push(x); vistos.add(num(x.v)); }
  const T = []; let a = 0;
  // cola: lo que queda de la frase detrás del hueco, para entenderlo, con los números que aún no se saben tapados. Detrás de un «=» no hace falta
  huecos.forEach((h, i) => {
    const b = h.i + h.v.length, tope = huecos[i + 1]?.i ?? t.length, r = h.igual ? '' : t.slice(b, tope).match(/^(?:(?![.;:](?:\s|$)).)*/)[0];
    T.push(t.slice(a, h.i), { v: h.v, cola: r.replace(NUM, x => dados.has(num(x)) ? x : '▢') }); a = b;
  });
  return T.concat(t.slice(a));
}
// Un problema de una sola cuenta larga: lo que hay que pensar y la cuenta en columna
const DE_CABEZA = new Set(['decenas', 'estimar4', 'series3', 'mental6']), redondo = n => /^10+$/.test(num(n)), cientos = n => /00$/.test(num(n));
export function problemaEnColumna(q) {
  if (DE_CABEZA.has(q.guia)) return null;
  if (!pasosDe(q) || /\d = \?$/.test(sinHtml(q.prompt))) return null;
  const t = sinHtml(q.why), c = num(sinHtml(q.correct).replace(/\s*€$/, '')), m = [...t.matchAll(/(\d[\d\u00a0]*(?:,\d+)?) ([+−×÷]) (\d[\d\u00a0]*(?:,\d+)?) = (\d[\d\u00a0]*(?:,\d+)?)(?! [+−×÷])/g)].find(x => num(x[4]) === c); if (!m) return null;
  let antes = t.slice(0, m.index).trim(); if (/[+−×÷]$|=\s*\d/.test(antes)) return null; // es el final de una cuenta más larga, o hay otra antes
  if ((antes.match(NUM) || []).some(x => num(x) === c)) antes = ''; // ya dice la respuesta
  if ((/[×÷]/.test(m[2]) && (redondo(m[1]) || redondo(m[3]))) || (m[2] === '+' && (cientos(m[1]) || cientos(m[3])))) return null; // se hacen de cabeza
  const C = cuentaSuelta(m[1], m[2], m[3]); return C && { C, antes: antes.replace(/:$/, '.') };
}
// La cuenta guiada de una pregunta, también en las de refuerzo: { C, antes } o null
export function cuentaGuiada(q) { const C = cuentaDe({ ...q, extra: false }); return C ? { C, antes: '' } : problemaEnColumna(q); }

// ---------- Las demás materias: completar ----------
const ALF = { a: 'aeo', e: 'eia', i: 'iey', o: 'oua', u: 'uoi' }, TILDE = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
const otra = (x, en) => { const c = x.toLowerCase(); if (TILDE[c]) return TILDE[c]; const l = ALF[c] || (en ? 'rstnlmdpk' : 'rslnmdtcp'); return shuffle([...l].filter(y => y !== c))[0]; };
// La palabra con algunas letras por poner. Nunca falta la primera
export function letrasDe(palabra, en = false) {
  const w = [...palabra].map((x, i) => i ? x.toLowerCase() : x), n = Math.max(1, Math.min(4, Math.round(w.length * .4))), faltan = new Set(shuffle(w.map((_, i) => i).slice(1)).slice(0, n));
  const celdas = w.map((t, i) => ({ t, hueco: faltan.has(i) })), suyas = celdas.filter(x => x.hueco).map(x => x.t), sobran = [];
  for (const x of shuffle(suyas)) { const o = otra(x, en); if (o && !suyas.includes(o) && !sobran.includes(o) && sobran.length < 2) sobran.push(o); }
  return { letras: true, celdas, banco: shuffle([...suyas, ...sobran]) };
}
// La frase con una o dos palabras por poner (las más largas) y otras dos que no van
export function fraseDe(correcta, opciones = []) {
  const w = palabras(correcta); if (w.length < 2 || w.length > 14) return null;
  const n = w.length > 5 ? 2 : 1, orden = w.map((_, i) => i).filter(i => /^[\p{L}'’-]+$/u.test(w[i])).sort((a, b) => w[b].length - w[a].length), faltan = new Set(orden.slice(0, n)); if (!faltan.size) return null;
  const celdas = w.map((t, i) => ({ t, hueco: faltan.has(i) })), hay = new Set(w.map(x => x.toLowerCase()));
  const sobran = [...new Set(opciones.filter(o => o !== correcta).flatMap(o => palabras(o)).filter(x => x.length > 2 && /^[\p{L}'’-]+$/u.test(x) && !hay.has(x.toLowerCase())))];
  const signos = [String(correcta).match(/^[¿¡]*/)[0], String(correcta).match(/[.!?]*$/)[0]];
  if (!sobran.length && faltan.size < 2) return null;
  return { letras: false, celdas, signos, banco: shuffle([...celdas.filter(x => x.hueco).map(x => x.t), ...shuffle(sobran).slice(0, 2)]) };
}
// Lo que hay que completar en una pregunta, o null si se elige entre opciones
export function completarDe(q, curso) {
  if (q.ordena) return fraseDe(q.correct, q.options);
  if (q.teclea) return /^\p{L}{2,14}$/u.test(q.correct) ? { ...letrasDe(String(q.correct), !!q.idioma), fija: '' } : fraseDe(q.correct, q.options);
  const t = formaSola(q, curso);
  if (t === 'palabra') { const { fija, palabra } = partes(q.correct); return { ...letrasDe(palabra, !!q.idioma), fija }; }
  return t === 'frase' ? fraseDe(q.correct, q.options) : null;
}

// ---------- Pantallas ----------
export const ROTULO = { columna: 'Rellena los cuadritos, de uno en uno.', pasos: 'Sigue los pasos y rellena los huecos.', letras: 'Pon las letras que faltan.', frase: 'Completa la frase.' };
const teclas = coma => [...'12345'].map(t => `<button data-g="${t}">${t}</button>`).join('') + '<button data-g="x" aria-label="Borrar">⌫</button>' + [...(coma ? '67890,' : '67890')].map(t => `<button data-g="${t}">${t}</button>`).join('');
export const pasosGuiaHtml = (coma = true) => `<div class="guia-pasos"></div><div class="teclado guia-t"><div>${teclas(coma)}</div><button id="ok" disabled>Comprobar</button></div>`;
const INTENTOS = 3;
// La cuenta que lleva a un hueco («… 8 × 6 = »), para volver a hacerla
export const cuentaAntes = t => (t.match(/((?:\d[\d\u00a0]*(?:,\d+)?)(?: [+−×÷] \d[\d\u00a0]*(?:,\d+)?)+) = $/) || [])[1] || '', OTRA_VEZ = c => `Haz otra vez esta cuenta: ${c}.`;
// Solo se ve hasta el hueco que toca: lo de después daría la respuesta. falla(texto): un fallo; acaba(bien)
export function pasosActivos(el, T, { falla, acaba, sale = () => {} }) {
  const caja = el.querySelector('.guia-pasos'), ok = el.querySelector('.guia-t #ok'), total = T.filter(x => x.v).length; let k = T.findIndex(x => x.v), lleva = '', mal = 0, puestos = 0, hechos = 0, fin = false;
  const pinta = () => {
    const l = [[]]; // una línea por frase
    T.slice(0, fin ? T.length : k + 1).forEach((x, i) => {
      if (x.v) return l.at(-1).push(i < k || fin ? `<b class="gh lleno">${x.v}</b>` : `<b class="gh aqui${mal ? ' mira' : ''}" aria-label="Hueco">${lleva || '&nbsp;'}</b>${x.cola}`);
      x.split(/(?<=[.:;])\s+(?=\S)/).forEach((t, j) => { if (j) l.push([]); l.at(-1).push(t); });
    });
    caja.innerHTML = `${total > 1 ? `<small>Paso ${Math.min(hechos + 1, total)} de ${total}</small>` : ''}${l.filter(x => x.join('').trim()).map(x => `<p>${x.join('')}</p>`).join('')}`;
    ok.disabled = fin || !/\d/.test(lleva);
  };
  const cierra = () => { fin = true; document.removeEventListener('keydown', tecla); el.querySelectorAll('.guia-t button').forEach(b => { b.disabled = true; }); pinta(); acaba(!puestos); };
  const sigue = (suyo = true) => { mal = 0; lleva = ''; hechos++; if (suyo) sale(); const s = T.findIndex((x, i) => i > k && x.v); if (s < 0) { k = T.length; return cierra(); } k = s; pinta(); };
  const comprueba = () => {
    if (ok.disabled) return; if (num(lleva).replace('.', ',') === num(T[k].v)) return sigue();
    const cuenta = cuentaAntes(T[k - 1]); lleva = ''; mal++;
    if (mal >= INTENTOS) { puestos++; const v = T[k].v; falla(`Ahí va ${v}.${hechos + 1 < total ? ' Sigue con el siguiente.' : ''}`, false); return sigue(false); }
    pinta(); falla(cuenta ? OTRA_VEZ(cuenta) : '');
  };
  const teclea = d => { if (fin) return; lleva = d === 'x' ? lleva.slice(0, -1) : (lleva + d).slice(0, 10); pinta(); };
  function tecla(e) {
    if (!caja.isConnected) return document.removeEventListener('keydown', tecla); if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.ex-capa')) return;
    if (/^[\d,]$/.test(e.key)) teclea(e.key); else if (e.key === 'Backspace') { e.preventDefault(); teclea('x'); } else if (e.key === 'Enter' && !e.target.closest?.('button')) { e.preventDefault(); comprueba(); }
  }
  el.querySelectorAll('[data-g]').forEach(b => { b.onclick = () => teclea(b.dataset.g); }); ok.onclick = comprueba; document.addEventListener('keydown', tecla); pinta();
}

const esc = s => String(s).replace(/"/g, '&quot;');
export const completarHtml = (H, en) => `<div class="piezas completa${H.letras ? ' letras' : ''}"${en ? ' lang="en"' : ''}><div class="comp-l" role="group" aria-label="Lo que hay que completar">${H.fija ? `<span class="comp-f">${H.fija}</span>` : ''}${H.signos?.[0] ? `<span>${H.signos[0]}</span>` : ''}${H.celdas.map((x, i) => x.hueco ? `<button class="comp-h" data-h="${i}" style="--n:${H.letras ? 1 : Math.max(4, x.t.length)}" aria-label="Hueco vacío"></button>` : `<span>${x.t}</span>`).join('')}${H.signos?.[1] ? `<span>${H.signos[1]}</span>` : ''}</div><div class="banco">${H.banco.map((t, i) => `<button class="pieza" data-b="${i}" aria-label="${esc(t)}">${t}</button>`).join('')}</div><button id="ok" disabled>Comprobar</button></div>`;
// Se toca una ficha y va al primer hueco libre; se toca un hueco y se vacía. Tras un fallo se quedan las buenas
export function completarActivo(el, H, { falla, acaba, yaFallo }) {
  const ok = el.querySelector('.completa #ok'), banco = [...el.querySelectorAll('.pieza')], huecos = [...el.querySelectorAll('.comp-h')], puesto = huecos.map(() => -1), fijo = huecos.map(() => false);
  const igual = i => puesto[i] >= 0 && H.banco[puesto[i]] === H.celdas[+huecos[i].dataset.h].t;
  const pinta = () => {
    const va = puesto.indexOf(-1);
    huecos.forEach((h, i) => { const t = puesto[i] < 0 ? '' : H.banco[puesto[i]]; h.textContent = t; h.classList.toggle('aqui', i === va); h.classList.toggle('ok', fijo[i]); h.disabled = fijo[i]; h.setAttribute('aria-label', t || 'Hueco vacío'); });
    banco.forEach((b, i) => { b.disabled = puesto.includes(i) || va < 0; }); ok.disabled = va >= 0;
  };
  banco.forEach((b, i) => { b.onclick = () => { const va = puesto.indexOf(-1); if (va >= 0) puesto[va] = i; pinta(); }; });
  huecos.forEach((h, i) => { h.onclick = () => { puesto[i] = -1; pinta(); }; });
  ok.onclick = () => {
    const bien = huecos.map((_, i) => igual(i)), todo = bien.every(Boolean);
    if (!todo && !yaFallo()) { bien.forEach((si, i) => { if (si) fijo[i] = true; else puesto[i] = -1; }); pinta(); return falla(); }
    huecos.forEach((h, i) => { h.textContent = H.celdas[+h.dataset.h].t; h.classList.remove('aqui'); h.classList.add(bien[i] ? 'ok' : 'bad'); h.disabled = true; });
    banco.forEach(b => { b.disabled = true; }); ok.disabled = true; acaba(todo);
  };
  pinta();
}
