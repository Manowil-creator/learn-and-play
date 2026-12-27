// Junta las preguntas de más de Sociales (desde la v4.26) con las de siempre. El formato de los textos está explicado en lengua-mas1.js
import { juntaMas } from './natura-mas.js';
import { MAS1 } from './sociales-mas1.js';

export const MAS = { ...MAS1 };
export const conMas = juntaMas(MAS);
