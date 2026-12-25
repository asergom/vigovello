# VigoVello · instrucciones para Claude

Mapa web de fotos históricas de Vigo (hasta 1982). Este repositorio es la única memoria del proyecto. Escribe siempre en español, sin tecnicismos.

## Al empezar

1. `git pull`.
2. Lee `docs/estado.md` y `docs/decisiones.md`. Lo vigente no se cambia sin preguntar.
3. Si vas a buscar fotos, lee `docs/fuentes.md`. No se repite una fuente ya revisada.

## Reglas

- **Permisos:** proponer primero y esperar el visto bueno. Excepción: lo que autorice una decisión vigente de `docs/decisiones.md`.
- **Publicar** fotos o cambios visibles en la web necesita siempre el sí del usuario, tanda a tanda y después de ver la muestra.
- **Siempre aparte, caso por caso:** crear automatismos en GitHub, borrar, escribir a un archivo o museo y aceptar una licencia dudosa.
- **VigoVello es un visor:** las fotos se enlazan desde su origen; no se guardan copias. Única excepción: las 123 de dominio público de Internet Archive, en `fotos/` (ver `docs/decisiones.md`).
- **Si algo puede ser ilegal, se avisa.**
- **El repositorio es público:** aquí no van datos personales, claves ni correos con los archivos.
- Si algo falla dos veces, se apunta el motivo y se sigue con otra cosa o se avisa.

## Licencias

- **Entran:** dominio público, CC0, CC BY y CC BY-SA.
- **Necesitan el sí del usuario, fuente por fuente:** licencias no comerciales o sin derivadas y condiciones propias de un museo. Se registra en `docs/decisiones.md`.
- **No entran:** fotos con derechos y sin permiso, o sin origen claro.
- El dominio público se comprueba **para España**, no solo en el país de la web de origen: importa cuándo murió el autor (80 años si murió antes del 7/12/1987).
- Las dudosas van a `CANDIDATAS.md`, nunca a `data/excluidas.json`.

## Una tanda de fotos

1. Elegir la siguiente fuente de `docs/fuentes.md` y buscar todo lo que tenga de Vigo.
2. Separar en listas, dudosas y descartadas, con el motivo.
3. Preparar las listas: ubicación, crédito y textos en los cinco idiomas.
4. Pasar la comprobación.
5. Enseñar la tanda completa con miniaturas y esperar el sí.
6. Publicar y cerrar.

## Comprobación antes de subir

```
python3 scripts/comprobar.py            # datos de las fotos
python3 scripts/comprobar.py --enlaces  # además, si cargan las imágenes (necesita salida a esas webs)
```

Los errores se arreglan antes de publicar. Los avisos se cuentan al usuario.

## Al terminar

1. `docs/estado.md`: solo la situación actual, una página como máximo. Se quita lo que deje de ser cierto.
2. `docs/decisiones.md`: cada decisión nueva. Las que se deshacen se marcan como revocadas, sin borrarlas.
3. `docs/fuentes.md` y `CANDIDATAS.md`, si se ha buscado algo.
4. `git pull`, commit con un mensaje claro en español y push.
