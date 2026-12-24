"""Waitlist for xupid.in/join. Saves a first name, a mobile number and the day they were added, nothing else.
POST /join-list  name=Asha&phone=9876543210  (form or JSON). The same answer for a new or known number, so nobody can test who is on the list."""
import csv, json, os, re, sys, threading, time, unicodedata
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs

SAVE, PORT, ORIGIN, PER_MIN, MOST = os.path.join(sys.argv[1], 'waitlist.csv'), int(sys.argv[2]), 'https://xupid.in', 12, 200000
lock, recent = threading.Lock(), {}
if not os.path.exists(SAVE):
    with open(SAVE, 'w', newline='', encoding='utf-8') as f: csv.writer(f).writerow(['name', 'number', 'joined'])
with open(SAVE, newline='', encoding='utf-8') as f: have = {r[1] for r in csv.reader(f) if len(r) == 3}

def named(s):  # letters in any script, so it can't start a spreadsheet formula
    s = ' '.join(s.split()) if isinstance(s, str) else ''
    return s if 0 < len(s) <= 40 and s[0].isalpha() and all(c in " .'’-" or unicodedata.category(c)[0] in 'LM' for c in s) else None

def number(s):
    d = re.sub(r'[\s().-]', '', s) if isinstance(s, str) else ''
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
            got = {k: v[0] for k, v in parse_qs(text).items()} if form else json.loads(text)
            name, who = named(got['name']), number(got['phone'])
        except (ValueError, TypeError, KeyError): name = who = None
        if not (name and who): return self.out(303, {}, '/join?check') if form else self.out(400, {})
        with lock:
            if busy(self.headers.get('CF-Connecting-IP', '')): return self.out(429, {})
            if who not in have:
                if len(have) > MOST: return self.out(503, {})
                day = datetime.now(timezone(timedelta(hours=5, minutes=30))).strftime('%Y-%m-%d')
                with open(SAVE, 'a', newline='', encoding='utf-8') as f: csv.writer(f).writerow([name, who, day]); f.flush(); os.fsync(f.fileno())
                have.add(who)
        self.out(303, {}, '/join?in') if form else self.out(200, {'in': True})

class Server(ThreadingHTTPServer): request_queue_size = 256

if __name__ == '__main__': Server(('127.0.0.1', PORT), H).serve_forever()
