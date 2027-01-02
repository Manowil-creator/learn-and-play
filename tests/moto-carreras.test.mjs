// v4.40.0 «Carreras»: rivales con la misma física, podio, motor y garaje sin azar ni ventajas
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newMoto, stepMoto, tiempoMedalla } from '../js/moto.js';
import { CORREDORES, nuevosRivales, correnRivales, mandos, puesto, clasificacion } from '../js/moto-rivales.js';
import { TIENDAS, COLORES, PREMIO, POR_MEDALLA, lee, saldo, compra, pon, esSuya, aspecto } from '../js/moto-prendas.js';
import { RIVALES } from '../js/rivales.js';
import { fusion } from '../js/fusion.js';
import { revoluciones } from '../js/audio.js';

const azar = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647;
// Corre una pantalla entera. El jugador conduce como un rival (sin fallos) o se queda parado
const carrera = (n, semilla, jugador) => {
  const s = newMoto(n), rs = nuevosRivales(n, { azar: azar(semilla) }), yo = { s, ritmo: 1, malo: false }, evs = []; let t = 0;
  while (t < 200 && (rs.some(r => !r.llega) || (jugador && !s.meta))) { t += 1 / 60; if (jugador && !s.meta) stepMoto(s, mandos(yo, s.x), 1 / 60); evs.push(...correnRivales(rs, s.x, 1 / 60, t)); }
  return { s, rs, evs };
};

test('los tres rivales existen en los campeonatos y siempre llegan a la meta', () => {
  assert.equal(CORREDORES.length, 3); for (const c of CORREDORES) assert.ok(RIVALES.includes(c.id), c.id);
  for (const n of [1, 2, 3, 4, 7, 12, 20, 35]) for (const k of [5, 77]) for (const r of carrera(n, k * n, true).rs) assert.ok(r.llega && r.caidas < 3, `${r.n} no llega en la pantalla ${n}`);
});

test('saltan, y se caen alguna vez: no son perfectos', () => {
  let caidas = 0, saltos = 0; for (let k = 1; k <= 8; k++) for (const { e } of carrera(1, k * 991, true).evs) { if (e === 'caida') caidas++; if (e === 'rampa') saltos++; }
  assert.ok(saltos > 100 && caidas > 2 && caidas < 24, `${caidas} caídas en ${saltos} saltos`);
});

test('quien conduce bien gana a menudo en las primeras pantallas; quien no se mueve queda el último', () => {
  let oro = 0; for (let k = 1; k <= 8; k++) { const { s, rs } = carrera(1, k * 57, true); assert.ok(s.ganada && s.t < tiempoMedalla()); if (puesto(s, rs) === 1) oro++; }
  assert.ok(oro >= 6, `${oro} de 8`);
  const { s, rs } = carrera(1, 3, false); assert.equal(puesto(s, rs), 4); assert.equal(clasificacion(s, rs)[3].id, 'yo');
});

test('la clasificación tiene a los cuatro, y sin llegar a la meta no hay podio', () => {
  const { s, rs } = carrera(2, 9, true), l = clasificacion(s, rs);
  assert.deepEqual(l.map(q => q.id).sort(), ['cometa', 'moto', 'reno', 'yo']); assert.equal(l[puesto(s, rs) - 1].id, 'yo');
  const a = newMoto(1); a.x = 3000; assert.equal(clasificacion(a, nuevosRivales(1))[3].id, 'yo');
});

test('garaje: precio fijo, algo gratis en cada estante y sin azar', () => {
  for (const [t, l] of Object.entries(TIENDAS)) { assert.equal(l[0].precio, 0, t); for (const x of l) assert.ok(Number.isInteger(x.precio) && x.n, x.id); }
  for (const f of ['moto-prendas.js', 'moto-garaje.js']) assert.doesNotMatch(readFileSync(new URL('../js/' + f, import.meta.url), 'utf8'), /Math\.random/);
  assert.doesNotMatch(readFileSync(new URL('../js/moto.js', import.meta.url), 'utf8'), /prendas|garaje/);
  assert.deepEqual([...PREMIO], [...PREMIO].sort((a, b) => b - a));
});

