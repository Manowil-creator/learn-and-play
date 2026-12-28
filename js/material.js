// Material que se ve (v4.4): el dibujo de cada pregunta de 1.º y 2.º. En Mates, fichas, bloques, balanzas y repartos hechos con los números
// de la pregunta; en lo demás, los dibujos de las cosas que se nombran. Solo pinta lo que ya dice la pregunta: nunca enseña la respuesta.
import { artPath } from './art.js';

const TINTA = '#1d1440', st = `stroke="${TINTA}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const AZUL = '#7dbbff', NAR = '#ff8a3d', AMAR = '#ffd166', VERDE = '#4ee06b', GRIS = '#eceaf5', BLANCO = '#ffffff', MORADO = '#c3a9ff', ROJO = '#d92b45';
const svg = (w, h, x, alt) => `<svg class="figura material" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${x}</svg>`;
const txt = (x, y, s, z = 22) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" font-family="Lilita One,system-ui,sans-serif" fill="${TINTA}">${s}</text>`;
const veces = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');

// ---------- Piezas de Mates ----------
const ficha = (x, y, c, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${st}/>`;
const cruz = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="${ROJO}" stroke-width="4.5" stroke-linecap="round"/>`;
// Marcos de diez: 5 por fila. pinta(i) devuelve lo que va en cada casilla
const marco = (n, pinta, alt) => { const m = Math.ceil(n / 10), w = m * 160 + 6;
  return svg(w, 76, veces(m, k => veces(10, i => { const x = 8 + k * 160 + i % 5 * 30, y = 8 + Math.floor(i / 5) * 30; return `<rect x="${x}" y="${y}" width="30" height="30" fill="${BLANCO}" ${st}/>` + (k * 10 + i < n ? pinta(k * 10 + i, x + 15, y + 15) : ''); })), alt); };
const suma = (a, b) => marco(a + b, (i, x, y) => ficha(x, y, i < a ? AZUL : NAR), `${a} fichas azules y ${b} naranjas`);
const resta = (a, b) => marco(a, (i, x, y) => ficha(x, y, AZUL) + (i >= a - b ? cruz(x, y) : ''), `${a} fichas y ${b} tachadas`);
const falta = (a, t) => marco(t, (i, x, y) => i < a ? ficha(x, y, AZUL) : '', `${t} casillas y ${a} fichas puestas`);
const puesto = n => marco(n > 10 ? 20 : 10, (i, x, y) => ficha(x, y, i === n - 1 ? ROJO : BLANCO), `Fila de fichas con una roja`);
// Bloques: placas de cien, barras de diez y cubos sueltos
function bloques(n, x0 = 4, y0 = 4) {
  const c = Math.floor(n / 100), d = Math.floor(n / 10) % 10, u = n % 10; let x = x0, o = '';
  for (let i = 0; i < c; i++) { o += `<rect x="${x}" y="${y0}" width="50" height="50" fill="${MORADO}" ${st}/><path d="${veces(4, k => `M${x + 10 * (k + 1)} ${y0}v50M${x} ${y0 + 10 * (k + 1)}h50`)}" stroke="${TINTA}" stroke-width="1"/>`; x += i % 5 === 4 || i === c - 1 ? 58 : 14; }
  for (let i = 0; i < d; i++) { o += `<rect x="${x}" y="${y0}" width="10" height="50" fill="${AZUL}" ${st}/><path d="${veces(9, k => `M${x} ${y0 + 5 * (k + 1)}h10`)}" stroke="${TINTA}" stroke-width="1"/>`; x += 16; }
  if (d) x += 4;
  for (let i = 0; i < u; i++) o += `<rect x="${x + i % 3 * 16}" y="${y0 + 36 - Math.floor(i / 3) * 17}" width="13" height="13" fill="${AMAR}" ${st}/>`;
  return { o, w: x + (u ? Math.min(u, 3) * 16 : 0) - x0 };
}
const bloque = n => { const b = bloques(n); return svg(b.w + 10, 60, b.o, 'Bloques de cien, de diez y sueltos'); };
const dosFilas = (a, b, s) => { const p = bloques(a, 34, 4), q = bloques(b, 34, 70), w = Math.max(p.w, q.w) + 42; return svg(w, 128, p.o + txt(14, 104, s, 26) + q.o, `${a} y ${b} en bloques`); };
const operacion = (a, b, s) => s === '+' ? a + b <= 20 ? suma(a, b) : dosFilas(a, b, '+') : a <= 20 ? resta(a, b) : dosFilas(a, b, '−');
// Casillas de un camino de números; '?' es la que falta
const casillas = l => { const w = l.some(x => String(x).length > 2) ? 56 : 46; return svg(l.length * (w + 8) + 8, 62, l.map((x, i) => `<rect x="${8 + i * (w + 8)}" y="8" width="${w}" height="44" rx="12" fill="${x === '?' ? AMAR : BLANCO}" ${st}/>${txt(8 + i * (w + 8) + w / 2, 38, x)}`).join(''), 'Camino de números'); };
const recta10 = n => { const a = Math.floor(n / 10) * 10; return svg(300, 74, `<path d="M20 44H280" ${st}/>${veces(11, i => `<path d="M${20 + i * 26} ${i % 10 ? 38 : 32}V${i % 10 ? 50 : 56}" ${st}/>`)}${txt(24, 72, a, 18)}${txt(276, 72, a + 10, 18)}<path d="M${20 + (n - a) * 26} 26l-9-16h18z" fill="${ROJO}" ${st}/>`, `Recta del ${a} al ${a + 10}`); };
// Filas de fichas: grupos iguales
const grupos = (a, b) => { const c = a > 5 ? 2 : 1, f = Math.ceil(a / c), k = b * c > 8 ? 17 : 24, w = b * k + 12; return svg(c * (w + 6) + 2, f * (k + 6) + 3, veces(a, i => { const x = 3 + Math.floor(i / f) * (w + 6), y = 3 + i % f * (k + 6); return `<rect x="${x}" y="${y}" width="${w}" height="${k + 2}" rx="9" fill="${GRIS}" ${st}/>` + veces(b, j => ficha(x + 6 + k / 2 + j * k, y + 1 + k / 2, AZUL, k * .33)); }), `${a} grupos de ${b}`); };
// Repartir n en p platos vacíos, o en bolsas que aún no se sabe cuántas son
const reparto = (n, p) => { const f = Math.ceil(n / 10), c = Math.min(n, 10), an = Math.max(c * 25, p * 56) + 8, y = f * 25 + 32; return svg(an, y + 18, veces(n, i => ficha(an / 2 - c * 12.5 + 12.5 + i % 10 * 25, 16 + Math.floor(i / 10) * 25, NAR, 9.5)) + veces(p, i => `<ellipse cx="${an / 2 - p * 28 + 28 + i * 56}" cy="${y}" rx="24" ry="12" fill="${BLANCO}" ${st}/><ellipse cx="${an / 2 - p * 28 + 28 + i * 56}" cy="${y}" rx="13" ry="6" fill="${GRIS}"/>`), p ? `${n} fichas para ${p} platos vacíos` : `${n} fichas`); };
// Cantidades de un problema, cada una en su caja y sin decir qué cuenta se hace
function cantidades(l) {
  let x = 4, o = '';
  for (const n of l) {
    if (n <= 10) { const c = Math.min(n, 5) || 1, w = Math.max(c * 25 + 12, 52); o += `<rect x="${x}" y="4" width="${w}" height="62" rx="12" fill="${GRIS}" ${st}/>` + veces(n, i => ficha(x + w / 2 - c * 12.5 + 12.5 + i % 5 * 25, 22 + Math.floor(i / 5) * 25, AMAR, 9.5)) + txt(x + w / 2, 90, n); x += w + 12; }
    else { const b = bloques(n, x + 8, 10); o += `<rect x="${x}" y="4" width="${b.w + 14}" height="62" rx="12" fill="${GRIS}" ${st}/>${b.o}${txt(x + b.w / 2 + 7, 90, n)}`; x += b.w + 26; }
  }
  return svg(x - 6, 96, o, `Cantidades: ${l.join(', ')}`);
}
const lado = (s, x) => `<rect x="${x}" y="16" width="112" height="40" rx="12" fill="${BLANCO}" ${st}/>${txt(x + 56, 43, s.replace(/_+/, '?'), 20)}<path d="M${x + 10} 62h92q-6 16-46 16t-46-16Z" fill="${AMAR}" ${st}/>`;
const balanza = (a, b) => svg(280, 122, `<path d="M64 82H216M140 78V108" ${st}/><path d="M112 116q28-20 56 0Z" fill="${MORADO}" ${st}/>${lado(a, 8)}${lado(b, 160)}`, 'Balanza con los dos lados');
const cdu = l => { // hasta cuatro cifras, con su columna de unidades de millar si hace falta
  const c4 = l.some(n => n > 999), cols = c4 ? ['UM', 'C', 'D', 'U'] : ['C', 'D', 'U'], colores = c4 ? [VERDE, MORADO, AZUL, AMAR] : [MORADO, AZUL, AMAR], k = cols.length;
  return svg(16 + k * 54, 34 + l.length * 40, cols.map((c, i) => `<rect x="${8 + i * 54}" y="4" width="54" height="26" fill="${colores[i]}" ${st}/>${txt(35 + i * 54, 24, c, 18)}`).join('') + l.map((n, f) => [...String(n).padStart(k, ' ')].map((c, i) => `<rect x="${8 + i * 54}" y="${30 + f * 40}" width="54" height="40" fill="${BLANCO}" ${st}/>${txt(35 + i * 54, 59 + f * 40, c, 26)}`).join('')).join(''), `Tabla de ${c4 ? 'unidades de millar, ' : ''}centenas, decenas y unidades`);
};
const COLOR = { roj: ROJO, azul: '#4361ee', verd: VERDE, amarill: AMAR, blanc: BLANCO, negr: TINTA, naranj: NAR };
const bolsa = l => { const n = l.reduce((s, x) => s + x[0], 0); let i = 0; return svg(190, 132, `<path d="M52 20Q95 34 138 20L128 36Q178 62 172 104Q166 128 95 128Q24 128 18 104Q12 62 62 36Z" fill="${GRIS}" ${st}/>` + l.map(([k, c]) => veces(k, () => { const f = Math.floor(i / 6), x = 36 + i % 6 * 24, s = ficha(x, 114 - f * 24, COLOR[c], 9.5); i++; return s; })).join(''), `Bolsa con ${n} bolas de colores`); };
const fila = l => { const w = 74; return svg(l.length * w + 40, 98, `<path d="M16 88V14l20 9-20 9" fill="${VERDE}" ${st}/>` + l.map((n, i) => `<g transform="translate(${36 + i * w} 0)"><path d="M12 72Q12 48 37 48T62 72Z" fill="${[AZUL, NAR, MORADO, AMAR, VERDE][i % 5]}" ${st}/><circle cx="37" cy="30" r="19" fill="#ffd9b8" ${st}/><path d="M30 29v3M44 29v3M31 38q6 5 12 0" fill="none" ${st}/>${txt(37, 92, n, 17)}</g>`).join(''), `Fila: ${l.join(', ')}`); };
const etiquetas = l => svg(l.length * 128 + 4, 62, l.map((x, i) => `<path d="M${6 + i * 128} 30l22-24h92v48h-92z" fill="${AMAR}" ${st}/><circle cx="${30 + i * 128}" cy="30" r="5" fill="${BLANCO}" ${st}/>${txt(78 + i * 128, 39, x, 24)}`).join(''), `Precios: ${l.join(', ')}`);
const partes = (n, k) => svg(n * 74 + 4, 74, veces(n, i => `<circle cx="${40 + i * 74}" cy="37" r="31" fill="${BLANCO}" ${st}/><path d="${k === 2 ? 'M0-31A31 31 0 0 1 0 31Z' : 'M0-31A31 31 0 0 1 31 0H0Z'}" transform="translate(${40 + i * 74} 37)" fill="${NAR}" ${st}/><path d="M${40 + i * 74} 6v62${k === 4 ? `M${9 + i * 74} 37h62` : ''}" ${st}/>`), k === 2 ? 'Mitades' : 'Cuartos');

const PALABRA = { un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10 };
// Dibujo de una pregunta de Mates, por la forma de su enunciado
export function dibujoMates(q) {
  const p = String(q.prompt).replace(/<[^>]*>/g, '').replace(/\s+/g, ' '), op = q.options || [], n = (p.match(/\d+/g) || []).map(Number); let m;
  const sirve = l => l.length && l.every(x => x > 0 && x < 1000);
  if (m = p.match(/^(?:¿Qué número (?:falta|va)[^?]*\?|¿Es verdad\?|¿Qué signo[^?]*\?) (.+?) (=|___) (.+?)$/)) {
    let x = null; const s = m[1] + ' ' + m[2] + ' ' + m[3];
    if ((x = s.match(/^(\d+) \+ ___ = (\d+)$/)) && +x[2] <= 20) return falta(+x[1], +x[2]);
    if ((x = s.match(/^___ \+ (\d+) = (\d+)$/)) && +x[2] <= 20) return falta(+x[1], +x[2]);
    if (m[1].length <= 9 && m[3].length <= 9) return balanza(m[1], m[3]);
  }
  if (m = p.match(/^(\d+) ([+−]) (\d+) = \?$/)) return sirve([+m[1]]) && +m[3] < 1000 ? operacion(+m[1], +m[3], m[2]) : '';
  if (m = p.match(/^(\d+) × (\d+) = \?$/)) return +m[1] && +m[1] <= 10 && +m[2] && +m[2] <= 10 ? grupos(+m[1], +m[2]) : ''; // con más, las fichas no se podrían contar
  if (/^\d+( \+ \d+){2,} = \?$/.test(p) && n.every(x => x <= 10)) return cantidades(n);
  if (m = p.match(/¿Qué multiplicación es (\d+)( \+ \d+)+/)) return grupos(n.length, n[0]);
  if (m = p.match(/justo (antes|después) del (\d+)/)) return casillas(m[1] === 'antes' ? ['?', +m[2], +m[2] + 1] : [+m[2] - 1, +m[2], '?']);
  if (/¿Qué número sigue\?|Cuenta de/.test(p) && n.length) return casillas([...p.replace(/^[^:?]*[:?]/, '').match(/\d+/g) || [], '?'].slice(-6));
  if (m = p.match(/(\d+) decenas? y (\d+) unidad/)) return bloque(+m[1] * 10 + +m[2]);
  if ((m = p.match(/(?:¿Cómo se lee (\d+)\?|completas hay en (\d+))/))) return bloque(+(m[1] || m[2]));
  if ((m = p.match(/¿Cómo se lee (\d+)\.º/)) && +m[1] <= 20) return puesto(+m[1]);
  if (/¿Qué número es «/.test(p) && +q.correct < 1000) return bloque(+q.correct);
  if (m = p.match(/En el número (\d{3,4})(?![\d\s]*\d)/)) return cdu([+m[1]]);
  if (/más (pequeño|grande)|de menor a mayor|de mayor a menor/.test(p) && op.every(x => /^\d+$/.test(x))) { const l = op.map(Number); return l.every(x => x < 100) ? cantidades(l) : l.every(x => x < 10000) ? cdu(l) : ''; }
  if (/decena está más cerca/.test(p) && n[0] < 100) return recta10(n[0]);
  if (m = p.match(/bolsa hay (.+?)\. /)) { const l = [...m[1].matchAll(/(\d+)(?: bolas?)? (roj|azul|verd|amarill|blanc|negr|naranj)/g)].map(x => [+x[1], x[2]]); return l.length && l.reduce((s, x) => s + x[0], 0) <= 24 ? bolsa(l) : ''; }
  if (m = p.match(/En la fila van ([^.]+)\./)) return fila(m[1].split(/, | [ye] /));
  if (m = p.match(/puesto (\d+)\.º/)) return casillas(+m[1] <= 5 ? [...Array(+m[1])].map((_, i) => i + 1) : [1, 2, 3, '…', +m[1]]);
  if ((m = p.match(/mitad de (\d+)/)) && +m[1] <= 40) return reparto(+m[1], 2);
  if (m = p.match(/doble de (\d+)/)) return +m[1] <= 10 ? grupos(2, +m[1]) : cantidades([+m[1], +m[1]]);
  if (m = p.match(/Repartes (\d+) .*?entre (\d+|\p{L}+)/u)) { const k = +m[2] || PALABRA[m[2]]; return k && +m[1] <= 50 && k <= 6 ? reparto(+m[1], k) : +m[1] <= 50 ? reparto(+m[1], 0) : ''; }
  if ((m = p.match(/(\d+) .*(bolsas|cajas|grupos|montones) de (\d+)/)) && +m[1] <= 50) return reparto(+m[1], 0);
  if ((m = p.match(/(?:Hay|Tienes|Compras|Son) (\d+) .*?(?:con|de) (\d+) .*?(?:cada|en cada)/)) && +m[1] * +m[2] <= 100) return grupos(+m[1], +m[2]);
  if (/€/.test(p) && n.length) return etiquetas([...p.matchAll(/(\d+) (?:€|euros)/g)].slice(0, 3).map(x => `${x[1]} €`));
  if (/letra/.test(p)) return '';
  if (/[Cc]uarto/.test(p)) return partes(2, 4); if (/[Mm]edi[oa]|mitad/.test(p)) return partes(2, 2);
  if (n.length > 1 && n.length <= 3 && sirve(n)) return cantidades(n);
  return '';
}

// ---------- Dibujos de las cosas que se nombran ----------
const D = {};
const lexico = t => t.trim().split(/\s+/).forEach(x => { const [k, v] = x.split('='); k.split(',').forEach(w => { D[w] = v; }); });
lexico(`perro,perra,perrito=dog-face gato,gata,gatito=cat-face pájaro,paloma,gorrión,loro,golondrina=bird pez,trucha,sardina=fish caballo,yegua,potro=horse-face rana=frog oso,osa=bear pato=duck león,leona=lion
mono=monkey-face elefante=elephant conejo=rabbit-face mano=raised-hand pie=foot boca=mouth diente,dientes,muela=tooth corazón=red-heart espalda=own:back rodilla=own:knee dedo=index-pointing-up
Navidad=christmas-tree reno=deer ciervo=deer regalo=wrapped-gift campana=bell estrella=star vela=candle trineo=sled nieve=snowflake parque=deciduous-tree tienda=convenience-store hospital=hospital biblioteca=books museo=classical-building
calle=motorway mercado=basket panadería,barra=baguette-bread cine=clapper-board jirafa=giraffe camisa,camiseta=t-shirt pantalón=jeans vestido=dress zapato,zapatilla=running-shoe sombrero=womans-hat gorra=billed-cap abrigo=coat calcetín,calcetines=socks guante=gloves
pijama=own:pyjamas falda=own:skirt jersey=own:jumper bufanda=scarf madre,mamá=woman padre,papá=man niña=girl niño=boy bebé=baby abuela=old-woman abuelo=old-man familia=own:family casa=house jardín=sunflower vaca,toro=cow cerdo=pig oveja=ewe cabra=goat ratón=mouse-face huevo=egg
leche=glass-of-milk granero=own:barn tractor=tractor manzana=red-apple plátano=banana pan=bread queso=cheese-wedge naranja,mandarina=tangerine tarta,pastel,bizcocho=shortcake pizza=pizza zanahoria=carrot fresa=strawberry melocotón=peach piña=pineapple sandía=watermelon kiwi=kiwi-fruit fruta=red-apple helado=ice-cream caramelo,chuche=candy piruleta=lollipop castaña=chestnut
agua,gota=droplet capa=own:cape escudo=shield cocina=cooking puerta=door ventana=window mesa=own:table silla=chair cama=bed bañera,ducha=bathtub escalera=ladder llave=key maestra,maestro,profesora,profesor=teacher médico,médica,doctora=health-worker veterinaria,veterinario=stethoscope bombero,bombera=firefighter policía=police-officer
agricultor,agricultora=farmer cocinero,cocinera=cook taxi=taxi cantante=singer piloto=pilot enfermera,enfermero=health-worker pintor,pintora=artist albañil=construction-worker semilla=seedling ojo=eyes oreja=ear nariz=nose lengua=tongue pierna=leg brazo=flexed-biceps
guitarra=guitar piano=musical-keyboard tambor=drum violín=violin trompeta=trumpet flauta=flute canción,música=musical-note árbol=deciduous-tree pino,bosque=evergreen-tree flor,tulipán=tulip girasol=sunflower río=national-park montaña=mountain mar,ola=water-wave playa=beach-with-umbrella cisne,lago=swan isla=desert-island piedra,roca=rock hoja=leaf-fluttering-in-wind
Tierra=globe-showing-europe-africa libro,cuento=closed-book lápiz=pencil colegio,cole,escuela=school pupitre=own:desk mochila=backpack tiburón=shark ballena=spouting-whale pulpo=octopus tortuga=turtle cangrejo=crab concha,caracol=spiral-shell arena=own:sand barco,barca=sailboat faro=own:lighthouse delfín=dolphin
sol,Sol=sun luna,Luna=crescent-moon planeta=ringed-planet cohete=rocket astronauta=astronaut cometa=comet telescopio=telescope fútbol,balón=soccer-ball pelota=volleyball baloncesto=basketball tenis=tennis patín,patines=roller-skate cumpleaños=birthday-cake coche=automobile autobús=bus tren=train avión=airplane bicicleta,bici=bicycle helicóptero=helicopter camión=delivery-truck moto=motorcycle
carretera=motorway puente=bridge-at-night rueda=wheel tormenta=cloud-with-lightning-and-rain nube=cloud lluvia=cloud-with-rain viento=wind-face arcoíris=rainbow muñeco=snowman gallina,pollito,gallo=hatching-chick hormiga=ant grillo=cricket búho=owl águila=eagle zorro=fox lobo=wolf leopardo=leopard canguro=kangaroo mapache=raccoon ardilla=chipmunk
globo=balloon reloj=stopwatch periódico=newspaper cámara=camera foto=camera carta=scroll teléfono=telephone móvil=mobile-phone televisión,tele=television bombilla,lámpara=light-bulb gafas=glasses moneda=coin basura=wastebasket hielo=ice fuego=fire herramienta=toolbox pincel,pintura=artist-palette premio=trophy cesta=basket`);
const singular = w => D[w] ? w : [w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ones$/, 'ón'), w.replace(/ces$/, 'z')].find(x => D[x]);
const busca = w => { const k = singular(w) || singular(w.toLowerCase()); return k ? D[k] : ''; };
export const dibujosDe = t => [...new Set((String(t).match(/\p{L}+/gu) || []).map(busca).filter(Boolean))];
// Una opción lleva dibujo si nombra una sola cosa: «La oveja», «pan»
export const dibujoOpcion = o => { const m = String(o).trim().replace(/\.$/, '').match(/^(?:(?:el|la|los|las|un|una|unos|unas) )?(\p{L}+)$/iu); return m ? busca(m[1]) : ''; };
const img = s => `<img class="art-icon" src="${artPath(s)}" alt="" draggable="false">`;
const tira = l => `<div class="material cosas" aria-hidden="true">${l.map(img).join('')}</div>`;

