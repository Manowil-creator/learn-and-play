// v4.85.0 «Motos en línea»: la sala, la copa, los rivales de otros móviles, y la liga y el rebufo de todas las carreras
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newMoto, stepMoto, mundoDe, metaX } from '../js/moto.js';
import { nuevosRivales, mandos, rebufo, ventaja } from '../js/moto-rivales.js';
import { creaSala, limpiaEstado, limpiaPiel, empaca, desempaca, nuevoRemoto, recibe, creaCarrera, reparte, copaDe, pistas, meMudo, semillero, MAX, CARRERAS, PUNTOS } from '../js/moto-linea.js';
import { LIGAS, ligaDe, apuntaLiga, textoLiga, PREMIO_SUBIR } from '../js/moto-liga.js';
import { lee, saldo } from '../js/moto-prendas.js';
import { fusion } from '../js/fusion.js';

const lee_ = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
// Una red de mentira con su reloj: cada mensaje tarda lo que diga tarda()
function mundo(tarda = () => 60) {
  const W = { t: 0, cola: [], canales: [], mandados: 0 };
  W.canal = (al, est) => { const c = { al, vivo: true }; W.canales.push(c); W.cola.push({ t: W.t, f: () => est('ok') });
    return { listo: Promise.resolve(), cierra() { c.vivo = false; }, manda(tipo, m) { W.mandados++; const x = JSON.stringify(m); for (const o of W.canales) if (o !== c) W.cola.push({ t: W.t + tarda(), f: () => c.vivo !== null && o.vivo && o.al(tipo, JSON.parse(x)) }); } }; };
  W.pasa = ms => { W.t += ms; const l = W.cola.filter(q => q.t <= W.t); W.cola = W.cola.filter(q => q.t > W.t); l.sort((a, b) => a.t - b.t).forEach(q => q.f()); };
  return W;
}
function jugador(W, nm, o = {}) {
  const J = { nm, sucesos: [], error: 0, n: 0, ritmo: o.ritmo || .95 };
  J.S = creaSala({ canal: W.canal, codigo: '123456', yo: { nm, piel: { color: 'azul' } }, ahora: () => W.t, azar: semillero(nm.charCodeAt(0) * 997), reloj: false, ...o, alCambiar: q => { J.sucesos.push(q); if (q === 'carrera') { J.c = J.S.carrera; J.s = newMoto(J.c.n); J.I = {}; } } });
  J.paso = (dt, otros) => { J.S.tic(); const c = J.S.carrera; if (!c || o.quieto) return; const t = c.reloj();
    if (t > 0 && !J.s.over) { J.I = mandos({ s: J.s, ritmo: J.ritmo, malo: false, pinta: 1 }, J.s.x); J.I.rebufo = rebufo(J.s, c.rivales); for (const e of stepMoto(J.s, J.I, dt)) if (e === 'meta') J.S.llego(c.reloj()); c.cuenta(J.s, J.I); }
    c.avanza(dt); for (const q of otros) { const r = c.remotos.find(r => r.id === q.S.id); if (r && q.s && t > 1 && !q.s.meta && q.S.carrera) { const e = Math.abs(r.s.x - q.s.x); J.error = Math.max(J.error, e); J.suma = (J.suma || 0) + e; J.n++; } } };
  return J;
}
const corre = (W, js, hasta, dt = 1 / 60) => { for (let i = 0; i < 60 * 400 && !hasta(); i++) { W.pasa(dt * 1000); for (const j of js) j.paso(dt, js.filter(q => q !== j)); } assert.ok(hasta(), 'no llegó a pasar'); };

