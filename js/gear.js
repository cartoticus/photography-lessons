// The visitor's own gear: choosing it, fitting the lessons to it, and (only if they ask) sharing the list.
const T3_KIT = { cams: ['t3'], lenses: ['efs1855', 'ef75300'], phones: ['s25p'] };
const MOUNT_NAMES = { EF: 'Canon EF and EF-S', 'EF-M': 'Canon EF-M', RF: 'Canon RF and RF-S', F: 'Nikon F', Z: 'Nikon Z', E: 'Sony E', X: 'Fujifilm X', MFT: 'Micro Four Thirds', L: 'L mount', K: 'Pentax K' };
const SENSORS = { full: 'Full frame', apsc: 'APS-C (most Nikon DX, Sony, Fujifilm)', canon: 'APS-C (Canon)', mft: 'Micro Four Thirds', inch: '1-inch (compact)' };

const Gear = {
  get data() { return Store.data.gear; },
  // Everything on offer, by id, with the visitor's own additions.
  cam(id) {
    const own = this.data.own.cams.find(c => c.id === id);
    if (own) return { ...own, brand: '', mount: 'own' };
    for (const [brand, list] of Object.entries(CAMERAS)) {
      const c = list.find(x => x[0] === id);
      if (c) return { id, name: c[1], mount: c[2], sensor: c[3], flash: !!c[4], brand, built: c[5] };
    }
  },
  lens(id) {
    const own = this.data.own.lenses.find(l => l.id === id);
    if (own) return { ...own, mount: 'own' };
    for (const [mount, list] of Object.entries(LENSES)) {
      const l = list.find(x => x[0] === id);
      if (l) return { id, name: l[1], min: l[2], max: l[3], f1: l[4], f2: l[5], small: !!l[6], mount };
    }
  },
  phone(id) {
    const own = this.data.own.phones.find(p => p.id === id);
    if (own) return own;
    for (const list of Object.values(PHONES)) {
      const p = list.find(x => x[0] === id);
      if (p) return { id, name: p[1], year: p[2], zooms: p[3], wide: p[4] };
    }
  },
  cams() { return this.data.cams.map(id => this.cam(id)).filter(Boolean); },
  lenses() { return this.data.lenses.map(id => this.lens(id)).filter(Boolean); },
  phones() { return this.data.phones.map(id => this.phone(id)).filter(Boolean); },
  chosen() { return this.cams().length + this.phones().length > 0; },
  main() { return this.cams().find(c => c.id === this.data.main) ?? this.cams()[0] ?? null; },
  mainPhone() { return this.phones()[0] ?? null; },

  fits(lens, cam) { return lens.mount === 'own' || cam.mount === 'own' || lens.mount === cam.mount || ADAPTS[cam.mount] === lens.mount; },
  // Lenses that work on a camera, each with the crop factor it gives there.
  lensesFor(cam) {
    const list = cam.built ? [{ id: 'built', name: 'the built-in lens', min: cam.built[0], max: cam.built[1], f1: cam.built[2], f2: cam.built[2] }]
      // Small-sensor lenses do not work on full-frame DSLRs from Canon. Mirrorless and Nikon bodies crop the picture instead.
      : this.lenses().filter(l => this.fits(l, cam) && !(l.small && l.mount === 'EF' && cam.mount === 'EF' && cam.sensor === 'full'));
    const smallCrop = cam.mount === 'RF' || cam.mount === 'EF' ? CROP.canon : CROP.apsc;
    return list.map(l => ({ ...l, crop: l.small && cam.sensor === 'full' ? smallCrop : CROP[cam.sensor] }));
  },
};

/* ---------- which lens or phone camera suits a shot ---------- */

const mm = n => (n < 20 ? Math.round(n) : n < 100 ? Math.round(n) : Math.round(n / 5) * 5);
const span = (a, b) => (mm(a) === mm(b) ? `${mm(a)}mm` : `${mm(a)}–${mm(b)}mm`);
const fstop = l => `f/${l.f1}`;

const isKit = l => T3_KIT.lenses.includes(l.id);

