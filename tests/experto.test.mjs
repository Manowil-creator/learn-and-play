// v3.27.0: los juegos van sin retos; el nivel experto se abre con partidas muy buenas y se puede apagar
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const X = await import('../js/experto.js'), { sanitize, sumaAciertos, completeSession } = await import('../js/progress.js'), { medallas } = await import('../js/logros.js'), { meta } = await import('../js/campeonatos.js');

test('se abre solo tras las partidas muy buenas de ese juego, apagado, y se enciende y apaga', () => {
  for (const [juego, [estrellas, veces]] of Object.entries(X.PIDE)) {
    const p = {};
    for (let i = 0; i < 50; i++) X.apuntaPartida(p, juego, estrellas - 1);
    for (let i = 1; i < veces; i++) assert.equal(X.apuntaPartida(p, juego, estrellas), false);
    assert.equal(X.cambia(p, juego), false); assert.equal(X.abierto(p, juego), false);
    assert.equal(X.apuntaPartida(p, juego, estrellas), true); assert.equal(X.encendido(p, juego), false);
    assert.equal(X.cambia(p, juego), true); assert.equal(X.encendido(sanitize(JSON.parse(JSON.stringify(p))), juego), true);
    assert.equal(X.cambia(p, juego), false); assert.equal(Object.keys(p.experto).length, 1);
  }
});
test('ajedrez, damas y datos raros: nunca hay nivel experto', () => {
  const p = {}; for (let i = 0; i < 50; i++) X.apuntaPartida(p, 'Ajedrez', 9); assert.ok(!X.abierto(p, 'Ajedrez')); assert.ok(!X.abierto(p, 'toString'));
  for (const experto of ['x', 4, null, { Penaltis: 7 }, { Penaltis: { n: 'z', on: true } }, { Penaltis: { n: 1, on: true } }]) assert.equal(X.encendido({ experto }, 'Penaltis'), false);
});
test('cada juego con nivel experto existe con ese nombre en fun.js', () => {
  const lee = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8'), fun = lee('fun.js') + lee('coches-juego.js').replace('shell(app, TITULO', "shell(app,'" + lee('coches-juego.js').match(/TITULO = '([^']+)'/)[1] + "'");
  for (const j of Object.keys(X.PIDE)) assert.ok(fun.includes(`shell(app,'${j}'`), j);
});
test('la medalla de preguntas se gana sin retos, y los objetivos de las copas no los nombran', () => {
  mem.clear(); const m = p => medallas(p).find(x => x.id === 'retos');
  const p = { juegos: { maths: { ok: 15, n: 20 } } }; assert.equal(m(p).valor, 15); sumaAciertos(p, 5); assert.equal(m(p).valor, 20); assert.equal(m(p).rango, 1);
  assert.equal(m(completeSession(6, 8).progress).valor, 6);
  for (const g of ['fruit', 'bubbles', 'memory', 'g2048', 'traffic']) for (let t = 1; t < 7; t++) assert.ok(!/reto|respuesta|acert|misi/i.test(meta(g, t)), g);
});
