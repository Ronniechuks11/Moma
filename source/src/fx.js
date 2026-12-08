/* MomaJayEmpire – motion layer.
   Everything here is progressive: with reduced-motion on, or no JS, content is simply visible. */
const FX = (function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  let io = null, countIO = null;

  /* ---------- scroll reveal ---------- */
  function reveal(scope = document) {
    const els = $$('[data-reveal]:not(.in):not([data-seen])', scope);
    els.forEach(el => el.setAttribute('data-seen', ''));
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    els.forEach(el => io.observe(el));
  }

  /* stagger children: <div data-stagger> children get increasing delays */
  function stagger(scope = document) {
    $$('[data-stagger]', scope).forEach(p => {
      const step = Number(p.dataset.stagger) || 90;
      Array.from(p.children).forEach((c, i) => { if (!c.style.getPropertyValue('--d')) c.style.setProperty('--d', Math.min(i, 8) * step + 'ms'); if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', ''); });
    });
  }

  /* ---------- counters ---------- */
  function counters(scope = document) {
    const els = $$('[data-count]:not([data-counted])', scope);
    if (!els.length) return;
    const run = el => {
      el.setAttribute('data-counted', '');
      const end = Number(el.dataset.count), suffix = el.dataset.suffix || '';
      if (reduce) { el.textContent = end + suffix; return; }
      const t0 = performance.now(), dur = 1400;
      const tick = t => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * e) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    countIO = countIO || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { run(en.target); countIO.unobserve(en.target); } }), { threshold: 0.6 });
    els.forEach(el => countIO.observe(el));
  }

  /* ---------- hero headline: word-by-word ---------- */
  function splitWords(scope = document) {
    $$('[data-split]:not([data-split-done])', scope).forEach(el => {
      el.setAttribute('data-split-done', '');
      let n = 0;
      const walk = node => {
        Array.from(node.childNodes).forEach(ch => {
          if (ch.nodeType === 3) {
            const frag = document.createDocumentFragment();
            ch.textContent.split(/(\s+)/).forEach(part => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
              const w = document.createElement('span'); w.className = 'w';
              const i = document.createElement('span'); i.textContent = part; i.style.setProperty('--wi', n++);
              w.appendChild(i); frag.appendChild(w);
            });
            ch.replaceWith(frag);
          } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
        });
      };
      walk(el);
    });
  }

  /* ---------- tilt + spotlight on crystal cards (mouse only) ---------- */
  function pointerFx() {
    if (!fine) return;
    let raf = 0;
    document.addEventListener('pointermove', e => {
      const card = e.target.closest && e.target.closest('.crystal');
      if (!card) return;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
        if (!reduce && card.classList.contains('tilt')) {
          card.style.setProperty('--ry', ((x / r.width - 0.5) * 7).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((0.5 - y / r.height) * 7).toFixed(2) + 'deg');
        }
      });
    }, { passive: true });
    document.addEventListener('pointerout', e => {
      const card = e.target.closest && e.target.closest('.crystal.tilt');
      if (card && !card.contains(e.relatedTarget)) { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); }
    });
    /* magnetic buttons */
    if (!reduce) {
      document.addEventListener('pointermove', e => {
        const b = e.target.closest && e.target.closest('.btn-magnet');
        if (!b) return;
        const r = b.getBoundingClientRect();
        b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px');
        b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + 'px');
      }, { passive: true });
      document.addEventListener('pointerout', e => {
        const b = e.target.closest && e.target.closest('.btn-magnet');
        if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); }
      });
    }
  }

  /* ---------- scroll: progress, header, gentle parallax (reads batched, then writes) ---------- */
  function scrollFx() {
    const header = document.getElementById('site-header');
    const bar = document.getElementById('progress');
    const top = document.getElementById('back-top');
    let lastY = window.scrollY, ticking = false, max = 1, par = [];
    const measure = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
    const collect = () => { par = $$('[data-parallax]'); };
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      let moves = null;
      if (!reduce && par.length) {                       // 1) read
        moves = [];
        for (const el of par) {
          if (!el.isConnected) continue;
          const r = el.getBoundingClientRect();
          if (r.bottom < -150 || r.top > innerHeight + 150) continue;
          moves.push([el, (r.top + r.height / 2 - innerHeight / 2) * -(Number(el.dataset.parallax) || 0.1)]);
        }
      }
      if (bar) bar.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';   // 2) write
      if (header) {
        header.classList.toggle('scrolled', y > 30);
        const menuOpen = root.classList.contains('menu-open');
        header.classList.toggle('hide', !menuOpen && y > 240 && y > lastY + 6);
        if (y < lastY - 6 || y < 240) header.classList.remove('hide');
      }
      if (top) top.classList.toggle('show', y > 900);
      if (moves) for (const [el, v] of moves) el.style.translate = '0 ' + v.toFixed(1) + 'px';
      lastY = y;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', () => { measure(); update(); });
    scrollFx.refresh = () => { measure(); collect(); update(); };
    scrollFx.refresh();
  }

  /* ---------- sparkles (canvas) ---------- */
  function sparkles(canvas) {
    if (!canvas || reduce || canvas.dataset.on) return;
    canvas.dataset.on = '1';
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = Math.min(devicePixelRatio || 1, 2), parts = [], run = false, raf = 0;
    const size = () => {
      const r = canvas.getBoundingClientRect(); w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(innerWidth < 700 ? 26 : 52, Math.round(w * h / 16000));
      parts = Array.from({ length: n }, mk);
    };
    const cols = ['212,175,55', '234,217,176', '248,244,236', '159,180,255'];
    function mk() {
      return { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.5 + 0.4, vy: -(Math.random() * 0.12 + 0.03),
        vx: (Math.random() - 0.5) * 0.06, p: Math.random() * 6.28, s: Math.random() * 0.02 + 0.008, c: cols[(Math.random() * cols.length) | 0] };
    }
    const frame = () => {
      if (!run || !canvas.isConnected) { run = false; return; }
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.p += p.s;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        const a = (Math.sin(p.p) + 1) / 2 * 0.75 + 0.1;
        ctx.fillStyle = 'rgba(' + p.c + ',' + a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        if (p.r > 1.5 && a > 0.7) { /* tiny cross glint */
          ctx.strokeStyle = 'rgba(' + p.c + ',' + (a * 0.5).toFixed(3) + ')'; ctx.lineWidth = 0.5;
          ctx.beginPath(); ctx.moveTo(p.x - 4, p.y); ctx.lineTo(p.x + 4, p.y); ctx.moveTo(p.x, p.y - 4); ctx.lineTo(p.x, p.y + 4); ctx.stroke();
        }
      }
      raf = requestAnimationFrame(frame);
    };
    const set = on => { if (on && !run) { run = true; raf = requestAnimationFrame(frame); } else if (!on) { run = false; cancelAnimationFrame(raf); } };
    size();
    let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 200); });
    new IntersectionObserver(es => set(es[0].isIntersecting && !document.hidden)).observe(canvas);
    document.addEventListener('visibilitychange', () => set(!document.hidden));
  }

  /* ---------- celebratory burst ---------- */
  function burst(x, y, count = 70) {
    if (reduce) return;
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:900';
    document.body.appendChild(c);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const cols = ['#D4AF37', '#EAD9B0', '#F8F4EC', '#9FB4FF', '#E8B4C8'];
    const ps = Array.from({ length: count }, () => {
      const a = Math.random() * 6.283, v = Math.random() * 7 + 2;
      return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, r: Math.random() * 3 + 1.5, c: cols[(Math.random() * cols.length) | 0], life: 1, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3 };
    });
    (function step() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      let alive = false;
      for (const p of ps) {
        p.vy += 0.16; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
        if (p.life <= 0) continue; alive = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore();
      }
      if (alive) requestAnimationFrame(step); else c.remove();
    })();
  }

  /* ---------- fly an image to the cart ---------- */
  function fly(fromEl, toEl) {
    if (reduce || !fromEl || !toEl || !fromEl.animate) return;
    const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    if (!a.width) return;
    const g = document.createElement('div');
    g.style.cssText = 'position:fixed;z-index:950;pointer-events:none;border-radius:50%;background-size:cover;background-position:center;box-shadow:0 0 0 2px #D4AF37,0 10px 30px rgba(0,0,0,.5);width:64px;height:64px;left:0;top:0';
    g.style.backgroundImage = 'url("' + fromEl.currentSrc + '")';
    document.body.appendChild(g);
    const sx = a.left + a.width / 2 - 32, sy = a.top + a.height / 2 - 32;
    const ex = b.left + b.width / 2 - 32, ey = b.top + b.height / 2 - 32;
    const anim = g.animate([
      { transform: `translate(${sx}px,${sy}px) scale(1)`, opacity: 1 },
      { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 90}px) scale(.7)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${ex}px,${ey}px) scale(.15)`, opacity: .2 }
    ], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim.onfinish = () => g.remove();
  }

  /* ---------- lightbox ---------- */
  function lightbox() {
    let items = [], idx = 0, box = null;
    const open = i => {
      idx = (i + items.length) % items.length;
      if (!box) {
        box = document.createElement('div'); box.className = 'lightbox';
        box.innerHTML = '<button class="lb-x" aria-label="Close">×</button><button class="lb-nav lb-prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-nav lb-next" aria-label="Next">›</button>';
        document.body.appendChild(box);
        box.addEventListener('click', e => {
          if (e.target.closest('.lb-prev')) return open(idx - 1);
          if (e.target.closest('.lb-next')) return open(idx + 1);
          if (e.target.tagName !== 'IMG') close();
        });
        let sx = 0;
        box.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
        box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) open(idx + (d < 0 ? 1 : -1)); });
        requestAnimationFrame(() => box.classList.add('open'));
        root.classList.add('modal-open');
      }
      const im = box.querySelector('img');
      im.classList.remove('swap'); void im.offsetWidth; im.classList.add('swap');
      im.src = items[idx].src; im.alt = items[idx].alt;
      box.querySelector('figcaption').textContent = items[idx].alt + '  ·  ' + (idx + 1) + ' / ' + items.length;
    };
    const close = () => { if (!box) return; const b = box; box = null; b.classList.remove('open'); root.classList.remove('modal-open'); setTimeout(() => b.remove(), 350); };
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-lightbox]'); if (!t) return;
      const g = t.getAttribute('data-lightbox') || 'g';
      items = $$('[data-lightbox="' + g + '"]').map(x => ({ src: x.currentSrc || x.src, alt: x.alt || '' }));
      open(items.findIndex(x => x.src === (t.currentSrc || t.src)));
    });
    document.addEventListener('keydown', e => {
      if (!box) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') open(idx + 1); if (e.key === 'ArrowLeft') open(idx - 1);
    });
  }


  let booted = false;
  function refresh(scope) { stagger(scope); splitWords(scope); reveal(scope); counters(scope); if (booted) scrollFx.refresh(); sparkles(document.getElementById('sparkles')); }
  function boot() {
    if (booted) return; booted = true;
    scrollFx(); pointerFx(); lightbox();
    refresh(document);
    const go = () => root.classList.add('hero-go');
    if (root.classList.contains('site-ready')) go();
    else new MutationObserver((_, o) => { if (root.classList.contains('site-ready')) { go(); o.disconnect(); } }).observe(root, { attributes: true, attributeFilter: ['class'] });
  }

  return { boot, refresh, burst, fly, reveal };
})();
window.FX = FX;
