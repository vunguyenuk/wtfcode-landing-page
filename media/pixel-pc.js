/* FAQ art: the on-call computer redrawn in the ninja's glyph tiles: dark tile, glyph as bright as the picture,
   colour drifting cell by cell between teal and violet,
   its screen running wtfcode for real: watch → run all → review. */
(() => {
  const cv = document.getElementById('pc'); if (!cv || typeof ONCALL_PX === 'undefined' || typeof GN === 'undefined') return;
  const N = ONCALL_PX.n, LUM = Uint8Array.from(atob(ONCALL_PX.data), c => c.charCodeAt(0));
  const VIEW = { x: .13, y: .01, s: .8 };                            // camera pushed in on the monitor so the code reads
  const SCR = { x0: .312, y0: .152, x1: .622, y1: .478 };            // the CRT glass, as fractions of the picture
  const BG = [5, 6, 7], WHITE = [238, 243, 244], LUT = GN.LUT.map(c => c.match(/\d+/g).map(Number)), M = LUT.length;
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k)), css = c => `rgb(${c[0]},${c[1]},${c[2]})`;
  const clamp = v => Math.max(0, Math.min(1, v)), hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const DENSE = '8X#%@S8#X%', MID = '=+*xo&', EDGE = ':;.`!';
  const C = { p: '#9796ff', c: '#eef3f4', o: '#7f9497', k: '#ff8a8d', u: '#b7b6ff' };
  const SCRIPT = [
    ['cmd', 'wtfcode watch'], ['o', 'watching corner-shop'], ['o', 'edit Pricing.kt +5−2'], ['k', '! L19 $100 · no test'],
    ['cmd', 'wtfcode run --all'], ['o', 'ledger   :8081  up'], ['o', 'pricing  :8082  up'], ['o', 'gateway  :8080  up'],
    ['cmd', 'wtfcode review 12'], ['o', 'R1 met · R2 met'], ['u', 'R3 unclear · $100'],
  ];
  const ctx = cv.getContext('2d'), body = document.createElement('canvas'), bx = body.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, dpr = 1, seen = false, t0 = 0, raf = 0;
  const inScr = (fx, fy) => {
    if (fx < SCR.x0 || fx > SCR.x1 || fy < SCR.y0 || fy > SCR.y1) return false;
    const r = .035, cx = Math.min(fx - SCR.x0, SCR.x1 - fx), cy = Math.min(fy - SCR.y0, SCR.y1 - fy);
    return !(cx < r && cy < r && Math.hypot(r - cx, r - cy) > r);
  };
  function paintBody() {
    W = cv.clientWidth; dpr = Math.min(2, devicePixelRatio || 1);
    for (const c of [cv, body]) { c.width = Math.round(W * dpr); c.height = Math.round(W * dpr); }
    bx.setTransform(dpr, 0, 0, dpr, 0, 0); bx.clearRect(0, 0, W, W);
    // the picture is resampled to cells big enough to carry a glyph, like the ninja's
    const G = W >= 420 ? 60 : 48, k = N / G, cell = W / G, gap = cell > 6 ? 1 : .6, glyphs = cell >= 6;
    bx.font = `700 ${Math.round(cell * .76)}px "Geist Mono", ui-monospace, Menlo, monospace`; bx.textAlign = 'center'; bx.textBaseline = 'middle';
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      let sum = 0, n = 0;
      const sy0 = Math.floor((VIEW.y + y / G * VIEW.s) * N), sy1 = Math.max(sy0 + 1, Math.floor((VIEW.y + (y + 1) / G * VIEW.s) * N)), sx0 = Math.floor((VIEW.x + x / G * VIEW.s) * N), sx1 = Math.max(sx0 + 1, Math.floor((VIEW.x + (x + 1) / G * VIEW.s) * N));
      for (let yy = sy0; yy < sy1; yy++) for (let xx = sx0; xx < sx1; xx++) { sum += LUM[yy * N + xx]; n++; }
      const fx = (x + .5) / G, fy = (y + .5) / G, gx = x * cell + gap / 2, gy = y * cell + gap / 2, cs = cell - gap;
      if (inScr(VIEW.x + fx * VIEW.s, VIEW.y + fy * VIEW.s)) { bx.fillStyle = '#080b0d'; bx.fillRect(gx, gy, cs, cs); continue; }
      const t = Math.pow(Math.min(1, Math.max(0, (sum / n - 16) / 150)), .8);
      if (t < .06) { bx.fillStyle = 'rgba(120,200,200,.028)'; bx.fillRect(gx, gy, cs, cs); continue; }   // the dark room: only the faint grid
      // colour drifts cell by cell between teal and violet, never a flat region (same noise as the ninja)
      const nz = Math.sin(x * .41 + 1.3) * Math.cos(y * .33 - .7) * .5 + .5, hs = hash(x, y);
      const c = LUT[Math.round(clamp(.08 + fx * .55 + (1 - fy) * .3 + (nz - .5) * .18 + (hs - .5) * .1) * (M - 1))];   // teal bottom left → violet top right
      bx.fillStyle = css(mix(BG, c, .08 + t * .42)); bx.fillRect(gx, gy, cs, cs);   // dark tile …
      if (!glyphs) continue;
      const ch = t > .78 ? DENSE[(x * 7 + y * 3) % DENSE.length] : t > .45 ? MID[(x * 5 + y) % MID.length] : EDGE[(x * 3 + y * 7) % EDGE.length];
      bx.fillStyle = css(t > .8 ? mix(c, WHITE, (t - .8) * 2.5) : mix(BG, c, Math.min(1, .3 + t * .9)));   // … glyph as bright as the picture there
      bx.fillText(ch, gx + cs / 2, gy + cs / 2 + .5);
    }
  }
  // how much of the script has been printed after ms milliseconds: [lines, chars of the line being typed]
  const TYPE = 55, OUT = 260, PAUSE = 700, HOLD = 3200;
  const TOTAL = SCRIPT.reduce((a, [k, s]) => a + (k === 'cmd' ? s.length * TYPE + PAUSE : OUT), 0) + HOLD;
  function state(ms) {
    let t = ms;
    for (let i = 0; i < SCRIPT.length; i++) {
      const [k, s] = SCRIPT[i], d = k === 'cmd' ? s.length * TYPE + PAUSE : OUT;
      if (t < d) return [i, k === 'cmd' ? Math.min(s.length, Math.floor(t / TYPE)) : 0];
      t -= d;
    }
    return [SCRIPT.length, 0];
  }
  function frame(now) {
    if (!t0) t0 = now;
    const ms = reduce ? TOTAL - HOLD : (now - t0) % TOTAL, [li, ch] = state(ms);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, W); ctx.drawImage(body, 0, 0, W, W);
    const sx = (SCR.x0 - VIEW.x) / VIEW.s * W, sy = (SCR.y0 - VIEW.y) / VIEW.s * W, sw = (SCR.x1 - SCR.x0) / VIEW.s * W, sh = (SCR.y1 - SCR.y0) / VIEW.s * W;
    const pad = sw * .075, fs = Math.min(sw / 14.5, Math.max(7, sw / 18)), lh = fs * 1.38, rows = Math.floor((sh - pad * 1.6) / lh);
    const lines = SCRIPT.slice(0, li).map(([k, s]) => [k, s]); if (li < SCRIPT.length && SCRIPT[li][0] === 'cmd') lines.push(['cmd', SCRIPT[li][1].slice(0, ch), true]);
    const shown = lines.slice(-rows);
    ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
    ctx.font = `500 ${fs}px "Geist Mono", ui-monospace, Menlo, monospace`; ctx.textBaseline = 'top';
    ctx.shadowColor = 'rgba(151,150,255,.45)'; ctx.shadowBlur = fs * .6;
    let y = sy + pad * .9, cx = sx + pad, cy = y;
    for (const [k, s, typing] of shown) {
      let x = sx + pad;
      if (k === 'cmd') { ctx.fillStyle = C.p; ctx.fillText('>', x, y); x += ctx.measureText('> ').width; ctx.fillStyle = C.c; }
      else { x += ctx.measureText('  ').width; ctx.fillStyle = C[k]; }
      ctx.fillText(s, x, y); if (typing) { cx = x + ctx.measureText(s).width + 1; cy = y; } y += lh;
    }
    if (!(li < SCRIPT.length && SCRIPT[li][0] === 'cmd')) { ctx.fillStyle = C.p; ctx.fillText('>', sx + pad, y); cx = sx + pad + ctx.measureText('> ').width; cy = y; }
    if (reduce || Math.floor(now / 480) % 2 === 0) { ctx.shadowBlur = 0; ctx.fillStyle = C.p; ctx.fillRect(cx, cy + fs * .08, fs * .55, fs * .95); }
    ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(0,0,0,.28)';                // scanlines
    for (let yy = sy; yy < sy + sh; yy += 3) ctx.fillRect(sx, yy, sw, 1);
    ctx.restore();
    if (!reduce && seen) raf = requestAnimationFrame(frame);
  }
  const go = () => { cancelAnimationFrame(raf); paintBody(); raf = requestAnimationFrame(frame); };
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) go(); }).observe(cv);
  addEventListener('resize', () => { if (cv.clientWidth !== W) go(); });
  document.fonts && document.fonts.ready.then(go);
  paintBody(); requestAnimationFrame(frame);
})();
