/* Dewplot drawing kit: single-stroke drafting lettering and the plan symbols, all drawn in code. */
(function () {
  const C = {
    vellum: '#e8edee', under: '#d5dcde', grid: '#8fb3c4', graphite: '#3c4247', pencil: '#7d858a',
    straw: '#dcc88f', strawS: '#cfb877', grass: '#5fb168', grassS: '#3e9b57', spray: '#2fa8d0', mist: '#bfe4ef',
    hedge: '#2f5d40', hedgeHi: '#477a55', shadow: '#b8c1c3', stone: '#c3c5bf', stoneEdge: '#8e928c',
    pot: '#c96f4a', cactus: '#6f9440', spine: '#f2eee2', sun: '#f2c84b', red: '#d23b32', burnt: '#b89a5c'
  };

  // ---------- lettering guide: glyphs on a 4 wide x 6 high grid (y down) ----------
  // "x,y" points; "Ecx,cy,rx,ry,a0,a1" elliptical arc (degrees, y down); "|" starts a new stroke.
  const SRC = {
    A: '0,6 2,0 4,6|0.7,4 3.3,4',
    B: '0,6 0,0 2.3,0 E2.3,1.5,1.5,1.5,-90,90 E2.5,4.5,1.5,1.5,-90,90 0,6|0,3 2.3,3',
    C: 'E2,3,2,3,-45,-315',
    D: '0,0 0,6 1.4,6 E1.4,3,2.6,3,90,-90 0,0',
    E: '4,0 0,0 0,6 4,6|0,3 2.8,3',
    F: '4,0 0,0 0,6|0,3 2.8,3',
    G: 'E2,3,2,3,-40,-360 2.2,3',
    H: '0,0 0,6|4,0 4,6|0,3 4,3',
    I: ['0.5,0 0.5,6', 1],
    J: '4,0 4,4.2 E2,4.2,2,1.8,0,180',
    K: '0,0 0,6|4,0 0,3.8|1.4,2.7 4,6',
    L: '0,0 0,6 4,6',
    M: '0,6 0,0 2,4 4,0 4,6',
    N: '0,6 0,0 4,6 4,0',
    O: 'E2,3,2,3,0,360',
    P: '0,6 0,0 2.4,0 E2.4,1.6,1.6,1.6,-90,90 0,3.2',
    Q: 'E2,3,2,3,0,360|2.4,4.4 4.2,6.2',
    R: '0,6 0,0 2.4,0 E2.4,1.6,1.6,1.6,-90,90 0,3.2|2.2,3.2 4,6',
    S: 'E2,1.5,1.9,1.5,-20,-270 E2,4.5,2,1.5,-90,160',
    T: '0,0 4,0|2,0 2,6',
    U: '0,0 0,4 E2,4,2,2,180,0 4,0',
    V: '0,0 2,6 4,0',
    W: '0,0 1,6 2,2 3,6 4,0',
    X: '0,0 4,6|4,0 0,6',
    Y: '0,0 2,3 4,0|2,3 2,6',
    Z: '0,0 4,0 0,6 4,6',
    0: 'E2,3,1.8,3,0,360',
    1: ['0.6,1.2 1.8,0 1.8,6', 2.6],
    2: 'E2,1.8,1.9,1.8,-160,20 0,6 4,6',
    3: 'E2,1.5,1.8,1.5,-150,90 E2,4.5,2,1.5,-90,150',
    4: '3,6 3,0 0,4.2 4,4.2',
    5: '3.8,0 0.6,0 0.3,2.9 E2,4.1,1.9,1.9,-145,150',
    6: '3.4,0.1 E3.4,4.1,3.3,4,-90,-180 E2,4.2,1.9,1.8,180,540',
    7: '0,0 4,0 1.4,6',
    8: 'E2,1.5,1.7,1.5,90,450|E2,4.5,2,1.5,-90,270',
    9: 'E2,1.9,1.9,1.9,0,360 E0.6,1.9,3.3,4.1,0,90',
    '+': '2,1.5 2,4.5|0.5,3 3.5,3',
    '-': ['0.4,3 2.8,3', 3.2],
    ':': ['0.5,1.8 0.5,1.86|0.5,5.4 0.5,5.46', 1],
    '.': ['0.5,5.94 0.5,6', 1],
    ',': ['0.7,5.6 0.2,7', 1],
    '/': '0,6.2 4,-0.2',
    '?': 'E2,1.5,1.8,1.5,-160,60 2,3.6 2,4.3|2,5.94 2,6',
    '!': ['0.5,0 0.5,4.2|0.5,5.94 0.5,6', 1],
    "'": ['0.5,0 0.3,1.6', 1],
    ' ': ['', 2.2]
  };
  const GLYPHS = {};
  function parse(src) {
    const strokes = [];
    if (!src) return strokes;
    for (const part of src.split('|')) {
      const pts = [];
      for (const tok of part.trim().split(/\s+/)) {
        if (!tok) continue;
        if (tok[0] === 'E') {
          const [cx, cy, rx, ry, a0, a1] = tok.slice(1).split(',').map(Number);
          const steps = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 12));
          for (let i = 0; i <= steps; i++) {
            const a = (a0 + (a1 - a0) * i / steps) * Math.PI / 180;
            pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
          }
        } else { const [x, y] = tok.split(',').map(Number); pts.push(x, y); }
      }
      const cum = [0];
      for (let i = 2; i < pts.length; i += 2) cum.push(cum[cum.length - 1] + Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]));
      strokes.push({ pts, cum, len: cum[cum.length - 1] });
    }
    return strokes;
  }
  for (const k in SRC) {
    const v = SRC[k], src = Array.isArray(v) ? v[0] : v, w = Array.isArray(v) ? v[1] : 4;
    GLYPHS[k] = { w, strokes: parse(src) };
  }
  const CAP = 0.72, SP = 0.35;
  function glyph(ch) { return GLYPHS[ch] || GLYPHS[' ']; }
  function measure(str, em) {
    str = String(str).toUpperCase();
    const u = em * CAP / 6; let w = 0;
    for (let i = 0; i < str.length; i++) w += glyph(str[i]).w * u + (i < str.length - 1 ? SP * em : 0);
    return w;
  }
  function strokeCount(str) { let n = 0; for (const ch of String(str).toUpperCase()) n += glyph(ch).strokes.length; return n; }
  // Draw lettering. y is the baseline (bottom of the caps). o: { align, color, alpha, t (draw-on clock, s), lw }
  function text(ctx, str, x, y, em, o) {
    o = o || {};
    str = String(str).toUpperCase();
    const u = em * CAP / 6, w = measure(str, em);
    let px = o.align === 'center' ? x - w / 2 : (o.align === 'right' ? x - w : x);
    const top = y - 6 * u;
    ctx.save();
    ctx.strokeStyle = o.color || C.graphite;
    ctx.globalAlpha *= (o.alpha === undefined ? 1 : o.alpha);
    ctx.lineWidth = o.lw || Math.max(1.1, 0.11 * em);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    let si = 0;
    const per = 0.04;
    for (const ch of str) {
      const gl = glyph(ch);
      for (const s of gl.strokes) {
        let frac = 1;
        if (o.t !== undefined) frac = Math.max(0, Math.min(1, (o.t - si * per) / per));
        si++;
        if (frac <= 0) continue;
        const p = s.pts, lim = s.len * frac;
        ctx.moveTo(px + p[0] * u, top + p[1] * u);
        for (let i = 2; i < p.length; i += 2) {
          const k = i >> 1;
          if (s.cum[k] <= lim) ctx.lineTo(px + p[i] * u, top + p[i + 1] * u);
          else {
            const seg = s.cum[k] - s.cum[k - 1], f = seg > 0 ? (lim - s.cum[k - 1]) / seg : 0;
            ctx.lineTo(px + (p[i - 2] + (p[i] - p[i - 2]) * f) * u, top + (p[i - 1] + (p[i + 1] - p[i - 1]) * f) * u);
            break;
          }
        }
      }
      px += gl.w * u + SP * em;
    }
    ctx.stroke();
    ctx.restore();
    return w;
  }
  // Fit text inside a width by shrinking the size.
  function fitEm(str, em, maxW) { const w = measure(str, em); return w > maxW ? em * maxW / w : em; }
  // Word-wrap into lines no wider than maxW.
  function wrap(str, em, maxW) {
    const words = String(str).split(' '), lines = [];
    let cur = '';
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w;
      if (measure(t, em) > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  // ---------- marker fill ----------
  function jitter() {
    const m = Math.random() < 0.5 ? 3 : 4, ks = [];
    for (let i = 0; i < m; i++) ks.push({ k: (i + 0.5) / m * 2 + (Math.random() - 0.5) * 0.12, e0: -1 + Math.random() * 4, e1: -1 + Math.random() * 4 });
    const r = []; for (let i = 0; i < 4; i++) r.push(-0.5 + Math.random() * 1.5);
    return { ks, r };
  }
  function marker(ctx, x, y, c, base, streak, J, alpha) {
    if (alpha <= 0) return;
    const a0 = ctx.globalAlpha;
    ctx.globalAlpha = a0 * 0.85 * alpha; ctx.fillStyle = base;
    ctx.fillRect(x - J.r[0], y - J.r[1], c + J.r[0] + J.r[2], c + J.r[1] + J.r[3]);
    ctx.globalAlpha = a0 * 0.3 * alpha; ctx.strokeStyle = streak; ctx.lineWidth = 0.32 * c; ctx.lineCap = 'round';
    ctx.beginPath();
    const cap = 0.16 * c;
    for (const s of J.ks) {
      const k = s.k * c; let x0, y0, x1, y1;
      if (k <= c) { x0 = 0; y0 = k; x1 = k; y1 = 0; } else { x0 = k - c; y0 = c; x1 = c; y1 = k - c; }
      const len = Math.hypot(x1 - x0, y1 - y0), b0 = cap - s.e0, b1 = cap - s.e1;
      if (len - b0 - b1 < 2) continue;
      const ux = (x1 - x0) / len, uy = (y1 - y0) / len;
      ctx.moveTo(x + x0 + ux * b0, y + y0 + uy * b0); ctx.lineTo(x + x1 - ux * b1, y + y1 - uy * b1);
    }
    ctx.stroke();
    ctx.globalAlpha = a0;
  }

  // ---------- plan symbols ----------
  function shrubJ() {
    const k = 5 + ((Math.random() * 3) | 0), a0 = Math.random() * Math.PI * 2, r = [];
    for (let i = 0; i < k; i++) r.push(0.9 + Math.random() * 0.2);
    return { k, a0, r };
  }
  function shrubPath(ctx, cx, cy, R, J) {
    ctx.beginPath();
    ctx.moveTo(cx + R * 0.62, cy); ctx.arc(cx, cy, R * 0.62, 0, Math.PI * 2);
    for (let i = 0; i < J.k; i++) {
      const a = J.a0 + i * Math.PI * 2 / J.k, rl = R * 0.42 * J.r[i], d = R - rl;
      const lx = cx + Math.cos(a) * d, ly = cy + Math.sin(a) * d;
      ctx.moveTo(lx + rl, ly); ctx.arc(lx, ly, rl, 0, Math.PI * 2);
    }
  }
  function hedge(ctx, cx, cy, c, J) {
    const R = 0.43 * c;
    ctx.fillStyle = C.shadow; shrubPath(ctx, cx + 0.08 * c, cy + 0.08 * c, R, J); ctx.fill();
    ctx.fillStyle = C.hedge; shrubPath(ctx, cx, cy, R, J); ctx.fill();
    // lighter lobes on the upper left, where the light comes from
    ctx.fillStyle = C.hedgeHi;
    ctx.beginPath();
    for (let i = 0; i < J.k; i++) {
      const a = J.a0 + i * Math.PI * 2 / J.k;
      const dx = Math.cos(a), dy = Math.sin(a);
      if (dx + dy > -0.6) continue;
      const rl = R * 0.3 * J.r[i], d = R - R * 0.42 * J.r[i];
      const lx = cx + dx * d - 0.02 * c, ly = cy + dy * d - 0.02 * c;
      ctx.moveTo(lx + rl, ly); ctx.arc(lx, ly, rl, 0, Math.PI * 2);
    }
    ctx.moveTo(cx - R * 0.18 + R * 0.24, cy - R * 0.2); ctx.arc(cx - R * 0.18, cy - R * 0.2, R * 0.24, 0, Math.PI * 2);
    ctx.fill();
    // plan centre mark
    ctx.strokeStyle = C.hedge; ctx.lineWidth = Math.max(1, c * 0.03); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - c * 0.06, cy); ctx.lineTo(cx + c * 0.06, cy); ctx.moveTo(cx, cy - c * 0.06); ctx.lineTo(cx, cy + c * 0.06); ctx.stroke();
  }
  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function stone(ctx, cx, cy, c, n, exact, J) {
    const s = 0.78 * c, r = 0.12 * c, x = cx - s / 2, y = cy - s / 2;
    ctx.fillStyle = C.shadow; rrect(ctx, x + 0.08 * c, y + 0.08 * c, s, s, r); ctx.fill();
    ctx.fillStyle = C.stone; rrect(ctx, x, y, s, s, r); ctx.fill();
    ctx.save(); rrect(ctx, x, y, s, s, r); ctx.clip();
    ctx.globalAlpha = 0.22; ctx.strokeStyle = C.stoneEdge; ctx.lineWidth = 0.22 * c; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + s * 0.1, y + s * (0.55 + J.r[0] * 0.05)); ctx.lineTo(x + s * (0.55 + J.r[1] * 0.05), y + s * 0.1);
    ctx.moveTo(x + s * 0.45, y + s * 0.95); ctx.lineTo(x + s * 0.95, y + s * (0.45 + J.r[2] * 0.05)); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = C.stoneEdge; ctx.lineWidth = 1.5; rrect(ctx, x, y, s, s, r); ctx.stroke();
    if (n >= 0) {
      const em = 0.46 * c / 0.72;
      text(ctx, String(n), cx, cy + 0.23 * c, em, { align: 'center', color: C.graphite, lw: Math.max(1.6, 0.075 * c) });
      if (exact) {
        ctx.strokeStyle = C.graphite; ctx.lineWidth = Math.max(1.3, 0.045 * c); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const tx = x + s - 0.1 * c, ty = y + 0.11 * c;
        ctx.beginPath(); ctx.moveTo(tx - 0.07 * c, ty); ctx.lineTo(tx - 0.025 * c, ty + 0.05 * c); ctx.lineTo(tx + 0.07 * c, ty - 0.06 * c); ctx.stroke();
      }
    }
  }
  function cactus(ctx, cx, cy, c, wet, wob) {
    ctx.fillStyle = C.shadow; ctx.beginPath(); ctx.arc(cx + 0.08 * c, cy + 0.08 * c, 0.35 * c, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(cx + wob, cy);
    ctx.fillStyle = C.pot; ctx.beginPath(); ctx.arc(0, 0, 0.35 * c, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(60,66,71,0.18)'; ctx.beginPath(); ctx.arc(0, 0, 0.285 * c, 0, Math.PI * 2); ctx.fill();
    const sc = 1 - 0.15 * wet; ctx.rotate(wet * 12 * Math.PI / 180); ctx.scale(sc, sc);
    const R = 0.25 * c, r = 0.17 * c;
    ctx.fillStyle = C.cactus; ctx.beginPath();
    for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + i * Math.PI / 6, rr = i % 2 ? r : R; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.hedge; ctx.globalAlpha *= 0.45; ctx.lineWidth = Math.max(1, 0.025 * c);
    ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R * 0.92, Math.sin(a) * R * 0.92); } ctx.stroke();
    ctx.globalAlpha /= 0.45;
    ctx.fillStyle = C.spine;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 3;
      for (const f of [0.55, 0.85]) { ctx.beginPath(); ctx.arc(Math.cos(a) * R * f, Math.sin(a) * R * f, Math.max(0.8, 0.022 * c), 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  function sprinkler(ctx, cx, cy, c, rot, scale) {
    const r = 0.30 * c * scale;
    if (r <= 0.5) return;
    ctx.fillStyle = C.vellum; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.spray;
    for (const q of [0, Math.PI]) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, rot + q, rot + q + Math.PI / 2); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = C.graphite; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = C.graphite; ctx.beginPath(); ctx.arc(cx, cy, Math.max(1.2, r * 0.12), 0, Math.PI * 2); ctx.fill();
  }
  function stake(ctx, cx, cy, c, J) {
    const s = 0.15 * c;
    ctx.strokeStyle = C.pencil; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - s + J.r[0], cy - s + J.r[1]); ctx.lineTo(cx + s + J.r[2], cy + s - J.r[0]);
    ctx.moveTo(cx + s - J.r[1], cy - s + J.r[3]); ctx.lineTo(cx - s + J.r[3], cy + s + J.r[2]);
    ctx.stroke();
  }
  // wobbly red-pencil ring
  function redRing(ctx, cx, cy, r, ph, color) {
    ctx.strokeStyle = color || C.red; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    const a0 = ph * 6.28, steps = 40;
    for (let i = 0; i <= steps + 4; i++) {
      const a = a0 + i / steps * Math.PI * 2, rr = r * (1 + 0.06 * Math.sin(3 * a + ph * 9) + 0.025 * i / steps);
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  function sun(ctx, cx, cy, r) {
    ctx.strokeStyle = C.graphite; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.moveTo(cx + Math.cos(a) * (r + 2.5), cy + Math.sin(a) * (r + 2.5)); ctx.lineTo(cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6)); }
    ctx.stroke();
    ctx.globalAlpha *= 0.9; ctx.fillStyle = C.sun; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha /= 0.9;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.globalAlpha *= 0.3; ctx.strokeStyle = '#d9a92e'; ctx.lineWidth = r * 0.6;
    ctx.beginPath(); ctx.moveTo(cx - r, cy + r * 0.3); ctx.lineTo(cx + r * 0.3, cy - r); ctx.moveTo(cx - r * 0.2, cy + r); ctx.lineTo(cx + r, cy - r * 0.2); ctx.stroke();
    ctx.restore();
  }

  window.DewDraw = { C, text, measure, fitEm, wrap, strokeCount, jitter, marker, shrubJ, hedge, stone, cactus, sprinkler, stake, redRing, sun, rrect };
})();
