#!/usr/bin/env python3
"""
Local offline server for TOEIC Reading Practice.
Serves d:/English and persists progress directly to d:/English/toeic-progress.json
so data survives browser restarts, cache clearing, Incognito, and PC shutdowns.
"""
import json
import os
import shutil
import socket
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROGRESS_FILE = os.path.join(BASE_DIR, "toeic-progress.json")
BACKUP_FILE = os.path.join(BASE_DIR, "toeic-progress.bak.json")
HOST = "127.0.0.1"
DEFAULT_PORT = 8765


def has_meaningful_data(payload):
    if not isinstance(payload, dict):
        return False
    data = payload.get("data") if isinstance(payload.get("data"), dict) else payload
    if not isinstance(data, dict):
        return False
    decks = data.get("decks") or {}
    if isinstance(decks, dict):
        for v in decks.values():
            if isinstance(v, dict) and v.get("answers"):
                return True
    if data.get("mistakes"):
        return True
    if data.get("vocabProgress"):
        return True
    if data.get("ets2027Progress"):
        return True
    lc = data.get("lcProgress")
    if isinstance(lc, dict) and (lc.get("test") or lc.get("cloze") or lc.get("sentence")):
        return True
    rm = data.get("roadmap60")
    if isinstance(rm, dict) and rm.get("checks"):
        return True
    if data.get("customVocab"):
        return True
    if data.get("history"):
        return True
    return False


def read_progress():
    for path in (PROGRESS_FILE, BACKUP_FILE):
        if os.path.exists(path):
            try:
                with open(path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception:
                continue
    return None


def write_progress(payload, force=False):
    existing = read_progress()
    # Guard: never silently wipe a non-empty disk progress file with an empty payload
    if existing and has_meaningful_data(existing) and not has_meaningful_data(payload) and not force:
        return {"ok": False, "reason": "refused_empty_overwrite", "file": os.path.basename(PROGRESS_FILE)}

    # Keep a rolling backup of the last valid non-empty progress file
    if os.path.exists(PROGRESS_FILE) and existing and has_meaningful_data(existing):
        try:
            shutil.copy2(PROGRESS_FILE, BACKUP_FILE)
        except Exception:
            pass

    tmp_path = PROGRESS_FILE + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp_path, PROGRESS_FILE)
    return {"ok": True, "file": os.path.basename(PROGRESS_FILE), "bytes": os.path.getsize(PROGRESS_FILE)}


class ToeicHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, fmt, *args):
        # Keep console clean; only log errors
        if args and str(args[1]).startswith(("4", "5")):
            super().log_message(fmt, *args)

    def _send_json(self, code, obj):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/health":
            return self._send_json(200, {
                "ok": True,
                "file": PROGRESS_FILE,
                "hasFile": os.path.exists(PROGRESS_FILE)
            })
        if path == "/api/progress":
            data = read_progress()
            return self._send_json(200, {
                "ok": True,
                "file": PROGRESS_FILE,
                "exists": data is not None,
                "payload": data
            })
        if path == "/":
            self.path = "/toeic-reading-practice.html"
        return super().do_GET()

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/progress":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 20 * 1024 * 1024:
                    return self._send_json(400, {"ok": False, "error": "invalid_length"})
                body = self.rfile.read(length).decode("utf-8")
                parsed = json.loads(body)
                force = ("force=1" in self.path)
                res = write_progress(parsed, force=force)
                return self._send_json(200 if res.get("ok") else 409, res)
            except Exception as exc:
                return self._send_json(500, {"ok": False, "error": str(exc)})
        return self._send_json(404, {"ok": False, "error": "not_found"})


def port_in_use(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.3)
        return s.connect_ex((HOST, port)) == 0


def main():
    no_open = "--no-open" in sys.argv
    port = DEFAULT_PORT
    for arg in sys.argv[1:]:
        if arg.isdigit():
            port = int(arg)

    url = f"http://{HOST}:{port}/toeic-reading-practice.html"

    # If server is already running, just open the browser to it
    if port == DEFAULT_PORT and port_in_use(port):
        print(f"TOEIC save server is already running at {url}")
        if not no_open:
            webbrowser.open(url)
        return

    server = ThreadingHTTPServer((HOST, port), ToeicHandler)
    print("=" * 60)
    print("  TOEIC Reading Practice — Che do LUU VINH VIEN VAO O D:")
    print(f"  Dia chi mo bai: {url}")
    print(f"  File du lieu  : {PROGRESS_FILE}")
    print("  File sao luu  : " + BACKUP_FILE)
    print("  (Giu cua so nay mo khi hoc; tat di du lieu van con nguyen!)")
    print("=" * 60)

    if not no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nDa tat server. Du lieu da luu an toan tai:", PROGRESS_FILE)
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
