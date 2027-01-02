import { load, save, localDay, marcarDia, anota, sumarCreditos, cursoActual, cierraPlan, planHoy, textoPlan, resumen, usaRepaso, PREMIO_PLAN, sumaAciertos } from './progress.js';
import { icon as artIcon } from './art.js';
import { speak, decir, calla, hayVoz, paraVoz } from './speech.js';
import { conVoz, avisa, nivelVoz, JUSTO, TODO } from './voz.js';
import { isMuted } from './audio.js';
import { pide, reacciona, pantallaFinal } from './final.js';
import { materialDe, conDibujo } from './material.js';
import { LUGARES } from './valle.js';
import { shuffle, pick, may, generador, deTema, NIVELES, nivelOk } from './temario/util.js';
import { figura, figuraOk } from './temario/figuras.js';
import { TEMARIO } from './temario/index.js';
import { dominioOk, dominioInicial, temasDeNivel, estadoTema, aprendido, avanceTema, anotaRespuesta, nivelHecho, pendientes, repasoDeHoy, REPETIR } from './dominio.js';
import { separaMedio, TEM } from './migra.js';
import { aplOk, aplaza, aplazable, sinDar } from './aplaza.js';
import { preguntaAplaza, botonAplaza } from './aplaza-panel.js';
import { anotaDiplomas, DESTREZAS } from './destrezas.js';
import { botonPausa, pantallaPausa, guardaPausa, pausa, quitaPausa, idPausa } from './pausa.js';
import { reloj, esperado, letrasDe, proporcion, anotaRitmo, PRISA } from './ritmo.js';
import { ordenOk, palabrasDeFrase } from './temario/ordenar.js';
import { guia, idGuia, guiasDeNivel, nombreGuia, pistaDe, conMarca, sobra, facilDe, retoDe, medioDe, pasosHtml, ejemploHtml, ejemploVoz } from './guias/index.js';
import { cuento, cuentoVisto } from './cuentos/index.js';
import { botonMesa, mesaActiva } from './mesa.js';
import { cuentaDe, VECES, estadoNuevo, tecladoHtml, columnaActiva, columnaHtml, diagnostico, corrige, acertada, resuelta, elige } from './columna.js';
import { columnaGuiada, avanza } from './columna.js';
import { tocaGuiar, cuentaGuiada, pasosDe, completarDe, pasosGuiaHtml, pasosActivos, completarHtml, completarActivo, ROTULO } from './guiado.js';
import { explica, abreExplica } from './explica.js';
import { HERMANAS, RESUELVE, formaDe, huecos, partes, piezasDe, construida } from './formas.js';
import { guionNuevo, siguiente, aprendeDe, bases, cuantos, aMano as probMano, anotaSesion, segundosHoy, late, MINUTOS, MIN, MIN_LENGUA } from './sesion.js';
import { minutosDe } from './practica.js';
import { TITULO, grupoHtml, grupoActivo } from './formas-juego.js';

// El contenido vive en js/temario/ y cómo se enseña cada tema, en js/guias/
export { TEMARIO };
export const inglesQ = generador(TEMARIO.ingles), mathQ = generador(TEMARIO.maths), lenQ = generador(TEMARIO.lengua), naturaQ = generador(TEMARIO.natura), socialesQ = generador(TEMARIO.sociales);
const MATERIAS = Object.keys(TEMARIO);
const GEN = { ingles: inglesQ, maths: mathQ, lengua: lenQ, natura: naturaQ, sociales: socialesQ };
const cursoN = c => /^[1-6]$/.test(c) ? +c : 4;
export const startLevel = (s, c) => cursoN(c) * 2 - 1;
export const cursoDeNivel = n => Math.ceil(n / 2);
// Quien va sobrado puede llegar hasta el final del curso siguiente; más arriba, se cambia el curso
export const topeNivel = c => Math.min(NIVELES, cursoN(c) * 2 + 2);

function reward(score, subject, minutos) {
  const p = load();
  p.stars += score;
  p.playMinutes = (p.playMinutes || 0) + minutos;
  if (subject) p.played[subject] = (p.played[subject] || 0) + 1;
  marcarDia(p); anota(p, subject || 'repaso');
  save(p);
  sumarCreditos(score * 2);
  return p;
}

// ---- Motor de lecciones ----
// 1) hasta dos cosas que toca repasar; 2) uno o dos temas nuevos: ejemplo resuelto, ejemplo a medio hacer y dos preguntas; 3) los temas que aún no se saben, por turnos.
// Al fallar: pista y otro intento. Si vuelve a fallar: solución, una más fácil del mismo tema (refuerzo) y, después, otra parecida.
// Quien lleva bien un tema en la lección recibe al final su reto, que se puede saltar y no cuenta como fallo.
// Se sube de nivel cuando se han aprendido sus temas (js/dominio.js). La sesión de hoy (js/sesion.js) usa este mismo motor y elige cada pregunta según va respondiendo.
const TOTAL = 10, REFUERZOS = 3, FLOJA = 3, BUENA = 7; // floja: con 3 o menos a la primera se baja un nivel; buena: con 7 se vuelve al que tenía
const REPASO_PAGA = 2, FACIL_PAGA = 1 / 3; // estrellas por acierto: recordar vale el doble; practicar un nivel ya pasado, un tercio

const sinHtml = s => String(s).replace(/<[^>]*>/g, '').trim();
// Tema de una pregunta, para decir a la familia qué cuesta en vez de enseñar preguntas sueltas
// (las preguntas nuevas ya traen su tema; esto es para las que se guardaron antes de la v3.16)
const TEMAS = {
  ingles: [[/./, 'frases']],
  maths: [[/mitad|tercio|cuarto/, 'fracciones'], [/^\d+ \+/, 'sumas'], [/^\d+ −/, 'restas'], [/^\d+ ×/, 'tablas de multiplicar'], [/^\d+ ÷/, 'divisiones'], [/./, 'problemas']],
  lengua: [[/sílabas/, 'separar en sílabas'], [/plural/, 'plurales'], [/femenino/, 'femeninos'], [/[Aa]ntónimo/, 'antónimos (contrarios)'], [/[Ss]inónimo/, 'sinónimos'], [/escrita|tilde|signo/, 'ortografía'], [/./, 'gramática']],
  natura: [[/planta/, 'las plantas'], [/animal|huevos/, 'los animales'], [/^¿Qué hace|órgano|sentido/, 'el cuerpo humano'], [/./, 'la naturaleza']],
  sociales: [[/capital/, 'comunidades y capitales'], [/planeta|Luna|Sol /, 'el espacio'], [/./, 'el mundo y la historia']],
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
  for (const [k, max] of [['lee', 500], ['decir', 500], ['leido', 500], ['tema', 40], ['pista', 200]]) if (q[k]) { if (typeof q[k] !== 'string' || !texto(q[k], max)) return null; r[k] = q[k]; }
  if (typeof q.dibujo === 'string' && /^[a-z0-9:,? -]{0,60}$/.test(q.dibujo)) r.dibujo = q.dibujo;
  if (typeof q.guia === 'string' && ID_GUIA.test(q.guia)) r.guia = q.guia;
  if (Number.isInteger(q.nivel) && q.nivel >= 1 && q.nivel <= NIVELES) r.nivel = q.nivel;
  if (Number.isInteger(q.n) && q.n > 0) r.n = Math.min(q.n, REPETIR.length - 1); // veces que ya se ha recordado
  if (/^\d{4}-\d{2}-\d{2}$/.test(q.dia)) r.dia = q.dia; // cuándo toca; sin fecha, ya
  if (q.idioma === 'en-GB') r.idioma = q.idioma;
  if (q.oir === true && r.decir) r.oir = true;
  if (q.alFinal === true) r.alFinal = true;
  if (q.teclea === true) r.teclea = true;
  if (typeof q.ordena === 'string' && texto(q.ordena, 120) && ordenOk(q.ordena, q.correct)) r.ordena = q.ordena;
  const ok = r.prompt && texto(r.prompt) && texto(r.correct, 80) && texto(r.why, 300) && r.options.length >= 2 && r.options.length <= 4 && new Set(r.options.map(String)).size === r.options.length && r.options.every(o => texto(o, 80)) && r.options.map(String).includes(String(r.correct));
  return ok ? r : null;
}
// Preguntas que se quitaron o se corrigieron en la v3.22: si un niño tiene guardado un fallo de alguna, se olvida para que no vuelva
const RETIRADAS = new RegExp([
  // Lengua
  '^¿Cuál está bien escrita', '^¿Qué palabra (está bien escrita|empieza como)', '^¿En qué tiempo verbal', '^¿En qué modo está el verbo', '^¿Qué clase de palabra es «[^»]*»\\?$', '^¿Cuál es un (sustantivo|adjetivo|verbo)\\?', '^Necesito', 'voz pasiva',
  // Mates
  '√', 'raíz cuadrada', 'área del círculo',
  // Naturaleza y Sociales
  '^¿Cuál es la capital de', '^¿De qué (país|comunidad autónoma) es capital', 'está la provincia de', '^¿Qué planeta (es el número|va justo)', '^¿De qué material es una ventana', '^¿En qué continente está [^¿,]*\\?$', '^¿Qué tira a un imán', 'tarro de cristal', 'ponerse en el coche', 'nace de un renacuajo', '^¿Qué animal está en peligro',
  // Inglés
  '^¿Cuál es el pasado de «', '^¿De qué verbo es el pasado', ' (likes?|liking|lives?|living|______) (music|in Spain) every day', '^Look! (I|You|We) ', '^Have you ever eaten', '^Have you ever ______', '______ to Paris twice', '______ never seen snow', '^If (you ______ hard|it\'s sunny, we)', '^The (woman|book|town) ______ (lives|I)', '______ the answer\\.', '______ finished his homework', 'haven\'t finished ______',
].join('|'));
export const retirada = x => RETIRADAS.test(sinHtml(x).replace(/^§[^§]*§/, '').replace(/\|[^|]*$/, ''));

