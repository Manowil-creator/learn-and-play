// El viaje del inglés (v4.12), sin pantalla: en qué capítulo está cada niño y qué le falta para su sello.
// Un capítulo se completa escuchando su cuento, acertando una vez cada una de sus palabras y hablando en su diálogo.
// Se guarda en p.viaje: { '1a': { c: día del cuento, s: día del sello } }. Las palabras salen de p.mastery, así que cuentan también las que ya sabía.
import { localDay } from './progress.js';
import { CAPITULOS, capitulosDe } from './temario/viajes.js';

export const PREMIO_CUENTO = 2, PREMIO_SELLO = 5;
const DIA = /^\d{4}-\d{2}-\d{2}$/, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const capitulo = id => CAPITULOS.find(c => c.id === id) || null;
// Lo guardado se valida: puede venir de un archivo importado
export function estadoViaje(p) {
  const o = obj(p.viaje), r = {};
  for (const { id } of CAPITULOS) { const e = Object.hasOwn(o, id) ? obj(o[id]) : {}, x = {}; for (const k of ['c', 's']) if (typeof e[k] === 'string' && DIA.test(e[k])) x[k] = e[k]; if (x.c || x.s) r[id] = x; }
  return r;
}
const sabeUna = (p, en) => { const m = obj(p.mastery)[en]; return !!m && m.ok > 0; };
// Cómo va un capítulo. listo: solo le falta hablar
export function marcha(p, cap) {
  const e = estadoViaje(p)[cap.id] || {}, bien = cap.palabras.filter(w => sabeUna(p, w)).length, de = cap.palabras.length;
  return { cuento: !!e.c, bien, de, sello: !!e.s, listo: !!e.c && bien === de };
}
// Los capítulos que se le proponen: los de su curso y, al acabarlos, los del siguiente
const ruta = curso => [...capitulosDe(curso), ...capitulosDe(+curso + 1)];
export function capituloActual(p, curso) { const e = estadoViaje(p); return ruta(curso).find(c => !(e[c.id] || {}).s) || null; }
// Abiertos: los de cursos anteriores, los que ya tienen sello y el de ahora
export const abierto = (p, cap, curso) => cap.curso < +curso || !!(estadoViaje(p)[cap.id] || {}).s || cap === capituloActual(p, curso);
export const sellos = (p, curso) => { const e = estadoViaje(p); return CAPITULOS.filter(c => (e[c.id] || {}).s && (!curso || c.curso === +curso)); };
// Las palabras nuevas de la misión: primero las del capítulo de ahora y después las de los siguientes
export function palabrasDelViaje(p, curso) { const l = ruta(curso), i = l.indexOf(capituloActual(p, curso)); return i < 0 ? [] : l.slice(i).flatMap(c => c.palabras); }

// Una pregunta de un cuento que ya ha oído y que le toca contestar a él: [capítulo, línea]. Salen más las de los últimos capítulos y las que son una pregunta
export function charlaDe(p, curso, azar = Math.random) {
  const e = estadoViaje(p), oidos = CAPITULOS.filter(c => (e[c.id] || {}).c && c.curso <= +curso + 1).slice(-6), l = oidos.flatMap((c, k) => c.dialogo.flatMap((x, i) => x.quien !== 'S' && c.dialogo[i + 1] && c.dialogo[i + 1].quien === 'S' ? Array((k + 1) * (x.en.endsWith('?') ? 4 : 1)).fill([c.id, i]) : []));
  return l.length ? l[Math.floor(azar() * l.length)] : null;
}

// Apuntan el cuento escuchado y el sello. Cambian p (quien llama lo guarda) y dicen las estrellas que dan: solo la primera vez
function apunta(p, id, k, premio) {
  const e = estadoViaje(p), nuevo = !(e[id] || {})[k];
  if (nuevo) { e[id] = { ...e[id], [k]: localDay() }; p.stars += premio; }
  p.viaje = e; return nuevo ? premio : 0;
}
export const apuntaCuento = (p, id) => apunta(p, id, 'c', PREMIO_CUENTO);
export const ponSello = (p, id) => apunta(p, id, 's', PREMIO_SELLO);
