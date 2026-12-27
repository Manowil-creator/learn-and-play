// Escuchar en Inglés (v4.31): de una pregunta escrita sale otra que hay que resolver de oído. Sirve para cualquier tema, porque se hace con lo que ya trae la pregunta.
// decir es lo que suena; leido, el enunciado de siempre, para los navegadores sin voz.
import { conservaTema, may } from './util.js';

const pelada = s => String(s).toLowerCase().replace(/[.!?]+$/, '').trim(), HUECO = /_{2,}/;
const horaCifras = (h, m) => `${h}:${String(m).padStart(2, '0')}`, otraHora = h => h % 12 + 1;
// De cada tipo, qué parte de las veces se escucha en vez de leerse
export const PARTE = { completa: .3, contesta: .5, historia: .4, adivina: .4, hora: .4 };

// La versión de oído de una pregunta y su tipo, o null si no la tiene
export function deOido(q, id) {
  if (q.oir || q.ordena || q.guiada || !q.decir) return null;
  const p = String(q.prompt), base = { ...q, oir: true, alFinal: false, idioma: 'en-GB', leido: p };
  // Un texto y su pregunta: se oye el texto y se contesta. Las cartas y los avisos se siguen leyendo, que es lo suyo
  if (q.lee) { if (!/^lectura/.test(id)) return null; const { lee, ...r } = base; return ['historia', { ...r, prompt: `Escucha. ${p}`, decir: lee, pista: 'Escúchalo otra vez y busca solo lo que te preguntan.' }]; }
  if (/^adivina/.test(id)) return /[¿¡áéíóúñ«]/.test(p) || HUECO.test(p) ? null : ['adivina', { ...base, prompt: 'Escucha la adivinanza. ¿Cuál de estas cosas es?', decir: p, leido: p }];
  if (q.fig) { // el reloj: se oye la hora y se elige en cifras
    if (q.fig[0] !== 'reloj') return null; const { fig, ...r } = base, [, h, m] = fig, b = horaCifras(h, m);
    return ['hora', { ...r, prompt: 'Escucha. ¿Qué hora dice?', leido: `¿Qué hora es «${q.decir}»?`, correct: b, options: [b, horaCifras(otraHora(h), m), horaCifras(h, (m + 30) % 60), horaCifras(h, (m + 15) % 60)], why: `${q.decir} ${q.why}` }];
  }
  // Un diálogo al que le falta toda la respuesta: se oye la pregunta y se contesta
  const d = p.match(/^—\s*([^—_]+?)\s*—\s*_{2,}\s*$/); if (d && !/[«(]/.test(d[1])) return ['contesta', { ...base, prompt: 'Escucha. ¿Cuál es una buena respuesta?', decir: d[1] }];
  // Un hueco en la frase: se oye entera y se completa con lo que se ha oído
  if (p.split(HUECO).length !== 2 || /[«¿¡áéíóúñ]/.test(p) || !pelada(q.decir).includes(pelada(q.correct)) || pelada(q.decir) === pelada(q.correct)) return null;
  return ['completa', { ...base, prompt: `Escucha y completa: ${may(p)}` }];
}
export const conEscucha = conservaTema((f, id) => {
  const g = () => { const q = f(), o = deOido(q, id); return o && Math.random() < PARTE[o[0]] ? o[1] : q; };
  if (f.fichas) g.fichas = f.fichas;
  return g;
});
