"""Pide a Gemini TTS lo que diga pedido.json y deja el resultado en salida/. La clave nunca se escribe."""
import base64, json, os, pathlib, urllib.error, urllib.request
A = pathlib.Path(__file__).parent
S = A / "salida"; S.mkdir(exist_ok=True)
B = "https://generativelanguage.googleapis.com/v1beta/"
P = json.loads((A / "pedido.json").read_text())

def llama(ruta, cuerpo=None):
    q = urllib.request.Request(B + ruta, json.dumps(cuerpo).encode() if cuerpo else None,
        {"Content-Type": "application/json", "x-goog-api-key": os.environ.get("GEMINI_API_KEY", "")})
    try:
        return json.load(urllib.request.urlopen(q, timeout=400))
    except urllib.error.HTTPError as e:
        return {"fallo": e.code, "texto": e.read().decode(errors="replace")[:1500]}
    except OSError as e:
        return {"fallo": 0, "texto": str(e)}

informe = {"hay_clave": bool(os.environ.get("GEMINI_API_KEY"))}
for r in P.get("voces", []):
    (S / f"voces-{r.replace('=', '-').replace('&', '_')}.json").write_text(json.dumps(llama("voices?page_size=1000&" + r), ensure_ascii=False, indent=1))
for a in P.get("audios", []):
    v = a["voces"]
    j = llama("interactions", {"model": "gemini-3.8-flash-tts",
        "input": [{"type": "user_input", "content": [{"type": "text", "text": t,
            "annotations": [{"type": "speech_metadata", "speaker": q, "style": e or P["estilos"][a["idioma"]][q]}]} for q, t, e in P["guiones"][a["idioma"]]]}],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"speaker": q, "voice": v[q]} for q in v] if a.get("lista") else {"speakers": [{"speaker": q, "voice": v[q]} for q in v]}}})
    d = [c["data"] for s in j.get("steps", []) if s.get("type") == "model_output" for c in s.get("content", []) if c.get("type") == "audio"]
    if d: (S / (a["id"] + ".wav")).write_bytes(base64.b64decode(d[-1]))
    informe[a["id"]] = {"audio": bool(d), **({} if d else {"respuesta": json.dumps(j)[:1500]})}
(S / "informe.json").write_text(json.dumps(informe, ensure_ascii=False, indent=1))
