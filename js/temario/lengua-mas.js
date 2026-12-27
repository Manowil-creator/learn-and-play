// Junta las preguntas de más de Lengua (v4.20) con las de siempre. El formato de los textos está explicado en lengua-mas1.js
import { pick, may, mc } from './util.js';
import { MAS1, OYE1, OYE2 } from './lengua-mas1.js';

const partes = s => s.split('|').map(x => x.trim());
// Una lista de fichas: { prompt, correct, pool, why }
export function fichas(texto) {
  const l = []; let ops = [], why = '', plantilla = '';
  for (const x of texto.trim().split('\n')) {
    if (x[0] === '>') { const [o, w, t] = partes(x.slice(1)); ops = o === 'x' ? [] : o.split(';').map(y => y.trim()); why = w; plantilla = t || ''; continue; }
    const p = partes(x), suya = p.length === 6 ? p.pop() : p.at(-1).startsWith('= ') ? p.pop().slice(2) : '';
    let [prompt, correct, ...pool] = p, razon = (suya || why).replace(/%c/g, correct);
    if (plantilla) {
      const [a, b] = prompt.split('@');
      prompt = (b ? plantilla.replace('%2', b) : plantilla.replace(' (%2)', '')).replace('%1', a);
      razon = razon.replace(/%w/g, a.replace(/_+/, correct)).replace(/%1/g, a);
    }
    if (!pool.length) pool = ops;
    // Si la respuesta empieza la frase, todas las opciones van con mayúscula
    if (/^«?_{3,}/.test(prompt) && !plantilla && correct === may(correct)) pool = pool.map(may);
    l.push({ prompt, correct, pool, why: razon });
  }
  return l;
}
export const MAS = { ...MAS1 }, OYE = { escuchar1: OYE1, escuchar: OYE2 };

// cuantas: las que ya tenía el tema, para que todas salgan lo mismo
export function conMas(f, id, cuantas = 10) {
  const l = MAS[id] ? fichas(MAS[id]) : OYE[id];
  if (!l) return f;
  const nueva = MAS[id] ? () => { const x = pick(l); return mc(x.prompt, x.correct, x.pool, x.why); }
    : () => { const [t, p, c, ...o] = pick(l); return mc(`Escucha. ${p}`, c, o, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
  return () => Math.random() < l.length / (l.length + cuantas) ? nueva() : f();
}
