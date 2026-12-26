# Estado

**Actualizado el 26/12/2026.** Solo la situación actual; una página como máximo.

- Web: https://vigovello.pages.dev (Cloudflare Pages; se publica sola con cada subida a `main`).
- 1.381 imágenes: 325 postales municipales del Concello de Vigo, 309 de Galiciana (Biblioteca de Galicia), 315 del Arquivo Dixital de Galicia, 125 de Wikimedia Commons, 123 de Internet Archive (copia guardada en `fotos/`), 102 del Centro Português de Fotografia, 28 aéreas del Instituto Geográfico Nacional y 54 de otros archivos y museos. Incluye los pueblos de la ría.
- Diseño «La foto manda», publicado el 25/12/2026: la portada enseña una foto grande con su año y, debajo, el mapa con su lugar marcado; al tocar el mapa se abre entero. El color de cada pantalla sale de su foto (`js/color.js`). Logo «Contra el sol»: dos gaviotas delante del sol. Iconos propios a juego con el logo, dentro de `index.html`. `editor.html` sigue con el primer diseño.
- Ubicación: 210 confirmadas, 944 aproximadas y 227 sin confirmar. Ya no queda ninguna en el círculo «Vigo (sin ubicar)».
- Fechas: ninguna foto sin año. 199 llevan una fecha aproximada nuestra («Cerca de 1915*» y el motivo; campo `fecha_estimada`).

## Tanda de prueba del nuevo método: publicada el 23/12/2026

2 imágenes de Internet Archive y las 6 licencias que faltaban. El usuario ha aprobado otra tanda más, de la Biblioteca Nacional (6 imágenes, publicada el 24/12/2026); falta que decida si el método se queda.

## Búsqueda nocturna (24/12/2026)

Publicadas tres tandas: 234, 209 y 14 fotos.

El 25/12/2026 se publicaron 96 fotos más, del Centro Português de Fotografia (1900-1967).

El mismo día se publicaron 31 imágenes más: 28 aéreas de 1956-1957 (Instituto Geográfico Nacional), 2 fotos portuguesas y un grabado de Rande. Y 66 de la búsqueda en paralelo: 10 grabados y pinturas, 14 fotos de 1900 a 1923 y 42 de la *Revista del Centro Gallego* de Montevideo (sin firma; se retiran si alguien reclama).

Y 316 postales del Concello de Vigo anteriores a 1925. Su año es el límite que da la ficha («anterior a 1905»), no la fecha exacta. Todas llevan la marca del Concello en una esquina.

El 26/12/2026, 9 postales más del Concello, buscadas a partir de los hitos de la historia de Vigo (emigrantes en el muelle, procesión del Cristo, tranvías en Cabral, Peniche, Teis y Bouzas…). Hay 7 más modernas esperando el sí del usuario y una lista de hitos sin foto (`CANDIDATAS.md`, 17).

El Arquivo Dixital pide a veces una comprobación automática y no entrega la imagen grande; la web enseña entonces la pequeña de Europeana.

## Pendiente

1. 2 fotos y 1 pintura dudosas de Internet Archive (`CANDIDATAS.md`, 9): averiguar quién las hizo.
2. Los 6 grabados de Rande cargan (23/12/2026). Falta comprobar el resto (`comprobar.py --enlaces`): Wikimedia y Galiciana ponen límite a muchas peticiones seguidas.
3. Las fechas propuestas por nosotros son una estimación, también que sean anteriores a 1983. 17 fotos sin descripción.
4. Fotos que esperaban a que el usuario las subiera a Commons (`CANDIDATAS.md`, 1 y 2): no las va a subir a mano y Claude no puede subirlas (Wikimedia bloquea sus servidores). Vía: enlace directo al archivo o copia en `fotos/`.
5. PK Porthcurno: escribirles antes de publicar las 2 fotos preparadas (recomendación, pendiente del usuario).
6. Situar mejor Escuela Obrera (h. 1900) y las que siguen sin confirmar, por tandas. Dudosas: «Tipos populares» (1906) y «Baile popular» (1905) pueden no ser de Vigo; el retrato de Francisco López Carballo (alcalde de Santiago) quizá sobre; «Pablo Iglesias y Heraclio Botana» lleva la fecha 1925 y sería de 1910 o 1915.
7. Agrupar postales duplicadas: 512 fotos comparten título con otra (muchas son postales distintas del mismo sitio).
8. Postales del Concello apartadas por fecha o derechos (`CANDIDATAS.md`, 16). Archivo Pacheco: pedir permiso.
9. Ramas antiguas `importacion-*` (7): no afectan a la web; borrarlas necesita el sí del usuario.