test('copa entera entre tres móviles: salen a la vez, se ven donde están y todos acaban con la misma clasificación', () => {
  const az = semillero(5), W = mundo(() => 40 + az() * 90), a = jugador(W, 'Ana', { anfitrion: true, ritmo: .97 }), b = jugador(W, 'Bea', { ritmo: .9 }), c = jugador(W, 'Cai', { ritmo: .84 }), js = [a, b, c];
  corre(W, js, () => js.every(j => j.S.lista().length === 3)); assert.equal(b.S.empieza(), undefined === 1 ? 0 : false, 'solo empieza quien crea la sala');
  assert.ok(a.S.empieza());
  for (let n = 1; n <= CARRERAS; n++) {
    corre(W, js, () => js.every(j => j.S.carrera?.num === n)); const t0 = js.map(j => j.S.carrera.t0); assert.ok(Math.max(...t0) - Math.min(...t0) < 140, 'salen casi a la vez'); assert.equal(new Set(js.map(j => j.S.carrera.n)).size, 1);
    const m0 = W.mandados, ini = W.t; corre(W, js, () => js.every(j => j.S.res()?.k === a.S.h.car.k && !j.S.carrera)); const porSeg = (W.mandados - m0) / ((W.t - ini) / 1000); assert.ok(porSeg < 16, `${porSeg.toFixed(1)} mensajes por segundo`);
    const r = js.map(j => j.S.res().orden); assert.deepEqual(r[1], r[0]); assert.deepEqual(r[2], r[0]); assert.equal(r[0].length, MAX); assert.deepEqual(r[0].map(q => q.p), PUNTOS.map((p, i) => r[0][i].t ? p : 1));
    const puesto = j => r[0].findIndex(q => q.id === j.S.id); assert.ok(puesto(a) < puesto(c)); for (const j of js) assert.ok(Math.abs(r[0][puesto(j)].t - j.S.ultima.llegue) < .002);
    const bot = js.map(j => j.S.ultima.bots.map(x => x.llega)); assert.deepEqual(bot[1], bot[0], 'la máquina corre igual en todos');
  }
  for (const j of js) assert.ok(j.suma / j.n < 45, `${j.nm}: ${(j.suma / j.n).toFixed(1)} de error medio`);
  if (process.env.VER) for (const j of js) console.log(j.nm, (j.suma / j.n).toFixed(1), j.error.toFixed(0));
  assert.ok(a.S.final() && a.S.sigue() === 0); const tot = copaDe(a.S.res().orden); assert.equal(tot[0].tot, Math.max(...tot.map(q => q.tot))); assert.ok(a.S.empieza(), 'otra copa'); assert.equal(a.S.h.car.num, 1);
});
test('si quien manda se va, los demás se enteran; si se va otro, la carrera acaba sin esperarle', () => {
  const W = mundo(), a = jugador(W, 'Ana', { anfitrion: true }), b = jugador(W, 'Bea'), c = jugador(W, 'Cai', { quieto: true }); let js = [a, b, c];
  corre(W, js, () => js.every(j => j.S.lista().length === 3)); a.S.empieza(); corre(W, js, () => c.S.carrera?.reloj() > 3); c.S.sale(); js = [a, b]; corre(W, js, () => !!b.S.res()); assert.ok(!b.S.res().orden.some(q => q.id === c.S.id));
  a.S.sale(); corre(W, [b], () => b.sucesos.includes('fuera')); assert.ok(b.S.muerta());
  const V = mundo(), d = jugador(V, 'Dani', { anfitrion: true }), e = jugador(V, 'Eva'); corre(V, [d, e], () => e.S.dentro()); V.canales[0].vivo = null; corre(V, [e], () => e.S.muerta()); // se apagó sin avisar
});
test('quien se queda parado no bloquea la sala, y la quinta persona no cabe', () => {
  const W = mundo(), js = ['Ana', 'Bea', 'Cai', 'Dan', 'Eva'].map((n, i) => jugador(W, n, { anfitrion: !i, quieto: i === 1 })); corre(W, js, () => js.slice(0, 5).every(j => j.S.lista().length === MAX)); assert.ok(js.filter(j => j.S.llena()).length === 1);
  js[0].S.empieza(); corre(W, js, () => !!js[0].S.res()); const q = js[0].S.res().orden.at(-1); if (js[1].S.dentro()) { assert.equal(q.id, js[1].S.id); assert.equal(q.t, 0); assert.equal(q.p, 1); }
});
test('sala pública: la primera carrera sale sola cuando hay dos, y dos salas vacías no se cruzan', () => {
  const W = mundo(), a = jugador(W, 'Ana', { anfitrion: true, publica: true }); for (let i = 0; i < 200; i++) { W.pasa(100); a.S.tic(); } assert.ok(!a.S.carrera && !a.S.quedan()); const b = jugador(W, 'Bea'); corre(W, [a, b], () => b.S.quedan() > 0); corre(W, [a, b], () => b.S.carrera); assert.equal(a.S.carrera.bots.length, 2);
  const s = (c, n = 1, f = 'sala') => ({ c, n, f }); assert.ok(meMudo(s('111111'), '222222', true)); assert.ok(!meMudo(s('222222'), '111111', true)); assert.ok(meMudo(s('999999', 2), '111111', true)); assert.ok(!meMudo(s('999999', 2), '111111', false)); assert.ok(!meMudo(s('111111', 4), '222222', true));
});
test('una moto viaja entera en un mensaje, también cayéndose', () => {
  let caidas = 0; const s = newMoto(3), yo = { s, ritmo: .9, malo: false, pinta: 1 }, r = newMoto(3);
  for (let t = 0, i = 0; t < 40; t += 1 / 60, i++) { yo.malo = s.air && s.sec.i === 1; const I = mandos(yo, s.x); stepMoto(s, I, 1 / 60); s.hits = 0; if (i % 7) continue; const a = JSON.parse(JSON.stringify(empaca(s, I, t))), d = desempaca(r, a); assert.ok(d && a.length < 40); assert.equal(d.I.gas, !!I.gas);
    assert.ok(Math.abs(r.x - s.x) < .1 && r.air === s.air && !!r.crash === !!s.crash); if (s.air) assert.ok(Math.abs(r.y - s.y) < .1); if (s.crash) { caidas++; assert.equal(r.crash.tipo, s.crash.tipo); } }
  assert.ok(caidas);
});
test('lo que llega de fuera roto o con mala idea no rompe nada', () => {
  for (const x of [null, 3, 'x', [], {}, { rol: 'h' }, { rol: 'h', car: 4, res: { orden: 'x' }, lista: ['__proto__', 7] }, { nm: '<img src=x>', piel: { color: '__proto__', casco: 'constructor', dorsal: '<b>' } }]) { const e = limpiaEstado(x); if (!e) continue; assert.doesNotMatch(e.nm, /[<>]/); assert.equal(e.piel.color, 'rojo'); assert.equal(e.piel.dorsal, '7'); if (e.lista) assert.deepEqual(e.lista, []); }
  assert.deepEqual(limpiaPiel(undefined), { color: 'rojo', casco: 'carrera', modelo: 'cross', rueda: 'nor', estela: 'fuego', atras: 'nada', frente: 'nada', llanta: 'radios', dorsal: '7' });
  const r = nuevoRemoto('jaaaaaaaa', limpiaEstado({ nm: 'Bea' }), 2), ev = []; for (const a of [null, [], [1], Array(20).fill(NaN), Array(20).fill('x'), Array(50).fill(1), Array(20).fill(1e300)]) { recibe(r, a, 1, ev); for (const k of ['x', 'y', 'v', 'pitch']) assert.ok(Number.isFinite(r.s[k]), k); }
  const W = mundo(), a = jugador(W, 'Ana', { anfitrion: true }); W.pasa(1); for (const m of [null, {}, { id: '__proto__', p: {} }, { id: 'jotro1234', p: { rol: 'h', lista: [] } }]) for (const t of ['st', 'm', 'bye', 'hi', 'raro']) W.canales[0].al(t, m); assert.deepEqual(a.S.lista(), [a.S.id]);
});
test('reparto de puntos: gana el tiempo, luego lo recorrido, y en la copa los empates los rompe la última', () => {
  const o = reparte([{ id: 'a', t: 0, pc: 80 }, { id: 'b', t: 31.2, pc: 100 }, { id: 'c', t: 30.9, pc: 100 }, { id: 'd', t: 0, pc: 20 }], { b: 10 }); assert.deepEqual(o.map(q => q.id), ['c', 'b', 'a', 'd']); assert.deepEqual(o.map(q => q.p), [10, 6, 1, 1]); assert.equal(o[1].tot, 16); assert.deepEqual(copaDe([{ id: 'x', tot: 16, p: 6 }, { id: 'y', tot: 16, p: 10 }]).map(q => q.id), ['y', 'x']);
  for (let d = 0; d < 3; d++) for (let k = 1; k < 20; k++) { const p = pistas(d, semillero(k * 91)); assert.equal(new Set(p.map(n => mundoDe(n).id)).size, CARRERAS); }
});
test('liga: se sube con buenos puestos, no se baja de liga y los rivales de arriba corren más', () => {
  const g = lee({}); assert.equal(textoLiga(0), 'Liga de Bronce · 0 de 10'); assert.equal(apuntaLiga(g, 4).mas, 0); let x; for (let i = 0; i < 4; i++) x = apuntaLiga(g, 1); assert.equal(x.sube.n, 'Plata'); assert.equal(saldo(g), PREMIO_SUBIR); for (let i = 0; i < 9; i++) apuntaLiga(g, 4); assert.equal(g.liga, 10); assert.equal(ligaDe(9999), LIGAS.length - 1);
  assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g); const m = liga => ({ p: {}, moto: { liga } }); assert.equal(fusion(m(10), m(13), m(12)).moto.liga, 15);
  const tiempo = liga => { let T = 0; for (let k = 1; k < 6; k++) { const rs = nuevosRivales(3, { liga, azar: semillero(k * 71) }); for (const r of rs) { let t = 0; while (!r.s.meta && t < 200) { t += 1 / 60; stepMoto(r.s, mandos(r, r.s.x), 1 / 60); } T += t; } } return T; }; assert.ok(tiempo(4) < tiempo(0) * .96);
});
test('rebufo: solo de cerca y por detrás, da algo de punta, y se sabe por cuánto se ha ganado', () => {
  const s = { ...newMoto(1), v: 500, x: 1000 }, en = (d, o = {}) => rebufo(s, [{ s: { x: 1000 + d, ...o } }]); assert.ok(en(150)); for (const d of [-150, 20, 500]) assert.ok(!en(d)); assert.ok(!en(150, { crash: {} }));
  const v = reb => { const q = newMoto(1); q.turbo = 0; let m = 0; for (let t = 0; t < 4; t += 1 / 60) { q.x = 300; stepMoto(q, { gas: true, rebufo: reb }, 1 / 60); q.rel = 0; m = q.v; } return { m, t: q.turbo }; }; assert.ok(v(true).m > v(false).m + 20 && v(true).m < 625 && v(true).t > 5);
  assert.equal(ventaja({ ganada: true, t: 30 }, [{ llega: 31 }, { llega: 29.5 }]), -.5); assert.equal(ventaja({ ganada: true, t: 30 }, [{ llega: 0 }]), null);
});
test('en línea hace falta el permiso de la familia, sin él no se abre ningún canal, y la web deja conectar', () => {
  const s = lee_('js/moto-sala.js'); assert.match(s, /permiso === 'no'/); assert.match(s, /permiso === 'todas' \?/); assert.match(lee_('index.html'), /connect-src[^;]*wss:\/\/ilzyfcnqlfgqkhywfegb\.supabase\.co/); assert.match(lee_('privacidad.html'), /motos/i); assert.match(lee_('js/familia.js'), /motos/i);
});
