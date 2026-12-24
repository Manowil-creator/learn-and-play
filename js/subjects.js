import { load, save, localDay, marcarDia, sumarCreditos, cursoActual, cierraPlan, textoPlan, resumen, PREMIO_PLAN } from './progress.js';
import { icon as artIcon } from './art.js';
import { speak, paraVoz } from './speech.js';
import { conVoz, avisa } from './voz.js';
import { isMuted } from './audio.js';
import { shuffle, generador, NIVELES, nivelOk } from './temario/util.js';
import { figura, figuraOk } from './temario/figuras.js';
import { MATES } from './temario/mates.js';
import { LENGUA } from './temario/lengua.js';
import { MEDIO } from './temario/medio.js';
import { INGLES } from './temario/ingles.js';

// El contenido vive en js/temario/: 12 niveles por materia, dos por curso (1.º = 1 y 2 … 6.º = 11 y 12)
export const TEMARIO = { ingles: INGLES, maths: MATES, lengua: LENGUA, medio: MEDIO };
export const inglesQ = generador(INGLES), mathQ = generador(MATES), lenQ = generador(LENGUA), medioQ = generador(MEDIO);
const GEN = { ingles: inglesQ, maths: mathQ, lengua: lenQ, medio: medioQ };
const cursoN = c => /^[1-6]$/.test(c) ? +c : 4;
export const startLevel = (s, c) => cursoN(c) * 2 - 1;
export const cursoDeNivel = n => Math.ceil(n / 2);
// Quien va sobrado puede llegar hasta el final del curso siguiente; más arriba, se cambia el curso
export const topeNivel = c => Math.min(NIVELES, cursoN(c) * 2 + 2);

function reward(score, subject) {
  const p = load();
  p.stars += score;
  p.playMinutes = (p.playMinutes || 0) + Math.min(10, score);
  p.played[subject] = (p.played[subject] || 0) + 1;
  marcarDia(p);
  save(p);
  sumarCreditos(score * 2);
  return p;
}

// ---- Motor de lecciones (estilo Duolingo/Smartick) ----
// Barra de progreso, respuesta con explicación y botón Continuar, los fallos vuelven a salir en la misma lección,
// racha de aciertos, nivel adaptativo, repaso de lo fallado en la siguiente lección. Con la misión de inglés, una lección completa el plan de hoy.
const TOTAL = 10, SUBE = 5;

const sinHtml = s => String(s).replace(/<[^>]*>/g, '').trim();
// Tema de una pregunta, para decir a la familia qué cuesta en vez de enseñar preguntas sueltas
// (las preguntas nuevas ya traen su tema; esto es para las que se guardaron antes de la v3.16)
const TEMAS = {
  ingles: [[/./, 'frases']],
  maths: [[/mitad|tercio|cuarto/, 'fracciones'], [/^\d+ \+/, 'sumas'], [/^\d+ −/, 'restas'], [/^\d+ ×/, 'tablas de multiplicar'], [/^\d+ ÷/, 'divisiones'], [/./, 'problemas']],
  lengua: [[/sílabas/, 'separar en sílabas'], [/plural/, 'plurales'], [/femenino/, 'femeninos'], [/[Aa]ntónimo/, 'antónimos (contrarios)'], [/[Ss]inónimo/, 'sinónimos'], [/escrita|tilde|signo/, 'ortografía'], [/./, 'gramática']],
  medio: [[/capital/, 'comunidades y capitales'], [/planeta|Luna|Sol /, 'el espacio'], [/planta/, 'las plantas'], [/animal|huevos/, 'los animales'], [/^¿Qué hace|órgano|sentido/, 'el cuerpo humano'], [/./, 'la naturaleza']],
};
export const temaDe = (subject, prompt) => /^§[^§]{1,40}§/.test(prompt) ? prompt.split('§')[1] : ((TEMAS[subject] || []).find(([re]) => re.test(sinHtml(prompt))) || [0, ''])[1];

// Lo que se apunta de un fallo para el informe: «§tema§pregunta|respuesta»
export const entrada = q => (q.tema ? `§${q.tema}§` : '') + `${sinHtml(q.prompt)}|${q.correct}`.slice(0, 110);

