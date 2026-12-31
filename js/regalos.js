// Los premios de la familia (v4.67): tiempo extra, el reto de la semana y el día libre. Las cuentas están en progress.js; aquí, lo que se ve.
// La familia los pone en Familia > Jugadores; el niño los encuentra en Hoy y en Jugar, y los abre él.
import { load, save, perfiles, saveDe, tiempoFs, localDay, primero, planHoy, diaLibre, MIN_REGALO, regalos, regala, quitaRegalo, sinAbrir, abreRegalos, RETO_N, RETO_M, retoDe, estadoReto } from './progress.js';
import { filaAjuste } from './familia.js';
import { avisa } from './voz.js';
import { sfx } from './audio.js';
import { icon } from './art.js';
import * as nube from './nube.js';

const min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`;
// Por qué: lo que elige la familia y lo que se le dice al niño
export const POR = {
  bien: ['Buen trabajo', '¡Qué buen trabajo!'], animo: ['Por esforzarse', '¡Te has esforzado mucho!'], ayuda: ['Por ayudar en casa', '¡Gracias por ayudar en casa!'],
  finde: ['Fin de semana', '¡Es fin de semana!'], fiesta: ['Un día especial', '¡Hoy es un día especial!'], si: ['Porque sí', '¡Porque te queremos!'],
  reto: ['Reto de la semana', '¡Has superado el reto de la semana!'],
};
let elige = { m: 15, q: 'bien' }; // lo marcado antes de darlo

// ---- Lo que ve la familia ----
const cuando = d => d === localDay() ? 'hoy' : d === localDay(-1) ? 'ayer' : new Date(d + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
const boton = (dato, v, si, grande, chico) => `<button class="age ${si ? 'selected' : ''}" data-${dato}="${v}" aria-pressed="${si}"><strong>${grande}</strong>${chico ? `<span>${chico}</span>` : ''}</button>`;
export function premiosHtml(p, nombre, otros = 0) {
  const t = tiempoFs(p), quedan = Math.ceil(t.regalo), l = Object.entries(regalos(p)).reverse().slice(0, 5), r = estadoReto(p), libre = diaLibre(p);
  return `<details id="regalar" class="age-picker">${filaAjuste('gift', 'Tiempo extra', quedan ? `Le quedan ${min(quedan)}` : 'Dar minutos de regalo', 'Dar')}
    <p id="rg-m">¿Cuánto?</p><div class="row limites" role="group" aria-labelledby="rg-m">${MIN_REGALO.map(n => boton('regalo-m', n, n === elige.m, n, 'min')).join('')}</div>
    <p id="rg-q">¿Por qué? Se lo diremos al abrirlo.</p><div class="linea-o rg-q" role="group" aria-labelledby="rg-q">${Object.keys(POR).filter(k => k !== 'reto').map(k => `<button data-regalo-q="${k}" aria-pressed="${k === elige.q}"><b>${POR[k][0]}</b></button>`).join('')}</div>
    <p class="row"><button id="regalo-ok">${icon('gift')} Dar ${min(elige.m)} a ${nombre}</button>${otros ? '<button id="regalo-todos" class="ghost">Dar a todos</button>' : ''}</p><p id="regalo-msg" role="status" aria-live="polite"></p>
    ${l.length ? `<ul class="rg-l">${l.map(([id, x]) => `<li><span><b>${min(x.m)}</b> · ${POR[x.q][0]} <small>${cuando(x.d)}, ${x.v ? 'abierto' : 'sin abrir'}</small></span>${x.v ? '' : `<button class="ghost" data-regalo-no="${id}" aria-label="Quitar ${min(x.m)}, ${POR[x.q][0]}">Quitar</button>`}</li>`).join('')}</ul>` : ''}
    <p class="nota">No cuenta para el límite diario: puede usarlo aunque ya haya jugado lo de hoy. Lo que no use se guarda.${primero(p) ? ' Si aún no ha hecho la sesión, dale también el día libre.' : ''}</p></details>
    <details id="reto" class="age-picker">${filaAjuste('trophy', 'Reto de la semana', r ? `${r.n} sesiones, ${min(r.m)}` : 'Sin reto', r ? 'Cambiar' : 'Poner')}
    ${r ? `<p>${r.ganado ? 'Esta semana ya lo ha conseguido.' : `Esta semana lleva ${r.van} de ${r.n}.`}</p>` : '<p>Si acaba varias sesiones en una semana, gana tiempo extra.</p>'}
    <p id="rt-n">Sesiones, de lunes a domingo</p><div class="row reto-o" role="group" aria-labelledby="rt-n">${RETO_N.map(n => boton('reto-n', n, !!r && r.n === n, n)).join('')}</div>
    <p id="rt-m">Premio</p><div class="row reto-o" role="group" aria-labelledby="rt-m">${RETO_M.map(n => boton('reto-m', n, !!r && r.m === n, n, 'min')).join('')}</div>
    ${r ? '<p class="row"><button id="reto-no" class="ghost">Quitar el reto</button></p>' : ''}<p class="nota">Se repite cada semana hasta que lo quites. ${nombre} lo ve en Hoy, y el premio le llega solo.</p></details>
    ${primero(p) && !planHoy(p).hecho ? `<button id="dia-libre" class="inter" role="switch" aria-checked="${libre}"><span>Hoy, día libre: jugar sin hacer la sesión</span><i aria-hidden="true">${libre ? 'Sí' : 'No'}</i></button>` : ''}`;
}
// en, di, guarda, pinta: las ayudas de familia-panel.js
export function premiosActivos({ en, di, guarda, pinta, nombre, yo }) {
  // Si va a otro dispositivo, decir la verdad: si ha salido, si falta internet o si aquí no hay cuenta
  const envia = async t => {
    if (!nube.activada()) return di('#regalo-msg', `${t} Vale solo en este dispositivo. Para que llegue a otro, entrad en los dos con la misma cuenta, en Familia > Ajustes.`);
    di('#regalo-msg', `${t} Enviando a la cuenta…`);
    await nube.alLlegar(() => !!document.querySelector('.parents')).catch(() => {});
    di('#regalo-msg', nube.sinEnviar() ? `${t} Aún no ha salido de este dispositivo: comprueba que hay internet. Se enviará solo al abrir la app.` : `${t} Enviado: en otro dispositivo le saldrá en Hoy, en menos de un minuto.`);
  };
  en('[data-regalo-m]', b => { elige.m = +b.dataset.regaloM; pinta(`[data-regalo-m="${elige.m}"]`); });
  en('[data-regalo-q]', b => { elige.q = b.dataset.regaloQ; pinta(`[data-regalo-q="${elige.q}"]`); });
  en('#regalo-ok', () => guarda(p => regala(p, elige.m, elige.q), '#regalo-ok').then(() => envia(`Hecho: ${min(elige.m)} para ${nombre}.`)));
  en('#regalo-todos', () => { const l = perfiles().filter(x => x.usado); l.forEach(x => { regala(x.p, elige.m, elige.q); saveDe(x.id, x.p); }); pinta('#regalo-todos').then(() => envia(`Hecho: ${min(elige.m)} para cada uno de los ${l.length} jugadores.`)); });
  en('[data-regalo-no]', b => { let si; guarda(p => { si = quitaRegalo(p, b.dataset.regaloNo); }, '#regalo-ok').then(() => di('#regalo-msg', si ? 'Regalo quitado.' : 'Ya lo ha abierto.')); });
  const pon = (x, foco) => guarda(p => { p.reto = { n: 5, m: 30, ...retoDe(p), ...x }; }, foco);
  en('[data-reto-n]', b => pon({ n: +b.dataset.retoN }, `[data-reto-n="${b.dataset.retoN}"]`));
  en('[data-reto-m]', b => pon({ m: +b.dataset.retoM }, `[data-reto-m="${b.dataset.retoM}"]`));
  en('#reto-no', () => guarda(p => { delete p.reto; }, '#reto summary'));
  en('#dia-libre', () => guarda(p => { if (diaLibre(p)) delete p.libre; else p.libre = localDay(); }, '#dia-libre'));
}

// ---- Lo que ve el niño ----
export const avisoRegalo = p => sinAbrir(p).length ? `<button data-ir="regalo" class="aviso-logros rg-aviso">${icon('gift')}<span><b>¡Tienes un regalo!</b><small>Toca para abrirlo</small></span><em>▶</em></button>` : '';
export function retoHtml(p) {
  const r = estadoReto(p); if (!r) return '';
  return `<p class="reto-n">${icon('trophy')} <span>${r.ganado ? '<b>¡Reto de la semana superado!</b>' : `<b>Reto de la semana:</b> ${r.van} de ${r.n} sesiones. Premio: +${r.m} ${icon('stopwatch', 'art-icon', 'minutos de juego')}`}</span></p>`;
}
export function abreRegalo(fin) {
  const p = load(), l = sinAbrir(p); if (!l.length) return fin();
  const total = l.reduce((s, x) => s + x.m, 0), frases = [...new Set(l.map(x => POR[x.q][1]))], solo = l.every(x => x.q === 'reto');
  const titulo = solo ? '¡Premio conseguido!' : '¡Un regalo de tu familia!', texto = `Tienes ${min(total)} más para jugar.`;
  abreRegalos(p); save(p); sfx('win');
  const d = document.createElement('div'); d.className = 'premio'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', titulo);
  d.innerHTML = `<div class="confeti" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<i style="left:${i * 29 % 100}%;background:${['#ffd23f', '#ff5d6c', '#3fa7ff', '#5fd068', '#b67bff'][i % 5]};--t:${2.4 + i % 5 * .4}s;--d:-${i % 7 * .5}s"></i>`).join('')}</div>
    <div class="premio-caja rg-caja"><h2>${titulo}</h2>${icon('gift')}<p class="rg-mas">+${total} ${icon('stopwatch', 'art-icon', 'minutos de juego')}</p>${frases.map(f => `<p><b>${f}</b></p>`).join('')}<p>${texto}</p><button id="regalo-gracias">¡Gracias!</button></div>`;
  document.body.append(d);
  const fuera = () => { d.remove(); fin(); };
  d.onkeydown = e => { if (e.key === 'Escape') fuera(); if (e.key === 'Tab') e.preventDefault(); }; // solo hay un botón
  const b = d.querySelector('#regalo-gracias'); b.onclick = fuera; b.focus({ preventScroll: true });
  avisa([titulo, ...frases, texto]);
}
