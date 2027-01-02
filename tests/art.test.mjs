import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { icon, wordArt, hasArt, artSlug, artPath } from '../js/art.js';
import { KENNEY_ANIMALS } from '../js/kenney-animals.js';
import { KENNEY_GAMES } from '../js/kenney-games.js';
import { STORIES, PHONICS } from '../js/stories.js';
import { RONDAS } from '../js/copa.js';

const root = new URL('..', import.meta.url).pathname;
const read = f => readFileSync(`${root}${f}`, 'utf8');
const themes = readdirSync(`${root}data`).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));

test('vocabulario: 31 temas / 372 palabras, cada una con su dibujo local', () => {
  assert.equal(themes.length, 31);
  let total = 0;
  for (const theme of themes) {
    const data = JSON.parse(read(`data/${theme}.json`));
    assert.equal(data.words.length, 12, theme);
    const seen = new Set();
    for (const w of data.words) {
      total++;
      assert.ok(w.art, `${theme}/${w.en} sin campo art`);
      assert.ok(existsSync(`${root}${artPath(w.art)}`), `${theme}/${w.en} sin SVG (${w.art})`);
      assert.match(wordArt(w), /<img[^>]+assets\/(fluent|own)\//, `${theme}/${w.en} cae a emoji`);
      assert.ok(!seen.has(w.art), `${theme}: dibujo repetido ${w.art} (${w.en})`);
      seen.add(w.art);
    }
  }
  assert.equal(total, 372);
});

test('icon(): claves semánticas de interfaz, Copa, niveles, historias y phonics', () => {
  assert.match(icon('star'), /assets\/fluent\/star\.svg/);
  assert.match(icon('family'), /assets\/own\/family\.svg/);
  assert.match(icon('raccoon'), /assets\/fluent\/raccoon\.svg/);
  for (const r of RONDAS) assert.ok(hasArt(r.i), `rival ${r.n} sin arte (${r.i})`);
  for (const s of STORIES) {
    assert.ok(hasArt(s.icon), `historia ${s.id} sin arte`);
    for (const o of s.options) assert.ok(hasArt(o.art), `opción de ${s.id} sin arte (${o.art})`);
  }
  for (const p of PHONICS) assert.ok(hasArt(p.art), `phonics ${p.sound} sin arte`);
  // Toda clave semántica apunta a un SVG que existe
  for (const key of ['star', 'family', 'hero', 'printer', 'trash', 'share', 'import', 'export']) {
    assert.ok(existsSync(`${root}${artPath(artSlug(key))}`), key);
  }
});

test('sin emoji del dispositivo en la UI de Learn and Play (Friends Stars fuera)', () => {
  const pictographic = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/u;
  const allowed = new Set(['♯', '✕', '★', '▶', '↻', '○', '◀', '➜', '↶']); // símbolos tipográficos
  const files = ['js/app.js', 'js/coches-escena.js', 'js/coches-escuela.js', 'js/coches-gl.js', 'js/coches-juego.js', 'js/coches-mundo.js', 'js/coches-prendas.js', 'js/coches-rivales.js', 'js/coches-sonido.js', 'js/coches.js', 'js/moto-rivales.js', 'js/moto-prendas.js', 'js/moto-jefes.js', 'js/moto-garaje.js', 'js/moto-mapa.js', 'js/moto-mundos.js', 'js/moto-escuela.js', 'js/moto-guia.js', 'js/moto-dos.js', 'js/frutas.js', 'js/fruta-duelo.js', 'js/fruta-jefes.js', 'js/fruta-filos.js', 'js/burbujas.js', 'js/burbujas-dibujo.js', 'js/bolas.js', 'js/bolas-niveles.js', 'js/bolas-dibujo.js', 'js/simon.js', 'js/fichas.js', 'js/memoria.js', 'js/puentes.js', 'js/puentes-dibujo.js', 'js/armario.js', 'js/art.js', 'js/characters.js', 'js/copa.js', 'js/panel.js', 'js/logros.js', 'js/camino.js', 'js/campeonatos.js', 'js/entre.js', 'js/damas.js', 'js/damas-juego.js', 'js/ajedrez.js', 'js/ajedrez-juego.js', 'js/robot.js', 'js/robot-niveles.js', 'js/robot-juego.js', 'js/tienda.js', 'js/tienda-juego.js', 'js/pistas.js', 'js/enigmas.js', 'js/enigmas-juego.js', 'js/internet.js', 'js/internet-juego.js', 'js/inventos.js', 'js/inventos-escenas.js', 'js/inventos-juego.js', 'js/musica.js', 'js/musica-dibujos.js', 'js/musica-sonido.js', 'js/musica-juego.js', 'js/fun.js', 'js/escenarios.js', 'js/rana.js', 'js/rana-mesa.js', 'js/rana-duelo.js', 'js/rana-gorros.js', 'js/rana-niveles.js', 'js/moto.js', 'js/moto-escena.js',
    'js/progress.js', 'js/padres.js', 'js/session.js', 'js/stories.js', 'js/subjects.js', 'js/temario/util.js', 'js/temario/figuras.js', 'js/temario/mates.js', 'js/temario/lengua.js', 'js/temario/natura.js', 'js/temario/sociales.js', 'js/temario/lecturas.js', 'js/temario/ordenar.js', 'js/temario/taller.js', 'js/taller.js', 'js/migra.js', 'js/temario/ingles.js',
    'js/games/arcade.js', 'js/games/listen.js', 'js/games/memory.js', 'js/games/sentence.js', 'js/games/mezcla.js', 'js/zona-ingles.js', 'js/viaje.js', 'js/viaje-juego.js', 'js/temario/viajes.js', 'js/voz.js', 'js/ficha-imprimir.js',
    'index.html', 'privacidad.html', 'terminos.html', 'creditos.html'];
  for (const f of files) {
    for (const ch of read(f)) {
      if (pictographic.test(ch) && !allowed.has(ch)) assert.fail(`${f}: emoji ${ch} en la UI`);
    }
  }
});

test('Kenney: sprites PNG embebidos como data URI (animales y juegos)', () => {
  assert.equal(KENNEY_ANIMALS.length, 6);
  for (const a of KENNEY_ANIMALS) assert.match(a.src, /^data:image\/png;base64,iVBORw0KGgo/);
  for (const k of ['treeLarge', 'treeSmall', 'rock']) {
    assert.match(KENNEY_GAMES[k], /^data:image\/png;base64,iVBORw0KGgo/, k);
  }
});

test('versión v4.86.0 y precarga PWA completa', () => {
  assert.match(read('js/app.js'), /APP_VERSION = '4.86.0'/);
  assert.match(read('js/app.js'), /fun\.js\?v=4.86.0/);
  assert.match(read('js/copa.js'), /fun\.js\?v=4.86.0/);
  const sw = read('sw.js');
  assert.match(sw, /learn-and-play-v4.86.0/);
  for (const f of ['./js/art.js', './js/coches-escena.js', './js/coches-escuela.js', './js/coches-gl.js', './js/coches-juego.js', './js/coches-mundo.js', './js/coches-prendas.js', './js/coches-rivales.js', './js/coches-sonido.js', './js/coches.js', './js/voz.js', './js/moto-rivales.js', './js/moto-liga.js', './js/moto-linea.js', './js/moto-sala.js', './js/moto-prendas.js', './js/moto-jefes.js', './js/moto-garaje.js', './js/moto-mapa.js', './js/moto-mundos.js', './js/moto-escuela.js', './js/moto-guia.js', './js/moto-dos.js', './js/frutas.js', './js/fruta-duelo.js', './js/fruta-jefes.js', './js/fruta-filos.js', './js/burbujas.js', './js/burbujas-dibujo.js', './js/bolas.js', './js/bolas-niveles.js', './js/bolas-dibujo.js', './js/simon.js', './js/fichas.js', './js/memoria.js', './js/puentes.js', './js/puentes-dibujo.js', './js/armario.js', './js/moto-sonido.js', './js/games/mezcla.js', './js/zona-ingles.js', './js/viaje.js', './js/explica.js', './js/viaje-juego.js', './js/temario/viajes.js', './js/ficha-imprimir.js', './js/logros.js', './js/panel.js', './js/campeonatos.js', './js/entre.js', './js/experto.js', './js/robot.js', './js/robot-niveles.js', './js/robot-juego.js', './js/tienda.js', './js/tienda-juego.js', './js/pistas.js', './js/enigmas.js', './js/enigmas-juego.js', './js/internet.js', './js/internet-juego.js', './js/inventos.js', './js/inventos-escenas.js', './js/inventos-juego.js', './js/musica.js', './js/musica-dibujos.js', './js/musica-sonido.js', './js/musica-juego.js', './js/temario/util.js', './js/temario/figuras.js', './js/temario/mates.js', './js/temario/lengua.js', './js/temario/natura.js', './js/temario/sociales.js', './js/temario/lecturas.js', './js/temario/ordenar.js', './js/temario/taller.js', './js/taller.js', './js/migra.js', './js/temario/ingles.js', './js/damas.js', './js/damas-juego.js', './js/ajedrez.js', './js/ajedrez-juego.js', './js/padres.js', './js/escenarios.js', './js/rana.js', './js/rana-mesa.js', './js/rana-duelo.js', './js/rana-gorros.js', './js/rana-niveles.js', './js/moto.js', './js/moto-escena.js', './js/kenney-animals.js', './js/kenney-games.js', './creditos.html']) {
    assert.ok(sw.includes(`"${f}"`), `sw.js no precarga ${f}`);
  }
  for (const dir of ['assets/fluent', 'assets/own']) {
    for (const f of readdirSync(`${root}${dir}`)) {
      assert.ok(sw.includes(`"./${dir}/${f}"`), `sw.js no precarga ${dir}/${f}`);
    }
  }
  for (const theme of themes) assert.ok(sw.includes(`"./data/${theme}.json"`), theme);
});
