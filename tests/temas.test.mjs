// v4.60 Paletas por jugador y personajes de dos en dos: que se lea todo en cada una y que nadie se quede sin elegir
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { TEMAS, temaDe, temasHtml } = await import('../js/temas.js'), { CHARACTERS, characterArt } = await import('../js/characters.js'), { proximoPersonaje } = await import('../js/panel.js');
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), css = lee('css/styles.css').match(/:root\{[^}]*--tinta[^}]*\}/)[0], temas = lee('css/temas.css');
const vars = t => Object.fromEntries([...t.matchAll(/--([\w]+):(#[0-9a-f]{6})/g)].map(x => [x[1], x[2]])), base = vars(css);
const luz = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

test('en cada paleta el texto se lee', () => {
  for (const t of TEMAS.slice(1)) {
    const v = { ...base, ...vars(temas.split(`body[data-tema=${t.id}]{`)[1].split('}')[0]) }, valle = vars(temas.split(`body[data-tema=${t.id}] .valle`)[1].split('}')[0]);
    for (const f of ['papel', 'cielo', 'azulc', 'amar', 'amarc', 'naranja', 'moradoc', 'rojoc']) assert.ok(contraste(v.tinta, v[f]) >= 4.5, `${t.id}: tinta en ${f}`);
    for (const f of ['papel', 'blanco', 'amarc', 'azulc']) assert.ok(contraste(v.tinta2, v[f]) >= 4.5, `${t.id}: tinta2 en ${f}`);
    for (const f of ['azul', 'azul2', 'morado', 'naranja2', 'amar2', 'rojo2']) assert.ok(contraste(v.blanco, v[f]) >= 4.5, `${t.id}: blanco en ${f} ${contraste(v.blanco, v[f])}`);
    assert.ok(contraste(v.amar2, v.amarc) >= 4.5 && contraste(v.azul2, v.azulc) >= 4.5, t.id);
    for (const c of Object.values(valle)) assert.ok(contraste(v.tinta, c) >= 3, `${t.id}: contorno en el valle`);
    for (const k of ['tinta', 'verde', 'verde2', 'verdec', 'rojo', 'ingles', 'mates', 'lengua', 'natura', 'sociales']) assert.equal(v[k], base[k], `${t.id} cambia ${k}`);
  }
});
test('una paleta que no existe es la de siempre', () => { assert.equal(temaDe({ tema: '"><b>' }), 'valle'); assert.equal(temaDe({ tema: 'mar' }), 'mar'); assert.equal(temasHtml('mar').match(/aria-pressed="true"/g).length, 1); });
test('cada escalón de estrellas abre dos personajes, y el primero no cuesta nada', () => {
  const n = {}; for (const c of CHARACTERS) { n[c.stars] = (n[c.stars] || 0) + 1; assert.notEqual(characterArt(c.id), characterArt('no-existe') === characterArt('captain') && c.id !== 'captain' ? characterArt('captain') : '', c.id); }
  assert.ok(Object.values(n).every(x => x === 2)); assert.equal(n[0], 2);
  assert.equal(proximoPersonaje({ stars: 30 }).nombres, 'Astro Cat y Ocean Mermaid');
});
