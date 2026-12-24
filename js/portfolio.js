// The portfolio: one photo per project, collected in the Notebook and shown in an order the learner chooses.
// The picture itself is kept with the other photos, under "portfolio:<lesson>".
const Portfolio = {
  get data() { return Store.data.portfolio; },
  key: id => `portfolio:${id}`,
  has(id) { return this.data.order.includes(id); },
  count() { return LESSONS.filter(l => this.has(l.id)).length; },
  shown() { return this.data.order.filter(id => byId(id) && !this.data.out[id]); },
  left() { return this.data.order.filter(id => byId(id) && this.data.out[id]); },

  async photo(id) {
    if (!this.has(id)) return null;
    const url = await Photos.get(this.key(id));
    if (!url) { this.forget(id); save(); } // for example after loading a backup that had notes only
    return url ?? null;
  },
  async add(id, url) {
    const full = this.count() === LESSONS.length;
    await Photos.put(this.key(id), url);
    if (!this.has(id)) this.data.order.push(id);
    save();
    const n = this.count();
    toast(n < LESSONS.length ? `Added. Your portfolio has ${n} of ${LESSONS.length} photos.`
      : full ? 'Photo swapped.' : `That is all ${n} photos. Your portfolio is complete.`);
  },
  async remove(id) { await Photos.del(this.key(id)); this.forget(id); save(); },
  forget(id) { this.data.order = this.data.order.filter(x => x !== id); delete this.data.out[id]; },
};

const photoName = id => Portfolio.data.captions[id] || `Photo from ${byId(id).title}`;

// Reads a chosen file, shrinks it and hands it on. Used by every "add a photo" control.
async function takePhoto(input, max, keep) {
  const file = input.files[0];
  if (!file) return;
  let url;
  try { url = await Photos.shrink(file, max); }
  catch { input.value = ''; return toast('That file could not be opened. Export it from Lightroom as a JPEG and try again.'); }
  try { await keep(url); }
  catch { toast('This browser could not save the photo. It may be out of space or in private browsing.'); }
  input.value = '';
}
const PORTFOLIO_SIZE = 2000;

/* ---------- in the Notebook: one space per project ---------- */

function portfolioGrid(box) {
  const state = () => {
    const n = Portfolio.count(), all = LESSONS.length;
    $('.state', box).textContent = !n ? 'Add your best photo from each project. After the last one, you have a complete portfolio.'
      : n < all ? `${n} of ${all} photos so far.` : `All ${all} photos are in. Your portfolio is complete.`;
    $('.see', box).hidden = !n;
  };
  box.innerHTML = `<h2>Your portfolio</h2><p class="state" role="status"></p><a class="btn see" href="#/portfolio" hidden>Open my portfolio</a>
<div class="spaces">${LESSONS.map((l, i) => `<div class="slot" data-id="${l.id}"><input type="file" accept="image/*" id="pf-${l.id}"><label class="pic" for="pf-${l.id}"></label><b>${i + 1}. ${esc(l.title)}</b><a class="link" href="#/lesson/${l.id}/review/portfolio">Which photo to choose</a><button type="button" class="link" hidden>Remove<span class="sr"> the photo from ${esc(l.title)}</span></button></div>`).join('')}</div>`;
  $$('.slot', box).forEach(async slot => {
    const id = slot.dataset.id, pic = $('.pic', slot), file = $('input', slot), rm = $('button', slot);
    const show = url => {
      pic.innerHTML = url ? '<img>' : `<span>Add photo<span class="sr"> from ${esc(byId(id).title)}</span></span>`;
      if (url) { const img = $('img', pic); img.src = url; img.alt = `${photoName(id)}. Choose a different photo`; }
      rm.hidden = !url; $('a', slot).hidden = !!url;
      state();
    };
    show(null);
    file.onchange = () => takePhoto(file, PORTFOLIO_SIZE, async url => { await Portfolio.add(id, url); show(url); });
    rm.onclick = async () => { await Portfolio.remove(id); show(null); file.focus(); };
    try { show(await Portfolio.photo(id)); } catch { /* photos unavailable, the rest of the page still works */ }
  });
  state();
}

/* ---------- in each lesson's Review step: pick one of the favorites ---------- */

