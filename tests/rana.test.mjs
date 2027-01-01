// Alimenta a la rana: las 30 pantallas se resuelven con el móvil tumbado y de pie, con margen para un niño, y no se ganan sin pensar
import test from 'node:test';
import assert from 'node:assert/strict';
import { crea, nivel, campo, mueve, repite, camino, cortar, explotar, soplar, cruza, boca, R, MUNDOS, POR_MUNDO, TOTAL, mundoDe, AYUDA, medallas, abiertas, premio, apuntaMedallas, soltar, CUELGA, VIAJES, GORROS, ganados, gorroDe, ponGorro, suma } from '../js/rana.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const LADOS = [[false, 'tumbado'], [true, 'de pie']], todas = f => { for (const [v, n] of LADOS) for (let i = 1; i <= TOTAL; i++) f(nivel(i, v), v, `pantalla ${i} ${n}`, i); };
const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('cada pantalla se resuelve con su solución y recoge las 3 estrellas', () => {
  todas((n, v, id) => { const r = repite(n, v, n.sol); assert.equal(r.fin, 'come', id); assert.equal(r.estrellas, 3, id); assert.equal(r.hechas, n.sol.length, id); assert.ok(r.s.t < 7, id); });
});
test('hay margen para un niño: con una décima de error en cada gesto casi siempre sale', () => {
  todas((n, v, id) => { const q = semilla(77); let ok = 0; for (let i = 0; i < 40; i++) if (repite(n, v, n.sol.map(([t, a, k]) => [Math.max(0, t + (q() - .5) * .3), a, k])).fin === 'come') ok++; assert.ok(ok >= 28, `${id}: ${ok} de 40`); });
});
test('sin hacer nada no se gana ni se pierde, y cortarlo todo de golpe no basta', () => {
  todas((n, v, id, i) => {
    assert.equal(repite(n, v, [], 6).fin, null, id);
    if (![1, 16, 26].includes(i)) assert.notEqual(repite(n, v, n.r.map((_, k) => [.5, 'c', k]), 6).fin, 'come', id); // la 1, la 16 y la 26 enseñan una pieza con un solo corte
  });
});
test('cada pieza tiene sitio y hace falta, y cada charca estrena la suya', () => {
  todas((n, v, id) => {
    const { s } = repite(n, v, n.sol); assert.ok(s.setas.every(e => e.t >= 0) && s.ventiladores.every(e => e.t >= 0) && s.burbujas.every(b => b.usada) && s.imanes.every(m => m.veces > 0) && (!s.portales.length || s.viajes > 0), id);
    for (const [x, y] of [n.c, n.rana, ...n.r, ...n.e, ...(n.b || []), ...(n.v || []), ...(n.s || []), ...(n.z || []), ...(n.i || []), ...(n.o || []).flatMap(o => [[o[0], o[1]], [o[2], o[3]]])]) assert.ok(x >= 0 && x <= s.W && y >= 3 && y <= s.H, id);
  });
  assert.equal(TOTAL, MUNDOS.length * POR_MUNDO);
  for (const [i, k] of [[6, 'b'], [11, 'v'], [16, 's'], [17, 'z'], [21, 'i'], [26, 'o']]) { assert.ok(AYUDA[i]); for (const [v] of LADOS) { assert.ok(nivel(i, v)[k]); for (let j = 1; j < i; j++) assert.ok(!nivel(j, v)[k]); } }
  assert.equal(mundoDe(5), 0); assert.equal(mundoDe(6), 1);
});
test('burbuja, ventilador, seta y zarza hacen lo suyo', () => {
  const base = { r: [[80, 10]], c: [80, 30], rana: [20, 82], e: [] };
  let s = crea({ ...base, b: [[80, 60]] }, false); assert.equal(explotar(s), false); cortar(s, 0); for (let i = 0; i < 60 && !s.burbuja; i++) mueve(s, 1 / 60); assert.ok(s.burbuja); for (let i = 0; i < 60; i++) mueve(s, 1 / 60); assert.ok(s.c.vy < 0); assert.ok(explotar(s)); for (let i = 0; i < 40; i++) mueve(s, 1 / 60); assert.ok(s.c.vy > 0);
  s = crea({ ...base, v: [[40, 30, 1]] }, false); assert.ok(soplar(s, 0)); assert.ok(s.c.vx > 0); assert.equal(soplar(s, 0), false);
  s = crea({ ...base, v: [[40, 80, 1]] }, false); soplar(s, 0); assert.equal(s.c.vx, 0);
  assert.equal(repite({ ...base, z: [[80, 60]] }, false, [[0, 'c', 0]]).fin, 'pincha'); assert.equal(repite(base, false, [[0, 'c', 0]]).fin, 'cae');
  assert.ok(repite({ ...base, s: [[78, 70]] }, false, [[0, 'c', 0]]).s.setas[0].t > 0);
});
test('el imán atrapa el caramelo hasta que se toca, y no vuelve a atraparlo mientras cae', () => {
  const s = crea({ r: [[80, 10]], c: [80, 30], rana: [20, 82], e: [], i: [[84, 62]], v: [[40, 74, 1]] }, false); assert.equal(soltar(s), false); cortar(s, 0);
  for (let i = 0; i < 90; i++) mueve(s, 1 / 60); assert.ok(s.sujeto); assert.ok(Math.abs(s.c.x - 84) < .5 && Math.abs(s.c.y - 62 - CUELGA) < .5);
  soplar(s, 0); for (let i = 0; i < 30; i++) mueve(s, 1 / 60); assert.ok(Math.abs(s.c.x - 84) < .5); // en el imán, el viento no lo mueve
  assert.ok(soltar(s)); let f; for (let i = 0; i < 90 && !f; i++) f = mueve(s, 1 / 60); assert.equal(f, 'cae'); assert.equal(s.imanes[0].veces, 1);
});
test('el portal saca el caramelo por la otra boca, suelta las cuerdas y no deja caer sin fin', () => {
  let s = crea({ r: [[80, 10], [120, 10]], c: [80, 30], rana: [20, 82], e: [], o: [[80, 60, 30, 30]] }, false); cortar(s, 0); cortar(s, 1);
  for (let i = 0; i < 90 && !s.viajes; i++) mueve(s, 1 / 60); assert.equal(s.viajes, 1); assert.ok(Math.abs(s.c.x - 30) < 6 && s.c.vy > 0);
  s = crea({ r: [[80, 10], [82, 5]], c: [80, 30], rana: [20, 82], e: [], o: [[80, 34, 30, 30]] }, false); s.cuerdas[1].L = 60; cortar(s, 0); for (let i = 0; i < 60 && !s.viajes; i++) mueve(s, 1 / 60); assert.ok(s.cuerdas.every(r => r.cut));
  s = crea({ r: [[80, 45]], c: [80, 58], rana: [20, 82], e: [], o: [[80, 80, 80, 40]] }, false); cortar(s, 0); let f, k = 0; while (!f && k++ < 1200) f = mueve(s, 1 / 60); assert.equal(f, 'cae'); assert.equal(s.viajes, VIAJES);
});
test('los gorros se ganan con medallas, se eligen y no se pierden al jugar ni al unir dispositivos', () => {
  assert.equal(GORROS.at(-1).m, TOTAL * 3); assert.ok(GORROS.every((g, i) => !i || g.m > GORROS[i - 1].m));
  const p = {}; assert.equal(gorroDe(p), ''); assert.equal(ponGorro(p, 'flor'), false); assert.equal(apuntaMedallas(p, 1, 2), null);
  assert.equal(apuntaMedallas(p, 2, 1).id, 'flor'); assert.equal(gorroDe(p), 'flor'); assert.ok(ponGorro(p, '')); assert.equal(apuntaMedallas(p, 2, 2), null); assert.equal(gorroDe(p), ''); assert.deepEqual(medallas(p), { 1: 2, 2: 2 });
  const med = {}; for (let i = 1; i <= 20; i++) med[i] = 3; const v = { rana: { med } }; assert.equal(suma(v), 60); assert.equal(gorroDe(v), 'mago'); assert.equal(ponGorro(v, 'corona'), false); ponGorro(v, 'gorra'); assert.equal(gorroDe(sanitize(v)), 'gorra');
  assert.equal(gorroDe(fusion({ p: { rana: { med, g: 'flor' } } }, { p: v }, { p: { rana: { med: { ...med, 21: 1 }, g: 'flor' } } }).p), 'gorra');
  assert.equal(gorroDe({ rana: { med, g: '<x>' } }), 'mago'); assert.equal(ganados({}).length, 0);
});
test('el campo cabe entero en cualquier pantalla, bajo el marcador, y siempre con la misma forma', () => {
  for (const [w, h] of [[844, 390], [390, 844], [1024, 768], [768, 1024], [667, 375], [375, 667], [932, 430]]) {
    const g = campo(w, h, 54), W = g.vertical ? 100 : 160, H = g.vertical ? 160 : 100;
    assert.ok(g.x >= -1e-6 && g.x + W * g.k <= w + 1e-6 && g.y >= 54 - 1e-6 && Math.abs(g.y + H * g.k - h) < 1e-6, `${w}x${h}`);
  }
});
test('la ayuda dibuja el camino hasta la boca', () => { todas((n, v, id) => { const l = camino(n, v), s = crea(n, v), b = boca(s), f = l.at(-1); assert.ok(l.length > 8 && Math.hypot(f[0] - b.x, f[1] - b.y) < R + 8, id); }); });
test('un trazo rápido corta la cuerda aunque salte por encima de ella', () => {
  assert.ok(cruza(0, 50, 200, 50, 100, 0, 100, 100, 5)); assert.ok(!cruza(0, 150, 200, 150, 100, 0, 100, 100, 5));
});
test('medallas: abren la siguiente, no bajan, aguantan datos rotos y se unen entre dispositivos', () => {
  assert.deepEqual([0, 1, 2, 3].map(premio), [1, 1, 2, 3]);
  const p = {}; assert.equal(abiertas(p), 1); apuntaMedallas(p, 1, 3); apuntaMedallas(p, 1, 0); assert.deepEqual(medallas(p), { 1: 3 }); assert.equal(abiertas(p), 2);
  for (const r of [null, 'x', { med: 4 }, { med: { 1: -1, 2: 'x', 99: 3 } }]) assert.deepEqual(medallas({ rana: r }), {});
  assert.deepEqual(medallas({ rana: { med: { 1: 9 } } }), { 1: 3 }); assert.deepEqual(medallas(sanitize({ rana: p.rana })), { 1: 3 });
  assert.deepEqual(medallas(fusion(null, { p: { rana: { med: { 1: 1, 2: 3 } } } }, { p: { rana: { med: { 1: 2 } } } }).p), { 1: 2, 2: 3 });
  for (let i = 1; i <= TOTAL; i++) apuntaMedallas(p, i, 1); assert.equal(abiertas(p), TOTAL);
});