// from and to are in millimeters on the lessons' Canon T3.
function pickLens(cam, from, to, soft) {
  const best = Gear.lensesFor(cam).map(l => {
    const a = from * CROP.canon / l.crop, b = to * CROP.canon / l.crop, lo = Math.max(a, l.min), hi = Math.min(b, l.max);
    // A little outside the range still gives the same photo after a step closer or back.
    const covers = lo <= hi * 1.2, step = lo <= hi ? '' : l.max < a ? ', a step closer' : ', a step back';
    const miss = covers ? 1 : l.max < a ? l.max / a : l.min / b;
    return { l, lo: Math.min(lo, l.max), hi: Math.max(hi, l.min), covers, step, miss, share: covers ? (Math.max(hi - lo, 0) + 1) / (b - a + 1) : 0 };
  }).sort((x, y) => y.covers - x.covers || (x.covers
    // For a soft background the brightest lens wins. Otherwise stay with a zoom, starting with the ones the lessons use.
    ? (soft && Math.min(x.l.f2, y.l.f2) < 3 ? x.l.f2 - y.l.f2 : 0) || isKit(y.l) - isKit(x.l) || y.share - x.share || (y.l.max > y.l.min) - (x.l.max > x.l.min) || x.l.f2 - y.l.f2
    : Math.abs(Math.log(x.miss)) - Math.abs(Math.log(y.miss))));
  return best[0];
}
function pickZoom(phone, from, to) {
  const want = Math.sqrt(from * to) * CROP.canon;
  const list = phone.zooms.map(z => ({ z, gap: want / (z * phone.wide) }));
  return list.sort((x, y) => Math.abs(Math.log(x.gap)) - Math.abs(Math.log(y.gap)))[0];
}
const zoomName = z => `${z}×`;

function lensAdvice(cam, from, to, soft) {
  const p = pickLens(cam, from, to, soft);
  if (!p) return '';
  const { l } = p, name = l.name.replace(/^the/, 'The');
  if (p.covers) {
    if (isKit(l) && cam.sensor === 'canon') return ''; // the text already says it
    return `${name}${l.min === l.max ? '' : ` at ${span(p.lo, p.hi)}`}${soft && l.f2 < 3 ? `, opened to ${fstop(l)} for a softer background` : ''}${p.step}.`;
  }
  const phone = Gear.mainPhone(), alt = phone && pickZoom(phone, from, to);
  const better = alt && Math.abs(Math.log(alt.gap)) < Math.abs(Math.log(p.miss)) - 0.15 ? ` Or use your phone at ${zoomName(alt.z)}.` : '';
  return p.miss < 1
    ? `${name}${l.min === l.max ? '' : ` at ${mm(l.max)}mm, its longest`}. It does not reach as far as this shot asks, so move closer if that is safe, or crop later.${better}`
    : `${name}${l.min === l.max ? '' : ` at ${mm(l.min)}mm, its widest`}. It shows less than this shot asks, so step back.${better}`;
}
function phoneAdvice(phone, from, to) {
  const { z, gap } = pickZoom(phone, from, to);
  return `Your phone at ${zoomName(z)}${gap > 1.45 ? '. That is less zoom than this shot asks, so move closer if that is safe' : gap > 1.2 ? ', a step or two closer' : gap < 0.8 ? ', a few steps farther back' : ''}.`;
}

const MANUAL = 'Use Pro mode if your camera app has it, or an app with manual controls.';
const PHONE_NEEDS = {
  blur: 'Try Portrait mode for the soft background.',
  fast: 'Shoot in bright light and hold the button for a burst. Phones pick a fast shutter when there is plenty of light.',
  slow: `Rest the phone on something. ${MANUAL}`,
  long: `Rest the phone on something. ${MANUAL} Night mode is the easy second choice.`,
  stars: 'Rest the phone on something, use Night or Astro mode, and set the self-timer.',
  pan: `${MANUAL} Set the shutter to 1/60, then 1/30.`,
  manual: `${MANUAL} In the normal mode, the phone chooses these settings for you.`,
  macro: 'Move in slowly until the picture turns sharp. Many phones switch to macro mode by themselves.',
  focus: 'Tap something very close to blur what is behind it, and hold to lock the focus.',
  zoom: 'You cannot turn a zoom ring on a phone, so move the phone smoothly toward the subject instead.',
  flash: 'Use the small light on the back of the phone. It is weaker than a camera flash, so stay close.',
  dim: 'Tap and hold on your subject to lock the focus before you turn the light off.',
  raw: '',
};

