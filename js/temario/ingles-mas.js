// Junta las preguntas de más de Inglés (v4.19) con las de siempre. El formato de los textos está explicado en ingles-mas1.js
import { pick, may, mc, conservaTema } from './util.js';
import { MAS1, LEE1 } from './ingles-mas1.js';
import { MAS2, LEE2 } from './ingles-mas2.js';
import { MAS3, LEE3 } from './ingles-mas3.js';
import { MAS4 } from './ingles-mas4.js';

const partes = s => s.split('|').map(x => x.trim());
// Una lista de fichas: { prompt, correct, pool, why }
export function grupos(texto) {
  const l = []; let ops = [], why = '';
  for (const x of texto.trim().split('\n')) {
    if (x[0] === '>') { const [o, w] = partes(x.slice(1)); ops = o.split(';').map(y => y.trim()); why = w; continue; }
    const p = partes(x), propias = p.length >= 5, y = { prompt: p[0], correct: p[1], pool: propias ? p.slice(2, 5) : ops, why: p.length === 3 ? p[2] : p[5] || why };
    // Si la respuesta empieza la frase, todas las opciones van con mayúscula
    if (/^_{3,}/.test(y.prompt) || (!y.pool.includes(y.correct) && y.pool.some(o => may(o) === y.correct))) { y.correct = may(y.correct); y.pool = y.pool.map(may); }
    l.push(y);
  }
  return l;
}
const una = l => () => { const x = pick(l); return mc(x.prompt, x.correct, x.pool, x.why); };

export const MAS = { ...MAS1, ...MAS2, ...MAS3, ...MAS4 }, LEE = { ...LEE1, ...LEE2, ...LEE3 };
// En inglés: hace la ficha con su voz (se la da ingles.js). cuantas: las que ya tenía el tema, para que todas salgan lo mismo
export const conMas = conservaTema((f, id, { fichasDe, leeDe, cuantas }) => {
  const nuevas = MAS[id] ? fichasDe(una(grupos(MAS[id]))) : LEE[id] ? leeDe(LEE[id]) : null;
  if (!nuevas) return f;
  const n = (MAS[id] ? grupos(MAS[id]) : LEE[id].trim().split('\n').filter(x => x[0] !== '#')).length;
  return () => Math.random() < n / (n + cuantas) ? nuevas() : f();
});
