// Concept-only shared data: menu + a tiny order store in localStorage, synced across tabs.

// ---- Restaurants ("venues"). The sample café is always there; a restaurant's own menu is added from the presenter.
// One restaurant is in use at a time on this device; each has its own menu and its own orders, so they never mix.
const VENUES = {
  key: 'kw-venues', curKey: 'kw-venue',
  list() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch { return []; } },
  cur() { let id = ''; try { id = localStorage.getItem(this.curKey) || ''; } catch {} return this.list().find(v => v.id === id) || { id: '', name: 'Kahawa & Waffle', sample: true }; },
  use(id) { try { localStorage.setItem(this.curKey, id || ''); } catch {} },
  // cats: [{c, drink, items:[{n, d, p, min, photo, kcal}]}]. Returns the new id, or null when the device is full.
  add(name, cats) {
    const id = 'v' + Date.now().toString(36); let n = 0;
    const txt = (v, max) => String(v || '').replace(/[<>]/g, '').trim().slice(0, max);
    const menu = cats.map(s => ({ c: txt(s.c, 40) || 'Menu', drink: !!s.drink, items: s.items.map(i => ({ id: id + '-' + (++n), n: txt(i.n, 60), d: txt(i.d, 120),
      p: Math.round(+i.p), min: Math.round(+i.min) || 10, img: null, photo: i.photo || null, kcal: i.kcal ?? null })).filter(i => i.n && i.p > 0) })).filter(s => s.items.length);
    if (!menu.length) return null;
    try { localStorage.setItem('kw-menu-v1:' + id, JSON.stringify({ cats: menu, old: [] })); localStorage.setItem(this.key, JSON.stringify([...this.list(), { id, name: txt(name, 60) || 'Restaurant' }])); } catch { return null; }
    this.use(id); return id;
  },
  remove(id) { try { localStorage.setItem(this.key, JSON.stringify(this.list().filter(v => v.id !== id))); Object.keys(localStorage).filter(k => k.endsWith(':' + id) || k.includes(':' + id + ':')).forEach(k => localStorage.removeItem(k)); } catch {} if (VENUE.id === id) this.use(''); }
};
const VENUE = VENUES.cur(), VSFX = VENUE.id ? ':' + VENUE.id : '';
// Every open screen follows the presenter when the restaurant in use changes.
addEventListener('storage', e => { if (e.key === VENUES.curKey) location.reload(); });
// A restaurant photo that fails to load (moved, blocked) becomes the neutral plate, never a broken picture.
addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = '1'; t.src = 'img/plate.svg'; } }, true);
const MENU = [
  { c: 'Waffles', items: [
    { id: 'w1', n: 'Classic waffle', d: 'Butter and maple syrup', p: 9000, img: 'waffle', min: 8, kcal: 420, pop: 1 },
    { id: 'w2', n: 'Strawberry chocolate waffle', d: 'Fresh strawberries, dark chocolate', p: 13000, img: 'waffle-chocolate', min: 9, kcal: 560, pop: 1 },
    { id: 'w3', n: 'Breakfast waffle plate', d: 'Berries, cream, side of eggs', p: 16000, img: 'waffle-fruit', min: 12, kcal: 690 },
    { id: 'w4', n: 'Chicken & waffle', d: 'Crispy chicken, chilli honey', p: 18000, img: 'chicken-waffle', min: 14, kcal: 840, pop: 1 }] },
  { c: 'Crepes & pancakes', items: [
    { id: 'p1', n: 'Chocolate crepe', d: 'Nutella, banana, whipped cream', p: 11000, img: 'crepe', min: 7, kcal: 510 },
    { id: 'p2', n: 'Blueberry pancakes', d: 'Three pancakes, banana, syrup', p: 12000, img: 'pancakes', min: 9, kcal: 600 }] },
  { c: 'Coffee & tea', items: [
    { id: 'c1', n: 'Cappuccino', d: 'Tanzanian arabica, steamed milk', p: 5000, img: 'coffee', min: 3, kcal: 120, pop: 1 },
    { id: 'c2', n: 'Espresso', d: 'Double shot, Kilimanjaro beans', p: 4000, img: 'espresso', min: 2, kcal: 5 },
    { id: 'c3', n: 'Iced latte', d: 'Cold milk, espresso, ice', p: 6500, img: 'iced-latte', min: 3, kcal: 150 },
    { id: 'c4', n: 'Chai & biscuits', d: 'Spiced tea, two home-made biscuits', p: 4500, img: 'chai', min: 4, kcal: 260 }] },
  { c: 'Cold drinks', items: [
    { id: 'd1', n: 'Fresh orange juice', d: 'Pressed to order', p: 5000, img: 'juice', min: 3, kcal: 110 },
    { id: 'd2', n: 'Oreo milkshake', d: 'Vanilla ice cream, Oreo, chocolate', p: 8000, img: 'milkshake', min: 4, kcal: 540 },
    { id: 'd3', n: 'Water', d: '500 ml, still', p: 1500, img: 'water', min: 1, kcal: 0 }] },
  { c: 'Desserts', items: [
    { id: 's1', n: 'Chocolate cake', d: 'A generous slice', p: 7000, img: 'cake', min: 2, kcal: 450 },
    { id: 's2', n: 'Fruit bowl', d: 'Mango, pineapple, berries', p: 6000, img: 'fruit', min: 4, kcal: 180 },
    { id: 's3', n: 'Ice cream sundae', d: 'Chocolate, cookies, cream', p: 8500, img: 'icecream', min: 4, kcal: 520 }] }
];
MENU[2].drink = MENU[3].drink = true;   // drinks get the drink sizes and the waffle meal deal

