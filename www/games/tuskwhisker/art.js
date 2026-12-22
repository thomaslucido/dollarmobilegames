/* Tuskwhisker art. Everything is drawn here in code. Characters use a 100-unit square with the
   origin in the middle; the caller translates and scales the context. */
(function (root) {
  const C = {
    wall: '#a3195b', scallop: '#8c1250', ink: '#2c2350', gold: '#f2b632', light: '#fbf3e2', dark: '#f3dfd3', inlay: '#e3bfae',
    jade: '#2bb3a6', ray: '#5fd0bf', ele: '#8494bd', eleDark: '#6f7fa8', pink: '#f08aa0', cream: '#fffaf0',
    wear: '#4a3580', orange: '#f47b20', blue: '#1f5fd0', tail: '#138a6b', danger: '#d3203a', plum: '#5b2a86', deep: '#0f7468'
  };
  const TAU = Math.PI * 2;
  /* paths are parsed once and kept. Poses are snapped to small steps so the cache stays small. */
  let cache = new Map();
  const P = (d) => { let p = cache.get(d); if (!p) { if (cache.size > 3000) cache = new Map(); p = new Path2D(d); cache.set(d, p); } return p; };
  const snap = (v, n) => Math.round((v || 0) * n) / n;
  let c = null;                                   // the context being drawn on
  const LW = 4;                                   // outline weight in units
  const shape = (d, fill, lw) => { const p = typeof d === 'string' ? P(d) : d; if (fill) { c.fillStyle = fill; c.fill(p); } if (lw !== 0) { c.lineWidth = lw || LW; c.strokeStyle = C.ink; c.stroke(p); } };
  const oval = (x, y, rx, ry, fill, lw, rot) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw !== 0) { c.lineWidth = lw || LW; c.strokeStyle = C.ink; c.stroke(); } };
  const line = (d, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.stroke(typeof d === 'string' ? P(d) : d); };
  const at = (x, y, rot, sx, sy, f) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy === undefined ? sx : sy); f(); c.restore(); };
  const use = (ctx) => { c = ctx; c.lineJoin = 'round'; c.lineCap = 'round'; };
  const shadow = (rx, y, a) => { c.fillStyle = `rgba(44,35,80,${a === undefined ? 0.17 : a})`; c.beginPath(); c.ellipse(0, y, rx, rx * 0.24, 0, 0, TAU); c.fill(); };
  /* outlined tube: trunks and necks */
  const tube = (pts, w, col) => {
    const go = () => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 6) c.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5]); };
    go(); c.strokeStyle = C.ink; c.lineWidth = w + LW * 2; c.stroke(); go(); c.strokeStyle = col; c.lineWidth = w; c.stroke();
  };

  /* ---------- evening wear ---------- */
  function topHat() {                             // sits with its brim on 0,0
    shape('M-13 -1L-15.5 -24C-7 -27 7 -27 15.5 -24L13 -1Z', C.wear, 3.6);
    shape('M-14.2 -9L-13 -1H13L14.2 -9C7 -6.5 -7 -6.5 -14.2 -9Z', C.orange, 3);
    shape('M-23 0C-13 -5 13 -5 23 0C21 5.5 -21 5.5 -23 0Z', C.wear, 3.6);
  }
  function plume(t) {                             // headband: 0,0 is the middle of the brow
    at(6, -6, 0.12 + t * 0.08, 1, 1, () => {
      shape('M0 0C-13 -9 -12 -28 2 -34C16 -30 15 -9 4 1Z', C.pink, 3.4);
      line('M1 -2C1 -12 2 -20 3 -26M2 -12L-4 -17M2 -12L9 -18', C.cream, 2.4);
    });
    shape('M-19 1C-10 -6 10 -6 19 1L19 7C10 0 -10 0 -19 7Z', C.orange, 3);
    oval(4, -2.5, 5.2, 5.2, C.gold, 3);
  }
  function bow(s) { at(0, 0, 0, s, s, () => { shape('M0 0C-8 -11 -17 -11 -18 -8C-19 -3 -19 4 -18 9C-17 11 -8 10 0 0C8 -11 17 -11 18 -8C19 -3 19 4 18 9C17 11 8 10 0 0Z', C.orange, 3.4); oval(0, 0, 4.6, 5.2, C.orange, 3); }); }
  function pearls(pts, r) { for (const p of pts) oval(p[0], p[1], r, r, C.cream, 2.2); }

  /* one worried eye. look is a unit-ish vector, wide 0..1 opens it, blink 0..1 closes it */
  function eye(x, y, r, look, wide, blink, lashes) {
    if (blink > 0.6) { line(`M${x - r} ${y}Q${x} ${y + r * 0.7} ${x + r} ${y}`, C.ink, 3.2); return; }
    const R = r * (1 + wide * 0.28), p = r * (0.5 - wide * 0.13);
    if (lashes) line(`M${x - R * 0.8} ${y - R * 0.7}l-3.4 -3.6M${x} ${y - R}v-4.6M${x + R * 0.8} ${y - R * 0.7}l3.4 -3.6`, C.ink, 2.4);
    oval(x, y, R, R, C.cream, 3.2);
    oval(x + look.x * (R - p - 1), y + look.y * (R - p - 1), p, p, C.ink, 0);
  }

  /* ---------- elephant ----------
     o: face 0 up 1 right 2 down 3 left, outfit 0-3, sway -1..1, look {x,y}, scare 0..1, run (phase or null),
        blink 0..1, hatOff (true while the hat is in the air) */
  function elephant(ctx, o) {
    use(ctx);
    o = { ...o, sway: snap(o.sway, 12), scare: snap(o.scare, 8), run: o.run === null || o.run === undefined ? null : snap(o.run % TAU, 3) };
    const side = o.face === 1 || o.face === 3;
    if (o.face === 3) { c.save(); c.scale(-1, 1); o = { ...o, look: { x: -o.look.x, y: o.look.y } }; elephantSide(o); c.restore(); }
    else if (side) elephantSide(o); else if (o.face === 0) elephantBack(o); else elephantFront(o);
  }
  const legs = (o, i) => (o.run === null || o.run === undefined ? 0 : Math.sin(o.run + i * Math.PI) );

  function ears(o, inner) {
    const f = o.scare * 0.2 + o.sway * 0.05;
    for (const s of [-1, 1]) at(s * 15, -14, s * -f, s * (1 + o.scare * 0.14), 1 + o.scare * 0.06, () => {
      shape('M-1 -8C7 -20 27 -17 30 -1C32 14 25 31 14 33C6 35 0 27 -2 18Z', C.eleDark);
      if (inner) shape('M3 -2C10 -10 21 -8 23 2C24 13 19 24 13 25C8 26 4 21 2 15Z', C.pink, 0);
    });
  }
  function elephantFront(o) {
    const a = legs(o, 0), b = legs(o, 1), look = o.look, w = o.scare;
    // small round body, big worried head
    for (const [x, k] of [[-13, a], [13, b]]) shape(`M${x - 9} ${22}V${37 - Math.max(0, k) * 7}Q${x - 9} ${42 - Math.max(0, k) * 7} ${x - 4} ${42 - Math.max(0, k) * 7}H${x + 4}Q${x + 9} ${42 - Math.max(0, k) * 7} ${x + 9} ${37 - Math.max(0, k) * 7}V22Z`, C.eleDark);
    oval(0, 21, 26, 16, C.ele);
    if (o.outfit === 2) { shape('M-12 12L0 36L12 12Z', C.cream, 2.6); }
    ears(o, true);
    // tusks behind the trunk
    for (const s of [-1, 1]) at(s, 0, 0, s, 1, () => shape('M9 13C11 21 17 26 24 26C19 31 7 30 4 17Z', C.cream, 3));
    shape('M0 -34C14 -34 21.5 -24 21 -9C20.5 4 17 16 10 22H-10C-17 16 -20.5 4 -21 -9C-21.5 -24 -14 -34 0 -34Z', C.ele);
    c.globalAlpha *= 0.55; oval(-15, 3, 4.6, 3, C.pink, 0); oval(15, 3, 4.6, 3, C.pink, 0); c.globalAlpha /= 0.55;
    const lash = o.outfit === 1 || o.outfit === 3;
    eye(-10.8, -9.5, 7.8, look, w, o.blink, lash); eye(10.8, -9.5, 7.8, look, w, o.blink, lash);
    if (o.outfit === 0) { c.beginPath(); c.arc(10.8, -9.5, 10.2 + w * 2, 0, TAU); c.strokeStyle = C.gold; c.lineWidth = 3; c.stroke(); }
    // brows go up in the middle when it is worried
    if (!lash) line(`M-16.5 ${-19.5 - w * 2}L-6.5 ${-22 - w * 4.5}M16.5 ${-19.5 - w * 2}L6.5 ${-22 - w * 4.5}`, C.ink, 2.8);
    if (w > 0.4) oval(-3, 23, 5, 3 + 2 * w, C.scallop, 3);
    const s = o.sway * 7;
    if (o.outfit === 2) at(0, 27, 0, 1.02, 1, () => bow(1));
    if (o.outfit === 3) pearls([[-19, 19], [-15.5, 25], [-10, 29.5], [-3.5, 32], [3.5, 32], [10, 29.5], [15.5, 25], [19, 19]], 3.7);
    if (w > 0.4) tube([0, 7, 2, 27, 26, 35, 36, 20, 43, 8, 40, 0, 34, -5 - w * 6], 10, C.ele);
    else tube([0, 6, 0, 18, s * 0.7, 26, s, 31, s + 1.5, 36, s + 8, 37, s + 10, 32.5], 10.5, C.ele);
    // hide the seam where the trunk meets the face
    c.fillStyle = C.ele; c.beginPath(); c.ellipse(0, 3.6, 7, 6, 0, 0, TAU); c.fill();
    line('M-4 8.5Q0 10.5 4 8.5M-4 14Q0 16 4 14', C.eleDark, 2.2);
    if (!o.hatOff) hat(o, 0, -31);
    if (o.outfit === 2) line('M-4 -34Q-6 -42 -11 -43M0 -35Q0 -44 -2 -47M4 -34Q6 -41 10 -43', C.ink, 3);
  }
  function hat(o, x, y) {
    if (o.outfit === 0) at(x, y + 2 - o.scare * 7, -0.13 - o.scare * 0.12 + o.sway * 0.03, 0.98, 0.98, topHat);
    if (o.outfit === 1) at(x, y + 7, 0, 1, 1, () => plume(o.sway + o.scare));
    if (o.outfit === 3) at(x, y + 5, 0, 1, 1, () => { shape('M-15 2L-17 -8L-8 -4L0 -14L8 -4L17 -8L15 2C6 -2 -6 -2 -15 2Z', C.gold, 3); oval(0, -5, 2.6, 2.6, C.cream, 2); });
  }
  function elephantBack(o) {
    const a = legs(o, 0), b = legs(o, 1);
    ears(o, false);
    shape('M0 -34C14 -34 21.5 -24 21 -9C20.5 4 17 14 10 18H-10C-17 14 -20.5 4 -21 -9C-21.5 -24 -14 -34 0 -34Z', C.ele);
    if (o.scare > 0.4) tube([14, -22, 22, -30, 26, -36, 25, -44], 9, C.ele);
    if (!o.hatOff) hat(o, 0, -31);
    if (o.outfit === 2) line('M-4 -34Q-6 -42 -11 -43M0 -35Q0 -44 -2 -47M4 -34Q6 -41 10 -43', C.ink, 3);
    for (const [x, k] of [[-14, a], [14, b]]) shape(`M${x - 9.5} 22V${38 - Math.max(0, k) * 8}Q${x} ${46 - Math.max(0, k) * 8} ${x + 9.5} ${38 - Math.max(0, k) * 8}V22Z`, C.eleDark);
    shape('M0 -7C17 -7 28 5 28 19C28 32 17 38 0 38C-17 38 -28 32 -28 19C-28 5 -17 -7 0 -7Z', C.ele);
    if (o.outfit === 3) pearls([[-17, -5], [-11, -8], [-4, -9.5], [4, -9.5], [11, -8], [17, -5]], 3.4);
    if (o.outfit === 2) line('M-19 -3Q0 -11 19 -3', C.orange, 6);
    line('M0 23Q-9 30 0 37', C.eleDark, 2.6);
    const s = o.sway * 6 + (o.run ? Math.sin(o.run * 1.3) * 7 : 0);
    line(`M0 4Q${s * 0.4} 14 ${s} 20`, C.ink, 4.4); at(s, 21, s * -0.05, 1, 1, () => shape('M0 -3C5 2 4 9 0 12C-4 9 -5 2 0 -3Z', C.ink, 1));
  }
  function elephantSide(o) {
    const a = legs(o, 0) * 9, b = legs(o, 1) * 9, w = o.scare;
    const leg = (x, dx, col) => shape(`M${x - 7} 16L${x - 7 + dx} ${37 - Math.abs(dx) * 0.3}Q${x - 7 + dx} ${42 - Math.abs(dx) * 0.3} ${x - 2 + dx} ${42 - Math.abs(dx) * 0.3}H${x + 4 + dx}Q${x + 9 + dx} ${42 - Math.abs(dx) * 0.3} ${x + 9 + dx} ${37 - Math.abs(dx) * 0.3}L${x + 9} 16Z`, col);
    const s = o.sway * 5;
    line(`M-36 4Q-45 ${8 - w * 12} ${-45 - w * 2} ${17 - w * 26}`, C.ink, 4.2); at(-45 - w * 2, 18 - w * 27, 0.3 + w * 1.6, 1, 1, () => shape('M0 -3C4 1 4 7 0 10C-4 7 -4 1 0 -3Z', C.ink, 1));
    leg(-14, b, C.eleDark); leg(9, a, C.eleDark);
    leg(-25, a, C.ele); leg(-1, b, C.ele);
    shape('M-38 8C-38 -9 -26 -16 -8 -16C10 -16 20 -6 20 8C20 23 8 29 -10 29C-28 29 -38 23 -38 8Z', C.ele);
    c.fillStyle = C.ele; for (const [x, k] of [[-25, a], [-1, b]]) { c.beginPath(); c.moveTo(x - 5, 12); c.lineTo(x + 7, 12); c.lineTo(x + 7 + k * 0.7, 31); c.lineTo(x - 5 + k * 0.7, 31); c.fill(); }
    if (o.outfit === 2) { shape('M12 14C20 20 26 18 28 12L26 24C20 27 13 24 10 20Z', C.cream, 2.6); }
    // trunk first, then the head over its root
    if (w > 0.4 || (o.run !== null && o.run !== undefined)) tube([30, -4, 42, 0, 50, -8, 47, -22], 10, C.ele);
    else tube([31, -4, 41, 2, 38 + s * 0.4, 16, 38 + s, 24, 38 + s, 32, 46 + s, 33, 47 + s, 27], 10, C.ele);
    shape('M27 7C29 15 36 18 44 15C41 22 28 24 22 12Z', C.cream, 3);
    shape('M16 -31C30 -32 38 -22 38 -8C38 6 30 14 18 14C6 14 -2 4 -2 -9C-2 -22 5 -30 16 -31Z', C.ele);
    c.fillStyle = C.ele; c.beginPath(); c.ellipse(32, -4, 6.5, 6.5, 0, 0, TAU); c.fill();
    c.globalAlpha *= 0.55; oval(25, 5, 4.4, 2.9, C.pink, 0); c.globalAlpha /= 0.55;
    const lash = o.outfit === 1 || o.outfit === 3;
    eye(25, -9, 7.4, o.look, w, o.blink, lash);
    if (o.outfit === 0) { c.beginPath(); c.arc(25, -9, 10 + w * 2, 0, TAU); c.strokeStyle = C.gold; c.lineWidth = 3; c.stroke(); }
    if (!lash) line(`M19 ${-20.5 - w * 3}L29 ${-20 - w * 5}`, C.ink, 2.8);
    if (o.outfit === 3) pearls([[2, 13], [7, 17.5], [13, 20], [19, 20], [24.5, 17]], 3.6);
    if (o.outfit === 2) at(25, 19, 0.2, 0.72, 0.8, () => bow(1));
    // the near ear, flapping
    at(9, -14, w * 0.35 + o.sway * 0.07, 1 + w * 0.06, 1, () => {
      shape('M3 -8C-5 -20 -24 -16 -26 0C-28 15 -20 30 -9 31C0 31 7 18 6 6Z', C.eleDark);
      shape('M-1 -3C-7 -10 -18 -7 -19 2C-20 12 -15 22 -9 23C-3 23 1 13 1 5Z', C.pink, 0);
    });
    if (!o.hatOff) hat(o, 17, -29);
    if (o.outfit === 2) line('M13 -32Q9 -39 4 -39M17 -33Q16 -41 12 -44M21 -32Q23 -40 21 -44', C.ink, 3);
  }

  /* ---------- mouse ----------  o: face, sway, look, scare, cap (nightcap), asleep */
  function mouse(ctx, o) {
    use(ctx);
    o = { ...o, sway: snap(o.sway, 8) };
    if (o.face === 1 || o.face === 3) { c.save(); if (o.face === 3) c.scale(-1, 1); mouseSide(o); c.restore(); }
    else mouseFront(o, o.face === 0);
  }
  function mouseSide(o) {
    const s = (o.sway || 0) * 3;
    line(`M-19 17C-36 ${23 + s} -39 ${8 + s} -31 ${3 + s}`, C.ink, 7); line(`M-19 17C-36 ${23 + s} -39 ${8 + s} -31 ${3 + s}`, C.pink, 3.4);
    oval(-11, -10, 8.6, 9, C.pink, 3.6); oval(6, -12, 8.6, 9, C.pink, 3.6);
    shape('M-20 18C-23 1 -12 -6 0 -5C12 -4 19 5 23 13C19 19 10 20 4 20H-17Z', C.cream, 3.6);
    oval(9, 5, 3, 3.4, C.ink, 0); oval(8, 4, 1, 1, C.cream, 0);
    oval(23, 13, 3.4, 3.2, C.wall, 0); line('M14 13L23 18M14 15L20 21', C.ink, 1.5);
  }
  function mouseFront(o, back) {
    const s = (o.sway || 0) * 3, lk = o.look || { x: 0, y: 0 };
    if (!back) { line(`M12 18C28 ${20 + s} 30 ${8 + s} 24 ${4 + s}`, C.ink, 7); line(`M12 18C28 ${20 + s} 30 ${8 + s} 24 ${4 + s}`, C.pink, 3.4); }
    oval(-13.5, -13, 9.6, 10, C.pink, 3.6, -0.2); oval(13.5, -13, 9.6, 10, C.pink, 3.6, 0.2);
    shape('M0 -13C12 -13 18 -4 18 7C18 17 11 21 0 21C-11 21 -18 17 -18 7C-18 -4 -12 -13 0 -13Z', C.cream, 3.6);
    if (back) { line(`M0 13C2 26 ${-14 + s} 28 ${-18 + s} 21`, C.ink, 7); line(`M0 13C2 26 ${-14 + s} 28 ${-18 + s} 21`, C.pink, 3.4); return; }
    oval(-6.6 + lk.x, -1 + lk.y, 2.9, 3.5, C.ink, 0); oval(6.6 + lk.x, -1 + lk.y, 2.9, 3.5, C.ink, 0);
    oval(-7.4 + lk.x, -2.2 + lk.y, 1, 1, C.cream, 0); oval(5.8 + lk.x, -2.2 + lk.y, 1, 1, C.cream, 0);
    c.globalAlpha *= 0.6; oval(-11.5, 5.5, 3, 2.2, C.pink, 0); oval(11.5, 5.5, 3, 2.2, C.pink, 0); c.globalAlpha /= 0.6;
    line('M-9 7.5L-20 5M-9 9.5L-19 12M9 7.5L20 5M9 9.5L19 12', C.ink, 1.5);
    oval(0, 5.6, 3.1, 2.6, C.wall, 0); line('M0 8.5V11.5M-4 12.5Q-2 14.5 0 12Q2 14.5 4 12.5', C.ink, 2);
  }

  /* ---------- peacocks ----------  o: type, flip, pose ('go' | 'rest' | 'preen'), sway */
  function spot(x, y, r, a, b, d) { oval(x, y, r, r, a, 0); oval(x, y, r * 0.64, r * 0.64, b, 0); oval(x, y + r * 0.1, r * 0.32, r * 0.32, d, 0); }
  function peacock(ctx, o) {
    use(ctx); o = { ...o, sway: snap(o.sway, 8) };
    if (o.type === 'old') return oldBird(o);
    c.save(); if (o.flip) c.scale(-1, 1);
    const wait = o.type === 'waiter', body = wait ? C.cream : C.blue, s = (o.sway || 0) * 2;
    // train
    shape(`M-2 6C-18 0 -40 ${6 + s} -48 ${24 + s}C-51 ${34 + s} -44 ${40 + s} -34 ${37 + s}C-18 34 -6 30 4 24Z`, wait ? C.dark : C.tail);
    if (wait) { spot(-39, 29 + s, 6, C.pink, C.cream, C.wear); spot(-27, 21 + s * 0.6, 5.2, C.pink, C.cream, C.wear); spot(-24, 31 + s * 0.6, 4.6, C.pink, C.cream, C.wear); }
    else { spot(-39, 29 + s, 6.4, C.gold, C.ray, C.ink); spot(-27, 20 + s * 0.6, 5.6, C.gold, C.ray, C.ink); spot(-24, 31 + s * 0.6, 4.8, C.gold, C.ray, C.ink); }
    line('M1 26V39M-3 40.5H6M12 25V39M8 40.5H17', C.ink, 3.4); line('M1 27V38M12 26V38', C.orange, 1.6);
    if (o.pose === 'preen') {
      shape('M-17 14C-15 -1 2 -7 13 -5C25 -3 27 9 19 19C11 28 -14 27 -17 14Z', body);
      tube([17, 2, 24, -20, 4, -28, -5, -12], 9, body);
      oval(-6, -8, 8, 7.4, body, 3.6); c.strokeStyle = C.ink; line('M-10 -9Q-7.5 -6 -5 -9', C.ink, 2.6);
      line('M-11 -14L-19 -21M-8 -15L-12 -25M-13 -12L-23 -15', C.ink, 2.4); oval(-20, -22, 2.8, 2.8, C.gold, 1.6); oval(-12, -26, 2.8, 2.8, C.gold, 1.6); oval(-24, -15, 2.8, 2.8, C.gold, 1.6);
      shape('M-14 8C-12 -4 4 -4 13 2C12 14 2 21 -9 19C-13 17 -15 13 -14 8Z', wait ? C.dark : '#3f7ee6', 3.4); line('M-7 8Q0 13 8 6M-7 13Q-1 17 4 13', C.ink, 1.8);
      if (wait) at(20, 33, 0, 0.8, 0.8, tray);
    } else {
      line('M19 -39L12 -52M21 -40V-54M23 -39L30 -52', C.ink, 2.4);
      for (const p of [[12, -53], [21, -55.5], [30, -53]]) oval(p[0], p[1], 3.3, 3.3, wait ? C.pink : C.gold, 2);
      shape('M29 -35L42 -30L28 -26Z', C.orange, 3);
      shape('M-16 14C-13 1 3 0 9 -12C12 -20 9 -29 13 -35C17 -42 29 -41 31 -32C32 -27 28 -23 28 -17C28 -3 26 12 12 21C2 27 -17 26 -16 14Z', body);
      oval(22.5, -32, 5, 5, C.cream, 2.4); oval(24.4, -31.4, 2.2, 2.2, C.ink, 0); line('M17 -38.5L27 -36', C.ink, 2.8);
      at(26, -13, 0.25, 0.52, 0.6, () => { shape('M0 0C-8 -11 -17 -11 -18 -8V9C-17 11 -8 10 0 0C8 -11 17 -11 18 -8V9C17 11 8 10 0 0Z', wait ? C.wear : C.orange, 5); });
      if (wait) {
        shape('M-4 6C6 -2 18 0 34 1C35 6 28 10 20 11C12 17 0 17 -4 6Z', C.dark, 3.4);
        at(33, 0, -s * 0.01, 1, 1, tray);
      } else {
        shape('M-11 12C-9 1 6 1 15 5C14 14 4 21 -6 19C-10 18 -12 15 -11 12Z', '#3f7ee6', 3.4); line('M-4 10Q3 14 10 8M-4 15Q1 18 6 14.5', C.ink, 1.8);
      }
    }
    c.restore();
  }
  function tray() {
    shape('M-12 -3C-12 -17 12 -17 12 -3Z', C.gold, 3.2); oval(0, -15.5, 2.6, 2.6, C.gold, 2.4); line('M-7 -6Q-6 -11 -2 -12', C.cream, 2.2);
    shape('M-17 -3H17Q16 2 10 2H-10Q-16 2 -17 -3Z', C.gold, 3);
  }
  function oldBird(o) {
    const s = (o.sway || 0), open = o.pose === 'go' ? 1 : o.pose === 'rest' ? 0.86 : 0.7, N = 9;
    at(0, 24, 0, open, open, () => {
      // fan of feather eyes
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) {
        const a = Math.PI + (i + 0.5) * Math.PI / N + s * 0.012 * (i - 4), x = Math.cos(a), y = Math.sin(a), R = 52;
        if (!pass) { c.beginPath(); c.moveTo(0, 6); c.lineTo(x * R - y * 11, y * R + x * 11); c.arc(x * R, y * R, 11, a + Math.PI / 2, a - Math.PI / 2, true); c.closePath(); c.strokeStyle = C.ink; c.lineWidth = LW * 2; c.stroke(); }
        else {
          c.beginPath(); c.moveTo(0, 6); c.lineTo(x * R - y * 10.6, y * R + x * 10.6); c.arc(x * R, y * R, 10.6, a + Math.PI / 2, a - Math.PI / 2, true); c.closePath(); c.fillStyle = i % 2 ? C.tail : '#0f7a5e'; c.fill();
          spot(x * R, y * R, 7.6, C.gold, C.ray, C.ink); line(`M${x * 18} ${y * 18}L${x * 40} ${y * 40}`, C.ray, 1.8);
        }
      }
      c.beginPath(); c.arc(0, 2, 24, Math.PI, 0); c.closePath(); c.fillStyle = C.jade; c.fill(); c.lineWidth = 3; c.strokeStyle = C.ink; c.stroke();
    });
    line('M-6 34V41M6 34V41M-10 42H-3M3 42H10', C.ink, 3.6);
    line('M21 10V41', C.ink, 6); line('M21 11V40', C.gold, 2.6); oval(21, 9, 4.2, 4.2, C.gold, 2.6);
    const nod = o.pose === 'preen' ? 9 : o.pose === 'rest' ? 3 : 0;
    shape(`M0 ${-26 + nod}C9 ${-26 + nod} 12 ${-19 + nod} 10 -11C9 -3 18 6 17 20C16 32 9 37 0 37C-9 37 -16 32 -17 20C-18 6 -9 -3 -10 -11C-12 ${-19 + nod} -9 ${-26 + nod} 0 ${-26 + nod}Z`, C.blue);
    shape('M-8 5L0 28L8 5Q0 9 -8 5Z', C.cream, 2.6); at(0, 7, 0, 0.44, 0.5, () => bow(1));
    at(0, nod, 0, 1, 1, () => {
      line('M-3 -26L-7 -34M0 -27V-37M3 -26L7 -34', C.ink, 2.2); for (const p of [[-7, -35], [0, -38], [7, -35]]) oval(p[0], p[1], 2.8, 2.8, C.cream, 2);
      if (o.pose === 'go') { oval(-4.6, -16, 3.6, 3.6, C.cream, 2); oval(4.6, -16, 3.6, 3.6, C.cream, 2); oval(-4.4, -15.4, 1.7, 1.7, C.ink, 0); oval(4.4, -15.4, 1.7, 1.7, C.ink, 0); }
      else line('M-8 -15.5Q-5 -13 -2 -15.5M8 -15.5Q5 -13 2 -15.5', C.ink, 2.4);
      c.beginPath(); c.arc(4.6, -16, 5.6, 0, TAU); c.strokeStyle = C.gold; c.lineWidth = 2; c.stroke();
      line('M-10 -20.5L-3 -21.5M10 -20.5L3 -21.5', C.cream, 3.4);
      shape('M-3.6 -12H3.6L0 -4Z', C.orange, 2.4);
      line('M-3 -6Q-8 -5 -11 -8M3 -6Q8 -5 11 -8', C.cream, 3);
    });
  }
  /* knocked into the air: wings out, very surprised, never hurt */
  function flyer(ctx, o) {
    use(ctx);
    const wait = o.type === 'waiter', body = wait ? C.cream : C.blue, wing = wait ? C.dark : '#3f7ee6', f = Math.sin(o.t * 34) * 0.55;
    shape('M-8 14C-20 30 -16 46 -4 48C2 50 14 46 14 34C14 24 10 18 8 14Z', wait ? C.dark : C.tail); spot(-4, 38, 6, wait ? C.pink : C.gold, wait ? C.cream : C.ray, C.ink); spot(6, 32, 4.6, wait ? C.pink : C.gold, wait ? C.cream : C.ray, C.ink);
    for (const s of [-1, 1]) at(s * 10, -2, s * f, s, 1, () => shape('M0 -7C14 -20 32 -16 42 -6C38 -3 36 -2 34 2C30 1 28 4 26 7C22 6 18 9 15 10C9 12 2 10 0 7Z', wing));
    shape('M0 -34C10 -34 11 -24 9 -16C8 -9 15 -3 14 7C13 17 7 21 0 21C-7 21 -13 17 -14 7C-15 -3 -8 -9 -9 -16C-11 -24 -10 -34 0 -34Z', body);
    line('M-3 -34L-7 -43M0 -35V-46M3 -34L7 -43', C.ink, 2.2); for (const p of [[-7, -44], [0, -47], [7, -44]]) oval(p[0], p[1], 2.8, 2.8, C.gold, 2);
    oval(-4.6, -25, 4.6, 4.8, C.cream, 2.4); oval(4.6, -25, 4.6, 4.8, C.cream, 2.4); oval(-4.6, -25, 1.6, 1.6, C.ink, 0); oval(4.6, -25, 1.6, 1.6, C.ink, 0);
    shape('M-4 -19H4L0 -9Z', C.orange, 2.6);
  }

  /* crest and beak peeping round a doorway; 0,0 is the floor edge, up is outward */
  function peeper(ctx, o) {
    use(ctx);
    const body = o.type === 'waiter' ? C.cream : C.blue, dot = o.type === 'waiter' ? C.pink : o.type === 'old' ? C.cream : C.gold;
    line('M-3 -17L-9 -27M0 -18V-30M3 -17L9 -27', C.ink, 2.6); for (const p of [[-9, -28], [0, -31], [9, -28]]) oval(p[0], p[1], 3.4, 3.4, dot, 2.2);
    shape('M0 -20C10 -20 12 -10 12 -2C12 9 9 17 0 17C-9 17 -12 9 -12 -2C-12 -10 -10 -20 0 -20Z', body, 3.6);
    oval(-4.6, -7, 4.2, 4.4, C.cream, 2.4); oval(4.6, -7, 4.2, 4.4, C.cream, 2.4); oval(-4.2 + o.sway, -6, 2, 2, C.ink, 0); oval(5 + o.sway, -6, 2, 2, C.ink, 0);
    if (o.type === 'old') { line('M-10 -13L-2 -12M10 -13L2 -12', C.cream, 3.2); }
    shape('M-4 0H4L0 9Z', C.orange, 2.6);
  }

  function feather(ctx, col, inner) {             // loose tail feather
    use(ctx); shape('M0 -16C10 -10 10 6 1 14L0 26L-1 14C-10 6 -10 -10 0 -16Z', col, 3); spot(0, -2, 5.6, C.gold, inner, C.ink);
  }
  function dangerEye(ctx) {                       // crimson feather-eye: stepping here gets you caught
    use(ctx);
    shape('M0 -34C19 -22 26 -2 17 14C12 23 6 26 0 34C-6 26 -12 23 -17 14C-26 -2 -19 -22 0 -34Z', C.danger, 0);
    line('M-24 -10L-31 -14M-26 2L-34 3M-21 14L-28 19M24 -10L31 -14M26 2L34 3M21 14L28 19', C.danger, 4.5);
    oval(0, -1, 13, 14, C.light, 0); oval(0, 0, 8, 9, C.danger, 0); oval(0, 1, 3.2, 3.8, C.light, 0);
  }
  function cheese(ctx, full) {
    use(ctx);
    if (!full) { c.globalAlpha *= 0.55; line('M-20 4L12 -14C18 -12 21 -6 21 2V15H-20Z', C.gold, 3.4); c.globalAlpha /= 0.55; return; }
    shape('M-20 4L12 -14C18 -12 21 -6 21 3Z', '#ffd873', 3.6); shape('M-20 4H21V16H-20Z', C.gold, 3.6);
    oval(-8, 10, 3.2, 3.2, '#c98a12', 0); oval(8, 9, 2.4, 2.4, '#c98a12', 0); oval(8, -4, 2.6, 1.8, '#e0a01f', 0);
  }
  function topHatLoose(ctx) { use(ctx); at(0, 12, 0, 1, 1, topHat); }

  /* the matchbox bed on the end card, about 220 x 120 units */
  function bed(ctx, t) {
    use(ctx);
    const br = snap(Math.sin(t * 1.7), 24);
    // box back and pillow
    shape('M-104 -14L-96 -40H96L104 -14V10H-104Z', C.wear);
    shape('M-88 -22C-90 -44 -40 -46 -36 -24C-34 -10 -86 -8 -88 -22Z', C.cream);
    // sleeping mouse
    oval(-74, -40, 13, 13.6, C.pink, 4, -0.3); oval(-46, -43, 13, 13.6, C.pink, 4, 0.2);
    shape('M-86 -18C-88 -38 -72 -45 -58 -44C-40 -43 -30 -30 -26 -20C-30 -10 -44 -8 -56 -8H-80Z', C.cream);
    line('M-52 -26Q-47.5 -21 -43 -26', C.ink, 3.4); oval(-26, -19, 4.6, 4.2, C.wall, 0); line('M-37 -17L-25 -11M-38 -14L-29 -7', C.ink, 1.8);
    // nightcap
    shape('M-82 -38C-78 -56 -58 -60 -50 -48C-56 -45 -70 -42 -80 -34Z', C.orange); line('M-72 -52Q-88 -62 -98 -46', C.ink, 12); line('M-72 -52Q-88 -62 -98 -46', C.orange, 6); oval(-98, -43, 6, 6, C.cream, 3.4);
    // blanket, breathing
    shape(`M-34 -12C-26 ${-30 - br * 1.5} 10 ${-44 - br * 3} 44 ${-36 - br * 2}C74 -32 90 -24 96 -12V16H-40Z`, C.jade);
    line(`M-14 -8C0 ${-24 - br * 2} 20 ${-31 - br * 2.6} 40 ${-28 - br * 2}C62 -25 78 -18 84 -8`, C.ray, 4); line(`M4 -4C14 ${-14 - br * 2} 26 ${-19 - br * 2} 38 ${-17 - br * 1.6}C54 -15 64 -10 70 -4`, C.ray, 4);
    shape('M-40 -14C-34 -24 -22 -24 -18 -16L-22 4H-42Z', C.cream);
    // drawer front: orange label, striker strip
    shape('M-110 -6H110V38H-110Z', C.orange); c.fillStyle = C.wear; c.fillRect(-108, 26, 216, 10.5); line('M-108 26H108', C.ink, 3);
    c.save(); c.beginPath(); c.rect(-108, -4, 216, 28.5); c.clip();
    for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(0, 26); const a = i * 0.42 - Math.PI / 2; c.lineTo(Math.cos(a - 0.1) * 160, 26 + Math.sin(a - 0.1) * 160); c.lineTo(Math.cos(a + 0.1) * 160, 26 + Math.sin(a + 0.1) * 160); c.fillStyle = C.gold; c.fill(); }
    c.restore(); oval(0, 25, 12, 12, C.gold); c.fillStyle = C.wear; c.fillRect(-14, 27, 28, 9.5); line('M-108 26H108', C.ink, 3);
  }

  /* ---------- lettering: our own Deco capitals, 100 units tall, low waist ---------- */
  const G = {
    A: [44, 'M6 100V27A16 21.5 0 0 1 38 27V100M6 66H38', 'M16 100V75M16 57V29'], B: [44, 'M6 5.5V94.5H20A18 18 0 0 0 38 76.5A18 18 0 0 0 20 58H6M20 58A15.5 15.5 0 0 0 35.5 42V21A15.5 15.5 0 0 0 20 5.5H6', 'M16 15V49M16 67V85'],
    C: [43, 'M38 30V22A16 16.5 0 0 0 6 22V78A16 16.5 0 0 0 38 78V70', 'M16 26V74'], D: [44, 'M6 5.5H17A21 21 0 0 1 38 26.5V73.5A21 21 0 0 1 17 94.5H6Z', 'M16 15V85'],
    E: [38, 'M35 5.5H6V94.5H35M6 62H30', 'M16 15V53M16 71V85'], F: [37, 'M35 5.5H6V100M6 60H30', 'M16 15V51M16 69V100'],
    G: [44, 'M38 30V22A16 16.5 0 0 0 6 22V78A16 16.5 0 0 0 38 78V62H24', 'M16 26V74'], H: [44, 'M6 0V100M38 0V100M6 64H38', 'M16 0V55M16 73V100'],
    I: [22, 'M6 0V100', 'M16 0V100'], J: [36, 'M30 0V78A12 16.5 0 0 1 6 78V70', 'M20 0V74'], K: [45, 'M6 0V100M39 0L9 62M19 45L40 100', 'M16 0V28M16 66V100'],
    L: [36, 'M6 0V94.5H34', 'M16 0V85'], M: [56, 'M6 100V2L28 62L50 2V100', 'M16 100V46'], N: [46, 'M6 100V2L40 98V0', 'M16 100V48'],
    O: [44, 'M6 22A16 16.5 0 0 1 38 22V78A16 16.5 0 0 1 6 78Z', 'M16 26V74'], P: [43, 'M6 100V5.5H20A17.5 17.5 0 0 1 37.5 23V46A17.5 17.5 0 0 1 20 63.5H6', 'M16 15V54M16 73V100'],
    Q: [46, 'M6 22A16 16.5 0 0 1 38 22V78A16 16.5 0 0 1 6 78ZM26 74L42 100', 'M16 26V74'], R: [45, 'M6 100V5.5H20A17.5 17.5 0 0 1 37.5 23V44A17.5 17.5 0 0 1 20 61.5H6M22 61.5L39 100', 'M16 15V52M16 71V100'],
    S: [43, 'M37 29V22A15.5 16.5 0 0 0 6 22V32C6 52 38 48 38 68V78A16 16.5 0 0 1 6 78V70', 'M15.5 24V32C16 39 22 43 27 46'], T: [44, 'M2 5.5H42M22 5.5V100', 'M32 15V100'],
    U: [44, 'M6 0V78A16 16.5 0 0 0 38 78V0', 'M16 0V74'], V: [44, 'M5 0L22 95L39 0', 'M16 0L24 48'], W: [62, 'M5 0L18 94L31 24L44 94L57 0', 'M15.5 0L21 42'],
    X: [44, 'M5 0L39 100M39 0L5 100', 'M15 0L26 32'], Y: [44, 'M5 0L22 56L39 0M22 56V100', 'M16 0L25 30'], Z: [42, 'M5 5.5H37L5 94.5H38', 'M28 15L12 60'],
    0: [44, 'M6 22A16 16.5 0 0 1 38 22V78A16 16.5 0 0 1 6 78Z', 'M16 26V74'], 1: [28, 'M4 18L18 5V100', 'M8 24V100'], 2: [43, 'M6 28V22A16 16.5 0 0 1 38 22V34C38 58 7 66 6 94.5H38', 'M28 24V34C28 42 24 48 19 54'],
    3: [43, 'M6 26V22A15.5 16.5 0 0 1 37 22V32A15 15 0 0 1 22 47H16M22 47A16 16 0 0 1 38 63V78A16 16.5 0 0 1 6 78V72', 'M28 24V32M28.5 63V76'], 4: [45, 'M32 100V3L6 70H43', 'M22 46V61'],
    5: [43, 'M35 5.5H8V45C14 38 38 36 38 60V78A16 16.5 0 0 1 6 78V72', 'M28.5 60V76'], 6: [44, 'M37 26V22A15.5 16.5 0 0 0 6 22V78A16 16.5 0 0 0 38 78V60A16 16 0 0 0 6 60', 'M16 26V42M16 62V76'],
    7: [41, 'M4 5.5H37L15 100', 'M26 15L12 74'], 8: [44, 'M22 47A14.5 14.5 0 0 1 7.5 32.5V21A14.5 15.5 0 0 1 36.5 21V32.5A14.5 14.5 0 0 1 22 47A16 16 0 0 1 38 63V78A16 16.5 0 0 1 6 78V63A16 16 0 0 1 22 47Z', 'M17 24V32M16 63V76'],
    9: [44, 'M7 74V78A15.5 16.5 0 0 0 38 78V22A16 16.5 0 0 0 6 22V40A16 16 0 0 0 38 40', 'M16 24V38'], '+': [38, 'M4 54H34M19 39V69', ''], '-': [32, 'M5 56H27', ''], ',': [16, 'M9 88L5 108', ''], '!': [16, 'M8 0V68M8 86V98', ''], ' ': [26, '', '']
  };
  const GAP = 11;
  const decoWidth = (s, h) => { let w = -GAP; for (const ch of s) w += (G[ch] || G[' '])[0] + GAP; return w * h / 100; };
  /* y is the top of the capitals. o: align, col, under (outline colour), weight */
  function deco(ctx, s, x, y, h, o) {
    o = o || {}; const k = h / 100, w = decoWidth(s, h);
    ctx.save(); ctx.translate(o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2, y); ctx.scale(k, k);
    ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.miterLimit = 3;
    for (let pass = o.under ? 0 : 1; pass < 2; pass++) {
      ctx.save();
      for (const ch of s) {
        const g = G[ch] || G[' '];
        if (g[1]) {
          if (!pass) { ctx.strokeStyle = o.under; ctx.lineCap = 'square'; ctx.lineWidth = (o.weight || 11) + (o.halo || 12); ctx.stroke(P(g[1])); if (g[2]) { ctx.lineWidth = 3.5 + (o.halo || 12); ctx.stroke(P(g[2])); } }
          else { ctx.strokeStyle = o.col || C.gold; ctx.lineCap = 'butt'; ctx.lineWidth = o.weight || 11; ctx.stroke(P(g[1])); if (g[2]) { ctx.lineWidth = 3.4; ctx.stroke(P(g[2])); } }
        }
        ctx.translate(g[0] + GAP, 0);
      }
      ctx.restore();
    }
    ctx.restore(); return w;
  }

  /* ---------- the room ---------- */
  const rays = (ctx, x, y, r, n, col, from, to) => { ctx.fillStyle = col; const A = to - from; for (let i = 0; i < n; i++) { const a = from + A * (2 * i + 0.5) / (2 * n), b = from + A * (2 * i + 1.5) / (2 * n); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); ctx.fill(); } };
  function scallops(ctx, x0, y0, w, h, size, col) {
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 2.4;
    const cx = x0 + w / 2, n = Math.ceil(w / size / 2) + 1;
    for (let row = 0, y = y0; y < y0 + h + size; row++, y += size / 2) for (let i = -n; i <= n; i++) {
      const x = cx + (i + (row % 2) / 2) * size;
      for (const r of [0.5, 0.34, 0.18]) { ctx.beginPath(); ctx.arc(x, y, size * r, Math.PI, 0); ctx.stroke(); }
    }
    ctx.restore();
  }
  /* stepped doorway. 0,0 is the middle of the floor edge, -y is outward; w = square, dep = depth */
  function doorPath(w, dep, inset) {
    const p = new Path2D(), a = w / 2 - inset, steps = [[a, 0.46], [a * 0.76, 0.74], [a * 0.48, 1]];
    p.moveTo(-steps[0][0], 0); let y = 0;
    for (const s of steps) { p.lineTo(-s[0], y); y = -(dep - inset) * s[1]; p.lineTo(-s[0], y); }
    for (const s of steps.slice().reverse()) { p.lineTo(s[0], y); const i = steps.indexOf(s); y = i ? -(dep - inset) * steps[i - 1][1] : 0; p.lineTo(s[0], y); }
    p.closePath(); return p;
  }
  function doorway(ctx, w, dep, glow) {
    const outer = doorPath(w, dep, 0), rim = Math.max(3, w * 0.07), inner = doorPath(w, dep, rim);
    ctx.save(); ctx.lineJoin = 'miter'; ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(outer); ctx.fillStyle = glow ? C.cream : C.gold; ctx.fill(outer);
    ctx.clip(inner); ctx.fillStyle = C.jade; ctx.fillRect(-w, -dep, w * 2, dep); rays(ctx, 0, 2, w * 1.4, 5, glow ? C.cream : C.ray, Math.PI, TAU); ctx.restore();
  }
  function pillar(ctx, s) {
    ctx.save(); ctx.scale(s / 100, s / 100); use(ctx);
    c.fillStyle = 'rgba(44,35,80,.16)'; c.beginPath(); c.ellipse(3, 8, 45, 43, 0, 0, TAU); c.fill();
    c.beginPath(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.arc(Math.cos(a) * 34, Math.sin(a) * 34, 10, a - 1.5, a + 1.5); } c.closePath(); c.fillStyle = C.gold; c.fill(); c.lineWidth = 3.4; c.strokeStyle = C.ink; c.stroke();
    oval(0, 0, 31, 31, C.light, 3.4); for (let i = 0; i < 12; i++) { const a = (i + 0.5) * TAU / 12; line(`M${Math.cos(a) * 16} ${Math.sin(a) * 16}L${Math.cos(a) * 26} ${Math.sin(a) * 26}`, C.inlay, 4); }
    oval(0, 0, 12, 12, C.gold, 3); oval(0, 0, 4.5, 4.5, C.ink, 0); c.restore();
  }

  root.Art = { C, elephant, mouse, peacock, flyer, peeper, feather, dangerEye, cheese, topHat: topHatLoose, bed, deco, decoWidth, rays, scallops, doorway, doorPath, pillar, shadow: (ctx, r, y, a) => { c = ctx; shadow(r, y, a); } };
})(window);