function shotAdvice(lessonId, i) {
  const [range, need] = (SHOTS[lessonId]?.[i] ?? '').split(' '), cam = Gear.main(), phone = Gear.mainPhone();
  const [from, to = from] = range ? range.split('-').map(Number) : [];
  if (cam) {
    const out = range ? [lensAdvice(cam, from, to, need === 'blur')] : [];
    if (need === 'flash' && !cam.flash) out.push(`The ${cam.name} has no built-in flash. Use an add-on flash, or a phone light held next to the lens.`);
    if (need === 'zoom') { const l = Gear.lensesFor(cam); if (l.length && l.every(x => x.min === x.max)) out.push('Your lens does not zoom, so move the camera smoothly toward the subject instead.'); }
    if (need === 'stars') { const l = pickLens(cam, from, to)?.l; if (l && l.f1 < 3) out.push(`Open it to ${fstop(l)} to catch more starlight.`); }
    return out.filter(Boolean).join(' ');
  }
  return phone ? [range ? phoneAdvice(phone, from, to) : '', PHONE_NEEDS[need] ?? ''].filter(Boolean).join(' ') : '';
}

/* ---------- names and labels in the lesson text ---------- */

// Most brands other than Canon and Pentax print A and S on the dial, and AF-C and AF-S for focus.
function labels(cam) {
  if (!cam || !cam.brand) return null;
  if (cam.brand === 'Canon') return { av: 'Av', tv: 'Tv', servo: 'AI Servo', one: 'One Shot', newer: cam.mount === 'RF' };
  if (cam.brand === 'Pentax and Ricoh') return { av: 'Av', tv: 'Tv', servo: 'AF.C', one: 'AF.S' };
  if (cam.brand === 'OM System and Olympus') return { av: 'A', tv: 'S', servo: 'C-AF', one: 'S-AF' };
  return { av: 'A', tv: 'S', servo: 'AF-C', one: 'AF-S' };
}
// Rewrites one piece of lesson text for the chosen gear.
function say(text) {
  const cam = Gear.main(), phone = Gear.mainPhone(), n = labels(cam);
  let t = text;
  if (n && n.av === 'A') t = t.replace(/\bAv\b(?!\s*\+)/g, 'A').replace(/\bTv\b/g, 'S').replace(/ \("(time|aperture) value"\)/g, '').replace(/\bA A\b/g, 'An A');
  if (n && cam.brand !== 'Canon') t = t.replace(/\bA Canon focus mode\b/g, 'A focus mode').replace(/\bAI Servo\b/g, n.servo).replace(/\bOne Shot\b/g, n.one);
  if (Gear.chosen() && cam?.id !== 't3') {
    t = t.replace(/\bYour Canon has\b/g, 'The Canon T3 in these lessons has').replace(/\bthe Canon's\b/g, "the camera's").replace(/\bPhone vs\. Canon\b/g, 'Phone vs. camera');
  }
  if (phone ? !/Samsung/.test(phone.name) : cam) {
    t = t.replace(/In the Galaxy's camera settings/g, "In your phone's camera settings").replace(/or try Samsung's free/g, 'or on a Samsung try the free')
      .replace(/\b[Tt]he Galaxy S25\+/g, 'your phone').replace(/\b(the|your) Galaxy\b/g, 'your phone').replace(/\bYour Galaxy\b/g, 'Your phone').replace(/\bGalaxy for editing\b/g, 'phone for editing');
  } else if (phone && phone.id !== 's25p') t = t.replace(/\bGalaxy S25\+/g, phone.name.replace('Samsung ', '').split(' / ')[0]);
  return t;
}
function sayAll(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) { const t = say(n.data); if (t !== n.data) n.data = t; }
}

/* ---------- inside a lesson ---------- */

function fitLesson(l, tab) {
  const body = $('#body'), cam = Gear.main(), phone = Gear.mainPhone();
  if (tab === 'gear') body.before(gearPanel());
  if (!Gear.chosen()) return;
  if (tab === 'gear') fitKit(body, cam, phone);
  sayAll(body);
  if (tab !== 'shoot') return;
  let any = false;
  $$('.shot', body).forEach((shot, i) => {
    const text = shotAdvice(l.id, i);
    if (!text) return;
    any = true;
    const p = document.createElement('p');
    p.className = 'mine-gear';
    p.innerHTML = '<b>With your gear:</b> ';
    p.append(text);
    $('.body', shot).append(p);
  });
  if (any) body.insertAdjacentHTML('afterbegin', '<p class="gear-note">Zoom numbers in the shot list are for the Canon T3. Where your gear differs, the "With your gear" line has the version to use. <a href="#/gear">Change my gear</a></p>');
}

// The first lines of the printed kit list name the lessons' own camera, lenses and phone.
function fitKit(body, cam, phone) {
  $$('.check li b', body).forEach(b => {
    const t = b.textContent, row = b.closest('span') ?? b.parentElement;
    if (/^Canon Rebel T3/.test(t)) { if (cam?.id !== 't3') b.textContent = (cam ?? phone).name; }
    else if (/^Samsung Galaxy/.test(t)) {
      if (phone) b.textContent = phone.name; else b.textContent = 'Any phone, if you have one';
    } else if (/^(EF-S 18|EF 75)/.test(t)) {
      const long = /^EF 75/.test(t);
      if (cam) {
        const p = pickLens(cam, long ? 100 : 18, long ? 300 : 55);
        if (p && !isKit(p.l)) b.textContent = p.covers || !long ? p.l.name.replace(/^the/, 'The') : `No long lens yet (use the ${p.l.name.replace(/^the /, '')} and move closer)`;
      } else {
        const z = phone.zooms.filter(x => (long ? x * phone.wide > 60 : x * phone.wide < 90));
        b.textContent = z.length ? `Phone zoom ${z.map(zoomName).join(', ')}` : 'No long zoom on this phone, so move closer';
      }
      if (row && b.textContent !== t) for (const n of row.childNodes) if (n.nodeType === 3) n.data = n.data.replace(/ at \d+–\d+mm/, '').replace(/^(\s*)lens\b/, '$1');
    }
  });
  if (cam?.id !== 't3') $$('h3', body).forEach(h => { if (/T3/.test(h.textContent)) h.textContent = `${h.textContent.trim()} (the lessons' example)`; });
}

function gearPanel() {
  const box = document.createElement('section'), cam = Gear.main(), phone = Gear.mainPhone(), n = labels(cam);
  box.className = 'my-gear';
  if (!Gear.chosen()) {
    box.innerHTML = '<p><b>Using other gear?</b> This lesson is written for a Canon Rebel T3 with an 18-55mm and a 75-300mm lens, and a Galaxy S25+. Choose what you own and the lesson adjusts to it.</p><a class="btn quiet" href="#/gear">Choose my gear</a>';
    return box;
  }
  const notes = [];
  if (!cam) notes.push('You are shooting with a phone, so the camera settings on this page are for reading along. The Shoot step tells you what to do on the phone instead.');
  else if (cam.id !== 't3') {
    notes.push(`The buttons and menus on this page are the Canon T3's. The settings themselves mean the same on your ${cam.name}, but the buttons may be somewhere else.`);
    if (n?.av === 'A') notes.push(`On your camera, Canon's Av is called ${n.av} and Tv is called ${n.tv}. AI Servo is ${n.servo} and One Shot is ${n.one}. This lesson already uses your names.`);
    if (cam.brand === 'Fujifilm') notes.push('If your Fujifilm has no A and S on its dials, turn the shutter dial to A for aperture mode, or set the aperture to A for shutter mode.');
    if (n?.newer) notes.push("Your camera's menus may say Servo AF instead of AI Servo, and One-Shot AF instead of One Shot.");
  }
  if (cam && !Gear.lensesFor(cam).length) notes.push('You have not chosen a lens for this camera yet.');
  box.innerHTML = `<h3>Your gear</h3><p>${[cam?.name, ...(cam ? Gear.lensesFor(cam).filter(l => l.id !== 'built').map(l => l.name) : []), phone?.name].filter(Boolean).map(esc).join(', ')}</p>${notes.map(x => `<p>${esc(x)}</p>`).join('')}<a href="#/gear">Change my gear</a>`;
  return box;
}

/* ---------- the gear page ---------- */

const NEEDS = [['Wide views', 18, 18, 'landscapes, rooms, big skies'], ['Everyday views', 35, 35, 'people in a place, street, stories'], ['Portraits and close-ups', 55, 55, 'faces, food, details'], ['Far away', 200, 300, 'wildlife, sports, squeezed backgrounds']];

function viewGear() {
  const d = Gear.data;
  main.innerHTML = `<div class="wrap page gear"><h1>Your gear</h1><p class="lead">Choose what you own, and the lessons adjust to it. You need only one camera or one phone.</p>
<div class="btns"><button type="button" class="btn quiet" id="kit">I have the gear from the lessons</button></div><p class="hint">That is a Canon Rebel T3, the 18-55mm and 75-300mm lenses, and a Galaxy S25+.</p>
<section id="sum" aria-live="polite"></section><section id="share"></section>
<section id="cams"><h2>Cameras</h2></section><section id="lenses"><h2>Lenses</h2></section><section id="phones"><h2>Phones</h2><p>Flagship phones released from 2024 to 2026.</p></section></div>`;
  const root = $('.gear');
  const has = (kind, id) => d[kind].includes(id);
  const set = (kind, id, on) => {
    d[kind] = on ? [...new Set([...d[kind], id])] : d[kind].filter(x => x !== id);
    if (!on) d.own[kind] = d.own[kind].filter(x => x.id !== id);
    if (d.main && !d.cams.includes(d.main)) d.main = '';
    save(); summary(); share();
  };
  const opt = (kind, id, name) => `<label><input type="checkbox" data-kind="${kind}" value="${esc(id)}"${has(kind, id) ? ' checked' : ''}><span>${esc(name)}</span></label>`;
  const group = (kind, name, list) => {
    const n = list.filter(x => has(kind, x.id)).length;
    return `<details data-group="${esc(name)}"${n ? ' open' : ''}><summary>${esc(name)}<span class="n">${n ? ` ${n} chosen` : ''}</span></summary><div class="opts2">${list.map(x => opt(kind, x.id, x.name)).join('')}</div></details>`;
  };
  // Draws one list with its find box and its form for anything that is missing.
  const section = (kind, groups, form) => {
    const el = $(`#${kind}`);
    $('.lists', el)?.remove();
    const box = document.createElement('div');
    box.className = 'lists';
    const own = d.own[kind];
    box.innerHTML = `${groups.length ? `<div class="find"><label for="find-${kind}">Find yours</label><input type="search" id="find-${kind}" autocomplete="off"></div>` : ''}<div class="groups">${own.length ? group(kind, 'Added by you', own) : ''}${groups.map(([n, l]) => group(kind, n, l)).join('')}</div><p class="none" hidden>No match. You can add it below.</p>${form}`;
    el.append(box);
    const find = $('input[type=search]', box), opened = $$('details', $('.groups', box)).map(x => x.open);
    if (find) find.oninput = () => {
      const words = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let any = false;
      $$('.groups details', box).forEach((g, i) => {
        let hit = false;
        $$('label', g).forEach(x => { const ok = words.every(w => x.textContent.toLowerCase().includes(w)); x.hidden = !ok; hit ||= ok; });
        g.hidden = !hit; g.open = words.length ? hit : opened[i]; any ||= hit;
      });
      $('.none', box).hidden = any;
    };
    $('.groups', box).onchange = e => {
      const t = e.target;
      if (t.type !== 'checkbox') return;
      const custom = d.own[kind].some(x => x.id === t.value);
      set(kind, t.value, t.checked);
      const g = t.closest('details'), n = $$('input:checked', g).length;
      $('.n', g).textContent = n ? ` ${n} chosen` : '';
      if (custom && !t.checked) draw(kind);
      if (kind === 'cams') draw('lenses');
    };
    const f = $('form', box);
    if (f) f.onsubmit = e => {
      e.preventDefault();
      const item = FORMS[kind](Object.fromEntries(new FormData(f)));
      if (typeof item === 'string') { $('.bad', f).textContent = item; return; }
      item.id = `own-${Date.now().toString(36)}`;
      d.own[kind].push(item);
      set(kind, item.id, true); draw(kind);
      if (kind === 'cams') draw('lenses');
      toast(`${item.name} added.`);
    };
  };
  const list = rows => rows.map(x => ({ id: x[0], name: x[1] }));
  const more = (title, fields) => `<details class="add"><summary>${title}</summary><form>${fields}<p class="bad" role="alert"></p><button class="btn quiet">Add it</button></form></details>`;
  const field = (kind, name, label, attrs = '') => `<div><label for="${kind}-${name}">${label}</label><input id="${kind}-${name}" name="${name}" ${attrs}></div>`;
  const FORMS = {
    cams: v => (v.name.trim() ? { name: v.name.trim(), sensor: v.sensor, flash: v.flash === 'yes' } : 'Type the name of your camera.'),
    lenses: v => {
      const min = +v.min, max = +(v.max || v.min), f = +v.f;
      if (!(min >= 4 && max <= 2000 && max >= min)) return 'Enter the numbers printed on the lens, for example 18 and 55. The second one must not be smaller.';
      if (!(f >= 0.7 && f <= 32)) return 'Enter the lowest f-number, for example 3.5.';
      return { name: v.name.trim() || `${min === max ? min : `${min}-${max}`}mm f/${f}`, min, max, f1: f, f2: f };
    },
    phones: v => (v.name.trim() ? { name: v.name.trim(), zooms: v.zoom === '1' ? [1] : [0.5, 1, 2, ...(+v.zoom > 2 ? [+v.zoom] : [])], wide: 24 } : 'Type the name of your phone.'),
  };
  const draw = kind => {
    if (kind === 'cams') section('cams', Object.entries(CAMERAS).map(([b, l]) => [b, list(l)]), more('My camera is not listed', `${field('cams', 'name', 'Camera name', 'type="text" maxlength="60"')}<div><label for="cams-sensor">Sensor size</label><select id="cams-sensor" name="sensor">${Object.entries(SENSORS).map(([k, n]) => `<option value="${k}"${k === 'apsc' ? ' selected' : ''}>${n}</option>`).join('')}</select></div><div><label for="cams-flash">Built-in flash</label><select id="cams-flash" name="flash"><option value="yes">Yes</option><option value="no">No</option></select></div><p class="hint">Not sure about the sensor? Leave APS-C. It is the most common size in starter cameras.</p>`));
    if (kind === 'phones') section('phones', Object.entries(PHONES).map(([b, l]) => [b, l.map(p => ({ id: p[0], name: `${p[1]}${p[1].includes('(20') ? '' : ` (${p[2]})`}` }))]), more('My phone is not listed', `${field('phones', 'name', 'Phone name', 'type="text" maxlength="60"')}<div><label for="phones-zoom">Highest zoom button in the camera app</label><select id="phones-zoom" name="zoom"><option value="1">1× only</option><option value="2" selected>2×</option><option value="3">3×</option><option value="4">4×</option><option value="5">5×</option><option value="10">10×</option></select></div>`));
    if (kind === 'lenses') {
      const cams = Gear.cams().filter(c => !c.built), mounts = [...new Set(cams.flatMap(c => (c.mount === 'own' ? Object.keys(LENSES) : [c.mount, ADAPTS[c.mount]])))].filter(Boolean);
      const el = $('#lenses');
      if (!cams.length) {
        $('.lists', el)?.remove();
        el.insertAdjacentHTML('beforeend', `<div class="lists"><p>${Gear.cams().length ? 'Your camera has its lens built in, so there is nothing to choose here.' : 'Choose a camera first, and the lenses that fit it show up here. With only a phone, skip this part.'}</p></div>`);
        return;
      }
      const direct = new Set(cams.map(c => c.mount));
      section('lenses', mounts.map(m => [`${MOUNT_NAMES[m]}${direct.has(m) || direct.has('own') ? '' : ' (with an adapter)'}`, list(LENSES[m])]), more('My lens is not listed', `${field('lenses', 'min', 'Shortest mm', 'type="number" inputmode="decimal" step="any"')}${field('lenses', 'max', 'Longest mm (leave empty if it does not zoom)', 'type="number" inputmode="decimal" step="any"')}${field('lenses', 'f', 'Lowest f-number', 'type="number" inputmode="decimal" step="any"')}${field('lenses', 'name', 'Name (optional)', 'type="text" maxlength="60"')}`));
      if (mounts.length <= 2) $$('.groups details', el).forEach(x => { x.open = true; });
    }
  };
  const summary = () => {
    const cams = Gear.cams(), main1 = Gear.main(), phone = Gear.mainPhone(), el = $('#sum', root);
    if (!Gear.chosen()) { el.innerHTML = ''; return; }
    const usable = main1 && Gear.lensesFor(main1).length;
    el.innerHTML = `<h2>What you will use</h2>${cams.length > 1 ? `<div class="pickmain"><label for="maincam">Main camera for the lessons</label><select id="maincam">${cams.map(c => `<option value="${esc(c.id)}"${c.id === main1.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>` : ''}
${main1 && !usable ? `<p>Add a lens for your ${esc(main1.name)} to see which one suits each kind of photo.</p>` : `<dl class="uses">${NEEDS.map(([n, a, b, eg]) => {
      const p = main1 && pickLens(main1, a, b);
      const text = main1 ? (p.covers ? `${p.l.id === 'built' ? 'Built-in lens' : p.l.name}${p.l.min === p.l.max ? '' : ` at ${span(p.lo, p.hi)}`}` : lensAdvice(main1, a, b)) : phoneAdvice(phone, a, b);
      return `<div><dt>${n}<small>${eg}</small></dt><dd>${esc(text)}</dd></div>`;
    }).join('')}</dl>`}<div class="btns"><a class="btn" href="#/">Go to the lessons</a></div>`;
    const m = $('#maincam', el);
    if (m) m.onchange = () => { d.main = m.value; save(); summary(); $('#maincam').focus(); };
  };
  const share = () => gearShare($('#share', root));
  $('#kit').onclick = () => {
    for (const k of Object.keys(T3_KIT)) d[k] = [...new Set([...d[k], ...T3_KIT[k]])];
    save(); viewGear(); toast('Added. The lessons match this gear exactly.');
  };
  ['cams', 'lenses', 'phones'].forEach(draw);
  summary(); share();
}

/* ---------- sharing the list, only when asked ---------- */

const gearList = () => ({ camera: Gear.main()?.name ?? '', others: Gear.cams().filter(c => c.id !== Gear.main()?.id).map(c => c.name), lenses: Gear.lenses().map(l => l.name), phones: Gear.phones().map(p => p.name) });

async function sendGear(body) {
  // Plain text keeps this a simple request, which is what Google's scripts accept from another site.
  const r = await fetch(GEAR_SHEET, { method: 'POST', body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
  if (!(await r.json()).ok) throw new Error('refused');
}
const gearItems = list => [['Main camera', list.camera], ['Other cameras', list.others], ['Lenses', list.lenses], ['Phones', list.phones]]
  .filter(([, v]) => v.length).map(([n, v]) => `<li>${n}: ${esc([v].flat().join(', '))}</li>`).join('');
async function shareGear() {
  const list = gearList(), id = Gear.data.share.id || crypto.randomUUID();
  await sendGear({ id, ...list });
  Gear.data.share = { id, sent: JSON.stringify(list), no: false };
  save();
}
const NOT_SENT = 'That did not go through. Check your connection and try again.';

function gearShare(el) {
  if (!GEAR_SHEET) return;
  const d = Gear.data, list = gearList(), now = JSON.stringify(list), s = d.share;
  if (!Gear.chosen() && !s.id) { el.innerHTML = ''; return; }
  el.innerHTML = `<h2>Share your gear list with the course author</h2><p>This is optional. It shows which gear people learn with, so new lessons can be written for it. Sending it adds one row to the author's Google Sheet, with today's date and exactly this:</p>
<ul>${gearItems(list)}</ul>
<p>Your name, notes, photos and progress are not sent. The row has a random code, so that you can change or remove it from this browser later.</p>
<div class="btns">${s.id && s.sent === now ? '<b>Shared. Thank you!</b>' : `<button type="button" class="btn" id="send">${s.id ? 'Send my changes' : 'Share my gear list'}</button>`}${s.id ? '<button type="button" class="link" id="unsend">Remove my row</button>' : ''}</div><p class="bad" role="alert"></p>`;
  const run = async (btn, job) => {
    btn.disabled = true;
    try { await job(); gearShare(el); }
    catch { btn.disabled = false; $('.bad', el).textContent = NOT_SENT; }
  };
  const send = $('#send', el), un = $('#unsend', el);
  if (send) send.onclick = () => run(send, async () => { await shareGear(); toast('Sent. Thank you!'); });
  if (un) un.onclick = () => run(un, async () => { await sendGear({ id: s.id, remove: true }); d.share = { id: '', sent: '', no: true }; save(); toast('Your row was removed.'); });
}

/* ---------- the invitation to share ---------- */

const invited = new Set(); // places that have already asked during this visit

// Asks on the main page and when a project is started. It stops for good once someone shares or says no.
// Resolves to true if the visitor should carry on to where they were going.
function inviteToShare(place) {
  const s = Gear.data.share, ready = Gear.chosen(), key = `${place} ${ready}`;
  if (!GEAR_SHEET || s.id || s.no || invited.has(key) || $('dialog[open]')) return Promise.resolve(true);
  invited.add(key);
  const box = document.createElement('dialog');
  box.className = 'invite';
  box.setAttribute('aria-labelledby', 'invite-title');
  box.innerHTML = `<button type="button" class="close" aria-label="Close">×</button><h2 id="invite-title" tabindex="-1" autofocus>Help improve these projects</h2>
${ready ? `<p>Share your gear list with the course author, so new projects can be made for the gear people really own. This is what gets sent, with today's date and a random code:</p><ul>${gearItems(gearList())}</ul>`
    : '<p>Tell the course author which camera, lenses or phone you use, so new projects can be made for the gear people really own. Choose your gear first. The lessons will adjust to it too.</p>'}
<p class="hint">Your name, notes and photos are never sent.${ready ? ' You can remove your list later on the Gear page.' : ' Nothing is sent until you press Share.'}</p><p class="bad" role="alert"></p>
<div class="btns"><button type="button" class="btn yes">${ready ? 'Share my gear list' : 'Choose my gear'}</button><button type="button" class="btn quiet no">No thanks</button></div>`;
  document.body.append(box);
  return new Promise(done => {
    let go = true;
    const leave = () => { box.close(); };
    box.onclose = () => { box.remove(); removeEventListener('hashchange', leave); done(go); };
    addEventListener('hashchange', leave); // the browser's Back button closes it too
    $('.close', box).onclick = leave;
    $('.no', box).onclick = () => { s.no = true; save(); leave(); };
    $('.yes', box).onclick = async e => {
      if (!ready) { go = false; leave(); location.hash = '#/gear'; return; }
      e.target.disabled = true;
      try { await shareGear(); leave(); toast('Sent. Thank you!'); }
      catch { e.target.disabled = false; $('.bad', box).textContent = NOT_SENT; }
    };
    box.showModal();
  });
}
// Opens a project that has not been started yet, after asking.
function askBeforeStart(e) {
  const a = e.target.closest?.('a[href^="#/lesson/"]');
  if (!a || a.closest('.pager, .tabs, #steps') || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  const l = byId(a.hash.split('/')[2]);
  if (!l || Store.lesson(l.id).opened) return;
  e.preventDefault();
  inviteToShare('start').then(go => { if (go) location.hash = a.hash; });
}
