// La escuela de moto (v4.45), sin DOM: un recorrido corto con la física de verdad donde se practica cada mando.
// Cuando toca aprender algo, la moto se queda quieta, se ilumina el botón y no sigue hasta que se pulsa. Caerse no cuenta: se repite.
import { newMoto, stepMoto, tramo, tramoEn, anguloCaida, wrapPi, rideY, slopeAngle } from './moto.js';

// b: botón que se espera (con «no-», soltarlo). Sin b, solo es un aviso y la moto no se para. Todas las frases están grabadas (tools/voces)
export const DICE = {
  gas: ['gas', 'Mantén pulsado GAS para correr.'],
  rampa: ['', 'Las rampas te hacen saltar. ¡Sigue con GAS!'],
  fwd: ['fwd', 'Pulsa ADELANTE para bajar la rueda de delante.'],
  lean: ['lean', 'Pulsa ATRÁS para levantar la rueda de delante.'],
  verde: ['', 'Lleva la flecha a lo verde.'],
  cuesta: ['fwd', 'En las cuestas se levanta la rueda. Pulsa ADELANTE.'],
  turbo: ['turbo', 'Mantén pulsado TURBO para saltar más lejos.'],
  truco: ['truco', '¡Qué alto! Mantén pulsado TRUCO.'],
  suelta: ['no-truco', '¡Suelta TRUCO antes de caer!'],
  carteles: ['', 'Los carteles azules te dicen qué hacer.'],
  otra: ['', '¡Casi! Vamos otra vez.'],
  bien: ['', '¡Muy bien!'],
};
export const FIN = '¡Ya sabes llevar la moto!';
const TRAMOS = 4;                                       // salto, cuesta y salto, turbo, y truco

const falta = s => wrapPi(anguloCaida(s) - s.pitch - s.pitchV * .2);
export function nuevaEscuela() {
  const s = newMoto(0); s.exig = .3; s.turbo = 0;
  const E = { s, paso: '', pide: '', luz: '', fase: 0, tramo: 0, fallos: 0, espera: 0, fin: false, giro: '' }; di(E, 'gas'); return E;
}
// Enseña una frase; si lleva botón, para la moto hasta que se pulse
function di(E, id, ev) { E.paso = id; E.pide = E.luz = DICE[id][0]; E.espera = 0; ev?.push('di'); }
// Donde se empieza (o se repite) cada tramo, siempre en llano y ya en marcha
function coloca(E) {
  const s = newMoto(0), k = tramo(E.tramo), x = E.tramo ? k.zona ? k.zona.a - 420 : k.r - 700 : 0;
  Object.assign(s, { exig: .3, x, y: rideY(x), pitch: slopeAngle(x), v: E.tramo ? 420 : 0, minX: x - 60, turbo: E.tramo === 2 ? 100 : 0, inv: 1 }); E.s = s; E.fase = 0;
}
const cumple = (pide, input) => pide.startsWith('no-') ? !input[pide.slice(3)] : !!input[pide];

export function avanzaEscuela(E, input, dt) {
  if (E.fin) return [];
  if (E.pide) { if (!cumple(E.pide, input)) return []; E.pide = ''; E.espera = 0; }
  const s = E.s, k = tramoEn(s.x), ev = []; E.espera += dt;
  // En el aire, cámara lenta: da tiempo a mirar la flecha. Sin cansar: el gas se mantiene solo mientras se atiende a otro botón
  const I = { ...input, turbo: input.turbo && E.tramo === 2 }, lento = s.air && s.sec.i < 2 ? .5 : s.air ? .7 : 1;
  if (s.air || E.espera < 1 && E.luz !== 'gas') I.gas = s.air ? falta(s) > .1 : true;
  ev.push(...stepMoto(s, I, dt * lento)); E.luz = '';

  if (s.crash) { if (s.crash.t > 1.2) { E.fallos++; coloca(E); di(E, 'otra', ev); } return ev; }
  if (s.meta) { if (s.over || s.meta > 1.4) E.fin = true; return ev; }
  if (!s.air && k.i > E.tramo && k.i < TRAMOS) {         // tramo superado
    if (E.tramo === 3) return ev;
    E.tramo = k.i; E.fase = 0; di(E, 'bien', ev); s.turbo = k.i === 2 ? 100 : 0;
  }
  if (s.air) {
    const d = falta(s), n = s.sec.i;
    if (n < 2) {                                          // un salto para cada botón del cuerpo
      const quiere = n ? 'lean' : 'fwd';
      if (ev.includes('rampa')) { s.pitchV += n ? -2.6 : 2.2; E.fase = 5; }
      if (E.fase === 5 && s.airT > .3) { E.fase = 6; if (Math.sign(d) === (n ? 1 : -1)) di(E, quiere, ev); else di(E, 'verde', ev); }
      else if (E.fase === 6 && E.espera > 1.1) { E.fase = 7; di(E, 'verde', ev); }
    } else if (n === 3) {
      if (E.fase < 5 && s.airT > .18) { E.fase = 5; di(E, 'truco', ev); }
      else if (E.fase === 5 && s.truco?.p >= 1) { E.fase = 6; di(E, 'suelta', ev); }
    }
    if (!E.pide && Math.abs(d) > .3 && E.fase !== 5) E.luz = d > 0 ? 'lean' : 'fwd';
    return ev;
  }
  if (!s.trucos && s.done.s3 && E.fallos < 3) { E.fallos++; coloca(E); di(E, 'otra', ev); return ev; } // cayó sin hacer el truco
  if (s.done.s3) { if (E.fase < 9) { E.fase = 9; di(E, 'carteles', ev); } return ev; }
  if (E.tramo === 0 && E.fase === 0 && s.x > k.r - 620) { E.fase = 1; di(E, 'rampa', ev); }
  if (E.tramo === 1 && s.zona === 'cuesta') { if (E.fase < 2 && s.x > k.zona.a + 90) { E.fase = 2; di(E, 'cuesta', ev); } else if (s.rel > .25) E.luz = 'fwd'; }
  if (E.tramo === 2 && s.x > k.r - 520) { if (E.fase < 1) { E.fase = 1; di(E, 'turbo', ev); } else if (!s.turboOn) E.luz = 'turbo'; }
  if (!E.pide && !E.luz && !input.gas && s.v < 250) E.luz = 'gas';
  return ev;
}
