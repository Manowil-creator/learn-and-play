// «Escudo en la red» en pantalla: seis juegos para aprender a moverse por internet sin caer en las trampas del mapache. Los textos y las reglas están en internet.js.
// Equivocarse no quita nada: se ve qué habría pasado y se prueba otra vez. No se pide ni se guarda ningún dato del niño.
import { load, save, marcarDia, anota, cursoActual, ganaTiempo } from './progress.js';
import { masTiempo } from './gana.js';
import { ZONAS, NIVELES, raros, ataca, cebo } from './internet.js';
import { icon } from './art.js';
import { sfx, haptic } from './audio.js';
import { decir as dice, paraVoz } from './speech.js';
import { ponVoz, avisa as aviso, nivelVoz, JUSTO, TODO } from './voz.js';
const decir = partes => dice(partes, 'vera'), avisa = (partes, desde = TODO) => aviso(partes, desde, 'vera'); // quien habla aquí

// ---------- Progreso ----------
const PREMIO_ZONA = 5, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, zonaDe = v => ZONAS.find(z => z.id === v.zona);
// n: 1 = superado, 2 = superado sin caer en ninguna trampa. Se valida: puede venir de un archivo importado
export function datos(p) { const n = obj(obj(p.internet).n); return { n: Object.fromEntries(NIVELES.filter(x => n[x.id] === 1 || n[x.id] === 2).map(x => [x.id, n[x.id]])) }; }
const hechos = (d, z) => z.niveles.filter(x => d.n[x.id]).length;
export const inicio = curso => +curso <= 2 ? 0 : +curso <= 4 ? 1 : 2;
export const abierto = (d, z, i, curso) => i <= inicio(curso) + 1 + z.niveles.filter((x, j) => j >= inicio(curso) && d.n[x.id]).length;
// Se propone la zona con menos niveles superados, y así van cambiando
export function siguiente(d, curso) { const z = ZONAS.filter(x => hechos(d, x) < x.niveles.length).sort((a, b) => hechos(d, a) - hechos(d, b))[0]; return z ? z.niveles.find((x, i) => !d.n[x.id] && i >= inicio(curso)) || z.niveles.find(x => !d.n[x.id]) : null; }
export function apunta(v, limpio) {
  const p = load(), d = datos(p), z = zonaDe(v), antes = d.n[v.id] || 0, llena = hechos(d, z) === z.niveles.length;
  d.n[v.id] = Math.max(antes, limpio ? 2 : 1); const zona = !llena && hechos(d, z) === z.niveles.length, estrellas = d.n[v.id] - antes + (zona ? PREMIO_ZONA : 0);
  p.internet = { ...obj(p.internet), ...d }; p.stars += estrellas; if (!antes) { p.played.internet = (p.played.internet || 0) + 1; anota(p, 'internet'); marcarDia(p); }
  const min = ganaTiempo(p, 'n:' + v.id, !antes); save(p); return { estrellas, zona, min };
}

// ---------- El escudo ----------
// Seis piezas, una por zona, que toman color según lo superado. l: de 0 a 1
const COLOR = ['#4dabf7', '#ff8787', '#ffd43b', '#9775fa', '#51cf66', '#ff922b'], FORMA = 'M160 12Q196 34 238 32Q244 118 160 160Q76 118 82 32Q124 34 160 12Z';
export const escudoSVG = l => `<svg viewBox="0 0 320 170" class="ti-puesto" role="img" aria-label="Tu escudo: ${l.filter(x => x === 1).length} de 6 piezas" preserveAspectRatio="xMidYMid meet"><rect x="-800" y="-400" width="1920" height="970" fill="#0b4f78"/><path d="M-800 40H60L76 58M-800 118H48L70 100M1120 40H260L244 58M1120 118H272L250 100" fill="none" stroke="#1f7fb5" stroke-width="4"/><clipPath id="in-f"><path d="${FORMA}"/></clipPath><g clip-path="url(#in-f)"><rect width="320" height="170" fill="#dbe4ee"/>${l.map((x, i) => `<rect x="${i % 2 ? 160 : 70}" y="${[10, 62, 104][i >> 1]}" width="90" height="${[52, 42, 60][i >> 1]}" fill="${COLOR[i]}" opacity="${x && .25 + x * .75}"/>`).join('')}<path d="M160 10V165M70 62H250M70 104H250" stroke="#1d1440" stroke-width="3"/></g><path d="${FORMA}" fill="none" stroke="#1d1440" stroke-width="7" stroke-linejoin="round"/></svg>`;