// El dibujo de cada tema, para cuando la pregunta no nombra nada que se pueda dibujar
const TEMA = {
  maths: `ordinales1=person-running,trophy ordinales=person-running,trophy medios=balance-scale,glass-of-milk comparaMide=balance-scale pasos1=right-arrow,person-running medidas1=balance-scale,glass-of-milk medir=pencil calendario=calendar cuerpos2=soccer-ball,wrapped-gift simetria=own:mates mental=brain estimar=direct-hit azar=question-mark problemas1=light-bulb`,
  lengua: `silabas=clapping-hands letra=input-latin-letters vocales=mouth,input-latin-letters pbd=input-latin-letters,pencil formar=input-latin-letters escuchar1=ear cortesia=handshake,speaking-head rimas=musical-notes contrarios=left-right-arrow articulos=boy,girl lectura=open-book mayusculas=pencil,input-latin-letters caQui=pencil,input-latin-letters ordenar=right-arrow,scroll digrafos=pencil,input-latin-letters unoVarios=red-apple,basket accion1=person-running,singer signos1=question-mark,speaking-head orden1=right-arrow,stopwatch textos1=scroll,newspaper cuentos1=closed-book,wolf adivinanzas=question-mark,light-bulb compuestas=own:lengua plurales=red-apple,basket cz=pencil,input-latin-letters gu=pencil,input-latin-letters puntos=pencil,scroll nombres=boy,house trabadas=pencil,input-latin-letters escuchar=ear textos=newspaper,scroll alfabeto=input-latin-letters,books campos=basket,books tiposFrase=speaking-head,question-mark mn=pencil,input-latin-letters rr=pencil,input-latin-letters femeninos=woman,man sinonimos=busts-in-silhouette comoEs=eyes,artist-palette cuando=left-arrow,right-arrow enlaces=right-arrow,scroll hablar=people-hugging,speaking-head cuentos=performing-arts,closed-book diminutivos=ant,elephant dosSentidos=light-bulb,closed-book`,
  natura: `sentidos=eyes,ear,nose vivos=seedling,rock higiene=tooth,bathtub siento1=smiling-face-with-smiling-eyes,crying-face,angry-face plantas1=seedling,sunflower comida1=farmer,basket mirar1=eyes,telescope casas=house,national-park animales1=national-park materiales1=toolbox,own:table luz1=light-bulb,ear cuidar1=seedling,people-hugging aparatos1=electric-plug,television mezcla1=glass-of-milk,ice nacer1=egg,hatching-chick animales=national-park plantas=seedling,tulip comer2=red-apple,person-in-bed,person-running emociones=smiling-face-with-smiling-eyes,crying-face,fearful-face adaptarse=national-park,deer cientifico=telescope,scroll comida=lion,ewe arboles=deciduous-tree,tulip vertebrados=fish,crab agua=droplet,ice materiales=rock,window mezclar=glass-of-milk,basket luzSonido=light-bulb,ear construir=toolbox,ladder aparatos2=mobile-phone,electric-plug crecer=baby,old-man`,
  sociales: `familia=own:family estaciones=cherry-blossom,sun,leaf-fluttering-in-wind,snowflake vial=motorway,automobile escuela1=school,backpack antes1=left-arrow,right-arrow cielo1=sun,crescent-moon iguales1=people-hugging barrio=convenience-store,house oficios1=cook,firefighter,farmer transportes1=bus,bicycle,train reciclar1=wastebasket,droplet paisajes1=beach-with-umbrella,mountain,cityscape fiestas1=party-popper,birthday-cake murcia1=sun,water-wave,own:lighthouse oficios=cook,farmer,pilot antes=telephone,mobile-phone normas=handshake,people-hugging cielo=sun,crescent-moon,star meteo=sun,cloud-with-rain,wind-face senales=motorway,police-officer reciclaje=wastebasket,scroll paisajes=mountain,water-wave pueblo2=house,cityscape cuidar=seedling,droplet orientarse=compass,world-map huellas=classical-building,scroll miRegion=sun,water-wave personas=trophy,books mundo2=globe-showing-europe-africa,airplane`,
  ingles: `frases1=speaking-head saludos=raised-hand,speaking-head numeros=input-numbers colores1=artist-palette cuerpo1=boy familia1=own:family permiso1=handshake cuantos1=question-mark,input-numbers dias1=calendar,sun aAn=red-apple,egg fiestasI1=party-popper numeros20=input-numbers frases2=speaking-head clase2=school,teacher toBe=smiling-face-with-smiling-eyes,tired-face puedoHay=flexed-biceps,question-mark gustos2=pizza,ice-cream rutina2=person-in-bed,tooth sonidos2=ear,musical-notes haveGot=backpack,dog-face describe2=elephant,ant tiempo2=stopwatch,calendar lectura1=open-book meses2=calendar notas2=scroll,pencil numeros50=input-numbers`,
};
const DE_TEMA = Object.fromEntries(Object.entries(TEMA).map(([m, t]) => [m, Object.fromEntries(t.split(' ').map(x => { const [k, v] = x.split('='); return [k, v.split(',')]; }))]));
export const dibujoTema = (m, id) => (DE_TEMA[m] || {})[id] || [];
// Donde la palabra engaña o es justo lo que se pregunta, solo sale el dibujo del tema
const SIN_COSAS = new Set(['dosSentidos', 'adivinanzas', 'signos1', 'textos1', 'alfabeto', 'escuchar', 'escuchar1', 'campos', 'comoEs', 'sinonimos', 'diminutivos', 'compuestas', 'accion1', 'nombres']);

