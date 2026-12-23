import test from 'node:test';
import assert from 'node:assert/strict';
import { newMoto, stepMoto, groundH, slopeAngle, rideY, ruedas, landingKind, tramo, tramoEn, RAMPAS, OBSTACULOS, HB, PIT, MAX_CAIDAS } from '../js/moto.js';

const run = (input, secs, s = newMoto(), cada = () => {}) => {
  const evs = [];
  for (let t = 0; t < secs && !s.over; t += 1 / 60) { evs.push(...stepMoto(s, typeof input === 'function' ? input(t, s) : input, 1 / 60)); cada(s, t); }
  return { s, evs };
};
// Coloca la moto justo después de un tramo, como tras una caída.
const antesDe = i => { const s = newMoto(); s.x = tramo(i - 1).end + HB + 15; s.y = rideY(s.x); s.v = 260; return s; };
const turboCerca = s => { const k = tramoEn(s.x); return k.turbo && !s.air && k.r - s.x < 450; };
const habil = (t, s) => ({ gas: true, turbo: turboCerca(s) });

test('circuito: siempre rampa y después obstáculo, con variedad y al nivel del suelo', () => {
  const rampas = new Set(), obst = new Set();
  for (let i = 0; i < 80; i++) {
    const s = tramo(i); rampas.add(s.tipo); obst.add(s.obst);
    assert.ok(s.from < s.r && s.r < s.lip && s.lip < s.zoneEnd && s.zoneEnd < s.end, `tramo ${i} mal ordenado`);
    assert.ok(s.pit || s.items.length, `tramo ${i} sin obstáculo`);
    for (const o of s.items) {
      assert.ok(o.x - o.w / 2 > s.lip && o.x + o.w / 2 <= s.zoneEnd, `tramo ${i}: obstáculo fuera de la zona de salto`);
      for (const q of [-.5, 0, .5]) assert.equal(groundH(o.x + o.w * q), s.level, `tramo ${i}: obstáculo flotando o enterrado`);
    }
    if (s.pit) { assert.ok(s.pit.a > s.lip); assert.equal(groundH((s.pit.a + s.pit.b) / 2), s.level - PIT); }
    assert.ok(groundH(s.lip - 1) > s.level + 80, 'la rampa debe levantar la moto');
  }
  assert.deepEqual([...rampas].sort(), Object.keys(RAMPAS).sort());
  assert.deepEqual([...obst].sort(), Object.keys(OBSTACULOS).sort());
});

test('en el suelo las dos ruedas pisan exactamente la pista', () => {
  run({ gas: true }, 12, newMoto(), s => { if (s.air || s.crash || s.rel) return; const w = ruedas(s);
    assert.ok(Math.abs(w.ry - groundH(s.x - HB)) < 1e-6);
    assert.ok(Math.abs(w.fy - groundH(w.fx)) < 1, `rueda delantera a ${w.fy - groundH(w.fx)} del suelo en ${s.x}`); });
});

test('solo se despega en las rampas y no hay botón de salto', () => {
  let antes = false;
  const { evs } = run((t, s) => ({ ...habil(t, s), jump: true }), 40, newMoto(), s => {
    if (s.air && !antes) assert.ok(Math.abs(s.airFrom + HB - s.sec.lip) < 1e-6, `despegó fuera de una rampa en ${s.airFrom}`);
    antes = s.air; });
  assert.ok(evs.filter(e => e === 'rampa').length > 8);
});

test('aceleración con inercia, freno y marcha', () => {
  const s = newMoto(); run({ gas: true }, 1.6, s); const v = s.v;
  assert.ok(v > 350); run({ brake: true }, .4, s); assert.ok(s.v < v - 120);
});

test('todos los saltos son posibles: con gas (y turbo donde lo pide), también justo después de una caída', () => {
  for (let i = 1; i < 80; i++) { const s = antesDe(i), k = tramo(i);
    while (s.x < k.end && !s.crash) { s.fuel = 100; stepMoto(s, habil(0, s), 1 / 60); } // con gasolina: aquí se mide el salto
    assert.equal(s.crash, null, `tramo ${i} (${k.tipo}, ${k.obst}) imposible: ${s.reason}`); }
});

test('ir despacio acaba contra el obstáculo; los saltos de turbo no salen solo con gas', () => {
  for (let i = 1; i < 8; i++) { const s = antesDe(i), k = tramo(i);
    while (s.x < k.end && !s.crash) stepMoto(s, k.turbo ? { gas: true } : { gas: s.v < 190 }, 1 / 60);
    assert.equal(s.crash?.tipo, k.obst, `tramo ${i}`); }
});

test('caída: piloto y moto salen por separado, vuelve pasado el obstáculo y a la tercera se acaba', () => {
  const s = newMoto(); let caidas = 0, separados = 0;
  const { evs } = run((t, q) => ({ gas: q.v < 200 }), 90, s, q => { if (q.crash) separados = Math.max(separados, Math.abs(q.crash.piloto.x - q.crash.moto.x)); });
  caidas = evs.filter(e => e === 'caida').length;
  assert.equal(caidas, MAX_CAIDAS); assert.equal(s.hits, MAX_CAIDAS); assert.equal(s.over, true);
  assert.equal(evs.filter(e => e === 'vuelve').length, MAX_CAIDAS - 1);
  assert.ok(separados > 100); assert.ok(evs.includes('bote-piloto') && evs.includes('bote-moto'));
});

test('aterrizaje: limpio, brusco o caída según el ángulo; girar sin parar tira', () => {
  assert.equal(landingKind(.1, 0), 'limpio'); assert.equal(landingKind(.8, 0), 'brusco'); assert.equal(landingKind(1.6, 0), 'caida');
  assert.equal(landingKind(Math.PI * 2, 0), 'limpio');
  const { evs } = run((t, s) => ({ gas: true, lean: s.air }), 30);
  assert.ok(evs.includes('choque-aterrizaje'));
});

test('voltereta completa en la rampa gigante', () => {
  const s = antesDe(4); assert.equal(tramo(4).tipo, 'gigante');
  const { evs } = run((t, q) => ({ gas: true, lean: q.air && q.rot < 5.2 }), 5, s);
  assert.ok(evs.includes('voltereta')); assert.equal(s.hits, 0);
});

test('caballito: a pulsos puntúa; mantenido avisa y tira hacia atrás', () => {
  const s = newMoto(), { evs } = run((t) => ({ gas: true, lean: t > .8 }), 5, s);
  assert.ok(evs.includes('caballito') && evs.includes('peligro') && evs.includes('choque-caballito'));
});

test('turbo: supera la velocidad normal y gasta carga', () => {
  const s = newMoto(); s.v = 560; const carga = s.turbo; run({ gas: true, turbo: true }, .5, s);
  assert.ok(s.v > 640 && s.turbo < carga);
});

test('la gasolina se acaba: ninguna partida es infinita', () => {
  const seco = newMoto(); seco.fuel = 1; run({ gas: true }, 20, seco);
  assert.equal(seco.over, true);
  const { s } = run(habil, 240); assert.equal(s.over, true); assert.ok(s.dist > 40000, `la habilidad debe llegar lejos (${s.dist})`);
});
