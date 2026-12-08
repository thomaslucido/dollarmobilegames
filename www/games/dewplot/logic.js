/* Dewplot logic: garden model, rule checks, logic solver and the sliced puzzle generator.
   Plain script; attaches to window.DewLogic (and module.exports for node tests). */
(function (root) {
  const GRASS = 0, HEDGE = 1, STONE = 2, CACTUS = 3;
  const U = 0, SP = 1, EM = 2;

  // ---------- difficulty curve (DESIGN.md) ----------
  // 8x8 gardens use +0.03 block density over the table (the designer's generator knob)
  // so open lawns are accepted often enough by the uniqueness check.
  const CURVE = [
    null,
    { n: 5, d: 0.20, k: 0, keep: 1.00, lv: 1, bonus: 20, drain: 1.00 },
    { n: 5, d: 0.20, k: 0, keep: 0.75, lv: 1, bonus: 20, drain: 1.00 },
    { n: 6, d: 0.19, k: 0, keep: 0.65, lv: 1, bonus: 30, drain: 1.00 },
    { n: 6, d: 0.18, k: 1, keep: 0.55, lv: 1, bonus: 30, drain: 1.00 },
    { n: 7, d: 0.18, k: 1, keep: 0.45, lv: 1, bonus: 42, drain: 1.10 },
    { n: 7, d: 0.17, k: 1, keep: 0.35, lv: 2, bonus: 42, drain: 1.10 },
    { n: 7, d: 0.17, k: 2, keep: 0.25, lv: 2, bonus: 42, drain: 1.15 },
    { n: 8, d: 0.16, k: 2, keep: 0.20, lv: 2, bonus: 55, drain: 1.15 }
  ];
  const DENS8 = 0.03;
  function params(g) {
    let p;
    if (g < CURVE.length) p = Object.assign({}, CURVE[g]);
    else p = { n: 8, d: 0.15, k: g % 3 === 0 ? 3 : 2, keep: 0, lv: 2, bonus: Math.max(30, 55 - 2 * (g - 8)), drain: Math.min(1.6, 1.15 + 0.05 * (g - 8)) };
    if (p.n === 8) p.d += DENS8;
    p.par = { 5: 25, 6: 35, 7: 50, 8: 65 }[p.n];
    p.g = g;
    return p;
  }

  // ---------- geometry ----------
  // Build the derived tables for a garden: views (line of sight incl. self), per-direction reach, stone neighbours.
  function prepare(n, type, num) {
    const N = n * n, views = new Array(N), reach = new Array(N), nbrs = new Array(N);
    const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
    for (let c = 0; c < N; c++) {
      const x = c % n, y = (c / n) | 0;
      const nb = [];
      for (let d = 0; d < 4; d++) { const xx = x + DX[d], yy = y + DY[d]; if (xx >= 0 && yy >= 0 && xx < n && yy < n) nb.push(yy * n + xx); }
      nbrs[c] = nb;
      if (type[c] === HEDGE || type[c] === STONE) { views[c] = null; reach[c] = null; continue; }
      const v = [c], r = [0, 0, 0, 0];
      for (let d = 0; d < 4; d++) {
        let xx = x + DX[d], yy = y + DY[d];
        while (xx >= 0 && yy >= 0 && xx < n && yy < n) {
          const e = yy * n + xx;
          if (type[e] === HEDGE || type[e] === STONE) break;
          v.push(e); r[d]++;
          xx += DX[d]; yy += DY[d];
        }
      }
      views[c] = v; reach[c] = r;
    }
    const stones = [], grass = [], cacti = [];
    for (let c = 0; c < N; c++) {
      if (type[c] === STONE && num[c] >= 0) stones.push(c);
      if (type[c] === GRASS) grass.push(c);
      if (type[c] === CACTUS) cacti.push(c);
    }
    const stoneNb = {};
    for (const s of stones) stoneNb[s] = nbrs[s].filter((e) => type[e] === GRASS);
    return { n, N, type, num, views, reach, nbrs, stones, grass, cacti, stoneNb };
  }

  // ---------- logic solver ----------
  function setS(P, st, c, order) {
    if (st[c] === SP) return true;
    if (st[c] !== U) return false;
    st[c] = SP; if (order) order.push(c, SP);
    const v = P.views[c];
    for (let i = 1; i < v.length; i++) {
      const d = v[i];
      if (P.type[d] === CACTUS) return false;
      if (st[d] === SP) return false;
      if (st[d] === U) { st[d] = EM; if (order) order.push(d, EM); }
    }
    return true;
  }
  function setE(P, st, c, order) {
    if (st[c] === EM) return true;
    if (st[c] !== U) return false;
    st[c] = EM; if (order) order.push(c, EM);
    return true;
  }
  // Level 1: R1 (inside setS), R3, R4, R5 to a fixed point. Returns false on contradiction.
  function L1(P, st, order) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const s of P.stones) {
        const nb = P.stoneNb[s], want = P.num[s];
        let ns = 0, nu = 0;
        for (const e of nb) { if (st[e] === SP) ns++; else if (st[e] === U) nu++; }
        if (ns > want || ns + nu < want) return false;
        if (nu > 0 && ns === want) { for (const e of nb) if (st[e] === U) setE(P, st, e, order); changed = true; }
        else if (nu > 0 && ns + nu === want) { for (const e of nb) if (st[e] === U && !setS(P, st, e, order)) return false; changed = true; }
      }
      for (const d of P.grass) {
        const v = P.views[d];
        let wet = false, cand = -1, nc = 0;
        for (let i = 0; i < v.length; i++) {
          const e = v[i];
          if (st[e] === SP) { wet = true; break; }
          if (st[e] === U && P.type[e] === GRASS) { nc++; cand = e; }
        }
        if (wet) continue;
        if (nc === 0) return false;
        if (nc === 1) { if (!setS(P, st, cand, order)) return false; changed = true; }
      }
    }
    return true;
  }
  function initState(P) {
    const st = new Int8Array(P.N).fill(-1);
    for (const c of P.grass) st[c] = U;
    // R2: cells a cactus can see must stay empty
    for (const k of P.cacti) for (const e of P.views[k]) if (e !== k && P.type[e] === GRASS) st[e] = EM;
    return st;
  }
  // Generator form so the puzzle generator can slice its work across frames.
  function* solveG(P, level, order) {
    const st = initState(P);
    if (order) { const seen = new Set(); for (const k of P.cacti) for (const e of P.views[k]) if (e !== k && P.type[e] === GRASS && !seen.has(e)) { seen.add(e); order.push(e, EM); } }
    if (!L1(P, st, order)) return { ok: false, st };
    if (level >= 2) {
      let progress = true;
      while (progress) {
        progress = false;
        for (const c of P.grass) {
          if (st[c] !== U) continue;
          yield;
          let t = st.slice();
          if (!(setS(P, t, c, null) && L1(P, t, null))) {
            if (!setE(P, st, c, order) || !L1(P, st, order)) return { ok: false, st };
            progress = true; continue;
          }
          t = st.slice();
          if (!(setE(P, t, c, null) && L1(P, t, null))) {
            if (!setS(P, st, c, order) || !L1(P, st, order)) return { ok: false, st };
            progress = true;
          }
        }
      }
    }
    for (const c of P.grass) if (st[c] === U) return { ok: false, st };
    return { ok: true, st };
  }
  function runSync(gen) { let r = gen.next(); while (!r.done) r = gen.next(); return r.value; }
  function solve(P, level, order) { return runSync(solveG(P, level, order)); }

  // ---------- rule check for the live board ----------
  // spr: Uint8Array of sprinklers. Returns breaks, stone counts and solved flag.
  function evaluate(P, spr) {
    const clashes = [], over = [], wetCacti = [], exact = {};
    const wet = new Uint8Array(P.N);
    for (let c = 0; c < P.N; c++) {
      if (!spr[c]) continue;
      const v = P.views[c];
      for (const e of v) {
        wet[e] = 1;
        if (e > c && spr[e]) clashes.push([c, e]);
        if (P.type[e] === CACTUS && wetCacti.indexOf(e) < 0) wetCacti.push(e);
      }
    }
    let stonesOk = true;
    for (const s of P.stones) {
      let k = 0; for (const e of P.stoneNb[s]) if (spr[e]) k++;
      if (k > P.num[s]) over.push(s);
      if (k === P.num[s]) exact[s] = 1; else stonesOk = false;
    }
    let dry = 0; for (const c of P.grass) if (!wet[c]) dry++;
    const keys = [];
    clashes.forEach((p) => keys.push('c' + p[0] + '-' + p[1]));
    over.forEach((s) => keys.push('s' + s));
    wetCacti.forEach((k) => keys.push('k' + k));
    const broken = keys.length > 0;
    return { clashes, over, wetCacti, exact, wet, dry, keys, broken, solved: !broken && stonesOk && dry === 0 };
  }

  // ---------- generator ----------
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function layout(n, d) {
    const N = n * n, type = new Uint8Array(N);
    let B = Math.round(d * N);
    const odd = n % 2 === 1, mid = (N - 1) / 2;
    if (B % 2 === 1) {
      if (odd) { type[mid] = HEDGE; B--; }
      else B += Math.random() < 0.5 ? 1 : -1;
    }
    const half = []; for (let c = 0; c < N; c++) if (c < N - 1 - c) half.push(c);
    shuffle(half);
    for (let i = 0; i < B / 2; i++) { type[half[i]] = HEDGE; type[N - 1 - half[i]] = HEDGE; }
    for (let r = 0; r < n; r++) {
      let rowAll = true, colAll = true;
      for (let k = 0; k < n; k++) { if (type[r * n + k] !== HEDGE) rowAll = false; if (type[k * n + r] !== HEDGE) colAll = false; }
      if (rowAll || colAll) return null;
    }
    return type;
  }

  function candidate(p) {
    const n = p.n, N = n * n;
    const type = layout(n, p.d); if (!type) return null;
    const num = new Int8Array(N).fill(-1);
    // cacti
    const free = []; for (let c = 0; c < N; c++) if (type[c] === GRASS) free.push(c);
    shuffle(free);
    const cac = [];
    for (const c of free) {
      if (cac.length >= p.k) break;
      const x = c % n, y = (c / n) | 0;
      if (cac.every((k) => Math.max(Math.abs(k % n - x), Math.abs(((k / n) | 0) - y)) >= 2)) cac.push(c);
    }
    if (cac.length < p.k) return null;
    cac.forEach((c) => { type[c] = CACTUS; });
    let P = prepare(n, type, num);
    const forb = new Uint8Array(N);
    for (const k of P.cacti) for (const e of P.views[k]) if (e !== k) forb[e] = 1;
    // solution: greedy on shuffled allowed cells (a few reshuffles before giving up on this layout)
    let sol = null, count = 0;
    const allowedBase = P.grass.filter((c) => !forb[c]);
    for (let tryNo = 0; tryNo < 8 && !sol; tryNo++) {
      const s = new Uint8Array(N), wet = new Uint8Array(N);
      count = 0;
      for (const c of shuffle(allowedBase.slice())) {
        if (wet[c]) continue;
        s[c] = 1; count++;
        for (const e of P.views[c]) wet[e] = 1;
      }
      let good = true;
      for (const c of P.grass) if (!wet[c]) { good = false; break; }
      for (const k of P.cacti) if (wet[k]) good = false;
      if (good) sol = s;
    }
    if (!sol) return null;
    // numbers: every block is a stone with its count
    for (let c = 0; c < N; c++) if (type[c] === HEDGE) {
      type[c] = STONE; let k = 0;
      for (const e of P.nbrs[c]) if (sol[e]) k++;
      num[c] = k;
    }
    P = prepare(n, type, num);
    return { n, type, num, sol, count, P };
  }

  function finish(cand, p, order, logical) {
    const sol = [];
    for (let c = 0; c < cand.n * cand.n; c++) if (cand.sol[c]) sol.push(c);
    const ord = [];
    if (order && logical) for (let i = 0; i < order.length; i += 2) ord.push([order[i], order[i + 1]]);
    else sol.forEach((c) => ord.push([c, SP]));
    return { n: cand.n, type: cand.type, num: cand.num, sol, order: ord, p, logical: !!logical };
  }

  // Sliced generator: yields often; returns a garden { n, type, num, sol, order, p, logical }.
  function* generateG(g) {
    const p = params(g);
    let fb = null, fbSolved = false;
    for (let attempt = 0; attempt < 400; attempt++) {
      yield;
      const cand = candidate(p);
      if (!cand) continue;
      if (!fb) fb = cand;
      if (cand.count < p.n - 1) continue;
      const full = yield* solveG(cand.P, p.lv, null);
      if (!full.ok) { if (!fbSolved) fb = cand; continue; }
      fb = cand; fbSolved = true;
      // thin the clues
      const blocks = cand.P.stones.length;
      let numbered = blocks;
      const tryOrder = shuffle(cand.P.stones.slice());
      for (const s of tryOrder) {
        if (blocks === 0 || numbered / blocks <= p.keep + 1e-9) break;
        const keepNum = cand.num[s];
        cand.type[s] = HEDGE; cand.num[s] = -1;
        const P2 = prepare(cand.n, cand.type, cand.num);
        const r = yield* solveG(P2, p.lv, null);
        if (r.ok) { numbered--; cand.P = P2; }
        else { cand.type[s] = STONE; cand.num[s] = keepNum; }
      }
      cand.P = prepare(cand.n, cand.type, cand.num);
      const order = [];
      const fin = yield* solveG(cand.P, p.lv, order);
      if (fin.ok) return finish(cand, p, order, true);
    }
    // should not happen at these sizes; keep the last candidate with all its numbers
    if (typeof console !== 'undefined' && root.DEWPLOT_DEBUG) console.warn('dewplot: generator fallback', g);
    if (!fb) { while (!fb) fb = candidate(p); }
    const P = prepare(fb.n, fb.type, fb.num);
    const order = [];
    const r = solve(P, 2, order);
    return finish(fb, p, order, r.ok);
  }
  function generate(g) { return runSync(generateG(g)); }

  const api = { GRASS, HEDGE, STONE, CACTUS, U, SP, EM, params, prepare, solve, solveG, evaluate, generate, generateG, runSync };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DewLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
