// Lengua castellana de 1.º a 6.º: 12 niveles, dos por curso.
// Los bancos son fichas de una línea: pregunta | correcta | falsa | falsa | falsa | explicación.
import { rnd, pick, shuffle, pares, may, mc, banco } from './util.js';
import { LECTURAS } from './lecturas.js';
import { ORDENAR } from './ordenar.js';
import { conMas } from './lengua-mas.js';
import { GJ_MAS, BV_MAS, H_MAS, TONICA_MAS, TIEMPOS_MAS, FAM_MAS, TILDE_MAS } from './lengua-mas2.js';
import { LLY_MAS } from './lengua-mas3.js';
import { LENGUA1, LENGUA2 } from './primero.js';
import { LENGUA5, LENGUA6 } from './tercero.js';
import { LENGUA7, LENGUA7B, LENGUA8, LENGUA8B } from './cuarto.js';
import { LENGUA9, LENGUA9B, LENGUA10, LENGUA10B } from './quinto.js';
import { LENGUA11, LENGUA11B, LENGUA12, LENGUA12B } from './sexto.js';
import { MIN, DES, LENGUA3, LENGUA3B, LENGUA4, LENGUA4B } from './segundo.js';

const SIL = 'sol;pan;flor;tren;ca-sa;me-sa;li-bro;pe-rro;ga-to;lu-na;que-so;ár-bol;pe-lo-ta;ven-ta-na;za-pa-to;ca-mi-no;ca-ba-llo;to-ma-te;pi-ra-ta;gui-ta-rra;co-ne-jo;pa-ra-guas;ma-ri-po-sa;e-le-fan-te;cho-co-la-te;bi-ci-cle-ta;co-co-dri-lo;or-de-na-dor;te-lé-fo-no;di-no-sau-rio;za-na-ho-ria;mur-cié-la-go;a-e-ro-puer-to;re-fri-ge-ra-dor;hi-po-pó-ta-mo;luz;pez;rey;tos;mar;cruz;ni-ño;ra-na;si-lla;co-che;lo-bo;pan-da;bar-co;le-che;ga-lli-na;cu-cha-ra;bu-fan-da;tor-tu-ga;ji-ra-fa;pe-pi-no;co-ci-na;es-tre-lla;be-ren-je-na'.split(';');
const silabas = max => () => { const w = pick(SIL.filter(x => x.split('-').length <= max)), n = w.split('-').length; return mc(`¿Cuántas sílabas tiene «${w.replace(/-/g, '')}»?`, String(n), ['1', '2', '3', '4', '5'], `Da una palmada por sílaba: ${w}. Son ${n}.`); };
const EMPIEZA = 'árbol,barco,casa,dado,elefante,flor,gato,hilo,isla,jirafa,luna,mano,nube,oso,pato,queso,ratón,sol,tomate,uva,vaca,zapato'.split(',');
const letra = () => { const w = pick(EMPIEZA), o = EMPIEZA.filter(x => x[0] !== w[0]), l = w[0].normalize('NFD')[0].toUpperCase(); return Math.random() < .5 ? mc(`¿Qué palabra empieza por la misma letra que «${w}»?`, { a: 'avión', b: 'bota', c: 'coche', d: 'dedo', e: 'escoba', f: 'foca', g: 'goma', h: 'huevo', i: 'iglú', j: 'jamón', l: 'libro', m: 'mesa', n: 'nariz', o: 'oveja', p: 'pera', q: 'quince', r: 'rana', s: 'silla', t: 'taza', u: 'uña', v: 'vela', z: 'zorro' }[l.toLowerCase()], o, `Las dos empiezan por ${l}.`) : mc(`¿Con qué letra empieza «${w}»?`, l, o.map(x => x[0].normalize('NFD')[0].toUpperCase()), `${may(w)} empieza por ${l}.`); };
const ART = [['el', 'gato,libro,sol,árbol,coche,pan,niño,avión,zapato,lápiz,queso,barco,dedo,pez'], ['la', 'casa,luna,mesa,flor,niña,nube,mano,silla,nariz,pelota,puerta,vaca,luz,sal'], ['los', 'gatos,libros,árboles,niños,peces,coches,zapatos,lápices,trenes,dedos,lobos'], ['las', 'casas,flores,niñas,nubes,manos,estrellas,sillas,pelotas,puertas,luces,vacas']];
const articulo = () => { const [a, l] = pick(ART), w = pick(l.split(',')); return mc(`¿Qué falta? «___ ${w}»`, a, ['el', 'la', 'los', 'las'], `Se dice «${a} ${w}».`); };
const PLU = pares('pez,peces;lápiz,lápices;luz,luces;canción,canciones;árbol,árboles;ratón,ratones;reloj,relojes;jardín,jardines;voz,voces;nuez,nueces;mes,meses;autobús,autobuses;nariz,narices;rey,reyes;flor,flores;pared,paredes;avión,aviones;cruz,cruces;tren,trenes;león,leones;botón,botones;camión,camiones;disfraz,disfraces;papel,papeles;mujer,mujeres;color,colores;balón,balones;lombriz,lombrices;actriz,actrices;raíz,raíces;ciudad,ciudades;hospital,hospitales;caracol,caracoles;motor,motores;tambor,tambores;calcetín,calcetines;sartén,sartenes');
const plural = () => { const [s, p] = pick(PLU); return mc(`El plural de «${s}» es…`, p, [s + 's', s + 'es', s.replace(/z$/, 's') + 'es', s + 'ses', s + 'os', s + 'as'], /z$/.test(s) ? `Si acaba en z, cambia a c y añade -es: ${s}, ${p}.${/[áéíóú]/.test(s) && !/[áéíóú]/.test(p) ? ` Ya no lleva tilde: ${p}.` : ''}` : s === 'rey' ? 'La y del final suena como i, y también se añade -es: rey, reyes.' : `Si acaba en consonante, se añade -es: ${s}, ${p}.${/[áéíóú]/.test(s) && !/[áéíóú]/.test(p) ? ` Ya no lleva tilde: ${p}.` : ''}`, { teclea: true }); };
const plurales = () => (Math.random() < .15 ? VARIOS : plural)();
const GEN = pares('actor,actriz;rey,reina;gallo,gallina;caballo,yegua;toro,vaca;padre,madre;hombre,mujer;profesor,profesora;príncipe,princesa;tío,tía;duque,duquesa;león,leona;carnero,oveja;héroe,heroína;emperador,emperatriz;alcalde,alcaldesa;yerno,nuera;tigre,tigresa;abuelo,abuela;gato,gata;perro,perra;maestro,maestra;doctor,doctora;pintor,pintora;lobo,loba;nieto,nieta;primo,prima;vecino,vecina;cocinero,cocinera;panadero,panadera;director,directora;escritor,escritora;oso,osa;conde,condesa;barón,baronesa;jardinero,jardinera;bailarín,bailarina;campeón,campeona;pastor,pastora;padrino,madrina;conejo,coneja');
const femenino = () => { const [m, f] = pick(GEN); return mc(`El femenino de «${m}» es…`, f, GEN.map(x => x[1]), `${may(m)}, ${f}.`, { teclea: true }); };
const dos = (tab, f) => () => { const [a, b] = pick(tab), s = Math.random() < .5; return f(s ? b : a, s ? a : b, tab.flat().filter(x => x !== a && x !== b)); };
const antonimo = s => dos(pares(s), (a, b, all) => mc(`¿Qué palabra es lo contrario de «${a}»?`, b, all, `«${may(a)}» y «${b}» son contrarios (antónimos).`));
const sinonimo = s => dos(pares(s), (a, b, all) => mc(`¿Qué palabra significa casi lo mismo que «${a}»?`, b, all, `«${may(a)}» y «${b}» son sinónimos.`));
const ANT1 = 'grande,pequeño;día,noche;caliente,frío;rápido,lento;feliz,triste;abrir,cerrar;subir,bajar;lleno,vacío;limpio,sucio;duro,blando;nuevo,viejo;dentro,fuera;fuerte,débil;empezar,terminar;ganar,perder;cerca,lejos;blanco,negro;dormir,despertar;mojado,seco;delante,detrás;arriba,abajo;mucho,poco';
const ANT4 = 'generoso,egoísta;valiente,cobarde;antiguo,moderno;permitir,prohibir;construir,destruir;amigo,enemigo;aparecer,desaparecer;verdad,mentira;victoria,derrota;ancho,estrecho;claro,oscuro;áspero,suave;aumentar,disminuir;salvaje,doméstico;profundo,superficial;escaso,abundante;recordar,olvidar;húmedo,seco;interior,exterior;culpable,inocente;presente,ausente;sincero,falso;ascender,descender;máximo,mínimo';
const SIN2 = 'contento,feliz;mirar,observar;rápido,veloz;bonito,hermoso;hablar,conversar;enorme,gigante;casa,hogar;cansado,agotado;listo,inteligente;caminar,andar;tranquilo,sereno;valiente,audaz;romper,quebrar;regalo,obsequio;miedo,temor;barco,navío;delgado,flaco;coche,automóvil;cama,lecho;colegio,escuela;lanzar,tirar';
const SIN4 = 'antiguo,viejo;alumno,estudiante;médico,doctor;elegir,escoger;ocultar,esconder;auxilio,socorro;extraño,raro;sencillo,fácil;pelea,riña;obtener,conseguir;reparar,arreglar;suceder,ocurrir;finalizar,acabar;enfadado,furioso;rostro,cara;relato,cuento;error,equivocación;idioma,lengua;hallar,encontrar;regresar,volver;aroma,olor;calmar,tranquilizar';
// Ortografía: se completa la palabra, sin enseñar nunca la forma mal escrita. Una por línea: palabra | letra | por qué. Solo dos opciones: las que un niño confunde.
const letras = (ops, texto) => { const t = texto.trim().split('\n').map(x => x.split('|').map(y => y.trim())); return () => { const [w, c, r] = pick(t), sin = c.startsWith('sin'); return mc(`¿Qué falta en «${w}»?`, c, ops, `Se escribe «${w.replace('__', sin ? '' : c)}»: ${r}.`); }; };
const HUECOS = (s, ops, regla = '') => { const l = pares(s); return () => { const [w, c, r = regla] = pick(l); return mc(`¿Qué falta en «${w}»?`, c, ops, `Se escribe «${w.replace('__', c)}»${r ? ': ' + r : ''}.`); }; };
const CAQUI = HUECOS('__eso,qu;__ama,c;__uaderno,c;__oche,c;mos__ito,qu;pe__eño,qu;va__a,c;__uchara,c;par__e,qu;__ince,qu', ['c', 'qu', 'z'], 'ca, que, qui, co, cu');
const CZ = HUECOS('__apato,z;__ielo,c;__umo,z;__ebra,c;__ine,c;a__úcar,z;co__ina,c;pi__arra,z;__orro,z;lápi__es,c;on__e,c;ca__ador,z', ['c', 'z', 's'], 'za, ce, ci, zo, zu');
const GU = HUECOS('__itarra,gu;__ato,g;ju__ete,gu;__orro,g;man__era,gu;__usano,g;á__ila,gu;hormi__a,g;ho__era,gu;a__ua,g;espa__etis,gu', ['g', 'gu', 'j'], 'ga, gue, gui, go, gu');
const MB = HUECOS('ca__po,m,antes de p va m;ta__bor,m,antes de b va m;i__vierno,n,antes de v va n;bo__bero,m,antes de b va m;tie__da,n,es de la familia de «tendero»;ca__peón,m,antes de p va m;e__viar,n,antes de v va n;a__fibio,n,antes de f va n;so__brero,m,antes de b va m;li__pio,m,antes de p va m;co__ejo,n,es de la familia de «conejera»', ['m', 'n']);
const RR = HUECOS('pe__o que ladra,rr,suena fuerte entre vocales;ca__etera,rr,suena fuerte entre vocales;__atón,r,al principio se pone una sola;to__e alta,rr,suena fuerte entre vocales;ca__a con ojos y boca,r,suena suave;En__ique,r,detrás de n va una sola;guita__a,rr,suena fuerte entre vocales;__osa,r,al principio se pone una sola;ti__a la pelota,r,suena suave;bu__o que rebuzna,rr,suena fuerte entre vocales;ma__iposa,r,suena suave', ['r', 'rr']);
const GER = 'los verbos en -ger van con g (menos tejer)';
const GJ = letras(['g', 'j'], `
__ente | g | es de la familia de «gentío»
__irafa | j | se escribe con j, como «jinete» y «jilguero»
co__er | g | ${GER}
prote__er | g | ${GER}
reco__er | g | ${GER}
te__er | j | es la excepción: los demás verbos en -ger van con g
via__ero | j | viene de «viaje»
relo__ero | j | viene de «reloj»
gara__e | j | las palabras en -aje van con j
mensa__e | j | las palabras en -aje van con j
__irasol | g | es la flor que gira, y «girar» va con g
__enio | g | es de la familia de «genial»
__igante | g | es de la familia de «gigantesco»
tar__eta | j | es de la familia de «tarjetero»
cole__io | g | las palabras en -gio van con g
pá__ina | g | es de la familia de «paginar»
e__ercicio | j | las palabras que empiezan por eje- van con j
ca__ero | j | viene de «caja»${GJ_MAS}`);
const BIR = 'los verbos en -bir van con b (menos hervir, servir y vivir)', ABA = 'el pasado en -aba va con b';
const BV = letras(['b', 'v'], `
__icicleta | b | bi- quiere decir «dos», y tiene dos ruedas
__estido | v | es de la familia de «vestir»
a__uela | b | es de la familia de «abuelo», también con b
escri__ir | b | ${BIR}
reci__ir | b | ${BIR}
vi__ir | v | es una de las excepciones: hervir, servir y vivir van con v
ser__ir | v | es una de las excepciones: hervir, servir y vivir van con v
in__ierno | v | detrás de n va v
__razo | b | delante de r va b
__lanco | b | delante de l va b
nue__o | v | los adjetivos en -evo van con v
canta__a | b | ${ABA}
juga__a | b | ${ABA}
salta__an | b | ${ABA}
octa__a | v | los adjetivos en -avo y -ava van con v
__erano | v | es de la familia de «veraniego»
ha__itación | b | es de la familia de «habitar»
nie__e | v | es de la familia de «nevar»${BV_MAS}`);
const HUE = 'las palabras que empiezan por hue- llevan h', HIE = 'las palabras que empiezan por hie- llevan h';
const H = letras(['h', 'sin h'], `
__acer | h | es de la familia de «hacemos»
__ormiga | h | es de la familia de «hormiguero»
__uevo | h | ${HUE}
__ueso | h | ${HUE}
__ielo | h | ${HIE}
__ierba | h | ${HIE}
__ospital | h | es de la familia de «hospitalario»
__ermano | h | es de la familia de «hermandad»
__umo | h | es de la familia de «humareda»
a__ora | h | viene de «hora»
zana__oria | h | lleva la h en medio y no suena
almo__ada | h | lleva la h en medio y no suena
bú__o | h | lleva la h en medio y no suena
caca__uete | h | lleva la h en medio, delante de -ue
__abuela | sin h | es de la familia de «abuelo», sin h
__invierno | sin h | es de la familia de «invernal», sin h
__elefante | sin h | empieza directamente por e
__abrir | sin h | es de la familia de «abierto», sin h
te__atro | sin h | se separa te-a-tro, sin h${H_MAS}`);
const ILLO = 'las palabras en -illo y -illa van con ll';
const LLY = letras(['ll', 'y'], `
__uvia | ll | es de la familia de «llover»
__ave | ll | es de la familia de «llavero»
__ogur | y | se escribe con y, como «yema» y «yoyó»
amari__o | ll | ${ILLO}
casti__o | ll | ${ILLO}
si__a | ll | ${ILLO}
bocadi__o | ll | ${ILLO}
ma__or | y | es de la familia de «mayoría»
desa__uno | y | es de la familia de «ayuno»
a__er | y | es de la familia de «anteayer»
ca__e | ll | es de la familia de «callejón»
pla__a | y | es de la familia de «playero»
pa__aso | y | es de la familia de «payasada»
bote__a | ll | es de la familia de «botellín»
pro__ecto | y | es de la familia de «proyector»
a__udar | y | es de la familia de «ayudante»${LLY_MAS}`);

