const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = $('#main');
const PASS = 0.8;
const TABS = [['mission', 'Mission'], ['gear', 'Gear'], ['guide', 'Field guide'], ['shoot', 'Shoot'], ['edit', 'Edit'], ['review', 'Review'], ['quiz', 'Quiz'], ['business', 'Business']];
const RATE = ['', 'Shaky', 'Getting it', 'Got it'];
const byId = id => LESSONS.find(l => l.id === id);

/* ---------- progress ---------- */

function progress(l) {
  const s = Store.lesson(l.id);
  const shots = Array.from({ length: l.shots }, (_, i) => !!s.checks[`shoot:${i}`]).filter(Boolean).length;
  const rated = l.skills.filter(k => s.ratings[k.id]).length;
  const steps = [
    { tab: 'shoot', name: 'Shoot', part: shots / l.shots, text: `${shots} of ${l.shots} shots` },
    { tab: 'edit', name: 'Edit', part: s.edited ? 1 : 0, text: s.edited ? 'Favorites edited' : 'Edit your favorites' },
    { tab: 'review', name: 'Review', part: rated / l.skills.length, text: rated === l.skills.length ? 'Skills rated' : `${rated} of ${l.skills.length} skills rated` },
    { tab: 'quiz', name: 'Quiz', part: s.quiz >= PASS ? 1 : 0, text: s.quiz === undefined ? 'Not taken yet' : `Best score ${Math.round(s.quiz * 100)}%` },
  ];
  const pct = Math.floor(steps.reduce((a, x) => a + x.part, 0) / steps.length * 100);
  return { steps, pct, done: steps.every(x => x.part === 1), next: steps.find(x => x.part < 1), started: pct > 0 || !!s.opened };
}

function save() {
  if (!Store.save()) toast('This browser is not saving your progress. Check that private browsing is off.');
  badge();
}
function badge() {
  const n = Store.due().filter(cardFor).length, b = $('#due');
  b.hidden = !n; b.textContent = n; b.setAttribute('aria-label', `, ${n} due`);
}
let toastTimer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 4500);
}

/* ---------- path ---------- */

const bar = (pct, label) => `<div class="bar" role="img" aria-label="${esc(label)}"><i style="width:${pct}%"></i></div>`;

function viewPath() {
  const next = LESSONS.find(l => !progress(l).done);
  const p = next && progress(next), due = Store.due().filter(cardFor).length;
  const go = next ? (p.started ? p.next.tab : 'mission') : '';
  main.innerHTML = `
<section class="hero"><div class="wrap">
  <blockquote class="motto"><b><mark>Rules are tools, not laws.</mark></b> If a "wrong" shot looks cool, it's a happy accident. <b>Keep it!</b></blockquote>
  <div><h1>Learn photography by going out and shooting</h1>
  ${next ? `<p>${p.started ? 'Pick up where you left off' : 'Your next project'}: <b>${esc(next.title)}</b>. ${esc(next.tagline)}</p>
  <a class="btn" href="#/lesson/${next.id}/${go}">${p.started ? `Continue: ${p.next.name.toLowerCase()}` : 'Start the project'}</a>`
  : `<p>Every project so far is finished. New ones appear here as they are written.</p><a class="btn" href="#/notebook">Open your notebook</a>`}
  ${Gear.chosen() ? '' : '<a class="btn quiet" href="#/gear">Choose my gear</a>'}
  ${due ? `<a class="btn quiet" href="#/practice">Practice ${due} question${due > 1 ? 's' : ''}</a>` : ''}</div>
  ${Viewfinder.html()}
</div></section>
<section class="wrap levels"><h2>Five levels, from first photo to first client</h2>
<p class="lead">Nothing is locked. Going in order works best, but follow your curiosity.</p>
${LEVELS.map(v => {
  const ls = LESSONS.filter(l => l.level === v.n), done = ls.filter(l => progress(l).done).length;
  return `<article class="level${ls.length ? '' : ' later'}"><div><h3><span>Level ${v.n}</span>${esc(v.name)}</h3><p>${esc(v.goal)}</p>${ls.length ? `<p class="count">${done} of ${ls.length} finished</p>` : ''}</div>
<div>${ls.map(l => {
    const q = progress(l);
    return `<a class="project" href="#/lesson/${l.id}/mission"><b>${esc(l.title)}</b><span>${esc(l.tagline)}</span>${bar(q.pct, `${q.pct}% finished`)}<small>${q.done ? 'Finished' : q.started ? `${q.pct}% done. Next: ${q.next.name.toLowerCase()}` : `${esc(l.time)}, ${l.shots} shots`}</small></a>`;
  }).join('')}<ul class="learn" aria-label="Level ${v.n} topics">${v.learn.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${ls.length ? '' : '<p class="count">Projects for this level are still to come.</p>'}</div></article>`;
}).join('')}</section>`;
  Viewfinder.start(main);
  inviteToShare('home');
}

/* ---------- lesson ---------- */

function loadText(id) {
  if (LESSON_TEXT[id]) return Promise.resolve(LESSON_TEXT[id]);
  return new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = `data/${id}.js`;
    s.onload = () => ok(LESSON_TEXT[id]);
    s.onerror = () => { s.remove(); no(new Error('offline')); };
    document.head.append(s);
  });
}

