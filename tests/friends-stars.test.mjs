import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('friends-stars/index.html', 'utf8'), sw = fs.readFileSync('friends-stars/sw.js', 'utf8');
const box = { window: {} }; vm.runInNewContext(fs.readFileSync('friends-stars/characters.js', 'utf8'), box);
const CH = box.window.FS_CHARS;

test('las cápsulas traen un personaje nuevo y no fabrican monedas', () => {
  const s = { coins: 20000, chars: ['bolita'], capsules: 0 };
  for (let n = 2; n <= CH.LIST.length; n++) {
    const antes = s.coins, precio = CH.precioDe(CH.nextOf(s)[0]), r = CH.openCapsule(s);
    assert.equal(r.dup, false); assert.equal(s.chars.length, n); assert.equal(s.coins, antes - precio);
  }
  const antes = s.coins;
  assert.equal(CH.openCapsule(s), null); assert.equal(s.coins, antes); assert.ok(CH.allOwned(s));
});

test('el botón de salir se esconde en la partida y no tapa la pausa', () => {
  assert.match(html, /body:not\(:is\(\[data-scr=menu\],\[data-scr=lobby\],\[data-scr=pause\],\[data-scr=end\]\)\) #lp-back\{display:none\}/);
  assert.match(html, /<a href="\.\.\/" id="lp-back">/);
});

test('todo lo que carga Friends Stars existe y está en la copia sin conexión', () => {
  for (const [, f] of sw.match(/FILES=\[(.*?)\]/)[1].matchAll(/'([^']+)'/g)) assert.ok(fs.existsSync('friends-stars/' + f.split('?')[0]), f);
  for (const [, f] of html.match(/const ASSETS=\{images:\[(.*?)\]/)[1].matchAll(/'([^']+)'/g)) assert.ok(sw.includes(`'./${f}'`), f);
  assert.equal(html.match(/characters\.js\?v=\d+/)[0], sw.match(/characters\.js\?v=\d+/)[0]);
});

test('los objetos especiales viajan por la red y los premios no salen al azar', () => {
  assert.match(html, /NETITEMS=\[\.\.\.ITEMS,\.\.\.ITKEYS\]/); assert.doesNotMatch(html, /ITEMS\.indexOf\(it\.kind\)(?<!NETITEMS\.indexOf\(it\.kind\))/);
  const premios = html.slice(html.indexOf('const GIFT_WEEK'), html.indexOf('async function openGift')) + html.slice(html.indexOf('function grantPendingCap'), html.indexOf('function nextAch'));
  assert.ok(premios.length > 500); assert.doesNotMatch(premios, /Math\.random/);
});

test('«¡JUGAR!» entra directo y la primera vez abre la práctica', () => {
  assert.match(html, /const jugar=\(\)=>\{uiSound\('tap'\);startGame\(false,!playerState\.tut\);\}/); assert.match(html, /\$\('play'\)\.onclick=jugar/);
  assert.match(html, /playerState\.tut=o\.tut\|\|playerState\.games>0\?1:0/); // quien ya jugaba no la repite
});

test('cada paso de la práctica tiene su voz grabada y guardada sin conexión', () => {
  const pasos = [...html.match(/const TUTS=(\[\[.*?\]\])/)[1].matchAll(/\['(\w+)',/g)].map(m => m[1]);
  assert.equal(pasos.length, 5);
  for (const k of pasos) { assert.ok(fs.statSync(`friends-stars/voz/${k}.mp3`).size > 5000, k); assert.ok(sw.includes(`'./voz/${k}.mp3'`), k); }
});

test('los rivales aprietan si vas ganando y aflojan si vas perdiendo', () => {
  const src = html.match(/const BAL=\{.*?\};/)[0] + html.match(/function rivalF\(\)\{.*?\n/)[0];
  const f = (sc, timeLeft = 60, GM = 'batalla') => vm.runInNewContext(`${src};rivalF()`, { score: sc, timeLeft, GM, matchDur: 120, playerState: { cfg: { n: 3 } }, upSum: () => 0, clamp: (v, a, b) => Math.max(a, Math.min(b, v)) });
  assert.ok(f([5, 0]) > f([0, 0]) && f([0, 0]) > f([0, 5])); assert.ok(f([0, 0], 10) > f([0, 0], 110));
  assert.ok(f([1, 0], 60, 'futbol') > f([0, 1], 60, 'futbol')); assert.ok(f([99, 0]) <= 8 && f([0, 99]) >= -3);
});

test('se vuelve pronto a la partida y los empates van a oro', () => {
  assert.match(html, /e\.respawn=BAL\.espera/); assert.ok(+html.match(/BAL=\{espera:([\d.]+)/)[1] <= 4);
  assert.match(html, /GM!=='gemas'&&!GOLD&&score\[0\]===score\[1\]\)\{timeLeft=45;FX\('gold'\)/);
});

test('cada personaje tiene su ataque y ninguno se compra', () => {
  const armas = html.match(/const WEAPKEYS=\[(.*?)\]/)[1];
  for (const c of CH.LIST) { assert.ok(armas.includes(`'${CH.atkOf(c)}'`), c.id); assert.ok(CH.fuerzaOf(c) > .2 && CH.fuerzaOf(c) < (CH.atkOf(c) === 'atrapa' ? 5 : 2.5), c.id); }
  assert.ok(new Set(CH.LIST.slice(0, 7).map(CH.atkOf)).size === 7); // los siete primeros, todos distintos
  assert.doesNotMatch(html.match(/const SHOPW=.*?\n/)[0], /cohete|laser|rayo/);
});

test('las armas compradas y los planos se cambian por monedas una sola vez', () => {
  const src = html.match(/const ARMAS_ANTES=.*?\nconst canjeDe=.*?\n/s)[0], canje = o => vm.runInNewContext(`${src};canjeDe(o)`, { o });
  assert.equal(canje({ wp: ['burbuja', 'granada', 'bomba', 'rayo', 'laser', 'laser'], planos: 1 }), 350 + 4000 + 500);
  assert.equal(canje({ wp: ['granada', 'bomba'] }), 0); assert.equal(canje({}), 0);
});

test('el niño elige a su próximo héroe entre los tres siguientes', () => {
  const s = { coins: 400, chars: ['bolita'], capsules: 0 }, tres = CH.nextOf(s).map(c => c.id);
  assert.equal(tres.length, 3); assert.equal(CH.openCapsule(s, tres[2]).ch.id, tres[2]);
  assert.equal(CH.openCapsule(s, 'capitana_fenix').ch.id, tres[0]); // uno que aún no toca no se puede saltar la cola
  assert.equal(CH.openCapsule(s, tres[1]), null); assert.equal(s.coins, 100);
});

test('el taller nuevo tiene 30 mejoras, nadie pierde fuerza y se devuelve lo pagado de más', () => {
  const src = html.match(/const UPKEYS=.*?\nfunction tallerDe\(u\)\{.*?\n  return o;\}/s)[0] + ';' + html.match(/const UPG=\{.*?\}\};/s)[0];
  const t = u => vm.runInNewContext(`${src}tallerDe(u)`, { u }), v = (k, L) => vm.runInNewContext(`${src}UPG[k].v(L)`, { k, L });
  const viejo = { dmg: L => 1 + .03 * (L - 1), rate: L => 1 - .015 * (L - 1), spd: L => 1 + .025 * (L - 1), cap: L => 15 + 5 * (L - 1), reg: L => 5 + (L - 1), inv: L => .025 * (L - 1) };
  for (const k in viejo) for (let L = 1; L <= (['dmg', 'rate', 'spd'].includes(k) ? 25 : 20); L++) {
    const N = t({ [k]: L }).up[k], s = k === 'rate' ? -1 : 1;
    assert.ok(N >= 1 && N <= 6); assert.ok(s * v(k, N) >= s * viejo[k](L) - 1e-9, `${k} ${L}`);
  }
  assert.equal(t({}).n, 0); assert.equal(t({}).antes, false); assert.ok(t({ dmg: 25 }).n > 10000);
  assert.match(html, /if\(o\.upv===2\)/); // se convierte una sola vez
});

test('las misiones del día salen sin azar, todas se pueden cumplir y se cobran una vez', () => {
  const src = html.slice(html.indexOf('const MISPREMIO='), html.indexOf('function refreshMis'));
  assert.doesNotMatch(src, /Math\.random/);
  for (let d = 0; d < 12; d++) {
    const cobros = [], st = { chars: ['bolita', 'robot'], sel: { ch: 'bolita' }, mis: null }, ay = { a: 9, g: 20, b: 2, d: 5, s: 5, c: 20 };
    const r = vm.runInNewContext(`${src};misFin(0);const uno=misiones();player.ch=uno[1].ch;GM=uno[2].gm||GM;misFin(0);misFin(0);({uno,fin:misiones()})`,
      { playerState: st, player: { ay, kills: 9, ch: 'bolita' }, GM: 'batalla', CH, estNow: () => d * 864e5 + 432e5, persist() {}, earn: n => cobros.push(n), achQ: [] });
    assert.equal(r.uno.length, 3); assert.equal(r.uno[1].ch, 'robot'); assert.ok(r.fin.every(q => q.ok), 'día ' + d); assert.deepEqual(cobros, [80, 80, 80]);
  }
});

test('en línea todos llevan el mismo taller', () => {
  assert.match(html, /upNet=human=>Object\.fromEntries\(UPKEYS\.map\(k=>\[k,human\?3:2\]\)\)/); assert.match(html, /armor:0,human,up:upNet\(human\)\}/);
  assert.doesNotMatch(html.match(/function myState\(extra\)\{.*?\n/)[0], /playerState\.up/); // el nivel de cada uno ni se envía
});

test('el invitado se mueve al momento y solo corrige el error de verdad, no el retraso de la red', () => {
  const src = html.slice(html.indexOf('const PRED='), html.indexOf('function applySnap(sn)')); let ahora = 1000;
  const c = { x: 0, y: 0, tx: 0, ty: 0, air: 0, spin: 0, trapT: 0 }, box = { state: 'play', GM: 'batalla', goalT: 0, T: { CONV: 8 }, tAt: () => 0, convPush() {}, collide() {}, hyp: Math.hypot, clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    performance: { now: () => ahora }, mandoXY: () => [1, 0], moveChar: (o, jx, jy, dt) => { o.x += jx * 200 * dt; o.moving = true; }, Math, Map, c };
  vm.runInNewContext(src + ';this.P=PRED;this.mueve=dt=>predMueve(c,dt);this.foto=(n,ms)=>predFoto(c,n,ms);', box);
  box.P.t.set(1, 1000); const paso = () => { ahora += 20; box.mueve(.02); };
  paso(); assert.ok(c.x > 3.9); // primer fotograma: ya se ha movido
  for (let i = 0; i < 24; i++) paso(); // llega una foto de hace 200 ms: el creador iba por donde yo estaba entonces
  const antes = c.x; c.tx = 200 * .3; box.foto(1, 300); assert.ok(Math.abs(box.P.ex) < 5, 'el retraso no cuenta como error'); assert.equal(c.x, antes);
  c.tx = 200 * .3 - 60; box.foto(1, 300); assert.ok(box.P.ex < -50); for (let i = 0; i < 40; i++) paso(); assert.ok(Math.abs(box.P.ex) < 1); // un choque se corrige poco a poco
  c.tx = -400; box.foto(1, 300); assert.ok(c.x < 0); // y si está muy lejos, de golpe
  box.c.air = 1; assert.equal(box.mueve(.02), false); assert.equal(box.P.on, false); // en un salto manda el creador
});

test('la pantalla queda despejada: botones pequeños y transparentes, y los golpes no llenan de letras', () => {
  const lay = html.match(/function layout\(\)\{[\s\S]*?\n\}/)[0], BTN = {}, joy = {};
  vm.runInNewContext(lay + ';layout()', { W: 844, H: 390, SAFE: { l: 0, r: 0, t: 0, b: 0 }, BTN, joy, clamp: (v, a, b) => Math.max(a, Math.min(b, v)) });
  const toca = +html.match(/TOCA=([\d.]+)/)[1];
  assert.ok(BTN.shoot.r < 50); for (const k of ['shoot', 'sup', 'thr', 'itm', 'sw']) { assert.ok(BTN[k].r * toca * 2 >= 44, k); assert.ok(BTN[k].x + BTN[k].r <= 844 && BTN[k].y + BTN[k].r <= 390 && BTN[k].y - BTN[k].r >= 0, k); }
  for (const a of ['shoot', 'sup', 'thr', 'itm', 'sw']) for (const b of ['shoot', 'sup', 'thr', 'itm', 'sw']) if (a < b) assert.ok(Math.hypot(BTN[a].x - BTN[b].x, BTN[a].y - BTN[b].y) > BTN[a].r + BTN[b].r, a + ' pisa ' + b);
  assert.doesNotMatch(html, /¡KABOOM!|¡PLAF!|¡POF!|¡CATACROC!/);
  assert.match(html, /vi===player\.i\|\|si===player\.i\)\)dmgNum/); // solo los golpes de quien juega sacan número
});


test('cada personaje tiene cuerpo, dibujo y súper, y los ultra y mega legendarios llevan un superpoder único', () => {
  const claves = n => Object.keys(vm.runInNewContext(`(${html.match(new RegExp(`const ${n}=(\\{[\\s\\S]*?\\});`))[1]})`));
  const cuerpos = claves('AVATARS'), supers = claves('SUPERS'), nombres = claves('SUPN'), dibujo = html.slice(html.indexOf('function avBack('), html.indexOf('function avFront('));
  assert.equal(new Set(CH.LIST.map(c => c.id)).size, CH.LIST.length); assert.deepEqual(supers, nombres);
  assert.deepEqual(supers.slice(0, 7), cuerpos.slice(0, 7)); // el orden viaja por la red: lo nuevo, al final
  for (const c of CH.LIST) {
    assert.ok(cuerpos.includes(c.av), c.id); assert.ok(supers.includes(CH.supOf(c)), c.id); assert.ok(CH.RARITY[c.rar], c.id);
    if (c.av !== 'bolita') assert.ok(dibujo.includes(`case '${c.av}':`), c.id);
    assert.equal(CH.esTop(c.rar), !!CH.PASSIVES[c.passive], c.id);
  }
  const altos = CH.LIST.filter(c => c.rar === 'ultra' || c.rar === 'megaleg');
  assert.ok(altos.length >= 6); assert.equal(CH.LIST.filter(c => altos.some(a => CH.supOf(a) === CH.supOf(c))).length, altos.length);
});

test('las rarezas suman 100, van de menos a más y los más raros cuestan más', () => {
  const R = CH.ORDER.map(k => CH.RARITY[k]); assert.equal(CH.ORDER.length, Object.keys(CH.RARITY).length);
  assert.ok(Math.abs(R.reduce((a, r) => a + r.p, 0) - 100) < 1e-9); for (let i = 1; i < R.length; i++) assert.ok(R[i].precio >= R[i - 1].precio && R[i].p < R[i - 1].p);
  for (const k of CH.ORDER) { assert.match(html, new RegExp(`\\.rar\\.${k}\\{`)); assert.match(html, new RegExp(`\\.ctile\\.${k}\\{|comun`)); }
  const s = { coins: 499, chars: CH.LIST.filter(c => c.rar !== 'megaleg').map(c => c.id), capsules: 0 };
  assert.equal(CH.openCapsule(s), null); assert.equal(s.coins, 499); s.coins = 500; assert.equal(CH.openCapsule(s).rar, 'megaleg'); assert.equal(s.coins, 0);
});

test('los superpoderes se ven en los dos móviles y se borran al empezar otra partida', () => {
  assert.equal(html.match(/zonas=\[\];zonasV=\[\];beams=\[\]/g).length, 2);
  for (const k of ['ventisca', 'agujero', 'tiempo', 'renacer']) assert.match(html, new RegExp(`z\\.k==='${k}'\\)\\{[^}]*ctx|z\\.k==='${k}'\\)\\{if`), k);
  assert.match(html, /case 'zona':zonasV\.push/); assert.match(html, /function updateBeams\(dt\)\{supBan\.t-=dt;for\(const z of zonasV\)/);
});

test('los sobres del cofre son gratis, salen en orden y sin azar, y se guardan antes de abrirlos', () => {
  const src = html.slice(html.indexOf('const SOBRES='), html.indexOf('const COFRES='));
  assert.doesNotMatch(src, /Math\.random|pick\(|rnd\(/);
  const st = { coins: 0, trophies: 0, sobres: 0, it: { emp: 0, sob: 0, iman: 0 }, sh: { s: 0, b: 0 }, sel: { it: '', sh: '' } }, rw = {};
  const box = { playerState: st, rw, earn: n => { st.coins += n; }, SPITEMS: {}, SHIELDS: {} };
  const L = vm.runInNewContext(src + ';[darSobres(3,rw),darSobres(7,rw)].flat()', box);
  assert.equal(L.length, 10); assert.equal(L[9].oro, 1); assert.equal(L.filter(p => p.oro).length, 1); // el décimo es el dorado
  assert.equal(st.sobres, 10); assert.equal(st.coins, 105); assert.equal(st.trophies, 8);
  assert.deepEqual({ ...st.it }, { emp: 1, sob: 1, iman: 1 }); assert.equal(st.sh.s, 1); assert.equal(st.sel.it, 'iman'); // el primero queda puesto
  assert.match(html, /rw\.sob=darSobres\(res===0\?3:2,rw\);persist\(\)/);
  assert.match(html, /st\.sobres=Math\.max\(0,o\.sobres\|0\)/);
});

test('el cofre se cierra solo si empieza otra partida o se cambia de pantalla', () => {
  assert.equal(html.match(/dataset\.scr='play';cofreFuera\(\);/g).length, 2); assert.match(html, /function show\(name\)\{cofreFuera\(\);/);
  assert.match(html, /\|\|CF\.on\)return;achBusy=true/); // los avisos de logros esperan
});