test('comprar descuenta, no deja deudas y lo guardado roto no rompe nada', () => {
  const g = lee({ max: 2, med: { 1: 3 }, gan: 20 }); assert.equal(saldo(g), 20 + 3 * POR_MEDALLA);
  assert.equal(compra(g, 'modelo', 'cohete'), false); assert.equal(pon(g, 'color', 'azul'), false);
  assert.ok(compra(g, 'color', 'azul')); assert.equal(saldo(g), 20); assert.equal(g.puesto.color, 'azul'); assert.equal(compra(g, 'color', 'azul'), false); assert.equal(saldo(g), 20);
  assert.ok(pon(g, 'color', 'rojo')); assert.ok(esSuya(g, 'color', 'azul'));
  assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g);
  for (const mal of [null, [], 'x', { gan: 'a', tiene: ['color:nada', 'toString:x', 3], puesto: { color: 'oro', dorsal: '<b>' }, med: [] }]) { const o = lee(mal); assert.equal(saldo(o), 0); assert.deepEqual(o.tiene, []); assert.equal(o.puesto.color, 'rojo'); assert.equal(o.puesto.dorsal, '7'); assert.equal(o.max, 1); }
  assert.equal(aspecto({ color: 'nada' }).c, COLORES[0].c);
});

test('dos dispositivos: se suma lo ganado y se juntan las compras', () => {
  const m = x => ({ p: {}, moto: x }), base = m({ max: 2, med: { 1: 2 }, gan: 100, tiene: ['color:azul'], puesto: { color: 'azul' } });
  const a = m({ max: 3, med: { 1: 3, 2: 1 }, gan: 150, tiene: ['color:azul', 'casco:gato'], puesto: { color: 'azul' } }), b = m({ max: 2, med: { 1: 2 }, gan: 130, tiene: ['color:azul', 'color:verde'], puesto: { color: 'verde' } });
  const o = lee(fusion(base, a, b).moto); assert.equal(o.gan, 180); assert.equal(o.max, 3); assert.deepEqual([...o.tiene].sort(), ['casco:gato', 'color:azul', 'color:verde']);
  assert.equal(lee(fusion(null, a, a).moto).gan, 150);
});

test('el motor sube de tono al acelerar, y cambia de marcha', () => {
  for (const g of [true, false]) assert.ok(revoluciones(0, 580, g) < revoluciones(130, 580, g));
  let cambios = 0; for (let v = 5; v < 580; v += 5) if (revoluciones(v, 580, true) < revoluciones(v - 5, 580, true)) cambios++;
  assert.equal(cambios, 3); assert.ok(revoluciones(400, 580, true, true) > revoluciones(400, 580, false, true));
});

// v4.41.0: motor nuevo y mapa
import { MOTORES, ondaMotor, ondaPublico, ondaTambor, ACORDES, MELODIA } from '../js/moto-sonido.js';
import { sitios, cuantas, totalMedallas } from '../js/moto-mapa.js';

test('las ondas no saturan, y el motor se repite sin chasquido y se oye en el altavoz de un móvil', () => {
  const sr = 11025, L = [ondaPublico(sr, 'e', { palmas: 9 }), ondaPublico(sr, 'o'), ...['bombo', 'caja', 'plato'].map(k => ondaTambor(sr, k))];
  for (const t of Object.keys(MOTORES)) for (const alta of [false, true]) { const o = ondaMotor(sr, t, alta); L.push(o);
    let salto = 0; for (let i = 1; i < o.length; i++) salto = Math.max(salto, Math.abs(o[i] - o[i - 1])); assert.ok(Math.abs(o[0] - o.at(-1)) <= salto, t);
    let graves = 0, todo = 0, b = 0; for (const v of o) { b += (v - b) * .1; graves += b * b; todo += v * v; } assert.ok(graves / todo < .75, `${t}: solo graves`); }
  for (const o of L) { let m = 0; for (const v of o) { assert.ok(Number.isFinite(v)); m = Math.max(m, Math.abs(v)); } assert.ok(m > .85 && m <= .901); }
  assert.equal(ACORDES.length, MELODIA.length); for (const c of MELODIA) assert.equal(c.length, 8);
});