async function viewLesson(id, tab = 'mission', part) {
  const l = byId(id);
  if (!l || !TABS.some(t => t[0] === tab)) return viewMissing();
  const here = location.hash;
  let text;
  try { text = await loadText(id); }
  catch {
    if (location.hash !== here) return;
    main.innerHTML = `<div class="wrap page"><h1>${esc(l.title)}</h1><p>This lesson did not load. Check your connection and try again.</p><button class="btn" id="retry">Try again</button></div>`;
    $('#retry').onclick = route;
    return;
  }
  if (location.hash !== here) return; // the reader has moved on while it loaded
  const s = Store.lesson(id);
  if (!s.opened) { s.opened = localDay(); save(); }
  const i = TABS.findIndex(t => t[0] === tab), prev = TABS[i - 1], next = TABS[i + 1];
  main.innerHTML = `
<section class="lesson-head"><div class="wrap"><p><a href="#/">Level ${l.level}</a>, project ${l.number}</p><h1>${esc(l.title)}</h1><p>${esc(l.tagline)}</p>
<div id="steps"></div><a class="pdf" href="${esc(l.pdf)}" target="_blank" rel="noopener">Open the printable PDF guide</a></div></section>
<nav class="tabs" aria-label="Lesson parts"><div class="wrap">${TABS.map(([k, n]) => `<a href="#/lesson/${id}/${k}"${k === tab ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</div></nav>
<div class="wrap page">${text.symbols ?? ''}<div id="body" class="guide">${text[tab] ?? ''}</div><div id="extra"></div>
<nav class="pager" aria-label="Next and previous">${prev ? `<a class="btn quiet" href="#/lesson/${id}/${prev[0]}">Back: ${prev[1].toLowerCase()}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/lesson/${id}/${next[0]}">Next: ${next[1].toLowerCase()}</a>` : '<a class="btn" href="#/">Back to the path</a>'}</nav></div>`;
  const cur = $('.tabs [aria-current]'), strip = $('.tabs .wrap');
  strip.scrollLeft = cur.offsetLeft - strip.clientWidth / 2 + cur.offsetWidth / 2;
  drawSteps(l);
  enhance(l, tab);
  fitLesson(l, tab);
  ({ edit: extraEdit, review: extraReview, quiz: extraQuiz, business: extraBusiness }[tab])?.(l);
  if (tab === 'review' && part === 'portfolio') $('#portfolio').scrollIntoView();
}

function drawSteps(l) {
  const box = $('#steps'), p = progress(l);
  if (!box) return;
  box.innerHTML = p.steps.map(x => `<a href="#/lesson/${l.id}/${x.tab}" class="${x.part === 1 ? 'ok' : ''}"><b>${x.name}</b>${bar(Math.round(x.part * 100), x.text)}<small>${esc(x.text)}</small></a>`).join('');
}

// Turns the printed guide's lists, shots, tables and drawings into web versions.
function enhance(l, tab) {
  const body = $('#body'), s = Store.lesson(l.id);
  const track = (key, box, row) => {
    box.checked = !!s.checks[key];
    row.classList.toggle('done', box.checked);
    box.addEventListener('change', () => {
      const before = progress(l).done;
      if (box.checked) s.checks[key] = true; else delete s.checks[key];
      row.classList.toggle('done', box.checked);
      save(); drawSteps(l); cheer(l, before);
    });
  };
  $$('.check li', body).forEach((li, i) => {
    const label = document.createElement('label'), box = document.createElement('input'), span = document.createElement('span');
    box.type = 'checkbox'; box.id = `c-${tab}-${i}`;
    span.append(...li.childNodes); label.append(box, span); li.append(label);
    track(`${tab}:${i}`, box, li);
  });
  $$('.shot', body).forEach((shot, i) => {
    const n = $('.n', shot), label = document.createElement('label'), box = document.createElement('input'), num = document.createElement('span');
    const name = ($('.body b', shot)?.textContent || `Shot ${i + 1}`).replace(/\.$/, '');
    box.type = 'checkbox'; box.id = `shot-${i}`; box.setAttribute('aria-label', `Shot ${n.textContent}, ${name}: done`);
    num.textContent = n.textContent; label.className = 'n'; label.append(box, num);
    n.replaceWith(label);
    track(`shoot:${i}`, box, shot);
  });
  $$('table', body).filter(isScorecard).forEach(t => scorecard(l, t));
  $$('table', body).filter(t => /^your minimum/i.test(t.rows[t.rows.length - 1].cells[0].textContent.trim())).forEach(t => priceBuilder(l, t));
  $$('table:not(.score)', body).forEach(t => {
    const heads = [...t.rows[0].cells];
    if (heads.every(c => c.tagName === 'TH')) {
      t.rows[0].classList.add('heads');
      if (heads.length > 2) t.classList.add('stack');
      [...t.rows].slice(1).forEach(r => [...r.cells].forEach((c, i) => { c.dataset.l = heads[i]?.textContent ?? ''; }));
    }
  });
  // Drawings can contain smaller drawings, so only the outer ones get a frame.
  $$('svg', body).filter(svg => !svg.parentElement.closest('svg')).forEach(svg => {
    const w = +svg.getAttribute('width') || 640;
    svg.style.setProperty('--w', `${Math.min(w, 640)}px`);
    svg.classList.toggle('wide', w > 400);
    svg.setAttribute('role', 'img');
    if (!svg.hasAttribute('aria-label')) svg.setAttribute('aria-label', `Diagram: ${nearHeading(svg)}`);
    const fig = document.createElement('div');
    fig.className = 'draw'; svg.replaceWith(fig); fig.append(svg);
    if (w > 400) {
      fig.tabIndex = 0;
      fig.insertAdjacentHTML('afterend', '<p class="swipe">Swipe the drawing sideways to see all of it.</p>');
    }
  });
}

// A printed table with blank boxes and a Total row becomes a scorecard that adds itself up.
// It is turned on its side, one row per choice, so that it also fits a phone.
function isScorecard(t) {
  return /^score/i.test(t.rows[0].cells[0].textContent.trim()) && /^total/i.test(t.rows[t.rows.length - 1].cells[0].textContent.trim());
}
function scorecard(l, t) {
  const s = Store.lesson(l.id), scores = (s.scores ??= {}), rows = [...t.rows];
  const choices = [...rows[0].cells].slice(1).map(c => c.textContent.trim()), asks = rows.slice(1, -1).map(r => r.cells[0].textContent.trim());
  const box = document.createElement('div');
  box.innerHTML = `<p>Score each one from 1 (not at all) to 5 (completely).</p><table class="score stack"><tr class="heads"><th>Lane</th>${asks.map(a => `<th>${esc(a)}</th>`).join('')}<th>Total</th></tr>${choices.map((c, i) => `<tr><td data-l="Lane"><b>${esc(c)}</b></td>${asks.map((a, j) => `<td data-l="${esc(a)}"><select id="sc-${i}-${j}" aria-label="${esc(`${c}: ${a}`)}"><option value="">-</option>${[1, 2, 3, 4, 5].map(n => `<option${scores[`${c}|${a}`] === n ? ' selected' : ''}>${n}</option>`).join('')}</select></td>`).join('')}<td data-l="Total"><b data-total="${i}"></b></td></tr>`).join('')}</table><p class="lane" role="status"></p>`;
  t.replaceWith(box);
  const draw = () => {
    const totals = choices.map(c => ({ c, n: asks.reduce((sum, a) => sum + (scores[`${c}|${a}`] || 0), 0), full: asks.every(a => scores[`${c}|${a}`]) }));
    totals.forEach((x, i) => { $(`[data-total="${i}"]`, box).textContent = x.n || '-'; });
    const done = totals.filter(x => x.full).sort((a, b) => b.n - a.n), top = done.filter(x => x.n === done[0].n);
    $('.lane', box).textContent = done.length < 2 ? 'Fill in at least two lanes to see which one leads.'
      : top.length > 1 ? `It is a tie between ${top.map(x => x.c).join(' and ')}, on ${top[0].n} points.`
      : `${done[0].c} leads with ${done[0].n} points. ${done[1].c} is next with ${done[1].n}.`;
  };
  $$('select', box).forEach(sel => { sel.onchange = () => {
    const [, i, j] = sel.id.split('-'), key = `${choices[i]}|${asks[j]}`;
    if (sel.value) scores[key] = +sel.value; else delete scores[key];
    save(); draw();
  }; });
  draw();
}

// The worked pricing example stays as printed. Below it goes the same sum with the learner's own numbers.
const PRICE = [['shoot', 'Hours shooting', 2], ['edit', 'Hours editing', 3], ['travel', 'Hours traveling', 1], ['admin', 'Hours on messages and admin', 1],
  ['rate', 'Hourly pay you want ($)', 30], ['costs', 'Costs for this job ($)', 20], ['overhead', 'Yearly overhead ($)', 1200], ['jobs', 'Jobs per year', 40], ['cushion', 'Cushion for taxes and surprises (%)', 25]];
function minimumPrice(v) {
  const hours = v.shoot + v.edit + v.travel + v.admin, time = hours * v.rate, share = v.jobs > 0 ? v.overhead / v.jobs : 0;
  const base = time + v.costs + share, cushion = base * v.cushion / 100;
  return { hours, time, share, cushion, total: base + cushion };
}
function priceBuilder(l, t) {
  const s = Store.lesson(l.id), mine = (s.price ??= {}), box = document.createElement('section');
  box.className = 'price';
  box.innerHTML = `<h3>Work out your own minimum</h3><p>The boxes start with the made-up example. Type over them with your own numbers. They stay in this browser.</p>
<div class="sums">${PRICE.map(([k, name, eg]) => `<div><label for="pr-${k}">${name}</label><input type="number" inputmode="decimal" min="0" step="any" id="pr-${k}" value="${esc(mine[k] ?? eg)}"></div>`).join('')}</div>
<div class="answer" role="status"></div><button type="button" class="link">Go back to the example numbers</button>`;
  t.after(box);
  const usd = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const draw = () => {
    const v = Object.fromEntries(PRICE.map(([k]) => [k, Number($(`#pr-${k}`, box).value)])), out = $('.answer', box);
    const bad = PRICE.find(([k]) => $(`#pr-${k}`, box).value === '' || !(v[k] >= 0));
    if (bad) { out.innerHTML = `<p>Fill in "${esc(bad[1])}" with zero or more.</p>`; return; }
    if (!v.jobs && v.overhead) { out.innerHTML = '<p>Enter at least one job per year, so the overhead can be shared out.</p>'; return; }
    const p = minimumPrice(v);
    out.innerHTML = `<p>Your minimum for this job <b>${usd(p.total)}</b></p><p>${usd(p.time)} for ${+p.hours.toFixed(2)} hours, ${usd(v.costs)} in costs, ${usd(p.share)} of overhead and ${usd(p.cushion)} of cushion.</p>`;
  };
  box.addEventListener('input', e => { const k = e.target.id.slice(3); if (e.target.value === '') delete mine[k]; else mine[k] = e.target.value; save(); draw(); });
  $('.link', box).onclick = () => { for (const k of Object.keys(mine)) delete mine[k]; for (const [k, , eg] of PRICE) $(`#pr-${k}`, box).value = eg; save(); draw(); };
  draw();
}
function nearHeading(el) {
  for (let n = el; n && n.id !== 'body'; n = n.parentElement)
    for (let p = n.previousElementSibling; p; p = p.previousElementSibling)
      if (/^H[23]$/.test(p.tagName)) return p.textContent.trim();
  return 'explained in the text';
}
function cheer(l, wasDone) {
  if (!wasDone && progress(l).done) toast(`${l.title} is finished. Your recap is ready in the notebook.`);
}

