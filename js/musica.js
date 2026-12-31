// «Música y flauta», sin pantalla: las notas, los dedos de la flauta dulce, los ritmos, las canciones y las preguntas de cada nivel.
// Cotejado con el currículo de Música de Murcia (Decreto 209/2022): pentagrama, clave de sol, negra, blanca, corcheas y silencios en 1.º y 2.º; de do a do agudo, redonda y puntillo en 3.º y 4.º.
// Las digitaciones salen de tablas de flauta soprano. Todas las melodías son tradicionales o de autores muertos hace más de 80 años.

// p: peldaño en el pentagrama (0 = primera línea). hz: lo que suena de verdad, una octava por encima de lo escrito. d: agujeros que se tapan (0 = el de atrás)
const nota = (n, p, hz, d, donde, a) => ({ n, p, hz, d, donde, a: a || d });
export const NOTAS = {
  do: nota('Do', -2, 523.25, '01234567', 'en su propia rayita, debajo del pentagrama'),
  re: nota('Re', -1, 587.33, '0123456', 'colgado debajo de la primera línea'),
  mi: nota('Mi', 0, 659.26, '012345', 'en la primera línea'),
  fa: nota('Fa', 1, 698.46, '0123467', 'en el primer espacio', '01234'),
  fas: nota('Fa sostenido', 1, 739.99, '012356', 'en el primer espacio, con su almohadilla', '0123567'),
  sol: nota('Sol', 2, 783.99, '0123', 'en la segunda línea'),
  la: nota('La', 3, 880, '012', 'en el segundo espacio'),
  si: nota('Si', 4, 987.77, '01', 'en la tercera línea'),
  do2: nota('Do agudo', 5, 1046.5, '02', 'en el tercer espacio'),
  re2: nota('Re agudo', 6, 1174.66, '2', 'en la cuarta línea'),
};
export const corto = k => NOTAS[k].n.split(' ')[0] + (k === 'fas' ? '♯' : k.endsWith('2') ? '’' : '');
// Flauta barroca o alemana: solo cambian el Fa y el Fa sostenido
export const dedos = (k, alemana = false) => [...(alemana ? NOTAS[k].a : NOTAS[k].d)].map(Number);
export const DEDOS = ['el pulgar de la izquierda', 'el índice de la izquierda', 'el corazón de la izquierda', 'el anular de la izquierda', 'el índice de la derecha', 'el corazón de la derecha', 'el anular de la derecha', 'el meñique de la derecha'];
const AGUJERO = i => i ? `el agujero ${i}` : 'el agujero de atrás';
// Qué falta para que suene la nota: un dedo cada vez, de arriba abajo. '' si está bien
export function pistaDedos(puestos, k, alemana) {
  const quiere = dedos(k, alemana), falta = quiere.find(x => !puestos.includes(x)), sobra = [...puestos].sort((a, b) => a - b).find(x => !quiere.includes(x));
  return falta !== undefined ? `Tapa ${AGUJERO(falta)} con ${DEDOS[falta]}.` : sobra !== undefined ? `Destapa ${AGUJERO(sobra)}.` : '';
}

// ---------- Figuras ----------
// En pulsos. Negativo: silencio
export const FIGURAS = { 4: ['Redonda', 'cuatro pulsos'], 2: ['Blanca', 'dos pulsos'], 1: ['Negra', 'un pulso'], 0.5: ['Corchea', 'medio pulso'], '-1': ['Silencio de negra', 'un pulso callado'], '-2': ['Silencio de blanca', 'dos pulsos callados'] };
// 'si la:2 -:1 | sol' → compases de { k, t }. Sin número, una negra; «-» es silencio
export const lee = s => s.split('|').map(c => c.trim().split(/\s+/).map(x => { const [k, t = 1] = x.split(':'); return { k: k === '-' ? null : k, t: +t }; }));
export const pulsos = c => c.reduce((s, x) => s + x.t, 0);

