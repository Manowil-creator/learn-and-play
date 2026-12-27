// Más preguntas de Lengua, 6.º (v4.22), para que cada tema tenga al menos 40. El formato está explicado en lengua-mas1.js y lengua-mas2.js
import { oye } from './lengua-mas1.js';
export const MAS5 = {
  modos: `
> Indicativo; Subjuntivo; Imperativo | El indicativo cuenta hechos. El subjuntivo expresa deseos, dudas o condiciones. El imperativo da órdenes. | En «%1», ¿en qué modo está «%2»?
los trenes salen a su hora@salen | Indicativo
¡abrid la ventana!@abrid | Imperativo
quizá llueva mañana@llueva | Subjuntivo
dudo que lo sepa@sepa | Subjuntivo
siéntate aquí@siéntate | Imperativo
ayer nevó en Moratalla@nevó | Indicativo
si tuviera alas@tuviera | Subjuntivo
mañana volveremos@volveremos | Indicativo
ojalá encuentres tu gorra@encuentres | Subjuntivo
haz la cama@haz | Imperativo
te pido que esperes@esperes | Subjuntivo
los búhos cazan de noche@cazan | Indicativo
poned la mesa@poned | Imperativo
aunque nieve, saldremos@nieve | Subjuntivo
vivíamos en Yecla@vivíamos | Indicativo
di la verdad@di | Imperativo
me gustaría que vinieras@vinieras | Subjuntivo
habían cerrado la tienda@habían cerrado | Indicativo
> x | Para saber el modo, piensa qué quiere hacer quien habla: contar, desear o mandar.
¿Qué modo usas para contar algo que ha pasado de verdad? | Indicativo | Subjuntivo | Imperativo
¿Qué modo usas para dar instrucciones de un juego? | Imperativo | Subjuntivo | Indicativo
¿Qué modo sigue casi siempre a «ojalá»? | Subjuntivo | Indicativo | Imperativo
¿Cuál es el imperativo de «salir» para «tú»? | Sal | Sale tú | Salgas | Saliendo
¿Cuál es el imperativo de «ir» para «vosotros»? | Id | Ir | Vais | Vayáis
¿Cuál es el imperativo de «poner» para «tú»? | Pon | Pone tú | Pongas | Ponido
¿Cuál es el subjuntivo de «yo tengo»? | Yo tenga | Yo tendré | Yo tenía | Yo tuve
¿Cuál es el subjuntivo de «ella puede»? | Ella pueda | Ella podrá | Ella podía | Ella pudo
¿En qué modo NO existe la forma «yo»? | En el imperativo | En el subjuntivo | En el indicativo
Convierte en negativa la orden «come». | No comas | No come | No comer | No comes tú`,
  oracion: `
> Quién lo hace; Qué cosa; A quién; Dónde; Cuándo; Cómo; Con qué | Cada parte de la oración contesta a una pregunta. | En «%1», ¿qué dice «%2»?
Eva plantó un olivo@un olivo | Qué cosa
Leo escribió a sus tíos@a sus tíos | A quién
Dormimos en una tienda@en una tienda | Dónde
El lunes empiezan las clases@El lunes | Cuándo
Cortó la cuerda con unas tijeras@con unas tijeras | Con qué
Nora habla despacio@despacio | Cómo
El cartero trajo un paquete@El cartero | Quién lo hace
Regalé flores a mi madre@a mi madre | A quién
Vimos un zorro@un zorro | Qué cosa
Los vecinos cantan muy bien@muy bien | Cómo
> porque; aunque; para que; cuando; si; donde | Cada palabra une dos oraciones con un sentido distinto. | Completa: «%1»
Te lo explico ______ lo entiendas. | para que
Me quedé dormido ______ estaba agotado. | porque
Iremos a la nieve ______ tenga frío. | aunque | porque | si | donde
Este es el parque ______ aprendí a patinar. | donde
______ acabes, avísame. | cuando | porque | si
Dime ______ vienes o no. | si
> x | Una oración simple tiene un verbo conjugado; una compuesta, dos o más.
¿Cuál de estas es una oración compuesta? | Vino y se fue. | Vino tarde. | El tren rápido de Madrid. | Mi tía vive sola.
¿Cuál de estas es una oración compuesta? | Dice que no puede. | No puede hoy. | Nunca puede los lunes. | ¡Qué pena!
¿Cuál de estas es una oración simple? | Mis abuelos bailan los sábados. | Bailan y cantan. | Sé que bailan. | Si bailan, voy.
Junta las dos ideas: «Vi una película. La película me gustó.» | Vi una película que me gustó. | Vi una película porque me gustó. | Vi una película, pero película. | Me gustó vi una película.
Junta las dos ideas: «Hace frío. Llevo abrigo.» | Llevo abrigo porque hace frío. | Hace frío porque llevo abrigo. | Llevo abrigo, pero hace abrigo. | Hace frío para llevar abrigo.
Junta las dos ideas: «Estaba cansada. Siguió andando.» | Aunque estaba cansada, siguió andando. | Como estaba cansada, siguió andando. | Siguió andando para estar cansada. | Estaba cansada porque siguió.
«He visto a tus primas» = «______ he visto». | Las | Les | Los | Le
«Di el libro a Omar» = «______ di el libro». | Le | Lo | La | Los
«Compré los billetes» = «______ compré». | Los | Les | Le | La
«Conté la verdad a mis padres» = «______ conté la verdad». | Les | Los | Las | Lo
¿Cuál es la palabra más importante de «aquel larguísimo viaje en tren»? | viaje | tren | larguísimo | aquel
¿Cuál es la palabra más importante de «bastante lejos de aquí»? | lejos | bastante | aquí | de
En «Se vende piso», ¿qué se vende? | Piso | Se | Nada | Alguien
¿Qué le falta a «La hermana de mi amigo Hugo» para ser una oración? | Un verbo | Un nombre | Un adjetivo | Una coma
«El perro mordió el hueso.» ¿Qué cambia si digo «El hueso fue mordido por el perro»? | Solo la forma de decirlo | Quién muerde | El tiempo | Todo`,
  conectores: `
> sin embargo; por lo tanto; además; es decir; por ejemplo; en cambio; mientras; ya que | Lee las dos ideas y piensa si suman, chocan, explican o una causa la otra. | Completa: «%1»
Tiene ocho patas; ______, no es un insecto. | por lo tanto | sin embargo | por ejemplo | en cambio
Salió muy temprano; ______, perdió el tren. | sin embargo
Es un animal nocturno, ______, sale de noche. | es decir | sin embargo | en cambio | por ejemplo
Hay metales líquidos; ______, el mercurio. | por ejemplo
Llevaré agua, ______ hará mucho calor. | ya que | en cambio | por ejemplo | sin embargo
Escuchaba la radio ______ fregaba los platos. | mientras | sin embargo | por lo tanto | es decir
> Suma una idea; Opone dos ideas; Da la causa; Da la consecuencia; Ordena; Explica; Resume | Los conectores son señales de tráfico: dicen por dónde sigue el texto. | ¿Qué hace el conector «%1»?
asimismo | Suma una idea
no obstante | Opone dos ideas
puesto que | Da la causa
por consiguiente | Da la consecuencia
en segundo lugar | Ordena
o sea | Explica
en definitiva | Resume
igualmente | Suma una idea
debido a que | Da la causa
> Narrativo; Descriptivo; Expositivo; Argumentativo; Instructivo; Publicitario | Fíjate en para qué se ha escrito. | «%1» ¿Qué tipo de texto es?
Enchufe el aparato y espere la luz verde. | Instructivo
¡Este verano, vuela por la mitad! | Publicitario
El corazón es un músculo que bombea sangre. | Expositivo
La anciana llamó tres veces y nadie abrió. | Narrativo
Las paredes, amarillas y altas, olían a humedad. | Descriptivo
En mi opinión, las tareas deberían ser más cortas, porque… | Argumentativo
> x | Los signos y los conectores trabajan juntos.
¿Qué signo suele ir detrás de «Sin embargo» al empezar una oración? | Una coma | Un punto | Dos puntos | Una raya
¿Cuál de estos textos está mejor unido? | Llovía, así que nos quedamos en casa leyendo. | Llovía. Casa. Leyendo. | Llovía aunque nos quedamos leyendo porque casa. | Llovía, por ejemplo, en casa.
¿Cuál de estos conectores NO sirve para empezar un texto? | Por último | Para empezar | En primer lugar | Ante todo
¿Cuál de estos conectores sirve para dar otra razón? | Es más | Sin embargo | En cambio | Por último
«Por una parte, es barato; ______, dura poco.» ¿Qué va bien? | por otra | por eso | por ejemplo | es decir
¿Qué conector puede sustituir a «así que»? | De modo que | A pesar de que | Porque | Mientras que`,
  tiempos6: `
> Simple; Compuesto | Compuesto: lleva el verbo «haber» delante de un participio. | «%1» ¿Es un tiempo simple o compuesto?
hemos llegado | Compuesto
llegaremos | Simple
habían dormido | Compuesto
durmieron | Simple
habrá salido | Compuesto
saldría | Simple
> escrito; roto; visto; hecho; abierto; dicho; puesto; vuelto; muerto; cubierto | Algunos participios son irregulares: no acaban en -ado ni en -ido. | ¿Cuál es el participio de «%1»?
escribir | escrito
romper | roto
ver | visto
hacer | hecho
abrir | abierto
decir | dicho
poner | puesto
volver | vuelto
> Un infinitivo; Un gerundio; Un participio; Una forma conjugada | Infinitivo: -ar, -er, -ir. Gerundio: -ando, -iendo. Participio: -ado, -ido. | ¿Qué es la forma «%1»?
saltando | Un gerundio
bebido | Un participio
construir | Un infinitivo
trajimos | Una forma conjugada
oyendo | Un gerundio
cantado | Un participio
> x | Los verbos irregulares se aprenden usándolos.
Completa con el pasado de «traer»: «Ayer Omar ______ pasteles.» | trajo | trayó | trajió | traió
Completa con el pasado de «caber»: «No ______ todos en el coche.» | cupimos | cabimos | cupamos | cabiemos
Pon «traducir» en pasado: «Eva ______ la carta.» | tradujo | tradució | tradujió | traduzó
Completa con el pasado de «querer»: «Leo no ______ venir.» | quiso | quisió | querió | quisó
Completa con el futuro de «salir»: «Mañana ______ el sol.» | saldrá | salirá | salará | salerá
Completa con el presente de «conducir»: «Yo ______ despacio.» | conduzco | conduco | conduzo | conducco
¿Cuál es el gerundio de «dormir»? | Durmiendo | Dormiendo | Dormido | Dormirando
¿Cuál es el gerundio de «ir»? | Yendo | Iendo | Ido | Indo
«Cuando sonó la alarma, ya se habían ido.» ¿Qué pasó primero? | Se fueron | Sonó la alarma | A la vez | No se sabe
«Este mes he leído tres libros.» ¿Por qué se dice «he leído» y no «leí»? | Porque el mes no ha terminado | Porque son tres | Porque es mentira | Porque pasará
¿Qué tiempo es «cantaba»? | Pretérito imperfecto | Futuro | Presente | Condicional
¿Qué tiempo es «cantaría»? | Condicional | Futuro | Presente | Pretérito perfecto`,
  subjuntivo6: `
> venga; viene; vendrá; vino; viniera | Detrás de deseos, dudas y órdenes va el subjuntivo; para lo seguro, el indicativo. | Completa: «%1»
Quiero que ______ tu prima. | venga | viene | vendrá | vino
Sé que mañana ______ tu prima. | vendrá | venga | viniera | vino ya
Me gustaría que ______ tu prima. | viniera | viene | vendrá | vino
Ayer ______ tu prima. | vino | venga | viniera | vendrá
> x | Fíjate en la primera parte de la frase: te pide un modo u otro.
«Es posible que ______ tormenta.» | haya | hay | habrá | había
«Te presto el libro para que lo ______.» | leas | lees | leerás | leíste
«No conozco a nadie que ______ ruso.» | hable | habla | hablará | habló
«Si yo ______ tú, pediría perdón.» | fuera | soy | seré | era que
«Me pidió que ______ la puerta.» | cerrara | cierro | cerraré | cerré
«Aunque me lo ______ mil veces, no lo creeré.» | digas | decir | diciendo | dirás
«Es mejor que ______ ahora.» | salgamos | salimos | saldremos | salíamos
«Espero que os ______ la cena.» | guste | gusta | gustará | gustó
«Ojalá ______ quedarme, pero no puedo.» | pudiera | puedo | podré | pude
«En cuanto ______ la película, nos vamos.» | acabe | acabará | acabó | acabar
«Si ______ antes, habrías visto a Marta.» | hubieras llegado | habrías llegado | has llegado | llegarás
«Busco un hotel que ______ piscina.» Aún no lo he encontrado. | tenga | tiene | tendrá | tuvo
> Una orden; Un deseo; Una duda; Algo imaginado; Un hecho | El modo del verbo nos dice si algo es real, se desea o se imagina. | «%1» ¿Qué expresa?
Ojalá apruebe Nico. | Un deseo
Puede que Nico apruebe. | Una duda
Estudia, Nico. | Una orden
Si Nico fuera un robot, no dormiría. | Algo imaginado
Nico aprobó en junio. | Un hecho
Que os divirtáis. | Un deseo
Guardad silencio. | Una orden
> x | Las órdenes con «no» se dicen con el subjuntivo; sin «no», con el imperativo.
¿Cómo se dice lo contrario de «entra»? | No entres | No entra | No entrar | No entras tú
¿Cómo se dice lo contrario de «no lo toquéis»? | Tocadlo | Tocarlo | Toquéislo | Lo tocáis
¿Cómo se dice lo contrario de «no te vayas»? | Vete | Vayas | Ir | Te vas tú
¿Qué frase de estas está bien dicha? | Marchaos ya. | Marcharos ya. | Marchados ya. | Marchársenos ya.
¿Qué frase de estas está bien dicha? | Si tuviera dinero, lo compraría. | Si tendría dinero, lo compraría. | Si tendré dinero, lo compraría. | Si tener dinero, lo compraría.
¿Qué frase de estas está bien dicha? | Quizá vayamos en barco. | Quizá ir en barco. | Quizá que vamos barco. | Quizá vayemos en barco.
¿Qué frase de estas está bien dicha? | Dile que venga. | Dile que venir. | Dile venga que. | Dile a venir.
¿Cuáles son las dos formas correctas en «Si lo ______, te lo diría»? | Supiera y supiese | Sabría y sabrá | Sepa y sabré | Supe y sabría`,
  clases6: `
> Nombre; Adjetivo; Verbo; Adverbio; Determinante; Pronombre; Preposición; Conjunción | La misma palabra puede cambiar de clase: mira qué hace en la frase. | En «%1», ¿qué clase de palabra es «%2»?
Vino con su prima@con | Preposición
Estas uvas son dulces@Estas | Determinante
No me gusta esta, prefiero aquella@aquella | Pronombre
Me lo dijo Nora@lo | Pronombre
Duerme poco@poco | Adverbio
Tengo poco tiempo@poco | Determinante
El azul me relaja@azul | Nombre
Un coche azul@azul | Adjetivo
Ni come ni bebe@Ni | Conjunción
Salió hacia el puerto@hacia | Preposición
El comer despacio es sano@comer | Nombre
Habla bajo@bajo | Adverbio
Mi hermano es bajo@bajo | Adjetivo
La esperanza nunca se pierde@esperanza | Nombre
Nadie contestó@Nadie | Pronombre
> Positivo; Comparativo; Superlativo | Positivo: alto. Comparativo: más alto que. Superlativo: altísimo, muy alto, el más alto. | ¿En qué grado está el adjetivo de «%1»?
una torre altísima | Superlativo
una torre más alta que otra | Comparativo
una torre alta | Positivo
un perro tan listo como tú | Comparativo
un libro muy caro | Superlativo
el peor día del año | Superlativo
> x | Los determinantes acompañan al nombre; los pronombres ocupan su sitio.
En «Aquellos no son míos», ¿qué son «aquellos» y «míos»? | Pronombres | Determinantes | Adverbios | Verbos
En «Dos leones y tres tigres», ¿qué son «dos» y «tres»? | Determinantes numerales | Pronombres | Adjetivos calificativos | Nombres
¿Qué palabra de estas es un nombre abstracto? | Justicia | Juez | Balanza | Tribunal
¿Qué palabra de estas es invariable: no cambia de género ni de número? | Desde | Rojo | Aquel | Niño
¿Qué adverbio puede sustituir a «con cuidado»? | Cuidadosamente | Cuidadoso | Cuidado | Descuido
¿Qué adjetivo sale de «invierno»? | Invernal | Invernar | Invernadero | Inviernamente
¿Cuál es el superlativo culto de «pobre»? | Paupérrimo | Pobrecito | Pobreza | Más pobre que
¿Cuántas preposiciones hay en «Voy a Lugo en tren con Eva»? | Tres | Una | Dos | Cuatro`,
  modalidad6: `
> Informar; Preguntar; Ordenar o pedir; Expresar un deseo; Mostrar una duda; Mostrar emoción | Fíjate en los signos, en el verbo y en palabras como «ojalá» o «quizá». | «%1» ¿Para qué se dice?
Que cumplas muchos más. | Expresar un deseo
Seguramente estén en casa. | Mostrar una duda
¡Vaya golazo! | Mostrar emoción
Pasen por la caja dos. | Ordenar o pedir
El museo cierra los lunes. | Informar
¿Cuánto falta? | Preguntar
No sé si llegaremos a tiempo. | Mostrar una duda
Bajad la voz, por favor. | Ordenar o pedir
¡Cuánto te he echado de menos! | Mostrar emoción
> Con ironía; En serio | Hay ironía cuando se dice lo contrario de lo que se piensa para que se note. | %1 ¿Cómo lo dice?
Está diluviando. «Un día perfecto para la playa», dice Eva. | Con ironía
Tras tres horas de atasco: «Qué viaje tan rápido», dice papá. | Con ironía
Omar prueba el pan: «Está recién hecho», dice. | En serio
Se cae la estantería. «Qué bien la montaste», dice mamá. | Con ironía
La médica mira la pierna: «Está curada», dice. | En serio
> Dos; Tres; Uno; Cuatro | Cuenta los verbos conjugados: hay tantas oraciones como verbos. | ¿Cuántos verbos conjugados hay en «%1»?
Dijo que vendría | Dos
El faro de la isla no funciona | Uno
Si quieres, te enseño cómo se juega | Tres
Abrí la caja y encontré una llave | Dos
Mis tíos de Soria viajan mucho en invierno | Uno
> x | Una pregunta indirecta no lleva signos, pero sí tildes.
¿Cuál de estas es una pregunta indirecta? | Quiero saber dónde vives. | ¿Dónde vives? | Vives donde quieres. | ¡Dónde vives!
¿Cuál de estas es una pregunta indirecta? | Me preguntó qué hora era. | ¿Qué hora es? | Es la hora. | ¡Qué hora es!
Convierte en pregunta indirecta: «¿Quién ha venido?» | No sé quién ha venido. | No sé quien ha venido. | ¿No sé quién ha venido? | No sé que ha venido.
Pasa a lo que contó otra persona: Leo dijo: «Tengo sed». | Leo dijo que tenía sed. | Leo dijo que tengo sed. | Leo dijo tenía sed. | Leo dijo que tendrás sed.
Pasa a lo que contó otra persona: Eva dijo: «Iré mañana». | Eva dijo que iría al día siguiente. | Eva dijo que iré mañana. | Eva dijo ir mañana. | Eva dijo que fue ayer.
Pasa a palabras exactas: Omar preguntó si llovía. | Omar preguntó: «¿Llueve?». | Omar preguntó: «Si llovía». | Omar: «preguntó llueve». | Omar preguntó que llueve.
¿Cuál de estas peticiones es más suave? | ¿Sería posible cambiar la cita? | Cambie la cita. | Que me cambie la cita. | La cita, cámbiela.
Convierte en negativa: «Siempre hay alguien en casa.» | Nunca hay nadie en casa. | Nunca hay alguien nadie en casa. | Siempre no hay casa. | No siempre nunca hay alguien.
«Sí, claro, y yo soy el rey de Francia.» ¿Qué quiere decir? | Que no se lo cree | Que es francés | Que es rey | Que está de acuerdo
«Podrías haber avisado.» ¿Qué expresa? | Un reproche | Una noticia | Un saludo | Una duda científica`,
  tildes6: `
> cuál; cual; cuánto; cuanto; adónde; adonde; cómo; como; quién; quien; qué; que | En preguntas y exclamaciones, también en las indirectas, estas palabras llevan tilde. | Completa: «%1»
Dime ______ de los dos prefieres. | cuál | cual
No sabes ______ me alegro. | cuánto | cuanto
¿______ vais tan deprisa? | adónde | adonde
Hazlo ______ te enseñé. | como | cómo
Fue mi tía ______ me lo contó. | quien | quién
No entiendo ______ dices. | qué | que
Lee todo ______ puedas. | cuanto | cuánto
Averigua ______ lo hizo. | quién | quien
> tú; tu; él; el; mí; mi; sé; se; sí; si; más; mas; dé; de; té; te | La tilde diacrítica distingue palabras de una sílaba que se escriben igual. | Completa: «%1»
No creo que me ______ la razón. | dé | de
Yo ______ quién eres. | sé | se
Lo hizo todo por ______ mismo, sin ayuda. | sí | si
______ hermano y tú os parecéis. | tu | tú
Compró hojas de ______ verde. | té | te
¿Lo has hecho ______ solo? | tú | tu
> Lleva tilde; No lleva tilde | Aplica las reglas: agudas, llanas, esdrújulas, hiatos con í o ú. | La palabra es «%1», escrita aquí sin tilde. ¿La lleva?
rapidamente | Lleva tilde
heroe | Lleva tilde
fue | No lleva tilde
caida | Lleva tilde
lentamente | No lleva tilde
jesuita | No lleva tilde
> x | Al pasar a plural o al juntar palabras puede cambiar la tilde.
¿Qué par de estos está bien escrito? | examen, exámenes | exámen, examenes | examen, examenes | exámen, exámenes
¿Qué par de estos está bien escrito? | régimen, regímenes | regimen, régimenes | régimen, régimenes | régimen, regimenes
¿Qué par de estos está bien escrito? | camión, camiones | camion, camiónes | camión, camiónes | camion, camiones
¿Qué palabra de estas está bien escrita? | decimoséptimo | décimoséptimo | decimoseptimo | decímoseptimo
¿Qué palabra de estas está bien escrita? | dáselo | daselo | dasélo | dá-selo
¿Qué palabra de estas está bien escrita? | construido | construído | cónstruido | construidó
¿Qué palabra de estas está bien escrita? | guion | guión | guíon | gión
¿Cómo se escribe hoy el pasado de «reír» en «Ayer Leo se ______ mucho»? | rio, sin tilde | rió, con tilde | río, con tilde en la i | rrio`,
  parejas6: `
> a ver; haber; hay; ahí; ay; haya; halla; allá; ha; a | Prueba a cambiarla: «a ver» es mirar; «haber», existir; «halla», encuentra. | Completa: «%1»
Vamos ______ si cabe. | a ver | haber
Tiene que ______ una solución. | haber | a ver
Seguro que ______ otra salida. | hay | ahí | ay
Deja el abrigo ______ mismo. | ahí | hay | ay
Dudo que ______ sitio para todos. | haya | halla | allá
Quien busca, ______. | halla | haya | allá
Marta ______ salido a correr. | ha | a
Volveremos ______ las seis. | a | ha
> si no; sino | Si no: pone una condición. Sino: corrige lo anterior. | Completa: «%1»
No es verde, ______ azul. | sino | si no
______ corres, no llegas. | si no | sino
No quiero que grites, ______ que hables. | sino | si no
Coge el paraguas; ______, te mojarás. | si no | sino
> x | Suenan igual, pero significan cosas distintas.
«Echo de menos» y «hecho de barro»: ¿cuál viene de «hacer»? | Hecho de barro | Echo de menos | Las dos | Ninguna
«Abría la puerta» y «habría que verlo»: ¿cuál es del verbo «abrir»? | Abría la puerta | Habría que verlo | Las dos | Ninguna
«______ que tener paciencia.» | Habría | Abría | Habria | Habrá sido
«El ______ de vino es de roble.» Es una cuba. | barril | varil | bárril | baril
«El conductor cambió la ______ del coche.» Es para llevar maletas. | baca | vaca | baka | vaka
«El general tenía mucho ______.» Era valiente. | valor | balor | vapor | valór
«La ______ cayó en el jardín y dejó un hoyo.» Es de cañón. | bala | vala | balla | valla
«Ayer ______ mucho viento.» | hizo | izo | hiso | hízo
«El marinero ______ la bandera en el mástil.» La subió. | izó | hizo | hízo | isó
«Estoy ______ para oír la noticia: soy muy curioso.» | ansioso | hansioso | ancioso | anciozo
«Se cayó al ______ y salió empapada.» Es un agujero con agua. | pozo | poso | pózo | pozzo
«Los ______ del café quedaron en la taza.» Es lo que queda en el fondo. | posos | pozos | pósos | possos
«Mi vecina va a ______ a su perro al veterinario.» | llevar | yevar | llebar | yebar`,
  ortografia6: `
> b; v | Recuerda: -aba, -bilidad y los verbos en -bir, con b; -ívoro, -ivo y tras «n», con v. | ¿Qué falta en «%1»? (%2)
carní__oro@come carne | v
ama__ilidad@de amable | b
in__estigar@buscar respuestas | v
a__sorber@chupar como una esponja | b
negati__o@lo contrario de positivo | v
gravita__a@flotaba en el espacio | b
> g; j; gu | Con e o i: -logía, geo- y los verbos en -ger y -gir, con g; -jería y -aje, con j. | ¿Qué falta en «%1»? (%2)
biolo__ía@estudia los seres vivos | g
cerra__ería@allí hacen llaves | j
sumer__ir@meter bajo el agua | g
aprendiza__e@lo que se aprende | j
diri__ir@llevar el mando de algo | g
brú__ula@señala el norte | j
> x; s | Ex- significa «que fue» o «fuera»; es- va en palabras como esfuerzo, espontáneo. | ¿Qué falta en «%1»? (%2)
e__céntrico@raro, original | x
e__pontáneo@que sale sin pensarlo | s
e__cavadora@máquina que hace hoyos | x
e__trategia@un plan para ganar | s
e__hausto@muy cansado | x
> x | Las palabras cultas se aprenden mejor si conoces su familia.
¿Qué palabra de estas está bien escrita? | exhibición | exibición | exhivición | eshibición
¿Qué palabra de estas está bien escrita? | hipótesis | ipótesis | hipótecis | hipotésis
¿Qué palabra de estas está bien escrita? | conciencia | consciencía | conciensia | conzienzia
¿Qué palabra de estas está bien escrita? | inhumano | inumano | hinumano | inhúmano
¿Qué palabra de estas está bien escrita? | hallazgo | hayazgo | allazgo | hallasgo
¿Qué palabra de estas está bien escrita? | prohibir | proibir | prohivir | porhibir
¿Qué palabra de estas está bien escrita? | reacción | reación | reaxión | reacsión
¿Qué palabra de estas está bien escrita? | herbívoro | hervíboro | erbívoro | hervívoro
¿Qué palabra de estas está bien escrita? | transbordador | transvordador | trasnbordador | tranzbordador`,
  puntuacion6: `
> La coma; El punto y coma; Los dos puntos; El punto; La raya; Las comillas; Los paréntesis; Los puntos suspensivos | Cada signo dice al lector qué hacer con la voz y con las ideas. | ¿Qué signo usas para esto: %1?
separar oraciones largas que ya llevan comas | El punto y coma
dar paso a lo que alguien dice con palabras exactas | Los dos puntos
marcar el título de un poema dentro de una frase | Las comillas
añadir las fechas de nacimiento y muerte de un pintor | Los paréntesis
dejar una amenaza en el aire | Los puntos suspensivos
separar el nombre de la persona a la que llamas | La coma
cambiar de personaje en un diálogo | La raya
cerrar una oración con sentido completo | El punto
> Bien; Mal | Busca comas entre sujeto y verbo, signos sin abrir y mayúsculas olvidadas. | «%1» ¿Está bien o mal puntuada?
Mi abuela, que es sastra, me hizo un traje. | Bien
Los alumnos de sexto, hicieron una obra. | Mal
Si llueve, no iremos. | Bien
Qué susto me has dado! | Mal
Eva, abre la puerta. | Bien
Compré: pan y queso. | Mal
No obstante, volvió a intentarlo. | Bien
> x | Una coma puede cambiar quién hace algo o cuántos lo hacen.
«Los niños, cansados, se durmieron.» ¿Cuántos se durmieron? | Todos | Solo los cansados | Ninguno | Uno
«Los niños cansados se durmieron.» ¿Quiénes se durmieron? | Solo los que estaban cansados | Todos los niños | Nadie | Los que no estaban cansados
«Pedro, mi primo y yo fuimos.» y «Pedro, mi primo, y yo fuimos.» En la segunda, ¿quién es Pedro? | Mi primo | Otra persona | Mi hermano | Yo
«Ven a comer, papá.» ¿A quién se habla? | A papá | A nadie | A la comida | A un hermano
¿Dónde falta la coma en «Como no venías empezamos sin ti»? | Detrás de «venías» | Detrás de «Como» | Detrás de «empezamos» | En ningún sitio
¿Dónde falta la coma en «En aquel pueblo sin embargo nadie lo sabía»? | Antes y después de «sin embargo» | Solo al final | Detrás de «nadie» | En ningún sitio
¿Dónde van los dos puntos en «Me dio un consejo no corras»? | Detrás de «consejo» | Detrás de «dio» | Detrás de «no» | Al principio
¿Qué texto de estos está bien puntuado? | —Ven —dijo Leo—. Tengo algo que enseñarte. | —Ven, dijo Leo tengo algo que enseñarte. | Ven —dijo Leo— tengo algo que enseñarte— | —Ven— dijo Leo. Tengo —algo que enseñarte.
¿Qué texto de estos está bien puntuado? | Hay tres opciones: ir, volver o quedarse. | Hay: tres opciones ir, volver o quedarse. | Hay tres opciones, ir: volver o quedarse. | Hay tres; opciones ir volver, o quedarse.
¿Qué texto de estos está bien puntuado? | Leo toca el piano; Eva, el violín. | Leo; toca el piano Eva el violín. | Leo toca, el piano Eva; el violín. | Leo, toca el piano; Eva el, violín.
¿Va mayúscula después de los puntos suspensivos? | Solo si empieza otra oración | Siempre | Nunca | Solo en los nombres de ríos
¿Cuántos son los puntos suspensivos? | Tres, ni más ni menos | Los que quieras | Dos | Cinco
¿Se puede poner coma detrás de «etc.»? | Sí, si la frase sigue | No, nunca | Solo en las cartas | Solo en mayúsculas
¿Qué signos encierran esta aclaración: «La Unión (Murcia) fue una ciudad minera»? | Los paréntesis | Las comillas | Las rayas | Los corchetes`,
  lexico6: `
> Lo contrario; Antes; Debajo; Entre varios; Demasiado o muy; La mitad; Por sí mismo; Lejos | Los prefijos cambian el significado: in-, ante-, sub-, inter-, hiper-, semi-, auto-, tele-. | ¿Qué añade el prefijo de «%1»?
incapaz | Lo contrario
antesala | Antes
subtítulo | Debajo
intercultural | Entre varios
hipersensible | Demasiado o muy
semicírculo | La mitad
autorretrato | Por sí mismo
teletrabajo | Lejos
> Sinónimas; Antónimas; Polisémica; Homófonas | Sinónimas: casi iguales. Antónimas: contrarias. Homófonas: suenan igual. Polisémica: varios significados. | %1: ¿qué son o qué es?
«Pico», de ave o de montaña | Polisémica
«Vello» y «bello» | Homófonas
«Generoso» y «tacaño» | Antónimas
«Finalizar» y «terminar» | Sinónimas
«Órgano», del cuerpo o de música | Polisémica
«Casar» y «cazar», para quien sesea | Homófonas
> x | Una palabra precisa vale por tres imprecisas.
¿Qué palabra de estas es más precisa para «decir en voz muy baja»? | Susurrar | Hablar | Gritar | Cantar
¿Qué palabra de estas es más precisa para «hacer un dibujo»? | Trazar | Poner | Dar | Tener
¿Qué palabra de estas es más precisa para «tener miedo a las alturas»? | Vértigo | Sueño | Hambre | Alergia
¿Qué palabra de estas es más precisa para «una cosa que se rompe con facilidad»? | Frágil | Fea | Dura | Rara
¿Qué palabra de estas es más precisa para «ver algo con mucha atención»? | Observar | Ver | Ojear | Cegar
¿Qué palabra engloba a «sillón», «cama» y «armario»? | Mueble | Madera | Salón | Asiento
¿Qué palabra engloba a «Marte», «Venus» y «Saturno»? | Planeta | Estrella | Satélite | Cometa
¿Qué quiere decir la sigla «OMS»? | Organización Mundial de la Salud | Oficina de Museos y Salas | Orden del Mar del Sur | Otra Más Sencilla
¿Qué quiere decir la sigla «ONG»? | Organización no gubernamental | Oficina nueva general | Orden nacional de gimnasia | Otra nueva generación
«Láser» y «radar» nacieron como siglas y hoy son palabras normales. ¿Cómo se llaman? | Acrónimos | Diminutivos | Gentilicios | Refranes
Si «fobia» es miedo, ¿qué es la «claustrofobia»? | Miedo a los lugares cerrados | Miedo al agua | Amor a los claustros | Una alergia
Si «cracia» es gobierno y «demos» es pueblo, ¿qué es la «democracia»? | El gobierno del pueblo | El gobierno de uno | Un pueblo sin leyes | Una fiesta
Si «-fago» es que come, ¿qué es un «antropófago»? | Quien come carne humana | Quien estudia plantas | Quien no come | Un tipo de pan
¿Qué extranjerismo de estos quiere decir «correo basura»? | Spam | Link | Chat | Web`,
  cohesion6: `
> A una persona; A un lugar; A una idea o a un hecho; A una cosa | Las palabras como «ella», «allí», «eso» o «lo» recogen algo que ya se ha dicho. | «%1» ¿A qué se refiere «%2»?
Visitamos Cuenca. Allí comimos.@allí | A un lugar
Marta no vino. Ella siempre avisa.@ella | A una persona
Se fue sin pagar. Eso me sorprendió.@eso | A una idea o a un hecho
Encontré un anillo y lo guardé.@lo | A una cosa
Suspendieron la función. El hecho enfadó a todos.@el hecho | A una idea o a un hecho
> Repetición; Tiempos mezclados; Falta el conector; Se sale del tema; Registro equivocado | Al revisar un texto se buscan estos fallos uno a uno. | «%1» ¿Qué fallo tiene?
El niño vio al perro y el niño llamó al perro. | Repetición
Entró, saluda y se sentará. | Tiempos mezclados
Estimado director: ¿qué pasa, tronco? | Registro equivocado
Las abejas hacen miel. Ayer perdí un guante. Viven en colmenas. | Se sale del tema
El coche es viejo y el coche es rojo y el coche es de Eva. | Repetición
Mañana llegué tarde y perderé el tren. | Tiempos mezclados
> x | En un buen texto cada oración ayuda a la siguiente.
«Los pingüinos no vuelan. ______ nadan muy bien.» ¿Qué conector une mejor las dos ideas? | En cambio, | Por ejemplo, | Por último, | Es decir,
¿Qué palabra evita repetir «Cervantes» en un trabajo sobre él? | El escritor | El libro | Don Quijote | La Mancha
¿Qué palabra evita repetir «los gorriones»? | Estas aves | Estos peces | Los nidos | Aquel
¿Cuál de estas oraciones presenta mejor el tema de un texto sobre el corcho? | El corcho es un material ligero que se saca de un árbol. | Por eso flota. | Además, se recicla. | Como he dicho antes…
¿Cuál de estas oraciones cierra mejor un texto sobre el corcho? | En definitiva, es un material útil y respetuoso con el bosque. | El corcho es… | Primero se corta. | Por ejemplo, un tapón.
Pasas de hablar del nido a hablar de la comida del águila. ¿Qué haces? | Empiezo otro párrafo | Pongo una coma | Cambio de cuaderno | Nada
Un trabajo dice «como veremos más abajo». ¿Qué anuncia? | Algo que se explicará después | Algo ya explicado | Un dibujo del suelo | El final
Un trabajo dice «los dos primeros». ¿Dónde buscas cuáles son? | En lo que se ha dicho antes | En el diccionario | En la portada | En otro libro
¿Qué se revisa primero en un texto? | Que las ideas estén claras y en orden | Las tildes | La letra | El margen
«Es un deporte barato, sano y que se practica en equipo.» ¿Cómo queda más igualado? | Es un deporte barato, sano y colectivo. | Es un deporte barato y que sano. | Es barato que es sano. | Es un equipo barato.
«Me gusta nadar, el fútbol y que leo.» ¿Cómo queda mejor? | Me gusta nadar, jugar al fútbol y leer. | Me gusta nado, fútbol y leo. | Me gusta que nado y fútbol leer. | Nadar, me gusta el leo.
¿Qué tono pide un texto para la revista del colegio? | Cercano pero cuidado | Lleno de insultos | Como una ley | Con abreviaturas de chat
¿Qué es la coherencia de un texto? | Que todo tenga sentido y trate del tema | Que sea largo | Que rime | Que tenga fotos
¿Qué es la cohesión de un texto? | Que las oraciones estén bien unidas | Que esté pegado con cola | Que sea corto | Que sea verdad
Lees tu texto en voz alta y te ahogas. ¿Qué pasa? | Que las oraciones son demasiado largas | Que falta el título | Que sobran puntos | Que es un poema
¿Qué cambio mejora «hacer una cosa para la cosa de los árboles»? | Organizar una campaña para plantar árboles | Hacer cosas y cosas | Hacer la cosa de la cosa | Una cosa de árboles
¿Qué adjetivos dicen más que «bonito» para una playa? | Tranquila y de arena blanca | Bonita y bonita | Buena y chula | Normal y así
Quieres quitar palabras vacías de «Bueno, pues nada, que eso, que me gusta». ¿Qué queda? | Me gusta | Bueno, pues | Nada, que eso | Pues nada`,
  correcto6: `
> x | Hay frases que se oyen mucho, pero no se dicen así.
¿Cuál de estas frases está bien dicha? | Hubo tres heridos leves. | Hubieron tres heridos leves. | Habieron tres heridos leves. | Han habido tres heridos leves.
¿Cuál de estas frases está bien dicha? | Delante de mí hay dos personas. | Delante mío hay dos personas. | Delante mía hay dos personas. | Delante yo hay dos personas.
¿Cuál de estas frases está bien dicha? | Creo que tienes razón. | Creo de que tienes razón. | Creo en que tienes razón. | Creo a que tienes razón.
¿Cuál de estas frases está bien dicha? | Me alegro de que hayas venido. | Me alegro a que hayas venido. | Me alegro en que vienes.
¿Cuál de estas frases está bien dicha? | Hace mucho calor aquí. | Hace mucha calor aquí. | Hacen mucho calor aquí. | Hacen muchos calores aquí.
¿Cuál de estas frases está bien dicha? | Se lo dije a ellos. | Se lo dije ellos. | Les lo dije a ellos. | Le lo dije a ellos.
¿Cuál de estas frases está bien dicha? | Esta agua está fría. | Este agua está fría. | Este agua está frío. | Esta agua está frío.
¿Cuál de estas frases está bien dicha? | Tengo mucha hambre. | Tengo mucho hambre. | Tengo muchos hambres. | Tengo el mucha hambre.
¿Cuál de estas frases está bien dicha? | ¿Dijiste algo? | ¿Dijistes algo? | ¿Decistes algo? | ¿Dijites algo?
¿Cuál de estas frases está bien dicha? | Me lo ha dado Eva. | Lo me ha dado Eva. | Me ha lo dado Eva. | Ha me lo dado Eva.
¿Cuál de estas frases está bien dicha? | Es el chico cuyo padre conoces. | Es el chico que su padre conoces. | Es el chico cual padre conoces. | Es el chico quien padre conoces.
¿Cuál de estas frases está bien dicha? | Llegó el primero. | Llegó el primer. | Llegó primer. | Llegó el uno.
¿Cuál de estas frases está bien dicha? | Vivo en el tercer piso. | Vivo en el tercero piso. | Vivo en el tres piso. | Vivo en el tercera piso.
¿Cuál de estas frases está bien dicha? | A mis abuelos los vi ayer. | A mis abuelos vi los ayer. | A mis abuelos la vi ayer. | Mis abuelos los vi ayer a.
> de; en; a; con; por | Muchos verbos piden siempre la misma preposición. | Completa: «%1»
Se olvidó ______ cerrar el grifo. | de
Confío ______ mi equipo. | en
Sueño ______ dar la vuelta al mundo. | con | de | en | a
Se parece mucho ______ su madre. | a
Insistió ______ pagar la cuenta. | en
Se quejó ______ la comida fría. | de | en | a | con
Me preocupo ______ mis plantas. | por | a | en | con
> Sobra algo; Falta algo; Está bien | Lee despacio: a veces repetimos algo que ya está dicho. | «%1» ¿Qué le pasa?
Entra adentro. | Sobra algo
Bajó abajo a por leche. | Sobra algo
Lo repitió otra vez de nuevo. | Sobra algo
Me acuerdo aquel día. | Falta algo
Estoy seguro de que vendrá. | Está bien
Subió arriba al tejado. | Sobra algo
Informó de que cerraban. | Está bien
Se dio cuenta que era tarde. | Falta algo
> x | La persona, el número y el género tienen que ir de acuerdo.
Cambia «yo» por «nosotras»: «Yo estoy cansada.» | Nosotras estamos cansadas. | Nosotras estamos cansada. | Nosotras estoy cansadas. | Nosotras están cansadas.
Cambia «ella» por «ellos»: «Ella trajo su mochila.» | Ellos trajeron su mochila. | Ellos trajieron su mochila. | Ellos trajo su mochila. | Ellos trayeron su mochila.
«Una docena de huevos ______ tres euros.» ¿Qué va? | cuesta | cuestas | cuesto | costamos`,
  predicado6: `
> Qué; A quién; Dónde; Cuándo; Cómo; Por qué; Con quién; Para qué | Pregunta al verbo: la parte que contesta dice qué clase de información da. | En «%1», ¿a qué pregunta contesta «%2»?
Hugo pescó una trucha@una trucha | Qué
Envié una postal a mi abuelo@a mi abuelo | A quién
Entrenan en la playa@en la playa | Dónde
Llegaron de madrugada@de madrugada | Cuándo
Contestó con educación@con educación | Cómo
Faltó por una gripe@por una gripe | Por qué
Viajó con sus tías@con sus tías | Con quién
Ahorra para un viaje@para un viaje | Para qué
> Dice qué hace; Dice cómo es o cómo está | Con ser, estar y parecer se dice cómo es algo; con los demás verbos, qué hace. | «%1» ¿Qué dice del sujeto?
El mar está tranquilo. | Dice cómo es o cómo está
El mar golpea las rocas. | Dice qué hace
Mis primos son gemelos. | Dice cómo es o cómo está
Mis primos discuten mucho. | Dice qué hace
Esa cueva parece profunda. | Dice cómo es o cómo está
> Lo; La; Los; Las; Le; Les | Lo, la, los, las: lo que recibe la acción. Le, les: a quién va dirigida. | «%1» Dilo sin repetir: «______ %2».
Eva pintó las sillas.@pintó | Las
Eva pintó el techo.@pintó | Lo
Omar escribió a su tía.@escribió una carta | Le
Vimos a los actores.@vimos | Los
Pregunté a mis vecinas.@pregunté la hora | Les
Hugo perdió la llave.@perdió | La
> x | Lo imprescindible se queda; los detalles del lugar, el tiempo o el modo se pueden quitar.
En «Ayer compré un reloj en Lorca», ¿qué NO se puede quitar? | un reloj | Ayer | en Lorca | Ayer y en Lorca
Quita lo que no es imprescindible: «Leo rompió un plato sin querer esta mañana.» | Leo rompió un plato. | Sin querer esta mañana. | Leo sin querer. | Un plato esta mañana.
¿Qué oración de estas tiene un predicado nominal? | Mi abuela es ingeniera. | Mi abuela trabaja mucho. | Mi abuela llegó ayer. | Mi abuela canta.
¿Qué verbo de estos une al sujeto con una cualidad? | Parecer | Correr | Comer | Romper
En «La casa era enorme», ¿a quién describe «enorme»? | A la casa | Al verbo | A nadie | A quien habla
En «Las casas eran enormes», ¿por qué «enormes» va en plural? | Porque va de acuerdo con «casas» | Porque va detrás del verbo | Por el tamaño | Por error
En «Le duele la cabeza», ¿cuál es el sujeto? | La cabeza | Le | Duele | Él
En «El premio lo ganó Sara», ¿quién ganó? | Sara | El premio | Lo | No se sabe
En «A Nora la llamó su padre», ¿quién llamó? | Su padre | Nora | La | Los dos
En «Fue elegida delegada por la clase», ¿quién eligió? | La clase | La delegada | Nadie | El colegio entero
¿Cómo se dice «La alcaldesa inauguró el puente» empezando por «El puente»? | El puente fue inaugurado por la alcaldesa. | El puente inauguró a la alcaldesa. | El puente ha inaugurado. | El puente la alcaldesa inauguró a.
¿Cuántos complementos lleva «Nieva»? | Ninguno | Uno | Dos | Tres`,
  origen6: `
> Agua; Vida; Tierra; Tiempo; Escribir; Sonido; Lejos; Grande; Pequeño; Estudio o ciencia; Muchos | Muchas partes de palabras vienen del griego o del latín, y siempre significan lo mismo. | ¿Qué quiere decir «%1», como en «%2»?
hidro-@hidroavión | Agua
bio-@biodiversidad | Vida
geo-@geografía | Tierra
crono-@cronómetro | Tiempo
grafo-@grafología | Escribir
fono-@fonoteca | Sonido
macro-@macroconcierto | Grande
micro-@microbio | Pequeño
-logía@meteorología | Estudio o ciencia
poli-@polideportivo | Muchos
> Del latín; Del griego; Del árabe; Del inglés; Del francés; Del italiano; De lenguas de América | Las palabras viajan con las personas, los barcos y los libros. | ¿De dónde vienen «%1» y «%2»?
almohada@alcalde | Del árabe
fútbol@líder | Del inglés
canoa@patata | De lenguas de América
chalé@cruasán | Del francés
espagueti@soprano | Del italiano
aceite@acequia | Del árabe
cacique@huracán | De lenguas de América
> x | Conocer el origen de una palabra ayuda a recordarla y a escribirla.
¿Qué día de la semana se llama así por la Luna? | Lunes | Domingo | Martes | Jueves
¿Qué día de la semana se llama así por Venus? | Viernes | Martes | Sábado | Lunes
¿Qué mes se llama así por Julio César? | Julio | Junio | Enero | Agosto
¿Qué mes era el séptimo para los romanos y por eso se llama así? | Septiembre | Julio | Mayo | Diciembre
«Manus» era mano en latín. ¿Qué palabra viene de ahí? | Manual | Manzana | Manada de lobos | Mañana
«Oculus» era ojo en latín. ¿Qué palabra viene de ahí? | Oculista | Ocupado | Ocho | Océano
«Dens, dentis» era diente en latín. ¿Qué palabra viene de ahí? | Dentista | Dentro | Denso | Después
«Noctis» era de la noche en latín. ¿Qué palabra viene de ahí? | Nocturno | Noticia | Noviembre | Notable
«Filos» es amigo y «sofía» es sabiduría en griego. ¿Qué es un filósofo? | Un amigo del saber | Un amigo de Sofía | Un vendedor | Un médico
«Alfabeto» sale de dos letras griegas. ¿Cuáles? | Alfa y beta | A y zeta | Alfa y omega | Ele y efe
«Boicot» y «sándwich» vienen del nombre de… | una persona | un río | un animal | un color
¿Por qué «noche» lleva «ch» y en latín era «nocte»? | Porque el sonido cambió con los siglos | Porque alguien se equivocó un día | Porque viene del inglés | Porque era otra palabra
«Hijo» era «filius» en latín. ¿Qué palabra guarda aún la «f»? | Filial | Final | Fila | Filete
«Pan», «compañero» y «empanada» tienen algo en común. ¿Qué? | Vienen de «pan» | Son comidas | Son oficios | Nada`,
  literatura: `
> Narrativa; Lírica; Teatro | Narrativa: se cuenta una historia. Lírica: se expresan sentimientos, casi siempre en verso. Teatro: se representa. | %1. ¿A qué género pertenece?
Un poema de amor | Lírica
Una novela de aventuras | Narrativa
Una comedia en tres actos | Teatro
Una leyenda de Bécquer | Narrativa
Una tragedia griega | Teatro
Una nana que se canta a un bebé | Lírica
Un cuento de miedo | Narrativa
> Miguel de Cervantes; Juan Ramón Jiménez; Gloria Fuertes; Federico García Lorca; Antonio Machado; Rosalía de Castro; Carmen Conde | Saber algo de quien escribe ayuda a entender lo que escribe. | %1 ¿Quién es?
Creó a don Quijote y a Sancho. | Miguel de Cervantes
Escribió sobre un burro pequeño, peludo y suave. | Juan Ramón Jiménez
Poeta de Granada, autor del «Romancero gitano». | Federico García Lorca
Poeta que recordaba un patio de Sevilla y escribió «Campos de Castilla». | Antonio Machado
Poeta que escribió en gallego y en castellano. | Rosalía de Castro
Poeta que hacía reír a los niños en la tele con sus versos. | Gloria Fuertes
> La sinopsis; La biografía; La reseña; El prólogo; El índice; La dedicatoria | Alrededor de un libro hay muchos textos. | %1 ¿Cómo se llama?
Un resumen que no cuenta el final. | La sinopsis
La vida del autor. | La biografía
La opinión de alguien que ha leído el libro. | La reseña
Unas páginas que presentan la obra antes de empezar. | El prólogo
La lista de capítulos con su página. | El índice
«A mi madre, que me enseñó a leer.» | La dedicatoria
> x | La literatura inventa, pero habla de cosas verdaderas.
¿Qué hace que un cuento sea popular o tradicional? | Que pasó de boca en boca sin autor conocido | Que se vende mucho | Que es nuevo | Que sale en la tele
¿Qué es la prosa? | La forma normal de escribir, sin versos | Un poema corto | Una canción | Un tipo de teatro
¿Qué es un bestiario? | Un libro sobre animales, reales o imaginarios | Un libro de recetas | Un cómic de deportes | Un diccionario
¿Qué lengua se habla también en Cataluña, además del castellano? | El catalán | El gallego | El euskera | El portugués
¿Qué es una antología? | Una selección de textos de uno o varios autores | Una novela larga | Un diccionario | Una enfermedad
«Dicen que en aquel lago duerme una campana.» ¿Qué clase de relato parece? | Una leyenda | Una noticia | Una receta | Una biografía
En una fábula, ¿qué suelen representar los animales? | Defectos y virtudes de las personas | A los animales del zoo | A los autores | Nada
¿Qué diferencia hay entre una leyenda y una novela histórica? | La leyenda se contaba de boca en boca | La leyenda es más larga | La novela es siempre verdad | Ninguna`,
  inferir6: `
# El ascensor llevaba averiado tres semanas. En el portal apareció una silla; al día siguiente, en el segundo piso, otra; luego, una en el cuarto. Nadie dijo quién las había puesto. Doña Remedios, del quinto, volvió a bajar a por el pan.
> x | Para leer entre líneas, une las pistas del texto con lo que tú sabes.
¿Para qué eran las sillas? | Para que doña Remedios descansara | Para adornar la escalera | Para tirarlas | Para una fiesta
¿Por qué llevaba días sin bajar? | Porque no podía subir cinco pisos seguidos | Porque no le gustaba el pan | Porque no tenía llave | Porque llovía
¿Cómo son los vecinos? | Atentos y discretos | Ruidosos | Tacaños | Presumidos
¿Quién vive más arriba, según el texto? | Doña Remedios | El de la silla | El panadero | Nadie
# «Mi libro ha sido un éxito», contó el escritor. «Mi madre compró dos ejemplares, y mi hermana prometió pensárselo.»
¿Cuántos libros sabemos que se han vendido? | Dos | Tres | Miles | Ninguno
¿Cómo habla el escritor? | Riéndose de sí mismo | Muy orgulloso de verdad | Enfadado con su madre | Con miedo
¿Qué hizo su hermana? | No lo compró | Compró tres | Lo escribió | Lo rompió
# En el pueblo todos saben que el tío Blas no sabe nadar. Por eso nadie le preguntó por qué volvía empapado aquella tarde de marzo, ni de quién era el perro que temblaba en sus brazos.
¿Qué hizo Blas? | Se metió en el agua para salvar a un perro | Se bañó por gusto | Se cayó de un barco | Robó un perro
¿Qué dice eso de él? | Que fue valiente | Que es mentiroso | Que nada muy bien | Que es despistado
¿Por qué nadie preguntó? | Porque lo entendieron todo al verlo | Porque no lo conocían | Porque les daba igual | Porque estaban dormidos
¿Hacía calor? | No, era marzo y el perro temblaba | Sí, mucho | Sí, era agosto | No hay pistas
# La maestra repartió los exámenes boca abajo, como siempre. A Irene le dejó la mano un segundo sobre el hombro. Irene no le dio la vuelta al suyo hasta llegar a casa.
¿Qué nota cree Irene que tiene? | Mala | La mejor | No le importa | La misma que todos
¿Qué quería decir la mano en el hombro? | Ánimo | Que se callara | Que se fuera | Que copiaba
¿Por qué no miró el examen en clase? | Porque temía el resultado delante de los demás | Porque no lo encontró | Porque estaba en blanco | Porque ya lo sabía de memoria
# Se busca persona para compartir piso. Que sea limpia, ordenada, silenciosa, puntual, que no cocine pescado, que no reciba visitas y que le gusten los loros. El anterior duró una semana.
¿Cómo es quien escribe el anuncio? | Muy exigente | Muy tranquilo | Muy generoso | Muy despistado
¿Por qué duró tan poco el anterior? | Porque era difícil vivir allí | Porque compró el piso | Porque le tocó la lotería | Porque el piso era enorme
¿Qué animal hay en el piso, seguramente? | Un loro | Un gato | Un pez | Un perro
¿Qué efecto hace una lista tan larga? | Risa | Tristeza | Miedo | Sueño
# Cuando el equipo rival perdió a su portera por una lesión, nuestra entrenadora llamó a Lucía, la suplente. «Hoy juegas», le dijo, «pero con ellas». Lucía se puso la camiseta azul y paró dos de nuestros mejores tiros.
¿Qué hizo la entrenadora? | Prestó una jugadora al otro equipo | Echó a Lucía | Suspendió el partido | Cambió las reglas
¿Qué le importaba más a la entrenadora? | Que el partido fuera justo | Ganar como fuera | Las camisetas | Acabar pronto
¿Jugó bien Lucía contra sus compañeras? | Sí, paró dos tiros | No, se dejó marcar | No jugó | No se dice nada
# En la foto de 1958 mi abuela sale la última, medio tapada por una columna. Dice que fue el viento, que la movió. Pero en todas las fotos de ese año hay columnas, árboles o sombreros.
¿Qué le pasaba a la abuela? | No quería salir en las fotos | Había mucho viento | Era muy alta | Le gustaban las columnas
¿Quién se da cuenta? | Quien cuenta la historia | El fotógrafo | La abuela | Nadie
¿Qué pista lo demuestra? | Que se repite en todas las fotos | Que es de 1958 | Que hay viento | Que hay un sombrero bonito
# El cartel decía «Cuidado con el perro». Detrás de la verja, un animal del tamaño de una zapatilla movía el rabo. Más abajo, alguien había añadido a lápiz: «…que se cuela por los agujeros».
¿Por qué hay que tener cuidado? | Para no pisarlo ni dejar que se escape | Porque muerde mucho | Porque es enorme | Porque no hay perro
¿Qué esperabas al leer solo la primera parte? | Un perro peligroso | Un perro diminuto | Un gato | Una zapatilla
¿Por qué hace gracia? | Porque al final es lo contrario de lo esperado | Porque está a lápiz | Porque hay una verja | Porque es triste
¿Cómo es el perro? | Pequeño y simpático | Grande y fiero | Viejo y sordo | De peluche
# Ana guardó el violín en su funda, cerró la cremallera y puso encima tres cajas de libros. En diciembre, al oír ensayar a los vecinos, quitó una caja. En enero, otra.
¿Qué había decidido Ana al principio? | Dejar el violín | Comprar otro violín | Dar un concierto | Mudarse de casa
¿Qué le está pasando en enero? | Tiene ganas de volver a tocar | Le molesta la música | Ha perdido el violín | Quiere leer más
¿Qué hizo que empezara a cambiar de idea? | Oír la música de los vecinos | Un regalo | Una riña | La nieve
¿Qué hará seguramente en febrero? | Quitar la última caja | Vender los libros | Poner más cajas | Cerrar la ventana`,
  exponer6: `
> Dato objetivo; Opinión | En un texto que explica van datos que se pueden comprobar. | «%1» ¿Qué es?
La jirafa tiene siete vértebras en el cuello. | Dato objetivo
La jirafa es el animal más elegante. | Opinión
El Everest mide más de 8.800 metros. | Dato objetivo
Subir al Everest es una locura. | Opinión
La luz tarda unos ocho minutos en llegar del Sol a la Tierra. | Dato objetivo
Los eclipses son aburridos. | Opinión
> Portada; Índice; Introducción; Desarrollo; Conclusión; Bibliografía | Un trabajo tiene partes, y cada una su sitio. | %1 ¿En qué parte del trabajo va?
El título y tu nombre. | Portada
La lista de apartados con su página. | Índice
Unas líneas que presentan el tema. | Introducción
Toda la información, en apartados. | Desarrollo
Lo más importante que has aprendido. | Conclusión
Los libros y webs que has usado. | Bibliografía
> Definir; Poner un ejemplo; Comparar; Clasificar; Dar la causa | Hay muchas maneras de explicar algo. | «%1» ¿Qué se hace para explicar?
Un afluente es un río que desemboca en otro. | Definir
El Guadalentín, por ejemplo, desemboca en el Segura. | Poner un ejemplo
El cocodrilo tiene el hocico fino; el caimán, ancho. | Comparar
Hay tres tipos de rocas: ígneas, sedimentarias y metamórficas. | Clasificar
Flota porque pesa menos que el agua que aparta. | Dar la causa
> x | Primero se busca, luego se ordena y al final se escribe.
Vas a escribir sobre los volcanes. ¿Qué haces primero? | Pensar qué quiero contar y buscar información | Hacer la portada | Escribir la conclusión | Imprimir
¿Qué gráfico ayuda a ver cómo cambia la temperatura cada mes? | Uno de líneas | Un mapa | Una foto | Un dibujo del sol
¿Qué ayuda a explicar dónde están los volcanes del mundo? | Un mapa | Un refrán | Un gráfico de líneas | Una lista de amigos
¿Qué ayuda a explicar las etapas de la historia? | Una línea del tiempo | Un plano | Una receta | Un termómetro
Una palabra técnica aparece por primera vez. ¿Qué haces? | La explico ahí mismo | La escribo en rojo y ya | La quito | La cambio por «cosa»
¿Qué título de estos es mejor para un trabajo? | Cómo se forma un volcán | Mi trabajo | Cosas de la Tierra | Tema 5
¿Qué oración de estas empieza mejor un texto que explica? | La célula es la unidad básica de los seres vivos. | Bueno, pues os voy a contar. | A mí me gustan las células. | Fin.
Tu trabajo tiene cinco páginas sin subtítulos. ¿Qué problema da? | Cuesta encontrar la información | Que pesa mucho | Que es muy corto | Ninguno
Escribes para niños de primero. ¿Qué cambias? | Uso frases cortas, ejemplos y dibujos | Pongo más siglas | Escribo más pequeño | Quito el tema
Tienes un dato muy curioso que no va con el tema. ¿Qué haces? | Lo dejo fuera o lo pongo en un recuadro aparte | Lo pongo en el título | Cambio todo el trabajo | Lo repito
Un compañero no entiende tu esquema. ¿Qué puede faltarle? | Flechas o números que muestren el orden | Más colores | Mi firma | Una foto mía
Has copiado un párrafo de internet «para luego cambiarlo». ¿Qué es mejor? | Leer, cerrar la página y escribirlo con mis palabras | Cambiar tres palabras | Dejarlo así | Ponerlo en cursiva
¿Qué es una nota al pie? | Una aclaración al final de la página | Una nota musical | El último capítulo | La nota del profesor
¿Qué se comprueba antes de entregar un trabajo? | Que se entiende y no tiene faltas | Que pesa bastante | Que lo ha hecho otro | Que huele bien`,
  debatir6: `
> De autoridad; Un ejemplo; Un dato; De causa y consecuencia; No es un argumento | Autoridad: lo dice un experto. Ejemplo: un caso. Dato: un número. Causa y consecuencia: si pasa esto, pasará aquello. | «%1» ¿Qué tipo de argumento es?
La OMS aconseja una hora de ejercicio al día. | De autoridad
En mi barrio pusieron bancos y ahora la gente se sienta a charlar. | Un ejemplo
Siete de cada diez alumnos han votado que sí. | Un dato
Si cerramos el parque, los niños jugarán en la calle. | De causa y consecuencia
Porque me da la gana. | No es un argumento
Según los pediatras, hay que dormir bien. | De autoridad
Si dejamos el grifo abierto, la factura subirá. | De causa y consecuencia
> Una regla de un solo caso; Un ataque a la persona; Solo dos opciones; «Todos lo hacen»; Una amenaza | Son trampas: parecen razones, pero no lo son. | «%1» ¿Qué trampa hay?
Un taxista me engañó: todos los taxistas engañan. | Una regla de un solo caso
¿Qué va a saber de música si va mal peinado? | Un ataque a la persona
O estás conmigo o estás contra mí. | Solo dos opciones
Todo el mundo cruza en rojo, no pasa nada. | «Todos lo hacen»
Si no votas mi idea, te vas a enterar. | Una amenaza
Mi vecino suspendió una vez: es un vago. | Una regla de un solo caso
> x | En un debate gana la mejor razón, y se puede cambiar de opinión.
¿Qué hace un moderador? | Reparte los turnos y mide el tiempo | Elige quién gana | Habla más que nadie | Vota dos veces
Antes de un debate te toca defender lo que no piensas. ¿Para qué sirve? | Para entender mejor la otra postura | Para mentir | Para perder | Para nada
¿Qué frase de estas presenta una tesis? | Creo que el colegio debería abrir por las tardes. | El colegio tiene doce aulas. | ¿A qué hora abre el colegio? | Había una vez un colegio.
Tesis: «Hay que plantar más árboles». ¿Qué argumento de estos la apoya? | Bajan la temperatura de la calle | Los árboles tienen nombre | Mi primo se llama Olmo | El verde es un color
Tesis: «El recreo debe ser más largo». ¿Qué contraargumento de estos es bueno? | Habría que alargar la jornada | El recreo es un recreo | No me gusta tu voz | Los patios son grises
Te rebaten con un buen dato. ¿Qué haces? | Lo reconozco y busco otra razón | Digo que miente | Me voy | Grito
¿Qué frase de estas concede y responde? | Es verdad que cuesta dinero, pero se ahorra después. | Cuesta dinero y punto. | No sabes nada de dinero. | ¿Dinero? Ja.
¿Qué frase de estas NO es respetuosa? | Eso solo lo diría un ignorante. | No comparto tu idea. | ¿Puedes explicarlo mejor? | Veo un problema en tu propuesta.
Quieres dar fuerza a tu última frase. ¿Qué haces? | Recordar la idea principal con otras palabras | Añadir un tema nuevo | Contar un chiste malo | Hablar muy bajito
¿Qué es llegar a un consenso? | Encontrar algo que todos aceptan | Votar dos veces | Que mande el más alto | Dejarlo para nunca
¿Qué se apunta mientras hablan los demás? | Sus razones, para poder responder | Dibujos | Sus errores al vestir | Nada
¿Para qué sirve una pregunta como «¿Quién no ha perdido nunca un guante?»? | Para que el público se sienta parte | Para que levanten la mano todos | Para buscar el guante | Para acabar
Tu equipo tiene cinco razones y dos minutos. ¿Qué haces? | Elegir las dos o tres mejores | Decirlas todas corriendo | Decir solo la peor | No hablar
¿Cuál de estas fuentes da más fuerza a un argumento sobre salud? | Un estudio de un hospital | Un anuncio de caramelos | Un rumor | Un chiste
«Prohibir los móviles es lo mejor.» ¿Qué le falta? | Una razón | Un verbo | Una tilde | Un título
Debate sobre los deberes. ¿Qué tesis de estas se puede defender con razones? | Los deberes deberían ser más cortos | Los deberes se hacen con lápiz | Hoy es lunes | Hay deberes de Lengua`,
  bulos6: `
> Señal de que es fiable; Señal de alarma | Antes de creer o compartir, busca quién lo dice, cuándo y de dónde lo saca. | %1 ¿Qué señal es?
La firma una periodista con nombre y apellidos. | Señal de que es fiable
Está lleno de MAYÚSCULAS y exclamaciones. | Señal de alarma
Enlaza al estudio del que habla. | Señal de que es fiable
Dice «compártelo antes de que lo borren». | Señal de alarma
Aparece igual en varios medios serios. | Señal de que es fiable
Promete dinero por no hacer nada. | Señal de alarma
La dirección de la web imita a la de un banco, con una letra cambiada. | Señal de alarma
> Una noticia; Un anuncio; Un bulo; Una opinión; Una broma | Todo se mezcla en la misma pantalla: hay que saber qué es cada cosa. | «%1» ¿Qué es seguramente?
Este cereal te hará más listo | Un anuncio
Los científicos ocultan que la Tierra es plana | Un bulo
El Ayuntamiento aprueba el carril bici | Una noticia
La peor película que he visto nunca | Una opinión
Un pato gana las elecciones (en una web de humor) | Una broma
> x | Comprobar cuesta un minuto; deshacer un bulo, mucho más.
Una captura de pantalla muestra algo que «dijo» un famoso. ¿Qué haces? | Buscar si lo dijo de verdad | Creerla: hay captura | Compartirla | Insultar al famoso
Una noticia es de hace seis años y circula como nueva. ¿Qué problema da? | Engaña aunque fuera verdad entonces | Ninguno | Que es larga | Que tiene fotos
Has compartido un bulo sin querer. ¿Qué haces? | Borrarlo y avisar de que era falso | Callar | Compartir otro | Culpar a otro
¿Por qué se inventan bulos? | Para ganar dinero, influir o hacer daño | Para enseñar | Por ley | Para ahorrar papel
¿Por qué se comparten tanto los bulos? | Porque asustan o enfadan y no se comprueban | Porque son cortos | Porque son verdad | Porque los manda el colegio
Las redes te enseñan sobre todo lo que ya te gusta. ¿Qué riesgo tiene? | Creer que todos piensan como tú | Que se gaste la pantalla | Que aprendas de todo | Ninguno
Un vídeo muestra a un presidente diciendo algo absurdo. ¿Qué piensas? | Que puede estar manipulado | Que es verdad: se le ve | Que es de cine mudo | Nada
Un famoso de internet recomienda un juguete y pone «publi». ¿Qué significa? | Que le pagan por decirlo | Que es público | Que es gratis | Que es el mejor
Una encuesta dice «Nueve de cada diez prefieren…». ¿Qué falta saber? | A cuántas personas preguntaron | El color del gráfico | Quién ganó la liga | Nada
Un gráfico empieza en 98 en vez de en 0. ¿Qué puede conseguir? | Que una diferencia pequeña parezca enorme | Que se lea mejor siempre | Que sea falso el número | Nada
Una noticia usa «al parecer» y «según fuentes». ¿Qué te dice? | Que no está confirmada del todo | Que es segura | Que es mentira seguro | Que es antigua
Un titular pregunta: «¿Es este el fin del chocolate?». ¿Qué suele pasar? | Que dentro la respuesta es no | Que ya no hay chocolate | Que es una receta | Que está en inglés
¿Qué web de estas parece oficial? | Una que acaba en .gob.es | Una llamada noticias-gratis-ya | Una sin nombre | Una que pide tu contraseña para leer
¿Qué hacen los verificadores? | Comprueban si lo que circula es verdad | Escriben cuentos | Venden noticias | Borran internet
Un amigo se enfada porque le dices que su noticia es falsa. ¿Qué haces? | Le enseño la fuente con calma | Me río de él | Le digo que es tonto | Le doy la razón y la comparto
Un texto escrito por una inteligencia artificial cita un libro. ¿Qué compruebas? | Que ese libro existe | Que es bonito | Que es corto | Nada, no se equivoca
¿Qué diferencia hay entre un error y un bulo? | El bulo se hace a propósito para engañar | El error es peor | Ninguna | El bulo es más corto
Lees solo el titular y lo compartes. ¿Qué has olvidado? | Leer la noticia | Poner un emoji | Imprimirla | Traducirla`,
  formal6: `
> Una instancia; Una reclamación; Un acta; Una convocatoria; Un currículum; Un contrato; Una factura | Cada documento sirve para una cosa. | %1 ¿Qué documento es?
Pides al ayuntamiento permiso para usar el pabellón. | Una instancia
Cuentas que el juguete llegó roto y pides otro. | Una reclamación
Recoge lo que se decidió en la reunión de vecinos. | Un acta
Avisa del día, la hora y los temas de una reunión. | Una convocatoria
Cuenta tus estudios y trabajos. | Un currículum
Recoge un acuerdo firmado por dos partes. | Un contrato
Dice qué has comprado y cuánto has pagado. | Una factura
> Saludo; Motivo; Petición; Despedida; Firma | Una carta formal tiene un orden, y cada parte su trabajo. | «%1» ¿Qué parte de una carta formal es?
Estimado señor Ruiz: | Saludo
Le escribo porque la fuente de la plaza no funciona. | Motivo
Le ruego que envíen a alguien a repararla. | Petición
Reciba un cordial saludo. | Despedida
Eva Soler, delegada de 6.º B | Firma
> x | Lo formal no es complicado: es claro, educado y completo.
¿Cómo dirías formalmente «la fuente está hecha polvo»? | La fuente se encuentra en mal estado | La fuente da asco | La fuente mola poco | Vaya fuente
¿Cómo dirías formalmente «quiero que me devolváis el dinero»? | Solicito la devolución del importe | Dadme la pasta | Quiero mi dinero ya | Eh, mi dinero
¿Cómo dirías formalmente «no puedo ir»? | Lamento no poder asistir | Paso de ir | No voy y ya | Ni de broma
¿Cómo dirías formalmente «contestadme pronto»? | Quedo a la espera de su respuesta | Venga, contestad | Espabilad | ¿Hola? ¿Hay alguien?
¿Qué tratamiento usas con una persona que no conoces? | Usted | Tú | Vos, siempre | Colega
En un acta, ¿se escriben tus opiniones sobre los demás? | No, solo lo que se dijo y se acordó | Sí, todas | Solo las malas | Solo las divertidas
¿Quién suele firmar un acta? | Quien hace de secretario y quien preside | Todos los vecinos del barrio | Nadie | El cartero
El orden del día de una reunión es… | la lista de temas que se van a tratar | la hora de levantarse | el menú | el tiempo que hará
En una convocatoria falta la hora. ¿Qué pasa? | Que la gente no sabe cuándo ir | Nada | Que es más corta | Que se cancela sola
Vas a reclamar por un juego roto. ¿Qué adjuntas? | El tique y una foto | Un dibujo | Tu diario | Nada
¿Qué foto de estas va bien en un currículum? | Una sencilla de la cara | Una en la playa haciendo el pino | Una con gafas de broma | Una de tu perro
En un formulario pone «Apellidos». ¿Qué escribes? | Los apellidos, tal como salen en el DNI | Mi mote | Solo el nombre | El de mi perro
En un formulario hay un asterisco en algunas casillas. ¿Qué suele querer decir? | Que es obligatorio rellenarlas | Que son bonitas | Que son falsas | Que no se tocan
Te piden firmar algo que no entiendes. ¿Qué haces? | Preguntar antes de firmar | Firmar con otra letra | Firmar rápido | Hacer un garabato
¿Qué correo de estos es más adecuado para pedir información a un museo? | Buenos días: quisiera saber el horario para grupos. Gracias. | hola q hora abris | URGENTE CONTESTAD | Museo, dime cosas
¿Dónde va la fecha en una carta formal? | Arriba, junto al lugar | Detrás de la firma del sobre | En medio | No se pone
¿Qué es un justificante? | Un papel que demuestra por qué has faltado | Una excusa inventada | Un premio | Una queja
¿Cuál de estos escritos es personal y no formal? | Una entrada de tu diario | Una instancia | Un acta | Una solicitud`,
  asertivo6: `
> Agresiva; Pasiva; Asertiva | Agresiva: ataca. Pasiva: se calla o cede siempre. Asertiva: dice lo que piensa con respeto. | «%1» ¿Cómo es esta forma de contestar?
Me toca a mí. Cuando acabe, te lo paso. | Asertiva
¡Quita, que es mío! | Agresiva
Bueno… da igual… quédatelo. | Pasiva
Prefiero que no uses mi estuche sin preguntarme. | Asertiva
Eres un pesado, déjame en paz. | Agresiva
No me gusta, pero no digo nada para que no se enfade. | Pasiva
Entiendo que tengas prisa; yo también la tengo. | Asertiva
Si no me haces caso, te vas a acordar. | Agresiva
> Rabia; Vergüenza; Celos; Miedo; Decepción; Alivio | Poner nombre a lo que sientes ayuda a explicarlo. | %1 ¿Qué siente?
Esperaba ir al concierto y lo han cancelado. | Decepción
Por fin le dicen que no tiene nada roto. | Alivio
Su mejor amiga juega con otra y le molesta. | Celos
Se le rompe el pantalón delante de todos. | Vergüenza
Lo han acusado de algo que no hizo. | Rabia
Oye pasos en una casa vacía. | Miedo
> x | Para resolver un conflicto se habla de lo que ha pasado, no de cómo es el otro.
¿Qué frase de estas habla de lo que siento sin acusar? | Me dolió que no me esperaras. | Nunca esperas a nadie. | Eres un egoísta. | Todo lo haces mal.
¿Qué frase de estas ayuda a resolver una discusión? | ¿Qué podemos hacer para que los dos estemos bien? | Has empezado tú. | Pues ahora no juego. | Siempre igual.
Tu amiga te cuenta algo triste. ¿Qué frase de estas ayuda más? | Vaya, tiene que ser duro. ¿Quieres hablar? | No es para tanto. | Lo mío es peor. | Anímate y ya está.
Un amigo te pide que mientas por él. ¿Qué respuesta de estas es asertiva? | Te aprecio, pero no voy a mentir. | Vale, miento. | Vaya amigo eres. | No sé… bueno…
Estás muy enfadado. ¿Qué haces antes de hablar? | Respirar y esperar un poco | Gritar primero | Escribir insultos | Romper algo
Te critican un trabajo. ¿Qué haces? | Preguntar qué puedo mejorar | Tirarlo | Criticar el suyo | Llorar y no volver
Dices algo en broma y alguien se ofende. ¿Qué haces? | Le pido perdón: no quería hacerle daño | Digo que no tiene humor | Lo repito | Me río más
En una discusión, ¿qué palabras conviene evitar? | «Siempre» y «nunca» | «Creo» y «quizá» | «Por favor» | «Gracias»
¿Qué hace un buen mediador con cada parte? | Escuchar sin juzgar | Darle la razón a su amigo | Gritar más | Elegir un culpable
¿Qué es ceder? | Renunciar a una parte para llegar a un acuerdo | Perder siempre | Ganar siempre | Irse
Un grupo te presiona para hacer algo peligroso. ¿Qué haces? | Digo que no y me voy | Lo hago una vez | Lo hago y no lo cuento | Convenzo a otro
Alguien repite lo que has dicho para ver si lo ha entendido. ¿Qué hace? | Escuchar de forma activa | Burlarse | Copiar | Aburrirse
¿Qué postura muestra que estás dispuesto a hablar? | De frente y con los brazos sueltos | De espaldas | Con los puños cerrados | Mirando el móvil
Dos amigas han discutido por un malentendido. ¿Qué deberían hacer primero? | Contarse cada una qué entendió | Buscar más amigas | No verse más | Contarlo en las redes
¿Qué respuesta de estas a un cumplido es mejor? | Gracias, me ha costado mucho. | Mentira, está fatal. | Ya lo sé. | ¿Y a ti qué?
Alguien se cuela en la fila. ¿Qué dices? | Perdona, la cola empieza allí. | ¡Eh, listo! | Nada, y me enfado | Lo empujo
No estás de acuerdo con el plan del grupo. ¿Qué haces? | Lo digo y propongo otro | Me callo y pongo mala cara | Me voy sin avisar | Lo estropeo`,
  respeto6: `
> Respetuosa; Discrimina | Discrimina quien trata peor o se burla de alguien por ser de un grupo. | «%1» ¿Cómo es esta frase?
Los mayores ya no aprenden nada. | Discrimina
Mi compañera es sorda y habla en lengua de signos. | Respetuosa
Para ser chica, juegas bien. | Discrimina
En mi clase hay niños de siete países. | Respetuosa
Los de fuera vienen a molestar. | Discrimina
El equipo está formado por chicos y chicas. | Respetuosa
Eso es cosa de viejos. | Discrimina
> El personal de limpieza; El profesorado; La ciudadanía; La infancia; El alumnado; La clientela | Hay palabras que incluyen a todos sin repetir. | ¿Qué palabra incluye a todos: «%1»?
los profesores y las profesoras | El profesorado
los ciudadanos y las ciudadanas | La ciudadanía
los niños y las niñas del mundo | La infancia
los clientes y las clientas | La clientela
las limpiadoras y los limpiadores | El personal de limpieza
los alumnos y las alumnas | El alumnado
> x | Las palabras pueden hacer sitio o cerrar la puerta.
¿Cuál de estas frases es más respetuosa? | Una persona ciega cruzó la calle. | Un pobre ciego cruzó la calle. | Un cegato cruzó la calle. | Ese no ve ni torta.
¿Cuál de estas frases es más respetuosa? | Mi vecino vino de Senegal hace dos años. | Mi vecino es de esos de fuera. | Mi vecino es un ilegal. | Mi vecino no es de los nuestros.
¿Cuál de estas frases es más respetuosa? | Tiene dislexia y necesita más tiempo para leer. | Es un vago, no lee. | Lee como un tonto. | No sirve para estudiar.
Un cuento siempre pone a las princesas esperando y a los príncipes luchando. ¿Qué enseña sin decirlo? | Que ellas no pueden actuar solas | Que las espadas pesan | Que los castillos son fríos | Nada
En un anuncio de coches solo conducen hombres. ¿Qué se puede pensar? | Que da una idea falsa de quién conduce | Que las mujeres no conducen | Que el coche es bueno | Que es una ley
«Llorar es de niñas.» ¿Qué problema tiene esa frase? | Hace creer que los chicos no deben sentir | Que es muy larga | Que falta un verbo | Ninguno
Alguien cuenta un chiste que se ríe de un país entero. ¿Qué haces? | Digo que no me hace gracia | Cuento otro peor | Lo grabo | Lo reenvío
Una compañera lleva pañuelo en la cabeza y se burlan. ¿Qué haces? | La apoyo y pido que paren | Me río un poco | Le digo que se lo quite | Miro a otro lado
¿Qué diferencia hay entre un hecho y un estereotipo? | El estereotipo dice lo mismo de todo un grupo sin comprobarlo | El hecho es más corto | El estereotipo es ciencia | Ninguna
«Trabaja como una mula» y «tacaño como los de tal pueblo». ¿Cuál ofende a un grupo de personas? | La segunda | La primera | Las dos | Ninguna
¿Cómo llamas a alguien si no sabes qué nombre prefiere? | Se lo pregunto | Le pongo un mote | Lo señalo | No le hablo
Un texto dice «los médicos y las enfermeras». ¿Qué da por hecho? | Que ellos son médicos y ellas enfermeras | Que todos trabajan | Que hay un hospital | Que están cansados
Un cartel de la piscina está en letra enorme y con dibujos. ¿A quién ayuda? | A más personas, como las que ven poco | Solo a los niños | A nadie | Solo a los turistas
¿Por qué se dice «persona con discapacidad» y no «discapacitado»? | Porque primero es una persona | Porque es más corto | Porque rima | Porque es inglés
¿Qué es un insulto disfrazado de broma? | Un insulto que hace daño igual | Un cumplido | Un chiste para todos | Un refrán
Una noticia dice «dos jóvenes gitanos ganan un concurso de ciencias». ¿Hacía falta decir su etnia? | Normalmente no: importa lo que han hecho | Sí, siempre | Solo si pierden | Es obligatorio
¿Qué se consigue al usar palabras que incluyen a todos? | Que nadie se sienta fuera | Que el texto sea más largo | Que rime | Nada
Te das cuenta de que has usado una palabra que ofende. ¿Qué haces? | Pido perdón y no la uso más | Digo que se dice de siempre | La escribo | Me enfado`,
  chats6: `
> Se puede publicar; Mejor no publicarlo | Antes de publicar, piensa quién lo verá y si puede usarse para hacerte daño. | %1 ¿Lo publicas?
La dirección de tu casa. | Mejor no publicarlo
Un dibujo que has hecho, sin tus datos. | Se puede publicar
Una foto de un amigo que no te ha dado permiso. | Mejor no publicarlo
Que tu familia se va de viaje y la casa queda vacía. | Mejor no publicarlo
Una receta de galletas. | Se puede publicar
Tu contraseña, «solo por si acaso». | Mejor no publicarlo
La reseña de un libro que te ha gustado. | Se puede publicar
> Correo; Mensaje de chat; Llamada; Hablar en persona | Cada cosa tiene su canal. | %1 ¿Qué canal es mejor?
Pedir perdón por algo importante. | Hablar en persona
Avisar a un amigo de que llegas cinco minutos tarde. | Mensaje de chat
Mandar un trabajo a tu profesora. | Correo
Avisar de una emergencia. | Llamada
> x | Escrito no se oye el tono ni se ve la cara.
¿Qué mensaje de estos se puede entender mal? | Pues muy bien. | ¡Qué bien, me alegro mucho! | ¿Quedamos a las cinco? | Gracias por ayudarme.
Alguien del grupo escribe veinte mensajes seguidos de una palabra. ¿Qué es mejor? | Escribir una idea en un solo mensaje | Escribir cuarenta | Mandar audios de diez minutos | Salir gritando
Son las once de la noche y se te ocurre un chiste. ¿Lo mandas al grupo de clase? | No, espero a mañana | Sí, ahora mismo | Sí, y lo repito | Sí, por audio
Un compañero dice algo en privado y tú haces una captura. ¿Qué piensas antes de enseñarla? | Que me lo contó solo a mí | Que quedará graciosa | Que tiene poca luz | Nada
¿Qué significa que algo «deja huella digital»? | Que queda guardado y puede volver a salir | Que mancha la pantalla | Que se borra solo | Que lleva tu dedo
Te han hecho una foto que no te gusta y la han subido. ¿Qué haces? | Pedir que la quiten y, si no, avisar a un adulto | Subir una suya peor | Nada, ya no se puede | Romper el móvil
¿Qué contraseña de estas es mejor? | Una frase larga que solo tú conoces | 123456 | Tu nombre | La palabra «contraseña»
Una web te pide el correo para darte un premio. ¿Qué haces? | No lo doy y lo cuento en casa | Lo doy rápido | Doy el de un amigo | Doy tres
En un juego, un desconocido te pide pasar a hablar por otra aplicación. ¿Qué haces? | Digo que no y aviso a un adulto | Paso, es más cómodo | Le doy mi teléfono | Le pido una foto
¿Para qué sirve un emoji en un chat? | Para mostrar el tono de lo que digo | Para corregir faltas | Para escribir más | Para bloquear
¿En qué texto de estos sobran los emojis? | En una carta al ayuntamiento | En un chat con mi prima | En una felicitación a un amigo | En un mensaje a mi equipo
¿Qué frase de estas sirve para empezar un correo a una profesora? | Buenos días, Lucía: | Ey | Oye | (nada, directo al tema)
Escribes «xq tq» a tu abuela y no lo entiende. ¿Qué ha fallado? | El código: no conoce esas abreviaturas | El canal | La abuela | El teléfono
Se burlan cada día de alguien en un grupo. ¿Cómo se llama eso? | Ciberacoso | Una broma | Un debate | Una cadena
Ves ciberacoso y no te afecta a ti. ¿Qué haces? | Se lo cuento a un adulto y apoyo a quien lo sufre | Nada, no va conmigo | Me salgo y ya | Pongo un emoji de risa
Un comentario tuyo tiene cien respuestas enfadadas. ¿Qué puedes hacer? | Releerlo, aclararlo o disculparme | Contestar a las cien | Insultar | Abrir otra cuenta
¿Qué pregunta de estas te haces antes de publicar? | ¿Me gustaría que lo viera mi familia? | ¿Tendrá mil «me gusta»? | ¿Es la foto más grande? | ¿Lo haré más rápido?
¿Puede un niño de Primaria abrirse él solo una cuenta en una red social? | No, la ley marca una edad mínima más alta | Sí, siempre | Sí, si miente con la edad | Solo los fines de semana
Un grupo de clase sirve para dudas y está lleno de memes. ¿Qué propones? | Acordar normas entre todos | Más memes | Insultar a quien los manda | Crear otro igual`,
  narrador6: `
> Protagonista: cuenta su propia historia; Testigo: cuenta lo que vio de otro; Omnisciente: lo sabe todo, hasta lo que piensan | Mira quién habla y cuánto sabe. | «%1» ¿Qué narrador es?
Me escondí bajo la cama y conté hasta cien. | Protagonista: cuenta su propia historia
Mi vecino llegó aquella noche cojeando; yo lo vi desde la ventana. | Testigo: cuenta lo que vio de otro
Inés sonrió, aunque por dentro estaba muerta de miedo. | Omnisciente: lo sabe todo, hasta lo que piensan
Nunca olvidaré el día en que perdí mi barco. | Protagonista: cuenta su propia historia
El rey fingía escuchar, pero pensaba en la cena. | Omnisciente: lo sabe todo, hasta lo que piensan
> De ciencia ficción; Policiaca; Histórica; De terror; De aventuras; Fantástica; Realista | Cada tipo de novela tiene sus pistas. | %1 ¿Qué tipo de novela es?
Un comisario busca al ladrón de un collar. | Policiaca
Una nave llega a un planeta con dos soles. | De ciencia ficción
Una niña vive en la Murcia de Alfonso X. | Histórica
Unos exploradores cruzan la selva en busca de un templo. | De aventuras
Un dragón enseña magia a una panadera. | Fantástica
Una familia corriente intenta llegar a fin de mes. | Realista
En la mansión se oyen pasos y nadie vive allí. | De terror
> El planteamiento; El nudo; El desenlace | Planteamiento: se presenta. Nudo: se complica. Desenlace: se resuelve. | «%1» ¿Qué parte de la historia es?
Por fin, el mapa volvió a manos de su dueña. | El desenlace
En un puerto del norte vivía Marina con su abuelo. | El planteamiento
Pero al abrir la puerta, el barco ya no estaba. | El nudo
Y así acabó el invierno más largo del valle. | El desenlace
> x | Quien escribe elige qué contar, en qué orden y con qué voz.
¿Qué es un «flashback» en una historia? | Un salto al pasado | Un salto al futuro | Un rayo | Un personaje
¿Cómo se llama un personaje que cambia a lo largo de la historia? | Redondo: evoluciona | Plano | Invisible | Secundario siempre
«Llevaba el abrigo abrochado hasta la barbilla en pleno agosto.» ¿Qué consigue el autor? | Que sospechemos del personaje | Que tengamos frío | Que nos aburramos | Que sepamos su edad
«Hablaba poco y daba siempre las gracias.» ¿Cómo es el personaje? | Callado y educado | Ruidoso | Presumido | Miedoso y maleducado
¿Qué hace un final abierto? | Deja que el lector imagine qué pasa | Cierra todo | Repite el principio | Se olvida del héroe
¿Para qué sirve el diálogo en una novela? | Para que conozcamos a los personajes por lo que dicen | Para ahorrar papel | Para que rime | Para poner fechas
¿Qué diferencia hay entre un cuento y una novela? | La novela es más larga y con más personajes | El cuento no tiene final | La novela no tiene narrador | Ninguna
«El reloj de la torre dio las doce por tercera vez aquel día.» ¿Qué crea la frase? | Misterio | Risa | Calma | Hambre
¿En qué se convierte una historia al pasarla de «él» a «yo»? | En un relato en primera persona | En un poema | En teatro | En una noticia
Dos personajes cuentan el mismo robo y no coinciden. ¿Qué aprendemos? | Que cada uno ve las cosas a su manera | Que no hubo robo | Que el autor se equivocó | Nada
¿Qué es el tema de una historia? | La idea de fondo, como la amistad o el miedo | Lo que pasa, con detalles | El título | El lugar
¿Qué es el argumento de una historia? | Lo que pasa, contado en pocas líneas | La moraleja | El autor | La editorial`,
  versos6: `
> Metáfora; Comparación; Personificación; Hipérbole; Aliteración; Anáfora | Anáfora: repetir al principio de los versos. Aliteración: repetir un sonido. Hipérbole: exagerar. | «%1» ¿Qué recurso es?
El ruido con que rueda la ronca tempestad | Aliteración
Lloró tanto que llenó tres mares | Hipérbole
La ciudad bosteza al amanecer | Personificación
Tus palabras son cuchillos | Metáfora
Callado como un pozo | Comparación
Volverán los barcos, / volverán las aves, / volverán los días | Anáfora
Eran sus ojos dos lagos | Metáfora
El río canta su nana | Personificación
> Consonante; Asonante; Sin rima | Compara lo que suena desde la última vocal fuerte. | ¿Qué rima hay entre «%1» y «%2»?
herida@vida | Consonante
cielo@viento | Asonante
nieve@reloj | Sin rima
colores@flores | Consonante
sombra@hoja | Asonante
libro@árbol | Sin rima
> Soneto; Romance; Haiku; Pareado; Caligrama; Verso libre | Cada poema tiene su forma. | %1 ¿Qué es?
Sus palabras dibujan una paloma. | Caligrama
Tiene tres versos de cinco, siete y cinco sílabas. | Haiku
Tiene dos versos que riman entre sí. | Pareado
Tiene dos cuartetos y dos tercetos. | Soneto
Cuenta una historia en versos de ocho sílabas que riman los pares. | Romance
No tiene medida ni rima fijas. | Verso libre
> x | Se cuentan las sílabas como suenan: las vocales de dos palabras se juntan, y la última palabra puede sumar o restar.
¿Cuántas sílabas métricas tiene «Mi barco es un corazón»? | 8 | 7 | 9 | 6
¿Cuántas sílabas métricas tiene «Abril florecía»? | 6 | 5 | 7 | 8
Un verso acaba en palabra esdrújula. ¿Qué se hace al contar? | Se resta una sílaba | Se suma una | Se suman dos | Nada
¿Qué es un verso de arte mayor? | El que tiene más de ocho sílabas | El que es muy bueno | El más antiguo | El que tiene mayúscula
¿Cómo se llama un verso de once sílabas? | Endecasílabo | Octosílabo | Pentasílabo | Heptasílabo
¿Cómo se llama un verso de ocho sílabas? | Octosílabo | Endecasílabo | Heptasílabo | Alejandrino
En «abba» y «abab», ¿qué dicen las letras? | Qué versos riman entre sí | El nombre del poeta | Cuántas sílabas hay | El idioma
¿Qué es el ritmo de un poema? | La música que hacen los acentos y las pausas | Lo rápido que se lee siempre | El dibujo | El tema
Lees un verso que no acaba en punto. ¿Qué haces? | Sigo la idea en el verso siguiente | Paro mucho rato | Vuelvo a empezar | Añado un punto`,
  teatro6: `
> El dramaturgo; La directora; El actor; La escenógrafa; El iluminador; La figurinista; El apuntador | Una obra se hace entre muchas personas. | %1 ¿Quién es?
Escribe la obra. | El dramaturgo
Decide cómo se mueve y habla cada personaje. | La directora
Da vida a un personaje en escena. | El actor
Diseña los decorados. | La escenógrafa
Decide las luces. | El iluminador
Diseña los trajes. | La figurinista
Recuerda el texto en voz baja a quien se queda en blanco. | El apuntador
> Comedia; Tragedia; Musical; Títeres; Mimo; Ópera | Hay muchas formas de hacer teatro. | %1 ¿Qué es?
Los actores no hablan: todo lo dicen con el cuerpo. | Mimo
El protagonista tiene un destino terrible. | Tragedia
La historia hace reír y acaba bien. | Comedia
Los personajes son muñecos movidos con las manos o con hilos. | Títeres
Se canta de principio a fin, con orquesta. | Ópera
Se mezclan escenas habladas, canciones y baile. | Musical
> Un primer plano; Un plano general; La banda sonora; El guion; El montaje; El reparto | El cine tiene su propio lenguaje. | %1 ¿Cómo se llama en el cine?
La cámara muestra solo la cara. | Un primer plano
La cámara muestra todo el valle. | Un plano general
La música y los sonidos de la película. | La banda sonora
El texto con lo que se ve y lo que se dice. | El guion
Unir y ordenar las escenas grabadas. | El montaje
La lista de actores y actrices. | El reparto
> x | En el teatro todo comunica: la voz, el gesto, la luz y el silencio.
¿Qué es un aparte en el teatro? | Lo que un personaje dice al público y los demás no oyen | Un descanso | Un pasillo | El final
¿Qué es un diálogo? | Una conversación entre personajes | Un personaje que piensa | Una canción | La portada
¿Qué autor inglés escribió «Hamlet»? | Shakespeare | Cervantes | Julio Verne | Molière
¿Quién escribió «La vida es sueño»? | Calderón de la Barca | Bécquer | Homero | Gloria Fuertes
¿Cómo se convierte un cuento en teatro? | Con diálogos y acotaciones | Quitando los personajes | Poniéndole rima | Con un índice
«(En voz baja, mirando la puerta.)» ¿A quién va dirigida? | A quien interpreta el papel | Al público | Al taquillero | Al lector de noticias
En un cuadro hay mucha luz sobre un niño y todo lo demás está oscuro. ¿Qué quiere el pintor? | Que miremos al niño | Ahorrar pintura | Que no se vea nada | Que sea de noche siempre
Una canción triste y otra alegre cuentan lo mismo. ¿Qué cambia? | Lo que sentimos al oírla | La historia | El idioma | Nada
Un cómic y una película cuentan el mismo cuento. ¿Qué añade la película? | Sonido y movimiento | Bocadillos | Páginas | Viñetas
Ensayas una obra. ¿Para qué se hace un ensayo general? | Para probarlo todo como si fuera el estreno | Para elegir la obra | Para vender entradas | Para descansar
En la obra se te olvida una frase. ¿Qué haces? | Improviso algo que encaje | Me paro y me voy | Pido volver a empezar | Me río
¿Qué se valora en una crítica de teatro? | La obra, la interpretación y la puesta en escena | El precio de las palomitas | El asiento | El autobús`,
  comunicacion6: `
> El emisor; El receptor; El mensaje; El canal; El código; El contexto | Para entender un mensaje hacen falta todos sus elementos. | %1
Un árbitro enseña una tarjeta roja. ¿Qué es el árbitro? | El emisor
Un árbitro enseña una tarjeta roja. ¿Qué es el jugador expulsado? | El receptor
Un barco manda señales en morse. ¿Qué es el morse? | El código
Una carta tarda dos días en llegar. ¿Qué es la carta de papel? | El canal
«¡Fuego!» no significa lo mismo en un incendio que en un campamento. ¿Qué cambia? | El contexto
La sirena avisa de que empieza la clase. ¿Qué es «empieza la clase»? | El mensaje
> Informar; Expresar lo que siento; Convencer o mandar; Comprobar que me oyen; Jugar con las palabras | Usamos la lengua para cosas distintas. | «%1» ¿Para qué se usa aquí la lengua?
El tren llega a las diez. | Informar
¡Ay, qué nervios! | Expresar lo que siento
Compre hoy y pague la mitad. | Convencer o mandar
¿Hola? ¿Se me oye? | Comprobar que me oyen
Tres tristes tigres tragaban trigo. | Jugar con las palabras
Cierra la ventana. | Convencer o mandar
La Tierra gira alrededor del Sol. | Informar
> Verbal; No verbal; Las dos cosas | Verbal: con palabras, habladas o escritas. No verbal: gestos, imágenes, sonidos. | %1 ¿Qué comunicación es?
Un guiño. | No verbal
Una carta. | Verbal
Un cartel con un dibujo y una frase. | Las dos cosas
Una señal de ceda el paso, sin texto. | No verbal
Un audio que solo dice «voy». | Verbal
Un vídeo donde alguien habla y señala. | Las dos cosas
> x | Comunicarse bien es pensar en quien va a recibir el mensaje.
Mandas un mensaje al grupo equivocado. ¿Qué ha fallado? | El receptor no era el que querías | El código | El mensaje era corto | El emisor
Un turista te pregunta en un idioma que no sabes. ¿Qué haces? | Uso gestos, un mapa o palabras sencillas | Le hablo más alto | Me voy | Le escribo un poema
La profesora dice «muy bonito» a dos que hablan en clase. ¿Qué importa más para entenderla? | El tono y la situación | El diccionario | La hora | La letra
Leo explica un juego y nadie lo entiende. ¿Qué puede mejorar? | Ordenar los pasos y poner un ejemplo | Repetirlo igual | Hablar más rápido | Enfadarse
¿Qué distancia es adecuada para hablar con alguien que acabas de conocer? | Más o menos un brazo | Pegados | Veinte metros | De espaldas
Un piloto y la torre usan siempre las mismas palabras. ¿Por qué? | Para que no haya malentendidos | Porque no saben otras | Por costumbre antigua | Por broma
Un mensaje llega con letras que faltan. ¿Qué hay? | Ruido o interferencia | Dos emisores | Un código nuevo | Buena comunicación
¿Qué gesto puede significar otra cosa en otro país? | El pulgar hacia arriba | Respirar | Dormir | Comer
¿Qué cambia si digo «cierre» en lugar de «cierra»? | Hablo de usted | Hablo en pasado | Es otra lengua | Nada
Una amiga dice «no pasa nada» con la voz temblando. ¿Qué haces? | Le pregunto si quiere hablar | Me lo creo y me voy | Me río | Cambio de tema
¿Qué necesita un buen aviso de emergencia? | Ser corto, claro y decir qué hacer | Ser muy largo | Tener un chiste | Rimar`,
  lenguas6: `
> Del latín; Del germánico; No se sabe; Del árabe | Las lenguas forman familias, como las personas. | El %1 viene…
gallego | Del latín | Del germánico | No se sabe
rumano | Del latín | Del germánico | No se sabe
alemán | Del germánico | Del latín | No se sabe
euskera | No se sabe | Del latín | Del germánico
catalán | Del latín | Del germánico | No se sabe
> Español de América; Español de Canarias; Español de Murcia | El español es el mismo y cambia de un lugar a otro. | «%1» ¿De dónde es esta manera de hablar?
Ustedes se van en la guagua a ver a la abuela, mi niño. | Español de Canarias | Español de Murcia | Español de Aragón
Acho, qué bonico te ha quedado, zagal. | Español de Murcia | Español de Canarias | Español de América
Che, vos sabés que manejo el auto de mi papá. | Español de América | Español de Murcia | Español de Canarias
> x | Una lengua no es mejor que otra: cada una guarda una manera de mirar el mundo.
¿Qué lenguas cooficiales hay en España? | Catalán o valenciano, gallego, euskera y aranés | Solo gallego | Inglés y francés | Latín y griego
¿Qué es un dialecto? | La forma que toma una lengua en un lugar | Una lengua mal hablada | Un acento falso | Una lengua muerta
¿Qué es el seseo? | Pronunciar igual «casa» y «caza», con s | Hablar muy bajo | No pronunciar la h | Decir siempre sí
¿Es un error el seseo? | No, lo usan la mayoría de los hispanohablantes | Sí, muy grave | Solo en verano | Sí, siempre
¿Qué lengua aprenden de niñas más personas en el mundo? | El chino mandarín | El francés | El gallego | El italiano
¿Qué lengua se usa mucho para que se entiendan personas de países distintos? | El inglés | El latín | El euskera | El griego antiguo
El latín ya no lo aprende nadie de sus padres. ¿Qué clase de lengua es? | Una lengua muerta | Una lengua de signos | Un dialecto | Una lengua secreta
¿Qué escritura usa el ruso? | El alfabeto cirílico | El alfabeto griego | El braille | Los jeroglíficos
¿Hacia dónde se lee el árabe? | De derecha a izquierda | De izquierda a derecha | De abajo arriba | En círculos
¿Quién descifró los jeroglíficos gracias a la piedra de Rosetta? | Champollion | Cervantes | Colón | Braille
¿Quién inventó el sistema de puntos para leer con los dedos? | Louis Braille | Alexander Bell | Julio Verne | Isaac Peral
¿Qué lenguas de signos se usan en España? | La española y la catalana | Solo la inglesa | La universal | Ninguna
¿Por qué hay lenguas en peligro? | Porque los niños ya no las aprenden | Porque son difíciles | Porque son feas | Porque no tienen letras
¿Qué ayuda a que una lengua no desaparezca? | Hablarla, enseñarla y grabarla | Prohibirla | Guardarla en secreto | Cambiarle el nombre
En Paraguay se habla español y… | guaraní | japonés | ruso | catalán
En Perú y Bolivia, muchas personas hablan español y… | quechua | gallego | alemán | árabe
«Computadora», «ordenador». ¿Qué son? | Dos palabras correctas para lo mismo | Una bien y otra mal | Dos lenguas distintas | Dos aparatos distintos
Alguien dice que su lengua es «la más bonita». ¿Qué es eso? | Una opinión | Un dato | Una ley | Una noticia
¿En qué se nota que el español y el italiano son lenguas hermanas? | En que muchas palabras se parecen | En que se escriben al revés | En que no tienen vocales | En nada
¿Qué es una lengua materna? | La que aprendes primero, en casa | La que habla solo tu madre | La del colegio | La más antigua
¿Qué hace un traductor automático cuando no conoce una frase hecha? | Puede traducirla palabra por palabra y quedar absurda | Nada, siempre acierta | Se apaga | La cambia por un dibujo
«It's raining cats and dogs» es, palabra por palabra, «llueven gatos y perros». ¿Cómo se dice aquí? | Llueve a cántaros | Hay muchos animales | Ladran los gatos | Hace sol`,
  clasicos6: `
> Miguel de Cervantes; Lope de Vega; Homero; William Shakespeare; Julio Verne; Gustavo Adolfo Bécquer; Mary Shelley; Antonio Machado; Federico García Lorca | Una obra famosa casi siempre nos lleva a un nombre. | ¿Quién escribió «%1»?
La Odisea | Homero
Frankenstein | Mary Shelley
La vuelta al mundo en ochenta días | Julio Verne
El perro del hortelano | Lope de Vega
Campos de Castilla | Antonio Machado
La casa de Bernarda Alba | Federico García Lorca
El monte de las ánimas | Gustavo Adolfo Bécquer
Rinconete y Cortadillo | Miguel de Cervantes
Macbeth | William Shakespeare
> El Principito; Moby Dick; La isla del tesoro; Los viajes de Gulliver; Mujercitas; Robinson Crusoe; El libro de la selva; Drácula | Hay libros que se reconocen por una sola escena. | %1 ¿Qué libro es?
Un capitán persigue a una ballena blanca. | Moby Dick
Un muchacho encuentra un mapa y conoce a un pirata con una pierna. | La isla del tesoro
Un niño de otro planeta cuida una rosa. | El Principito
Un viajero despierta atado por personas diminutas. | Los viajes de Gulliver
Un niño crece entre lobos. | El libro de la selva
Cuatro hermanas crecen mientras su padre está en la guerra. | Mujercitas
Un conde vive de noche en un castillo de Transilvania. | Drácula
Un náufrago vive años en una isla. | Robinson Crusoe
> x | Un clásico es un libro que cada época vuelve a leer.
¿Qué convierte un libro en un clásico? | Que siga diciendo algo a lectores de otras épocas | Que sea muy gordo | Que tenga dibujos | Que sea caro
¿En qué siglo se publicó la primera parte del Quijote? | En el XVII | En el XV | En el XIX | En el XX
¿Qué fue el Siglo de Oro? | Una época de grandes escritores y pintores en España | Un año en que se encontró oro | Un libro | Una batalla
¿Cómo se llamaba la espada del Cid? | Tizona | Excalibur | Babieca | Dulcinea
¿Quién era Rocinante? | El caballo de don Quijote | El burro de Sancho | Un gigante | Un ventero
¿Qué le promete don Quijote a Sancho? | Ser gobernador de una ínsula | Un caballo nuevo | Un castillo en Murcia | Ser rey de España
¿Qué tienen en común el Cantar de mio Cid y la Odisea? | Son poemas largos sobre un héroe | Son comedias | Son novelas policiacas | Son del mismo autor
En «La vuelta al mundo en ochenta días», ¿qué hace Phileas Fogg? | Una apuesta | Una guerra | Un submarino | Un mapa del tesoro
¿Por qué firmaban algunas escritoras con nombre de hombre? | Porque a las mujeres les costaba más que las publicaran | Porque era más corto | Porque se equivocaban | Por ley de la moda
¿Qué novela de Mary Shelley inventa a un ser hecho por un científico? | Frankenstein | Drácula | Mujercitas | Moby Dick
Lees un clásico y no entiendes algunas palabras. ¿Qué te ayuda? | Las notas o una edición adaptada | Saltarte medio libro | Dejar de leer siempre | Inventarte el final
¿Qué es un libro anónimo, como el Lazarillo? | Uno del que no se sabe quién es el autor | Uno sin título | Uno sin páginas | Uno prohibido
El autor de «El Principito» era aviador. ¿Quién era? | Antoine de Saint-Exupéry | Julio Verne | Roald Dahl | Homero
¿Qué dos familias se odian en «Romeo y Julieta»? | Montescos y Capuletos | Quijotes y Panzas | Troyanos y griegos | Moros y cristianos`,
};
export const OYE6 = oye(`
Atención, viajeros: el vuelo a Lisboa embarca por la puerta doce. El de Oporto, que tenía la doce, pasa a la nueve. | ¿Por qué puerta sale el vuelo a Oporto? | Por la nueve | Por la doce | Por la diez | No sale
Atención, viajeros: el vuelo a Lisboa embarca por la puerta doce. El de Oporto, que tenía la doce, pasa a la nueve. | ¿Qué vuelo ha cambiado de puerta? | El de Oporto | El de Lisboa | Los dos | Ninguno
La reunión será el jueves. Bueno, no, que el jueves es fiesta: la dejamos para el día siguiente. | ¿Cuándo es la reunión? | El viernes | El jueves | El miércoles | El lunes
La reunión será el jueves. Bueno, no, que el jueves es fiesta: la dejamos para el día siguiente. | ¿Por qué se cambia? | Porque el jueves es fiesta | Porque llueve | Porque nadie puede | Porque el viernes es fiesta
Eva llegó antes que Leo, pero después que Nora. Omar fue el último. | ¿Quién llegó en primer lugar? | Nora | Eva | Leo | Omar
Eva llegó antes que Leo, pero después que Nora. Omar fue el último. | ¿Quién llegó justo antes que Omar? | Leo | Eva | Nora | Nadie
El dueño del bar asegura que nunca ha tenido una queja. El libro de reclamaciones, añade, lo perdió hace años. | ¿Qué insinúa quien lo cuenta? | Que sí hay quejas | Que el bar es perfecto | Que no hay clientes | Que el libro es caro
El dueño del bar asegura que nunca ha tenido una queja. El libro de reclamaciones, añade, lo perdió hace años. | ¿Qué falta en el bar? | El libro de reclamaciones | Las sillas | El dueño | La comida
No todas las serpientes son venenosas. En España, de trece especies, solo unas pocas pueden hacernos daño. | ¿Qué es verdad según el texto? | Que la mayoría no es peligrosa | Que todas tienen veneno | Que no hay serpientes en España | Que hay trece venenosas
No todas las serpientes son venenosas. En España, de trece especies, solo unas pocas pueden hacernos daño. | ¿Cuántas especies hay en España, según el texto? | Trece | Tres | Treinta | Pocas
La ley dice que los patinetes no pueden ir por la acera. Mi vecino opina que es una exageración. | ¿Qué parte es una opinión? | Que es una exageración | Que no van por la acera | Que hay patinetes | Que hay una ley
La ley dice que los patinetes no pueden ir por la acera. Mi vecino opina que es una exageración. | ¿Por dónde no pueden ir los patinetes? | Por la acera | Por la calzada | Por el carril bici | Por ningún sitio
Compré la bici por cien euros. Me gasté veinte en arreglarla y la vendí por ciento cincuenta. | ¿Ganó o perdió dinero? | Ganó treinta euros | Perdió veinte euros | Ganó cincuenta euros | Se quedó igual
Compré la bici por cien euros. Me gasté veinte en arreglarla y la vendí por ciento cincuenta. | ¿Cuánto gastó en total? | Ciento veinte euros | Cien euros | Veinte euros | Ciento cincuenta euros
Hoy hablamos con Inés Cano, que ha cruzado el desierto en bici. Inés, ¿qué echaste más de menos? El ruido de la lluvia. | ¿Qué clase de programa es? | Una entrevista | Un anuncio | Un cuento | El tiempo
Hoy hablamos con Inés Cano, que ha cruzado el desierto en bici. Inés, ¿qué echaste más de menos? El ruido de la lluvia. | ¿Qué echó de menos Inés? | Oír llover | La bici | La gente | El calor
Si reciclas una lata, ahorras la energía que gasta una tele encendida unas tres horas. | ¿Para qué se da el ejemplo de la tele? | Para que se entienda cuánta energía es | Para vender teles | Para que no veas la tele | Para contar un chiste
Si reciclas una lata, ahorras la energía que gasta una tele encendida unas tres horas. | ¿Qué quiere conseguir el mensaje? | Que reciclemos | Que compremos latas | Que apaguemos la luz | Que veamos la tele
Dice mi hermano que ordenó su cuarto. Debe de ser verdad, porque ahora no se puede abrir el armario. | ¿Qué hizo el hermano de verdad? | Lo metió todo en el armario | Lo ordenó con cuidado | Tiró el armario | No tocó nada
Dice mi hermano que ordenó su cuarto. Debe de ser verdad, porque ahora no se puede abrir el armario. | ¿Cómo habla quien lo cuenta? | Con ironía | Con miedo | Con pena | Con envidia
El plazo para apuntarse a la carrera terminó ayer, pero han dejado diez plazas para quien llegue hoy antes de las dos. | Es la una de la tarde de hoy. ¿Te puedes apuntar? | Sí, si quedan plazas | No, terminó ayer | Sí, seguro | No, abre mañana
El plazo para apuntarse a la carrera terminó ayer, pero han dejado diez plazas para quien llegue hoy antes de las dos. | ¿Cuántas plazas quedaban? | Diez | Dos | Doce | Ninguna
Unos dicen que el edificio nuevo da vida al barrio; otros, que tapa el sol. Yo solo sé que las palomas están encantadas. | ¿Qué opina quien habla? | No se pone de ningún lado | Que tapa el sol | Que da vida | Que hay que derribarlo
Unos dicen que el edificio nuevo da vida al barrio; otros, que tapa el sol. Yo solo sé que las palomas están encantadas. | ¿Qué crítica recibe el edificio? | Que quita luz | Que es pequeño | Que es ruidoso | Que tiene palomas
Llevaba veinte años viendo pasar trenes. El día que por fin se subió a uno, saludó a su propia casa desde la ventanilla. | ¿Dónde vivía? | Junto a la vía | En un tren | En el mar | Lejos de todo
Llevaba veinte años viendo pasar trenes. El día que por fin se subió a uno, saludó a su propia casa desde la ventanilla. | ¿Qué hizo por primera vez? | Viajar en tren | Mudarse | Ver un tren | Vender la casa
Los expertos no se ponen de acuerdo sobre cuándo se construyó la torre. Lo único seguro es que ya estaba en 1492. | ¿Qué se sabe con seguridad? | Que en 1492 ya existía | Quién la hizo | El día que se acabó | Que se construyó en 1492
Los expertos no se ponen de acuerdo sobre cuándo se construyó la torre. Lo único seguro es que ya estaba en 1492. | ¿Sobre qué discuten? | Sobre la fecha de la torre | Sobre su altura | Sobre su precio | Sobre su nombre
Señoras y señores diputados: con esta ley habrá menos ruido por la noche. Votar que no es votar contra el descanso. | ¿Qué quiere quien habla? | Que voten que sí | Que se vayan a dormir | Que hagan ruido | Que voten que no
Señoras y señores diputados: con esta ley habrá menos ruido por la noche. Votar que no es votar contra el descanso. | ¿Qué trampa hay en la última frase? | Hace creer que solo hay dos posturas | Da un dato falso | Insulta al público | Es una pregunta
Guarde este medicamento por debajo de veinticinco grados y no lo tome con el estómago vacío. | ¿Cuándo hay que tomarlo? | Después de comer algo | En ayunas | Solo de noche | Con mucho calor
Guarde este medicamento por debajo de veinticinco grados y no lo tome con el estómago vacío. | ¿Dónde no hay que dejarlo? | En un coche al sol | En un cajón fresco | En la nevera | En un armario a la sombra`);
// Lecturas de 6.º (niveles 11 y 12), con el formato de lecturas.js
export const LEE_11 = `
# Durante siglos nadie supo adónde iban las anguilas a tener sus crías. Hoy sabemos que cruzan el Atlántico hasta el mar de los Sargazos, a miles de kilómetros, y que mueren allí. Las crías, transparentes y diminutas, hacen el viaje de vuelta solas. Aun así, nadie ha visto todavía a una anguila poner huevos en ese mar.
¿Adónde van las anguilas a tener sus crías? | Al mar de los Sargazos | A los ríos de España | Al Mediterráneo | Al polo norte | «Cruzan el Atlántico hasta el mar de los Sargazos».
¿Qué sigue siendo un misterio? | Cómo ponen los huevos, porque nadie lo ha visto | De qué color son | Si saben nadar | Si vuelven las crías | «Nadie ha visto todavía a una anguila poner huevos en ese mar».
¿Qué quiere decir «aun así»? | A pesar de lo que ya sabemos | También | Por eso | Hace mucho tiempo | Une lo que se sabe con lo que todavía falta por saber.
# El primer día, la abuela de Hugo escribió su nombre con una letra enorme y torcida. Tenía setenta y un años. En la clase de adultos nadie se reía de nadie. En junio leyó en voz alta una carta de 1964, la que su hermano le había enviado desde Alemania. Hasta entonces se la habían contado siempre otros.
¿Por qué iba a clase la abuela? | Para aprender a leer y a escribir | Para enseñar | Para hacer amigos solamente | Para aprender alemán | Escribe su nombre con dificultad y en junio ya puede leer una carta.
¿Por qué es importante la carta? | Porque por fin pudo leerla ella misma | Porque era nueva | Porque tenía dinero | Porque la escribió Hugo | «Hasta entonces se la habían contado siempre otros».
¿Qué nos dice que el hermano escribiera desde Alemania en 1964? | Que seguramente se fue a trabajar allí | Que era alemán | Que estaba de vacaciones siempre | Que no la quería | En esos años muchos españoles emigraron a Alemania para trabajar.
# Se alquila isla. Diez metros de largo, ocho de ancho, una palmera. Vistas al mar por los cuatro lados. Silencio garantizado, salvo gaviotas. No hay luz, ni agua, ni vecinos. Ideal para personas que quieran pensar o para náufragos con experiencia. Solo se admiten visitas con barca propia.
¿Qué tipo de texto imita? | Un anuncio | Una noticia | Un poema | Un acta | Empieza por «Se alquila» y cuenta las ventajas.
¿Qué intenta el autor? | Hacernos sonreír | Alquilar la isla de verdad | Enseñar geografía | Dar miedo | «Náufragos con experiencia» es una broma.
¿Qué inconveniente presenta como si fuera normal? | Que no hay luz ni agua | Que hay una palmera | Que hay mar | Que es silenciosa | «No hay luz, ni agua, ni vecinos».`;
export const LEE_12 = `
# ¿Es justo que los videojuegos vendan cofres sorpresa? Pagas sin saber qué te toca, como en una tómbola, y muchos jugadores son menores. Las empresas responden que nadie está obligado a comprar. Es cierto; pero también lo es que esos cofres están pensados para que cueste mucho parar. Lo mínimo sería avisar de cuántas posibilidades hay de ganar.
¿Qué critica el texto? | La venta de cofres sorpresa a menores | Todos los videojuegos | Las tómbolas de los pueblos | A los padres | La pregunta del principio y las razones hablan de esos «cofres sorpresa».
¿Qué argumento de las empresas acepta el autor? | Que nadie está obligado a comprar | Que son baratos | Que son educativos | Que son secretos | Dice «es cierto», y después añade un «pero».
¿Qué propone al final? | Informar de las posibilidades de ganar | Prohibir los ordenadores | Comprar más cofres | Regalar los juegos | «Lo mínimo sería avisar».
# Yo soy la última hoja del árbol del patio. Las demás se fueron en octubre, unas bailando y otras de golpe. Un niño me mira cada mañana desde la ventana de sexto, cuando debería mirar la pizarra. Creo que ha apostado por mí. No quiero fallarle: hoy hay viento y me agarro.
¿Quién cuenta la historia? | Una hoja | Un niño | La maestra | El viento | «Yo soy la última hoja del árbol del patio».
¿Qué recurso usa el texto entero? | La personificación | La comparación con «como» | La rima | Las siglas | La hoja piensa, siente y habla como una persona.
¿Por qué se agarra la hoja? | Para no decepcionar al niño | Porque tiene frío | Porque quiere bailar | Porque se lo manda el árbol | «No quiero fallarle».
# En 1816 no hubo verano. En América nevó en junio, y en media Europa se perdieron las cosechas. La gente no sabía por qué. La causa estaba muy lejos: un año antes, el volcán Tambora, en Indonesia, había lanzado tanta ceniza que tapó parte de la luz del sol. Encerrada por el mal tiempo, una joven llamada Mary Shelley empezó a escribir «Frankenstein».
¿Cuál fue la causa del frío? | La ceniza de un volcán | Una guerra | Un eclipse | Un castigo | La ceniza del Tambora «tapó parte de la luz del sol».
¿Qué orden siguieron los hechos? | Volcán, frío, malas cosechas | Frío, volcán, novela | Novela, volcán, frío | Malas cosechas, volcán, frío | El volcán estalló «un año antes» del verano sin verano.
¿Qué enseña el texto? | Que algo muy lejano puede cambiarnos la vida | Que los volcanes son útiles | Que hay que escribir en verano | Que en Indonesia nieva | Un volcán de Asia cambió el tiempo y hasta la literatura en Europa.`;
// Frases para construir de 6.º, con el formato de ordenar.js
export const FRASES6 = `
=Si hubieras avisado, te habríamos guardado un sitio | Es una condición que ya no se puede cumplir.
=A pesar del cansancio, siguieron hasta la cumbre | «A pesar de» dice que eso no lo impidió.
=No creo que la tienda abra los domingos | «No creo que» expresa una duda y pide el subjuntivo.
=Cuanto antes empecemos, antes acabaremos la tarea | «Cuanto antes… antes» une dos cosas que dependen.
=El puente, construido en 1905, sigue en pie | Las comas encierran un dato que se añade.
=Me sorprendió que supieras la respuesta | «Que supieras la respuesta» es lo que sorprende.
=Tanto mi hermana como yo hablamos dos idiomas | «Tanto… como» suma dos personas.
=Por un lado es barato; por otro, dura muy poco | «Por un lado… por otro» compara lo bueno y lo malo.
=La exposición que visitamos ayer termina el jueves | «Que visitamos ayer» dice qué exposición es.
=Hazlo como te explicó la entrenadora | «Como» dice de qué manera.
=Se cerró la carretera debido a la nieve | «Debido a» da la causa.
=Aunque me lo jures, no me creo la excusa | «Aunque» dice que eso no cambia nada.
=Les pedimos que apaguen los teléfonos durante la función | Es una petición formal: habla de usted.
=El científico cuyo invento triunfó era murciano | «Cuyo invento» quiere decir que el invento es suyo.
=No dijo ni una palabra en todo el viaje | «Ni una» refuerza la negación.
=Es decir, tenemos que volver a empezar desde el principio | «Es decir» explica lo mismo de otra manera.
=Apenas llegó al andén, el tren cerró las puertas | «Apenas» quiere decir justo en ese momento.
=Ojalá hubiéramos traído la cámara | «Ojalá» expresa un deseo que no se cumplió.
=Esa pregunta me la han hecho muchas veces | «La» repite «esa pregunta».
=Quienes terminen el examen pueden salir al patio | «Quienes terminen el examen» es el sujeto.
=Así que decidimos volver por el camino antiguo | «Así que» presenta una consecuencia.
=En definitiva, la idea nos parece buena | «En definitiva» cierra un texto.
=Lo que más me gustó fue el final de la obra | «Lo que más me gustó» es de lo que se habla.
=Vendrá a la cena siempre que no tenga trabajo | «Siempre que» pone una condición.
=Dado que nadie se opone, se aprueba la propuesta | «Dado que» da la causa, en un tono formal.
=El problema es que no sabemos la verdad | «Que no sabemos la verdad» explica cuál es el problema.
=Salió sin que los demás se dieran cuenta | «Sin que» dice que algo no ocurrió.
=No llovía tanto como habían anunciado en la radio | «Tanto como» compara dos cantidades.
=Según el informe, la calidad del aire ha mejorado | «Según» dice de dónde sale la información.
=Me preguntaron dónde había comprado el sombrero | «Dónde» lleva tilde porque es una pregunta indirecta.`;