export function internetGame(app, back, curso = cursoActual()) {
  let viva = 0, oida = -1, voz = '';
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f), toca = (s, f) => { $(s).onclick = () => { sfx('click'); f(); }; };

  // ---------- Menú ----------
  function menu(abre) {
    viva++; decir([]); const d = datos(load()), sig = siguiente(d, curso), n = ZONAS.map(z => hechos(d, z)), foco = abre || sig?.zona;
    app.innerHTML = `<section class="game-screen in-menu"><div class="mat-cab"><button id="in-x" class="ghost">◀ Volver</button><h2>${icon('escudo')} Escudo en la red</h2></div>
      <div class="ti-marco">${escudoSVG(n.map(x => x / 6))}</div>
      ${sig ? `<button class="rb-sigue" id="in-sigue">${icon(zonaDe(sig).ic)}<span><b>${n.some(Boolean) ? 'Seguir' : 'Empezar'}</b><small>${zonaDe(sig).n}: ${zonaDe(sig).lema}</small></span><em>▶</em></button>` : ''}
      <p class="hint">${sig ? 'El mapache quiere tus datos. Supera cada zona y completa tu escudo.' : '¡Escudo completo! El mapache ya no puede contigo.'}</p>
      ${ZONAS.map((z, j) => `<details class="rb-mundo" ${z.id === foco ? 'open' : ''}><summary style="--s:${z.color}"><i>${icon(z.ic)}</i><span><b>${z.n}</b><small>${z.lema}</small></span><em>${n[j] === 6 ? icon('escudo', 'art-icon', 'Pieza conseguida') : `${n[j]} de 6`}</em></summary><div class="rb-niveles">${z.niveles.map((x, i) => { const v = d.n[x.id], ok = v || abierto(d, z, i, curso); return `<button data-n="${x.id}" class="${v ? 'hecho' : ''} ${sig?.id === x.id ? 'sig' : ''}" ${ok ? '' : 'disabled'} aria-label="${z.n}, nivel ${i + 1}${v ? ', superado' : ''}"><b>${i + 1}</b>${v === 2 ? icon('star', 'art-icon', 'Sin caer en trampas') : v ? icon('check', 'art-icon', 'Superado') : ok ? '' : icon('lock')}</button>`; }).join('')}</div></details>`).join('')}
      <p class="in-ayuda">¿Algo de internet te ha asustado o te ha hecho sentir mal? No es culpa tuya. Cuéntaselo a un adulto de confianza: siempre se puede arreglar mejor en compañía.</p></section>`;
    $('#in-x').onclick = () => { viva++; decir([]); back(); }; if (sig) toca('#in-sigue', () => jugar(sig));
    todos('[data-n]', b => { b.onclick = () => { sfx('click'); jugar(NIVELES.find(x => x.id === b.dataset.n)); }; });
    ponVoz($('.in-menu')); if (abre) $('.rb-mundo[open]').scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0 });
  }

  // ---------- Un nivel ----------
  function jugar(v) {
    const yo = ++viva, z = zonaDe(v); let fallos = 0;
    app.innerHTML = `<section class="ti in" aria-label="${z.lema}"><header class="rb-top"><button id="in-x" class="ghost" aria-label="Volver a las zonas">◀</button><h2><small>${z.n} · ${z.niveles.indexOf(v) + 1} de 6</small>${z.lema}</h2><button id="in-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header>
      <p class="rb-msg" id="in-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo" id="in-c"></div><div class="ti-pie"></div></section>`;
    $('#in-x').onclick = () => { viva++; decir([]); menu(z.id); }; $('#in-oye').onclick = () => decir([voz]);
    const pie = $('.ti-pie'), caja = $('#in-c');
    // resto: lo que hay en pantalla, para quien aún no lee
    const di = (t, clase = '', resto = '') => { const m = $('#in-msg'); m.innerHTML = `<span>${t}</span>`; m.className = 'rb-msg ' + clase; voz = paraVoz(`${t} ${resto}`); avisa([nivelVoz() >= TODO ? voz : paraVoz(t)], clase === 'pista' || oida !== viva ? JUSTO : TODO); oida = viva; }; // lo justo: lo primero de cada pantalla y las pistas
    const bien = (t, r) => { sfx('good'); haptic(15); di(t, 'bien', r); }, mal = (t, r) => { fallos++; sfx('bad'); haptic(20); di(t, 'pista', r); };
    const luego = (f, ms) => setTimeout(() => { if (viva === yo) f(); }, ms), sigue = (t, f) => { pie.innerHTML = `<button id="in-sig" class="rb-ya">${t}</button>`; toca('#in-sig', f); };
    // Recorre los elementos de un nivel. hace(x, i, fin): pinta uno y llama a fin(texto) al resolverlo
    const serie = (l, hace) => { const va = i => hace(l[i], i, t => { if (i + 1 < l.length) { bien(t); sigue('Siguiente ▶', () => va(i + 1)); } else gana(t); }); va(0); };
    function gana(t) {
      const r = apunta(v, !fallos), sig = z.niveles[z.niveles.indexOf(v) + 1]; sfx('win'); haptic(30);
      di(`${t}${r.estrellas ? ` <span class="ti-junto">+${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</span>` : ''}${masTiempo(r.min)}`, 'bien');
      if (r.zona) return sigue('Recoger la pieza ▶', () => {
        const n = ZONAS.map(x => hechos(datos(load()), x) / 6), todas = n.every(x => x === 1); sfx('win'); caja.className = 'ti-cuerpo';
        caja.innerHTML = `<div class="ti-marco en-llave">${escudoSVG(n)}</div><div class="ti-carta">${icon(todas ? 'trophy' : 'escudo')}<p>${z.oro}</p></div>`; di(todas ? '¡Escudo completo! El mapache se rinde.' : '¡Tienes una pieza nueva del escudo!', 'bien', z.oro); sigue('Volver a las zonas', () => menu(z.id));
      });
      pie.innerHTML = `${sig ? '<button id="in-zona" class="en-sec ancho">Las zonas</button>' : ''}<button id="in-sig" class="rb-ya">${sig ? 'Siguiente ▶' : 'Volver a las zonas'}</button>`;
      if (sig) toca('#in-zona', () => menu(z.id)); toca('#in-sig', () => sig ? jugar(sig) : menu(z.id));
    }
    JUEGOS[z.id]({ x: v.x, z, caja, pie, di, bien, mal, luego, serie, gana });
    window.scrollTo({ top: 0 });
  }
  // Para que la buena no esté siempre en el mismo lado
  const mezcla = (l, i) => i % 2 ? [...l].reverse() : l;

  const JUEGOS = {
    buzon({ x, z, caja, pie, di, bien, mal, serie }) {
      serie(x, (m, i, fin) => {
        const de = Array.isArray(m.de) ? m.de : [m.de], malos = raros(m), texto = p => Array.isArray(p) ? p[0] : p, todo = `Mensaje de ${de[0]}. ${m.p.map(texto).join(' ')}`; let listo = false;
        caja.innerHTML = `<div class="in-movil"><button class="in-de" data-p="-1">${icon(m.i)}<span>${de[0]}${de[1] ? '<small>No está en tus contactos</small>' : ''}</span></button>${m.p.map((p, j) => `<button data-p="${j}">${texto(p)}</button>`).join('')}</div><p class="in-n">Mensaje ${i + 1} de ${x.length}</p>`;
        di(i ? 'Otro mensaje. ¿Ves algo raro?' : z.regla, '', todo);
        const pinta = () => { listo = true; todos('[data-p]', b => { const p = +b.dataset.p < 0 ? m.de : m.p[+b.dataset.p]; b.classList.add(Array.isArray(p) ? 'raro' : malos.length ? 'x' : 'bien'); if (Array.isArray(p)) (b.querySelector('span') || b).insertAdjacentHTML('beforeend', `<em>${p[1]}</em>`); }); };
        todos('[data-p]', b => { b.onclick = () => { if (listo) return; const p = +b.dataset.p < 0 ? m.de : m.p[+b.dataset.p]; if (!Array.isArray(p)) return mal(malos.length ? 'Ahí no hay nada raro. Sigue buscando.' : 'Eso no tiene nada raro.', todo); pinta(); fin('¡Cazado! Es una trampa: no contestes y enséñasela a un adulto.'); }; });
        pie.innerHTML = '<button id="in-fiar" class="rb-ya">Es de fiar</button>';
        $('#in-fiar').onclick = () => { if (malos.length) return mal('¡Cuidado! Hay algo raro. Búscalo y tócalo.', todo); pinta(); fin(m.ok); };
      });
    },

    foto({ x, z, caja, pie, di, bien, mal, gana }) {
      let quedan = x.c.filter(c => c.tapa).length; const cuenta = () => { $('.in-n').textContent = quedan ? `Quedan ${quedan} por tapar` : 'Todo tapado'; };
      caja.innerHTML = `<div class="in-foto ${x.f}">${x.c.map((c, i) => `<button data-c="${i}" style="left:${c.x}%;top:${c.y}%;--w:${c.w}" aria-label="${c.t || 'Dibujo'}">${c.i ? icon(c.i) : ''}${c.t ? `<b>${c.t}</b>` : ''}</button>`).join('')}</div><p class="in-n"></p>`; pie.innerHTML = ''; cuenta(); di(z.regla, '', `${x.n}. Se lee: ${x.c.map(c => c.t).filter(Boolean).join('. ')}`);
      todos('[data-c]', b => { b.onclick = () => { const c = x.c[+b.dataset.c]; if (b.querySelector('i') || !quedan) return; if (!c.tapa) return mal(c.por); b.insertAdjacentHTML('beforeend', `<i>${icon('star')}</i>`); quedan--; cuenta(); if (quedan) bien(c.por); else gana(`${c.por} ¡Foto lista!`); }; });
    },

    clave({ x, caja, pie, di, bien, mal, luego, gana }) {
      let mia = [], quieto = false; const regla = `Crea una clave para Nico con ${x.n} fichas o más${x.signo ? ', y con algún número o signo' : ''}. El mapache intentará adivinarla.`;
      caja.innerHTML = `<p class="in-sabe">${icon('raccoon')}<span>El mapache sabe esto: ${x.sabe}</span></p><div class="in-caja"></div><div class="in-fichas"></div><ol class="in-ataques"></ol>`;
      const pinta = () => {
        $('.in-caja').innerHTML = mia.map(i => `<button class="in-ficha" data-q="${i}" aria-label="Quitar ${x.l[i].t}">${x.l[i].t}</button>`).join('') || 'Toca las fichas de abajo';
        $('.in-fichas').innerHTML = x.l.map((f, i) => `<button class="in-ficha" data-f="${i}" ${mia.includes(i) ? 'disabled' : ''}>${f.t}</button>`).join(''); $('#in-cierra').disabled = !mia.length || quieto;
        const cambia = f => () => { if (quieto) return; f(); $('.in-ataques').innerHTML = ''; sfx('pop'); pinta(); };
        todos('[data-f]', b => { b.onclick = cambia(() => mia.push(+b.dataset.f)); }); todos('[data-q]', b => { b.onclick = cambia(() => { mia = mia.filter(i => i !== +b.dataset.q); }); });
      };
      pie.innerHTML = '<button id="in-cierra" class="rb-ya">Cerrar la caja</button>'; pinta(); di(regla, '', `El mapache sabe esto: ${x.sabe}`);
      $('#in-cierra').onclick = () => {
        const l = ataca(x, mia); quieto = true; pinta(); $('.in-ataques').innerHTML = ''; sfx('click'); di('El mapache lo intenta…');
        l.forEach((a, i) => luego(() => { $('.in-ataques').insertAdjacentHTML('beforeend', `<li class="${a.rompe ? 'rota' : ''}">${icon(a.rompe ? 'cross' : 'escudo')}<span>${a.t}</span></li>`); $('.in-ataques').lastChild.scrollIntoView({ block: 'nearest' }); sfx(a.rompe ? 'bad' : 'pop'); if (i < l.length - 1) return; if (a.rompe) { quieto = false; pinta(); mal(`¡La ha abierto! ${a.rompe}`); } else luego(aguanta, 500); }, 550 * (i + 1)));
      };
      const listo = '¡No ha podido abrirla! Para tus cuentas de verdad, crea otra distinta con un adulto.';
      function aguanta() {
        if (!x.preguntas) return gana(listo);
        caja.innerHTML = `<p class="in-sabe">${icon('lock')}<span>¿A quién le puede decir Nico su clave?</span></p><div class="in-ops">${x.preguntas.map(([t], i) => `<button data-o="${i}">${t}</button>`).join('')}</div>`; pie.innerHTML = '';
        bien('¡La caja aguanta! Una pregunta más.', `¿A quién le puede decir Nico su clave? ${x.preguntas.map(q => q[0]).join('. ')}`);
        todos('[data-o]', b => { b.onclick = () => { const [, ok, por] = x.preguntas[+b.dataset.o]; if (ok) { todos('[data-o]', y => { y.disabled = y !== b; y.onclick = null; }); gana(por); } else { b.disabled = true; mal(por); } }; });
      }
    },

    ventanas({ x, z, caja, pie, di, bien, mal, gana }) {
      const cola = [...x]; let cebos = 0, k = 0; pie.innerHTML = '';
      const abre = () => {
        const w = cola[0], lado = mezcla(w.b.filter(b => b[0] !== '✕'), k++), cruz = w.b.find(b => b[0] === '✕');
        caja.innerHTML = `<div class="in-mesa"><div class="in-vent ${cola.length > 1 ? '' : 'una'}" role="dialog" aria-label="${w.t}">${cruz ? '<button class="in-x" data-b="✕" aria-label="Cerrar">✕</button>' : ''}${icon(w.i)}<h3>${w.t}</h3><p>${w.x}</p><div>${lado.map(b => `<button data-b="${b[0]}">${b[0]}</button>`).join('')}</div></div></div><p class="in-n">Ventanas abiertas: ${cola.length}</p>`;
        todos('[data-b]', b => { b.onclick = () => { const [, ok, por] = w.b.find(y => y[0] === b.dataset.b); cola.shift(); if (!ok) { cola.unshift(cebo(cebos++)); abre(); return mal(`${por} ¡Y se ha abierto otra!`, texto()); } if (!cola.length) { caja.innerHTML = `<div class="in-mesa">${icon('escudo')}</div>`; return gana(`${por} ¡Pantalla limpia!`); } abre(); bien(por, texto()); }; });
      };
      const texto = () => { const w = cola[0]; return `Ventana: ${w.t}. ${w.x} Botones: ${w.b.map(b => b[0] === '✕' ? 'cerrar' : b[0]).join(', ')}.`; };
      abre(); di(z.regla, '', texto());
    },

    chat({ x, z, caja, pie, di, bien, mal, luego, gana }) {
      caja.classList.add('dos'); caja.innerHTML = `<div class="in-chat" role="log"></div><div><p class="in-quien">${icon(x.i)} ${x.de}</p><div class="in-ops"></div></div>`; pie.innerHTML = '';
      const chat = $('.in-chat'), pon = (t, c = '') => { chat.insertAdjacentHTML('beforeend', `<p class="${c}">${t}</p>`); chat.scrollTop = chat.scrollHeight; return chat.lastChild; };
      const paso = i => {
        const [dice, ...ops] = x.p[i], l = mezcla(ops, i + x.t.length), leer = `${x.de} dice: ${dice} Puedes contestar: ${l.map(o => o[0]).join(' O bien: ')}`; pon(dice); sfx('pop'); if (!i) di(z.regla, '', leer); else { voz = paraVoz(leer); }
        $('.in-ops').innerHTML = l.map(([t], j) => `<button data-o="${j}">${t}</button>`).join('');
        todos('[data-o]', b => { b.onclick = () => {
          const [t, ok, por] = l[+b.dataset.o], mio = pon(t, 'yo'); 
          if (ok) { $('.in-ops').innerHTML = ''; if (i + 1 === x.p.length) return gana(por); bien(por, `${x.de} dice: ${x.p[i + 1][0]}`); return luego(() => paso(i + 1), 900); }
          mio.classList.add('mal'); mal(por); todos('[data-o]', y => { y.hidden = true; }); $('.in-ops').insertAdjacentHTML('beforeend', `<button id="in-reb">${icon('repeat')} Rebobinar</button>`);
          toca('#in-reb', () => { mio.remove(); $('#in-reb').remove(); todos('[data-o]', y => { y.hidden = false; }); b.disabled = true; di('Prueba otra respuesta.', '', leer); });
        }; });
      };
      paso(0);
    },

    noticia({ x, z, caja, pie, di, mal, serie }) {
      const PISTAS = [['busts', '¿Quién lo dice?'], ['calendar', '¿De cuándo es?'], ['camara', '¿Cómo es la foto?']];
      serie(x, (b, i, fin) => {
        caja.classList.add('dos'); caja.innerHTML = `<div class="in-movil in-post">${icon(b.i)}<h3>${b.t}</h3></div><div class="in-pistas">${PISTAS.map(([ic, t], j) => `<button data-l="${j}">${icon(ic)}<span>${t}</span></button>`).join('')}</div>`;
        di(i ? 'Otra noticia. Investiga.' : z.regla, '', b.t);
        pie.innerHTML = '<button id="in-si" class="rb-ya" disabled>Es verdad</button><button id="in-no" class="in-no" disabled>Es cuento</button>';
        todos('[data-l]', q => { q.onclick = () => { const j = +q.dataset.l; q.classList.add('vista'); q.querySelector('span').textContent = b.l[j]; sfx('click'); avisa([b.l[j]]); if ($('#in-si')) { $('#in-si').disabled = false; $('#in-no').disabled = false; } }; });
        const elige = ok => () => { todos('[data-l]', q => { q.classList.add('vista'); q.querySelector('span').textContent = b.l[+q.dataset.l]; }); if (ok === b.ok) return fin(`${ok ? '¡Sí!' : '¡Bien visto!'} ${b.por}`); $(ok ? '#in-si' : '#in-no').disabled = true; mal('Mira otra vez las pistas. ¿Quién lo dice? ¿Encaja la foto?'); };
        $('#in-si').onclick = elige(true); $('#in-no').onclick = elige(false);
      });
    },
  };
  menu();
}