function extraEdit(l) {
  const s = Store.lesson(l.id);
  $('#extra').innerHTML = `<label class="big-check"><input type="checkbox" id="edited"${s.edited ? ' checked' : ''}><span>${esc(l.editTask)}</span></label>`;
  $('#edited').onchange = e => { const was = progress(l).done; s.edited = e.target.checked; save(); drawSteps(l); cheer(l, was); };
}

function extraReview(l) {
  const s = Store.lesson(l.id), advice = $('#body .portfolio');
  advice?.remove(); // it moves next to the photos it talks about
  $('#extra').innerHTML = `
<h2>Your Top ${l.keep}</h2><p>Add your favorites here. They are saved in this browser only.</p>
<div class="top3">${Array.from({ length: l.keep }, (_, i) => `<div class="slot" data-i="${i}"><label class="pic" for="f${i}"><span>Add photo ${i + 1}</span></label><input type="file" accept="image/*" id="f${i}">
<label for="cap${i}">What works in this one?</label><input type="text" id="cap${i}" maxlength="200" value="${esc(s.captions[i])}"><button type="button" class="link" hidden>Remove photo</button></div>`).join('')}</div>
<section id="portfolio"></section>
<h2>How do these skills feel?</h2><p>Be honest. "Shaky" just tells you what to play with next.</p>
<div class="rates">${l.skills.map(k => `<fieldset><legend>${esc(k.name)}</legend>${[1, 2, 3].map(n => `<label><input type="radio" name="r-${esc(k.id)}" value="${n}"${s.ratings[k.id] === n ? ' checked' : ''}><span>${RATE[n]}</span></label>`).join('')}</fieldset>`).join('')}</div>
<h2>How was it?</h2>
<div class="rates"><fieldset><legend>How much fun was this kind of photography?</legend>${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="fun" value="${n}"${s.fun === n ? ' checked' : ''}><span>${n}</span></label>`).join('')}</fieldset></div>
<p class="hint">1 is a chore, 5 is "I would do this all day". These scores build your niche compass.</p>
<div class="notes"><div><label for="loved">What did you enjoy most?</label><textarea id="loved" rows="3">${esc(s.loved)}</textarea></div><div><label for="least">What did you enjoy least?</label><textarea id="least" rows="3">${esc(s.least)}</textarea></div><div><label for="accident">Any happy accidents or questions?</label><textarea id="accident" rows="3">${esc(s.accident)}</textarea></div></div>`;
  const ex = $('#extra');
  const photosChanged = portfolioPicker(l, $('#portfolio'), advice);
  ex.addEventListener('change', e => {
    const t = e.target, was = progress(l).done;
    if (t.name === 'fun') s.fun = +t.value;
    else if (t.name?.startsWith('r-')) s.ratings[t.name.slice(2)] = +t.value;
    else return;
    save(); drawSteps(l); cheer(l, was);
  });
  ex.addEventListener('input', e => {
    const t = e.target;
    if (t.tagName === 'TEXTAREA') s[t.id] = t.value;
    else if (t.id.startsWith('cap')) s.captions[t.id.slice(3)] = t.value;
    else return;
    save();
  });
  $$('.slot', ex).forEach(async slot => {
    const key = `${l.id}:${slot.dataset.i}`, pic = $('.pic', slot), file = $('input[type=file]', slot), rm = $('button', slot);
    const show = url => {
      pic.innerHTML = url ? '<img alt="">' : `<span>Add photo ${+slot.dataset.i + 1}</span>`;
      if (url) { $('img', pic).src = url; $('img', pic).alt = `Your photo ${+slot.dataset.i + 1}`; }
      rm.hidden = !url;
    };
    file.onchange = () => takePhoto(file, 1400, async url => { await Photos.put(key, url); show(url); photosChanged(); });
    rm.onclick = async () => { await Photos.del(key); show(null); photosChanged(); };
    try { show(await Photos.get(key)); } catch { /* photos unavailable, the rest of the page still works */ }
  });
}

function extraBusiness(l) {
  const on = !!Store.data.habits[l.id];
  $('#extra').innerHTML = `<label class="big-check"><input type="checkbox" id="habit"${on ? ' checked' : ''}><span><b>Founder habit.</b> ${esc(l.habit)}</span></label>`;
  $('#habit').onchange = e => { if (e.target.checked) Store.data.habits[l.id] = true; else delete Store.data.habits[l.id]; save(); };
}

/* ---------- questions ---------- */

const cardFor = id => { const [lid, qid] = id.split('/'), l = byId(lid), q = l?.quiz.find(x => x.id === qid); return q && { l, q }; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Asks questions one at a time. onAnswer runs once per question, onEnd once with the score.
function ask(box, cards, onAnswer, onEnd) {
  let i = 0, right = 0;
  const show = () => {
    const { q, l } = cards[i], opts = shuffle([q.right, ...q.wrong]);
    box.innerHTML = `<div class="ask"><p class="count">Question ${i + 1} of ${cards.length}</p><h2 tabindex="-1">${esc(say(q.q))}</h2><div class="opts">${opts.map((o, n) => `<button type="button" id="o${n}">${esc(say(o))}</button>`).join('')}</div><div class="why" aria-live="polite"></div></div>`;
    $('h2', box).focus({ preventScroll: true });
    $$('.opts button', box).forEach((b, n) => {
      b.onclick = () => {
        const ok = opts[n] === q.right;
        right += ok;
        onAnswer(`${l.id}/${q.id}`, ok);
        $$('.opts button', box).forEach((x, m) => { x.disabled = true; if (opts[m] === q.right) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        $('.why', box).innerHTML = `<p><b>${ok ? 'Yes.' : 'Not quite.'}</b> ${esc(say(q.why))}</p><button type="button" class="btn" id="on">${i + 1 < cards.length ? 'Next question' : 'See how you did'}</button>`;
        $('#on').onclick = () => { if (++i < cards.length) show(); else onEnd(right, cards.length); };
        $('#on').focus({ preventScroll: true });
        $('.why', box).scrollIntoView({ block: 'nearest' });
      };
    });
  };
  show();
}

function extraQuiz(l) {
  const s = Store.lesson(l.id), box = $('#extra');
  const intro = () => {
    box.innerHTML = `<div class="ask"><h2>Quick quiz</h2><p>${l.quiz.length} questions about real shooting situations. ${Math.round(PASS * 100)}% passes, and you can retake it whenever you like. Each question comes back later in Practice, just as you are about to forget it.</p>${s.quiz !== undefined ? `<p class="count">Best score so far: ${Math.round(s.quiz * 100)}%</p>` : ''}<button class="btn" id="go">${s.quiz === undefined ? 'Start the quiz' : 'Take it again'}</button></div>`;
    $('#go').onclick = run;
  };
  const run = () => ask(box, shuffle(l.quiz).map(q => ({ l, q })),
    (id, ok) => { // a retake never pushes a question further away; a miss brings it back tomorrow
      if (!Store.data.cards[id] || !ok) Store.answer(id, ok);
      save();
    },
    (right, n) => {
      const was = progress(l).done;
      s.quiz = Math.max(s.quiz ?? 0, right / n);
      save(); drawSteps(l); cheer(l, was);
      const ok = right / n >= PASS;
      box.innerHTML = `<div class="ask"><h2>${right} of ${n} right</h2><p>${ok ? 'You passed. The questions will return in Practice, starting tomorrow.' : 'Not there yet, and that is fine. Peek at the field guide, then have another go.'}</p><button class="btn${ok ? ' quiet' : ''}" id="go">Take it again</button></div>`;
      $('#go').onclick = run;
    });
  intro();
}

function viewPractice() {
  const cards = shuffle(Store.due().map(cardFor).filter(Boolean)).slice(0, 12);
  const all = Object.entries(Store.data.cards).filter(([id]) => cardFor(id));
  main.innerHTML = `<div class="wrap page narrow"><h1>Practice</h1><div id="ask"></div><div id="boxes"></div></div>`;
  const boxes = () => {
    const now = Object.entries(Store.data.cards).filter(([id]) => cardFor(id));
    if (!now.length) return;
    const names = ['Tomorrow', '3 days', '1 week', '2 weeks', '5 weeks'], most = Math.max(...BOX_DAYS.map((_, b) => now.filter(([, c]) => c.box === b).length));
    $('#boxes').innerHTML = `<h2>How well it is sticking</h2><p>Each right answer moves a question down to a longer wait.</p><div class="boxes">${names.map((n, b) => { const k = now.filter(([, c]) => c.box === b).length; return `<div><span>${n}</span><i style="width:${k / most * 100}%"></i><b>${k}</b></div>`; }).join('')}</div>`;
  };
  boxes();
  if (cards.length) return ask($('#ask'), cards, (id, ok) => { Store.answer(id, ok); save(); boxes(); }, (r, n) => {
    const more = Store.due().filter(cardFor).length;
    $('#ask').innerHTML = `<div class="ask"><h2>${r} of ${n} remembered</h2><p>${more ? `${more} more waiting if you have the energy.` : 'That is all for today.'}</p>${more ? '<button class="btn" id="go">Keep going</button>' : '<a class="btn" href="#/">Back to the path</a>'}</div>`;
    if (more) $('#go').onclick = viewPractice;
  });
  const soon = all.map(([, c]) => c.due).sort()[0];
  $('#ask').innerHTML = soon
    ? `<div class="ask"><h2>Nothing due today</h2><p>The next question comes back on ${niceDay(soon)}. Go take a photo instead.</p></div>`
    : `<div class="ask"><h2>Practice starts after your first quiz</h2><p>Questions you have answered come back here after a day, then three days, then a week and longer. A couple of minutes is enough.</p>${LESSONS[0] ? `<a class="btn" href="#/lesson/${LESSONS[0].id}/quiz">Go to the first quiz</a>` : ''}</div>`;
}
const niceDay = d => { const [y, m, x] = d.split('-').map(Number); return new Date(y, m - 1, x).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); };

/* ---------- notebook ---------- */

function recap(l) {
  const s = Store.lesson(l.id), out = [`${l.title} (level ${l.level}, project ${l.number})`], p = progress(l);
  out.push(p.steps.map(x => x.text).join(', ') + '.');
  const rated = l.skills.filter(k => s.ratings[k.id]);
  if (rated.length) out.push('Skills: ' + rated.map(k => `${k.name}: ${RATE[s.ratings[k.id]].toLowerCase()}`).join('; ') + '.');
  if (s.fun) out.push(`Fun: ${s.fun} out of 5.`);
  if (s.loved) out.push(`Enjoyed most: ${s.loved}`);
  if (s.least) out.push(`Enjoyed least: ${s.least}`);
  if (s.accident) out.push(`Happy accidents and questions: ${s.accident}`);
  for (let i = 0; i < l.keep; i++) if (s.captions[i]) out.push(`Photo ${i + 1}: ${s.captions[i]}`);
  out.push(`Please critique my Top ${l.keep} (photos attached).`);
  return out.join('\n');
}

function viewNotebook(part) {
  const open = LESSONS.filter(l => progress(l).started);
  const skills = LESSONS.flatMap(l => l.skills.map(k => ({ l, k, r: Store.lesson(l.id).ratings[k.id] }))).filter(x => x.r);
  const shaky = skills.filter(x => x.r === 1);
  const niches = {};
  for (const l of LESSONS) { const f = Store.lesson(l.id).fun; if (f) for (const n of l.niches) (niches[n] ??= []).push(f); }
  const ranked = Object.entries(niches).map(([n, v]) => ({ n, avg: v.reduce((a, b) => a + b) / v.length, k: v.length })).sort((a, b) => b.avg - a.avg || b.k - a.k);
  const habits = LESSONS.filter(l => Store.data.habits[l.id]);
  main.innerHTML = `<div class="wrap page"><h1>Notebook</h1>
