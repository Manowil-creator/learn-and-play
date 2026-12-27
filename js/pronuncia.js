// Hablar en inglés (v4.31): el niño dice una frase y la app le marca, palabra a palabra, cuáles se han entendido y cuál repetir.
// Solo con el micrófono activado por un adulto. Si el navegador no sabe reconocer la voz, se graba para que se oiga y compare; la grabación no se guarda ni se envía.
import { speak, calla } from './speech.js';
import { icon } from './art.js';
import { sfx } from './audio.js';

// ---------- Comparar lo dicho con la frase ----------
const JUNTAS = { "i'm": 'i am', "what's": 'what is', "it's": 'it is', "he's": 'he is', "she's": 'she is', "that's": 'that is', "there's": 'there is', "where's": 'where is', "who's": 'who is', "how's": 'how is', "let's": 'let us', "you're": 'you are', "we're": 'we are', "they're": 'they are', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', cannot: 'can not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "won't": 'will not', "i've": 'i have', "we've": 'we have', "you've": 'you have', "they've": 'they have', "i'll": 'i will', "we'll": 'we will', "you'll": 'you will', "it'll": 'it will', "i'd": 'i would', "haven't": 'have not', "hasn't": 'has not', "shouldn't": 'should not', "couldn't": 'could not', "mustn't": 'must not' };
const NUMEROS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '), DECENAS = { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'hundred' };
// Suenan igual: el reconocedor puede escribir cualquiera
const IGUALES = ['to two too', 'for four', 'their there', 'its it', 'right write', 'sea see', 'red read', 'blue blew', 'son sun', 'by bye buy', 'hour our', 'know no', 'eight ate', 'one won', 'here hear', 'flour flower', 'meet meat', 'new knew', 'week weak', 'colour color', 'favourite favorite', 'grey gray', 'mum mom', 'hi high', 'would wood', 'where wear', 'whose who', 'ok okay', 'theatre theater', 'metre meter', 'pip pep pipe', 'fog frog'];
const GRUPO = new Map(IGUALES.flatMap((l, i) => l.split(' ').map(w => [w, i])));
const sueltas = s => (String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/(\d+)/g, n => NUMEROS[n] || DECENAS[n] || n).match(/[a-z0-9']+/g) || []).map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean);
const abre = w => (JUNTAS[w] || w.replace(/'s$/, '')).split(' ');
// Un cambio de letra en una palabra de cuatro o más se perdona: es acento, no otra palabra
function cerca(a, b) {
  if (a === b || (GRUPO.has(a) && GRUPO.get(a) === GRUPO.get(b))) return true;
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
// Qué palabras de la frase están en lo dicho, en su orden
function casan(suyas, dichas) {
  const n = suyas.length, m = dichas.length, T = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = Math.max(T[i + 1][j], T[i][j + 1], cerca(suyas[i], dichas[j]) ? 1 + T[i + 1][j + 1] : 0);
  const si = Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (cerca(suyas[i], dichas[j]) && T[i][j] === 1 + T[i + 1][j + 1]) { si[i] = true; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; }
  return si;
}
// oidas: lo que ha entendido el navegador, con sus alternativas. Devuelve la mejor: { palabras: [{ t, ok }], parte: de 0 a 1, oido }
export function compara(frase, oidas) {
  const trozos = String(frase).replace(/["“”]/g, '').split(/\s+/).filter(t => /[a-z0-9]/i.test(t)), suyas = trozos.map(t => sueltas(t).flatMap(abre)), plano = suyas.flat();
  let mejor = null;
  for (const oido of oidas.length ? oidas : ['']) {
    const si = casan(plano, sueltas(oido).flatMap(abre)); let k = 0;
    const palabras = trozos.map((t, i) => { const l = si.slice(k, k += suyas[i].length); return { t, ok: l.filter(Boolean).length * 2 >= l.length }; }), parte = palabras.length ? palabras.filter(x => x.ok).length / palabras.length : 0;
    if (!mejor || parte > mejor.parte) mejor = { palabras, parte, oido };
  }
  return mejor;
}
export const BIEN = .8, VALE = .6, POCO = .35; // con ocho de cada diez palabras se le entiende bien; con seis, vale; con menos de un tercio no se marca nada: verlo todo mal desanima y no enseña

// ---------- El micrófono ----------
const SR = () => typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
const permitido = () => localStorage.getItem('lp-micro') === '1';
const graba = () => typeof MediaRecorder !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
let sinReconocer = false; // este navegador dice que reconoce la voz, pero no le dejan: desde la primera vez, se graba
export const modoMicro = () => !permitido() ? '' : SR() && !sinReconocer ? 'reconoce' : graba() ? 'graba' : '';
// Escucha una frase. Devuelve lo entendido, con sus alternativas; [] si no ha oído nada, o lanza el error si no puede escuchar
export function escucha(lang = 'en-GB') {
  calla();
  return new Promise((si, no) => {
    const r = new (SR())(); let l = [];
    r.lang = lang; r.interimResults = false; r.maxAlternatives = 4;
    r.onresult = e => { l = [...e.results[0]].map(a => a.transcript); si(l); };
    r.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return si([]); if (/not-allowed|service|language/.test(e.error)) sinReconocer = true; no(e.error); };
    r.onend = () => si(l);
    r.start();
  });
}
// Graba hasta que se llama a para() o pasan ocho segundos. Devuelve { para, audio: la dirección de lo grabado }
async function grabacion() {
  calla();
  const s = await navigator.mediaDevices.getUserMedia({ audio: true }), r = new MediaRecorder(s), l = [];
  r.ondataavailable = e => { if (e.data.size) l.push(e.data); };
  const audio = new Promise(si => { r.onstop = () => { clearTimeout(t); s.getTracks().forEach(x => x.stop()); si(URL.createObjectURL(new Blob(l, { type: r.mimeType }))); }; }), t = setTimeout(() => r.state !== 'inactive' && r.stop(), 8000);
  r.start();
  return { para: () => r.state !== 'inactive' && r.stop(), audio };
}

// ---------- La pantalla: la frase, el micrófono y lo que ha salido ----------
const limpia = t => t.replace(/^[^a-z0-9]+|[^a-z0-9']+$/gi, '');
const seguras = s => String(s).replace(/[<>&"]/g, '');
const valora = r => r.parte >= BIEN ? r.palabras.every(x => x.ok) ? '¡Se te entiende muy bien!' : '¡Se te entiende muy bien! Solo falta lo marcado.' : r.parte >= VALE ? '¡Casi todo! Escucha lo marcado y prueba otra vez.' : 'Escúchala despacio y prueba otra vez, o sigue.';
// inicial: lo que ya ha dicho, si viene de contestar hablando
// caja: dónde se pinta. al({ parte, oido }) se llama tras cada intento reconocido
export function pronuncia(caja, frase, { al = () => {}, escuchar = true, inicial = null } = {}) {
  const dicha = frase.replace(/"/g, ''); let ultima = '', ocupado = false, corta = null;
  const suelta = () => { if (ultima) { URL.revokeObjectURL(ultima); ultima = ''; } };
  function pinta(r = null, msg = '') {
    const modo = modoMicro(), falta = r ? r.palabras.filter(x => !x.ok) : [];
    caja.innerHTML = `<div class="pronuncia"><p class="pr-frase" lang="en">${r ? r.palabras.map(x => `<span class="${x.ok ? 'si' : 'no'}">${seguras(x.t)}</span>`).join(' ') : seguras(dicha)}</p>
      ${falta.length && falta.length <= 3 ? `<div class="row pr-falta"><span>Repite:</span>${falta.map(x => `<button data-pal="${seguras(limpia(x.t))}" lang="en">${icon('speaker')} ${seguras(limpia(x.t))}</button>`).join('')}</div>` : ''}
      <div class="row">${escuchar ? `<button class="pr-oye">${icon('speaker')} Escuchar</button>` : ''}${modo ? `<button class="pr-mic">${icon('microphone')} ${r || ultima ? 'Otra vez' : modo === 'graba' ? 'Grabarme' : 'Hablar'}</button>` : ''}${ultima ? `<button class="pr-mia">${icon('headphone')} Oírme</button>` : ''}</div><p class="pr-msg" role="status" aria-live="polite">${msg}</p></div>`;
    const $ = s => caja.querySelector(s);
    if ($('.pr-oye')) $('.pr-oye').onclick = () => speak(dicha, 'en-GB');
    caja.querySelectorAll('[data-pal]').forEach(b => { b.onclick = () => speak(b.dataset.pal, 'en-GB'); });
    if ($('.pr-mia')) $('.pr-mia').onclick = () => { calla(); new Audio(ultima).play().catch(() => {}); };
    if (modo) $('.pr-mic').onclick = () => modo === 'graba' ? grabame() : habla();
  }
  const di = t => { const m = caja.querySelector('.pr-msg'); if (m) m.textContent = t; }, sigue = () => caja.isConnected;
  async function habla() {
    if (ocupado) return; ocupado = true; di('Te escucho…'); caja.querySelector('.pr-mic').classList.add('oyendo');
    try {
      const l = await escucha(); if (!sigue()) return;
      if (!l.length) return pinta(null, 'No te he oído. Acércate un poco y prueba otra vez.');
      const r = compara(dicha, l); pinta(r.parte < POCO ? null : r, valora(r)); if (r.parte >= VALE) sfx('good'); al(r);
    } catch { if (sigue()) pinta(null, modoMicro() === 'graba' ? 'Aquí no puedo entenderte, pero puedes grabarte y oírte.' : 'Ahora no puedo escucharte. Dilo en voz alta y sigue.'); }
    finally { ocupado = false; }
  }
  async function grabame() {
    if (corta) return corta(); if (ocupado) return; ocupado = true;
    try {
      const g = await grabacion(), b = caja.querySelector('.pr-mic'); corta = g.para;
      if (!sigue()) { g.para(); URL.revokeObjectURL(await g.audio); return; }
      b.classList.add('oyendo'); b.innerHTML = `${icon('microphone')} Ya está`; di('Grabando… Di la frase.');
      const a = await g.audio; if (!sigue()) return URL.revokeObjectURL(a);
      suelta(); ultima = a; pinta(null, 'Escúchate y compárate con Emma. ¿Suena parecido?');
    } catch { if (sigue()) di('Ahora no puedo usar el micrófono. Dilo en voz alta y sigue.'); }
    finally { ocupado = false; corta = null; }
  }
  pinta(inicial, inicial ? valora(inicial) : '');
}

// ---------- Para la familia: comprobar si este móvil entiende al niño ----------
export const PRUEBAS = ['Hello! My name is Star.', 'I like red apples.', 'The cat is under the table.', 'Can I have some water, please?', 'My favourite colour is green.'];
export function probarMicro(el, salir) {
  let i = 0, bien = 0, todas = 0, mejor = null;
  const marco = h => { el.innerHTML = `<section class="game-screen viaje prueba-mic"><div class="hud"><button class="ghost" id="pm-x" aria-label="Salir">✕</button><span>Probar el micrófono</span><span>${Math.min(i + 1, PRUEBAS.length)} de ${PRUEBAS.length}</span></div>${h}</section>`; el.querySelector('#pm-x').onclick = () => { calla(); salir(); }; window.scrollTo({ top: 0 }); };
  function frase() {
    mejor = null;
    marco(`<h2>Que la diga el niño o la niña</h2><p class="hint">Primero la escucha y luego la dice, a un palmo del móvil.</p><div class="pm-caja"></div><p class="hint pm-oido"></p><button class="play-big pm-sig">Siguiente ▶</button>`);
    pronuncia(el.querySelector('.pm-caja'), PRUEBAS[i], { al: r => { if (!mejor || r.parte > mejor.parte) mejor = r; el.querySelector('.pm-oido').textContent = `El móvil ha entendido: «${r.oido}»`; } });
    el.querySelector('.pm-sig').onclick = () => { if (mejor) { bien += mejor.palabras.filter(x => x.ok).length; todas += mejor.palabras.length; } i++; i < PRUEBAS.length ? frase() : final(); };
  }
  function final() {
    const pct = todas ? Math.round(100 * bien / todas) : 0;
    const t = !todas ? 'Este navegador no ha reconocido ninguna frase. En la app podrá grabarse y oírse, o decirlo en voz alta y seguir.' : pct >= 80 ? 'Entiende bien su voz: puede usarlo para hablar en inglés.' : pct >= 60 ? 'Entiende bastante. Funcionará mejor en un sitio sin ruido y cerca del móvil.' : 'Le entiende poco. No es culpa suya: a estos sistemas les cuestan las voces infantiles. Mejor apagarlo, y que lo diga en voz alta y siga.';
    marco(`<h2>${todas ? `Ha entendido ${bien} de ${todas} palabras: ${pct} %` : 'No ha funcionado aquí'}</h2><p class="resumen">${t}</p><button class="play-big pm-fin">Volver a Familia</button>`);
    el.querySelector('.pm-fin').onclick = salir;
  }
  frase();
}
