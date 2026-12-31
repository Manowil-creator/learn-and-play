// «Mi tienda» en pantalla: por la mañana se compra y se pone precio, después se atiende, y por la noche se cuenta lo ganado, se ahorra y a veces hay que decidir algo.
// Las reglas están en tienda.js. La partida se guarda al acabar cada día: si se sale a medias, ese día empieza otra vez.
import { load, save, marcarDia, anota, localDay, cursoActual, ganaTiempo } from './progress.js';
import { masTiempo } from './gana.js';
import * as T from './tienda.js';
import { icon } from './art.js';
import { sfx, haptic } from './audio.js';
import { decir as dice, paraVoz } from './speech.js';
import { ponVoz, avisa as aviso, JUSTO, TODO } from './voz.js';
const decir = partes => dice(partes, 'hugo'), avisa = (partes, desde = TODO) => aviso(partes, desde, 'hugo'); // quien habla aquí

const { euros, producto, CLIMA } = T, DIAS_CON_ESTRELLA = 3, PREMIO_MEJORA = 3, PROPINA = 100;
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, nat = v => Number.isInteger(v) && v > 0 ? v : 0;
const NIVELES = [[1, 'Con euros justos', 'Coge las monedas para cobrar'], [2, 'Dando el cambio', 'Te pagan con billetes'], [3, 'Con céntimos', 'Precios de 50 en 50 céntimos y la cuenta la haces tú']];
export const nivelDe = curso => +curso <= 2 ? 1 : +curso <= 4 ? 2 : 3;

// Guarda la partida. Lo que haya ganado en estrellas no se repite: tres días de tienda por día de verdad y cada mejora una vez en la vida (est)
export const partidaDe = p => T.valida(obj(p.tienda).e);
// vendio: si no ha vendido nada, el día no da minutos de juego
export function guardaDia(e, vendio = true) {
  const p = load(), t = obj(p.tienda), hoy = localDay(), n = t.dia === hoy ? nat(t.n) : 0, da = n < DIAS_CON_ESTRELLA ? 1 : 0;
  p.tienda = { ...t, e, dia: hoy, n: n + 1, est: nat(t.est) }; p.stars += da; p.played.dinero = (p.played.dinero || 0) + 1; anota(p, 'dinero'); marcarDia(p); const min = vendio ? ganaTiempo(p, 't:' + n, n < DIAS_CON_ESTRELLA) : 0; save(p); return { da, min };
}
export function guarda(e) {
  const p = load(), t = obj(p.tienda), antes = Math.min(T.MEJORAS.length, nat(t.est)), ahora = Math.max(antes, e.mej.length), da = (ahora - antes) * PREMIO_MEJORA;
  p.tienda = { ...t, e, est: ahora }; p.stars += da; save(p); return da;
}

