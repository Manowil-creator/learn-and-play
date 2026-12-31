// v4.3.0 «El Valle»: mapa en Hoy y Aprender, sendero de temas, luces que se encienden y un altavoz por pantalla
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), V = await import('../js/valle.js'), { MATERIAS } = await import('../js/logros.js');
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), app = leer('js/app.js');
const sabe = (p, m, k) => { const L = S.learnState(p), n = L.lvl[m] || S.startLevel(m, P.cursoActual()); D.temasDeNivel(m, n).slice(0, k).forEach(x => { L.dom[m][x.clave] = { n: 1, dia: P.localDay(2), a: P.localDay(), v: 5, r: [] }; }); p.learn = L; return p; };
const cuenta = (h, re) => (h.match(re) || []).length;

test('una luz por tema del nivel, y solo brillan los aprendidos', () => {
  mem.clear(); P.guardarCurso('2');
  for (const m of MATERIAS) {
    const p = sabe(P.sanitize(null), m, 3), l = V.lucesDe(p, m, '2'); assert.equal(l.si, 3, m);
    const h = V.valleMapa({ p, curso: '2', medias: new Set(), donde: m, heroe: '', nuevas: {} });
    assert.equal(cuenta(h, /<circle [^>]*class="si"/g), 3); assert.ok(!/undefined|NaN/.test(h));
    assert.equal(cuenta(h, /data-ir="camino:/g), 5); assert.equal(cuenta(h, /data-ir="calle"/g), 1);
  }
});

test('las luces nuevas se avisan una vez, y nunca al estrenar la versión', () => {
  mem.clear(); P.guardarCurso('1');
  const p = sabe(P.sanitize(null), 'maths', 2); assert.deepEqual(V.lucesNuevas(p), {});
  sabe(p, 'maths', 3); const n = V.lucesNuevas(p); assert.deepEqual(n, { maths: 1 }); assert.equal(V.fraseLuces(n), '¡Una luz nueva en la torre!');
  assert.deepEqual(V.lucesNuevas(p), {}); assert.equal(V.fraseLuces({}), '');
  assert.deepEqual(V.lucesNuevas(P.sanitize(null)), {}); // tras borrar los datos
});

test('Hoy: con y sin repaso, el héroe está en la primera parada sin hacer', () => {
  const x = (n, hecho) => ({ n, hecho, ir: n, ic: 'jugar' });
  for (const l of [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 0, 0], [1, 1, 1, 0]]) {
    const h = V.valleHoy({ p: P.sanitize(null), curso: '1', titulo: 'Hola', heroe: '', nuevas: {}, paradas: l.map((s, i) => x('p' + i, !!s)) });
    assert.equal(cuenta(h, /aria-current="step"/g), 1); assert.match(h, new RegExp(`ahora" data-ir="p${l.indexOf(0)}"`)); assert.ok(!/undefined|NaN/.test(h));
  }
});

test('el sendero pone todos los temas, sin dos en la misma casilla', () => {
  for (const n of [1, 3, 6, 7, 16, 25]) {
    const h = V.senderoHtml([...Array(n)].map((_, i) => ({ nombre: 'tema', e: { n: i < 2 ? 1 : 0, r: [] }, visto: false })));
    for (const re of [/--c:(\d);--f:(\d+)/g, /--ca:(\d);--fa:(\d+)/g]) { const l = [...h.matchAll(re)].map(m => m[1] + '-' + m[2]); assert.equal(l.length, n); assert.equal(new Set(l).size, n); }
    assert.equal(cuenta(h, /m-fin/g), 1); assert.equal(cuenta(h, /class="heroe"/g), n > 2 ? 1 : 0);
  }
});

test('cada taller tiene un nombre y un sitio: la calle', () => {
  const trozo = n => app.slice(app.indexOf(`const ${n} = [`), app.indexOf('\n];', app.indexOf(`const ${n} = [`)));
  for (const id of ['programar', 'dinero', 'enigmas', 'internet', 'inventos', 'musica']) { assert.ok(trozo('TALLERES').includes(`['${id}'`)); assert.ok(!trozo('PENSAR').includes(`['${id}'`)); }
  assert.ok(leer('sw.js').includes('"./js/valle.js"'));
});

test('un altavoz por pantalla', () => {
  const voz = leer('js/voz.js'); assert.equal(cuenta(voz, /className = 'oir'/g), 1); assert.match(voz, /h\.append\(s\)/);
});
