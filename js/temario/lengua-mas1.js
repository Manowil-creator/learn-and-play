// Más preguntas de Lengua, 1.º y 2.º (v4.20), para que cada tema tenga al menos 40. Las junta lengua-mas.js, por la guía del tema.
// «> opción; opción; … | explicación | plantilla» abre un grupo y debajo van sus preguntas:
//   «pregunta | correcta»: las falsas salen de las opciones del grupo. Detrás puede llevar de una a tres falsas propias
//   y su propia explicación: es el sexto campo, o el que empieza por «= » si hay menos falsas.
//   Con plantilla, la línea trae solo el dato: %1 es lo de antes de «@» y %2 lo de después (sin @, el paréntesis se quita).
//   En la explicación, %c es la correcta y %w es %1 con el hueco relleno.
export const MAS1 = {
  vocales: `
> a; e; i; o; u | Se escribe «%w». Dila despacio y escucha la vocal. | ¿Qué falta en «%1»? (%2)
m_no@tiene cinco dedos | a
c_ma@para dormir | a
s_po@parece una rana | a
_la@la tiene el pájaro | a
p_n@se compra en la panadería | a
r_na@salta y croa | a
p_ra@fruta verde o amarilla | e
s_ta@crece en el bosque | e
n_ne@bebé | e
v_la@se enciende en la tarta | e
p_z@vive en el agua | e
r_y@lleva corona | e
p_e@tiene cinco dedos y un zapato | i
p_no@árbol con piñas | i
h_lo@para coser | i
p_so@casa en un edificio alto | i
l_ma@para las uñas | i
b_ca@para comer y hablar | o
l_bo@aúlla a la luna | o
m_to@tiene dos ruedas y motor | o
fl_r@crece en el jardín | o
g_ma@para borrar | o
t_ro@animal con cuernos | o
m_ro@pared | u
m_la@parecida a un burro | u
n_be@está en el cielo | u
p_ño@mano cerrada | u
_no@el primer número | u
r_ta@camino que se sigue | u`,
  pbd: `
> p; b; d | Es «%w». La p y la b se dicen juntando los labios; la d, con la lengua en los dientes. | ¿Qué falta en «%1»? (%2)
_anana@fruta amarilla de África y América | b
_arco@va por el mar | b
_esos@se dan con cariño | b
_urro@animal que rebuzna | b
_ufanda@para el cuello | b
ár_ol@tiene hojas | b
ca_allo@se monta en él | b
za_ato@va en el pie | p
_erro@dice guau | p
_an@para el bocadillo | p
_uerta@se abre y se cierra | p
_iedra@es muy dura | p
_incel@para pintar | p
_ez@vive en el agua | p
ca_a@la llevan los magos | p
mari_osa@vuela y tiene colores | p
_iruleta@caramelo con palo | p
ro_illa@está en la pierna | d
_ado@tiene seis caras | d
_inero@para comprar | d
_ucha@para lavarse de pie | d
co_o@se dobla en el brazo | d
hela_o@frío y dulce | d
rue_a@es redonda y gira | d
ensala_a@lleva lechuga y tomate | d
_elfín@animal listo del mar | d
_ragón@echa fuego en los cuentos | d
nu_o@se hace con una cuerda | d`,
  formar: `
> oveja; camino; cuchara; ventana; gusano; moneda; helado; patata; bufanda; cocina | Di las sílabas en otro orden hasta que suene una palabra: %c. | Ordena las sílabas: %1. ¿Qué palabra sale?
ja - o - ve | oveja
no - ca - mi | camino
ra - cu - cha | cuchara
na - ven - ta | ventana
sa - no - gu | gusano
da - mo - ne | moneda
la - he - do | helado
ta - pa - ta | patata
da - fan - bu | bufanda
na - co - ci | cocina
> rama; silla; pera; rana; coche; niño; vela; mano; foca; libro; queso | Di las sílabas en otro orden hasta que suene una palabra: %c. | Ordena las sílabas: %1. ¿Qué palabra sale?
lla - si | silla
ra - pe | pera
ma - ra | rama
na - ra | rana
che - co | coche
be - nu | nube
la - ve | vela
no - ma | mano
ca - fo | foca
bro - li | libro
so - que | queso
> mochila; tortuga; pepino; botella; jirafa; semana; araña; cabeza | Di las sílabas en otro orden hasta que suene una palabra: %c. | Ordena las sílabas: %1. ¿Qué palabra sale?
la - mo - chi | mochila
ga - tor - tu | tortuga
no - pe - pi | pepino
lla - bo - te | botella
fa - ji - ra | jirafa
na - se - ma | semana
ña - a - ra | araña
za - ca - be | cabeza`,
  cortesia: `
> Gracias; Perdón; Por favor; Buenas noches; ¡Felicidades!; De nada | Gracias, cuando te dan algo; perdón, si has molestado; por favor, para pedir.
Te dan un regalo. ¿Qué dices? | Gracias
Pisas a un niño sin querer. ¿Qué dices? | Perdón
Te vas a dormir. ¿Qué dices? | Buenas noches
Es el cumpleaños de tu amiga. ¿Qué le dices? | ¡Felicidades!
Una amiga te dice «gracias». ¿Qué contestas? | De nada
Rompes un vaso sin querer. ¿Qué dices? | Perdón
El conductor te deja subir al autobús. ¿Qué dices? | Gracias
¿Qué palabras mágicas usas para pedir algo? | Por favor
> Buenos días; Buenas tardes; Buenas noches; Hasta luego | Por la mañana, buenos días; después de comer, buenas tardes; de noche, buenas noches.
Son las nueve de la mañana. ¿Cómo saludas? | Buenos días
Son las cinco de la tarde. ¿Cómo saludas? | Buenas tardes
Está todo oscuro y vas a la cama. ¿Qué dices? | Buenas noches
Te vas del parque y volverás. ¿Qué dices? | Hasta luego | Perdón | Por favor | De nada
> Levanto la mano; Grito mucho; Me subo a la mesa; Tiro el lápiz | En clase se pide el turno para que se oiga a todos.
Quieres hablar en clase. ¿Qué haces? | Levanto la mano
La maestra pregunta y tú lo sabes. ¿Qué haces? | Levanto la mano
> Hablo bajito; Grito; Canto muy fuerte; Corro | Hay sitios donde se habla bajito para no molestar.
Estás en la biblioteca. ¿Qué haces? | Hablo bajito
Tu hermano pequeño duerme. ¿Qué haces? | Hablo bajito
> Espero a que acabe; Hablo a la vez; Le tapo la boca; Me tapo los oídos | Primero habla uno y después otro. Eso es respetar el turno.
Tu amigo está contando algo. Tú también quieres hablar. ¿Qué haces? | Espero a que acabe
Mamá habla por teléfono. Quieres decirle algo. ¿Qué haces? | Espero a que acabe
Quieres que te dejen un lápiz. ¿Qué dices? | ¿Me dejas un lápiz, por favor? | ¡Dámelo! | Es mío | Nada, lo cojo | Con «por favor» es más fácil que te ayuden.
Conoces a una niña nueva. ¿Qué le dices? | Hola, ¿cómo te llamas? | Adiós | Vete | Nada, me río | Saludar y preguntar el nombre es una buena manera de empezar.
Alguien se cae en el patio. ¿Qué dices? | ¿Te has hecho daño? | ¡Ja, ja! | ¡Quita! | Hasta mañana | Preguntar cómo está es ayudar.
No quieres más comida. ¿Qué dices? | No quiero más, gracias | ¡Puaj! | ¡Quítalo! | Nada, la tiro | Decir que no también se puede hacer con amabilidad.
No has oído a tu maestra. ¿Qué dices? | ¿Lo puede repetir, por favor? | ¿Eh? ¡Más alto! | Me da igual | ¡Calla! | Se pide que lo repita con educación.
Un niño habla muy despacio. ¿Qué haces? | Lo escucho con paciencia | Acabo sus frases | Me voy | Me río | Cada persona necesita su tiempo para hablar.
Tu amigo está triste. ¿Qué le dices? | ¿Quieres que te ayude? | No llores más, pesado | ¡Qué risa! | Adiós | Ofrecer ayuda le hace sentir mejor.
Entras en una tienda. ¿Qué dices primero? | Hola, buenas | ¡Quiero pan! | Adiós | Perdón | Al entrar se saluda.
¿Con qué se escucha mejor? | Mirando a quien habla | Jugando con el lápiz | Mirando al suelo | Hablando a la vez | Si miras a quien habla, te enteras mejor.
Quieres pasar y hay gente delante. ¿Qué dices? | ¿Me dejan pasar, por favor? | ¡Fuera! | Empujo | ¡Rápido! | Pedir paso con amabilidad funciona mejor.
Tu abuela te cuenta un cuento. Al acabar, ¿qué dices? | ¡Gracias, abuela! | ¡Por fin! | ¡Qué rollo! | Hola | Ha pasado un rato contigo: se dan las gracias.
Alguien llama a la puerta. ¿Qué se dice? | ¿Quién es? | ¡Fuera! | Gracias | Buen viaje | Antes de abrir se pregunta quién es, y abre un mayor.
Te ganan jugando. ¿Qué dices? | ¡Has jugado muy bien! | ¡Tramposo! | Ya no juego más | Lloro y grito | Felicitar a quien gana es jugar limpio.`,
  rimas: `
> a | Riman porque acaban igual: «%1» y «%c». | ¿Qué palabra rima con «%1»?
cama | rama | come | sol | mano
queso | beso | quita | leche | casa
jabón | tacón | jarra | agua | jamás
guitarra | jarra | música | gorro | tarro
mesa | fresa | silla | misa | plato
silla | ardilla | sello | mesa | suelo
pera | cera | perro | uva | pero
tomate | chocolate | tomillo | lechuga | rojo
conejo | espejo | coneja | zanahoria | campo
araña | montaña | arena | mosca | pared
sopa | copa | sapo | plato | caldo
ratita | bolita | rato | queso | gato
corona | mona | rey | cara | corre
cuento | viento | cuenta | libro | hada
nariz | feliz | cara | nata | ojo
pez | diez | agua | pie | paz
sol | col | luna | sal | día
pan | flan | pon | trigo | mesa
mono | trono | mano | árbol | mona
barco | charco | mar | barca | vela
nube | sube | cielo | nudo | lluvia
vaca | hamaca | leche | vela | toro
rosa | cosa | rosal | flor | risa
llave | nave | puerta | lluvia | lleva
caracol | girasol | casa | cara | lento
tambor | calor | música | tambo | palo
canción | corazón | canta | cantar | voz
castillo | anillo | castaña | rey | torre
gallina | cocina | gallo | huevo | gana
burro | churro | barro | vaca | burra
tela | abuela | hilo | tila | seda`,
  mayusculas: `
> 2; 3; 4; 5; 6 | Las palabras se separan con un espacio. Aquí hay %c. | ¿Cuántas palabras hay en «%1»?
Leo salta | 2
Mi perro corre mucho | 4
La luna brilla | 3
El oso come miel | 4
Papá lee | 2
Hoy es lunes | 3
Mi amiga vive en Lorca | 5
La niña bebe agua | 4
El tren va muy rápido | 5
Me gusta el pan con queso | 6
> Marta; niño; Murcia; pueblo; perro; Hugo; río; Rayo; ciudad | Los nombres de personas, animales y lugares empiezan con mayúscula.
¿Qué palabra se escribe siempre con mayúscula: el nombre de una niña o la palabra «niña»? | El nombre de la niña | La palabra «niña» | Ninguna | Las dos | Lucía, Marta, Eva… son nombres propios y llevan mayúscula.
¿Qué nombre de perro está bien escrito? | Rayo | rayo | rAyo | raYo | El nombre de un animal también empieza con mayúscula.
¿Qué nombre de niña está bien escrito? | Marta | marta | maRta | martA | Los nombres de personas empiezan con mayúscula.
¿Qué nombre de ciudad está bien escrito? | Cartagena | cartagena | carTagena | cartagenA | Los nombres de ciudades empiezan con mayúscula.
¿Qué palabra se escribe siempre con mayúscula? | Hugo | niño | primo | vecino | Hugo es el nombre de una persona.
¿Qué palabra se escribe siempre con mayúscula? | Lorca | pueblo | río | campo | Lorca es el nombre de una ciudad.
> x | Una frase empieza con mayúscula y acaba con punto.
¿Qué frase está bien escrita? | El pato nada. | el pato nada. | El pato nada | el pato nada
¿Qué frase está bien escrita? | Mi casa es grande. | mi casa es grande. | Mi casa es grande | mi casa es grande
¿Qué frase está bien escrita? | Eva come pera. | eva come pera. | Eva come pera | Eva come Pera
¿Qué frase está bien escrita? | Vamos al parque. | vamos al parque. | Vamos al parque | vamos al Parque
¿Qué frase está bien escrita? | Hoy llueve. | hoy llueve. | Hoy llueve | hoy Llueve
¿Qué frase está bien escrita? | Leo y Ana juegan. | leo y ana juegan. | Leo y ana juegan. | leo y Ana juegan.
> x | Primero quién y luego qué hace.
¿Qué frase está ordenada? | El gato salta. | Gato el salta. | Salta gato el. | El salta gato.
¿Qué frase está ordenada? | Mi mamá canta. | Mamá mi canta. | Canta mamá mi. | Mi canta mamá.
¿Qué frase está ordenada? | La rana salta mucho. | Rana la salta mucho. | Mucho rana la salta. | La mucho rana salta.
¿Qué frase está ordenada? | Un niño lee. | Niño un lee. | Lee niño un. | Un lee niño.
> x | Entre palabra y palabra se deja un hueco.
¿Qué frase tiene bien separadas las palabras? | La casa roja. | Lacasa roja. | La casaroja. | Laca sa roja.
¿Qué frase tiene bien separadas las palabras? | Mi gato duerme. | Migato duerme. | Mi gatoduerme. | Mi ga to duerme.
¿Qué frase tiene bien separadas las palabras? | El sol sale. | Elsol sale. | El solsale. | E l sol sale.
¿Con qué se acaba una frase? | Con un punto | Con una letra grande | Con un hueco | Con un número | El punto dice que la frase ha terminado.
La primera letra de una frase es… | grande: mayúscula | pequeña: minúscula | un número | un punto | La primera letra de la frase es mayúscula.`,
  caQui: `
> c; qu; k | Se escribe «%w». Con a, o, u va c: ca, co, cu. Con e, i va qu: que, qui. | ¿Qué falta en «%1»? (%2)
__asa@para vivir | c
__amino | c
__ola@la mueve el perro | c
__una@para el bebé | c
__uento | c
bo__a | c
va__a@da leche | c
fo__a | c
__ollar | c
es__oba | c
__orazón | c
__aracol | c
to__ar | c
eti__eta | qu
ra__eta | qu
má__ina | qu
bos__e | qu
pa__ete | qu
__itar | qu
a__í | qu
es__ina | qu
chi__illo | qu
mante__illa | qu
ban__eta | qu
cho__e | qu
__emar | qu
tran__ilo | qu
pelu__ería | qu
__inientos | qu
es__uela | c
sa__o | c`,
  digrafos: `
> ch; ll; ñ | Se escribe «%w». Dila en voz alta y escucha el sonido. | ¿Qué falta en «%1»? (%2)
_aqueta@para el frío | ch
_urro@con chocolate | ch
cu_ara@para la sopa | ch
le_uga@va en la ensalada | ch
_imenea@por ella sale el humo | ch
mo_ila@se lleva a la espalda | ch
cu_illo@para cortar | ch
o_o@el número 8 | ch
du_a@para lavarse de pie | ch
_orizo@va en el bocadillo | ch
col_ón@está en la cama | ch
an_oa@pez pequeño y salado | ch
_orar@cuando estás triste | ll
caba_o@tiene crines | ll
ga_o@canta por la mañana | ll
casti_o@tiene torres | ll
ani_o@va en el dedo | ll
cepi_o@para los dientes | ll
ardi_a@come nueces | ll
bote_a@para el agua | ll
rodi_a@está en la pierna | ll
ca_e@por ella pasan coches | ll
monta_a@es muy alta | ñ
u_a@está en el dedo | ñ
casta_a@fruto del otoño | ñ
pa_uelo@para la nariz | ñ
a_o@tiene doce meses | ñ
ca_a@para pescar | ñ
sue_o@lo tienes al dormir | ñ
ba_era@para bañarse | ñ`,
  unoVarios: `
> x | Si hay uno, la palabra no cambia. Si hay más de uno, se añade -s o -es.
Completa: «Dos ______» (nube) | nubes | nube | nubeses
Completa: «Tres ______» (árbol) | árboles | árbol | árbols
Completa: «Muchos ______» (pato) | patos | pato | patoes
Completa: «Cuatro ______» (silla) | sillas | silla | sillaes
Completa: «Cinco ______» (tren) | trenes | tren | trens
Completa: «Unos ______» (niño) | niños | niño | niñoes
Completa: «Una ______» (rana) | rana | ranas | ranaes
Completa: «Un ______» (balón) | balón | balones | balons
Completa: «Dos ______» (botón) | botones | botón | botóns
Completa: «Muchas ______» (hoja) | hojas | hoja | hojaes
Completa: «Tres ______» (ratón) | ratones | ratón | ratóns
Completa: «Seis ______» (huevo) | huevos | huevo | huevoes
Completa: «Una ______» (mesa) | mesa | mesas | mesaes
Completa: «Dos ______» (sol) | soles | sol | sols
¿Cuántos hay? «El perro» | Uno | Varios
¿Cuántos hay? «Los perros» | Varios | Uno
¿Cuántas hay? «Las niñas» | Varias | Una
¿Cuántas hay? «La flor» | Una | Varias`,
  accion1: `
> corre; ladra; nada; vuela; salta; duerme; canta | Lo que hace alguien es una acción.
¿Qué hace el pez en el agua? | nada
¿Qué hace el bebé en la cuna? | duerme
¿Qué hace la rana en la charca? | salta
¿Qué hace el avión por el cielo? | vuela
¿Qué hace quien está en un coro? | canta
> come; escribe; barre; abre; pinta; bebe; lee | La acción dice qué hace la persona.
«Marta ______ agua del vaso.» ¿Qué va? | bebe
«Leo ______ un cuento.» ¿Qué va? | lee
«Papá ______ el suelo con la escoba.» ¿Qué va? | barre
«Sara ______ la puerta con la llave.» ¿Qué va? | abre
«Hugo ______ su nombre con el lápiz.» ¿Qué va? | escribe
«Eva ______ sopa con la cuchara.» ¿Qué va? | come
«Nico ______ un sol con el pincel.» ¿Qué va? | pinta
> La abuela; El pan; Compra; La tienda | ¿Quién? pregunta por la persona o el animal que lo hace.
¿Quién compra? «La abuela compra pan.» | La abuela | El pan | Compra
¿Quién salta? «La rana salta en la charca.» | La rana | La charca | Salta
¿Quién duerme? «El gato duerme en el sofá.» | El gato | El sofá | Duerme
¿Quién conduce? «Marta conduce un autobús.» | Marta | Un autobús | Conduce
¿Quién llora? «El bebé llora mucho.» | El bebé | Mucho | Llora
> x | ¿Qué hace? pregunta por la acción.
¿Qué hace la niña? «La niña baila.» | Baila | La niña | Bonita
¿Qué hace papá? «Papá cocina arroz.» | Cocina | Papá | Arroz
¿Qué hace el pájaro? «El pájaro canta en el árbol.» | Canta | El pájaro | El árbol
¿Qué hace Hugo? «Hugo lava los platos.» | Lava | Hugo | Los platos
¿Cuál de estas palabras nombra una cosa? | Mesa | Correr | Azul | Comer | Una mesa es una cosa. Correr y comer son acciones.
¿Cuál de estas palabras nombra un animal? | Oso | Saltar | Verde | Leer | El oso es un animal.
¿Cuál de estas palabras nombra a una persona? | Marta | Mesa | Vaca | Cantar | Marta es el nombre de una niña.
¿Cuál es algo que se hace? | Leer | Libro | Azul | Niña | Leer es una acción: algo que se hace.
¿Cuál es algo que se hace? | Comer | Plato | Pan | Grande | Comer es una acción.
¿Cuál es algo que se hace? | Dormir | Cama | Noche | Blanda | Dormir es una acción.
«La ______ da leche.» ¿Qué va? | vaca | corre | verde | lee | Falta quién: un animal que da leche.
«El ______ ladra.» ¿Qué va? | perro | come | rojo | salta | Falta quién: el perro ladra.
«El ______ apaga el fuego.» ¿Qué va? | bombero | agua | corre | rojo | Falta quién: el bombero apaga el fuego.`,
  signos1: `
> Una pregunta; Una sorpresa; Una frase normal | ¿ ? para preguntar, ¡ ! para sorpresa o grito, y punto para contar algo.
«¿Quieres pan?» ¿Qué es? | Una pregunta
«¡Qué alto!» ¿Qué es? | Una sorpresa
«El pan está en la mesa.» ¿Qué es? | Una frase normal
«¿Dónde está mi gorra?» ¿Qué es? | Una pregunta
«¡Hemos ganado!» ¿Qué es? | Una sorpresa
«Mi perro es negro.» ¿Qué es? | Una frase normal
«¿Cuántos años tienes?» ¿Qué es? | Una pregunta
«¡Un regalo para mí!» ¿Qué es? | Una sorpresa
> ¿; ¡; . | Al principio de una pregunta va ¿ y al principio de una sorpresa, ¡.
«___Quién es?» ¿Qué falta al principio? | ¿
«___Qué susto!» ¿Qué falta al principio? | ¡
«___Vienes a jugar?» ¿Qué falta al principio? | ¿
«___Feliz cumpleaños!» ¿Qué falta al principio? | ¡
«___Dónde vives?» ¿Qué falta al principio? | ¿
«___Socorro!» ¿Qué falta al principio? | ¡
> ?; !; . | Al final de una pregunta va ?, al final de una sorpresa, ! y al final de lo demás, un punto.
«¿Qué hora es___» ¿Qué falta al final? | ?
«¡Qué bien___» ¿Qué falta al final? | !
«Me llamo Eva___» ¿Qué falta al final? | .
«¿Has comido___» ¿Qué falta al final? | ?
«¡Cuidado con el coche___» ¿Qué falta al final? | !
«La vaca come hierba___» ¿Qué falta al final? | .
> x | Una pregunta lleva ¿ delante y ? detrás.
¿Cuál es una pregunta? | ¿Tienes frío? | Tengo frío. | ¡Qué frío!
¿Cuál es una pregunta? | ¿Es tu perro? | Es mi perro. | ¡Qué perro!
¿Cuál pregunta algo? | ¿Quién canta? | Ana canta. | ¡Canta, Ana!
> x | La sorpresa y los gritos llevan ¡ delante y ! detrás.
¿Cuál dice sorpresa? | ¡Cuánta nieve! | Hay nieve. | ¿Hay nieve?
¿Cuál dice sorpresa? | ¡Qué rico! | Está rico. | ¿Está rico?
¿Cuál dirías gritando? | ¡Fuego! | Hay leña. | ¿Hay leña?
> x | Para contar algo sin gritar ni preguntar se pone un punto.
¿Cuál cuenta algo? | Mañana hay cole. | ¿Hay cole mañana? | ¡Mañana hay cole!
¿Cuál cuenta algo? | Vivo en un piso. | ¿Vives en un piso? | ¡Qué piso!
¿Qué frase está bien escrita? | ¿Dónde está Ana? | Dónde está Ana? | ¿Dónde está Ana | Dónde está Ana | En español la pregunta lleva dos signos: ¿ y ?.
¿Qué frase está bien escrita? | ¡Qué bonito! | Qué bonito! | ¡Qué bonito | Qué ¡bonito | La sorpresa lleva dos signos: ¡ y !.
¿Qué signos lleva «Tienes sed» si lo preguntas? | ¿ ? | ¡ ! | . | = Para preguntar: ¿Tienes sed?`,
  orden1: `
> x | Piensa qué se hace antes y qué se hace después.
Antes de ponerte los zapatos… | me pongo los calcetines | me quito los pies | me acuesto
Antes de cruzar la calle… | miro a los dos lados | cierro los ojos | corro mucho
Antes de comer… | me lavo las manos | me acuesto | friego los platos
Después de comer… | me lavo los dientes | pongo la comida a calentar | tengo más hambre
Después de bañarme… | me seco | me mojo | lleno la bañera
Después de jugar… | recojo los juguetes | saco los juguetes | compro los juguetes
Primero pelo el plátano. Después… | me lo como | lo planto | lo compro
Primero hago un dibujo. Después… | lo pinto de colores | saco una hoja en blanco | busco un lápiz
Primero abro el libro. Después… | leo | busco el libro | compro el libro
Primero sale el sol. Al final del día… | se hace de noche | es por la mañana | desayuno
> x | Lo primero es lo que pasa antes que lo demás.
De estas cosas, ¿cuál pasa primero? | Pongo agua en el vaso | Bebo el agua | Lavo el vaso
De estas cosas, ¿cuál pasa primero? | Me pongo el casco | Monto en bici | Guardo la bici
De estas cosas, ¿cuál pasa primero? | Me siento a la mesa | Como la sopa | Recojo el plato
De estas cosas, ¿cuál pasa primero? | Compro el helado | Me como el helado | Me limpio la boca
De estas cosas, ¿cuál pasa la última? | Apago las velas y como tarta | Hago la tarta | Pongo las velas
De estas cosas, ¿cuál pasa la última? | Me duermo | Me pongo el pijama | Me meto en la cama
De estas cosas, ¿cuál pasa la última? | El pájaro vuela | La pájara pone un huevo | El pájaro sale del huevo
> Primero; Después; Al final | Primero, lo que empieza; después, lo que sigue; al final, lo último.
¿Qué palabra dice que algo empieza? | Primero
¿Qué palabra dice que algo es lo último? | Al final
«______ me despierto. Después desayuno.» ¿Qué va? | Primero
«Primero corto el papel. ______ lo pego.» ¿Qué va? | Después | Primero | Ayer
«Primero subo, después juego y ______ me voy a casa.» ¿Qué va? | al final | primero | antes
> x | Di los números en el orden en que pasan las cosas.
Ordena: 1) como, 2) me lavo las manos. | 2, 1 | 1, 2
Ordena: 1) me despierto, 2) voy al cole. | 1, 2 | 2, 1
Ordena: 1) me calzo, 2) me pongo los calcetines. | 2, 1 | 1, 2
Ordena: 1) oruga, 2) mariposa. | 1, 2 | 2, 1
Ordena: 1) enciendo la vela, 2) apago la vela. | 1, 2 | 2, 1
Ordena: 1) me acuesto, 2) meriendo, 3) desayuno. | 3, 2, 1 | 1, 2, 3 | 2, 3, 1
Ordena: 1) lleno la bañera, 2) me baño, 3) me seco. | 1, 2, 3 | 3, 2, 1 | 2, 1, 3
Ordena: 1) la fruta cae, 2) sale la flor, 3) crece la fruta. | 2, 3, 1 | 1, 2, 3 | 3, 1, 2
> porque; y; pero | Porque dice la causa; y junta; pero dice algo que no esperas.
«Me río ______ el payaso es gracioso.» ¿Qué va? | porque | pero | o
«Como pan ______ queso.» ¿Qué va? | y | porque | pero
«Quiero un globo, ______ no quedan.» ¿Qué va? | pero | porque | o`,
  textos1: `
> Una lista; Una carta; Un cuento; Un cartel; Una receta; Una invitación | Fíjate en para qué sirve cada texto.
«Peras, arroz, jabón.» ¿Qué es? | Una lista
«Hola, tía: estoy en la playa. Un beso, Leo.» ¿Qué es? | Una carta
«Había una vez una niña que volaba.» ¿Qué es? | Un cuento
«SILENCIO.» Está en la pared. ¿Qué es? | Un cartel
«Corta el pan. Pon el queso. ¡A comer!» ¿Qué es? | Una receta
«Te invito a mi fiesta el domingo.» ¿Qué es? | Una invitación
«Lápiz, goma, tijeras.» ¿Qué es? | Una lista
«SALIDA.» Está encima de una puerta. ¿Qué es? | Un cartel
«Querida Ana: gracias por el libro. Hugo.» ¿Qué es? | Una carta
«Érase una vez un ratón que vivía en un zapato.» ¿Qué es? | Un cuento
> Un cuento; Una receta; Una carta; Una lista; Un cartel | Cada texto sirve para una cosa.
Quieres hacer un bizcocho. ¿Qué lees? | Una receta
Quieres imaginar una historia. ¿Qué lees? | Un cuento
Quieres contarle algo a tu primo, que vive lejos. ¿Qué escribes? | Una carta
Vas a comprar muchas cosas. ¿Qué escribes? | Una lista
Quieres que todos sepan que no se puede entrar. ¿Qué pones? | Un cartel
> x | Un cartel da un aviso corto que se entiende rápido.
En un cartel pone «PELIGRO». ¿Qué haces? | Tengo cuidado | Entro corriendo | Me pongo a jugar
En la puerta pone «EMPUJAR». ¿Qué haces? | La empujo | Tiro de ella | La pinto
En el parque pone «NO PISAR LAS FLORES». ¿Qué haces? | No las piso | Las piso | Las corto
En un cartel pone «SILENCIO». ¿Qué haces? | Me callo | Canto | Grito
En un cartel pone «BIBLIOTECA». ¿Qué hay allí? | Libros | Peces | Medicinas
En un cartel pone «PANADERÍA». ¿Qué venden? | Pan | Zapatos | Libros
En un cartel pone «FARMACIA». ¿Qué venden? | Medicinas | Pan | Juguetes
En un cartel pone «ZAPATERÍA». ¿Qué venden? | Zapatos | Pan | Flores
> x | Lee la invitación: dice qué, cuándo y dónde.
«Ven a mi fiesta el sábado, en el parque.» ¿Cuándo es? | El sábado | En el parque | Hoy
«Ven a mi fiesta el sábado, en el parque.» ¿Dónde es? | En el parque | El sábado | En el cole
«Fiesta de Eva. A las cinco, en su casa.» ¿De quién es la fiesta? | De Eva | De Leo | Del cole
«Fiesta de Eva. A las cinco, en su casa.» ¿A qué hora es? | A las cinco | A las dos | Por la noche
¿Qué pones al principio de una carta? | Querida abuela: | Fin | Adiós | Ingredientes | Se saluda a quien va a leerla.
¿Qué pones al final de una carta? | Tu nombre | Érase una vez | Tu comida | Nada | Así saben quién la ha escrito.
¿Cómo se escribe una lista? | Una cosa debajo de otra | Con un «érase una vez» | Con un saludo | Con un poema | Se apuntan las cosas, una detrás de otra.
¿Qué texto cuenta una historia inventada? | Un cuento | Una lista | Un cartel | Una receta | En los cuentos pasan cosas inventadas.`,
  cuentos1: `
> Un lobo; Una rana; Una bruja; Siete enanitos; Un zapato de cristal; Unas habichuelas | Son cuentos que se cuentan desde hace mucho tiempo.
¿Quién sopla las casas de los tres cerditos? | Un lobo
¿Qué animal es un príncipe encantado en un cuento? | Una rana
¿Con quién vive Blancanieves en el bosque? | Siete enanitos
¿Qué pierde Cenicienta en el baile? | Un zapato de cristal
¿Quién vive en la casita de chocolate de Hansel y Gretel? | Una bruja
¿Qué planta Juan para subir al castillo del gigante? | Unas habichuelas
> A su abuela; Un gato; Las botas; Un pato; Un ogro | Piensa en quién sale en cada cuento.
¿A quién va a ver Caperucita Roja? | A su abuela
¿En qué se convierte el patito feo? | En un cisne | En un pato gris | En una rana | En un pollo | Creció y era un cisne muy bonito.
¿De qué color es la capa de Caperucita? | Roja | Azul | Verde | Negra | Por eso la llaman Caperucita Roja.
¿Cuántos eran los cerditos del cuento? | Tres | Dos | Siete | Diez | El cuento se llama «Los tres cerditos».
¿De qué es la casa del cerdito que no se cae? | De ladrillo | De paja | De papel | De agua | El lobo sopla y sopla, pero el ladrillo aguanta.
¿Quién calza botas en un cuento? | Un gato | Un pez | Una vaca | Una nube | Es «El gato con botas».
¿Qué le crece a Pinocho cuando miente? | La nariz | El pelo | Un pie | La mano | Cada mentira hace más larga su nariz.
¿De qué está hecho Pinocho? | De madera | De agua | De papel | De nieve | Lo hizo un carpintero.
¿Quién gana la carrera, la liebre o la tortuga? | La tortuga | La liebre | Las dos | Ninguna | La liebre se durmió y la tortuga siguió sin parar.
> El principio; El final; El medio | Un cuento tiene principio, medio y final.
«Érase una vez un rey.» ¿Qué parte del cuento es? | El principio
«Y vivieron felices.» ¿Qué parte del cuento es? | El final
«Había una vez una oveja azul.» ¿Qué parte del cuento es? | El principio
«Colorín, colorado, este cuento se ha acabado.» ¿Qué parte es? | El final
> El personaje; El título; El dibujo; La página | El título es el nombre del cuento; los personajes, quienes salen en él.
¿Cómo se llama el nombre de un cuento? | El título
El lobo de un cuento es… | un personaje | un título | una página | una portada | Los personajes son quienes salen en el cuento.
¿Qué te ayuda a imaginar el cuento además de las palabras? | Los dibujos | El precio | El peso | La mesa | Los dibujos cuentan muchas cosas.
> x | Piensa en lo que ha pasado antes.
Un ratón ve un queso y tiene hambre. ¿Qué pasará? | Se lo comerá | Se pondrá un sombrero | Llegará el verano
La niña del cuento se pierde en el bosque. ¿Qué buscará? | El camino a casa | Un lápiz | Una nevera
El oso del cuento tiene mucho sueño. ¿Qué hará? | Se irá a dormir | Se irá a correr | Pondrá música
Un gigante del cuento está solo y triste. ¿Qué quiere? | Un amigo | Un paraguas | Un reloj
El dragón del cuento ayuda a todos. ¿Cómo es? | Bueno | Malo | Pequeño como un ratón
El zorro del cuento engaña a los demás. ¿Cómo es? | Tramposo | Sincero | Dormilón
> En los cuentos; En la vida real | En los cuentos pueden pasar cosas imposibles.
¿Dónde hablan los animales? | En los cuentos
¿Dónde hay alfombras que vuelan? | En los cuentos
¿Dónde vuelan los pájaros de verdad? | En la vida real
¿Qué personaje hace magia en los cuentos? | Un hada | Una mesa | Un tenedor | Una vaca | El hada tiene una varita mágica.`,
  adivinanzas: `
> El gato; La gallina; La vaca; El pez; La abeja; El elefante; La rana; El gallo; La jirafa; La araña | Junta todas las pistas: es un animal.
Digo miau y cazo ratones. ¿Quién soy? | El gato
Pongo huevos y digo cocorocó. ¿Quién soy? | La gallina
Doy leche y como hierba. ¿Quién soy? | La vaca
Vivo en el agua y nunca me ahogo. ¿Quién soy? | El pez
Hago miel y tengo un aguijón. ¿Quién soy? | La abeja
Soy enorme y tengo trompa. ¿Quién soy? | El elefante
Soy verde, salto y digo croac. ¿Quién soy? | La rana
Canto cuando sale el sol: ¡quiquiriquí! ¿Quién soy? | El gallo
Tengo el cuello más largo que nadie. ¿Quién soy? | La jirafa
Tengo ocho patas y hago una tela. ¿Quién soy? | La araña
> El plátano; La naranja; El huevo; La sandía; El helado; El pan; La sal | Junta todas las pistas: se come.
Soy amarillo, me pelas y les gusto a los monos. ¿Qué soy? | El plátano
Verde por fuera, roja por dentro y con pepitas. ¿Qué soy? | La sandía
Me haces zumo y mi color se llama como yo. ¿Qué soy? | La naranja
Blanco por fuera, amarillo por dentro, y me pone la gallina. ¿Qué soy? | El huevo
Estoy frío y me derrito si no me comes pronto. ¿Qué soy? | El helado
Salgo del horno y hago bocadillos. ¿Qué soy? | El pan
> El paraguas; La cama; La puerta; La silla; El espejo; El jabón; Los zapatos; El semáforo; La llave; El lápiz | Junta todas las pistas: es una cosa.
Me abres cuando llueve. ¿Qué soy? | El paraguas
Te acuestas encima de mí por la noche. ¿Qué soy? | La cama
Me abres para entrar en casa. ¿Qué soy? | La puerta
Tengo cuatro patas y te sientas en mí. ¿Qué soy? | La silla
Si me miras, te ves. ¿Qué soy? | El espejo
Hago espuma y te dejo limpio. ¿Qué soy? | El jabón
Vamos siempre de dos en dos y pisamos el suelo. ¿Qué somos? | Los zapatos
Tengo luz roja, amarilla y verde. ¿Qué soy? | El semáforo
Soy pequeña y abro puertas. ¿Qué soy? | La llave
Cuanto más escribo, más pequeño me hago. ¿Qué soy? | El lápiz
> La Luna; La lluvia; El viento; El arcoíris; Las estrellas; La nube | Junta todas las pistas: está en el cielo.
Salgo de noche y a veces soy redonda. ¿Qué soy? | La Luna
Caigo del cielo y mojo las calles. ¿Qué soy? | La lluvia
No me ves, pero muevo los árboles. ¿Qué soy? | El viento
Tengo siete colores y salgo con sol y lluvia. ¿Qué soy? | El arcoíris
Somos muchas y brillamos de noche. ¿Qué somos? | Las estrellas
Parezco algodón y floto en el cielo. ¿Qué soy? | La nube
> Los ojos; La nariz; Las manos; La lengua | Junta todas las pistas: es una parte del cuerpo.
Somos dos y contigo vemos todo. ¿Qué somos? | Los ojos
Estoy en medio de tu cara y huelo las flores. ¿Qué soy? | La nariz`,
  compuestas: `
> sacapuntas; paraguas; lavavajillas; abrelatas; rompeolas; cumpleaños; telaraña; tocadiscos; salvavidas; parasol; quitanieves; saltamontes | Las dos palabras se juntan en una sola: %c. | ¿Qué palabra sale de %1?
cumple + años | cumpleaños
salta + montes | saltamontes
abre + latas | abrelatas
quita + nieves | quitanieves
salva + vidas | salvavidas
tela + araña | telaraña
para + sol | parasol
lava + vajillas | lavavajillas
toca + discos | tocadiscos
rompe + olas | rompeolas
> x | Busca dos palabras que ya conozcas dentro de la larga.
¿Qué dos palabras hay en «paraguas»? | para y aguas | par y aguas | para y guantes | pan y agua
¿Qué dos palabras hay en «sacapuntas»? | saca y puntas | saco y punto | sala y puntas | saca y plumas
¿Qué dos palabras hay en «lavaplatos»? | lava y platos | lana y platos | lava y patos | lavo y pato
¿Qué dos palabras hay en «cumpleaños»? | cumple y años | cumple y baños | cuna y años | cumplo y paños
¿Qué dos palabras hay en «girasol»? | gira y sol | giro y sal | gira y col | jirafa y sol
¿Qué dos palabras hay en «saltamontes»? | salta y montes | salto y montón | sala y montes | sal y puentes
¿Qué dos palabras hay en «quitanieves»? | quita y nieves | quito y nueve | quita y nubes | quinta y nieves
¿Qué dos palabras hay en «espantapájaros»? | espanta y pájaros | espalda y pájaros | espanta y pasos | pan y pájaros
¿Qué dos palabras hay en «medianoche»? | media y noche | mesa y noche | media y leche | medio y coche
¿Qué dos palabras hay en «mediodía»? | medio y día | medio y tía | miedo y día | mes y día
> x | Dentro tiene dos palabras que también se usan solas.
¿Cuál está hecha con dos palabras? | paraguas | agua | lluvia | gotera
¿Cuál está hecha con dos palabras? | cumpleaños | años | fiesta | tarta
¿Cuál está hecha con dos palabras? | sacapuntas | lápiz | punta | goma
¿Cuál está hecha con dos palabras? | abrelatas | lata | abrir | cocina
¿Cuál está hecha con dos palabras? | telaraña | araña | tela | mosca
¿Cuál está hecha con dos palabras? | lavaplatos | plato | jabón | cuchara
> lavaplatos; paraguas; espantapájaros; sacapuntas; quitamanchas; rompecabezas; abrelatas; salvavidas; guardarropa | Las dos palabras de dentro te dicen para qué sirve.
¿Qué abre las latas? | abrelatas
¿Qué saca punta al lápiz? | sacapuntas
¿Qué asusta a los pájaros en el campo? | espantapájaros
¿Qué quita las manchas de la ropa? | quitamanchas
¿Qué te salva la vida en el agua? | salvavidas
¿Qué juego de piezas hace pensar mucho? | rompecabezas`,
  cz: `
> c; z; s | Se escribe «%w». Con e, i va c: ce, ci. Con a, o, u va z: za, zo, zu. | ¿Qué falta en «%1»? (%2)
__ereza | c
__inco | c
__esta@para llevar fruta | c
__iudad | c
__erdo | c
__epillo | c
__igüeña | c
__inturón | c
do__e | c
do__ena | c
prin__esa | c
ha__er | c
co__er@en la olla | c
lu__es | c
ve__ino | c
lan__ar | z
bra__o@acaba en la mano | z
cabe__a | z
man__ana | z
ta__a@para la leche | z
po__o@tiene agua en el fondo | z
pla__a | z
__anahoria | z
cal__ado | z
lechu__a | z
cora__ón | z
dul__e | c
on__e@el número 11 | c
ca__uela@para guisar | z
ba__ar@tienda con muchas cosas | z
me__clar | z
a__ul | z`,
  gu: `
> g; gu; j | Se escribe «%w». Con a, o, u va g: ga, go, gu. Con e, i va gu: gue, gui. | ¿Qué falta en «%1»? (%2)
__ota@de agua | g
__afas | g
__allina | g
__oma | g
la__o@agua rodeada de tierra | g
ami__o | g
pre__unta | g
bi__ote | g
tortu__a | g
le__umbre | g
__uante | g
ele__ante | g
jue__o | g
se__undo | g
__errero@lleva espada | gu
__iso | gu
__inda | gu
man__ito | gu
meren__e | gu
si__iente | gu
se__ir | gu
al__ien | gu
hambur__esa | gu
ho__ar@la casa | g
ma__o@hace trucos | g
ju__o@de naranja | g
al__odón | g
__iño@con un ojo | gu
__isante | gu
espa__eti@con tomate | gu`,
  puntos: `
> 1; 2; 3; 4 | Cada frase acaba en un punto. Aquí hay %c. | ¿Cuántas frases hay? «%1»
Tengo hambre. Voy a merendar. | 2
Mi hermana se llama Eva y tiene ocho años. | 1
Sale el sol. Canta el gallo. Me levanto. | 3
Abro la puerta. No hay nadie. | 2
El perro de mi vecina ladra mucho. | 1
Llego. Me siento. Abro el libro. Leo. | 4
Hoy es lunes. Tenemos música. Me gusta cantar. | 3
> 4; 5; 6; 7; 8 | Cuenta los huecos entre palabras: hay %c palabras. | ¿Cuántas palabras hay en «%1»?
El perro de Ana ladra | 5
Mañana iremos a la playa | 5
Mi hermano juega al fútbol los lunes | 7
La casa tiene tres ventanas | 5
En el árbol hay un nido grande | 7
Compro pan y leche | 4
Mi abuela me cuenta un cuento | 6
> x | Llevan mayúscula los nombres propios y la primera palabra de cada frase.
¿Qué palabra necesita mayúscula en «Mi perro se llama rayo»? | rayo | perro | llama | se
¿Qué palabra necesita mayúscula en «Vivo en cartagena»? | cartagena | vivo | en | Ninguna
¿Qué palabra necesita mayúscula en «Mañana viene hugo a casa»? | hugo | viene | casa | mañana
¿Qué palabra necesita mayúscula en «Mi tía vive en francia»? | francia | tía | vive | mi
¿Qué palabra necesita mayúscula en «Hoy llueve. mañana hará sol»? | mañana | llueve | hará | sol
¿Qué palabra necesita mayúscula en «El gato de sara es gris»? | sara | gato | gris | es
¿Qué palabra necesita mayúscula en «Fuimos al mar mediterráneo»? | mediterráneo | mar | fuimos | al
> x | Empieza con mayúscula, acaba con punto y los nombres propios llevan mayúscula.
¿Qué frase está bien escrita? | Ana vive en Murcia. | Ana vive en murcia. | ana vive en Murcia. | Ana vive en Murcia
¿Qué frase está bien escrita? | El río Segura es largo. | El río segura es largo. | El Río segura es largo. | el río Segura es largo.
¿Qué frase está bien escrita? | Mi gata se llama Luna. | Mi gata se llama luna. | Mi Gata se llama luna. | mi gata se llama Luna.
¿Qué frase está bien escrita? | Los lunes tengo inglés. | los lunes tengo inglés. | Los Lunes tengo inglés. | Los lunes tengo Inglés
¿Qué frase está bien escrita? | Pedro y Eva son primos. | Pedro y eva son primos. | pedro y Eva son primos. | Pedro Y Eva son primos.
> x | El punto va donde acaba una idea y empieza otra.
¿Dónde falta un punto? «Llueve mucho Cojo el paraguas» | Detrás de «mucho» | Detrás de «llueve» | Detrás de «cojo» | Detrás de «el»
¿Dónde falta un punto? «El bebé duerme No hagas ruido» | Detrás de «duerme» | Detrás de «bebé» | Detrás de «no» | Detrás de «hagas»
¿Dónde falta un punto? «Tengo un gato Es negro» | Detrás de «gato» | Detrás de «tengo» | Detrás de «un» | Detrás de «es»
> x | Entre palabra y palabra va un espacio, y ninguna se parte por la mitad.
¿Cuál está bien separada? | la niña salta | laniña salta | la ni ña salta | lani ña salta
¿Cuál está bien separada? | me gusta leer | megusta leer | me gus ta leer | me gustaleer
¿Cuál está bien separada? | un libro azul | unlibro azul | un li bro azul | un libroazul
¿Cuál está bien separada? | a la playa | ala playa | a laplaya | alaplaya`,
  nombres: `
> una persona; un animal; una cosa; un lugar | Los nombres sirven para llamar a personas, animales, cosas y lugares. | ¿Qué nombra la palabra «%1»?
maestra | una persona
tortuga | un animal
cuchara | una cosa
playa | un lugar
bombero | una persona
hormiga | un animal
martillo | una cosa
biblioteca | un lugar
abuelo | una persona
delfín | un animal
paraguas | una cosa
pueblo | un lugar
> Es un nombre propio; Es un nombre común | El propio nombra a uno en concreto y lleva mayúscula: Eva, Lorca. El común vale para todos: niña, ciudad. | «%1», ¿es un nombre propio o común?
Marta | Es un nombre propio
gato | Es un nombre común
Murcia | Es un nombre propio
montaña | Es un nombre común
Hugo | Es un nombre propio
vecina | Es un nombre común
España | Es un nombre propio
planeta | Es un nombre común
Mediterráneo | Es un nombre propio
> x | El nombre propio empieza con mayúscula y nombra a uno en concreto.
¿Cuál es un nombre propio? | Lorca | ciudad | calle | barrio
¿Cuál es un nombre propio? | Omar | alumno | niño | primo
¿Cuál es un nombre común? | perro | Rayo | Eva | Madrid
¿Cuál es un nombre común? | mar | Mediterráneo | España | Ana
En «Eva compra peras», ¿cuál es un nombre propio? | Eva | peras | compra | Ninguno
En «El perro corre por la playa», ¿qué palabra nombra un lugar? | playa | perro | corre | por
En «La doctora cura al niño», ¿qué palabra nombra un trabajo? | doctora | cura | niño | al
En «Hugo pinta un barco», ¿qué palabra nombra una cosa? | barco | pinta | Hugo | un
> x | Todas tienen que ser de la misma clase.
¿Qué grupo tiene solo nombres de personas? | Eva, Leo, Omar | Eva, mesa, Leo | Leo, correr, Eva | Omar, azul, Eva
¿Qué grupo tiene solo nombres de cosas? | silla, vaso, libro | silla, comer, libro | vaso, rojo, silla | libro, saltar, mesa
¿Qué grupo tiene solo nombres de lugares? | parque, cine, playa | parque, pez, cine | playa, leer, cine | cine, verde, parque
> x | Falta un nombre que tenga sentido en la frase.
«El ______ vuela muy alto.» ¿Qué nombre va? | águila | mesa | zapato | puente
«Leo escribe con el ______.» ¿Qué nombre va? | lápiz | vaso | queso | gato`,
  trabadas: `
> pl; bl; cl; fl; gl; pr; br; cr; fr; gr; tr; dr | Se escribe «%w». Dila despacio: suenan las dos letras juntas. | ¿Qué falta en «%1»? (%2)
__aya@para bañarse en el mar | pl
__anta@tiene hojas y raíz | pl
__átano@fruta amarilla | pl
__uma@la tiene un pájaro | pl
__anco@color de la nieve | bl
pue__o@más pequeño que una ciudad | bl
ta__a@trozo de madera plano | bl
__avo@se clava con un martillo | cl
__ase@donde están los alumnos | cl
__auta@se toca soplando | fl
__echa@se lanza con un arco | fl
i__esia@tiene campanas | gl
re__a@para hacer rayas rectas | gl
__imavera@estación de las flores | pr
__ofesor@enseña en el cole | pr
__azo@acaba en la mano | br
som__ero@va en la cabeza | br
__uja@vuela en una escoba | br
es__ibir@se hace con un lápiz | cr
__ema@se pone en la piel | cr
__ío@lo que hace en invierno | fr
co__e@caja con un tesoro | fr
__esa@fruta roja y pequeña | fr
__ande@lo contrario de pequeño | gr
ne__o@color del carbón | gr
__illo@insecto que canta de noche | gr
es__ella@brilla de noche | tr
__igo@con él se hace el pan | tr
pie__a@es dura y está en el suelo | dr
cua__ado@tiene cuatro lados iguales | dr`,
  textos: `
> Un diccionario; Una receta; Un poema; Un horario; Una noticia; Una carta; Unas instrucciones | Cada texto sirve para una cosa distinta.
Quieres montar un juguete nuevo. ¿Qué lees? | Unas instrucciones
Quieres cocinar lentejas. ¿Qué lees? | Una receta
Quieres saber qué ha pasado en tu ciudad. ¿Qué lees? | Una noticia
Quieres saber cuándo abre la piscina. ¿Qué lees? | Un horario
Quieres saber qué significa «ágil». ¿Qué usas? | Un diccionario
Quieres contarle tus vacaciones a tu abuela. ¿Qué escribes? | Una carta
Quieres aprender unos versos que riman. ¿Qué lees? | Un poema
> Una noticia; Un cuento; Una receta; Una carta; Un cartel; Un poema; Unas instrucciones; Un menú | Fíjate en cómo empieza y en qué cuenta.
«Ayer se inauguró un parque nuevo en Lorca.» ¿Qué es? | Una noticia
«Primero, coloca las ruedas. Después, aprieta los tornillos.» ¿Qué es? | Unas instrucciones
«La luna blanca / duerme en su barca.» ¿Qué es? | Un poema
«Primer plato: sopa. Segundo plato: pescado. Postre: fruta.» ¿Qué es? | Un menú
«Hace mucho tiempo, en un país lejano, vivía un rey sin corona.» ¿Qué es? | Un cuento
«PISO MOJADO. TENGA CUIDADO.» ¿Qué es? | Un cartel
«Querido Omar: Te escribo desde la montaña.» ¿Qué es? | Una carta
«Ingredientes: 200 gramos de harina, tres huevos y azúcar.» ¿Qué es? | Una receta
> El saludo; La despedida; La firma; La fecha | Una carta lleva fecha, saludo, lo que cuentas, despedida y firma.
En una carta, «Querida prima:» es… | El saludo
En una carta, «Un abrazo muy fuerte» es… | La despedida
En una carta, el nombre de quien escribe, al final, es… | La firma
En una carta, «Murcia, 3 de mayo» es… | La fecha
> Los ingredientes; Los pasos; El título | Una receta dice qué hace falta y qué hay que hacer.
En una receta, «dos huevos y un vaso de leche» son… | Los ingredientes
En una receta, «bate los huevos y ponlos en la sartén» son… | Los pasos
En una receta, «Tortilla francesa» es… | El título
> x | Lee el texto y busca el dato.
«Biblioteca: abierta de 10 a 2.» ¿Puedes ir a las 11? | Sí | No
«Biblioteca: abierta de 10 a 2.» ¿Puedes ir a las 5? | No | Sí
«Excursión el martes. Traer agua y gorra.» ¿Qué hay que llevar? | Agua y gorra | Un paraguas | Un libro | Nada
«Excursión el martes. Traer agua y gorra.» ¿Qué día es? | El martes | El jueves | El lunes | Hoy
«Se ha perdido un gato gris. Se llama Humo.» ¿Qué se busca? | Un gato | Un humo gris | Un perro | A una niña
«Se ha perdido un gato gris. Se llama Humo.» ¿De qué color es? | Gris | Negro | Blanco | Marrón
«Cine de verano. Entrada: 3 euros.» ¿Cuánto cuesta? | 3 euros | Es gratis | 5 euros | 30 euros
¿Quién recibe una carta? | A quien va escrita | Quien la firma | El cartero, siempre | Nadie | El destinatario es la persona a la que se escribe.
¿Dónde lees las noticias? | En un periódico | En una receta | En un diccionario | En un menú | El periódico cuenta lo que pasa cada día.
En un diccionario, ¿cómo están ordenadas las palabras? | Por orden alfabético | De cortas a largas | Por colores | Sin orden | Así se encuentran rápido.
¿Para qué sirve un cartel? | Para avisar a mucha gente | Para contar un secreto | Para guardar comida | Para dormir | Un cartel se ve de lejos y se lee rápido.`,
  campos: `
> frutas; animales; ropa; muebles; colores; herramientas; juguetes; transportes; deportes; instrumentos | Todas son de la misma clase: %c. | «%1» son…
pera, uva y melón | frutas
vaca, pez y loro | animales
falda, camisa y calcetín | ropa
mesa, silla y armario | muebles
verde, rosa y gris | colores
martillo, sierra y alicates | herramientas
muñeca, peonza y cometa | juguetes
tren, barco y avión | transportes
tenis, natación y fútbol | deportes
piano, guitarra y flauta | instrumentos
> x | Tres son de la misma clase y una no.
¿Qué palabra sobra: gato, perro, vaso, vaca? | vaso | gato | perro | vaca
¿Qué palabra sobra: rojo, mesa, azul, verde? | mesa | rojo | azul | verde
¿Qué palabra sobra: plato, vaso, tenedor, nube? | nube | plato | vaso | tenedor
¿Qué palabra sobra: mano, pie, zapato, rodilla? | zapato | mano | pie | rodilla
¿Qué palabra sobra: enero, martes, mayo, abril? | martes | enero | mayo | abril
¿Qué palabra sobra: maestra, médico, bombero, tortuga? | tortuga | maestra | médico | bombero
¿Qué palabra sobra: rosa, margarita, clavel, zanahoria? | zanahoria | rosa | margarita | clavel
¿Qué palabra sobra: cine, teatro, cuchara, museo? | cuchara | cine | teatro | museo
¿Qué palabra sobra: tío, abuela, primo, balón? | balón | tío | abuela | primo
¿Qué palabra sobra: pan, sofá, queso, jamón? | sofá | pan | queso | jamón
> jueves; mosca; lechuga; bufanda; tenedor; abuelo; abril; triángulo; otoño; pie | Busca la que es de la misma clase que las otras. | ¿Qué palabra va con %1?
lunes, martes y viernes | jueves
marzo, junio y agosto | abril
hormiga, abeja y mosquito | mosca
tomate, pepino y zanahoria | lechuga
gorro, guantes y abrigo | bufanda
cuchara, cuchillo y cucharón | tenedor
padre, tía y hermana | abuelo
círculo, cuadrado y rectángulo | triángulo
primavera, verano e invierno | otoño
mano, codo y rodilla | pie
> La cocina; El baño; El colegio; El mar; El campo | Todas se encuentran en el mismo sitio.
¿Dónde van juntos la sartén, la olla y la nevera? | La cocina
¿Dónde van juntos la toalla, el jabón y la ducha? | El baño
¿Dónde van juntos la pizarra, la maestra y el recreo? | El colegio
¿Dónde van juntos las olas, los peces y los barcos? | El mar`,
  tiposFrase: `
> Pregunta; Exclamación; Orden; Negación | ¿ ? es pregunta; ¡ !, exclamación; la orden manda hacer algo; la negación dice que no. | ¿Qué tipo de frase es «%1»?
¿Dónde está el perro? | Pregunta
¡Qué susto me has dado! | Exclamación
Recoge tus juguetes. | Orden
No tengo sueño. | Negación
¿Cuándo es tu cumpleaños? | Pregunta
¡Qué tarta tan rica! | Exclamación
Lávate las manos. | Orden
Leo no quiere sopa. | Negación
¿Te gusta el helado? | Pregunta
¡Cuánta gente hay! | Exclamación
Abre la ventana. | Orden
Nunca como cebolla. | Negación
> x | La negación dice que algo no es o no pasa: no, nunca, nadie, nada.
¿Qué frase dice que NO? | Eva no ha venido. | Eva ha venido. | ¿Ha venido Eva? | ¡Ha venido Eva!
¿Qué frase dice que NO? | Nadie abrió la puerta. | Todos abrieron la puerta. | ¿Quién abrió la puerta? | Abre la puerta.
¿Qué frase dice que NO? | Nunca llego tarde. | Siempre llego pronto. | ¿Llego tarde? | ¡Llego tarde!
> x | Una orden le dice a alguien lo que tiene que hacer.
¿Qué frase es una orden? | Siéntate en la silla. | La silla es nueva. | ¿Es tuya la silla? | ¡Qué silla!
¿Qué frase es una orden? | Escucha a tu hermana. | Tu hermana habla. | ¿Quién habla? | Mi hermana no habla.
¿Qué frase es una orden? | Ven aquí. | Ya viene. | ¿Viene? | No viene.
> x | La pregunta y la exclamación llevan dos signos, uno delante y otro detrás.
¿Qué frase está bien escrita? | ¿Tienes hambre? | Tienes hambre? | ¿Tienes hambre | Tienes ¿hambre?
¿Qué frase está bien escrita? | ¡Vamos a la playa! | Vamos a la playa! | ¡Vamos a la playa | Vamos ¡a la playa
¿Qué frase está bien escrita? | ¿Quién ha llamado? | Quién ha llamado? | ¿Quién ha llamado | ¡Quién ha llamado?
> x | En una lista se pone coma entre las cosas, y «y» antes de la última.
¿Qué frase lleva bien la coma? | Tengo perro, gato y pez. | Tengo, perro gato y pez. | Tengo perro gato, y pez. | Tengo perro gato y, pez.
¿Qué frase lleva bien la coma? | Vienen Ana, Leo y Eva. | Vienen, Ana Leo y Eva. | Vienen Ana Leo, y Eva. | Vienen Ana Leo y, Eva.
¿Qué frase lleva bien la coma? | Es rojo, verde y azul. | Es, rojo verde y azul. | Es rojo verde, y azul. | Es rojo verde y, azul.
> ,; y; . | Coma entre las cosas de la lista, «y» antes de la última y punto al final.
Completa la lista: «Compro pan___ leche y huevos.» | ,
Completa la lista: «Me gustan el rojo, el azul ___ el verde.» | y | . | ¿
Completa la lista: «Tengo tijeras, goma y lápiz___» | .
> x | Cambia la frase: mismo tema, otro tipo.
¿Cómo se pregunta «Hugo tiene un perro»? | ¿Tiene Hugo un perro? | ¡Hugo tiene un perro! | Hugo no tiene un perro. | Ten un perro, Hugo.
¿Cómo se niega «Me gusta el pescado»? | No me gusta el pescado. | ¿Me gusta el pescado? | ¡Me gusta el pescado! | Come pescado.
¿Cómo se niega «Hoy llueve»? | Hoy no llueve. | ¿Hoy llueve? | ¡Hoy llueve! | Mañana llueve.
¿Qué signos lleva «Qué alegría» si lo dices muy contento? | ¡ ! | ¿ ? | . | = Las emociones fuertes llevan exclamación.
¿Qué signos lleva «Cómo estás» si lo preguntas? | ¿ ? | ¡ ! | . | = Las preguntas llevan ¿ y ?.`,
  mn: `
> m; n | Se escribe «%w». Delante de p y de b siempre va m; delante de las demás letras, n. | ¿Qué falta en «%1»? (%2)
bo__ba@explota | m
ca__biar | m
co__prar | m
te__blar | m
ti__bre | m
no__bre | m
ha__bre | m
lá__para | m
ma__zana | n
pi__tar | n
gua__te | n
pla__ta | n
me__ta@planta que huele bien | n
ce__tro | n
bla__co | n
le__gua | n
mu__do | n
a__tes | n
ve__tana | n
relá__pago | m
sie__pre | m
eje__plo | m
cu__pleaños | m
tro__peta | m
tra__polín | m
i__posible | m
co__tento | n
e__fermo | n
co__vento | n
i__vitar | n
ca__guro | n
ca__pamento | m`,
  rr: `
> r; rr | Se escribe «%w». Entre vocales, el sonido fuerte es rr y el suave, r. Al principio de palabra, siempre r. | ¿Qué falta en «%1»? (%2)
ca__o@de la compra | rr
co__er@muy deprisa | rr
go__a@para el sol | rr
ce__ado@con llave | rr
a__oz@con leche | rr
te__emoto | rr
bo__ador@de la pizarra | rr
ba__iga | rr
ja__a@de agua | rr
pi__ata | r
ma__inero | r
co__azón | r
o__eja | r
pája__o | r
__ueda | r
__ey | r
__ojo | r
__ío | r
__opa | r
__egalo | r
son__isa | r
al__ededor | r
Is__ael | r
ji__afa | r
a__ena | r
ca__acol | r
ca__amelo | r
ba__o@para hacer vasijas | rr
hie__o@un metal | rr
a__iba@no abajo | rr`,
  comoEs: `
> bonito; bonita; bonitos; bonitas | La palabra que dice cómo es cambia con el nombre: uno o varios, masculino o femenino.
Completa: «Tengo un reloj muy ______.» | bonito
Completa: «Llevas una falda muy ______.» | bonita
Completa: «¡Qué zapatos tan ______!» | bonitos
Completa: «Son unas canciones muy ______.» | bonitas
> pequeño; pequeña; pequeños; pequeñas | Tiene que ir igual que el nombre: uno o varios, masculino o femenino.
Completa: «La hormiga es ______.» | pequeña
Completa: «El ratón es ______.» | pequeño
Completa: «Las llaves son ______.» | pequeñas
Completa: «Los botones son ______.» | pequeños
> amarillo; amarilla; amarillos; amarillas | Los colores también cambian con el nombre: un limón amarillo, unas flores amarillas.
Completa: «El limón es ______.» | amarillo
Completa: «La yema del huevo es ______.» | amarilla
Completa: «Los pollitos son ______.» | amarillos
Completa: «Las margaritas son blancas y ______.» | amarillas
> x | Piensa en cómo es de verdad.
¿Qué palabra dice cómo es una piedra? | dura | tirar | montaña | suelo
¿Qué palabra dice cómo es el fuego? | caliente | quemar | bombero | leña
¿Qué palabra dice cómo es una tortuga? | lenta | caparazón | caminar | playa
¿Qué palabra dice cómo es el azúcar? | dulce | café | comer | cucharada
¿Qué palabra dice cómo es un elefante? | enorme | trompa | selva | beber
¿Qué palabra dice cómo es una almohada? | blanda | dormir | cama | noche
¿Qué palabra dice cómo es el mar? | salado | nadar | barco | pez
¿Qué palabra dice cómo es una bufanda? | suave | cuello | abrigar | invierno
> x | Busca la palabra que dice cómo es.
En «La niña alta corre», ¿qué palabra dice cómo es la niña? | alta | niña | corre | la
En «Leo tiene el pelo rizado», ¿qué palabra dice cómo es el pelo? | rizado | pelo | tiene | Leo
En «El agua está fría», ¿qué palabra dice cómo está el agua? | fría | agua | está | el
En «Vimos un perro negro», ¿qué palabra dice cómo es el perro? | negro | perro | vimos | un
En «Mi abuela es divertida», ¿qué palabra dice cómo es la abuela? | divertida | abuela | mi | es
En «Compré unas botas nuevas», ¿qué palabra dice cómo son las botas? | nuevas | botas | compré | unas
En «El camino largo cansa», ¿qué palabra dice cómo es el camino? | largo | camino | cansa | el
> x | Describir es decir cómo es alguien o algo.
¿Qué frase describe cómo es alguien? | Eva es morena y lleva gafas. | Eva viene mañana. | ¿Dónde está Eva? | Eva, ven.
¿Qué frase describe cómo es algo? | Mi mochila es verde y grande. | Coge la mochila. | ¿Y mi mochila? | He perdido la mochila.
¿Qué frase describe a un animal? | El búho tiene ojos redondos. | El búho se ha ido. | ¿Has visto un búho? | ¡Un búho!
> x | El nombre y la palabra que dice cómo es van a la par.
¿Qué frase está bien? | La casa blanca es mía. | La casa blanco es mía. | La casa blancas es mía. | La casas blanca es mía.
¿Qué frase está bien? | Los coches rojos corren. | Los coches rojo corren. | Los coche rojos corren. | Los coches rojas corren.
¿Qué frase está bien? | Tengo unas tijeras nuevas. | Tengo unas tijeras nueva. | Tengo unas tijeras nuevos. | Tengo una tijeras nuevas.
¿Qué frase está bien? | El niño contento canta. | El niño contenta canta. | El niño contentos canta. | Los niño contento canta.
¿Qué frase está bien? | Mis manos están sucias. | Mis manos están sucios. | Mis manos están sucia. | Mis mano están sucias.`,
  cuando: `
> Antes; Ahora mismo; Después | Pintó ya pasó; pinta pasa ahora; pintará pasará después. | «%1» ¿Cuándo pasa?
Hugo saltó la valla. | Antes
Hugo salta la valla. | Ahora mismo
Hugo saltará la valla. | Después
Mañana iremos al cine. | Después
Ayer fuimos al cine. | Antes
Mira, la abuela canta. | Ahora mismo
Compré un helado. | Antes
Compraré un helado. | Después
> canto; cantas; canta; cantamos; cantan | Yo canto, tú cantas, él o ella canta, nosotros cantamos, ellos cantan.
«Yo ______ en la ducha.» ¿Qué va? | canto
«Tú ______ muy bien.» ¿Qué va? | cantas
«Marta ______ en el coro.» ¿Qué va? | canta
«Nosotros ______ en la fiesta.» ¿Qué va? | cantamos
«Los pájaros ______ al amanecer.» ¿Qué va? | cantan
> como; comes; come; comemos; comen | Yo como, tú comes, ella come, nosotros comemos, ellos comen.
«Yo ______ fruta en el recreo.» ¿Qué va? | como
«Mi hermana ______ yogur.» ¿Qué va? | come
«Las vacas ______ hierba.» ¿Qué va? | comen
«Leo y yo ______ juntos.» ¿Qué va? | comemos
> pinté; pinto; pintaré; pintar | Ayer pinté, ahora pinto, mañana pintaré.
«Ayer ______ un dragón.» ¿Qué va? | pinté
«Mañana ______ otro dragón.» ¿Qué va? | pintaré | pinté | pintar | pintaba
«En este momento ______ un castillo.» ¿Qué va? | pinto | pinté | pintar | pintaba
> fuimos; vamos; iremos; ir | Ayer fuimos, hoy vamos, mañana iremos.
«El verano pasado ______ a Cartagena.» ¿Qué va? | fuimos
«El próximo verano ______ a la montaña.» ¿Qué va? | iremos | fuimos | ir | íbamos
> Ayer; Ahora; Mañana | Mira la acción: si ya pasó, ayer; si pasa en este momento, ahora; si pasará, mañana.
«______ jugaré contigo.» ¿Qué va? | Mañana | Ayer | Anoche
«______ jugué contigo.» ¿Qué va? | Ayer
«______ estoy jugando contigo.» ¿Qué va? | Ahora
> x | La acción dice qué hace alguien.
En «El perro busca un hueso», ¿qué palabra dice qué hace? | busca | perro | hueso | un
En «Mi tía escribe una carta», ¿qué palabra dice qué hace? | escribe | tía | carta | mi
En «Los niños saltan la cuerda», ¿qué palabra dice qué hacen? | saltan | niños | cuerda | la
En «Hugo lee en la cama», ¿qué palabra dice qué hace? | lee | Hugo | cama | en
¿Qué palabra es una acción? | dibujar | dibujo | lápiz | bonito
¿Qué palabra es una acción? | comer | comida | plato | rico
¿Qué palabra es una acción? | bailar | baile | música | alegre
¿Qué palabra es una acción? | escuchar | oreja | radio | alto`,
  enlaces: `
> y; o; pero; porque; cuando | Y suma; o da a elegir; pero dice algo que no esperas; porque da la causa; cuando dice el momento.
«Me duele la tripa ______ he comido mucho.» ¿Qué va? | porque | pero | o | ni
«Quiero un helado, ______ no tengo dinero.» ¿Qué va? | pero | porque | o | cuando
«¿Vienes ______ te quedas?» ¿Qué va? | o | pero | porque | cuando
«Llevo gorra ______ gafas de sol.» ¿Qué va? | y | pero | porque | cuando
«Estoy contento ______ es mi cumpleaños.» ¿Qué va? | porque | pero | o | ni
«Es pequeño, ______ corre mucho.» ¿Qué va? | pero | porque | o | cuando
«¿Prefieres el rojo ______ el azul?» ¿Qué va? | o | pero | porque | cuando
«Tengo un hermano ______ una hermana.» ¿Qué va? | y | pero | porque | cuando
«Llevo paraguas ______ llueve mucho.» ¿Qué va? | porque | pero | o | ni
«Lo busqué mucho, ______ no lo encontré.» ¿Qué va? | pero | porque | o | cuando
> Primero; Después; Al final | Primero, para empezar; después, para seguir; al final, para acabar.
«______ me quito el abrigo y después me siento.» ¿Qué va? | Primero
«Primero bato los huevos. ______ los echo en la sartén.» ¿Qué va? | Después | Primero | Ayer
«Subimos, bajamos y, ______, volvimos a casa.» ¿Qué va? | al final | primero | antes
> x | Fíjate en lo que tiene que pasar antes para que pase lo otro.
«Antes de salir, cerré la ventana.» ¿Qué pasó primero? | Cerré la ventana | Salí | Pasó todo a la vez
«Después de cenar, leímos un cuento.» ¿Qué pasó primero? | Cenamos | Leímos | Pasó todo a la vez
«Se puso el casco y montó en la bici.» ¿Qué pasó primero? | Se puso el casco | Montó en la bici | Se bajó
«Cuando acabó la película, aplaudimos.» ¿Qué pasó primero? | Acabó la película | Aplaudimos | Nos fuimos a casa
«Me dormí después de apagar la luz.» ¿Qué pasó primero? | Apagué la luz | Me dormí | Pasó todo a la vez
Para hacer un bocadillo, ¿cuál de estas cosas va primero? | Abrir el pan | Poner el queso | Cerrar el pan | Comerlo
Para plantar una semilla, ¿cuál de estas cosas va primero? | Hacer un agujero | Meter la semilla | Taparla | Regarla
Para mandar una carta, ¿cuál de estas cosas va primero? | Escribirla | Meterla en el sobre | Echarla al buzón | Pegar el sello
Para mandar una carta, ¿cuál de estas cosas va la última? | Echarla al buzón | Escribirla | Meterla en el sobre | Pegar el sello
> x | Di los números en el orden en que pasan las cosas.
Ordena: 1) me visto, 2) me despierto, 3) salgo de casa. | 2, 1, 3 | 1, 2, 3 | 3, 2, 1 | 1, 3, 2
Ordena: 1) pago, 2) entro en la tienda, 3) elijo el pan. | 2, 3, 1 | 1, 2, 3 | 3, 1, 2 | 2, 1, 3
Ordena: 1) huevo, 2) rana, 3) renacuajo. | 1, 3, 2 | 1, 2, 3 | 3, 2, 1 | 2, 1, 3
Ordena: 1) la meto en el sobre, 2) escribo la carta, 3) la llevo al buzón. | 2, 1, 3 | 1, 2, 3 | 3, 2, 1 | 1, 3, 2
Ordena: 1) semilla, 2) flor, 3) planta pequeña. | 1, 3, 2 | 1, 2, 3 | 2, 3, 1 | 3, 1, 2
> x | Busca la causa: ¿por qué pasó?
«No fui al cole porque tenía fiebre.» ¿Por qué no fue? | Tenía fiebre | Era domingo | Llovía | Se durmió
«Como se rompió la cuerda, la cometa se fue volando.» ¿Por qué se fue la cometa? | Se rompió la cuerda | No había viento | Era pequeña | Estaba mojada
«El suelo estaba mojado y Eva resbaló.» ¿Por qué resbaló Eva? | El suelo estaba mojado | Corría un perro | Era de noche | Tenía sueño`,
  hablar: `
> x | Hablar con respeto es escuchar, esperar el turno y decir las cosas con amabilidad.
Quieres pedir un libro en la biblioteca. ¿Qué dices? | Hola, ¿me presta este libro, por favor? | Me lo llevo | ¡Un libro, rápido! | Eh, tú
Un amigo piensa distinto que tú. ¿Qué dices? | Yo lo veo de otra manera | ¡Eso es una tontería! | Cállate | Ya no eres mi amigo
Has interrumpido a tu maestra. ¿Qué dices? | Perdón, siga, por favor | Es que tardaba mucho | Nada | Me toca a mí
Una niña nueva no habla español todavía. ¿Qué haces? | Le hablo despacio y uso gestos | Le grito para que entienda | No juego con ella | Me río
Vas a explicar un dibujo a la clase. ¿Cómo hablas? | Alto y claro, mirando a todos | Muy bajito y de espaldas | Muy deprisa | Con la boca llena
Quieres jugar y el grupo ya ha empezado. ¿Qué dices? | ¿Puedo jugar en la siguiente? | ¡Parad ahora mismo! | Os quito el balón | Pues no jugáis
Alguien te ayuda con la mochila. ¿Qué dices? | Muchas gracias | Ya era hora | Llévala tú siempre | Nada
Dos personas hablan y necesitas algo. ¿Qué dices? | Perdón, ¿puedo preguntar algo? | ¡Eh, que estoy aquí! | Les tiro de la ropa | Grito más que ellas
En el autobús, ¿cómo hablas por teléfono? | Bajito | Gritando | Con la música alta | Cantando
Tu amiga cuenta algo que le da pena. ¿Qué haces? | La escucho sin reírme | Cambio de tema | Lo cuento a todos | Miro la tele
Le cuentas a tu padre una película. ¿Por dónde empiezas? | Por el principio | Por el final | Por la mitad | Por los anuncios
¿Qué haces si no estás de acuerdo en un juego? | Lo hablamos y votamos | Me enfado y grito | Rompo el juego | Hago trampas
Llamas por teléfono a casa de Leo. ¿Qué dices primero? | Hola, soy Eva. ¿Está Leo? | ¡Que se ponga Leo! | ¿Quién eres tú? | Adiós
Escribes un mensaje a tu tía. ¿Cómo lo acabas? | Un beso | Estimada señora | Prohibido entrar | Se vende
Escribes a la directora del colegio. ¿Cómo empiezas? | Estimada directora: | ¡Qué pasa, tía! | Un besazo | Fin
> español; catalán; gallego; euskera; francés; inglés | En España se hablan varias lenguas: español, catalán o valenciano, gallego y euskera, entre otras.
¿Qué lengua se habla en toda España? | español
¿Qué lengua se habla también en Galicia? | gallego
¿Qué lengua se habla también en el País Vasco? | euskera
¿Qué lengua se habla también en Cataluña? | catalán
¿Qué lengua se habla en Francia? | francés
> x | Hablar otra lengua, o hablar con otro acento, es una riqueza.
¿Es malo tener acento murciano? | No, cada lugar tiene el suyo | Sí, hay que quitarlo | Solo en verano | Solo si gritas
¿Dónde se habla español, además de España? | En México y Argentina | Solo en Murcia | En ningún sitio | En la Luna
Una persona de otro país dice una palabra que no conoces. ¿Qué haces? | Le pregunto qué significa | Me burlo | Me tapo los oídos | Me voy
¿Para qué sirve aprender otra lengua? | Para hablar con más personas | Para olvidar la tuya | Para correr más | Para nada
¿Qué usan las personas ciegas para leer? | El braille, con puntos que se tocan | La lengua de signos | Un altavoz roto | Nada
¿Qué hacen las manos en la lengua de signos? | Forman palabras | Aplauden siempre | Se esconden | Dibujan en papel
> x | También se habla con la cara y con las manos.
Un amigo te saluda con la mano desde lejos. ¿Qué te dice? | Hola | Tengo frío | Me duele | Cállate
Alguien se pone un dedo en los labios. ¿Qué te dice? | Silencio | Ven | Hola | Tengo sed
Alguien mueve la cabeza de arriba abajo. ¿Qué dice en España? | Que sí | Que no | Que tiene sueño | Que se va
Alguien bosteza mucho. ¿Qué le pasa? | Tiene sueño | Tiene prisa | Está enfadado | Tiene razón
¿Qué cara pones para decir que estás contento? | Sonrío | Frunzo el ceño | Lloro | Cierro la boca
¿Qué necesita una conversación? | Que uno hable y otro escuche | Que todos griten a la vez | Que nadie hable | Que solo hable uno siempre`,
  cuentos: `
> Un cuento; Un poema; Una obra de teatro; Una adivinanza; Un trabalenguas; Un refrán | Cada texto se reconoce por su forma.
«Pablito clavó un clavito. ¿Qué clavito clavó Pablito?» ¿Qué es? | Un trabalenguas
«Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera.» ¿Qué es? | Una adivinanza
«A quien madruga, Dios le ayuda.» ¿Qué es? | Un refrán
«LOBO: ¡Abre la puerta! CERDITO: ¡No abriré!» ¿Qué es? | Una obra de teatro
«Mi barquito de papel / navega por el mantel.» ¿Qué es? | Un poema
«Había una vez una hormiga que quería ver el mar.» ¿Qué es? | Un cuento
«El perro de San Roque no tiene rabo, porque Ramón Ramírez se lo ha robado.» ¿Qué es? | Un trabalenguas
«En abril, aguas mil.» ¿Qué es? | Un refrán
> El principio; El problema; El final | El principio presenta; luego llega el problema; al final se arregla.
«Había una vez una princesa que vivía en una torre.» ¿Qué parte es? | El principio
«De pronto, un dragón se llevó la corona.» ¿Qué parte es? | El problema
«Recuperaron la corona y lo celebraron.» ¿Qué parte es? | El final
«Y desde entonces, el dragón y la niña fueron amigos.» ¿Qué parte es? | El final
«Un día, el puente se rompió y nadie podía cruzar.» ¿Qué parte es? | El problema
> El narrador; El protagonista; La autora; El título; El dibujante | Fíjate en qué hace cada uno.
¿Quién cuenta la historia dentro del cuento? | El narrador | El dibujante | El título | El lector
¿Quién inventa y escribe el cuento? | La autora
¿Quién hace los dibujos de un libro? | El dibujante
El nombre de un libro, escrito en la portada, es… | El título
> verso; estrofa; rima; poeta | Verso, cada línea; estrofa, un grupo de versos; rima, cuando suenan igual al final.
Un grupo de versos se llama… | estrofa
Cuando dos versos acaban sonando igual, hay… | rima
Quien escribe poemas es un o una… | poeta
> actriz; escenario; disfraz; telón; público | Son palabras del teatro.
Los actores se suben al… | escenario
Las personas que miran una obra son el… | público
La gran cortina que se abre al empezar es el… | telón
Una mujer que hace un papel en una obra es una… | actriz
> x | Dos palabras riman cuando acaban igual.
«La luna redonda / se baña en la ______.» ¿Qué rima? | onda | playa | noche | agua
«Tengo un gatito / muy ______.» ¿Qué rima? | bonito | gris | dormilón | suave
«En la ventana / canta la ______.» ¿Qué rima? | rana | paloma | niña | lechuza
«Un ratón / come ______.» ¿Qué rima? | turrón | queso | pan | nueces
> Astuto; Valiente; Perezoso; Generoso; Miedoso | Lo que hace un personaje dice cómo es.
El zorro engañó al cuervo para quedarse el queso. ¿Cómo es? | Astuto
La niña entró sola en la cueva del dragón. ¿Cómo es? | Valiente
La cigarra no quiso trabajar en todo el verano. ¿Cómo es? | Perezosa | Trabajadora | Valiente | Miedosa | Prefería cantar a trabajar: era perezosa.
El gigante repartió su pan con todos. ¿Cómo es? | Generoso
> x | Las fábulas y los cuentos enseñan algo.
La liebre se durmió y ganó la tortuga. ¿Qué enseña? | Que hay que ser constante | Que dormir es malo | Que las tortugas vuelan | Que no hay que correr nunca
El pastor mintió muchas veces y nadie lo creyó. ¿Qué enseña? | Que no hay que mentir | Que hay que gritar | Que los lobos son buenos | Que no hay que tener ovejas
¿Qué son los animales que hablan en una fábula? | Personajes | Autores | Títulos | Versos`,
  diminutivos: `
> gatito; cochecito; barquito; mesita; florecita; librito; piececito; cajita; panecillo; pajarito | Con -ito, -ita o -illo se dice que algo es pequeño o que se le tiene cariño. | ¿Cómo se llama %1?
un gato pequeño | gatito
un coche pequeño | cochecito
un barco pequeño | barquito
una mesa pequeña | mesita
un libro pequeño | librito
un pie pequeño | piececito
una caja pequeña | cajita
un pan pequeño | panecillo
un pájaro pequeño | pajarito
> golazo; manaza; librote; perrazo; notaza; ojazos; cabezota | Con -azo, -aza u -ote se dice que algo es muy grande. | ¿Cómo se llama %1?
un gol estupendo | golazo
una mano muy grande | manaza
un libro muy gordo | librote
una nota buenísima | notaza
una cabeza muy grande | cabezota
> Es pequeño; Es grande | -ito, -ita, -illo: pequeño. -azo, -aza, -ote, -ón: grande. | «%1», ¿es pequeño o grande?
osito | Es pequeño
zapatón | Es grande
patito | Es pequeño
narizota | Es grande
arbolito | Es pequeño
cochazo | Es grande
pececito | Es pequeño
hombretón | Es grande
> x | Quita el final y mira de qué palabra viene.
¿De qué palabra viene «casita»? | casa | caso | casar | casi
¿De qué palabra viene «arbolito»? | árbol | arbusto | arena | bolita
¿De qué palabra viene «florecita»? | flor | flora | harina | florero
¿De qué palabra viene «pececillo»? | pez | pecera | pecho | pescar
¿De qué palabra viene «solecito»? | sol | solo | suelo | sola
> x | No todas las palabras que acaban en -ito o -illo dicen que algo es pequeño.
¿Qué palabra NO dice que algo es pequeño? | grillo | perrito | cochecito | vasito
¿Qué palabra NO dice que algo es pequeño? | cuchillo | gatito | barquito | pajarito
¿Qué palabra NO dice que algo es pequeño? | martillo | osito | florecita | cajita
¿Qué palabra NO dice que algo es pequeño? | bonito | librito | patito | mesita
¿Qué palabra dice que algo es pequeño? | ratoncito | ratonera | ratón | ratonazo
¿Qué palabra dice que algo es grande? | gatazo | gatito | gato | gatera
¿Qué palabra dice que algo es grande? | manaza | manita | mano | manillar`,
  dosSentidos: `
> Un sitio con dinero; Un asiento; Un grupo de peces | «Banco» quiere decir varias cosas: las otras palabras te dicen cuál.
«Mamá sacó dinero del banco.» ¿Qué es aquí «banco»? | Un sitio con dinero
«El abuelo descansa en un banco.» ¿Qué es aquí «banco»? | Un asiento
«Vimos un banco de sardinas.» ¿Qué es aquí «banco»? | Un grupo de peces
> Un animal; Una herramienta; Un aparato | Mira para qué se usa o qué hace.
«El ratón se comió el queso.» ¿Qué es aquí «ratón»? | Un animal
«Haz clic con el ratón.» ¿Qué es aquí «ratón»? | Un aparato
«El gato maúlla en el tejado.» ¿Qué es aquí «gato»? | Un animal
«La grúa levanta los ladrillos.» ¿Qué es aquí «grúa»? | Una máquina | Un pájaro | Una comida | Un juego | También hay un pájaro que se llama grulla, pero aquí es una máquina.
> Una parte del árbol; Un papel; Una parte del cuchillo | «Hoja» quiere decir varias cosas.
«Las hojas caen en otoño.» ¿Qué son aquí «hojas»? | Una parte del árbol
«Escribe tu nombre en la hoja.» ¿Qué es aquí «hoja»? | Un papel
«La hoja del cuchillo corta mucho.» ¿Qué es aquí «hoja»? | Una parte del cuchillo
> Un juguete; Una parte del cuerpo | «Muñeca» puede ser las dos cosas.
«Mi prima juega con su muñeca.» ¿Qué es aquí «muñeca»? | Un juguete
«Llevo el reloj en la muñeca.» ¿Qué es aquí «muñeca»? | Una parte del cuerpo
> Un ser vivo con hojas; Un piso de un edificio; Una parte del pie | «Planta» quiere decir varias cosas.
«Vivo en la segunda planta.» ¿Qué es aquí «planta»? | Un piso de un edificio
«Riega la planta del balcón.» ¿Qué es aquí «planta»? | Un ser vivo con hojas
«Tengo arena en la planta del pie.» ¿Qué es aquí «planta»? | Una parte del pie
> Un naipe; Un mensaje; La lista de platos | «Carta» quiere decir varias cosas.
«Me salió la carta del rey de oros.» ¿Qué es aquí «carta»? | Un naipe
«El camarero nos trajo la carta.» ¿Qué es aquí «carta»? | La lista de platos
«Recibí una carta de mi prima.» ¿Qué es aquí «carta»? | Un mensaje
> Una parte del pájaro; Una herramienta; La punta de una montaña | «Pico» quiere decir varias cosas.
«El pájaro abrió el pico.» ¿Qué es aquí «pico»? | Una parte del pájaro
«El minero rompe la piedra con el pico.» ¿Qué es aquí «pico»? | Una herramienta
«Hay nieve en el pico más alto.» ¿Qué es aquí «pico»? | La punta de una montaña
> Sirve para abrir; Sirve para cerrar el agua; Un movimiento de judo | «Llave» quiere decir varias cosas.
«Abrí la puerta con la llave.» ¿Qué hace aquí la «llave»? | Sirve para abrir
«Cierra la llave del agua.» ¿Qué hace aquí la «llave»? | Sirve para cerrar el agua
> x | La misma palabra puede tener dos significados.
¿Qué palabra nombra un animal y un aparato del coche? | gato | perro | vaca | pez
¿Qué palabra nombra una fruta y un color? | naranja | plátano | pera | uva
¿Qué palabra nombra una flor y un color? | rosa | clavel | margarita | tulipán
¿Qué palabra nombra un astro y la moneda del Perú? | sol | luna | estrella | nube | El sol es también la moneda del Perú.
«La copa del árbol está llena de pájaros.» ¿Qué es aquí «copa»? | La parte de arriba | Un vaso | Un premio | Una sombra | La copa del árbol son sus ramas y hojas.
«Ganamos la copa del torneo.» ¿Qué es aquí «copa»? | Un premio | Un vaso | Unas ramas | Un sombrero | En un torneo, la copa es el trofeo.
«Bebe agua en la copa de cristal.» ¿Qué es aquí «copa»? | Un vaso con pie | Un premio | Unas ramas | Un sombrero | Se bebe: es un vaso.
«Suena la campana del recreo.» ¿Qué es aquí «campana»? | Una que hace ruido | La del humo de la cocina | Una montaña | Una planta | Si suena, es la que da la hora.
«La cola del cine era larguísima.» ¿Qué es aquí «cola»? | Una fila de gente | La parte de un animal | Pegamento | Un refresco | En el cine se espera en fila.
«Pega el papel con cola.» ¿Qué es aquí «cola»? | Pegamento | Una fila de gente | La parte de un animal | Un refresco | Con cola se pega.
«El perro mueve la cola.» ¿Qué es aquí «cola»? | Una parte de su cuerpo | Pegamento | Una fila de gente | Un refresco | El perro mueve el rabo, o cola.
«Me pica un ojo.» ¿Qué pasa aquí? | Me molesta | Me muerde un mosquito | Está picante | Lo corto en trozos | Picar también es dar picor.
«Este chile pica mucho.» ¿Qué pasa aquí? | Está picante | Tiene un aguijón | Está frío | Es dulce | En la comida, picar es estar picante.
«La señal dice que vayas a la derecha.» ¿Qué es aquí «señal»? | Un cartel | Una herida | Un dinero | Un ruido | En la carretera, la señal es un cartel.
«Puso una vela en la tarta.» ¿Qué es aquí «vela»? | Algo que da luz | La tela de un barco | Un velo | Una cuerda | En la tarta, se enciende.
«El viento hinchó la vela del barco.» ¿Qué es aquí «vela»? | Una tela | Algo que da luz | Una tarta | Una cuerda | En el barco es la tela que empuja el viento.`,
};
// Escuchar y entender: texto | pregunta | correcta | falsas (se dice, no se lee)
export const oye = s => s.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
export const OYE1 = oye(`
Eva tiene un gato y un pez. | ¿Qué animales tiene Eva? | Un gato y un pez | Un perro y un pez | Un loro | Dos gatos
La pelota roja está en el tejado. | ¿Dónde está la pelota? | En el tejado | En el jardín | En la cama | En el río
La pelota roja está en el tejado. | ¿De qué color es la pelota? | Roja | Azul | Verde | Amarilla
Mamá hace una tarta de manzana. | ¿De qué es la tarta? | De manzana | De queso | De limón | De fresa
Leo tiene seis años. Su hermana tiene tres. | ¿Cuántos años tiene Leo? | Seis | Tres | Cuatro | Nueve
Leo tiene seis años. Su hermana tiene tres. | ¿Quién es más pequeño? | Su hermana | Leo | Los dos igual | Su gato
El tren sale a las ocho. | ¿Qué sale a las ocho? | El tren | El sol | El barco | El cole
Hace frío. Omar se pone los guantes. | ¿Qué se pone Omar? | Los guantes | Las botas | Las gafas | El pijama
El bombero sube por la escalera. | ¿Quién sube? | El bombero | El gato | La maestra | El pintor
La vaca come hierba en el prado. | ¿Qué come la vaca? | Hierba | Pan | Carne | Peces
Sara abre el paraguas. | ¿Qué tiempo crees que hace? | Llueve | Hace calor | Hace sol | Es de noche
Hugo bosteza y se frota los ojos. | ¿Qué le pasa a Hugo? | Tiene sueño | Tiene hambre | Tiene calor | Está enfadado
La luna y las estrellas brillan. | ¿Cuándo pasa esto? | Por la noche | Por la mañana | A mediodía | Por la tarde
Hay tres peras y una naranja. | ¿Cuántas peras hay? | Tres | Una | Dos | Cuatro
El oso duerme en la cueva. | ¿Dónde duerme el oso? | En la cueva | En el árbol | En el río | En la casa
Mi abuelo se llama Antonio y es muy alto. | ¿Cómo es el abuelo? | Alto | Bajo | Pequeño | Rubio
Nora come sopa con la cuchara. | ¿Con qué come Nora? | Con la cuchara | Con el tenedor | Con las manos | Con el cuchillo
Primero pinto el sol y luego la casa. | ¿Qué pinto primero? | El sol | La casa | La luna | El árbol
Papá lava el coche y Eva lo seca. | ¿Quién seca el coche? | Eva | Papá | Mamá | Leo
El sapo está encima de la piedra. | ¿Dónde está el sapo? | Encima de la piedra | Debajo de la piedra | En el agua | En una flor
Hoy es viernes. Mañana no hay cole. | ¿Qué día es hoy? | Viernes | Lunes | Sábado | Domingo
Leo ha perdido un diente y está contento. | ¿Qué ha perdido Leo? | Un diente | Un zapato | Un lápiz | Un juguete
La tortuga anda despacio. La liebre corre mucho. | ¿Quién anda despacio? | La tortuga | La liebre | Las dos | Ninguna
En la mochila hay un libro y un bocadillo. | ¿Qué hay para comer? | Un bocadillo | Un libro | Una manzana | Un yogur
Marta toca el tambor. ¡Pum, pum, pum! | ¿Qué toca Marta? | El tambor | La flauta | El piano | La guitarra
El pato nada en el lago con sus patitos. | ¿Con quién nada el pato? | Con sus patitos | Con un perro | Solo | Con un niño
Vamos a la playa. Lleva la toalla y el cubo. | ¿Adónde vamos? | A la playa | Al cine | Al cole | A la montaña
El gigante es muy grande, pero tiene miedo de un ratón. | ¿De qué tiene miedo el gigante? | De un ratón | De un perro | De la noche | De un niño
Ana planta una semilla. Después la riega. | ¿Qué hace Ana después? | Regarla | Comerla | Pintarla | Guardarla
Mi casa tiene la puerta verde y las ventanas blancas. | ¿De qué color es la puerta? | Verde | Blanca | Roja | Azul`);
export const OYE2 = oye(`
Hoy comemos lentejas. De postre hay yogur, porque ya no queda fruta. | ¿Qué hay de postre? | Yogur | Fruta | Lentejas | Helado
Hoy comemos lentejas. De postre hay yogur, porque ya no queda fruta. | ¿Por qué no hay fruta? | Ya no queda | Está verde | Nadie la quiere | Es muy cara
El tren a Cartagena sale por la vía tres. El de Lorca sale por la vía uno. | ¿Por qué vía sale el tren a Lorca? | Por la uno | Por la tres | Por la dos | Por la cuatro
El tren a Cartagena sale por la vía tres. El de Lorca sale por la vía uno. | ¿Qué tren sale por la vía tres? | El de Cartagena | El de Lorca | El de Madrid | Ninguno
Omar tiene un cromo repetido. Se lo cambia a Eva por una canica. | ¿Qué recibe Omar? | Una canica | Un cromo | Un euro | Nada
Atención: la piscina cierra hoy a las siete por limpieza. | ¿A qué hora cierra hoy la piscina? | A las siete | A las ocho | A las seis | A las diez
Atención: la piscina cierra hoy a las siete por limpieza. | ¿Por qué cierra? | Por limpieza | Porque llueve | Por una fiesta | Porque hace frío
Mi tía Rosa conduce un camión. Esta semana ha ido a Francia y a Italia. | ¿En qué trabaja la tía Rosa? | Conduce un camión | Es piloto | Es maestra | Vende coches
Mi tía Rosa conduce un camión. Esta semana ha ido a Francia y a Italia. | ¿A cuántos países ha ido? | A dos | A uno | A tres | A ninguno
Se me cayó el vaso y se rompió. Mamá me dijo que no pisara, y barrió los cristales. | ¿Qué hizo mamá? | Barrer los cristales | Romper el vaso | Pisar los cristales | Comprar un vaso
Coge la segunda calle a la derecha. Allí está la farmacia, al lado del quiosco. | ¿Qué hay al lado del quiosco? | La farmacia | El colegio | El parque | La panadería
Coge la segunda calle a la derecha. Allí está la farmacia, al lado del quiosco. | ¿Qué calle hay que coger? | La segunda a la derecha | La primera a la derecha | La segunda a la izquierda | La tercera
Los murciélagos duermen boca abajo. Salen de noche a cazar insectos. | ¿Cuándo salen los murciélagos? | De noche | A mediodía | Por la mañana | En verano solo
Los murciélagos duermen boca abajo. Salen de noche a cazar insectos. | ¿Qué comen? | Insectos | Hierba | Queso | Peces
El partido iba cero a cero. En el último minuto, Nora metió un gol. | ¿Quién metió el gol? | Nora | Leo | El portero | Nadie
El partido iba cero a cero. En el último minuto, Nora metió un gol. | ¿Cuándo fue el gol? | Al final | Al principio | En el descanso | Antes de empezar
Para el teatro necesitamos dos árboles, una luna y un lobo. Hugo quiere ser la luna. | ¿Qué quiere ser Hugo? | La luna | El lobo | Un árbol | El sol
Para el teatro necesitamos dos árboles, una luna y un lobo. Hugo quiere ser la luna. | ¿Cuántos árboles hacen falta? | Dos | Uno | Tres | Ninguno
Mi abuela nació en un pueblo sin luz. Por la noche leían con velas. | ¿Con qué leían? | Con velas | Con una lámpara | Con el móvil | Con la luna
El caracol salió cuando paró de llover. Dejó un rastro brillante en la pared. | ¿Cuándo salió el caracol? | Cuando paró de llover | Cuando empezó a llover | Cuando nevaba | De noche
El caracol salió cuando paró de llover. Dejó un rastro brillante en la pared. | ¿Qué dejó en la pared? | Un rastro brillante | Su casa | Una hoja | Un huevo
Leo quería el helado de limón, pero solo quedaba de fresa. | ¿De qué era el helado que quedaba? | De fresa | De limón | De nata | De chocolate
Eva estudió mucho para el examen. Cuando vio la nota, dio un salto de alegría. | ¿Qué nota crees que sacó? | Una buena | Una mala | Ninguna | Un cero
Omar mira por la ventana. La gente lleva abrigo y sale humo por la boca. | ¿Qué tiempo hace? | Mucho frío | Mucho calor | Hace viento suave | Es verano
El lunes toca música y el miércoles, natación. Los demás días, nada. | ¿Qué toca el miércoles? | Natación | Música | Nada | Inglés
El lunes toca música y el miércoles, natación. Los demás días, nada. | ¿Qué toca el viernes? | Nada | Música | Natación | Teatro
Primero mezcla la harina y el agua. Luego deja reposar la masa una hora. Al final, al horno. | ¿Cuánto reposa la masa? | Una hora | Dos horas | Un minuto | Un día
Primero mezcla la harina y el agua. Luego deja reposar la masa una hora. Al final, al horno. | ¿Qué se hace al final? | Meterla en el horno | Mezclar la harina | Dejarla reposar | Echar agua
Marta llamó tres veces al timbre. Nadie abrió, así que dejó el paquete a la vecina. | ¿A quién le dejó el paquete? | A la vecina | Al cartero | A su madre | A nadie
Marta llamó tres veces al timbre. Nadie abrió, así que dejó el paquete a la vecina. | ¿Cuántas veces llamó? | Tres | Una | Dos | Cuatro`);
// Construir frases: se añaden a las de ordenar.js, nivel 2 (1.º) y nivel 4 (2.º). El formato está explicado allí
export const FRASES1 = `
la rana/salta | «La» va delante de «rana».
el gato/bebe/leche | Se dice quién, qué hace y qué bebe.
mi mamá/canta | «Mi» va delante de «mamá».
el pato/nada | «El» va delante de «pato».
la luna/es/blanca | Primero de quién hablas y luego cómo es.
el oso/come/miel | Se dice quién, qué hace y qué come.
Sara/lee/un cuento | «Un» va delante de «cuento».
el bebé/duerme | Se dice quién y qué hace.
mi perro/corre/mucho | «Mi» va delante de «perro».
la flor/huele/bien | «La» va delante de «flor».
papá/abre/la puerta | «La» va delante de «puerta».
el coche/es/azul | Primero de qué hablas y luego cómo es.
Nico/pinta/un barco | «Un» va delante de «barco».
la maestra/habla | «La» va delante de «maestra».
el pájaro/hace/un nido | «El» y «un» van delante de su nombre.
mi abuelo/tiene/un gato | «Mi» y «un» van delante de su nombre.
la nieve/es/fría | Primero de qué hablas y luego cómo es.
los niños/cantan | «Los» va con varios.
Marta/come/una pera | «Una» va delante de «pera».
el burro/come/hierba | Se dice quién, qué hace y qué come.
mis gatos/juegan | «Mis» va con varios.
la gallina/pone/un huevo | «La» y «un» van delante de su nombre.
el fuego/quema | «El» va delante de «fuego».
Ana/bebe/un zumo | «Un» va delante de «zumo».
el ratón/come/queso | Se dice quién, qué hace y qué come.
las vacas/dan/leche | «Las» va con varias.
mi hermana/baila | «Mi» va delante de «hermana».
el avión/vuela | «El» va delante de «avión».
la abeja/hace/miel | Se dice quién y qué hace.
un niño/llora | «Un» va delante de «niño».`;
export const FRASES2 = `
el jardinero/riega/las plantas | «El» y «las» van delante de su nombre.
mis primos/viven/en Murcia | «En» dice dónde.
la tortuga/camina/muy despacio | «Muy» va delante de «despacio».
Leo/guarda/sus juguetes | «Sus» va delante de «juguetes».
el panadero/hace/pan caliente | La palabra que dice cómo es va detrás de «pan».
la araña/teje/su tela | «Su» va delante de «tela».
Sara/lleva/una mochila verde | El color va detrás del nombre.
los peces/viven/en el agua | «En» dice dónde.
mi tía/conduce/un autobús | «Mi» y «un» van delante de su nombre.
el viento/mueve/las hojas | «El» y «las» van delante de su nombre.
Nico/juega/con su perro | «Con» dice con quién.
la abuela/cuenta/un cuento | «La» y «un» van delante de su nombre.
el tren/llega/a la estación | «A» dice adónde.
Marta/compra/fruta fresca | La palabra que dice cómo es va detrás de «fruta».
los pájaros/cantan/por la mañana | «Por la mañana» dice cuándo.
el médico/cura/a los enfermos | «A los» va delante de «enfermos».
mi hermano/duerme/en la litera | «En» dice dónde.
la cometa/vuela/muy alto | «Muy» va delante de «alto».
Ana/escribe/una carta larga | La palabra que dice cómo es va detrás de «carta».
las hormigas/buscan/comida | «Las» va con varias.
el caracol/sube/por la pared | «Por» dice por dónde.
el sol/sale/por la montaña | «Por» dice por dónde.
los bomberos/apagan/el fuego | «Los» y «el» van delante de su nombre.
Leo/come/una sopa de fideos | «De fideos» dice cómo es la sopa.
mi gata/tiene/cuatro gatitos | El número va delante del nombre.
la lluvia/moja/la calle | «La» va delante de su nombre.
el barco/navega/por el mar | «Por» dice por dónde.
Sara/toca/la guitarra | «La» va delante de «guitarra».
mis amigos/vienen/a mi casa | «A» dice adónde.
el búho/duerme/de día | «De día» dice cuándo.`;
// Lecturas de 1.º: se añaden a las de los niveles 1 y 2 de lecturas.js, con su mismo formato
export const LEE_1 = `
# El oso Tito tiene hambre. Busca miel en un árbol. Las abejas se enfadan y Tito corre al río.
¿Qué busca Tito? | Miel | Peces | Hojas | Una cama | El texto dice «Busca miel en un árbol».
¿Quién se enfada? | Las abejas | El árbol | El río | Tito | El texto dice «Las abejas se enfadan».
¿Por qué corre Tito? | Para que no le piquen | Porque tiene sueño | Para jugar | Porque llueve | Las abejas están enfadadas y pueden picar.
# Eva pinta una casa. El tejado es rojo. La puerta es azul. En la ventana hay un gato.
¿Qué pinta Eva? | Una casa | Un coche | Un barco | Un tren | «Eva pinta una casa».
¿De qué color es la puerta? | Azul | Roja | Verde | Blanca | «La puerta es azul».
¿Dónde está el gato? | En la ventana | En el tejado | En la puerta | En la calle | «En la ventana hay un gato».
# Llueve mucho. Omar se pone las botas. Salta en un charco. ¡Plas! Omar se ríe.
¿Qué se pone Omar? | Las botas | El bañador | La gorra | El pijama | «Omar se pone las botas».
¿Dónde salta? | En un charco | En la cama | En el mar | En la arena | «Salta en un charco».
¿Cómo está Omar? | Contento | Triste | Enfadado | Dormido | «Omar se ríe»: está contento.
# La gallina Pinta tiene cinco pollitos. Cuatro son amarillos. Uno es negro. Todos dicen pío, pío.
¿Cuántos pollitos tiene Pinta? | Cinco | Cuatro | Uno | Tres | «Tiene cinco pollitos».
¿Cuántos pollitos son negros? | Uno | Cuatro | Cinco | Ninguno | «Uno es negro».
¿Quién es Pinta? | Una gallina | Una niña | Una vaca | Una pata | «La gallina Pinta».
# En el parque hay un columpio. Leo sube y Ana empuja. Luego cambian. Ahora sube Ana.
¿Quién sube primero? | Leo | Ana | Nadie | Un perro | «Leo sube y Ana empuja».
¿Dónde están? | En el parque | En casa | En la playa | En el cole | «En el parque hay un columpio».
¿Por qué cambian? | Para subir los dos | Porque se cae | Porque llueve | Porque se enfadan | Así los dos se columpian: se reparten el turno.
# Papá hace una sopa. Pone agua, arroz y una zanahoria. Leo prueba la sopa. ¡Está muy caliente!
¿Qué hace papá? | Una sopa | Un pan | Una tarta | Una cama | «Papá hace una sopa».
¿Quién prueba la sopa? | Leo | Papá | Mamá | El gato | «Leo prueba la sopa».
¿Qué tiene que hacer Leo ahora? | Esperar un poco | Comer deprisa | Echar más arroz | Irse a dormir | Está muy caliente: si espera, no se quema.
# La rana Lila vive en una charca. De día toma el sol en una piedra. De noche canta con sus amigas.
¿Dónde vive Lila? | En una charca | En un árbol | En una casa | En el mar | «Vive en una charca».
¿Cuándo canta Lila? | De noche | De día | Por la mañana | Nunca | «De noche canta con sus amigas».
¿Canta sola? | No, con sus amigas | Sí, sola | No, con un pez | No, con un niño | «Canta con sus amigas».
# Mi hermano se llama Hugo. Es un bebé. No tiene dientes y no sabe andar. Cuando le canto, se duerme.
¿Quién es Hugo? | Un bebé | Un abuelo | Un perro | Un maestro | «Es un bebé».
¿Qué no tiene Hugo? | Dientes | Manos | Ojos | Hermanos | «No tiene dientes».
¿Qué pasa cuando le cantan? | Se duerme | Llora | Anda | Come | «Cuando le canto, se duerme».
# Nico tiene un barco de papel. Lo pone en un charco. El viento sopla y el barco se va lejos.
¿De qué es el barco? | De papel | De madera | De hierro | De arena | «Nico tiene un barco de papel».
¿Dónde pone el barco? | En un charco | En el mar | En la mesa | En la bañera | «Lo pone en un charco».
¿Qué mueve el barco? | El viento | Un motor | Nico | Un pez | «El viento sopla y el barco se va lejos».
# El ratón Pin sale de su agujero. Ve un trozo de pan. También ve al gato. Pin entra otra vez en el agujero.
¿Qué ve primero Pin? | Un trozo de pan | Un perro | Una niña | Un árbol | «Ve un trozo de pan».
¿Dónde vive Pin? | En un agujero | En una cama | En un nido | En un zapato | «Sale de su agujero».
¿Por qué entra otra vez? | Tiene miedo del gato | No le gusta el pan | Llueve | Tiene calor | Ha visto al gato, y los gatos cazan ratones.`;
export const LEE_2 = `
# Nora planta una semilla en una maceta. La riega todos los días. Una mañana ve una hoja pequeña y verde. ¡Qué alegría!
¿Dónde planta la semilla? | En una maceta | En el parque | En un vaso | En la playa | «Planta una semilla en una maceta».
¿Qué hace todos los días? | Regarla | Cortarla | Pintarla | Moverla | «La riega todos los días».
¿Qué ha pasado con la semilla? | Ha empezado a crecer | Se ha perdido | Se ha secado | Se la ha comido un pájaro | Ha salido una hoja: la planta crece.
# Mi abuela tiene un perro que se llama Trueno. Es muy grande, pero tiene miedo de las tormentas. Se mete debajo de la cama.
¿Cómo se llama el perro? | Trueno | Rayo | Grande | Lluvia | «Un perro que se llama Trueno».
¿De qué tiene miedo? | De las tormentas | De los gatos | De la abuela | De la cama | «Tiene miedo de las tormentas».
¿Qué hace cuando truena? | Se esconde | Ladra a la abuela | Sale a la calle | Come | «Se mete debajo de la cama».
# El domingo fuimos a la playa. Hice un castillo de arena con mi primo. Una ola grande lo rompió. Hicimos otro más lejos del agua.
¿Qué hicieron? | Un castillo de arena | Un barco | Una tarta | Un dibujo | «Hice un castillo de arena con mi primo».
¿Quién lo rompió? | Una ola | El primo | Un perro | El viento | «Una ola grande lo rompió».
¿Por qué hicieron el otro más lejos? | Para que no llegara el agua | Porque había sol | Porque era pequeño | Para verlo mejor | Lejos del agua, la ola no lo rompe.
# Sopa de letras. Leo come sopa y busca las letras de su nombre. Encuentra la L y la E. La O no está. ¡Se la ha comido!
¿Qué come Leo? | Sopa | Pan | Arroz | Fruta | «Leo come sopa».
¿Qué letra no encuentra? | La O | La L | La E | La S | «La O no está».
¿Dónde está la O? | En la barriga de Leo | En la mesa | En el plato | En el suelo | «¡Se la ha comido!»: está en su barriga.
# El zorro quiere las uvas, pero están muy altas. Salta y salta. No llega. Entonces dice: «Bah, están verdes».
¿Qué quiere el zorro? | Las uvas | Un queso | Una gallina | Agua | «El zorro quiere las uvas».
¿Por qué no las coge? | Están muy altas | Están verdes | No tiene hambre | Hay un perro | «Están muy altas».
¿Por qué dice que están verdes? | Porque no ha podido cogerlas | Porque las ha probado | Porque son moradas | Porque es de noche | No llega y lo disimula: las uvas no estaban verdes.
# Marta va al mercado con su abuelo. Compran tomates, huevos y un melón. El melón pesa tanto que lo llevan entre los dos.
¿Con quién va Marta? | Con su abuelo | Con su madre | Sola | Con su perro | «Marta va al mercado con su abuelo».
¿Qué NO compran? | Pan | Tomates | Huevos | Un melón | «Compran tomates, huevos y un melón»: el pan no sale.
¿Por qué llevan el melón entre los dos? | Porque pesa mucho | Porque está roto | Porque es pequeño | Porque está frío | «El melón pesa tanto que lo llevan entre los dos».
# Las hormigas trabajan juntas. Unas buscan comida y otras cuidan los huevos. Si encuentran una miga grande, la llevan entre muchas.
¿Qué hacen unas hormigas? | Buscar comida | Volar | Dormir siempre | Cantar | «Unas buscan comida».
¿Qué cuidan otras hormigas? | Los huevos | Las flores | Las migas | Los pájaros | «Otras cuidan los huevos».
¿Qué nos enseñan las hormigas? | Que juntos podemos más | Que hay que comer migas | Que es mejor estar solo | Que no hay que trabajar | Entre muchas llevan una miga que una sola no podría.
# Omar no encuentra sus gafas. Mira en la mochila, en el baño y debajo del sofá. Su hermana se ríe: «¡Las llevas en la cabeza!».
¿Qué busca Omar? | Sus gafas | Su mochila | Su gorra | Un libro | «Omar no encuentra sus gafas».
¿Dónde estaban? | En su cabeza | En el baño | En la mochila | Debajo del sofá | «¡Las llevas en la cabeza!».
¿Por qué se ríe la hermana? | Porque las tenía él puestas | Porque las escondió ella | Porque están rotas | Porque Omar llora | Las buscaba por todas partes y las llevaba encima.
# Aviso. El viernes no hay clase de natación porque van a limpiar la piscina. La clase será el lunes a las cinco.
¿Qué día no hay clase? | El viernes | El lunes | El martes | El domingo | «El viernes no hay clase de natación».
¿Por qué no hay clase? | Van a limpiar la piscina | Está malo el profesor | Hace frío | Es fiesta | «Porque van a limpiar la piscina».
¿A qué hora será la clase del lunes? | A las cinco | A las cuatro | A las seis | A las diez | «La clase será el lunes a las cinco».
# En la clase de Eva hay un hámster. Se llama Bola. De día duerme y de noche corre en su rueda. Cada viernes se lo lleva a casa un niño distinto.
¿Qué es Bola? | Un hámster | Un balón | Un niño | Un pez | «En la clase de Eva hay un hámster. Se llama Bola».
¿Cuándo corre en su rueda? | De noche | De día | Los lunes | Nunca | «De noche corre en su rueda».
¿Por qué se lo lleva alguien el viernes? | Para cuidarlo el fin de semana | Para venderlo | Porque hace ruido | Porque se ha perdido | El sábado y el domingo no hay nadie en clase.`;
