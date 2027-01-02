// v4.86.0: cascos propios que se ganan y se pierden, motos que se notan, empujones y jugadas, y el tronco balancín
import test from 'node:test';
import assert from 'node:assert/strict';
import { newMoto, stepMoto, tramo, saltosDe, rideY, pivote, libre, echado, juntos, punta, MEJORADO, HB, ZONAS, ESPERA, VUELVE, MAX_CAIDAS } from '../js/moto.js';
import { nuevosRivales, correnRivales, mandos } from '../js/moto-rivales.js';
import { creaPelea, seguro, cabeCharco, limpiaJugada } from '../js/moto-trampas.js';
import * as C from '../js/moto-cascos.js';
import { lee, saldo, aspecto, compra, montada, pon } from '../js/moto-prendas.js';
import { creaSala, limpiaPiel, limpiaEstado, semillero } from '../js/moto-linea.js';
import { fusion } from '../js/fusion.js';

const DIS = { f: 'rojo', g: 'negro', d: 'estrella', a: 'alas', t: 'LEO' }, otro = { f: 'azul', g: 'blanco', d: 'rayo', a: '', t: '' };
test('casco propio: cuesta lo que lleva, se queda puesto, se guarda y viaja entre aparatos', () => {
  assert.equal(C.precioDis(C.limpiaDis({})), C.BASE); assert.equal(C.precioDis(DIS), C.BASE + 30 + 100 + C.POR_TEXTO);
  const g = lee({ gan: 300 }); assert.equal(C.creaCasco(g, DIS, 100), ''); const id = C.creaCasco(g, DIS, saldo(g)); assert.ok(id); assert.equal(saldo(g), 300 - C.precioDis(DIS)); assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g); assert.deepEqual(aspecto(g.puesto).dis, DIS);
  // perdido: ya no es suyo ni lo lleva, las monedas no vuelven, y el otro lo tiene en su vitrina
  const h = lee({}); C.gana(h, g.cascos[id], 'Leo'); assert.ok(C.pierde(g, id, 'Mia')); assert.ok(!C.pierde(g, id, 'Mia')); assert.equal(g.puesto.casco, 'carrera'); assert.equal(C.vitrina(g).length, 0); assert.equal(C.perdidos(g)[0].fue, 'Mia'); assert.equal(C.ponte(g, id), false); assert.equal(saldo(g), 300 - C.precioDis(DIS)); assert.equal(C.vitrina(h)[0].de, 'Leo');
  // con dos aparatos: se suma lo gastado, y un casco perdido en uno está perdido en los dos
  const b = { p: {}, moto: lee({ gan: 900 }) }, x = structuredClone(b), y = structuredClone(b); C.creaCasco(x.moto, DIS, 900); C.creaCasco(y.moto, otro, 900); const m = lee(fusion(b, x, y).moto); assert.equal(C.vitrina(m).length, 2); assert.equal(saldo(m), 900 - C.precioDis(DIS) - C.precioDis(otro));
  const q = Object.keys(x.moto.cascos)[0], z = structuredClone(x); C.pierde(z.moto, q, 'Mia'); x.moto.cascos[q].h++; assert.ok(fusion(b, x, z).moto.cascos[q].fue);
  const t = lee({ gan: 500 }); C.creaCasco(t, otro, 500); assert.ok(pon(t, 'casco', 'carrera')); assert.equal(lee(JSON.parse(JSON.stringify(t))).puesto.casco, 'carrera');
});
test('el texto del casco: corto, sin insultos ni código, y en las salas abiertas no lo ve nadie', () => {
  assert.equal(C.limpiaTexto('  campeón '), 'CAMPEÓN'); assert.equal(C.limpiaTexto('<b>hola</b>').includes('<'), false); assert.ok(C.limpiaTexto('abcdefghijkl').length <= C.LETRAS);
  for (const t of ['puta', 'P U T A', 'm1erda', 'tont0', 'IDIOTA']) assert.equal(C.limpiaTexto(t), '', t); for (const t of ['LEO', 'RAYO 7', 'MARTINA', 'CABRA', '¡VAMOS!', 'PAPÁ']) assert.equal(C.limpiaTexto(t), t, t);
  const p = { casco: 'propio', dis: DIS }; assert.equal(limpiaPiel(p).dis.t, 'LEO'); assert.equal(limpiaPiel(p, false).dis.t, '');
  assert.deepEqual(C.limpiaDis({ f: '__proto__', d: 'constructor', a: 7, t: {} }), { f: 'rojo', g: 'rojo', d: '', a: '', t: '' }); assert.deepEqual(C.leeCascos({ __proto__: 1, cabcdef: null, 'x y': {}, cabcde1: { f: 'azul', de: '<i>' } }).cabcde1.de, 'i');
});
// ───── La moto ─────
const llega = (mej, v, I = {}, t0 = 0) => { const s = newMoto(1, mej); s.x = 300; s.y = rideY(300); s.v = t0; let t = 0; while (t < 8 && (v > t0 ? s.v < v : s.v > v)) { stepMoto(s, { gas: v > t0, fwd: v > t0, ...I }, 1 / 60); s.x = 300; s.rel = 0; t += 1 / 60; } return t; };
test('las motos se notan: el motor corre más y frena peor; las ruedas cambian el carácter sin ganar siempre', () => {
  assert.ok(punta({ motor: 3 }) > punta({})); assert.ok(llega({ motor: 3 }, 450) < llega({}, 450)); assert.ok(llega({ motor: 3 }, 200, {}, 500) > llega({}, 200, {}, 500) * 1.3, 'soltando gas'); assert.ok(llega({ motor: 3 }, 200, { lean: true }, 500) > llega({}, 200, { lean: true }, 500) * 1.2, 'frenando'); assert.ok(llega({}, 200, { lean: true }, 500) < llega({}, 200, {}, 500) * .7, 'ATRÁS sin gas frena');
  assert.ok(llega({ tam: 'peq' }, 400) < llega({}, 400) && llega({}, 400) < llega({ tam: 'gra' }, 400)); assert.ok(punta({ tam: 'gra' }) > punta({}) && punta({}) > punta({ tam: 'peq' }));
  const corre = (n, mej) => { const s = newMoto(n, mej), r = { s, ritmo: 1, malo: false, pinta: -1 }; for (let t = 0; t < 200 && !s.over; t += 1 / 60) stepMoto(s, mandos(r, s.x), 1 / 60); assert.ok(s.ganada && !s.hits, `pantalla ${n} con ${JSON.stringify(mej)}: ${s.hits}`); return s.t; };
  for (const n of [1, 2, 3, 4, 6, 9, 14, 20]) { const t = ['nor', 'peq', 'gra'].map(tam => corre(n, { tam })); assert.ok(Math.max(...t) < Math.min(...t) * 1.07, `pantalla ${n}: ${t.map(x => x.toFixed(1))}`); corre(n, { motor: 3, turbo: 3, ruedas: 3, muelles: 3, iman: 3, tam: 'gra' }); corre(n, { motor: 3, muelles: 3, tam: 'peq' }); }
  const g = lee({ gan: 90 }); assert.ok(compra(g, 'rueda', 'gra')); assert.equal(montada(g).tam, 'gra'); assert.equal(lee(JSON.parse(JSON.stringify(g))).puesto.rueda, 'gra'); assert.ok(!('tam' in MEJORADO));
});
// ───── El tronco ─────
const conTronco = n => { newMoto(n); for (let i = 1; i < saltosDe(n); i++) { const k = tramo(i); if (k.zona?.tipo === 'balancin') return k; } };
const en = (s, x, v) => { s.x = x; s.v = v; s.y = rideY(x); return s; };
test('el tronco vuelca con la primera moto y la siguiente espera a que vuelva; quien va pegado pasa también', () => {
  for (let n = 2; n <= 30; n++) assert.ok(conTronco(n), `pantalla ${n} sin tronco`); assert.equal(conTronco(1), undefined);
  const k = conTronco(4), p = pivote(k.zona), pasa = d => { const a = en(newMoto(4), p - 230, 350), b = en(newMoto(4), p - 230 - d, 350), ev = []; juntos(a, b); let t = 0, ta = 0; while (b.x < p + 220 && t < 15) { for (const [s, q] of [[a, 'a'], [b, 'b']]) if (s.x < p + 260) for (const e of stepMoto(s, { gas: s.rel < .4, fwd: true }, 1 / 60)) ev.push(q + e); t += 1 / 60; if (!ta && a.x > p + 220) ta = t; } assert.ok(b.x >= p + 220, 'acaba pasando'); assert.ok(!a.crash && !b.crash); return { espera: t - ta, ev }; };
  const lejos = pasa(400), cerca = pasa(90); assert.ok(lejos.ev.includes('avuelca') && lejos.ev.includes('btope')); assert.ok(!cerca.ev.includes('btope')); assert.ok(lejos.espera > cerca.espera + .5); assert.ok(!pasa(1400).ev.includes('btope'), 'de lejos ya ha vuelto');
  const s = newMoto(4); assert.equal(echado(s, k.i, 9), -1); s.vuelco[k.i] = 9; assert.equal(echado(s, k.i, 9.6), 1); assert.ok(!libre(s, k.i, 9 + ESPERA)); assert.ok(libre(s, k.i, 9.01 + ESPERA + VUELVE)); assert.equal(newMoto(4).mira[0][k.i], undefined, 'otra carrera, otro tronco');
  const solo = en(newMoto(4), p - 260, 200); let t = 0; while (solo.x < p + 250 && t < 9) { assert.ok(!stepMoto(solo, { gas: solo.rel < .4, fwd: true }, 1 / 60).includes('tope')); t += 1 / 60; }
});
// ───── La pelea ─────
test('empujones y jugadas: frenan, nunca tiran ni estropean un salto, y el más pesado empuja más', () => {
  const k = (newMoto(3), tramo(1)), x = k.from + 250, mk = mej => en(newMoto(3, mej), x, 400);
  const empuja = (A, B) => { const a = mk(A), b = mk(B), P = creaPelea(a, [{ id: 'b', s: b }]); assert.equal(P.puede(9).q, 'empujon'); assert.ok(P.haz(9)); assert.equal(P.haz(9.5), null, 'hay que esperar'); assert.deepEqual(P.sufre(b, 'b', 9.1), ['empujado']); return 400 - b.v; };
  assert.ok(empuja({ motor: 3, tam: 'gra' }, {}) > empuja({}, {}) && empuja({}, {}) > empuja({}, { motor: 3, tam: 'gra' }));
  const a = mk(), b = en(mk(), x + 600, 400), P = creaPelea(a, [{ id: 'b', s: b }]); assert.equal(P.puede(9), null); a.caja = 'globo'; assert.equal(P.haz(9).a, 'b'); assert.equal(a.caja, ''); assert.deepEqual(P.sufre(b, 'b', 9.1), []); assert.deepEqual(P.sufre(b, 'b', 9.6), ['mojado']); assert.ok(b.v < 260 && !b.crash);
  // cerca de la rampa no llega el golpe hasta que pueda recuperarse
  const c = en(newMoto(3), k.r - 200, 400); assert.ok(!seguro(c)); P.aplica({ q: 'empujon', a: 'b', de: 'yo', peso: 1 }, 20); b.escudo = 0; b.x = k.r - 200; assert.deepEqual(P.sufre(b, 'b', 20.1), []); assert.equal(b.golpes.length, 1); P.sufre(b, 'b', 30); assert.equal(b.golpes.length, 0);
  // charco: se pasa con la rueda levantada; a quien lo deja no le hace nada
  let u = x + 300; while (!cabeCharco(u)) u += 20;
  assert.ok(u < k.end && !cabeCharco(k.r - 100) && !cabeCharco(k.lip)); P.aplica({ q: 'charco', x: u, de: 'b' }, 40); const pisa = (s, id, rel) => { en(s, u - HB + 5, 400); s.rel = rel; s.escudo = 0; return P.sufre(s, id, 41); }; assert.deepEqual(pisa(mk(), 'b', 0), []); assert.deepEqual(pisa(mk(), 'c', .3), ['trampa-bien']); const m = mk(); assert.deepEqual(pisa(m, 'd', 0), ['trampa-mal']); assert.equal(m.v, 200);
  for (const q of [null, 4, {}, { q: '__proto__' }, { q: 'globo' }, { q: 'charco', x: NaN }, { q: 'charco', x: -5 }]) assert.equal(limpiaJugada(q, 'j1'), null); assert.ok(limpiaJugada({ q: 'empujon', a: 'b', peso: 99 }, 'j1').peso < 1.4);
});
test('contra la máquina, con empujones, charcos y troncos, todas las pantallas se pueden acabar sin más caídas', () => {
  let jugadas = 0, cajas = 0; for (const n of [2, 3, 4, 6, 7, 9, 12]) { const s = newMoto(n), azar = semillero(n * 77), rs = nuevosRivales(n, { azar }), yo = { s, ritmo: .9, malo: false, pinta: -1 }; juntos(s, ...rs.map(r => r.s)); const P = creaPelea(s, rs, { azar, maquina: true });
    for (let t = 0; t < 200 && !s.over; t += 1 / 60) { for (const e of stepMoto(s, mandos(yo, s.x), 1 / 60)) if (e.startsWith('caja')) cajas++; correnRivales(rs, s.x, 1 / 60, t); for (const q of P.pasa(t, 1 / 60)) if (q.r) jugadas++; if (P.haz(t)) jugadas++; }
    assert.ok(s.ganada && !s.hits, `pantalla ${n}: ${s.hits} caídas`); assert.ok(rs.filter(r => r.llega || r.s.x > s.metaX * .6).length >= 2); } assert.ok(cajas > 3 && jugadas > 8, `${cajas} cajas y ${jugadas} jugadas`);
});
// ───── En línea: la copa de cascos ─────
function mundo() { const W = { t: 0, cola: [], can: [] }; W.canal = (al, est) => { const c = { al, vivo: true }; W.can.push(c); W.cola.push({ t: 0, f: () => est('ok') }); return { listo: Promise.resolve(), cierra() { c.vivo = false; }, manda(tipo, m) { const x = JSON.stringify(m); for (const o of W.can) if (o !== c && c.vivo !== null) W.cola.push({ t: W.t + 70, f: () => o.vivo && o.al(tipo, JSON.parse(x)) }); } }; };
  W.pasa = ms => { W.t += ms; const l = W.cola.filter(q => q.t <= W.t); W.cola = W.cola.filter(q => q.t > W.t); l.forEach(q => q.f()); }; return W; }
