// El reloj del tiempo de juego (v4.63): lo llevan los juegos de la pestaña Jugar (js/fun.js y js/moda-juego.js) y Friends Stars, que carga este archivo.
// Gasta los minutos ganados, respeta lo que ha decidido la familia (límite al día y si va antes la sesión), avisa y, al acabarse, deja terminar la partida.
import { load, save, tiempoFs, gastaFs, noPuede } from './progress.js';

const PASO = 10, PRORROGA = 180; // segundos: cada cuánto se apunta, y cuánto puede durar aún la partida empezada
const min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`;

// Lo que dice la pantalla de parar: { titulo, texto, boton, ir }. ir: 'home' (la sesión), 'ganar' (los talleres) o '' (solo salir)
export function alParar({ guardados = 0, tope = false, sesion = false }) {
  if (sesion) return { titulo: 'Primero, la sesión de hoy', texto: 'Cuando la acabes, ¡a jugar!', boton: 'Ir a la sesión', ir: 'home' };
  if (!tope) return { titulo: '¡Se acabó el tiempo de juego!', texto: 'Resuelve un enigma o ayuda al robot y gana más minutos.', boton: 'Ganar más minutos', ir: 'ganar' };
  const n = Math.ceil(guardados);
  return { titulo: '¡Por hoy ya está!', texto: `Ya has jugado el tiempo de hoy. ${n ? `${n === 1 ? 'Te queda' : 'Te quedan'} ${min(n)} para otro día.` : 'Mañana puedes volver.'}`, boton: 'Salir', ir: '' };
}

// donde: la caja del juego (a pantalla completa solo se ve lo que hay dentro). acaba(ir): se ha tocado un botón
export function pantallaParar(donde, por, t, acaba) {
  if (document.getElementById('lp-lock')) return;
  const { titulo, texto, boton, ir } = alParar({ ...t, sesion: por === 'sesion' }), d = document.createElement('div');
  d.id = 'lp-lock'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', titulo);
  d.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(23,32,79,.94);color:#fff;display:flex;overflow:auto;padding:16px;font-family:system-ui,sans-serif;text-align:center;touch-action:auto';
  const b = 'display:inline-block;margin:6px;border:0;font:900 20px system-ui,sans-serif;padding:14px 26px;border-radius:16px;min-height:56px;cursor:pointer;';
  d.innerHTML = `<div style="margin:auto;max-width:560px"><div style="font-size:clamp(36px,14vh,72px);line-height:1">⭐</div><h1 style="font-size:clamp(26px,6vw,40px);line-height:1.1;margin:10px 0;color:#fff">${titulo}</h1><p style="font-size:20px;line-height:1.35;margin:0 0 16px">${texto}</p><button data-ir="${ir}" style="${b}background:#ffd166;color:#17324f">${boton}</button>${ir ? `<button data-ir="" style="${b}background:#fff;color:#17324f">Salir</button>` : ''}</div>`;
  d.onclick = d.onkeydown = d.onpointerdown = e => e.stopPropagation(); // que los toques y las teclas no lleguen al juego
  d.querySelectorAll('button').forEach(x => { x.onclick = e => { e.stopPropagation(); d.remove(); acaba(x.dataset.ir); }; });
  donde.appendChild(d); d.querySelector('button').focus({ preventScroll: true });
}
function aviso(donde, texto) {
  const d = document.createElement('div');
  d.setAttribute('role', 'status'); d.textContent = texto;
  d.style.cssText = 'position:fixed;left:50%;top:72px;transform:translateX(-50%);z-index:99999;background:#ffd166;color:#17324f;font:900 18px system-ui,sans-serif;padding:10px 18px;border-radius:999px;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.3);text-align:center;width:max-content;max-width:90vw';
  donde.appendChild(d); setTimeout(() => d.remove(), 6000);
}

// Lleva la cuenta mientras un juego está abierto.
// caja: dónde salen los avisos; vivo(): sigue abierto; corre(): cuenta el tiempo (en pausa, no); libre(): no hay partida a medias;
// alAcabar({ titulo, texto }): va a salir la pantalla de parar; acaba(ir): su botón; pinta(t): el tiempo que queda.
// Devuelve { deja }: deja() dice si puede empezar otra partida y, si no, saca la pantalla de parar
export function cuentaTiempo({ caja, vivo, corre = () => true, libre = () => false, alAcabar = () => {}, acaba, pinta = () => {} }) {
  const quien = localStorage.getItem('learn-and-play-profile') || ''; let suma = 0, extra = 0, fin = false, avisado = false, dicho = false, id = 0;
  const suyo = () => (localStorage.getItem('learn-and-play-profile') || '') === quien;
  const apunta = () => { if (suma && suyo()) { const p = load(); gastaFs(p, suma / 60); save(p); } suma = 0; };
  const para = (por, t) => { fin = true; clearInterval(id); alAcabar(alParar({ ...t, sesion: por === 'sesion' })); pantallaParar(caja(), por, t, acaba); return false; };
  const mira = ya => {
    if (fin) return false;
    const p = load(), por = noPuede(p), t = tiempoFs(p); pinta(t);
    if (!por) { extra = 0; dicho = false; if (!avisado && t.hoy <= 1) { avisado = true; aviso(caja(), 'Queda 1 minuto de juego'); } else if (t.hoy > 1) avisado = false; return true; }
    if (ya || libre() || extra >= PRORROGA) return para(por, t);
    if (!dicho) { dicho = true; aviso(caja(), 'Se acabó el tiempo. ¡Termina esta partida!'); }
    return true;
  };
  id = setInterval(() => {
    if (!vivo()) { clearInterval(id); if (!fin) apunta(); return; }
    if (document.hidden || !corre()) return; // en segundo plano, en pausa o respondiendo preguntas no se gasta
    suma++; if (dicho) extra++;
    if (suma >= PASO) { apunta(); mira(false); }
  }, 1000);
  return { deja: () => { apunta(); return mira(true); } };
}

// Friends Stars es otra página: al parar se vuelve a la app, y js/app.js mira lp-ir para abrir lo que toca
function enFriendsStars() {
  const cartel = document.getElementById('lp-stars'), jugando = () => ['play', 'pause', 'end'].includes(document.body.dataset.scr);
  const p = load(); save(p); // la primera vez deja apuntados los 5 minutos de bienvenida
  cuentaTiempo({ caja: () => document.body, vivo: () => true, libre: () => !jugando(),
    acaba: ir => { try { if (ir === 'ganar') sessionStorage.setItem('lp-ir', ir); } catch {} location.href = '../'; },
    pinta: t => { if (cartel) cartel.textContent = `· ⏱️ ${Math.ceil(t.hoy)} min${t.limite ? ' hoy' : ''}`; } }).deja();
}
if (typeof document !== 'undefined' && document.getElementById('lp-back')) enFriendsStars();
