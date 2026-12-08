// node server/export.js  -> writes server/data/*.csv
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, 'data'), d = JSON.parse(fs.readFileSync(path.join(dir, 'db.json'), 'utf8'));
const cell = v => '"' + (Array.isArray(v) ? v.map(x => x.name || x.id ? (x.id + ' x' + x.qty) : x).join('; ') : String(v == null ? '' : v)).replace(/"/g, '""') + '"';
for (const k of Object.keys(d)) { const rows = d[k]; if (!rows.length) continue; const cols = [...new Set(rows.flatMap(Object.keys))];
  fs.writeFileSync(path.join(dir, k + '.csv'), [cols.join(','), ...rows.map(r => cols.map(c => cell(r[c])).join(','))].join('\n')); console.log('wrote', k + '.csv'); }
