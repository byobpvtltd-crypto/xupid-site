import { COUPLE, COUPLE_SAY, DARES, KNOW, KNOW_SAY, FLAMES, CRUSH, CRUSH_SAY, VALENTINE, WRAPS } from './games-data.js';

export function games({ $, $$, el, store, share, whatsapp, base, cleanName, wait, toast, counted, agree, savePng }) {
  const hash = new URLSearchParams(location.hash.slice(1));
  const send = (root, text, url) => { $('.ask', root).onclick = () => share(text(), url()); const wa = $('.wa', root); wa.href = whatsapp(text(), url()); };
  const go = n => { scrollTo({ top: 0 }); n.setAttribute('tabindex', '-1'); n.focus({ preventScroll: true }); };
  // Shows one question at a time and hands back the picks.
  function ask(root, list, done, back) {
    const picks = [];
    const step = () => {
      const i = picks.length; if (i === list.length) { root.hidden = true; return done(picks); }
      root.hidden = false; $('.count', root).textContent = `Question ${i + 1} of ${list.length}`; $('.bar i', root).style.width = `${(i + 1) / (list.length + 1) * 100}%`;
      const big = $('.big', root); big.textContent = list[i][0];
      $('.choices', root).replaceChildren(...list[i][1].map((t, k) => { const b = el('button', { className: 'choice', textContent: t }); b.onclick = () => { picks.push(k); step(); }; return b; }));
      big.focus({ preventScroll: true });
    };
    $('.back', root).onclick = () => { if (picks.length) { picks.pop(); step(); } else { root.hidden = true; back(); } };
    step();
  }

  /* How well do you know me? The answers travel in the link after the #, so nothing is sent to us. */
  const know = $('#know');
  if (know) {
    const N = 8, mix = i => (i * 7 + 3) % 4; // stops a friend reading the answers straight off the link
    const pack = (ids, picks) => ids.map((q, i) => q.toString(36) + ((picks[i] + mix(i + q)) % 4)).join('');
    const unpack = s => { if (!/^([0-9a-z][0-3]){8}$/.test(s || '')) return null; const out = s.match(/../g).map((p, i) => { const q = parseInt(p[0], 36); return [q, (+p[1] - mix(i + q) % 4 + 4) % 4]; }); return out.every(([q]) => KNOW[q]) && new Set(out.map(o => o[0])).size === N ? out : null; };
    const quiz = unpack(hash.get('k')), who = cleanName(hash.get('n')) || 'your friend';
    const [intro, asking, made, result] = ['.intro', '.asking', '.made', '.result'].map(s => $(s, know));
    const show = n => { [intro, asking, made, result].forEach(x => x.hidden = x !== n); };
    const name = $('#kn', know); name.value = store.get('name', '');
    const make = () => {
      const mine = cleanName(name.value); if (!mine) { $('.need', know).hidden = false; name.focus(); return; }
      $('.need', know).hidden = true; store.set('name', mine);
      const ids = [...KNOW.keys()]; for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } ids.length = N;
      show(asking);
      ask(asking, ids.map(q => [KNOW[q][0], KNOW[q][2]]), picks => {
        show(made); const url = `${base}know-me.html#k=${pack(ids, picks)}&n=${encodeURIComponent(mine)}`;
        send(made, () => 'How well do you know me? 8 questions, no cheating.', () => url); store.set('know', url); go($('h2', made));
      }, () => show(intro));
    };
    $('.go', know).onclick = make; name.onkeydown = e => { if (e.key === 'Enter') make(); };
    if (quiz) {
      $('h1', intro).textContent = `How well do you know ${who}?`; $('.lead', intro).textContent = '8 questions. Guess what they said.'; $('.own', intro).hidden = true; $('.play', intro).hidden = false;
      $('.play', intro).onclick = () => { show(asking); ask(asking, quiz.map(([q]) => [KNOW[q][1].replace('{n}', who), KNOW[q][2]]), picks => {
        show(result); const right = quiz.filter(([, a], i) => a === picks[i]).length;
        $('.score', result).textContent = `${right}/${N}`; $('.say-it', result).textContent = KNOW_SAY.find(([min]) => right >= min)[1];
        $('.review', result).replaceChildren(...quiz.map(([q, a], i) => el('li', { className: a === picks[i] ? 'yes' : 'no' }, el('span', { textContent: KNOW[q][1].replace('{n}', who) }), el('b', { textContent: KNOW[q][2][a] }), a === picks[i] ? el('small', { textContent: 'You got it' }) : el('small', { textContent: `You said “${KNOW[q][2][picks[i]]}”` }))));
        $('.tell', result).textContent = `Send ${who} your score`; $('.tell', result).onclick = () => share(`I got ${right}/${N} on your quiz. Now try mine:`, `${base}know-me.html`);
        go($('.score', result));
      }, () => show(intro)); };
      $('.mine', result).onclick = () => { history.replaceState(null, '', location.pathname); show(intro); $('h1', intro).textContent = 'Now make yours'; $('.lead', intro).textContent = 'Answer 8 questions, then see who really knows you.'; $('.own', intro).hidden = false; $('.play', intro).hidden = true; go($('h1', intro)); };
    }
    $('.again', made).onclick = () => show(intro);
  }

  /* FLAMES */
  const fl = $('#flames');
  if (fl) {
    const [a, b] = $$('input', fl), out = $('.result', fl); let run = 0;
    const letters = s => [...s.normalize('NFD').toLowerCase()].filter(c => /[\p{L}\p{Mc}]/u.test(c));
    fl.onsubmit = async e => {
      e.preventDefault(); const id = ++run, x = letters(a.value), y = letters(b.value), err = $('.need', fl);
      err.hidden = !!(x.length && y.length); if (!err.hidden) return;
      for (let i = x.length - 1; i >= 0; i--) { const j = y.indexOf(x[i]); if (j >= 0) { x.splice(i, 1); y.splice(j, 1); } }
      const count = x.length + y.length; out.hidden = false; const done = $('.done', fl); done.hidden = true;
      $('.left', fl).textContent = count ? `${count} letters left after cancelling the ones you share.` : 'Every letter cancels out. That’s so rare we’re calling it.';
      const tiles = $$('.tiles i', fl); tiles.forEach(t => t.className = '');
      const ring = [...'FLAMES']; let at = 0;
      if (count) while (ring.length > 1) { at = (at + count - 1) % ring.length; const [gone] = ring.splice(at, 1); await wait(100); if (id !== run) return; tiles['FLAMES'.indexOf(gone)].className = 'gone'; }
      const r = count ? ring[0] : 'L'; tiles['FLAMES'.indexOf(r)].className = 'win'; $('.r', fl).textContent = FLAMES[r][0]; $('.r-line', fl).textContent = FLAMES[r][1]; done.hidden = false;
      send(done, () => `I got “${FLAMES[r][0]}” on FLAMES. Try yours:`, () => base + 'flames.html');
      out.scrollIntoView({ block: 'nearest' });
    };
  }

  /* Does my crush like me? */
  const cr = $('#crush');
  if (cr) {
    const [intro, asking, result] = ['.intro', '.asking', '.result'].map(s => $(s, cr));
    const start = () => { intro.hidden = result.hidden = true; ask(asking, CRUSH.map(([q, o]) => [q, o.map(x => x[0])]), picks => {
      const n = picks.reduce((t, p, i) => t + CRUSH[i][1][p][1], 0), [, h, t] = CRUSH_SAY.find(([min]) => n >= min);
      result.hidden = false; $('.r', cr).textContent = h; $('.r-line', cr).textContent = t; $('.meter i', cr).style.width = `${Math.max(4, Math.round(n / 21 * 100))}%`;
      send(result, () => `Does my crush like me? I got “${h}”. Try yours:`, () => base + 'does-my-crush-like-me.html'); go($('.r', cr));
    }, () => { intro.hidden = false; }); };
    $('.go', cr).onclick = start; $('.redo', cr).onclick = start;
  }

  /* Couple quiz: two people, one phone. Nothing is saved. */
  const co = $('#couple');
  if (co) {
    const [intro, pass, asking, result] = ['.intro', '.pass', '.asking', '.result'].map(s => $(s, co)), show = n => [intro, pass, asking, result].forEach(x => x.hidden = x !== n);
    const [a, b] = $$('input', co);
    intro.onsubmit = e => {
      e.preventDefault(); const names = [cleanName(a.value), cleanName(b.value)], bad = !names[0] || !names[1] || names[0].toLowerCase() === names[1].toLowerCase();
      $('.need', co).hidden = !bad; if (bad) return;
      const turn = (n, done) => { show(pass); $('.p-name', co).textContent = `${names[n]}, you’re up`; go($('.p-name', co)); $('.ready', co).onclick = () => { show(asking); ask(asking, COUPLE.map(q => [q, names]), done, () => turn(n, done)); }; };
      turn(0, one => turn(1, two => {
        const same = one.filter((p, i) => p === two[i]).length; show(result);
        $('.score', result).textContent = `${same}/${COUPLE.length}`; $('.say-it', result).textContent = COUPLE_SAY.find(([min]) => same >= min)[1];
        $('.review', result).replaceChildren(...COUPLE.map((q, i) => el('li', { className: one[i] === two[i] ? 'yes' : 'no' }, el('span', { textContent: q }), el('b', { textContent: one[i] === two[i] ? names[one[i]] : 'You don’t agree' }), el('small', { textContent: one[i] === two[i] ? 'You both said so' : `${names[0]} said ${names[one[i]]}. ${names[1]} said ${names[two[i]]}.` }))));
        send(result, () => `We agreed on ${same}/${COUPLE.length} in the couple quiz. Beat us:`, () => base + 'couple-quiz.html'); go($('.score', result));
      }));
    };
    $('.redo', result).onclick = () => { show(intro); go($('h1', intro)); };
  }

  /* Days together. Day counts use UTC dates so clock changes can't shift them. */
  const dy = $('#days');
  if (dy) {
    const DAY = 864e5, input = $('input', dy), out = $('.result', dy), now = () => { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); };
    const nice = t => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), many = (n, w) => `${n.toLocaleString('en-IN')} ${w}${n === 1 ? '' : 's'}`;
    const plusMonths = (t, m) => { const d = new Date(t), last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m + 1, 0)).getUTCDate(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, Math.min(d.getUTCDate(), last)); };
    input.max = new Date(now()).toISOString().slice(0, 10);
    const count = () => {
      const start = Date.parse(input.value), today = now(), bad = !(start <= today) || start < Date.UTC(1940, 0, 1); $('.need', dy).hidden = !bad; out.hidden = bad; if (bad) return false;
      const n = Math.round((today - start) / DAY); let m = 0; while (plusMonths(start, m + 1) <= today) m++;
      const y = Math.floor(m / 12), rest = Math.round((today - plusMonths(start, m)) / DAY), parts = [y && many(y, 'year'), m % 12 && many(m % 12, 'month'), rest && many(rest, 'day')].filter(Boolean);
      $('.score', out).textContent = n ? many(n, 'day') : 'Day zero'; $('.long', out).textContent = n ? (m ? `That’s ${parts.join(', ')}.` : 'Still brand new.') : 'It starts today.';
      const mark = [50, 100, 200, 365, 500, 1000].find(x => x > n) || (Math.floor(n / 1000) + 1) * 1000, ann = plusMonths(start, (y + 1) * 12), left = t => Math.round((t - today) / DAY);
      $('.next-up', out).replaceChildren(...[[many(mark, 'day'), start + mark * DAY], [`${y + 1}-year anniversary`, ann]].sort((a, b) => a[1] - b[1]).map(([w, t]) => el('li', {}, el('b', { textContent: w }), el('span', { textContent: `${nice(t)}, ${left(t) === 1 ? 'tomorrow' : `in ${many(left(t), 'day')}`}` }))));
      send(out, () => n ? `We’ve been together ${many(n, 'day')}. Count yours:` : 'It’s day zero for us. Count yours:', () => base + 'days-together.html'); return true;
    };
    const saved = store.get('since', ''); if (saved) { input.value = saved; if (!count()) input.value = ''; }
    dy.onsubmit = e => { e.preventDefault(); if (count()) { store.set('since', input.value); out.scrollIntoView({ block: 'nearest' }); } };
    $('.forget', dy).onclick = () => { store.set('since', ''); input.value = ''; out.hidden = true; input.focus(); };
  }

  /* Truth or dare: nothing repeats until every card in that pile has been seen */
  const td = $('#dare');
  if (td) {
    let who = 'friends'; const piles = {};
    $$('[data-who]', td).forEach(b => b.onclick = () => { who = b.dataset.who; $$('[data-who]', td).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.kind', td).textContent = 'Pass the phone, then pick.'; $('.big', td).textContent = 'Ready?'; });
    $$('[data-pick]', td).forEach(b => b.onclick = () => { const k = +b.dataset.pick, id = who + k; if (!piles[id]?.length) piles[id] = [...DARES[who][k]]; const pile = piles[id]; $('.kind', td).textContent = k ? 'Dare' : 'Truth'; $('.big', td).textContent = pile.splice(Math.floor(Math.random() * pile.length), 1)[0]; });
    $('.ask', td).onclick = () => share('Truth or dare?', base + 'truth-or-dare.html');
  }

  /* Dating, relationship and crush wrapped: six taps, then a story card */
  const wr = $('#wrapped');
  if (wr) {
    const asking = $('.asking', wr), out = $('.result', wr), intro = $('.intro', wr);
    let W = WRAPS.dating, kind = 'dating';
    const start = k => { kind = k; W = WRAPS[k]; intro.hidden = out.hidden = true; ask(asking, W.q.map(w => [w[1], w[2]]), done, () => { asking.hidden = true; intro.hidden = false; }); };
    async function draw(p, title) {
      const c = $('canvas', wr), x = c.getContext('2d'); await Promise.all([document.fonts.load('100px "DM Serif Display"'), document.fonts.load('600 50px Figtree')]);
      const fit = (t, size, font, max) => { do x.font = font(size -= 2); while (x.measureText(t).width > max); }, serif = s => `${s}px "DM Serif Display"`, sans = s => `600 ${s}px Figtree`;
      x.fillStyle = '#6D2963'; x.fillRect(0, 0, 1080, 1920); x.textAlign = 'left'; x.fillStyle = '#EBCFE6'; x.font = sans(50); x.fillText(W.card, 90, 260);
      x.fillStyle = '#fff'; const words = title.split(' '), cut = title.length > 13 ? Math.ceil(words.length / 2) : words.length, rows = [words.slice(0, cut), words.slice(cut)].map(w => w.join(' ')).filter(Boolean);
      rows.forEach((t, i) => { fit(t, 172, serif, 900); x.fillText(t, 90, 430 + i * 160); });
      W.q.forEach(([, , a, label], i) => { const y = 760 + i * 150; x.fillStyle = '#EBCFE6'; x.font = sans(38); x.fillText(label, 90, y); x.fillStyle = '#fff'; fit(a[p[i]], 64, sans, 900); x.fillText(a[p[i]], 90, y + 66); });
      x.fillStyle = '#FF9AA8'; x.fillRect(0, 1690, 1080, 230); x.fillStyle = '#2A0F26'; x.font = sans(44); x.fillText('Make yours', 90, 1780); x.font = serif(76); x.fillText('xupid.in/wrapped', 90, 1856);
      c.setAttribute('aria-label', `Your story card. ${title}. ${W.q.map((w, i) => `${w[3]}: ${w[2][p[i]]}`).join('. ')}.`);
    }
    function done(p) {
      const [, title, line] = W.say.find(r => r[0](p)); out.hidden = false; $('h2', out).textContent = title; $('.line', out).textContent = line; $('.votes', out).textContent = '';
      const told = r => { const t = agree(r['w26-dates'], p[0]); $('.votes', out).textContent = t && 'First dates: ' + t; };
      if (kind !== 'dating') { /* not counted */ } else if (store.get('w26')) counted(['w26-dates'], true).then(told); else { store.set('w26', 1); counted(W.q.map((w, i) => [w[0], p[i]])).then(told); }
      $('.solo', out).hidden = kind === 'relationship'; $('.duo', out).hidden = kind !== 'relationship';
      const ready = draw(p, title), name = W.file; $('.save', out).onclick = async () => { await ready; savePng($('canvas', wr), name); };
      send(out, () => `${W.text}: “${title}”. Make yours:`, () => base + 'dating-wrapped.html' + (kind === 'dating' ? '' : '#' + kind)); go($('h2', out));
    }
    $$('[data-kind]', wr).forEach(b => b.onclick = () => start(b.dataset.kind));
    $('.redo', out).onclick = () => { out.hidden = true; intro.hidden = false; go($('h1', intro)); };
    if (Object.hasOwn(WRAPS, location.hash.slice(1))) start(location.hash.slice(1)); // a friend's link opens the same kind of card
  }

  /* Valentine Week countdown, in local time */
  const val = $('#countdown');
  if (val) {
    const now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), next = VALENTINE.find(v => Date.parse(v[0]) >= today);
    if (next) { const d = Math.round((Date.parse(next[0]) - today) / 864e5); val.textContent = d ? `${d} ${d === 1 ? 'day' : 'days'} to ${next[1]}` : `Today is ${next[1]}`; val.hidden = false; $(`[data-day="${next[0]}"]`)?.classList.add('next-day'); }
  }
  $$('[data-copy]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Copied'); } catch { toast('Couldn’t copy. Press and hold the text instead.'); } });
}
