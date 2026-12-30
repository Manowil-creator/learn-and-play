// «Taller de moda» (v4.60), sin DOM: prendas, colores, encargos en inglés y dibujo de los modelos. La pantalla está en moda-juego.js.
// Un conjunto es { m: modelo, p: { sitio: [prenda, color, dibujo] } } y se guarda como texto (escribe/lee), que se valida al leer.
export const SITIOS = [['entero', 'Vestidos'], ['arriba', 'Arriba'], ['abajo', 'Abajo'], ['pies', 'Pies'], ['cabeza', 'Cabeza'], ['extra', 'Detalles']];
// c: cuatro formas del color en español, para concordar. h: el color
export const COLORES = [
  { id: 'r', en: 'red', c: ['rojo', 'roja', 'rojos', 'rojas'], h: '#f0475c' }, { id: 'p', en: 'pink', c: ['rosa', 'rosa', 'rosas', 'rosas'], h: '#ff8fc4' },
  { id: 'v', en: 'purple', c: ['morado', 'morada', 'morados', 'moradas'], h: '#a06bea' }, { id: 'a', en: 'blue', c: ['azul', 'azul', 'azules', 'azules'], h: '#4c8dff' },
  { id: 'g', en: 'green', c: ['verde', 'verde', 'verdes', 'verdes'], h: '#4fc96b' }, { id: 'y', en: 'yellow', c: ['amarillo', 'amarilla', 'amarillos', 'amarillas'], h: '#ffd84d' },
  { id: 'o', en: 'orange', c: ['naranja', 'naranja', 'naranjas', 'naranjas'], h: '#ff9440' }, { id: 'w', en: 'white', c: ['blanco', 'blanca', 'blancos', 'blancas'], h: '#ffffff' },
  { id: 'k', en: 'black', c: ['negro', 'negra', 'negros', 'negras'], h: '#4a4360' },
];
export const DIBUJOS = [{ id: 'l', es: 'Liso' }, { id: 't', en: 'spots', es: 'Lunares' }, { id: 's', en: 'stripes', es: 'Rayas' }, { id: 'e', en: 'stars', es: 'Estrellas' }, { id: 'h', en: 'hearts', es: 'Corazones' }, { id: 'f', en: 'flowers', es: 'Flores' }];
// f: forma del color y del artículo (0 un, 1 una, 2 unos, 3 unas). pl: en inglés va en plural, sin artículo. dib: se puede pedir con dibujo. desde: encargos hechos para tenerla
export const PRENDAS = [
  { id: 'dress', en: 'dress', es: 'vestido', f: 0, s: 'entero', dib: 1 }, { id: 'pyjamas', en: 'pyjamas', es: 'pijama', f: 0, pl: 1, s: 'entero', dib: 1 },
  { id: 'shirt', en: 'shirt', es: 'camisa', f: 1, s: 'arriba', dib: 1 }, { id: 'jumper', en: 'jumper', es: 'jersey', f: 0, s: 'arriba', dib: 1 }, { id: 'coat', en: 'coat', es: 'abrigo', f: 0, s: 'arriba', dib: 1, desde: 3 },
  { id: 'trousers', en: 'trousers', es: 'pantalones', f: 2, pl: 1, s: 'abajo', dib: 1 }, { id: 'skirt', en: 'skirt', es: 'falda', f: 1, s: 'abajo', dib: 1 }, { id: 'shorts', en: 'shorts', es: 'pantalones cortos', f: 2, pl: 1, s: 'abajo', dib: 1, desde: 3 },
  { id: 'shoes', en: 'shoes', es: 'zapatos', f: 2, pl: 1, s: 'pies' }, { id: 'boots', en: 'boots', es: 'botas', f: 3, pl: 1, s: 'pies' }, { id: 'socks', en: 'socks', es: 'calcetines', f: 2, pl: 1, s: 'pies', desde: 6 },
  { id: 'hat', en: 'hat', es: 'sombrero', f: 0, s: 'cabeza' }, { id: 'bow', en: 'bow', es: 'lazo', f: 0, s: 'cabeza' }, { id: 'cap', en: 'cap', es: 'gorra', f: 1, s: 'cabeza' }, { id: 'crown', en: 'crown', es: 'corona', f: 1, s: 'cabeza', desde: 12 },
  { id: 'scarf', en: 'scarf', es: 'bufanda', f: 1, s: 'extra' }, { id: 'bag', en: 'bag', es: 'bolso', f: 0, s: 'extra' }, { id: 'glasses', en: 'glasses', es: 'gafas', f: 3, pl: 1, s: 'extra', desde: 9 }, { id: 'cape', en: 'cape', es: 'capa', f: 1, s: 'extra', desde: 15 },
];
export const MODELOS = [
  { n: 'Ana', piel: '#ffd6a5', pelo: '#7a3b1e', t: 'largo' }, { n: 'Leo', piel: '#f3c08f', pelo: '#2b1d14', t: 'corto', chico: 1 }, { n: 'Zoe', piel: '#9a5f3c', pelo: '#2b1d14', t: 'monos' },
  { n: 'Inés', piel: '#ffdfc0', pelo: '#e4752e', t: 'coleta' }, { n: 'Omar', piel: '#b9794f', pelo: '#1f1a2e', t: 'rizos', chico: 1 }, { n: 'Mei', piel: '#ffe0b8', pelo: '#1f1a2e', t: 'melena' },
];
const col = id => COLORES.find(c => c.id === id), pre = id => PRENDAS.find(x => x.id === id), dib = id => DIBUJOS.find(d => d.id === id), mayus = s => s[0].toUpperCase() + s.slice(1);
export const prenda = pre, color = col;
const ORDEN = SITIOS.map(s => s[0]);

