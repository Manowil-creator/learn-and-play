// v4.2.0 «Estilo único»: los menús solo usan la paleta, los tamaños y las esquinas de :root, y todos los dibujos llevan contorno.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { entinta } from '../tools/tinta.mjs';
import { hasArt, artSlug, artPath } from '../js/art.js';
import { characterArt, CHARACTERS } from '../js/characters.js';

const root = new URL('..', import.meta.url).pathname;
const css = readFileSync(`${root}css/styles.css`, 'utf8').replace(/@font-face\{[^}]*\}/g, '');
const raiz = css.match(/:root\{[^}]*--tinta[^}]*\}/)[0], resto = css.replace(raiz, '');

test('los colores salen de la paleta, salvo en la hoja para imprimir', () => {
  const sueltos = resto.split('}').filter(r => /#[0-9a-f]{3,8}\b/i.test(r.split('{').pop()) && !/\.hoja/.test(r));
  assert.deepEqual(sueltos, []);
  assert.ok((raiz.match(/#[0-9a-f]{6}/g) || []).length <= 30, 'demasiados colores en :root');
});

test('seis tamaños de letra y tres esquinas', () => {
  assert.deepEqual([...raiz.matchAll(/--([tr]\d):/g)].map(m => m[1]), ['t1', 't2', 't3', 't4', 't5', 't6', 'r1', 'r2', 'r3']);
  const rem = [...resto.matchAll(/font-size:(\d*\.?\d+rem)/g)].map(m => m[1]);
  assert.ok(rem.every(v => v === '.9rem' || v === '1rem'), `tamaños sueltos: ${rem}`);
  assert.deepEqual([...resto.matchAll(/border-radius:(\d*\.?\d+rem)/g)].map(m => m[1]), []);
});

test('todos los dibujos y los héroes llevan contorno de tinta', () => {
  for (const d of ['fluent', 'own']) for (const f of readdirSync(`${root}assets/${d}`).filter(f => f.endsWith('.svg'))) {
    assert.match(readFileSync(`${root}assets/${d}/${f}`, 'utf8'), /stroke="#1d1440"/, `${d}/${f}: pasa node tools/tinta.mjs`);
  }
  for (const c of CHARACTERS) assert.match(characterArt(c.id), /<g stroke="#1d1440"/, c.id);
  const una = entinta('<svg viewBox="0 0 32 32"><path d="M0 0h9"/></svg>');
  assert.equal(entinta(una), una, 'no se entinta dos veces');
});

test('pestañas, materias y talleres tienen dibujo propio y está en la precarga', () => {
  const sw = readFileSync(`${root}sw.js`, 'utf8');
  for (const k of ['hoy', 'aprender', 'jugar', 'yo', 'ingles', 'mates', 'lengua', 'natura', 'sociales', 'robot', 'tienda', 'mansion', 'escudo', 'taller', 'speaker']) {
    assert.ok(hasArt(k) && artSlug(k).startsWith('own:'), k);
    assert.ok(sw.includes(artPath(artSlug(k))), `${k} no está en sw.js`);
  }
});
