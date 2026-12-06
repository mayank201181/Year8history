/* Scene 4: Comparing three kings' rise to power.
   Showpiece: Custom SVG 3-Monarch Power Radar Chart (5 axes: Claim, Force, Luck, Church, Security)
   with animated overlapping polygons for William I (1066), John (1199), and Henry VIII (1509),
   followed by Two Arthurs warning card, Custom SVG 3-Monarch Comparison Table, and Golden Pattern card. */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('quill'); d.who('scroll'); d.who('arjun'); d.who('tick');

  /* 1. Enquiry Question Banner ('enquiry') */
  const enqG = G(d.fg);
  E('rect', { x: -348, y: -215, width: 696, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, enqG);
  T(enqG, 0, -162, 'TERM 1 ENQUIRY QUESTION', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(enqG, 0, -108, 'Under what circumstances did', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(enqG, 0, -68, 'kings rise to power?', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kBadges = [
    [-212, 'WILLIAM I', '1066', 'Conquest', HST.sky],
    [0,    'JOHN',      '1199', 'Disputed', HST.amber],
    [212,  'HENRY VIII','1509', 'Peaceful', HST.emerald],
  ].map(([cx, nm, yr, tag, col]) => {
    const b = G(enqG); tr(b, cx, 78);
    E('rect', { x: -94, y: -88, width: 188, height: 176, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, b);
    E('polygon', { points: '-32,-42 -38,-68 -18,-54 0,-74 18,-54 38,-68 32,-42', fill: col, stroke: '#1E1B4B', 'stroke-width': 2.5 }, b);
    T(b, 0, -6, nm, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 28, yr, { size: 26, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 62, tag, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return b;
  });

  /* 2. SHOWPIECE: Custom SVG 3-Monarch Power Radar Chart ('william' + 'john' + 'henry') */
  const radG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, radG);
  T(radG, 0, -206, '3-MONARCH POWER RADAR (DAY ONE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Legend pills
  const leg = [
    [-216, 'William I (1066)', HST.sky],
    [0,    'John (1199)',      HST.amber],
    [216,  'Henry VIII (1509)',HST.emerald],
  ];
  leg.forEach(([lx, txt, col]) => {
    E('rect', { x: lx - 98, y: -188, width: 196, height: 32, rx: 16, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, radG);
    E('circle', { cx: lx - 78, cy: -172, r: 7, fill: col }, radG);
    T(radG, lx + 8, -166, txt, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // Pentagon radar geometry centered at (0, 8), radius R = 104
  const rcx = 0, rcy = 8, R = 104;
  const axes = [
    { lbl: 'Blood Claim', ang: -90, dx: 0, dy: -16, anchor: 'middle' },
    { lbl: 'Force Used',  ang: -18, dx: 14, dy: 6,  anchor: 'start'  },
    { lbl: 'Luck Needed', ang: 54,  dx: 12, dy: 18, anchor: 'start'  },
    { lbl: 'Church',      ang: 126, dx: -12, dy: 18, anchor: 'end'   },
    { lbl: 'Security',    ang: 198, dx: -14, dy: 6,  anchor: 'end'   },
  ];
  const pt = (i, frac) => {
    const a = axes[i].ang * Math.PI / 180;
    return [rcx + Math.cos(a) * R * frac, rcy + Math.sin(a) * R * frac];
  };
  const polyPts = vals => vals.map((v, i) => pt(i, v).map(n => n.toFixed(1)).join(',')).join(' ');

  // Concentric pentagon grid rings
  [0.33, 0.66, 1.0].forEach(f => {
    E('polygon', { points: polyPts([f, f, f, f, f]), fill: 'none', stroke: '#475569', 'stroke-width': f === 1 ? 2.5 : 1.5, 'stroke-dasharray': f < 1 ? '4 4' : '' }, radG);
  });
  axes.forEach((ax, i) => {
    const [ex, ey] = pt(i, 1);
    E('line', { x1: rcx, y1: rcy, x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: '#64748B', 'stroke-width': 1.8 }, radG);
    T(radG, (ex + ax.dx).toFixed(1), (ey + ax.dy).toFixed(1), ax.lbl, { size: 18, weight: 800, anchor: ax.anchor, fill: '#E2E8F0', font: FB });
  });

  // Animated polygons (William I, John, Henry VIII)
  const wVals = [0.24, 0.98, 0.94, 0.90, 0.22];
  const jVals = [0.55, 0.56, 0.62, 0.68, 0.42];
  const hVals = [0.96, 0.28, 0.55, 0.72, 0.96];
  const polyW = E('polygon', { points: polyPts([0, 0, 0, 0, 0]), fill: 'rgba(56,189,248,0.28)', stroke: HST.sky, 'stroke-width': 4 }, radG);
  const polyJ = E('polygon', { points: polyPts([0, 0, 0, 0, 0]), fill: 'rgba(245,158,11,0.28)', stroke: HST.amber, 'stroke-width': 4 }, radG);
  const polyH = E('polygon', { points: polyPts([0, 0, 0, 0, 0]), fill: 'rgba(34,197,94,0.28)', stroke: HST.emerald, 'stroke-width': 4 }, radG);

  // Dynamic info bar at bottom of radar
  const radBar = E('rect', { x: -332, y: 150, width: 664, height: 78, rx: 14, fill: '#1E1B4B', stroke: HST.sky, 'stroke-width': 2.5 }, radG);
  const radL1 = T(radG, 0, 181, '', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const radL2 = T(radG, 0, 210, '', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. Two Arthurs Warning ('arthurs') */
  const arthCmp = hstCompare(d.fg,
    { title: 'ARTHUR OF BRITTANY', body: 'John’s **12-year-old nephew** (Geoffrey’s son).\nBacked by France; **disappeared 1203**!', col: HST.amber },
    { title: 'PRINCE ARTHUR (TUDOR)', body: 'Henry VIII’s **older brother**.\n**Died in 1502** — luck making Henry heir!', col: HST.emerald },
    { w: 710 });
  const arthStamp = hstStamp(d.fg, 'TWO DIFFERENT ARTHURS!', '#EF4444');

  /* 4. Custom SVG 3-Monarch Comparison Table ('table') */
  const tblG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -200, 'THREE KINGS SIDE BY SIDE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const colX = [-334, -208, -28, 152, 334];
  const headers = ['Factor', 'William I (1066)', 'John (1199)', 'Henry VIII (1509)'];
  const hCols = ['#334155', '#0369A1', '#B45309', '#15803D'];
  for (let c = 0; c < 4; c++) {
    E('rect', { x: colX[c], y: -178, width: colX[c + 1] - colX[c] - 4, height: 44, rx: 8, fill: hCols[c] }, tblG);
    T(tblG, (colX[c] + colX[c + 1] - 4) / 2, -149, headers[c], { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  const tRows = [
    ['Route',    'Crisis + conquest',      'Disputed heir',          'Peaceful heir (17)'],
    ['Claim',    'Weak (great-aunt)',      'Brother; named heir',    'Bosworth + York blood'],
    ['Church',   'Papal banner + oil',     'Hubert Walter crowned',  'Crowned; broke 1534'],
    ['Luck',     'Wind, Hardrada, death',  'Richard had no son',     'Prince Arthur died 1502'],
    ['Security', 'LOW (rebels to 1075)',   'SHAKY (rival to 1203)',  'HIGH (rich, no rival)'],
  ].map((cells, r) => {
    const g = G(tblG), y = -124 + r * 68;
    for (let c = 0; c < 4; c++) {
      E('rect', { x: colX[c], y, width: colX[c + 1] - colX[c] - 4, height: 60, rx: 8, fill: c === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 1.5 }, g);
      T(g, (colX[c] + colX[c + 1] - 4) / 2, y + 36, cells[c], { size: c === 0 ? 17 : 15, weight: c === 0 ? 800 : 700, anchor: 'middle', fill: c === 0 ? '#FFE45C' : '#F1F5F9', font: FB });
    }
    return g;
  });

  /* 5. Golden Pattern Card ('pattern') */
  const patCard = hstCard(d.fg, '**THE GOLDEN PATTERN**\n**The weaker the claim**, the more a king needed **force, luck, and powerful allies** — and the **less secure** he was on day one!\nCompare all three to move from storytelling to **analysis**.', { w: 680, size: 28, tab: 'BIG TAKEAWAY', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('william') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('john') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('henry') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('arthurs') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'shock', sweat: 1 } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pattern') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } });

  d.pop(enqG, at('enquiry') + 0.06, end('enquiry') + 0.2, 775, 375);
  d.pop(arthCmp, at('arthurs') + 0.06, end('arthurs') + 0.2, 785, 345);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.2, 775, 385);
  d.pop(patCard, at('pattern') + 0.06, end('pattern') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    kBadges.forEach((b, i) => op(b, P(t, mid('enquiry', 0.12 + i * 0.22), 0.3, pop)));

    // Radar stays up across william + john + henry
    const rVis = win(t, at('william') - 0.05, end('henry') + 0.22, 0.22);
    op(radG, rVis);
    if (rVis > 0) {
      tr(radG, 775, 385, 0.96);
      const pw = P(t, at('william') + 0.15, 0.7, easeOut);
      const pj = P(t, at('john') + 0.15, 0.7, easeOut);
      const ph = P(t, at('henry') + 0.15, 0.7, easeOut);
      attr(polyW, 'points', polyPts(wVals.map(v => v * pw)));
      attr(polyJ, 'points', polyPts(jVals.map(v => v * pj)));
      attr(polyH, 'points', polyPts(hVals.map(v => v * ph)));

      if (t >= at('henry') - 0.05) {
        attr(radBar, 'stroke', HST.emerald);
        setText(radL1, 'HENRY VIII (APR 1509): PEACEFUL INHERITANCE, AGED 17');
        setText(radL2, 'Bosworth (22 Aug 1485) & Elizabeth of York · Rich treasury · HIGH security');
      } else if (t >= at('john') - 0.05) {
        attr(radBar, 'stroke', HST.amber);
        setText(radL1, 'JOHN (27 MAY 1199): DISPUTED INHERITANCE');
        setText(radL2, 'Backed by Eleanor, Marshal & Hubert Walter · SHAKY until rival vanished (1203)');
      } else {
        attr(radBar, 'stroke', HST.sky);
        setText(radL1, 'WILLIAM I (14 OCT 1066): CRISIS + CONQUEST');
        setText(radL2, 'Weak blood · Hastings + papal banner + luck (wind, Hardrada) · LOW security');
      }
    }

    const as = t >= mid('arthurs', 0.42) && t <= end('arthurs') + 0.2;
    op(arthStamp, as ? 1 : 0);
    if (as) { tr(arthStamp, 785, 575); arthStamp.set(P(t, mid('arthurs', 0.42), 0.38, linear)); }

    tRows.forEach((r, i) => op(r, P(t, mid('table', 0.08 + i * 0.14), 0.28, pop)));
  };
});