// ---------- Conjuntos ----------
export const LOOKS = 8;
export const vacio = (m = 0) => ({ m, p: {} });
export const escribe = l => l.m + '|' + ORDEN.filter(s => l.p[s]).map(s => l.p[s].join(',')).join(';');
export function leeLook(t) {
  const x = typeof t === 'string' && t.length < 200 && /^([0-5])\|(.*)$/.exec(t); if (!x) return null;
  const l = vacio(+x[1]);
  for (const y of x[2].split(';').filter(Boolean)) { const [id, c, d] = y.split(','), q = pre(id); if (!q || !col(c) || !dib(d)) return null; l.p = ponse(l.p, id, c, d); }
  return l;
}
// Pone una prenda: el vestido quita lo de arriba y lo de abajo, y al revés
export function ponse(p, id, c, d = 'l') {
  const s = pre(id).s, o = { ...p }; if (s === 'entero') { delete o.arriba; delete o.abajo; } if (s === 'arriba' || s === 'abajo') delete o.entero;
  o[s] = [id, c, d]; return o;
}
const nat = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
// n: encargos hechos en total; dia y hoy: estrellas dadas ese día; looks: el álbum
export function datos(p) {
  const o = p.moda && typeof p.moda === 'object' && !Array.isArray(p.moda) ? p.moda : {};
  return { n: nat(o.n), dia: typeof o.dia === 'string' ? o.dia.slice(0, 10) : '', hoy: nat(o.hoy), looks: (Array.isArray(o.looks) ? o.looks : []).filter(t => leeLook(t)).slice(-LOOKS) };
}
export const abiertas = n => PRENDAS.filter(x => n >= (x.desde || 0));
export const nuevasEntre = (a, b) => PRENDAS.filter(x => x.desde > a && x.desde <= b);
export const proxima = n => PRENDAS.filter(x => x.desde > n).sort((a, b) => a.desde - b.desde)[0] || null;

