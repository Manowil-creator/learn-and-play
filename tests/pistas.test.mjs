// v4.14.0: las pistas de los juegos de pensar tienen límite y se recuperan resolviendo sin ayuda
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map(); globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const X = await import('../js/pistas.js'), P = await import('../js/progress.js'), E = await import('../js/enigmas.js'), J = await import('../js/enigmas-juego.js'), I = await import('../js/inventos.js'), IJ = await import('../js/inventos-juego.js'), R = await import('../js/robot-juego.js'), { NIVELES } = await import('../js/robot-niveles.js'), { fusion } = await import('../js/fusion.js');
const quedan = () => X.quedan(P.load()), pon = d => { const p = P.load(); p.pistas = d; P.save(p); };

test('cinco al día entre todos los juegos, y al día siguiente vuelven', () => {
  mem.clear(); assert.equal(quedan(), 5); for (const c of ['e:q1', 'i:x', 'r:a', 'a:3', 'e:q1']) assert.ok(X.gasta(c));
  assert.equal(quedan(), 0); assert.equal(X.gasta('e:q2'), false); assert.equal(X.vistas(P.load(), 'e:q1'), 2);
  pon({ ...P.load().pistas, dia: P.localDay(-1) }); assert.equal(quedan(), 5); assert.equal(X.vistas(P.load(), 'e:q1'), 0);
});
test('resolver algo nuevo sin pistas devuelve una, en los tres juegos y nunca más de cinco', () => {
  mem.clear(); const [a, b, c] = E.NIVELES; assert.equal(J.apunta(a, false).pista, false); // ya estaban las cinco
  for (let i = 0; i < 4; i++) X.gasta('e:' + b.id);
  assert.equal(J.apunta(b, true).pista, false); assert.equal(J.apunta(a, false).pista, false); assert.equal(quedan(), 1);
  assert.equal(J.apunta(c, false).pista, true); assert.equal(IJ.apunta(I.NIVELES[0], true).pista, true); assert.equal(R.apuntaNivel(NIVELES[0], false, false, true).pista, true); assert.equal(quedan(), 4);
  assert.equal(R.apuntaNivel(NIVELES[1], true, false, false).pista, false);
});
test('salir y volver a entrar no devuelve la pista ya vista', () => { mem.clear(); const a = E.NIVELES[0]; X.gasta('e:' + a.id); assert.equal(J.apunta(a, false).pista, false); assert.equal(quedan(), 4); });
test('el botón: la misma pista no gasta dos veces, ni las que no ayudan', () => {
  mem.clear(); const caja = { innerHTML: '<b></b>' }, b = { querySelector: () => b.s, s: {}, setAttribute() {}, classList: { toggle() {} } }; let t = 'Llena la jarra.', dicho, ayuda = false, pone = false;
  X.botonPista(b, { clave: 'e:j1', caja, pista: () => { caja.innerHTML = pone ? caja.innerHTML + '<i></i>' : '<b class="ojo"></b>'; return t; }, di: x => { dicho = x; }, usada: x => { ayuda = x; } });
  t = 'Ya está lista. ¡Suelta la bola!'; b.onclick(); assert.equal(quedan(), 5); assert.equal(ayuda, false);
  t = 'Llena la jarra.'; b.onclick(); b.onclick(); assert.equal(quedan(), 4); assert.equal(ayuda, true); assert.equal(b.s.textContent, 'Pista 4');
  pone = true; for (let i = 0; i < 4; i++) b.onclick(); assert.equal(quedan(), 0); b.onclick(); assert.equal(dicho, X.SIN_PISTAS); // cada una hace un paso nuevo
});
test('datos raros y dos dispositivos', () => {
  for (const x of [3, [], { dia: P.localDay(), g: 'x', v: 4 }, { dia: 'ayer', g: 5 }]) { mem.clear(); pon(x); assert.equal(quedan(), 5); }
  mem.clear(); pon({ dia: P.localDay(), g: 99, v: { '<b>': 1 } }); assert.equal(quedan(), 0); assert.ok(!X.cuentaPistas().includes('undefined'));
  const f = (a, b) => fusion({ p: { stars: 0 } }, { p: { stars: 1, pistas: a } }, { p: { stars: 2, pistas: b } }).p.pistas;
  assert.deepEqual(f({ dia: '2026-12-26', g: 5, v: {} }, { dia: '2026-12-27', g: 1, v: {} }), { dia: '2026-12-27', g: 1, v: {} });
  assert.equal(f({ dia: '2026-12-26', g: 1, v: {} }, { dia: '2026-12-26', g: 4, v: {} }).g, 4);
});
