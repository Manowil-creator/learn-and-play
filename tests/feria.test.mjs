// v4.5 La feria: puestos, entradas con el gesto dibujado y estadio
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const almacen = {};
globalThis.localStorage = { getItem: k => almacen[k] ?? null, setItem: (k, v) => { almacen[k] = String(v); }, removeItem: k => { delete almacen[k]; } };
const { ENTRADAS, entradaHtml, tocaEntrada, apuntaEntrada } = await import('../js/entradas.js');
const { feriaHtml, estadioSVG } = await import('../js/feria.js');
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const fun = lee('js/fun.js');

test('cada juego con reglas tiene su entrada dibujada', () => {
  const titulos = new Set([...['js/fun.js', 'js/ajedrez-juego.js', 'js/damas-juego.js'].flatMap(f => [...lee(f).matchAll(/shell\(app, ?['"]([^'"]+)['"]/g)].map(m => m[1])), lee('js/coches-juego.js').match(/TITULO ?= ?'([^']+)'/)[1]]);
  assert.ok(titulos.size >= 13, [...titulos].join());
  for (const t of titulos) assert.ok(ENTRADAS[t], t);
});
test('la frase es corta y los dibujos existen', () => {
  for (const [t, e] of Object.entries(ENTRADAS)) {
    assert.ok(e.f.split(/\s+/).length <= 11, t);
    const h = entradaHtml(t);
    assert.ok(!/undefined|NaN/.test(h), t);
    for (const [, src] of h.matchAll(/href="([^"]+)"/g)) assert.ok(existsSync(new URL('../' + src.replace(/^\.\//, ''), import.meta.url)), src);
    for (const [x, y] of [e.de, e.a]) assert.ok(x >= 0 && x <= 320 && y >= 0 && y <= 190, t);
  }
});
test('la entrada sale tres veces por juego', () => {
  for (let i = 0; i < 3; i++) { assert.ok(tocaEntrada('Burbujas')); apuntaEntrada('Burbujas'); }
  assert.ok(!tocaEntrada('Burbujas')); assert.ok(tocaEntrada('Penaltis')); assert.ok(!tocaEntrada('Otro'));
});
test('la feria: cada juego a un toque, y sin colores que no existen', () => {
  const uno = [['bridge', 0, 'puente', 'Carrera de puentes', 'x']], h = feriaHtml({ p: {}, tiempo: 'Te quedan 5 minutos', accion: uno, pensar: [['chess', 0, 'ajedrez', 'Ajedrez', 'y']], hecho: false });
  assert.match(h, /data-juego="bridge"/); assert.match(h, /data-juego="chess"/); assert.match(h, /data-ir="copa"/); assert.match(h, /data-ir="calle"/); assert.match(h, /friends-stars\//);
  const css = lee('css/styles.css'), usados = new Set([...(h + estadioSVG() + Object.keys(ENTRADAS).map(entradaHtml).join('')).matchAll(/var\((--[\w-]+)\)/g)].map(m => m[1]));
  for (const v of usados) assert.ok(css.includes(v + ':'), v);
});
test('sin movimiento, la entrada se queda quieta', () => { assert.match(lee('css/styles.css'), /prefers-reduced-motion:reduce\)\{\.e-luego/); assert.match(fun, /entradaHtml\(title\)/); });
