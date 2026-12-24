# Estado

**Actualizado el 24/12/2026.** Solo la situación actual; una página como máximo.

- Web: https://asergom.github.io/vigovello/ (se publica sola con cada subida a `main`).
- 406 imágenes: 270 de Galiciana, 122 de Wikimedia Commons, 6 del Rijksmuseum, 6 de la Biblioteca Nacional y 2 de Internet Archive (copia guardada en `fotos/`).
- Diseño nuevo publicado el 24/12/2026, con mapa de OpenFreeMap, logo «Postal turística», buscador, «Cerca de mí» y «Ver cómo está hoy». `editor.html` sigue con el diseño y el mapa anteriores.
- Ubicación: 2 confirmadas, 228 aproximadas y 176 sin confirmar.

## Tanda de prueba del nuevo método: publicada el 23/12/2026

2 imágenes de Internet Archive y las 6 licencias que faltaban. El usuario ha aprobado otra tanda más, de la Biblioteca Nacional (6 imágenes, publicada el 24/12/2026); falta que decida si el método se queda.

## Búsqueda nocturna: 234 fotos preparadas, sin publicar (24/12/2026)

Están en la rama `tanda-noche-24-12`, en `data/tandas/noche-24-12.json`. Esperan el sí del usuario, que ha recibido una página privada con todas. 204 son del Arquivo Dixital de Galicia y necesitan además que acepte su licencia (CC BY-NC-ND 4.0). Al publicarlas se añaden a `data/fotos.json`.

### Segunda tanda: 209 fotos preparadas, sin publicar (24/12/2026)

En la misma rama, en `data/tandas/noche-24-12-ria.json`. 165 son de los pueblos de la ría y 44 de Vigo: el usuario debe decidir si el mapa sale de Vigo. 111 son del Arquivo Dixital de Galicia (misma licencia que la primera) y 98 de dominio público. De estas, 49 son páginas de revistas de Internet Archive (*Blanco y Negro*, *La Ilustración Española y Americana* y *The English Illustrated Magazine*): conviene guardar copia, como en las otras 2, si el usuario lo acepta. Las láminas dobles (Avendaño y Pradilla) van en dos mitades; con copia se podrían unir.

## Pendiente

1. 2 fotos y 1 pintura dudosas de Internet Archive (`CANDIDATAS.md`, 9): averiguar quién las hizo.
2. Los 6 grabados de Rande cargan (23/12/2026). Falta comprobar el resto (`comprobar.py --enlaces`): Wikimedia y Galiciana ponen límite a muchas peticiones seguidas.
3. 161 fotos sin año: no está comprobado que sean anteriores a 1983. 17 fotos sin descripción.
4. Fotos que esperaban a que el usuario las subiera a Commons (`CANDIDATAS.md`, 1 y 2): no las va a subir a mano; buscar otra vía.
5. PK Porthcurno: escribirles antes de publicar las 2 fotos preparadas (recomendación, pendiente del usuario).
6. Situar mejor: Pazo da Pastora (3 fotos de Pardo Bazán, 1909), teatro Rosalía (1908), teatro Tamberlik (1936), Casa de Caridad y Escuela Obrera (h. 1900), y el resto de las que están sin confirmar, por tandas.
7. Agrupar postales duplicadas: 110 fotos comparten título con otra.
8. Pedir permiso al Concello: Archivo Pacheco y postales municipales.
9. Ramas antiguas `importacion-*` (7): no afectan a la web; borrarlas necesita el sí del usuario.
