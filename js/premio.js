// Reloj del premio: se carga en Friends Stars. Gasta los minutos ganados, respeta el límite diario de la familia y avisa antes de parar.
import { load, save, tiempoFs, gastaFs } from './progress.js';

const PASO = 10; // segundos
const min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`;

// Lo que dice la pantalla de parar: { titulo, texto, boton }
export function alParar({ guardados, tope }) {
  if (!tope) return { titulo: '¡Tiempo de premio terminado!', texto: 'Haz una misión o una lección y gana más minutos.', boton: 'Ganar más minutos' };
  const n = Math.ceil(guardados);
  return { titulo: '¡Por hoy ya está!', texto: `Ya has jugado el tiempo de hoy. ${n ? `${n === 1 ? 'Te queda' : 'Te quedan'} ${min(n)} para otro día.` : 'Mañana puedes volver.'}`, boton: 'Volver a Learn and Play' };
}

function pantalla(t) {
  if (document.getElementById('lp-lock')) return;
  const { titulo, texto, boton } = alParar(t), d = document.createElement('div');
  d.id = 'lp-lock'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', titulo);
  d.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(23,32,79,.94);color:#fff;display:flex;overflow:auto;padding:16px;font-family:system-ui,sans-serif;text-align:center';
  d.innerHTML = `<div style="margin:auto;max-width:560px"><div style="font-size:clamp(36px,14vh,72px);line-height:1">⭐</div><h1 style="font-size:clamp(26px,6vw,40px);line-height:1.1;margin:10px 0">${titulo}</h1><p style="font-size:20px;line-height:1.35;margin:0 0 20px">${texto}</p><a href="../" style="display:inline-block;background:#ffd166;color:#17324f;font-weight:900;font-size:20px;text-decoration:none;padding:14px 26px;border-radius:16px">${boton}</a></div>`;
  document.body.appendChild(d);
  d.querySelector('a').focus({ preventScroll: true });
}
function aviso(texto) {
  const d = document.createElement('div');
  d.setAttribute('role', 'status'); d.textContent = texto;
  d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:99999;background:#ffd166;color:#17324f;font:900 18px system-ui,sans-serif;padding:10px 18px;border-radius:999px;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.3)';
  document.body.appendChild(d); setTimeout(() => d.remove(), 6000);
}

export function reloj() {
  const cartel = document.getElementById('lp-stars'); let avisado = false;
  const mira = p => {
    const t = tiempoFs(p);
    if (cartel) cartel.textContent = `· ⏱️ ${Math.ceil(t.hoy)} min${t.limite ? ' hoy' : ' de premio'}`;
    if (!t.hoy) { pantalla(t); return false; }
    if (!avisado && t.hoy <= 1) { avisado = true; aviso('Queda 1 minuto. ¡Ve acabando!'); }
    return true;
  };
  const p = load(); save(p); // la primera vez deja apuntados los 5 minutos de bienvenida
  if (!mira(p)) return;
  const id = setInterval(() => {
    if (document.hidden) return; // con el juego en segundo plano no se gasta tiempo
    const p = load(); gastaFs(p, PASO / 60); save(p);
    if (!mira(p)) clearInterval(id);
  }, PASO * 1000);
}
if (typeof document !== 'undefined' && document.getElementById('lp-back')) reloj();
