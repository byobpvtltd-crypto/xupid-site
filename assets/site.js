import { VIBES, QUIZ, DAILY, DATES, ICE, TRAITS, matchScore, slug } from './data.js';
import { games } from './games.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('xupid.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('xupid.' + k, JSON.stringify(v)); } catch { /* private mode: the page still works, it just won't remember */ } },
};
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, still ? Math.min(ms, 150) : ms));
const base = location.origin + location.pathname.replace(/[^/]*$/, '');

function toast(text) {
  $('.toast')?.remove();
  const t = el('div', { className: 'toast', role: 'status', textContent: text });
  document.body.append(t); setTimeout(() => t.remove(), 2600);
}
async function copy(text, done = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(done); }
  catch {
    const t = el('textarea', { value: text }); document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); toast(ok ? done : 'Couldn’t copy. Press and hold the text instead.');
  }
}
async function share(text, url) {
  if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy(`${text} ${url}`, 'Link copied. Paste it anywhere.');
}
const whatsapp = (text, url) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
/* Anonymous totals. Only counted on the real site, once per question per browser, and never by automated browsers. */
const counted = async (picks, look) => {
  if (location.hostname !== 'xupid.in' || (navigator.webdriver && !look)) return {};
  try { const r = await fetch('/count' + (look ? '?k=' + picks.join() : ''), look ? {} : { method: 'POST', body: JSON.stringify(picks), keepalive: true }); return r.ok ? await r.json() : {}; } catch { return {}; }
};
// Says nothing until enough people have answered to mean something.
const agree = (row, i) => { const n = (row || []).reduce((a, b) => a + b, 0); return n < 50 ? '' : `${Math.round(row[i] / n * 100)}% picked the same, out of ${n.toLocaleString('en-IN')} answers.`; };
async function savePng(c, name) {
  const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], `${name}.png`, { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = el('a', { href: URL.createObjectURL(blob), download: file.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Story card saved');
}
const pickNew = (list, last) => { if (list.length < 2) return list[0]; let x; do x = list[Math.floor(Math.random() * list.length)]; while (x === last); return x; };

/* Menu and sticky bar */
const menu = $('.menu-btn'), nav = $('nav.main');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
const sticky = $('.sticky');
if (sticky && !sessionStorage.getItem('xupid.bar')) {
  addEventListener('scroll', () => sticky.classList.toggle('show', scrollY > 700 && !sessionStorage.getItem('xupid.bar')), { passive: true });
  $('.x', sticky).onclick = () => { sessionStorage.setItem('xupid.bar', '1'); sticky.classList.remove('show'); };
}
$$('[data-share]').forEach(b => b.onclick = () => share(b.dataset.share, base + (b.dataset.path || '')));

/* Fetches a page the moment a finger or mouse goes near its link, and the main buttons on screen early, so the next page opens at once. */
const near = new Set([location.pathname]), saving = navigator.connection?.saveData;
const early = a => { if (a.origin !== location.origin || near.has(a.pathname) || !/(^\/|\/join|\.html)$/.test(a.pathname)) return; near.add(a.pathname); fetch(a.pathname).catch(() => near.delete(a.pathname)); };
['pointerover', 'touchstart', 'focusin'].forEach(k => document.addEventListener(k, e => { const a = e.target.closest?.('a[href]'); if (a) early(a); }, { passive: true }));
if (!saving && 'IntersectionObserver' in window) addEventListener('load', () => setTimeout(() => {
  const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting && near.size < 7) { seen.unobserve(x.target); early(x.target); } }));
  $$('main a.btn[href], nav.main a[href]').forEach(a => seen.observe(a));
}, 300));

