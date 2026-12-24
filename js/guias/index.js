// Enseñar antes de preguntar (v3.23): busca la guía de cada pregunta y saca de ella el ejemplo, la pista, el refuerzo y el reto.
import { icon } from '../art.js';
import { figura } from '../temario/figuras.js';
import { shuffle } from '../temario/util.js';
import { paraVoz } from '../speech.js';
import { TEMARIO } from '../temario/index.js';
import { MATES } from './mates.js';
import { INGLES } from './ingles.js';
import { LENGUA } from './lengua.js';
import { NATURA } from './natura.js';
import { SOCIALES } from './sociales.js';

export const GUIAS = { ingles: INGLES, maths: MATES, lengua: LENGUA, natura: NATURA, sociales: SOCIALES };
const TEMAS_DE = Object.fromEntries(Object.entries(TEMARIO).map(([s, niveles]) => [s, niveles.flatMap(n => n.temas)]));
export const guia = (materia, id) => id && Object.hasOwn(GUIAS[materia] || {}, id) ? GUIAS[materia][id] : null;
export const nombreGuia = (materia, id) => (TEMAS_DE[materia].find(t => t[2] === id) || [''])[0];
// Guía de una pregunta. Las guardadas antes de la v3.23 no la llevan: se busca por su tema, si solo hay una posible
export function idGuia(materia, q) {
  if (guia(materia, q.guia)) return q.guia;
  const l = [...new Set((TEMAS_DE[materia] || []).filter(t => t[0] === q.tema).map(t => t[2]))];
  return l.length === 1 ? l[0] : '';
}
export const guiasDeNivel = (materia, nivel) => [...new Set(TEMARIO[materia][nivel - 1].temas.map(t => t[2]))];

// En las lecturas, la frase del texto donde está la respuesta (la explicación la cita entre comillas)
const cita = q => q.lee && (String(q.why).match(/«([^»]{4,})»/g) || []).map(x => x.slice(1, -1).replace(/\.$/, '')).find(x => q.lee.toLowerCase().includes(x.toLowerCase()));
export const conMarca = q => { const c = cita(q); if (!c) return q.lee; const i = q.lee.toLowerCase().indexOf(c.toLowerCase()); return `${q.lee.slice(0, i)}<mark>${q.lee.slice(i, i + c.length)}</mark>${q.lee.slice(i + c.length)}`; };
// Pista del primer fallo: { texto, quita, marca }. No dice la solución. Sin guía, se quita una opción
export function pistaDe(materia, q) {
  if (q.pista) return { texto: q.pista };
  if (cita(q)) return { texto: 'Mira la parte marcada del texto.', marca: true };
  const g = guia(materia, idGuia(materia, q));
  if (!g) return { texto: 'Te quito una que no es. Léela otra vez con calma.', quita: true };
  const p = q.extra || q.guiada ? g.idea : typeof g.pista === 'function' ? g.pista(q) : Array.isArray(g.pista) ? (g.pista.find(([re]) => re && re.test(`${q.prompt} ${q.options.join(' ')}`)) || g.pista[g.pista.length - 1])[1] : g.pista;
  return { texto: p, quita: !!g.quita && !q.guiada };
}
// Con pista, la opción que se quita además de la fallada: solo si aún quedan dos para elegir
export const sobra = (opciones, correcta, fallada) => { const l = opciones.filter(o => String(o) !== String(correcta) && String(o) !== String(fallada)); return l.length > 1 ? shuffle(l)[0] : null; };

const lleva = (q, id, tema, mas) => ({ ...q, guia: id, tema, extra: true, ...mas });
// Refuerzo: una pregunta más fácil del mismo tema o, si no la hay, otra parecida con solo dos opciones
export function facilDe(materia, id, tema, otra) {
  const g = guia(materia, id); if (!g) return null;
  const q = g.facil ? g.facil() : otra();
  return lleva({ ...q, options: g.facil ? q.options.slice(0, 3) : [q.correct, shuffle(q.options.filter(o => o !== q.correct))[0]], escribir: false, teclea: false, ordena: '' }, id, tema, { refuerzo: true });
}
export const retoDe = (materia, id, tema) => { const g = guia(materia, id); return g && g.reto ? lleva(g.reto(), id, tema, { reto: true }) : null; };
// El ejemplo a medio hacer: se ven los pasos y falta el último
export function medioDe(materia, id, tema) {
  const g = guia(materia, id); if (!g || !g.medio) return null;
  const m = g.medio, ultimo = m.pasos[m.pasos.length - 1];
  return { prompt: m.p, fig: m.fig, correct: m.ok, options: [m.ok, ...m.no], pasos: m.pasos, why: /…$/.test(ultimo) ? `${ultimo.replace(/\s*…$/, '')} <b>${m.ok.replace(/\.$/, '')}</b>.` : '', guia: id, tema, guiada: true, ...(m.oir ? { decir: m.oir, idioma: 'en-GB', alFinal: true } : {}) };
}

export const pasosHtml = l => `<ol class="pasos">${l.map(x => `<li>${x}</li>`).join('')}</ol>`;
// El ejemplo resuelto, para la tarjeta de tema nuevo y para el botón «Ver un ejemplo»
export const ejemploHtml = g => `<p class="idea">${icon('bulb')} <span>${g.idea.replace(/ -(?=[a-z])/g, ' \u2011')}</span></p><div class="ejemplo"><small>Ejemplo resuelto</small><h3>${g.ej.p}</h3>${figura(g.ej.fig)}${pasosHtml(g.ej.pasos)}<p class="sol">${icon('check')} <b>${g.ej.r}</b>${g.ej.es ? ` <span>${g.ej.es}</span>` : ''}</p></div>`;
// Lo mismo, para decirlo en voz alta. Los ejemplos de inglés se dicen en inglés
export const ejemploVoz = g => g.ej.es ? [paraVoz(g.idea), 'Ejemplo.', [g.ej.r, 'en-GB'], paraVoz(g.ej.es)] : [paraVoz(g.idea), 'Ejemplo.', paraVoz(g.ej.p), ...g.ej.pasos.map(paraVoz), paraVoz(g.ej.r)];
export const temaNuevoHtml = (materia, id) => `<p class="nuevo">${icon('bulb')} Nuevo: <b>${nombreGuia(materia, id)}</b></p>${ejemploHtml(guia(materia, id))}`;
