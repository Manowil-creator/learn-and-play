// v4.63 Tiempo de juego: se gasta en todos los juegos, se gana en los talleres, y la familia decide si se juega antes de la sesión
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), F = await import('../js/familia.js'), G = await import('../js/gana.js'), R = await import('../js/premio.js');
const { feriaHtml } = await import('../js/feria.js'), { fusion } = await import('../js/fusion.js'), { deCero } = await import('../js/familia-panel.js');
const robot = await import('../js/robot-juego.js'), { NIVELES } = await import('../js/robot-niveles.js'), tienda = await import('../js/tienda-juego.js'), T = await import('../js/tienda.js');
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const practica = min => mem.set('lp-practica', String(min * 60)); // lo que lleva practicado sin cobrar
const conSesion = p => ({ ...p, lastComboDay: P.localDay() });

test('por qué no puede jugar: la sesión, el límite o la falta de minutos', () => {
  mem.clear(); const p = P.sanitize({ playMinutes: 8 });
  assert.equal(P.noPuede(p), ''); // de serie, se puede jugar antes
  F.ponPrimero(p, true); assert.equal(P.noPuede(p), 'sesion'); assert.equal(P.noPuede(conSesion(p)), '');
  F.ponPrimero(p, false); assert.ok(!('primero' in p)); P.gastaFs(p, 8); assert.equal(P.noPuede(p), 'tiempo');
  const q = P.sanitize({ playMinutes: 50 }); F.ponLimite(q, 10); P.gastaFs(q, 10); assert.equal(P.noPuede(q), 'tope'); P.ganaTiempo(q, 'x', true); assert.equal(P.noPuede(q), 'tope');
  for (const x of ['si', 1, {}, null]) assert.ok(!P.primero(P.sanitize({ primero: x }))); assert.ok(P.primero(P.sanitize({ primero: true })));
});

test('ganar tiempo: lo nuevo, lo que haya tardado, de uno a tres minutos; repetir da uno, una vez al día cada cosa y cinco como mucho', () => {
  mem.clear(); const p = P.sanitize({ playMinutes: 0 }); practica(20);
  assert.equal(P.ganaTiempo(p, 'a', true), 3); assert.equal(P.ganaTiempo(p, 'a', false), 0);
  assert.deepEqual(['b', 'b', 'c', 'd', 'e', 'f', 'g'].map(x => P.ganaTiempo(p, x, false)), [1, 0, 1, 1, 1, 1, 0]);
  assert.equal(p.playMinutes, 8); assert.equal(P.ganaTiempo(p, 'z', true), 1); practica(2); assert.equal(P.ganaTiempo(p, 'y', true), 2); // lo nuevo, siempre
  p.extra.dia = P.localDay(-1); assert.equal(P.ganaTiempo(p, 'b', false), 1);
  for (const extra of [3, 'x', { dia: P.localDay(), l: 7, r: 'x' }, null]) assert.equal(P.ganaTiempo({ playMinutes: 0, extra }, 'a', false), 1);
});

test('los talleres dan minutos, menos con la solución a la vista o sin vender nada', () => {
  mem.clear(); P.save(P.sanitize({ playMinutes: 0 })); const m = () => P.load().playMinutes; practica(4);
  assert.equal(robot.apuntaNivel(NIVELES[0], true, false).min, 3); assert.equal(robot.apuntaNivel(NIVELES[1], true, true).min, 0); assert.equal(m(), 3);
  practica(4); const e = T.nueva(1, 8); assert.equal(tienda.guardaDia(e, false).min, 0); assert.equal(tienda.guardaDia(e).min, 3); assert.equal(m(), 6);
});

test('un jugador nuevo, una copia, empezar de cero y otro dispositivo no se saltan la sesión', () => {
  mem.clear(); P.save(P.sanitize({ listo: true, primero: true })); assert.equal(P.primeroHeredado(), true);
  assert.equal(deCero(P.load()).primero, true); assert.match(leer('js/familia-panel.js'), /if \(p\.primero\) copia\.primero = true/);
  const b = { p: { stars: 5 } }, si = { p: { stars: 5, primero: true } }, mas = { p: { stars: 9 } };
  assert.equal(fusion(b, mas, si).p.primero, true); assert.ok(!fusion(si, b, { p: { stars: 9, primero: true } }).p.primero); // lo que cambia la familia llega, también al quitarlo
});

test('la feria y la pantalla de ganar dicen lo que toca en cada caso', () => {
  mem.clear(); const uno = [['bridge', 0, 'bridge', 'Puentes', 'x']], tall = [['enigmas', 0, 'mansion', 'La mansión', 'Pistas'], ['programar', 0, 'robot', 'El robot', 'Programa']];
  const con = { juega: { playMinutes: 12 }, tiempo: { playMinutes: 0 }, sesion: { playMinutes: 12, primero: true }, tope: { playMinutes: 30, limiteFs: 10, diario: { [P.localDay()]: { fs: 10, enigmas: 2 } } } };
  for (const [k, raw] of Object.entries(con)) {
    const p = P.sanitize(raw), por = P.noPuede(p), f = feriaHtml({ p, tiempo: G.textoTiempo(p), por, accion: uno, pensar: uno, hecho: false }), g = G.ganaHtml(p, tall);
    assert.equal(por, k === 'juega' ? '' : k); assert.doesNotMatch(f + g, /undefined|NaN|null/);
    assert.equal(f.includes('href="friends-stars/"'), k === 'juega', k); assert.equal(g.includes('▶ Jugar'), k === 'juega', k);
    assert.ok(g.includes('data-ir="enigmas"') && g.includes('data-ir="programar"')); if (k === 'sesion') assert.match(f, /data-ir="home">Ir a la sesión/);
  }
  assert.equal(G.textoTiempo(P.sanitize(con.juega)), 'Te quedan 12 minutos');
  assert.ok(G.ganaHtml(P.sanitize(con.tope), tall).indexOf('El robot') < G.ganaHtml(P.sanitize(con.tope), tall).indexOf('La mansión')); // delante, el que menos ha tocado
  assert.equal(R.alParar({ sesion: true }).ir, 'home'); assert.equal(R.alParar({ guardados: 0 }).ir, 'ganar'); assert.equal(R.alParar({ tope: true, guardados: 4 }).ir, '');
});

