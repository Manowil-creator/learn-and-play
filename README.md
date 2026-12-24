# Learn and Play ★

Plataforma web de aprendizaje gratuita para familias para niños de 5 a 12 años: inglés, Matemáticas, Lengua castellana y Conocimiento del medio. Aprender da créditos y tiempo para **Friends Stars**, el juego de recompensa.

- 300 palabras de inglés en 25 temas, con dominio por palabra y repetición espaciada
- Temario de 1.º a 6.º en `js/temario/`: 12 niveles por materia (dos por curso) en inglés, mates, lengua y medio. Los bancos son fichas de una línea fáciles de revisar: pregunta | correcta | falsa | falsa | falsa | explicación (con una o dos falsas si no hay más errores posibles). Corregido en la v3.22 con la revisión pedagógica; las preguntas que se quitaron están en `RETIRADAS` (`js/subjects.js`) y se borran de los repasos guardados
- Primero se enseña y luego se pregunta (`js/guias/`): cada tema tiene su idea, un ejemplo resuelto y una pista para el primer fallo; en Mates e Inglés, también un ejemplo a medias y un reto. Una lección explica uno o dos temas nuevos. Para añadir un tema al temario hay que escribir su guía (`tests/guias.test.mjs` lo comprueba)
- Avance por dominio (`js/dominio.js`): un tema se aprende con las 5 primeras a la primera u 8 de 10, y vuelve a preguntarse a los 2, 7, 14 y 30 días. Lo fallado vuelve a los 1, 4 y 10 días. El nivel sube al aprender sus temas. Se guarda en `learn.dom` con la clave `nivel:guía`: si un tema cambia de nivel, de guía o de materia hay que pasar su clave
- Tres premios: estrellas (abren personajes), medallas y trofeos, y minutos de Friends Stars. Sin corazones ni rachas que se rompan
- 12 historias cortas con lectura palabra a palabra y pregunta de comprensión
- Sesiones guiadas, personajes que se abren con estrellas, arcade y phonics
- Retos dentro de los 11 juegos de acción (`js/retos.js`): preguntas cortas del curso de cada niño que forman parte de la partida
- Campeonatos: cinco copas con historia, Liga de las Estrellas y Copa Relámpago, con 41 rivales dibujados (`js/campeonatos.js`, `js/copa.js`, `js/rivales.js`)
- Damas españolas y ajedrez, con lecciones, rivales por niveles y dos jugadores en el mismo dispositivo
- Panel de cada niño (`js/panel.js`, `js/logros.js`): 15 medallas de bronce, plata y oro, trofeos, materias y personaje. Se calculan con el progreso ya guardado
- Hasta tres jugadores locales con apodo, curso y personaje propios, sin cuentas; nada sale del dispositivo
- Instalable y sin conexión (PWA), panel familiar con ficha imprimible
- Exportar/importar progreso y borrado de datos desde Familia
- Plan de hoy: un repaso corto si algo toca, una misión de inglés y una lección, la única meta diaria (`planHoy` en `js/progress.js`)
- Voz en los menús para 1.º y 2.º (`js/voz.js`), y ficha para imprimir con lo que cada niño tiene pendiente (`js/ficha-imprimir.js`)
- Cuatro pestañas: Hoy, Aprender, Jugar y Yo. Familia se abre desde el botón de arriba con el código de adultos (`js/padres.js`), y solo ahí se cambia el curso
- Todo el inglés junto en Aprender (`js/zona-ingles.js`): camino, palabras, cuentos y sonidos. Cada tema de palabras encadena sus cinco juegos en versión corta (`js/games/mezcla.js`)
- Sin publicidad, sin compras, sin azar: premios seguros ligados a objetivos

Web: https://manowil-creator.github.io/learn-and-play/
Privacidad: https://manowil-creator.github.io/learn-and-play/privacidad.html

## Arte (v3.8.0)

Todo Learn and Play usa arte local, sin emoji del dispositivo: las 300 palabras de los
25 temas, la interfaz, las historias, las materias y los 12 juegos. Vocabulario e iconos
son Fluent Emoji Flat de Microsoft (MIT), empaquetados en `assets/fluent/`; cada palabra
de `data/*.json` lleva su campo `art` con el dibujo que representa el concepto en inglés.
Los conceptos que Fluent no tiene (espalda, rodilla, pijama, falda, jersey, familia,
granero, capa, mesa, pupitre, arena, faro, damas, ajedrez y días de la semana) son dibujos propios en
`assets/own/`. Los juegos usan además sprites de Kenney (CC0): Animal Pack Remastered en
Memoria de animales, Racing Pack en Esquiva el tráfico y Carrera de puentes, y Toon
Characters en Penaltis, embebidos como data URI en `js/kenney-animals.js` y
`js/kenney-games.js` porque la publicación por snapshot solo admite texto. La rana, los
corredores de puentes y los personajes son arte propio. Friends Stars
queda fuera de este sistema: es el premio, no una lección. Créditos y licencias:
`creditos.html`.
