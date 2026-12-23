#!/usr/bin/env python3
"""Comprueba data/fotos.json antes de publicar.

    python3 scripts/comprobar.py            datos de las fotos
    python3 scripts/comprobar.py --enlaces  además, si cargan las imágenes

Termina con error si hay algún fallo que impida publicar. Los avisos no lo impiden.
Con --enlaces, una web a la que no se llega cuenta como «sin comprobar», no como fallo.
"""
import collections
import json
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
IDIOMAS = ("es", "gl", "en", "pt", "fr")
LICENCIAS = re.compile(r"^(PD|PDM|CC0|CC BY(-SA)?( \d\.\d)?)$")
UBICACIONES = {"confirmada", "aproximada", "sin_confirmar"}
ANIO_MAX = 1982
# Vigo, la ría y las islas Cíes
LAT, LNG = (42.10, 42.36), (-8.95, -8.55)


def revisar(fotos, excluidas):
    """Devuelve (errores, avisos): listas de (tipo, id)."""
    errores, avisos = [], []
    vistos = collections.defaultdict(set)
    for f in fotos:
        i = f.get("id") or "(sin id)"

        def mal(tipo):
            errores.append((tipo, i))

        for campo in ("id", "imagen", "url_fuente"):
            v = f.get(campo)
            if not v:
                mal(f"falta {campo}")
            elif v in vistos[campo] and campo != "url_fuente":
                mal(f"{campo} repetido")
            elif v in vistos[campo]:
                avisos.append(("misma ficha de origen que otra foto", i))
            vistos[campo].add(v)
        for campo in ("imagen", "miniatura", "original", "url_fuente"):
            v = f.get(campo)
            if v and not v.startswith("https://") and not (campo == "url_fuente" and v.startswith("http://")):
                mal(f"{campo} no es una dirección https")
        if f.get("url_fuente") in excluidas:
            mal("está en excluidas.json")
        if not LICENCIAS.match(f.get("licencia") or ""):
            mal(f"licencia no admitida o sin confirmar ({f.get('licencia') or 'vacía'})")
        if not f.get("fuente"):
            mal("falta la fuente (crédito)")
        if not f.get("autor"):
            avisos.append(("sin autor", i))
        anio = f.get("anio")
        if anio is None:
            avisos.append(("sin año: no se puede comprobar el límite de 1982", i))
        elif anio > ANIO_MAX:
            mal(f"posterior a {ANIO_MAX}")
        if f.get("ubicacion") not in UBICACIONES:
            mal("estado de ubicación desconocido")
        try:
            if not (LAT[0] <= f["lat"] <= LAT[1] and LNG[0] <= f["lng"] <= LNG[1]):
                mal("coordenadas fuera de la zona")
        except (KeyError, TypeError):
            mal("sin coordenadas")
        for idioma in IDIOMAS:
            t = (f.get("textos") or {}).get(idioma) or {}
            if not t.get("titulo"):
                mal(f"falta el título en {idioma}")
            if not t.get("descripcion"):
                avisos.append((f"sin descripción en {idioma}", i))
    return errores, avisos


def carga(url):
    """'ok', 'fallo: …' o 'sin comprobar: …'."""
    try:
        p = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (comprobador de enlaces)"})
        with urllib.request.urlopen(p, timeout=25) as r:
            tipo = r.headers.get("Content-Type", "")
            return "ok" if tipo.startswith("image/") else f"fallo: no es una imagen ({tipo})"
    except urllib.error.HTTPError as e:
        return f"fallo: {e.code}" if e.code in (404, 410) else f"sin comprobar: {e.code}"
    except Exception as e:  # red, bloqueo o tiempo agotado
        return f"sin comprobar: {type(e).__name__}"


def resumen(titulo, lista):
    print(f"\n{titulo}: {len(lista)}")
    grupos = collections.defaultdict(list)
    for tipo, i in lista:
        grupos[tipo].append(i)
    for tipo, ids in sorted(grupos.items(), key=lambda g: -len(g[1])):
        print(f"  {len(ids):4}  {tipo}: {', '.join(ids[:6])}{'…' if len(ids) > 6 else ''}")


def main():
    fotos = json.loads((RAIZ / "data/fotos.json").read_text("utf-8"))["fotos"]
    excluidas = set(json.loads((RAIZ / "data/excluidas.json").read_text("utf-8"))["fotos"])
    errores, avisos = revisar(fotos, excluidas)
    print(f"Fotos: {len(fotos)} ·", dict(collections.Counter(f.get("ubicacion") for f in fotos)))
    if "--enlaces" in sys.argv:
        with ThreadPoolExecutor(4) as ex:
            for f, r in zip(fotos, ex.map(lambda f: carga(f["imagen"]), fotos)):
                if r.startswith("fallo"):
                    errores.append((f"la imagen no carga ({r[7:]})", f["id"]))
                elif r != "ok":
                    avisos.append((f"imagen {r}", f["id"]))
    resumen("ERRORES", errores)
    resumen("AVISOS", avisos)
    sys.exit(1 if errores else 0)


if __name__ == "__main__":
    main()
