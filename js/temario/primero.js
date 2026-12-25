// 1.º de primaria: temas añadidos en la v3.36 al comparar el temario con el currículo del primer ciclo (Decreto 209/2022 de la Región de Murcia, anexo III).
// Llevan su objetivo (MIN, DES, EXT) como los de 2.º (js/temario/segundo.js). Frases cortas: muchos niños aún están aprendiendo a leer.
import { rnd, pick, shuffle, may, mc, num, banco } from './util.js';
import { MIN, DES, EXT, leer } from './segundo.js';
const uno = (...f) => () => pick(f)(), NOM = ['Ana', 'Leo', 'Sara', 'Omar', 'Nora', 'Hugo', 'Eva', 'Iker'];

// ---------- Matemáticas ----------
const masMenos = () => { const [x, y] = shuffle(NOM), a = rnd(1, 8), b = Math.random() < .2 ? a : rnd(1, 8), m = Math.random() < .5, c = a === b ? 'Los dos igual' : (a > b) === m ? x : y; return mc(`Cada círculo es una canica. ¿Quién tiene ${m ? 'más' : 'menos'}?`, c, [x, y, 'Los dos igual'], `${x} tiene ${a} y ${y} tiene ${b}.`, { fig: ['pictograma', x, a, y, b] }); };
const LADO = { arriba: ['encima del robot', -5], abajo: ['debajo del robot', 5], izquierda: ['a la izquierda del robot', -1], derecha: ['a la derecha del robot', 1] }, QUE = ['Casa', 'Flor', 'Sol'];
const posicion = () => { const r = rnd(1, 2) * 5 + rnd(1, 3), l = shuffle(Object.values(LADO)).slice(0, 3), i = rnd(0, 2), fig = { fig: ['rejilla', r, ...l.map(x => r + x[1])] }, why = `Mira el robot: «${QUE[i]}» está ${l[i][0]}.`; return Math.random() < .5 ? mc(`¿Qué hay ${l[i][0]}?`, QUE[i], QUE, why, fig) : mc(`¿Dónde está «${QUE[i]}»?`, may(l[i][0]), Object.values(LADO).map(x => may(x[0])), why, fig); };
const amigos10 = uno(() => { const a = rnd(1, 9); return num(`¿Qué número falta? ${a} + ___ = 10`, 10 - a, [a, 11 - a, 9 - a], `${a} y ${10 - a} hacen 10.`); }, () => { const n = rnd(5, 9), a = rnd(1, n - 1); return num(`¿Qué número falta? ${a} + ___ = ${n}`, n - a, [n, n - a + 1, n - a - 1], `${a} y ${n - a} hacen ${n}.`); });
const F3 = ['círculo', 'cuadrado', 'triángulo'];
const series1 = () => { const [a, b, c] = shuffle(F3), t = Math.random() < .65 ? [a, b] : [a, b, c], l = rnd(t.length + 2, 7), s = [...Array(l)].map((_, i) => t[i % t.length]), x = t[l % t.length]; return mc('¿Qué viene ahora?', may(x), F3.map(may), `Se repite: ${t.join(', ')}. Ahora toca ${x}.`, { fig: ['patron', ...s] }); };
const COSAS = { esfera: ['Un balón', 'Una canica', 'Una naranja'], cubo: ['Un dado'], cilindro: ['Una lata', 'Un bote de lápices'], cono: ['Un cucurucho', 'Un gorro de fiesta'] }, ASI = { esfera: 'Es redonda por todas partes.', cubo: 'Tiene seis caras cuadradas.', cilindro: 'Tiene dos círculos, arriba y abajo.', cono: 'Acaba en punta.' };
const cuerpos1 = () => { const c = pick(Object.keys(COSAS)); return Math.random() < .6 ? mc('¿Qué cosa tiene esta forma?', pick(COSAS[c]), Object.keys(COSAS).filter(x => x !== c).map(x => pick(COSAS[x])), `${ASI[c]} Se llama ${c}.`, { fig: ['forma', c] }) : mc('¿Cómo se llama esta forma?', may(c), Object.keys(COSAS).map(may), ASI[c], { fig: ['forma', c] }); };
const hasta99 = uno(leer(11, 99), () => { const d = rnd(1, 9), u = rnd(0, 9); return num(`¿Qué número es? ${d} ${d === 1 ? 'decena' : 'decenas'} y ${u} ${u === 1 ? 'unidad' : 'unidades'}`, d * 10 + u, [u * 10 + d, d + u, d * 10 + u + 1], `${d * 10} y ${u} son ${d * 10 + u}.`); }, () => { const a = 10 * rnd(1, 8); return num(`Cuenta de diez en diez: ${a}, ___`, a + 10, [a + 1, a + 20, a - 10], `Después de ${a} va ${a + 10}.`); });
const sumar99 = () => { const d = rnd(1, 7), u = rnd(0, 8), e = rnd(0, Math.min(3, 9 - d)), v = rnd(1, 9 - u), a = d * 10 + u, b = e * 10 + v, c = a + b; return Math.random() < .55 ? num(`${a} + ${b} = ?`, c, [c + 10, c + 1, c - 1], `Unidades: ${u} + ${v} = ${u + v}. Decenas: ${d} + ${e} = ${d + e}. Son ${c}.`) : num(`${c} − ${b} = ?`, a, [a + 10, a + 1, c + b], `Unidades: ${u + v} − ${v} = ${u}. Decenas: ${d + e} − ${e} = ${d}. Quedan ${a}.`); };
const ORD = ',primero,segundo,tercero,cuarto,quinto,sexto,séptimo,octavo,noveno,décimo'.split(',');
const ordinales1 = uno(() => { const l = shuffle(NOM).slice(0, 4), i = rnd(0, 3); return mc(`En la fila van ${l.slice(0, 3).join(', ')} y ${l[3]}. ¿Quién va en el puesto ${i + 1}.º?`, l[i], l, `Cuenta desde el principio: ${l[i]} va en el puesto ${ORD[i + 1]}.`); }, () => { const n = rnd(1, 10); return mc(`¿Cómo se lee ${n}.º?`, may(ORD[n]), [n + 1, n - 1, n + 2, n - 2].filter(x => x > 0 && x < 11).map(x => may(ORD[x])), `${n}.º se lee «${ORD[n]}».`); });
const VOTA = [['Pera', 'Uva', 'Kiwi'], ['Perro', 'Gato', 'Pez'], ['Rojo', 'Azul', 'Verde']];
const votos = () => { const s = pick(VOTA), v = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3), i = rnd(0, 2), t = rnd(0, 2), fig = { fig: ['pictograma', ...s.flatMap((x, k) => [x, v[k]])] }, b = v.indexOf(t === 1 ? Math.max(...v) : Math.min(...v)); return t ? mc(`Cada círculo es un voto. ¿Qué tiene ${t === 1 ? 'más' : 'menos'} votos?`, s[b], s, `${s[b]} tiene ${v[b]}: es la fila más ${t === 1 ? 'larga' : 'corta'}.`, fig) : num(`Cada círculo es un voto. ¿Cuántos votos tiene ${s[i]}?`, v[i], [v[i] + 1, v[i] - 1, v[(i + 1) % 3]], `En su fila hay ${v[i]}.`, fig); };
const igual1 = uno(() => { const a = rnd(1, 6), b = rnd(1, 5), v = Math.random() < .5, c = v ? a + b : a + b + pick([-1, 1]); return mc(`¿Es verdad? ${a} + ${b} = ${c}`, v ? 'Sí' : 'No', ['Sí', 'No'], v ? `Sí: a los dos lados hay ${c}.` : `No: ${a} y ${b} son ${a + b}, no ${c}.`); }, () => { const a = rnd(1, 6), b = rnd(1, 4); return num(`¿Qué número falta? ${a + b} = ${a} + ___`, b, [a + b, b + 1, a + b + 1], `${a} y ${b} hacen ${a + b}: a los dos lados hay lo mismo.`); });
const MIDE = banco(`
¿Qué es más largo? | Un autobús | Un lápiz | Una cuchara | Un zapato | Un autobús mide muchos pasos.
¿Qué es más corto? | Un dedo | Un brazo | Una pierna | Una escalera | El dedo es lo más pequeño.
¿Qué pesa más? | Un elefante | Un gato | Una pluma | Un libro | Hace falta una grúa para levantarlo.
¿Qué pesa menos? | Una hoja de árbol | Una silla | Una mochila llena | Una sandía | Se la lleva el viento.
¿Dónde cabe más agua? | En una bañera | En un vaso | En una cuchara | En una taza | La bañera es la más grande.
¿Con qué se mide lo que pesa una fruta? | Con una balanza | Con una regla | Con un reloj | Con un vaso | La balanza mide lo que pesan las cosas.
¿Con qué se mide lo larga que es una mesa? | Con una cinta métrica | Con una balanza | Con un reloj | Con un termómetro | La cinta tiene los centímetros marcados.
La mesa mide 6 palmos de Leo y la silla, 3. ¿Qué es más largo? | La mesa | La silla | Miden igual | Seis palmos son más que tres.
Una jarra llena 5 vasos y otra llena 2. ¿En cuál cabe más? | En la que llena 5 | En la que llena 2 | Cabe igual | Cuantos más vasos llena, más cabe.
Mides la clase con pasos. ¿Quién da menos pasos? | Una persona con piernas largas | Una persona con piernas cortas | Un gato | Con pasos grandes hacen falta menos.
¿Qué dura más? | Una noche entera | Lavarse las manos | Un bostezo | Abrir una puerta | La noche dura muchas horas.
¿Qué dura menos? | Un estornudo | Una película | Un día de colegio | El verano | Un estornudo dura un momento.`);
const PASOS = banco(`
Para lavarte las manos, ¿qué va primero? | Mojarlas | Secarlas | Aclararlas | Guardar la toalla | Mojar, jabón, aclarar y secar.
Para ponerte los zapatos, ¿qué va antes? | Los calcetines | Los cordones | El abrigo | La gorra | Primero calcetín y después zapato.
Un robot hace: palmada, salto, palmada, salto… ¿Qué toca ahora? | Palmada | Salto | Nada | Se repite: palmada, salto.
Orden: «Da 2 pasos y siéntate». ¿Qué haces al final? | Sentarme | Dar 2 pasos | Saltar | Correr | Las órdenes se hacen una detrás de otra.
Haces un bocadillo. ¿Qué va primero? | Abrir el pan | Comérmelo | Cerrar el pan | Lavar el plato | Sin abrir el pan no puedes poner nada dentro.
Orden: «Repite 3 veces: una palmada». ¿Cuántas palmadas das? | 3 | 1 | 2 | 6 | Una palmada, tres veces.
El robot tiene que parar delante de la pared, pero choca. ¿Qué haces? | Cambiar una orden y probar | Pegarle | Tirarlo | Apagar la luz | Se busca el fallo y se prueba otra vez.
Para plantar una semilla, ¿qué va al final? | Regarla | Hacer un agujero | Meter la semilla | Coger la maceta | Agujero, semilla, tierra y agua.
Orden: «Si llueve, coge el paraguas». Hace sol. ¿Qué haces? | No lo cojo | Lo cojo | Lo rompo | Solo se coge si llueve.`);
const dobles1 = uno(() => { const a = rnd(1, 10); return num(`${a} + ${a} = ?`, a * 2, [a * 2 + 1, a * 2 - 1, a], `El doble de ${a} es ${a * 2}.`); }, () => { const a = rnd(1, 5); return num(`Repartes ${a * 2} uvas entre 2 niños, a partes iguales. ¿Cuántas van para cada uno?`, a, [a + 1, a * 2, a - 1], `${a} y ${a} son ${a * 2}.`); });
const falta1 = uno(() => { const a = rnd(3, 9), b = rnd(2, 6), n = pick(NOM); return num(`${n} tenía ${a} cromos. Le dan algunos y ahora tiene ${a + b}. ¿Cuántos le han dado?`, b, [a + b, b + 1, a], `De ${a} a ${a + b} van ${b}.`); }, () => { const a = rnd(6, 12), b = rnd(2, 5), n = pick(NOM); return num(`${n} tenía ${a} globos. Se le escapan algunos y le quedan ${a - b}. ¿Cuántos se han escapado?`, b, [a - b, b + 1, a], `De ${a - b} a ${a} van ${b}.`); }, () => { const a = rnd(2, 6), b = rnd(2, 6), c = rnd(1, 5); return num(`${a} + ${b} + ${c} = ?`, a + b + c, [a + b, a + b + c + 1, a + b + c - 1], `Primero ${a} + ${b} = ${a + b}. Después ${a + b} + ${c} = ${a + b + c}.`); });
export const MATES1 = [['más, menos, igual', masMenos, 'masMenos', MIN], ['parejas que hacen 10', amigos10, 'amigos10', MIN], ['encima, debajo, a los lados', posicion, 'posicion', MIN], ['figuras que se repiten', series1, 'series1', MIN], ['formas con volumen', cuerpos1, 'cuerpos1', MIN], ['primero, segundo, tercero', ordinales1, 'ordinales1', MIN]];
export const MATES2 = [['números hasta 99', hasta99, 'hasta99', MIN], ['sumas y restas hasta 99', sumar99, 'sumar99', MIN], ['el signo igual', igual1, 'igual1', MIN], ['largo, pesado, lleno', MIDE, 'comparaMide', MIN], ['contar votos', votos, 'votos', MIN], ['órdenes paso a paso', PASOS, 'pasos1', DES], ['dobles y mitades', dobles1, 'dobles1', DES], ['problemas con pista escondida', falta1, 'falta1', EXT]];

