import test from 'node:test';
import assert from 'node:assert/strict';
import { newMoto, stepMoto, groundH, obstacleAt, landingKind, slopeAngle, rampAt, rampsNear, obstaclesNear } from '../js/moto.js';

const run = (input, secs, s = newMoto()) => {
  const evs = [];
  for (let t = 0; t < secs; t += 1 / 60) {
    evs.push(...stepMoto(s, typeof input === 'function' ? input(t, s) : input, 1 / 60));
    if (s.over) break;
  }
  return { s, evs };
};

// Jugador con habilidad: salta cuando un obstáculo que cuenta se acerca.
const listo = s => { const o = obstaclesNear(s.x).find(o => o.type !== 'charco' && !s.done[o.id] && o.x > s.x);
  return { gas: true, jump: !!(o && !s.air && o.x - s.x < 150 + s.v * .18) }; };

test('aceleración con inercia y desaceleración al soltar y frenar', () => {
  const { s } = run({ gas: true }, 4);
  assert.ok(s.v > 300, `debería coger velocidad (${s.v})`);
  const vMax = s.v;
  run({}, 1.5, s);
  assert.ok(s.v < vMax * .75, `sin gas debería perder velocidad (${s.v} de ${vMax})`);
  const antes = s.v;
  run({ brake: true }, 1, s);
  assert.ok(s.v < antes - 120, `el freno debería parar mucho más (${s.v} de ${antes})`);
});

test('las colinas lanzan la moto al aire y aterriza sin caerse jugando con habilidad', () => {
  const { s, evs } = run((t, st) => listo(st), 30);
  assert.ok(evs.filter(e => e === 'salto' || e === 'rampa').length >= 3, 'debería saltar varias veces');
  assert.equal(s.over, false);
  assert.ok(s.dist > 6000, `debería avanzar mucho (${s.dist})`);
});

test('caballito: RUEDA a pulsos suma puntos y no te tira; mantenido te tira hacia atrás', () => {
  const pulsos = run((t, s) => ({ ...listo(s), lean: !s.air && (t % 1.6) < .55 }), 25);
  assert.ok(pulsos.evs.includes('caballito'), 'debería contar caballito');
  assert.equal(pulsos.s.over, false);
  const soloGas = run((t, s) => listo(s), 25);
  assert.ok(pulsos.s.score > soloGas.s.score, 'el caballito debería dar más puntos que solo correr');
  const mantenido = run(t => ({ gas: true, lean: t > 4 }), 15);
  assert.equal(mantenido.s.over, true);
  assert.match(mantenido.s.reason, /caballito/);
  assert.ok(mantenido.evs.includes('peligro'), 'debería avisar antes de caerse');
});

test('aterrizaje: limpio alineado con la pendiente, caída de cabeza', () => {
  assert.equal(landingKind(slopeAngle(3000), 3000), 'limpio');
  assert.equal(landingKind(slopeAngle(3000) + 1.6, 3000), 'caida');
  const { s } = run((t, st) => ({ gas: true, lean: st.air }), 30);
  assert.equal(s.over, true, 'girar sin parar en el aire debería acabar en caída');
});

test('obstáculos deterministas de los cuatro tipos, lejos de las rampas, y choque que frena', () => {
  const tipos = new Set();
  for (let i = 1; i <= 80; i++) tipos.add(obstacleAt(i).type);
  assert.deepEqual([...tipos].sort(), ['barril', 'charco', 'roca', 'tronco']);
  assert.equal(obstacleAt(7).x, obstacleAt(7).x);
  for (let i = 1; i <= 80; i++) { const o = obstacleAt(i);
    for (const r of rampsNear(o.x)) assert.ok(!(o.x > r.x - 320 && o.x < r.x + r.L + 520), 'obstáculo pegado a una rampa'); }
  const { evs } = run({ gas: true }, 30);
  assert.ok(evs.some(e => e.startsWith('choque-')), 'corriendo debería chocar con algo');
});

test('SALTO esquiva obstáculos, respeta la pausa y la habilidad compensa: 3 choques acaban la partida', () => {
  const torpe = run({ gas: true }, 40);
  assert.equal(torpe.s.over, true);
  assert.equal(torpe.s.hits, 3);
  assert.match(torpe.s.reason, /Tres choques/);
  const listoRun = run((t, s) => listo(s), 40);
  assert.equal(listoRun.s.over, false);
  assert.equal(listoRun.s.hits, 0);
  assert.ok(listoRun.evs.includes('brinco'), 'debería usar el salto');
  assert.ok(listoRun.s.dist > torpe.s.dist * 1.5, 'la habilidad debe llegar mucho más lejos');
  // Pausa entre saltos: mantener SALTO no encadena brincos al aterrizar al instante.
  const s = newMoto(); s.x = 2000; s.y = groundH(2000); s.v = 330;
  const ev1 = stepMoto(s, { gas: true, jump: true }, 1 / 60);
  assert.ok(ev1.includes('brinco') && s.air && s.jumpCool > 0);
});

test('una rampa a buena velocidad lanza la moto lejos', () => {
  const r = rampAt(1), s = newMoto();
  s.x = r.x - 160; s.y = groundH(s.x); s.v = 380;
  const { evs } = run({ gas: true }, 1.5, s);
  assert.ok(evs.includes('rampa'), 'debería despegar por la rampa');
  assert.equal(s.over, false);
});

test('turbo: da un empujón por encima de la velocidad normal y gasta la carga', () => {
  const sinTurbo = run({ gas: true }, 6);
  const conTurbo = run(t => ({ gas: true, turbo: t > 3 }), 6);
  assert.ok(conTurbo.s.x > sinTurbo.s.x + 150, 'con turbo debería ir más lejos');
  let maxV = 0;
  run((t, s) => { maxV = Math.max(maxV, s.v); return { gas: true, turbo: t > 3 }; }, 8);
  assert.ok(maxV > 640, `el turbo debería superar la velocidad normal (${maxV})`);
});

test('sin gasolina la partida termina cuando la moto se para', () => {
  const s = newMoto(); s.fuel = 1;
  run({ gas: true }, 20, s);
  assert.equal(s.over, true);
  assert.match(s.reason, /gasolina/);
});
