// «Música y flauta» en pantalla: la flauta con sus agujeros, el pentagrama, el ritmo, el oído y las canciones. Las reglas están en musica.js, los dibujos en musica-dibujos.js y lo que suena y se oye en musica-sonido.js.
// Equivocarse no quita nada. El micrófono es voluntario: todo se puede superar sin él.
import { load, save, marcarDia, anota, cursoActual, ganaTiempo } from './progress.js';
import { masTiempo } from './gana.js';
import * as M from './musica.js';
import * as D from './musica-dibujos.js';
import { toca as suena, sopla, tambor, ahora, callaMusica, oye, dejaDeOir, puedeOir, pidePermiso } from './musica-sonido.js';
import { icon } from './art.js';
import { sfx, haptic, isMuted, setMuted } from './audio.js';
import { decir as dice, paraVoz } from './speech.js';
import { ponVoz, nivelVoz, JUSTO, TODO } from './voz.js';
const { ZONAS, NIVELES, NOTAS } = M, decir = partes => dice(partes, 'vera');

// ---------- Progreso ----------
const PREMIO_ZONA = 5, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, zonaDe = v => ZONAS.find(z => z.id === v.zona);
// n: 1 = superado, 2 = superado sin fallos. a: si su flauta es alemana (sin contestar, no está). Se valida: puede venir de un archivo importado
export function datos(p) { const m = obj(p.musica), n = obj(m.n), d = { n: Object.fromEntries(NIVELES.filter(x => n[x.id] === 1 || n[x.id] === 2).map(x => [x.id, n[x.id]])) }; if (typeof m.a === 'boolean') d.a = m.a; return d; }
const hechos = (d, z) => z.niveles.filter(x => d.n[x.id]).length;
// Las canciones están todas abiertas: se eligen por gusto. En lo demás se puede ir un nivel por delante, y desde 3.º, tres
export const abierto = (d, z, i, curso) => z.id === 'canciones' || i <= hechos(d, z) + (+curso >= 3 ? 3 : 1);
// Lo que se propone: la flauta y el pentagrama van por delante y, en cuanto sabe sus notas, cada canción
export function siguiente(d) {
  const sabe = new Set(ZONAS[0].niveles.filter(x => d.n[x.id]).flatMap(x => x.x.notas || [])), lista = M.CANCIONES.findIndex(x => !d.n['c-' + x.id] && M.notasDe(x).every(k => sabe.has(k)));
  if (lista >= 0) return ZONAS[4].niveles[lista];
  const z = ZONAS.slice(0, 4).filter(x => hechos(d, x) < x.niveles.length).sort((a, b) => hechos(d, a) - hechos(d, b))[0] || ZONAS[4]; return z.niveles.find(x => !d.n[x.id]) || null;
}
export function apunta(v, limpio) {
  const p = load(), d = datos(p), z = zonaDe(v), antes = d.n[v.id] || 0, llena = hechos(d, z) === z.niveles.length;
  d.n[v.id] = Math.max(antes, limpio ? 2 : 1); const zona = !llena && hechos(d, z) === z.niveles.length, estrellas = d.n[v.id] - antes + (zona ? PREMIO_ZONA : 0);
  p.musica = { ...obj(p.musica), ...d }; p.stars += estrellas; if (!antes) { p.played.musica = (p.played.musica || 0) + 1; anota(p, 'musica'); marcarDia(p); }
  const min = ganaTiempo(p, 'u:' + v.id, !antes); save(p); return { estrellas, zona, min };
}
const ponFlauta = a => { const p = load(); p.musica = { ...obj(p.musica), ...datos(p), a }; save(p); };
const baja = () => typeof matchMedia !== 'undefined' && matchMedia('(orientation:landscape) and (max-height:480px)').matches;
const portada = l => `<div class="mu-portada" role="img" aria-label="Tu música: ${l.filter(x => x === 1).length} de 5 partes acabadas">${D.notas(['sol', 'la', 'si', 'do2', 're2'], { etiqueta: 'Cinco notas' }).replace(/class="mu-n" data-i="(\d)"/g, (t, i) => l[i] === 1 ? `class="mu-n bien" data-i="${i}"` : l[i] ? `class="mu-n medio" data-i="${i}"` : t)}${icon('flauta')}</div>`;

