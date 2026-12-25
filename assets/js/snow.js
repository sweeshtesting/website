/*
  Pixel snow for every page.
  - Square "pixel" flakes fall over the whole site on a see-through canvas that never blocks clicks.
  - Snow piles up on the tops of headings (each line of text), nav links, cards and buttons.
  - Clicking a pile knocks the snow off.
  - The snowflake button in the nav bar turns it on and off; the choice is remembered on this device.
  Add more surfaces for snow to settle on in LEDGES below.
*/
(() => {
  const LEDGES = {
    // Snow sits on top of each line of text in these.
    text: 'h1, h2, .site-header nav a',
    // Snow sits on the top edge of these boxes.
    box: '.site-header .logout:not(.in-menu), .banner-card, .player, .site-footer, .btn, .warp-btn, #letters > *, #tapes > *, #works > *'
  };
  const KEY = 'cozy-snow';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = (localStorage.getItem(KEY) || (reduce ? 'off' : 'on')) === 'on';

  // ---------- toggle in the nav bar ----------
  const header = document.querySelector('.site-header');
  let btn = null;
  const flakeIcon = `<svg viewBox="0 0 7 7" width="14" height="14" shape-rendering="crispEdges" aria-hidden="true" fill="currentColor">
    <rect x="3" y="0" width="1" height="7"/><rect x="0" y="3" width="7" height="1"/>
    <rect x="1" y="1" width="1" height="1"/><rect x="5" y="1" width="1" height="1"/>
    <rect x="1" y="5" width="1" height="1"/><rect x="5" y="5" width="1" height="1"/></svg>`;
  function placeButton() {
    if (!btn) return;
    const mobile = window.matchMedia('(max-width: 820px)').matches;
    const anchor = mobile ? header.querySelector('.nav-toggle') : header.querySelector(':scope > .logout');
    if (!anchor) return;
    btn.style.left = (anchor.offsetLeft - btn.offsetWidth - (mobile ? 6 : 12)) + 'px';
  }
  function syncButton() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', on);
    btn.title = on ? 'Turn snow off' : 'Turn snow on';
    btn.setAttribute('aria-label', btn.title);
  }
  if (header) {
    btn = document.createElement('button');
    btn.className = 'snow-toggle';
    btn.innerHTML = flakeIcon;
    header.appendChild(btn);
    btn.addEventListener('click', () => {
      on = !on;
      localStorage.setItem(KEY, on ? 'on' : 'off');
      syncButton();
      if (on) start(); else stop();
    });
    syncButton();
    placeButton();
    window.addEventListener('resize', placeButton);
    if (document.fonts) document.fonts.ready.then(placeButton);
  }

  // ---------- canvas ----------
  const cv = document.createElement('canvas');
  cv.className = 'snow-layer';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, P = 3, MAXH = 4, flakes = [], raf = 0, last = 0;
  const piles = new Map();  // key -> { el, line, w, h: Int8Array }
  const falling = [];        // snow knocked off a pile

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    P = W <= 820 ? 2 : 3;
    MAXH = 4;
    const want = Math.round(Math.min(W <= 820 ? 55 : 140, (W * H) / (W <= 820 ? 7000 : 9000)));
    while (flakes.length < want) flakes.push(newFlake(true));
    flakes.length = want;
  }
  function newFlake(anywhere) {
    const depth = Math.random();             // 0 far .. 1 near
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -10 - Math.random() * 40,
      s: depth > .8 ? 2 : 1,                  // size in pixels of P
      v: 18 + depth * 42,                     // fall speed, px per second
      a: Math.random() * 6.28, f: .4 + Math.random() * .8, d: 6 + depth * 10, // sway
      near: depth > .45                       // only nearer flakes settle
    };
  }

  // ---------- surfaces ----------
  let ledges = [];
  const headerBottom = () => (header ? header.getBoundingClientRect().bottom : 0);
  function collectLedges() {
    const out = [];
    const hb = headerBottom();
    const add = (el, line, r) => {
      if (r.width < 12 || r.bottom < 0 || r.top > H) return;
      const inHeader = header && header.contains(el);
      if (!inHeader && r.top < hb) return;      // hidden under the sticky nav bar
      out.push({ el, line, left: r.left, top: r.top, w: r.width });
    };
    document.querySelectorAll(LEDGES.box).forEach(el => {
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return;
      add(el, -1, el.getBoundingClientRect());
    });
    document.querySelectorAll(LEDGES.text).forEach(el => {
      if (!el.offsetParent && !el.closest('.site-header')) return;
      if (el.closest('.viewer, .note-modal')) return;
      const range = document.createRange();
      range.selectNodeContents(el);
      // Merge the pieces of each line of text into one rect.
      const lines = [];
      for (const r of range.getClientRects()) {
        if (r.width < 2) continue;
        const ln = lines.find(l => Math.abs(l.top - r.top) < r.height * .5);
        if (ln) { ln.left = Math.min(ln.left, r.left); ln.right = Math.max(ln.right, r.right); ln.top = Math.min(ln.top, r.top); ln.h = Math.max(ln.h, r.height); }
        else lines.push({ left: r.left, right: r.right, top: r.top, h: r.height });
      }
      if (!lines.length) return;
      const m = metrics(el, lines[0].top);
      lines.forEach((l, i) => {
        const top = l.top + m.base - m.cap;
        add(el, i, { left: l.left, right: l.right, top, bottom: top + m.cap, width: l.right - l.left });
      });
    });
    ledges = out;
  }
  // Font measurements, so snow sits on the letters and not on the empty space above them.
  // base: distance from the top of a line of text to its baseline; cap: height of capital letters.
  const mctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), mcache = new Map();
  function metrics(el, firstTop) {
    const cs = getComputedStyle(el), font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    let m = mcache.get(font);
    if (!m) {
      mctx.font = font;
      // Draw an "H" and find its top row of pixels (font metrics are not reliable for pixel fonts).
      const fs = parseFloat(cs.fontSize) || 16, sz = Math.ceil(fs * 2);
      const c = mctx.canvas; c.width = sz; c.height = sz;
      mctx.font = font; mctx.textBaseline = 'alphabetic'; mctx.fillStyle = '#000';
      mctx.clearRect(0, 0, sz, sz); mctx.fillText('H', 2, Math.round(fs * 1.5));
      const data = mctx.getImageData(0, 0, sz, sz).data;
      let topRow = -1;
      for (let y = 0; y < sz && topRow < 0; y++) for (let x = 0; x < sz; x++) if (data[(y * sz + x) * 4 + 3] > 128) { topRow = y; break; }
      const cap = topRow >= 0 ? Math.round(fs * 1.5) - topRow : fs * .7;
      const mark = document.createElement('span');
      mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      el.insertBefore(mark, el.firstChild);
      const base = mark.getBoundingClientRect().top - firstTop;
      mark.remove();
      m = { base, cap };
      if (!document.fonts || document.fonts.status === 'loaded') mcache.set(font, m);
    }
    return m;
  }
  function pileFor(l) {
    let byEl = piles.get(l.el);
    if (!byEl) { byEl = new Map(); piles.set(l.el, byEl); }
    const cols = Math.max(1, Math.floor(l.w / P));
    let p = byEl.get(l.line);
    if (!p || p.h.length !== cols) { p = { h: new Uint8Array(cols) }; byEl.set(l.line, p); }
    return p;
  }

  // Drop one unit of snow on column c, letting it slide off taller neighbours.
  function settle(h, c) {
    // Snow rolls to the lowest spot nearby, so piles grow in soft, even layers.
    for (let k = 0; k < 3; k++) {
      const l = c > 0 ? h[c - 1] : 255, r = c < h.length - 1 ? h[c + 1] : 255;
      const best = Math.min(l, r);
      if (best >= h[c]) break;
      c = l === r ? c + (Math.random() < .5 ? -1 : 1) : (l < r ? c - 1 : c + 1);
    }
    if (h[c] < MAXH) h[c]++;
  }

  // ---------- drawing ----------
  const snap = v => Math.round(v / P) * P;
  function px(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); }
  function draw(dt) {
    collectLedges();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // piles
    for (const l of ledges) {
      const p = pileFor(l), h = p.h, x0 = snap(l.left), y0 = Math.round(l.top);
      for (let c = 0; c < h.length; c++) {
        const n = h[c]; if (!n) continue;
        const x = x0 + c * P, y = y0 - n * P;
        px(x, y, P, n * P, '#ffffff');
        px(x, y0 - P, P, P, 'rgba(176, 196, 222, .95)');       // shaded bottom row
        px(x, y - Math.max(1, P / 3), P, Math.max(1, P / 3), 'rgba(120, 140, 170, .55)'); // outline on top
      }
    }

    // flakes
    for (const f of flakes) {
      const py = f.y;
      f.y += f.v * dt;
      f.a += f.f * dt;
      const x = f.x + Math.sin(f.a) * f.d;
      {
        for (const l of ledges) {
          if (x < l.left || x >= l.left + l.w) continue;
          const p = pileFor(l), c = Math.min(p.h.length - 1, Math.floor((x - l.left) / P));
          const surface = l.top - p.h[c] * P;
          if (py < surface && f.y >= surface) { for (let k = 0; k <= f.s; k++) settle(p.h, Math.min(p.h.length - 1, c + k)); Object.assign(f, newFlake(false)); break; }
        }
      }
      if (f.y > H + 10) Object.assign(f, newFlake(false));
      const s = f.s * P, fx = snap(x), fy = snap(f.y);
      px(fx - 1, fy - 1, s + 2, s + 2, 'rgba(120, 140, 170, .45)');  // soft outline so it shows on light pages
      px(fx, fy, s, s, '#ffffff');
    }

    // snow knocked off a pile
    for (let i = falling.length - 1; i >= 0; i--) {
      const b = falling[i];
      b.vy += 600 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.y > H + 10) { falling.splice(i, 1); continue; }
      px(snap(b.x) - 1, snap(b.y) - 1, P + 2, P + 2, 'rgba(120, 140, 170, .45)');
      px(snap(b.x), snap(b.y), P, P, '#ffffff');
    }
  }
  function frame(t) {
    const dt = Math.min(.05, last ? (t - last) / 1000 : 0);
    last = t;
    draw(dt);
    raf = requestAnimationFrame(frame);
  }
  function start() {
    cv.style.display = '';
    resize();
    last = 0;
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf); raf = 0;
    cv.style.display = 'none';
    piles.clear(); falling.length = 0;
  }

  // Clicking a pile knocks the snow off.
  document.addEventListener('pointerdown', e => {
    if (!on) return;
    for (const l of ledges) {
      if (e.clientX < l.left - 6 || e.clientX > l.left + l.w + 6) continue;
      const p = pileFor(l), tall = Math.max(...p.h) * P;
      if (!tall || e.clientY < l.top - tall - 10 || e.clientY > l.top + 8) continue;
      const x0 = snap(l.left);
      p.h.forEach((n, c) => {
        for (let k = 0; k < n; k++) if (Math.random() < .6) falling.push({ x: x0 + c * P, y: l.top - (k + 1) * P, vx: (Math.random() - .5) * 90, vy: -60 - Math.random() * 120 });
      });
      p.h.fill(0);
    }
  }, true);

  window.addEventListener('resize', () => { if (on) resize(); });
  if (on) start(); else cv.style.display = 'none';
})();