/* Bestie demo: a short scripted version of what the app does */
const demo = $('.demo');
if (demo) {
  const body = $('.demo-body', demo), foot = $('.demo-foot', demo);
  const TALK = [
    ['what’s your favourite food?', [['misal pav, extra tarri', 'respect. you like things with a kick', 'Quick wit', 'Humour'], ['biryani. no debate', 'okay no debate, got it 😂', 'Says it straight', 'Humour'], ['maggi at 2am', 'the 2am part tells me everything', 'Goes with the gut', 'Making calls']]],
    ['best part of your week?', [['got lost on a trek 😂', 'omg tell me everything', 'Out & about', 'Weekends'], ['did absolutely nothing', 'honestly, goals', 'Cosy homebody', 'Weekends'], ['long dinner with my people', 'aww, you’re that friend', 'All in', 'With people']]],
    ['your friend’s upset with you. you…', [['call them right now', 'love that. no sulking', 'Talks it out', 'In a fight'], ['give it a day', 'smart. let it cool', 'Picks battles', 'In a fight'], ['send a meme and hope', 'a classic peace offering', 'Peacemaker', 'In a fight']]],
  ];
  const WHO = { her: ['Sana', 25, 'Kothrud'], him: ['Aditya', 27, 'Baner'] };
  let run = 0;
  const show = n => { n.classList.add('pop'); body.append(n); body.scrollTop = body.scrollHeight; return n; };
  const bub = (t, me) => show(el('p', { className: 'bub ' + (me ? 'me' : 'them'), textContent: t }));
  const type = async (t, id) => { await wait(50); if (id === run) bub(t); };
  const choose = opts => new Promise(r => { foot.replaceChildren(...opts.map(([t, v, full]) => { const b = el('button', { className: 'say' + (full ? ' full' : ''), textContent: t }); b.onclick = () => { foot.replaceChildren(); r(v); }; return b; })); body.scrollTop = body.scrollHeight; });
  const clear = () => { body.replaceChildren(); body.scrollTop = 0; };
  async function play() {
    const id = ++run, got = []; clear(); foot.replaceChildren();
    for (const [q, opts] of TALK) {
      if (!got.length) bub(q); else { await type(q, id); if (id !== run) return; }
      const o = await choose(opts.map(o => [o[0], o])); if (id !== run) return;
      bub(o[0], true); got.push(o); await type(o[1], id); if (id !== run) return;
    }
    await choose([['See what your bestie noticed', 1, true]]); if (id !== run) return;
    clear(); show(el('h3', { textContent: 'Okay, I see you' }));
    got.forEach(o => show(el('div', { className: 'badge' }, el('p', { className: 'note', textContent: o[3] }), el('b', { textContent: o[2] }), el('p', { textContent: `You said “${o[0]}”` }))));
    show(el('p', { className: 'note', textContent: 'Introduce me to' })); body.scrollTop = 0;
    const who = await choose([['a woman', 'her', true], ['a man', 'him', true]]); if (id !== run) return;
    const [name, age, area] = WHO[who]; clear();
    const card = el('div', { className: 'intro-card' }), pic = el('div', {}, el('img', { src: `/assets/${who}.jpg`, alt: '' }), el('small', { textContent: 'Example photo, not a member' }));
    card.append(pic, el('div', { className: 't' }, el('h3', { textContent: `${name}, ${age}, ${area}` }), el('p', {}, el('strong', { textContent: 'Why you two: ' }), `you’re “${got[1][2]}”, and so is ${name}. You’d laugh at the same things.`), el('p', { style: 'margin:0' }, el('strong', { textContent: 'Where you differ: ' }), `${name} plans the weekend by Tuesday.`)));
    show(card); body.scrollTop = 0;
    const yes = await choose([['Pass', 0], ['Say yes', 1, true]]); if (id !== run) return;
    clear();
    if (yes) {
      show(el('h3', { textContent: 'It’s mutual!' })); show(el('p', { className: 'note', textContent: 'One question for you both. Then the chat opens.' }));
      await type('perfect Sunday?', id); if (id !== run) return;
      const a = await choose([['Vetal Tekdi, then breakfast', 'Vetal Tekdi, then breakfast'], ['Sleep till noon', 'Sleep till noon'], ['Bookshop and coffee', 'Bookshop and coffee']]); if (id !== run) return;
      bub(a, true); await type(`${name}: “same, but you’re buying the coffee”`, id); if (id !== run) return;
    } else show(el('h3', { textContent: 'Fair enough. You always decide.' }));
    foot.replaceChildren(el('a', { className: 'btn', href: '/download.html', textContent: 'Get Xupid' }));
  }
  $('.restart', demo).onclick = play; play();
}