test('mapa: cada pantalla en su sitio, sin pisarse, y se ven las siguientes cerradas', () => {
  for (const [w, col] of [[364, 3], [818, 7]]) for (const max of [1, 5, 40]) {
    const n = cuantas(max, col), S = sitios(n, w, col); assert.ok(n >= max + 3 && n % col === 0);
    S.forEach((p, i) => { assert.ok(p.x > 45 && p.x < w - 45); for (let j = 0; j < i; j++) assert.ok(Math.hypot(p.x - S[j].x, p.y - S[j].y) > 90, `${i} pisa ${j}`); });
  }
  assert.equal(totalMedallas({ med: { 1: 3, 2: 1, 3: 9, 4: -2 } }), 7);
});

// v4.42.0: dos jugadores por turnos
import { nuevaGrabacion, graba, repite, avanza, nuevoDuelo, quien, pantalla, mejor, apunta, sigue, campeon, RONDAS } from '../js/moto-dos.js';

test('la moto del primer jugador repite su carrera exacta, aunque el móvil vaya a otro ritmo', () => {
  for (const n of [1, 3, 6]) {
    const s = newMoto(n), g = nuevaGrabacion(n), r = { s, ritmo: 1, malo: false }, a = azar(n + 5); let caidas = 0;
    for (let i = 0; i < 9000 && !s.over; i++) { const dt = .01 + a() * .02, I = a() < .04 ? { gas: true, lean: true } : mandos(r, s.x); graba(g, I, dt); if (stepMoto(s, I, dt).includes('caida')) caidas++; }
    assert.ok(s.over && g.pasos.length > 500);
    const q = repite(g, 0); let t = 0, otras = 0; while (q.i < g.pasos.length) { t += 1 / 47; for (const { e } of avanza(q, t)) if (e === 'caida') otras++; }
    assert.equal(q.s.x, s.x); assert.equal(q.s.t, s.t); assert.equal(q.s.ganada, s.ganada); assert.equal(otras, caidas); assert.equal(q.llega, s.ganada ? s.t : 0);
  }
});

test('duelo: turnos alternos, quién gana la ronda y quién gana la partida', () => {
  const fin = (ganada, t, dist = 5000) => ({ ganada, t, dist, metaX: 5000 });
  assert.equal(mejor([fin(true, 20), fin(true, 21)]), 0); assert.equal(mejor([fin(false, 9, 4000), fin(true, 40)]), 1); assert.equal(mejor([fin(false, 9, 900), fin(false, 9, 2000)]), 1); assert.equal(mejor([fin(true, 20), fin(true, 20)]), null);
  const D = nuevoDuelo(9, 4); assert.equal(D.base, 2); assert.equal(nuevoDuelo(1, 1).base, 1);
  assert.equal(quien(D), 0); assert.equal(apunta(D, fin(true, 20)), 'pasa'); assert.equal(quien(D), 1); assert.equal(apunta(D, fin(true, 25)), 'ronda'); assert.deepEqual(D.puntos, [1, 0]);
  sigue(D); assert.equal(quien(D), 1); assert.equal(pantalla(D), 3); apunta(D, fin(true, 20)); assert.equal(apunta(D, fin(false, 5, 100)), 'ronda'); assert.deepEqual(D.puntos, [1, 1]);
  sigue(D); assert.equal(quien(D), 0); apunta(D, fin(true, 20)); assert.equal(apunta(D, fin(true, 19)), 'final'); assert.equal(campeon(D), 1); assert.equal(D.ronda, RONDAS - 1);
  const E = nuevoDuelo(1, 1); for (let k = 0; k < 2; k++) { if (k) sigue(E); for (let j = 0; j < 2; j++) apunta(E, fin(true, quien(E) ? 30 : 20)); } assert.ok(E.fin, 'con dos rondas ganadas ya está decidido'); assert.equal(campeon(E), 0);
});

