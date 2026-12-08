'use strict';
// MomaJayEmpire backend: zero dependencies, Node 18+. No admin, no prices.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = +process.env.PORT || 3000, ROOT = path.join(__dirname, '..'), DATA = path.join(__dirname, 'data', 'db.json');
const INDEX = path.join(ROOT, 'index.html');
const MAX = 64 * 1024, hits = new Map();
const db = () => { try { return JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch { return { bookings: [], orders: [], messages: [] }; } };
const save = d => { fs.mkdirSync(path.dirname(DATA), { recursive: true }); fs.writeFileSync(DATA + '.tmp', JSON.stringify(d, null, 2)); fs.renameSync(DATA + '.tmp', DATA); };
let CAT = { products: [] };
try { const m = fs.readFileSync(INDEX, 'utf8').match(/<script type="application\/json" id="catalog">([\s\S]*?)<\/script>/); if (m) CAT = JSON.parse(m[1].replace(/<\\\//g, '</')); } catch { /* index.html not found */ }
const S = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
const id = p => p + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
const mailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const SEC = { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'" };
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', ...SEC }); res.end(JSON.stringify(obj)); };
const body = req => new Promise((ok, no) => { let b = ''; req.on('data', c => { b += c; if (b.length > MAX) { no(new Error('Too large')); req.destroy(); } }); req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch { no(new Error('Invalid JSON')); } }); });
const limited = ip => { const n = Date.now(), a = (hits.get(ip) || []).filter(t => n - t < 6e4); a.push(n); hits.set(ip, a); return a.length > 20; };

const handlers = {
  '/api/bookings': d => {
    const r = { name: S(d.name, 100), email: S(d.email, 120), phone: S(d.phone, 30), contactPref: S(d.contactPref, 20), eventType: S(d.eventType, 60), date: S(d.date, 10), guests: parseInt(d.guests, 10),
      venue: S(d.venue, 60), location: S(d.location, 120), services: [].concat(d.services || []).map(x => S(x, 60)).slice(0, 12), package: S(d.package, 80), budget: S(d.budget, 60), requirements: S(d.requirements, 2000) };
    if (!r.name || !r.phone || !mailOk(r.email) || !r.eventType || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !(r.guests >= 1 && r.guests <= 10000)) throw new Error('Please complete all required fields.');
    return ['bookings', 'BK', r];
  },
  '/api/orders': d => {
    const items = (Array.isArray(d.items) ? d.items : []).map(i => ({ id: S(i.id, 20), qty: Math.min(99, Math.max(1, parseInt(i.qty, 10) || 1)) })).filter(i => CAT.products.some(p => p.id === i.id)).slice(0, 40);
    const r = { name: S(d.name, 100), phone: S(d.phone, 30), email: S(d.email, 120), delivery: d.delivery === 'pickup' ? 'pickup' : 'delivery', address: S(d.address, 400), needDate: S(d.needDate, 10), notes: S(d.notes, 600), items };
    if (!r.name || !r.phone || !items.length || (r.delivery === 'delivery' && !r.address)) throw new Error('Please complete all required fields.');
    return ['orders', 'ORD', r];
  },
  '/api/contact': d => {
    const r = { name: S(d.name, 100), email: S(d.email, 120), phone: S(d.phone, 30), topic: S(d.topic, 40), message: S(d.message, 3000) };
    if (!r.name || !mailOk(r.email) || !r.message) throw new Error('Please complete all required fields.');
    return ['messages', 'MSG', r];
  }
};
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'), p = url.pathname;
  try {
    if (p === '/api/health') return send(res, 200, { ok: true, service: 'momajayempire' });
    if (handlers[p]) {
      if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
      if (limited(req.socket.remoteAddress)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
      let out; try { out = handlers[p](await body(req)); } catch (e) { return send(res, 400, { error: e.message }); }
      const [col, pre, rec] = out, d = db(), row = { id: id(pre), createdAt: new Date().toISOString(), ...rec };
      (d[col] = d[col] || []).push(row); save(d); return send(res, 201, { id: row.id, ok: true });
    }
    if (p.startsWith('/api/')) return send(res, 404, { error: 'Not found' });
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    const f = p === '/' ? INDEX : path.join(ROOT, path.normalize(decodeURIComponent(p)).replace(/^(\.\.[\/\\])+/, ''));
    if (!f.startsWith(ROOT) || f.startsWith(path.join(ROOT, 'server'))) { res.writeHead(404); return res.end('Not found'); }
    fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404, SEC); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': f === INDEX ? 'no-cache' : 'public, max-age=86400', ...SEC }); res.end(buf); });
  } catch (e) { send(res, 500, { error: 'Server error' }); }
}).listen(PORT, () => console.log('MomaJayEmpire running on http://localhost:' + PORT));
