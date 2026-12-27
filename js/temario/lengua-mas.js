// Junta las preguntas de más de Lengua (v4.20 y v4.21) con las de siempre. El formato de los textos está explicado en lengua-mas1.js
import { pick, may, mc, conservaTema } from './util.js';
import { MAS1, OYE1, OYE2 } from './lengua-mas1.js';
import { MAS2, OYE3 } from './lengua-mas2.js';
import { MAS3, OYE4 } from './lengua-mas3.js';
import { MAS4, OYE5 } from './lengua-mas4.js';
import { MAS5, OYE6 } from './lengua-mas5.js';

const partes = s => s.split('|').map(x => x.trim());
// Si la respuesta está escrita en el texto, se manda a buscarla; si hay que deducirla, vale la explicación del grupo
const llano = s => s.toLowerCase().replace(/^(a|al|en|de|del|por|para|porque|que|con|un|una|el|la|los|las)\s+/, '').replace(/^(que|el|la|los|las|un|una)\s+/, '').replace(/[.,;:¡!¿?«»]/g, '').trim();
// De un texto se explica qué es la idea principal o el resumen; lo demás se busca en él
const GENERAL = /\b(idea|ideas|resum|trata|títulos?|detalle|quitar|palabras|clase de texto|frase|rima|versos)/i;
// Una lista de fichas: { prompt, correct, pool, why }
export function fichas(texto) {
  const l = []; let ops = [], why = '', plantilla = '', lee = '';
  for (const x of texto.trim().split('\n')) {
    if (x[0] === '#') { lee = x.slice(1).trim(); continue; }
    if (x[0] === '>') { const [o, w, t] = partes(x.slice(1)); ops = o === 'x' ? [] : o.split(';').map(y => y.trim()); why = w; plantilla = t || ''; continue; }
    const p = partes(x), suya = p.length === 6 ? p.pop() : p.at(-1).startsWith('= ') ? p.pop().slice(2) : '';
    let [prompt, correct, ...pool] = p, razon = (suya || (lee && !GENERAL.test(prompt) && llano(lee).includes(llano(correct)) ? 'Vuelve al texto y búscalo: «%c».' : why)).replace(/%c/g, correct);
    if (plantilla) {
      const [a, b] = prompt.split('@');
      prompt = (b ? plantilla.replace('%2', b) : plantilla.replace(' (%2)', '')).replace('%1', a);
      razon = razon.replace(/%w/g, a.replace(/_+/, correct)).replace(/%1/g, a);
    }
    if (!pool.length) pool = ops;
    // Si la respuesta empieza la frase, todas las opciones van con mayúscula
    if (/^«?_{3,}/.test(prompt) && !plantilla && correct === may(correct)) pool = pool.map(may);
    l.push({ prompt, correct, pool, why: razon, ...(lee ? { lee } : {}) });
  }
  return l;
}
export const MAS = { ...MAS1, ...MAS2, ...MAS3, ...MAS4, ...MAS5 }, OYE = { escuchar1: OYE1, escuchar: OYE2, escuchar3: OYE3, escuchar4: OYE4, escuchar5: OYE5, escuchar6: OYE6 };

// cuantas: las que ya tenía el tema, para que todas salgan lo mismo
export const conMas = conservaTema((f, id, cuantas = 10) => {
  const l = MAS[id] ? fichas(MAS[id]) : OYE[id];
  if (!l) return f;
  const nueva = MAS[id] ? () => { const x = pick(l); return mc(x.prompt, x.correct, x.pool, x.why, x.lee ? { lee: x.lee } : {}); }
    : () => { const [t, p, c, ...o] = pick(l); return mc(`Escucha. ${p}`, c, o, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
  return () => Math.random() < l.length / (l.length + cuantas) ? nueva() : f();
});
