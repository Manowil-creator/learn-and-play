import { load, save, localDay, marcarDia, sumarCreditos } from './progress.js';
import { icon as artIcon } from './art.js';
import { speak } from './speech.js';

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => [...a].sort(() => Math.random() - 0.5);

function reward(score, subject) {
  const p = load();
  p.stars += score;
  p.playMinutes = (p.playMinutes || 0) + Math.min(10, score);
  p.played[subject] = (p.played[subject] || 0) + 1;
  marcarDia(p);
  save(p);
  sumarCreditos(score * 2);
  return p;
}

// ---- Motor de lecciones (estilo Duolingo/Smartick) ----
// Barra de progreso, respuesta con explicación y botón Continuar, los fallos vuelven a salir en la misma lección,
// racha de aciertos, nivel adaptativo (mates), repaso de lo fallado en la siguiente lección y meta diaria de 3 lecciones.
const TOTAL = 10, GOAL = 3;
const pick = a => a[rnd(0, a.length - 1)];

const sinHtml = s => String(s).replace(/<[^>]*>/g, '').trim();
// Tema de una pregunta, para decir a la familia qué cuesta en vez de enseñar preguntas sueltas
const TEMAS = {
  maths: [[/mitad|tercio|cuarto/, 'fracciones'], [/^\d+ \+/, 'sumas'], [/^\d+ −/, 'restas'], [/^\d+ ×/, 'tablas de multiplicar'], [/^\d+ ÷/, 'divisiones'], [/./, 'problemas']],
  lengua: [[/sílabas/, 'separar en sílabas'], [/plural/, 'plurales'], [/femenino/, 'femeninos'], [/[Aa]ntónimo/, 'antónimos (contrarios)'], [/[Ss]inónimo/, 'sinónimos'], [/escrita|tilde|signo/, 'ortografía'], [/./, 'gramática']],
  medio: [[/capital/, 'comunidades y capitales'], [/planeta|Luna|Sol /, 'el espacio'], [/planta/, 'las plantas'], [/animal|huevos/, 'los animales'], [/^¿Qué hace|órgano|sentido/, 'el cuerpo humano'], [/./, 'la naturaleza']],
};
export const temaDe = (subject, prompt) => ((TEMAS[subject] || []).find(([re]) => re.test(sinHtml(prompt))) || [0, ''])[1];

// Preguntas falladas que se guardan enteras para repetirlas otro día (solo texto: pueden venir de un archivo importado)
export const clave = q => sinHtml(q.prompt) + '|' + q.correct;
const texto = (v, max = 200) => (typeof v === 'string' || Number.isFinite(v)) && String(v).length <= max && !/[<>]/.test(v);
export function paraRepasar(q) {
  if (!q || typeof q !== 'object' || !Array.isArray(q.options)) return null;
  const r = { prompt: sinHtml(q.prompt), correct: q.correct, options: q.options, why: q.why || '' };
  const ok = r.prompt && texto(r.prompt) && texto(r.correct, 80) && texto(r.why, 300) && r.options.length === 4 && r.options.every(o => texto(o, 80)) && r.options.map(String).includes(String(r.correct));
  return ok ? r : null;
}
export function anotaRepaso(L, subject, falladas, acertadas = new Set()) {
  const m = new Map((L.rep[subject] || []).map(q => [clave(q), q]));
  acertadas.forEach(k => m.delete(k));
  falladas.map(paraRepasar).filter(Boolean).forEach(q => { m.delete(clave(q)); m.set(clave(q), q); });
  L.rep[subject] = [...m.values()].slice(-20);
}