// Siempre dentro de una frase: «azul» o «juego» solos pueden ser varias clases de palabra
const CLASES = 'El perro pequeño ladra;La niña alegre canta;El coche rojo frena;Mi abuela simpática cocina;Un pájaro azul vuela;La maestra nueva explica;El río ancho crece;Mi hermano mayor corre;La sopa caliente humea;El caballo veloz salta;La luna redonda brilla;El gato gris duerme;Un niño amable saluda;La puerta vieja chirría;Tu prima pequeña ríe;El viento frío sopla'.split(';').map(f => [f, f.split(' ')]);
const PQ = { Sustantivo: 'nombra personas, animales, cosas o sentimientos', Adjetivo: 'dice cómo es', Verbo: 'dice qué hace o qué pasa' };
const clase = () => { const [f, w] = pick(CLASES), i = rnd(1, 3), c = ['', 'Sustantivo', 'Adjetivo', 'Verbo'][i], why = `«${may(w[i])}» es un ${c.toLowerCase()}: ${PQ[c]}.`; return Math.random() < .5 ? mc(`¿Qué clase de palabra es «${w[i]}» en «${f}»?`, c, ['Sustantivo', 'Adjetivo', 'Verbo', 'Artículo'], why) : mc(`En «${f}», ¿cuál es el ${c.toLowerCase()}?`, w[i], w, why); };
const TONICA = 'ra-TÓN;ME-sa;ca-MIÓN;pe-LO-ta;MÚ-si-ca;ÁR-bol;pa-PEL;ven-TA-na;PÁ-ja-ro;re-LOJ;za-PA-to;LÁ-piz;ji-RA-fa;te-LÉ-fo-no;co-ra-ZÓN;ma-ri-PO-sa;MÁ-qui-na;co-LOR;BRÚ-ju-la;a-ZÚ-car;a-mis-TAD'.split(';').concat(TONICA_MAS.split(';'));
const junta = t => t.replace(/-/g, '').toLowerCase();
const tonica = () => { const t = pick(TONICA), s = t.split('-'), c = s.find(x => x === x.toUpperCase()).toLowerCase(); const otras = ['ma', 'lo', 'ti', 'ra', 'pe'].filter(x => !s.map(y => y.toLowerCase()).includes(x)); return mc(`¿Cuál es la sílaba que suena más fuerte en «${junta(t)}»?`, c, [], `Se dice ${t}: la sílaba tónica es «${c}».`, { options: [c, ...[...s.map(x => x.toLowerCase()).filter(x => x !== c), ...shuffle(otras)].slice(0, 3)] }); };
const acento = () => { const t = pick(TONICA), s = t.split('-'), i = s.length - 1 - s.findIndex(x => x === x.toUpperCase()), c = ['Aguda', 'Llana', 'Esdrújula'][i]; return mc(`¿Qué tipo de palabra es «${junta(t)}» por su acento?`, c, ['Aguda', 'Llana', 'Esdrújula', 'Sin sílaba tónica'], `Suena fuerte la ${['última', 'penúltima', 'antepenúltima'][i]} sílaba (${t}): es ${c.toLowerCase()}.`); };
// Palabra con un hueco en una vocal | letra | tipo. Entran también palabras sin tilde, para que haya que pensarlo
const TILDE = 'cami__n,ó,a;rat__n,ó,a;sof__,á,a;comp__s,á,a;franc__s,é,a;jard__n,í,a;__rbol,á,l;l__piz,á,l;az__car,ú,l;f__cil,á,l;d__bil,é,l;c__mic,ó,l;m__sica,ú,e;p__jaro,á,e;tel__fono,é,e;mi__rcoles,é,e;pl__tano,á,e;m__dico,é,e;pap__l,e,a;rel__j,o,a;col__r,o,a;fel__z,i,a;par__d,e,a;verd__d,a,a;am__r,o,a;c__sa,a,l;j__ven,o,l;m__sa,e,l;l__nes,u,l;z__pato,a,x;p__lota,e,x;c__mino,a,x'.split(';').concat(TILDE_MAS.split(';')).map(x => x.split(','));
const VOCAL = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }, PORQUE = { a: ['es aguda y acaba en vocal, n o s: lleva tilde', 'es aguda y no acaba en vocal, n ni s: sin tilde'], l: ['es llana y no acaba en vocal, n ni s: lleva tilde', 'es llana y acaba en vocal, n o s: sin tilde'], e: ['es esdrújula: siempre lleva tilde'], x: ['', 'es llana y acaba en vocal, y la fuerza no cae en esa sílaba: sin tilde'] };
const tilde = () => { const [w, c, t] = pick(TILDE), lleva = !VOCAL[c], sin = lleva ? Object.keys(VOCAL).find(k => VOCAL[k] === c) : c; return mc(`¿Qué falta en «${w}»?`, c, [sin, VOCAL[sin]], `Se escribe «${w.replace('__', c)}»: ${PORQUE[t][lleva ? 0 : 1]}.`); };

