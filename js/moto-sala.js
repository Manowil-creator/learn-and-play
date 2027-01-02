// Las pantallas de las carreras en línea (v4.85): entrar, la sala, los puntos y el podio. Las reglas y la red están en moto-linea.js
import { casco, viste } from './moto-escena.js';
import { vitrina, MAX_CASCOS } from './moto-cascos.js';
import { pintaCasco, taller } from './moto-vitrina.js';
import { mejoras } from './moto-prendas.js';
import { LIGAS, ligaDe, textoLiga } from './moto-liga.js';
import { crea, entra, tablon, meMudo, copaDe, DIFICULTAD, MAX, CARRERAS } from './moto-linea.js';
import { load, enLinea } from './progress.js';
import { artPath } from './art.js';
import { sfx, haptic } from './audio.js';

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), img = s => `<img src="${artPath(s)}" alt="">`;
const seg = t => t.toFixed(1).replace('.', ',');
// Lo que tarda cada uno: el primero, su tiempo; los demás, a cuánto han llegado
export const marca = (q, primero) => !q.t ? `Llegó al ${q.pc} %` : q.t === primero ? `${Math.floor(q.t / 60)}:${seg(q.t % 60).padStart(4, '0')}` : `a ${seg(q.t - primero)} s`;

// o: { guardado, corre(carrera, sala), para(), acaba(orden, lugar, final), cascos(lo que se gana o se pierde), guarda(), sale(), deja() }. Devuelve { cierra() }
export function abreLinea(box, o) {
  const P = document.createElement('div'); P.className = 'linea'; box.appendChild(P); P.onclick = e => e.stopPropagation();
  const p = load(), permiso = enLinea(p); let S = null, T = null, publica = false, vista = '', num = '', vivo = true, turno = 0, premio = null, botin = null; const q = s => P.querySelector(s);
  const grande = () => { box.requestFullscreen?.().catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); };
  const cab = (t, d = '') => `<div class="g-cab"><button class="g-sale">${S ? '✕ Salir de la sala' : '◀ Volver'}</button><h3>${t}</h3><span class="ln-liga">${d}</span></div>`;
  function pon(v, html) { vista = v; P.hidden = false; P.className = 'linea ln-' + v; P.innerHTML = html; q('.g-sale').onclick = () => { sfx('click'); if (S?.enJuego()) { seguroSale(); return; } if (S || v !== 'entrada') { suelta(); entrada(); } else cierra(); }; }
  const suelta = (queriendo = false) => { turno++; if (S) { const s = S; S = null; s.sale(queriendo); } T?.cierra(); T = null; publica = false; };
  function cierra() { if (!vivo) return; vivo = false; suelta(); clearInterval(iv); removeEventListener('pagehide', adios); P.remove(); o.sale(); }
  // Con un casco en juego, irse es perderlo: se avisa antes. Si se corta la conexión, no se pierde
  function seguroSale() { if (q('.ln-aviso')) return; const d = document.createElement('div'); d.className = 'ln-aviso'; d.setAttribute('role', 'alertdialog'); d.innerHTML = '<p>Si te vas ahora, pierdes el casco que has puesto en juego.</p><div><button class="ln-ya">Me quedo</button><button class="ln-va">Irme y perderlo</button></div>'; P.appendChild(d);
    d.querySelector('.ln-ya').onclick = () => { sfx('click'); d.remove(); }; d.querySelector('.ln-va').onclick = () => { sfx('click'); o.cascos({ pierdo: S?.cid, quien: 'quien ganó' }); suelta(true); entrada(); }; }
  const adios = () => S?.sale(); addEventListener('pagehide', adios);

  function entrada(msg = '') {
    const l = ligaDe(o.guardado.liga);
    pon('entrada', cab('Carreras en línea', textoLiga(o.guardado.liga)) + (permiso === 'no'
      ? `<div class="ln-no">${img('locked')}<p>Para correr con otras personas, un adulto tiene que dar permiso en <b>Familia</b>, en «Partidas en línea».</p></div>`
      : `<div class="ln-ops">${permiso === 'todas' ? `<button data-a="rapida" class="ln-si">${img('chequered-flag')}<b>Carrera rápida</b><small>Con quien esté ahora</small></button>` : ''}
        <button data-a="crea">${img('house')}<b>Crear sala</b><small>Te da un código para tus amigos</small></button>
        <button data-a="codigo">${img('key')}<b>Tengo un código</b><small>Entra en la sala de un amigo</small></button></div>
        <p class="ln-msg" role="status" aria-live="polite">${msg || `Copa de ${CARRERAS} carreras, de dos a ${MAX} pilotos. En tu sala podéis jugaros un casco.`}</p>`));
    P.style.setProperty('--liga', LIGAS[l].c);
    P.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { sfx('click'); grande(); ({ rapida, crea: () => nueva(false), codigo: teclado })[b.dataset.a](); });
  }
  const dice = t => { const m = q('.ln-msg'); if (m) m.textContent = t; };
  const ocupa = t => { P.querySelectorAll('.ln-ops button,.ln-pad button').forEach(b => { b.disabled = true; }); dice(t); };
  const mal = e => e?.message === 'no-hay' ? 'No encuentro esa sala. Mira bien los números.' : e?.message === 'llena' ? 'Esa sala ya está llena.' : 'No hay conexión con las salas. Mira si tienes internet.';
  const datos = (abierta = false) => ({ yo: { nm: p.alias, piel: { ...o.guardado.puesto, mej: mejoras(o.guardado) }, sinTexto: abierta }, alCambiar: cambia }); // en las abiertas, el texto del casco no sale de este móvil
  // Un intento: si mientras tanto se ha salido, la sala que llegue tarde se cierra
  async function intenta(f, alFallar) { const t = ++turno; try { const s = await f(); if (t !== turno || !vivo) { s?.sale(); return null; } S = s; sala(); return s; } catch (e) { if (t === turno && vivo) { T?.cierra(); T = null; publica = false; alFallar(mal(e)); } return null; } }

  function teclado(msg = '') {
    num = ''; pon('codigo', cab('Escribe el código') + `<div class="ln-cod">${'<i></i>'.repeat(6)}</div><div class="ln-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button data-n="x" aria-label="Borrar">⌫</button><button data-n="0">0</button></div><p class="ln-msg" role="status" aria-live="polite">${msg}</p>`);
    const ve = () => P.querySelectorAll('.ln-cod i').forEach((c, i) => { c.textContent = num[i] || ''; });
    P.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { sfx('click'); num = b.dataset.n === 'x' ? num.slice(0, -1) : (num + b.dataset.n).slice(0, 6); ve(); if (num.length === 6) { ocupa('Entrando en la sala…'); const c = num; intenta(() => entra(c, datos()), teclado); } });
  }
  function nueva(pub) { publica = pub; ocupa('Preparando la sala…'); return intenta(() => crea({ ...datos(pub), publica: pub, dif: pub ? 0 : +(sessionStorage.getItem('lp-moto-dif') || 0) }), entrada); }
  // Carrera rápida: entra en una sala pública con sitio y, si no hay, abre una y se queda en el tablón
  async function rapida() {
    ocupa('Buscando pilotos…'); const t = ++turno;
    try {
      const tb = await tablon({ anuncio: () => S && publica && S.anfitrion ? { c: S.codigo, n: S.lista().length, f: S.h.car ? 'carrera' : 'sala' } : null,
        alVer: a => { if (S && publica && S.anfitrion && !S.h.car && meMudo(a, S.codigo, S.lista().length < 2)) { S.sale(); S = null; intenta(() => entra(a.c, datos(true)), () => nueva(true)); } } });
      if (t !== turno || !vivo) { tb.cierra(); return; } T = tb; await new Promise(r => setTimeout(r, 1500)); if (t !== turno) return;
      for (const a of tb.abiertas().slice(0, 3)) { const s = await entra(a.c, datos(true)).catch(() => null); if (t !== turno || !vivo) { s?.sale(); return; } if (s) { S = s; sala(); return; } }
      await nueva(true); tb.di();
    } catch (e) { if (t === turno && vivo) { T?.cierra(); T = null; entrada(mal(e)); } }
  }

  // El casco entero, con orejas y cuernos, y el color de la moto en el borde de su ficha
  const cascos = () => P.querySelectorAll('canvas[data-id]').forEach(c => {
    const piel = S.piel(c.dataset.id), d = Math.min(2, devicePixelRatio || 1), w = c.width = Math.round(c.clientWidth * d), h = c.height = Math.round(c.clientHeight * d), x = c.getContext('2d'), z = Math.min(w / 72, h / 84); if (!w) return;
    viste(piel.dis ? { ...piel, dis: { ...piel.dis, t: '' } } : piel); x.translate(w / 2, h * .76); x.scale(z, z); casco(x, 0, 0, 0); c.parentElement.style.setProperty('--moto', piel.c); });
  function sala() {
    if (!S || !S.h) return; const yo = S.anfitrion, l = S.lista(), priv = !S.h.pub, corren = S.corriendo();
    pon('sala', cab(priv ? 'Tu sala' : 'Sala abierta') + (priv ? `<div class="ln-cod" aria-label="Código ${S.codigo}">${[...S.codigo].map(c => `<i>${c}</i>`).join('')}</div>` : '')
      + `<div class="ln-gente">${Array.from({ length: MAX }, (_, i) => l[i] ? `<div class="${l[i] === S.id ? 'yo' : ''}"><canvas data-id="${esc(l[i])}"></canvas><b>${esc(S.nombre(l[i]))}</b>${!S.apuesta() ? `<small>${l[i] === S.id ? 'Tú' : i ? 'Listo' : 'Manda en la sala'}</small>` : l[i] === S.id ? `<button class="ln-pon">${S.puesto(S.id) ? 'Pongo <canvas data-dis="' + esc(l[i]) + '"></canvas>' : 'Elige tu casco'}</button>` : S.puesto(l[i]) ? `<small class="ln-pone">Pone <canvas data-dis="${esc(l[i])}"></canvas></small>` : '<small>Eligiendo casco…</small>'}</div>` : `<div class="ln-hueco"><span>?</span><b>Libre</b><small>${S.apuesta() ? 'Espera a un amigo' : 'Corre la máquina'}</small></div>`).join('')}</div>`
      + `<div class="ln-pie"><div class="ln-dif" role="group" aria-label="Dificultad">${DIFICULTAD.map((d, i) => `<button data-d="${i}" aria-pressed="${S.dif === i}" ${yo ? '' : 'disabled'}>${d.n}</button>`).join('')}</div>${priv ? `<div class="ln-dif" role="group" aria-label="Opciones"><button data-o="mot" aria-pressed="${S.cadaUno()}" ${yo ? '' : 'disabled'}>Con mejoras</button><button data-o="apu" aria-pressed="${S.apuesta()}" ${yo ? '' : 'disabled'}>Nos jugamos un casco</button></div>` : ''}${yo ? `<button class="ln-ya" ${S.puede() ? '' : 'disabled'}>▶ ¡A correr!</button>` : ''}</div><p class="ln-msg" role="status" aria-live="polite"></p>`);
    P.querySelectorAll('canvas[data-dis]').forEach(c => pintaCasco(c, S.puesto(c.dataset.dis))); const ob = q('.ln-pon'); if (ob) ob.onclick = () => { sfx('click'); eligeCasco(); };
    P.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { sfx('click'); b.dataset.o === 'mot' ? S.ponMot(!S.cadaUno()) : S.ponApu(!S.apuesta()); });
    cascos(); P.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { sfx('click'); S.ponDif(+b.dataset.d); try { sessionStorage.setItem('lp-moto-dif', b.dataset.d); } catch { } });
    if (yo) q('.ln-ya').onclick = () => { sfx('click'); grande(); S.empieza(); }; espera(corren);
  }
  // Elegir con qué casco se juega: se ve lo que se gana y lo que se pierde
  function eligeCasco() {
    const l = vitrina(o.guardado), d = document.createElement('div'); d.className = 'ln-elige'; box.appendChild(d); d.onclick = e => e.stopPropagation();
    d.innerHTML = `<h3>¿Qué casco te juegas?</h3><p>Quien gane la copa se lleva los cascos de todos. Si no ganas, este ya no será tuyo.</p><div class="g-cosas">${l.map(c => `<button data-id="${c.id}"><canvas></canvas><span>${c.de ? 'De ' + esc(c.de) : 'Hecho por ti'}</span></button>`).join('')}${l.length < MAX_CASCOS ? '<button class="v-nuevo"><b>+</b><span>Diseña uno</span></button>' : ''}</div><button class="ln-no-va">Ninguno</button>`;
    const fin = () => { d.remove(); if (vista === 'sala' && S) sala(); }, usa = id => { S?.pon(id, id ? o.guardado.cascos[id] : null); fin(); };
    d.querySelectorAll('[data-id]').forEach(b => { pintaCasco(b.querySelector('canvas'), o.guardado.cascos[b.dataset.id]); b.onclick = () => { sfx('click'); usa(b.dataset.id); }; });
    d.querySelector('.ln-no-va').onclick = () => { sfx('click'); usa(''); }; const n = d.querySelector('.v-nuevo'); if (n) n.onclick = () => { sfx('click'); d.remove(); taller(box, o.guardado, id => { o.guarda(); S?.pon(id, o.guardado.cascos[id]); }, () => { if (vista === 'sala' && S) sala(); }); };
  }
  const quita = () => box.querySelectorAll('.ln-elige,.v-taller,.ln-aviso').forEach(x => x.remove());
  const espera = corren => { if (!S) return; if (!corren && S.apuesta()) { const f = S.faltan(); dice(S.lista().length < 2 ? 'Para jugarse un casco hacen falta al menos dos personas.' : f.includes(S.id) ? 'Toca «Elige tu casco» para entrar en el juego.' : f.length ? `Falta el casco de ${f.map(S.nombre).join(' y de ')}.` : S.anfitrion ? '¡Cascos en juego! Quien gane la copa se los lleva.' : `Cascos en juego. Esperando a que ${S.nombre(S.lista()[0])} empiece…`); return; } const a = Math.ceil(S.quedan() / 1000), n = S.lista().length;
    dice(corren ? 'Hay una carrera en marcha. Entras en la siguiente.' : a ? `La carrera empieza en ${a}` : S.anfitrion ? n < 2 ? S.h.pub ? 'Esperando pilotos… Puedes empezar ya contra la máquina.' : 'Di estos números a tus amigos para que entren.' : '¡Ya sois ' + n + '! Cuando queráis, a correr.' : `Esperando a que ${S.nombre(S.lista()[0])} empiece…`); };

  function puntos() {
    const r = S.res(); if (!r) return; const fin = S.final(), l = fin ? copaDe(r.orden) : r.orden, t1 = Math.min(...r.orden.map(x => x.t || 1e9)), yo = l.findIndex(x => x.id === S.id);
    pon(fin ? 'copa' : 'puntos', cab(fin ? yo === 0 ? '¡Campeón de la copa!' : `Gana la copa ${esc(S.nombre(l[0].id))}` : yo === 0 ? '¡Has ganado la carrera!' : yo > 0 ? `Has quedado ${yo + 1}.º` : 'Resultado', fin ? '' : `Carrera ${S.num()} de ${CARRERAS}`)
      + `<ol class="ln-orden">${l.map((x, i) => `<li class="${x.id === S.id ? 'yo' : ''}" style="--i:${i}"><b>${i + 1}.º</b><canvas data-id="${esc(x.id)}"></canvas><span>${esc(x.id === S.id ? 'Tú' : S.nombre(x.id))}</span><small>${marca(x, t1)}</small><em>+${x.p}</em><strong>${x.tot} <small>puntos</small></strong></li>`).join('')}</ol>`
      + `<div class="ln-pie"><p class="ln-premio">${premio || ''}</p>${S.anfitrion ? `<button class="ln-ya">${fin ? S.h.bote ? '◀ A la sala' : '▶ Otra copa' : '▶ Siguiente'}</button>` : ''}</div><p class="ln-msg" role="status" aria-live="polite"></p>`);
    if (botin) { const d = document.createElement('div'); d.className = 'ln-botin'; d.innerHTML = botin.gano ? `<b>${botin.gano.length > 1 ? '¡Estos cascos ya son tuyos!' : '¡Este casco ya es tuyo!'}</b>${botin.gano.map(() => '<canvas></canvas>').join('')}` : `<b>${esc(botin.quien)} se lleva tu casco. ¡Gánaselo en la próxima!</b><canvas></canvas>`; q('.ln-orden').after(d); d.querySelectorAll('canvas').forEach((c, i) => pintaCasco(c, botin.gano ? botin.gano[i].dis : o.guardado.cascos[botin.pierdo] || {})); }
    cascos(); if (S.anfitrion) q('.ln-ya').onclick = () => { sfx('click'); fin && S.h.bote ? S.vuelve() : S.empieza(); }; sigue();
  }
  const sigue = () => { if (!S) return; const a = Math.ceil(S.sigue() / 1000), c = S.lista()[0]; dice(S.final() ? S.anfitrion ? '¿Otra?' : `Espera: ${S.nombre(c)} puede empezar otra copa.` : a ? `La carrera ${S.num() + 1} empieza en ${a}` : 'Preparando la siguiente…'); };

  function cambia(que) {
    if (!vivo) return;
    if (que === 'fuera') { quita(); const c = S?.mando || '', H = S?.herencia; if (H) { o.cascos({ gano: [H] }); S = null; T?.cierra(); T = null; turno++; o.para(); entrada(`${esc(c)} se ha ido a mitad de la copa. ¡Te quedas con su casco!`); return; } S = null; T?.cierra(); T = null; publica = false; turno++; o.para(); entrada(c ? `${esc(c)} ha cerrado la sala.` : 'Se ha cerrado la sala.'); return; }
    if (!S) return; // todavía entrando
    if (que === 'solo') { quita(); o.para(); const b = S.cobra(), n = b?.gano?.length; if (n) o.cascos(b); S.vuelve(); sala(); // los demás se han ido
      const d = document.createElement('div'); d.className = 'ln-aviso'; d.setAttribute('role', 'alertdialog'); d.innerHTML = `<p>${n ? `Los demás se han ido. ¡Ganas la copa y ${n > 1 ? 'sus cascos' : 'su casco'}!` : 'Los demás han perdido la conexión. La copa se anula y cada uno conserva su casco.'}</p><div>${n ? b.gano.map(() => '<canvas></canvas>').join('') : ''}</div><button class="ln-ya">Vale</button>`; box.appendChild(d); d.onclick = e => e.stopPropagation(); d.querySelectorAll('canvas').forEach((c, i) => pintaCasco(c, b.gano[i].dis)); d.querySelector('button').onclick = () => { sfx('click'); d.remove(); }; return; }
    if (que === 'carrera') { quita(); botin = null; if (!o.deja()) { cierra(); return; } premio = null; P.hidden = true; vista = 'carrera'; haptic(30); o.corre(S.carrera, S); return; }
    if (que === 'res') { const r = S.res(), l = S.final() ? copaDe(r.orden) : null; premio = o.acaba(r.orden, r.orden.findIndex(x => x.id === S.id) + 1, l ? l.findIndex(x => x.id === S.id) + 1 : 0); botin = S.cobra(); if (botin && (botin.gano ? !botin.gano.length : !botin.pierdo)) botin = null; if (botin) o.cascos(botin); puntos(); return; }
    if (vista === 'copa' && !S.h?.car) { sala(); return; } // otra vuelta a la sala, para volver a elegir casco
    if (vista === 'sala') { const d = document.activeElement?.dataset?.d; sala(); if (d) q(`[data-d="${d}"]`)?.focus();  T?.di(); }
  }
  // Si se sale del juego sin pasar por aquí, la sala también se entera
  const iv = setInterval(() => { if (!box.isConnected) { cierra(); return; } if (vista === 'sala') espera(S?.corriendo()); else if (vista === 'puntos' || vista === 'copa') sigue(); }, 500);
  entrada(); return { cierra };
}