// Estado de aprendizaje guardado en el progreso (se valida: puede venir de un archivo importado)
export function learnState(p) {
  const o = p.learn && typeof p.learn === 'object' && !Array.isArray(p.learn) ? p.learn : {};
  const lvl = {}, miss = {}, hist = {}, rep = {};
  if (o.hist && typeof o.hist === 'object') for (const k of Object.keys(o.hist)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Number.isFinite(o.hist[k])) hist[k] = Math.max(0, Math.min(99, Math.round(o.hist[k])));
  if (o.lvl && typeof o.lvl === 'object') for (const k of Object.keys(o.lvl)) if (/^[a-z]{3,12}$/.test(k) && Number.isFinite(o.lvl[k])) lvl[k] = Math.max(1, Math.min(8, Math.round(o.lvl[k])));
  if (o.miss && typeof o.miss === 'object') for (const k of Object.keys(o.miss)) if (/^[a-z]{3,12}$/.test(k) && Array.isArray(o.miss[k])) miss[k] = o.miss[k].filter(x => typeof x === 'string').map(sinHtml).filter(x => x && x.length <= 160).slice(-20);
  if (o.rep && typeof o.rep === 'object') for (const k of Object.keys(TEMAS)) if (Array.isArray(o.rep[k])) rep[k] = o.rep[k].slice(-20).map(paraRepasar).filter(Boolean);
  return { lvl, miss, rep, hist, day: typeof o.day === 'string' ? o.day : '', n: Number.isFinite(o.n) ? Math.max(0, o.n) : 0 };
}