<section id="folio"></section>
${open.length ? `<section><h2>Your projects</h2>${open.map(l => `<article class="entry"><div><h3>${esc(l.title)}</h3><p class="count">${progress(l).pct}% done</p><div class="btns"><button class="btn quiet" data-copy="${l.id}">Copy recap for my mentor</button><a class="link" href="#/lesson/${l.id}/review">Edit notes</a></div></div><div class="strip" data-strip="${l.id}"></div></article>`).join('')}</section>`
    : `<p class="lead">Your photos, notes and skill ratings collect here once you start a project.</p><a class="btn" href="#/lesson/${LESSONS[0]?.id}/mission">Start the first project</a>`}
<div class="two"><section><h2>Skills</h2>${skills.length ? `<div class="skills">${skills.map(x => `<div><span>${esc(x.k.name)}</span>${bar(x.r / 3 * 100, RATE[x.r])}<small>${RATE[x.r]}</small></div>`).join('')}</div>${shaky.length ? `<p><b>Worth another play:</b> ${shaky.map(x => `<a href="#/lesson/${x.l.id}/shoot">${esc(x.k.name.toLowerCase())}</a> (redo ${esc(x.k.redo.replace(/^S/, 's'))})`).join(', ')}.</p>` : ''}` : '<p>Rate your skills in a project\'s Review step to see them here.</p>'}</section>
<section><h2>Niche compass</h2>${ranked.length ? `<p>Kinds of work that use what you have enjoyed so far${ranked.every(x => x.k === 1) ? '. It is early, so treat this as a hint' : ''}.</p><div class="skills">${ranked.map(x => `<div><span>${esc(x.n)}</span>${bar(x.avg / 5 * 100, `${x.avg.toFixed(1)} out of 5`)}<small>${x.avg.toFixed(1)} of 5, ${x.k} project${x.k > 1 ? 's' : ''}</small></div>`).join('')}</div>` : '<p>Score how much fun each project was, and this will show which photography businesses might suit you.</p>'}
${habits.length ? `<h2>Founder habits</h2><ul>${habits.map(l => `<li>${esc(l.habit)}</li>`).join('')}</ul>` : ''}</section></div>
<section id="backup"><h2>Back up or move to another device</h2><p>Your phone and computer keep separate progress. Save a backup on one and load it on the other. Loading replaces what is there.</p><div class="btns"><button class="btn quiet" id="out">Save a backup file</button><label class="btn quiet" for="in">Load a backup file</label><input type="file" id="in" accept=".json,application/json"></div><div id="confirm"></div></section></div>`;
  portfolioGrid($('#folio'));
  $$('[data-copy]').forEach(b => { b.onclick = async () => {
    const text = recap(byId(b.dataset.copy));
    try { await navigator.clipboard.writeText(text); toast('Recap copied. Paste it to your mentor with your best photos.'); }
    catch {
      const t = document.createElement('textarea'); t.value = text; t.rows = 8; t.readOnly = true; t.setAttribute('aria-label', 'Your recap');
      b.closest('.btns').after(t); t.select(); toast('Copy the selected text.');
    }
  }; });
  $$('[data-strip]').forEach(async box => {
    for (let i = 0; i < byId(box.dataset.strip).keep; i++) {
      let url; try { url = await Photos.get(`${box.dataset.strip}:${i}`); } catch { return; }
      if (!url) continue;
      const f = document.createElement('figure'), img = new Image(), c = document.createElement('figcaption');
      img.src = url; c.textContent = Store.lesson(box.dataset.strip).captions[i] || ''; img.alt = c.textContent || `Photo ${i + 1}`;
      f.append(img, c); box.append(f);
    }
  });
  $('#out').onclick = async () => {
    let photos = {}; try { photos = await Photos.all(); } catch { toast('Photos could not be read, so this backup has notes only.'); }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'photography-lessons', saved: localDay(), data: Store.data, photos })], { type: 'application/json' }));
    a.download = `photography-lessons-backup-${localDay()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  $('#in').onchange = async e => {
    const file = e.target.files[0]; e.target.value = '';
    if (!file) return;
    let b; try { b = JSON.parse(await file.text()); } catch { /* handled below */ }
    if (b?.app !== 'photography-lessons' || !b.data) return toast('That is not a backup from this site.');
    $('#confirm').innerHTML = `<p>Replace the progress in this browser with the backup from ${esc(b.saved)}?</p><div class="btns"><button class="btn" id="yes">Replace it</button><button class="btn quiet" id="no">Keep what I have</button></div>`;
    $('#no').onclick = () => { $('#confirm').innerHTML = ''; };
    $('#yes').onclick = async () => {
      const photos = Object.fromEntries(Object.entries(b.photos ?? {}).filter(([, v]) => typeof v === 'string' && v.startsWith('data:image/')));
      try { await Photos.replaceAll(photos); }
      catch { return toast('The photos could not be loaded, so nothing was replaced.'); }
      Store.data = Store.clean(b.data); save(); viewNotebook(); toast('Backup loaded.');
    };
  };
  if (part === 'backup') $('#backup').scrollIntoView();
}