// ---------- Canciones ----------
const c = (id, n, ic, bpm, s, de, mas = {}) => ({ id, n, ic, bpm, comps: lee(s), de, compas: 4, ...mas });
const CAMPANA = 'sol sol:.5 sol:.5 sol fas:.5 sol:.5 | la:1.5 fas:.5 re:2 | la la:.5 si:.5 do2 si:.5 la:.5 | si:1.5 la:.5 sol:2', LUNA = 'sol sol sol la | si:2 la:2 | sol si la la | sol:4', PUEBLO = 'do do sol sol | la la sol:2 | fa fa mi mi | re re do:2';
const GRANJA = 'sol sol sol re | mi mi re:2 | si si la la', JINGLE = 'si si si:2 | si si si:2 | si re2 sol:1.5 la:.5 | si:4 | do2 do2 do2:1.5 do2:.5 | do2 si si si:.5 si:.5';
export const CANCIONES = [
  c('hot', 'Hot Cross Buns', 'cake', 88, 'si la sol:2 | si la sol:2 | sol:.5 sol:.5 sol:.5 sol:.5 la:.5 la:.5 la:.5 la:.5 | si la sol:2', 'De Inglaterra'),
  c('mary', 'Mary Had a Little Lamb', 'ovejita', 96, 'si la sol la | si si si:2 | la la la:2 | si si si:2 | si la sol la | si si si si | la la si la | sol:4', 'De Estados Unidos'),
  c('luna', 'Au clair de la lune', 'moon', 96, `${LUNA} | ${LUNA}`, 'De Francia'),
  c('alegria', 'Himno de la alegría', 'party', 100, 'si si do2 re2 | re2 do2 si la | sol sol la si | si:1.5 la:.5 la:2 | si si do2 re2 | re2 do2 si la | sol sol la si | la:1.5 sol:.5 sol:2', 'De L. van Beethoven'),
  c('jingle', 'Jingle Bells', 'bell', 104, `${JINGLE} | si la la si | la:2 re2:2 | ${JINGLE} | re2 re2 do2 la | sol:4`, 'De J. Pierpont, 1857', { navidad: true }),
  c('santos', 'When the Saints', 'singer', 108, '- sol si do2 | re2:4 | - sol si do2 | re2:4 | - sol si do2 | re2:2 si:2 | sol:2 si:2 | la:4 | - si si la | sol:3 sol | si:2 re2 re2 | re2 do2:3 | -:2 si do2 | re2:2 si:2 | sol:2 la:2 | sol:4', 'De Estados Unidos'),
  c('granja', 'Old MacDonald', 'cow', 104, `${GRANJA} | sol:3 re | ${GRANJA} | sol:4`, 'De Inglaterra'),
  c('estrella', 'Estrellita, ¿dónde estás?', 'star', 96, `${PUEBLO} | sol sol fa fa | mi mi re:2 | sol sol fa fa | mi mi re:2 | ${PUEBLO}`, 'De Francia'),
  c('campana', 'Campana sobre campana', 'christmas', 84, `${CAMPANA} | ${CAMPANA}`, 'Villancico andaluz', { navidad: true }),
];
const ORDEN = Object.keys(NOTAS);
export const notasDe = x => ORDEN.filter(k => x.comps.some(l => l.some(y => y.k === k)));
export const seguidas = x => x.comps.flat();

