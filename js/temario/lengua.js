// Lengua castellana de 1.º a 6.º: 12 niveles, dos por curso.
// Los bancos son fichas de una línea: pregunta | correcta | falsa | falsa | falsa | explicación.
import { rnd, pick, shuffle, pares, may, mc, banco, lecturas } from './util.js';

const SIL = 'sol;pan;flor;tren;ca-sa;me-sa;li-bro;pe-rro;ga-to;lu-na;que-so;ár-bol;pe-lo-ta;ven-ta-na;za-pa-to;ca-mi-no;ca-ba-llo;to-ma-te;pi-ra-ta;gui-ta-rra;co-ne-jo;pa-ra-guas;ma-ri-po-sa;e-le-fan-te;cho-co-la-te;bi-ci-cle-ta;co-co-dri-lo;or-de-na-dor;te-lé-fo-no;di-no-sau-rio;za-na-ho-ria;mur-cié-la-go;a-e-ro-puer-to;re-fri-ge-ra-dor;hi-po-pó-ta-mo'.split(';');
const silabas = max => () => { const w = pick(SIL.filter(x => x.split('-').length <= max)), n = w.split('-').length; return mc(`¿Cuántas sílabas tiene «${w.replace(/-/g, '')}»?`, String(n), ['1', '2', '3', '4', '5'], `Da una palmada por sílaba: ${w}. Son ${n}.`); };
const EMPIEZA = 'árbol,barco,casa,dado,elefante,flor,gato,hilo,isla,jirafa,luna,mano,nube,oso,pato,queso,ratón,sol,tomate,uva,vaca,zapato'.split(',');
const letra = () => { const w = pick(EMPIEZA), o = EMPIEZA.filter(x => x[0] !== w[0]), l = w[0].normalize('NFD')[0].toUpperCase(); return Math.random() < .5 ? mc(`¿Qué palabra empieza como «${w}»?`, { a: 'avión', b: 'bota', c: 'coche', d: 'dedo', e: 'escoba', f: 'foca', g: 'goma', h: 'huevo', i: 'iglú', j: 'jamón', l: 'libro', m: 'mesa', n: 'nariz', o: 'oveja', p: 'pera', q: 'quince', r: 'rana', s: 'silla', t: 'taza', u: 'uña', v: 'vela', z: 'zorro' }[l.toLowerCase()], o, `Las dos empiezan por ${l}.`) : mc(`¿Con qué letra empieza «${w}»?`, l, o.map(x => x[0].normalize('NFD')[0].toUpperCase()), `${may(w)} empieza por ${l}.`); };
const ART = [['el', 'gato,libro,sol,árbol,coche,pan,niño,avión,zapato,lápiz'], ['la', 'casa,luna,mesa,flor,niña,nube,mano,silla,nariz,pelota'], ['los', 'gatos,libros,árboles,niños,peces,coches,zapatos,lápices'], ['las', 'casas,flores,niñas,nubes,manos,estrellas,sillas,pelotas']];
const articulo = () => { const [a, l] = pick(ART), w = pick(l.split(',')); return mc(`¿Qué falta? «___ ${w}»`, a, ['el', 'la', 'los', 'las'], `Se dice «${a} ${w}».`); };
const PLU = pares('pez,peces;lápiz,lápices;luz,luces;canción,canciones;árbol,árboles;ratón,ratones;reloj,relojes;jardín,jardines;voz,voces;nuez,nueces;mes,meses;autobús,autobuses;nariz,narices;rey,reyes;flor,flores;pared,paredes;avión,aviones;cruz,cruces;tren,trenes;león,leones;botón,botones;camión,camiones;disfraz,disfraces;papel,papeles');
const plural = () => { const [s, p] = pick(PLU); return mc(`El plural de «${s}» es…`, p, [s + 's', s + 'es', s.replace(/z$/, 's') + 'es', s + 'ses', s + 'os', s + 'as'], /z$/.test(s) ? `Si acaba en z, cambia a c y añade -es: ${s}, ${p}.` : `Si acaba en consonante, se añade -es: ${s}, ${p}.`); };
const GEN = pares('actor,actriz;rey,reina;gallo,gallina;caballo,yegua;toro,vaca;padre,madre;hombre,mujer;profesor,profesora;príncipe,princesa;tío,tía;poeta,poetisa;león,leona;carnero,oveja;héroe,heroína;emperador,emperatriz;alcalde,alcaldesa;yerno,nuera;tigre,tigresa');
const femenino = () => { const [m, f] = pick(GEN); return mc(`El femenino de «${m}» es…`, f, GEN.map(x => x[1]), `${may(m)}, ${f}.`); };
const dos = (tab, f) => () => { const [a, b] = pick(tab), s = Math.random() < .5; return f(s ? b : a, s ? a : b, tab.flat().filter(x => x !== a && x !== b)); };
const antonimo = s => dos(pares(s), (a, b, all) => mc(`¿Qué palabra es lo contrario de «${a}»?`, b, all, `«${may(a)}» y «${b}» son contrarios (antónimos).`));
const sinonimo = s => dos(pares(s), (a, b, all) => mc(`¿Qué palabra significa casi lo mismo que «${a}»?`, b, all, `«${may(a)}» y «${b}» son sinónimos.`));
const ANT1 = 'grande,pequeño;día,noche;caliente,frío;rápido,lento;feliz,triste;abrir,cerrar;subir,bajar;lleno,vacío;limpio,sucio;duro,blando;nuevo,viejo;dentro,fuera;fuerte,débil;empezar,terminar;ganar,perder;cerca,lejos;blanco,negro;dormir,despertar';
const ANT4 = 'generoso,egoísta;valiente,cobarde;antiguo,moderno;permitir,prohibir;construir,destruir;amigo,enemigo;aparecer,desaparecer;verdad,mentira;victoria,derrota;ancho,estrecho;claro,oscuro;áspero,suave;aumentar,disminuir;salvaje,doméstico;profundo,superficial;escaso,abundante;recordar,olvidar;húmedo,seco';
const SIN2 = 'contento,feliz;mirar,observar;rápido,veloz;bonito,hermoso;hablar,conversar;enorme,gigante;casa,hogar;cansado,agotado;listo,inteligente;caminar,andar;tranquilo,sereno;valiente,audaz;romper,quebrar;regalo,obsequio;miedo,temor;barco,navío;delgado,flaco;coche,automóvil';
const SIN4 = 'antiguo,viejo;alumno,estudiante;médico,doctor;elegir,escoger;ocultar,esconder;auxilio,socorro;extraño,raro;sencillo,fácil;pelea,riña;obtener,conseguir;reparar,arreglar;suceder,ocurrir;finalizar,acabar;enfadado,furioso;rostro,cara;relato,cuento';
// Ortografía: bien, mal, y la regla que lo explica
const orto = s => { const l = pares(s); return () => { const [b, , r] = pick(l); return mc('¿Cuál está bien escrita?', b, shuffle(l.map(x => x[1])).slice(0, 3), `Se escribe «${b}»${r ? ': ' + r : ''}.`); }; };
const HUECOS = (s, ops, regla = '') => { const l = pares(s); return () => { const [w, c, r = regla] = pick(l); return mc(`¿Qué falta en «${w}»?`, c, ops, `Se escribe «${w.replace('__', c)}»${r ? ': ' + r : ''}.`); }; };
const CAQUI = HUECOS('__eso,qu;__ama,c;__uaderno,c;__oche,c;mos__ito,qu;pe__eño,qu;va__a,c;__uchara,c;par__e,qu;__ince,qu', ['c', 'qu', 'k', 'z', 'g'], 'ca, que, qui, co, cu');
const CZ = HUECOS('__apato,z;__ielo,c;__umo,z;__ebra,c;__ine,c;a__úcar,z;co__ina,c;pi__arra,z;__orro,z;lápi__es,c;on__e,c;ca__ador,z', ['c', 'z', 's', 'qu', 'k'], 'za, ce, ci, zo, zu');
const GU = HUECOS('__itarra,gu;__ato,g;ju__ete,gu;__orro,g;man__era,gu;__usano,g;á__ila,gu;hormi__a,g;ho__era,gu;a__ua,g;espa__etis,gu', ['g', 'gu', 'j', 'gü', 'q'], 'ga, gue, gui, go, gu');
const MB = HUECOS('ca__po,m,antes de p va m;ta__bor,m,antes de b va m;i__vierno,n,antes de v va n;bo__bero,m,antes de b va m;tie__da,n;ca__peón,m,antes de p va m;e__viar,n,antes de v va n;a__fibio,n,antes de f va n;so__brero,m,antes de b va m;li__pio,m,antes de p va m;co__ejo,n', ['m', 'n', 'ñ', 'l', 'r']);
const RR = HUECOS('pe__o que ladra,rr,suena fuerte entre vocales;ca__etera,rr,suena fuerte entre vocales;__atón,r,al principio se pone una sola;to__e alta,rr,suena fuerte entre vocales;ca__a con ojos y boca,r,suena suave;En__ique,r,detrás de n va una sola;guita__a,rr,suena fuerte entre vocales;__osa,r,al principio se pone una sola;ti__a la pelota,r,suena suave;bu__o que rebuzna,rr,suena fuerte entre vocales;ma__iposa,r,suena suave', ['r', 'rr', 'l', 'd']);
const GJ = orto('gente,jente;jirafa,girafa;coger,cojer,los verbos en -ger van con g;proteger,protejer,los verbos en -ger van con g;viajero,viagero;garaje,garage,las palabras en -aje van con j;mensaje,mensage,las palabras en -aje van con j;girasol,jirasol;genio,jenio;tarjeta,targeta;gigante,jigante;relojero,relogero,las palabras en -jero van con j;recoger,recojer,los verbos en -ger van con g;colegio,colejio;página,pájina;ejercicio,egercicio');
const BV = orto('bicicleta,vicicleta;vestido,bestido;abuelo,avuelo;escribir,escrivir,los verbos en -bir van con b;invierno,inbierno,detrás de n va v;brazo,vrazo,delante de r va b;blanco,vlanco,delante de l va b;nuevo,nuebo,los adjetivos en -evo van con v;cantaba,cantava,el pasado en -aba va con b;jugaba,jugava,el pasado en -aba va con b;octava,octaba,los adjetivos en -ava van con v;recibir,recivir,los verbos en -bir van con b;verano,berano;habitación,havitación;nieve,niebe;saltaban,saltavan,el pasado en -aba va con b');
const H = orto('hacer,acer;hormiga,ormiga;huevo,uevo,las palabras que empiezan por hue- llevan h;zanahoria,zanaoria;hielo,ielo,las palabras que empiezan por hie- llevan h;hueso,ueso,las palabras que empiezan por hue- llevan h;hospital,ospital;ahora,aora;hierba,ierba,las palabras que empiezan por hie- llevan h;almohada,almoada;hermano,ermano;búho,búo;humo,umo;cacahuete,cacauete');
const LLY = orto('lluvia,yuvia;yogur,llogur;amarillo,amariyo,las palabras en -illo van con ll;castillo,castiyo,las palabras en -illo van con ll;mayor,mallor;desayuno,desalluno;silla,siya,las palabras en -illa van con ll;ayer,aller;calle,caye;playa,plalla;bocadillo,bocadiyo,las palabras en -illo van con ll;payaso,pallaso;botella,boteya;proyecto,prollecto');

