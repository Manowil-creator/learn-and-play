// Aprender a llevar el coche (v4.62), sin DOM: una vuelta a solas en el primer circuito. Cuando toca algo nuevo, todo se para,
// se ilumina el botón y no sigue hasta que se pulsa. Todas las frases están grabadas (tools/voces)
import { curva, nivelCarga } from './coches.js';
export const DICE = {
  solo: ['', 'El coche corre solo. ¡Tú lo llevas!'],
  gira: ['gira', '¡Una curva! Pulsa la flecha.'],
  derrapa: ['derrapa', 'Con la flecha pulsada, mantén DERRAPE.'],
  aguanta: ['', '¡Aguanta! Salen chispas.'],
  suelta: ['no-derrapa', '¡Suelta DERRAPE y saldrá el turbo!'],
  turbo: ['turbo', 'Pulsa TURBO para correr más.'],
  salto: ['', '¡Una rampa! Ve recto.'],
  truco: ['truco', '¡A volar! Pulsa TRUCO.'],
  otra: ['', '¡Casi! Vamos otra vez.'],
};
export const FIN = '¡Ya sabes conducir!';
export const nuevaEscuela = () => { const E = { paso: 'solo', pide: '', luz: '', lado: 0, fase: 0, t: 0, fin: false }; return E; };
const di = (E, id, ev) => { E.paso = id; E.pide = E.luz = DICE[id][0]; E.t = 0; ev.push('di'); };
const cumple = (E, I) => { const g = E.lado > 0 ? I.derecha : I.izquierda; return E.pide === 'gira' ? g : E.pide === 'derrapa' ? I.derrapa && (I.derecha || I.izquierda) : E.pide === 'no-derrapa' ? !I.derrapa : !!I[E.pide]; };
// Se llama antes de cada paso. Devuelve true si el mundo tiene que esperar; ev recibe 'di' cuando hay frase nueva
export function guia(E, T, c, I, dt, ev) {
  if (E.pide) { if (!cumple(E, I)) return true; E.pide = ''; if (E.paso === 'suelta') E.fase = 3; }
  E.t += dt; E.luz = ''; const k = curva(T, c.s + 6), lado = Math.sign(k), cerrada = Math.abs(k) > .014;
  if (E.fase === 0) { if (c.s > 25 && cerrada) { E.lado = lado; E.fase = 1; di(E, 'gira', ev); } }
  else if (E.fase === 1) { E.luz = cerrada ? 'gira' : ''; E.lado = lado; if (E.t > 1.1 && cerrada && !c.aire && !c.fuera && Math.abs(c.st) > .5) { E.fase = 2; di(E, 'derrapa', ev); } }
  else if (E.fase === 2) { // derrapando hasta que salen chispas
    E.lado = lado; if (c.der && E.t > .3 && E.paso === 'derrapa') di(E, 'aguanta', ev);
    if (nivelCarga(c) > 0) di(E, 'suelta', ev); else if (!c.der && E.t > 1.2 && cerrada && Math.abs(c.st) > .5) di(E, 'derrapa', ev); else if (!c.der && cerrada) E.luz = 'gira';
  } else if (E.fase === 3) { if (!cerrada && E.t > 1.6 && !c.aire) { E.fase = 4; c.turbo = 100; di(E, 'turbo', ev); } }
  else if (E.fase === 4) { const e = T.rampas[0].a - ((c.s % T.L) + T.L) % T.L; if (e > 0 && e < 60 && E.t > 1) { E.fase = 5; di(E, 'salto', ev); } }
  else if (E.fase === 5) { if (c.aire && c.vuelo > .12) { E.fase = 6; di(E, 'truco', ev); } else if (E.t > 6) { E.fase = 4; di(E, 'otra', ev); } }
  else if (E.fase === 6 && !c.aire && E.t > .8) E.fin = true;
  return false;
}
