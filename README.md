# Learn and Play ★

Plataforma web de aprendizaje gratuita para familias para niños de 5 a 12 años: inglés, Matemáticas, Lengua castellana, Ciencias de la Naturaleza y Ciencias Sociales. Aprender da créditos y tiempo para **Friends Stars**, el juego de recompensa.

- El inglés es el área principal: es el primer paso del plan de cada día, el centro del valle y lo primero de Familia
- El viaje del inglés (`js/temario/viajes.js`, `js/viaje.js`, `js/viaje-juego.js`): un cuento seguido en el faro, con seis capítulos por curso. En cada uno se escucha un diálogo, se aprenden sus palabras en las misiones y se habla en la escena; así se gana un sello del pasaporte. Las palabras de cada curso están repartidas entre sus capítulos: al añadir una palabra a `data/` hay que ponerla en uno (`tests/viaje.test.mjs` lo comprueba). Se guarda en `p.viaje`
- 372 palabras de inglés en 31 temas, con dominio por palabra y repetición espaciada
- Temario de 1.º a 6.º en `js/temario/`: 12 niveles por materia (dos por curso) en inglés, mates, lengua, naturaleza y sociales, con contenidos de la Región de Murcia. Los bancos son fichas de una línea fáciles de revisar: pregunta | correcta | falsa | falsa | falsa | explicación (con una o dos falsas si no hay más errores posibles). Corregido en la v3.22 con la revisión pedagógica; las preguntas que se quitaron están en `RETIRADAS` (`js/subjects.js`) y se borran de los repasos guardados
- Antes de los ejercicios, la explicación (`js/explica.js`): la primera vez que sale un tema se cuenta un cuento con viñetas (`js/cuentos/`, dibujadas con `escena.js`) en el que el niño también contesta; los temas sin cuento van con la idea y un ejemplo paso a paso, un toque por paso. Se vuelve a ver tocando el farol del tema o desde la pregunta. Los cuentos vistos se guardan en `learn.cuentos`. Para añadir uno: sus temas, sus viñetas (`v(texto, escena)`) y grabar la voz; `tests/cuentos.test.mjs` lo revisa
- Primero se enseña y luego se pregunta (`js/guias/`): cada tema tiene su idea, un ejemplo resuelto y una pista para el primer fallo; en Mates e Inglés, también un ejemplo a medias y un reto. Una lección explica uno o dos temas nuevos. Para añadir un tema al temario hay que escribir su guía (`tests/guias.test.mjs` lo comprueba)
- Avance por dominio (`js/dominio.js`): un tema se aprende con las 5 primeras a la primera u 8 de 10, y vuelve a preguntarse a los 2, 7, 14 y 30 días. Lo fallado vuelve a los 1, 4 y 10 días. El nivel sube al aprender sus temas. Se guarda en `learn.dom` con la clave `nivel:guía`: si un tema cambia de nivel, de guía o de materia hay que pasar su clave
- Naturaleza y Sociales eran una sola materia («medio») hasta la v3.24. `js/migra.js` reparte una vez el progreso guardado entre las dos y deja la marca `learn.tem`. `played.medio` y `juegos.medio` se conservan y siguen contando para las medallas
- 76 lecturas en Lengua (`js/temario/lecturas.js`), cuatro por nivel, ocho en los dos de 2.º y catorce en los dos de 1.º, y 48 en inglés
- 3.º completo (`js/temario/tercero.js`, `js/guias/tercero.js`), con el mismo reparto en mínimos, deseables y extra que 1.º y 2.º
- 4.º completo (`js/temario/cuarto.js`, `js/guias/cuarto.js`), con el mismo reparto en mínimos, deseables y extra
- 5.º completo (`js/temario/quinto.js`, `js/guias/quinto.js`), con el mismo reparto en mínimos, deseables y extra
- 6.º completo (`js/temario/sexto.js`, `js/guias/sexto.js`), con el mismo reparto en mínimos, deseables y extra
- 1.º completo (`js/temario/primero.js`, `js/guias/primero.js`), con el mismo reparto en mínimos, deseables y extra que 2.º
- 2.º completo (`js/temario/segundo.js`, `js/guias/segundo.js`): cada tema de 2.º lleva su objetivo (mínimo, deseable o extra) y se enseñan en ese orden. Los extra se presentan, pero no frenan el paso de nivel. Quien ya iba por delante recibe los temas nuevos uno a uno
- Formas de responder: elegir, escribir un número, escribir una palabra (`teclea`) y construir una frase con fichas (`ordena`, en `js/temario/ordenar.js`). Todas llevan también opciones, para la ficha y los juegos
- De elegir a responder (`js/formas.js`, `js/formas-juego.js`): cualquier pregunta con opciones puede salir para escribir la cifra o la palabra, construir la respuesta con piezas, clasificar o unir. Se decide sola según la pregunta; las que no se entienden sin ver las opciones se siguen eligiendo
- Inglés, al menos 40 preguntas por tema (`js/temario/ingles-mas.js` y `ingles-mas1.js` a `ingles-mas4.js`, 2.900 nuevas): cada línea `>` da las opciones y la explicación de las que van debajo. `tests/ingles-mas.test.mjs` comprueba que no falte ni se repita nada
- Lengua, al menos 40 preguntas por tema de 1.º a 6.º (`js/temario/lengua-mas.js`, `lengua-mas1.js` a `lengua-mas5.js`): mismo formato, y además la línea `>` puede llevar una plantilla para las que solo cambian en una palabra, y `#` un texto para leer. Lo comprueba `tests/lengua-mas.test.mjs`
- Naturaleza, al menos 40 preguntas por tema de 1.º a 6.º (`js/temario/natura-mas.js`, que junta `natura-mas1.js`, 1.º y 2.º, `natura-mas2.js`, 3.º, `natura-mas3.js`, 4.º, `natura-mas4.js`, 5.º, y `natura-mas5.js`, 6.º): mismo formato que Lengua. Lo comprueba `tests/natura-mas.test.mjs`
- Sociales, al menos 40 preguntas por tema de 1.º a 6.º (`js/temario/sociales-mas.js`, que junta `sociales-mas1.js`, 1.º y 2.º, `sociales-mas2.js`, 3.º, `sociales-mas3.js`, 4.º, `sociales-mas4.js`, 5.º, y `sociales-mas5.js`, 6.º): mismo formato que Lengua. Lo comprueba `tests/sociales-mas.test.mjs`
- Matemáticas, al menos 40 preguntas distintas por tema (`js/temario/mates-mas.js`): los temas que se quedaban cortos suman `TEXTOS`, con el formato de Lengua, y `CUENTAS`, listas que salen de recorrer números. Cada una lleva su pista y, en 1.º y 2.º, su dibujo (`js/temario/mates-ayudas.js`). Los demás temas ya daban más de 40 con sus generadores. Lo comprueba `tests/mates-mas.test.mjs`.
- Taller «Escribir y hablar» de Lengua e Inglés (`js/taller.js`, tareas en `js/temario/taller.js`): dictados, textos y hablar en voz alta. Es voluntario, no corrige la ortografía y el micrófono solo aparece si un adulto lo activa
- Tres premios: estrellas (abren personajes), medallas y trofeos, y minutos de Friends Stars. Sin corazones ni rachas que se rompan
- 12 historias cortas con lectura palabra a palabra y pregunta de comprensión
- Sesiones guiadas, personajes que se abren con estrellas, arcade y phonics
- Los 11 juegos de acción van limpios, sin números ni preguntas. Los retos (`js/retos.js`) solo salen en el nivel experto de cada juego (`js/experto.js`), que se abre tras varias partidas muy buenas, se enciende y apaga a gusto y nunca pide nada por encima del curso. En los campeonatos no hay retos
- Preguntas entre partidas (`js/entre.js`): ninguna con la sesión de hoy hecha; si no, dos cada cinco partidas. En ajedrez y damas, ninguna
- Campeonatos: cinco copas con historia, Liga de las Estrellas y Copa Relámpago, con 41 rivales dibujados (`js/campeonatos.js`, `js/copa.js`, `js/rivales.js`)
- Damas españolas y ajedrez, con lecciones, rivales por niveles y dos jugadores en el mismo dispositivo
- Programar (`js/robot.js`, `js/robot-niveles.js`, `js/robot-juego.js`): el robot Tuerca, 48 niveles en seis mundos (secuencias, buscar errores, repetir, giros, decisiones y órdenes propias) y un creador de niveles. Es voluntario, sin preguntas, y no cuenta para la sesión de hoy. Se guarda en `p.robot` con el id de cada nivel
- Dinero (`js/tienda.js`, `js/tienda-juego.js`): «Mi tienda», comprar, poner precio, cobrar, dar el cambio y ahorrar para diez mejoras, con decisiones sobre gastos, préstamos y engaños. Voluntario, sin contar para la sesión de hoy. La partida se guarda al acabar cada día en `p.tienda`, siempre en céntimos
- Pistas de los juegos de pensar (`js/pistas.js`): cinco al día para Enigmas, Inventos, Tuerca y los retos de ajedrez juntos. Resolver algo nuevo sin pistas devuelve una. Las lecciones no gastan
- Enigmas (`js/enigmas.js`, `js/enigmas-juego.js`): «La mansión de los enigmas», seis salas de lógica con ocho niveles (sospechosos, sillas, sin repetir, luces, cruzar el río y jarras) y un enigma nuevo cada día. Voluntario, sin contar para la sesión de hoy. Los niveles se crean con semilla fija y solución única; las pistas dan el siguiente paso desde donde esté el niño. Se guarda en `p.enigmas`
- Internet (`js/internet.js`, `js/internet-juego.js`): «Escudo en la red», seis juegos de seguridad con seis niveles (mensajes trampa, fotos, claves, ventanas, chat y bulos). Consejos cotejados con INCIBE; nunca pide datos ni contraseñas del niño. Voluntario, sin contar para la sesión de hoy. Se guarda en `p.internet`
- Inventos (`js/inventos.js`, `js/inventos-escenas.js`, `js/inventos-juego.js`): «Taller de inventos», ocho bancos de ocho máquinas (engranajes, balancín, grúas y poleas, máquina en cadena, circuitos, averías eléctricas, electrónica y línea del tiempo), cada una con una meta que se ve cumplida en un dibujo (subir el cubo, abrir el telón), y un tablero libre para inventar. Voluntario, sin contar para la sesión de hoy. Se guarda en `p.inventos`
- Panel de cada niño (`js/panel.js`, `js/logros.js`): 21 medallas de bronce, plata y oro, trofeos, materias y personaje. Se calculan con el progreso ya guardado
- Hasta tres jugadores locales con apodo, curso y personaje propios; nada sale del dispositivo sin la cuenta de familia
- Instalable y sin conexión (PWA), panel familiar con ficha imprimible
- Exportar/importar progreso y borrado de datos desde Familia
- La semana de cada niño en Familia (`js/familia.js`): qué ha aprendido, qué le cuesta y una idea para casa. Cada tema tiene la suya en `js/guias/casa.js`; al añadir un tema hay que escribirla (`tests/familia.test.mjs` lo comprueba). Sale de `learn.dom` y de `p.diario`, que guarda 14 días
- Límite diario de Friends Stars por jugador (`p.limiteFs`, sin límite mientras no se elija). Lo aplica `js/premio.js`, que se carga dentro de Friends Stars y comparte `js/progress.js`
- Solo cuenta como aprendido lo comprobado: una palabra necesita aciertos en dos días distintos, y los temas y palabras de versiones anteriores salen «por confirmar» en Familia hasta que los acierta
- Partidas en línea por jugador: `p.alias` y `p.online` (`no` de serie, `sala` o `todas`). Los pone un adulto en Familia y los lee `friends-stars/index.html`, que ya no tiene cuenta propia
- Cuenta de familia, opcional (`js/nube.js`, `js/cuenta.js`): usa el mismo Supabase y la misma sesión (`fs_auth`) que Friends Stars. Hay que ejecutar una vez `supabase/cuenta-familia.sql`. Cada jugador es una fila de `lp_jugadores`, sin nombre ni textos del taller. `js/fusion.js` une el progreso de dos dispositivos comparándolo con el de la última vez: un dato nuevo del progreso que sea un contador hay que apuntarlo en `SUMA`
- Informe por correo, opcional y apagado de serie: `js/informe.js` resume cada jugador y `supabase/correo-familia.sql` compone y envía los correos desde la base de datos (pg_cron, pg_net y Vault) con Brevo. Hay que ejecutar ese archivo una vez y después `select public.lp_correo_config('clave', 'remitente')`; mientras no se haga, la app dice que no está disponible. `baja.html` es el enlace para dejar de recibirlos
- Pausa (`js/pausa.js`): misión, lecciones y repaso se guardan solos en cada pregunta y se siguen por donde iban durante tres días (el repaso, solo ese día). Van en `lp-pausa` por jugador, fuera del progreso y de la copia
- Ritmo de respuesta (`js/ritmo.js`): se mide el primer intento de cada pregunta frente a lo esperado para su curso, su longitud y la forma de responder, y se guarda en `p.ritmo` (40 por materia). Solo se ve en Familia; no cambia estrellas, dominio ni nivel. Las cifras de referencia son orientativas
- Sesión de hoy: unos 15 minutos con un solo botón, la única meta diaria (`planHoy` en `js/progress.js`). Primero la misión de inglés y después Mates con lo que toque repasar. `js/sesion.js` calcula la probabilidad de acertar cada ejercicio y elige los que cuestan un poco (8 de cada 10); el resultado de cada día queda en `p.sesiones`
- Escuchar y hablar en inglés: `js/temario/escucha.js` convierte parte de las preguntas de cualquier tema en preguntas de oído (`leido` guarda el enunciado escrito, para navegadores sin voz). `js/pronuncia.js` compara lo que dice el niño con la frase y marca qué palabra repetir; se usa en el viaje y en la misión, donde también hay una conversación de un cuento ya oído (`charlaDe` en `js/viaje.js`). El micrófono solo funciona si un adulto lo activa. `js/microfono.js` graba la frase y `oido/trabajador.js` la entiende dentro del dispositivo (modelo Moonshine tiny con ONNX Runtime Web, unos 40 MB que se bajan una vez): no se usa el reconocedor del navegador, que en iPhone falla y en otros envía la voz fuera
- Voz natural con tres lectores (`js/speech.js`, `js/habla.js`, grabaciones en `voces/`) y cuatro niveles de lectura por jugador en Familia > Ajustes (`js/voz.js`). Al cambiar o añadir textos hay que grabar los nuevos: `tools/voces/README.md`
- Cuentas en columna (`js/columna.js`): seis de cada diez cuentas escritas de 2.º a 6.º se resuelven cifra a cifra en una cuadrícula, con sus llevadas, sus tachados o sus restos. Al fallar, `diagnostico` busca el primer paso mal y lo dice. Las tablas y el cálculo mental siguen como antes. Al añadir un tema de cuentas, apuntarlo en `TEMAS`
- Prueba de nivel de Mates e Inglés (`js/prueba.js`, `js/prueba-juego.js`): tres aciertos pasan un nivel y dos fallos no; sube o baja hasta encontrar el primero que no pasa. Se propone una vez, antes de la primera lección (de 2.º a 6.º), y se repite desde Familia. Los temas que se salta van con `p: 1` en el dominio: por confirmar, sin luces, premios ni porcentaje
- Mapa de destrezas (`js/destrezas.js`, `js/mapa.js`): cada tema pertenece a una destreza; el porcentaje son los temas del curso comprobados, sin los extra. Al completar una se guarda su diploma en `p.diplomas`, que se ve en la vitrina y se imprime. Al añadir un tema al temario hay que ponerlo en una destreza (`tests/destrezas.test.mjs`)
- Ficha para imprimir con lo que cada niño tiene pendiente (`js/ficha-imprimir.js`)
- Cuatro pestañas: Hoy, Aprender, Jugar y Yo. Familia se abre desde el botón de arriba con el código de adultos (`js/padres.js`), y solo ahí se cambia el curso
- El Valle (`js/valle.js`): Hoy es un camino con las paradas del plan y Aprender, un mapa con un lugar por materia. Cada tema aprendido enciende una luz. Los cinco talleres están en su calle, dentro de Aprender. Hay un altavoz por pantalla (`js/voz.js`): lee el título y después las tarjetas; mantener pulsada una tarjeta la lee
- Todo el inglés junto en Aprender (`js/zona-ingles.js`): viaje, frases por niveles, palabras (con los sonidos) y cuentos. Cada tema de palabras encadena sus cinco juegos en versión corta (`js/games/mezcla.js`)
- Sin publicidad, sin compras, sin azar: premios seguros ligados a objetivos

