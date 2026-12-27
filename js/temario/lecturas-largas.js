// Los textos largos de la Lectura diaria (v4.34): seis por curso, la mitad cuentan algo y la otra mitad explican algo.
// «# título», sus párrafos con «>» y debajo las preguntas: una de encontrar, una de entender, una de pensar, una palabra por su contexto y la idea principal.
// Si la respuesta está escrita, la explicación cita la frase entre «».
export function largas(s) {
  const l = [];
  for (const x of s.trim().split('\n')) {
    if (x.startsWith('#')) l.push({ titulo: x.slice(1).trim(), parrafos: [], preguntas: [] });
    else if (x.startsWith('>')) l[l.length - 1].parrafos.push(x.slice(1).trim());
    else { const y = x.split('|').map(z => z.trim()); l[l.length - 1].preguntas.push({ prompt: y[0], correct: y[1], options: y.slice(1, -1), why: y[y.length - 1] }); }
  }
  return l;
}

export const LARGAS = [
  // 1.º
  largas(`
# El gorro de Lía
> Lía tiene un gorro rojo. Hoy hace viento.
> ¡Fuuu! El gorro vuela y cae en un árbol. Un pájaro lo mira. Se mete dentro y se duerme.
> Lía se ríe. «Quédatelo», le dice. «Ya tienes cama».
¿De qué color es el gorro? | Rojo | Azul | Verde | Amarillo | El texto dice «Lía tiene un gorro rojo».
¿Por qué vuela el gorro? | Por el viento | Por el pájaro | Porque Lía lo tira | Porque llueve | «Hoy hace viento».
¿Para qué quiere el pájaro el gorro? | Para dormir | Para comer | Para jugar | Para volar | «Se mete dentro y se duerme».
¿Cómo es Lía? | Generosa | Miedosa | Enfadona | Dormilona | Le regala su gorro al pájaro.
# La sopa de Bruno
> Bruno hace una sopa. Pone agua, una patata y una zanahoria.
> La prueba. ¡Puaj! No sabe a nada.
> Su abuelo le da una cosa blanca. Bruno echa un poco y mueve la sopa. La prueba otra vez. ¡Ahora sí!
¿Qué pone Bruno en la sopa primero? | Agua, patata y zanahoria | Leche y pan | Arroz, tomate y un huevo | Solo agua | «Pone agua, una patata y una zanahoria».
¿Quién ayuda a Bruno? | Su abuelo | Su hermana | Su vecino | Nadie | «Su abuelo le da una cosa blanca».
¿Qué es la cosa blanca? | Sal | Nieve | Jabón | Papel | Es blanca y da sabor a la sopa.
¿Cómo está la sopa al final? | Rica | Fría | Quemada | Vacía | Bruno dice «¡Ahora sí!».
# El diente
> A Saúl se le mueve un diente. Lo toca con la lengua todo el día.
> Come una manzana. ¡Crac! El diente se queda en la manzana.
> Saúl corre a verse en el espejo. Tiene una ventana en la boca.
¿Qué se le mueve a Saúl? | Un diente | Un dedo | Un zapato | Una silla | «A Saúl se le mueve un diente».
¿Qué come? | Una manzana | Un helado | Una sopa | Un plátano | «Come una manzana».
¿Qué es la «ventana» de su boca? | El hueco del diente | Un cristal | Una manzana | Su lengua | Donde estaba el diente ahora no hay nada.
¿Dónde se mira Saúl? | En el espejo | En el río | En la tele | En un vaso | «Corre a verse en el espejo».
# El caracol
> El caracol lleva su casa encima. Es su concha.
> Anda muy despacio y deja un camino que brilla.
> Le gusta la lluvia. Cuando hace mucho calor, se mete en su concha y espera.
¿Dónde está la casa del caracol? | Encima de él | En un árbol | En el agua | En un agujero | «El caracol lleva su casa encima».
¿Cómo anda? | Muy despacio | Muy rápido | A saltos | Hacia atrás | «Anda muy despacio».
¿Qué hace si hace mucho calor? | Se mete en su concha | Nada | Corre a buscar agua | Canta | «Se mete en su concha y espera».
¿Cuándo verás más caracoles? | Un día de lluvia | Un día de mucho calor | En la playa | Nunca | Le gusta la lluvia y se esconde del calor.
# El pan
> El pan sale del trigo. El trigo es una planta.
> Primero, el trigo se muele y se hace harina. Después, la harina se mezcla con agua.
> Esa masa va al horno. Y del horno sale el pan calentito.
¿De qué planta sale el pan? | Del trigo | De la rosa | Del tomate | Del pino | «El pan sale del trigo».
¿Con qué se mezcla la harina? | Con agua | Con arena | Con pintura | Con miel | «La harina se mezcla con agua».
¿Qué se hace lo último? | Meter la masa en el horno | Moler el trigo | Mezclar harina y agua | Echar el agua | Primero la harina, después la masa y, al final, el horno.
¿De qué habla el texto? | De cómo se hace el pan | De cómo se come | De un panadero | De una tienda muy grande | Cuenta los pasos, del trigo al horno.
# La luna
> La luna sale de noche, pero algunos días también se ve por la mañana.
> No siempre la vemos igual. A veces parece una bola y a veces parece un plátano.
> La luna no tiene luz. Nos llega la luz del sol, que le da en la cara.
¿Se ve la luna por la mañana? | Algunos días | Nunca | Siempre | Solo en verano | «Algunos días también se ve por la mañana».
¿A qué se parece a veces? | A un plátano | A un coche | A un árbol | A un pez | «A veces parece un plátano».
¿De quién es la luz de la luna? | Del sol | De la luna | De las estrellas | De una lámpara | «La luna no tiene luz. Nos llega la luz del sol».
¿Cuándo parece una bola? | Cuando está llena | Cuando llueve | Cuando es de día | Cuando no se ve | La luna redonda se llama luna llena.`),
  // 2.º
  largas(`
# La maleta equivocada
> Al llegar al hotel, Alma abrió su maleta y dio un grito. Dentro no estaban su bañador ni su muñeco. Había tres martillos, una cuerda y una nariz de payaso.
> —Mamá, ¡esta maleta no es mía!
> En ese momento llamaron a la puerta. Era un hombre muy alto con los zapatos enormes. En una mano traía una maleta y en la otra, el muñeco de Alma.
> —Creo que esto es tuyo —dijo—. Mi número de circo con un bañador de lunares no hacía gracia.
¿Qué encontró Alma en la maleta? | Martillos, una cuerda y una nariz | Un bañador | Su muñeco | Un bañador, un libro y arena | «Había tres martillos, una cuerda y una nariz de payaso».
¿En qué trabaja el hombre? | Es payaso | Es médico | Es piloto | Es cocinero | Tiene zapatos enormes, una nariz de payaso y un número de circo.
¿Por qué se cambiaron las maletas? | Porque se parecían | Porque Alma la robó | Porque estaban rotas | Por hacer un regalo | Cada uno cogió la del otro sin darse cuenta: serían parecidas.
¿Cómo se sintió Alma al abrir la maleta? | Sorprendida | Aburrida | Dormida | Contenta | «Abrió su maleta y dio un grito».
¿Qué otro título le va bien? | La maleta cambiada | El hotel vacío | Un día de playa | Los tres martillos perdidos | Todo pasa porque se cambian las maletas.
# El concurso de castillos
> Nora y Abel hacían un castillo de arena para el concurso. Era altísimo. De pronto, una ola se llevó la torre grande.
> Abel quería marcharse. Nora miró el agua que había quedado y tuvo una idea.
> —No es un castillo roto —dijo—. Es un puerto.
> Pusieron dos conchas como barcas y una pluma como bandera. El jurado se quedó un buen rato mirándolo. No ganaron el primer premio, pero sí el de la mejor idea.
¿Qué se llevó la ola? | La torre grande | Las conchas | La bandera | A Abel | «Una ola se llevó la torre grande».
¿Qué quería hacer Abel? | Irse | Empezar otro | Bañarse | Hacer un puerto | «Abel quería marcharse».
¿Qué usaron como barcas? | Dos conchas | Dos plumas | Dos piedras | Dos zapatillas | «Pusieron dos conchas como barcas».
¿Quiénes son «el jurado»? | Los que eligen quién gana | Los que venden helados | Los que nadan | Los amigos de Nora | Son las personas que dan los premios.
¿Qué enseña esta historia? | Un problema puede dar una idea | Ganar siempre es lo mejor | La arena es mala | Es mejor rendirse | La ola rompió el castillo y Nora lo convirtió en un puerto.
# El ratón que no sabía silbar
> Todos los ratones del molino sabían silbar menos Migas. Lo intentaba cada mañana y solo le salía aire.
> Una noche, el gato entró sin hacer ruido. Los ratones se asustaron tanto que a ninguno le salió el silbido de aviso.
> Migas sopló con todas sus fuerzas. ¡Fffff! La vela se apagó y todo quedó a oscuras. Así pudieron escapar.
> Desde entonces, nadie se ríe de cómo sopla Migas.
¿Qué no sabía hacer Migas? | Silbar | Correr | Soplar | Comer | «Todos los ratones del molino sabían silbar menos Migas».
¿Qué apagó Migas? | La vela | El molino | La luna | El fuego de la cocina | «La vela se apagó y todo quedó a oscuras».
¿Por qué pudieron escapar? | Porque el gato no los veía | Porque el gato era bueno | Porque silbaron | Porque era de día | Todo quedó a oscuras.
¿Por qué no silbaron los demás? | Estaban muy asustados | Estaban todos dormidos | No querían | No sabían | «Se asustaron tanto que a ninguno le salió el silbido».
¿Qué enseña el cuento? | Cada uno sirve para algo | Los gatos son malos | Hay que dormir pronto | Silbar es fácil | Soplar, que parecía no servir, los salvó a todos.
# Las abejas bailan
> Cuando una abeja encuentra muchas flores, vuelve a su colmena para contarlo. Pero las abejas no hablan: bailan.
> La abeja camina moviendo la tripa y da vueltas. Con ese baile dice a las demás hacia dónde tienen que volar y si está lejos.
> Las otras la siguen, tocándola en la oscuridad de la colmena. Después salen volando y encuentran las flores.
¿Qué hace la abeja cuando encuentra flores? | Vuelve a la colmena | Se queda a dormir | Llama a un pájaro | Cambia de color | «Vuelve a su colmena para contarlo».
¿Para qué baila? | Para decir dónde hay flores | Para calentar la colmena | Para jugar | Para asustar | Dice «hacia dónde tienen que volar y si está lejos».
¿Qué es una «colmena»? | La casa de las abejas | Una flor llena de miel | Un baile | Un camino | La abeja vuelve allí con las demás.
¿Cómo está la colmena por dentro? | Oscura | Con mucha luz | Llena de agua | Vacía | El texto habla de «la oscuridad de la colmena».
¿De qué trata el texto? | De cómo se avisan las abejas | De cómo se hace la miel | De las flores del campo | De bailes de personas | Explica que avisan con un baile.
# Por qué flota un barco
> Si tiras una piedra pequeña al agua, se hunde. Un barco pesa muchísimo más y flota. ¿Cómo puede ser?
> El secreto está en su forma. El barco es ancho y está hueco: dentro tiene mucho aire. Al ponerse en el agua, la empuja hacia los lados, y el agua lo empuja a él hacia arriba.
> Haz la prueba. Una bola de plastilina se hunde. Si con ella haces un cuenco, flota.
¿Qué le pasa a la piedra? | Se hunde | Flota | Se rompe | Vuela | «Si tiras una piedra pequeña al agua, se hunde».
¿Qué tiene dentro el barco? | Mucho aire | Mucha agua | Piedras | Plastilina | «Está hueco: dentro tiene mucho aire».
¿Hacia dónde empuja el agua al barco? | Hacia arriba | Hacia abajo | Hacia atrás | A ningún sitio | «El agua lo empuja a él hacia arriba».
¿Qué quiere decir «hueco»? | Vacío por dentro | Muy pesado | Muy largo | Pintado | Lo explica después: dentro tiene aire.
¿Para qué sirve la prueba de la plastilina? | Para ver que importa la forma | Para jugar a cocinar | Para mezclar los colores | Para limpiar | Es la misma plastilina, pero con otra forma flota.
# Los dientes de leche
> Los bebés nacen casi siempre sin dientes a la vista. Los primeros salen hacia los seis meses. Son los dientes de leche, y en total hay veinte.
> Hacia los seis años empiezan a caerse. No es que estén malos: debajo viene creciendo otro más grande que los empuja.
> Los nuevos se llaman definitivos y tienen que durar toda la vida. Por eso hay que cepillarlos cada día.
¿Cuántos dientes de leche hay? | Veinte | Seis | Diez | Cien | «En total hay veinte».
¿Por qué se cae un diente de leche? | Porque otro lo empuja | Porque está malo | Por beber leche | Porque se cepilla | «Debajo viene creciendo otro más grande que los empuja».
¿Qué quiere decir «definitivos»? | Que ya no cambian | Que son de leche | Que son pequeños | Que se caen pronto | «Tienen que durar toda la vida».
¿Cuándo salen los primeros? | Hacia los seis meses | A los seis años | Al nacer | A los veinte años | «Los primeros salen hacia los seis meses».
¿Por qué hay que cuidar los nuevos? | Porque no salen otros | Porque son de leche | Porque se caen mañana | Porque son feos | Duran toda la vida: si se pierden, no hay más.`),
  // 3.º
  largas(`
# El buzón del parque
> En el parque de Vega había un buzón viejo que ya nadie abría. Una tarde, para probar, Vega metió una nota: «¿Hay alguien?».
> Al día siguiente encontró otra dentro: «Sí. ¿Te gustan los caramelos de limón?».
> Durante dos semanas se escribieron cada día. Vega contó que se había mudado y que aún no tenía amigos. Quien contestaba le hablaba de los pájaros del parque, y siempre con una letra temblorosa.
> El viernes, Vega se escondió detrás de un pino. Vio llegar a don Julián, el señor del banco verde que nunca hablaba con nadie. Llevaba un sobre y dos caramelos.
> Vega salió de su escondite y se sentó a su lado. Aquel día no hizo falta escribir.
¿Qué metió Vega en el buzón la primera vez? | Una nota con una pregunta | Un caramelo | Una carta a su abuela | Un pájaro de papel | «Vega metió una nota», y en ella preguntaba si había alguien.
¿Quién contestaba las notas? | Don Julián | Otra niña | El cartero | Un pájaro | Lo ve llegar con un sobre desde detrás del pino.
¿Qué pista decía que era una persona mayor? | La letra temblorosa | Los caramelos | El color del buzón | Los pájaros | «Siempre con una letra temblorosa».
¿En qué se parecían Vega y don Julián? | Los dos estaban solos | Los dos eran nuevos | Los dos eran carteros | Tenían la misma edad | Ella «aún no tenía amigos» y él «nunca hablaba con nadie».
¿Por qué «no hizo falta escribir»? | Porque ya podían hablar | Porque se enfadaron | Porque no tenían papel | Porque era de noche | Vega se sentó a su lado: ya se conocían.
# La carrera de Tomás
> Tomás corría siempre el último. Por eso, cuando la profesora anunció una carrera de cinco kilómetros por parejas, nadie lo eligió. Bueno, casi nadie: Irene, la más rápida, levantó la mano.
> —¿Estás segura? —le preguntó él.
> —Tú conoces el monte mejor que ninguno —contestó Irene.
> Al llegar al cruce del arroyo, las demás parejas siguieron las flechas. Tomás se paró. Una flecha estaba torcida: el viento la había girado. Miró el musgo, miró el molino a lo lejos y señaló el otro camino.
> Llegaron andando, muertos de risa y los primeros. Los demás aparecieron media hora después, llenos de barro.
¿Con quién corrió Tomás? | Con Irene | Con la profesora | Solo | Con su hermano | «Irene, la más rápida, levantó la mano».
¿Por qué lo eligió Irene? | Porque conocía el monte | Porque era el más rápido | Porque eran primos | Porque se lo mandaron | «Tú conoces el monte mejor que ninguno».
¿Qué le pasaba a la flecha? | El viento la había girado | Estaba pintada | No se veía | Alguien la había pintado | «Una flecha estaba torcida: el viento la había girado».
¿Por qué llegaron tarde los demás? | Se equivocaron de camino | Se pararon a comer un rato | Iban andando | Se cansaron | Siguieron la flecha torcida y llegaron llenos de barro.
¿Cuál es la idea principal? | Correr mucho no lo es todo | El monte es peligroso | Las flechas son inútiles | El viento gana siempre | Ganaron porque Tomás se fijó, no por ir más deprisa.
# Una estrella en el tarro
> La noche en que se fue la luz en todo el pueblo, Martina no tuvo miedo. Salió al patio con un tarro de cristal.
> —Voy a cazar una estrella para la abuela —dijo.
> Llenó el tarro de agua, lo dejó en el suelo y se tumbó a mirar. Dentro del agua temblaba un puntito blanco.
> Con muchísimo cuidado, llevó el tarro a la habitación de la abuela. Pero al llegar, la estrella ya no estaba.
> —Se ha escapado —dijo Martina, muy triste.
> La abuela se levantó de la cama por primera vez en una semana, le dio la mano y dijo:
> —Entonces tendremos que ir a buscarla juntas.
¿Por qué estaba todo oscuro? | Se había ido la luz | Era un eclipse | Había niebla | Cerraron las ventanas | «Se fue la luz en todo el pueblo».
¿Qué era el puntito blanco del agua? | El reflejo de una estrella | Una luciérnaga | Un trocito roto del cristal | Una bombilla | El agua reflejaba el cielo, como un espejo.
¿Por qué desapareció en la habitación? | Allí no se veía el cielo | Se rompió el tarro | La abuela la dejó escapar | Se secó el agua | Sin cielo encima no hay nada que reflejar.
¿Cómo estaba la abuela esos días? | Enferma o sin fuerzas | De viaje | Muy enfadada | Trabajando mucho | Se levantó «por primera vez en una semana».
¿Qué consiguió Martina? | Que la abuela se levantara | Guardar una estrella | Que volviera la luz | Que se acabara la tormenta | La abuela salió con ella a buscar la estrella.
# El pulpo, un genio con ocho brazos
> El pulpo vive en el mar y no tiene ni un solo hueso. Por eso puede meterse por agujeros muy pequeños: le basta con que quepa su pico, que es la única parte dura de su cuerpo.
> Tiene tres corazones y la sangre azul. En cada uno de sus ocho brazos hay ventosas, con las que agarra y también saborea lo que toca.
> Cuando lo atacan, tiene varios trucos. Puede cambiar de color para parecerse a las rocas o soltar una nube de tinta y huir.
> Además, es muy listo. En los acuarios se ha visto a pulpos abrir tarros para sacar la comida que hay dentro.
¿Cuántos corazones tiene el pulpo? | Tres | Uno | Dos | Ocho | «Tiene tres corazones y la sangre azul».
¿Por qué cabe por agujeros pequeños? | No tiene huesos | Es muy delgado | Encoge al nadar | Tiene tinta | «No tiene ni un solo hueso. Por eso puede meterse por agujeros muy pequeños».
¿Para qué le sirven las ventosas? | Para agarrar y saborear | Para respirar bajo el agua | Para ver | Para soltar tinta | «Con las que agarra y también saborea lo que toca».
¿Qué demuestra lo de los tarros? | Que es inteligente | Que tiene hambre | Que es muy fuerte | Que vive en casas | El texto lo pone como ejemplo de que «es muy listo».
¿Qué quiere decir «huir»? | Escapar | Atacar | Dormir | Comer | Suelta la tinta para que no lo cojan.
# El viaje de una carta
> Hoy mandamos mensajes que llegan en un segundo, pero una carta hace un viaje mucho más largo.
> Primero, alguien la escribe, la mete en un sobre y pega un sello, que es la forma de pagar el viaje. Después la echa a un buzón.
> Un cartero vacía el buzón y lleva las cartas a un edificio grande. Allí, unas máquinas leen el código postal, que son cinco números, y las separan según su destino.
> De noche, las cartas viajan en camión, en tren o en avión. Por la mañana llegan a la oficina de cada pueblo, y otro cartero las reparte casa por casa.
¿Para qué sirve el sello? | Para pagar el viaje | Para cerrar el sobre | Para poner el nombre | Para adornar | «Un sello, que es la forma de pagar el viaje».
¿Cuántos números tiene el código postal? | Cinco | Dos | Tres | Nueve | «El código postal, que son cinco números».
¿Qué hacen las máquinas? | Separan las cartas por destino | Escriben las cartas | Vacían los buzones | Reparten las cartas en casa | «Las separan según su destino».
¿Qué pasa justo después de echarla al buzón? | Un cartero la recoge | Viaja en avión | Se pega el sello | Llega a la casa | «Un cartero vacía el buzón».
¿Cómo está ordenado el texto? | Paso a paso, en el tiempo | De mejor a peor | De lo cercano a lo lejano | Por colores | Usa «primero», «después», «de noche», «por la mañana».
# ¿Por qué bostezamos?
> Abrimos la boca, tomamos mucho aire y se nos cierran los ojos. Un bostezo dura unos seis segundos y es casi imposible pararlo a la mitad.
> Bostezamos cuando tenemos sueño, pero también cuando nos aburrimos. Los científicos todavía no están seguros de para qué sirve. Algunos piensan que ayuda a enfriar un poco el cerebro y a seguir despiertos.
> Lo que sí saben es que se contagia. Si ves bostezar a otra persona, es fácil que bosteces tú. Incluso puede pasarte al leer la palabra «bostezo».
> No somos los únicos: también bostezan los perros, los gatos y hasta los peces abren la boca de una forma parecida.
¿Cuánto dura un bostezo? | Unos seis segundos | Un minuto | Media hora | Un segundo | «Un bostezo dura unos seis segundos».
¿Qué NO saben seguro los científicos? | Para qué sirve | Si se contagia | Cuándo pasa | Si los perros bostezan | «Todavía no están seguros de para qué sirve».
¿Qué quiere decir que un bostezo «se contagia»? | Que pasa de unos a otros | Que es una enfermedad | Que da fiebre | Que es peligroso | «Si ves bostezar a otra persona, es fácil que bosteces tú».
¿Cuándo bostezamos, además de con sueño? | Cuando nos aburrimos | Cuando corremos mucho | Cuando reímos | Cuando comemos | «También cuando nos aburrimos».
¿Cuál es el tema del texto? | Los bostezos | El sueño de los gatos | El cerebro | Las enfermedades | Todos los párrafos hablan de bostezar.`),
  // 4.º
  largas(`
# El reloj de la torre
> El reloj del ayuntamiento llevaba cuarenta años parado a las cinco y diez. La gente del pueblo se había acostumbrado. «Quedamos a las cinco y diez», decían en broma, porque así nadie llegaba tarde.
> El día que cumplió diez años, Leire pidió un regalo extraño: subir a la torre. El alcalde, muerto de risa, le dejó la llave.
> Arriba olía a polvo y a palomas. Leire no sabía nada de relojes, pero sí sabía mirar. Entre dos ruedas dentadas encontró un nido abandonado, seco y duro como una piedra. Lo sacó con las dos manos.
> No pasó nada. Desilusionada, empezó a bajar la escalera. Iba por el último peldaño cuando sonó una campanada, y luego otra.
> En la plaza, todo el mundo miró hacia arriba. Aquella tarde, por primera vez en cuarenta años, alguien llegó tarde.
¿A qué hora se había parado el reloj? | A las cinco y diez | A las doce | A las diez y cinco | A las cuatro | «Llevaba cuarenta años parado a las cinco y diez».
¿Qué había parado el reloj? | Un nido entre las ruedas | El polvo | Una campana que se rompió | El alcalde | «Entre dos ruedas dentadas encontró un nido abandonado».
¿Por qué le dio la llave el alcalde? | No creía que pudiera arreglarlo | Porque era su padre | Porque ella era relojera | Porque el reloj era de su familia | Se la dio «muerto de risa»: no se lo tomó en serio.
¿Qué quiere decir «desilusionada»? | Triste porque esperaba otra cosa | Muy cansada | Con miedo a que la riñeran | Llena de polvo | Esperaba que funcionara y «no pasó nada».
¿Por qué alguien llegó tarde aquella tarde? | El reloj volvía a marcar la hora | La plaza estaba cerrada | Se cayó la torre | Las campanadas le dieron miedo | Con el reloj parado nadie podía llegar tarde.
# El partido de los calcetines
> Faltaba una hora para la final y el equipo de Samir no tenía camisetas. La lavadora de su madre las había dejado todas de color rosa.
> —Yo así no salgo —dijo Hugo, el portero.
> El otro equipo, los Tiburones, ya calentaba en el campo con su uniforme nuevo. Alguien señaló hacia el banquillo y se oyeron risas.
> Samir se puso su camiseta rosa, despacio. Luego sacó dos calcetines, también rosas, y se los colocó en las manos como si fueran guantes. Hugo lo miró, muy serio, y de pronto soltó una carcajada. Se puso los calcetines y corrió hacia la portería.
> Perdieron por un gol. Pero al domingo siguiente, medio colegio pidió jugar de rosa, y en los Tiburones había tres que preguntaban con qué detergente se conseguía.
¿Por qué eran rosas las camisetas? | Se tiñeron en la lavadora | Las compraron así | Las pintó Hugo | Eran del otro equipo | «La lavadora de su madre las había dejado todas de color rosa».
¿Quién era Hugo? | El portero | El entrenador | Un tiburón | El árbitro | «Dijo Hugo, el portero».
¿Qué hizo cambiar de idea a Hugo? | La broma de los calcetines | Un premio | Que lo mandó su madre | Que le dieron otra camiseta | Al verla «soltó una carcajada» y corrió a la portería.
¿Cómo acabó el partido? | Perdieron por un gol | Ganaron la final | Empataron | No se jugó | «Perdieron por un gol».
¿Qué cuenta de verdad esta historia? | Reírse de uno mismo quita la vergüenza | La ropa hay que lavarla con cuidado | Ganar es lo importante | El rosa da mala suerte | Lo que daba vergüenza acabó poniéndose de moda.
# La isla que se movía
> Los marineros del Gaviota vieron tierra al amanecer. Era una isla pequeña, redonda y sin un solo árbol. Llevaban nueve días sin pisar suelo firme, así que bajaron a celebrarlo.
> La cocinera, Brisa, notó algo raro. La arena no era arena: estaba lisa y resbaladiza. Puso la mano y sintió un latido lento, como un tambor muy lejano.
> —Apagad la hoguera —dijo en voz baja—. Y recoged sin correr.
> —¿Por qué hablas así? —se rio el capitán.
> Entonces, a cincuenta pasos, la isla abrió un ojo.
> Nadie gritó. Volvieron al barco de puntillas. Brisa fue la última y, antes de subir, dejó en el agua un cesto de pescado. El ojo la miró un momento y se cerró, y la isla se hundió despacio, sin hacer ni una ola.
¿Cuántos días llevaban en el mar? | Nueve | Cincuenta | Uno | Veinte | «Llevaban nueve días sin pisar suelo firme».
¿Qué era en realidad la isla? | Un animal enorme | Un barco hundido | Una roca | Un volcán | Tenía un latido y abrió un ojo.
¿Qué notó Brisa al poner la mano? | Un latido | Calor de fuego | Agua fría | Un pinchazo | «Sintió un latido lento, como un tambor muy lejano».
¿Para qué dejó Brisa el pescado? | Para dar las gracias o pedir perdón | Porque estaba malo | Para pescar más | Para que pesara menos el barco | Es un gesto amable con el animal al que habían molestado.
¿Por qué habló Brisa en voz baja? | Para no despertar a la isla | Porque estaba ronca | Para que no la oyera nadie más | Porque tenía sueño | Ya sospechaba que estaba viva.
# Los castores, ingenieros del río
> Los castores son roedores, como los ratones, pero pueden pesar más de veinte kilos. Sus dientes no dejan de crecer nunca, así que roer madera les ayuda a gastarlos.
> Con ellos derriban árboles, y con las ramas, las piedras y el barro levantan presas que cortan el río. ¿Para qué tanto trabajo? Detrás de la presa se forma una laguna tranquila. En ella construyen su casa, la madriguera, con la entrada bajo el agua. Así, los lobos y los osos no pueden entrar.
> Sin saberlo, los castores ayudan a muchos otros animales. En sus lagunas viven ranas, peces, patos y libélulas. Y cuando hay sequía, la presa guarda agua.
> Por eso, algunos países los han devuelto a ríos de los que habían desaparecido.
¿Por qué roen madera, además de para construir? | Para gastar los dientes | Para afilar las uñas | Porque no hay peces | Para hacer ruido | «Roer madera les ayuda a gastarlos».
¿Qué se forma detrás de la presa? | Una laguna | Una cascada | Un bosque | Un desierto | «Detrás de la presa se forma una laguna tranquila».
¿Por qué la entrada está bajo el agua? | Para que no entren lobos ni osos | Porque hace calor | Para pescar sin salir de casa | Porque no saben cavar | «Así, los lobos y los osos no pueden entrar».
¿Qué es una «presa» en este texto? | Un muro que corta el río | Un animal que han cazado | Una cárcel | Un árbol caído | La levantan con ramas, piedras y barro.
¿Por qué algunos países los han devuelto a sus ríos? | Porque ayudan a otros animales | Porque dan leche | Porque nadie los quería cazar | Para vender madera | El texto dice que sus lagunas dan casa a muchos animales y guardan agua.
# El chicle que fue al espacio
> ¿Qué hacen los astronautas para lavarse los dientes? En la Estación Espacial no hay lavabo: las gotas de agua flotarían por todas partes y podrían estropear los aparatos.
> El astronauta aprieta una bolsa y sale una bolita de agua, que se queda pegada al cepillo. Pone pasta, se cepilla como en casa y al terminar tiene dos opciones: tragarse la espuma o escupirla en una toalla.
> Tampoco hay ducha. Se limpian con toallitas húmedas y usan un champú que no necesita aclarado.
> El agua, además, es muy valiosa allí arriba, porque llevarla desde la Tierra cuesta muchísimo. Por eso unas máquinas recogen el sudor, el vapor de la respiración y hasta la orina, y los convierten en agua limpia para beber.
¿Por qué no hay lavabo? | Las gotas de agua flotarían | No hay sitio para ponerlo | No se lavan | Es muy caro | «Las gotas de agua flotarían por todas partes».
¿Dónde pueden escupir la espuma? | En una toalla | En el suelo | Por la ventana | En el lavabo | «Tragarse la espuma o escupirla en una toalla».
¿Cómo es el champú que usan? | No necesita aclarado | Hace mucha espuma | Es de colores | Se bebe | «Usan un champú que no necesita aclarado».
¿Por qué limpian y vuelven a usar el agua? | Porque llevarla es muy caro | Porque así sabe mucho mejor | Porque sobra | Porque está fría | «Llevarla desde la Tierra cuesta muchísimo».
El título no encaja con el texto. ¿Cuál le iría mejor? | Cómo se lavan los astronautas | Un viaje muy largo a la Luna | Los dientes de leche | Cómo se hace el champú | El texto cuenta cómo se asean, y nunca habla de un chicle.
# La siesta de los murciélagos
> Los murciélagos son los únicos mamíferos que vuelan de verdad. Sus alas son, en realidad, unas manos: tienen dedos larguísimos unidos por una piel muy fina.
> Duermen de día, cabeza abajo, agarrados con las patas al techo de una cueva o a una rama. En esa postura, el peso de su cuerpo cierra las garras, y no gastan fuerza. Además, para echar a volar solo tienen que soltarse.
> De noche salen a cazar. Como hay poca luz, lanzan sonidos muy agudos que nosotros no oímos. El sonido choca con un mosquito y vuelve en forma de eco. Así saben dónde está y a qué distancia.
> Un murciélago pequeño puede comerse cientos de insectos en una noche. Tenerlos cerca es una suerte.
¿Qué son en realidad las alas del murciélago? | Unas manos | Unas plumas | Unas orejas | Unas patas | «Sus alas son, en realidad, unas manos».
¿Por qué no se cansan al dormir colgados? | El peso cierra las garras | Duermen solo un ratito | Cambian de pata | Se atan | «El peso de su cuerpo cierra las garras, y no gastan fuerza».
¿Cómo encuentran a los mosquitos? | Por el eco de sus sonidos | Por el olor | Con la luz de la luna | Los ven de lejos | «El sonido choca con un mosquito y vuelve en forma de eco».
¿Qué quiere decir un sonido «agudo»? | Muy alto y fino, como un silbato | Muy fuerte, como un trueno | Muy lento | Muy grave, como un tambor | Lo contrario de agudo es grave.
¿Por qué es una suerte tenerlos cerca? | Porque comen muchos insectos | Porque son mascotas | Porque cantan por la noche | Porque dan sombra | «Puede comerse cientos de insectos en una noche».`),
  // 5.º
  largas(`
# La nota de violín
> Desde que se había mudado al tercero B, Darío odiaba los martes. Los martes, de cinco a seis, alguien del cuarto tocaba el violín. No tocaba mal: tocaba siempre lo mismo. Doce notas y un silencio. Doce notas y un silencio, como si se le olvidara el final.
> Harto, un martes subió las escaleras dispuesto a quejarse. Abrió la puerta una mujer de pelo blanco, con el violín en la mano.
> —Perdone —dijo ella antes de que él hablara—. Sé que molesto. Mi marido compuso esta canción y murió sin terminarla. La toco por si algún día se me ocurre cómo sigue.
> Darío no supo qué contestar. Bajó a casa con las doce notas metidas en la cabeza. Las tarareó en la ducha, en el autobús, en el recreo. Y el lunes, mientras fregaba un vaso, le salió la decimotercera.
> El martes, a las cinco, ya estaba sentado en la escalera, esperando a que ella abriera.
¿Qué día y a qué hora sonaba el violín? | Los martes, de cinco a seis | Los lunes, por la noche | Todos los días | Los viernes, a las doce | «Los martes, de cinco a seis, alguien del cuarto tocaba el violín».
¿Por qué tocaba siempre lo mismo? | La canción estaba sin terminar | No sabía otra | Quería molestar | Estaba aprendiendo a tocar | «Mi marido compuso esta canción y murió sin terminarla».
¿Qué quiere decir «dispuesto a quejarse»? | Decidido a protestar | Con ganas de cantar | Muerto de miedo | Obligado a pedir perdón | Subió «harto» de oír siempre lo mismo.
¿Qué le pasó a Darío el lunes? | Se le ocurrió cómo seguía | Se mudó de casa | Se le olvidó la canción | Rompió el violín | «Le salió la decimotercera».
¿Cómo cambia Darío a lo largo del cuento? | Del enfado a querer ayudar | De la alegría al enfado | Del miedo a la risa | No cambia nada | Empieza odiando los martes y acaba esperando que llegue la hora.
# El vigilante del museo
> A Celia le tocaba hacer un trabajo sobre un cuadro y eligió el más pequeño del museo, para acabar antes. Era un paisaje con un río, tres vacas y poco más.
> —Buena elección —dijo una voz. Era el vigilante, un hombre flaco sentado en una silla—. Llevo once años mirándolo y el mes pasado encontré una cosa nueva.
> —¿En ese? ¡Si no tiene nada!
> —Eso pensaba yo. ¿Cuántas sombras hay?
> Celia contó: la del árbol, la de la barca, la de las vacas. Cuatro vacas. Cuatro sombras de vaca, para tres vacas.
> Se acercó tanto que casi tocó el cristal. Debajo de la hierba, muy borrada, se adivinaba una mancha marrón. El pintor había tapado una de las vacas y se había olvidado de su sombra.
> Aquel trabajo, que iba a ser de una página, tuvo nueve. Y Celia nunca volvió a decir que en un sitio no había nada.
¿Por qué eligió Celia ese cuadro? | Para acabar pronto | Porque era el más famoso | Porque le gustaban las vacas | Se lo mandó el vigilante | «Eligió el más pequeño del museo, para acabar antes».
¿Qué había de raro en el cuadro? | Sobraba una sombra | Faltaba el río | Las vacas eran azules | No estaba firmado | «Cuatro sombras de vaca, para tres vacas».
¿Qué había hecho el pintor? | Tapar una vaca | Pintar de noche | Copiar otro cuadro | Romper el cristal | «El pintor había tapado una de las vacas y se había olvidado de su sombra».
«Se adivinaba una mancha» quiere decir que… | se veía muy poco | se resolvía un acertijo | brillaba mucho | alguien la inventó | Estaba «muy borrada».
¿Qué aprendió Celia? | Que mirando despacio se descubren cosas | Que los museos son aburridos | Que los pintores no se equivocan | Que es mejor un cuadro grande | Por eso «nunca volvió a decir que en un sitio no había nada».
# Mensaje en la nieve
> La tormenta había borrado el sendero. Ainhoa, su padre y el perro, Trasgo, llevaban dos horas andando en círculos, y lo sabían porque habían pasado tres veces por delante del mismo abeto partido.
> —Nos quedamos aquí —decidió su padre—. Lo primero es no perderse más.
> Cavaron un hueco en la nieve, al abrigo de unas rocas, y se sentaron sobre las mochilas para no tocar el suelo helado. Ainhoa miraba el cielo. Cuando se abrió un claro, se le ocurrió una idea. Con ramas oscuras del abeto escribió en la ladera tres letras enormes: SOS.
> Pasó una hora. Pasó otra. Trasgo levantó las orejas mucho antes de que ellos oyeran nada.
> El helicóptero dio dos vueltas y movió la luz: los había visto. Más tarde, el piloto les contó que no buscaba a nadie. Volvía a su base y vio unas letras donde no tenía que haber letras.
¿Cómo sabían que andaban en círculos? | Pasaban por el mismo abeto | Lo vieron en un mapa viejo | Lo dijo el perro | Vieron sus casas | «Habían pasado tres veces por delante del mismo abeto partido».
¿Por qué se sentaron sobre las mochilas? | Para no tocar el suelo helado | Para que no se las llevara el viento | Porque estaban rotas | Para verse mejor | «Para no tocar el suelo helado».
¿Por qué usó ramas oscuras? | Para que se vieran sobre la nieve | Porque pesaban menos que las piedras | Porque olían bien | Porque no tenían cuerda | Lo oscuro destaca sobre lo blanco.
«Al abrigo de unas rocas» quiere decir… | protegidos por ellas | con un abrigo puesto | encima de ellas | lejos de ellas | Las rocas les paraban el viento.
¿Qué salvó de verdad a la familia? | La idea de las letras | Que el piloto los buscaba | Que Trasgo ladró | Que siguieron andando | El piloto «no buscaba a nadie»: vio las letras.
# La ruta de la pimienta
> Hoy la pimienta está en todas las cocinas, pero hace seiscientos años valía muchísimo. En Europa no crecía: venía de la India, y para llegar hasta aquí pasaba por muchas manos. Cada comerciante la vendía un poco más cara que el anterior.
> ¿Por qué la deseaban tanto? Daba sabor a platos sin gracia, se usaba en medicinas y, sobre todo, servía para presumir. Poner especias en la mesa era una forma de decir «soy rico».
> Varios reinos quisieron ir a buscarla ellos mismos, por mar. Los portugueses bajaron por la costa de África hasta que, en 1498, Vasco de Gama llegó a la India. Unos años antes, en 1492, Cristóbal Colón había navegado hacia el oeste con la misma idea. No encontró pimienta: encontró América.
> Así, unas bolitas negras que caben en un salero ayudaron a cambiar los mapas del mundo.
¿De dónde venía la pimienta? | De la India | De América | De África | De Portugal | «En Europa no crecía: venía de la India».
¿Por qué era tan cara? | Pasaba por muchos comerciantes | Era muy difícil de moler | Pesaba mucho | Se estropeaba en un día | «Cada comerciante la vendía un poco más cara que el anterior».
¿Qué viaje fue antes? | El de Colón, en 1492 | El de Vasco de Gama, en 1498 | Fueron el mismo año | El texto no lo dice | 1492 va antes que 1498: «Unos años antes».
¿Qué buscaba Colón navegando hacia el oeste? | Llegar a la India por otro camino | Descubrir un continente nuevo | Conocer África | Vender pimienta | «Con la misma idea»: ir a buscar las especias.
¿Cuál es la idea principal? | Una especia empujó grandes viajes | La pimienta pica mucho | Los ricos comían mejor | Portugal tenía muchos barcos | Lo resume el final: «ayudaron a cambiar los mapas del mundo».
# Dormir para aprender
> Mucha gente cree que, al dormir, el cerebro se apaga. Es justo al revés: mientras tú descansas, él hace horas extra.
> Durante el día aprendes cientos de cosas: una cara nueva, una regla de ortografía, un truco con el balón. Todo queda guardado de forma provisional, como papeles amontonados en una mesa. Por la noche, el cerebro ordena la mesa. Repasa lo importante, lo une con lo que ya sabías y tira lo que no sirve.
> Por eso, estudiar hasta muy tarde la noche antes de un examen es un mal negocio. Ganas una hora de libro y pierdes la hora en que todo eso se iba a guardar.
> Los expertos aconsejan que los niños de entre seis y doce años duerman de nueve a doce horas. Además, conviene apagar las pantallas un rato antes de acostarse: su luz engaña al cuerpo, que cree que todavía es de día.
¿Cuántas horas aconsejan dormir a tu edad? | De nueve a doce | De cinco a seis | Catorce | Las que quieras | «Los niños de entre seis y doce años duerman de nueve a doce horas».
¿Qué hace el cerebro de noche? | Ordena lo aprendido | Se apaga | Olvida todo | Aprende idiomas | «Repasa lo importante, lo une con lo que ya sabías y tira lo que no sirve».
«Guardado de forma provisional» quiere decir… | por poco tiempo | para siempre | en un cajón | con mucho cuidado | Es como dejar los papeles en la mesa hasta ordenarlos.
¿Con qué compara el texto lo aprendido de día? | Con papeles en una mesa | Con un balón | Con un libro cerrado | Con una pantalla | «Como papeles amontonados en una mesa».
¿Qué intenta el texto? | Convencerte de que duermas bien | Contar un sueño | Vender una cama | Explicar cómo es un examen | Da razones y consejos sobre el sueño.
# Un desierto de plástico
> En medio del océano Pacífico hay una zona enorme donde las corrientes giran como un remolino lento. Todo lo que flota acaba allí: redes de pesca, botellas, tapones, cepillos de dientes.
> A veces la llaman «isla de basura», pero el nombre engaña. No se puede caminar por ella, y desde un barco puede que no veas casi nada. La mayor parte de los trozos son diminutos, más pequeños que un grano de arroz. El sol y las olas rompen el plástico en pedazos cada vez más pequeños, pero no lo hacen desaparecer.
> Ese es el problema. Los peces, las tortugas y las aves confunden los trozos con comida.
> Hay barcos que recogen parte de esa basura con grandes redes. Es un trabajo útil, pero lento, y los científicos repiten lo mismo: si la bañera se desborda, antes de fregar hay que cerrar el grifo.
¿Dónde está esa zona? | En el océano Pacífico | En el mar Mediterráneo | En una playa | En un desierto | «En medio del océano Pacífico».
¿Por qué dice que el nombre «isla» engaña? | No es tierra firme ni se ve bien | Porque está en un lago | Porque allí vive muchísima gente | Porque es muy pequeña | «No se puede caminar por ella» y los trozos «son diminutos».
¿Qué hacen el sol y las olas? | Rompen el plástico en trozos | Lo hacen desaparecer del todo | Lo hunden | Lo limpian | «Rompen el plástico en pedazos cada vez más pequeños».
¿Qué quiere decir aquí «cerrar el grifo»? | Dejar de tirar plástico | Ahorrar agua al ducharse | Recoger más basura | Vaciar el mar | Antes de limpiar hay que dejar de ensuciar.
¿Por qué es peligroso para los animales? | Lo confunden con comida | Hace ruido cuando se mueve | Calienta el agua | Los asusta | «Confunden los trozos con comida».`),
  // 6.º
  largas(`
# La última función
> El teatro Avenida cerraba el domingo. En su lugar iban a construir un aparcamiento, y don Eladio, que llevaba cuarenta y dos años de acomodador, no había dicho ni una palabra sobre el asunto.
> —¿No le da pena? —le preguntó Noa, que iba todos los sábados con su tía.
> —Me da tos —contestó él—. Es el polvo.
> El domingo, la sala se llenó. Actuaba una compañía de aficionados y la obra era regular, siendo amables. En el segundo acto, el protagonista se quedó en blanco. Abría la boca y no salía nada. Pasaron diez segundos, que en un teatro son un siglo.
> Entonces, desde el pasillo, una voz ronca dijo la frase que faltaba. Y la siguiente. El actor la repitió, aliviado, y la obra siguió adelante.
> Todas las cabezas se giraron. Don Eladio, con su linterna, miraba al suelo.
> —¿Se sabe esta obra entera? —susurró Noa.
> —Me las sé todas —dijo él—. Cuarenta y dos años, niña. Alguien tenía que escucharlas.
> Al acabar, los actores bajaron al pasillo y lo subieron al escenario. Era la primera vez que lo pisaba.
¿Por qué cerraba el teatro? | Iban a hacer un aparcamiento | Se había quemado | Ya no iba nadie a las obras | Don Eladio se jubilaba | «En su lugar iban a construir un aparcamiento».
¿En qué trabajaba don Eladio? | Llevaba a la gente a su asiento | Escribía las obras de teatro | Era actor | Vendía coches | Era acomodador: por eso está en el pasillo con una linterna.
«Se quedó en blanco» quiere decir que… | olvidó lo que tenía que decir | se puso pálido por una enfermedad | iba vestido de blanco | se apagó la luz | «Abría la boca y no salía nada».
Cuando dice «Me da tos. Es el polvo», ¿qué le pasa? | Disimula su tristeza | Está resfriado | Está enfadado con Noa | No oye bien | Le preguntan si le da pena y cambia de tema.
¿Qué siente el lector por don Eladio al final? | Que por fin se le reconoce | Que se equivocó | Que quería ser rico | Que no le gustaba el teatro | «Era la primera vez que lo pisaba», y gracias a lo que sabía.
# El mapa de las cicatrices
> En clase de plástica había que dibujar un mapa de un lugar importante. Los demás dibujaron su pueblo, el estadio, la casa de la playa. Bilal dibujó su rodilla.
> Se oyeron risas. La profesora no se rio.
> —Explícanoslo —le pidió.
> Bilal tragó saliva y señaló con el lápiz.
> —Esto de aquí es la bicicleta sin ruedines. Esta raya larga, la valla del huerto: había que saltarla, porque el perro venía detrás. Y este punto es del día que cruzamos la frontera de noche. Me caí y no lloré, para que no nos oyeran. Tenía cinco años.
> Nadie se reía ya. Desde el fondo, Aroa, que casi nunca hablaba, se remangó el jersey hasta el codo.
> —Yo aquí tengo un hospital —dijo.
> La clase siguiente, la pared se llenó de rodillas, codos y barbillas. Debajo, la profesora puso un cartel: «Atlas de sexto». Fue el único trabajo del curso que nadie quiso llevarse a casa, porque separado ya no era lo mismo.
¿Qué dibujó Bilal? | Su rodilla | El estadio | Su pueblo | Una bicicleta | «Bilal dibujó su rodilla».
¿Qué representan las marcas del dibujo? | Momentos de su vida | Calles de su barrio | Países que quiere ver | Errores del dibujo | Cada cicatriz cuenta algo que le pasó.
¿Por qué no lloró al caerse en la frontera? | Para que no los descubrieran | Porque la herida era pequeña | Porque ya era mayor | Porque dormía | «Me caí y no lloré, para que no nos oyeran».
¿Qué quiere decir Aroa con «aquí tengo un hospital»? | Que tiene una cicatriz de una operación | Que quiere ser médica | Que vive en un hospital | Que ha dibujado el edificio de un hospital | Sigue el juego de Bilal: cada marca es un lugar.
¿Por qué nadie quiso llevarse su dibujo? | Juntos contaban algo entre todos | Porque eran feos | Porque les daba vergüenza | Porque no cabían en la mochila | «Separado ya no era lo mismo».
# La máquina de decir la verdad
> El inventor Casimiro Pons anunció en la plaza una máquina que encendía una luz roja cada vez que alguien mentía. La entrada costaba una moneda, y la cola daba la vuelta a la iglesia.
> El primero fue el panadero. «Mi pan es del día», dijo. Luz roja. La gente aplaudió. Luego, la alcaldesa: «No he subido los impuestos». Luz roja. Carcajadas. El maestro aseguró que nunca se aburría en clase, y la luz casi se funde.
> A media tarde nadie hablaba con nadie. El panadero ya no saludaba a la alcaldesa, y dos hermanas habían reñido por una tarta de 1987.
> Entonces subió Jimena, de once años, y puso la mano en la máquina.
> —Señor Pons, esta máquina funciona de verdad.
> Luz roja.
> Se hizo un silencio enorme. El inventor empezó a recoger los cables muy deprisa. Resultó que la bombilla la encendía él, con el pie, cada vez que le parecía.
> El pueblo tardó una semana en reconciliarse. La tarta, eso sí, sigue sin aclararse.
¿Qué hacía la máquina, según el inventor? | Encender una luz al oír una mentira | Adivinar lo que iba a pasar mañana | Hacer pan | Contar monedas | «Encendía una luz roja cada vez que alguien mentía».
¿Cómo funcionaba en realidad? | El inventor encendía la luz con el pie | Notaba en la voz si alguien mentía | Con una pila mágica | La movía Jimena | «La bombilla la encendía él, con el pie».
¿Por qué fue tan lista la frase de Jimena? | Con luz roja, la máquina se delataba | Porque era muy larga | Porque insultó al inventor | Porque era una adivinanza de números | Si la luz decía que mentía, entonces la máquina no funcionaba.
«Reconciliarse» quiere decir… | volver a ser amigos | cobrar una deuda | mudarse de pueblo | contar la verdad | Habían dejado de hablarse y lo arreglaron.
¿Qué tono tiene el cuento? | Humorístico | De miedo | Triste | Científico | Detalles como la tarta de 1987 buscan hacernos reír.
# Las semillas del fin del mundo
> En una isla de Noruega, cerca del Polo Norte, hay una puerta de hormigón que sale de la montaña. Detrás empieza un túnel de más de cien metros. Al fondo, a dieciocho grados bajo cero, se guardan más de un millón de muestras de semillas de casi todos los países.
> Es el Banco Mundial de Semillas de Svalbard. Se abrió en 2008 y funciona como una copia de seguridad: si una guerra, una plaga o una inundación destruye los cultivos de un país, sus semillas siguen a salvo aquí.
> El lugar no se eligió al azar. El suelo está helado todo el año, de modo que, aunque fallara la electricidad, las semillas tardarían mucho en calentarse. Además, está lejos de casi todo.
> Ya ha hecho falta. En 2015, unos científicos que habían tenido que abandonar su banco de semillas en Siria, por la guerra, pidieron parte de las suyas para volver a empezar. Las sembraron, recogieron semillas nuevas y, años después, devolvieron las que habían pedido prestadas.
> Cada caja pertenece al país que la envió. Nadie más puede abrirla.
¿A qué temperatura se guardan las semillas? | A dieciocho grados bajo cero | A cero grados | A dieciocho grados | A cien grados bajo cero | «A dieciocho grados bajo cero».
¿Por qué lo llama «copia de seguridad»? | Guarda semillas por si se pierden otras | Está en un ordenador | Tiene guardias | Tiene fotos de todas las plantas | «Sus semillas siguen a salvo aquí», aunque se pierdan las del país.
¿Qué ventaja da el suelo helado? | Mantiene el frío aunque falle la luz | Hace que las plantas crezcan antes | Impide que llueva | Facilita cavar | «Aunque fallara la electricidad, las semillas tardarían mucho en calentarse».
«No se eligió al azar» quiere decir que… | se eligió por buenas razones | salió elegido en un sorteo | nadie lo eligió | fue un error | Después explica las razones: el frío y la distancia.
¿Para qué cuenta el caso de Siria? | Para demostrar que es útil | Para hablar de la guerra | Para criticar a los científicos | Para dar una receta | «Ya ha hecho falta»: es un ejemplo real.
# ¿Quién decide lo que ves?
> Abres una aplicación de vídeos para ver uno solo. Media hora después sigues ahí. No es que te falte voluntad: al otro lado hay un programa que trabaja para que te quedes.
> Ese programa se llama algoritmo de recomendación. Se fija en qué vídeos terminas, en cuáles te paras, a qué hora entras. Con esos datos calcula cuál tiene más posibilidades de gustarte a continuación. No le importa si es verdad, si te sienta bien o si mañana tienes un examen. Solo mide una cosa: el tiempo que pasas mirando.
> Esto tiene ventajas. Puedes descubrir una canción o un dibujante que nunca habrías buscado. Pero también tiene un precio. Si solo te enseña lo que ya te gusta, dejas de ver otras opiniones, y acabas pensando que todo el mundo opina como tú.
> ¿Qué puedes hacer? Decide antes de entrar cuánto vas a estar. Quita la reproducción automática. Y busca tú, de vez en cuando, algo que no se parezca a nada de lo que te ofrece.
¿En qué se fija el algoritmo? | En lo que miras y cuánto tiempo | En tus notas | En el color de tu móvil | En lo que dicen tus padres | «En qué vídeos terminas, en cuáles te paras, a qué hora entras».
¿Qué busca conseguir ese programa? | Que pases más tiempo mirando | Que aprendas más | Que duermas bien | Que veas cosas verdaderas | «Solo mide una cosa: el tiempo que pasas mirando».
¿Qué quiere decir que «tiene un precio»? | Que tiene una parte mala | Que hay que pagar dinero | Que es muy barato | Que se vende en tiendas | Después explica el inconveniente: dejas de ver otras opiniones.
¿Qué opina quien escribe? | Tiene ventajas y riesgos | Es maravilloso | Hay que prohibirlo | No tiene importancia | Habla de ventajas, de un precio y da consejos.
¿Para qué sirve el último párrafo? | Para dar consejos | Para contar una historia | Para presentar el tema | Para poner un ejemplo de canción | Usa órdenes amables: «Decide», «Quita», «busca».
# El error que salvó a los marineros
> Hace trescientos años, un marinero tenía más miedo a una enfermedad que a las tormentas. Se llamaba escorbuto. Tras varios meses en alta mar, las encías sangraban, los dientes se caían y las heridas no cerraban. En algunos viajes murió más de la mitad de la tripulación.
> En 1747, el médico escocés James Lind hizo algo poco habitual en su época: comparar. Eligió a doce marineros enfermos y los separó por parejas. Todos comían lo mismo, pero a cada pareja le dio, además, un remedio distinto: sidra, vinagre, agua de mar… A una le dio naranjas y limones. En seis días, esa pareja estaba casi curada. Las demás, no.
> Lind no sabía por qué funcionaba. La causa se descubrió en el siglo XX: a los marineros les faltaba vitamina C, que está en la fruta y la verdura frescas.
> Aun así, la Marina británica tardó más de cuarenta años en repartir zumo de limón en todos sus barcos. Tener la prueba no siempre basta: además, alguien tiene que escucharla.
¿Qué era el escorbuto? | Una enfermedad | Una tormenta | Un barco | Una fruta | «Un marinero tenía más miedo a una enfermedad que a las tormentas». Y dice su nombre.
¿Qué hizo Lind que era poco habitual? | Comparar varios remedios | Navegar en pleno invierno | Comer limones | Curar gratis | «Hizo algo poco habitual en su época: comparar».
¿Por qué comían todos lo mismo? | Para que solo cambiara el remedio | Porque no quedaba más comida a bordo | Para ahorrar | Porque eran amigos | Así, si uno mejora, se sabe que es por el remedio.
¿Qué les faltaba a los marineros? | Vitamina C | Agua | Descanso | Vinagre | «Les faltaba vitamina C, que está en la fruta y la verdura frescas».
El título habla de un «error». ¿Cuál le iría mejor? | El experimento de los limones | Las peores tormentas del mar | Un médico sin suerte | El barco perdido | Lind no se equivocó: hizo un experimento.`),
];
