import test from 'node:test';
import assert from 'node:assert/strict';
import { newMoto, stepMoto, groundH, slopeAngle, rideY, ruedas, landingKind, tramo, tramoEn, anguloCaida, wrapPi, medallas, saltosDe,
  RAMPAS, OBSTACULOS, ZONAS, HB, PIT, MAX_CAIDAS } from '../js/moto.js';

const run = (input, secs, s = newMoto(), cada = () => {}) => {
  const evs = [];
  for (let t = 0; t < secs && !s.over; t += 1 / 60) { evs.push(...stepMoto(s, typeof input === 'function' ? input(s, t) : input, 1 / 60)); cada(s); }
  return { s, evs };
};
// Coloca la moto en marcha en un punto de la pantalla n.
const en = (n, x, v) => { const s = newMoto(n); s.x = typeof x === 'function' ? x() : x; s.y = rideY(s.x); s.v = v; return s; };
// Jugador que mira el indicador: endereza en el aire, controla la rueda y hace caso a los carteles.
const habil = s => {
  const k = tramoEn(s.x), I = { gas: true };
  if (s.air) { const d = wrapPi(anguloCaida(s) - s.pitch - s.pitchV * .2); return { gas: d > .05, lean: d > .6, fwd: d < -.45 }; }
  const z = k.zona && s.x > k.zona.a - 150 && s.x < k.zona.b ? k.zona.tipo : '';
  if (z === 'hielo') I.gas = s.v < 130; else if (z === 'barro') { I.lean = s.rel < .45; I.gas = s.rel < .8; } else { if (s.rel > .5) I.gas = false; if (z) I.fwd = true; }
  I.turbo = k.turbo && k.r - s.x < 430 && k.r > s.x; return I;
};
const pantallas = [1, 2, 3, 4, 5, 6, 7, 8, 12, 15, 20];

test('circuito: siempre rampa y después obstáculo, con variedad y al nivel del suelo', () => {
  const rampas = new Set(), obst = new Set(), zonas = new Set();
  for (const n of pantallas) { newMoto(n);
    for (let i = 0; i < saltosDe(n); i++) {
      const s = tramo(i), donde = `pantalla ${n}, tramo ${i}`; rampas.add(s.tipo); obst.add(s.obst); if (s.zona) zonas.add(s.zona.tipo);
      assert.ok(s.from < s.r && s.r < s.lip && s.lip < s.zoneEnd && s.zoneEnd < s.end, `${donde} mal ordenado`);
      assert.ok(s.pit || s.items.length, `${donde} sin obstáculo`);
      if (s.zona) assert.ok(s.zona.a > s.from && s.r - s.zona.b >= 700, `${donde}: sin carrerilla tras la zona`);
      for (const o of s.items) {
        assert.ok(o.x - o.w / 2 > s.lip && o.x + o.w / 2 <= s.zoneEnd, `${donde}: obstáculo fuera de la zona de salto`);
        for (const q of [-.5, 0, .5]) assert.equal(groundH(o.x + o.w * q), s.level, `${donde}: obstáculo flotando o enterrado`);
      }
      if (s.pit) { assert.ok(s.pit.a > s.lip); assert.equal(groundH((s.pit.a + s.pit.b) / 2), s.level - PIT); }
      assert.ok(groundH(s.lip - 1) > s.level + 80, 'la rampa debe levantar la moto');
    } }
  assert.deepEqual([...rampas].sort(), Object.keys(RAMPAS).sort());
  assert.deepEqual([...obst].sort(), Object.keys(OBSTACULOS).sort());
  assert.deepEqual([...zonas].sort(), Object.keys(ZONAS).sort());
});

test('el terreno no da escalones salvo en rampas, fosos y montículos', () => {
  for (const n of pantallas) { const s = newMoto(n);
    for (let x = 0; x < s.metaX + 600; x += 4) { const k = tramoEn(x); if (x > k.r - 8) continue;
      assert.ok(Math.abs(groundH(x + 4) - groundH(x)) < 6, `escalón en pantalla ${n}, x=${x}`); } }
});

test('en el suelo las dos ruedas pisan exactamente la pista', () => {
  run(habil, 25, newMoto(), s => { if (s.air || s.crash || s.rel) return; const w = ruedas(s);
    assert.ok(Math.abs(w.ry - groundH(s.x - HB)) < 1e-6);
    assert.ok(Math.abs(w.fy - groundH(w.fx)) < 1, `rueda delantera a ${w.fy - groundH(w.fx)} del suelo en ${s.x}`); });
});

test('solo se despega en las rampas y no hay botón de salto', () => {
  let antes = false;
  const { evs } = run(s => ({ ...habil(s), jump: true }), 60, newMoto(2), s => {
    if (s.air && !antes) assert.ok(Math.abs(s.airFrom + HB - s.sec.lip) < 1e-6, `despegó fuera de una rampa en ${s.airFrom}`);
    antes = s.air; });
  assert.equal(evs.filter(e => e === 'rampa').length, saltosDe(2));
});