// Lo fallado vuelve mañana. Al recordarlo se espera más (REPETIR) y, tras la última vez, se olvida. Acertar antes de tiempo no cuenta
const MAX_REP = 30;
export function anotaRepaso(L, subject, falladas, acertadas = new Set()) {
  const m = new Map((L.rep[subject] || []).map(q => [clave(q), q])), hoy = localDay();
  acertadas.forEach(k => { const q = m.get(k); if (!q || (q.dia || '') > hoy) return; const n = (q.n || 0) + 1; if (n >= REPETIR.length) m.delete(k); else m.set(k, { ...q, n, dia: localDay(REPETIR[n]) }); });
  falladas.map(q => paraRepasar({ ...q, n: 0, dia: localDay(REPETIR[0]) })).filter(Boolean).forEach(q => { m.delete(clave(q)); m.set(clave(q), q); });
  L.rep[subject] = [...m.values()].slice(-MAX_REP);
}

// Últimas preguntas vistas (solo un número por pregunta), para no repetirlas hasta que pase un tiempo
const VISTAS = 120;
export const huella = q => { let h = 7; for (const ch of clave(q)) h = (h * 31 + ch.codePointAt(0)) | 0; return h; };
export const anotaVistas = (L, subject, qs) => { const n = qs.map(huella); L.vis[subject] = [...(L.vis[subject] || []).filter(x => !n.includes(x)), ...n].slice(-VISTAS); };
// Los temas del nivel que ya ha dado, con su nivel; si no queda ninguno, los del más cercano por debajo. no: los que aún no ha dado (js/aplaza.js)
function quedan(subject, lvl, no) {
  for (let n = lvl; n > 0; n--) { const l = TEMARIO[subject][n - 1].temas.filter(t => !no.has(t[2])); if (l.length) return l.map(t => [t, n]); }
  return TEMARIO[subject][lvl - 1].temas.map(t => [t, lvl]);
}
// Pregunta nueva: que no se haya visto hace poco y, si puede ser, de otro tema que la anterior
export function preguntaNueva(subject, lvl, vistas = [], temaAnterior = '', estricto = false, no = new Set()) {
  const v = new Set(vistas); let q, resto = null;
  for (let i = 0; i < 30; i++) {
    q = GEN[subject](lvl, estricto); if (no.has(q.guia)) { q = null; continue; }
    if (v.has(huella(q))) continue;
    if (q.tema !== temaAnterior || i > 12) return q;
    resto = resto || q;
  }
  return resto || q || deTema(...pick(quedan(subject, lvl, no)));
}
// Pregunta de un tema concreto (su guía), del nivel pedido o del más cercano por debajo que lo tenga
export function preguntaDeGuia(subject, lvl, id, vistas = []) {
  const v = new Set(vistas), en = n => TEMARIO[subject][n - 1].temas.filter(t => t[2] === id);
  let n = lvl, q; while (n > 0 && !en(n).length) n--;
  if (!n) n = TEMARIO[subject].findIndex(x => x.temas.some(t => t[2] === id)) + 1;
  for (let i = 0; i < 25; i++) { q = deTema(pick(en(n)), n); if (!v.has(huella(q))) break; }
  return q;
}
// Pregunta de lo que ya se ha explicado: casi siempre del nivel y a veces de los dos anteriores.
// Si del nivel no se ha explicado nada, devuelve una de su primer tema, y quien la pide enseña antes su ejemplo
export function preguntaVista(subject, lvl, guias, vistas = [], temaAnterior = '', estricto = false, no = new Set()) {
  const v = new Set(vistas), sabe = n => n > 0 ? TEMARIO[subject][n - 1].temas.filter(t => guias.includes(t[2]) && !no.has(t[2])).map(t => [t, n]) : [];
  const suyas = sabe(lvl), antes = estricto ? [] : [...sabe(lvl - 1), ...sabe(lvl - 2)], base = suyas.length ? suyas : [quedan(subject, lvl, no)[0]];
  let q, resto = null;
  for (let i = 0; i < 40; i++) {
    q = deTema(...pick(antes.length && Math.random() < .25 ? antes : base));
    if (v.has(huella(q))) continue;
    if (q.tema !== temaAnterior || i > 15) return q;
    resto = resto || q;
  }
  return resto || q;
}
// Temas de un nivel que aún no se han explicado a este niño, en su orden
export const porEnsenar = (L, subject, lvl) => { const no = sinDar(L, subject); return guiasDeNivel(subject, lvl).filter(id => !(L.guias[subject] || []).includes(id) && !no.has(id)); };
export const anotaGuias = (L, subject, ids) => { L.guias[subject] = [...new Set([...(L.guias[subject] || []), ...ids])]; };
export const sinPunto = s => String(s).replace(/\.$/, '');
// Las respuestas largas van en una columna en el móvil y con letra más pequeña
export const largas = opts => opts.some(o => String(o).length > 14) ? ' largas' : '';
// Sin voz en el navegador, las preguntas de escuchar enseñan el texto
export { hayVoz };
export const enunciado = q => q.oir && !hayVoz() ? q.leido || q.prompt.replace('Escucha.', `«${q.decir}».`) : q.prompt;
// Con un hueco dentro de una palabra («m_sa») se dice la palabra entera: el niño oye el sonido que tiene que buscar
const sinHueco = q => /^\p{L}{1,3}$/u.test(q.correct) ? q.prompt.replace(/(?<=\p{L})_+|_+(?=\p{L})/gu, String(q.correct).toLowerCase()) : q.prompt;
// El enunciado de una pregunta con la voz que le toca: Emma si está en inglés y Vera si está en español
// Lo que se escucha ya lo dice Emma: en voz alta solo va lo que hay que hacer
const ORDEN_OIDO = q => /[¿]/.test(q.prompt) ? paraVoz(q.prompt) : q.prompt.startsWith('Escucha y completa') ? 'Escucha y completa.' : 'Escucha.';
export const enunciadoVoz = q => q.leido ? [ORDEN_OIDO(q), 'es-ES'] : q.idioma && /[a-z]/i.test(q.prompt) && !/[áéíóúñ¿¡]|(?<!\p{L})(el|la|los|las|de|del|que|un|una|en|con|es|se|por|para|y)(?!\p{L})/iu.test(q.prompt.replace(/\([^()]*\)\s*$/, '')) ? [paraVoz(sinHueco(q)), 'en-GB'] : [paraVoz(sinHueco(q)), 'es-ES'];
export const paraDecir = q => q.decir || paraVoz([q.lee, sinHueco(q)].filter(Boolean).join(' '));

// Niveles que ha pasado en la app: los que hay entre el primero de cada curso y el que tiene ahora
export function superados(L, s) {
  const l = new Set();
  for (const c of Object.keys(L.niv)) for (let n = startLevel(s, c); n < (L.niv[c][s] || 0); n++) l.add(n);
  return [...l].sort((a, b) => a - b);
}
// Si el nivel de ahora está hecho, pasa al siguiente. Cambia L y dice si ha subido
export function subeNivel(L, subject, curso, tope = topeNivel(curso)) {
  const n = L.lvl[subject] || startLevel(subject, curso);
  if (n >= tope || (L.alto[curso] || {})[subject] > n || !nivelHecho(L.dom, subject, n, sinDar(L, subject))) return false; // si había bajado, vuelve con una lección, no aquí
  L.lvl[subject] = n + 1;
  return true;
}
// Si hoy toca repasar algo y si ya se ha hecho (para el plan de hoy)
usaRepaso(p => { const L = learnState(p), hecho = L.rdia === localDay(); return { hecho, toca: hecho || MATERIAS.some(m => pendientes(L, m).length) }; });

