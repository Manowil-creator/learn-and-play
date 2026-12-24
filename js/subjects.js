import { load, save, localDay, marcarDia, sumarCreditos, cursoActual, cierraPlan, textoPlan, resumen, PREMIO_PLAN } from './progress.js';
import { icon as artIcon } from './art.js';
import { speak, decir, paraVoz } from './speech.js';
import { conVoz, avisa } from './voz.js';
import { isMuted } from './audio.js';
import { shuffle, pick, generador, deTema, NIVELES, nivelOk } from './temario/util.js';
import { figura, figuraOk } from './temario/figuras.js';
import { TEMARIO } from './temario/index.js';
import { guia, idGuia, guiasDeNivel, nombreGuia, pistaDe, conMarca, sobra, facilDe, retoDe, medioDe, pasosHtml, ejemploHtml, ejemploVoz, temaNuevoHtml } from './guias/index.js';

// El contenido vive en js/temario/ y cómo se enseña cada tema, en js/guias/
export { TEMARIO };
export const inglesQ = generador(TEMARIO.ingles), mathQ = generador(TEMARIO.maths), lenQ = generador(TEMARIO.lengua), medioQ = generador(TEMARIO.medio);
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

// ---- Motor de lecciones ----
// 1) lo fallado otro día; 2) uno o dos temas nuevos del nivel: ejemplo resuelto, ejemplo a medio hacer y dos preguntas; 3) mezcla de lo ya explicado.
// Al fallar: pista y otro intento. Si vuelve a fallar: solución, una más fácil del mismo tema (refuerzo) y, después, otra parecida.
// Quien lleva bien un tema en la lección recibe al final su reto, que se puede saltar y no cuenta como fallo.
// Con la misión de inglés, una lección completa el plan de hoy.
const TOTAL = 10, SUBE = 5, REFUERZOS = 3;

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
const ID_GUIA = /^[a-z][a-zA-Z0-9]{0,24}$/;
export function paraRepasar(q) {
  if (!q || typeof q !== 'object' || !Array.isArray(q.options)) return null;
  const r = { prompt: sinHtml(q.prompt), correct: q.correct, options: q.options, why: q.why || '' };
  if (q.fig !== undefined) { if (!figuraOk(q.fig)) return null; r.fig = q.fig; }
  for (const [k, max] of [['lee', 500], ['decir', 500], ['tema', 40]]) if (q[k]) { if (typeof q[k] !== 'string' || !texto(q[k], max)) return null; r[k] = q[k]; }
  if (typeof q.guia === 'string' && ID_GUIA.test(q.guia)) r.guia = q.guia;
  if (q.idioma === 'en-GB') r.idioma = q.idioma;
  if (q.oir === true && r.decir) r.oir = true;
  if (q.alFinal === true) r.alFinal = true;
  const ok = r.prompt && texto(r.prompt) && texto(r.correct, 80) && texto(r.why, 300) && r.options.length >= 2 && r.options.length <= 4 && new Set(r.options.map(String)).size === r.options.length && r.options.every(o => texto(o, 80)) && r.options.map(String).includes(String(r.correct));
  return ok ? r : null;
}
// Preguntas que se quitaron o se corrigieron en la v3.22: si un niño tiene guardado un fallo de alguna, se olvida para que no vuelva
const RETIRADAS = new RegExp([
  // Lengua
  '^¿Cuál está bien escrita', '^¿Qué palabra (está bien escrita|empieza como)', '^¿En qué tiempo verbal', '^¿En qué modo está el verbo', '^¿Qué clase de palabra es «[^»]*»\\?$', '^¿Cuál es un (sustantivo|adjetivo|verbo)\\?', '^Necesito', 'voz pasiva',
  // Mates
  '√', 'raíz cuadrada', 'área del círculo',
  // Medio
  '^¿Cuál es la capital de', '^¿De qué (país|comunidad autónoma) es capital', 'está la provincia de', '^¿Qué planeta (es el número|va justo)', '^¿De qué material es una ventana', '^¿En qué continente está [^¿,]*\\?$', '^¿Qué tira a un imán', 'tarro de cristal', 'ponerse en el coche', 'nace de un renacuajo', '^¿Qué animal está en peligro',
  // Inglés
  '^¿Cuál es el pasado de «', '^¿De qué verbo es el pasado', ' (likes?|liking|lives?|living|______) (music|in Spain) every day', '^Look! (I|You|We) ', '^Have you ever eaten', '^Have you ever ______', '______ to Paris twice', '______ never seen snow', '^If (you ______ hard|it\'s sunny, we)', '^The (woman|book|town) ______ (lives|I)', '______ the answer\\.', '______ finished his homework', 'haven\'t finished ______',
].join('|'));
export const retirada = x => RETIRADAS.test(sinHtml(x).replace(/^§[^§]*§/, '').replace(/\|[^|]*$/, ''));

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
// Pregunta de un tema concreto (su guía), del nivel pedido o del más cercano por debajo que lo tenga
export function preguntaDeGuia(subject, lvl, id, vistas = []) {
  const v = new Set(vistas); let n = lvl, l = [];
  for (; n > 0 && !l.length; n--) l = TEMARIO[subject][n - 1].temas.filter(t => t[2] === id);
  if (!l.length) l = TEMARIO[subject].flatMap(x => x.temas).filter(t => t[2] === id);
  let q; for (let i = 0; i < 25; i++) { q = deTema(pick(l)); if (!v.has(huella(q))) break; }
  return q;
}
// Pregunta de lo que ya se ha explicado: casi siempre del nivel y a veces de los dos anteriores.
// Si del nivel no se ha explicado nada, devuelve una de su primer tema, y quien la pide enseña antes su ejemplo
export function preguntaVista(subject, lvl, guias, vistas = [], temaAnterior = '', estricto = false) {
  const v = new Set(vistas), sabe = n => n > 0 ? TEMARIO[subject][n - 1].temas.filter(t => guias.includes(t[2])) : [];
  const suyas = sabe(lvl), antes = estricto ? [] : [...sabe(lvl - 1), ...sabe(lvl - 2)], base = suyas.length ? suyas : TEMARIO[subject][lvl - 1].temas.slice(0, 1);
  let q, resto = null;
  for (let i = 0; i < 40; i++) {
    q = deTema(pick(antes.length && Math.random() < .25 ? antes : base));
    if (v.has(huella(q))) continue;
    if (q.tema !== temaAnterior || i > 15) return q;
    resto = resto || q;
  }
  return resto || q;
}
// Temas de un nivel que aún no se han explicado a este niño, en su orden
export const porEnsenar = (L, subject, lvl) => guiasDeNivel(subject, lvl).filter(id => !(L.guias[subject] || []).includes(id));
export const anotaGuias = (L, subject, ids) => { L.guias[subject] = [...new Set([...(L.guias[subject] || []), ...ids])]; };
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
  const niv = {}, miss = {}, hist = {}, rep = {}, vis = {}, guias = {}, curso = cursoActual();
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
  for (const k of materias) if (obj(o.guias) && Array.isArray(o.guias[k])) guias[k] = [...new Set(o.guias[k].filter(id => typeof id === 'string' && guia(k, id)))];
  if (o.miss && typeof o.miss === 'object') for (const k of Object.keys(o.miss)) if (/^[a-z]{3,12}$/.test(k) && Array.isArray(o.miss[k])) miss[k] = o.miss[k].filter(x => typeof x === 'string').map(sinHtml).filter(x => x && x.length <= 160 && !retirada(x)).slice(-20);
  if (o.rep && typeof o.rep === 'object') for (const k of Object.keys(TEMAS)) if (Array.isArray(o.rep[k])) rep[k] = o.rep[k].slice(-20).map(paraRepasar).filter(q => q && !retirada(q.prompt));
  return { lvl, niv, miss, rep, vis, guias, hist, day: typeof o.day === 'string' ? o.day : '', n: Number.isFinite(o.n) ? Math.max(0, o.n) : 0 };
}

