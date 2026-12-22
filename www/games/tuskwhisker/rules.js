/* Tuskwhisker rules. No drawing, no clock. step(state, action) is pure: it copies the state it is
   given, and the game, the hold preview, the danger marks and the demo all call it.
   Actions: 0 up, 1 right, 2 down, 3 left, 4 squeak. */
(function (root) {
  const W = 7, H = 9, CAP = 14, LIVES = 3, SQUEAK = 4;
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const DIAG = [[1, -1], [1, 1], [-1, 1], [-1, -1]];
  const doors = (T, B, L, R) => [
    ...T.map((x) => ({ x, y: 0, d: 0 })), ...R.map((y) => ({ x: W - 1, y, d: 1 })),
    ...B.map((x) => ({ x, y: H - 1, d: 2 })), ...L.map((y) => ({ x: 0, y, d: 3 }))];
  const DOORS = [
    doors([1, 3, 5], [1, 3, 5], [2, 4, 6], [2, 4, 6]),
    doors([2, 3, 4], [2, 3, 4], [1, 4, 7], [1, 4, 7]),
    doors([1, 2, 4], [2, 4, 5], [1, 3, 6], [2, 5, 7]),
    doors([1, 5], [1, 5], [3, 4, 5], [3, 4, 5])];
  const PILLARS = [[], [[3, 4]], [[2, 4], [4, 4]], [[1, 2], [5, 2], [1, 6], [5, 6]], [[3, 2], [3, 6]], [[2, 2], [4, 6]]];

  const floorSpec = (n) => ({
    quota: Math.min(30, 12 + 2 * (n - 1)),
    opening: Math.min(7, 5 + Math.floor((n - 1) / 2)),
    everyE: Math.max(2, Math.round(4 - 0.3 * (n - 1))),
    everyP: Math.max(4, Math.round(10 - (n - 1))),
    maxP: Math.min(7, Math.floor(1 + 0.8 * (n - 1))),
    doors: DOORS[(n - 1) % 4], pillars: PILLARS[(n - 1) % 6]
  });
  const SPEC = [];
  const spec = (n) => SPEC[n] || (SPEC[n] = floorSpec(n));

  const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const isDoor = (s, x, y, d) => spec(s.floor).doors.some((a) => a.x === x && a.y === y && a.d === d);
  const isPillar = (s, x, y) => spec(s.floor).pillars.some((p) => p[0] === x && p[1] === y);
  const elephantAt = (s, x, y) => s.els.find((e) => e.x === x && e.y === y) || null;
  const peacockAt = (s, x, y) => s.birds.find((b) => b.x === x && b.y === y) || null;
  const isMouse = (s, x, y) => s.mouse.x === x && s.mouse.y === y;
  const taken = (s, x, y) => isMouse(s, x, y) || !!elephantAt(s, x, y) || !!peacockAt(s, x, y) || isPillar(s, x, y);
  const legal = (s, a) => a === SQUEAK || (inside(s.mouse.x + D[a][0], s.mouse.y + D[a][1]) && !taken(s, s.mouse.x + D[a][0], s.mouse.y + D[a][1]));
  const actions = (s) => [0, 1, 2, 3, SQUEAK].filter((a) => legal(s, a));

  const clone = (s) => ({ ...s, mouse: { ...s.mouse }, els: s.els.map((e) => ({ ...e })), birds: s.birds.map((b) => ({ ...b })) });

  /* ---- one turn, everything that is not left to chance ---- */
  function step(prev, a, log) {
    const s = clone(prev), ev = log || null;
    s.turn++; s.k = 0; s.caught = false; s.cleared = false;
    if (a !== SQUEAK) { s.mouse.x += D[a][0]; s.mouse.y += D[a][1]; }
    for (let d = 0; d < 4; d++) {
      const e = elephantAt(s, s.mouse.x + D[d][0], s.mouse.y + D[d][1]);
      if (e) charge(s, e, d, 1, ev, -1);
    }
    if (s.left <= 0) { s.score += 50; s.cleared = true; s.lives = Math.min(LIVES, s.lives + 1); return s; }
    peacocks(s, ev);
    return s;
  }

  function charge(s, e, d, count, ev, parent) {
    const [dx, dy] = D[d], fx = e.x, fy = e.y, hits = [];
    const rec = ev ? { kind: 'charge', id: e.id, d, fx, fy, hits, count, parent, end: '', x: 0, y: 0, bx: -1, by: -1, pts: 0, k: 0 } : null;
    let me = -1; if (ev) { ev.push(rec); me = ev.length - 1; }
    const done = (end) => { if (rec) { rec.end = end; rec.x = e.x; rec.y = e.y; } };
    const bounce = () => {
      const bx = e.x - dx, by = e.y - dy;
      if (inside(bx, by) && !taken(s, bx, by)) { e.x = bx; e.y = by; if (rec) { rec.bx = bx; rec.by = by; } }
    };
    for (;;) {
      const nx = e.x + dx, ny = e.y + dy;
      if (!inside(nx, ny)) {
        if (isDoor(s, e.x, e.y, d)) {
          done('out'); s.els.splice(s.els.indexOf(e), 1);
          s.k++; s.score += 10 * s.k; s.left--; s.sent++;
          if (rec) { rec.pts = 10 * s.k; rec.k = s.k; }
        } else { done('wall'); bounce(); }
        return;
      }
      if (isPillar(s, nx, ny)) { done('wall'); bounce(); return; }
      const other = elephantAt(s, nx, ny);
      if (other) { done('pass'); charge(s, other, d, count + 1, ev, me); return; }
      const b = peacockAt(s, nx, ny);
      if (b) {
        if (b.type === 'old' && count < 2) { done('old'); if (rec) rec.old = b.id; return; }
        s.birds.splice(s.birds.indexOf(b), 1);
        s.k++; s.score += 10 * s.k;
        hits.push({ id: b.id, x: nx, y: ny, pts: 10 * s.k, k: s.k });
      }
      e.x = nx; e.y = ny;
    }
  }

  /* walking distance from the mouse; elephants and pillars block, peacocks do not */
  const queue = new Int8Array(W * H);
  function distances(s, dirs) {
    const g = new Int8Array(W * H).fill(99);
    spec(s.floor).pillars.forEach((p) => { g[p[1] * W + p[0]] = -1; });
    for (const e of s.els) g[e.y * W + e.x] = -1;
    let head = 0, tail = 0; const st = s.mouse.y * W + s.mouse.x; g[st] = 0; queue[tail++] = st;
    while (head < tail) {
      const c = queue[head++], cx = c % W, cy = (c - cx) / W, v = g[c] + 1;
      for (let i = 0; i < 4; i++) {
        const x = cx + dirs[i][0], y = cy + dirs[i][1];
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const k = y * W + x; if (g[k] !== 99) continue;
        g[k] = v; queue[tail++] = k;
      }
    }
    return g;
  }

  /* what a peacock does c turns after it arrives: 'preen', 'rest' (old ones, alternate turns) or 'go' */
  const habit = (type, c) => (c % 4 === 0 ? 'preen' : type === 'old' && (c - Math.floor(c / 4)) % 2 === 1 ? 'rest' : 'go');

  function peacocks(s, ev) {
    let straight = null, diag = null;
    for (const b of s.birds) {
      b.age++;
      if (habit(b.type, b.age) !== 'go') continue;
      const dirs = b.type === 'waiter' ? DIAG : D;
      const g = b.type === 'waiter' ? (diag || (diag = distances(s, DIAG))) : (straight || (straight = distances(s, D)));
      let bv = 1e9, best = null;
      for (const [dx, dy] of dirs) {
        const x = b.x + dx, y = b.y + dy;
        if (!inside(x, y) || g[y * W + x] < 0 || peacockAt(s, x, y)) continue;
        let v = g[y * W + x]; if (v >= 99) v = 100 + Math.abs(x - s.mouse.x) + Math.abs(y - s.mouse.y);
        if (v < bv) { bv = v; best = [x, y]; }
      }
      if (!best) continue;
      if (ev) ev.push({ kind: 'bird', id: b.id, fx: b.x, fy: b.y, x: best[0], y: best[1] });
      b.x = best[0]; b.y = best[1];
      if (isMouse(s, b.x, b.y)) {
        s.lives--; s.caught = true; s.birds = []; s.peep = null; s.birdIn = Math.max(s.birdIn, 5);
        if (ev) ev.push({ kind: 'catch', id: b.id });
        return;
      }
    }
  }

  /* ---- everything left to chance: a new run, a new floor, arrivals ---- */
  let rand = Math.random;
  const pick = (n) => Math.floor(rand() * n);
  function freeSpot(s, avoid) {
    const spots = [];
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      if (taken(s, x, y) || Math.abs(x - s.mouse.x) + Math.abs(y - s.mouse.y) < 2 || (avoid && avoid(x, y))) continue;
      spots.push({ x, y });
    }
    return spots.length ? spots[pick(spots.length)] : null;
  }
  function addElephant(s, at, ev) {
    if (!at) return;
    const e = { id: s.nextId++, x: at.x, y: at.y, look: pick(4) };
    s.els.push(e); if (ev) ev.push({ kind: 'arrive', id: e.id, x: e.x, y: e.y });
  }
  function openFloor(s, n) {
    s.floor = n; const f = spec(n);
    s.left = f.quota; s.els = []; s.birds = []; s.mouse = { x: 3, y: 7 };
    s.spot = null; s.peep = null; s.eleIn = f.everyE; s.birdIn = 5; s.cleared = false; s.caught = false;
    const first = n === 1;
    if (first) addElephant(s, { x: 3, y: 5 });
    while (s.els.length < f.opening) addElephant(s, freeSpot(s, first ? (x) => x === 3 : null));
    return s;
  }
  const newRun = () => openFloor({ turn: 0, score: 0, lives: LIVES, k: 0, sent: 0, nextId: 1 }, 1);

  /* step 6 of the turn. Changes s in place; call it on the state step() returned. */
  function arrivals(s, ev) {
    if (s.caught || s.cleared) return s;
    const f = spec(s.floor), far = (a) => Math.abs(a.x - s.mouse.x) + Math.abs(a.y - s.mouse.y) >= 3;
    if (s.peep && !taken(s, s.peep.x, s.peep.y)) {
      const b = { id: s.nextId++, type: s.peep.type, x: s.peep.x, y: s.peep.y, age: 0 };
      s.birds.push(b); if (ev) ev.push({ kind: 'enter', id: b.id, x: b.x, y: b.y, d: s.peep.d }); s.peep = null;
    }
    if (--s.birdIn <= 0 && !s.peep && s.birds.length < f.maxP) {
      const c = f.doors.filter((a) => far(a) && !taken(s, a.x, a.y));
      if (c.length) {
        const r = rand();
        const type = s.floor >= 5 ? (r < 0.2 ? 'old' : r < 0.45 ? 'waiter' : 'steward') : s.floor >= 3 && r < 0.45 ? 'waiter' : 'steward';
        s.peep = { ...c[pick(c.length)], type }; s.birdIn = f.everyP; if (ev) ev.push({ kind: 'peep' });
      }
    }
    if (--s.eleIn <= 0) {
      s.eleIn = f.everyE;
      if (s.els.length >= CAP) {
        s.lives--; if (ev) ev.push({ kind: 'crowd', ids: s.els.slice(0, 7).map((e) => e.id) });
        s.els.splice(0, 7);
      } else addElephant(s, s.spot && !taken(s, s.spot.x, s.spot.y) ? s.spot : freeSpot(s), ev);
      s.spot = null;
    }
    if (s.els.length < 3) addElephant(s, freeSpot(s, (x, y) => s.spot && s.spot.x === x && s.spot.y === y), ev);
    if (s.eleIn === 1) s.spot = freeSpot(s);
    return s;
  }

  /* ---- the demo's judgement (DESIGN.md, "Demo autopilot") ---- */
  function own(s) {
    if (s.caught) return -1000;
    let v = s.score, best = 30;
    const g = distances(s, D);
    for (const e of s.els) for (let k = 0; k < 4; k++) {
      const bx = e.x - D[k][0], by = e.y - D[k][1];
      if (!inside(bx, by)) continue;
      const w = g[by * W + bx]; if (w < 0 || w > 20) continue;
      let x = e.x, y = e.y, n = 1, worth = 0;
      for (;;) {
        const nx = x + D[k][0], ny = y + D[k][1];
        if (!inside(nx, ny)) { if (isDoor(s, x, y, k)) worth = n === 1 ? 10 : 12; break; }
        if (isPillar(s, nx, ny)) break;
        if (elephantAt(s, nx, ny)) n++; else if (peacockAt(s, nx, ny)) worth = 8;
        x = nx; y = ny;
      }
      if (worth) best = Math.min(best, w - (worth - 10) * 0.7);
    }
    v -= 1.2 * best;
    for (const b of s.birds) v -= 8 / (Math.abs(b.x - s.mouse.x) + Math.abs(b.y - s.mouse.y) || 1);
    return v - 0.5 * s.els.length + (s.cleared ? 100 : 0);
  }
  function judge(s, a, depth) {           // value of doing a, looking depth moves ahead
    const c = step(s, a); let v = own(c);
    if (depth > 1 && !c.caught && !c.cleared) { let b = -1e9; for (const n of actions(c)) b = Math.max(b, judge(c, n, depth - 1)); v = 0.3 * v + 0.7 * b; }
    return v;
  }
  function choose(s, depth) { let b = -1e9, ba = SQUEAK; for (const a of actions(s)) { const v = judge(s, a, depth); if (v > b) { b = v; ba = a; } } return ba; }

  root.Rules = { W, H, D, CAP, LIVES, SQUEAK, spec, inside, isPillar, taken, legal, actions, step, habit, newRun, openFloor, arrivals, judge, choose, setRandom: (f) => { rand = f || Math.random; } };
})(typeof window === 'undefined' ? globalThis : window);
