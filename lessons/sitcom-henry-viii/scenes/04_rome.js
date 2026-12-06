/* Scene 4: The Break with Rome (Section 4).
   Showpiece 1: Custom SVG Break-with-Rome Power Shift (Before 1534: Pope over Church courts/taxes/bishops
   vs After Nov 1534: King Henry VIII crowned Supreme Head over BOTH State & Church; Pope crossed out;
   Parliament strengthened!).
   Showpiece 2: Custom SVG HMPR 4-Motive Hub ("Heirs Make Popes Rage").
   Also: Cromwell & Cranmer compare, 1533 timeline, verbatim Act of Supremacy quote (hstQuote),
   Fisher & More execution + verbatim More quote, Not Protestant myth-buster, and Four Thomases grid. */
scene('rome', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('scroll'); d.who('arjun'); d.who('quill');

  /* 1. New Advisers: Cromwell & Cranmer ('newmen') */
  const menCmp = hstCompare(d.fg,
    { title: 'THOMAS CROMWELL', col: HST.sky, body: '• Self-made lawyer from **Putney**.\n• Chief minister from about **1532**.\n• Saw **Parliament** could pass laws cutting England off from Rome.' },
    { title: 'THOMAS CRANMER', col: HST.emerald, body: '• Scholar who favoured Church reform.\n• Became **Archbishop of Canterbury** in **1533**.\n• Could end Henry’s marriage in England!' },
    { w: 710 });

  /* 2. 1533 Fast-Track Timeline ('steps') */
  const t1533 = hstTimeline(d.fg, 'THE BREAK UNFOLDS · 1533', [
    ['Jan 1533', 'Henry secretly marries pregnant **Anne Boleyn**'],
    ['1533', '**Act in Restraint of Appeals**: no appeals to Rome'],
    ['May 1533', 'Cranmer declares marriage to Catherine **invalid**'],
    ['Sep 1533', 'Anne gives birth to daughter **Elizabeth**'],
  ], { w: 710, stroke: HST.gold });

  /* 3. Act of Supremacy Verbatim Quote ('supremacy') */
  const supQ = hstQuote(d.fg, {
    text: 'The King our sovereign lord, his heirs and successors… shall be taken, accepted and reputed the only supreme head in earth of the Church of England.',
    who: 'Act of Supremacy (modern spelling)',
    when: 'Nov 1534',
    w: 710,
    size: 25,
  });

  /* 4. Showpiece 1: Custom SVG Break-with-Rome Power Shift ('shift') */
  const shG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, shG);
  T(shG, 0, -188, 'THE POWER SHIFT: BEFORE vs AFTER 1534', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left Panel: BEFORE 1534
  const befG = G(shG); tr(befG, -180, -8);
  E('rect', { x: -152, y: -150, width: 304, height: 296, rx: 16, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, befG);
  T(befG, 0, -118, 'BEFORE 1534', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Pope top right, King top left
  E('rect', { x: -136, y: -92, width: 124, height: 54, rx: 10, fill: '#451A03', stroke: HST.gold, 'stroke-width': 2.5 }, befG);
  T(befG, -74, -59, 'KING', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 12, y: -92, width: 124, height: 54, rx: 10, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 2.5 }, befG);
  T(befG, 74, -59, 'POPE (Rome)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Arrows down to State & Church
  E('line', { x1: -74, y1: -38, x2: -74, y2: 18, stroke: HST.gold, 'stroke-width': 3 }, befG);
  E('line', { x1: 74, y1: -38, x2: 74, y2: 18, stroke: HST.crimson, 'stroke-width': 3 }, befG);
  E('rect', { x: -136, y: 18, width: 124, height: 102, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: HST.gold, 'stroke-width': 2 }, befG);
  T(befG, -74, 56, 'STATE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(befG, -74, 86, 'Laws & army', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 12, y: 18, width: 124, height: 102, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: HST.crimson, 'stroke-width': 2 }, befG);
  T(befG, 74, 50, 'CHURCH', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(befG, 74, 76, 'Bishops,', { size: 15, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(befG, 74, 98, 'courts & tax', { size: 15, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Center shift arrow
  const shArr = arrow(shG, -20, -10, 22, -10, { color: '#FFE45C', width: 7, head: 16 });

  // Right Panel: AFTER NOV 1534
  const aftG = G(shG); tr(aftG, 180, -8);
  E('rect', { x: -152, y: -150, width: 304, height: 296, rx: 16, fill: '#2E1065', stroke: HST.gold, 'stroke-width': 4 }, aftG);
  T(aftG, 0, -118, 'AFTER NOV 1534', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Crowned Henry VIII at very top spanning both!
  E('rect', { x: -134, y: -96, width: 268, height: 64, rx: 12, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 3.5 }, aftG);
  T(aftG, 0, -68, 'HENRY VIII · SUPREME HEAD', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aftG, 0, -44, '(No foreign Pope above him!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Split arrows down to State AND Church
  E('path', { d: 'M-64,-32 V14 M64,-32 V14', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, aftG);
  E('rect', { x: -136, y: 14, width: 124, height: 68, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: HST.emerald, 'stroke-width': 2.5 }, aftG);
  T(aftG, -74, 54, 'STATE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 12, y: 14, width: 124, height: 68, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: HST.emerald, 'stroke-width': 2.5 }, aftG);
  T(aftG, 74, 44, 'CHURCH', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(aftG, 74, 68, 'Bishops & tax', { size: 14, weight: 600, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Pope crossed out at bottom of right panel
  E('rect', { x: -96, y: 96, width: 192, height: 36, rx: 8, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, aftG);
  T(aftG, 0, 120, 'Pope in Rome: NO POWER', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const pStrike = strike(aftG, -88, 114, 88, '#EF4444');

  // Bottom bar: Parliament strengthened
  E('rect', { x: -332, y: 154, width: 664, height: 54, rx: 12, fill: '#0F172A', stroke: HST.sky, 'stroke-width': 3 }, shG);
  T(shG, 0, 187, 'Passing Acts of Parliament gave the Break force of law — strengthening Parliament too!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 5. Opposition & Sir Thomas More ('more') */
  const moreCardClean = hstCard(d.fg, '**ENFORCING THE BREAK (1534–1535)**\n• **Act of Succession (1534):** subjects must swear an oath.\n• **Treason Act (1534):** even **saying** the king is a heretic/tyrant = treason.\n• Bishop **John Fisher** & **Sir Thomas More** refused → executed **1535**.', { w: 690, size: 24, tab: 'TREASON & EXECUTION', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });
  const moreQ = hstQuote(d.fg, {
    text: "the King's good servant, but God's first",
    who: 'Sir Thomas More on the scaffold',
    when: '6 July 1535',
    w: 690,
    size: 26,
  });

  /* 6. Showpiece 2: Custom SVG HMPR 4-Motive Hub ('motives') */
  const hmprG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hmprG);
  T(hmprG, 0, -188, '4 MOTIVES: H M P R — “HEIRS MAKE POPES RAGE”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mBoxes = [
    [-174, -84, '1. HEIR (Trigger)', 'Marry Anne for a legitimate son; avoid civil war.', '#450A0A', HST.crimson],
    [174, -84, '2. MONEY', 'Church taxes go to Henry; later abbey land & wealth.', '#064E3B', HST.emerald],
    [-174, 114, '3. POWER', 'No foreign Pope above king; control bishops & courts.', '#1E1B4B', HST.violet],
    [174, 114, '4. RELIGION', 'Reformation & Protestant ideas (Anne, Cranmer, Cromwell).', '#0C4A6E', HST.sky],
  ].map(([cx, cy, hd, bd, fill, col]) => {
    const g = G(hmprG); tr(g, cx, cy);
    E('rect', { x: -158, y: -62, width: 316, height: 124, rx: 16, fill, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -26, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 18, 286, FB, 600);
    ls.forEach((l, k) => T(g, 0, 8 + k * 25, l, { size: 18, weight: 600, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });
  // Central hub pill
  const hub = G(hmprG); tr(hub, 0, 15);
  E('rect', { x: -124, y: -32, width: 248, height: 64, rx: 14, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 4 }, hub);
  T(hub, 0, -2, 'BREAK WITH ROME', { size: 21, weight: 800, anchor: 'middle', fill: SC_INK });
  T(hub, 0, 22, '1532–1534', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F' });

  /* 7. NOT Protestant Myth-Buster ('catholic') */
  const cathCard = hstCard(d.fg, '**ENGLAND WAS NOT YET PROTESTANT!**\n• Henry rejected the **Pope’s authority**, NOT Catholic beliefs.\n• He kept the **Mass** and most Catholic practices.\n• What changed was **who sat at the top**: King instead of Pope!', { w: 680, size: 26, tab: 'HUGE EXAM TRAP!', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const cathStamp = hstStamp(d.fg, 'KEPT CATHOLIC BELIEFS!', '#F5B731');

  /* 8. The Four Thomases ('four') */
  const thomG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, thomG);
  T(thomG, 0, -176, 'THE FOUR THOMASES — NEVER MIX THEM UP!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tRows = [
    ['WOLSEY FELL', 'Failed to get annulment; lost power 1529, died 1530.', HST.crimson],
    ['CROMWELL FIXED', 'Chief minister; passed Break through Parliament.', HST.sky],
    ['CRANMER FREED', 'Archbishop of Canterbury (1533); annulled 1st marriage.', HST.emerald],
    ['MORE REFUSED', 'Refused the oath rejecting the Pope; executed 1535.', HST.amber],
  ].map(([hd, bd, col], i) => {
    const r = G(thomG); tr(r, 0, -104 + i * 86);
    E('rect', { x: -316, y: -32, width: 632, height: 68, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -296, 8, hd, { size: 22, weight: 800, fill: col });
    T(r, -74, 8, bd, { size: 17, weight: 600, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('steps') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('supremacy') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('shift') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('more') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('motives') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('catholic') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.04, mood: 'annoyed' } } })
    .shot(at('four') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.95, mood: 'smug' } } });

  d.pop(menCmp, at('newmen') + 0.06, end('newmen') + 0.2, 775, 380);
  d.pop(t1533, at('steps') + 0.06, end('steps') + 0.2, 775, 385);
  d.pop(supQ, at('supremacy') + 0.06, end('supremacy') + 0.2, 785, 375);
  d.pop(shG, at('shift') + 0.06, end('shift') + 0.2, 775, 385);
  d.pop(moreCardClean, at('more') + 0.06, end('more') + 0.2, 775, 255);
  d.pop(moreQ, mid('more', 0.48), end('more') + 0.2, 775, 510);
  d.pop(hmprG, at('motives') + 0.06, end('motives') + 0.2, 775, 385);
  d.pop(cathCard, at('catholic') + 0.06, end('catholic') + 0.2, 785, 325);
  d.pop(thomG, at('four') + 0.06, end('four') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    t1533.step(1 + 3.5 * P(t, at('steps') + 0.1, end('steps') - at('steps') - 0.5, linear));
    // Animated power shift during 'shift'
    op(aftG, P(t, mid('shift', 0.34), 0.45, pop));
    shArr.set(P(t, mid('shift', 0.25), 0.45, easeOut));
    pStrike.set(P(t, mid('shift', 0.55), 0.45, easeOut));
    // HMPR motive cards pop in
    mBoxes.forEach((g, i) => op(g, P(t, mid('motives', 0.12 + i * 0.16), 0.28, pop)));
    // Catholic stamp
    const stOn = t >= mid('catholic', 0.50) && t <= end('catholic') + 0.2;
    op(cathStamp, stOn ? 1 : 0);
    if (stOn) { tr(cathStamp, 785, 550); cathStamp.set(P(t, mid('catholic', 0.50), 0.36, linear)); }
    // 4 Thomases pop in
    tRows.forEach((r, i) => op(r, P(t, mid('four', 0.10 + i * 0.18), 0.26, pop)));
  };
});