const CLASES = { Sustantivo: 'mesa,perro,alegría,montaña,Lucía,río,camión,amistad,hoja,maestra', Adjetivo: 'bonito,azul,enorme,simpática,frío,amable,redondo,veloz,triste,antiguo', Verbo: 'correr,saltó,cantamos,escribe,leían,comprar,dormirá,juego,pintar,ayudó' };
const PQ = { Sustantivo: 'nombra personas, animales, cosas o sentimientos', Adjetivo: 'dice cómo es algo', Verbo: 'dice una acción y cuándo pasa' };
const clase = () => { const c = pick(Object.keys(CLASES)), w = pick(CLASES[c].split(',')); if (Math.random() < .5) return mc(`¿Qué clase de palabra es «${w}»?`, c, ['Sustantivo', 'Adjetivo', 'Verbo', 'Artículo'], `«${may(w)}» es un ${c.toLowerCase()}: ${PQ[c]}.`); const o = Object.keys(CLASES).filter(x => x !== c).flatMap(x => CLASES[x].split(',')); return mc(`¿Cuál es un ${c.toLowerCase()}?`, w, o, `El ${c.toLowerCase()} ${PQ[c]}.`); };
const TONICA = 'ra-TÓN;ME-sa;ca-MIÓN;pe-LO-ta;MÚ-si-ca;ÁR-bol;pa-PEL;ven-TA-na;PÁ-ja-ro;re-LOJ;za-PA-to;LÁ-piz;ji-RA-fa;te-LÉ-fo-no;co-ra-ZÓN;ma-ri-PO-sa;MÁ-qui-na;co-LOR;BRÚ-ju-la;a-ZÚ-car;a-mis-TAD'.split(';');
const junta = t => t.replace(/-/g, '').toLowerCase();
const tonica = () => { const t = pick(TONICA), s = t.split('-'), c = s.find(x => x === x.toUpperCase()).toLowerCase(); const otras = ['ma', 'lo', 'ti', 'ra', 'pe'].filter(x => !s.map(y => y.toLowerCase()).includes(x)); return mc(`¿Cuál es la sílaba que suena más fuerte en «${junta(t)}»?`, c, [], `Se dice ${t}: la sílaba tónica es «${c}».`, { options: [c, ...[...s.map(x => x.toLowerCase()).filter(x => x !== c), ...shuffle(otras)].slice(0, 3)] }); };
const acento = () => { const t = pick(TONICA), s = t.split('-'), i = s.length - 1 - s.findIndex(x => x === x.toUpperCase()), c = ['Aguda', 'Llana', 'Esdrújula'][i]; return mc(`¿Qué tipo de palabra es «${junta(t)}» por su acento?`, c, ['Aguda', 'Llana', 'Esdrújula', 'Sin sílaba tónica'], `Suena fuerte la ${['última', 'penúltima', 'antepenúltima'][i]} sílaba (${t}): es ${c.toLowerCase()}.`); };
const TILDE = pares('camión,camion,cámion;ratón,raton,ráton;árbol,arbol,arból;lápiz,lapiz,lapíz;música,musica,musíca;pájaro,pajaro,pajáro;azúcar,azucar,azucár;sofá,sofa,sófa;teléfono,telefono,telefóno;compás,compas,cómpas;fácil,facil,facíl;miércoles,miercoles,miercóles;francés,frances,fránces;plátano,platano,platáno;débil,debil,debíl;jardín,jardin,járdin;médico,medico,medíco;cómic,comic,comíc');
const SINT = 'papel,reloj,color,feliz,pared,casa,joven,examen,verdad,amor,mesa,lunes'.split(',');
const tilde = () => { const [b, m1, m2] = pick(TILDE); if (Math.random() < .5) { const f = shuffle(TILDE.filter(x => x[0] !== b)); return mc('¿Cuál está bien escrita?', b, [m1, m2, f[0][1]], `Lleva tilde en la sílaba fuerte: ${b}.`); } return mc('¿Cuál de estas palabras lleva tilde?', m1, shuffle(SINT).slice(0, 3), `Se escribe «${b}». Las otras no llevan tilde.`); };

