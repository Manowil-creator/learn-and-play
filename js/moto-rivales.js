// Rivales del motocross (v4.40): tres pilotos que corren con la misma física que el jugador (moto.js), sin DOM.
// No hacen trampas: aceleran, saltan, se equivocan y se caen igual. Lo único que cambia es el ritmo que llevan.
import { newMoto, stepMoto, tramoEn, anguloCaida, wrapPi, faltaCaer, SUELTA, MAX_CAIDAS } from './moto.js';

// Los tres motoristas de los campeonatos (js/rivales.js). ritmo: parte de la velocidad punta; fallo: probabilidad de caerse en un salto.
// aspecto: colores y casco, con las mismas claves que las prendas del garaje.
export const CORREDORES = [
  { id: 'moto', n: 'Rayo Conejo', corto: 'Rayo', ritmo: .9, fallo: .05, dorsal: '3', color: 'hielo', casco: 'conejo', modelo: 'cross' },
  { id: 'reno', n: 'Trueno el Reno', corto: 'Trueno', ritmo: .83, fallo: .09, dorsal: '24', color: 'verde', casco: 'reno', modelo: 'retro' },
  { id: 'cometa', n: 'Cometa Chispa', corto: 'Chispa', ritmo: .76, fallo: .13, dorsal: '88', color: 'morado', casco: 'cometa', modelo: 'cohete' },
];
const SALIDA = [-40, -80, -118];                        // parrilla: el jugador sale delante

// facil: ritmo algo más bajo (en los campeonatos lo que cuenta es el objetivo de la ronda, no el puesto).
export function nuevosRivales(n, { azar = Math.random, facil = false } = {}) {
  return CORREDORES.map((c, i) => {
    const s = newMoto(n); s.x = SALIDA[i];
    return { ...c, s, ritmo: Math.min(.97, c.ritmo + Math.min(.12, .015 * (n - 1)) - (facil ? .06 : 0)), fallo: c.fallo * Math.max(.4, 1 - .06 * (n - 1)), azar, salto: -1, malo: false, pinta: -1, caidas: 0, llega: 0 };
  });
}

// Qué pulsa un rival en este momento
export function mandos(r, xJugador) {
  const s = r.s, k = tramoEn(s.x);
  if (s.air) {
    if (r.malo) return { gas: true, lean: true };       // hoy se le va la mano en el aire
    const d = wrapPi(anguloCaida(s) - s.pitch - s.pitchV * .2); return { gas: d > .05, lean: r.pinta === 1 ? s.truco === null && s.airT < .2 || d > .6 : d > .6, fwd: r.pinta === 2 ? s.truco === null && s.airT < .2 || d < -.45 : d < -.45, truco: r.pinta >= 0 && s.airT > .1 && faltaCaer(s) > SUELTA + .1 };
  }
  const z = k.zona && s.x > k.zona.a - 150 && s.x < k.zona.b ? k.zona.tipo : '', falta = k.r - s.x, d = s.x - xJugador;
  // Si se escapa mucho afloja un poco, y si se queda atrás aprieta: la carrera se mantiene viva
  const v = Math.max(580 * Math.min(1, r.ritmo * (d > 420 ? .84 : d < -600 ? 1.08 : 1)), falta > -240 && falta < 700 ? k.vReq * 1.12 : 0);
  const I = { gas: s.v < v };
  if (z === 'hielo') I.gas = s.v < 130; else if (z === 'barro') { I.lean = s.rel < .45; I.gas = s.rel < .8; } else { if (s.rel > .5) I.gas = false; if (z) I.fwd = true; }
  I.turbo = k.turbo && falta < 430 && falta > 0;
  return I;
}

// Un paso de todos. Devuelve [{r, e}] con lo que les pasa, para los sonidos y los efectos. t: tiempo de carrera
export function correnRivales(rs, xJugador, dt, t) {
  const ev = [];
  for (const r of rs) {
    const s = r.s; if (s.over) continue;
    for (const e of stepMoto(s, mandos(r, xJugador), dt)) {
      if (e === 'rampa' && s.sec.i !== r.salto) { r.salto = s.sec.i; r.malo = r.caidas < MAX_CAIDAS - 1 && r.azar() < r.fallo; r.pinta = r.azar() < .4 ? Math.floor(r.azar() * 3) : -1; }
      if (e === 'toma' || e === 'caida') r.malo = false;
      if (e === 'caida') { r.caidas++; s.hits = Math.min(s.hits, MAX_CAIDAS - 1); } // un rival nunca abandona
      if (e === 'meta') r.llega = t;
      ev.push({ r, e });
    }
  }
  return ev;
}

// Puesto del jugador ahora mismo (1 a 4)
export const puesto = (s, rs) => 1 + rs.filter(r => r.llega ? !s.ganada || r.llega < s.t : !s.ganada && r.s.x > s.x).length;
// Orden final. Los que aún no han llegado van por lo que llevan recorrido
export function clasificacion(s, rs) {
  const l = rs.map(r => ({ id: r.id, n: r.corto, x: r.s.x, t: r.llega }));
  l.splice(s.ganada ? puesto(s, rs) - 1 : 3, 0, null); // sin llegar a la meta no hay podio
  const orden = l.filter(Boolean).sort((a, b) => (a.t || 1e9) - (b.t || 1e9) || b.x - a.x);
  return l.map(q => q ? orden.shift() : { id: 'yo', n: 'Tú', x: s.x, t: s.ganada ? s.t : 0 });
}