// Estado de aprendizaje guardado en el progreso (se valida: puede venir de un archivo importado)
export function learnState(p) {
  const o = separaMedio(p.learn && typeof p.learn === 'object' && !Array.isArray(p.learn) ? p.learn : {}); // lo de «Medio» se reparte la primera vez
  const niv = {}, alto = {}, miss = {}, hist = {}, rep = {}, vis = {}, guias = {}, cuentos = {}, curso = cursoActual();
  if (o.hist && typeof o.hist === 'object') for (const k of Object.keys(o.hist)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Number.isFinite(o.hist[k])) hist[k] = Math.max(0, Math.min(99, Math.round(o.hist[k])));
  // Un nivel por materia y curso: al cambiar de curso se empieza en el suyo, y si se vuelve, sigue donde estaba
  const obj = x => x && typeof x === 'object' && !Array.isArray(x), materias = Object.keys(TEMAS);
  if (obj(o.niv)) { for (const c of '123456') if (obj(o.niv[c])) { niv[c] = {}; for (const k of materias) if (Number.isFinite(o.niv[c][k])) niv[c][k] = nivelOk(o.niv[c][k]); } }
  else if (obj(o.lvl)) { // niveles de antes de la v3.16 (1-8): se conserva si iba por delante o por detrás de su curso
    niv[curso] = {};
    for (const k of materias) if (Number.isFinite(o.lvl[k])) { const antes = k === 'maths' ? +curso : [1, 1, 2, 3, 4, 5][curso - 1]; niv[curso][k] = nivelOk(startLevel(k, curso) + Math.max(-2, Math.min(1, o.lvl[k] - antes))); }
  }
  const lvl = niv[curso] || (niv[curso] = {});
  // El nivel más alto al que llegó en cada curso, si ahora está en uno más bajo: vuelve a él con una buena lección
  if (obj(o.alto)) for (const c of '123456') if (obj(o.alto[c])) for (const k of materias) if (Number.isFinite(o.alto[c][k]) && nivelOk(o.alto[c][k]) > (niv[c] && niv[c][k] || NIVELES)) (alto[c] = alto[c] || {})[k] = nivelOk(o.alto[c][k]);
  for (const k of materias) if (obj(o.vis) && Array.isArray(o.vis[k])) vis[k] = o.vis[k].filter(Number.isInteger).slice(-VISTAS);
  for (const k of materias) if (obj(o.guias) && Array.isArray(o.guias[k])) guias[k] = [...new Set(o.guias[k].filter(id => typeof id === 'string' && guia(k, id)))];
  for (const k of materias) if (obj(o.cuentos) && Array.isArray(o.cuentos[k])) cuentos[k] = [...new Set(o.cuentos[k].filter(id => typeof id === 'string' && cuento(k, id)))]; // los que ya ha visto, por su tema
  if (o.miss && typeof o.miss === 'object') for (const k of Object.keys(o.miss)) if (/^[a-z]{3,12}$/.test(k) && Array.isArray(o.miss[k])) miss[k] = o.miss[k].filter(x => typeof x === 'string').map(sinHtml).filter(x => x && x.length <= 160 && !retirada(x)).slice(-20);
  if (o.rep && typeof o.rep === 'object') for (const k of Object.keys(TEMAS)) if (Array.isArray(o.rep[k])) rep[k] = o.rep[k].slice(-MAX_REP).map(paraRepasar).filter(q => q && !retirada(q.prompt));
  const dom = obj(o.dom) ? dominioOk(o.dom) : dominioInicial(Object.fromEntries(materias.map(k => [k, superados({ niv }, k)])));
  return { tem: TEM, lvl, niv, alto, dom, rdia: typeof o.rdia === 'string' ? o.rdia : '', sdia: typeof o.sdia === 'string' ? o.sdia : '', sque: o.sque === 'lectura' ? 'lectura' : '', apl: aplOk(o.apl, materias), miss, rep, vis, guias, cuentos, hist, day: typeof o.day === 'string' ? o.day : '', n: Number.isFinite(o.n) ? Math.max(0, o.n) : 0 };
}

const igual = (a, b) => String(a).replace(/[\s\u00a0]/g, '').replace('.', ',') === String(b).replace(/[\s\u00a0]/g, '');
// Temas de una materia que está aprendiendo (enMarcha) y los de su curso que se añadieron después y aún no se le han explicado (atras)
function deCamino(L, subject, lvl, curso, fixed = false) {
  const no = sinDar(L, subject), va = x => !no.has(x.id), guias = L.guias[subject] || [], temas = temasDeNivel(subject, lvl).filter(va), estado = x => estadoTema(L.dom, subject, x);
  // En marcha: explicados y aún sin aprender, también si quedó alguno del nivel anterior. Primero los más avanzados
  // Los temas de su curso que se añadieron cuando ya había pasado su nivel (los de 2.º en la v3.35, los de 1.º en la v3.36, los de 3.º en la v3.38, los de 4.º en la v3.40, los de 5.º en la v3.41 y los de 6.º en la v3.42) también se explican, antes que los del nivel
  const primero = startLevel(subject, String(curso)), anteriores = fixed ? [] : [...Array(Math.max(0, lvl - primero))].flatMap((_, i) => temasDeNivel(subject, primero + i));
  const atras = anteriores.some(x => estado(x).n) ? anteriores.filter(x => va(x) && x.t[3] && !estado(x).n && !guias.includes(x.id)) : [];
  const enMarcha = [...temas, ...(fixed || lvl < 2 ? [] : [...new Set([...temasDeNivel(subject, lvl - 1), ...anteriores.filter(x => x.t[3])])].filter(x => va(x) && estado(x).v && x.t[3] !== 'ext'))].filter(x => guias.includes(x.id) && !aprendido(L.dom, subject, x)).sort((a, b) => avanceTema(estado(b)) - avanceTema(estado(a)));
  return { enMarcha, atras };
}
// Orden de una lección: { tipo: 'repaso', q }, { tipo: 'sabido', id, nivel }, { tipo: 'medio' | 'tema', id } o { tipo: 'mezcla' }. nuevas: los temas que se explican hoy
export function planLeccion(L, subject, lvl, curso, fixed = false) {
  const pasos = fixed ? [] : pendientes(L, subject).slice(0, 2), guias = L.guias[subject] || [];
  const { enMarcha, atras } = deCamino(L, subject, lvl, curso, fixed);
  // Nada nuevo mientras haya varios temas a medias: dos en 1.º y 2.º, cuatro en los demás
  const [max, cupo] = curso <= 2 ? [1, 2] : [2, 4], nuevas = [...new Set([...atras.map(x => x.id), ...porEnsenar(L, subject, lvl)])].slice(0, Math.max(0, Math.min(max, cupo - enMarcha.length)));
  const deNueva = id => { const x = atras.find(y => y.id === id); return { tipo: 'tema', id, ...(x ? { nivel: x.nivel } : {}) }; };
  nuevas.forEach(id => pasos.push(guia(subject, id).medio ? { tipo: 'medio', id } : deNueva(id), deNueva(id), deNueva(id)));
  const turno = [...enMarcha.slice(0, 3).map(x => ({ tipo: 'tema', id: x.id, nivel: x.nivel })), ...nuevas.map(deNueva)];
  if (enMarcha.length) for (let i = 0; pasos.length < TOTAL - 1; i++) pasos.push(turno[i % turno.length]);
  else if (nuevas.length) for (let i = 0; pasos.length < TOTAL - 1; i++) pasos.push(i % 2 ? { tipo: 'mezcla' } : turno[(i / 2) % turno.length]);
  else { // todo aprendido: el tema del nivel que más cuesta y, si ninguno, uno al azar
    const n = {}; for (const x of L.miss[subject] || []) { const t = temaDe(subject, x); n[t] = (n[t] || 0) + 1; }
    const id = shuffle([...new Set(quedan(subject, lvl, sinDar(L, subject)).map(([t]) => t[2]))]).sort((a, b) => (n[nombreGuia(subject, b)] || 0) - (n[nombreGuia(subject, a)] || 0))[0];
    pasos.push({ tipo: 'tema', id }, { tipo: 'tema', id }, { tipo: 'mezcla' }, { tipo: 'tema', id });
  }
  while (pasos.length < TOTAL) pasos.push({ tipo: 'mezcla' });
  return { pasos: pasos.slice(0, TOTAL), nuevas };
}

