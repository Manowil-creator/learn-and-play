// Medallas, jugadores y panel del niño
import test from 'node:test';
import assert from 'node:assert/strict';
const ls = {}; globalThis.localStorage = { getItem: k => ls[k] ?? null, setItem(k, v) { ls[k] = String(v); }, removeItem(k) { delete ls[k]; } };
const G = await import('../js/logros.js'), P = await import('../js/progress.js'), { hasArt } = await import('../js/art.js');
const { panelHtml, PESTANAS } = await import('../js/panel.js'), { consejo } = await import('../js/camino.js');

test('medallas: tres metas que suben, dibujo y texto en cada una', () => {
  assert.equal(new Set(G.MEDALLAS.map(m => m.id)).size, 21);
  for (const m of G.MEDALLAS) { assert.ok(m.m[0] < m.m[1] && m.m[1] < m.m[2], m.id); assert.ok(hasArt(m.i), m.i); m.m.forEach(n => assert.ok(m.t(n).length > 8)); }
});

test('medallas: todas se pueden ganar con lo que hay en la app', async () => {
  const C = await import('../js/campeonatos.js'), aj = await import('../js/ajedrez.js'), da = await import('../js/damas.js');
  const meta = id => G.MEDALLAS.find(m => m.id === id).m[2];
  assert.equal(meta('rivales'), C.COPAS.reduce((s, c) => s + c.rondas.length, 0));
  assert.equal(meta('trofeos'), C.trofeos({}).length);
  assert.equal(meta('tablero'), aj.LECCIONES.length + da.LECCIONES.length);
  assert.equal(meta('maestros'), aj.NIVELES.length + da.NIVELES.length);
});

test('recoger: paga cada rango una sola vez y no se pierde lo ganado', () => {
  const p = P.sanitize({ sessions: 12, stars: 60 });
  const a = G.recoger(p); // misiones: bronce + plata; estrellas: bronce
  assert.equal(a.creditos, 10 + 20 + 10); assert.deepEqual(a.nuevas.map(m => m.id), ['misiones', 'estrellas']);
  assert.equal(G.recoger(p).creditos, 0);
  p.sessions = 40; assert.equal(G.recoger(p).creditos, 40);
  p.stars = 0; assert.equal(G.medallas(p).find(m => m.id === 'estrellas').rango, 1);
  assert.deepEqual(P.sanitize(JSON.parse(JSON.stringify(p))).medallas, p.medallas);
});

test('siguientes: primero la más cercana y nunca una ya completa', () => {
  const s = G.siguientes(P.sanitize({ stars: 49, sessions: 40 }));
  assert.equal(s[0].id, 'estrellas'); assert.equal(s.length, 3); assert.ok(s.every(m => m.meta && m.id !== 'misiones'));
});

test('días: un día sin entrar no quita nada, y quien tenía una racha conserva su medalla', () => {
  const p = P.sanitize({ streak: 1, bestStreak: 7, lastLearnDay: P.localDay(-3) }), rango = x => G.medallas(x).find(m => m.id === 'racha').rango;
  assert.equal(rango(p), 2); P.marcarDia(p); assert.equal(P.totalDias(p), 8); assert.equal(rango(p), 2);
  assert.ok(P.semana(p).some(([, si, hoy]) => si && hoy)); assert.equal(P.semana(p).length, 7);
  assert.deepEqual(P.diasDe({ dias: ['<b>', 4, P.localDay()] }), [P.localDay()]);
});

test('jugadores: cada uno con su nombre; los datos importados no pueden meter HTML', () => {
  ls['learn-and-play-progress'] = JSON.stringify({ nombre: '<img src=x>Ana', stars: 3 });
  ls['learn-and-play-progress-perfil-2'] = 'roto';
  const l = P.perfiles(); assert.equal(l[0].nombre, 'img src=xAna'); assert.equal(l[1].nombre, 'Jugador 2'); assert.deepEqual(l.map(x => x.usado), [true, false, false, false, false, false]);
  const malo = P.sanitize({ medallas: { misiones: '<b>', __proto__: 3 }, personaje: '<x>', played: { maths: '9' }, ajedrez: { lec: 'x', w: 7 }, damas: 4, copas: 'z', learn: 5, mastery: { a: null }, bestStreak: '<i>' });
  for (const [id] of PESTANAS) { const h = panelHtml(malo, 'Ana', id); assert.ok(!/<x>|NaN|undefined/.test(h), id); }
  assert.match(consejo(malo, 'Ana'), /Ana aún no ha hecho/);
});
