// Del texto de la pantalla al texto que se dice: números, monedas, medidas y signos con palabras, y frases partidas en trozos.
// Lo usan la app (js/speech.js) y el programa que graba las voces (tools/voces): los dos tienen que partir igual, porque cada grabación se busca por su texto.
const U = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' ');
const D = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const C = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
const ORD = ['', 'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo', 'undécimo', 'duodécimo'];
const PARTES = ['', '', 'medio', 'tercio', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
const FEM = /^(vez|veces|flor|flores|parte|partes|nube|nubes|llave|llaves|torre|torres|serpiente|serpientes|fracción|fracciones|unidad|unidades|clase|clases|calle|calles|noche|noches|luz|luces|reina|leche)$/i, MASC = /^(días?|mapas?|planetas?|problemas?|dibujos?)$/i;
const SUELTAS = /^(y|o|e|u|a|más|menos|por|entre|es|son|igual|de|del|al|desde|hasta|o|coma|que|se|dice|en|con|hacen|hay|está|va|van|no|sí|la|el|las|los|una|hacia|para|como|cuando|cada|tapa|mil)$/i;

// Género del número según la palabra que va detrás: 1 canica → una, 1 lápiz → un, y suelto → uno
const genero = sig => !sig || SUELTAS.test(sig) ? '' : FEM.test(sig) || (/as?$/i.test(sig) && !MASC.test(sig)) ? 'f' : 'm';
const conGenero = (t, g) => !g ? t : g === 'f' ? t.replace(/uno$/, 'una').replace(/cientos/g, 'cientas').replace(/quinientos/g, 'quinientas') : t.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
const hastaCien = n => n < 30 ? U[n] : n === 100 ? 'cien' : D[Math.floor(n / 10)] + (n % 10 ? ' y ' + U[n % 10] : '');
// Un número entero en los trozos con los que se dice: 1234 → ['mil', 'doscientos', 'treinta y cuatro']
export function trozosNumero(n, g = '') {
  if (n <= 100) return [conGenero(hastaCien(n), g)];
  if (n < 1000) return [conGenero(C[Math.floor(n / 100)], g), ...(n % 100 ? [conGenero(hastaCien(n % 100), g)] : [])];
  if (n < 1e6) { const m = Math.floor(n / 1000), r = n % 1000; return [...(m > 1 ? trozosNumero(m, 'm') : []), 'mil', ...(r ? trozosNumero(r, g) : [])]; }
  const m = Math.floor(n / 1e6), r = n % 1e6; return [...(m > 1 ? trozosNumero(m, 'm') : ['un']), m > 1 ? 'millones' : 'millón', ...(r ? trozosNumero(r, g) : [])];
}
const MEDIDAS = { km: 'kilómetros', m: 'metros', cm: 'centímetros', mm: 'milímetros', dm: 'decímetros', hm: 'hectómetros', dam: 'decámetros', kg: 'kilos', g: 'gramos', mg: 'miligramos', t: 'toneladas', l: 'litros', ml: 'mililitros', cl: 'centilitros', dl: 'decilitros', L: 'litros', h: 'horas', min: 'minutos', s: 'segundos', 'm²': 'metros cuadrados', 'cm²': 'centímetros cuadrados', 'km²': 'kilómetros cuadrados', 'km/h': 'kilómetros por hora' };
const RE_M = Object.keys(MEDIDAS).sort((a, b) => b.length - a.length).join('|');
const uno = t => t.replace('metros cuadrados', 'metro cuadrado').replace(/s$/, '');
const LETRAS = { b: 'be', c: 'ce', d: 'de', f: 'efe', g: 'ge', h: 'hache', j: 'jota', k: 'ka', l: 'ele', m: 'eme', n: 'ene', ñ: 'eñe', p: 'pe', q: 'cu', r: 'erre', s: 'ese', t: 'te', v: 'uve', w: 'uve doble', x: 'equis', z: 'zeta', ll: 'elle', rr: 'erre doble' };
const ROMANAS = { I: 'i', V: 'uve', X: 'equis', L: 'ele', C: 'ce', D: 'de', M: 'eme' };
const HUECO = '…';
// Siglas que se dicen letra a letra. Las demás (ONU, IVA, ONCE…) se leen como una palabra
const SIGLAS = { ADN: 'a de ene', DNI: 'de ene i', ONG: 'o ene ge', GPS: 'ge pe ese', SMS: 'ese eme ese', ABCD: 'a be ce de', BBB: 'be be be' };
const FORMAS = { '★': 'estrella', '●': 'círculo', '▲': 'triángulo' }, ALTO = { '⁴': 'a la cuarta', '⁵': 'a la quinta', '⁶': 'a la sexta' };
const VALE = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, romano = r => [...r].reduce((s, c, i) => s + (VALE[c] < VALE[r[i + 1]] ? -1 : 1) * VALE[c], 0);
// Números ya escritos con letras («dos mil trescientos siete»): se parten igual que si vinieran en cifras
const PAL = [...U.slice(1), 'un', 'una', 'veintiún', 'veintiuna', ...D.slice(3), 'cien', ...C.slice(1), ...C.slice(2).map(x => x.replace(/os$/, 'as')), 'mil', 'y'].sort((a, b) => b.length - a.length).join('|');
const RE_NUM = new RegExp(`(?<![\\p{L}])((?:(?:${PAL})\\s)*(?:mil|cien|\\p{L}*cient[oa]s?|quinient[oa]s)(?:\\s(?:${PAL}))+)(?![\\p{L}])`, 'giu');
const enPalabras = t => t.toLowerCase().replace(/(\p{L}+) y (\p{L}+)/gu, '$1_y_$2').split(' ').map(x => x.replace(/_/g, ' '));

// Arregla el texto en español. Los números se quedan en cifras: se pasan a palabras al partir la frase
export function habla(s) {
  let t = ' ' + String(s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;|[\u00a0\u202f]/g, ' ') + ' ';
  t = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1') // 25 000
    .replace(/vale ([★●▲])/g, (_, f) => `vale ${f === '★' ? 'la' : 'el'} ${FORMAS[f]}`).replace(/[★●▲]/g, f => FORMAS[f])
    .replace(/√(?= ?[\d_])/g, 'la raíz cuadrada de ').replace(/√/g, '').replace(/(\d)([⁴⁵⁶])/g, (_, n, e) => `${n} ${ALTO[e]}`)
    .replace(/(escala )(\d+):(\d+)/gi, '$1$2 a $3')
    .replace(/(?<!\p{L})(ADN|DNI|ONG|GPS|SMS|ABCD|BBB)(?!\p{L})/gu, x => SIGLAS[x])
    // En los siglos, los números romanos se dicen con su número: «siglos XVI y XVII», «entre el siglo V y el XV»
    .replace(/(?<!\p{L})(siglos? )([IVX]+)((?: y (?:el )?| al? | o (?:el )?)[IVX]+(?!\p{L}))?(?!\p{L})/giu, (_, s, r, x = '') => s + romano(r) + x.replace(/[IVX]+$/, romano))
    .replace(new RegExp(`(cuánt[oa]s) (${RE_M})(?![\\p{L}\\d²³/])`, 'giu'), (x, c, a) => MEDIDAS[a] ? `${c} ${MEDIDAS[a]}` : x)
    .replace(/(?<![\p{L}\d])(1 )?(mm|cm|dm|m|km)([²³])/gu, (_, u, l, e) => `${u || ''}${u ? uno(MEDIDAS[l]) : MEDIDAS[l]} ${e === '²' ? 'cuadrado' : 'cúbico'}${u ? '' : 's'}`).replace(/CO₂/g, 'ce o dos').replace(/(Carlos|Alfonso|Felipe|Jaime|Isabel|Fernando) ([IVX]+)(?![\p{L}])/gu, (_, n, r) => { const k = romano(r), o = k > 10 ? k : ORD[k]; return `${n} ${n === 'Isabel' ? o.replace(/o$/, 'a') : o}`; })
    .replace(new RegExp(`(\\d) ?(${RE_M}) *= *(?:_+|…|\\?)? *(${RE_M})(?![\\p{L}\\d])`, 'gu'), (_, n, a, b) => `${n} ${a} son ¿cuántos ${MEDIDAS[b]}?`.replace('cuántos toneladas', 'cuántas toneladas').replace('cuántos horas', 'cuántas horas'))
    .replace(new RegExp(`(\\d[\\d,]*) ?(${RE_M})(?![\\p{L}\\d²/])`, 'gu'), (_, n, a) => `${n} ${n === '1' ? uno(MEDIDAS[a]) : MEDIDAS[a]}`)
    .replace(/\ben (km|m|cm|kg|g|l|m²|cm²|km²|ml|mm)(?![\p{L}\d²])/gu, (_, a) => `en ${MEDIDAS[a]}`)
    .replace(/(\d+),(\d{1,2}) ?€/g, (_, e, c) => { const n = +c.padEnd(2, '0'), ct = `${n} céntimo${n === 1 ? '' : 's'}`; return !n ? `${e} euro${e === '1' ? '' : 's'}` : e === '0' ? ct : `${e} euro${e === '1' ? '' : 's'} con ${n}`; })
    .replace(/(\d+) ?€/g, (_, e) => `${e} euro${e === '1' ? '' : 's'}`).replace(/€/g, 'euros')
    .replace(/(\d+) ?(?:cts?|cént)\b\.?/g, '$1 céntimos')
    .replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => `${{ 1: 'una', 21: 'veintiuna' }[+h] || +h}${+m ? ` y ${+m}` : ' en punto'}`)
    .replace(/(\d) ?%/g, '$1 por ciento').replace(/%/g, ' por ciento ').replace(/(\d) ?°C/g, '$1 grados').replace(/(\d) ?°/g, '$1 grados')
    .replace(/(\d+)\.([ºª])/g, (_, n, x) => ORD[n] ? (x === 'ª' ? ORD[n].replace(/o$/, 'a') : ORD[n]) : n)
    .replace(/\b(\d+)\/(\d+)\b/g, (_, a, b) => { const p = PARTES[b]; return p ? `${a} ${+b === 2 ? (a === '1' ? 'medio' : 'medios') : p + (a === '1' ? '' : 's')}` : `${a} partido por ${b}`; })
    // Números romanos, letra a letra: si se dijera el número se daría la respuesta. En los siglos y los reyes se dejan
    .replace(/(?<!(?:siglos?|Felipe|Alfonso|Carlos|el) )(?<![\p{L}\d'’-])[IVXLCDM]{2,}(?![\p{L}\d'’-])/gu, r => [...r].map(c => ROMANAS[c]).join(', '))
    .replace(/(\d)²/g, '$1 al cuadrado').replace(/(\d)³/g, '$1 al cubo')
    .replace(/×/g, ' por ').replace(/÷/g, ' entre ').replace(/≠/g, ' no es igual a ').replace(/＞|&gt;/g, ' mayor que ').replace(/＜|&lt;/g, ' menor que ')
    .replace(/ = \?/g, ' ').replace(/([\s(])-(?=\p{L})/gu, '$1').replace(/−|(\s)-(?=\s*\d)/g, ' menos ').replace(/\s\+\s?(?=[\p{L}\d…_¿(])/gu, ' más ').replace(/\s=\s/g, ' igual a ').replace(/ de \+(?![\p{L}\d])/gu, ' de signo más');
  t = t.replace(/\b1 (decena|centena)s\b/g, '1 $1').replace(/(?<=\p{Ll})-(?=\p{Lu}\p{Ll})/gu, ' ').replace(/(?<=\p{L}{2}|(?<!\p{L})[aeiou])(?<!ty)-(?=\p{L})/giu, ', ').replace(/ - /g, ', '); // ven-ta-na, pero no twenty-one
  t = t.replace(/(\d|más|menos|por|entre|igual a) *(?:_+|…)(?= *(?:más|menos|por|entre|igual a|$))/g, '$1 cuánto').replace(/^ *(?:_+|…)(?= *(?:más|menos|por|entre) )/, ' cuánto')
    .replace(/_+/g, HUECO).replace(/\.\.\./g, HUECO)
    .replace(/(?<![\p{L}\d'’])(ll|rr|[b-df-hj-np-tv-zñ])(?![\p{L}\d'’])/giu, (_, l) => LETRAS[l.toLowerCase()] || l)
    .replace(/[—–|/]/g, ', ').replace(/[()[\]]/g, ', ').replace(/[«»"“”*▶◀✕→✓•]/g, ' ').replace(/;/g, ',');
  return t.replace(/\s+/g, ' ').replace(/ ([.,:?!])/g, '$1').replace(/([.:?!¿¡]),/g, '$1').replace(/,(?:\s*,)+/g, ',').replace(/,([.?!])/g, '$1').replace(/^[\s,.]+/, '').replace(/[\s,]+$/, '').trim();
}

// Parte un texto ya arreglado en frases
export const frases = t => (t.match(/[^.?!]+[.?!]*(?=\s|$)|[^\s]+/g) || []).map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x));
const finDe = f => /\?$/.test(f) ? '?' : /!$/.test(f) ? '!' : '.';
const limpio = t => t.replace(/[¿¡]/g, '').replace(/[\s,:.…?!]+$/, '').replace(/^[\s,:.…]+/, '').replace(/\s+/g, ' ').trim();
// El nombre de una grabación: minúsculas, sin signos de abrir y con la marca del final. «,» quiere decir que la frase sigue
export const nombre = (t, fin) => limpio(t).toLowerCase() + fin;

// «Where is the bank? Go ___. (todo recto)»: lo del paréntesis final va en español, salvo que sea la palabra inglesa que hay que cambiar
const EN_INGLES = /^(\d+|interesting|dangerous|beautiful|bad|happy|hot|old|big|tall|fast|small|expensive|good|easy|drink|eat|see|run|go|get|buy|have|take|come|make|write|jump|win)$/;
export function dosIdiomas(texto) {
  const x = String(texto).match(/^(.*?)\s*\(([^()]+)\)\s*$/s);
  return !x ? [[texto, 'en-GB']] : [[x[1], 'en-GB'], EN_INGLES.test(x[2]) ? [x[2], 'en-GB'] : [x[2], 'es-ES']].filter(y => y[0]);
}

// Lo mismo que habla(), para el inglés: libras, horas, números largos y siglas. Al preguntar cómo se dice un número no se dice: sería la respuesta
const enIngles = t => t.replace(/How do you say (the year )?\d[\d.,/ ]*%?( in English)?\?/g, (_, a) => `How do you say this ${a ? 'year' : 'number'}?`)
  .replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/£(\d+)(?:\.(\d\d))?/g, (_, l, p) => `${l} pound${l === '1' ? '' : 's'}${p ? ` ${+p}` : ''}`)
  .replace(/(\d)\.(\d\d) ?m\b/g, (_, a, b) => `${a} metre${a === '1' ? '' : 's'} ${b}`).replace(/(?<![\d.])(\d{1,2})[.:](\d\d)(?!\d)/g, (_, h, m) => `${h} ${+m ? m : "o'clock"}`).replace(/(\d{3}) (\d{4})(?!\d)/g, (_, a, b) => `${[...a].join(' ')}, ${[...b].join(' ')}`)
  .replace(/((?:in|since|by|until|year) |^)(1[1-9]|20)(\d\d)(?!\d|\.\d|\s*pound)/gi, (x, a, s, r) => +r === 0 ? (s === '20' ? x : a ? `${a}${s} hundred` : x) : s === '20' && +r < 10 ? x : `${a}${s} ${+r < 10 ? `oh ${+r}` : r}`)
  .replace(/\b[A-Z](?:-[A-Z])+\b/g, x => x.replace(/-/g, ', ')).replace(/ \+ /g, ' plus ').replace(/(\d) ?%/g, '$1 per cent').replace(/\bP\.E\.?/g, 'P E').replace(/\bP\.S\.?/g, 'P S,').replace(/\bBrrr\b/g, 'Burr');

// Un texto en las frases que hay que decir. De cada una: dicho (el texto), entera (el nombre de su grabación, si es una sola) y piezas (para montarla
// con los números y los huecos sueltos). pausa: segundos de silencio delante
export function partir(texto, ingles = false) {
  if (ingles) {
    const t = enIngles(String(texto)).replace(/<[^>]*>/g, ' ').replace(/[«»"“”*→]/g, ' ').replace(/[—–]/g, ' ').replace(/_+/g, HUECO).replace(/’/g, "'").replace(/\s+/g, ' ').trim();
    return (t.match(/[^.?!]+[.?!]*(?=\s|$)|[^\s]+/g) || []).map(f => f.trim()).filter(f => /[\p{L}\d]/u.test(f)).map(f => ({ entera: nombre(f.replace(/…/g, ' … '), finDe(f)), dicho: f, piezas: enHuecos(f) }));
  }
  return frases(habla(texto)).map(f => {
    const piezas = [], fin = finDe(f), dicho = [];
    f.split(HUECO).forEach((x, i, todas) => {
      if (i) dicho.push(HUECO);
      const l = x.split(/(\d+(?:,\d+)?)/); let hueco = i > 0;
      const pon = (t, coma) => { piezas.push({ t, pausa: hueco ? .45 : coma ? .1 : 0 }); hueco = false; };
      // Las listas también van a trozos: «En la fila van | Omar, | Sara, | Iker | y Nora.»
      const lista = y => { const p = y.split(/\s*[,:]\s+/); return p.flatMap((z, k) => (k && k === p.length - 1 && z.match(/^(\p{L}+) (y \p{L}+[.?!]?)$/u) || [0, z]).slice(1).map((v, n) => [v, k > 0 && !n])).filter(([v]) => limpio(v)); };
      l.forEach((y, k) => {
        if (k % 2) {
          const [e, d] = y.split(','), sig = (l[k + 1].match(/^\s*([\p{L}]+)/u) || [])[1], g = d ? '' : genero(sig);
          const n = e.length > 1 && e[0] === '0' ? [...e].flatMap(c => trozosNumero(+c)) : trozosNumero(+e, g);
          if (d) n.push('coma', ...(d[0] === '0' ? [...d].flatMap(c => trozosNumero(+c)) : trozosNumero(+d)));
          n.forEach(z => pon(z)); dicho.push(n.join(' '));
        } else if (limpio(y)) { lista(y).forEach(([v, coma]) => v.split(RE_NUM).forEach((w, q) => { if (q % 2) enPalabras(w).forEach(z => pon(z)); else if (limpio(w)) pon(limpio(w), !q && coma); })); dicho.push(y); } else if (y.trim()) dicho.push(y);
      });
      if (i < todas.length - 1 && !piezas.length) hueco = true;
    });
    return { entera: nombre(dicho.join(' ').replace(/\s+/g, ' ').replace(/ ([.,:?!])/g, '$1'), fin), dicho: dicho.join(' ').replace(/\s+/g, ' ').replace(/ ([.,:?!])/g, '$1').trim(), piezas: piezas.map((p, i) => ({ t: p.t, n: nombre(p.t, i === piezas.length - 1 && !f.replace(/[.?!]+$/, '').endsWith(HUECO) ? fin : ','), pausa: p.pausa })) };
  }).filter(f => f.piezas.length);
}
function enHuecos(f) {
  const l = f.split(HUECO), fin = finDe(f), r = [];
  l.forEach((x, i) => { if (limpio(x)) r.push({ t: limpio(x), n: nombre(x, i === l.length - 1 ? fin : ','), pausa: i ? .45 : 0 }); });
  return r;
}
// Huella de una grabación: 32 bits de su voz y su nombre
export function huellaVoz(voz, n) {
  let h = 0x811c9dc5; const s = voz + '|' + n;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12;
  return (h >>> 0).toString(36);
}