test('el reloj: gasta con el juego abierto, para en pausa y deja terminar la partida, con tres minutos como mucho', () => {
  mem.clear(); P.save(P.sanitize({ playMinutes: 1.5 }));
  let tic, abierto = true, pausa = false, libre = false; const S = globalThis.setInterval, C = globalThis.clearInterval, hijos = [];
  const nodo = () => ({ style: {}, setAttribute() {}, remove() {}, querySelectorAll: () => [], querySelector: () => ({ focus() {} }) });
  globalThis.setInterval = f => { tic = f; return 1; }; globalThis.clearInterval = () => { tic = () => {}; }; const doc = globalThis.document, st = globalThis.setTimeout; globalThis.setTimeout = () => 0;
  globalThis.document = { hidden: false, getElementById: () => null, createElement: nodo };
  try {
    const caja = { appendChild: d => hijos.push(d.id || d.textContent) }, abre = () => R.cuentaTiempo({ caja: () => caja, vivo: () => abierto, corre: () => !pausa, libre: () => libre, acaba() {} }), seg = n => { for (let i = 0; i < n; i++) tic(); };
    const t = abre(); assert.equal(t.deja(), true); seg(30); assert.ok(Math.abs(P.load().playMinutes - 1) < .01); assert.deepEqual(hijos, ['Queda 1 minuto de juego']);
    pausa = true; seg(300); assert.ok(Math.abs(P.load().playMinutes - 1) < .01); pausa = false;
    seg(60); assert.equal(hijos.at(-1), 'Se acabó el tiempo. ¡Termina esta partida!'); seg(100); assert.ok(!hijos.includes('lp-lock')); // sigue con su partida
    assert.equal(t.deja(), false); assert.equal(hijos.at(-1), 'lp-lock'); // y no empieza otra
    P.save(P.sanitize({ playMinutes: .1 })); hijos.length = 0; abre().deja(); seg(180); assert.ok(!hijos.includes('lp-lock')); seg(30); assert.ok(hijos.includes('lp-lock'));
    P.save(P.sanitize({ playMinutes: 5 })); abre().deja(); seg(7); abierto = false; seg(1); assert.ok(Math.abs(P.load().playMinutes - (5 - 7 / 60)) < .001); // al salir se apunta lo jugado
    abierto = true; const u = abre(); u.deja(); seg(5); P.elegirPerfil('perfil-2'); seg(20); assert.deepEqual(P.diario(P.load()), {}); // nunca a otro jugador
  } finally { globalThis.setInterval = S; globalThis.clearInterval = C; globalThis.setTimeout = st; globalThis.document = doc; }
});

test('todos los juegos de la feria llevan el reloj', () => {
  assert.match(leer('js/fun.js'), /const tiempo=cuentaTiempo\(/); assert.match(leer('js/moda-juego.js'), /cuentaTiempo\(\{/);
  for (const f of ['damas-juego', 'ajedrez-juego', 'coches-juego']) assert.match(leer(`js/${f}.js`), / shell\(app, /);
});

test('los ejercicios dan el tiempo que se practica, no un minuto por acierto', async () => {
  const X = await import('../js/practica.js'), { guardarEjercicio } = await import('../js/entre.js'), m = () => P.load().playMinutes, cero = () => { mem.clear(); P.save(P.sanitize({ playMinutes: 0 })); };
  cero(); let t = 1e9; X.toque(false, t); for (let i = 0; i < 10; i++) X.toque(true, t += 6000); assert.equal(X.practicado(), 60);
  assert.equal(P.completeSession(10, 10).minutes, 1); assert.equal(m(), 1); assert.equal(X.practicado(), 0); // diez respuestas cortas en un minuto: un minuto, no diez
  practica(8); assert.equal(P.completeSession(10, 10).minutes, 8); practica(8); assert.equal(P.completeSession(3, 10).minutes, 3); practica(8); assert.equal(P.completeSession(0, 10).minutes, 0); practica(30); assert.equal(P.completeSession(20, 20).minutes, 12);
  cero(); practica(.5); guardarEjercicio('maths', 1, 2, []); assert.equal(m(), .5); guardarEjercicio('maths', 1, 2, []); assert.equal(m(), .5);
  cero(); X.toque(false, t += 1000); X.toque(true, t += 36e5); assert.equal(X.practicado(), 90); X.toque(false, t += 5000); assert.equal(X.practicado(), 90); // dejarlo abierto y los menús no suman
  P.elegirPerfil('perfil-2'); X.toque(true, t += 9000); assert.equal(X.practicado(), 0); // ni pasa a otro jugador
  for (const c of ['.entre', '.session-screen', '.lesson', '.rb', '.ti']) assert.ok(X.EJERCICIO.includes(c));
});
