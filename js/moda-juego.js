// «Taller de moda» en pantalla: encargos en inglés de tres en tres, con desfile al final, y diseño libre con su álbum. Las reglas y los dibujos están en moda.js.
// Todo se hace tocando. Un encargo que no está bien no se pierde: se ve qué falta y se cambia.
import { load, save, localDay, cursoActual } from './progress.js';
import { cuentaTiempo } from './premio.js';
import * as M from './moda.js';
import { icon } from './art.js';
import { sfx, haptic } from './audio.js';
import { decir, paraVoz } from './speech.js';
import { ponVoz, avisa, JUSTO, TODO } from './voz.js';

const TOPE = 6, POR_JORNADA = 3; // estrellas al día como mucho; clientes de cada desfile
export const guarda = f => { const p = load(), d = M.datos(p), r = f(d, p); p.moda = { ...(p.moda && typeof p.moda === 'object' && !Array.isArray(p.moda) ? p.moda : {}), ...d }; save(p); return r; };
// Un encargo entregado: una estrella, hasta el tope del día. Dice cuántas da y qué prendas se abren
export const entrega = () => guarda((d, p) => {
  const hoy = localDay(); if (d.dia !== hoy) { d.dia = hoy; d.hoy = 0; }
  const da = d.hoy < TOPE ? 1 : 0; d.hoy += da; p.stars += da; d.n++;
  return { da, nuevas: M.nuevasEntre(d.n - 1, d.n) };
});

