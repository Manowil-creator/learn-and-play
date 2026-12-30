// Versión nueva (v4.61): al abrir la app, al volver a ella y al entrar en un menú pregunta a la web si hay una más nueva (version.json).
// Si se está en un menú, se pone sola. Si se está jugando o en Familia, no corta nada: sale un aviso con un botón al volver al menú.
const ESPERA = 600000, CLAVE = 'lp-puesta'; // diez minutos entre intentos: la web tarda un poco en repartir los archivos nuevos
const partes = v => /^\d+\.\d+\.\d+$/.test(v) ? v.split('.').map(Number) : null;
export function masNueva(hay, mia) {
  const a = partes(hay), b = partes(mia); if (!a || !b) return false;
  const i = a.findIndex((x, k) => x !== b[k]); return i >= 0 && a[i] > b[i];
}
let nueva = '';
export const hayNueva = () => nueva;
export async function busca(mia) {
  try { const r = await fetch('version.json', { cache: 'no-store' }), v = r.ok && (await r.json()).version; if (masNueva(v, mia)) nueva = v; } catch { /* sin conexión: otro día */ }
  return nueva;
}
// Si ya se ha recargado para ponerla y sigue sin llegar, se espera: así nunca recarga sin parar
const probada = () => { try { const [v, t] = (sessionStorage.getItem(CLAVE) || '').split('|'); return v === nueva && Date.now() - t < ESPERA; } catch { return true; } };
export function pon() {
  try { sessionStorage.setItem(CLAVE, `${nueva}|${Date.now()}`); } catch { /* sin memoria no se recarga sola */ }
  document.body.insertAdjacentHTML('beforeend', '<div class="v-pone" role="status"><b>Poniendo lo nuevo…</b></div>');
  setTimeout(() => location.reload(), 600);
}
export const avisoHtml = () => nueva && !probada() ? '<div class="v-nueva" role="status"><p><b>¡Hay cosas nuevas!</b> Tu progreso no se pierde.</p><button id="v-pon">Actualizar</button></div>' : '';
export const avisoActivo = caja => { const b = caja.querySelector('#v-pon'); if (b) b.onclick = pon; };
// libre(): se está en un menú y no se corta nada. pinta(): se vuelve a pintar la pantalla para que salga el aviso
export function vigila(mia, libre, pinta) {
  let ultima = 0;
  const mira = async sola => {
    if (document.hidden || Date.now() - ultima < (sola ? 30000 : 300000)) return; // en los menús, como mucho cada cinco minutos
    ultima = Date.now();
    if (!await busca(mia) || probada() || document.hidden) return;
    if (sola && libre()) pon(); else pinta();
  };
  document.addEventListener('visibilitychange', () => mira(true));
  addEventListener('online', () => mira(true));
  mira(true);
  return () => mira(false);
}
