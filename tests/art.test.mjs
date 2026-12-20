import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { icon, wordArt, hasArt, artSlug } from '../js/art.js';
import { KENNEY_ANIMALS } from '../js/kenney-animals.js';

const root = new URL('..', import.meta.url).pathname;

test('piloto: Animales y Comida tienen arte Fluent local', () => {
  for (const theme of ['animals', 'food']) {
    const data = JSON.parse(readFileSync(`${root}data/${theme}.json`, 'utf8'));
    for (const w of data.words) {
      assert.ok(hasArt(w.emoji), `${theme}/${w.en} sin arte`);
      assert.ok(existsSync(`${root}assets/fluent/${artSlug(w.emoji)}.svg`), `${w.en} sin SVG`);
      assert.match(wordArt(w), /<img[^>]+assets\/fluent\//);
      assert.match(wordArt(w), new RegExp(`alt="${w.en}`));
    }
  }
});

test('icon(): clave semántica, rival de Copa y fallback a emoji', () => {
  assert.match(icon('star'), /assets\/fluent\/star\.svg/);
  assert.match(icon('🦝'), /assets\/fluent\/raccoon\.svg/);
  assert.match(icon('🐿️'), /assets\/fluent\/chipmunk\.svg/); // con selector de variación
  assert.equal(hasArt('🦸'), false); // tema no migrado: fallback
  assert.match(icon('🦸'), /🦸/);
});

test('Kenney: 6 sprites PNG embebidos como data URI', () => {
  assert.equal(KENNEY_ANIMALS.length, 6);
  for (const a of KENNEY_ANIMALS) {
    assert.match(a.src, /^data:image\/png;base64,iVBORw0KGgo/);
    assert.ok(a.label.length > 0);
  }
});

test('versión y precarga PWA coherentes con el piloto', () => {
  const app = readFileSync(`${root}js/app.js`, 'utf8');
  const copa = readFileSync(`${root}js/copa.js`, 'utf8');
  const sw = readFileSync(`${root}sw.js`, 'utf8');
  assert.match(app, /APP_VERSION = '3\.7\.0'/);
  assert.match(app, /fun\.js\?v=3\.7\.0/);
  assert.match(copa, /fun\.js\?v=3\.7\.0/);
  assert.match(sw, /learn-and-play-v3\.7\.0/);
  for (const f of ['./js/art.js', './js/kenney-animals.js', './creditos.html', './assets/fluent/dog-face.svg', './assets/fluent/pizza.svg', './assets/fluent/raccoon.svg']) {
    assert.ok(sw.includes(`"${f}"`), `sw.js no precarga ${f}`);
  }
  assert.ok(existsSync(`${root}creditos.html`));
});