// Preguntas falladas que se guardan enteras para repetirlas otro día (solo texto: pueden venir de un archivo importado)
export const clave = q => [sinHtml(q.prompt), q.correct, ...(q.fig || []), q.lee ? q.lee.slice(0, 12) : ''].join('|');
const texto = (v, max = 200) => (typeof v === 'string' || Number.isFinite(v)) && String(v).length <= max && !/[<>]/.test(v);
export function paraRepasar(q) {
  if (!q || typeof q !== 'object' || !Array.isArray(q.options)) return null;
  const r = { prompt: sinHtml(q.prompt), correct: q.correct, options: q.options, why: q.why || '' };
  if (q.fig !== undefined) { if (!figuraOk(q.fig)) return null; r.fig = q.fig; }
  for (const [k, max] of [['lee', 500], ['decir', 500], ['tema', 40]]) if (q[k]) { if (typeof q[k] !== 'string' || !texto(q[k], max)) return null; r[k] = q[k]; }
  if (q.idioma === 'en-GB') r.idioma = q.idioma;
  if (q.oir === true && r.decir) r.oir = true;
  if (q.alFinal === true) r.alFinal = true;
  const ok = r.prompt && texto(r.prompt) && texto(r.correct, 80) && texto(r.why, 300) && r.options.length === 4 && r.options.every(o => texto(o, 80)) && r.options.map(String).includes(String(r.correct));
  return ok ? r : null;
}
export function anotaRepaso(L, subject, falladas, acertadas = new Set()) {
  const m = new Map((L.rep[subject] || []).map(q => [clave(q), q]));
  acertadas.forEach(k => m.delete(k));
  falladas.map(paraRepasar).filter(Boolean).forEach(q => { m.delete(clave(q)); m.set(clave(q), q); });
  L.rep[subject] = [...m.values()].slice(-20);
}

// Últimas preguntas vistas (solo un número por pregunta), para no repetirlas hasta que pase un tiempo
const VISTAS = 120;
export const huella = q => { let h = 7; for (const ch of clave(q)) h = (h * 31 + ch.codePointAt(0)) | 0; return h; };
export const anotaVistas = (L, subject, qs) => { const n = qs.map(huella); L.vis[subject] = [...(L.vis[subject] || []).filter(x => !n.includes(x)), ...n].slice(-VISTAS); };
// Pregunta nueva: que no se haya visto hace poco y, si puede ser, de otro tema que la anterior
export function preguntaNueva(subject, lvl, vistas = [], temaAnterior = '', estricto = false) {
  const v = new Set(vistas); let q, resto = null;
  for (let i = 0; i < 30; i++) {
    q = GEN[subject](lvl, estricto);
    if (v.has(huella(q))) continue;
    if (q.tema !== temaAnterior || i > 12) return q;
    resto = resto || q;
  }
  return resto || q;
}
export const sinPunto = s => String(s).replace(/\.$/, '');
// Las respuestas largas van en una columna en el móvil y con letra más pequeña
export const largas = opts => opts.some(o => String(o).length > 14) ? ' largas' : '';
// Sin voz en el navegador, las preguntas de escuchar enseñan el texto
export const hayVoz = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export const enunciado = q => q.oir && !hayVoz() ? q.prompt.replace('Escucha.', `«${q.decir}».`) : q.prompt;
export const paraDecir = q => q.decir || paraVoz([q.lee, q.prompt].filter(Boolean).join(' '));

// Estado de aprendizaje guardado en el progreso (se valida: puede venir de un archivo importado)
export function learnState(p) {
  const o = p.learn && typeof p.learn === 'object' && !Array.isArray(p.learn) ? p.learn : {};
  const niv = {}, miss = {}, hist = {}, rep = {}, vis = {}, curso = cursoActual();
  if (o.hist && typeof o.hist === 'object') for (const k of Object.keys(o.hist)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Number.isFinite(o.hist[k])) hist[k] = Math.max(0, Math.min(99, Math.round(o.hist[k])));
  // Un nivel por materia y curso: al cambiar de curso se empieza en el suyo, y si se vuelve, sigue donde estaba
  const obj = x => x && typeof x === 'object' && !Array.isArray(x), materias = Object.keys(TEMAS);
  if (obj(o.niv)) { for (const c of '123456') if (obj(o.niv[c])) { niv[c] = {}; for (const k of materias) if (Number.isFinite(o.niv[c][k])) niv[c][k] = nivelOk(o.niv[c][k]); } }
  else if (obj(o.lvl)) { // niveles de antes de la v3.16 (1-8): se conserva si iba por delante o por detrás de su curso
    niv[curso] = {};
    for (const k of materias) if (Number.isFinite(o.lvl[k])) { const antes = k === 'maths' ? +curso : [1, 1, 2, 3, 4, 5][curso - 1]; niv[curso][k] = nivelOk(startLevel(k, curso) + Math.max(-2, Math.min(1, o.lvl[k] - antes))); }
  }
  const lvl = niv[curso] || (niv[curso] = {});
  for (const k of materias) if (obj(o.vis) && Array.isArray(o.vis[k])) vis[k] = o.vis[k].filter(Number.isInteger).slice(-VISTAS);
  if (o.miss && typeof o.miss === 'object') for (const k of Object.keys(o.miss)) if (/^[a-z]{3,12}$/.test(k) && Array.isArray(o.miss[k])) miss[k] = o.miss[k].filter(x => typeof x === 'string').map(sinHtml).filter(x => x && x.length <= 160).slice(-20);
  if (o.rep && typeof o.rep === 'object') for (const k of Object.keys(TEMAS)) if (Array.isArray(o.rep[k])) rep[k] = o.rep[k].slice(-20).map(paraRepasar).filter(Boolean);
  return { lvl, niv, miss, rep, vis, hist, day: typeof o.day === 'string' ? o.day : '', n: Number.isFinite(o.n) ? Math.max(0, o.n) : 0 };
}

