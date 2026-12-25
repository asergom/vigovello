#!/usr/bin/env python3
"""Comprueba data/fotos.json antes de publicar.

    python3 scripts/comprobar.py            datos de las fotos
    python3 scripts/comprobar.py --enlaces  además, si cargan las imágenes
    python3 scripts/comprobar.py --enlaces ID ID…  solo las de esas fotos
    python3 scripts/comprobar.py --lote lote.json  un lote sin publicar, junto a las del mapa

Termina con error si hay algún fallo que impida publicar. Los avisos no lo impiden.
Con --enlaces, las imágenes de cada web se piden de una en una y con pausa. Si una web
pone límite, se deja de preguntarle. Lo que no se puede ver cuenta como «sin comprobar».
"""
import collections
import functools
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
IDIOMAS = ("es", "gl", "en", "pt", "fr")
LICENCIAS = re.compile(r"^(PD|PDM|CC0|CC BY(-SA|-NC-SA|-NC-ND)?( \d\.\d)?)$")
UBICACIONES = {"confirmada", "aproximada", "sin_confirmar"}
ANIO_MAX = 1982
PAUSA = 1.5  # segundos entre dos peticiones a la misma web
# Vigo, la ría y las islas Cíes
LAT, LNG = (42.10, 42.36), (-8.95, -8.55)


@functools.cache
def motivos():
    """Motivos de las fechas propuestas por nosotros (est_motivo en js/i18n.js), presentes en los cinco idiomas."""
    bloques = re.findall(r"est_motivo: \{\n(.*?)\n      \}", (RAIZ / "js/i18n.js").read_text("utf-8"), re.S)
    claves = [set(re.findall(r"^\s+(\w+): ", b, re.M)) for b in bloques]
    return set.intersection(*claves) if len(claves) == len(IDIOMAS) else set()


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
            if v and campo != "url_fuente" and v.startswith("fotos/"):   # copia guardada en el repositorio
                if not (RAIZ / v).is_file():
                    mal(f"{campo}: no existe el archivo {v}")
                continue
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
            mal("sin año: hay que proponer uno aproximado, con su motivo en fecha_estimada")
        elif anio > ANIO_MAX:
            mal(f"posterior a {ANIO_MAX}")
        motivo = f.get("fecha_estimada")
        if motivo and motivo not in motivos():
            mal(f"motivo de fecha desconocido ({motivo})")
        if motivo and not f.get("aproximada"):
            mal("fecha propuesta por nosotros sin marcar como aproximada")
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
    if url.startswith("fotos/"):
        return "ok" if (RAIZ / url).is_file() else "fallo: no existe el archivo"
    try:
        p = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (comprobador de enlaces)"})
        with urllib.request.urlopen(p, timeout=25) as r:
            tipo = r.headers.get("Content-Type", "")
            return "ok" if tipo.startswith("image/") else f"sin comprobar: responde {tipo}"
    except urllib.error.HTTPError as e:
        return f"fallo: {e.code}" if e.code in (404, 410) else f"sin comprobar: {e.code}"
    except Exception as e:  # red, bloqueo o tiempo agotado
        return f"sin comprobar: {type(e).__name__}"


def cargas(fotos):
    """{id: resultado}. Webs distintas a la vez; dentro de cada una, de una en una."""
    por_web = collections.defaultdict(list)
    for f in fotos:
        por_web[urllib.parse.urlsplit(f["imagen"]).netloc].append(f)

    def una_web(lista):
        res, seguidas = {}, 0
        for n, f in enumerate(lista):
            if seguidas == 3:
                res[f["id"]] = "sin comprobar: la web ha puesto límite"
                continue
            if n and not f["imagen"].startswith("fotos/"):
                time.sleep(PAUSA)
            res[f["id"]] = carga(f["imagen"])
            seguidas = seguidas + 1 if res[f["id"]].startswith("sin") else 0
        return res

    total = {}
    with ThreadPoolExecutor(8) as ex:
        for res in ex.map(una_web, por_web.values()):
            total.update(res)
    return total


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
    args = sys.argv[1:]
    if "--lote" in args:
        n = args.index("--lote")
        lote = json.loads(Path(args[n + 1]).read_text("utf-8"))["fotos"]
        del args[n:n + 2]
        fotos += lote
    errores, avisos = revisar(fotos, excluidas)
    print(f"Fotos: {len(fotos)} ·", dict(collections.Counter(f.get("ubicacion") for f in fotos)))
    if "--enlaces" in args:
        ids = {a for a in args if not a.startswith("--")}
        elegidas = [f for f in fotos if not ids or f["id"] in ids]
        resultados = cargas(elegidas)
        print("Imágenes que cargan:", sum(r == "ok" for r in resultados.values()), "de", len(elegidas))
        for i, r in resultados.items():
            if r.startswith("fallo"):
                errores.append((f"la imagen no carga ({r[7:]})", i))
            elif r != "ok":
                avisos.append((f"imagen {r}", i))
    resumen("ERRORES", errores)
    resumen("AVISOS", avisos)
    sys.exit(1 if errores else 0)


if __name__ == "__main__":
    main()