/* Daily question. Days are counted in local time so it changes at midnight. */
const daily = $('#daily');
if (daily) {
  const now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  const [q, a, b] = DAILY[day % DAILY.length];
  const log = store.get('daily', {});
  // Counts answered days. One missed day in a row is forgiven, two end the streak.
  const streak = () => { let d = day in log ? day : day - 1, n = 0, missed = 0; while (missed < 2) { if (d-- in log) { n++; missed = 0; } else missed++; } return n; };
  $('.big', daily).textContent = q;
  const btns = $$('.choice', daily), out = $('.after', daily);
  btns.forEach((x, i) => { x.textContent = [a, b][i]; x.onclick = () => { const first = !(day in log); log[day] = i; store.set('daily', log); show(); if (first) counted([[slug(q), i]]).then(votes); }; });
  let row; const votes = r => { row = r[slug(q)] || row; $('.votes', daily).textContent = day in log ? agree(row, log[day]) : ''; };
  function show() {
    const done = day in log, n = streak();
    btns.forEach((x, i) => x.setAttribute('aria-pressed', log[day] === i));
    out.hidden = !done;
    votes({});
    if (done) {
      $('.streak', daily).textContent = n > 1 ? `${n} days and counting. Miss one and you keep your streak.` : 'That’s day one. Next question at midnight.';
      const text = `${q} I said “${[a, b][log[day]]}”. What about you?`;
      $('.ask', daily).onclick = () => share(text, base + 'daily.html'); $('.wa', daily).href = whatsapp(text, base + 'daily.html');
    }
    const w = $('.week', daily);
    if (w) w.replaceChildren(...Array.from({ length: 7 }, (_, i) => { const d = day - 6 + i, on = d in log; const li = el('li', { className: on ? 'on' : '', textContent: new Date(d * 864e5).toLocaleDateString('en-IN', { weekday: 'narrow', timeZone: 'UTC' }) }); li.setAttribute('aria-label', new Date(d * 864e5).toLocaleDateString('en-IN', { weekday: 'long', timeZone: 'UTC' }) + (on ? ', answered' : ', not answered')); return li; }));
  }
  show(); if (day in log) counted([slug(q)], true).then(votes);
}