// The advice on which photo to choose is written in the printed guide, in its box marked "portfolio".
function portfolioPicker(l, box, advice) {
  const text = advice ? $$('p:not(.where)', advice).map(p => p.outerHTML).join('') : '';
  box.innerHTML = `<h2>Add one to your portfolio</h2><div class="pick"><div>${text}
<div class="thumbs"></div><div class="btns"><input type="file" accept="image/*" id="pf-new"><label class="btn quiet" for="pf-new">Choose a photo from this device</label></div></div>
<div class="mine" role="status"></div></div>`;
  const redraw = async () => {
    const top = [];
    let mine = null;
    try {
      for (let i = 0; i < l.keep; i++) { const url = await Photos.get(`${l.id}:${i}`); if (url) top.push({ i, url }); }
      mine = await Portfolio.photo(l.id);
    } catch { return; }
    if (!box.isConnected) return;
    $('.thumbs', box).innerHTML = top.length ? `<p class="hint">Tap one of your favorites to add it.</p><div>${top.map(t => `<button type="button" aria-pressed="${t.url === mine}" aria-label="Use photo ${t.i + 1} in my portfolio" data-n="${t.i}"><img alt=""></button>`).join('')}</div>`
      : `<p class="hint">The photos you add to your Top ${l.keep} show up here, ready to pick.</p>`;
    $$('.thumbs button', box).forEach((b, n) => {
      $('img', b).src = top[n].url;
      b.onclick = async () => {
        try { await Portfolio.add(l.id, top[n].url); await redraw(); $(`.thumbs [data-n="${top[n].i}"]`, box)?.focus(); }
        catch { toast('This browser could not save the photo. It may be out of space or in private browsing.'); }
      };
    });
    const n = Portfolio.count();
    $('.mine', box).innerHTML = `${mine ? '<img>' : '<p class="empty">No photo from this project yet</p>'}<p>${mine ? 'In your portfolio. ' : ''}${n} of ${LESSONS.length} photos so far.</p>${n ? '<a href="#/portfolio">Open my portfolio</a>' : ''}`;
    if (mine) { $('.mine img', box).src = mine; $('.mine img', box).alt = photoName(l.id); }
  };
  const file = $('#pf-new', box);
  file.onchange = () => takePhoto(file, PORTFOLIO_SIZE, async url => { await Portfolio.add(l.id, url); await redraw(); });
  redraw();
  return redraw;
}

/* ---------- the portfolio itself ---------- */

