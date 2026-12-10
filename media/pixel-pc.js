/* FAQ art: the on-call computer redrawn in the ninja's glyph tiles: dark tile, glyph as bright as the picture,
   colour drifting cell by cell between teal and violet,
   its screen running wtfcode for real: watch → run all → review. */
(() => {
  const cv = document.getElementById('pc'); if (!cv || typeof ONCALL_PX === 'undefined' || typeof GN === 'undefined') return;
  const N = ONCALL_PX.n, LUM = Uint8Array.from(atob(ONCALL_PX.data), c => c.charCodeAt(0));
  const VIEW = { x: .02, y: .04, s: .93 };                           // the whole computer in frame, centred: monitor, keyboard, mug and mouse
  const SCR = { x0: .302, x1: .623, t0: .152, t1: .168, b0: .468, b1: .482 };   // the CRT glass as drawn in 3/4 view: top and bottom edges slope down to the right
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
  const scr = document.createElement('canvas'), sx2 = scr.getContext('2d');   // the flat terminal, before it is warped onto the glass
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, dpr = 1, seen = false, t0 = 0, raf = 0;
  const edge = fx => { const k = (fx - SCR.x0) / (SCR.x1 - SCR.x0); return [SCR.t0 + (SCR.t1 - SCR.t0) * k, SCR.b0 + (SCR.b1 - SCR.b0) * k]; };
  const inScr = (fx, fy) => {
    if (fx < SCR.x0 || fx > SCR.x1) return false;
    const [y0, y1] = edge(fx); if (fy < y0 || fy > y1) return false;
    const r = .03, cx = Math.min(fx - SCR.x0, SCR.x1 - fx), cy = Math.min(fy - y0, y1 - fy);
    return !(cx < r && cy < r && Math.hypot(r - cx, r - cy) > r);
  };
  function paintBody() {
    W = cv.clientWidth; dpr = Math.min(2, devicePixelRatio || 1);
    for (const c of [cv, body]) { c.width = Math.round(W * dpr); c.height = Math.round(W * dpr); }
    bx.setTransform(dpr, 0, 0, dpr, 0, 0); bx.clearRect(0, 0, W, W);
    // the picture is resampled to cells big enough to carry a glyph, like the ninja's
    const G = W >= 420 ? 60 : 48, k = N / G, cell = W / G, gap = cell > 6 ? 1 : .6, glyphs = cell >= 6;
    bx.font = `700 ${Math.round(cell * .76)}px "Geist Mono", ui-monospace, Menlo, monospace`; bx.textAlign = 'center'; bx.textBaseline = 'middle';
    // brightness of every cell first, so the glass can follow the picture's own dark glass
    const TT = new Float32Array(G * G);
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      let sum = 0, n = 0;
      const sy0 = Math.floor((VIEW.y + y / G * VIEW.s) * N), sy1 = Math.max(sy0 + 1, Math.floor((VIEW.y + (y + 1) / G * VIEW.s) * N)), sx0 = Math.floor((VIEW.x + x / G * VIEW.s) * N), sx1 = Math.max(sx0 + 1, Math.floor((VIEW.x + (x + 1) / G * VIEW.s) * N));
      for (let yy = sy0; yy < sy1; yy++) for (let xx = sx0; xx < sx1; xx++) { sum += LUM[yy * N + xx]; n++; }
      TT[y * G + x] = Math.pow(Math.min(1, Math.max(0, (sum / n - 16) / 150)), .8);
    }
    // glass = the screen area plus every dark cell joined to it inside the bezel, so no dim band is left between screen and bezel
    const GL = new Uint8Array(G * G), Q = [];
    const src = (x, y) => [VIEW.x + (x + .5) / G * VIEW.s, VIEW.y + (y + .5) / G * VIEW.s];
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const [fx, fy] = src(x, y); if (inScr(fx, fy)) { GL[y * G + x] = 1; Q.push(y * G + x); } }
    while (Q.length) { const i = Q.pop(), x = i % G, y = (i / G) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= G || ny >= G) continue;
        const j = ny * G + nx; if (GL[j] || TT[j] > .25) continue; const [fx, fy] = src(nx, ny);
        if (fx < SCR.x0 - .02 || fx > SCR.x1 + .02 || fy < SCR.t0 - .02 || fy > SCR.b1 + .05) continue;
        GL[j] = 1; Q.push(j); } }
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      let sum = 0, n = 0;
      const sy0 = Math.floor((VIEW.y + y / G * VIEW.s) * N), sy1 = Math.max(sy0 + 1, Math.floor((VIEW.y + (y + 1) / G * VIEW.s) * N)), sx0 = Math.floor((VIEW.x + x / G * VIEW.s) * N), sx1 = Math.max(sx0 + 1, Math.floor((VIEW.x + (x + 1) / G * VIEW.s) * N));
      for (let yy = sy0; yy < sy1; yy++) for (let xx = sx0; xx < sx1; xx++) { sum += LUM[yy * N + xx]; n++; }
      const fx = (x + .5) / G, fy = (y + .5) / G, gx = x * cell + gap / 2, gy = y * cell + gap / 2, cs = cell - gap;
      if (GL[y * G + x]) { bx.fillStyle = '#080b0d'; bx.fillRect(gx, gy, cs, cs); continue; }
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
    // the terminal is laid out flat on its own canvas, then warped onto the glass strip by strip,
    // so every line tilts and grows exactly like the CRT in the picture (top and bottom edges slope differently)
    const toX = f => (f - VIEW.x) / VIEW.s * W, toY = f => (f - VIEW.y) / VIEW.s * W;
    const X0 = toX(SCR.x0), X1 = toX(SCR.x1), T0 = toY(SCR.t0), T1 = toY(SCR.t1), B0 = toY(SCR.b0), B1 = toY(SCR.b1);
    const sw = X1 - X0, sh = ((B0 - T0) + (B1 - T1)) / 2;
    if (scr.width !== Math.round(sw * dpr) || scr.height !== Math.round(sh * dpr)) { scr.width = Math.round(sw * dpr); scr.height = Math.round(sh * dpr); }
    sx2.setTransform(dpr, 0, 0, dpr, 0, 0); sx2.clearRect(0, 0, sw, sh);
    const padX = sw * .08, padY = sh * .08, ROWS = 8, LINE = (sh - padY * 2) / ROWS;
    const LONG = Math.max(...SCRIPT.map(([, s]) => s.length)) + 2;
    let fs = LINE * .7; sx2.font = `600 ${fs}px "Geist Mono", ui-monospace, Menlo, monospace`;
    const fit = (sw - padX * 2) / (sx2.measureText('M').width * LONG); if (fit < 1) fs *= fit;
    sx2.font = `600 ${fs}px "Geist Mono", ui-monospace, Menlo, monospace`; sx2.textBaseline = 'middle';
    const cw = sx2.measureText('M').width;
    const lines = SCRIPT.slice(0, li).map(([k, s]) => [k, s]); if (li < SCRIPT.length && SCRIPT[li][0] === 'cmd') lines.push(['cmd', SCRIPT[li][1].slice(0, ch), true]);
    const prompt = !(li < SCRIPT.length && SCRIPT[li][0] === 'cmd');
    const shown = lines.slice(-(prompt ? ROWS - 1 : ROWS));
    sx2.shadowColor = 'rgba(151,150,255,.35)'; sx2.shadowBlur = fs * .4;
    let y = padY + LINE / 2, cx = padX, cy = y;
    for (const [k, s, typing] of shown) {
      const lead = k === 'cmd' ? '> ' : '  ';
      sx2.fillStyle = k === 'cmd' ? C.p : C[k]; sx2.fillText(lead, padX, y);
      sx2.fillStyle = k === 'cmd' ? C.c : C[k]; sx2.fillText(s, padX + 2 * cw, y);
      if (typing) { cx = padX + (2 + s.length) * cw + 1; cy = y; } y += LINE;
    }
    if (prompt) { sx2.fillStyle = C.p; sx2.fillText('>', padX, y); cx = padX + 2 * cw; cy = y; }
    if (reduce || Math.floor(now / 480) % 2 === 0) { sx2.shadowBlur = 0; sx2.fillStyle = C.p; sx2.fillRect(cx, cy - fs * .45, cw * .9, fs * .9); }
    sx2.shadowBlur = 0; sx2.fillStyle = 'rgba(0,0,0,.28)';                     // scanlines, warped with the text
    for (let yy = 0; yy < sh; yy += 3) sx2.fillRect(0, yy, sw, 1);
    // warp: each 1px column of the flat screen is stretched between the glass's top and bottom edge at that x
    const STEP = 1, srcK = scr.width / sw;
    for (let u = 0; u < sw; u += STEP) {
      const k = u / sw, top = T0 + (T1 - T0) * k, bot = B0 + (B1 - B0) * k;
      ctx.drawImage(scr, u * srcK, 0, STEP * srcK, scr.height, X0 + u, top, STEP + .5, bot - top);
    }
    if (!reduce && seen) raf = requestAnimationFrame(frame);
  }
  const go = () => { cancelAnimationFrame(raf); paintBody(); raf = requestAnimationFrame(frame); };
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) go(); }).observe(cv);
  addEventListener('resize', () => { if (cv.clientWidth !== W) go(); });
  document.fonts && document.fonts.ready.then(go);
  paintBody(); requestAnimationFrame(frame);
})();
