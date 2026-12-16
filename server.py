"""YDS60 yerel sunucu: uygulamayı http://localhost:8765 adresinde açar ve DeepL çevirisi için aracı olur.
DeepL API tarayıcıdan doğrudan çağrılamadığı (CORS) için istek bu sunucu üzerinden gider.
Anahtar hiçbir yere kaydedilmez, yalnızca DeepL'e iletilir."""
import http.server
import json
import os
import threading
import urllib.error
import urllib.request
import webbrowser

PORT = 8765
URL = f"http://localhost:{PORT}"


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8",
    }

    def do_POST(self):
        if self.path != "/api/deepl":
            self.send_error(404)
            return
        try:
            n = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(n) or b"{}")
            key = (body.get("key") or "").strip()
            text = body.get("text") or ""
            if not key:
                return self._json(400, {"error": "DeepL API anahtarı boş."})
            src = (body.get("source") or "en").upper()
            tgt = (body.get("target") or "tr").upper()
            if tgt == "EN":
                tgt = "EN-US"
            host = "api-free.deepl.com" if key.endswith(":fx") else "api.deepl.com"
            data = json.dumps({"text": [text], "source_lang": src, "target_lang": tgt}).encode()
            req = urllib.request.Request(
                f"https://{host}/v2/translate",
                data=data,
                headers={"Authorization": "DeepL-Auth-Key " + key, "Content-Type": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=20) as r:
                out = json.loads(r.read())
            self._json(200, {"text": out["translations"][0]["text"]})
        except urllib.error.HTTPError as e:
            msg = {403: "DeepL anahtarı geçersiz.", 456: "DeepL aylık kotası doldu.", 429: "Çok fazla istek, biraz bekle."}.get(
                e.code, f"DeepL hatası ({e.code})")
            self._json(502, {"error": msg})
        except Exception as e:  # ağ hatası vb.
            self._json(500, {"error": f"Sunucu hatası: {e}"})

    def _json(self, code, obj):
        b = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def log_message(self, *args):
        pass


def main():
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "www"))
    try:
        srv = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    except OSError:
        print(f"Sunucu zaten çalışıyor, tarayıcı açılıyor: {URL}")
        webbrowser.open(URL)
        return
    print(f"YDS60 çalışıyor: {URL}")
    print("Kapatmak için bu pencereyi kapat (veya Ctrl+C).")
    threading.Timer(0.8, lambda: webbrowser.open(URL)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