/* Quiz */
// The same badge names the app uses.
const BADGE = { talk: ['Texting style', 'Short & sweet', 'Bit of both', 'Storyteller'], energy: ['Weekends', 'Cosy homebody', 'Bit of both', 'Out & about'], plan: ['Making calls', 'Goes with the gut', 'Depends', 'The planner'], romance: ['Feelings', 'Keeps it cool', 'Shares when ready', 'Out loud'] };
const quiz = $('#quiz');
const hash = new URLSearchParams(location.hash.slice(1));
const cleanName = s => (s || '').replace(/[^\p{L}\p{M} .'-]/gu, '').trim().slice(0, 20);
const friend = Object.hasOwn(VIBES, hash.get('v') || '') ? { vibe: hash.get('v'), name: cleanName(hash.get('n')) || 'Your friend' } : null;
if (quiz) {
  const ask = $('.asking', quiz), res = $('.result', quiz), intro = $('.intro', quiz);
  let picks = [];
  if (friend) { $('h1', quiz).textContent = `${friend.name} wants to check your vibe`; $('.lead', quiz).textContent = `They got ${VIBES[friend.vibe].name}. Answer seven questions to see how well you two match.`; }
  const saved = store.get('vibe');
  if (Object.hasOwn(VIBES, saved || '')) { $('.resume', quiz).hidden = false; $('.resume', quiz).onclick = () => finish(saved); }
  $('.go', quiz).onclick = () => { picks = []; intro.hidden = true; step(); };
  $('.back', quiz).onclick = () => { if (picks.length) { picks.pop(); step(); } else { ask.hidden = true; intro.hidden = false; } };
  $('.redo', quiz).onclick = () => { picks = []; res.hidden = true; step(); };
  function step() {
    const i = picks.length;
    if (i === QUIZ.length) {
      const n = {}; picks.forEach((v, k) => n[v] = (n[v] || 0) + 1 + k / 100); // later answers break ties
      const v = Object.keys(n).sort((x, y) => n[y] - n[x])[0]; store.set('vibe', v); if (!store.get('vibeCounted')) { store.set('vibeCounted', 1); counted([['vibe', Object.keys(VIBES).indexOf(v)]]); } return finish(v);
    }
    ask.hidden = false; $('.bar i', ask).style.width = `${(i + 1) / (QUIZ.length + 1) * 100}%`;
    $('.count', ask).textContent = `Question ${i + 1} of ${QUIZ.length}`;
    const big = $('.big', ask); big.textContent = QUIZ[i][0];
    $('.choices', ask).replaceChildren(...QUIZ[i][1].map(([t, v]) => { const b = el('button', { className: 'choice', textContent: t }); b.onclick = () => { picks.push(v); step(); }; return b; }));
    big.focus({ preventScroll: true });
  }
  function finish(v) {
    const V = VIBES[v]; intro.hidden = ask.hidden = true; res.hidden = false; quiz.style.background = V.color; $('header.top').style.setProperty('--head', V.color);
    const h = $('.r-name', res); h.textContent = V.name; $('.r-you', res).textContent = `You’re ${V.name}.`; $('.r-line', res).textContent = V.line; $('.r-about', res).textContent = V.about; $('.r-date', res).textContent = V.date;
    $('.badges', res).replaceChildren(...Object.keys(BADGE).map(k => { const [label, lo, mid, hi] = BADGE[k], n = V.t[k]; return el('li', {}, el('span', { textContent: label }), el('b', { textContent: n > 5 ? hi : n < 5 ? lo : mid })); }));
    const name = $('#you', res); name.value = store.get('name', '');
    const link = () => { const n = cleanName(name.value); store.set('name', n); return `${base}quiz.html#v=${v}${n ? '&n=' + encodeURIComponent(n) : ''}`; };
    const text = `I’m ${V.name} on Xupid: “${V.line}” Take the quiz and see how well we match.`;
    const wa = $('.wa', res), upd = () => wa.href = whatsapp(text, link()); name.oninput = upd; upd();
    $('.ask', res).onclick = () => share(text, link());
    $('.save', res).onclick = () => saveCard(v);
    const m = $('.versus', res); m.hidden = !friend; if (friend) versus(m, v, friend.vibe, 'You', friend.name);
    scrollTo({ top: 0 }); h.focus({ preventScroll: true });
  }
  async function saveCard(v) {
    const V = VIBES[v], c = el('canvas', { width: 1080, height: 1920 }), x = c.getContext('2d');
    await document.fonts.load('100px "DM Serif Display"'); await document.fonts.load('600 50px Figtree');
    x.fillStyle = '#6D2963'; x.fillRect(0, 0, 1080, 1920); x.fillStyle = '#fff'; x.textAlign = 'center';
    x.font = '600 56px Figtree'; x.fillText('My dating vibe is', 540, 270);
    let size = 236; do x.font = `${size -= 6}px "DM Serif Display"`; while (x.measureText(V.name).width > 940); x.fillText(V.name, 540, 480);
    x.font = '600 52px Figtree'; x.fillText(V.line, 540, 590);
    const img = new Image(); img.src = '/assets/cupid-aiming.png'; await img.decode();
    const t = el('canvas', { width: 610, height: 768 }), y = t.getContext('2d'); y.drawImage(img, 0, 0, 610, 768); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, 610, 768); x.drawImage(t, 235, 710);
    x.font = '600 58px Figtree'; x.fillText('What’s yours?', 540, 1640); x.font = '130px "DM Serif Display"'; x.fillText('xupid.in', 540, 1790);
    await savePng(c, `xupid-${v}`);
  }
}

/* Two-person match */
function versus(root, a, b, an, bn) {
  const r = matchScore(a, b);
  $('.v-who', root).textContent = `${an} (${VIBES[a].name}) and ${bn} (${VIBES[b].name})`;
  $('.score', root).textContent = r.score + '%'; $('.v-same', root).textContent = TRAITS[r.same][1];
  $('.v-diff', root).textContent = r.diff ? TRAITS[r.diff][2] : 'Same vibe, same blind spots. Get a friend to break your ties.'; $('.v-date', root).textContent = VIBES[a === b ? a : b].date;
}
const comp = $('#compat');
if (comp) {
  const [a, b] = $$('select', comp), out = $('.versus', comp);
  [a, b].forEach(s => s.append(...Object.entries(VIBES).map(([k, v]) => el('option', { value: k, textContent: v.name }))));
  const mine = store.get('vibe'); a.value = Object.hasOwn(VIBES, mine || '') ? mine : 'chai'; b.value = 'rain';
  comp.onsubmit = e => { e.preventDefault(); versus(out, a.value, b.value, 'You', 'them'); out.hidden = false; out.scrollIntoView({ block: 'nearest' }); };
  $('.ask', comp).onclick = () => share(`We’re a ${matchScore(a.value, b.value).score}% match on Xupid. Check yours:`, base + 'compatibility.html');
}

/* Date ideas and icebreakers share one picker */
const picker = $('#picker');
if (picker) {
  const kind = picker.dataset.kind, key = 'saved.' + kind;
  const state = {}; let cur, saved = store.get(key, []);
  const pool = () => kind === 'dates' ? DATES.filter(d => (!state.budget || d[1] <= +state.budget - 1) && (!state.mood || d[2] === state.mood)).map(d => d[0]) : ICE.filter(i => !state.mood || i[0] === state.mood).map(i => i[1]);
  const next = () => { const p = pool(); cur = p.length ? pickNew(p, cur) : null; $('.big', picker).textContent = cur || 'Nothing fits both of those. Try a bigger budget or another mood.'; $$('.needs', picker).forEach(b => b.disabled = !cur); mark(); };
  const mark = () => { const s = $('.keep', picker); s.textContent = saved.includes(cur) ? 'Saved' : 'Save'; s.setAttribute('aria-pressed', saved.includes(cur)); };
  const list = () => { $('.saved-wrap', picker).hidden = !saved.length; $('.saved', picker).replaceChildren(...saved.map(t => { const b = el('button', { className: 'btn small line', textContent: 'Remove' }); b.setAttribute('aria-label', 'Remove: ' + t); b.onclick = () => { saved = saved.filter(x => x !== t); store.set(key, saved); list(); mark(); }; return el('li', {}, el('span', { textContent: t }), b); })); };
  $$('.chip', picker).forEach(c => { c.onclick = () => { const g = c.dataset.group; state[g] = c.dataset.v; $$(`.chip[data-group=${g}]`, picker).forEach(o => o.setAttribute('aria-pressed', o === c)); next(); }; });
  $('.next', picker).onclick = next;
  $('.keep', picker).onclick = () => { saved = saved.includes(cur) ? saved.filter(x => x !== cur) : [...saved, cur]; store.set(key, saved); list(); mark(); };
  $('.copy', picker).onclick = () => copy(cur);
  $('.ask', picker).onclick = () => share(kind === 'dates' ? `Date idea: ${cur} You in?` : cur, base + (kind === 'dates' ? 'date-ideas.html' : 'icebreakers.html'));
  list(); next();
}

/* Download page: install the web version where the browser supports it */
const inst = $('#install');
if (inst) {
  let evt; const btn = $('button', inst), how = $('.how', inst);
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); evt = e; });
  addEventListener('appinstalled', () => { how.hidden = false; how.textContent = 'Added. Look for the x on your home screen.'; });
  btn.onclick = async () => {
    if (evt) { evt.prompt(); await evt.userChoice; evt = null; return; }
    how.hidden = false;
    how.textContent = ios ? 'In Safari, tap the Share button, then “Add to Home Screen”.' : 'Open your browser’s menu, then choose “Install” or “Add to Home screen”.';
  };
}