test('trucos: se cobran al caer bien, y no soltar a tiempo tira al piloto', async () => {
  const { newMoto, stepMoto, tramoEn, anguloCaida, wrapPi, faltaCaer, SUELTA, PAGA_TRUCO, TRUCOS } = await import('../js/moto.js');
  const corre = (n, margen) => {
    const s = newMoto(n); let monedas = 0, porTruco = 0; const vistos = new Set();
    while (!s.meta && !s.over) {
      const k = tramoEn(s.x), I = { gas: true, turbo: k.turbo && k.r - s.x < 430 && k.r > s.x };
      if (s.air) { const d = wrapPi(anguloCaida(s) - s.pitch - s.pitchV * .2); I.gas = d > .05; I.lean = d > .6; I.fwd = d < -.45; I.truco = s.airT > .12 && faltaCaer(s) > margen; }
      else { const z = k.zona && s.x > k.zona.a - 150 && s.x < k.zona.b ? k.zona.tipo : ''; if (z === 'hielo') I.gas = s.v < 130; else if (z === 'barro') { I.lean = s.rel < .45; I.gas = s.rel < .8; } else { if (s.rel > .5) I.gas = false; if (z) I.fwd = true; } }
      const antes = s.coins, ev = stepMoto(s, I, 1 / 60);
      for (const e of ev) { if (e.startsWith('trucos-')) { monedas += PAGA_TRUCO * +e.slice(7); assert.ok(s.coins >= antes + PAGA_TRUCO * +e.slice(7)); } else if (e.startsWith('truco-')) vistos.add(e.slice(6)); if (e === 'choque-truco') porTruco++; }
    }
    return { s, monedas, porTruco, vistos };
  };
  assert.equal(Object.keys(TRUCOS).length, 5);
  { const t = new Set(); for (const n of [1, 2]) corre(n, SUELTA).vistos.forEach(k => t.add(k)); assert.deepEqual([...t].sort(), Object.keys(TRUCOS).sort(), 'solo con TRUCO salen todos'); assert.ok(corre(1, SUELTA).vistos.size >= 4); }
  for (const n of [1, 3, 6, 12]) {
    const bien = corre(n, SUELTA); assert.ok(bien.s.ganada && bien.s.trucos > 0, `pantalla ${n}`); assert.equal(bien.porTruco, 0); assert.equal(bien.monedas, bien.s.trucos * PAGA_TRUCO);
    const mal = corre(n, -1); assert.equal(mal.s.trucos, 0); assert.equal(mal.porTruco > 0, n > 2, `pantalla ${n}: solo castiga desde la 3`);
  }
});

// v4.80.0: mejoras
import { MEJORAS, CUESTA, nivelMejora, mejoras, cuestaMejora, puedeMejorar, compraMejora } from '../js/moto-prendas.js';
import { mundoDe, MEJORADO, MAX_MEJORA, MAX_CAIDAS, tramoEn, anguloCaida, wrapPi, landingKind } from '../js/moto.js';