export function musicaGame(app, back, curso = cursoActual()) {
  let viva = 0, voz = '', hablando = Promise.resolve(), alemana = datos(load()).a;
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f), toca = (s, f) => { const b = $(s); if (b) b.onclick = () => { sfx('click'); f(); }; };
  const para = () => { viva++; decir([]); callaMusica(); dejaDeOir(); };
  // Lo que suena espera a que acabe la voz; si lo pide el niño, la corta
  const musica = (...a) => { decir([]); return suena(...a); };

  // ---------- Menú ----------
  function menu(abre) {
    para(); const d = datos(load()), sig = siguiente(d), n = ZONAS.map(z => hechos(d, z)), foco = abre || sig?.zona;
    const nombre = v => v.zona === 'canciones' ? v.x.n : v.x.t;
    app.innerHTML = `<section class="game-screen in-menu mu-menu"><div class="mat-cab"><button id="mu-x" class="ghost">◀ Volver</button><h2>${icon('musica')} Música y flauta</h2></div>
      <div class="ti-marco">${portada(n.map((x, i) => x / ZONAS[i].niveles.length))}</div>
      ${isMuted() ? `<button class="fila-b" id="mu-son">${icon('speaker')}<span><b>El sonido está quitado</b><small>Toca para ponerlo: aquí hace falta.</small></span><em>▶</em></button>` : ''}
      ${sig ? `<button class="rb-sigue" id="mu-sigue">${icon(zonaDe(sig).ic)}<span><b>${n.some(Boolean) ? 'Seguir' : 'Empezar'}</b><small>${zonaDe(sig).n}: ${nombre(sig)}</small></span><em>▶</em></button>` : '<p class="hint">¡Lo has hecho todo! Ahora, a dar conciertos.</p>'}
      ${puedeOir() ? `<button class="fila-b" id="mu-prueba">${icon('oreja')}<span><b>Prueba tu flauta</b><small>Toca una nota y te digo cuál es.</small></span><em>▶</em></button>` : ''}
      ${ZONAS.map((z, j) => `<details class="rb-mundo" ${z.id === foco ? 'open' : ''}><summary style="--s:${z.color}"><i>${icon(z.ic)}</i><span><b>${z.n}</b><small>${z.lema}</small></span><em>${n[j] === z.niveles.length ? icon('medal', 'art-icon', 'Todo hecho') : `${n[j]} de ${z.niveles.length}`}</em></summary><div class="rb-niveles">${z.niveles.map((x, i) => { const v = d.n[x.id], ok = v || abierto(d, z, i, curso); return `<button data-n="${x.id}" class="${v ? 'hecho' : ''} ${sig?.id === x.id ? 'sig' : ''}" ${ok ? '' : 'disabled'} aria-label="${nombre(x)}${v ? ', superado' : ''}">${z.id === 'canciones' ? `<i class="mu-ic">${icon(x.x.ic)}</i>` : `<b>${i + 1}</b>`}<small>${nombre(x)}</small>${z.id === 'canciones' ? `<small class="mu-usa">${M.notasDe(x.x).map(M.corto).join(' ')}</small>` : ''}${v === 2 ? icon('star', 'art-icon mu-m1', 'Sin fallos') : v ? icon('check', 'art-icon mu-m1', 'Superado') : ok ? '' : icon('lock', 'art-icon mu-m1')}</button>`; }).join('')}</div></details>`).join('')}</section>`;
    $('#mu-x').onclick = () => { para(); back(); }; toca('#mu-sigue', () => jugar(sig)); toca('#mu-son', () => { setMuted(false); menu(abre); }); toca('#mu-prueba', prueba);
    todos('[data-n]', b => { b.onclick = () => { sfx('click'); jugar(NIVELES.find(x => x.id === b.dataset.n)); }; });
    ponVoz($('.mu-menu')); if (abre) $('.rb-mundo[open]').scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0 });
  }

  // ---------- La pantalla de un nivel ----------
  function pantalla(arriba, titulo, sal) {
    para(); const yo = viva;
    app.innerHTML = `<section class="ti in mu" aria-label="${titulo}"><header class="rb-top"><button id="mu-x" class="ghost" aria-label="Volver">◀</button><h2><small>${arriba}</small>${titulo}</h2><button id="mu-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header>
      <p class="rb-msg" id="mu-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo" id="mu-c"></div><div class="ti-pie"></div></section>`;
    $('#mu-x').onclick = () => { para(); sal(); }; $('#mu-oye').onclick = () => { callaMusica(); decir([voz]); };
    const pie = $('.ti-pie'), caja = $('#mu-c'); let primera = true;
    // El mensaje, y su voz si toca. resto: lo que hay en pantalla, para quien aún no lee
    const di = (t, clase = '', resto = '') => { const m = $('#mu-msg'); m.innerHTML = `<span>${t}</span>`; m.className = 'rb-msg ' + clase; voz = paraVoz(`${t} ${resto}`); const desde = clase === 'pista' || primera ? JUSTO : TODO; primera = false; hablando = nivelVoz() >= desde && !isMuted() ? decir([nivelVoz() >= TODO ? voz : paraVoz(t)]) : Promise.resolve(); return hablando; };
    const vivo = () => viva === yo, luego = (f, ms) => setTimeout(() => { if (vivo()) f(); }, ms), sigue = (t, f) => { pie.innerHTML = `<button id="mu-sig" class="rb-ya">${t}</button>`; toca('#mu-sig', f); };
    window.scrollTo({ top: 0 }); return { yo, pie, caja, di, vivo, luego, sigue };
  }

  // La flauta del niño: solo se pregunta cuando sale el Fa, que es lo único que cambia
  function preguntaFlauta(P, f) {
    if (alemana !== undefined) return f();
    P.caja.innerHTML = `<div class="ti-carta mu-tipos"><p>Mira los agujeros 4 y 5 de tu flauta.</p><div class="mu-dos"><button data-a="0"><svg viewBox="0 0 90 40" aria-hidden="true"><circle cx="25" cy="20" r="8"/><circle cx="62" cy="20" r="14"/></svg><b>El 5 es más grande</b><small>Flauta barroca</small></button><button data-a="1"><svg viewBox="0 0 90 40" aria-hidden="true"><circle cx="25" cy="20" r="14"/><circle cx="62" cy="20" r="8"/></svg><b>El 4 es más grande</b><small>Flauta alemana</small></button></div><button data-a="" class="ghost">No tengo flauta o no lo sé</button></div>`; P.pie.innerHTML = '';
    P.di('Hay dos clases de flauta y el Fa se toca distinto. ¿Cómo es la tuya?', '', 'Mira los agujeros 4 y 5 de tu flauta. Si el 5 es más grande, es barroca. Si el 4 es más grande, es alemana.');
    todos('[data-a]', b => { b.onclick = () => { sfx('click'); if (b.dataset.a) { alemana = b.dataset.a === '1'; ponFlauta(alemana); } f(); }; });
  }
  const usaFa = l => l.some(k => k === 'fa' || k === 'fas');
  const clase = l => usaFa(l) ? `<button id="mu-clase" class="mu-clase">Flauta ${alemana ? 'alemana' : 'barroca'} <u>Cambiar</u></button>` : '';
  const cambiaClase = f => toca('#mu-clase', () => { alemana = !alemana; ponFlauta(alemana); f(); });

  // ---------- Un nivel ----------
  function jugar(v) {
    const z = zonaDe(v), x = v.x, P = pantalla(z.id === 'canciones' ? x.de : `${z.n} · ${z.niveles.indexOf(v) + 1} de ${z.niveles.length}`, z.id === 'canciones' ? x.n : x.t, () => menu(z.id)), { caja, pie, di, luego, sigue, vivo } = P; let fallos = 0;
    const bien = (t, r) => { sfx('good'); haptic(15); return di(t, 'bien', r); }, mal = (t, r) => { fallos++; sfx('casi'); haptic(20); return di(t, 'pista', r); };
    function gana(t, limpio = !fallos) {
      const r = apunta(v, limpio), sig = z.niveles[z.niveles.indexOf(v) + 1]; sfx('win'); haptic(30);
      di(`${t}${r.estrellas ? ` <span class="ti-junto">+${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</span>` : ''}${masTiempo(r.min)}`, 'bien');
      if (r.zona) return sigue('¡Bravo! ▶', () => { sfx('win'); caja.className = 'ti-cuerpo'; caja.innerHTML = `<div class="ti-carta">${icon('trophy')}<p>${z.oro}</p></div>`; di(`¡${z.n}, completo!`.replace(/^¡(La|Las|Canciones)(.*)completo/, (_, a, b) => `¡${a}${b}${a === 'La' ? 'completa' : 'completas'}`), 'bien', z.oro); sigue('Volver a Música', () => menu(z.id)); });
      pie.innerHTML = `<button id="mu-zona" class="en-sec ancho">${z.id === 'canciones' ? 'Otra canción' : 'Los niveles'}</button><button id="mu-sig" class="rb-ya">${z.id === 'canciones' ? 'Tocar otra vez' : sig ? 'Siguiente ▶' : 'Volver a Música'}</button>`;
      toca('#mu-zona', () => menu(z.id)); toca('#mu-sig', () => z.id === 'canciones' ? jugar(v) : sig ? jugar(sig) : menu(z.id));
    }
    // Primero se enseña y después se pregunta. l: [[dibujo, texto, lo que suena], …]
    const ensena = (l, f) => { const va = i => { const [h, t, oyes] = l[i]; caja.className = 'ti-cuerpo'; caja.innerHTML = `<div class="ti-carta mu-carta">${h}</div>`; di(t).then(() => { if (vivo() && oyes && caja.querySelector('.mu-carta') && $('#mu-msg').textContent === t) suena(oyes, 80); });
      pie.innerHTML = `${oyes ? `<button id="mu-otra" class="en-sec">${icon('speaker')}<small>Oír</small></button>` : ''}<button id="mu-sig" class="rb-ya">${i + 1 < l.length ? 'Siguiente ▶' : '¡A jugar! ▶'}</button>`; toca('#mu-otra', () => musica(oyes, 80)); toca('#mu-sig', () => { callaMusica(); i + 1 < l.length ? va(i + 1) : f(); }); }; va(0); };
    // Preguntas con respuestas para elegir. alFallar no pasa de pregunta: se apaga la equivocada y se da una pista
    function preguntas(l, final) {
      const va = i => {
        const q = l[i]; caja.className = 'ti-cuerpo'; const pinta = q.ops.some(o => o.ve), oir = () => musica(q.oye, q.bpm);
        caja.innerHTML = `<div class="mu-preg">${q.ve ? `<div class="mu-hoja">${D.notas(q.ve)}</div>` : ''}${q.ic ? `<div class="mu-grande">${icon(q.ic)}</div>` : ''}${q.oye ? `<button id="mu-otra" class="mu-altavoz" aria-label="Oír otra vez">${icon('speaker')}<b>Oír otra vez</b></button>` : ''}<div class="mu-ops ${pinta ? 'dibujos' : ''}">${q.ops.map((o, j) => `<button data-o="${j}">${o.ve ? D.notas(o.ve, { clave: o.ve.length < 2, etiqueta: `Dibujo ${j + 1}` }) : o.t}</button>`).join('')}</div></div><p class="in-n">${i + 1} de ${l.length}</p>`; pie.innerHTML = '';
        di(q.t, '', pinta ? '' : q.ops.map(o => o.t).join('. ')).then(() => { if (vivo() && q.oye && $('#mu-otra') && !caja.querySelector('.bien')) suena(q.oye, q.bpm); }); toca('#mu-otra', oir);
        todos('[data-o]', b => { b.onclick = () => {
          const o = q.ops[+b.dataset.o]; if (!o.ok) { b.disabled = true; callaMusica(); mal(q.pista || (q.oye ? 'Casi. Escucha otra vez.' : q.ic ? 'Casi. Piensa cómo suena.' : 'Casi. Mira otra vez.')).then(() => { if (vivo() && q.oye && b.isConnected) oir(); }); return; }
          todos('[data-o]', y => { y.onclick = null; y.disabled = y !== b; }); b.classList.add('bien'); callaMusica(); if (q.suena) luego(() => sopla(q.suena[0], .6), 260);
          if (i + 1 < l.length) { bien(q.por); sigue('Siguiente ▶', () => va(i + 1)); } else final(q.por);
        }; });
      }; va(0);
    }
    const figuras = ks => `<div class="mu-hoja">${D.notas(ks, { nombres: true })}</div>`;

    const JUEGOS = {
      flauta() {
        if (x.coger) return ensena([[`<div class="mu-cual">${D.flautaSVG({ echada: baja() })}</div>`, x.dice[0]], [`<div class="mu-cual">${D.flautaSVG({ tapa: M.dedos('si'), echada: baja() })}</div>`, x.dice[1], [['si', 2]]]], () => preguntas(x.pre.map(q => ({ t: q.p, ops: M.baraja([{ t: q.bien, ok: true }, ...q.mal.map(t => ({ t }))]), por: q.por })), gana));
        const sigueF = () => ensena((x.nuevas || x.notas).map(k => [`<div class="mu-lado"><div class="mu-cual">${D.flautaSVG({ tapa: M.dedos(k, alemana), echada: baja() })}</div>${figuras([k])}</div>`, `Así se toca ${NOTAS[k].n}.`, [[k, 2]]]), practica);
        const pideFlauta = () => usaFa(x.notas) ? preguntaFlauta(P, sigueF) : sigueF(); pideFlauta();
        // Poner los dedos y soplar. Las primeras veces se ve dónde van
        function practica() {
          const l = M.tanda(x.notas, x.notas.length + 3), va = i => {
            const k = l[i], ayuda = i < 2; let puestos = [], listo = false; caja.className = 'ti-cuerpo dos';
            const pinta = pide => { const h = D.flautaSVG({ tapa: puestos, pide: ayuda || pide ? M.dedos(k, alemana) : null, toca: !listo, echada: baja() }); $('.mu-cual').innerHTML = h; todos('[data-h]', g => { const f = e => { e.preventDefault(); if (listo) return; const n = +g.dataset.h; puestos = puestos.includes(n) ? puestos.filter(y => y !== n) : [...puestos, n]; sfx('pop'); haptic(8); pinta(pide); const y = $(`[data-h="${n}"]`); if (e.type === 'keydown') y.focus(); }; g.onclick = f; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') f(e); }; }); };
            caja.innerHTML = `<div class="mu-cual"></div><div class="mu-info"><div class="mu-hoja">${D.notas([k], { nombres: true })}</div><p class="in-n">${i + 1} de ${l.length}</p>${clase([k])}</div>`; pinta(); cambiaClase(() => { puestos = []; $('#mu-clase').innerHTML = `Flauta ${alemana ? 'alemana' : 'barroca'} <u>Cambiar</u>`; pinta(); });
            di(`Pon los dedos para tocar ${NOTAS[k].n}.`); pie.innerHTML = `<button id="mu-sopla" class="rb-ya">${icon('soplo')} ¡Soplar!</button>`;
            $('#mu-sopla').onclick = () => {
              const p = M.pistaDedos(puestos, k, alemana); if (p) { mal(p); pinta(true); return; }
              listo = true; pinta(); $('.mu-cual').classList.add('bien'); decir([]); sopla(k, 1); const t = `¡Eso es ${NOTAS[k].n}!`; haptic(15); $('#mu-msg').innerHTML = `<span>${t}</span>`; $('#mu-msg').className = 'rb-msg bien'; voz = t;
              if (i + 1 < l.length) sigue('Siguiente ▶', () => va(i + 1)); else { pie.innerHTML = ''; luego(() => gana('¡Muy bien puestos! Pruébalo ahora con tu flauta.'), 900); }
            };
          }; va(0);
        }
      },

      pentagrama() {
        const l = x.lineas ? [[figuras([null]).replace(/<g class="mu-n"[\s\S]*?<\/g>/, ''), x.dice[0]], [`<div class="mu-lado">${x.ve.map(k => `<div class="mu-hoja">${D.notas([k])}<b>${k === 'mi' ? 'Línea' : 'Espacio'}</b></div>`).join('')}</div>`, x.dice[1]]]
          : [...(x.clave ? [[figuras(['sol']), 'Este dibujo grande es la clave de sol. Nos dice dónde vive el Sol.', [['sol', 2]]]] : []), ...x.nuevas.map(k => [figuras([k]), `${NOTAS[k].n} va ${NOTAS[k].donde}.`, [[k, 2]]])];
        const juega = () => preguntas(M.preguntasPentagrama(x), t => gana(t)); l.length ? ensena(l, juega) : juega();
      },

      oido() { ensena([[`<div class="mu-grande">${icon({ familias: 'violin', tempo: 'stopwatch' }[x.tipo] || 'oreja')}</div>`, x.dice[0], x.tipo === 'sube' ? [['re2', 1.5], ['do', 1.5]] : null]], () => preguntas(M.preguntasOido(x), t => gana(t))); },

      ritmo() {
        const SILABA = { 1: 'ta', 0.5: 'ti', 2: 'ta-a', 4: 'ta-a-a-a' }, letra = n => n.k ? SILABA[n.t] : '·', f = x.fig;
        const muestra = f ? [f === .5 ? [['si', .5], ['si', .5], ['si', .5], ['si', .5]] : f < 0 ? [['si', 1], ['si', 1], [null, 1], ['si', 1]] : [['si', f], ['si', f]]][0] : null;
        ensena([[f ? `<div class="mu-fig">${D.dibujoFigura(f)}<div><b>${f === .5 ? 'Corcheas' : M.FIGURAS[f][0]}</b><small>${f === .5 ? 'medio pulso cada una' : M.FIGURAS[f][1]}</small></div></div>` : `<div class="mu-grande">${icon('tambor')}</div>`, x.dice[0], muestra]], () => va(0));
        const ritmos = x.r.map(M.ritmo); let malas = 0;
        function va(i) {
          const comps = ritmos[i], l = comps.flat().map(n => [n.k, n.t]), quiere = M.golpes(comps); let modo = '', t0 = 0, toques = [];
          caja.className = 'ti-cuerpo dos'; caja.innerHTML = `<div class="mu-hoja mu-ritmo">${D.partitura(comps, { letra, porLinea: baja() ? comps.length : Math.min(2, comps.length), titulo: 'Ritmo' })}</div><div class="mu-info"><button id="mu-tam" class="mu-tam" aria-label="Tocar el tambor">${icon('tambor')}<b>¡Toca!</b></button><p class="in-n">Ritmo ${i + 1} de ${ritmos.length}</p></div>`;
          const marca = j => todos('.mu-n', g => g.classList.toggle('va', +g.dataset.i === j)), limpia = () => todos('.mu-n', g => g.classList.remove('va', 'bien', 'mal')), bpm = () => malas >= 2 ? 60 : 78;
          const mandos = () => { pie.innerHTML = `<button id="mu-esc" class="en-sec ancho">${icon('speaker')} Escuchar</button><button id="mu-yo" class="rb-ya">Tocar yo ▶</button>`; toca('#mu-esc', escucha); toca('#mu-yo', yo); };
          const escucha = async () => { modo = ''; limpia(); di('Escucha y mira las figuras.'); await hablando; if (!vivo()) return; await suena(l, bpm(), marca, { marca: true }); };
          async function yo() {
            modo = 'yo'; toques = []; limpia(); decir([]); $('#mu-msg').className = 'rb-msg'; $('#mu-msg').innerHTML = '<span>Cuatro golpes de aviso y… ¡toca!</span>'; pie.innerHTML = '<button id="mu-esc" class="en-sec ancho">Parar</button>'; toca('#mu-esc', () => { callaMusica(); modo = ''; limpia(); mandos(); });
            const fin = await suena(l, bpm(), marca, { con: () => {}, cuenta: 4, marca: true, inicio: t => { t0 = t; } }); if (!fin || !vivo() || modo !== 'yo') return;
            luego(() => {
              if (modo !== 'yo') return; modo = ''; const r = M.comparaRitmo(quiere, toques.map(t => (t - t0) * bpm() / 60)); let j = 0; limpia(); comps.flat().forEach((n, q) => { if (n.k) $(`.mu-n[data-i="${q}"]`).classList.add(r.bien[j++] ? 'bien' : 'mal'); });
              if (r.vale) { malas = 0; if (i + 1 < ritmos.length) { bien('¡Qué ritmo!'); sigue('Siguiente ▶', () => va(i + 1)); } else gana('¡Qué ritmo!'); return; }
              malas++; mal(!toques.length ? 'Toca el tambor grande cuando suene cada nota.' : r.sobran > 1 ? 'Te han sobrado golpes. En los silencios y en las largas, espera.' : malas >= 2 ? 'Casi. Ahora irá más despacio.' : 'Casi. Mira las notas en rojo y prueba otra vez.'); mandos();
            }, 300);
          }
          $('#mu-tam').onpointerdown = e => { e.preventDefault(); golpea(); }; $('#mu-tam').onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); golpea(); } };
          const golpea = () => { tambor(); haptic(12); if (modo === 'yo') toques.push(ahora()); const b = $('#mu-tam'); b.classList.remove('da'); void b.offsetWidth; b.classList.add('da'); };
          mandos(); escucha();
        }
      },

      canciones() { const ks = M.notasDe(x); usaFa(ks) ? preguntaFlauta(P, () => cancion(ks)) : cancion(ks); },
    };

    // ---------- Una canción: se escucha, se toca en la pantalla o con la flauta de verdad ----------
    function cancion(ks) {
      const l = M.seguidas(x), son = l.map(n => [n.k, n.t]); let modo = '', i = 0, lento = false, conNombres = true, saltos = 0, malos = 0;
      caja.className = 'ti-cuerpo dos mu-cancion'; caja.innerHTML = '<div class="mu-hoja mu-atril"></div><div class="mu-abajo"><div class="mu-cual"></div><div class="mu-info"></div></div>';
      const atril = $('.mu-atril'), info = $('.mu-info'), g = j => atril.querySelector(`.mu-n[data-i="${j}"]`);
      const hoja = () => { atril.innerHTML = D.partitura(x.comps, { nombres: conNombres, porLinea: 2, titulo: x.n }); };
      const dedo = k => { $('.mu-cual').innerHTML = D.flautaSVG({ tapa: k ? M.dedos(k, alemana) : [], echada: false }); };
      // Señala la nota j, enseña sus dedos y deja a la vista su renglón
      const senala = j => { todos('.mu-n.va', y => y.classList.remove('va')); const y = g(j); if (!y) return; y.classList.add('va'); if (l[j].k) dedo(l[j].k); const s = y.ownerSVGElement, r = s.getBoundingClientRect(), c = atril.getBoundingClientRect(); if (r.top < c.top || r.bottom > c.bottom) atril.scrollTop += r.top - c.top - 4; };
      const siguienteNota = j => { while (j < l.length && !l[j].k) { g(j).classList.add('ya'); j++; } return j; };
      function reposo(t = '') {
        modo = ''; callaMusica(); dejaDeOir(); hoja(); atril.scrollTop = 0; dedo(ks[0]); saltos = malos = 0;
        info.innerHTML = `<button id="mu-lento" aria-pressed="${lento}">${icon('turtle')} Despacio</button><button id="mu-nom" aria-pressed="${conNombres}">${icon('letters')} Nombres</button>${clase(ks)}`;
        toca('#mu-lento', () => { lento = !lento; $('#mu-lento').setAttribute('aria-pressed', lento); }); toca('#mu-nom', () => { conNombres = !conNombres; $('#mu-nom').setAttribute('aria-pressed', conNombres); hoja(); }); cambiaClase(() => reposo(' '));
        pie.innerHTML = `<button id="mu-esc" class="en-sec ancho">${icon('speaker')}<small>Escuchar</small></button><button id="mu-pan" class="en-sec ancho">${icon('mobile')}<small>Tocar aquí</small></button>${puedeOir() ? `<button id="mu-fla" class="rb-ya">${icon('flauta')}<small>Con mi flauta</small></button>` : ''}`;
        toca('#mu-esc', escucha); toca('#mu-pan', enPantalla); toca('#mu-fla', conFlauta); if (t !== ' ') di(t || `Escúchala primero. Usa ${ks.length} notas: ${ks.map(k => NOTAS[k].n).join(', ')}.`, t ? 'pista' : '');
      }
      const parar = () => { pie.innerHTML = '<button id="mu-par" class="en-sec ancho">Parar</button>'; toca('#mu-par', () => reposo(' ')); };
      async function escucha() { modo = 'oye'; hoja(); parar(); decir([]); info.innerHTML = ''; $('#mu-msg').className = 'rb-msg'; $('#mu-msg').innerHTML = '<span>Mira las notas y los dedos.</span>'; if (await suena(son, x.bpm * (lento ? .6 : 1), j => { if (j) g(j - 1).classList.replace('va', 'ya'); senala(j); }, { cuenta: 4 }) && vivo()) reposo('¡Ahora tú!'); }
      function avanza() { g(i).classList.remove('va', 'mal'); g(i).classList.add('ya'); i = siguienteNota(i + 1); if (i < l.length) return senala(i), false; return true; }
      function enPantalla() {
        modo = 'pantalla'; hoja(); parar(); i = siguienteNota(0); senala(i); di('Toca los botones siguiendo la partitura.');
        info.innerHTML = `<div class="mu-teclas">${ks.map(k => `<button data-k="${k}">${M.corto(k)}</button>`).join('')}</div>`;
        todos('[data-k]', b => { b.onpointerdown = e => { e.preventDefault(); pulsa(b.dataset.k); }; b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); pulsa(b.dataset.k); } }; });
        const pulsa = k => { if (modo !== 'pantalla') return; decir([]); sopla(k, .35); haptic(8); if (k !== l[i].k) { malos++; fallos++; g(i).classList.add('mal'); $('#mu-msg').className = 'rb-msg pista'; $('#mu-msg').innerHTML = `<span>Ahora toca ${NOTAS[l[i].k].n}.</span>`; voz = `Ahora toca ${NOTAS[l[i].k].n}.`; return; } if (avanza()) { modo = ''; info.innerHTML = ''; luego(() => gana('¡Canción completa!', malos <= 2), 500); } };
      }
      async function conFlauta() {
        if (!await pidePermiso()) return reposo('Sin micrófono también puedes: dale a Escuchar y toca a la vez con tu flauta.'); if (!vivo()) return;
        modo = 'flauta'; hoja(); parar(); i = siguienteNota(0); senala(i); decir([]);
        info.innerHTML = `<p class="mu-toca">Toca<b></b></p><div class="mu-vol"><i></i></div><button id="mu-salta">Saltar nota</button>`; const pon = () => { $('.mu-toca b').textContent = NOTAS[l[i].k].n; }, dile = (t, c = '') => { const m = $('#mu-msg'); m.className = 'rb-msg ' + c; m.innerHTML = `<span>${t}</span>`; voz = t; }; pon(); dile('Te espero. Toca la nota amarilla con tu flauta.');
        const pasa = () => { if (avanza()) { modo = ''; dejaDeOir(); info.innerHTML = ''; luego(() => saltos > l.length / 4 ? reposo('Has saltado muchas notas. ¡Prueba otra vez, sin prisa!') : gana('¡La has tocado con tu flauta!', !saltos), 300); } else pon(); };
        toca('#mu-salta', () => { if (modo !== 'flauta') return; saltos++; pasa(); });
        const lista = Object.keys(NOTAS).filter(k => k !== 'fas' || ks.includes('fas'));
        try {
          await oye(lista, r => { if (!vivo() || modo !== 'flauta') return; if (r.corta) return reposo(' '); if (r.alta) return dile('Sopla más flojito: ha sonado muy aguda.', 'pista'); if (r.k === l[i].k) { dile('¡Bien!', 'bien'); pasa(); } else dile(`Oigo ${NOTAS[r.k].n}. Busca ${NOTAS[l[i].k].n}.`, 'pista'); }, f => { const b = $('.mu-vol i'); if (b) b.style.width = Math.min(100, f * 500) + '%'; });
        } catch { if (vivo()) reposo('No puedo usar el micrófono. Dale a Escuchar y toca a la vez con tu flauta.'); }
      }
      reposo();
    }
    JUEGOS[z.id]();
  }

  // ---------- Prueba tu flauta ----------
  async function prueba() {
    if (!await pidePermiso()) return;
    const P = pantalla('Con tu flauta', 'Prueba tu flauta', () => menu()), { caja, di, vivo } = P; caja.className = 'ti-cuerpo dos';
    caja.innerHTML = '<div class="mu-cual"></div><div class="mu-info"><div class="mu-hoja mu-oida"></div><div class="mu-vol"><i></i></div></div>'; const pinta = k => { $('.mu-cual').innerHTML = D.flautaSVG({ tapa: k ? M.dedos(k, alemana) : [], echada: baja() }); $('.mu-oida').innerHTML = D.notas(k ? [k] : [null], { nombres: !!k }); }; pinta();
    await di('Toca una nota larga y flojita.'); if (!vivo()) return;
    try { await oye(Object.keys(NOTAS), r => { if (!vivo()) return; if (r.corta) return menu(); const m = $('#mu-msg'); if (r.alta) { m.className = 'rb-msg pista'; m.innerHTML = '<span>Sopla más flojito: ha sonado muy aguda.</span>'; return; } pinta(r.k); m.className = 'rb-msg bien'; m.innerHTML = `<span>¡Eso es ${NOTAS[r.k].n}!</span>`; voz = `¡Eso es ${NOTAS[r.k].n}!`; }, f => { const b = $('.mu-vol i'); if (b) b.style.width = Math.min(100, f * 500) + '%'; }); }
    catch { if (vivo()) di('No puedo usar el micrófono aquí.', 'pista'); }
  }
  menu();
}