function jugador(W, nm, ritmo, o = {}) { const J = { nm, ev: [], golpes: [] }; J.S = creaSala({ canal: W.canal, codigo: '123456', yo: { nm, piel: { casco: 'propio', dis: DIS, mej: { motor: 3 }, rueda: 'gra' } }, ahora: () => W.t, azar: semillero(nm.charCodeAt(0) * 991), reloj: false, ...o, alCambiar: q => { J.ev.push(q); if (q === 'carrera') { J.s = J.S.carrera.conMoto(newMoto(J.S.carrera.n, J.S.miMoto())); J.S.alGolpe = x => J.golpes.push(x.j.q); } } });
  J.paso = dt => { J.S.tic(); const c = J.S.carrera; if (!c) return; const t = c.reloj(); if (t > 0 && !J.s.over) { J.s.t = t; for (const e of stepMoto(J.s, mandos({ s: J.s, ritmo, malo: false, pinta: -1 }, J.s.x), dt)) if (e === 'meta') J.S.llego(c.reloj()); for (const q of c.sufre(dt)) if (!q.r) J.ev.push(q.e); if (c.haz()) J.ev.push('hace'); c.cuenta(J.s, {}); } c.avanza(dt); }; return J; }
const corre = (W, js, hasta) => { for (let i = 0; i < 60 * 900 && !hasta(); i++) { W.pasa(1000 / 60); for (const j of js) j.paso(1 / 60); } assert.ok(hasta(), 'no llegó a pasar'); };
const copa = () => { const W = mundo(), a = jugador(W, 'Ana', .97, { anfitrion: true }), b = jugador(W, 'Bea', .88), c = jugador(W, 'Cai', .8), js = [a, b, c]; corre(W, js, () => js.every(j => j.S.lista().length === 3)); a.S.ponApu(true); a.S.ponMot(true); corre(W, js, () => js.every(j => j.S.apuesta() && j.S.cadaUno())); assert.equal(a.S.empieza(), false, 'faltan cascos'); js.forEach((j, i) => j.S.pon('cid' + i, { ...DIS, t: j.nm })); corre(W, js, () => js.every(j => !j.S.faltan().length)); return { W, a, b, c, js }; };
test('copa de cascos: sin máquina, hay pelea, y al final todos saben quién se lleva qué', () => {
  const { W, a, b, c, js } = copa(); assert.ok(a.S.empieza()); corre(W, js, () => js.every(j => j.S.enJuego())); assert.equal(a.S.carrera.bots.length, 0); assert.equal(a.s.mej.motor, 3); assert.equal(a.s.tam.r, 28); corre(W, js, () => b.S.carrera); assert.equal(b.S.carrera.remotos[0].real.mej.motor, 3);
  b.S.pon('otro', otro); assert.equal(b.S.cid, 'cid1', 'con la copa en marcha no se cambia');
  corre(W, js, () => js.every(j => j.S.final() && j.S.res()?.k === a.S.h.car.k && !j.S.carrera)); const r = js.map(j => j.S.cobra()), g = r.findIndex(x => x.gano); assert.equal(r.filter(x => x.gano).length, 1); assert.deepEqual(r[g].gano.map(x => x.dis.t).sort(), js.filter((_, i) => i !== g).map(j => j.nm.toUpperCase()).sort()); r.forEach((x, i) => { if (i !== g) { assert.equal(x.pierdo, 'cid' + i); assert.equal(x.quien, js[g].nm); } }); for (const j of js) assert.equal(j.S.cobra(), null, 'una sola vez');
  assert.ok(js.some(j => j.ev.includes('hace')) && js.some(j => j.golpes.length), 'hubo jugadas'); a.S.vuelve(); corre(W, js, () => js.every(j => !j.S.h.car && !j.S.apuesta())); assert.ok(a.S.puede() && a.S.empieza()); assert.equal(a.S.carrera.bots.length, 1, 'la siguiente, normal');
});
test('irse a propósito es perder el casco; si se corta la conexión, no; y si se va quien manda, se lo queda el primero', () => {
  for (const queriendo of [true, false]) { const { W, a, b, c, js } = copa(); a.S.empieza(); corre(W, js, () => js.every(j => j.S.carrera?.reloj() > 2)); if (queriendo) c.S.sale(true); else W.can[2].vivo = null; const dos = [a, b]; corre(W, dos, () => dos.every(j => j.S.final() && j.S.res()?.k === a.S.h.car.k && !j.S.carrera)); const r = dos.map(j => j.S.cobra()).find(x => x.gano); assert.equal(r.gano.length, queriendo ? 2 : 1); }
  const { W, a, b, c, js } = copa(); a.S.empieza(); corre(W, js, () => js.every(j => j.S.res())); a.S.sale(true); corre(W, [b, c], () => b.S.muerta() && c.S.muerta()); assert.equal([b, c].filter(j => j.S.herencia).length, 1); assert.equal([b, c].find(j => j.S.herencia).S.herencia.dis.t, 'ANA');
  const q = copa(); q.a.S.empieza(); corre(q.W, q.js, () => q.js.every(j => j.S.carrera?.reloj() > 1)); q.a.S.sale(); corre(q.W, [q.b, q.c], () => q.b.S.muerta() && q.c.S.muerta()); assert.ok(!q.b.S.herencia && !q.c.S.herencia);
});
test('v4.86.1: si los demás se van, quien queda gana al momento y salir después no le quita nada; ningún casco desaparece', () => {
  const dos = () => { const W = mundo(), a = jugador(W, 'Ana', .97, { anfitrion: true }), b = jugador(W, 'Bea', .88), js = [a, b]; corre(W, js, () => js.every(j => j.S.lista().length === 2)); a.S.ponApu(true); corre(W, js, () => js.every(j => j.S.apuesta())); js.forEach((j, i) => j.S.pon('cid' + i, { ...DIS, t: j.nm })); corre(W, js, () => js.every(j => !j.S.faltan().length)); a.S.empieza(); return { W, a, b, js }; };
  for (const cuando of ['corriendo', 'puntos']) { const { W, a, b, js } = dos(); corre(W, js, () => cuando === 'puntos' ? js.every(j => j.S.res()) : js.every(j => j.S.carrera?.reloj() > 2)); assert.ok(b.S.enJuego()); b.S.sale(true); corre(W, [a], () => a.ev.includes('solo')); assert.ok(!a.S.enJuego() && !a.S.carrera); const r = a.S.cobra(); assert.deepEqual(r.gano.map(x => x.dis.t), ['BEA']); a.S.vuelve(); assert.ok(a.S.empieza(), 'puede seguir'); }
  { const { W, a, b, js } = dos(); corre(W, js, () => js.every(j => j.S.res())); a.S.sale(true); corre(W, [b], () => b.S.muerta()); assert.equal(b.S.herencia.dis.t, 'ANA'); }
  { const { W, a, b, js } = dos(); corre(W, js, () => js.every(j => j.S.res())); W.can[1].vivo = null; W.t += 6000; assert.ok(!a.S.enJuego(), 'sin nadie al otro lado, irse no quita el casco'); corre(W, [a], () => a.ev.includes('solo')); assert.deepEqual(a.S.cobra().gano, []); }
  { const { W, b, js } = dos(); corre(W, js, () => js.every(j => j.S.res())); W.can[0].vivo = null; W.t += 6000; assert.ok(!b.S.enJuego()); }
  const g = lee({ cascos: { cabcdef1: { ...DIS, h: 1, fue: 'la copa' }, cabcdef2: { ...DIS, h: 2, fue: 'Mia' } } }); assert.deepEqual(C.vitrina(g).map(c => c.id), ['cabcdef1']); assert.equal(C.perdidos(g).length, 1);
});
test('en una sala abierta no hay apuestas ni textos, y lo que llega roto no cuela', () => {
  const W = mundo(), a = jugador(W, 'Ana', .9, { anfitrion: true, publica: true }), b = jugador(W, 'Bea', .9); corre(W, [a, b], () => a.S.lista().length === 2 && b.S.lista().length === 2); a.S.ponApu(true); a.S.ponMot(true); assert.ok(!a.S.apuesta() && !a.S.cadaUno()); for (const [x, y] of [[a, b], [b, a]]) assert.equal(x.S.piel(y.S.id).dis.t, '');
  const e = limpiaEstado({ rol: 'h', pub: true, apu: true, bote: { k: 1, l: [] } }); assert.ok(!e.apu && !e.bote); const f = limpiaEstado({ rol: 'h', bote: { k: 'x', gana: '<b>', l: [{ id: 'mal!' }, { id: 'jabcdefg1', nm: '<i>', dis: 7 }, null] } }); assert.equal(f.bote.l.length, 1); assert.equal(f.bote.gana, ''); assert.ok(ZONAS.balancin && MAX_CAIDAS);
});