const VERBOS = { cantar: ['canto', 'cantas', 'canta', 'cantamos', 'cantáis', 'cantan'], comer: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'], vivir: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'], jugar: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'], ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'], hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'], ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], leer: ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'], escribir: ['escribo', 'escribes', 'escribe', 'escribimos', 'escribís', 'escriben'], dormir: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'], querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'] };
const PERS = [['Yo', 0], ['Tú', 1], ['Mi hermano', 2], ['Ella', 2], ['Marta y yo', 3], ['Nosotras', 3], ['Vosotros', 4], ['Tú y Leo', 4], ['Los niños', 5], ['Ellas', 5]];
const RESTO = { cantar: ['Ahora', 'una canción'], comer: ['Todos los días', 'fruta'], vivir: ['Ahora', 'en una casa nueva'], jugar: ['Todos los días', 'al fútbol'], ir: ['Cada tarde', 'al parque'], tener: ['Ahora', 'un perro'], hacer: ['Ahora', 'un dibujo'], ser: ['Ahora', 'de este equipo'], leer: ['Cada noche', 'un cuento'], escribir: ['Ahora', 'una carta'], dormir: ['Cada noche', 'nueve horas'], querer: ['Ahora', 'un vaso de agua'] };
const persona = () => { const v = pick(Object.keys(VERBOS)), [s, i] = pick(PERS); return mc(`${RESTO[v][0]} ${s === 'Marta y yo' ? s : s[0].toLowerCase() + s.slice(1)} ______ ${RESTO[v][1]}. (${v})`, VERBOS[v][i], VERBOS[v], `${['Yo', 'Tú', 'Vosotros'].includes(s) ? 'Con «' + s.toLowerCase() + '» se dice' : s + ' = ' + ['yo', 'tú', 'él o ella', 'nosotros', 'vosotros', 'ellos'][i] + ', así que se dice'} «${VERBOS[v][i]}».`, { teclea: true }); };
const TPO = { Pasado: 'comí,saltamos ayer,viajaron,dormiste,jugaba,escribió,compraron,leímos ayer', Presente: 'como ahora,salto,viajan,duermes,juega,escribe,compran,leen', Futuro: 'comeré,saltaremos,viajarán,dormirás,jugará,escribirá,comprarán,leeréis' };
for (const t in TPO) TPO[t] += ',' + TIEMPOS_MAS[t];
const tiempo = () => { const t = pick(Object.keys(TPO)), w = pick(TPO[t].split(',')); return mc(`¿En qué tiempo está «${w}»?`, t, ['Pasado', 'Presente', 'Futuro', 'Infinitivo'], `«${may(w)}» habla de algo que ${{ Pasado: 'ya pasó', Presente: 'pasa ahora', Futuro: 'pasará después' }[t]}.`); };
// El tiempo verbal en uso: qué pasó antes, durante o después, sin pedir el nombre del tiempo
const TIEMPOS = banco(`
«Cuando llegué, Ana ya había cenado.» ¿Qué pasó primero? | Ana cenó | Yo llegué | Las dos cosas a la vez | «Había cenado» cuenta algo anterior a otra cosa pasada.
«Leía un cuento cuando sonó el timbre.» ¿Qué estaba pasando ya? | La lectura | El timbre | Ninguna de las dos | «Leía» dice lo que duraba; «sonó», lo que pasó de repente.
«Cenaremos cuando vuelva papá.» ¿Qué pasará primero? | Volverá papá | Cenaremos | Las dos cosas a la vez | Primero vuelve y después se cena.
«El tren había salido cuando compramos el billete.» ¿Pudieron subir? | No, ya se había ido | Sí, todavía estaba | Sí, salió después | «Había salido» es anterior a comprar el billete.
«De pequeño jugaba en esa plaza.» ¿Qué cuenta? | Algo que hacía muchas veces | Algo que hizo una sola vez | Algo que hará | «Jugaba» sirve para costumbres del pasado.
«Ayer jugué en esa plaza.» ¿Qué cuenta? | Algo que pasó y terminó | Una costumbre de siempre | Algo que pasará | «Jugué» cuenta un hecho terminado.
«Si tuviera alas, volaría.» ¿Está volando? | No, lo imagina | Sí, ahora mismo | Sí, voló ayer | «Volaría» habla de algo que solo pasaría con una condición.
«Mientras Leo pintaba, Sara recogía.» ¿Cuándo pasó? | Las dos cosas a la vez | Primero pintó Leo | Primero recogió Sara | «Mientras» une dos acciones que duran a la vez.
Completa: «Ayer nosotros ______ al museo.» | fuimos | iremos | vamos | «Ayer» pide un pasado.
Completa: «Mañana ______ los deberes.» | haré | hice | hacía | «Mañana» pide un futuro.
Completa: «Cuando era pequeña, ______ con un oso de peluche.» | dormía | dormiré | duermo | Es una costumbre del pasado.
Completa: «Estaba lloviendo y de repente ______ el sol.» | salió | saldrá | sale | El relato va en pasado, y «de repente» cuenta un hecho puntual.
Completa: «Cuando llegamos, la película ya ______.» | había empezado | empezará | empieza | Empezó antes de que llegáramos.
Completa: «Todas las noches el abuelo nos ______ un cuento.» El relato va en pasado. | contaba | contará | cuenta | Era una costumbre: contaba.
Completa: «Hoy todavía no ______ el desayuno.» | he tomado | tomaré ayer | había tomado mañana | «Hoy todavía» une el pasado con ahora: he tomado.
«Abrió la puerta, entró y encendió la luz.» ¿Qué hizo al final? | Encender la luz | Entrar | Abrir la puerta | Los hechos se cuentan en el orden en que pasaron.`);
const MODO = pares('que yo cante,cante,Subjuntivo;¡canta más alto!,canta,Imperativo;canto muy bien,canto,Indicativo;ojalá venga Leo,venga,Subjuntivo;vino ayer,vino,Indicativo;¡venid aquí!,venid,Imperativo;quiero que comas,comas,Subjuntivo;comes mucho,comes,Indicativo;¡come despacio!,come,Imperativo;cuando llegues a casa,llegues,Subjuntivo;llegaremos tarde,llegaremos,Indicativo;¡escuchad!,escuchad,Imperativo;espero que duermas bien,duermas,Subjuntivo;duermen aquí,duermen,Indicativo');
const modo = () => { const [f, v, m] = pick(MODO); return mc(`En «${f}», ¿en qué modo está «${v}»?`, m, ['Indicativo', 'Subjuntivo', 'Imperativo'], `${{ Indicativo: 'El indicativo cuenta hechos reales', Subjuntivo: 'El subjuntivo expresa deseos, dudas o algo que aún no es real', Imperativo: 'El imperativo da órdenes o consejos' }[m]}.`); };
const COL = pares('ovejas,rebaño;peces,banco;abejas,enjambre;lobos,manada;músicos,orquesta;árboles,bosque;soldados,ejército;barcos,flota;estrellas,constelación;pájaros,bandada;libros,biblioteca;jugadores,equipo;islas,archipiélago;alumnos,alumnado');
const ANIM = ['ovejas', 'peces', 'abejas', 'lobos', 'pájaros']; // «manada» o «bandada» valen para varios: no se mezclan entre sí
const colectivo = () => { const [a, b] = pick(COL); return mc(`¿Cómo se llama un conjunto de ${a}?`, may(b), COL.filter(x => x[0] === a || !(ANIM.includes(a) && ANIM.includes(x[0]))).map(x => may(x[1])), `Un conjunto de ${a} es ${/(orquesta|flota|constelación|bandada|biblioteca|manada)$/.test(b) ? 'una' : 'un'} ${b}: es un nombre colectivo.`); };
const FAM = pares('pan,panadero,panera,panel;flor,florero,florista,flotar;mar,marinero,marea,martes;zapato,zapatero,zapatilla,zapear;libro,librería,librero,librar;sol,soleado,solar,solo;casa,casero,caseta,casi;fruta,frutero,frutería,frustrar;leche,lechero,lechería,lecho;' + FAM_MAS);
const familia = () => { const [a, b, c, no] = pick(FAM), f = Math.random() < .5; const mas = shuffle(FAM.filter(x => x[0] !== a)); return f ? mc(`¿Cuál es de la familia de «${a}»?`, pick([b, c]), [no, mas[0][1], mas[1][2]], `«${may(b)}» y «${c}» vienen de «${a}». «${may(no)}» se parece, pero significa otra cosa.`) : mc(`¿Cuál NO es de la familia de «${a}»?`, no, [a, b, c], `«${may(no)}» se escribe parecido, pero no tiene que ver con «${a}».`); };
const ORDEN = 'abeja,barco,casa,dedo,elefante,foca,gato,hoja,isla,jarra,lobo,mesa,nube,oso,pera,queso,rana,sapo,tomate,uva,vaca,zorro'.split(',');
const abecedario = () => { const l = shuffle(ORDEN).slice(0, 4), s = [...l].sort((a, b) => a < b ? -1 : 1), p = Math.random() < .5; return mc(`En orden alfabético, ¿cuál va ${p ? 'primero' : 'la última'}?`.replace('va primero', 'va la primera'), p ? s[0] : s[3], l, `El orden es: ${s.join(', ')}.`); };