function quiz(el, back, title, iconKey, source, subject) {
  const gen = !Array.isArray(source) && source.gen;
  const L = learnState(load());
  const startLvl = gen ? (source.level || L.lvl[subject] || source.start || 1) : 0;
  const fixed = !!(gen && source.level); // practicar un nivel concreto: sin adaptación y sin cambiar el nivel guardado
  let lvl = startLvl, bank = [];
  if (!gen) { // primero hasta 3 preguntas falladas en lecciones anteriores
    const m = L.miss[subject] || [], missed = source.filter(q => m.includes(q.prompt)).slice(0, 3);
    bank = [...missed, ...shuffle(source.filter(q => !missed.includes(q)))].slice(0, TOTAL);
  }
  let asked = 0, solved = 0, firstTry = 0, run = 0, badRow = 0, retries = [];
  const wrong = [], falladas = [], okFirst = new Set(), okClaves = new Set();
  const repaso = gen && !fixed ? (L.rep[subject] || []).slice(0, 3) : []; // lo fallado otro día sale primero
  function nextQ() {
    if (retries.length && (retries[0].at <= asked || asked >= TOTAL)) return retries.shift().q;
    if (asked < TOTAL) { asked++; if (repaso.length) return { ...repaso.shift(), otroDia: true }; return gen ? source.gen(lvl) : bank[asked - 1]; }
    return null;
  }
  function render() {
    const q = nextQ();
    if (!q) return finish();
    const opts = shuffle(q.options);
    el.innerHTML = `<section class="game-screen lesson${source.big ? ' big' : ''}"><div class="hud"><span>${artIcon(iconKey)} ${title}${gen ? ' · Nivel ' + lvl : ''}</span><span>${run >= 3 ? artIcon('fire') + ' x' + run + ' · ' : ''}${artIcon('star')} ${firstTry}</span></div><div class="lbar"><i style="width:${Math.round(solved / TOTAL * 100)}%"></i></div>${q.retry ? `<p class="hint">${artIcon('repeat')} Vamos a repetir esta, ¡tú puedes!</p>` : q.otroDia ? `<p class="hint">${artIcon('repeat')} Esta te costó otro día. ¡Seguro que ahora sale!</p>` : ''}<h2>${q.prompt}</h2>${source.big ? `<button id="say" class="say" aria-label="Escuchar la pregunta">${artIcon('speaker')} Escuchar</button>` : ''}${q.hint ? `<p class="hint">${q.hint}</p>` : ''}<div class="answers">${opts.map((o, k) => `<button class="answer" data-i="${k}">${o}</button>`).join('')}</div><div id="feedback" class="fb" role="status" aria-live="polite"></div></section>`;
    const sy = el.querySelector('#say'); if (sy) sy.onclick = () => speak(q.prompt.replace(/[^\p{L}\p{N}\s¿?¡!.,+−×÷=«»-]/gu, ''), 'es-ES');
    el.querySelectorAll('.answer').forEach(b => b.onclick = () => {
      const ok = String(opts[+b.dataset.i]) === String(q.correct);
      el.querySelectorAll('.answer').forEach(x => { x.disabled = true; if (String(opts[+x.dataset.i]) === String(q.correct)) x.classList.add('ok'); });
      if (ok) {
        solved++; badRow = 0;
        if (!q.retry) { firstTry++; run++; okFirst.add(sinHtml(q.prompt)); okClaves.add(clave(q)); if (gen && !fixed && run >= 3 && lvl < 8) { lvl++; run = 0; } }
      } else {
        b.classList.add('bad'); run = 0; wrong.push(sinHtml(q.prompt)); falladas.push(q);
        if (gen && !fixed && ++badRow >= 2 && lvl > 1) { lvl--; badRow = 0; }
        if ((q.tries || 0) >= 2) solved++; else retries.push({ q: { ...q, retry: true, tries: (q.tries || 0) + 1 }, at: asked + 2 });
      }
      const fb = el.querySelector('#feedback');
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${ok ? '¡Correcto!' : 'Casi…'}</b> ${ok ? '' : `La respuesta es <b>${q.correct}</b>. `}${q.why || ''}<button id="next">Continuar</button>`;
      el.querySelector('.lbar i').style.width = Math.round(solved / TOTAL * 100) + '%';
      const nx = el.querySelector('#next'); nx.onclick = render; nx.focus();
    });
  }
  function finish() {
    const p = reward(firstTry, subject), S = learnState(p), today = localDay();
    if (gen && !fixed) S.lvl[subject] = lvl;
    S.miss[subject] = [...new Set([...(S.miss[subject] || []).filter(x => !okFirst.has(x)), ...wrong])].slice(-20);
    anotaRepaso(S, subject, falladas, okClaves);
    if (S.day !== today) { S.day = today; S.n = 0; }
    S.n++; S.hist[today] = (S.hist[today] || 0) + 1; Object.keys(S.hist).sort().slice(0, -14).forEach(k => delete S.hist[k]);
    p.learn = S; save(p);
    const lvlLine = gen ? `<p>${artIcon('numbers')} Nivel: ${lvl}${lvl > startLvl ? ' · ¡Subes de nivel!' : lvl < startLvl ? ' · Practicamos un poco más' : ''}</p>` : '';
    const review = wrong.length ? `<p class="hint">Otro día repasaremos: ${[...new Set(wrong.map(x => temaDe(subject, x)))].join(' · ')}</p>` : '';
    el.innerHTML = `<section class="game-screen celebration"><div class="burst">${artIcon(iconKey)}</div><h2>¡${title} completado!</h2><p class="big-score">${firstTry} de ${TOTAL} a la primera</p><p>${artIcon('star')} +${firstTry} · ${artIcon('coin')} +${firstTry * 2} créditos · ${artIcon('stopwatch')} +${Math.min(10, firstTry)} min de Friends Stars</p>${lvlLine}<p>${artIcon('target')} Meta diaria: ${Math.min(S.n, GOAL)}/${GOAL} lecciones${S.n >= GOAL ? ' · ¡conseguida!' : ''}</p>${review}<button id="back">Volver</button></section>`;
    el.querySelector('#back').onclick = back;
  }
  render();
}

// ---- Matemáticas adaptativas: 8 niveles generados, opciones sin repetir y explicación paso a paso ----
const NAMES = ['Ana', 'Leo', 'Marta', 'Hugo', 'Lucía', 'Pablo'];
const uniq = (c, cands) => { const s = new Set([c]); for (const x of cands) { if (s.size >= 4) break; if (Number.isFinite(x) && x >= 0) s.add(x); } let k = 1; while (s.size < 4) s.add(c + k++); return [...s]; };
const mq = (prompt, c, cands, why) => ({ prompt, correct: c, options: uniq(c, cands), why });
const MQ = {
  add: m => { const a = rnd(2, m), b = rnd(2, m); return mq(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 1, a + b - 1, a + b + 2], `Suma primero las decenas y luego las unidades: ${a} + ${b} = ${a + b}.`); },
  sub: m => { const a = rnd(4, m), b = rnd(1, a - 1); return mq(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b - 10, a - b + 1, a - b - 1, a + b], `Piensa qué número sumado a ${b} da ${a}: ${b} + ${a - b} = ${a}.`); },
  mul: (lo, hi) => { const a = rnd(lo, hi), b = rnd(2, 10); return mq(`${a} × ${b} = ?`, a * b, [a * b + a, a * b - a, a * b + b, a * (b + 1), a + b], `${b} grupos de ${a}: ${Array(Math.min(b, 4)).fill(a).join(' + ')}${b > 4 ? ' + …' : ''} = ${a * b}.`); },
  div: m => { const b = rnd(2, m), c = rnd(2, 10); return mq(`${b * c} ÷ ${b} = ?`, c, [c + 1, c - 1, c + 2, b, b * c - b], `Porque ${b} × ${c} = ${b * c}.`); },
  frac: () => { const den = pick([2, 3, 4]), c = rnd(2, 10), n = den * c; return mq(`¿Cuánto es ${den === 2 ? 'la mitad' : den === 3 ? 'un tercio' : 'un cuarto'} de ${n}?`, c, [c + 1, c - 1, n - c, c * 2], `Reparte ${n} en ${den} partes iguales: ${n} ÷ ${den} = ${c}.`); },
  word: () => { const nm = pick(NAMES), a = rnd(6, 20), b = rnd(2, 5), k = a % 9 + 2;
    return pick([
      () => mq(`${artIcon('apple')} ${nm} tiene ${a} manzanas y regala ${b}. ¿Cuántas le quedan?`, a - b, [a + b, a - b + 1, a - b - 1], `Regalar es restar: ${a} − ${b} = ${a - b}.`),
      () => mq(`${artIcon('balloon')} ${nm} tiene ${a} globos y compra ${b} más. ¿Cuántos tiene ahora?`, a + b, [a - b, a + b + 1, a + b - 1], `Comprar más es sumar: ${a} + ${b} = ${a + b}.`),
      () => mq(`${artIcon('pencil')} Hay ${b} cajas con ${k} lápices cada una. ¿Cuántos lápices hay?`, b * k, [b + k, b * k + k, b * k - b], `${b} grupos de ${k}: ${b} × ${k} = ${b * k}.`),
      () => mq(`${artIcon('candy')} Repartimos ${b * k} caramelos entre ${b} niños a partes iguales. ¿Cuántos toca a cada uno?`, k, [k + 1, k - 1, b * k - b], `${b * k} ÷ ${b} = ${k}, porque ${b} × ${k} = ${b * k}.`),
    ])(); },
};
const LV = [null, [['add', 10], ['sub', 10]], [['add', 20], ['sub', 20]], [['add', 100], ['sub', 50], ['mul', 2, 5]], [['add', 200], ['sub', 100], ['mul', 2, 6]],
  [['mul', 2, 10], ['div', 5], ['sub', 200]], [['div', 10], ['mul', 2, 10], ['word'], ['sub', 500]], [['frac'], ['mul', 2, 10], ['word'], ['add', 1000]], [['word'], ['frac'], ['div', 10], ['sub', 1000]]];
export const mathQ = lvl => { const e = pick(LV[Math.max(1, Math.min(8, lvl))]); return MQ[e[0]](...e.slice(1)); };

// El curso (1-6) fija el nivel de partida; después el nivel se adapta y se guarda por perfil
const cursoN = c => /^[1-6]$/.test(c) ? +c : 4;
const START_TEXT = c => [1, 1, 2, 3, 4, 5][cursoN(c) - 1];
export const startLevel = (s, c) => s === 'maths' ? cursoN(c) : START_TEXT(c);
export function mathsGame(el, back, curso = '4', level) {
  quiz(el, back, 'Matemáticas', 'numbers', { gen: mathQ, start: cursoN(curso), level, big: cursoN(curso) <= 2 }, 'maths');
}

const LENGUA = [
  { prompt: '¿Cuál está bien escrita?', correct: 'había', options: ['había', 'avía', 'habia', 'havía'], why: 'Había lleva h y tilde.' },
  { prompt: 'El plural de «pez» es…', correct: 'peces', options: ['pezes', 'peces', 'pezs', 'peceses'], why: 'La z cambia a c delante de e.' },
  { prompt: '¿Qué palabra es un verbo?', correct: 'correr', options: ['mesa', 'correr', 'azul', 'rápido'], why: 'Correr es una acción.' },
  { prompt: 'Sinónimo de «contento»:', correct: 'feliz', options: ['triste', 'feliz', 'cansado', 'enfadado'], why: 'Contento y feliz significan parecido.' },
  { prompt: 'Antónimo de «grande»:', correct: 'pequeño', options: ['enorme', 'pequeño', 'alto', 'ancho'], why: 'Pequeño es lo contrario de grande.' },
  { prompt: '¿Cuál lleva tilde?', correct: 'árbol', options: ['arbol', 'árbol', 'arból', 'árból'], why: 'Árbol es llana terminada en l.' },
  { prompt: 'En «La niña lee un cuento», ¿quién lee?', correct: 'La niña', options: ['El cuento', 'La niña', 'Nadie', 'La mesa'], why: 'La niña es el sujeto.' },
  { prompt: '¿Qué signo va al final de una pregunta?', correct: '?', options: ['.', '?', '!', ','], why: 'Las preguntas terminan en ?' },
  { prompt: '¿Cuál está bien escrita?', correct: 'bicicleta', options: ['bicicleta', 'vizicleta', 'bicikleta', 'visicleta'], why: 'Bicicleta se escribe con b y c.' },
  { prompt: 'El femenino de «actor» es…', correct: 'actriz', options: ['actora', 'actriz', 'actrix', 'actrisa'], why: 'Actor → actriz.' },
  { prompt: '¿Qué palabra es un adjetivo?', correct: 'bonito', options: ['casa', 'bonito', 'saltar', 'ayer'], why: 'Bonito describe cómo es algo.' },
  { prompt: '«María y yo ______ al parque.»', correct: 'vamos', options: ['voy', 'vamos', 'va', 'van'], why: 'María y yo = nosotros: vamos.' },
  { prompt: 'Sinónimo de «mirar»:', correct: 'observar', options: ['escuchar', 'observar', 'tocar', 'oler'], why: 'Mirar y observar son parecidos.' },
];


// ---- Generadores de contenido por tablas: cada tabla da decenas de preguntas distintas ----
const pairs = s => s.split(';').map(x => x.split(','));
const mc = (prompt, c, pool, why) => ({ prompt, correct: c, options: [c, ...shuffle([...new Set(pool)].filter(x => x !== c)).slice(0, 3)], why });
const byLvl = (cats, items) => lvl => { // el nivel (1-8) desbloquea categorías; desde el 3 también sale el banco fijo
  if (lvl >= 3 && Math.random() < .35) return pick(items);
  return pick(cats.filter(c => c[0] <= lvl))[1]();
};

const SIL = 'sol;pan;ca-sa;me-sa;li-bro;pe-lo-ta;ven-ta-na;za-pa-to;ma-ri-po-sa;e-le-fan-te;cho-co-la-te;bi-ci-cle-ta;hi-po-pó-ta-mo;re-fri-ge-ra-dor;ca-mi-no;que-so;mur-cié-la-go;or-de-na-dor;pa-ra-guas;gui-ta-rra;co-co-dri-lo;e-lec-tri-ci-dad;pi-ra-ta;lu-na;ca-ba-llo;te-lé-fo-no;ciu-dad;ár-bol;pe-ces'.split(';');
const PLU = pairs('pez,peces;lápiz,lápices;luz,luces;feliz,felices;canción,canciones;árbol,árboles;ratón,ratones;reloj,relojes;jardín,jardines;voz,voces;vez,veces;mes,meses;autobús,autobuses;nariz,narices;rey,reyes');
const GEN = pairs('actor,actriz;rey,reina;gallo,gallina;caballo,yegua;toro,vaca;padre,madre;hombre,mujer;niño,niña;profesor,profesora;príncipe,princesa;tío,tía;poeta,poetisa');
const ANT = pairs('grande,pequeño;alto,bajo;día,noche;caliente,frío;rápido,lento;feliz,triste;abrir,cerrar;subir,bajar;lleno,vacío;limpio,sucio;duro,blando;nuevo,viejo;ligero,pesado;fuerte,débil;empezar,terminar;ganar,perder;amigo,enemigo;cerca,lejos');
const SIN = pairs('contento,feliz;mirar,observar;rápido,veloz;bonito,hermoso;hablar,conversar;comenzar,empezar;enorme,gigante;pequeño,diminuto;casa,hogar;cansado,agotado;listo,inteligente;caminar,andar;tranquilo,sereno;valiente,audaz');
const ORT = pairs('bicicleta,vicicleta;hacer,acer;jirafa,girafa;zanahoria,sanahoria;llave,yave;huevo,uevo;hormiga,ormiga;gente,jente;bonito,vonito;árbol,arvol;conejo,conego;vestido,bestido;abuelo,avuelo;escribir,escrivir;invierno,imbierno;tambor,tanbor;campo,canpo');
const both = (tab, f) => () => { const [a, b] = pick(tab), s = Math.random() < .5; return f(s ? b : a, s ? a : b, tab.flat()); };
const LEN_CATS = [
  [1, () => { const w = pick(SIL), n = w.split('-').length; return mc(`¿Cuántas sílabas tiene «${w.replace(/-/g, '')}»?`, String(n), ['1', '2', '3', '4', '5'], `Se separa así: ${w}. Son ${n} sílabas.`); }],
  [1, both(ANT, (a, b, all) => mc(`Antónimo (lo contrario) de «${a}»:`, b, all, `«${a}» y «${b}» significan lo contrario.`))],
  [2, () => { const [s, p] = pick(PLU); return mc(`El plural de «${s}» es…`, p, [s + 's', s + 'es', s.replace(/z$/, 's') + 'es', s + 'ses', s + 'os', s + 'as'], /z$/.test(s) ? `Si acaba en z, cambia a c y añade -es: ${s} → ${p}.` : `Si acaba en consonante se añade -es: ${s} → ${p}.`); }],
  [3, () => { const [m, f] = pick(GEN); return mc(`El femenino de «${m}» es…`, f, GEN.map(x => x[1]), `${m} → ${f}.`); }],
  [3, both(SIN, (a, b, all) => mc(`Sinónimo (significa parecido) de «${a}»:`, b, all, `«${a}» y «${b}» significan casi lo mismo.`))],
  [4, () => { const [ok, bad] = pick(ORT); return mc('¿Cuál está bien escrita?', ok, [bad, ...shuffle(ORT.map(x => x[1])).slice(0, 4)], `Se escribe «${ok}».`); }],
];
export const lenQ = byLvl(LEN_CATS, LENGUA);
export function lenguaGame(el, back, curso = '4', level) {
  quiz(el, back, 'Lengua castellana', 'books', { gen: lenQ, start: START_TEXT(curso), level, big: cursoN(curso) <= 2 }, 'lengua');
}

const MEDIO = [
  { prompt: '¿Qué necesitan las plantas para crecer?', correct: 'Luz, agua y aire', options: ['Luz, agua y aire', 'Solo oscuridad', 'Plástico', 'Ruido'], why: 'Las plantas hacen la fotosíntesis.' },
  { prompt: '¿Qué órgano bombea la sangre?', correct: 'El corazón', options: ['El pulmón', 'El corazón', 'El estómago', 'El hueso'], why: 'El corazón mueve la sangre por el cuerpo.' },
  { prompt: 'El agua al calentarse mucho se convierte en…', correct: 'Vapor', options: ['Hielo', 'Vapor', 'Arena', 'Cristal'], why: 'Es la evaporación.' },
  { prompt: '¿Qué planeta es el nuestro?', correct: 'La Tierra', options: ['Marte', 'La Tierra', 'Júpiter', 'Venus'], why: 'Vivimos en la Tierra.' },
  { prompt: 'Los animales que nacen de huevos son…', correct: 'Ovíparos', options: ['Vivíparos', 'Ovíparos', 'Mamíferos', 'Herbívoros'], why: 'Como las aves y muchos peces.' },
  { prompt: '¿Qué sentido usamos para oler?', correct: 'El olfato', options: ['La vista', 'El oído', 'El olfato', 'El gusto'], why: 'Olemos con la nariz.' },
  { prompt: 'La Luna gira alrededor de…', correct: 'La Tierra', options: ['El Sol directamente', 'La Tierra', 'Marte', 'Las estrellas'], why: 'La Luna es el satélite de la Tierra.' },
  { prompt: '¿Qué material se puede reciclar en el contenedor amarillo?', correct: 'Plástico', options: ['Vidrio', 'Papel', 'Plástico', 'Restos de comida'], why: 'El amarillo es para envases de plástico.' },
  { prompt: '¿Qué gas respiramos del aire?', correct: 'Oxígeno', options: ['Oxígeno', 'Humo', 'Vapor de gasolina', 'Arena'], why: 'Respiramos oxígeno.' },
  { prompt: 'Las estaciones del año son…', correct: 'Primavera, verano, otoño e invierno', options: ['Dos', 'Primavera, verano, otoño e invierno', 'Solo verano e invierno', 'Doce'], why: 'Son cuatro estaciones.' },
  { prompt: '¿Qué animal es un mamífero?', correct: 'El delfín', options: ['El tiburón', 'El delfín', 'La rana', 'La gallina'], why: 'El delfín mama y respira aire.' },
  { prompt: 'El Sol sale por el…', correct: 'Este', options: ['Oeste', 'Norte', 'Este', 'Sur'], why: 'El Sol sale por el este y se pone por el oeste.' },
  { prompt: '¿Qué parte de la planta hace la fotosíntesis?', correct: 'Las hojas', options: ['La raíz', 'Las hojas', 'La flor', 'El tallo seco'], why: 'Las hojas captan la luz.' },
];


const CLASE = { 'mamífero': 'tiene pelo y da leche a sus crías', 'ave': 'tiene plumas y pico y pone huevos', 'reptil': 'tiene la piel con escamas', 'anfibio': 'de pequeño vive en el agua y de mayor en tierra', 'pez': 'vive en el agua y respira por branquias', 'insecto': 'tiene seis patas' };
const ANI = pairs('perro,mamífero;águila,ave;serpiente,reptil;rana,anfibio;atún,pez;abeja,insecto;delfín,mamífero;pingüino,ave;cocodrilo,reptil;salamandra,anfibio;tiburón,pez;mariposa,insecto;murciélago,mamífero;tortuga,reptil;sapo,anfibio;avestruz,ave;hormiga,insecto;ballena,mamífero;gallina,ave');
const CUE = pairs('el corazón,bombea la sangre;los pulmones,permiten respirar;el estómago,digiere los alimentos;el cerebro,controla el cuerpo y piensa;los huesos,sostienen el cuerpo;los riñones,limpian la sangre;los ojos,permiten ver;los oídos,permiten oír;la piel,protege el cuerpo y siente el tacto;los músculos,mueven el cuerpo');
const PLA = pairs('raíz,absorbe el agua del suelo;tallo,sostiene la planta y lleva el agua;hojas,fabrican el alimento con la luz;flor,produce las semillas;fruto,protege las semillas');
const PLN = ['Mercurio', 'Venus', 'Tierra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Neptuno'];
const CAP = pairs('Andalucía,Sevilla;Aragón,Zaragoza;Asturias,Oviedo;Cantabria,Santander;Castilla y León,Valladolid;Castilla-La Mancha,Toledo;Cataluña,Barcelona;Extremadura,Mérida;Galicia,Santiago de Compostela;La Rioja,Logroño;Navarra,Pamplona;País Vasco,Vitoria-Gasteiz;Islas Baleares,Palma;Comunidad Valenciana,Valencia');
const MED_CATS = [
  [1, () => { const [x, c] = pick(ANI); return mc(`¿Qué tipo de animal es: ${x}?`, c, Object.keys(CLASE), `«${x}» es ${c}: ${CLASE[c]}.`); }],
  [1, () => { const [o, f] = pick(CUE); return mc(`¿Qué hace ${o}?`, f, CUE.map(x => x[1]), `${o[0].toUpperCase() + o.slice(1)} ${f}.`); }],
  [2, () => { const [n, f] = pick(PLA); return mc(`¿Qué parte de la planta ${f}?`, n, PLA.map(x => x[0]), `${{ tallo: 'El tallo', fruto: 'El fruto', hojas: 'Las hojas' }[n] || 'La ' + n} ${f}.`); }],
  [3, () => { const i = rnd(0, 7); return mc(`¿Qué planeta es el número ${i + 1} contando desde el Sol?`, PLN[i], PLN, `El orden es: ${PLN.join(', ')}.`); }],
  [4, () => { const [c, k] = pick(CAP); return Math.random() < .5 ? mc(`¿Cuál es la capital de ${c}?`, k, CAP.map(x => x[1]), `La capital de ${c} es ${k}.`) : mc(`¿De qué comunidad autónoma es capital ${k}?`, c, CAP.map(x => x[0]), `${k} es la capital de ${c}.`); }],
];
export const medioQ = byLvl(MED_CATS, MEDIO);
export function medioGame(el, back, curso = '4', level) {
  quiz(el, back, 'Conocimiento del medio', 'globe', { gen: medioQ, start: START_TEXT(curso), level, big: cursoN(curso) <= 2 }, 'medio');
}