/* Waitlist */
const join = $('#join');
if (join) {
  const f = $('form', join), who = $('#jn', join), box = $('#jc', join), oops = $('.oops', join), go = $('button', f);
  const done = () => { $('.ask-in', join).hidden = true; $('.is-in', join).hidden = false; $('.is-in h2', join).focus(); };
  if (location.search === '?in') done();
  if (location.search === '?check') oops.textContent = 'Check your name and number.';
  f.onsubmit = async e => {
    e.preventDefault();
    if (go.disabled) return;
    oops.textContent = '';
    if (!who.value.trim()) { oops.textContent = 'Add your name.'; return who.focus(); }
    go.disabled = true;
    let code = 0;
    try { code = (await fetch('/join-list', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: who.value, phone: box.value }) })).status; } catch {}
    go.disabled = false;
    if (code === 200) return done();
    oops.textContent = code === 400 ? 'Check your name and 10-digit mobile number.' : 'That didn’t save. Try again in a minute.'; box.focus();
  };
}

/* Contact form opens the visitor's own email app */
const cf = $('#contact-form');
if (cf) cf.onsubmit = e => { e.preventDefault(); const d = new FormData(cf); location.href = `mailto:${cf.dataset.to}?subject=${encodeURIComponent(d.get('topic'))}&body=${encodeURIComponent(d.get('message'))}`; };

games({ $, $$, el, store, share, whatsapp, base, cleanName, wait, toast, counted, agree, savePng });

/* Keep pages on the visitor's device, so the next visit opens without waiting for the line. See sw.js. */
if (location.hostname === 'xupid.in' && 'serviceWorker' in navigator) {
  const keep = () => setTimeout(() => navigator.serviceWorker.register('/sw.js').catch(() => {}), 1500);
  if (document.readyState === 'complete') keep(); else addEventListener('load', keep);
}