// The manager can change the menu. The changed menu is kept on this device and shared by every screen and tab.
// Dishes taken off the menu stay known (in `old`) so past orders still show their name and picture.
const MENU_KEY = 'kw-menu-v1' + VSFX, MENU_SAMPLE = JSON.stringify(MENU), ALL = {};
const MENUDB = {
  old: [],
  load() {
    let m = null; try { m = JSON.parse(localStorage.getItem(MENU_KEY)); } catch {}
    const cats = m && Array.isArray(m.cats) ? m.cats : JSON.parse(MENU_SAMPLE);
    this.old = (m && m.old) || [];
    MENU.splice(0, MENU.length, ...cats);
    Object.keys(ALL).forEach(k => delete ALL[k]);
    this.old.forEach(i => { ALL[i.id] = i; });
    MENU.forEach(s => s.items.forEach(i => { ALL[i.id] = i; }));
  },
  // Returns false when the device has no room left (too many photos).
  save() { try { localStorage.setItem(MENU_KEY, JSON.stringify({ cats: MENU, old: this.old })); return true; } catch { this.load(); return false; } },
  catOf(id) { return MENU.findIndex(s => s.items.some(i => i.id === id)); },
  // Add a dish (no id) or change one. `d`: {n, d, p, min, pop, photo}, `ci`: category number.
  put(id, d, ci) {
    const txt = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);   // names are shown as written, so no markup
    const clean = { n: txt(d.n, 40), d: txt(d.d, 80), p: Math.round(+d.p), min: Math.round(+d.min), pop: d.pop ? 1 : 0 };
    if (!clean.n || !(clean.p > 0) || !(clean.min >= 1) || !MENU[ci]) return null;
    let it = id ? ALL[id] : null;
    if (it && !it.removed) { const from = this.catOf(id); if (from !== ci && from > -1) { MENU[from].items.splice(MENU[from].items.indexOf(it), 1); MENU[ci].items.push(it); } }
    else { it = { id: 'n' + Date.now().toString(36), img: null }; MENU[ci].items.push(it); ALL[it.id] = it; }
    Object.assign(it, clean); if (d.photo) it.photo = d.photo;
    return this.save() ? it : null;
  },
  remove(id) { const ci = this.catOf(id); if (ci < 0) return false; const it = ALL[id]; MENU[ci].items.splice(MENU[ci].items.indexOf(it), 1); it.removed = true; this.old.push(it); return this.save(); },
  // Back to the sample menu. Dishes that were added stay known, so orders that contain them still show correctly.
  restoreSample() {
    const sample = JSON.parse(MENU_SAMPLE), ids = new Set(sample.flatMap(s => s.items.map(i => i.id)));
    this.old = [...this.old, ...MENU.flatMap(s => s.items)].filter(i => !ids.has(i.id)).map(i => ({ ...i, removed: true }));
    MENU.splice(0, MENU.length, ...sample); this.save(); this.load();
  }
};
MENUDB.load();
const pic = it => (it && it.photo) || (it && it.img ? 'img/' + it.img + '.jpg' : 'img/plate.svg');
const isDrink = id => { const ci = MENUDB.catOf(id); return ci > -1 ? !!MENU[ci].drink : /^[cd]/.test(id); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tsh = n => 'TSh ' + Math.round(n).toLocaleString('en-US');
const WAITERS = ['Amina', 'Baraka', 'Neema'];
const METHOD = { mpesa: 'M-Pesa', mixx: 'Mixx', airtel: 'Airtel', card: 'Card', cash: 'Cash' };

const KW = {
  key: 'kw-concept-v3' + VSFX,
  read() { try { return JSON.parse(localStorage.getItem(this.key)); } catch { return null; } },
  write(s) { try { localStorage.setItem(this.key, JSON.stringify(s)); } catch {} },
  // The sample day is rebuilt when it is missing or more than 6 hours old, so timers never show yesterday's minutes.
  state() { let s = this.read(); if (!s || !Array.isArray(s.orders) || (VENUE.sample && !(Date.now() - s.at < 6 * 36e5))) { s = VENUE.sample ? seed() : { seq: 0, orders: [], soldOut: {}, busy: 0 }; s.at = Date.now(); this.write(s); } return s; },
  mutate(fn) { const s = this.state(); const r = fn(s); this.write(s); return r; },
  addOrder(o) { return this.mutate(s => { s.seq += 1; o.id = 'o' + Date.now(); o.no = s.seq; s.orders.push(o); return o; }); },
  update(id, fn) { return this.mutate(s => { const o = s.orders.find(x => x.id === id); if (o) fn(o); return o; }); },
  onChange(fn) { addEventListener('storage', e => { if (e.key === MENU_KEY) { MENUDB.load(); fn(); } else if (e.key === this.key) fn(); }); },
  reset() { try { localStorage.removeItem(this.key); sessionStorage.clear(); } catch {} },
  // What the guest owes for the dishes still on the order (out-of-stock lines are not charged).
  total(lines) { return lines.filter(l => !l.gone).reduce((a, l) => a + l.price * l.qty, 0); },
  // Only orders the kitchen has not finished can still be changed.
  canEdit(o) { return ['pending', 'new', 'making'].includes(o.status); },
  // Replace an order's dishes. Returns false when the order moved on (ready, served, rejected) while it was being edited.
  editOrder(id, lines, by) {
    let ok = false;
    this.update(id, o => {
      if (!this.canEdit(o) || !lines.some(l => !l.gone && l.qty > 0)) return;
      const live = o.status !== 'pending';                       // kitchen already has it: show them what changed
      const old = Object.fromEntries(o.lines.map(l => [l.id + '|' + (l.note || ''), l.qty]));
      if (o.paid && o.paidTotal == null) o.paidTotal = o.total;   // remember what was actually paid
      o.lines = lines.filter(l => l.qty > 0).map(l => {
        const was = old[l.id + '|' + (l.note || '')], n = { id: l.id, qty: l.qty, note: l.note || '', price: l.price, ask: (l.ask || '').trim() };
        if (l.gone) n.gone = true;
        if (live && was == null) n.added = true; else if (l.added) n.added = true;
        if (live && was != null && was !== l.qty) n.was = was; else if (l.was != null && l.was !== l.qty) n.was = l.was;
        return n;
      });
      o.total = this.total(o.lines); o.edited = { by, at: Date.now() }; ok = true;
    });
    return ok;
  },
  // Reasons the kitchen can give when it cannot make an order at all.
  CANT: ['Dish not available today', 'Ingredients finished', 'Kitchen is closing'],
  // The kitchen cannot make an accepted order. The order stops, the waiter tells the guest why, nothing more is
  // charged, and anything already paid is owed back (the waiter confirms giving it back once).
  // While the waiter has not checked an order yet, the kitchen may take it itself (the waiter still serves and takes
  // payment) or turn it down with one of the same reasons (the waiter tells the guest).
  kitchenAccept(id) {
    let ok = false;
    this.update(id, o => { if (o.status !== 'pending') return; o.status = 'new'; o.acceptedAt = Date.now(); o.acceptedBy = 'kitchen'; ok = true; });
    return ok;
  },
  kitchenCancel(id, reason) {
    let ok = false;
    this.update(id, o => {
      if (!['pending', 'new', 'making'].includes(o.status) || !this.CANT.includes(reason)) return;
      if (o.paid && o.paidTotal == null) o.paidTotal = o.total;
      o.status = 'declined'; o.by = 'kitchen'; o.reason = reason; o.cancelledAt = Date.now(); o.lostTotal = o.total; o.total = 0; ok = true;
    });
    return ok;
  },
  // Money still to collect (+) or give back (−) after a paid order was changed.
  balance(o) { return o.paid && o.paidTotal != null ? o.total - o.paidTotal : 0; },
  prepMin(o) { return Math.max(1, ...o.lines.filter(l => !l.gone).map(l => ALL[l.id].min)); },
  mobile(m) { return ['mpesa','mixx','airtel'].includes(m); },
  payText(o) { if (o.paid) return 'Paid · ' + METHOD[o.method]; return o.plan === 'end' ? 'Pays at the end' : METHOD[o.plan] + ' · not paid yet'; },
  label(o) { return o.table === 'C' ? 'W-' + String(o.no).padStart(3, '0') : 'Table ' + o.table.slice(1); }
};

function seed() {
  const now = Date.now(), m = 60000;
  const mk = (no, table, lines, agoMin, status, pay, waiter, method) => {
    const o = { id: 's' + no, no, table, lines, t: now - agoMin * m, status, pay, plan: pay === 'end' ? 'end' : (method || 'cash'), waiter, method: method || null, paid: !!method };
    o.total = lines.reduce((a, l) => a + l.price * l.qty, 0);
    if (!['pending', 'new'].includes(status) || waiter) o.acceptedAt = o.t + 40e3;
    if (['making', 'ready', 'served'].includes(status)) o.startedAt = o.t + 60e3;
    if (['ready', 'served'].includes(status)) o.readyAt = o.t + 9 * m;
    if (status === 'served') o.servedAt = o.t + 10 * m;
    return o;
  };
  const L = (id, qty = 1, note = '') => ({ id, qty, note, price: ALL[id].p });
  const orders = [
    mk(1, 'T2', [L('w1', 2), L('c1', 2)], 290, 'served', 'now', 'Amina', 'mpesa'),
    mk(2, 'T7', [L('w4'), L('d1')], 255, 'served', 'end', 'Baraka', 'card'),
    mk(3, 'C', [L('c3'), L('s1')], 230, 'served', 'now', 'Neema', 'mixx'),
    mk(4, 'T4', [L('w2'), L('c1')], 200, 'served', 'now', 'Amina', 'mpesa'),
    mk(5, 'T9', [L('p2', 2), L('c4', 2)], 170, 'served', 'end', 'Baraka', 'cash'),
    mk(6, 'C', [L('d2'), L('w1')], 140, 'served', 'now', 'Neema', 'airtel'),
    mk(7, 'T1', [L('w3'), L('c2')], 115, 'served', 'now', 'Amina', 'mpesa'),
    mk(8, 'T11', [L('w4', 2), L('d1', 2)], 90, 'served', 'end', 'Baraka', 'mpesa'),
    mk(9, 'T6', [L('p1'), L('c1')], 62, 'served', 'end', 'Amina', null),
    mk(10, 'T8', [L('w2'), L('c3'), L('s3')], 7, 'making', 'now', 'Baraka', 'mpesa'),
    mk(11, 'C', [L('c1', 2), L('s1')], 11, 'ready', 'now', 'Neema', 'mixx'),
    mk(12, 'T3', [L('w4', 1, 'Large'), L('c1', 1, 'Meal deal')], 1, 'pending', 'end', null, null),
    mk(13, 'T10', [L('p1'), L('d2')], 0.5, 'pending', 'now', null, null)
  ];
  orders[12].plan = 'card';
  ['Joseph','Grace','Salim','Rehema','Daudi','Halima','Peter','Zawadi','Musa','Esther','Kassim','Asha','Juma'].forEach((n, i) => { orders[i].name = n; });
  return { seq: 13, orders, soldOut: {}, busy: 0 };
}

function elapsed(ms) { const s = Math.max(0, Math.floor(ms / 1000)), m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') : m + ':' + String(s % 60).padStart(2, '0'); }

// A demo's clock stops while nobody is looking. When the app is opened again after a break, every order's times move
// forward by the break, so a pitch never opens on "160 min" timers and the presenter's own changes are kept.
(() => {
  const SEEN = KW.key + ':seen', FIELDS = ['t', 'acceptedAt', 'startedAt', 'readyAt', 'servedAt', 'cancelledAt'];
  const now = Date.now(); let seen = 0; try { seen = +localStorage.getItem(SEEN) || 0; } catch {}
  const s = KW.read();
  // First visit with this clock: move the day so its newest order is a minute old.
  const newest = s && Array.isArray(s.orders) && s.orders.length ? Math.max(...s.orders.map(o => o.t || 0)) : now;
  const gap = seen ? now - seen : now - newest - 60000;
  if (gap > 5 * 60000) {
    if (s && Array.isArray(s.orders)) {
      s.orders.forEach(o => FIELDS.forEach(f => { if (typeof o[f] === 'number') o[f] += gap; }));
      if (typeof s.at === 'number') s.at += gap;
      KW.write(s);
    }
  }
  // A restaurant removed from another screen leaves nothing behind: stop marking once it is gone.
  const mark = () => { if (!VENUE.sample && !VENUES.list().some(v => v.id === VENUE.id)) return; try { localStorage.setItem(SEEN, String(Date.now())); } catch {} };
  mark(); setInterval(() => { if (!document.hidden) mark(); }, 30000);
  addEventListener('pagehide', mark); document.addEventListener('visibilitychange', () => { if (document.hidden) mark(); });
})();

// Presenter iPhone frame: ?inset=N pushes content below the status bar and Dynamic Island.
(() => { const n = +(new URLSearchParams(location.search).get('inset') || 0); if (n) { document.documentElement.style.setProperty('--inset', n + 'px'); document.documentElement.classList.add('inset'); } })();

// Presenter desktop mode: ?rail=1 leaves room for the floating screen switcher.
(() => { if (new URLSearchParams(location.search).has('rail')) document.documentElement.classList.add('rail'); })();
