// Junta las preguntas de más de Naturaleza (desde la v4.23) con las de siempre. El formato de los textos está explicado en lengua-mas1.js
import { pick, mc, conservaTema } from './util.js';
import { fichas } from './lengua-mas.js';
import { MAS1 } from './natura-mas1.js';
import { MAS2 } from './natura-mas2.js';
import { MAS3 } from './natura-mas3.js';
import { MAS4 } from './natura-mas4.js';
import { MAS5 } from './natura-mas5.js';

export const MAS = { ...MAS1, ...MAS2, ...MAS3, ...MAS4, ...MAS5 };

// La usan Naturaleza y Sociales. cuantas: las que ya tenía el tema, para que todas salgan lo mismo
export const juntaMas = MAS => conservaTema((f, id, cuantas = 10) => {
  if (!MAS[id]) return f;
  const l = fichas(MAS[id]);
  const g = () => { if (Math.random() >= l.length / (l.length + cuantas)) return f(); const x = pick(l); return mc(x.prompt, x.correct, x.pool, x.why, {}); };
  if (f.fichas) g.fichas = f.fichas; // js/migra.js busca en ellas de qué tema es lo guardado antes de la v3.25
  return g;
});
export const conMas = juntaMas(MAS);