const igual = (a, b) => String(a).replace(/[\s\u00a0]/g, '').replace('.', ',') === String(b).replace(/[\s\u00a0]/g, '');
// Orden de una lección: { tipo: 'repaso', q }, { tipo: 'medio' | 'tema', id } o { tipo: 'mezcla' }. nuevas: los temas que se explican hoy
export function planLeccion(L, subject, lvl, curso, fixed = false) {
  const repaso = fixed ? [] : (L.rep[subject] || []).slice(0, 3), nuevas = porEnsenar(L, subject, lvl).slice(0, curso <= 2 ? 1 : 2);
  const pasos = repaso.map(q => ({ tipo: 'repaso', q }));
  nuevas.forEach(id => pasos.push({ tipo: guia(subject, id).medio ? 'medio' : 'tema', id }, { tipo: 'tema', id }, { tipo: 'tema', id }));
  if (!nuevas.length) { // todo explicado: se centra en el tema del nivel que más cuesta y, si ninguno, en uno al azar
    const n = {}; for (const x of L.miss[subject] || []) { const t = temaDe(subject, x); n[t] = (n[t] || 0) + 1; }
    const l = shuffle(guiasDeNivel(subject, lvl)).sort((a, b) => (n[nombreGuia(subject, b)] || 0) - (n[nombreGuia(subject, a)] || 0)), id = l[0];
    pasos.push({ tipo: 'tema', id }, { tipo: 'tema', id }, { tipo: 'mezcla' }, { tipo: 'tema', id });
  }
  while (pasos.length < TOTAL) pasos.push({ tipo: 'mezcla' });
  return { pasos: pasos.slice(0, TOTAL), nuevas };
}

