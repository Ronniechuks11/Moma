/* ---------- config, catalog, helpers ---------- */
const CFG = Object.assign({ brand: 'MomaJayEmpire', whatsapp: '2347030763881', email: 'Gistwithorpeyemi@gmail.com', phone: '07030763881', instagram: 'MomaJayEmpire', formEndpoint: '', apiBase: '' }, window.MJE_CONFIG || {});
const CAT = JSON.parse(document.getElementById('catalog').textContent);
const IMGD = JSON.parse(document.getElementById('imgdata').textContent);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const uid = p => ({ booking: 'BK', order: 'ORD', contact: 'MSG' }[p] || 'REF') + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
const fmtDate = d => { try { return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return d || ''; } };

/* browser storage with an in-memory fallback */
const Store = {
  mem: {},
  get(k, f = null) { try { const v = localStorage.getItem('mje2_' + k); if (v) return JSON.parse(v); } catch { /* ignore */ } return k in this.mem ? this.mem[k] : f; },
  set(k, v) { this.mem[k] = v; try { localStorage.setItem('mje2_' + k, JSON.stringify(v)); } catch { /* ignore */ } },
  del(k) { delete this.mem[k]; try { localStorage.removeItem('mje2_' + k); } catch { /* ignore */ } }
};

/* images are embedded once as base64 and turned into cheap blob: URLs on first use */
const IMG = {};
function img(name) {
  if (!IMG[name]) {
    const d = IMGD[name]; if (!d) return '';
    const bin = atob(d), u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    IMG[name] = URL.createObjectURL(new Blob([u8], { type: 'image/jpeg' }));
  }
  return IMG[name];
}

/* ---------- icons ---------- */
const crown = '<svg class="crown" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2.6 8.2 7 12l5-7 5 7 4.4-3.8-1.9 9.6H4.5Z"/><path d="M4.8 20.2h14.4"/><circle cx="2.6" cy="8" r=".9" fill="currentColor"/><circle cx="12" cy="4.6" r=".9" fill="currentColor"/><circle cx="21.4" cy="8" r=".9" fill="currentColor"/></svg>';
const bagSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9Z"/></svg>';
const waSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42"/></svg>';
const infoSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>';
const ICONS = {
  ring: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M7 5l2 3 2-3M13 5l2 3 2-3"/>',
  cake: '<path d="M4 20h16v-6H4zM4 14c2 2 4-2 8 0s6 2 8 0M12 10V6M12 4v.5"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  heart: '<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10Z"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  flower: '<circle cx="12" cy="10" r="2.3"/><path d="M12 7.7C12 4 9 3 9 5.5S10.8 8.6 12 7.7zm0 0C12 4 15 3 15 5.5S13.2 8.6 12 7.7zM9.8 10.7C6.5 9.5 5 11.7 7 12.7s2.9-.4 2.8-2zm4.4 0c3.3-1.2 4.8 1 2.8 2s-2.9-.4-2.8-2zM12 12.5V21M12 17c-2-1-3-1-4-.5M12 18c2-1 3-1 4-.5"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12l2 2 4-4M9 17h6"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  glass: '<path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v7M8 21h8"/>'
};
const icon = k => `<span class="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg></span>`;

/* ---------- toast ---------- */
function toast(msg, type = 'ok') {
  let host = $('#toasts');
  if (!host) { host = document.createElement('div'); host.id = 'toasts'; host.setAttribute('aria-live', 'polite'); document.body.appendChild(host); }
  const t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = '<span class="toast-dot"></span><span>' + esc(msg) + '</span>';
  host.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 450); }, 2800);
}

/* ---------- order list (cart) ---------- */
const cartGet = () => Store.get('cart', []);
const cartCount = () => cartGet().reduce((n, i) => n + i.qty, 0);
function cartBadge(pop) {
  $$('.cart-count').forEach(el => {
    el.textContent = cartCount(); el.classList.toggle('has-items', cartCount() > 0);
    if (pop) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  });
}
function addToList(id, fromEl) {
  const p = CAT.products.find(x => x.id === id); if (!p) return;
  const cart = cartGet(), ex = cart.find(i => i.id === id);
  if (ex) ex.qty = Math.min(99, ex.qty + 1); else cart.push({ id, qty: 1 });
  Store.set('cart', cart);
  if (fromEl && window.FX) FX.fly(fromEl, $('.cart-btn'));
  setTimeout(() => cartBadge(true), fromEl ? 650 : 0);
  toast(p.name + ' added to your order list');
}

/* ---------- sending requests ----------
   1) Node backend (same origin) if it is running
   2) a form service (Formspree, Web3Forms…) if CFG.formEndpoint is set
   3) always saved on this device, with one-tap WhatsApp / email so nothing is lost */