function viewGlossary() {
  const terms = LESSONS.flatMap(l => l.terms.map(x => ({ ...x, l }))).sort((a, b) => a.t.localeCompare(b.t));
  main.innerHTML = `<div class="wrap page"><h1>Glossary</h1><div class="find"><label for="q">Find a word</label><input type="search" id="q" autocomplete="off"></div><dl class="terms"></dl></div>`;
  const draw = () => {
    const q = $('#q').value.trim().toLowerCase(), hit = terms.filter(x => (x.t + ' ' + x.d).toLowerCase().includes(q));
    $('.terms').innerHTML = hit.map(x => `<div><dt>${esc(x.t)}</dt><dd>${esc(x.d)} <a href="#/lesson/${x.l.id}/guide">${esc(x.l.title)}</a></dd></div>`).join('') || '<p>No match yet. It may be coming in a later level.</p>';
  };
  $('#q').oninput = draw; draw();
}

function viewMissing() { main.innerHTML = '<div class="wrap page"><h1>That page is not here</h1><a class="btn" href="#/">Back to the path</a></div>'; }

/* ---------- routing ---------- */

let first = true;
async function route() {
  if (location.hash === '#main') return;
  const [view = '', a, b, c] = location.hash.replace(/^#\/?/, '').split('/');
  const nav = view === 'lesson' || !view ? 'path' : view === 'portfolio' ? 'notebook' : view;
  $$('[data-nav]').forEach(x => { if (x.dataset.nav === nav) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  // Moving between parts of a lesson keeps the tabs in view instead of jumping back to the top.
  const head = view === 'lesson' && $('.lesson-head');
  const y = head ? head.offsetTop + head.offsetHeight - (getComputedStyle($('.top')).position === 'sticky' ? $('.top').offsetHeight : 0) : 0;
  const views = { '': viewPath, lesson: () => viewLesson(a, b, c), practice: viewPractice, notebook: () => viewNotebook(a), portfolio: viewPortfolio, gear: viewGear, glossary: viewGlossary };
  await (Object.hasOwn(views, view) ? views[view] : viewMissing)();
  document.title = [$('h1')?.textContent, 'Photography lessons'].filter(Boolean).join(' | ');
  if (view === 'notebook' && a || c) return;
  if (!first) { scrollTo(0, Math.min(y, scrollY || 0)); main.focus({ preventScroll: true }); }
  first = false;
}
Store.load();
if (GEAR_SHEET) $('#privacy').textContent = 'Your progress, notes and photos stay in this browser. Your gear list is sent only if you choose to share it.';
badge();
addEventListener('hashchange', route);
main.addEventListener('click', askBeforeStart);
addEventListener('storage', e => { if (e.key === KEY) { Store.load(); badge(); } }); // another tab saved
route();