function quiz(el, back, title, iconKey, subject, curso, level) {
  const L = learnState(load()), n = cursoN(curso), big = n <= 2, tope = topeNivel(curso);
  const startLvl = level || L.lvl[subject] || startLevel(subject, curso);
  const fixed = !!level; // practicar un nivel concreto: sin adaptación y sin cambiar el nivel guardado
  let lvl = startLvl, asked = 0, solved = 0, firstTry = 0, run = 0, badRow = 0, refuerzos = 0, retoVisto = false, retoBien = 0, tema = '';
  const luego = [], ahora = []; // luego: las parecidas a las falladas, con su turno; ahora: el refuerzo, que va justo después
  const wrong = [], falladas = [], salidas = [], okFirst = new Set(), okClaves = new Set(), ensenados = [], bien = {}, mal = new Set();
  const { pasos, nuevas } = planLeccion(L, subject, startLvl, n, fixed);
  const sabe = () => [...(L.guias[subject] || []), ...ensenados], vistas = () => [...(L.vis[subject] || []), ...salidas.map(huella)];
  function nextQ() {
    if (ahora.length) return ahora.shift();
    if (luego.length && (luego[0].at <= asked || asked >= TOTAL)) return luego.shift().q;
    if (asked >= TOTAL) return reto();
    const x = pasos[asked++];
    let q = x.tipo === 'repaso' ? { ...x.q, otroDia: true } : x.tipo === 'medio' ? medioDe(subject, x.id, nombreGuia(subject, x.id)) : x.tipo === 'tema' ? preguntaDeGuia(subject, startLvl, x.id, vistas())
      : preguntaVista(subject, Math.min(lvl, startLvl), sabe(), vistas(), tema, fixed); // si sube de nivel, lo nuevo se explica en la próxima lección
    if (!q.guiada) salidas.push(q);
    tema = q.tema || '';
    return q;
  }
  function reto() {
    if (retoVisto) return null;
    retoVisto = true;
    const id = shuffle(Object.keys(bien)).filter(k => bien[k] >= 3 && !mal.has(k) && guia(subject, k).reto)[0];
    return id ? retoDe(subject, id, nombreGuia(subject, id)) : null;
  }
  const hud = () => `<div class="hud"><span>${artIcon(iconKey)} ${title} · ${cursoDeNivel(lvl)}.º</span><span>${run >= 3 ? artIcon('fire') + ' x' + run + ' · ' : ''}${artIcon('star')} ${firstTry + retoBien}</span></div><div class="lbar"><i style="width:${Math.round(solved / TOTAL * 100)}%"></i></div>`;
  function render() {
    const q = nextQ();
    if (!q) return finish();
    const id = idGuia(subject, q);
    // Un tema del que nunca se ha visto el ejemplo: primero se enseña. Lo fallado otro día ya se conoce, y tiene el botón del ejemplo
    if (id && !q.otroDia && !sabe().includes(id)) return ensena(id, q);
    pregunta(q, id);
  }
  function ensena(id, q) {
    ensenados.push(id);
    const g = guia(subject, id);
    el.innerHTML = `<section class="game-screen lesson leccion-nueva${big ? ' big' : ''}">${hud()}${temaNuevoHtml(subject, id)}<div class="row"><button id="say" class="say" aria-label="Escuchar">${artIcon('speaker')} Escuchar</button><button id="ya">Ahora tú</button></div></section>`;
    el.querySelector('#say').onclick = () => decir(ejemploVoz(g));
    el.querySelector('#ya').onclick = () => { decir([]); pregunta(q, id); window.scrollTo({ top: 0 }); };
    window.scrollTo({ top: 0 });
    avisa(ejemploVoz(g));
  }
  const nota = q => { const t = q.reto ? ['trophy', '¡Reto! Es más difícil. Si no sale, no pasa nada.'] : q.refuerzo ? ['seedling', 'Vamos con una más fácil de lo mismo.'] : q.guiada ? ['pencil', 'Esta está a medias. Acábala tú.'] : q.otra ? ['repeat', 'Otra parecida. ¡Ahora sí!'] : q.retry ? ['repeat', 'Vamos a repetir esta, ¡tú puedes!'] : q.otroDia ? ['repeat', 'Esta te costó otro día. ¡Seguro que ahora sale!'] : null; return t ? `<p class="hint">${artIcon(t[0])} ${t[1]}</p>` : ''; };
  function pregunta(q, id) {
    const g = guia(subject, id), opts = shuffle(q.options), teclado = q.escribir && n >= 3 && !q.retry && Math.random() < .4; // a veces se escribe el resultado: así no vale acertar por descarte
    const oir = q.decir && !q.guiada ? !q.alFinal : conVoz();
    let ayuda = false; // ya ha fallado una vez y ha visto la pista
    el.innerHTML = `<section class="game-screen lesson${big ? ' big' : ''}">${hud()}${nota(q)}${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<h2>${enunciado(q)}</h2>${figura(q.fig)}${q.pasos ? pasosHtml(q.pasos) : ''}${oir ? `<button id="say" class="say" aria-label="Escuchar">${artIcon('speaker')} Escuchar</button>` : ''}${teclado ? `<div class="teclado"><input id="num" inputmode="none" autocomplete="off" aria-label="Escribe el resultado" placeholder="Escribe el resultado"><div>${[...'1234567890,'].map(t => `<button data-t="${t}">${t}</button>`).join('')}<button data-t="x" aria-label="Borrar">⌫</button></div><button id="ok">Comprobar</button></div>` : `<div class="answers${largas(opts)}">${opts.map((o, k) => `<button class="answer" data-i="${k}">${o}</button>`).join('')}</div>`}<div id="feedback" class="fb" role="status" aria-live="polite"></div>${q.reto ? '<button id="saltar" class="ver-ejemplo">Hoy no</button>' : g && !q.guiada ? `<button id="ver" class="ver-ejemplo" aria-expanded="false">${artIcon('bulb')} Ver un ejemplo</button><div id="ejemplo" hidden></div>` : ''}</section>`;
    const $ = s => el.querySelector(s), di = () => q.guiada ? decir([paraVoz(q.prompt), ...q.pasos.map(paraVoz)]) : speak(paraDecir(q), q.idioma || 'es-ES');
    const sy = $('#say'); if (sy) sy.onclick = di;
    if (q.oir && !isMuted()) di();
    if ($('#saltar')) $('#saltar').onclick = finish;
    if ($('#ver')) $('#ver').onclick = () => { const c = $('#ejemplo'); if (!c.innerHTML) c.innerHTML = ejemploHtml(g); c.hidden = !c.hidden; $('#ver').setAttribute('aria-expanded', !c.hidden); if (!c.hidden) { c.scrollIntoView({ block: 'nearest' }); avisa(ejemploVoz(g)); } };
    const fb = $('#feedback'), ver = () => fb.scrollIntoView({ block: 'nearest' });
    // Primer fallo: una pista, y se puede volver a intentar. Con dos opciones no hay segundo intento: solo queda una
    const daPista = (b, dado) => {
      ayuda = true;
      const p = pistaDe(subject, q), fuera = p.quita && !teclado ? sobra(q.options, q.correct, dado) : null;
      el.querySelectorAll('.answer').forEach(x => { if (x === b || (fuera !== null && String(opts[+x.dataset.i]) === String(fuera))) { x.disabled = true; x.classList.add('fuera'); } });
      if (p.marca) $('.lee').innerHTML = conMarca(q);
      fb.className = 'fb pista'; fb.innerHTML = `${artIcon('bulb')} <span><b>Casi. Una pista:</b> ${p.texto}</span>`; ver();
      avisa(['Casi. Una pista.', paraVoz(p.texto)]);
    };
    const responde = (ok, b) => {
      el.querySelectorAll('.answer').forEach(x => { x.disabled = true; if (String(opts[+x.dataset.i]) === String(q.correct)) x.classList.add('ok'); });
      const ala = ok && !ayuda, suya = !q.extra && !q.retry; // suya: una de las diez de la lección
      if (!ok) b.classList.add('bad');
      if (id && !ala && !q.reto) mal.add(id);
      if (q.reto) { if (ok) retoBien = 1; }
      else if (suya) {
        if (ok) { solved++; badRow = 0; }
        if (ala) {
          firstTry++; run++; if (id) bien[id] = (bien[id] || 0) + 1;
          if (!q.guiada) { okFirst.add(entrada(q)); okClaves.add(clave(q)); }
          if (!fixed && run >= SUBE && lvl === startLvl && lvl < tope && nuevas.length === porEnsenar(L, subject, startLvl).length) lvl++; // como mucho, un nivel por lección, y con todos sus temas ya explicados
        } else {
          run = 0;
          if (!q.guiada) { wrong.push(entrada(q)); falladas.push(q); }
          if (!ok) {
            if (!fixed && ++badRow >= 2 && lvl > 1 && lvl >= startLvl) { lvl--; badRow = 0; }
            const vis = [...vistas(), huella(q)], cerca = () => preguntaDeGuia(subject, startLvl, id, vis);
            if (id && refuerzos < REFUERZOS) { refuerzos++; let f; for (let i = 0; i < 8 && (!f || huella(f) === huella(q)); i++) f = facilDe(subject, id, q.tema, cerca); ahora.push(f); }
            // En Mates, la misma cuenta con otros números; en lo demás, la misma pregunta, que es la que hay que recordar
            luego.push({ q: id && (subject === 'maths' || q.guiada) ? { ...cerca(), retry: true, otra: true } : { ...q, retry: true }, at: asked + 2 });
          }
        }
      } else if (q.retry) solved++;
      if (q.alFinal && q.decir && !isMuted()) speak(q.decir, q.idioma || 'es-ES');
      else if (!q.idioma) avisa([paraVoz(`${ok ? '¡Eso es!' : `Casi. La respuesta es ${sinPunto(q.correct)}.`} ${q.why || ''}`)]);
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${ok ? '' : `La respuesta es <b>${sinPunto(q.correct)}</b>. `}${q.why || ''}<button id="next">Continuar</button>`;
      el.querySelectorAll('.ver-ejemplo,#ejemplo').forEach(x => x.remove());
      $('.lbar i').style.width = Math.round(solved / TOTAL * 100) + '%';
      const nx = $('#next'); nx.onclick = render; nx.focus({ preventScroll: true }); ver();
    };
    el.querySelectorAll('.answer').forEach(b => b.onclick = () => { const v = String(opts[+b.dataset.i]), ok = v === String(q.correct); !ok && !ayuda && opts.length > 2 ? daPista(b, v) : responde(ok, b); });
    if (teclado) {
      const inp = $('#num'), ok = $('#ok');
      const comprueba = () => {
        if (ok.disabled || !/\d/.test(inp.value)) return;
        const acierta = igual(inp.value, q.correct);
        if (!acierta && !ayuda) { daPista(inp); inp.value = ''; return; }
        el.querySelectorAll('.teclado button').forEach(x => { x.disabled = true; }); inp.readOnly = true; inp.classList.add(acierta ? 'ok' : 'bad'); responde(acierta, inp);
      };
      el.querySelectorAll('[data-t]').forEach(t => t.onclick = () => { inp.value = t.dataset.t === 'x' ? inp.value.slice(0, -1) : (inp.value + t.dataset.t).slice(0, 12); });
      ok.onclick = comprueba; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); comprueba(); } };
    }
  }
  function finish() {
    const total = firstTry + retoBien, p = reward(total, subject), S = learnState(p), today = localDay();
    if (!fixed) S.lvl[subject] = lvl;
    S.miss[subject] = [...new Set([...(S.miss[subject] || []).filter(x => !okFirst.has(x)), ...wrong])].slice(-20);
    anotaRepaso(S, subject, falladas, okClaves);
    anotaVistas(S, subject, salidas);
    anotaGuias(S, subject, ensenados);
    S.hist[today] = (S.hist[today] || 0) + 1; Object.keys(S.hist).sort().slice(0, -14).forEach(k => delete S.hist[k]);
    p.learn = S;
    const plan = cierraPlan(p); save(p);
    const lvlLine = `<p>${artIcon('map')} ${cursoDeNivel(lvl)}.º: ${TEMARIO[subject][lvl - 1].nombre}${lvl > startLvl ? ' · ¡Subes de nivel!' : lvl < startLvl ? ' · Practicamos un poco más' : ''}</p>`;
    const nuevo = ensenados.length ? `Hoy has visto algo nuevo: ${[...new Set(ensenados.map(id => nombreGuia(subject, id)))].join(' · ')}` : '';
    const review = wrong.length ? `<p class="hint">Para repasar: ${[...new Set(wrong.map(x => temaDe(subject, x)))].join(' · ')}</p>` : '';
    el.innerHTML = `<section class="game-screen celebration"><div class="burst">${artIcon(iconKey)}</div><h2>¡Lección terminada!</h2>${nuevo ? `<p class="resumen">${artIcon('bulb')} ${nuevo}</p>` : ''}<p class="resumen">${resumen(TOTAL, firstTry)}</p>${retoBien ? `<p>${artIcon('trophy')} ¡Y te ha salido el reto!</p>` : ''}${lvlLine}${review}<p class="plan-linea">${artIcon('target')} ${textoPlan(p)}${plan ? ` +${PREMIO_PLAN} ${artIcon('star')}` : ''}</p><p>${artIcon('star')} +${total} · ${artIcon('coin')} +${total * 2} créditos · ${artIcon('stopwatch')} +${Math.min(10, total)} min de Friends Stars</p><button id="back">Volver</button></section>`;
    el.querySelector('#back').onclick = back;
    window.scrollTo({ top: 0 });
    avisa([nuevo, resumen(TOTAL, firstTry), textoPlan(p)]);
  }
  render();
}

export const inglesGame = (el, back, curso = '4', level) => quiz(el, back, 'Inglés', 'letters', 'ingles', curso, level);
export const mathsGame = (el, back, curso = '4', level) => quiz(el, back, 'Matemáticas', 'numbers', 'maths', curso, level);
export const lenguaGame = (el, back, curso = '4', level) => quiz(el, back, 'Lengua castellana', 'books', 'lengua', curso, level);
export const medioGame = (el, back, curso = '4', level) => quiz(el, back, 'Conocimiento del medio', 'globe', 'medio', curso, level);