// Preguntas que dicen su dibujo (js/temario/mates-ayudas.js): «grupos 3 2», «pencil,door» o nada
const CON_NUMEROS = { grupos, reparto, falta, casillas: (...l) => casillas(l), cantidades: (...l) => cantidades(l) };
function dibujoPropio(d) {
  const [k, ...l] = d.split(' ');
  if (Object.hasOwn(CON_NUMEROS, k)) return CON_NUMEROS[k](...l.map(x => /^\d+$/.test(x) ? +x : x));
  return d ? tira(d.split(',')) : '';
}

// Lo que se ve en una pregunta: { html, opciones }. opciones: el dibujo de cada respuesta, o nada si alguna no lo tiene
export function materialDe(m, q, id = q.guia) {
  const ops = (q.options || []).map(dibujoOpcion), todas = ops.length > 1 && ops.every(Boolean) && new Set(ops).size === ops.length;
  const pide = m !== 'ingles' || /significa|^Escucha/.test(q.prompt); // con «¿Cómo se dice perro?», los dibujos dirían la respuesta
  const opciones = todas && pide && !SIN_COSAS.has(id) ? ops : null, vetados = new Set([...ops, ...dibujosDe(q.correct)]);
  if (q.fig) return { html: '', opciones: null };
  if (typeof q.dibujo === 'string') return { html: dibujoPropio(q.dibujo), opciones: null };
  if (m === 'maths') { const h = dibujoMates(q); if (h) return { html: h, opciones: null }; }
  const texto = m === 'ingles' ? (String(q.prompt).match(/^¿Cómo se dice «([^»]+)»/) || [])[1] || '' : q.oir ? '' : `${conHueco(q)} ${q.lee || ''}`;
  const cosas = SIN_COSAS.has(id) ? [] : dibujosDe(texto).filter(x => !vetados.has(x)).slice(0, 3);
  // El dibujo del tema va entero si enseña varias de las respuestas; si solo enseñara la buena, se quita
  const buenas = dibujosDe(q.correct), otras = (q.options || []).filter(o => o !== q.correct).flatMap(dibujosDe), tema = dibujoTema(m, id), chiva = tema.some(x => buenas.includes(x)) && !tema.some(x => otras.includes(x));
  const l = cosas.length ? cosas : opciones ? [] : chiva ? tema.filter(x => !buenas.includes(x)) : tema;
  return { html: l.length ? tira(l) : '', opciones };
}
// «ma_era» con su letra puesta es una palabra que se puede dibujar: ayuda a saber cuál es, no cómo se escribe
const conHueco = q => /^\p{L}{1,3}$/u.test(q.correct) ? String(q.prompt).replace(/(?<=\p{L})_+|_+(?=\p{L})/gu, String(q.correct).toLowerCase()) : String(q.prompt);
export const conDibujo = (s, o) => s ? `${img(s)}<span>${o}</span>` : o;
