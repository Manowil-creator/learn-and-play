// Código para entrar en un jugador (v4.64). Lo pone un adulto en Familia, si quiere, para que un hermano no entre en el sitio de otro.
// Es una barrera para niños, no una medida de seguridad fuerte. p.codigo es la huella de los 4 números: viaja con el progreso a la cuenta de familia.
// Quien ya ha entrado sigue dentro hasta que juega otro, se cierra la app o pasa un rato en segundo plano.
import { perfilActual, load } from './progress.js';
import { characterArt } from './characters.js';
import { icon } from './art.js';

const DENTRO = 'lp-dentro', FALLOS = 'lp-cerrojo', MAX = 5, ESPERA = 300000;
export const LARGO = 4;
export const valeCodigo = s => new RegExp(`^\\d{${LARGO}}$`).test(s);
const huella = s => { let h = 2166136261; for (const c of 'jugador·' + s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h.toString(36); };
export const conCodigo = p => !!p.codigo;
export const esCodigo = (p, s) => conCodigo(p) && huella(s) === p.codigo;
// Cambia p; quien llama lo guarda. Sin código válido, lo quita
export function ponCodigo(p, s) { if (valeCodigo(s)) p.codigo = huella(s); else delete p.codigo; }

// ---- Quién está dentro ahora ----
export const entra = (id = perfilActual()) => sessionStorage.setItem(DENTRO, 'j' + id);
export const sal = () => sessionStorage.removeItem(DENTRO);
export const cerrado = (id = perfilActual(), p = load()) => conCodigo(p) && sessionStorage.getItem(DENTRO) !== 'j' + id;

// ---- Cinco fallos seguidos y hay que esperar cinco minutos, cada jugador por su lado ----
const lee = () => { try { const o = JSON.parse(localStorage.getItem(FALLOS)); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch { return {}; } };
const deJugador = (o, id) => { const x = o['j' + id]; return x && typeof x === 'object' ? x : {}; };
export const espera = id => Math.max(0, (+deJugador(lee(), id).hasta || 0) - Date.now());
// Devuelve 'si', 'no' o 'espera'
export function prueba(id, p, s) {
  if (espera(id)) return 'espera';
  const o = lee(), k = 'j' + id, n = (+deJugador(o, id).n || 0) + 1, bien = esCodigo(p, s);
  if (bien) delete o[k]; else o[k] = n >= MAX ? { hasta: Date.now() + ESPERA } : { n };
  localStorage.setItem(FALLOS, JSON.stringify(o));
  return bien ? 'si' : n >= MAX ? 'espera' : 'no';
}
const perdona = id => { const o = lee(); delete o['j' + id]; localStorage.setItem(FALLOS, JSON.stringify(o)); };

// ---- La pantalla: un teclado grande, que también se puede usar con las teclas ----
// x: el jugador (de perfiles()); dentro(): ha dicho bien el código o lo ha abierto un adulto; volver(): atrás
export function pideCodigo(app, x, personaje, dentro, volver) {
  let s = '', quieto = false;
  const tecla = n => `<button data-n="${n}">${n}</button>`;
  app.innerHTML = `<section class="quien cerrojo" aria-labelledby="cj-t"><div class="cj-quien">${characterArt(personaje, '')}<h1 id="cj-t" tabindex="-1">${x.nombre}</h1></div>
    <div class="cj-pon"><p class="cj-pide">${icon('lock')} Pon tu código</p><p class="cj-puntos" aria-hidden="true">${'<i></i>'.repeat(LARGO)}</p><p id="cj-msg" role="status" aria-live="polite"></p>
    <div class="cj-teclas" role="group" aria-label="Números">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(tecla).join('')}<span></span>${tecla(0)}<button id="cj-borra" aria-label="Borrar el último número">⌫</button></div></div>
    <p class="cj-pie"><button id="cj-x" class="ghost">Volver</button><button id="cj-olv" class="ghost">${icon('family')} No me acuerdo</button></p></section>`;
  const $ = q => app.querySelector(q), di = t => { $('#cj-msg').textContent = t; }, aqui = () => !!$('.cerrojo');
  const puntos = () => app.querySelectorAll('.cj-puntos i').forEach((i, k) => i.classList.toggle('si', k < s.length));
  const minutos = () => { const m = Math.ceil(espera(x.id) / 60000); return `Espera ${m === 1 ? '1 minuto' : `${m} minutos`} o pide ayuda a un adulto.`; };
  const fuera = f => { document.removeEventListener('keydown', teclas); f(); };
  const abre = () => fuera(() => { entra(x.id); dentro(); });
  function pulsa(n) {
    if (quieto) return; if (espera(x.id)) return di(minutos());
    s += n; di(''); puntos(); if (s.length < LARGO) return;
    const r = prueba(x.id, x.p, s); quieto = true;
    // Un momento para que se vea el último punto
    setTimeout(() => { if (!aqui()) return; quieto = false; s = ''; if (r === 'si') return abre(); puntos(); di(r === 'espera' ? minutos() : 'Ese no es. Prueba otra vez.'); }, 200);
  }
  const borra = () => { if (quieto) return; s = s.slice(0, -1); puntos(); };
  function teclas(e) {
    if (!aqui()) return document.removeEventListener('keydown', teclas);
    if (document.querySelector('[role=dialog]') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^\d$/.test(e.key)) pulsa(e.key); else if (e.key === 'Backspace') borra(); else if (e.key === 'Escape') fuera(volver);
  }
  document.addEventListener('keydown', teclas);
  app.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => pulsa(b.dataset.n); });
  $('#cj-borra').onclick = borra; $('#cj-x').onclick = () => fuera(volver);
  $('#cj-olv').onclick = async () => { if (await window.LPPadres.pedir(`Para abrir el sitio de ${x.nombre} sin su código. En Familia, Jugadores, podéis ponerle otro.`)) { perdona(x.id); abre(); } };
  if (espera(x.id)) di(minutos());
  window.scrollTo({ top: 0 }); $('#cj-t').focus({ preventScroll: true });
}