const MAYUS = banco(`
¿Qué palabra se escribe siempre con mayúscula? | Madrid | mesa | perro | jugar | Los nombres de ciudades van con mayúscula.
¿Qué palabra se escribe siempre con mayúscula? | Lucía | niña | amiga | abuela | Los nombres de personas van con mayúscula.
¿Qué palabra se escribe siempre con mayúscula? | España | país | calle | playa | Los nombres de países van con mayúscula.
¿Cómo empieza siempre una frase? | Con mayúscula | Con un punto | Con una coma | Con un número | La primera letra de una frase va en mayúscula.
¿Qué se pone al final de una frase? | Un punto | Una coma | Una mayúscula | Un dibujo | El punto dice que la frase ha terminado.
¿Qué frase está bien escrita? | Leo tiene un perro. | leo tiene un perro. | Leo tiene un Perro | leo Tiene un perro. | Mayúscula en Leo, que empieza la frase y es un nombre, y punto al final.
¿Cuántas palabras hay en «El gato duerme»? | 3 | 2 | 4 | 5 | El, gato, duerme: 3 palabras.
¿Cuántas palabras hay en «Mi casa es azul»? | 4 | 3 | 5 | 2 | Mi, casa, es, azul: 4 palabras.
¿Cuántas palabras hay en «Ana come pan»? | 3 | 2 | 4 | 1 | Ana, come, pan: 3 palabras.
¿Qué frase está ordenada? | La niña salta. | Niña salta la. | Salta niña la. | La salta niña. | Primero quién y luego qué hace.
¿Qué frase está ordenada? | El perro come. | Come perro el. | Perro el come. | El come perro. | Primero quién y luego qué hace.`);
const RIMA = banco(`
¿Qué palabra rima con «gato»? | pato | luna | perro | gota | Gato y pato acaban en -ato.
¿Qué palabra rima con «luna»? | cuna | lana | sol | libro | Luna y cuna acaban en -una.
¿Qué palabra rima con «camión»? | avión | camino | coche | cama | Camión y avión acaban en -ión.
¿Qué palabra rima con «casa»? | masa | cosa | mesa | coche | Casa y masa acaban en -asa.
¿Qué palabra rima con «ratón»? | botón | rata | queso | ropa | Ratón y botón acaban en -tón.
¿Qué palabra rima con «flor»? | tambor | flan | rosa | fila | Flor y tambor acaban en -or.
¿Qué palabra rima con «ventana»? | manzana | puerta | viento | verano | Ventana y manzana acaban en -ana.
¿Qué palabra rima con «estrella»? | botella | estufa | cielo | silla | Estrella y botella acaban en -ella.
¿Qué palabra rima con «zapato»? | plato | zapatilla | bota | pie | Zapato y plato acaban en -ato.
¿Qué palabra rima con «oso»? | hermoso | osa | tigre | uva | Oso y hermoso acaban en -oso.`);
const FRASES = banco(`
¿Qué tipo de frase es «¿Vienes al parque?»? | Pregunta | Exclamación | Negación | Orden | Lleva signos de interrogación.
¿Qué tipo de frase es «¡Qué frío hace!»? | Exclamación | Pregunta | Negación | Orden | Lleva signos de exclamación: expresa sorpresa o emoción.
¿Qué frase dice que NO? | Hoy no hay clase. | Hoy hay clase. | ¿Hay clase? | ¡Hay clase! | Lleva la palabra «no»: es negativa.
¿Qué frase está bien escrita? | ¿Cómo te llamas? | Cómo te llamas? | ¿Cómo te llamas | Cómo te llamas. | En español, los signos se abren y se cierran.
¿Qué frase está bien escrita? | ¡Feliz cumpleaños! | Feliz cumpleaños! | ¡Feliz cumpleaños | Feliz, cumpleaños¡ | En español, los signos se abren y se cierran.
¿Qué frase es una orden? | Cierra la puerta. | La puerta es azul. | ¿Está cerrada? | No hay puerta. | Pide a alguien que haga algo.
¿Dónde va la coma? | Compré pan, leche y queso. | Compré, pan leche y queso. | Compré pan leche y, queso. | Compré pan leche, y queso. | La coma separa las cosas de una lista, menos la última, que lleva «y».
Completa la lista: «En la mochila llevo un lápiz, una goma ___ un cuaderno.» | y | , | . | Antes de lo último de la lista va «y», sin coma.`);
const VARIOS = banco(`
¿Qué frase habla de varios? | Los gatos duermen. | El gato duerme. | Mi gato duerme. | Un gato duerme. | «Los gatos» está en plural.
¿Qué frase habla de uno solo? | La niña corre. | Las niñas corren. | Los niños corren. | Mis primas corren. | «La niña» está en singular.
¿Qué frase habla de varias? | Las flores huelen bien. | La flor huele bien. | Mi flor huele bien. | Esta flor huele bien. | «Las flores» está en plural.
¿Qué palabra habla de uno solo? | lápiz | lápices | peces | luces | «Lápiz» está en singular.`);
const PREFIJOS = banco(`
¿Qué significa «deshacer»? | Lo contrario de hacer | Volver a hacer | Hacer antes | Hacer mucho | El prefijo des- indica lo contrario.
¿Qué significa «releer»? | Volver a leer | No leer | Leer antes | Leer mal | El prefijo re- indica repetición.
¿Qué significa «imposible»? | Que no es posible | Muy posible | Posible otra vez | Casi posible | El prefijo im- indica negación.
¿Qué significa «prehistoria»? | Antes de la historia | Después de la historia | Contra la historia | Mucha historia | El prefijo pre- significa «antes».
¿Qué significa «submarino»? | Que va bajo el mar | Que va sobre el mar | Junto al mar | Sin mar | El prefijo sub- significa «debajo».
¿Qué prefijo forma lo contrario de «feliz»? | in- | re- | pre- | sub- | Infeliz: que no es feliz.
¿Qué prefijo forma lo contrario de «ordenar»? | des- | re- | pre- | bi- | Desordenar es lo contrario de ordenar.
¿Qué palabra acabada en -ero es un oficio? | Panadero | Florero | Monedero | Salero | -ero forma nombres de oficios: panadero, cocinero.
¿Qué es un «arbolito»? | Un árbol pequeño | Un árbol grande | Un árbol feo | Muchos árboles | -ito forma diminutivos.
¿Qué es un «cochazo»? | Un coche grande | Un coche pequeño | Un taller | Muchos coches | -azo forma aumentativos.
¿Qué palabra tiene un sufijo de lugar? | Librería | Librito | Librazo | Libro | -ería indica el sitio donde se vende o hace algo.
¿Cuántas ruedas tiene un «triciclo»? | Tres | Dos | Una | Cuatro | El prefijo tri- significa «tres».
¿Qué palabra es compuesta? | Sacapuntas | Lapicero | Punta | Sacar | Saca + puntas: dos palabras juntas.
¿Qué palabra es compuesta? | Paraguas | Aguacero | Lluvia | Parada | Para + aguas.
¿Qué palabra es compuesta? | Abrelatas | Lata | Abridor | Abierto | Abre + latas.`);
const PALABRAS4 = banco(`
En «Mi casa», ¿qué palabra es «mi»? | Posesivo | Verbo | Sustantivo | Adverbio | Dice de quién es la casa.
En «Esta mesa», ¿qué palabra es «esta»? | Demostrativo | Posesivo | Verbo | Pronombre personal | Señala qué mesa es: esta, esa o aquella.
En «Tres gatos», ¿qué palabra es «tres»? | Numeral | Posesivo | Verbo | Demostrativo | Dice cuántos hay.
¿Qué pronombre puede sustituir a «Ana y yo»? | Nosotros | Ellos | Vosotros | Ella | Ana y yo somos nosotros.
¿Qué pronombre puede sustituir a «Leo y Sara»? | Ellos | Nosotros | Vosotros | Él | Leo y Sara son ellos.
¿Qué pronombre puede sustituir a «tu hermana»? | Ella | Tú | Nosotras | Vosotras | Tu hermana es ella.
En «Ayer nevó mucho», ¿qué palabra dice cuándo? | Ayer | nevó | mucho | Ninguna | «Ayer» es un adverbio de tiempo.
En «Ella canta bien», ¿qué palabra dice cómo? | bien | canta | Ella | Ninguna | «Bien» es un adverbio de modo.
¿Qué palabra es un adverbio de lugar? | Aquí | Mesa | Ayer | Correr | Aquí responde a «¿dónde?».
¿Qué sustantivo es abstracto (no se puede tocar)? | Alegría | Mesa | Perro | Lápiz | Los sentimientos no se tocan: son abstractos.
¿Cuál es un sustantivo propio? | Ebro | río | montaña | ciudad | Ebro es el nombre de un río concreto.
¿Cuál es un sustantivo común? | ciudad | Toledo | Marta | Europa | Vale para cualquier ciudad.
En «Aquella casa», ¿qué palabra es «aquella»? | Demostrativo | Posesivo | Numeral | Adverbio | Señala una casa que está lejos.
En «Nuestro equipo», ¿qué palabra es «nuestro»? | Posesivo | Demostrativo | Numeral | Verbo | Dice de quién es el equipo.`);
const SUJETO = banco(`
En «El perro de Ana ladra», ¿cuál es el sujeto? | El perro de Ana | Ana | ladra | de Ana | ¿Quién ladra? El perro de Ana.
En «Mis primos viven en Cádiz», ¿cuál es el predicado? | viven en Cádiz | Mis primos | en Cádiz | Mis | El predicado dice qué hace el sujeto y lleva el verbo.
¿Qué sujeto va con «jugamos al ajedrez»? | Mi padre y yo | Mis amigos | Tú | Ella | Jugamos = nosotros.
¿Qué sujeto va con «canta en el coro»? | Mi vecina | Mis vecinas | Tú y yo | Vosotros | Canta = ella.
En «Por la tarde llueve mucho en Murcia», ¿cuál es el verbo? | llueve | tarde | mucho | Murcia | Es la palabra que dice qué pasa.
En «Ayer vino mi abuela», ¿cuál es el sujeto? | mi abuela | Ayer | vino | Ayer vino | ¿Quién vino? Mi abuela. El sujeto puede ir al final.
En «Los niños de quinto pintaron un mural», ¿cuál es el sujeto? | Los niños de quinto | un mural | pintaron | quinto | ¿Quiénes pintaron? Los niños de quinto.
En «Los niños de quinto pintaron un mural», ¿cuál es el predicado? | pintaron un mural | Los niños | de quinto | un mural | Es todo lo que se dice del sujeto.
En «Llegaron tarde», ¿cuál es el sujeto? | Ellos o ellas, pero no se escribe | tarde | Llegaron | No hay nadie | Se sabe por el verbo, aunque no esté escrito.
Completa: «Las hojas del árbol ______ en otoño.» | caen | cae | caemos | caes | El sujeto es «las hojas», en plural.
Completa: «El equipo de mis primas ______ el partido.» | ganó | ganaron | ganamos | ganasteis | El sujeto es «el equipo», en singular.
¿Cuál de estas es una oración con sujeto y predicado? | Mi gato duerme. | Mi gato negro. | Sobre el sofá. | Muy despacio. | Dice de quién se habla y qué hace.`);
const HOMO = banco(`
«______ mucha gente en la plaza.» | Hay | Ahí | Ay | Hay viene de haber: «hay gente».
«Deja la mochila ______.» | ahí | hay | ay | Ahí indica un lugar.
«¡______, me he pinchado!» | Ay | Hay | Ahí | Ay expresa dolor.
«Vamos ______ una película.» | a ver | haber | A ver = a mirar.
«Tiene que ______ una solución.» | haber | a ver | Haber = existir.
«Ayer mi abuela ______ una tarta.» | hizo | izo | Hizo viene de hacer y lleva h. «Izo» viene de izar: izo la bandera.
«¿______ no vienes?» | Por qué | Porque | Porqué | En las preguntas se escribe separado y con tilde.
«No voy ______ estoy malo.» | porque | por qué | porqué | Al responder se escribe junto y sin tilde.
«No entiendo el ______ de su enfado.» | porqué | porque | por qué | Con «el» delante es un nombre: el porqué, el motivo.
«La ______ da leche.» | vaca | baca | Vaca, el animal, va con v. Baca es lo que va sobre el coche.
«Las maletas van en la ______ del coche.» | baca | vaca | La baca es el portaequipajes del techo.
«Ha ______ un ruido.» | habido | ávido | Habido viene de haber: con h y b. Ávido quiere decir «con muchas ganas».
«______ sal a la sopa.» | Echa | Hecha | Echar no lleva h. Hecha viene de hacer.
«La cama ya está ______.» | hecha | echa | Viene de hacer: con h.
«¡______, qué alto!» | Hala | Ala | Hala expresa sorpresa. El ala es la del pájaro.
«El pájaro mueve un ______.» | ala | hala | El ala del pájaro no lleva h.
«Ese dibujo es ______ bonito que el mío.» | más | mas | «Más» de cantidad lleva tilde.`);
const ORTO5 = banco(`
¿Qué falta en «aca__ar»? | b | v | Es de la familia de «cabo»: con b.
¿Qué falta en «su__ió»? | b | v | Viene de subir: con b.
¿Qué falta en «her__ir»? | v | b | Hervir, servir y vivir van con v.
«______ de menos a mi primo.» | Echo | Hecho | Se dice «echar de menos», sin h. «Hecho» viene de hacer.
¿Qué falta en «subi__»? | ó | o | Es aguda y acaba en vocal: su-BIÓ.
¿Qué falta en «ex__men»? | a | á | Es llana y acaba en n: sin tilde.
¿Qué falta en «ex__menes»? | á | a | En plural es esdrújula, y las esdrújulas siempre llevan tilde.
¿Qué falta en «di__ujar»? | b | v | Es de la familia de «dibujo»: con b.`);
const DIACR = banco(`
«______ quiere un helado, pero yo no.» | Él | El | «Él» persona lleva tilde. «El helado» no.
«¿______ gusta el zumo?» | Te | Té | Sin tilde: solo lleva tilde el té que se bebe.
«Me tomo un ______ con limón.» | té | te | El té que se bebe lleva tilde.
«Este regalo es para ______.» | mí | mi | «Mí» persona lleva tilde. «Mi casa» no.
«Vamos a ______ casa.» | mi | mí | «Mi» de posesión va sin tilde.
«Quiero ______ pan.» | más | mas | «Más» de cantidad lleva tilde.
«¿______ eres de aquí?» | Tú | Tu | «Tú» persona lleva tilde. «Tu perro» no.
«______ mochila está abierta.» | Tu | Tú | «Tu» de posesión va sin tilde.
«No ______ la respuesta.» | sé | se | «Sé» de saber lleva tilde.
«______ llueve, no salimos.» | Si | Sí | «Si» de condición va sin tilde.
«¿______ vienes?» | Cuándo | Cuando | En las preguntas lleva tilde.
«______ llegué, no había nadie.» | Cuando | Cuándo | No pregunta nada: sin tilde.
«Dime ______ quieres.» | qué | que | Es una pregunta indirecta: lleva tilde.
«Quiero que me ______ la mano.» | dé | de | «Dé» de dar lleva tilde.`);
const DIPT = banco(`
¿Qué palabra tiene un diptongo? | Puerta | Teatro | Lápiz | Mesa | «Ue» va en la misma sílaba: puer-ta.
¿Qué palabra tiene un hiato? | País | Cielo | Puente | Aire | Se separa pa-ís: dos vocales juntas en sílabas distintas.
¿Qué palabra tiene un hiato? | Poeta | Reina | Cuatro | Miel | Se separa po-e-ta.
¿Qué palabra tiene un diptongo? | Reina | Caer | Oasis | Río | «Ei» va en la misma sílaba: rei-na.
¿Cómo se separa «río»? | rí-o | río | r-ío | rí-ó | La í fuerte rompe el diptongo: es un hiato.
¿Cómo se separa «ciudad»? | ciu-dad | ci-u-dad | ci-udad | ciud-ad | «Iu» es un diptongo: va junto.
¿Cómo se separa «teatro»? | te-a-tro | tea-tro | te-at-ro | t-ea-tro | Dos vocales abiertas (e, a) siempre van separadas.
¿Cuáles son las vocales cerradas? | i, u | a, e, o | a, i | e, u | Con i o u se forman los diptongos.
¿Por qué lleva tilde «maíz»? | Porque es un hiato con í fuerte | Porque acaba en z | Porque es esdrújula | No lleva tilde | Cuando la i o la u fuerte rompe el diptongo, siempre lleva tilde.
¿Qué falta en «ba__l»? | ú | u | Ba-úl: la ú fuerte rompe el diptongo y lleva tilde.
¿Qué falta en «b__ho»? | ú | u | Bú-ho: la h no evita el hiato, así que lleva tilde.`);
const DICHOS = banco(`
¿Qué significa «estar en las nubes»? | Estar distraído | Volar en avión | Tener frío | Estar muy alto | Es una frase hecha: no atender.
¿Qué significa «tomar el pelo»? | Burlarse de alguien | Cortar el pelo | Peinarse | Lavarse | Es una frase hecha: engañar en broma.
¿Qué significa «ser pan comido»? | Ser muy fácil | Tener hambre | Estar rico | Ser duro | Algo que no cuesta nada.
¿Qué significa «meter la pata»? | Equivocarse | Dar una patada | Entrar en casa | Tropezar siempre | Hacer o decir algo que no se debía.
¿Qué significa «costar un ojo de la cara»? | Ser muy caro | Hacer daño | Ver mal | Estar roto | Algo que vale mucho dinero.
¿Qué significa «no pegar ojo»? | No dormir | No ver | No pelear | No llorar | Pasar la noche despierto.
Completa: «A quien madruga…» | Dios le ayuda | el sueño le puede | le dan pan | se cansa | Quien se esfuerza pronto suele conseguir más.
Completa: «Más vale tarde…» | que nunca | que pronto | que mal | que siempre | Es mejor hacer algo tarde que no hacerlo.
Completa: «Perro ladrador…» | poco mordedor | muy comedor | gran corredor | buen cazador | Quien más amenaza suele hacer menos.
«Tus ojos son como dos estrellas» es… | Una comparación | Una metáfora | Una pregunta | Un refrán | Compara usando «como».
«Tus dientes son perlas» es… | Una metáfora | Una comparación | Una orden | Un refrán | Llama perlas a los dientes sin usar «como».
«El viento susurra y las hojas bailan» es… | Una personificación | Un refrán | Una comparación | Una definición | Da acciones de persona a las cosas.
«Te lo he dicho un millón de veces» es… | Una exageración | Una comparación | Un dato exacto | Una pregunta | Se llama hipérbole.
La palabra «banco» puede ser un asiento o un sitio con dinero. Es… | Polisémica | Sinónima | Antónima | Compuesta | Una palabra polisémica tiene varios significados.
¿Qué palabra tiene varios significados? | Hoja | Tenedor | Martes | Tobogán | Hoja de árbol, hoja de papel, hoja de espada.`);
const SINTAXIS = banco(`
En «Marta compró un libro», ¿qué compró Marta? | un libro | Marta | compró | No lo dice | «Un libro» completa al verbo. Se puede cambiar por «lo»: Marta lo compró.
En «Leo dio un beso a su madre», ¿a quién se lo dio? | a su madre | un beso | Leo | dio | Se puede cambiar por «le»: Leo le dio un beso.
En «Salimos el lunes», ¿qué parte dice cuándo? | el lunes | Salimos | Nosotros | Ninguna | Responde a «¿cuándo?».
En «Comemos en el patio», ¿qué parte dice dónde? | en el patio | Comemos | Nosotros | Ninguna | Responde a «¿dónde?».
«He leído los cuentos» = «______ he leído». | Los | Les | Las | Le | Sustituye a «los cuentos».
«Escribí una carta a Ana» = «______ escribí una carta». | Le | La | Lo | Les | Sustituye a «a Ana».
«Vi a Marta en el parque» = «______ vi en el parque». | La | Le | Lo | Les | Sustituye a «a Marta»: la vi.
¿Cuál es la palabra más importante de «mi vieja bicicleta roja»? | bicicleta | roja | vieja | mi | Es el sustantivo: las demás dicen cómo es o de quién.
Junta las dos ideas: «Llueve. Hace sol.» | Llueve, pero hace sol. | Llueve porque hace sol. | Llueve si hace sol. | Llueve para hacer sol. | «Pero» une dos ideas que no esperamos juntas.
Junta las dos ideas: «Tenía sed. Bebí agua.» | Bebí agua porque tenía sed. | Bebí agua, pero tenía sed. | Tenía sed porque bebí agua. | Tenía sed para beber agua. | La sed es la causa.`);
const CONECT = banco(`
«Estudió mucho; ______, aprobó.» | por eso | sin embargo | aunque | pero | Una cosa es consecuencia de la otra.
«Estudió mucho; ______, suspendió.» | sin embargo | por eso | además | así que | Pasa lo contrario de lo que se espera.
«______ llueva, iremos a la excursión.» | Aunque | Porque | Si no | Por eso | La lluvia no lo impide.
«No fui ______ tenía fiebre.» | porque | aunque | pero | por eso | Explica la causa.
«Me gusta el cine; ______, me gusta el teatro.» | además | sin embargo | porque | aunque | Añade otra cosa.
«______, batimos los huevos; después, añadimos la harina.» | Primero | Por último | Sin embargo | Además | Ordena los pasos.
«______, metemos la tarta en el horno y listo.» | Por último | Primero | Porque | Aunque | Señala el paso final.
Un texto que explica cómo hacer un bizcocho es… | Instructivo | Narrativo | Descriptivo | Un diálogo | Da los pasos para hacer algo.
Un texto que cuenta lo que le pasa a un personaje es… | Narrativo | Instructivo | Una noticia | Publicitario | Narrar es contar una historia.
Un texto que dice cómo es un paisaje es… | Descriptivo | Narrativo | Instructivo | Un diálogo | Describir es decir cómo es algo.
Un texto que intenta convencer con razones es… | Argumentativo | Descriptivo | Narrativo | Instructivo | Da argumentos para defender una idea.
¿Qué responde una noticia? | Qué, quién, cuándo, dónde y por qué | Solo quién | Cómo se cocina | Si es bonito | Son las preguntas básicas del periodismo.
¿Qué signo abre lo que dice un personaje en un cuento? | La raya (—) | El paréntesis | Los dos puntos | La coma | La raya es más larga que el guion: —¡Hola! —dijo Ana.
¿Qué signo falta? «Necesito tres cosas___ tijeras, papel y cola.» | Dos puntos | Punto y coma | Punto | Coma | Los dos puntos anuncian la lista. Sin «tres cosas» no harían falta: «Necesito tijeras, papel y cola».`);
const LITER = banco(`
¿Cómo se llama cada línea de un poema? | Verso | Estrofa | Párrafo | Rima | Un poema se escribe en versos.
¿Cómo se llama un grupo de versos? | Estrofa | Párrafo | Capítulo | Acto | Las estrofas se separan con un espacio.
¿Qué género se escribe para representarlo en un escenario? | El teatro | La poesía | La novela | La noticia | Los actores dicen los diálogos.
¿Cómo se llama una historia breve con animales que enseña una moraleja? | Fábula | Leyenda | Novela | Noticia | Como «La liebre y la tortuga».
¿Qué es una leyenda? | Una historia antigua que mezcla realidad y fantasía | Una receta | Una noticia | Un poema sin rima | Suele explicar un lugar o un hecho.
¿Quién escribió «Don Quijote de la Mancha»? | Miguel de Cervantes | Federico García Lorca | Gloria Fuertes | Lope de Vega | La primera parte se publicó en 1605.
¿Quién escribió «Platero y yo»? | Juan Ramón Jiménez | Miguel de Cervantes | Antonio Machado | Gloria Fuertes | Platero es un burro pequeño y suave.
¿Quién cuenta la historia en un cuento? | El narrador | El lector | El editor | El título | Puede ser un personaje o alguien de fuera.
«Yo tenía diez años cuando la vi.» ¿En qué persona se narra? | Primera persona | Tercera persona | Segunda persona | Ninguna | El narrador dice «yo».
¿Qué partes suele tener un cuento? | Inicio, nudo y desenlace | Título y precio | Verso y estrofa | Portada y mapa | Se presenta, surge un problema y se resuelve.
En España, ¿qué lengua es oficial también en Galicia, además del castellano? | El gallego | El euskera | El catalán | El asturiano | El gallego y el castellano son oficiales en Galicia.
En España, ¿qué lengua es oficial también en el País Vasco, además del castellano? | El euskera | El gallego | El catalán | El aranés | El euskera es muy distinto: no viene del latín.
¿De qué lengua viene el español? | Del latín | Del griego | Del inglés | Del árabe | También tiene muchas palabras árabes, como «almohada».
¿Qué palabra viene del árabe? | Azúcar | Fútbol | Pizza | Chocolate | Muchas palabras en a- o al- son de origen árabe.`);