test('mejoras: se compran de una en una hasta el máximo, sin deudas, y se guardan y se juntan entre aparatos', () => {
  assert.deepEqual(MEJORAS.map(m => m.id), Object.keys(MEJORADO)); assert.equal(CUESTA.length, MAX_MEJORA); assert.deepEqual([...CUESTA], [...CUESTA].sort((a, b) => a - b));
  const g = lee({ gan: CUESTA[0] + CUESTA[1] }); assert.ok(puedeMejorar(g)); assert.equal(compraMejora(g, 'nada'), false); assert.ok(compraMejora(g, 'motor')); assert.ok(compraMejora(g, 'motor')); assert.equal(saldo(g), 0); assert.equal(compraMejora(g, 'motor'), false); assert.equal(puedeMejorar(g), false); assert.equal(nivelMejora(g, 'motor'), 2); assert.equal(cuestaMejora(g, 'motor'), CUESTA[2]);
  assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g); assert.deepEqual(mejoras(g), { ...MEJORADO, motor: 2 }); g.gan = 1e5; for (const m of MEJORAS) while (compraMejora(g, m.id)); assert.ok(MEJORAS.every(m => nivelMejora(g, m.id) === 3)); assert.deepEqual(Object.values(mejoras(g)), [3, 3, 0, 0, 0]); // compradas todas, pero puestas solo las que caben (v4.87)
   assert.equal(cuestaMejora(g, 'iman'), 0); assert.equal(puedeMejorar(g), false);
  assert.deepEqual(lee({ tiene: ['mejora:motor4', 'mejora:motor0', 'mejora:x1', 'mejora:', 'mejora:motor1'] }).tiene, ['mejora:motor1']); assert.equal(nivelMejora(lee({ tiene: ['mejora:motor2'] }), 'motor'), 0);
  const m = tiene => ({ p: {}, moto: { gan: 900, tiene } }), o = lee(fusion(null, m(['mejora:motor1']), m(['mejora:motor1', 'mejora:motor2', 'mejora:iman1'])).moto); assert.equal(nivelMejora(o, 'motor'), 2); assert.equal(nivelMejora(o, 'iman'), 1);
});
test('mejoras: se nota cada una, no hacen falta para ganar y con todas sigue haciendo falta equilibrio', () => {
  const habil = s => { const k = tramoEn(s.x), I = { gas: true }; if (s.air) { const d = wrapPi(anguloCaida(s) - s.pitch - s.pitchV * .2); return { gas: d > .05, lean: d > .6, fwd: d < -.45 }; }
    const z = k.zona && s.x > k.zona.a - 150 && s.x < k.zona.b ? k.zona.tipo : ''; if (z === 'hielo') I.gas = s.v < 130; else if (z === 'barro') { I.lean = s.rel < .45; I.gas = s.rel < .8; } else { if (s.rel > .5) I.gas = false; if (z) I.fwd = true; } I.turbo = k.turbo && k.r - s.x < 430 && k.r > s.x; return I; };
  const corre = (n, mej, f) => { const s = newMoto(n, mej); for (let t = 0; t < 200 && !s.over; t += 1 / 60) stepMoto(s, f(s), 1 / 60); return s; }, todo = { motor: 3, turbo: 3 }; // lo que cabe en una moto
  for (const n of [1, 2, 3, 4, 6, 9, 14, 20]) { const a = corre(n, null, habil); let antes = a.t; for (let v = 1; v <= 3; v++) { const b = corre(n, { motor: v }, habil); assert.ok(b.ganada && !b.hits, `pantalla ${n}, motor ${v}`); if (mundoDe(n).id !== 'desierto') assert.ok(b.t < antes, `pantalla ${n}: ${b.t}`); else assert.ok(b.t > a.t * .98, `en la arena el motor pesa: ${b.t}`); antes = b.t; }
    const c = corre(n, todo, habil); assert.ok(c.ganada && !c.hits && c.t < a.t * (mundoDe(n).id === 'desierto' ? 1.06 : .98), `pantalla ${n}: ${c.t} de ${a.t}`); const g = corre(n, todo, () => ({ gas: true })); assert.ok(!g.ganada && g.hits === MAX_CAIDAS, `solo gas en ${n}`); }
  const gasta = v => { const s = newMoto(1, { turbo: v }); let t = 0; while (s.turbo > 0 && !s.crash && t < 9) { stepMoto(s, { turbo: true, fwd: true }, 1 / 60); t += 1 / 60; } return t; }; assert.ok(gasta(3) > gasta(0) * 1.8);
  assert.equal(landingKind(.42, 0, 1), 'brusco'); assert.equal(landingKind(.42, 0, 1, 3), 'limpio'); assert.ok(corre(2, { iman: 3 }, habil).coins >= corre(2, null, habil).coins);
});