async function viewPortfolio() {
  const here = location.hash, d = Portfolio.data, photos = {};
  try { for (const id of [...d.order]) if (byId(id)) photos[id] = await Portfolio.photo(id); }
  catch { main.innerHTML = '<div class="wrap page"><h1>Portfolio</h1><p>This browser could not open your photos. Check that private browsing is off.</p></div>'; return; }
  if (location.hash !== here) return;
  const n = Portfolio.count(), all = LESSONS.length, next = LESSONS.find(l => !Portfolio.has(l.id));
  if (!n) {
    main.innerHTML = `<div class="wrap page"><h1>Portfolio</h1><p class="lead">Your best photo from each project goes here, one at a time.</p><a class="btn" href="#/notebook">Add your first photo</a></div>`;
    return;
  }
  main.innerHTML = `<div class="wrap page folio"><p class="tools"><a href="#/notebook">Notebook</a></p><h1></h1><p class="lead line"></p>
<div class="tools"><p>${n < all ? `${n} of ${all} photos so far. Next up: <a href="#/lesson/${next.id}/review/portfolio">${esc(next.title)}</a>.` : `All ${all} photos are in. Your portfolio is complete.`}</p>
<div class="two"><div><label for="pf-title">Name or title at the top</label><input type="text" id="pf-title" maxlength="80" placeholder="My portfolio" value="${esc(d.title)}"></div>
<div><label for="pf-line">What you photograph, in one line</label><input type="text" id="pf-line" maxlength="200" placeholder="I photograph ____ for ____ who want ____." value="${esc(d.line)}"></div></div>
<p class="hint">Put your strongest photo first and your second best last. 12 to 15 photos is plenty.</p></div>
<div class="btns acts"><button type="button" class="btn quiet" id="clean" aria-pressed="false">See it without the controls</button><button type="button" class="btn quiet tools" id="page">Save as a web page</button><button type="button" class="btn quiet tools" id="print">Print or save as PDF</button></div>
<div class="shown"></div><section class="tools left" hidden><h2>Left out for now</h2><p>These stay saved, but they are not shown or printed.</p><div class="spaces"></div></section></div>`;
  const root = $('.folio'), shown = $('.shown', root);
  const head = () => { $('h1', root).textContent = d.title || 'My portfolio'; $('.line', root).textContent = d.line; $('.line', root).hidden = !d.line; };
  const setOrder = () => { d.order = [...$$('figure', shown).map(f => f.dataset.id), ...d.order.filter(id => !byId(id) || d.out[id])]; save(); };
  const ends = () => $$('figure', shown).forEach((f, i, a) => { $('.up', f).disabled = !i; $('.down', f).disabled = i === a.length - 1; });
  const draw = () => {
    shown.innerHTML = Portfolio.shown().map(id => `<figure data-id="${id}"><img><figcaption>${esc(d.captions[id])}</figcaption><div class="tools"><label for="cp-${id}">Caption (optional)</label><input type="text" id="cp-${id}" maxlength="200" value="${esc(d.captions[id])}">
<div class="btns"><button type="button" class="link up">Move earlier</button><button type="button" class="link down">Move later</button><button type="button" class="link out">Leave out</button><a class="link" href="#/lesson/${id}/review/portfolio">Swap the photo</a></div><small>From ${esc(byId(id).title)}</small></div></figure>`).join('') || '<p>Every photo is left out right now. Put one back to see it here.</p>';
    $$('figure', shown).forEach(f => {
      const id = f.dataset.id, img = $('img', f);
      img.src = photos[id]; img.alt = photoName(id);
      $('input', f).oninput = e => { d.captions[id] = e.target.value; $('figcaption', f).textContent = e.target.value; img.alt = photoName(id); save(); };
      const move = (btn, other, put) => { btn.onclick = () => {
        put(); setOrder(); ends(); f.scrollIntoView({ block: 'nearest' }); (btn.disabled ? other : btn).focus({ preventScroll: true });
      }; };
      move($('.up', f), $('.down', f), () => f.previousElementSibling.before(f));
      move($('.down', f), $('.up', f), () => f.nextElementSibling.after(f));
      $('.out', f).onclick = () => { d.out[id] = true; save(); draw(); toast('Left out. You can put it back at the bottom of the page.'); };
    });
    ends();
    const left = Portfolio.left();
    $('.left', root).hidden = !left.length;
    $('.left .spaces', root).innerHTML = left.map(id => `<div class="slot"><div class="pic"><img></div><b>${esc(byId(id).title)}</b><button type="button" class="link" data-id="${id}">Put it back</button></div>`).join('');
    left.forEach((id, i) => { const img = $$('.left img', root)[i]; img.src = photos[id]; img.alt = photoName(id); });
    $$('.left button', root).forEach(b => { b.onclick = () => { delete d.out[b.dataset.id]; save(); draw(); }; });
  };
  $('#pf-title').oninput = e => { d.title = e.target.value.trim(); head(); save(); };
  $('#pf-line').oninput = e => { d.line = e.target.value.trim(); head(); save(); };
  $('#clean').onclick = e => {
    const on = root.classList.toggle('clean');
    e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Back to arranging' : 'See it without the controls';
  };
  $('#print').onclick = () => print();
  $('#page').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([portfolioPage(d.title || 'My portfolio', d.line, Portfolio.shown().map(id => ({ url: photos[id], caption: d.captions[id] || '' })))], { type: 'text/html' }));
    a.download = 'my-portfolio.html'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  head(); draw();
}

// A single file with the photos inside it, so it can be opened, emailed or put on any web host.
function portfolioPage(title, line, photos) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>
<style>body{margin:0;background:#fff;color:#222;font:18px/1.5 "Helvetica Neue",Arial,sans-serif}header,figure{max-width:1200px;margin:0 auto;padding:0 20px}header{padding-block:56px 36px}h1{font-size:clamp(32px,5vw,52px);line-height:1.1;margin:0}header p{margin:12px 0 0;max-width:60ch}figure{margin-bottom:56px}img{display:block;max-width:100%;max-height:92vh}figcaption{margin-top:10px;color:#555}@media print{figure{break-inside:avoid}img{max-height:8in}}</style></head>
<body><header><h1>${esc(title)}</h1>${line ? `<p>${esc(line)}</p>` : ''}</header>
${photos.map((p, i) => `<figure><img src="${p.url}" alt="${esc(p.caption || `Photo ${i + 1}`)}">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('\n')}
</body></html>`;
}