// ---------- Lengua ----------
const hueco = t => { const l = t.trim().split('\n').map(x => x.split('|').map(y => y.trim())); return (ops, pre = '') => () => { const [w, p, c] = pick(l); return mc(`¿Qué falta en «${w}»?${p ? ` (${p})` : ''}`, c, ops, `${pre}Se escribe «${w.replace('_', c)}».`); }; };
const vocales = hueco(`
g_to | dice miau | a
m_sa | para comer | e
s_l | da calor | o
l_na | sale de noche | u
p_z | nada | e
p_no | árbol | i
n_be | en el cielo | u
p_to | dice cuac | a
d_do | hay diez | e
_so | animal grande | o
_va | fruta pequeña | u
c_ne | para ver películas | i
r_sa | flor | o
v_ca | da leche | a
t_za | para beber | a
n_do | casa de pájaros | i`)(['a', 'e', 'i', 'o', 'u'], 'Di la palabra despacio. ');
const pbd = hueco(`
_ato | dice cuac | p
_elo | en la cabeza | p
_era | fruta | p
lo_o | animal que aúlla | b
_ota | para la lluvia | b
_oca | para hablar | b
_edo | en la mano | d
na_ar | en la piscina | d
nu_e | en el cielo | b
ma_era | de los árboles | d
so_a | en un plato hondo | p
_iente | en la boca | d
glo_o | se infla | b
ma_a | para no perderse | p`)(['p', 'b', 'd'], 'Fíjate en el palo y en la barriga de la letra. ');
const digrafos = hueco(`
_ocolate | dulce | ch
co_e | con ruedas | ch
le_e | blanca, para beber | ch
_ave | abre la puerta | ll
_uvia | cae de las nubes | ll
ga_ina | pone huevos | ll
ni_o | persona pequeña | ñ
pi_a | fruta | ñ
ara_a | hace una tela | ñ
mu_eca | juguete | ñ
si_a | para sentarse | ll
no_e | cuando sale la luna | ch`)(['ch', 'll', 'ñ'], 'Escucha cómo suena. ');
const FORMA = 'ca-sa;ga-to;me-sa;lu-na;pa-to;so-pa;de-do;bo-ta;ca-mi-sa;pe-lo-ta;to-ma-te;za-pa-to;pi-ra-ta;pa-lo-ma;mu-ñe-ca;ga-lli-na'.split(';').map(x => x.split('-'));
const formar = () => { const s = pick(FORMA), c = s.join(''), g = [...s].reverse(), otras = FORMA.filter(x => x !== s && x.length === s.length).map(x => x.join('')); return mc(`Ordena las sílabas: ${g.join(' - ')}. ¿Qué palabra sale?`, c, shuffle(otras).slice(0, 3), `${s.join(' - ')}: ${c}.`); };
const OIR1 = `
Leo tiene un gato negro. | ¿De qué color es el gato? | Negro | Blanco | Rojo | Gris
Sara come una pera en el parque. | ¿Dónde está Sara? | En el parque | En casa | En el cole | En la playa
Hoy llueve. Ana lleva botas y paraguas. | ¿Qué tiempo hace? | Llueve | Hace sol | Nieva | Hace viento
Primero merendamos y después jugamos. | ¿Qué se hace primero? | Merendar | Jugar | Dormir | Bañarse
Omar busca su zapato. Está debajo de la cama. | ¿Dónde está el zapato? | Debajo de la cama | En la mesa | En el baño | En el coche
Nora llora porque se ha caído. | ¿Por qué llora Nora? | Se ha caído | Tiene sueño | Tiene hambre | Ha perdido un cromo
La abuela trae un regalo. Es un cuento. | ¿Qué es el regalo? | Un cuento | Un balón | Un perro | Una gorra
El pez nada. El pájaro vuela. | ¿Quién vuela? | El pájaro | El pez | El perro | Nadie
Mañana hay teatro. Hay que llevar un sombrero. | ¿Qué hay que llevar? | Un sombrero | Un bañador | Una pelota | Un plato
Hugo tiene dos hermanas y un hermano. | ¿Cuántas hermanas tiene Hugo? | Dos | Una | Tres | Ninguna`.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const escuchar1 = () => { const [t, p, c, ...f] = pick(OIR1); return mc(`Escucha. ${p}`, c, f, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
const CORTES = banco(`
Llegas a clase por la mañana. ¿Qué dices? | Buenos días | Buenas noches | Adiós | Nada | Así saludamos por la mañana.
Quieres un vaso de agua. ¿Qué dices? | ¿Me das agua, por favor? | ¡Agua ya! | Nada, grito | Tú, corre | «Por favor» es la palabra para pedir.
Alguien está hablando. ¿Qué haces? | Escuchar | Gritar | Taparme los oídos | Irme | Primero uno y después otro.
No entiendes una palabra. ¿Qué haces? | Preguntar qué significa | Callarme siempre | Enfadarme | Reírme | Preguntando aprendemos palabras nuevas.
Te vas a casa. ¿Qué dices? | Hasta mañana | Buenos días | Perdón | Por favor | Es una forma de despedirse.
Un niño habla otra lengua en su casa. ¿Qué piensas? | ¡Qué bien, sabe dos lenguas! | Que habla mal | Que no puede jugar | Que es un bebé | Todas las lenguas son buenas.
Estás triste. ¿Cómo lo dices? | Estoy triste porque… | Doy una patada | No lo digo nunca | Rompo algo | Contarlo ayuda a que te entiendan.
Quieres jugar con otros niños. ¿Qué dices? | ¿Puedo jugar? | ¡Fuera de aquí! | Este juego es mío | Nada, me lo llevo | Pedirlo bien ayuda a hacer amigos.
Tu amiga te cuenta un secreto bonito. ¿Qué haces con la mirada? | La miro mientras habla | Miro la tele | Cierro los ojos | Me doy la vuelta | Mirar a quien habla es escuchar mejor.`);
const ACCION = banco(`
¿Qué hace el perro? «El perro ladra.» | Ladra | Perro | El | «Ladra» dice lo que hace.
¿Quién canta? «Mamá canta en casa.» | Mamá | Casa | Canta | «Mamá» es quien lo hace.
¿Quién nada? «El pez nada en el río.» | El pez | El río | Nada | El pez es el que nada.
¿Qué hace Leo? «Leo pinta un sol.» | Pinta | Leo | Sol | «Pinta» dice lo que hace.
¿Cuál es algo que se hace? | Saltar | Mesa | Rojo | Zapato | Saltar es una acción.
¿Cuál es el nombre de un animal? | Vaca | Correr | Azul | Comer | Vaca es un animal.
¿Cuál es el nombre de una persona? | Eva | Silla | Gato | Dormir | Eva es una persona y va con mayúscula.
¿Qué hace un pájaro? | Vuela | Ladra | Maúlla | Conduce | Los pájaros vuelan.
«La niña ______ una manzana.» ¿Qué va? | come | mesa | roja | gato | Hace falta algo que se hace.
«El ______ duerme.» ¿Qué va? | gato | salta | azul | come | Hace falta quien duerme.`);
const unoVarios = () => { const [w, a, b] = pick([['gato', 'Un', 'Dos'], ['pelota', 'Una', 'Tres'], ['libro', 'Un', 'Muchos'], ['flor', 'Una', 'Muchas'], ['perro', 'Un', 'Cuatro'], ['luna', 'Una', 'Dos'], ['árbol', 'Un', 'Muchos'], ['mano', 'Una', 'Dos'], ['pan', 'Un', 'Tres'], ['casa', 'Una', 'Cinco'], ['coche', 'Un', 'Dos'], ['pared', 'Una', 'Cuatro']]), v = /[aeiou]$/.test(w), p = w + (v ? 's' : 'es'), s = Math.random() < .3; return s ? mc(`Completa: «${a} ______»`, w, [p], `Es uno solo: ${w}.`) : mc(`Completa: «${b} ______»`, p, [w, v ? w + 'es' : w + 's'], `Son varios: se añade ${v ? '-s' : '-es'}. ${p}.`); };
const SIGNO = banco(`
¿Cuál es una pregunta? | ¿Vienes a casa? | Voy a casa. | ¡Qué casa! | Lleva signos de pregunta: ¿ ?
¿Cuál dice sorpresa? | ¡Qué bonito! | Es bonito. | ¿Es bonito? | Lleva signos de exclamación: ¡ !
¿Qué signos pone una pregunta? | ¿ ? | ¡ ! | . | Uno al principio y otro al final.
¿Qué signos se ponen al gritar «hola»? | ¡ ! | ¿ ? | . | Uno al principio y otro al final.
¿Qué se pone al final de «El sol brilla»? | Un punto | Una pregunta | Nada | Cuenta algo: acaba con punto.
«___Cómo te llamas?» ¿Qué falta al principio? | ¿ | ¡ | . | En español la pregunta también se abre.
«___Cuidado!» ¿Qué falta al principio? | ¡ | ¿ | . | En español la exclamación también se abre.
¿Cuál pregunta algo? | ¿Dónde está Leo? | Leo está aquí. | ¡Aquí está Leo! | Busca los signos ¿ ?
¿Cuál cuenta algo, sin preguntar ni gritar? | Hoy es lunes. | ¿Hoy es lunes? | ¡Hoy es lunes! | Solo lleva punto.`);
const CUENTO1 = banco(`
¿Dónde está el título de un cuento? | En la portada | En la última hoja | En la mochila | En la pared | La portada es la tapa de delante.
¿Quién sale en «Caperucita Roja»? | Un lobo | Un robot | Un pirata | Un dinosaurio | El lobo la espera en el bosque.
¿Qué construyen los tres cerditos? | Casas | Barcos | Coches | Puentes | Una de paja, una de madera y una de ladrillo.
¿Cómo empiezan muchos cuentos? | Érase una vez | Hasta mañana | Fin | Gracias | Así sabemos que empieza un cuento.
¿Qué pone al final de muchos cuentos? | Fin | Hola | Uno | Perdón | Quiere decir que se ha acabado.
¿Cómo se llama a quien sale en un cuento? | Personaje | Página | Dibujo | Letra | Puede ser una persona, un animal o un monstruo.
¿Quién escribe los cuentos? | La autora o el autor | El lobo | La portada | El personaje | Su nombre sale en la portada.
¿Dónde puedes coger cuentos prestados? | En la biblioteca | En la farmacia | En el semáforo | En la piscina | Después se devuelven.
En un cuento, la ardilla pierde su nuez. ¿Qué pasará seguramente después? | La buscará | Se acaba el mundo | Se hará un avión | Nada, ya ha acabado | En los cuentos se intenta arreglar el problema.`);
const TEXTO1 = banco(`
«Pan, leche, huevos.» ¿Qué es? | Una lista de la compra | Un cuento | Una carta | Una canción | Son cosas para comprar.
«NO CORRER.» ¿Dónde lo lees? | En un cartel | En un cuento | En una carta | En una canción | Los carteles avisan con pocas palabras.
«Querido abuelo: te quiero mucho. Eva.» ¿Qué es? | Una carta | Una lista | Un cartel | Un menú | Dice para quién es y quién la escribe.
«Érase una vez un oso muy grande.» ¿Qué es? | Un cuento | Una lista | Un cartel | Una nota | Empieza a contar una historia.
«Ven a mi cumple el sábado.» ¿Qué es? | Una invitación | Un cuento | Un cartel de tráfico | Una receta | Te invita a una fiesta.
Quieres acordarte de comprar pan. ¿Qué escribes? | Una nota | Un cuento | Una canción | Un cartel gigante | Una nota corta ayuda a no olvidarse.
«Echa la leche. Mueve. ¡Listo!» ¿Qué es? | Una receta | Una carta | Un cuento | Una lista | Dice los pasos para cocinar.
En la puerta pone «ABIERTO». ¿Puedes entrar? | Sí | No | Quiere decir que está abierto.
En la puerta pone «CERRADO». ¿Puedes entrar? | No | Sí | Quiere decir que está cerrado.`);
const ORDEN1 = banco(`
¿Qué pasa primero? | Me despierto | Voy al cole | Meriendo | Me acuesto | El día empieza al despertar.
¿Qué pasa al final del día? | Me duermo | Desayuno | Voy al cole | Meriendo | Por la noche nos dormimos.
Después de poner la pasta en el cepillo… | me lavo los dientes | abro la pasta | compro el cepillo | me acuesto sin lavarme | Primero la pasta y después cepillar.
Antes de comer una naranja… | la pelo | me la trago entera | la planto | la pinto | La piel se quita antes.
Primero cae la lluvia. Después… | hay charcos | hay nubes negras por primera vez | se seca todo antes | La lluvia deja charcos.
Ordena: 1) me seco, 2) me baño. | 2, 1 | 1, 2 | Primero el baño y después la toalla.
Ordena: 1) la flor se abre, 2) planto la semilla, 3) sale el tallo. | 2, 3, 1 | 1, 2, 3 | 3, 2, 1 | Semilla, tallo y flor.
Ordena: 1) pollito, 2) huevo, 3) gallina. | 2, 1, 3 | 1, 2, 3 | 3, 1, 2 | Del huevo sale el pollito, que se hace gallina.
«Tengo sueño ______ me voy a dormir.» ¿Qué va? | y | pero no | o | «Y» une las dos cosas.
¿Qué palabra dice que algo va lo último? | Al final | Primero | Antes | «Al final» es lo último.`);
const ADIV = banco(`
Tengo hojas y no soy árbol. Me lees antes de dormir. ¿Qué soy? | Un libro | Un gato | Una cama | Una flor | Los libros también tienen hojas.
Tengo agujas y no coso. Digo la hora. ¿Qué soy? | Un reloj | Un erizo | Un pino | Un botón | Las agujas del reloj marcan la hora.
Salgo de día y doy calor. ¿Qué soy? | El Sol | La Luna | Una estufa | Una nube | Brilla en el cielo de día.
Soy blanca, caigo en invierno y hago muñecos. ¿Qué soy? | La nieve | La leche | La sal | Una nube | Con ella se hacen muñecos de nieve.
Llevo mi casa a cuestas y voy muy despacio. ¿Qué soy? | Un caracol | Un perro | Un camión | Un pájaro | Su casa es la concha.
Tengo dientes y no muerdo. Te arreglo el pelo. ¿Qué soy? | Un peine | Un lobo | Una boca | Un gorro | Los peines tienen dientes.
Cuanto más seca, más se moja. ¿Qué es? | La toalla | La esponja | El jabón | El sol | Te seca a ti y ella se moja.
Tengo patas y no ando. Comes encima de mí. ¿Qué soy? | Una mesa | Un perro | Una silla con ruedas | Un pato | Las mesas tienen patas.`);
const COMP = banco(`
¿Qué palabra sale de para + aguas? | paraguas | paraaguas | aguaspara | paragua | Se juntan y queda una sola «a».
¿Qué palabra sale de saca + puntas? | sacapuntas | puntasaca | sacapunta | saca puntas | Dos palabras juntas hacen otra.
¿Qué palabra sale de lava + platos? | lavaplatos | platolava | lavaplato | lava platos | Es la máquina que lava los platos.
¿Qué dos palabras hay en «telaraña»? | tela y araña | te y laraña | tela y caña | telar y año | Es la tela de la araña.
¿Qué dos palabras hay en «abrelatas»? | abre y latas | abrí y lata | la y tas | abre y botes | Sirve para abrir latas.
¿Qué dos palabras hay en «rompecabezas»? | rompe y cabezas | rompe y piezas | ropa y cabezas | come y cabezas | Es un juego que hace pensar.
¿Cuál está hecha con dos palabras? | girasol | sol | flor | luna | Gira y sol: es una flor que mira al Sol.
¿Cuál está hecha con dos palabras? | bocacalle | boca | calle | casa | Boca y calle: es donde empieza una calle.`);
export const LENGUA1 = [['las vocales', vocales, 'vocales', MIN], ['p, b, d', pbd, 'pbd', MIN], ['juntar sílabas', formar, 'formar', MIN], ['escuchar y entender', escuchar1, 'escuchar1', MIN], ['hablar y escuchar bien', CORTES, 'cortesia', MIN]];
export const LENGUA2 = [['ch, ll, ñ', digrafos, 'digrafos', MIN], ['uno o varios', unoVarios, 'unoVarios', MIN], ['quién es y qué hace', ACCION, 'accion1', MIN], ['¿preguntas? y ¡sorpresas!', SIGNO, 'signos1', MIN], ['qué va antes y después', ORDEN1, 'orden1', MIN], ['listas, cartas y carteles', TEXTO1, 'textos1', MIN], ['los cuentos', CUENTO1, 'cuentos1', MIN], ['adivinanzas', ADIV, 'adivinanzas', DES], ['palabras hechas con dos', COMP, 'compuestas', EXT]];

// ---------- Ciencias de la Naturaleza ----------
const SIENTO1 = banco(`
Te dan un abrazo y sonríes. ¿Cómo estás? | Contento | Enfadado | Asustado | Aburrido | Cuando estamos contentos, sonreímos.
Se te cae el helado al suelo. ¿Cómo te sientes? | Triste | Contento | Con sueño | Valiente | Es normal ponerse triste.
Oyes un ruido muy fuerte de noche. ¿Qué sientes? | Miedo | Hambre | Risa | Calor | El miedo nos avisa de un peligro.
Te quitan el juguete sin pedirlo. ¿Qué sientes? | Enfado | Alegría | Sueño | Frío | Puedes decir: «Me he enfadado».
Estás muy enfadado. ¿Qué te ayuda? | Respirar hondo | Pegar | Romper algo | Gritar a otro | Respirar hondo calma el cuerpo.
Tienes miedo. ¿A quién se lo cuentas? | A un adulto que me cuida | A nadie | A un desconocido | A mi zapato | Contarlo ayuda.
Ves llorar a un amigo. ¿Qué haces? | Preguntarle qué le pasa | Reírme | Irme | Quitarle algo | Así no se siente solo.
Alguien te hace cosquillas y no quieres. ¿Qué dices? | No, para | Nada | Más | Gracias | Tu cuerpo es tuyo.
¿Es malo llorar? | No, llorar ayuda | Sí, siempre | Solo si eres mayor | Todas las personas lloran alguna vez.`);
const PLANTA1 = banco(`
¿Qué parte de la planta está bajo la tierra? | La raíz | La flor | La hoja | El fruto | La raíz sujeta la planta y toma agua.
¿Qué parte es verde y toma la luz del Sol? | La hoja | La raíz | La semilla | La maceta | Las hojas necesitan luz.
¿Qué parte huele bien y tiene colores? | La flor | La raíz | El tallo | La tierra | De la flor sale el fruto.
¿Qué plantas para que nazca una planta? | Una semilla | Una piedra | Un botón | Una hoja de papel | La semilla crece con agua.
¿Qué le pasa a una planta si nadie la riega? | Se seca | Crece más | Se ríe | Cambia de casa | Las plantas necesitan agua.
¿Qué es una manzana? | Un fruto | Una raíz | Una hoja | Un tallo | Dentro tiene las semillas.
¿Qué sujeta las hojas y las flores? | El tallo | La raíz | El fruto | La semilla | En los árboles se llama tronco.
¿Dónde pones una planta para que crezca bien? | Cerca de una ventana | Dentro de un armario | En la nevera | Debajo de la cama | Allí le da la luz.
¿De dónde salen las naranjas? | De un árbol | De una fábrica | De una vaca | Del mar | Del naranjo.`);
const COMIDA1 = banco(`
¿De dónde viene la leche? | De la vaca | De un árbol | Del río | De una piedra | También hay leche de cabra y de oveja.
¿De dónde viene el huevo? | De la gallina | De la vaca | Del trigo | Del pez | La gallina lo pone.
¿De dónde viene el pan? | Del trigo | De la oveja | Del mar | De la gallina | Con el trigo se hace harina, y con la harina, pan.
¿Cuál es una verdura? | La lechuga | El queso | El pollo | El pan | Crece en la huerta.
¿Cuál es una fruta? | La pera | La zanahoria | El arroz | El huevo | La pera sale del peral.
¿Qué comes solo de vez en cuando? | Chuches | Fruta | Verdura | Pan | Tienen mucho azúcar.
¿Qué haces con una manzana antes de comerla? | Lavarla | Pisarla | Congelarla | Pintarla | Así quitas la suciedad.
¿Qué te da fuerza para empezar el día? | Desayunar | No comer nada | Ver la tele | Saltar en la cama | El cuerpo necesita energía.
Hay una comida nueva en el plato. ¿Qué haces? | Probarla | Tirarla | Esconderla | Llorar | Puede que te guste.`);
const MIRAR1 = banco(`
Quieres ver muy grande una hormiga. ¿Qué usas? | Una lupa | Un vaso | Un peine | Una regla | La lupa hace que se vea más grande.
¿Cómo sabes si un corcho flota? | Lo pongo en agua y miro | Lo pinto | Lo tiro lejos | Lo guardo | Probar es hacer un experimento.
Antes de probar dices lo que crees que pasará. ¿Para qué? | Para compararlo después | Para ganar | Para acabar antes | Para nada | Así ves si tenías razón.
Dices «se hundirá» y flota. ¿Qué pasa? | Que he aprendido algo | Que soy malo | Que hay que mentir | Que no vale | Equivocarse también enseña.
¿Qué pones con el perro y el gato? | El conejo | La silla | La piedra | El tomate | Los tres son animales.
¿Qué grupo tiene solo plantas? | Rosa, pino, trigo | Rosa, perro, pino | Pez, pino, trigo | Rosa, mesa, trigo | Las tres son plantas.
¿Para qué dibujas lo que ves cada día en una planta? | Para ver cómo cambia | Para gastar pintura | Para que llueva | Para que hable | Los dibujos ayudan a recordar.
¿Quién estudia los animales, las plantas o las estrellas? | Las científicas y los científicos | Solo los reyes | Los fantasmas | Nadie | Y puede serlo cualquier persona.`);
const ANIMAL1 = banco(`
¿Qué animal tiene plumas? | El loro | El perro | La serpiente | El pez | Las aves tienen plumas.
¿Qué animal tiene escamas y nada? | La sardina | La gallina | El gato | El caballo | Los peces tienen escamas y aletas.
¿Qué animal tiene pelo? | El conejo | La rana | El pez | El loro | Su pelo le da calor.
¿Qué animal se arrastra porque no tiene patas? | La serpiente | El caballo | El pato | La hormiga | Se mueve arrastrando el cuerpo.
¿Cuántas patas tiene un perro? | 4 | 2 | 6 | 8 | Dos delante y dos detrás.
¿Cuántas patas tiene una gallina? | 2 | 4 | 6 | 8 | Las aves tienen dos patas y dos alas.
¿Qué animal tiene seis patas? | La hormiga | El gato | El pollo | La araña | Los insectos tienen seis. La araña tiene ocho.
¿Qué animal salta mucho? | El canguro | La vaca | El caracol | La tortuga | Tiene las patas de atrás muy fuertes.
¿Qué come la vaca? | Hierba | Carne | Peces | Miel | Solo come plantas.
¿Qué come el león? | Carne | Hierba | Hojas | Pan | Caza otros animales.
¿Qué animal vive siempre en el agua? | El pez | El conejo | La gallina | El gato | Respira dentro del agua.`);
const MATER1 = banco(`
¿De qué es una ventana? | De vidrio | De papel | De lana | De goma | Es transparente: se ve lo que hay detrás.
¿De qué es un jersey de abrigo? | De lana | De vidrio | De metal | De piedra | La lana es suave y da calor.
¿De qué es un libro? | De papel | De agua | De hierro | De lana | El papel se hace con madera.
¿De qué es una llave? | De metal | De papel | De tela | De goma | El metal es duro.
¿Qué está blando? | Un cojín | Una piedra | Una mesa | Una llave | Se hunde si lo aprietas.
¿Qué está duro? | Un martillo | Una almohada | Un peluche | Una esponja | No se hunde al apretarlo.
¿Qué se rompe si se cae? | Un vaso de vidrio | Un peluche | Una camiseta | Una pelota | El vidrio es frágil.
¿De qué es mejor un paraguas? | De plástico | De papel | De cartón | De azúcar | El agua resbala y no pasa.
¿Qué puedes doblar? | Una camiseta | Un ladrillo | Un plato | Una llave | La tela es flexible.
¿Qué le pasa al papel si se moja? | Se rompe con facilidad | Se hace de metal | Crece | Brilla de noche | El papel absorbe el agua.`);
const LUZ1 = banco(`
¿Qué nos da luz de día? | El Sol | Una vela | Una linterna | La tele | El Sol es la luz natural más fuerte.
Está oscuro. ¿Qué enciendes para ver? | Una lámpara | La radio | El grifo | Una manta | Da luz artificial.
¿Qué aparece en el suelo cuando te da el sol? | Tu sombra | Tu nombre | Un arcoíris siempre | Un charco | Tu cuerpo tapa la luz.
¿Se puede mirar al Sol? | No, daña los ojos | Sí, todo el rato | Solo los domingos | Su luz es muy fuerte.
¿Qué sonido es fuerte? | Un trueno | Un susurro | Una pluma que cae | Una hormiga que anda | Se oye desde muy lejos.
¿Qué sonido es suave? | Un susurro | Una sirena | Un trueno | Un petardo | Hay que acercarse para oírlo.
Tocas un tambor y suena. ¿Qué hace la piel del tambor? | Tiembla | Se moja | Se come | Se duerme | Ese temblor hace el sonido.
La música está muy fuerte. ¿Qué haces? | Bajarla | Subirla más | Pegarme al altavoz | Gritar | Los oídos se pueden dañar.
¿Qué deja pasar la luz? | Un cristal limpio | Una pared | Una puerta | Un libro | Por eso las ventanas son de vidrio.`);
const CUIDAR1 = banco(`
Tienes un perro. ¿Qué necesita cada día? | Agua, comida y paseo | Un móvil | Zapatos | Chuches | Cuidar a un animal es todos los días.
Ves una fila de hormigas. ¿Qué haces? | Mirarlas sin pisarlas | Pisarlas | Mojarlas | Quemarlas | Son seres vivos.
Encuentras un pájaro herido. ¿Qué haces? | Avisar a un adulto | Jugar con él | Tirarlo | Meterlo en un cajón | Un adulto sabe a quién llamar.
¿Qué haces con las flores del parque? | Mirarlas y olerlas | Arrancarlas todas | Pisarlas | Pintarlas | Así las ven los demás.
Ves un plástico en la playa. ¿Qué haces con un adulto? | Llevarlo a la papelera | Dejarlo | Enterrarlo | Tirarlo al mar | Los peces se lo pueden comer.
¿Por qué cuidamos los árboles? | Dan sombra y aire limpio | Hablan | Dan ruido | Son de plástico | También son casa de muchos animales.
Un perro que no conoces está comiendo. ¿Qué haces? | No lo toco | Le quito la comida | Le tiro de la cola | Me subo encima | Puede asustarse y morder.
¿Quién necesita agua para vivir? | Todos los seres vivos | Solo los peces | Solo las personas | Las piedras | Personas, animales y plantas.`);
const APARATO1 = banco(`
¿Para qué sirve una nevera? | Para enfriar la comida | Para calentar | Para lavar | Para volar | Con el frío la comida dura más.
¿Puedes tocar un enchufe? | No, es peligroso | Sí, con los dedos | Sí, con un lápiz | La electricidad puede hacer mucho daño.
¿Qué usa electricidad? | La lavadora | Una cuchara | Un libro | Una pelota | Se enchufa.
¿Qué funciona sin electricidad? | Una bici | Una tele | Una nevera | Un ordenador | La mueves tú con los pies.
Llevas mucho rato con la tableta. ¿Qué haces? | Parar y jugar a otra cosa | Seguir hasta la noche | Acercarme más | Esconderme con ella | Los ojos y el cuerpo necesitan descansar.
En la pantalla sale algo que te asusta. ¿Qué haces? | Llamar a un adulto | Seguir mirando | Tocar todos los botones | Callarme | Siempre puedes contarlo.
¿Para qué sirven las tijeras? | Para cortar | Para pegar | Para pintar | Para comer | Se cogen por el mango y se pasan cerradas.
¿Qué hace un robot? | Lo que dicen sus órdenes | Lo que sueña | Lo que come | Lo que quiere un gato | Alguien le ha dado las órdenes.`);
const MEZCLA1 = banco(`
Echas azúcar en la leche y mueves. ¿Dónde está el azúcar? | En la leche, aunque no se vea | Se ha ido volando | En el azucarero | En la nevera | Por eso sabe dulce.
Mezclas rojo y amarillo. ¿Qué color sale? | Naranja | Verde | Azul | Negro | Rojo y amarillo dan naranja.
Mezclas azul y amarillo. ¿Qué color sale? | Verde | Rojo | Naranja | Blanco | Azul y amarillo dan verde.
Echas arena en el agua y esperas. ¿Qué pasa? | La arena se va al fondo | La arena flota siempre | El agua desaparece | Sale leche | Pesa más y se hunde.
¿Qué es una macedonia? | Una mezcla de frutas | Una sola fruta | Un vaso de agua | Un trozo de pan | Puedes ver cada fruta.
¿Con qué separas los macarrones del agua? | Con un colador | Con un tenedor de papel | Con una manta | Con un reloj | El agua pasa por los agujeros.
Metes agua en el congelador. ¿En qué se convierte? | En hielo | En arena | En aire | En zumo | Con mucho frío el agua se pone dura.
Dejas un hielo al sol. ¿En qué se convierte? | En agua | En piedra | En azúcar | En nieve | El calor lo derrite.`);
const NACER1 = banco(`
¿De dónde sale un pollito? | De un huevo | De una flor | De una nube | De la barriga del gallo | Rompe la cáscara con el pico.
¿De dónde sale un cachorro de perro? | De la barriga de su madre | De un huevo | De una semilla | Del agua | Después mama leche.
¿Qué era antes una mariposa? | Una oruga | Un pájaro | Una rana | Una hoja | La oruga cambia dentro de su crisálida.
¿Qué era antes una rana? | Un renacuajo | Un pez grande | Una mosca | Una tortuga | Vivía en el agua y tenía cola.
¿Qué animal nace de un huevo? | La tortuga | El gato | El caballo | La vaca | La tortuga pone los huevos en la arena.
¿Qué eras tú antes de ser niño o niña? | Un bebé | Un abuelo | Un adulto | Una semilla | Todos hemos sido bebés.
¿Qué hacen todos los seres vivos? | Nacer y crecer | Volar | Hablar | Ladrar | Los animales y las plantas nacen y crecen.
Plantas una semilla de tomate. ¿Qué sale? | Una planta de tomates | Un manzano | Una gallina | Una zanahoria | Cada semilla da su planta.`);
export const NATURA1 = [['lo que siento', SIENTO1, 'siento1', MIN], ['las partes de la planta', PLANTA1, 'plantas1', MIN], ['de dónde viene la comida', COMIDA1, 'comida1', MIN], ['mirar y probar', MIRAR1, 'mirar1', MIN]];
export const NATURA2 = [['cómo son los animales', ANIMAL1, 'animales1', MIN], ['de qué están hechas las cosas', MATER1, 'materiales1', MIN], ['la luz, la sombra y el sonido', LUZ1, 'luz1', MIN], ['cuidar animales y plantas', CUIDAR1, 'cuidar1', MIN], ['aparatos con cuidado', APARATO1, 'aparatos1', MIN], ['mezclar y derretir', MEZCLA1, 'mezcla1', DES], ['nacer y crecer', NACER1, 'nacer1', EXT]];

// ---------- Ciencias Sociales ----------
const ESCUELA1 = banco(`
¿Quién enseña en clase? | La maestra o el maestro | El bombero | La panadera | El piloto | Nos ayudan a aprender.
¿Qué haces cuando termina el recreo? | Ponerme en la fila | Irme a casa solo | Esconderme | Gritar en clase | Así entramos todos sin empujar.
¿Dónde se guardan los libros de todos? | En la biblioteca del cole | En el comedor | En el patio | En el baño | Se cuidan para que duren.
Has acabado de pintar. ¿Qué haces con las pinturas? | Guardarlas | Tirarlas al suelo | Romperlas | Llevármelas a casa | Son de toda la clase.
¿Quién limpia el cole? | El personal de limpieza | Los ratones | Nadie | Los coches | Y nosotros ayudamos si no ensuciamos.
¿Para qué sirven las normas? | Para estar bien todos | Para fastidiar | Para jugar menos | Para nada | Nos ayudan a vivir juntos.
Dos amigos quieren jugar a cosas distintas. ¿Qué hacéis? | Primero una y luego otra | Pelearnos | No jugar nunca más | Echar a uno | Así todos están contentos.
Un niño está solo en el recreo. ¿Qué haces? | Decirle que venga a jugar | Reírme | Señalarlo | Nada | Nadie debería quedarse solo.
En clase votáis un juego. ¿Cuál gana? | El que tiene más votos | El que yo quiero | El más caro | Ninguno | Se cuentan los votos de todos.`);
const CIELO1 = banco(`
¿Cuándo vemos el Sol? | De día | De noche | Nunca | Solo en invierno | De día nos da luz y calor.
¿Cuándo dormimos casi todos? | Por la noche | Al mediodía | Al desayunar | En el recreo | De noche está oscuro.
¿Cómo se llama el planeta donde vivimos? | La Tierra | La Luna | El Sol | Marte | La Tierra es nuestra casa.
¿Qué forma tiene la Tierra? | Como una pelota | Como un plato | Como una caja | Como un lápiz | Es redonda.
¿Qué comemos a mediodía? | La comida | El desayuno | La cena | La merienda | Mañana, mediodía, tarde y noche.
Hay nubes oscuras. ¿Qué puede pasar? | Que llueva | Que haya más sol | Que se caiga la Luna | Que nazca un árbol | El agua cae de las nubes.
¿Qué hace volar una cometa? | El viento | La lluvia | La nieve | El Sol | El viento es aire que se mueve.
Después de la lluvia sale el sol y ves colores en el cielo. ¿Qué es? | El arcoíris | La Luna | Una cometa | Un avión | Sale con sol y lluvia a la vez.
¿Qué puedes apuntar cada día en clase? | Si hace sol, llueve o hay nubes | El color del Sol de noche | Cuántas estrellas hay de día | Nada | Así vemos cómo cambia el tiempo.`);
const ANTES1 = banco(`
Hoy es lunes. ¿Qué día fue ayer? | Domingo | Martes | Sábado | Jueves | Ayer es el día de antes.
Hoy es lunes. ¿Qué día será mañana? | Martes | Domingo | Viernes | Sábado | Mañana es el día de después.
¿Qué palabra habla de lo que ya pasó? | Ayer | Mañana | Luego | Ayer ya se ha acabado.
¿Qué palabra habla de lo que aún no ha pasado? | Mañana | Ayer | Antes | Mañana no ha llegado.
¿Quién es mayor en una familia? | La abuela | El bebé | La nieta | El niño pequeño | Nació antes que los demás.
¿Qué hacías cuando eras bebé? | Gatear | Conducir | Leer el periódico | Ir a trabajar | Los bebés gatean antes de andar.
¿Qué usaban tus bisabuelos para alumbrarse sin luz eléctrica? | Una vela | Una tableta | Una linterna de móvil | La tele | Daba una luz pequeña.
¿Cuál de estos juguetes es de hace más tiempo? | La peonza de madera | La consola | El robot con pilas | El dron | Ya jugaban con ella hace siglos.
¿Cómo sabes cómo eras de bebé? | Miro fotos y pregunto | Miro el semáforo | Miro las nubes | No se puede saber | La familia guarda recuerdos.
¿Cuántos días tiene una semana? | 7 | 5 | 10 | 2 | De lunes a domingo.`);
const IGUALES1 = banco(`
¿Quién puede jugar a las cocinitas? | Todos | Solo las niñas | Solo los niños | Nadie | Los juguetes son para todos.
¿Quién puede jugar al fútbol? | Todos | Solo los niños | Solo los mayores | Solo los altos | A todos nos gusta jugar.
¿Somos todos iguales por fuera? | No, y está muy bien | Sí, todos iguales | Solo los gemelos somos raros | Cada uno tiene su pelo, su piel y su cara.
Una compañera lleva gafas nuevas. ¿Qué le dices? | Algo amable | Que son feas | Que no juegue | Nada, me río | Las palabras amables hacen sentir bien.
Un niño oye mal y lleva un aparato. ¿Qué haces? | Hablarle de cara | Gritarle de broma | Quitárselo | No hablarle | Así puede verte la boca.
Eva tiene dos mamás y Leo, una mamá y un papá. ¿Quién tiene familia? | Los dos | Solo Eva | Solo Leo | Ninguno | Hay muchas clases de familias.
¿Quién pone la mesa en casa? | Entre todos | Solo mamá | Solo la abuela | Solo las niñas | Ayudar es cosa de todos.
Te cuesta algo que a otro le sale bien. ¿Qué pasa? | Que cada uno aprende a su ritmo | Que soy malo | Que hay que dejarlo | Que hay que enfadarse | A otro le costará lo que a ti te sale bien.
En la fiesta de una compañera celebran otra cosa que en tu casa. ¿Qué haces? | Preguntarle cómo es | Reírme | Irme | Decirle que está mal | Conocer otras costumbres es divertido.`);
const OFICIO1 = banco(`
¿Quién apaga los fuegos? | La bombera | El cocinero | La peluquera | El cartero | También rescata a personas.
¿Quién cura a los animales? | La veterinaria | El fontanero | La maestra | El conductor | Es el médico de los animales.
¿Quién hace el pan? | El panadero | La pintora | El policía | La dentista | Muchas veces trabaja de noche.
¿Quién cultiva las verduras? | La agricultora | El piloto | La actriz | El cajero | Trabaja en la huerta y en el campo.
¿Quién arregla los grifos? | El fontanero | La jardinera | El pescador | La médica | También arregla tuberías.
¿Quién conduce el autobús? | La conductora | El camarero | La cantante | El carnicero | Lleva a mucha gente.
¿Quién te corta el pelo? | El peluquero | La mecánica | El pescadero | La arquitecta | Usa tijeras y peine.
¿Quién nos cuida los dientes? | La dentista | El jardinero | La albañil | El cartero | Hay que ir a verla cada año.
¿Quién pesca los peces que comemos? | Los pescadores | Los bomberos | Los maestros | Los carteros | Salen al mar en barco.
Un chico quiere ser enfermero. ¿Puede? | Sí, claro | No, es de chicas | Solo si es alto | Los trabajos son para quien se prepara.`);
const TRANS1 = banco(`
¿Qué va por el aire? | El avión | El tren | El barco | La bici | Vuela con sus alas.
¿Qué va por el mar? | El barco | El coche | El avión | El tren | Flota en el agua.
¿Qué va por las vías? | El tren | La moto | El barco | El avión | Sus ruedas van sobre raíles.
¿Qué lleva a mucha gente por la ciudad? | El autobús | La bici | El patinete | La moto | Así hay menos coches y menos humo.
¿Qué no echa humo? | La bici | El camión | El avión | El coche de gasolina | La mueves con los pies.
¿Dónde subes al avión? | En el aeropuerto | En el puerto | En la estación de tren | En el parque | Allí despegan y aterrizan.
El cole está cerca. ¿Cómo es mejor ir? | Andando con un adulto | En avión | En barco | En camión | Andar es sano y no ensucia el aire.
¿Quién lleva a una persona enferma deprisa al hospital? | La ambulancia | El camión de la basura | El tren | El tractor | Lleva luces y sirena.
¿Cómo vas en el autobús? | Sentado o bien agarrado | Corriendo | Saltando | Colgado de la puerta | Así no te caes si frena.`);
const RECI1 = banco(`
¿Dónde tiras un periódico viejo? | En el contenedor azul | En el amarillo | En el verde | En el suelo | El azul es para papel y cartón.
¿Dónde tiras una botella de plástico? | En el contenedor amarillo | En el azul | En el verde | En el río | El amarillo es para envases, latas y briks.
¿Dónde tiras un tarro de vidrio? | En el contenedor verde | En el azul | En el amarillo | En el parque | El verde es para el vidrio.
Te lavas los dientes. ¿Qué haces con el grifo? | Cerrarlo mientras me cepillo | Dejarlo abierto | Abrirlo más | Taparlo con la mano | El agua no se gasta por gastar.
Sales de tu cuarto. ¿Qué haces con la luz? | Apagarla | Dejarla | Encender otra | Taparla | Así gastamos menos.
Tienes una caja de cartón vacía. ¿Qué puedes hacer? | Un castillo para jugar | Tirarla al suelo | Quemarla | Mojarla | Usar algo otra vez es reutilizar.
¿Qué haces con un juguete que ya no usas? | Darlo a otro niño | Romperlo | Tirarlo a la calle | Enterrarlo | A otro le puede gustar.
¿Dónde está el agua que bebemos antes de llegar a casa? | En ríos y embalses | En el enchufe | En la nevera de la tienda | En las nubes de noche | Llega limpia por tuberías.`);
const PAIS1 = banco(`
¿Dónde hay arena y olas? | En la playa | En la montaña | En la ciudad | En el bosque | La playa está junto al mar.
¿Dónde hay muchos árboles juntos? | En el bosque | En la playa | En el aeropuerto | En la carretera | Allí viven muchos animales.
¿Qué es muy alto y a veces tiene nieve arriba? | Una montaña | Un río | Una playa | Una acera | Lo más alto es la cima.
¿Qué lleva agua y se mueve? | Un río | Una montaña | Un camino | Un desierto | Casi todos acaban en el mar.
¿Qué han hecho las personas? | Una casa | Una montaña | Un río | El mar | Las casas se construyen.
¿Qué NO han hecho las personas? | El mar | Un puente | Una carretera | Un colegio | El mar es de la naturaleza.
¿Dónde hay muchos edificios? | En la ciudad | En el mar | En el bosque | En el desierto | Allí vive mucha gente.
¿Qué te llevas a la montaña? | Botas y agua | Flotador | Chanclas | Un sofá | Para andar bien y no tener sed.
¿Qué crece en el campo? | El trigo | Un semáforo | Un ascensor | Una farola | En el campo se cultiva la comida.`);
const FIESTA1 = banco(`
¿Qué fiesta es el 25 de diciembre? | Navidad | Carnaval | El Día del Libro | El verano | Muchas familias se juntan ese día.
¿Cuándo nos disfrazamos muchos niños en febrero o marzo? | En Carnaval | En Navidad | En Semana Santa | El primer día de cole | Hay desfiles y música.
En el Bando de la Huerta de Murcia, ¿de qué se viste la gente? | De huertanos | De astronautas | De piratas | De robots | Es la ropa antigua de la huerta.
¿Qué día se regalan libros y rosas en muchos sitios? | El Día del Libro | En Nochevieja | En Carnaval | En Halloween | Es el 23 de abril.
¿Qué celebras el día que cumples años? | Mi cumpleaños | La Navidad | El Carnaval | La primavera | Cumples un año más.
¿Celebra todo el mundo las mismas fiestas? | No, hay muchas distintas | Sí, todas iguales | Nadie celebra nada | Cada familia y cada país tiene las suyas.
¿Qué se come mucho en Murcia en las fiestas de primavera? | Paparajotes | Nieve | Piedras | Turrón de hielo | Se fríe una hoja de limonero con masa. La hoja no se come.`);
const MURCIA1 = banco(`
¿Cómo se llama nuestra Región? | Región de Murcia | Madrid | Galicia | Canarias | Aquí están Murcia, Cartagena, Lorca y muchos pueblos.
¿En qué país está Murcia? | En España | En Francia | En Italia | En Japón | España tiene muchas regiones.
¿Qué mar tenemos cerca? | El Mediterráneo | El mar Rojo | El mar Negro | El Cantábrico | Baña las playas de la Región.
¿Qué río pasa por la ciudad de Murcia? | El Segura | El Ebro | El Tajo | El Duero | Con su agua se riega la huerta.
¿Qué fruta es muy típica de la huerta? | El limón | El coco | La piña | El kiwi de hielo | Hay muchos limoneros.
¿Qué es más grande? | La Región | Mi pueblo | Mi calle | Mi casa | La Región tiene muchos pueblos.
¿Qué es más pequeño? | Mi casa | Mi calle | Mi pueblo | Mi país | La casa está en la calle, y la calle, en el pueblo.
¿Quién organiza las cosas de tu pueblo? | El ayuntamiento | La panadería | El cine | La piscina | Se ocupa de los parques y las calles.`);
export const SOCIALES1 = [['en el cole', ESCUELA1, 'escuela1', MIN], ['ayer, hoy y mañana', ANTES1, 'antes1', MIN], ['el día, la noche y el cielo', CIELO1, 'cielo1', MIN], ['distintos y con los mismos derechos', IGUALES1, 'iguales1', MIN]];
export const SOCIALES2 = [['los oficios', OFICIO1, 'oficios1', MIN], ['los transportes', TRANS1, 'transportes1', MIN], ['reciclar y no gastar', RECI1, 'reciclar1', MIN], ['playa, montaña y ciudad', PAIS1, 'paisajes1', MIN], ['las fiestas', FIESTA1, 'fiestas1', DES], ['mi Región', MURCIA1, 'murcia1', EXT]];
