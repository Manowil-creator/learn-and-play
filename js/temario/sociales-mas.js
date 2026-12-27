// Junta las preguntas de más de Sociales (desde la v4.26) con las de siempre. El formato de los textos está explicado en lengua-mas1.js
import { juntaMas } from './natura-mas.js';
import { MAS1 } from './sociales-mas1.js';
import { MAS2 } from './sociales-mas2.js';
import { MAS3 } from './sociales-mas3.js';

export const MAS = { ...MAS1, ...MAS2, ...MAS3 };
export const conMas = juntaMas(MAS);
