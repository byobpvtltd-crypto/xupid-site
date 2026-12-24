"""Counts game answers for xupid.in. Totals only: no names, cookies, IP addresses or times are saved.
POST /count  [["daily-first-date-bill", 1], ...]  adds one to each and returns the totals
GET  /count?k=daily-first-date-bill                returns the totals"""
import json, os, re, sys, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

KEYS_FILE, SAVE = sys.argv[1], os.path.join(sys.argv[2], 'counts.json')
PORT, ORIGIN, PER_MIN = int(sys.argv[3]), 'https://xupid.in', 40
lock, recent, keys, stamp = threading.Lock(), {}, {}, 0
counts = json.load(open(SAVE)) if os.path.exists(SAVE) else {}

def known():
    global keys, stamp
    t = os.path.getmtime(KEYS_FILE)
    if t != stamp:
        keys, stamp = json.load(open(KEYS_FILE)), t
    return keys

def totals(ks):
    return {k: (counts.get(k, []) + [0] * known()[k])[:known()[k]] for k in ks}

def busy(ip):
    now = time.time() // 60
    if recent.get('min') != now: recent.clear(); recent['min'] = now
    recent[ip] = recent.get(ip, 0) + 1
    return recent[ip] > PER_MIN

class H(BaseHTTPRequestHandler):
    server_version, sys_version = 'x', ''  # HTTP/1.0: one request per connection, so nothing is lost on a reused one
    timeout = 10
    def log_message(self, *a): pass
    def out(self, code, body):
        b = json.dumps(body).encode()
        self.send_response(code); self.send_header('Content-Type', 'application/json'); self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        ks = parse_qs(urlparse(self.path).query).get('k', [''])[0].split(',')[:12]
        with lock: self.out(200, totals([k for k in ks if k in known()]))
    def do_POST(self):
        try: n = int(self.headers.get('Content-Length', 0))
        except ValueError: n = 0
        if not 0 < n <= 1000: self.rfile.read(max(0, min(n, 65536))); return self.out(400, {})
        raw = self.rfile.read(n)
        if self.headers.get('Origin') != ORIGIN: return self.out(403, {})
        try:
            got = json.loads(raw)
            with lock: ks = known()
            ok = isinstance(got, list) and 0 < len(got) <= 8 and len({k for k, _ in got}) == len(got) and all(type(p) is int and k in ks and 0 <= p < ks[k] for k, p in got)
        except (ValueError, TypeError): ok = False
        if not ok: return self.out(400, {})
        with lock:
            if busy(self.headers.get('CF-Connecting-IP', '')): return self.out(429, {})
            for k, p in got:
                row = totals([k])[k]; row[p] += 1; counts[k] = row
            with open(SAVE + '.new', 'w') as f: json.dump(counts, f)
            os.replace(SAVE + '.new', SAVE)
            self.out(200, totals([k for k, _ in got]))

class Server(ThreadingHTTPServer): request_queue_size = 256

if __name__ == '__main__': Server(('127.0.0.1', PORT), H).serve_forever()