Web: https://manowil-creator.github.io/learn-and-play/
Privacidad: https://manowil-creator.github.io/learn-and-play/privacidad.html

## Arte (v3.8.0)

Todo Learn and Play usa arte local, sin emoji del dispositivo: las 372 palabras de los
31 temas, la interfaz, las historias, las materias y los 12 juegos. Vocabulario e iconos
son Fluent Emoji Flat de Microsoft (MIT), empaquetados en `assets/fluent/`; cada palabra
de `data/*.json` lleva su campo `art` con el dibujo que representa el concepto en inglés.
Los conceptos que Fluent no tiene (espalda, rodilla, pijama, falda, jersey, familia,
granero, capa, mesa, pupitre, arena, faro, damas, ajedrez y días de la semana) son dibujos propios en
`assets/own/`. Los juegos usan además sprites de Kenney (CC0): Animal Pack Remastered en
Memoria de animales y Racing Pack en Esquiva el tráfico y Carrera de puentes, embebidos como data URI en `js/kenney-animals.js` y
`js/kenney-games.js` porque la publicación por snapshot solo admite texto. La rana, el portero, los
corredores de puentes y los personajes son arte propio. Friends Stars
queda fuera de este sistema: es el premio, no una lección. Créditos y licencias:
`creditos.html`.