// ---------- Encargos ----------
// Cada encargo es una lista de peticiones: { p, c, d } o { no: sitio }. Las frases van sueltas para poder grabarlas todas
export const HOLA = 'Hello! I would like:', GRACIAS = 'Thank you! I love it!';
const NO = { cabeza: ['Nothing on my head, please.', 'Nada en la cabeza'], extra: ['No scarf and no bag, please.', 'Sin bufanda ni bolso'] };
export const frase = q => q.no ? [NO[q.no][0]] : [mayus(`${pre(q.p).pl ? '' : /^[aeiou]/.test(col(q.c).en) ? 'an ' : 'a '}${col(q.c).en} ${pre(q.p).en}.`), q.d && `With ${dib(q.d).en}.`].filter(Boolean);
export const traduce = q => q.no ? NO[q.no][1] : `${mayus(['un', 'una', 'unos', 'unas'][pre(q.p).f])} ${pre(q.p).es} ${col(q.c).c[pre(q.p).f]}${q.d ? ` con ${dib(q.d).es.toLowerCase()}` : ''}`;
// Todo lo que puede sonar en inglés, para grabarlo
export const frases = () => [HOLA, GRACIAS, ...Object.values(NO).map(x => x[0]), ...DIBUJOS.filter(d => d.en).map(d => `With ${d.en}.`), ...PRENDAS.flatMap(x => COLORES.map(c => frase({ p: x.id, c: c.id })[0]))];
export const cumple = (q, p) => q.no ? !(q.no === 'extra' ? p.extra && ['scarf', 'bag'].includes(p.extra[0]) : p[q.no]) : !!(p[pre(q.p).s] && p[pre(q.p).s][0] === q.p && p[pre(q.p).s][1] === q.c && (!q.d || p[pre(q.p).s][2] === q.d));
// Cuántas prendas, cuántas con dibujo y si hay algo que no quiere, por tramo de cursos y puesto en la jornada
const PLAN = { 1: [[1, 0], [1, 1], [2, 0]], 2: [[2, 0], [2, 1], [3, 1]], 3: [[2, 1, 1], [3, 1], [3, 2, 1]] };
export const tramo = curso => +curso <= 2 ? 1 : +curso <= 4 ? 2 : 3;
// falda: si el modelo pide también vestidos y faldas. En el diseño libre todo vale para todos
export function encargo(curso, i, n, falda = true, azar = Math.random) {
  const saca = l => l[Math.floor(azar() * l.length)], [cuantas, conDib, no] = PLAN[tramo(curso)][i % 3], hay = abiertas(n).filter(x => falda || !['dress', 'skirt'].includes(x.id)), l = [], usados = new Set();
  const sitios = azar() < .5 ? ['entero', 'pies', 'cabeza', 'extra'] : ['arriba', 'abajo', 'pies', 'cabeza', 'extra'], [base, ...resto] = sitios;
  const vetado = no ? saca(['cabeza', 'extra']) : '', baraja = resto.filter(s => s !== vetado).map(s => [azar(), s]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  for (const s of [base, ...baraja].slice(0, cuantas)) {
    const q = saca(hay.filter(x => x.s === s)), c = saca(COLORES.filter(x => !usados.has(x.id))); usados.add(c.id);
    l.push({ p: q.id, c: c.id, ...(q.dib && l.filter(x => x.d).length < conDib ? { d: saca(DIBUJOS.slice(1)).id } : {}) });
  }
  if (vetado) l.push({ no: vetado });
  return l;
}

// ---------- Dibujo ----------
const O = '#1d1440', S = `stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const linea = (d, a, c) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${a + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round"/>`;
const claro = c => c === 'w' || c === 'y' ? '#ff8fc4' : '#ffffff';
const MOTIVO = {
  t: c => `<circle cx="6" cy="6" r="3.2" fill="${c}"/><circle cx="15" cy="15" r="3.2" fill="${c}"/>`, s: c => `<path d="M0 5H18M0 14H18" stroke="${c}" stroke-width="4"/>`,
  e: c => `<path d="M9 2l2.100 4.600 5 .6-3.700 3.400 1 5L9 13.100l-4.400 2.500 1-5L1.900 7.200l5-.6z" fill="${c}"/>`, h: c => `<path d="M9 15C1 10 3 4 6.500 4 8 4 9 5.500 9 6.500 9 5.500 10 4 11.500 4 15 4 17 10 9 15z" fill="${c}"/>`,
  f: c => `<g fill="${c}"><circle cx="9" cy="5" r="2.800"/><circle cx="13" cy="8" r="2.800"/><circle cx="11.500" cy="12.500" r="2.800"/><circle cx="6.500" cy="12.500" r="2.800"/><circle cx="5" cy="8" r="2.800"/></g><circle cx="9" cy="9" r="2.200" fill="#ff9440"/>`,
};
// g: las piezas con el color y el dibujo elegidos; z: los detalles por encima; antes: lo que va por detrás del cuerpo
const F = {
  dress: { g: ['M74 111Q86 106 88 108Q100 119 112 108Q114 106 126 111L144 138L128 148L121 172L154 246Q100 264 46 246L79 172L72 148L56 138Z'], z: '<path d="M79 172Q100 180 121 172"/>' },
  pyjamas: { g: ['M76 176H124L131 278H104L100 206L96 278H69Z', 'M74 110Q86 106 88 108L100 122L112 108Q114 106 126 110L163 172L145 183L124 148L126 194H74L76 148L55 183L37 172Z'], z: '<path d="M100 122V194"/><g fill="#fff" stroke-width="3"><circle cx="107" cy="138" r="3.500"/><circle cx="107" cy="156" r="3.500"/><circle cx="107" cy="174" r="3.500"/></g>' },
  shirt: { g: ['M74 111Q86 106 88 108L100 122L112 108Q114 106 126 111L148 140L131 151L124 142L125 188H75L76 142L69 151L52 140Z'], z: '<path d="M88 108L84 122L100 122L116 122L112 108L100 122ZM100 122V188"/>', cuello: 1 },
  jumper: { g: ['M74 110Q86 106 88 107Q100 114 112 107Q114 106 126 110L163 172L145 183L124 148L126 192H74L76 148L55 183L37 172Z'], z: '<path d="M75 182H125M41 165L59 176M159 165L141 176M86 108Q100 122 114 108"/>' },
  coat: { g: ['M74 110Q86 106 88 108L100 128L112 108Q114 106 126 110L164 172L145 184L125 150L134 228H66L75 150L55 184L36 172Z'], z: '<path d="M100 128V228M88 108L82 130L100 128L118 130L112 108M76 192H88M112 192H124"/><g fill="#ffd84d" stroke-width="3"><circle cx="108" cy="146" r="4"/><circle cx="108" cy="168" r="4"/><circle cx="108" cy="190" r="4"/></g>' },
  trousers: { g: ['M76 174H124L131 278H104L100 206L96 278H69Z'], z: '<path d="M76 184H124"/>' },
  shorts: { g: ['M76 174H124L132 228H104L100 206L96 228H68Z'], z: '<path d="M76 184H124"/>' },
  skirt: { g: ['M78 174H122L150 236Q100 254 50 236Z'], z: '<path d="M77 183Q100 188 123 183M88 188L78 243M112 188L122 243M100 190V247"/>' },
  shoes: { g: ['M94 276Q98 298 84 299H62Q56 288 72 284L76 276Z', 'M106 276Q102 298 116 299H138Q144 288 128 284L124 276Z'], z: '' },
  boots: { g: ['M72 246H98V290Q98 299 88 299H60Q55 286 72 282Z', 'M128 246H102V290Q102 299 112 299H140Q145 286 128 282Z'], z: '<path d="M72 256H98M102 256H128"/>' },
  socks: { g: ['M75 252H97V288Q96 298 84 298H68Q62 288 75 282Z', 'M125 252H103V288Q104 298 116 298H132Q138 288 125 282Z'], z: '<path d="M75 260H97M103 260H125"/>' },
  hat: { g: ['M42 42Q100 16 158 42Q166 52 150 53Q100 36 50 53Q34 52 42 42Z', 'M66 38Q66 2 100 2Q134 2 134 38Q100 24 66 38Z'], z: '<path d="M66 32Q100 18 134 32" stroke-width="7"/>' },
  bow: { g: ['M126 24L102 8Q96 26 104 44ZM126 24L150 8Q156 26 148 44Z', 'M118 16H134V34H118Z'], z: '' },
  cap: { g: ['M58 48Q58 12 100 12Q142 12 142 48Q100 32 58 48Z', 'M112 38Q160 34 172 52Q142 48 118 50Z'], z: '<path d="M100 12V36"/>' },
  crown: { g: ['M62 44L56 6L80 24L100 0L120 24L144 6L138 44Q100 30 62 44Z'], z: '<g fill="#ffd84d" stroke-width="3"><circle cx="100" cy="25" r="5"/><circle cx="78" cy="31" r="4"/><circle cx="122" cy="31" r="4"/></g>' },
  scarf: { g: ['M108 116L130 172L108 180L94 122Z', 'M70 102Q100 122 130 102Q138 112 130 122Q100 138 70 122Q62 112 70 102Z'], z: '<path d="M111 170L115 180M121 167L125 176"/>' },
  bag: { g: ['M134 172H178Q184 204 176 210H136Q128 204 134 172Z'], z: '<path d="M144 172Q146 150 156 150Q166 150 168 172M133 186H179"/><circle cx="156" cy="188" r="4" fill="#ffd84d"/>' },
  glasses: { g: [], z: c => `<g fill="#cdefff" fill-opacity=".55" stroke="${c}" stroke-width="6"><circle cx="84" cy="70" r="14"/><circle cx="116" cy="70" r="14"/></g><path d="M98 68Q100 65 102 68" stroke="${c}" stroke-width="5"/>` },
  cape: { g: [], antes: 'M74 110Q100 100 126 110Q158 180 166 252Q100 276 34 252Q42 180 74 110Z', z: '<path d="M80 112Q100 126 120 112" stroke-width="7"/><circle cx="100" cy="120" r="6" fill="#ffd84d"/>' },
};
let serie = 0;
const pinta = (l, c, d, id) => l.map(x => `<path d="${x}" fill="${col(c).h}" ${S}/>${d !== 'l' ? `<path d="${x}" fill="url(#${id})" ${S}/>` : ''}`).join('');
function capa([k, c, d]) {
  const f = F[k], id = `mo${++serie}`, z = typeof f.z === 'function' ? f.z(col(c).h) : f.z;
  const def = d !== 'l' ? `<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse">${MOTIVO[d](claro(c))}</pattern>` : '';
  return { def, atras: f.antes ? pinta([f.antes], c, d, id) : '', frente: pinta(f.g, c, d, id) + (z ? `<g fill="none" ${S}>${z}</g>` : '') };
}
const PELO = {
  largo: [c => `<path d="M58 60Q50 110 56 136Q100 146 144 136Q150 110 142 60Z" fill="${c}" ${S}/>`, c => `<path d="M58 72Q52 20 100 20Q148 20 142 72Q136 48 112 40Q84 58 58 72Z" fill="${c}" ${S}/>`],
  corto: [() => '', c => `<path d="M59 68Q50 18 100 18Q150 18 141 68Q136 50 126 46Q96 54 76 44Q64 52 59 68Z" fill="${c}" ${S}/>`],
  monos: [c => `<circle cx="62" cy="28" r="18" fill="${c}" ${S}/><circle cx="138" cy="28" r="18" fill="${c}" ${S}/>`, c => `<path d="M59 66Q56 20 100 20Q144 20 141 66Q128 44 100 42Q72 44 59 66Z" fill="${c}" ${S}/>`],
  coleta: [c => `<path d="M134 34Q182 34 174 96Q168 122 152 116Q160 76 132 56Z" fill="${c}" ${S}/>`, c => `<path d="M59 70Q52 18 102 18Q150 20 141 66Q122 58 112 40Q92 62 59 70Z" fill="${c}" ${S}/>`],
  rizos: [() => '', c => `<path d="M60 66Q46 58 54 44Q50 28 68 26Q76 10 94 16Q110 6 122 18Q142 18 144 36Q156 48 140 66Q136 50 120 48Q110 40 100 47Q88 40 78 48Q64 52 60 66Z" fill="${c}" ${S}/>`],
  melena: [c => `<path d="M56 60Q50 96 58 108H142Q150 96 144 60Z" fill="${c}" ${S}/>`, c => `<path d="M58 66Q54 20 100 20Q146 20 142 66V56H58Z" fill="${c}" ${S}/>`],
};
// El modelo entero. cara: 'feliz' o 'duda'
export function modeloSVG(l, { cls = '', cara = 'feliz', quien = '' } = {}) {
  const M = MODELOS[l.m] || MODELOS[0], [atras, delante] = PELO[M.t], P = l.p, c = Object.fromEntries(Object.keys(P).map(s => [s, capa(P[s])])), f = s => c[s] ? c[s].frente : '', gafas = P.extra && P.extra[0] === 'glasses';
  const boca = cara === 'duda' ? 'M92 88Q100 84 108 88' : 'M88 84Q100 96 112 84';
  const bufanda = P.extra && ['scarf', 'cape'].includes(P.extra[0]);
  return `<svg class="mo-modelo ${cls}" viewBox="20 -6 164 312" role="img" aria-label="${quien || M.n}"><defs>${Object.values(c).map(x => x.def).join('')}</defs>${c.extra ? c.extra.atras : ''}${atras(M.pelo)}
    ${linea('M88 172L84 286', 16, M.piel)}${linea('M112 172L116 286', 16, M.piel)}${linea('M80 120L48 178', 13, M.piel)}${linea('M120 120L152 178', 13, M.piel)}<path d="M92 96H108V114H92Z" fill="${M.piel}" ${S}/>
    <path d="M76 112Q88 108 90 108Q100 118 110 108Q112 108 124 112L122 184H78Z" fill="#fff" ${S}/><path d="M77 172H123L126 200H102L100 192L98 200H74Z" fill="#e6e2f2" ${S}/>
    ${P.pies && P.pies[0] !== 'boots' ? f('pies') : ''}${f('abajo')}${P.pies && P.pies[0] === 'boots' ? f('pies') : ''}${f('entero')}${f('arriba')}${bufanda ? f('extra') : ''}
    <circle cx="100" cy="66" r="41" fill="${M.piel}" ${S}/><g fill="${O}"><circle cx="85" cy="70" r="5"/><circle cx="115" cy="70" r="5"/></g><circle cx="87" cy="68" r="1.700" fill="#fff"/><circle cx="117" cy="68" r="1.700" fill="#fff"/><circle cx="74" cy="83" r="6.500" fill="#ff8fa3" opacity=".6"/><circle cx="126" cy="83" r="6.500" fill="#ff8fa3" opacity=".6"/><path d="${boca}" fill="none" ${S}/>${gafas ? f('extra') : ''}${delante(M.pelo)}${f('cabeza')}${P.extra && !bufanda && !gafas ? f('extra') : ''}</svg>`;
}
// Solo la prenda, para los botones
const CAJA = { entero: '34 98 132 170', arriba: '30 98 140 136', abajo: '44 166 112 118', pies: '50 238 100 68', cabeza: '32 -6 144 64', extra: '60 96 124 118' }, PROPIA = { cape: '26 96 148 172', glasses: '62 46 76 48', scarf: '58 94 84 92', bag: '122 144 66 72', pyjamas: '30 100 140 186', bow: '94 2 64 48' };
export const prendaSVG = (id, c = 'p', d = 'l') => { const x = capa([id, c, d]); return `<svg viewBox="${PROPIA[id] || CAJA[pre(id).s]}" aria-hidden="true"><defs>${x.def}</defs>${x.atras}${x.frente}</svg>`; };
export const dibujoSVG = (d, c = 'p') => `<svg viewBox="0 0 36 36" aria-hidden="true"><defs>${d === 'l' ? '' : `<pattern id="mo${++serie}" x="9" y="9" width="18" height="18" patternUnits="userSpaceOnUse">${MOTIVO[d](claro(c))}</pattern>`}</defs><circle cx="18" cy="18" r="16" fill="${col(c).h}"/>${d === 'l' ? '' : `<circle cx="18" cy="18" r="16" fill="url(#mo${serie})"/>`}<circle cx="18" cy="18" r="16" fill="none" stroke="${O}" stroke-width="3"/></svg>`;