const ORTO = new Set(DESTREZAS.lengua.filter(d => ['ortografia', 'tildes'].includes(d[0])).flatMap(d => d[2].split(' ')));
// De qué puede salir la parte de Lengua del día de Lectura: lo mismo que la de Mates, con la ortografía por delante y sin la lectura, que ya se ha hecho antes (js/lectura-juego.js)
function temasLengua(L, curso) {
  const m = 'lengua', lvl = L.lvl[m] || startLevel(m, String(curso)), { enMarcha, atras } = deCamino(L, m, lvl, curso), no = sinDar(L, m), va = x => x.id !== 'lectura' && !no.has(x.id), orto = x => ORTO.has(x.id), sale = x => ({ mat: m, x, clase: orto(x) ? 'orto' : 'marcha' });
  const marcha = enMarcha.filter(va), nuevo = [...atras.map(x => ({ id: x.id, nivel: x.nivel })), ...porEnsenar(L, m, lvl).filter(id => !atras.some(x => x.id === id)).map(id => ({ id, nivel: lvl }))].filter(va).sort((a, b) => orto(b) - orto(a));
  const nuevas = marcha.length < (curso <= 2 ? 2 : 4) ? nuevo.slice(0, 1).map(x => ({ ...x, medio: !!guia(m, x.id).medio })) : [], hay = new Set([...marcha.map(x => x.id), ...nuevas.map(x => x.id)]);
  const antes = [lvl, lvl - 1, lvl - 2].filter(n => n > 0).flatMap(n => temasDeNivel(m, n)).filter((x, i, l) => va(x) && !hay.has(x.id) && l.findIndex(y => y.id === x.id) === i), sabidos = antes.filter(x => aprendido(L.dom, m, x) && (L.guias[m] || []).includes(x.id)).map(x => ({ mat: m, x, clase: 'sabido' }));
  const faciles = antes.filter(x => x.nivel < lvl && x.t[3] !== 'ext' && !aprendido(L.dom, m, x)).slice(0, 4).map(x => ({ mat: m, x })), temas = [...marcha.map(sale), ...sabidos];
  return { nuevas, faciles, temas: temas.length ? temas : temasDeNivel(m, lvl).filter(x => va(x) && (!nuevas.length || (L.guias[m] || []).includes(x.id))).map(x => ({ mat: m, x, clase: 'sabido' })) };
}
// De qué puede salir la parte de Mates de la sesión: los temas que está aprendiendo, los ya sabidos de su nivel y del anterior y, si caben, uno o dos nuevos
export function temasSesion(L, curso, mat = 'maths') {
  if (mat === 'lengua') return temasLengua(L, curso);
  const de = m => { const lvl = L.lvl[m] || startLevel(m, String(curso)); return { lvl, ...deCamino(L, m, lvl, curso) }; }, M = de('maths'), I = de('ingles');
  const cabe = Math.max(0, Math.min(2, (curso <= 2 ? 2 : 4) - M.enMarcha.length)), marcha = [...M.enMarcha.map(x => ({ mat: 'maths', x, clase: 'marcha' })), ...I.enMarcha.map(x => ({ mat: 'ingles', x, clase: 'marcha' }))];
  const nuevas = [...M.atras.map(x => ({ id: x.id, nivel: x.nivel })), ...porEnsenar(L, 'maths', M.lvl).filter(id => !M.atras.some(x => x.id === id)).map(id => ({ id, nivel: M.lvl }))].slice(0, cabe).map(x => ({ ...x, medio: !!guia('maths', x.id).medio }));
  const no = sinDar(L, 'maths'), suyos = n => temasDeNivel('maths', n).filter(x => !no.has(x.id)), sabidos = [M.lvl, M.lvl - 1].filter(n => n > 0).flatMap(suyos).filter((x, i, l) => aprendido(L.dom, 'maths', x) && (L.guias.maths || []).includes(x.id) && l.findIndex(y => y.clave === x.clave) === i).map(x => ({ mat: 'maths', x, clase: 'sabido' }));
  const temas = [...marcha, ...sabidos];
  const hay = new Set([...temas.map(t => t.x.id), ...nuevas.map(x => x.id)]), faciles = M.lvl > 1 ? suyos(M.lvl - 1).filter(x => x.t[3] !== 'ext' && !hay.has(x.id)).slice(0, 4).map(x => ({ mat: 'maths', x })) : [];
  return { nuevas, faciles, temas: temas.length ? temas : (l => l.length ? l : quedan('maths', M.lvl, no).map(([t, n]) => temasDeNivel('maths', n).find(x => x.t === t)))(suyos(M.lvl)).filter(x => !nuevas.length || (L.guias.maths || []).includes(x.id)).map(x => ({ mat: 'maths', x, clase: 'sabido' })) };
}