// ---------- Zonas y niveles ----------
const z = (id, n, ic, color, lema, oro, l) => ({ id, n, ic, color, lema, oro, niveles: l.map((x, i) => ({ id: id.slice(0, 2) + (i + 1), zona: id, x })) });
const pre = (p, bien, mal, por) => ({ p, bien, mal, por });
export const ZONAS = [
  z('flauta', 'La flauta', 'flauta', '#ffe8cc', 'Qué agujeros se tapan', '¡Ya sabes poner los dedos! Ahora, a soplar flojito y a practicar.', [
    { t: 'Así se coge', coger: true, dice: ['La mano izquierda va arriba, cerca de la boca. La derecha, abajo.', 'Sopla muy flojito, como si empañaras un cristal, y di «tu» en cada nota.'], pre: [
      pre('¿Qué mano va arriba, cerca de la boca?', 'La izquierda', ['La derecha', 'Da igual'], 'La izquierda, arriba. Así lo tienes fácil para todas las notas.'),
      pre('¿Cómo hay que soplar?', 'Flojito y seguido', ['Con todas tus fuerzas', 'A golpes'], 'Si soplas fuerte, la flauta chilla.'),
      pre('¿Cómo se empieza cada nota?', 'Diciendo «tu» con la lengua', ['Mordiendo la flauta', 'Cantando la nota'], 'Con «tu» cada nota empieza limpia.'),
      pre('¿Con qué se tapan los agujeros?', 'Con la yema del dedo, plana', ['Con la punta de la uña', 'Con el dedo muy doblado'], 'La yema tapa el agujero entero y no se escapa el aire.'),
      pre('¿Qué dedo tapa el agujero de atrás?', 'El pulgar de la izquierda', ['El meñique', 'El pulgar de la derecha'], 'El pulgar derecho solo sujeta la flauta por debajo.')] },
    { t: 'Si y La', notas: ['si', 'la'] }, { t: 'Sol', notas: ['sol', 'la', 'si'], nuevas: ['sol'] }, { t: 'Do y Re agudos', notas: ['do2', 're2', 'si', 'la'], nuevas: ['do2', 're2'] },
    { t: 'Mi y Fa', notas: ['mi', 'fa', 'sol', 'la'], nuevas: ['mi', 'fa'] }, { t: 'Re y Do', notas: ['re', 'do', 'mi', 'sol'], nuevas: ['re', 'do'] }]),
  z('pentagrama', 'El pentagrama', 'music', '#d0ebff', 'Leer las notas', '¡Ya lees las notas de una partitura!', [
    { t: 'Líneas y espacios', lineas: true, dice: ['El pentagrama tiene 5 líneas y 4 espacios. Se cuentan de abajo arriba.', 'Cada nota vive en una línea o en un espacio.'], ve: ['mi', 'fa'] },
    { t: 'Sol, La y Si', notas: ['sol', 'la', 'si'], nuevas: ['sol', 'la', 'si'], clave: true }, { t: 'Do y Re agudos', notas: ['do2', 're2', 'si', 'la'], nuevas: ['do2', 're2'] }, { t: 'Mi y Fa', notas: ['mi', 'fa', 'sol', 'la'], nuevas: ['mi', 'fa'] },
    { t: 'Do y Re', notas: ['do', 're', 'mi', 'sol'], nuevas: ['do', 're'] }, { t: 'Todas juntas', notas: ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do2', 're2'], nuevas: [] }]),
  z('ritmo', 'El ritmo', 'tambor', '#fff3bf', 'Escucha y toca el tambor', '¡Llevas el ritmo como un batería!', [
    { t: 'La negra', fig: 1, dice: ['La negra dura un pulso. Se dice «ta».'], r: ['1 1 1 1', '1 1 1 1 | 1 1 1 1'] },
    { t: 'El silencio', fig: -1, dice: ['Este signo es un silencio: un pulso sin tocar.'], r: ['1 1 1 -1', '1 -1 1 1 | 1 1 1 -1'] },
    { t: 'La blanca', fig: 2, dice: ['La blanca dura dos pulsos. Se dice «ta, a».'], r: ['2 2', '1 1 2 | 2 1 1'] },
    { t: 'Las corcheas', fig: .5, dice: ['Dos corcheas caben en un pulso. Se dice «ti ti».'], r: ['1 .5 .5 1 1', '.5 .5 1 .5 .5 1 | 1 1 .5 .5 1'] },
    { t: 'La redonda', fig: 4, dice: ['La redonda dura cuatro pulsos: un compás entero.'], r: ['4 | 1 1 1 1', '1 1 2 | 4 | 2 1 1'] },
    { t: 'Todo mezclado', dice: ['Ahora, un poco de todo. ¡Atento a los silencios!'], r: ['1 .5 .5 1 -1 | 2 1 1', '.5 .5 1 1 -1 | 1 .5 .5 2', '1 -1 .5 .5 1 | .5 .5 .5 .5 2'] }]),
  z('oido', 'El oído', 'oreja', '#d3f9d8', 'Adivina lo que suena', '¡Tienes un oído de músico!', [
    { t: '¿Sube o baja?', tipo: 'sube', dice: ['Un sonido puede ser agudo, como un pájaro, o grave, como un oso.'] }, { t: 'Largo y corto, fuerte y suave', tipo: 'cual', dice: ['Un sonido puede ser largo o corto. Y también fuerte o suave.'] },
    { t: 'Rápido y lento', tipo: 'tempo', dice: ['En música, rápido se dice allegro. Y despacio se dice lento.'] }, { t: 'Las familias', tipo: 'familias', dice: ['Hay tres familias de instrumentos: viento, cuerda y percusión.'] },
    { t: 'El eco', tipo: 'eco', n: 2, dice: ['Escucha las notas y busca su dibujo.'] }, { t: 'El eco largo', tipo: 'eco', n: 3, dice: ['Ahora suenan más notas. Puedes oírlas otra vez.'] }]),
  { id: 'canciones', n: 'Canciones', ic: 'notas', color: '#ffe3f0', lema: 'Toca con la partitura', oro: '¡Te sabes todas las canciones! Ya puedes dar un concierto en casa.', niveles: CANCIONES.map(x => ({ id: 'c-' + x.id, zona: 'canciones', x })) },
];
export const NIVELES = ZONAS.flatMap(x => x.niveles);

// ---------- Preguntas ----------
const azar = n => Math.floor(Math.random() * n), una = l => l[azar(l.length)];
export const baraja = l => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = azar(i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
// n cosas de la lista, sin repetir la anterior
export function tanda(l, n) { const r = []; while (r.length < n) { const b = baraja(l); if (r.length && b[0] === r.at(-1) && l.length > 1) b.push(b.shift()); r.push(...b); } return r.slice(0, n); }
const op = (l, bien) => baraja(l).map(x => ({ ...x, ok: x.id === bien }));
const nombres = l => l.map(k => ({ id: k, t: NOTAS[k].n }));
const LINEA = ['primera', 'segunda', 'tercera', 'cuarta', 'quinta'];
// Cada pregunta: t (lo que se lee), ve (notas que se dibujan), ops ([{ id, t | ve | ic, ok }]) y por (al acertar)
export function preguntasPentagrama(x) {
  if (x.lineas) return tanda(['do2', 'mi', 'fa', 'sol', 'la', 'si', 're2'], 6).map((k, i) => {
    const p = NOTAS[k].p, lin = p % 2 === 0; // dónde está; después, en cuál
    return i < 3 ? { t: '¿Está en una línea o en un espacio?', ve: [k], ops: [{ id: 'l', t: 'En una línea', ok: lin }, { id: 'e', t: 'En un espacio', ok: !lin }], por: lin ? 'La línea la cruza por el medio.' : 'Está entre dos líneas.' }
      : { t: lin ? '¿En qué línea está? Cuenta desde abajo.' : '¿En qué espacio está? Cuenta desde abajo.', ve: [k], ops: LINEA.slice(0, 4).map((n, j) => ({ id: n, t: lin ? `La ${n}` : `El ${n.replace(/a$/, 'o').replace('primero', 'primer')} espacio`, ok: j === Math.floor(p / 2) })), por: '¡Bien contado!' };
  });
  return tanda(x.notas, 8).map((k, i) => {
    const otras = baraja(x.notas.filter(y => y !== k)).slice(0, i % 2 ? 2 : 3), l = [k, ...otras], por = `${NOTAS[k].n} va ${NOTAS[k].donde}.`;
    return i % 2 ? { t: `¿Cuál es ${NOTAS[k].n}?`, ops: op(l.map(y => ({ id: y, ve: [y] })), k), por, pista: por, suena: [k] } : { t: '¿Qué nota es?', ve: [k], ops: op(nombres(l), k), por, pista: `Mira bien: está ${NOTAS[k].donde}.`, suena: [k] };
  });
}
export const FAMILIAS = [['flauta', 'La flauta', 'v'], ['trumpet', 'La trompeta', 'v'], ['violin', 'El violín', 'c'], ['guitar', 'La guitarra', 'c'], ['tambor', 'El tambor', 'p'], ['palmas', 'Las palmas', 'p'], ['bell', 'La campana', 'p']];
const FAM = { v: ['Viento', 'Suena al soplar: es de viento.'], c: ['Cuerda', 'Suenan sus cuerdas: es de cuerda.'], p: ['Percusión', 'Suena al golpear: es de percusión.'] };
// oye: lo que suena, [[nota, pulsos, volumen], …]; bpm: su velocidad
export function preguntasOido(x) {
  const T3 = { sube: ['Sube', ['sol', 'la', 'si', 're2']], baja: ['Baja', ['re2', 'si', 'la', 'sol']], igual: ['Se queda igual', ['la', 'la', 'la', 'la']] };
  if (x.tipo === 'sube') return tanda(Object.keys(T3), 6).map(k => ({ t: '¿Sube, baja o se queda igual?', oye: T3[k][1].map(n => [n, 1, 1]), bpm: 120, ops: Object.entries(T3).map(([id, [t]]) => ({ id, t, ok: id === k })), por: { sube: 'Cada nota era más aguda.', baja: 'Cada nota era más grave.', igual: 'Era siempre la misma nota.' }[k] }));
  if (x.tipo === 'cual') return tanda(['largo', 'corto', 'fuerte', 'suave'], 6).map(k => {
    const uno = azar(2) === 0, tiempo = k === 'largo' || k === 'corto', A = tiempo ? ['la', 3, 1] : ['la', 1.5, 1.3], B = tiempo ? ['la', .5, 1] : ['la', 1.5, .22], bueno = k === 'largo' || k === 'fuerte' ? A : B, otro = bueno === A ? B : A;
    return { t: `¿Cuál es más ${k}?`, oye: uno ? [bueno, [null, 1], otro] : [otro, [null, 1], bueno], bpm: 100, ops: [{ id: '1', t: 'El primero', ok: uno }, { id: '2', t: 'El segundo', ok: !uno }], por: tiempo ? 'Eso es la duración del sonido.' : 'Eso es la intensidad del sonido.' };
  });
  if (x.tipo === 'tempo') return tanda(['allegro', 'lento'], 5).map(k => ({ t: '¿Va rápido o despacio?', oye: una([['si', 'la', 'sol', 'la', 'si', 'si', 'si'], ['sol', 'sol', 'sol', 'la', 'si', 'la'], ['si', 'la', 'sol', 'si', 'la', 'sol']]).map(n => [n, 1, 1]), bpm: k === 'lento' ? 56 : 176, ops: [{ id: 'allegro', t: 'Allegro: rápido', ok: k === 'allegro' }, { id: 'lento', t: 'Lento: despacio', ok: k === 'lento' }], por: 'Eso es el tempo.' }));
  if (x.tipo === 'familias') return baraja(FAMILIAS).slice(0, 6).map(([ic, n, f]) => ({ t: `${n}: ¿viento, cuerda o percusión?`, ic, ops: Object.entries(FAM).map(([id, [t]]) => ({ id, t, ok: id === f })), por: FAM[f][1] }));
  return Array.from({ length: 6 }, () => {
    const N = ['sol', 'la', 'si'], hace = () => Array.from({ length: x.n }, () => una(N)), l = []; while (l.length < 3) { const y = hace(); if (new Set(y).size > 1 && !l.some(o => o.join() === y.join())) l.push(y); }
    return { t: '¿Qué dibujo es el que suena?', oye: l[0].map(n => [n, 1, 1]), bpm: 88, ops: op(l.map(y => ({ id: y.join(), ve: y })), l[0].join()), por: '¡Lo has cazado!' };
  });
}

// ---------- Ritmo ----------
export const ritmo = s => s.split('|').map(x => x.trim().split(/\s+/).map(n => ({ k: +n < 0 ? null : 'si', t: Math.abs(+n) })));
// En qué pulso empieza cada golpe
export function golpes(comps) { let en = 0; const r = []; for (const y of comps.flat()) { if (y.k) r.push(en); en += y.t; } return r; }
// Compara los toques (en pulsos) con los golpes que tocaban. El retraso del móvil es igual en todos: se descuenta, hasta un tercio de pulso
export function comparaRitmo(quiere, toques) {
  const cerca = (g, l) => l.reduce((m, x) => Math.abs(x - g) < Math.abs(m - g) ? x : m, Infinity), dif = quiere.map(g => cerca(g, toques) - g).filter(d => Math.abs(d) < .5).sort((a, b) => a - b);
  const corre = dif.length ? Math.max(-.33, Math.min(.33, dif[Math.floor(dif.length / 2)])) : 0, libres = toques.map(t => t - corre);
  const bien = quiere.map((g, i) => { const hueco = Math.min(1, i ? g - quiere[i - 1] : 1, i + 1 < quiere.length ? quiere[i + 1] - g : 1), t = cerca(g, libres); if (Math.abs(t - g) > (hueco < 1 ? .24 : .32)) return false; libres.splice(libres.indexOf(t), 1); return true; });
  return { bien, sobran: libres.length, vale: bien.filter(Boolean).length >= Math.ceil(quiere.length * .8) && libres.length <= 1 };
}

// ---------- Oír la flauta ----------
// La frecuencia de un trozo de sonido (autocorrelación normalizada), o 0 si no es una nota clara. Solo el margen de la flauta soprano
export function frecuencia(x, hz, min = 480, max = 2500) {
  const n = x.length, W = n >> 1, a = Math.floor(hz / max), b = Math.min(W - 1, Math.ceil(hz / min)), r = new Float32Array(b + 2); let mejor = 0;
  for (let L = a - 1; L <= b + 1; L++) { let s = 0, e = 0; for (let i = 0; i < W; i++) { s += x[i] * x[i + L]; e += x[i] * x[i] + x[i + L] * x[i + L]; } r[L] = e ? 2 * s / e : 0; if (r[L] > mejor) mejor = r[L]; }
  if (mejor < .86) return 0;
  for (let L = a; L <= b; L++) if (r[L] > mejor * .93 && r[L] >= r[L - 1] && r[L] >= r[L + 1]) { const d = r[L - 1] - 2 * r[L] + r[L + 1]; return hz / (L + (d ? .5 * (r[L - 1] - r[L + 1]) / d : 0)); }
  return 0;
}
// La nota más cercana de una lista, si no está desafinada más de 60 centésimas. { k, c }; alta: es la buena, pero una octava por encima (sopla demasiado fuerte)
export function notaDe(f, lista = ORDEN) {
  if (!f) return null;
  const mira = q => lista.map(k => ({ k, c: 1200 * Math.log2(q / NOTAS[k].hz) })).sort((a, b) => Math.abs(a.c) - Math.abs(b.c))[0], m = mira(f); if (m && Math.abs(m.c) <= 60) return m;
  const o = mira(f / 2); return o && Math.abs(o.c) <= 60 ? { ...o, alta: true } : null;
}
// Sigue una flauta nota a nota. oye(f, fuerza, ms) dice qué nota nueva acaba de empezar: { k } o { alta }. Para contar dos iguales seguidas, entre ellas el sonido tiene que bajar
export function oidoFlauta(lista) {
  let k = null, desde = 0, dicha = null, tope = 0, chilla = 0;
  return (f, fuerza, ms) => {
    if (fuerza < Math.max(.006, tope * .45)) { k = null; dicha = null; chilla = 0; if (fuerza < .006) tope = 0; else tope *= .97; return null; }
    tope = Math.max(tope * .995, fuerza); const m = notaDe(f, lista); if (!m) return null; // un instante sin nota clara no corta la que sonaba
    if (m.alta) { if (!chilla) chilla = ms; if (ms - chilla > 250) { chilla = ms + 1500; return { alta: true, k: m.k }; } return null; }
    chilla = 0; if (m.k !== k) { k = m.k; desde = ms; return null; }
    if (ms - desde >= 60 && dicha !== k) { dicha = k; return { k }; } return null;
  };
}
