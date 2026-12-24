"""Waitlist for xupid.in/join. Saves one phone number or email and the day it was added, nothing else.
POST /join-list  contact=you@example.com  (form or JSON). The same answer for a new or known contact, so nobody can test who is on the list."""
import csv, json, os, re, sys, threading, time
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs

SAVE, PORT, ORIGIN, PER_MIN, MOST = os.path.join(sys.argv[1], 'waitlist.csv'), int(sys.argv[2]), 'https://xupid.in', 12, 200000
lock, recent = threading.Lock(), {}
if not os.path.exists(SAVE):
    with open(SAVE, 'w', newline='') as f: csv.writer(f).writerow(['contact', 'joined'])
with open(SAVE, newline='') as f: have = {r[0] for r in csv.reader(f) if r}

def clean(s):
    s = s.strip() if isinstance(s, str) else ''
    if '@' in s:
        s = s.lower()
        return s if len(s) <= 120 and re.fullmatch(r"[a-z0-9][a-z0-9._%+'-]*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}", s) else None
    d = re.sub(r'[\s().-]', '', s)
    m = re.fullmatch(r'(?:\+?91|0)?([6-9][0-9]{9})', d, re.ASCII)
    return 'tel:+91' + m[1] if m else None

def busy(ip):
    now = time.time() // 60
    if recent.get('min') != now: recent.clear(); recent['min'] = now
    recent[ip] = recent.get(ip, 0) + 1
    return recent[ip] > PER_MIN

class H(BaseHTTPRequestHandler):
    server_version, sys_version, timeout = 'x', '', 10
    def log_message(self, *a): pass
    def out(self, code, body, to=None):
        b = json.dumps(body).encode()
        self.send_response(code); self.send_header('Content-Type', 'application/json'); self.send_header('Cache-Control', 'no-store')
        if to: self.send_header('Location', to)
        self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_POST(self):
        try: n = int(self.headers.get('Content-Length', 0))
        except ValueError: n = 0
        raw = self.rfile.read(max(0, min(n, 65536)))
        if not 0 < n <= 1000: return self.out(400, {})
        if self.headers.get('Origin') != ORIGIN: return self.out(403, {})
        form = 'urlencoded' in self.headers.get('Content-Type', '')
        try:
            text = raw.decode()
            got = parse_qs(text).get('contact', [''])[0] if form else json.loads(text)['contact']
        except (ValueError, TypeError, KeyError): got = ''
        who = clean(got)
        if not who: return self.out(303, {}, '/join?check') if form else self.out(400, {})
        with lock:
            if busy(self.headers.get('CF-Connecting-IP', '')): return self.out(429, {})
            if who not in have:
                if len(have) > MOST: return self.out(503, {})
                day = datetime.now(timezone(timedelta(hours=5, minutes=30))).strftime('%Y-%m-%d')
                with open(SAVE, 'a', newline='') as f: csv.writer(f).writerow([who, day]); f.flush(); os.fsync(f.fileno())
                have.add(who)
        self.out(303, {}, '/join?in') if form else self.out(200, {'in': True})

class Server(ThreadingHTTPServer): request_queue_size = 256

if __name__ == '__main__': Server(('127.0.0.1', PORT), H).serve_forever()