const igual = (a, b) => String(a).replace(/[\s\u00a0]/g, '').replace('.', ',') === String(b).replace(/[\s\u00a0]/g, '');
function quiz(el, back, title, iconKey, subject, curso, level) {
  const L = learnState(load()), n = cursoN(curso), big = n <= 2, tope = topeNivel(curso);
  const startLvl = level || L.lvl[subject] || startLevel(subject, curso);
  const fixed = !!level; // practicar un nivel concreto: sin adaptación y sin cambiar el nivel guardado
  let lvl = startLvl, asked = 0, solved = 0, firstTry = 0, run = 0, badRow = 0, retries = [], tema = '';
  const wrong = [], falladas = [], salidas = [], okFirst = new Set(), okClaves = new Set();
  const repaso = fixed ? [] : (L.rep[subject] || []).slice(0, 3); // lo fallado otro día sale primero
  function nextQ() {
    if (retries.length && (retries[0].at <= asked || asked >= TOTAL)) return retries.shift().q;
    if (asked >= TOTAL) return null;
    asked++;
    const q = repaso.length ? { ...repaso.shift(), otroDia: true } : preguntaNueva(subject, lvl, [...(L.vis[subject] || []), ...salidas.map(huella)], tema, fixed);
    salidas.push(q); tema = q.tema || '';
    return q;
  }
  function render() {
    const q = nextQ();
    if (!q) return finish();
    const opts = shuffle(q.options), teclado = q.escribir && n >= 3 && !q.retry && Math.random() < .4; // a veces se escribe el resultado: así no vale acertar por descarte
    const oir = q.decir ? !q.alFinal : conVoz();
    el.innerHTML = `<section class="game-screen lesson${big ? ' big' : ''}"><div class="hud"><span>${artIcon(iconKey)} ${title} · ${cursoDeNivel(lvl)}.º</span><span>${run >= 3 ? artIcon('fire') + ' x' + run + ' · ' : ''}${artIcon('star')} ${firstTry}</span></div><div class="lbar"><i style="width:${Math.round(solved / TOTAL * 100)}%"></i></div>${q.retry ? `<p class="hint">${artIcon('repeat')} Vamos a repetir esta, ¡tú puedes!</p>` : q.otroDia ? `<p class="hint">${artIcon('repeat')} Esta te costó otro día. ¡Seguro que ahora sale!</p>` : ''}${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<h2>${enunciado(q)}</h2>${figura(q.fig)}${oir ? `<button id="say" class="say" aria-label="Escuchar">${artIcon('speaker')} Escuchar</button>` : ''}${teclado ? `<div class="teclado"><input id="num" inputmode="none" autocomplete="off" aria-label="Escribe el resultado" placeholder="Escribe el resultado"><div>${[...'1234567890,'].map(t => `<button data-t="${t}">${t}</button>`).join('')}<button data-t="x" aria-label="Borrar">⌫</button></div><button id="ok">Comprobar</button></div>` : `<div class="answers${largas(opts)}">${opts.map((o, k) => `<button class="answer" data-i="${k}">${o}</button>`).join('')}</div>`}<div id="feedback" class="fb" role="status" aria-live="polite"></div></section>`;
    const decir = () => speak(paraDecir(q), q.idioma || 'es-ES');
    const sy = el.querySelector('#say'); if (sy) sy.onclick = decir;
    if (q.oir && !isMuted()) decir();
    const responde = (ok, b) => {
      el.querySelectorAll('.answer').forEach(x => { x.disabled = true; if (String(opts[+x.dataset.i]) === String(q.correct)) x.classList.add('ok'); });
      if (ok) {
        solved++; badRow = 0;
        if (!q.retry) { firstTry++; run++; okFirst.add(entrada(q)); okClaves.add(clave(q)); if (!fixed && run >= SUBE && lvl === startLvl && lvl < tope) lvl++; } // como mucho, un nivel por lección
      } else {
        b.classList.add('bad'); run = 0;
        if (!q.retry) { wrong.push(entrada(q)); falladas.push(q); }
        if (!fixed && ++badRow >= 2 && lvl > 1 && lvl >= startLvl) { lvl--; badRow = 0; }
        if ((q.tries || 0) >= 2) solved++; else retries.push({ q: { ...q, retry: true, tries: (q.tries || 0) + 1 }, at: asked + 2 });
      }
      if (q.alFinal && q.decir && !isMuted()) decir();
      else if (!q.idioma) avisa([paraVoz(`${ok ? '¡Eso es!' : `Casi. La respuesta es ${sinPunto(q.correct)}.`} ${q.why || ''}`)]);
      const fb = el.querySelector('#feedback');
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${ok ? '' : `La respuesta es <b>${sinPunto(q.correct)}</b>. `}${q.why || ''}<button id="next">Continuar</button>`;
      el.querySelector('.lbar i').style.width = Math.round(solved / TOTAL * 100) + '%';
      const nx = el.querySelector('#next'); nx.onclick = render; nx.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' });
    };
    el.querySelectorAll('.answer').forEach(b => b.onclick = () => responde(String(opts[+b.dataset.i]) === String(q.correct), b));
    if (teclado) {
      const inp = el.querySelector('#num'), ok = el.querySelector('#ok');
      const comprueba = () => { if (ok.disabled || !/\d/.test(inp.value)) return; el.querySelectorAll('.teclado button').forEach(x => { x.disabled = true; }); inp.readOnly = true; const bien = igual(inp.value, q.correct); inp.classList.add(bien ? 'ok' : 'bad'); responde(bien, inp); };
      el.querySelectorAll('[data-t]').forEach(t => t.onclick = () => { inp.value = t.dataset.t === 'x' ? inp.value.slice(0, -1) : (inp.value + t.dataset.t).slice(0, 12); });
      ok.onclick = comprueba; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); comprueba(); } };
    }
  }
  function finish() {
    const p = reward(firstTry, subject), S = learnState(p), today = localDay();
    if (!fixed) S.lvl[subject] = lvl;
    S.miss[subject] = [...new Set([...(S.miss[subject] || []).filter(x => !okFirst.has(x)), ...wrong])].slice(-20);
    anotaRepaso(S, subject, falladas, okClaves);
    anotaVistas(S, subject, salidas);
    S.hist[today] = (S.hist[today] || 0) + 1; Object.keys(S.hist).sort().slice(0, -14).forEach(k => delete S.hist[k]);
    p.learn = S;
    const plan = cierraPlan(p); save(p);
    const lvlLine = `<p>${artIcon('map')} ${cursoDeNivel(lvl)}.º: ${TEMARIO[subject][lvl - 1].nombre}${lvl > startLvl ? ' · ¡Subes de nivel!' : lvl < startLvl ? ' · Practicamos un poco más' : ''}</p>`;
    const review = wrong.length ? `<p class="hint">Para repasar: ${[...new Set(wrong.map(x => temaDe(subject, x)))].join(' · ')}</p>` : '';
    el.innerHTML = `<section class="game-screen celebration"><div class="burst">${artIcon(iconKey)}</div><h2>¡Lección terminada!</h2><p class="resumen">${resumen(TOTAL, firstTry)}</p>${lvlLine}${review}<p class="plan-linea">${artIcon('target')} ${textoPlan(p)}${plan ? ` +${PREMIO_PLAN} ${artIcon('star')}` : ''}</p><p>${artIcon('star')} +${firstTry} · ${artIcon('coin')} +${firstTry * 2} créditos · ${artIcon('stopwatch')} +${Math.min(10, firstTry)} min de Friends Stars</p><button id="back">Volver</button></section>`;
    el.querySelector('#back').onclick = back;
    window.scrollTo({ top: 0 });
    avisa([resumen(TOTAL, firstTry), textoPlan(p)]);
  }
  render();
}

export const inglesGame = (el, back, curso = '4', level) => quiz(el, back, 'Inglés', 'letters', 'ingles', curso, level);
export const mathsGame = (el, back, curso = '4', level) => quiz(el, back, 'Matemáticas', 'numbers', 'maths', curso, level);
export const lenguaGame = (el, back, curso = '4', level) => quiz(el, back, 'Lengua castellana', 'books', 'lengua', curso, level);
export const medioGame = (el, back, curso = '4', level) => quiz(el, back, 'Conocimiento del medio', 'globe', 'medio', curso, level);
