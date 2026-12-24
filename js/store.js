// Everything the learner does is kept in this browser: text in localStorage, photos in IndexedDB.
// The prefix matters: other sites on the same github.io address share this storage.
const KEY = 'photography-lessons:v1';
const PHOTO_DB = 'photography-lessons';
const BOX_DAYS = [1, 3, 7, 16, 35]; // days until a practice question returns

const Store = {
  data: null,
  works: true,

  load() {
    this.data = this.clean({});
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved) this.data = this.clean(saved);
    } catch { this.works = false; }
  },
  clean(d) {
    const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const g = obj(d.gear), own = obj(g.own), share = obj(g.share), ids = v => (Array.isArray(v) ? [...new Set(v.map(String))] : []), items = v => (Array.isArray(v) ? v.filter(x => x && typeof x.id === 'string' && typeof x.name === 'string') : []);
    const text = v => (typeof v === 'string' ? v : ''), p = obj(d.portfolio); // saves from before the portfolio have none
    return {
      lessons: obj(d.lessons), cards: obj(d.cards), habits: obj(d.habits),
      portfolio: { order: Array.isArray(p.order) ? [...new Set(p.order.map(String))] : [], out: obj(p.out), captions: obj(p.captions), title: text(p.title), line: text(p.line) },
      gear: {
        cams: ids(g.cams), lenses: ids(g.lenses), phones: ids(g.phones), main: text(g.main),
        own: { cams: items(own.cams), lenses: items(own.lenses), phones: items(own.phones) }, share: { id: text(share.id), sent: text(share.sent), no: share.no === true },
      },
    };
  },
  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); this.works = true; }
    catch { this.works = false; }
    return this.works;
  },
  lesson(id) {
    const l = (this.data.lessons[id] ??= {});
    l.checks ??= {}; l.ratings ??= {}; l.captions ??= {};
    return l;
  },

  // Practice schedule (Leitner boxes): right answers wait longer each time, wrong ones return tomorrow.
  answer(cardId, right, today = localDay()) {
    const c = this.data.cards[cardId];
    const box = !c ? 0 : right ? Math.min(c.box + 1, BOX_DAYS.length - 1) : 0;
    this.data.cards[cardId] = { box, due: addDays(today, BOX_DAYS[box]) };
  },
  due(today = localDay()) {
    return Object.entries(this.data.cards).filter(([, c]) => c.due <= today).map(([id]) => id);
  },
};

function localDay(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(day, n) {
  const [y, m, d] = day.split('-').map(Number);
  return localDay(new Date(y, m - 1, d + n));
}

const Photos = {
  db: null,
  open() {
    return (this.db ??= new Promise((ok, no) => {
      const r = indexedDB.open(PHOTO_DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('photos');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => { this.db = null; no(r.error); };
    }));
  },
  async run(mode, fn) {
    const db = await this.open();
    return new Promise((ok, no) => {
      const tx = db.transaction('photos', mode);
      const req = fn(tx.objectStore('photos'));
      tx.oncomplete = () => ok(req?.result);
      tx.onerror = tx.onabort = () => no(tx.error);
    });
  },
  get(key) { return this.run('readonly', s => s.get(key)); },
  put(key, url) { return this.run('readwrite', s => s.put(url, key)); },
  del(key) { return this.run('readwrite', s => s.delete(key)); },
  async all() {
    const keys = await this.run('readonly', s => s.getAllKeys());
    const vals = await this.run('readonly', s => s.getAll());
    return Object.fromEntries(keys.map((k, i) => [k, vals[i]]));
  },
  async replaceAll(map) {
    await this.run('readwrite', s => { s.clear(); for (const [k, v] of Object.entries(map)) s.put(v, k); });
  },
  // Shrinks a photo so it is quick to show and small to back up. The original is untouched.
  async shrink(file, max = 1400) {
    const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  },
};
