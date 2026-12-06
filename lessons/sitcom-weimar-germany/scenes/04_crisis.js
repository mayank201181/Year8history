/* Scene 4: 1923: the year of crisis (crisis).
   Showpiece 1: Animated 4-step Ruhr -> Resist -> Print -> Prices chain.
   Showpiece 2: Custom SVG 1923 Loaf-of-Bread Hyperinflation Log-Scale Curve (0.63 -> 200bn marks + $1=4.2tn).
   Showpiece 3: Frau Weber vs Herr Fischer winners & losers comparison + Munich Putsch FAILED! vs useful long-term. */
scene('crisis', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('quill'); d.who('arjun'); d.who('scroll');

  /* 1. 4-step Ruhr -> Resist -> Print -> Prices Chain ('ruhr' + 'chain' + 'hyper') */
  const chainG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, chainG);
  T(chainG, 0, -194, '1923 CHAIN: RUHR → RESIST → PRINT → PRICES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cSteps = [
    ['1. RUHR (11 Jan 1923)', 'Missed reparations → French & Belgian troops occupy coal & steel heartland', HST.sky],
    ['2. RESIST (Passive resistance)', 'Government tells Ruhr workers to strike (non-violently) → factories idle', HST.gold],
    ['3. PRINT MONEY', 'Less tax & fewer goods, yet strikers still need wages → presses run nonstop', HST.amber],
    ['4. HYPERINFLATION', 'Floods of paper chase scarce goods → trust collapses; paid twice a day!', HST.crimson],
  ].map(([hd, bd, col], i) => {
    const g = G(chainG); tr(g, 0, -124 + i * 96);
    E('rect', { x: -322, y: -36, width: 644, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -302, -6, hd, { size: 21, weight: 800, fill: col });
    T(g, -302, 22, bd, { size: 17, weight: 600, fill: '#F1F5F9', font: FB });
    if (i < 3) {
      E('path', { d: 'M0,41 L0,56 M-8,49 L0,57 L8,49', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
    }
    return g;
  });

  /* 2. Showpiece: Custom SVG 1923 Loaf-of-Bread Hyperinflation Log-Scale Curve ('loaf') */
  const loafG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, loafG);
  T(loafG, 0, -200, 'PRICE OF 1 LOAF OF BREAD IN MARKS (LOG SCALE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loafG, 0, -172, 'Each gridline is 1,000 times higher than the one below', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Plot area: x from -205 to 305, y from -120 (1 trillion) to 140 (1 mark); step = 65 px per 1000x
  const gx0 = -205, gx1 = 305, y1Mark = 140, yStep = 65;
  const gridLbls = [
    ['1 trillion', -120], ['1 billion', -55], ['1 million', 10], ['1,000', 75], ['1 mark', 140],
  ];
  gridLbls.forEach(([lbl, yy]) => {
    E('line', { x1: gx0, y1: yy, x2: gx1, y2: yy, stroke: '#334155', 'stroke-width': 2 }, loafG);
    T(loafG, gx0 - 14, yy + 6, lbl, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  // Axes
  E('line', { x1: gx0, y1: -130, x2: gx0, y2: 162, stroke: '#F8FAFC', 'stroke-width': 3 }, loafG);
  E('line', { x1: gx0, y1: 162, x2: gx1, y2: 162, stroke: '#F8FAFC', 'stroke-width': 3 }, loafG);

  // Exact log10 y-positions: y = 140 - (log10(price)/3)*65
  const pts = [
    { x: -165, y: 144.3, yr: '1918',   lbl: '0.63',      col: HST.emerald, lx: -165, ly: 126 },
    { x: -55,  y: 88.0,  yr: 'Jan 23', lbl: '250',       col: HST.gold,    lx: -55,  ly: 68 },
    { x: 60,   y: 63.3,  yr: 'Jul 23', lbl: '3,465',     col: HST.amber,   lx: 60,   ly: 43 },
    { x: 175,  y: 6.2,   yr: 'Sep 23', lbl: '~1.5m',     col: HST.rose,    lx: 175,  ly: -14 },
    { x: 280,  y: -104.9,yr: 'Nov 23', lbl: '~200 BILLION', col: HST.crimson, lx: 225, ly: -124 },
  ];
  const pathD = 'M' + pts.map(p => `${p.x},${p.y.toFixed(1)}`).join(' L');
  const curveGlow = E('path', { d: pathD, fill: 'none', stroke: '#EF4444', 'stroke-width': 10, opacity: 0.35, pathLength: 1, 'stroke-dasharray': '1 1' }, loafG);
  const curveLine = E('path', { d: pathD, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, loafG);

  const ptEls = pts.map(p => {
    const g = G(loafG);
    E('circle', { cx: p.x, cy: p.y, r: 9, fill: p.col, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
    T(g, p.lx, p.ly, p.lbl, { size: p.yr === 'Nov 23' ? 19 : 18, weight: 800, anchor: 'middle', fill: p.yr === 'Nov 23' ? '#FFE45C' : '#FFFFFF' });
    T(loafG, p.x, 188, p.yr, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  // Mini bread loaf icon + $1 = 4.2 trillion marks callout inside top-left of chart
  const dolBox = G(loafG); tr(dolBox, -68, -74);
  E('rect', { x: -120, y: -38, width: 240, height: 76, rx: 12, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 2.5 }, dolBox);
  E('ellipse', { cx: -78, cy: 0, rx: 26, ry: 15, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2 }, dolBox);
  T(dolBox, 20, -6, 'Nov 1923: $1 =', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(dolBox, 20, 20, '4.2 TRILLION!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loafG, 50, 222, '1914: $1 = 4.2 marks  ·  Jul → Nov 1923: ~60 million times higher!', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 3. Winners & Losers ('weber' + 'fischer') */
  const winLose = hstCompare(d.fg,
    { title: 'WHO LOST (FRAU WEBER)', body: 'Retired teacher with **100,000 marks** saved — could not buy **one loaf**!\n\n**Savers**, **pensioners** & workers with lagging wages were ruined.', col: HST.crimson },
    { title: 'WHO GAINED (HERR FISCHER)', body: 'Factory owner cleared his **100,000-mark** debt with worthless paper!\n\n**Borrowers**, some businessmen & **farmers** with food gained.', col: HST.emerald },
    { w: 720 }
  );
  const bitterChip = chip(d.fg, 'Ruined middle-class savers never forgave Weimar!', { size: 22, fill: '#7F1D1D', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 4. Munich Putsch ('putsch' + 'fail' + 'useful') */
  const putschCard = hstCard(d.fg, '**MUNICH (BEER HALL) PUTSCH · 8–9 NOV 1923**\n• **Hitler** & General **Ludendorff** tried to seize Bavaria & march on Berlin\n• Police opened fire on the march: **16 Nazis** & **4 policemen** killed\n• Bavarian leaders refused support; Nazis were still a tiny local party!', { w: 700, size: 25, tab: 'ARMED COUP ATTEMPT', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });
  const failStamp = hstStamp(d.fg, 'FAILED!', '#EF4444');

  const usefulCard = hstCard(d.fg, '**WHY IT STILL HELPED HITLER LONG-TERM**\n• **1924 trial**: national publicity across Germany\n• Sympathetic judges: served **~9 months** of 5 yrs in **Landsberg prison**\n• Wrote **Mein Kampf** (“My Struggle”) & switched tactics:\n  win power **legally through elections**, not by force!', { w: 700, size: 25, tab: 'TACTICAL SHIFT', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('hyper') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('loaf') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('weber') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('fischer') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('putsch') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('fail') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'smug' } } })
    .shot(at('useful') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(loafG, at('loaf') + 0.06, end('loaf') + 0.2, 775, 385);
  d.pop(bitterChip, mid('fischer', 0.62), end('fischer') + 0.2, 775, 575);
  d.pop(usefulCard, at('useful') + 0.06, end('useful') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    // 4-step chain across ruhr + chain + hyper
    const cVis = win(t, at('ruhr') - 0.05, end('hyper') + 0.22, 0.22);
    op(chainG, cVis);
    if (cVis > 0) {
      tr(chainG, 775, 382, 0.96);
      op(cSteps[0], P(t, at('ruhr') + 0.08, 0.28, pop));
      op(cSteps[1], P(t, mid('chain', 0.22), 0.28, pop));
      op(cSteps[2], P(t, mid('chain', 0.58), 0.28, pop));
      op(cSteps[3], P(t, at('hyper') + 0.08, 0.28, pop));
    }
    // Log-scale curve animation during 'loaf'
    const lp = P(t, at('loaf') + 0.10, Math.max(2.0, mid('loaf', 0.62) - at('loaf') - 0.10), linear);
    curveLine.setAttribute('stroke-dashoffset', (1 - lp).toFixed(4));
    curveGlow.setAttribute('stroke-dashoffset', (1 - lp).toFixed(4));
    ptEls.forEach((g, i) => op(g, P(t, mid('loaf', 0.06 + i * 0.13), 0.22, pop)));
    op(dolBox, P(t, mid('loaf', 0.64), 0.28, pop));

    // Winners & Losers stays up across weber + fischer
    const wVis = win(t, at('weber') - 0.05, end('fischer') + 0.22, 0.22);
    op(winLose, wVis);
    if (wVis > 0) tr(winLose, 775, 355, 0.96);

    // Putsch card stays up across putsch + fail, with FAILED! stamp on fail
    const pVis = win(t, at('putsch') - 0.05, end('fail') + 0.22, 0.22);
    op(putschCard, pVis);
    if (pVis > 0) tr(putschCard, 780, 345, 0.96);
    const fs = t >= at('fail') + 0.08 && t <= end('fail') + 0.22;
    op(failStamp, fs ? 1 : 0);
    if (fs) { tr(failStamp, 780, 565); failStamp.set(P(t, at('fail') + 0.08, 0.36, linear)); }
  };
});
