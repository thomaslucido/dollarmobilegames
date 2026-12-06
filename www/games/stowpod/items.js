/* Stowpod item art: 16 chunky moulded-plastic silhouettes, drawn in code.
   Each item lives in a 100-unit box centred on 0,0. Flat fill, one darker same-hue band on the
   lower-right edge (an offset copy of the silhouette), and a 3 px chocolate outline. */
(function () {
  const TAU = Math.PI * 2;
  const CHOC = '#4b2a1a';
  const COL = {
    tang: '#e8731c', teal: '#2f9e9a', brown: '#8a5634', cream: '#fbf3df', gold: '#eaa628',
    avo: '#7c8a1f', pink: '#e09a87', rust: '#a8321e', spot: '#cf9a44'
  };
  const WOOD = '#ecc58f', BEAK = '#e8731c', LEAF = '#7c8a1f', MAG = '#c8321e';

  let SHD = 3;   // shade offset in device px, set per sprite
  let LW = 6;    // outline width in units, set per sprite

  function rrect(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function ring(c, x, y, r, hole) {
    c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU, false);
    if (hole) { c.moveTo(x + hole, y); c.arc(x, y, hole, 0, TAU, true); }
  }
  // darken the lower-right band of a silhouette (whatever has been painted inside it)
  function shadeOver(c, P) {
    c.save();
    c.beginPath(); P(c); c.clip();
    const m = c.getTransform();
    c.beginPath();
    c.setTransform(1, 0, 0, 1, -SHD, -SHD); c.transform(m.a, m.b, m.c, m.d, m.e, m.f);
    P(c);
    c.setTransform(m);
    c.rect(-300, -300, 600, 600);
    c.fillStyle = 'rgba(66,30,10,0.24)';
    c.fill('evenodd');
    c.restore();
  }
  // a main moulded part: fill, optional clipped details, shade band, outline
  function part(c, P, col, det) {
    c.beginPath(); P(c); c.fillStyle = col; c.fill();
    if (det) { c.save(); c.beginPath(); P(c); c.clip(); det(c); c.restore(); }
    shadeOver(c, P);
    c.beginPath(); P(c); c.lineWidth = LW; c.stroke();
  }
  // a small flat detail with a thinner outline
  function fl(c, P, col, stroke) {
    c.beginPath(); P(c);
    if (col) { c.fillStyle = col; c.fill(); }
    if (stroke) { c.lineWidth = LW * 0.62; c.stroke(); }
  }
  function line(c, pts, w, col) {
    c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.lineWidth = w; c.strokeStyle = col || CHOC; c.stroke(); c.strokeStyle = CHOC;
  }

  const D = {};
  D.sock = (c, col) => {
    const P = (c) => {
      c.moveTo(-36, -48); c.lineTo(-4, -48); c.lineTo(-4, 10); c.quadraticCurveTo(-4, 18, 4, 20);
      c.lineTo(22, 25); c.quadraticCurveTo(40, 30, 35, 42); c.quadraticCurveTo(30, 52, 15, 48);
      c.lineTo(-18, 38); c.quadraticCurveTo(-36, 32, -36, 14); c.closePath();
    };
    part(c, P, COL.cream, (c) => {
      fl(c, (c) => { c.rect(-44, -41, 46, 9); }, col, true);
      fl(c, (c) => { c.rect(-44, -26, 46, 9); }, col, true);
      fl(c, (c) => { c.arc(29, 41, 14, 0, TAU); }, col, true);
      fl(c, (c) => { c.arc(-33, 32, 11, 0, TAU); }, col, true);
    });
  };
  D.wrench = (c, col) => {
    c.rotate(-0.62);
    part(c, (c) => rrect(c, -30, -7, 60, 14, 6), col);
    part(c, (c) => ring(c, -36, 0, 14, 6), col);
    const hx = 34, hr = 17, a = 0.52;
    part(c, (c) => { c.moveTo(hx + hr * Math.cos(a), hr * Math.sin(a)); c.arc(hx, 0, hr, a, TAU - a, false); c.lineTo(hx + 3, -6); c.lineTo(hx + 3, 6); c.closePath(); }, col);
  };
  D.banana = (c, col, key) => {
    fl(c, (c) => rrect(c, 40, -24, 11, 11, 3), '#7a4a2c', true);
    part(c, (c) => { c.moveTo(-46, -20); c.quadraticCurveTo(-8, 64, 44, -12); c.lineTo(42, -18); c.quadraticCurveTo(2, 30, -38, -24); c.closePath(); }, col, (c) => {
      if (key === 'spot') { c.fillStyle = '#6e4224'; [[-24, 6, 4], [-4, 15, 5], [18, 10, 4], [32, -2, 3], [-36, -8, 3]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }); }
      line(c, [-30, -6, -4, 10, 24, 4], LW * 0.4, 'rgba(75,42,26,0.45)');
    });
    fl(c, (c) => { c.arc(-43, -20, 4, 0, TAU); }, CHOC);
  };
  D.toothbrush = (c, col) => {
    c.rotate(-0.75);
    fl(c, (c) => rrect(c, 22, -20, 26, 14, 3), COL.cream, true);
    c.save(); for (let x = 27; x < 46; x += 5) line(c, [x, -19, x, -9], LW * 0.35); c.restore();
    part(c, (c) => rrect(c, -50, -6, 100, 12, 6), col, (c) => { fl(c, (c) => rrect(c, -42, -2, 22, 4, 2), COL.cream); });
  };
  D.pencil = (c, col) => {
    c.rotate(0.55);
    part(c, (c) => rrect(c, -50, -9, 14, 18, 5), COL.pink);
    part(c, (c) => { c.moveTo(22, -9); c.lineTo(47, 0); c.lineTo(22, 9); c.closePath(); }, WOOD, (c) => { fl(c, (c) => { c.moveTo(39, -3.5); c.lineTo(49, 0); c.lineTo(39, 3.5); c.closePath(); }, CHOC); });
    part(c, (c) => rrect(c, -36, -9, 60, 18, 2), col, (c) => { fl(c, (c) => c.rect(-40, -2.5, 66, 5), 'rgba(255,248,230,0.35)'); });
    part(c, (c) => rrect(c, -40, -10, 9, 20, 2), COL.cream, (c) => { line(c, [-36, -10, -36, 10], LW * 0.4); });
  };
  D.headphones = (c, col) => {
    part(c, (c) => { c.moveTo(-40, 6); c.arc(0, 6, 40, Math.PI, 0, false); c.lineTo(31, 6); c.arc(0, 6, 31, 0, Math.PI, true); c.closePath(); }, col);
    for (const s of [-1, 1]) {
      const x = s < 0 ? -50 : 30;
      part(c, (c) => rrect(c, x, -6, 20, 38, 9), col, (c) => { fl(c, (c) => rrect(c, s < 0 ? x + 13 : x - 2, -2, 9, 30, 4), CHOC); });
    }
  };
  D.duck = (c, col) => {
    part(c, (c) => { c.moveTo(30, 6); c.lineTo(48, -4); c.lineTo(42, 22); c.closePath(); }, col);
    part(c, (c) => { c.ellipse(4, 18, 37, 21, 0, 0, TAU); }, col, (c) => {
      c.beginPath(); c.arc(10, 12, 15, 0.25, 2.6); c.lineWidth = LW * 0.55; c.stroke();
    });
    part(c, (c) => { c.arc(-14, -14, 17, 0, TAU); }, col);
    part(c, (c) => { c.moveTo(-28, -16); c.quadraticCurveTo(-48, -16, -46, -8); c.quadraticCurveTo(-42, -2, -28, -6); c.closePath(); }, BEAK);
    fl(c, (c) => { c.arc(-16, -18, 3.6, 0, TAU); }, CHOC);
  };
  D.book = (c, col) => {
    part(c, (c) => rrect(c, -28, -40, 64, 88, 8), COL.cream, (c) => { for (let y = -28; y < 48; y += 9) line(c, [30, y, 40, y], LW * 0.3); });
    part(c, (c) => rrect(c, -36, -48, 64, 88, 8), col, (c) => {
      fl(c, (c) => c.rect(-40, -50, 13, 92), 'rgba(66,30,10,0.22)');
      line(c, [-27, -48, -27, 40], LW * 0.5);
      fl(c, (c) => rrect(c, -16, -32, 34, 20, 4), COL.cream, true);
      line(c, [-10, -24, 12, -24], LW * 0.4); line(c, [-10, -18, 6, -18], LW * 0.4);
    });
  };
  D.juice = (c, col) => {
    c.translate(0, 4);
    part(c, (c) => { rrect(c, 6, -54, 7, 30, 3); }, COL.cream);
    part(c, (c) => { rrect(c, 6, -54, 20, 7, 3); }, COL.cream);
    part(c, (c) => { c.moveTo(-26, -30); c.lineTo(26, -30); c.lineTo(29, 39); c.quadraticCurveTo(29, 46, 22, 46); c.lineTo(-22, 46); c.quadraticCurveTo(-29, 46, -29, 39); c.closePath(); }, col, (c) => {
      line(c, [-30, -21, 30, -21], LW * 0.45);
      fl(c, (c) => { c.arc(0, 13, 15, 0, TAU); }, COL.cream, true);
      fl(c, (c) => { c.arc(0, 15, 7.5, 0, TAU); }, col, true);
      fl(c, (c) => { c.ellipse(5, 5, 6, 3, -0.5, 0, TAU); }, LEAF);
    });
  };
  D.spoon = (c, col) => {
    c.rotate(-0.6);
    part(c, (c) => rrect(c, -10, -5, 60, 10, 5), col);
    part(c, (c) => { c.ellipse(-28, 0, 22, 15, 0, 0, TAU); }, col, (c) => { fl(c, (c) => { c.ellipse(-25, 2, 13, 8, 0, 0, TAU); }, 'rgba(66,30,10,0.16)'); });
  };
  D.scissors = (c, col) => {
    c.translate(-5, 0);
    for (const s of [1, -1]) {
      part(c, (c) => { c.moveTo(-10, -2 * s); c.lineTo(48, -11 * s); c.quadraticCurveTo(54, -9 * s, 48, -5 * s); c.lineTo(-8, 7 * s); c.closePath(); }, COL.cream);
      part(c, (c) => { ring(c, -30, 14 * s, 13, 7); }, col);
      part(c, (c) => { c.moveTo(-20, 6 * s); c.lineTo(-6, 1 * s); c.lineTo(-4, 7 * s); c.lineTo(-18, 13 * s); c.closePath(); }, col);
    }
    fl(c, (c) => { c.arc(0, 0, 4, 0, TAU); }, CHOC);
  };
  D.key = (c, col) => {
    c.rotate(-0.45);
    part(c, (c) => { c.moveTo(-14, -6); c.lineTo(42, -6); c.quadraticCurveTo(47, -6, 47, -1); c.lineTo(47, 6); c.lineTo(40, 6); c.lineTo(40, 14); c.lineTo(33, 14); c.lineTo(33, 6); c.lineTo(27, 6); c.lineTo(27, 18); c.lineTo(20, 18); c.lineTo(20, 6); c.lineTo(-14, 6); c.closePath(); }, col);
    part(c, (c) => ring(c, -30, 0, 19, 7), col, (c) => { line(c, [-42, -10, -38, -14], LW * 0.35); });
  };
  D.mitten = (c, col) => {
    c.translate(6, 0);
    part(c, (c) => { c.moveTo(-18, 40); c.lineTo(-20, 6); c.quadraticCurveTo(-40, 4, -42, -10); c.quadraticCurveTo(-42, -24, -29, -21); c.quadraticCurveTo(-22, -19, -20, -12); c.lineTo(-20, -22); c.quadraticCurveTo(-18, -46, 4, -46); c.quadraticCurveTo(28, -46, 26, -20); c.lineTo(24, 40); c.closePath(); }, col, (c) => {
      fl(c, (c) => { c.arc(4, -18, 6, 0, TAU); }, 'rgba(255,248,230,0.4)');
    });
    part(c, (c) => rrect(c, -25, 24, 53, 22, 7), COL.cream, (c) => { for (let x = -17; x < 26; x += 8) line(c, [x, 24, x, 46], LW * 0.35); });
  };
  D.cassette = (c, col) => {
    part(c, (c) => rrect(c, -48, -31, 96, 62, 9), col, (c) => {
      fl(c, (c) => rrect(c, -38, -23, 76, 31, 5), COL.cream, true);
      fl(c, (c) => rrect(c, -22, -14, 44, 15, 7), CHOC);
      fl(c, (c) => { ring(c, -12, -6.5, 5.5, 2.4); }, COL.cream);
      fl(c, (c) => { ring(c, 12, -6.5, 5.5, 2.4); }, COL.cream);
      fl(c, (c) => { c.moveTo(-28, 33); c.lineTo(-22, 16); c.lineTo(22, 16); c.lineTo(28, 33); c.closePath(); }, 'rgba(66,30,10,0.25)', true);
      fl(c, (c) => { c.arc(-40, 23, 2.6, 0, TAU); c.moveTo(42.6, 23); c.arc(40, 23, 2.6, 0, TAU); }, CHOC);
    });
  };
  D.yoyo = (c, col) => {
    c.translate(-7, 5);
    c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(16, -4, 18, -30, 36, -36); c.arc(42, -40, 7, 2.6, 2.6 + TAU * 0.92);
    c.lineWidth = LW * 0.55; c.stroke();
    part(c, (c) => { c.arc(0, 6, 32, 0, TAU); }, col, (c) => {
      c.beginPath(); c.arc(0, 6, 21, 0, TAU); c.lineWidth = LW * 0.45; c.stroke();
      fl(c, (c) => { c.arc(0, 6, 7, 0, TAU); }, COL.cream, true);
    });
  };
  D.sprout = (c, col) => {
    c.translate(0, 2);
    line(c, [0, -2, 0, -30], LW + 6); line(c, [0, -2, 0, -30], 6, LEAF);
    part(c, (c) => { c.ellipse(-15, -34, 15, 7, -0.45, 0, TAU); }, LEAF);
    part(c, (c) => { c.ellipse(15, -40, 15, 7, 0.45, 0, TAU); }, LEAF);
    part(c, (c) => { c.moveTo(-24, 2); c.lineTo(24, 2); c.lineTo(19, 43); c.quadraticCurveTo(18, 47, 14, 47); c.lineTo(-14, 47); c.quadraticCurveTo(-18, 47, -19, 43); c.closePath(); }, col);
    part(c, (c) => rrect(c, -29, -7, 58, 14, 5), col);
  };
  D.magnet = (c) => {
    c.rotate(-0.3);
    const P = (c) => { c.moveTo(-32, 30); c.lineTo(-32, -6); c.arc(0, -6, 32, Math.PI, 0, false); c.lineTo(32, 30); c.lineTo(14, 30); c.lineTo(14, -6); c.arc(0, -6, 14, 0, Math.PI, true); c.lineTo(-14, 30); c.closePath(); };
    part(c, P, MAG, (c) => {
      fl(c, (c) => { c.rect(-36, 16, 24, 20); c.rect(12, 16, 24, 20); }, COL.cream, true);
    });
  };

  // type list: order matters (index = type id). metal items go to the magnet.
  const TYPES = [
    { id: 'sock', cols: ['tang', 'teal', 'brown'] },
    { id: 'wrench', metal: true, cols: ['teal', 'tang', 'cream'] },
    { id: 'banana', cols: ['gold', 'avo', 'spot'] },
    { id: 'toothbrush', cols: ['tang', 'teal', 'pink'] },
    { id: 'pencil', cols: ['gold', 'avo', 'rust'] },
    { id: 'headphones', cols: ['brown', 'tang', 'teal'] },
    { id: 'duck', cols: ['gold', 'pink', 'teal'] },
    { id: 'book', cols: ['rust', 'avo', 'teal'] },
    { id: 'juice', cols: ['tang', 'pink', 'avo'] },
    { id: 'spoon', metal: true, cols: ['cream', 'gold', 'teal'] },
    { id: 'scissors', metal: true, cols: ['tang', 'teal', 'pink'] },
    { id: 'key', metal: true, cols: ['gold', 'cream', 'rust'] },
    { id: 'mitten', cols: ['rust', 'teal', 'gold'] },
    { id: 'cassette', cols: ['brown', 'tang', 'cream'] },
    { id: 'yoyo', cols: ['pink', 'gold', 'avo'] },
    { id: 'sprout', cols: ['rust', 'teal', 'gold'] }
  ];

  /* Render one item (or the magnet when ti < 0) to its own canvas.
     size = item size in CSS px (longest side), scale = layer scale, haze = mix toward the wall. */
  function makeSprite(ti, ci, size, scale, haze, dpr) {
    const box = Math.ceil(size * 1.42);
    const cv = document.createElement('canvas');
    cv.width = cv.height = Math.ceil(box * dpr);
    const c = cv.getContext('2d');
    const k = (size / 100) * scale * dpr;
    c.setTransform(k, 0, 0, k, cv.width / 2, cv.height / 2);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = CHOC;
    LW = (3 * dpr * scale) / k;
    SHD = 2.8 * dpr * scale;
    if (ti < 0) D.magnet(c);
    else { const T = TYPES[ti], key = T.cols[ci]; D[T.id](c, COL[key], key); }
    if (haze) {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = 'rgba(242,230,204,' + haze + ')';
      c.fillRect(0, 0, cv.width, cv.height);
    }
    return { c: cv, box };
  }

  window.STOW_ITEMS = { TYPES, COL, makeSprite, rrect };
})();