let apiProbe = null;
const apiBase = () => CFG.apiBase || '';
function hasApi() {
  if (apiProbe) return apiProbe;
  apiProbe = (async () => {
    if (location.protocol === 'file:' && !CFG.apiBase) return false;
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 1500);
      const r = await fetch(apiBase() + '/api/health', { signal: c.signal, cache: 'no-store' });
      clearTimeout(t);
      if (!r.ok) return false;
      const j = await r.json(); return !!(j && j.ok && j.service === 'momajayempire');
    } catch { return false; }
  })();
  return apiProbe;
}
const flatten = d => { const o = {}; for (const k in d) { const v = d[k]; o[k] = Array.isArray(v) ? v.map(x => typeof x === 'object' ? (x.name + ' x ' + x.qty) : x).join(', ') : v; } return o; };

async function send(kind, data) {
  const rec = { id: uid(kind), kind, createdAt: new Date().toISOString(), status: 'saved', data };
  let delivered = false;
  if (await hasApi()) {
    const path = { booking: 'bookings', order: 'orders', contact: 'contact' }[kind];
    const res = await fetch(apiBase() + '/api/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).catch(() => null);
    if (res) {
      const j = await res.json().catch(() => ({}));
      if (res.ok) { delivered = true; if (j.id) rec.id = j.id; }
      else if ([400, 409, 413, 429].includes(res.status)) throw new Error(j.error || 'Please check the form and try again.');
    }
  }
  if (!delivered && CFG.formEndpoint) {
    try {
      const r = await fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: CFG.brand + ' ' + kind + ' ' + rec.id, reference: rec.id, type: kind, ...flatten(data) }) });
      delivered = r.ok;
    } catch { /* fall back to saved */ }
  }
  rec.status = delivered ? 'sent' : 'saved';
  const list = Store.get('requests', []); list.push(rec); Store.set('requests', list);
  return rec;
}

const LABELS = { name: 'Name', phone: 'Phone', email: 'Email', contactPref: 'Prefers', eventType: 'Event', date: 'Date', guests: 'Guests', venue: 'Venue', location: 'Location',
  services: 'Services', package: 'Package', budget: 'Budget', requirements: 'Vision', delivery: 'Method', address: 'Address', needDate: 'Needed by', notes: 'Notes', topic: 'Topic', message: 'Message', items: 'Items' };
function summaryLines(rec) {
  const d = flatten(rec.data), out = [];
  Object.keys(LABELS).forEach(k => { if (d[k] !== undefined && d[k] !== '' && d[k] !== null) out.push(LABELS[k] + ': ' + d[k]); });
  return out;
}
const kindName = k => ({ booking: 'Event booking request', order: 'Drinks order request', contact: 'Message' }[k] || 'Request');
function waText(rec) { return CFG.brand + ' — ' + kindName(rec.kind) + '\nRef: ' + rec.id + '\n' + summaryLines(rec).join('\n'); }
const waLink = text => 'https://wa.me/' + String(CFG.whatsapp).replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');
const mailLink = rec => 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(CFG.brand + ' ' + kindName(rec.kind) + ' ' + rec.id) + '&body=' + encodeURIComponent(summaryLines(rec).join('\n'));

/* success card shown in place of a form */
function successHTML(rec, title, lead) {
  const sent = rec.status === 'sent';
  return `
  <div class="success show crystal flat pad">
    <svg class="tick" viewBox="0 0 64 64"><circle cx="32" cy="32" r="27"/><path d="M20 33l8 8 17-18"/></svg>
    <h2 class="h2" style="margin-bottom:.8rem">${esc(title)}</h2>
    <p class="muted">${esc(lead)}</p>
    <p style="margin-top:.8rem"><span class="ref">${esc(rec.id)}</span></p>
    <p class="state-note">${sent
      ? 'Your request has been delivered to our team. For the fastest reply you can also message us on WhatsApp.'
      : 'Your request is saved on this device. <b class="gold">Tap the WhatsApp button below to send it to our team</b> — that is what completes your request.'}</p>
    <div class="row-btns">
      <a class="btn btn-wa" href="${esc(waLink(waText(rec)))}" target="_blank" rel="noopener">${waSvg} Send on WhatsApp</a>
      <a class="btn btn-ghost" href="${esc(mailLink(rec))}">Send by email</a>
      <a class="btn btn-ghost" href="#account">My requests</a>
    </div>
  </div>`;
}

/* shared form helpers */
function validate(form) {
  let bad = null;
  Array.from(form.elements).forEach(el => { if (el.name && el.willValidate && !el.checkValidity()) { el.classList.add('invalid'); bad = bad || el; } });
  return bad;
}
function formData(form) {
  const d = {};
  new FormData(form).forEach((v, k) => { if (k in d) { d[k] = [].concat(d[k], v); } else d[k] = v; });
  return d;
}
const trimAll = d => { for (const k in d) if (typeof d[k] === 'string') d[k] = d[k].trim(); return d; };