export function modaGame(app, back, curso = cursoActual()) {
  let viva = 0, voz = [''];
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f), toca = (s, f) => { const b = $(s); if (b) b.onclick = () => { sfx('click'); f(); }; };
  const di = (t, clase = '', desde = JUSTO) => { const m = $('#mo-msg'); m.innerHTML = `<span>${t}</span>`; m.className = 'rb-msg ' + clase; voz = [paraVoz(t)]; avisa(voz, desde); };
  const marco = (titulo, sub, cuerpo, pie, salir) => {
    app.innerHTML = `<section class="ti mo" aria-label="Taller de moda"><header class="rb-top"><button id="mo-x" class="ghost" aria-label="Volver">◀</button><h2>${sub ? `<small>${sub}</small>` : ''}${titulo}</h2><button id="mo-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header><p class="rb-msg" id="mo-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo">${cuerpo}</div><div class="ti-pie">${pie}</div></section>`;
    $('#mo-x').onclick = () => { viva++; decir([]); salir(); }; $('#mo-oye').onclick = () => decir(voz);
  };

  // ---------- Menú ----------
  function menu() {
    viva++; decir([]); const d = M.datos(load()), prox = M.proxima(d.n);
    app.innerHTML = `<section class="game-screen mo-menu"><div class="mat-cab"><button id="mo-x" class="ghost">◀ Volver</button><h2>${icon('moda')} Taller de moda</h2></div>
      <div class="mo-pase">${pasarela(['0|dress,p,e;shoes,y,l;bow,r,l', '2|jumper,y,h;skirt,v,t;boots,p,l', '1|shirt,a,s;trousers,k,l;shoes,r,l;cap,r,l'].map(M.leeLook))}</div>
      <button class="rb-sigue" id="mo-va">${icon('moda')}<span><b>Encargos</b><small>Lee en inglés qué quieren y prepara el desfile</small></span><em>▶</em></button>
      <button class="rb-sigue mo-libre" id="mo-lib">${icon('paleta')}<span><b>Diseño libre</b><small>Inventa la ropa que quieras</small></span><em>▶</em></button>
      ${prox ? `<p class="mo-prox"><span class="sombra">${M.prendaSVG(prox.id, 'k')}</span><span>${prox.desde - d.n === 1 ? 'Falta 1 encargo' : `Faltan ${prox.desde - d.n} encargos`} para abrir otra prenda</span></p>` : ''}
      ${d.looks.length ? `<h3>Mi álbum</h3><div class="mo-album">${d.looks.map((t, i) => `<button data-look="${i}" aria-label="Diseño ${i + 1}">${M.modeloSVG(M.leeLook(t))}</button>`).reverse().join('')}</div>` : ''}</section>`;
    toca('#mo-x', () => { viva++; back(); }); toca('#mo-va', () => cliente([], quienes()));
    toca('#mo-lib', () => libre(M.vacio(Math.floor(Math.random() * M.MODELOS.length))));
    todos('[data-look]', b => { b.onclick = () => { sfx('click'); foto(+b.dataset.look); }; });
    ponVoz($('.mo-menu')); window.scrollTo({ top: 0 });
  }
  const quienes = () => M.MODELOS.map((_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, POR_JORNADA).map(x => x[1]);
  // La pasarela con uno o varios modelos
  const pasarela = l => `<div class="mo-tela" aria-hidden="true"></div><i class="mo-foco"></i><i class="mo-foco dos"></i><div class="mo-fila n${l.length}">${l.map((x, i) => `<span style="--i:${i}">${M.modeloSVG(x)}</span>`).join('')}</div>`;

  // ---------- La mesa de trabajo ----------
  // look: el conjunto (se cambia aquí); alLado: lo que va junto al modelo; cambia: se llama con cada cambio
  function mesa(look, cambia) {
    let sitio = 'entero', c = 'p', d = 'l'; const hay = M.abiertas(M.datos(load()).n), sitios = M.SITIOS.filter(([s]) => hay.some(x => x.s === s));
    const lleva = () => look.p[sitio];
    function pon(id) { look.p = M.ponse(look.p, id, c, d); sfx('pop'); cambio(); }
    function cambio() { $('.mo-esc .mo-modelo').outerHTML = M.modeloSVG(look); pinta(); cambia(); }
    function pinta() {
      const x = lleva(), foco = document.activeElement && document.activeElement.dataset ? { ...document.activeElement.dataset } : {};
      $('#mo-mesa').innerHTML = `<div class="mo-sitios" role="group" aria-label="Qué parte">${sitios.map(([s, n]) => `<button data-s="${s}" aria-pressed="${s === sitio}"><b>${n}</b></button>`).join('')}</div>
        <div class="mo-ropa" role="group" aria-label="Prendas">${hay.filter(y => y.s === sitio).map(y => `<button data-p="${y.id}" aria-pressed="${!!x && x[0] === y.id}" aria-label="${y.es}">${M.prendaSVG(y.id, c, d)}</button>`).join('')}</div>
        <div class="mo-tonos" role="group" aria-label="Colores">${M.COLORES.map(y => `<button data-c="${y.id}" style="--c:${y.h}" aria-pressed="${y.id === c}" aria-label="${y.c[0]}"></button>`).join('')}</div>
        <div class="mo-dibs" role="group" aria-label="Dibujos">${M.DIBUJOS.map(y => `<button data-d="${y.id}" aria-pressed="${y.id === d}" aria-label="${y.es}">${M.dibujoSVG(y.id, c)}</button>`).join('')}</div>`;
      todos('[data-s]', b => { b.onclick = () => { sfx('click'); ve(b.dataset.s); pinta(); }; });
      todos('[data-p]', b => { b.onclick = () => { const y = lleva(); if (y && y[0] === b.dataset.p) { look.p = { ...look.p }; delete look.p[sitio]; sfx('click'); cambio(); } else pon(b.dataset.p); }; }); // otro toque la quita
      todos('[data-c]', b => { b.onclick = () => { c = b.dataset.c; const y = lleva(); y ? pon(y[0]) : (sfx('click'), pinta()); }; });
      todos('[data-d]', b => { b.onclick = () => { d = b.dataset.d; const y = lleva(); y ? pon(y[0]) : (sfx('click'), pinta()); }; });
      const k = ['s', 'p', 'c', 'd'].find(y => foco[y]), b = k && $(`#mo-mesa [data-${k}="${foco[k]}"]`); if (b) b.focus({ preventScroll: true });
    }
    // Al ir a una parte que ya lleva algo, el color y el dibujo son los suyos
    function ve(s) { sitio = s; const x = lleva(); if (x) [, c, d] = x; else d = 'l'; }
    ve(sitio); pinta(); return { repinta: cambio, sigue() { ve(sitio); cambio(); } };
  }

  // ---------- Encargos ----------
  function cliente(hechos, gente) {
    const yo = ++viva, i = hechos.length, n = M.datos(load()).n, l = M.encargo(curso, i, n, !M.MODELOS[gente[i]].chico), no = l.find(q => q.no), look = M.vacio(gente[i]), quien = M.MODELOS[look.m].n;
    if (no) look.p = no.no === 'cabeza' ? { cabeza: ['cap', 'r', 'l'] } : { extra: ['scarf', 'g', 'l'] }; // llega con lo que no quiere: hay que quitárselo
    const todo = [[M.HOLA, 'en-GB'], ...l.flatMap(M.frase).map(t => [t, 'en-GB'])];
    marco(quien, `Encargo ${i + 1} de ${POR_JORNADA}`, `<div class="mo-esc">${M.modeloSVG(look)}<div class="mo-pide"><p lang="en">${M.HOLA}</p><ul>${l.map((q, j) => `<li><button data-q="${j}"><span lang="en">${M.frase(q).join(' ')}</span><small hidden>${M.traduce(q)}</small></button></li>`).join('')}</ul></div></div><div id="mo-mesa"></div>`, '<button id="mo-ok" class="rb-ya">¡Listo!</button>', menu);
    const limpia = () => todos('[data-q]', b => b.classList.remove('si', 'no'));
    mesa(look, limpia); di('¿Qué quiere? Toca una frase si no la entiendes.');
    $('#mo-oye').onclick = () => decir(todo);
    todos('[data-q]', b => { b.onclick = () => { const q = l[+b.dataset.q]; b.querySelector('small').hidden = false; decir([...M.frase(q).map(t => [t, 'en-GB'])]); }; });
    toca('#mo-ok', () => {
      const mal = l.map((q, j) => [j, M.cumple(q, look.p)]); mal.forEach(([j, ok]) => { const b = $(`[data-q="${j}"]`); b.classList.toggle('si', ok); b.classList.toggle('no', !ok); if (!ok) b.querySelector('small').hidden = false; });
      if (mal.some(x => !x[1])) { sfx('casi'); haptic(20); return di('Casi. Mira la frase marcada y cámbialo.', 'pista'); }
      const r = entrega(); sfx('good'); haptic(15); $('.mo-esc').classList.add('feliz');
      di(`¡Le encanta!${r.da ? ` <span class="ti-junto">+1 ${icon('star', 'art-icon', 'estrella')}</span>` : ''}${r.nuevas.length ? ' ¡Tienes ropa nueva!' : ''}`, 'bien', Infinity);
      voz = [[M.GRACIAS, 'en-GB']]; decir(voz); $('#mo-oye').onclick = () => decir(voz);
      $('#mo-mesa').innerHTML = r.nuevas.length ? `<div class="mo-nuevas">${r.nuevas.map(x => `<span>${M.prendaSVG(x.id)}<b lang="en">${x.en}</b><small>${x.es}</small></span>`).join('')}</div>` : '';
      todos('[data-q]', b => { b.disabled = true; });
      const ya = [...hechos, look]; $('.ti-pie').innerHTML = `<button id="mo-sig" class="rb-ya">${ya.length < POR_JORNADA ? 'Siguiente ▶' : '▶ ¡Al desfile!'}</button>`;
      toca('#mo-sig', () => { if (viva === yo) ya.length < POR_JORNADA ? cliente(ya, gente) : desfile(ya); });
    });
  }
  function desfile(l) {
    viva++; const p = load(); p.played.moda = (p.played.moda || 0) + 1; save(p);
    marco('¡El desfile!', '', `<div class="mo-pase grande anda">${pasarela(l)}<div class="confeti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="left:${i * 29 % 100}%;background:var(--${['amar', 'rojo', 'azul', 'verde', 'morado'][i % 5]});--t:${2.4 + i % 5 * .4}s;--d:-${i % 7 * .5}s"></i>`).join('')}</div></div>`, '<button id="mo-fin" class="en-sec ancho">Salir</button><button id="mo-otro" class="rb-ya">Otro desfile ▶</button>', menu);
    sfx('win'); sfx('ovacion'); di('¡Qué desfile! El público aplaude tus diseños.', 'bien', TODO);
    toca('#mo-fin', menu); toca('#mo-otro', () => cliente([], quienes()));
  }

  // ---------- Diseño libre ----------
  function libre(look) {
    viva++;
    marco('Diseño libre', '', `<div class="mo-esc sola"><button id="mo-otra" class="ghost" aria-label="Cambiar de modelo">${icon('repeat')}</button>${M.modeloSVG(look)}</div><div id="mo-mesa"></div>`, `<button id="mo-azar" class="en-sec ancho">Sorpresa</button><button id="mo-guarda" class="rb-ya">Guardar ▶</button>`, menu);
    const m = mesa(look, () => {}); di('Toca la ropa, el color y el dibujo. ¡Como tú quieras!');
    toca('#mo-otra', () => { look.m = (look.m + 1) % M.MODELOS.length; m.repinta(); });
    toca('#mo-azar', () => {
      const de = l => l[Math.floor(Math.random() * l.length)], hay = M.abiertas(M.datos(load()).n); look.p = {};
      for (const s of [...(Math.random() < .5 ? ['entero'] : ['arriba', 'abajo']), 'pies', ...['cabeza', 'extra'].filter(() => Math.random() < .7)]) look.p = M.ponse(look.p, de(hay.filter(x => x.s === s)).id, de(M.COLORES).id, Math.random() < .5 ? 'l' : de(M.DIBUJOS).id);
      sfx('coin'); m.sigue();
    });
    toca('#mo-guarda', () => {
      if (!Object.keys(look.p).length) return di('Ponle algo de ropa antes de guardarlo.', 'pista');
      const t = M.escribe(look), i = guarda(d => { d.looks = [...d.looks.filter(x => x !== t), t].slice(-M.LOOKS); return d.looks.length - 1; }); foto(i, true);
    });
  }
  // Un diseño del álbum, en la pasarela
  function foto(i, nueva = false) {
    viva++; const t = M.datos(load()).looks[i], l = M.leeLook(t);
    marco('Mi álbum', '', `<div class="mo-pase grande${nueva ? ' anda' : ''}">${pasarela([l])}</div>`, `<button id="mo-borra" class="en-sec ancho">Quitar</button><button id="mo-cambia" class="en-sec ancho">Cambiar</button><button id="mo-ya" class="rb-ya">Volver</button>`, menu);
    if (nueva) sfx('win'); di(nueva ? '¡Guardado en tu álbum!' : 'Este diseño es tuyo.', nueva ? 'bien' : '', TODO);
    toca('#mo-ya', menu); toca('#mo-cambia', () => libre({ m: l.m, p: { ...l.p } }));
    $('#mo-borra').onclick = e => { if (!e.target.dataset.si) { e.target.dataset.si = 1; e.target.textContent = '¿Seguro?'; return; } guarda(d => { d.looks = d.looks.filter(x => x !== t); }); menu(); };
  }
  // Gasta tiempo de juego. No hay partidas que acabar: si se termina, solo espera a quien está con un encargo o un diseño
  if (!cuentaTiempo({ caja: () => document.body, vivo: () => !!$('.mo, .mo-menu'), libre: () => !!$('.mo-menu'), alAcabar: x => { viva++; decir([]); avisa([x.titulo, x.texto], JUSTO); },
    acaba: ir => { back(); if (ir) dispatchEvent(new CustomEvent('lp-ve', { detail: ir })); } }).deja()) return;
  menu();
}