// Una lección de una materia o, sin materia, el repaso de hoy, que mezcla todas. diaria: la segunda parte de la sesión de hoy (js/sesion.js), de Mates o, tras leer, de Lengua. previo: lo hecho antes, en memoria y lógica o en Lectura
function quiz(el, back, title, iconKey, subject, curso, level, diaria = false, previo = null) {
  const L = learnState(load()), n = cursoN(curso), big = n <= 2, mixto = !subject, matDe = q => q.mat || subject;
  // Si se dejó a medias, sigue por donde iba (salvo que una versión nueva haya quitado alguno de sus temas)
  const deLengua = diaria && subject === 'lengua', idP = deLengua ? 'lectura' : diaria ? 'sesion' : idPausa(subject, level), guardada = pausa(idP), e = guardada && guardada.e.pasos.every(x => !x.id || guia(x.mat || subject, x.id)) ? guardada.e : null;
  const startLvl = e ? e.startLvl : mixto ? 0 : level || L.lvl[subject] || startLevel(subject, curso);
  const fixed = !!level; // practicar un nivel concreto: sin adaptación y sin cambiar el nivel guardado
  let lvl = startLvl, asked = 0, solved = 0, firstTry = 0, puntos = 0, badRow = 0, refuerzos = 0, retoVisto = false, retoBien = 0, tema = '';
  const luego = [], ahora = []; // luego: las parecidas a las falladas, con su turno; ahora: el refuerzo, que va justo después
  const respuestas = [], salidas = [], ensenados = [], bien = {}, mal = new Set(); // respuestas: { m, q, ala } de las preguntas de la lección, sin las de ayuda
  const { pasos } = e ? e : diaria ? { pasos: [] } : mixto ? { pasos: repasoDeHoy(L) } : planLeccion(L, subject, startLvl, n, fixed);
  // La sesión no lleva los pasos hechos: G es su guion, que se corrige con cada respuesta. Lo que se puede preguntar no cambia mientras dura
  const P0 = diaria && load(); let S0 = diaria && temasSesion(L, n, subject); const base = diaria && bases(P0), G = e ? e.G : diaria && guionNuevo(L, S0.nuevas, subject), empezo = !e ? segundosHoy() : guardada.dia === localDay() ? e.empezo : segundosHoy() - Math.max(0, (guardada.s || 0) - e.empezo); // si sigue otro día, con lo que ya llevaba
  let total = e ? e.total || pasos.length : diaria ? cuantos(P0, n, segundosHoy(), subject) : pasos.length;
  const sabe = () => [...(L.guias[subject] || []), ...ensenados], vistas = (m = subject) => [...(L.vis[m] || []), ...salidas.filter(q => matDe(q) === m).map(huella)];
  const minutosTope = diaria ? 15 : 10;
  let contado = false; // el cuento de un tema que ya conocía de antes de haber cuentos: uno por lección
  let prisas = 0, sigue = null, apartados = 0, avisado = false; // apartados: temas que hoy ha dicho que aún no ha dado; avisado: toca decirle que se ha guardado
  // prisas: fallos seguidos sin tiempo de haber leído; sigue: la pregunta que se dejó a medias
  if (e) { previo = e.previo || null; ({ lvl, asked, solved, firstTry, puntos, badRow, refuerzos, retoVisto, retoBien, tema, sigue } = e); apartados = e.apartados || 0; luego.push(...e.luego); ahora.push(...e.ahora); respuestas.push(...e.respuestas); salidas.push(...e.salidas); ensenados.push(...e.ensenados); Object.assign(bien, e.bien); e.mal.forEach(k => mal.add(k)); }
  // q: la pregunta en pantalla, o nada si ya está respondida; como: { modo, pista, dado } para volver a verla igual
  const guarda = (q = null, como = {}) => guardaPausa(idP, solved, total, { startLvl, pasos, G, previo, empezo, total, lvl, asked, solved, firstTry, puntos, badRow, refuerzos, retoVisto, retoBien, tema, apartados, luego, ahora, respuestas, salidas, ensenados, bien, mal: [...mal], sigue: q && { q, ...como } });
  const activaPausa = () => { el.querySelector('#pausa').onclick = () => pantallaPausa(el, { icono: artIcon(iconKey), hechas: solved, total, seguir: () => quiz(el, back, title, iconKey, subject, curso, level, diaria, previo), salir: back }); };
  const nivelDe = q => q.nivel || startLvl || L.lvl[matDe(q)] || startLevel(matDe(q), curso);
  const estrellas = () => (fixed ? Math.ceil(firstTry * FACIL_PAGA) : puntos) + retoBien + (previo ? previo.estrellas : 0);
  // Los temas explicados hoy entran en el sorteo en cuanto acaban sus primeras preguntas
  const temasDeHoy = () => S0.nuevas.filter(x => (G.vistas || []).includes(x.id)).map(({ id, nivel }) => ({ mat: subject, clase: 'marcha', x: temasDeNivel(subject, nivel).find(t => t.id === id) }));
  function nextQ() {
    if (ahora.length) return ahora.shift();
    if (luego.length && (luego[0].at <= asked || asked >= total)) return luego.shift().q;
    if (asked >= total) return mixto ? null : reto();
    // Pasados los 15 minutos no se empieza ninguna más
    if (diaria && asked >= (deLengua ? MIN_LENGUA : MIN) && !G.cola.length && segundosHoy() >= MINUTOS * 60) { total = asked; return nextQ(); }
    const x = diaria ? siguiente(G, { L, base, temas: [...S0.temas, ...temasDeHoy()], faciles: S0.faciles, i: asked, total }) : pasos[asked];
    if (!x) { total = asked; return nextQ(); }
    asked++;
    let q = x.tipo === 'repaso' ? { ...x.q, otroDia: true, mat: x.mat } : x.tipo === 'sabido' ? { ...preguntaDeGuia(x.mat, x.nivel, x.id, vistas(x.mat)), sabido: true, mat: x.mat } : x.tipo === 'medio' ? medioDe(subject, x.id, nombreGuia(subject, x.id)) : x.tipo === 'tema' ? preguntaDeGuia(x.mat || subject, x.nivel || startLvl, x.id, vistas(x.mat))
      : preguntaVista(subject, Math.min(lvl, startLvl), sabe(), vistas(), tema, fixed, sinDar(L, subject));
    if (diaria) { q.mat = x.mat; if (x.p) { q.p = x.p; q.mano = probMano(x.p); } }
    if (!q.guiada) salidas.push(q);
    tema = q.tema || '';
    return q;
  }
  function reto() {
    if (retoVisto) return null;
    retoVisto = true;
    const id = shuffle(Object.keys(bien)).filter(k => bien[k] >= (L.dom[subject][`${startLvl}:${k}`]?.n ? 1 : 3) && !mal.has(k) && guia(subject, k).reto)[0];
    return id ? retoDe(subject, id, nombreGuia(subject, id)) : null;
  }
  // ---- «Aún no lo he dado» (js/aplaza.js) ----
  const APARTA = 3; // como mucho en una lección: si no, sería una forma de saltárselo todo
  const fuera = (m, id) => !!id && sinDar(L, m).has(id), qFuera = q => fuera(matDe(q), idGuia(matDe(q), q)), puedeApartar = (q, id) => !q.reto && apartados < APARTA && aplazable(L, matDe(q), id);
  // Quita de lo que queda hoy los temas aplazados y pone otra cosa en su lugar. q: la pregunta que había en pantalla, si es de uno de ellos
  function quitaApartados(q = null) {
    const suya = !!q && !q.extra && !q.retry, caen = luego.filter(x => qFuera(x.q)).length;
    luego.splice(0, luego.length, ...luego.filter(x => !qFuera(x.q))); ahora.splice(0, ahora.length, ...ahora.filter(x => !qFuera(x)));
    respuestas.splice(0, respuestas.length, ...respuestas.filter(r => !qFuera(r.q))); ensenados.splice(0, ensenados.length, ...ensenados.filter(id => !fuera(subject, id)));
    solved += caen + (q && q.retry ? 1 : 0); badRow = 0; // las repeticiones que ya no hacen falta se dan por hechas
    if (suya) asked--;
    const suL = { ...L, guias: { ...L.guias, ...(mixto ? {} : { [subject]: sabe() }) } };
    if (diaria) {
      S0 = temasSesion(suL, n, subject); G.vistas = (G.vistas || []).filter(id => !fuera(subject, id));
      G.nuevas = S0.nuevas.filter(x => !G.vistas.includes(x.id)); G.cola = G.cola.filter(c => !fuera(c.mat, c.id)); G.repasos = G.repasos.filter(r => !fuera(r.mat, r.id || idGuia(r.mat, r.q)));
      return;
    }
    const resto = pasos.slice(asked + (suya ? 1 : 0)).filter(x => !fuera(x.mat || subject, x.id || (x.q && idGuia(x.mat, x.q))));
    pasos.length = asked;
    if (!mixto) {
      const faltan = total - asked - resto.length, plan = planLeccion(suL, subject, startLvl, n, fixed), otros = plan.pasos.filter(x => !['repaso', 'sabido'].includes(x.tipo) && (faltan >= 3 || !plan.nuevas.includes(x.id))).slice(0, Math.max(0, faltan)); // un tema nuevo, solo si caben sus tres ejercicios
      pasos.push(...otros, ...Array.from({ length: Math.max(0, faltan - otros.length) }, () => ({ tipo: 'mezcla' })));
    }
    pasos.push(...resto); if (mixto) total = pasos.length;
  }
  function aparta(q, id) {
    const m = matDe(q), p = load(), S = learnState(p); calla();
    for (const l of [S, L]) aplaza(l, m, id, nivelDe(q));
    p.learn = S; save(p); apartados++; avisado = true; quitaApartados(q);
    if (mixto && !total) { quitaPausa(idP); return back(); }
    render(); window.scrollTo({ top: 0 });
  }
  const pideApartar = (q, id) => preguntaAplaza(matDe(q), id, () => aparta(q, id));
  const hud = () => `<div class="hud">${botonPausa}<span>${artIcon(iconKey)} ${title}${mixto || diaria ? '' : ` · ${cursoDeNivel(startLvl)}.º`}</span><span>${artIcon('star')} ${estrellas()}</span></div><div class="lbar"><i style="width:${Math.round(solved / total * 100)}%"></i></div>`;
  function render() {
    const como = sigue || {}, q = como.q || nextQ(); sigue = null;
    if (!q) return finish();
    const id = idGuia(matDe(q), q);
    guarda(q, como);
    // Un tema que nunca se ha explicado: primero se enseña. Lo que toca repasar ya se conoce, y tiene los botones para volver a verlo
    if (id && matDe(q) === subject && !q.otroDia && !q.sabido) {
      if (!sabe().includes(id)) return ensena(id, q, como.ex);
      if (!fixed && !contado && como.modo === undefined && !q.extra && !q.guiada && !q.retry && (como.ex || cuento(subject, id) && !cuentoVisto(learnState(load()), subject, id)) && !yaSabe(q, id)) { contado = true; return ensena(id, q, como.ex); }
    }
    pregunta(q, id, como);
  }
  const yaSabe = (q, id) => { const x = temasDeNivel(subject, nivelDe(q)).find(t => t.id === id); return !!x && !!estadoTema(L.dom, subject, x).n; };
  // ex: por dónde iba, si se paró a mitad: { i: pantalla, c: si iba con cuento }
  function ensena(id, q, ex) {
    const conCuento = ex ? ex.c : !cuentoVisto(learnState(load()), subject, id);
    el.innerHTML = `<section class="game-screen lesson leccion-nueva${big ? ' big' : ''}">${hud()}<div id="explica"></div></section>`; activaPausa();
    explica(el.querySelector('#explica'), subject, id, { conCuento, desde: ex && ex.i, alPaso: i => guarda(q, { ex: { i, c: conCuento } }), aplaza: puedeApartar(q, id) ? () => pideApartar(q, id) : null, fin: () => { if (!sabe().includes(id)) ensenados.push(id); pregunta(q, id); window.scrollTo({ top: 0 }); } });
  }
  // ¿Va guiada, con huecos que rellenar? (js/guiado.js) Al empezar un tema, tras un fallo y en la que se repite
  const conApoyo = (q, id) => {
    const m = matDe(q); if (!id || q.guiada || q.reto) return false; if (q.extra || q.retry) return true;
    const x = temasDeNivel(m, nivelDe(q)).find(t => t.id === id); return tocaGuiar(x ? estadoTema(L.dom, m, x) : { n: 0, r: [] }, respuestas.filter(r => r.m === m && idGuia(m, r.q) === id).map(r => r.ala));
  };
  const dichos = new Set(); // qué rótulos ya se han leído: cada uno, una vez por lección
  const nota = q => { const t = avisado ? ['seedling', 'Guardado para más adelante. Vamos con otra cosa.'] : q.reto ? ['trophy', '¡Reto! Es más difícil. Si no sale, no pasa nada.'] : q.refuerzo ? ['seedling', 'Vamos con una más fácil de lo mismo.'] : q.guiada ? ['pencil', 'Esta está a medias. Acábala tú.'] : q.otra ? ['repeat', 'Otra parecida. ¡Ahora sí!'] : q.retry ? ['repeat', 'Vamos a repetir esta, ¡tú puedes!'] : q.otroDia ? ['repeat', q.n ? 'Esta ya te salió otro día. ¿Te acuerdas?' : 'Esta te costó otro día. ¡Seguro que ahora sale!'] : q.sabido ? ['brain', 'Esto ya lo aprendiste. ¿Te acuerdas?'] : null; return t ? `<p class="hint">${artIcon(t[0])} ${t[1]}</p>` : ''; };
  function pregunta(q, id, como = {}) {
    const m = matDe(q), g = guia(m, id), apoyo = como.apoyo ?? (como.modo === undefined && conApoyo(q, id)), deMates = apoyo && m === 'maths', guiada = deMates ? cuentaGuiada(q) : null, pasosG = deMates && !guiada ? pasosDe(q) : null, comp = apoyo && !guiada && !pasosG ? completarDe(q, n) : null;
    const conHuecos = !!(guiada || pasosG || comp), rotulo = guiada ? ROTULO.columna : pasosG ? ROTULO.pasos : comp ? comp.letras ? ROTULO.letras : ROTULO.frase : '';
    // Si no hay nada que rellenar, con ayuda se elige entre una menos
    const opts = shuffle(apoyo && !conHuecos && q.options.length > 3 ? [q.correct, ...shuffle(q.options.filter(o => o !== q.correct)).slice(0, 2)] : q.options), cuenta = guiada ? guiada.C : !apoyo && m === 'maths' && (como.col ?? Math.random() < (q.mano ? q.mano * VECES / RESUELVE : VECES)) ? cuentaDe(q) : null, aMano = !cuenta && !apoyo && !q.retry && !q.extra && (como.modo ?? Math.random() < (q.mano ?? RESUELVE));
    // Casi siempre se resuelve sin opciones a la vista (js/formas.js): así no vale acertar por descarte
    const { tipo, grupo } = aMano && !q.guiada && !q.reto ? formaDe(q, n, () => Array.from({ length: HERMANAS }, () => preguntaDeGuia(m, nivelDe(q), id))) : { tipo: 'elegir' }, teclado = tipo === 'numero';
    // Escribir la palabra: con las letras a la vista en 1.º y 2.º y con el teclado desde 3.º. Construir la frase: tocando sus palabras
    const mat = cuenta || grupo ? { html: '' } : materialDe(m, q, id), dib = Object.fromEntries((mat.opciones || []).map((s, i) => [q.options[i], s]));
    const sola = tipo === 'palabra' ? q.teclea ? { fija: '', palabra: String(q.correct) } : partes(q.correct) : null, letras = !!sola && n <= 2, palabra = !!sola && n >= 3, deFrase = tipo === 'frase' && !q.ordena ? piezasDe(q, n) : null;
    const piezas = comp ? null : q.ordena ? palabrasDeFrase(q.correct) : letras ? [...sola.palabra.toLowerCase()] : deFrase ? [...deFrase.suyas, ...deFrase.sobran] : null
    const oir = q.decir && !q.guiada ? !q.alFinal : conVoz();
    let ayuda = !!(apoyo && como.pista), r = como.modo === undefined && !apoyo ? undefined : null; // ayuda: ya ha fallado una vez y ha visto la pista; r: su ritmo en el primer intento (null: no se mide)
    const fijo = { modo: aMano, col: !!cuenta, apoyo }, varias = !!grupo; // cómo se pregunta: igual si se vuelve a ella
    guarda(q, { ...como, ...fijo });
    const cartel = nota(q); avisado = false;
    el.innerHTML = `<section class="game-screen lesson${big ? ' big' : ''}">${hud()}${cartel}<div class="cuerpo"><div class="enun">${q.lee ? `<p class="lee">${q.lee}</p>` : ''}${pide(`<h2>${q.ordena ? `${/^¿Cómo se dice/.test(q.prompt) ? `${q.prompt} ` : ''}${comp ? ROTULO.frase : 'Ordena las palabras.'}` : grupo ? `${grupo.titulo ? grupo.titulo : ''}<small>${TITULO[tipo]}</small>` : enunciado(q)}${rotulo && !q.ordena ? `<small>${rotulo}</small>` : ''}</h2>${oir ? `<button id="say" class="say" aria-label="Escuchar">${artIcon('speaker')} <span>Escuchar</span></button>` : ''}`)}${apoyo && m !== 'maths' && g ? `<p class="guia-i">${artIcon('bulb')} <span>${g.idea}</span></p>` : ''}${guiada?.antes ? `<p class="guia-antes">${guiada.antes}</p>` : ''}${cuenta ? '<div id="cuenta"></div>' : ''}${figura(q.fig)}${mat.html}${q.pasos ? pasosHtml(q.pasos) : ''}</div><div class="resp">${cuenta ? tecladoHtml(cuenta, !!guiada) : pasosG ? pasosGuiaHtml(n > 2) : comp ? completarHtml(comp, !!q.idioma && !/[áéíóúñ¿¡]/i.test(q.correct)) : teclado ? `<div class="teclado"><input id="num" inputmode="none" autocomplete="off" aria-label="Escribe el resultado" placeholder="Escribe el resultado"><div>${[...'1234567890,'].map(t => `<button data-t="${t}">${t}</button>`).join('')}<button data-t="x" aria-label="Borrar">⌫</button></div><button id="ok">Comprobar</button></div>` : palabra ? `<form class="escribe-r">${q.teclea ? '' : `<p class="huecos" aria-label="Empieza por ${sola.palabra[0]} y tiene ${sola.palabra.length} letras">${sola.fija ? `<span>${sola.fija}</span> ` : ''}${huecos(q.correct)}</p>`}<input id="txt" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" maxlength="40" ${q.idioma ? 'lang="en"' : ''} aria-label="Escribe la respuesta" placeholder="Escribe la respuesta"><button id="ok">Comprobar</button></form>` : piezas ? piezasHtml(piezas, letras) : grupo ? grupoHtml(tipo, grupo) : `<div class="answers${largas(opts)}${mat.opciones ? ' con-dib' : ''}">${opts.map((o, k) => `<button class="answer" data-i="${k}">${conDibujo(dib[o], o)}</button>`).join('')}</div>`}<div id="feedback" class="fb" role="status" aria-live="polite"></div><div class="ayudas">${m === 'maths' ? botonMesa : ''}${m === 'maths' && !apoyo && !q.reto && !q.guiada && (cuentaGuiada(q) || pasosDe(q)) ? `<button id="guia" class="ver-ejemplo">${artIcon('pencil')} Paso a paso</button>` : ''}${q.reto ? '<button id="saltar" class="ver-ejemplo">Hoy no</button>' : g && !q.guiada ? `<button id="ver" class="ver-ejemplo" aria-expanded="false">${artIcon('bulb')} Ver un ejemplo</button>${cuento(m, id) ? `<button id="cuento" class="ver-ejemplo">${artIcon('book')} Ver el cuento</button>` : ''}${puedeApartar(q, id) ? botonAplaza : ''}` : ''}</div>${!q.reto && g && !q.guiada ? '<div id="ejemplo" hidden></div>' : ''}</div></div></section>`;
    activaPausa();
    const modo = cuenta ? 'columna' : teclado ? 'numero' : palabra ? 'escribir' : piezas || grupo ? 'piezas' : 'elegir', van = reloj(); let oye = q.oir ? letrasDe(q.decir) : 0;
    // Primer intento: a qué ritmo ha respondido. Dice si ha fallado sin tiempo de leer, dos veces seguidas
    const midete = ok => {
      if (r === undefined) r = proporcion(van(), esperado({ materia: m, letras: letrasDe(q.lee, q.oir ? '' : q.prompt, piezas ? '' : modo === 'elegir' ? q.options : ''), figura: !!(q.fig || mat.html), modo, n: cuenta ? cuenta.celdas.length : piezas ? piezas.length : grupo ? 6 : String(q.correct).length, oye }, n));
      prisas = !ok && r !== null && r < PRISA ? prisas + 1 : 0;
      return prisas >= 2;
    };
    const $ = s => el.querySelector(s), di = () => q.guiada ? decir([enunciadoVoz(q), ...q.pasos.map(paraVoz)]) : grupo ? decir([grupo.titulo && !q.idioma && paraVoz(grupo.titulo), TITULO[tipo]]) : q.ordena ? decir([/^¿Cómo se dice/.test(q.prompt) && paraVoz(q.prompt), comp ? ROTULO.frase : 'Ordena las palabras.']) : speak(paraDecir(q), q.idioma || 'es-ES');
    const sy = $('#say'); if (sy) sy.onclick = () => { if (!q.oir) oye = letrasDe(paraDecir(q)); di(); };
    if (!isMuted() && (q.oir || (sy && nivelVoz() >= TODO))) { if (!q.oir) oye = letrasDe(paraDecir(q)); di(); }
    else if (rotulo && !dichos.has(rotulo)) { dichos.add(rotulo); avisa([rotulo], JUSTO); }
    if ($('#guia')) $('#guia').onclick = () => { calla(); pregunta(q, id, { ...fijo, apoyo: true, modo: false, pista: ayuda }); window.scrollTo({ top: 0 }); };
    if ($('#saltar')) $('#saltar').onclick = finish;
    if ($('#ver')) $('#ver').onclick = () => { if (r === undefined) r = null; const c = $('#ejemplo'); if (!c.innerHTML) c.innerHTML = ejemploHtml(g); c.hidden = !c.hidden; $('#ver').setAttribute('aria-expanded', !c.hidden); if (!c.hidden) { c.scrollIntoView({ block: 'nearest' }); avisa(ejemploVoz(g), TODO); } };
    if ($('#aplaza')) $('#aplaza').onclick = () => { if (r === undefined) r = null; pideApartar(q, id); };
    if ($('#cuento')) $('#cuento').onclick = () => { if (r === undefined) r = null; abreExplica(m, id, { soloCuento: true }); };
    if (m === 'maths') mesaActiva(el, q, { curso: n, texto: enunciado(q), alAbrir: () => { if (r === undefined) r = null; } }); // con la mesa abierta no se mide el ritmo
    const fb = $('#feedback'), ver = () => fb.scrollIntoView({ block: 'nearest' });
    // Primer fallo: una pista, y se puede volver a intentar. Con dos opciones no hay segundo intento: solo queda una
    const daPista = (b, dado, texto, dilo = true) => {
      const corre = midete(false); ayuda = true; guarda(q, { ...fijo, pista: true, dado });
      const p = texto ? { texto } : pistaDe(m, q), fuera = p.quita && !teclado && !palabra && !piezas && !conHuecos ? sobra(q.options, q.correct, dado) : null;
      el.querySelectorAll('.answer').forEach(x => { if (x === b || String(opts[+x.dataset.i]) === String(dado) || (fuera !== null && String(opts[+x.dataset.i]) === String(fuera))) { x.disabled = true; x.classList.add('fuera'); } });
      if (p.marca) $('.lee').innerHTML = conMarca(q);
      fb.className = 'fb pista'; fb.innerHTML = `${artIcon('bulb')} <span><b>Casi.${corre ? ' Léela entera, sin prisa.' : ''} Una pista:</b> ${p.texto}</span>`; if (!como.pista) reacciona(el, 'casi'); el.querySelector('.lesson').classList.add('pista-dada'); ver();
      avisa(['Casi. Una pista.', dilo && nivelDe(q) <= 4 && paraVoz(p.texto)], JUSTO);
    };
    const responde = (ok, b, paso = '') => { // paso: en una cuenta en columna, dónde ha estado el fallo
      if (!ayuda) midete(ok);
      el.querySelectorAll('.answer').forEach(x => { x.disabled = true; if (String(opts[+x.dataset.i]) === String(q.correct)) x.classList.add('ok'); });
      const ala = ok && !ayuda, suya = !q.extra && !q.retry; // suya: una de las diez de la lección
      if (!ok) b.classList.add('bad');
      reacciona(el, ok ? 'bien' : 'casi');
      if (id && !ala && !q.reto) mal.add(id);
      if (q.reto) { if (ok) retoBien = 1; }
      else if (suya) {
        if (!q.guiada) respuestas.push({ m, q, ala, r });
        if (ok) { solved++; badRow = 0; }
        if (ala) { firstTry++; puntos += q.otroDia || q.sabido ? REPASO_PAGA : 1; if (id && m === subject) bien[id] = (bien[id] || 0) + 1; }
        if (diaria && q.p) aprendeDe(G, m, q.guia || id || '', q.p, ala);
        if (!ok) {
          if (!fixed && !mixto && ++badRow >= 2 && lvl > 1 && lvl === startLvl) lvl--; // dos fallos seguidos: lo que quede de mezcla, del nivel anterior
          const vis = [...vistas(m), huella(q)], cerca = () => ({ ...preguntaDeGuia(m, nivelDe(q), id, vis), mat: m });
          if (id && refuerzos < (mixto ? 1 : REFUERZOS)) { refuerzos++; let f; for (let i = 0; i < 8 && (!f || huella(f) === huella(q)); i++) f = facilDe(m, id, q.tema, cerca); ahora.push({ ...f, mat: m }); }
          // En Mates, la misma cuenta con otros números; en lo demás, la misma pregunta, que es la que hay que recordar
          luego.push({ q: id && (m === 'maths' || q.guiada) ? { ...cerca(), retry: true, otra: true } : { ...q, retry: true }, at: asked + 2 });
        }
      } else if (q.retry) solved++;
      const conPorque = !varias && !q.idioma && q.why && m !== 'maths' && nivelDe(q) <= 2; // las cuentas se ven mejor que se oyen, y desde 2.º la explicación se lee
      const porque = [ok ? '¡Eso es!' : 'Casi.', conPorque && paraVoz(q.why)];
      if (!varias && q.alFinal && q.decir && !isMuted()) speak(q.decir, q.idioma || 'es-ES');
      else if (!q.idioma) { calla(); avisa(porque, TODO); }
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${ok ? '' : varias ? 'Mira cómo queda. ' : `La respuesta es <b>${sinPunto(q.correct)}</b>. `}${varias ? '' : paso || q.why || ''}${conVoz() && conPorque ? `<button id="porque" class="ghost" aria-label="Escuchar la explicación">${artIcon('speaker')}</button>` : ''}<button id="next">Continuar</button>`;
      if ($('#porque')) $('#porque').onclick = () => decir(porque.slice(1));
      el.querySelectorAll('.ver-ejemplo,#ejemplo').forEach(x => x.remove());
      $('.lbar i').style.width = Math.round(solved / total * 100) + '%';
      guarda();
      const nx = $('#next'); nx.onclick = render; nx.focus({ preventScroll: true }); ver();
    };
    el.querySelectorAll('.answer').forEach(b => b.onclick = () => { const v = String(opts[+b.dataset.i]), ok = v === String(q.correct); !ok && !ayuda && opts.length > 2 ? daPista(b, v) : responde(ok, b); });
    if (palabra) {
      const inp = $('#txt'), ok = $('#ok');
      $('.escribe-r').onsubmit = e => {
        e.preventDefault();
        if (ok.disabled || !inp.value.trim()) return;
        const acierta = igualPalabra(inp.value, sola.palabra) || igualPalabra(inp.value, sinPunto(q.correct));
        if (!acierta && !ayuda) { daPista(inp); if (sinTildes(inp.value) === sinTildes(sola.palabra)) $('#feedback span').innerHTML = '<b>¡Casi!</b> Mira bien las tildes.'; else inp.value = ''; return; }
        ok.disabled = true; inp.readOnly = true; inp.blur(); inp.classList.add(acierta ? 'ok' : 'bad'); responde(acierta, inp);
      };
    }
    if (piezas) piezasActivas(el, piezas, dado => {
      const frase = dado.join(letras ? '' : ' '), acierta = letras ? igualPalabra(frase, sola.palabra) : deFrase ? construida(q, dado, m) : ordenOk(q.ordena, frase), caja = $('.construye');
      if (!acierta && !ayuda) { daPista(caja); return letras ? 0 : 1; } // tras la pista, la primera palabra ya está puesta
      caja.classList.add(acierta ? 'ok' : 'bad'); responde(acierta, caja, deFrase && acierta && !construida(q, dado, 'ingles') ? `Queda así: «${sinPunto(q.correct)}». ${q.why || ''}` : '');
      return -1;
    }, deFrase ? deFrase.suyas.length : piezas.length);
    if (grupo) grupoActivo(el, tipo, grupo, { yaFallo: () => ayuda, falla: k => daPista(null, undefined, tipo === 'unir' ? 'Esa pareja no va. Prueba con otra.' : k > 1 ? `Ya tienes puestas las que están bien. Cambia las otras ${k}.` : 'Solo falla una. Cámbiala.'), acaba: ok => responde(ok, el.querySelector('.clasifica,.une')) });
    // Guiadas: cada fallo se dice en el momento y se vuelve a intentar. Acertar tras un fallo cuenta como acertar con pista
    const limpiaPista = () => { if (fb.classList.contains('pista')) { fb.className = 'fb'; fb.innerHTML = ''; } };
    if (guiada) {
      const caja = $('#cuenta'), S = estadoNuevo(cuenta), v = Array.isArray(como.dado) && como.dado.length === cuenta.celdas.length ? como.dado : [];
      while (S.lc !== null || (v[S.i] !== null && v[S.i] !== undefined && S.v[S.i] === null)) if (avanza(cuenta, S)) break; // se dejó a medias
      columnaGuiada(el, caja, cuenta, S, { sale: limpiaPista, falla: (t, S, dilo) => daPista(null, [...S.v], t, dilo), acaba: (ok, S) => { responde(ok, caja); caja.innerHTML = columnaHtml(cuenta, S, { cerrada: true }); } });
    }
    if (pasosG) pasosActivos(el, pasosG, { sale: limpiaPista, falla: (t, dilo) => daPista(null, undefined, t, dilo), acaba: ok => responde(ok, $('.guia-pasos')) });
    if (comp) completarActivo(el, comp, { yaFallo: () => ayuda, falla: () => daPista(null), acaba: ok => responde(ok, $('.comp-l')) });
    if (cuenta && !guiada) {
      const caja = $('#cuenta'), S = Array.isArray(como.dado) && como.dado.length === cuenta.celdas.length ? { ...estadoNuevo(cuenta), v: como.dado } : estadoNuevo(cuenta);
      const pista = S => { const d = diagnostico(cuenta, S); daPista(caja, [...S.v], d.t); corrige(cuenta, S, d.k); return d.k; };
      const acaba = (S, ok, paso) => { responde(ok, caja, paso); caja.innerHTML = columnaHtml(cuenta, ok ? S : resuelta(cuenta), { cerrada: true, mira: ok ? -1 : diagnostico(cuenta, S).k }); return -1; };
      const { mira } = columnaActiva(el, caja, cuenta, S, S => {
        if (acertada(cuenta, S)) return acaba(S, true);
        const d = diagnostico(cuenta, S);
        if (d.falta) { fb.className = 'fb pista'; fb.innerHTML = `${artIcon('bulb')} <span>${d.t}</span>`; ver(); elige(cuenta, S, d.k); return d.k; } // se ha parado antes de acabar: no es un fallo
        return ayuda ? acaba(S, false, d.t) : pista(S);
      });
      if (como.pista) { mira(pista(S)); r = null; } // se dejó con la pista puesta: sigue igual
    }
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
    if (como.pista && !cuenta && !conHuecos) { r = null; daPista(null, como.dado); } // se dejó con la pista puesta: sigue igual
  }
  function finish() {
    const gana = estrellas(), minutos = minutosDe(gana, minutosTope), p = reward(gana, subject, minutos), S = learnState(p), hoy = localDay(), aprendidos = [], tocados = new Map(); let sube = false, baja = false;
    if (diaria) late(); quitaPausa(idP);
    respuestas.forEach(({ m, q, ala, r }) => { anotaRitmo(p, m, r, ala, q.guia); if (anotaRespuesta(S.dom, m, q, ala, huella(q)) && !aprendidos.includes(q.tema)) aprendidos.push(q.tema); if (q.guia && q.nivel) tocados.set(m + q.nivel + q.guia, { m, q }); });
    for (const m of new Set(respuestas.map(r => r.m))) {
      const suyas = respuestas.filter(r => r.m === m), bienes = suyas.filter(r => r.ala).map(r => r.q), males = suyas.filter(r => !r.ala).map(r => r.q), okFirst = new Set(bienes.map(entrada));
      S.miss[m] = [...new Set([...(S.miss[m] || []).filter(x => !okFirst.has(x)), ...males.map(entrada)])].slice(-20);
      anotaRepaso(S, m, males, new Set(bienes.map(clave)));
      anotaVistas(S, m, salidas.filter(q => matDe(q) === m));
    }
    sumaAciertos(p, firstTry);
    if (mixto || diaria) S.rdia = hoy;
    if (diaria) { S.sdia = hoy; S.sque = deLengua ? 'lectura' : ''; if (respuestas.length) anotaSesion(p, { n: respuestas.length, b: respuestas.filter(r => r.ala).length, s: segundosHoy() - empezo, t: segundosHoy() }); subeNivel(S, 'ingles', curso); }
    if (!mixto) {
      anotaGuias(S, subject, ensenados);
      S.hist[hoy] = (S.hist[hoy] || 0) + 1; Object.keys(S.hist).sort().slice(0, -14).forEach(k => delete S.hist[k]);
      if (!fixed && (S.lvl[subject] || startLevel(subject, curso)) === startLvl) ({ sube, baja } = cambiaNivel(S, subject, curso, startLvl, diaria || apartados ? deDiez(respuestas.filter(r => r.m === subject && !r.q.otroDia)) : firstTry));
    }
    const dip = [...new Set(respuestas.map(r => r.m))].flatMap(m => anotaDiplomas(p, S.dom, m));
    p.learn = S;
    const plan = cierraPlan(p); save(p);
    const ahoraLvl = S.lvl[subject] || startLvl;
    const lvlLine = mixto || fixed ? '' : `<p>${artIcon('map')} ${sube ? 'Ahora' : baja ? 'Vamos a practicar un poco más' : `${cursoDeNivel(ahoraLvl)}.º`}: ${TEMARIO[subject][ahoraLvl - 1].nombre}</p>`;
    // Cómo van los temas de hoy que aún no están aprendidos
    const van = mixto ? [] : [...tocados.values()].map(({ m, q }) => ({ t: q.tema, e: estadoTema(S.dom, m, temasDeNivel(m, q.nivel).find(x => x.id === q.guia)) })).filter(x => !x.e.n).slice(0, 4);
    const cuerpo = mixto ? resumenRepaso(total, firstTry) : resumen(total, firstTry), n = aprendidos.length, nuevo = n ? `${n > 1 ? '¡Temas aprendidos!' : '¡Tema aprendido!'} ${aprendidos.map(may).join(' · ')}` : '';
    const titulo = sube ? '¡Subes de nivel!' : planHoy(p).hecho && diaria ? '¡Sesión terminada!' : n && !mixto ? LUGARES[subject].brilla : mixto ? '¡Repaso terminado!' : '¡Lección terminada!';
    const visto = !n && ensenados.length ? `<p>${artIcon('bulb')} Hoy has visto algo nuevo: ${[...new Set(ensenados.map(id => nombreGuia(subject, id)))].join(' · ')}</p>` : '';
    const leido = !previo ? '' : previo.mente !== undefined ? `<p>${artIcon('brain')} De los ${previo.de} ejercicios de memoria y lógica, ${previo.mente === 1 ? 'te ha salido 1' : `te han salido ${previo.mente}`} a la primera.</p>` : `<p>${artIcon('book')} Has leído ${previo.titulo ? `«${previo.titulo}»` : 'un texto'}, de ${previo.palabras} palabras, y has acertado ${previo.bien} de sus ${previo.de} preguntas a la primera.</p>`;
    pantallaFinal(el, { m: subject || 'repaso', curso, titulo, frase: nuevo || cuerpo, luces: n, estrellas: gana, minutos, plan, reto: !!retoBien, diplomas: dip, volver: 'Volver', back,
      mas: `${leido}${nuevo ? `<p>${cuerpo}</p>` : ''}${visto}${lvlLine}${van.length ? `<div class="van"><p>Vas aprendiendo:</p>${van.map(x => temaHtml(x.t, x.e)).join('')}</div>` : ''}<p>${artIcon('target')} ${textoPlan(p)}${plan ? ` +${PREMIO_PLAN} ${artIcon('star')}` : ''}</p>${fixed ? '<p class="hint">Practicar un nivel que ya pasaste da menos estrellas que tu nivel de ahora.</p>' : ''}` });
    avisa([titulo, n ? (n > 1 ? '¡Temas aprendidos!' : '¡Tema aprendido!') : cuerpo, dip.length && '¡Has ganado un diploma!'].filter(Boolean), JUSTO);
  }
  // Mientras estaba en pausa se ha aplazado algo de lo que quedaba (desde Familia o en otro dispositivo)
  if (e) { const q = sigue && qFuera(sigue.q) ? sigue.q : null; if (q) sigue = null; if (q || [...luego.map(x => x.q), ...ahora].some(qFuera) || (diaria ? [...G.cola, ...G.nuevas.map(x => ({ mat: subject, id: x.id })), ...G.repasos] : pasos.slice(asked)).some(x => fuera(x.mat || subject, x.id))) quitaApartados(q); }
  render();
}
// ---- Escribir la respuesta ----
export const sinTildes = s => String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g, '').normalize('NFC');
export const igualPalabra = (a, b) => String(a).normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase() === String(b).normalize('NFC').toLowerCase();
// Fichas con palabras o letras: se tocan para subirlas a la línea y se vuelven a tocar para quitarlas
const piezasHtml = (l, letras) => { const m = l.length > 1 ? mezclaPiezas(l) : [0]; return `<div class="piezas${letras ? ' letras' : ''}"><div class="construye" aria-label="Lo que llevas" aria-live="polite"></div><div class="banco">${m.map(i => `<button class="pieza" data-p="${i}">${l[i]}</button>`).join('')}</div><button id="ok" disabled>Comprobar</button></div>`; };
function mezclaPiezas(l) { let m, i = 0; do m = shuffle(l.map((_, k) => k)); while (m.every((k, j) => l[k] === l[j]) && ++i < 20); return m; }
// comprueba(piezas puestas) devuelve -1 si ya está respondida o cuántas del principio se dejan puestas para seguir
// hacen: cuántas lleva la respuesta (puede sobrar alguna)
function piezasActivas(el, l, comprueba, hacen = l.length) {
  const linea = el.querySelector('.construye'), ok = el.querySelector('#ok'), banco = [...el.querySelectorAll('.pieza')]; let puestas = [], fijas = 0;
  const pinta = () => {
    linea.innerHTML = puestas.map((b, i) => `<button data-q="${i}" ${i < fijas ? 'disabled' : ''}>${b.textContent}</button>`).join('');
    banco.forEach(b => { b.disabled = puestas.includes(b); }); ok.disabled = puestas.length < hacen; if (puestas.length === hacen) banco.forEach(b => { b.disabled = true; });
    linea.querySelectorAll('[data-q]').forEach(b => { b.onclick = () => { puestas.splice(+b.dataset.q, 1); pinta(); }; });
  };
  banco.forEach(b => { b.onclick = () => { puestas.push(b); pinta(); }; });
  ok.onclick = () => {
    if (ok.disabled) return;
    const r = comprueba(puestas.map(b => b.textContent));
    if (r < 0) { [...banco, ok, ...linea.querySelectorAll('button')].forEach(b => { b.disabled = true; }); return; }
    fijas = r; puestas = banco.filter(b => +b.dataset.p < r); pinta();
  };
}
// En la sesión hay más o menos preguntas de Mates: se pasan a diez. Con pocas no se decide que ha ido mal
const deDiez = l => l.length < 6 ? 5 : Math.round(10 * l.filter(r => r.ala).length / l.length);
// Tras una lección de su nivel. Sube al aprender los temas; si fue muy floja, baja uno, y desde ahí vuelve con una buena
export function cambiaNivel(S, subject, curso, nivel, primera) {
  const alto = S.alto[curso] = S.alto[curso] || {}, techo = alto[subject] || 0;
  let sube = false, baja = false;
  S.lvl[subject] = nivel;
  if (primera > FLOJA) {
    if (techo <= nivel) sube = subeNivel(S, subject, curso);
    else if (primera >= BUENA || (primera >= 5 && nivelHecho(S.dom, subject, nivel, sinDar(S, subject)))) { S.lvl[subject] = nivel + 1; sube = true; }
  } else if (nivel > 1) { S.lvl[subject] = nivel - 1; alto[subject] = Math.max(techo, nivel); baja = true; }
  if (S.lvl[subject] >= (alto[subject] || 0)) delete alto[subject];
  return { sube, baja };
}
// Un tema con lo que lleva: aprendido, en marcha con su barra, o por ver
export const temaHtml = (nombre, e, visto = true) => { const pct = avanceTema(e); return `<div class="tema-va ${e.n ? 'sabe' : visto ? '' : 'porver'}"><b>${may(nombre)}</b>${e.n ? `<small>${artIcon('check')} Aprendido</small>` : visto ? `<span class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${nombre}"><i style="width:${pct}%"></i></span>` : '<small>Por ver</small>'}</div>`; };
const resumenRepaso = (n, bien) => bien >= n ? `Te has acordado de todo: ${n} de ${n}.` : bien ? `Te has acordado de ${bien} de ${n}. ${n - bien === 1 ? 'La otra vuelve' : 'Las otras vuelven'} mañana.` : 'Hoy ha costado. Mañana lo repasamos otra vez.';

export const repasoGame = (el, back, curso = '4') => quiz(el, back, 'Repaso', 'brain', '', curso);
// La segunda parte de la sesión de hoy: Mates, con lo que toque repasar y algo de Inglés
export const sesionGame = (el, back, curso = '4', previo = null) => quiz(el, back, 'Sesión de hoy', 'mates', 'maths', curso, undefined, true, previo);
// La tercera parte del día de Lectura (js/lectura-juego.js): Lengua, sobre todo ortografía
export const lenguaDeHoy = (el, back, curso = '4', previo = null) => quiz(el, back, 'Lengua · 3 de 3', 'lengua', 'lengua', curso, undefined, true, previo);
export const inglesGame = (el, back, curso = '4', level) => quiz(el, back, 'Inglés', 'ingles', 'ingles', curso, level);
export const mathsGame = (el, back, curso = '4', level) => quiz(el, back, 'Matemáticas', 'mates', 'maths', curso, level);
export const lenguaGame = (el, back, curso = '4', level) => quiz(el, back, 'Lengua castellana', 'lengua', 'lengua', curso, level);
export const naturaGame = (el, back, curso = '4', level) => quiz(el, back, 'Ciencias de la Naturaleza', 'natura', 'natura', curso, level);
export const socialesGame = (el, back, curso = '4', level) => quiz(el, back, 'Ciencias Sociales', 'sociales', 'sociales', curso, level);
