import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('friends-stars/index.html', 'utf8'), sw = fs.readFileSync('friends-stars/sw.js', 'utf8');
const box = { window: {} }; vm.runInNewContext(fs.readFileSync('friends-stars/characters.js', 'utf8'), box);
const CH = box.window.FS_CHARS;

test('las cápsulas traen un personaje nuevo y no fabrican monedas', () => {
  const s = { coins: 5000, chars: ['bolita'], capsules: 0 };
  for (let n = 2; n <= CH.LIST.length; n++) {
    const antes = s.coins, r = CH.openCapsule(s);
    assert.equal(r.dup, false); assert.equal(s.chars.length, n); assert.equal(s.coins, antes - CH.CAPSULE.price);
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
  const f = (sc, timeLeft = 60, GM = 'batalla') => vm.runInNewContext(`${src};rivalF()`, { score: sc, timeLeft, GM, matchDur: 120, playerState: { cfg: { n: 3 } }, clamp: (v, a, b) => Math.max(a, Math.min(b, v)) });
  assert.ok(f([5, 0]) > f([0, 0]) && f([0, 0]) > f([0, 5])); assert.ok(f([0, 0], 10) > f([0, 0], 110));
  assert.ok(f([1, 0], 60, 'futbol') > f([0, 1], 60, 'futbol')); assert.ok(f([99, 0]) <= 8 && f([0, 99]) >= -3);
});

test('se vuelve pronto a la partida y los empates van a oro', () => {
  assert.match(html, /e\.respawn=BAL\.espera/); assert.ok(+html.match(/BAL=\{espera:([\d.]+)/)[1] <= 4);
  assert.match(html, /GM!=='gemas'&&!GOLD&&score\[0\]===score\[1\]\)\{timeLeft=45;FX\('gold'\)/);
});

test('cada personaje tiene su ataque y ninguno se compra', () => {
  const armas = html.match(/const WEAPKEYS=\[(.*?)\]/)[1];
  for (const c of CH.LIST) { assert.ok(armas.includes(`'${CH.atkOf(c)}'`), c.id); assert.ok(CH.fuerzaOf(c) > .3 && CH.fuerzaOf(c) < 2.5, c.id); }
  assert.ok(new Set(CH.LIST.filter(c => c.rar === 'comun').map(CH.atkOf)).size === 7); // los siete primeros, todos distintos
  assert.doesNotMatch(html.match(/const SHOPW=.*?\n/)[0], /cohete|laser|rayo/);
});

test('las armas compradas y los planos se cambian por monedas una sola vez', () => {
  const src = html.match(/const ARMAS_ANTES=.*?\nconst canjeDe=.*?\n/s)[0], canje = o => vm.runInNewContext(`${src};canjeDe(o)`, { o });
  assert.equal(canje({ wp: ['burbuja', 'granada', 'bomba', 'rayo', 'laser', 'laser'], planos: 1 }), 350 + 4000 + 500);
  assert.equal(canje({ wp: ['granada', 'bomba'] }), 0); assert.equal(canje({}), 0);
});