// Cada tema: [nombre, preguntas, su guía en js/guias/]
const LENGUA_BASE = [
  { nombre: 'Letras, sílabas y escuchar', temas: [['sílabas', silabas(3), 'silabas', MIN], ['letras', letra, 'letra', MIN], ...LENGUA1, ['rimas', RIMA, 'rimas', MIN], ['contrarios', antonimo(ANT1), 'contrarios', MIN], ['el, la, los, las', articulo, 'articulos', MIN], ['lectura', LECTURAS[0], 'lectura', MIN]] },
  { nombre: 'Primeras frases, cuentos y lectura', temas: [['lectura', LECTURAS[1], 'lectura', MIN], ['la frase', MAYUS, 'mayusculas', MIN], ['c, qu', CAQUI, 'caQui', MIN], ['construir frases', ORDENAR[0], 'ordenar', MIN], ['sílabas', silabas(5), 'silabas', MIN], ['contrarios', antonimo(ANT1), 'contrarios', MIN], ...LENGUA2] },
  { nombre: 'Frases, nombres, plurales y letras', temas: [['lectura', LECTURAS[2], 'lectura', MIN], ['plurales', plurales, 'plurales', MIN], ['c, z', CZ, 'cz', MIN], ['g, gu', GU, 'gu', MIN], ...LENGUA3, ['orden alfabético', abecedario, 'alfabeto', DES], ...LENGUA3B] },
  { nombre: 'Decir cómo es, qué hace y cuándo', temas: [['lectura', LECTURAS[3], 'lectura', MIN], ['construir frases', ORDENAR[1], 'ordenar', MIN], ['tipos de frase', FRASES, 'tiposFrase', MIN], ['m, n', MB, 'mn', MIN], ['r, rr', RR, 'rr', MIN], ['femeninos', femenino, 'femeninos', MIN], ['sinónimos', sinonimo(SIN2), 'sinonimos', MIN], ...LENGUA4, ...LENGUA4B] },
  { nombre: 'Nombres, adjetivos, verbos y buena letra', temas: [['clases de palabras', clase, 'clases', MIN], ['la sílaba tónica', tonica, 'tonica', MIN], ['g, j', GJ, 'gj', MIN], ['familias de palabras', familia, 'familias', MIN], ['el verbo', persona, 'persona', MIN], ['lectura', LECTURAS[4], 'lectura', MIN], ...LENGUA5] },
  { nombre: 'Tiempos, cuentos, noticias y poemas', temas: [['el verbo', tiempo, 'tiempos', MIN], ['b, v', BV, 'bv', MIN], ['nombres colectivos', colectivo, 'colectivos', MIN], ['la h', H, 'h', MIN], ['construir frases', ORDENAR[2], 'ordenar', MIN], ['lectura', LECTURAS[5], 'lectura', MIN], ...LENGUA6] },
  { nombre: 'Leer entre líneas, prefijos y formas de hablar', temas: [['prefijos y sufijos', PREFIJOS, 'prefijos', MIN], ['gramática', PALABRAS4, 'determinantes', MIN], ['ll, y', LLY, 'lly', MIN], ['contrarios', antonimo(ANT4), 'contrarios', MIN], ['lectura', LECTURAS[6], 'lectura', MIN], ...LENGUA7, ...LENGUA7B] },
  { nombre: 'Tildes, verbos, poemas y escribir bien', temas: [['la sílaba tónica', tonica, 'tonica', MIN], ['tildes', tilde, 'tildes', MIN], ['el verbo', persona, 'persona', MIN], ['sinónimos', sinonimo(SIN4), 'sinonimos', MIN], ['construir frases', ORDENAR[3], 'ordenar', MIN], ['lectura', LECTURAS[7], 'lectura', MIN], ...LENGUA8, ...LENGUA8B] },
  { nombre: 'Tildes, clases de palabras y oraciones', temas: [['acentuación', acento, 'acento', MIN], ['tildes', tilde, 'tildes', MIN], ['diptongos e hiatos', DIPT, 'diptongos', MIN], ['sujeto y predicado', SUJETO, 'sujeto', MIN], ['ortografía', ORTO5, 'ortografia', MIN], ['lectura', LECTURAS[8], 'lectura', MIN], ...LENGUA9, ...LENGUA9B] },
  { nombre: 'Entender, convencer, contar y hablar bien', temas: [['tilde diacrítica', DIACR, 'diacritica', MIN], ['palabras que suenan igual', HOMO, 'homofonos', MIN], ['los tiempos en el relato', TIEMPOS, 'relato', MIN], ['construir frases', ORDENAR[4], 'ordenar', MIN], ['lectura', LECTURAS[9], 'lectura', MIN], ...LENGUA10, ['frases hechas y recursos', DICHOS, 'dichos', DES], ...LENGUA10B] },
  { nombre: 'Verbos, oraciones, tildes y textos bien unidos', temas: [['modos verbales', modo, 'modos', MIN], ['la oración', SINTAXIS, 'oracion', MIN], ['sujeto y predicado', SUJETO, 'sujeto', MIN], ['conectores y textos', CONECT, 'conectores', MIN], ['lectura', LECTURAS[10], 'lectura', MIN], ...LENGUA11, ...LENGUA11B] },
  { nombre: 'Comprender, debatir, escribir y leer literatura', temas: [['literatura y lenguas', LITER, 'literatura', MIN], ['conectores y textos', CONECT, 'conectores', MIN], ['construir frases', ORDENAR[5], 'ordenar', MIN], ['lectura', LECTURAS[11], 'lectura', MIN], ...LENGUA12, ['frases hechas y recursos', DICHOS, 'dichos', DES], ...LENGUA12B] },
];
export const LENGUA = LENGUA_BASE.map(n => ({ ...n, temas: n.temas.map(([t, f, id, ...x]) => [t, conMas(f, id), id, ...x]) }));
