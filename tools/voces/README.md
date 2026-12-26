# Voces de la app

La app no lee con la voz del móvil: cada frase está grabada de antemano con voces neuronales libres y va en `voces/`.
Si falta una grabación, la frase entera suena con la mejor voz del dispositivo, así que nunca se queda muda, pero se nota.
**Cada vez que se añadan o cambien textos hay que grabar los nuevos.**

| Voz | Lee | Modelo |
|---|---|---|
| Vera | lecciones, menús y Escudo en la red | Supertonic 3, voz 1 |
| Hugo | Tuerca, la tienda, los inventos y los enigmas | Supertonic 3, voz 5 |
| Emma | todo el inglés | Kokoro 82M, `bf_emma` |

Se graba lo que se lee: ideas y preguntas en todos los cursos; pistas solo en 1.º y 2.º, y explicaciones solo en 1.º.
Van en Opus a 12 kbps (`vendor/opus-decoder.min.js` las abre), que suena casi como un mp3 a 32 y ocupa la tercera parte.

Licencias: Supertonic 3, modelo OpenRAIL-M (no reclama derechos sobre lo generado; obliga a decir que la voz está hecha con
ordenador: lo dicen `creditos.html` y Familia > Ajustes, no lo quites). Kokoro, Apache 2.0.

## Grabar textos nuevos

Una vez, preparar los modelos en una carpeta fuera del repositorio (`$M`):

```sh
python3 -m venv $M/v && $M/v/bin/pip install sherpa-onnx kokoro-onnx numpy   # y ffmpeg con libopus
curl -L https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj -C $M
curl -L -o $M/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -L -o $M/voices.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

Y cada vez:

```sh
node tools/voces/textos.mjs $M/textos.json                                       # todo lo que la app puede decir
node tools/voces/captura.mjs $M/textos.json                                      # opcional: juega sola y apunta en extra.json lo que falte
$M/v/bin/python tools/voces/graba.py $M/textos.json $M $M/clips [turno/total]    # graba lo que no esté ya en voces/ (unas 3 por segundo con 4 procesos)
node tools/voces/empaqueta.mjs $M/textos.json $M/clips                           # escribe voces/ y el índice
node --test tests/voces.test.mjs                                                 # comprueba que no falta nada
```

`empaqueta.mjs` conserva los archivos que siguen valiendo: solo hay que subir los nuevos y `indice.json`.
Si una frase suena mal, apúntala en un json como `[["emma", "it's a cat."]]` (voz y nombre, en minúsculas) y pasa
`empaqueta.mjs … --repite=lista.json`: la quita del índice y al volver a grabar y empaquetar entra la nueva.
Nunca borra grabaciones por su cuenta. `--limpia` rehace los archivos de los que se usa menos del 70 %; hay que tener grabado lo demás.
No borres `voces/` antes de empaquetar ni uses `--todo` sin tener todas las grabaciones sueltas: habría que grabarlo todo otra vez.
Los niños solo se bajan los archivos de lo que usan (unos 2 MB cada uno) y quedan guardados para usarlos sin conexión.

## Cómo se dice un texto

`js/habla.js` pasa el texto de pantalla a palabras («3/4 de 20» → «tres cuartos de veinte») y lo parte en frases.
Cada frase se busca entera; las que solo cambian en los números se montan con trozos grabados aparte.
La huella de una grabación sale de la voz y el texto (`huellaVoz`, y la misma cuenta en `graba.py`), así que
cambiar una coma pide una grabación nueva. Si cambias las reglas de `habla.js`, vuelve a grabar lo que falte.
Si un nombre extranjero suena mal en español (Jane Goodall, DJ), escríbelo como se oye en `SUENA`, en `graba.py`, y repítelo.
Las preguntas de inglés las reparte `enunciadoVoz` (`js/subjects.js`): el enunciado en español lo lee Vera y la frase inglesa, Emma.
Emma se graba a velocidad 1, sin punto final, y se frena después: más despacio o con punto alarga el final («cat» suena «cater»).