// v4.82.0: duelo de dos
import { DUELO, tanda, puntosDuelo, campoDuelo } from '../js/rana.js';
import { campo as lado, cual, dentro } from '../js/fruta-duelo.js';
test('duelo: cada ronda trae doce pantallas distintas, de fácil a difícil, y las mismas para los dos', () => {
  for (let k = 1; k <= 40; k++) for (const r of [1, 2, 3, 9]) { const l = tanda(r, semilla(k * 7919)); assert.equal(l.length, r === 1 ? 10 : 12); assert.equal(new Set(l).size, l.length); assert.ok(l.every((n, i) => n >= 1 && n <= TOTAL && (!i || n > l[i - 1]))); if (r === 1) assert.ok(l.at(-1) <= 10); }
  assert.deepEqual([0, 1, 2, 3].map(puntosDuelo), [2, 3, 4, 5]); assert.notDeepEqual(tanda(2, semilla(5)), tanda(2, semilla(77)));
});
test('duelo: a un niño le da tiempo a dar de comer varias veces en cada ronda, y quien afina más gana', () => {
  // piensa: segundos antes de cada gesto; error: lo que se adelanta o se atrasa; para: se olvida de las estrellas
  const juega = (r, k, piensa, error) => { const q = semilla(k * 31 + r), l = tanda(r, semilla(k * 104729)); let t = 0, i = 0, pts = 0, come = 0; while (t < DUELO.seg) { const n = nivel(l[i % l.length], false), e = repite(n, false, n.sol.map(([s, a, c]) => [Math.max(0, s + piensa + (q() - .5) * error), a, c])); t += e.s.t + DUELO.hueco; if (t > DUELO.seg) break; if (e.fin === 'come') { pts += puntosDuelo(e.estrellas); come++; i++; } } return { pts, come }; };
  let gana = 0, N = 0; for (const r of [1, 2, 3]) for (let k = 1; k <= 8; k++) { const a = juega(r, k, .1, .1), b = juega(r, k, .4, .5); assert.ok(a.come >= 6, `ronda ${r}: ${a.come}`); assert.ok(b.come >= 2, `ronda ${r}, el pequeño: ${b.come}`); N++; if (a.pts > b.pts) gana++; } assert.ok(gana >= N * .9, `${gana} de ${N}`);
});
test('duelo: cada charca cabe en su mitad bajo el marcador, y el dedo cae en la suya', () => {
  for (const [W, H] of [[844, 390], [390, 844], [568, 320], [320, 568], [1024, 768], [768, 1024]]) for (const i of [0, 1]) {
    const c = lado(i, W, H), g = campoDuelo(c.w, c.h, 80); assert.ok(g.x >= -1e-6 && g.x + 160 * g.k <= c.w + 1e-6 && g.y >= 80 - 1e-6 && Math.abs(g.y + 100 * g.k - c.h) < 1e-6 && g.k > 1.2, `${W}x${H}`);
    const x = c.x + c.w * .3, y = c.y + c.h * .6, [a, b] = dentro(c, x, y); assert.equal(cual(x, y, W, H), i); assert.ok(a > 0 && a < c.w && b > 0 && b < c.h);
  }
});
// Juega el duelo de verdad, sin pantalla: un lienzo que no pinta y dedos que cruzan solo la cuerda que toca
import { creaDueloRana } from '../js/rana-duelo.js';
test('duelo: con los dedos en la pantalla partida nadie corta la cuerda del otro, y quien se atasca pasa a la siguiente', () => {
  const nada = new Proxy(function () {}, { get: (_, k) => k === 'width' ? 10 : k === Symbol.toPrimitive ? () => 0 : nada, apply: () => nada, set: () => true }), fx = () => ({ burst() {}, pop() {}, aro() {}, clear() {}, fiesta() {}, draw() {} });
  const T = new Proxy({ fxMake: fx }, { get: (o, k) => o[k] || (() => {}) }), W = 844, H = 390; let fin = null;
  const antes = globalThis.document; globalThis.document = nada; const d = creaDueloRana({ width: W, height: H }, nada, T, r => { fin = r.map(x => [...x]); }); const hecho = new WeakMap(); let now = 0, visto = 0;
  while (!fin && now < 400000) {
    d.paso(1 / 60, now += 1000 / 60); const e = d.estado; if (e.fase !== 'juego') continue;
    const f = e.F[0], s = f.mesa.s; if (f.espera > 0) continue; let l = hecho.get(s); if (!l) hecho.set(s, l = nivel(f.n, false).sol.map(g => ({ g })));
    for (const o of l) { if (o.ya || s.t < o.g[0]) continue; o.ya = 1; const [, q, k] = o.g, { X, Y } = f.mesa, c = s.cuerdas[k];
      if (q === 'c') { const ax = X(c.ax), ay = Y(c.ay), bx = X(s.c.x), by = Y(s.c.y), L = Math.hypot(bx - ax, by - ay), mx = (ax + bx) / 2, my = (ay + by) / 2, nx = -(by - ay) / L * 5, ny = (bx - ax) / L * 5; d.baja(1, mx + nx, my + ny); d.mueve(1, mx - nx, my - ny); }
      else { const p = q === 'v' ? s.ventiladores[k] : q === 'i' ? s.sujeto || s.c : s.c; d.baja(1, X(p.x), Y(p.y)); } d.sube(1); }
    const o = e.F[1]; assert.ok(o.mesa.s.cuerdas.every(c => !c.cut)); visto = Math.max(visto, f.k);
  }
  globalThis.document = antes; assert.ok(fin, 'el duelo no acaba'); assert.equal(fin.length, 2); assert.ok(fin.every(([a, b]) => a >= 25 && b === 0), JSON.stringify(fin)); assert.ok(visto >= 6);
});
