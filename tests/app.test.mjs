// Comprobaciones de integridad de la app estática (sin navegador)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { parseProgress, SCHEMA } = await import('../js/progress.js');

test('sw.js: todos los archivos de CORE existen (si falta uno, cache.addAll() falla entero)', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const core = [...sw.match(/const CORE = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map(m => m[1]);
  assert.ok(core.length > 10);
  for (const f of core) if (f !== './') assert.ok(fs.existsSync(f.replace('./', '')), `falta ${f}`);
});

test('manifest: los iconos declarados existen y hay uno maskable', () => {
  const m = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
  for (const i of m.icons) assert.ok(i.src.startsWith('data:image/png;base64,') || fs.existsSync(i.src), i.src.slice(0, 60)); // PNG incrustados: el conector de GitHub solo sube texto UTF-8
  assert.ok(m.icons.some(i => i.purpose === 'maskable'));
});

test('index.html: sin scripts en línea (la CSP los bloquearía) y con CSP', () => {
  const h = fs.readFileSync('index.html', 'utf8');
  assert.ok(h.includes('Content-Security-Policy'));
  assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/.test(h), 'hay un <script> en línea');
});

test('css: sin recursos remotos (fuentes locales)', () => {
  assert.ok(!/@import|https?:\/\//.test(fs.readFileSync('css/styles.css', 'utf8')));
});

test('progreso: rechaza archivos de una versión más nueva', () => {
  assert.throws(() => parseProgress(JSON.stringify({ v: SCHEMA + 1 })));
  assert.equal(parseProgress(JSON.stringify({ v: SCHEMA, stars: 3 })).v, SCHEMA);
});

test('informe familiar: escapa HTML de datos importados', async () => {
  const { familyReport } = await import('../js/camino.js');
  const html = familyReport({ streak: 2, stars: 5, learn: { miss: { lengua: ['<img src=x onerror=alert(1)>'] }, hist: {} } });
  assert.ok(!html.includes('<img src=x')); // los <img> de iconos Fluent sí son legítimos
  assert.ok(!html.includes('onerror')); // el informe solo enseña temas, nunca el texto importado
});

test('rivales: 41 SVG bien formados (sin atributos repetidos) y uno por ronda', async () => {
  const { rivalSVG, RIVALES } = await import('../js/rivales.js');
  assert.equal(RIVALES.length, 41);
  for (const id of RIVALES) for (const mood of ['mad', 'smirk', 'sad']) {
    const svg = rivalSVG(id, 100, mood);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), id);
    for (const tag of svg.match(/<[a-zA-Z][^>]*>/g)) {
      const names = [...tag.matchAll(/\s([a-zA-Z:-]+)=/g)].map(m => m[1]);
      assert.equal(new Set(names).size, names.length, `${id}: atributo repetido en ${tag.slice(0, 80)}`);
    }
  }
  const { COPAS } = await import('../js/campeonatos.js');
  const rondas = COPAS.flatMap(c => c.rondas);
  assert.deepEqual(rondas.map(r => r.id).sort(), [...RIVALES].sort());
  for (const r of rondas) assert.ok(rivalSVG(r.id).includes(`aria-label="${r.n}"`), `${r.id}: nombre distinto en el dibujo`);
});
