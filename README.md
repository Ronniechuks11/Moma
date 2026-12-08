# MomaJayEmpire

## Easiest: upload only `index.html`
Works on any static host (Netlify, Vercel, GitHub Pages, cPanel). Before uploading, open `index.html`, find `MJE_CONFIG` near the top and set your real WhatsApp number, email and (optional) `formEndpoint`.

Requests are saved on the visitor's device and can be sent to you by WhatsApp/email. For requests to land in your inbox automatically, create a free Formspree or Web3Forms form and paste its URL into `formEndpoint`.

## Optional: Node backend (Node 18+, no installs)
Put `index.html` beside `server/`, then `npm start`. Bookings, orders and messages are stored in `server/data/db.json`. `npm run export` creates CSV files. No admin page and no prices.

## Everything in this zip
- `index.html` – the finished site (upload this)
- `server/` – optional Node backend
- `source/` – editable source: `src/` (CSS and JS), `img/` (images), `template.html`, `build.py`. After editing, run `python3 build.py` inside `source/` to rebuild `dist/index.html`.