const VERBOS = { cantar: ['canto', 'cantas', 'canta', 'cantamos', 'cantáis', 'cantan'], comer: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'], vivir: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'], jugar: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'], ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'], hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'], ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'] };
const PERS = [['Yo', 0], ['Tú', 1], ['Mi hermano', 2], ['Ella', 2], ['Marta y yo', 3], ['Nosotras', 3], ['Vosotros', 4], ['Tú y Leo', 4], ['Los niños', 5], ['Ellas', 5]];
const RESTO = { cantar: 'una canción', comer: 'fruta', vivir: 'en una casa', jugar: 'al fútbol', ir: 'al parque', tener: 'un perro', hacer: 'un dibujo', ser: 'de aquí' };
const persona = () => { const v = pick(Object.keys(VERBOS)), [s, i] = pick(PERS); return mc(`${s} ______ ${RESTO[v]}. (${v})`, VERBOS[v][i], VERBOS[v], `${i === 0 && s === 'Yo' || i === 1 && s === 'Tú' ? 'Con «' + s.toLowerCase() + '» se dice' : s + ' = ' + ['yo', 'tú', 'él o ella', 'nosotros', 'vosotros', 'ellos'][i] + ', así que se dice'} «${VERBOS[v][i]}».`); };
const TPO = { Pasado: 'comí,saltamos ayer,viajaron,dormiste,jugaba,escribió,compraron,leímos ayer', Presente: 'como ahora,salto,viajan,duermes,juega,escribe,compran,leen', Futuro: 'comeré,saltaremos,viajarán,dormirás,jugará,escribirá,comprarán,leeréis' };
const tiempo = () => { const t = pick(Object.keys(TPO)), w = pick(TPO[t].split(',')); return mc(`¿En qué tiempo está «${w}»?`, t, ['Pasado', 'Presente', 'Futuro', 'Infinitivo'], `«${may(w)}» habla de algo que ${{ Pasado: 'ya pasó', Presente: 'pasa ahora', Futuro: 'pasará después' }[t]}.`); };
const CONJ = pares('cantaba,Pretérito imperfecto,repetía o duraba en el pasado;canté,Pretérito perfecto simple,pasó y terminó;cantaré,Futuro simple,pasará;cantaría,Condicional simple,pasaría si se cumple algo;he cantado,Pretérito perfecto compuesto,se forma con «he»;había cantado,Pretérito pluscuamperfecto,pasó antes que otra cosa pasada;canto,Presente,pasa ahora;comía,Pretérito imperfecto,repetía o duraba en el pasado;comió,Pretérito perfecto simple,pasó y terminó;comerán,Futuro simple,pasará;comerías,Condicional simple,pasaría si se cumple algo;hemos comido,Pretérito perfecto compuesto,se forma con «hemos»;vivíamos,Pretérito imperfecto,repetía o duraba en el pasado;viviste,Pretérito perfecto simple,pasó y terminó;vivirá,Futuro simple,pasará;habían vivido,Pretérito pluscuamperfecto,pasó antes que otra cosa pasada;salíais,Pretérito imperfecto,repetía o duraba en el pasado;saldré,Futuro simple,pasará');
const conjuga = () => { const [v, t, w] = pick(CONJ); return mc(`¿En qué tiempo verbal está «${v}»?`, t, CONJ.map(x => x[1]), `${/^(repetía|se)/.test(w) ? (w.startsWith('se') ? may(w) : 'Dice algo que se ' + w) : 'Dice algo que ' + w}: ${t.toLowerCase()}.`); };
const MODO = pares('que yo cante,Subjuntivo;¡canta!,Imperativo;canto,Indicativo;ojalá venga,Subjuntivo;vino ayer,Indicativo;¡venid aquí!,Imperativo;quiero que comas,Subjuntivo;comes mucho,Indicativo;¡come despacio!,Imperativo;cuando llegues,Subjuntivo;llegaremos tarde,Indicativo;¡escuchad!,Imperativo;espero que duermas,Subjuntivo;duermen aquí,Indicativo');
const modo = () => { const [v, m] = pick(MODO); return mc(`¿En qué modo está el verbo «${v}»?`, m, ['Indicativo', 'Subjuntivo', 'Imperativo', 'Infinitivo'], `${{ Indicativo: 'El indicativo cuenta hechos reales', Subjuntivo: 'El subjuntivo expresa deseos, dudas o algo que aún no es real', Imperativo: 'El imperativo da órdenes o consejos' }[m]}.`); };
const COL = pares('ovejas,rebaño;peces,banco;abejas,enjambre;lobos,manada;músicos,orquesta;árboles,bosque;soldados,ejército;barcos,flota;estrellas,constelación;pájaros,bandada;libros,biblioteca;jugadores,equipo;islas,archipiélago;alumnos,alumnado');
const ANIM = ['ovejas', 'peces', 'abejas', 'lobos', 'pájaros']; // «manada» o «bandada» valen para varios: no se mezclan entre sí
const colectivo = () => { const [a, b] = pick(COL); return mc(`¿Cómo se llama un conjunto de ${a}?`, may(b), COL.filter(x => x[0] === a || !(ANIM.includes(a) && ANIM.includes(x[0]))).map(x => may(x[1])), `Un conjunto de ${a} es ${/(orquesta|flota|constelación|bandada|biblioteca|manada)$/.test(b) ? 'una' : 'un'} ${b}: es un nombre colectivo.`); };
const FAM = pares('pan,panadero,panera,panel;flor,florero,florista,flotar;mar,marinero,marea,martes;zapato,zapatero,zapatilla,zapear;libro,librería,librero,librar;sol,soleado,solar,solo;casa,casero,caseta,casi;fruta,frutero,frutería,frustrar;leche,lechero,lechería,lecho');
const familia = () => { const [a, b, c, no] = pick(FAM), f = Math.random() < .5; const mas = shuffle(FAM.filter(x => x[0] !== a)); return f ? mc(`¿Cuál es de la familia de «${a}»?`, pick([b, c]), [no, mas[0][1], mas[1][2]], `«${may(b)}» y «${c}» vienen de «${a}». «${may(no)}» se parece, pero significa otra cosa.`) : mc(`¿Cuál NO es de la familia de «${a}»?`, no, [a, b, c], `«${may(no)}» se escribe parecido, pero no tiene que ver con «${a}».`); };
const ORDEN = 'abeja,barco,casa,dedo,elefante,foca,gato,hoja,isla,jarra,lobo,mesa,nube,oso,pera,queso,rana,sapo,tomate,uva,vaca,zorro'.split(',');
const abecedario = () => { const l = shuffle(ORDEN).slice(0, 4), s = [...l].sort((a, b) => a < b ? -1 : 1), p = Math.random() < .5; return mc(`En orden alfabético, ¿cuál va ${p ? 'primero' : 'la última'}?`.replace('va primero', 'va la primera'), p ? s[0] : s[3], l, `El orden es: ${s.join(', ')}.`); };