test('solo con el gas no se pasa ninguna pantalla', () => {
  for (const n of pantallas) { const { s } = run({ gas: true }, 120, newMoto(n)); assert.equal(s.over, true); assert.equal(s.ganada, false, `pantalla ${n}`); }
});

test('con equilibrio se llega a la meta sin caídas y con las tres medallas', () => {
  for (const n of pantallas) { const { s, evs } = run(habil, 150, newMoto(n));
    assert.equal(s.ganada, true, `pantalla ${n}: ${s.reason} en ${s.x}`); assert.ok(evs.includes('meta'));
    assert.deepEqual(medallas(s), [true, true, true], `pantalla ${n}: ${s.hits} caídas, ${s.t} s`); }
});

test('gas: empina la moto al salir, y más cuanto más exigente es la pantalla', () => {
  const pico = n => { let m = 0; run({ gas: true }, 2, newMoto(n), s => { m = Math.max(m, s.rel); }); return m; };
  assert.ok(pico(1) > .3 && pico(1) < 1, `${pico(1)}`); assert.ok(pico(6) > pico(1) + .2);
});

test('en el aire el gas sube el morro y sin gas baja', () => {
  const salto = I => { const s = en(6, () => tramo([...Array(9).keys()].find(i => tramo(i).tipo === 'madera')).r - 60, 480); while (!s.air) stepMoto(s, { gas: true }, 1 / 60); const p = s.pitch; for (let i = 0; i < 25; i++) stepMoto(s, I, 1 / 60); return s.pitch - p; };
  assert.ok(salto({ gas: true }) > .1); assert.ok(salto({}) < -.05);
  assert.ok(salto({ lean: true }) > salto({ gas: true })); assert.ok(salto({ fwd: true }) < salto({}));
});

test('zonas: cada una castiga hacerlo mal y se pasa con su gesto', () => {
  for (const n of [4, 5, 6, 7, 8, 11, 12, 18, 20]) { newMoto(n);
    for (let i = 1; i < saltosDe(n); i++) { newMoto(n); const z = tramo(i).zona; if (!z || z.tipo === 'balancin') continue;
      const pasa = f => { const s = en(n, z.a - 230, 520); let t = 0; while (s.x < z.b + 60 && !s.crash && t < 20) { stepMoto(s, f(s), 1 / 60); t += 1 / 60; } return { s, t }; };
      const mal = pasa(() => ({ gas: true }));
      const bien = pasa(z.tipo === 'cuesta' || z.tipo === 'dunas' ? s => ({ gas: s.rel < .5, fwd: true }) : z.tipo === 'baches' || z.tipo === 'hielo' ? () => ({}) : s => ({ gas: s.rel < .8, lean: s.rel < .45 }));
      assert.equal(bien.s.crash, null, `${z.tipo} en pantalla ${n}: ${bien.s.reason}`);
      if (z.tipo === 'barro' || z.tipo === 'hielo') assert.ok(mal.t > bien.t * 1.3, `${z.tipo} debe frenar si se hace mal (${mal.t} y ${bien.t})`); else if (n > 4) assert.equal(mal.s.crash?.tipo, 'caballito', `${z.tipo} en pantalla ${n}`); } }
});

test('ir despacio acaba contra el obstáculo', () => {
  const s = newMoto(1), { evs } = run(q => ({ ...habil(q), gas: q.v < 190, turbo: false }), 30, s);
  assert.ok(evs.includes('choque-piedras'));
});

test('caída: piloto y moto por separado, vuelve más adelante y a la tercera se acaba', () => {
  let separados = 0, xCaida = 0;
  const { s, evs } = run({ gas: true }, 90, newMoto(3), q => { if (q.crash) { separados = Math.max(separados, Math.abs(q.crash.piloto.x - q.crash.moto.x)); xCaida = q.x; } else if (q.inv > 1.7) assert.ok(q.x >= xCaida); });
  assert.equal(evs.filter(e => e === 'caida').length, MAX_CAIDAS); assert.equal(s.over, true);
  assert.equal(evs.filter(e => e === 'vuelve').length, MAX_CAIDAS - 1); assert.ok(separados > 60);
});

test('aterrizaje: limpio, brusco o caída según el ángulo; las primeras pantallas perdonan más', () => {
  assert.equal(landingKind(.1, 0), 'limpio'); assert.equal(landingKind(.6, 0), 'brusco'); assert.equal(landingKind(1.2, 0), 'caida');
  assert.equal(landingKind(Math.PI * 2, 0), 'limpio'); assert.equal(landingKind(.42, 0, .55), 'limpio');
});

test('voltereta completa en la rampa gigante', () => {
  newMoto(2); assert.equal(tramo(0).tipo, 'gigante');
  const { s, evs } = run(q => q.air && q.rot < 5.3 ? { lean: true } : q.air ? habil(q) : { gas: q.rel < .5 }, 5.5, newMoto(2));
  assert.ok(evs.includes('voltereta')); assert.equal(s.hits, 0);
});