// ---------- Dibujos ----------
const TINTA = '#1d1440';
// El puesto crece con las mejoras: m, lista de las que tiene
export function puestoSVG(m, clima = 'nublado') {
  const si = id => m.includes(id), local = si('local'), S = `stroke="${TINTA}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const cielo = { calor: '#aee3ff', nublado: '#cfe0ee', lluvia: '#a9bccf', fiesta: '#ffd9ec' }[clima], franja = Array.from({ length: 8 }, (_, i) => `<path d="M${60 + i * 25} 44H${85 + i * 25}V66A12.500 11 0 0 1 ${60 + i * 25} 66Z" fill="${i % 2 ? '#fff' : '#ef476f'}" ${S}/>`).join('');
  return `<svg viewBox="0 0 320 170" class="ti-puesto" role="img" aria-label="${local ? 'Tu tienda' : 'Tu puesto'}" preserveAspectRatio="xMidYMax meet"><rect x="-800" y="-400" width="1920" height="570" fill="${cielo}"/>
    ${clima === 'calor' ? '<circle cx="292" cy="26" r="16" fill="#ffd43b"/>' : clima === 'lluvia' ? `<path d="${Array.from({ length: 22 }, (_, i) => `M${(i * 53) % 320} ${(i * 31) % 120}l-4 12`).join('')}" stroke="#4d7ea8" stroke-width="2.500" stroke-linecap="round"/>` : clima === 'fiesta' ? `<path d="M0 8Q80 34 160 10T320 8" fill="none" stroke="${TINTA}" stroke-width="2"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${10 + i * 29} ${14 + (i % 3) * 3}h14l-7 13z" fill="${['#ffd43b', '#06d6a0', '#4361ee'][i % 3]}"/>`).join('')}` : '<path d="M20 34a12 12 0 0 1 22-8 14 14 0 0 1 24 8zM262 26a10 10 0 0 1 18-6 12 12 0 0 1 20 6z" fill="#fff"/>'}
    <rect x="-800" y="140" width="1920" height="30" fill="#9bd18b"/>
    ${local ? `<rect x="50" y="26" width="220" height="118" rx="4" fill="#ffe8cc" ${S}/><path d="M40 28L62 4H258L280 28Z" fill="#7b2cbf" ${S}/>` : ''}
    ${si('nevera') ? `<rect x="22" y="80" width="34" height="62" rx="5" fill="#d0ebff" ${S}/><path d="M22 102H56M49 88V96M49 108V120" ${S}/>` : ''}
    ${si('horno') ? `<rect x="264" y="92" width="38" height="50" rx="5" fill="#adb5bd" ${S}/><rect x="270" y="108" width="26" height="20" rx="3" fill="#ff922b" ${S}/><path d="M272 100H280M288 100H294" ${S}/>` : ''}
    <path d="M66 50V140M254 50V140" stroke="#8a4f2a" stroke-width="8"/><rect x="56" y="104" width="208" height="38" rx="5" fill="#e8a25c" ${S}/><path d="M56 118H264" stroke="#8a4f2a" stroke-width="2.500"/>${franja}
    ${si('cartel') ? `<rect x="112" y="${local ? 6 : 14}" width="96" height="24" rx="6" fill="#ffd43b" ${S}/><path d="M126 ${local ? 18 : 26}H194" stroke="${TINTA}" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 8"/>` : ''}
    ${si('luces') ? Array.from({ length: 9 }, (_, i) => `<circle cx="${68 + i * 23}" cy="${82 + (i % 2) * 5}" r="4.500" fill="${['#ffd43b', '#ef476f', '#06d6a0'][i % 3]}" stroke="${TINTA}" stroke-width="1.500"/>`).join('') : ''}
    ${si('globos') ? ['#ef476f', '#4361ee', '#06d6a0'].map((c, i) => `<path d="M250 104Q${244 + i * 12} 80 ${238 + i * 13} 64" fill="none" stroke="${TINTA}" stroke-width="1.500"/><ellipse cx="${238 + i * 13}" cy="${52 + (i % 2) * 6}" rx="9" ry="12" fill="${c}" ${S}/>`).join('') : ''}
    ${si('sombrilla') ? `<path d="M34 142V46" ${S}/><path d="M4 50A30 26 0 0 1 64 50Z" fill="#06d6a0" ${S}/><path d="M24 50Q26 30 34 24Q42 30 44 50" fill="#fff" ${S}/>` : ''}
    ${si('flores') ? [78, 96, 114].map((x, i) => `<path d="M${x} 104V92" stroke="#2b8a3e" stroke-width="3"/><circle cx="${x}" cy="88" r="6" fill="${['#ff8787', '#ffd43b', '#da77f2'][i]}" stroke="${TINTA}" stroke-width="2"/>`).join('') : ''}
    ${si('musica') ? `<rect x="196" y="86" width="34" height="18" rx="4" fill="#7b2cbf" ${S}/><circle cx="205" cy="95" r="4" fill="#fff"/><circle cx="221" cy="95" r="4" fill="#fff"/><path d="M212 78V66L222 63V75" fill="none" ${S}/>` : ''}
    ${si('pasteles') ? `<path d="M134 104V92H170V104Z" fill="#ffc9de" ${S}/><path d="M134 92Q143 100 152 92T170 92" fill="#fff" ${S}/><circle cx="152" cy="86" r="4.500" fill="#e03131" stroke="${TINTA}" stroke-width="2"/>` : ''}</svg>`;
}
const billete = v => v >= 500, COLOR = { 500: '#868e96', 1000: '#e8590c', 2000: '#1971c2', 5000: '#d9730d' };
const dinero = (v, mas = '') => `<button class="ti-din ${billete(v) ? 'bil' : v >= 100 ? 'eur' : 'cen'}" data-v="${v}" ${billete(v) ? `style="--b:${COLOR[v]}"` : ''} aria-label="${v >= 100 ? euros(v) : v + ' céntimos'}" ${mas}>${v >= 100 ? v / 100 : v}<small>${v >= 100 ? '€' : 'cts'}</small></button>`;
const uno = (id, n) => { const p = producto(id); return `${n} ${n === 1 ? p.n : p.nn}`; };

export function tiendaGame(app, back, curso = cursoActual()) {
  let viva = 0, e = partidaDe(load());
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f), toca = (s, f) => { const b = $(s); if (b) b.onclick = () => { sfx('click'); f(); }; };
  let voz = '', oida = -1;
  const di = (t, clase = '') => { const m = $('#ti-msg'); if (!m) return; m.innerHTML = t; m.className = 'rb-msg ' + clase; voz = paraVoz(t); avisa([voz], clase === 'pista' || oida !== viva ? JUSTO : TODO); oida = viva; }; // lo justo: lo primero de cada pantalla y las pistas
  // Marco común: cabecera con el dinero, mensaje, cuerpo que se desplaza y botón de abajo
  function marco(titulo, sub, cuerpo, pie, salir = menu) {
    app.innerHTML = `<section class="ti" aria-label="Mi tienda"><header class="rb-top"><button id="ti-x" class="ghost" aria-label="Salir">◀</button><h2>${sub ? `<small>${sub}</small>` : ''}${titulo}</h2><span class="ti-caja" aria-label="Dinero en la caja">${icon('coin')}<b id="ti-caja">${euros(e.caja)}</b></span><button id="ti-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header><p class="rb-msg" id="ti-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo">${cuerpo}</div><div class="ti-pie">${pie}</div></section>`;
    $('#ti-x').onclick = () => { viva++; decir([]); salir(); }; $('#ti-oye').onclick = () => decir([voz]);
  }
  const caja = () => { $('#ti-caja').textContent = euros(e.caja); };

  // ---------- Menú ----------
  function menu() {
    viva++; e = partidaDe(load()); const dif = e ? e.dif : nivelDe(curso), m = e && T.MEJORAS.find(x => x.id === e.meta);
    app.innerHTML = `<section class="game-screen ti-menu"><div class="mat-cab"><button id="ti-x" class="ghost">◀ Volver</button><h2>${icon('tienda')} Mi tienda</h2></div>
      <div class="ti-marco">${puestoSVG(e ? e.mej : [], e ? T.dia(e).clima : 'calor')}</div>
      <button class="rb-sigue" id="ti-sigue">${icon('tienda')}<span><b>${e ? 'Seguir' : 'Abrir mi puesto'}</b><small>${e ? `Día ${e.dia}${m ? `. Tu meta: ${m.n.toLowerCase()}` : ''}` : `Empiezas con ${euros(T.INICIO)}`}</small></span><em>▶</em></button>
      <p class="hint">Compra, pon el precio, atiende a la gente y ahorra para mejorar tu puesto.</p>
      <h3>¿Cómo quieres cobrar?</h3><div class="ti-difs" role="group" aria-label="Cómo cobrar">${NIVELES.map(([n, t, s]) => `<button data-d="${n}" aria-pressed="${n === dif}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
      ${e ? `<h3>Mis mejoras: ${e.mej.length} de ${T.MEJORAS.length}</h3><div class="ti-mejs">${T.MEJORAS.map(x => `<span class="${e.mej.includes(x.id) ? 'si' : ''}">${icon(e.mej.includes(x.id) ? x.i : 'lock')}<small>${x.n}</small></span>`).join('')}</div>${e.mej.includes('local') ? '<button id="ti-otra" class="ghost">Empezar otra tienda desde cero</button>' : ''}` : ''}</section>`;
    let d = dif;
    toca('#ti-x', () => { viva++; decir([]); back(); });
    todos('[data-d]', b => { b.onclick = () => { sfx('click'); d = +b.dataset.d; todos('[data-d]', x => x.setAttribute('aria-pressed', x === b)); if (e) { e.dif = d; guarda(e); } }; });
    toca('#ti-sigue', () => { if (!e) { e = T.nueva(d); guarda(e); } manana(); });
    toca('#ti-otra', () => { const b = $('#ti-otra'); if (b.dataset.si) { e = T.nueva(d); guarda(e); manana(); } else { b.dataset.si = 1; b.textContent = '¿Seguro? Toca otra vez para empezar de cero'; } });
    ponVoz($('.ti-menu')); window.scrollTo({ top: 0 });
  }

  // ---------- Por la mañana ----------
  function manana() {
    viva++; e = partidaDe(load()); let aviso = '';
    if (T.necesitaRecado(e)) { e.caja += T.RESCATE; guarda(e); aviso = `Tenías poco dinero. Has hecho un recado y te han dado ${euros(T.RESCATE)}. `; }
    else if (T.necesitaHucha(e)) { T.ahorra(e, -T.RESCATE); guarda(e); aviso = `No te llegaba para comprar: has sacado ${euros(T.RESCATE)} de la hucha. `; }
    const hoy = T.dia(e), cl = CLIMA[hoy.clima], lista = T.vendibles(e), pide = {}, tenia = { ...e.stock };
    marco(cl.n, `Día ${e.dia}`, `<div class="ti-tiempo">${icon(cl.i)}<p><b>${cl.t}</b> Hoy vendrán ${hoy.n} clientes.${lista.some(p => p.mas === hoy.clima) ? ` Querrán sobre todo ${lista.filter(p => p.mas === hoy.clima).map(p => p.nn).join(' y ')}.` : ''}</p></div>
      <ul class="ti-lista">${lista.map(p => `<li data-p="${p.id}">${icon(p.i)}<div class="ti-nom"><b>${p.n[0].toUpperCase() + p.n.slice(1)}</b><small>Te cuesta ${euros(p.c)}${tenia[p.id] ? ` · tienes ${tenia[p.id]}` : ''}${T.dura(e, p) ? '' : ' · solo dura hoy'}</small></div>
        <div class="ti-mm"><small>Comprar</small><span><button data-a="-1" aria-label="Una menos">−</button><b class="ti-q">0</b><button data-a="1" aria-label="Una más">+</button></span></div>
        <div class="ti-mm pre"><small>Vender a</small><span><button data-e="-1" aria-label="Más barato">−</button><b class="ti-v"></b><button data-e="1" aria-label="Más caro">+</button></span></div><p class="ti-gana"></p></li>`).join('')}</ul>`, `<span id="ti-suma"></span><button id="ti-abre" class="rb-ya">▶ Abrir</button>`);
    const gasto = () => lista.reduce((s, p) => s + (pide[p.id] || 0) * p.c, 0);
    function pinta() {
      const g = gasto(); let algo = false;
      for (const p of lista) {
        const li = $(`[data-p=${p.id}]`), q = pide[p.id] || 0, v = T.precioDe(e, p), gana = v - p.c; algo = algo || q + (tenia[p.id] || 0) > 0;
        li.querySelector('.ti-q').textContent = q; li.querySelector('.ti-v').textContent = euros(v);
        li.querySelector('[data-a="-1"]').disabled = !q; li.querySelector('[data-a="1"]').disabled = g + p.c > e.caja || q + (tenia[p.id] || 0) >= T.MAX_STOCK;
        li.querySelector('[data-e="-1"]').disabled = v <= T.paso(e); li.querySelector('[data-e="1"]').disabled = v >= p.v * 2 + 500;
        const t = li.querySelector('.ti-gana'); t.textContent = gana > 0 ? `Con cada ${p.g === 'f' ? 'una' : 'uno'} ganas ${euros(gana)}` : gana ? `¡Ojo! Pierdes ${euros(-gana)} con cada ${p.g === 'f' ? 'una' : 'uno'}` : 'A ese precio no ganas nada'; t.className = 'ti-gana' + (gana > 0 ? '' : ' mal');
      }
      $('#ti-suma').innerHTML = `Gastas <b>${euros(g)}</b><br>Te quedan <b>${euros(e.caja - g)}</b>`; $('#ti-abre').disabled = !algo;
    }
    for (const p of lista) { const li = $(`[data-p=${p.id}]`);
      li.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => { pide[p.id] = Math.max(0, (pide[p.id] || 0) + +b.dataset.a); sfx('click'); pinta(); }; });
      li.querySelectorAll('[data-e]').forEach(b => { b.onclick = () => { e.precio[p.id] = Math.max(T.paso(e), T.precioDe(e, p) + +b.dataset.e * T.paso(e)); sfx('click'); pinta(); }; }); }
    $('#ti-abre').onclick = () => { sfx('coin'); const g = gasto(); for (const p of lista) T.compra(e, p.id, pide[p.id] || 0); abrir(hoy, g); };
    pinta(); di(aviso + (e.dia === 1 ? 'Compra lo que quieras vender y mira a cuánto lo vendes. Después, abre.' : e.deuda ? `Recuerda: esta noche tienes que pagar ${euros(e.deuda)}.` : 'Mira el tiempo y piensa cuánto comprar.'));
  }

  // ---------- Atender ----------
  function abrir(hoy, gasto) {
    const yo = ++viva, dia = { cobrado: 0, propinas: 0, gasto, vendidos: 0, caros: 0, faltan: {} }; let i = -1, ventas = 0;
    marco('Abierto', `Día ${e.dia}`, `<div class="ti-escena"><div class="ti-marco">${puestoSVG(e.mej, hoy.clima)}</div><div class="ti-cli" id="ti-cli"></div></div><div class="ti-zona" id="ti-zona"></div>`, `<span class="ti-cola" id="ti-cola"></span>`);
    const luego = (f, ms) => setTimeout(() => { if (viva === yo && $('.ti')) f(); }, ms);
    const cliente = (c, humor = '') => { $('#ti-cli').className = 'ti-cli ' + humor; $('#ti-cli').innerHTML = icon(c.cara); };
    const boton = (t, f) => { $('#ti-zona').innerHTML = `<button id="ti-ok" class="rb-ya ti-ancho">${t}</button>`; toca('#ti-ok', f); $('#ti-ok').focus({ preventScroll: true }); };
    function otro() {
      i++; if (i >= hoy.n) return noche(dia); $('#ti-cola').textContent = `Cliente ${i + 1} de ${hoy.n}`;
      const c = hoy.clientes[i], v = T.pide(e, c, hoy.clima), p = producto(v.p); cliente(c, 'entra');
      if (!v.ok) { if (v.por === 'caro') { dia.caros++; di(`¿${euros(T.precioDe(e, p))} por ${p.g === 'f' ? 'una' : 'un'} ${p.n}? Es mucho para mí. ¡Adiós!`, 'pista'); } else { dia.faltan[v.p] = (dia.faltan[v.p] || 0) + 1; di(`Quería ${p.g === 'f' ? 'una' : 'un'} ${p.n}. ¿No quedan? Otro día será.`, 'pista'); } sfx('bad'); $('#ti-cli').classList.add('triste'); return boton('Siguiente ▶', otro); }
      const pr = p.g === 'f' ? 'una' : 'un'; di(`${v.cambia ? `No quedan ${producto(v.cambia).nn}. Pues ` : '¡Hola! '}${v.cambia ? 'ponme' : 'Ponme'} ${v.q === 1 ? `${pr} ${p.n}` : uno(p.id, v.q)}, por favor.`);
      let pone = 0; const estante = T.vendibles(e).filter(x => e.stock[x.id]);
      $('#ti-zona').innerHTML = `<p class="hint">Toca lo que ha pedido.</p><div class="ti-estante">${estante.map(x => `<button data-s="${x.id}" aria-label="${x.n}">${icon(x.i)}<small>Quedan <b>${e.stock[x.id]}</b></small></button>`).join('')}</div><div class="ti-bolsa" id="ti-bolsa" aria-hidden="true"></div>`;
      todos('[data-s]', b => { b.onclick = () => {
        if (pone >= v.q) return;
        if (b.dataset.s !== v.p) { sfx('bad'); return di(`Eso no. Ha pedido ${uno(v.p, v.q)}.`, 'pista'); }
        pone++; sfx('pop'); $('#ti-bolsa').insertAdjacentHTML('beforeend', icon(p.i)); b.querySelector('b').textContent = e.stock[v.p] - pone; if (pone >= v.q) luego(() => cobra(c, v), 450);
      }; });
    }
    function cobra(c, v) {
      const p = producto(v.p), g = T.pago(e, v.total, ventas++), precio = T.precioDe(e, p), sola = e.dif === 3 && v.q > 1, cuenta = v.q > 1 ? `${v.q} × ${euros(precio)}${sola ? '' : ` = ${euros(v.total)}`}` : euros(v.total);
      const meta = g.tipo === 'cobra' ? v.total : g.cambio; let puesto = [], fallos = 0;
      // Una venta sí y otra no paga justo, para que no se haga pesado
      if (ventas % 2 === 0) { di(`Son ${euros(v.total)}. Aquí tienes, justo. ¡Gracias!`, 'bien'); return cobrado(c, v, 0); }
      di(g.tipo === 'cobra' ? `Son ${cuenta}. Coge de su mano las monedas para cobrar justo.` : `${sola ? `Son ${cuenta}: haz tú la cuenta. ` : `Son ${cuenta}. `}Te da ${euros(g.da)}. ¿Cuánto le devuelves?`);
      const cajon = g.tipo === 'cobra' ? g.monedas : [1000, 500, 200, 100, ...(e.dif === 3 ? [50] : [])].filter(m => m <= g.da);
      $('#ti-zona').innerHTML = `<div class="ti-cuenta"><span><small>Son</small><b>${sola ? `${v.q} × ${euros(precio)}` : euros(v.total)}</b></span>${g.tipo === 'cambio' ? `<span><small>Te da</small><b>${euros(g.da)}</b></span>` : ''}<span class="lleva"><small>${g.tipo === 'cobra' ? 'Llevas' : 'Devuelves'}</small><b id="ti-lleva">0 €</b></span></div>
        <div class="ti-bandeja" id="ti-band" aria-label="Lo que has puesto. Toca una para quitarla"></div><p class="hint">${g.tipo === 'cobra' ? 'Su mano' : 'Tu caja'}</p><div class="ti-monedas" id="ti-mon">${cajon.map(m => dinero(m)).join('')}</div><div class="ti-dos"><button id="ti-ayuda">${icon('bulb')} <span>Ayuda<small>sin propina</small></span></button><button id="ti-dar" class="rb-ya">${g.tipo === 'cobra' ? 'Cobrar' : 'Dar cambio'}</button></div>`;
      const suma = () => puesto.reduce((s, x) => s + x.v, 0);
      const pinta = () => { $('#ti-lleva').textContent = euros(suma()); $('#ti-band').innerHTML = puesto.map((x, k) => dinero(x.v, `data-k="${k}"`)).join(''); todos('[data-k]', b => { b.onclick = () => { const [x] = puesto.splice(+b.dataset.k, 1); if (x.b) x.b.disabled = false; sfx('click'); pinta(); }; }); $('#ti-dar').disabled = !puesto.length; };
      todos('#ti-mon [data-v]', b => { b.onclick = () => { if (puesto.length >= 12) return; puesto.push({ v: +b.dataset.v, b: g.tipo === 'cobra' ? b : null }); if (g.tipo === 'cobra') b.disabled = true; sfx('coin'); pinta(); }; });
      // El cambio se explica como se hace en una tienda: contando desde el precio hasta el billete
      const ayuda = () => { if (g.tipo === 'cobra') return `Tienes que llegar a ${euros(v.total)}. ${euros(T.reparte(v.total)[0])} y sigue sumando.`; let x = v.total; const pasos = T.reparte(meta).reverse().map(m => euros(x += m)); return `Cuenta desde ${euros(v.total)} hasta ${euros(g.da)}: ${pasos.join(', ')}. Pon lo que vas sumando.`; };
      $('#ti-ayuda').onclick = () => { fallos++; sfx('click'); di(ayuda(), 'pista'); };
      $('#ti-dar').onclick = () => {
        const d = suma() - meta; if (!d) return cobrado(c, v, fallos ? 0 : PROPINA, true);
        fallos++; sfx('bad'); haptic(20); di(`${d < 0 ? (e.dif < 3 || fallos > 1 ? `Faltan ${euros(-d)}` : 'Falta dinero') : (e.dif < 3 || fallos > 1 ? `Sobran ${euros(d)}` : 'Sobra dinero')}. ${fallos > 1 ? ayuda() : 'Prueba otra vez.'}`.replace(/Faltan 1 €/, 'Falta 1 €').replace(/Sobran 1 €/, 'Sobra 1 €'), 'pista');
      };
      pinta();
    }
    function cobrado(c, v, propina, a) {
      T.vende(e, v, propina); dia.cobrado += v.total; dia.propinas += propina; dia.vendidos += v.q; caja(); sfx(propina ? 'good' : 'coin'); haptic(15); $('#ti-cli').classList.add('feliz');
      if (a) di(propina ? `¡Perfecto a la primera! Te deja ${euros(propina)} de propina.` : '¡Eso es! Muchas gracias.', 'bien'); boton(i + 1 < hoy.n ? 'Siguiente ▶' : 'Cerrar el puesto', otro);
    }
    otro();
  }

  // ---------- Por la noche ----------
  function noche(d) {
    viva++; const antes = e.dia, r = T.cierra(e), neto = d.cobrado + d.propinas - d.gasto, { da, min } = guardaDia(e, d.vendidos > 0), tirados = Object.entries(r.tirado), faltan = Object.entries(d.faltan).sort((a, b) => b[1] - a[1])[0], queda = T.PRODUCTOS.filter(p => e.stock[p.id]);
    // Un solo consejo, el que más ayuda hoy
    const consejo = tirados.length && tirados[0][1] > 2 ? `Se han estropeado ${uno(...tirados[0])}. Mañana, compra menos.` : d.caros > 1 ? `${d.caros} clientes se fueron porque era caro. Prueba a bajar un poco el precio.` : faltan ? `Te faltaron ${producto(faltan[0]).nn}. Fíjate en el tiempo que hace antes de comprar.` : tirados.length ? `Se ha estropeado algo: ${tirados.map(t => uno(...t)).join(' y ')}. Es normal, pero cuanto menos, mejor.` : !d.caros ? 'Nadie se fue sin comprar. ¿Y si mañana subes un poco algún precio?' : 'Buen día: has comprado lo justo.';
    const alto = Math.max(d.cobrado + d.propinas, d.gasto, 1), barra = (t, n, c) => `<div class="ti-bar"><span>${t}</span><i><u style="width:${Math.round(100 * n / alto)}%;background:${c}"></u></i><b>${euros(n)}</b></div>`;
    marco('Hacemos cuentas', `Día ${antes}`, `<div class="ti-cuentas">${barra('Has cobrado', d.cobrado, '#0b7a53')}${d.propinas ? barra('Propinas', d.propinas, '#e67700') : ''}${barra('Has gastado', d.gasto, '#c2255c')}<p class="ti-neto ${neto < 0 ? 'mal' : ''}">${neto > 0 ? `Hoy has ganado <b>${euros(neto)}</b>` : neto ? `Hoy has perdido <b>${euros(-neto)}</b>` : 'Hoy te has quedado igual'}</p>${queda.length ? `<p class="hint">Te quedan para mañana: ${queda.map(p => uno(p.id, e.stock[p.id])).join(', ')}.</p>` : ''}${r.debe ? `<p class="hint">Has pagado los ${euros(r.debe)} que debías.</p>` : ''}</div><p class="ti-consejo">${icon('bulb')} <span>${consejo}</span></p>`, `${da ? `<span class="ti-est">+${da} ${icon('star', 'art-icon', 'estrella')}</span>` : ''}${masTiempo(min, 'ti-est')}<button id="ti-sig" class="rb-ya">Mi hucha ▶</button>`);
    di(neto > 0 ? `¡Buen trabajo! Ganar es lo que cobras menos lo que gastas.` : neto < 0 && T.valor(e) >= -neto ? 'Has gastado más de lo que has cobrado, pero te queda mucho para vender mañana.' : 'Hoy no has ganado dinero. Mira el consejo y mañana prueba otra vez.', neto > 0 ? 'bien' : 'pista'); if (neto > 0) sfx('win'); toca('#ti-sig', hucha);
  }
  function hucha(nueva = null, est = 0) {
    viva++; const m = T.MEJORAS.find(x => x.id === e.meta), lista = T.metas(e);
    const tras = () => { const c = T.carta(e); if (c) decide(c); else manana(); };
    marco('Mi hucha', '', `${nueva ? `<div class="ti-marco nuevo">${puestoSVG(e.mej)}</div>` : ''}${m ? `<div class="ti-meta">${icon(m.i)}<div><b>${m.n}</b><small>${m.t}</small><span class="barra"><i id="ti-bar"></i></span><small id="ti-falta"></small></div></div>
      <div class="ti-mover"><button data-h="-500">−5 €</button><button data-h="-100">−1 €</button><b id="ti-h"></b><button data-h="100">+1 €</button><button data-h="500">+5 €</button></div><p class="hint">Guarda para tu meta, pero deja en la caja para comprar mañana.</p>
      ${lista.length > 1 ? `<h3>¿Para qué ahorras?</h3><div class="ti-metas">${lista.map(x => `<button data-m="${x.id}" aria-pressed="${x.id === e.meta}">${icon(x.i)}<b>${x.n}</b><small>${euros(x.c)}</small></button>`).join('')}</div>` : ''}` : '<p class="ti-consejo">Tienes todas las mejoras. ¡Eres un gran ejemplo de cómo se lleva una tienda!</p>'}`, `${m ? '<button id="ti-compra">Comprar</button>' : ''}<button id="ti-sig" class="rb-ya">Mañana ▶</button>`, () => { guarda(e); menu(); });
    const pinta = () => { caja(); if (!m) return; const f = Math.max(0, m.c - e.hucha); $('#ti-h').textContent = euros(e.hucha); $('#ti-bar').style.width = Math.min(100, 100 * e.hucha / m.c) + '%'; $('#ti-falta').textContent = f ? `Cuesta ${euros(m.c)}. Te ${f === 100 ? 'falta' : 'faltan'} ${euros(f)}` : `¡Ya tienes los ${euros(m.c)}!`; $('#ti-compra').disabled = !!f; $('#ti-compra').classList.toggle('toca', !f); todos('[data-h]', b => { b.disabled = +b.dataset.h > 0 ? !e.caja : !e.hucha; }); };
    todos('[data-h]', b => { b.onclick = () => { T.ahorra(e, +b.dataset.h); sfx('coin'); guarda(e); pinta(); if (e.caja < 500 && +b.dataset.h > 0) di('Cuidado: si guardas tanto, mañana podrás comprar muy poco.', 'pista'); }; });
    todos('[data-m]', b => { b.onclick = () => { sfx('click'); e.meta = b.dataset.m; guarda(e); hucha(); }; });
    toca('#ti-compra', () => { const x = T.mejora(e); if (!x) return; const n = guarda(e); sfx('win'); haptic(40); hucha(x, n); }); toca('#ti-sig', tras); pinta();
    di(nueva ? `<span>¡${nueva.n}! ${nueva.t}.${est ? ` <span class="ti-junto">+${est} ${icon('star', 'art-icon', 'estrellas')}</span>` : ''}</span>` : m ? (e.hucha >= m.c ? '¡Lo has conseguido! Ya puedes comprarlo.' : '¿Cuánto quieres guardar hoy?') : 'Puedes seguir jugando todo lo que quieras.', nueva ? 'bien' : '');
  }
  function decide(c) {
    viva++; marco('¿Qué haces?', '', `<div class="ti-carta">${icon(c.i)}<p>${c.t}</p></div><div class="ti-ops">${c.ops.map((o, i) => `<button data-o="${i}" ${T.puede(e, o) ? '' : 'disabled'}><b>${o.t}</b>${o.caja && c.id !== 'premio' ? `<small>${o.caja > 0 ? '+' : ''}${euros(o.caja)}</small>` : ''}</button>`).join('')}</div>`, '', () => { guarda(e); menu(); });
    const pregunta = [c.t, ...c.ops.map(o => o.t + '.')].join(' '); di('Piensa y elige lo que harías tú.'); voz = pregunta; avisa([pregunta]);
    todos('[data-o]', b => { b.onclick = () => { const o = c.ops[+b.dataset.o]; if (!T.aplica(e, o)) return; guarda(e); caja(); sfx(o.caja > 0 ? 'coin' : 'click'); $('.ti-ops').remove(); $('.ti-carta p').textContent = o.r; di(`Has elegido: ${o.t.toLowerCase()}.`); voz = o.r; avisa([o.r]); $('.ti-pie').innerHTML = '<button id="ti-sig" class="rb-ya">Mañana ▶</button>'; toca('#ti-sig', manana); }; });
  }
  menu();
}