const MAYUS = banco(`
¿Qué palabra se escribe siempre con mayúscula? | Madrid | mesa | perro | jugar | Los nombres de ciudades van con mayúscula.
¿Qué palabra se escribe siempre con mayúscula? | Lucía | niña | amiga | abuela | Los nombres de personas van con mayúscula.
¿Qué palabra se escribe siempre con mayúscula? | España | país | calle | playa | Los nombres de países van con mayúscula.
¿Cómo empieza siempre una frase? | Con mayúscula | Con un punto | Con una coma | Con un número | La primera letra de una frase va en mayúscula.
¿Qué se pone al final de una frase? | Un punto | Una coma | Una mayúscula | Un dibujo | El punto dice que la frase ha terminado.
¿Cuál está bien escrita? | Leo tiene un perro. | leo tiene un perro. | Leo tiene un Perro | leo Tiene un perro. | Mayúscula en Leo, que empieza la frase y es un nombre, y punto al final.
¿Cuántas palabras hay en «El gato duerme»? | 3 | 2 | 4 | 5 | El, gato, duerme: 3 palabras.
¿Cuántas palabras hay en «Mi casa es azul»? | 4 | 3 | 5 | 2 | Mi, casa, es, azul: 4 palabras.
¿Cuántas palabras hay en «Ana come pan»? | 3 | 2 | 4 | 1 | Ana, come, pan: 3 palabras.
¿Qué frase está ordenada? | La niña salta. | Niña salta la. | Salta niña la. | La salta niña. | Primero quién y luego qué hace.
¿Qué frase está ordenada? | El perro come. | Come perro el. | Perro el come. | El come perro. | Primero quién y luego qué hace.`);
const RIMA = banco(`
¿Qué palabra rima con «gato»? | pato | gallo | perro | gota | Gato y pato acaban en -ato.
¿Qué palabra rima con «luna»? | cuna | lana | sol | lupa | Luna y cuna acaban en -una.
¿Qué palabra rima con «camión»? | avión | camino | coche | cama | Camión y avión acaban en -ión.
¿Qué palabra rima con «casa»? | masa | cosa | mesa | caja | Casa y masa acaban en -asa.
¿Qué palabra rima con «ratón»? | botón | rata | queso | ropa | Ratón y botón acaban en -tón.
¿Qué palabra rima con «flor»? | tambor | flan | rosa | fila | Flor y tambor acaban en -or.
¿Qué palabra rima con «ventana»? | manzana | puerta | viento | verano | Ventana y manzana acaban en -ana.
¿Qué palabra rima con «estrella»? | botella | estufa | cielo | silla | Estrella y botella acaban en -ella.
¿Qué palabra rima con «zapato»? | plato | zapatilla | bota | pie | Zapato y plato acaban en -ato.
¿Qué palabra rima con «oso»? | hermoso | osa | tigre | ojo | Oso y hermoso acaban en -oso.`);
const LEE1 = lecturas(`
# Ana tiene un gato negro. Se llama Tino. A Tino le gusta dormir en la cama de Ana.
¿De qué color es el gato? | Negro | Blanco | Gris | Marrón | Lo dice al principio: «un gato negro».
¿Cómo se llama el gato? | Tino | Ana | Leo | Nino | El texto dice «Se llama Tino».
¿Dónde le gusta dormir al gato? | En la cama de Ana | En el sofá | En el jardín | En una caja | Lo dice la última frase.
# Hoy llueve. Hugo se pone las botas y coge el paraguas. Salta en un charco y se ríe.
¿Qué tiempo hace? | Llueve | Hace sol | Nieva | Hace viento | La primera frase dice «Hoy llueve».
¿Qué se pone Hugo en los pies? | Las botas | Los patines | Las sandalias | Nada | «Hugo se pone las botas».
¿Dónde salta Hugo? | En un charco | En la cama | En la nieve | En la piscina | «Salta en un charco».
# La abuela hace una tarta de manzana. Marta pone la mesa. El perro Coco mira la tarta con ganas.
¿Quién hace la tarta? | La abuela | Marta | Coco | El abuelo | La primera frase dice quién.
¿Quién es Coco? | El perro | La abuela | Un niño | El gato | «El perro Coco».
¿De qué es la tarta? | De manzana | De chocolate | De fresa | De queso | «Una tarta de manzana».
# En la granja hay una vaca y tres gallinas. Por la mañana, Iker recoge los huevos.
¿Cuántas gallinas hay? | Tres | Una | Dos | Cuatro | «Tres gallinas».
¿Cuándo recoge los huevos Iker? | Por la mañana | Por la noche | Por la tarde | El domingo | Lo dice la segunda frase.
¿Qué recoge Iker? | Los huevos | La leche | Las flores | Las manzanas | «Iker recoge los huevos».`);
const FRASES = banco(`
¿Qué tipo de frase es «¿Vienes al parque?»? | Pregunta | Exclamación | Negación | Orden | Lleva signos de interrogación.
¿Qué tipo de frase es «¡Qué frío hace!»? | Exclamación | Pregunta | Negación | Orden | Lleva signos de exclamación: expresa sorpresa o emoción.
¿Qué frase dice que NO? | Hoy no hay clase. | Hoy hay clase. | ¿Hay clase? | ¡Hay clase! | Lleva la palabra «no»: es negativa.
¿Cuál está bien escrita? | ¿Cómo te llamas? | Cómo te llamas? | ¿Cómo te llamas | Cómo te llamas. | En español, los signos se abren y se cierran.
¿Cuál está bien escrita? | ¡Feliz cumpleaños! | Feliz cumpleaños! | ¡Feliz cumpleaños | Feliz, cumpleaños¡ | En español, los signos se abren y se cierran.
¿Qué frase es una orden? | Cierra la puerta. | La puerta es azul. | ¿Está cerrada? | No hay puerta. | Pide a alguien que haga algo.
¿Dónde va la coma? | Compré pan, leche y queso. | Compré, pan leche y queso. | Compré pan leche y, queso. | Compré pan leche, y queso. | La coma separa las cosas de una lista, menos la última, que lleva «y».
¿Qué frase habla de varios? | Los gatos duermen. | El gato duerme. | Mi gato duerme. | Un gato duerme. | «Los gatos» está en plural.`);
const LEE3 = lecturas(`
# Los murciélagos son mamíferos que vuelan. Salen de noche a cazar insectos y se orientan con el sonido: gritan y escuchan el eco. De día duermen boca abajo en cuevas.
¿Cómo se orientan los murciélagos? | Con el sonido | Con la luz | Con el olfato | Con las estrellas | Gritan y escuchan el eco.
¿Cuándo duermen? | De día | De noche | En invierno | Nunca | «De día duermen boca abajo».
¿De qué trata el texto? | De cómo viven los murciélagos | De las cuevas de España | De los insectos | De los pájaros | Todas las frases hablan de los murciélagos.
# Nora quería una bici nueva. En vez de pedirla, limpió la suya, le arregló el freno con su abuelo y la pintó de rojo. Al día siguiente todos le preguntaron dónde la había comprado.
¿Qué hizo Nora? | Arregló su bici vieja | Compró una bici | Pidió una bici | Perdió la bici | La limpió, la arregló y la pintó.
¿Quién le ayudó? | Su abuelo | Su madre | Un amigo | Nadie | «Con su abuelo».
¿Por qué creían que la bici era nueva? | Porque había quedado muy bien | Porque era muy cara | Porque lo dijo Nora | Porque tenía etiqueta | No lo dice, pero se entiende: parecía recién comprada.
# INVITACIÓN. Te invito a mi fiesta el sábado 12 a las cinco de la tarde, en la piscina municipal. Trae bañador y toalla. Avísame antes del jueves. Omar.
¿Qué hay que llevar? | Bañador y toalla | Un regalo | Comida | Un balón | «Trae bañador y toalla».
¿Quién celebra la fiesta? | Omar | La piscina | Un amigo de Omar | No se sabe | Omar firma la invitación.
¿Hasta cuándo se puede avisar? | Hasta el miércoles | Hasta el sábado | Hasta el domingo | Hasta el viernes | «Antes del jueves»: el miércoles es el último día.
# Un cuervo con sed encontró una jarra con poca agua. Su pico no llegaba. Entonces echó piedras dentro, una a una, hasta que el agua subió y pudo beber.
¿Qué problema tenía el cuervo? | No llegaba al agua | No sabía volar | La jarra estaba vacía | Tenía hambre | «Su pico no llegaba».
¿Para qué echó piedras? | Para que subiera el agua | Para romper la jarra | Para jugar | Para esconderla | Las piedras ocupan sitio y el agua sube.
¿Qué nos enseña la historia? | Pensando se resuelven problemas | Hay que beber deprisa | Las piedras son bonitas | Los cuervos son malos | El cuervo usó su ingenio.`);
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
En «El perro de Ana ladra», ¿cuál es el sujeto? | El perro de Ana | Ana | ladra | de Ana | ¿Quién ladra? El perro de Ana.
En «Mis primos viven en Cádiz», ¿cuál es el predicado? | viven en Cádiz | Mis primos | en Cádiz | Mis | El predicado dice qué hace el sujeto y lleva el verbo.
En «Ayer nevó mucho», ¿qué palabra dice cuándo? | Ayer | nevó | mucho | Ninguna | «Ayer» es un adverbio de tiempo.
En «Ella canta bien», ¿qué palabra dice cómo? | bien | canta | Ella | Ninguna | «Bien» es un adverbio de modo.
¿Qué palabra es un adverbio de lugar? | Aquí | Mesa | Ayer | Correr | Aquí responde a «¿dónde?».
¿Qué sujeto va con «jugamos al ajedrez»? | Mi padre y yo | Mis amigos | Tú | Ella | Jugamos = nosotros.
¿Qué sustantivo es abstracto (no se puede tocar)? | Alegría | Mesa | Perro | Lápiz | Los sentimientos no se tocan: son abstractos.
¿Cuál es un sustantivo propio? | Ebro | río | montaña | ciudad | Ebro es el nombre de un río concreto.
¿Cuál es un sustantivo común? | ciudad | Toledo | Marta | Europa | Vale para cualquier ciudad.`);
const HOMO = banco(`
«______ mucha gente en la plaza.» | Hay | Ahí | Ay | Ahy | Hay viene de haber: «hay gente».
«Deja la mochila ______.» | ahí | hay | ay | ahy | Ahí indica un lugar.
«¡______, me he pinchado!» | Ay | Hay | Ahí | Ahy | Ay expresa dolor.
«Vamos ______ una película.» | a ver | haber | aver | a haber | A ver = a mirar.
«Tiene que ______ una solución.» | haber | a ver | aver | haver | Haber = existir.
«Ayer mi abuela ______ una tarta.» | hizo | izo | hiso | hízo | Hizo viene de hacer y lleva h.
«Quiero ______ pronto.» | acabar | acavar | hacabar | hacavar | Acabar va sin h y con b.
«¿______ no vienes?» | Por qué | Porque | Porqué | Por que | En las preguntas se escribe separado y con tilde.
«No voy ______ estoy malo.» | porque | por qué | porqué | por que | Al responder se escribe junto y sin tilde.
«No entiendo el ______ de su enfado.» | porqué | porque | por qué | por que | Con «el» delante es un nombre: el porqué, el motivo.
«La ______ da leche.» | vaca | baca | vaka | baka | Vaca, el animal, va con v. Baca es lo que va sobre el coche.
«Mi perro ______ detrás de la pelota.» | va | ba | vá | bá | Va viene de ir. No lleva tilde.
«El globo ______ hasta el techo.» | subió | suvió | subio | suvio | Va con b y con tilde: su-BIÓ.
«Ha ______ un ruido.» | habido | avido | habído | avído | Viene de haber: con h y b.
«Echo ______ menos a mi primo.» | de | ha | he | en | Se dice «echar de menos».
«______ sal a la sopa.» | Echa | Hecha | Hecho | Heche | Echar no lleva h. Hecha viene de hacer.
«La cama ya está ______.» | hecha | echa | echada | hechada | Viene de hacer: con h.
«Hay que ______ el agua.» | hervir | ervir | herbir | erbir | Hervir va con h y con v.`);
const DIACR = banco(`
«______ quiere un helado, pero yo no.» | Él | El | Èl | Hel | «Él» persona lleva tilde. «El helado» no.
«¿______ gusta el zumo?» | Te | Té | Tê | Teh | Sin tilde: solo lleva tilde el té que se bebe.
«Me tomo un ______ con limón.» | té | te | tè | teh | El té que se bebe lleva tilde.
«Este regalo es para ______.» | mí | mi | mì | my | «Mí» persona lleva tilde. «Mi casa» no.
«Vamos a ______ casa.» | mi | mí | mì | my | «Mi» de posesión va sin tilde.
«Quiero ______ pan.» | más | mas | màs | máz | «Más» de cantidad lleva tilde.
«¿______ eres de aquí?» | Tú | Tu | Tù | Tuh | «Tú» persona lleva tilde. «Tu perro» no.
«______ mochila está abierta.» | Tu | Tú | Tù | Tuh | «Tu» de posesión va sin tilde.
«No ______ la respuesta.» | sé | se | sè | seh | «Sé» de saber lleva tilde.
«______ llueve, no salimos.» | Si | Sí | Sì | Zi | «Si» de condición va sin tilde.
«¿______ vienes?» | Cuándo | Cuando | Cuandó | Quando | En las preguntas lleva tilde.
«______ llegué, no había nadie.» | Cuando | Cuándo | Cuandó | Quando | No pregunta nada: sin tilde.
«Dime ______ quieres.» | qué | que | qúe | ke | Es una pregunta indirecta: lleva tilde.
«Quiero que me ______ la mano.» | dé | de | dè | deh | «Dé» de dar lleva tilde.`);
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
¿Qué palabra está bien escrita? | baúl | baul | bául | bahúl | Ba-úl: la ú fuerte lleva tilde.
¿Qué palabra está bien escrita? | búho | buho | buhó | búo | Bú-ho: la h no evita el hiato.`);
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
const LEE5 = lecturas(`
# El plástico tarda cientos de años en deshacerse. Cuando llega al mar se rompe en trozos diminutos que los peces confunden con comida. Por eso, reducir los envases de usar y tirar es más eficaz que limpiar las playas después.
¿Qué idea defiende el texto? | Es mejor usar menos plástico que limpiarlo después | Hay que comer menos pescado | Las playas están limpias | El plástico desaparece pronto | Está en la última frase.
¿Por qué comen plástico los peces? | Porque lo confunden con comida | Porque les gusta | Porque no hay comida | Porque flota | Son trozos diminutos.
¿Qué significa aquí «eficaz»? | Que funciona mejor | Que es más caro | Que es más rápido de decir | Que es más antiguo | Algo eficaz consigue lo que se busca.
¿Qué tipo de texto es? | Informa y da una opinión | Es un cuento | Es una receta | Es una carta | Da datos y acaba con una idea que defiende.
# Sara miró el reloj por tercera vez. Los demás ya calentaban en el campo. Apretó la bolsa de deporte y volvió a asomarse a la carretera: ni rastro del autobús.
¿Cómo se siente Sara? | Nerviosa | Aburrida | Contenta | Enfadada con un amigo | Mira el reloj muchas veces y aprieta la bolsa.
¿Qué está esperando? | El autobús | A sus padres | Una llamada | Un partido en la tele | «Ni rastro del autobús».
¿Adónde quiere llegar? | A un partido | Al colegio | A una fiesta | Al médico | Los demás ya calientan en el campo.
¿Qué significa «ni rastro»? | Que no se ve | Que está cerca | Que llega tarde siempre | Que está roto | No hay ninguna señal de él.
# En 1928, Alexander Fleming volvió de vacaciones y vio que un moho había crecido en una de sus placas de laboratorio. Alrededor del moho, las bacterias habían muerto. En lugar de tirarla, se preguntó por qué. Así descubrió la penicilina, que ha salvado millones de vidas.
¿Qué mató a las bacterias? | El moho | El calor | Fleming | Las vacaciones | Murieron alrededor del moho.
¿Qué fue lo decisivo? | Que se preguntó por qué | Que se fue de vacaciones | Que tiró la placa | Que limpió el laboratorio | La curiosidad convirtió un accidente en un descubrimiento.
¿Qué es la penicilina? | Un medicamento | Un moho venenoso | Una bacteria | Una placa | «Ha salvado millones de vidas».
¿Qué tipo de texto es? | Narra un hecho real | Un cuento de hadas | Un anuncio | Unas instrucciones | Cuenta algo que pasó, con fecha y nombre.`);
const SINTAXIS = banco(`
En «Marta compró un libro», ¿cuál es el complemento directo? | un libro | Marta | compró | No tiene | Marta lo compró: «lo» sustituye a «un libro».
En «Leo dio un beso a su madre», ¿cuál es el complemento indirecto? | a su madre | un beso | Leo | dio | Leo le dio un beso: «le» es «a su madre».
En «El mar está tranquilo», ¿qué es «tranquilo»? | Atributo | Complemento directo | Sujeto | Complemento indirecto | Con ser, estar o parecer, dice cómo es el sujeto.
En «Salimos el lunes», ¿qué es «el lunes»? | Complemento de tiempo | Complemento directo | Sujeto | Atributo | Responde a «¿cuándo?».
En «Comemos en el patio», ¿qué es «en el patio»? | Complemento de lugar | Sujeto | Atributo | Complemento directo | Responde a «¿dónde?».
En «Llegaron tarde», ¿cuál es el sujeto? | Ellos o ellas, pero no se escribe | tarde | Llegaron | No puede saberse nada | El sujeto está omitido: se sabe por el verbo.
«He leído los cuentos» = «______ he leído». | Los | Les | Las | Le | Sustituye al complemento directo «los cuentos».
«Escribí una carta a Ana» = «______ escribí una carta». | Le | La | Lo | Les | Sustituye a «a Ana», complemento indirecto.
¿Qué oración es pasiva? | El puente fue construido por los romanos. | Los romanos construyeron el puente. | El puente es romano. | Construyen un puente. | El sujeto recibe la acción: fue construido.
¿Qué oración es compuesta? | Llueve y hace frío. | Hoy llueve mucho. | El perro ladra. | Mi tía vive en Soria. | Tiene dos verbos: llueve, hace.
¿Cuántos verbos hay en «Quiero que vengas»? | 2 | 1 | 3 | 0 | Quiero y vengas.
¿Qué tipo de predicado tiene «Ana es médica»? | Nominal | Verbal | No tiene | Pasivo | Con el verbo ser y un atributo, es nominal.
¿Cuál es el núcleo de «mi vieja bicicleta roja»? | bicicleta | roja | vieja | mi | El núcleo es el sustantivo.`);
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
¿Qué se usa para que hable un personaje en un cuento? | Una raya o guion de diálogo | Dos puntos y coma | Un paréntesis | Una tilde | La raya (—) abre lo que dice cada personaje.
¿Qué signo va antes de una lista? «Necesito…» | Dos puntos | Punto y coma | Interrogación | Guion | Necesito: tijeras, papel y cola.`);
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

export const LENGUA = [
  { nombre: 'Letras, sílabas y contrarios', temas: [['sílabas', silabas(3)], ['letras', letra], ['contrarios', antonimo(ANT1)], ['rimas', RIMA], ['el, la, los, las', articulo]] },
  { nombre: 'Primeras frases y lectura', temas: [['la frase', MAYUS], ['c, qu', CAQUI], ['lectura', LEE1], ['sílabas', silabas(5)], ['contrarios', antonimo(ANT1)]] },
  { nombre: 'Plurales, c/z, g/gu y abecedario', temas: [['plurales', plural], ['c, z', CZ], ['g, gu', GU], ['orden alfabético', abecedario], ['lectura', LEE1]] },
  { nombre: 'Femeninos, sinónimos y signos', temas: [['femeninos', femenino], ['sinónimos', sinonimo(SIN2)], ['tipos de frase', FRASES], ['m, n', MB], ['r, rr', RR]] },
  { nombre: 'Nombres, adjetivos y verbos', temas: [['clases de palabras', clase], ['la sílaba tónica', tonica], ['g, j', GJ], ['familias de palabras', familia], ['el verbo', persona]] },
  { nombre: 'Tiempos, b/v y lectura', temas: [['el verbo', tiempo], ['b, v', BV], ['lectura', LEE3], ['nombres colectivos', colectivo], ['la h', H]] },
  { nombre: 'Agudas, llanas y esdrújulas', temas: [['acentuación', acento], ['tildes', tilde], ['prefijos y sufijos', PREFIJOS], ['ll, y', LLY], ['contrarios', antonimo(ANT4)]] },
  { nombre: 'La oración y los pronombres', temas: [['gramática', PALABRAS4], ['el verbo', persona], ['sinónimos', sinonimo(SIN4)], ['lectura', LEE3], ['tildes', tilde]] },
  { nombre: 'Tiempos verbales y diptongos', temas: [['tiempos verbales', conjuga], ['diptongos e hiatos', DIPT], ['palabras que suenan igual', HOMO], ['lectura', LEE5]] },
  { nombre: 'Tilde diacrítica y frases hechas', temas: [['tilde diacrítica', DIACR], ['frases hechas y recursos', DICHOS], ['palabras que suenan igual', HOMO], ['tiempos verbales', conjuga]] },
  { nombre: 'Modos verbales y complementos', temas: [['modos verbales', modo], ['análisis de oraciones', SINTAXIS], ['lectura', LEE5], ['conectores y textos', CONECT]] },
  { nombre: 'Textos, literatura y lenguas', temas: [['literatura y lenguas', LITER], ['conectores y textos', CONECT], ['análisis de oraciones', SINTAXIS], ['frases hechas y recursos', DICHOS]] },
];