test('turbo: supera la velocidad normal y gasta carga', () => {
  const s = newMoto(); s.v = 560; const carga = s.turbo; run({ gas: true, turbo: true }, .5, s);
  assert.ok(s.v > 640 && s.turbo < carga);
});

// v4.44.0: mundos
test('mundos: cada uno trae lo suyo, dibujado, y ninguno usa lo de otro', async () => {
  const { MUNDOS, mundoDe } = await import('../js/moto.js'), { TEMAS, FOSOS, CARTEL, RESTOS, piezas } = await import('../js/moto-mundos.js');
  assert.deepEqual(TEMAS.map(t => t.id), MUNDOS.map(m => m.id));
  const P = piezas({}), viejos = ['piedras', 'troncos', 'barrera', 'neumaticos', 'barriles', 'paja', 'coche', 'agua', 'barro'];
  for (const [id, o] of Object.entries(OBSTACULOS)) { if (o.foso) assert.ok(FOSOS[id], id); else assert.ok(P.OBST[id] || viejos.includes(id), id); if (!viejos.includes(id)) assert.ok(CARTEL[id] && RESTOS[id], id); }
  for (let n = 1; n <= 24; n++) { newMoto(n); const M = mundoDe(n); let suyos = 0;
    for (let i = 0; i < saltosDe(n); i++) { const s = tramo(i); if (M.propios.includes(s.obst)) suyos++; for (const m of MUNDOS) if (m !== M) assert.ok(!m.propios.includes(s.obst), `${s.obst} en ${M.id}`); if (s.zona) assert.ok(n === 1 || M.zonas.includes(s.zona.tipo) || ['baches', 'balancin'].includes(s.zona.tipo)); }
    assert.ok(suyos >= 2, `pantalla ${n}: solo ${suyos}`); }
});
test('más largas que antes, y se pueden acabar todas', () => {
  assert.deepEqual([1, 2, 6, 12, 30].map(saltosDe), [7, 8, 10, 13, 13]);
  for (let n = 1; n <= 40; n++) { const { s } = run(habil, 200, newMoto(n)); assert.ok(s.ganada && s.hits <= 1, `pantalla ${n}: ${s.hits} caídas`); }
});
test('un salto seguido deja sitio aunque se llegue a todo gas', () => {
  let hay = 0; for (let n = 3; n <= 30; n++) { newMoto(n); for (let i = 1; i < saltosDe(n); i++) { const s = tramo(i); if (!s.seguido) continue; hay++; assert.ok(s.r - s.from >= 100 && !s.zona && !s.turbo); } } assert.ok(hay > 10);
});

// v4.45.0: la escuela
test('escuela: quien pulsa lo que se ilumina la acaba, aprende todos los mandos y no se cae', async () => {
  const { nuevaEscuela, avanzaEscuela, DICE } = await import('../js/moto-escuela.js');
  for (const tarda of [0, .5, 3]) {
    const E = nuevaEscuela(), vistos = new Set(['gas']), I = {}; let t = 0, quieta = 0, x = 0, caidas = 0, malos = 0;
    while (!E.fin && t < 150) {
      quieta = E.pide ? quieta + 1 / 60 : 0; I.gas = true;
      if (!E.pide || quieta >= tarda) { I.lean = E.luz === 'lean'; I.fwd = E.luz === 'fwd'; I.turbo = E.luz === 'turbo' || E.s.turboOn && !E.s.air; if (E.luz === 'truco') I.truco = true; if (E.luz === 'no-truco') I.truco = false; }
      if (E.pide) { const antes = E.s.x; assert.deepEqual(avanzaEscuela(E, {}, 1 / 60).length && !E.pide.startsWith('no-') ? 1 : 0, 0); if (!E.pide.startsWith('no-') && E.pide) assert.equal(E.s.x, antes, 'espera quieta'); }
      for (const e of avanzaEscuela(E, I, 1 / 60)) { if (e === 'caida') caidas++; if (e === 'di') vistos.add(E.paso); if (e === 'brusco') malos++; } t += 1 / 60;
    }
    assert.ok(E.fin, `no acaba: ${E.paso} en ${E.s.x}`); assert.equal(caidas, 0); assert.equal(E.fallos, 0); assert.ok(E.s.trucos >= 1);
    for (const k of Object.keys(DICE)) if (k !== 'otra') assert.ok(vistos.has(k), `falta ${k}`);
    if (!tarda) assert.ok(t < 60, `${t} s`);
  }
});
test('escuela: caerse repite el tramo y no acaba el juego', async () => {
  const { nuevaEscuela, avanzaEscuela } = await import('../js/moto-escuela.js'); const E = nuevaEscuela(); let caidas = 0;
  for (let t = 0; t < 90 && !E.fin; t += 1 / 60) { const I = { gas: true, lean: true, fwd: E.pide === 'fwd', turbo: E.pide === 'turbo', truco: E.pide === 'truco' }; if (avanzaEscuela(E, I, 1 / 60).includes('caida')) caidas++; assert.ok(E.s.hits < 3); }
  assert.ok(caidas > 3);
});
