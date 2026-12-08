/* Glyph-cell painter + chibi ninja, shared by the landing and the scroll story.
   Look taken from the octopus reference:
   - every cell is a solid tile (the "pixel"); the glyph is only texture on top
   - colour drifts cell by cell between teal and violet, never flat regions
   - dense glyphs inside (8 X # % @), light ones on the rim (: ; ! t o)
   - a few inverted highlight cells, loose tiles breaking off the edge */
const GN = (() => {
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  // 2 families only: teal → violet. The in-between steps exist only as a blend between them.
  const STOPS = ['#2dd4bf', '#2fc7cc', '#45b2df', '#6e9cf0', '#9089f8', '#a78bfa', '#b392fb'].map(hex);
  const BG = [4, 6, 7], WHITE = [255, 255, 255];
  const N = 64, LUT = [], DIM = [], TILE = [], TILE_DEEP = [], TILE_EDGE = [], HI = [];
  for (let i = 0; i < N; i++) {
    const p = (i / (N - 1)) * (STOPS.length - 1), a = Math.floor(p), f = p - a;
    const c = mixc(STOPS[a], STOPS[Math.min(a + 1, STOPS.length - 1)], f);
    LUT.push(rgb(c)); DIM.push(rgb(mixc(BG, c, .72)));
    TILE.push(rgb(mixc(BG, c, .30))); TILE_DEEP.push(rgb(mixc(BG, c, .2)));
    TILE_EDGE.push(rgb(mixc(BG, c, .14))); HI.push(rgb(mixc(c, WHITE, .38)));
  }
  const DENSE = '8X#%@8#X%S@8';
  const EDGE = ':;!to`t:o;';
  const FAM = { A: .1, A2: .16, B: .84, B2: .92, M: .58, M2: .54 };      // where each family sits on the teal→violet ramp
  const DEEP = { A2: true, B2: true, M2: true };

  // cell painter. key = palette key the canvas pixel snapped to.
  function paint(ctx, key, x, y, cell, a, edge, s, gi, t) {
    const gx = x * cell, gy = y * cell, cx = gx + cell / 2, cy = gy + cell / 2, in1 = cell > 11 ? 1.5 : 1;
    if (key === 'W' && cell < 8) { ctx.fillStyle = '#effffc'; ctx.fillRect(gx + .5, gy + .5, cell - 1, cell - 1); return; }
    if (key === 'W') {                                    // eyes, blade: pale tile, dark glyph
      ctx.fillStyle = '#effffc'; ctx.fillRect(gx + in1, gy + in1, cell - in1 * 2, cell - in1 * 2);
      ctx.fillStyle = '#062a26'; ctx.fillText(DENSE[gi % DENSE.length], cx, cy); return;
    }
    const base = FAM[key];
    const n = Math.sin(x * .41 + t * .55 + s * 3) * Math.cos(y * .33 - t * .4) * .5 + .5;
    const sp = key[0] === 'M' ? .12 : .5, idx = Math.round(clamp(base + (n - .5) * sp + (s - .5) * (key[0] === 'M' ? .06 : .18)) * (N - 1));
    if (cell < 8) {                                       // far away: glyphs are too small to read, so the cell is a solid pixel
      if (a < .5 && s > .6) return;
      ctx.fillStyle = DEEP[key] ? DIM[idx] : LUT[idx]; ctx.fillRect(gx + .5, gy + .5, cell - 1, cell - 1); return;
    }
    if (a < .5 || (edge && s > .85)) {                                 // the rim: sparse, faint, light glyphs
      if (s > .7 && a < .35) return;                      // holes so the outline frays
      ctx.fillStyle = TILE_EDGE[idx]; ctx.fillRect(gx + in1, gy + in1, cell - in1 * 2, cell - in1 * 2);
      ctx.fillStyle = DIM[idx]; ctx.fillText(EDGE[gi % EDGE.length], cx, cy); return;
    }
    if (s < .018) {                                        // highlight: inverted cell
      ctx.fillStyle = HI[idx]; ctx.fillRect(gx + in1, gy + in1, cell - in1 * 2, cell - in1 * 2);
      ctx.fillStyle = '#0b2b33'; ctx.fillText(DENSE[gi % DENSE.length], cx, cy); return;
    }
    const deep = DEEP[key];
    ctx.fillStyle = deep ? TILE_DEEP[idx] : TILE[idx]; ctx.fillRect(gx + in1, gy + in1, cell - in1 * 2, cell - in1 * 2);
    ctx.fillStyle = deep ? DIM[idx] : LUT[idx]; ctx.fillText(DENSE[gi % DENSE.length], cx, cy);
  }
  // a stray tile that broke off the figure (particles, ambient sparkles)
  function loose(ctx, px, py, cell, s, ch, alpha) {
    const idx = Math.round(clamp(s) * (N - 1)), in1 = cell > 11 ? 1.5 : 1;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = TILE_EDGE[idx]; ctx.fillRect(px - cell / 2 + in1, py - cell / 2 + in1, cell - in1 * 2, cell - in1 * 2);
    ctx.fillStyle = DIM[idx]; ctx.fillText(ch, px, py); ctx.globalAlpha = 1;
  }
  // faint tile grid behind everything, like the dark squares in the reference
  function grid(cols, rows, cell, dpr) {
    const c = document.createElement('canvas'); c.width = cols * cell * dpr; c.height = rows * cell * dpr;
    const g = c.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = 'rgba(120,200,200,.028)';
    const in1 = cell > 11 ? 1.5 : 1;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) g.fillRect(x * cell + in1, y * cell + in1, cell - in1 * 2, cell - in1 * 2);
    return c;
  }

  /* ---------- chibi ninja ----------
     Same pose skeleton as before (h, n, p, elbows, hands, knees, feet; feet at y=0),
     but the body is squashed to ~70% and the head is big and round: ~40% of the height.
     Scarf tails trail from the back of the head like the octopus tentacles. */
  const BS = .7;
  const sc = p => [p[0] * BS, p[1] * BS];
  function headC(P) {
    const n = sc(P.n), dx = P.h[0] - P.n[0], dy = P.h[1] - P.n[1], L = Math.hypot(dx, dy) || 1;
    return [n[0] + dx / L * 34, n[1] + dy / L * 34];
  }
  function draw(g, P, t, COL, o = {}) {
    const R = 40, H = headC(P);
    const n = sc(P.n), p = sc(P.p), le = sc(P.le), lh = sc(P.lh), re = sc(P.re), rh = sc(P.rh), lk = sc(P.lk), lf = sc(P.lf), rk = sc(P.rk), rf = sc(P.rf);
    const L = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.lineTo(...q); g.stroke(); };
    g.lineCap = 'round'; g.lineJoin = 'round';
    // scarf tails: thick at the knot, thin and curling at the tip
    for (let k = 0; k < 2; k++) {
      let px = H[0] - R * .82, py = H[1] - 2 + k * 9;
      for (let i = 1; i <= 15; i++) {
        const nx = H[0] - R * .82 - i * 8.5 - k * 4, ny = H[1] - 2 + k * 9 + i * 2.2 + Math.sin(t * 2.6 - i * .45 + k * 1.3) * (i * 1.25);
        g.strokeStyle = k ? COL.B2 : COL.B; g.lineWidth = Math.max(3, 17 - i * 1.0); g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny;
      }
    }
    L([p, lk, lf], 22, COL.A2); L([n, le, lh], 18, COL.A2);              // far limbs, in shadow
    L([n, p], 50, COL.A);                                                  // stubby torso
    g.fillStyle = COL.A; g.beginPath(); g.ellipse((n[0] + p[0]) / 2, (n[1] + p[1]) / 2 + 6, 30, 26, 0, 0, 7); g.fill();
    L([[p[0] - 26, p[1] - 8], [p[0] + 26, p[1] - 8]], 11, COL.B2);       // sash
    L([p, rk, rf], 22, COL.A);
    g.fillStyle = COL.A; g.fillRect(rf[0] - 4, rf[1] - 10, 22, 10); g.fillStyle = COL.A2; g.fillRect(lf[0] - 4, lf[1] - 10, 22, 10);
    L([n, re, rh], 18, COL.A); g.fillStyle = COL.A; g.beginPath(); g.arc(rh[0], rh[1], 11, 0, 7); g.fill();
    if (o.blade != null) {                                                 // katana for the landing hero
      const a = o.blade; g.strokeStyle = COL.W; g.lineWidth = 6; g.beginPath(); g.moveTo(rh[0], rh[1]); g.lineTo(rh[0] + Math.cos(a) * 150, rh[1] + Math.sin(a) * 150); g.stroke();
    }
    // big round head (hood), mask band with the eye slit
    g.fillStyle = COL.A; g.beginPath(); g.arc(H[0], H[1], R, 0, 7); g.fill();
    g.fillStyle = COL.A2; g.beginPath(); g.arc(H[0] - 6, H[1] + 6, R * .92, .6, 2.6); g.fill();   // jaw in shadow
    g.fillStyle = COL.B; g.fillRect(H[0] - R - 4, H[1] - 14, R * 2 + 8, 24);
    g.fillStyle = COL.B2; g.fillRect(H[0] - R - 10, H[1] - 12, 16, 20);                           // knot
    const lk2 = (o.look || 0) * 6;
    g.fillStyle = COL.W; g.fillRect(H[0] - 4 + lk2, H[1] - 9, 16, 11); g.fillRect(H[0] + 18 + lk2, H[1] - 9, 16, 11);
  }
  return { paint, loose, grid, draw, headC, LUT, N };
})();
