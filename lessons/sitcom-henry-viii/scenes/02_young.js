/* Scene 2: Young Henry: Renaissance prince (Section 2).
   Showpiece: Custom SVG Field of the Cloth of Gold (June 1520) golden tent & flags,
   plus Arthur → Henry inheritance tree, 1509 Empson/Dudley + dispensation card,
   Renaissance prince showcase, Venetian diplomat verbatim quote (hstQuote),
   Cardinal Wolsey profile, and 1521 Defender of the Faith (F D) coin. */
scene('young', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('arjun'); d.who('quill'); d.who('scroll'); d.who('ms_patel');

  /* 1. Second Son Inheritance Tree ('second') */
  const treeG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -174, 'HENRY WAS NOT MEANT TO BE KING!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top box: Henry VII + Elizabeth of York
  E('rect', { x: -200, y: -130, width: 400, height: 68, rx: 14, fill: '#3B1E18', stroke: HST.gold, 'stroke-width': 3 }, treeG);
  T(treeG, 0, -88, 'Henry VII  &  Elizabeth of York', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('path', { d: 'M0,-62 V-18 M-160,-18 H160 M-160,-18 V16 M160,-18 V16', fill: 'none', stroke: HST.gold, 'stroke-width': 4 }, treeG);
  // Left child: Prince Arthur
  const arth = G(treeG); tr(arth, -160, 88);
  E('rect', { x: -144, y: -72, width: 288, height: 162, rx: 16, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3.5 }, arth);
  T(arth, 0, -34, '1st Son: PRINCE ARTHUR', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(arth, 0, 2, 'Married Catherine (1501)', { size: 19, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(arth, 0, 36, 'Died April 1502 (aged 15)', { size: 20, weight: 800, anchor: 'middle', fill: HST.rose, font: FB });
  const arthX = cross(arth, 30, '#EF4444'); tr(arthX, 108, -40);
  // Right child: Henry VIII
  const hen = G(treeG); tr(hen, 160, 88);
  E('rect', { x: -144, y: -72, width: 288, height: 162, rx: 16, fill: '#451A03', stroke: HST.gold, 'stroke-width': 4 }, hen);
  T(hen, 0, -34, '2nd Son: HENRY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hen, 0, 2, 'Born 28 June 1491', { size: 19, weight: 600, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hen, 0, 36, 'Aged 10 → becomes HEIR!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hen, 0, 68, '(next in line for throne)', { size: 17, weight: 600, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 2. April 1509 Accession Card ('king') */
  const kingCard = hstCard(d.fg, '**APRIL 1509: KING AT 17!**\n• Arrested father’s hated tax collectors **Empson & Dudley** (executed 1510).\n• Married Arthur’s widow, **Catherine of Aragon** (June 1509).\n• Needed a papal **dispensation** (special Church permission).', { w: 690, size: 26, tab: 'A POPULAR START', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 3. Renaissance Prince Grid ('prince') */
  const renG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, renG);
  T(renG, 0, -174, 'THE YOUNG RENAISSANCE PRINCE', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(renG, 0, -138, 'Renaissance (c. 1400–1600): rebirth of learning & arts in Europe', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const traits = [
    ['ATHLETIC', 'Tall, strong; champion at jousting, hunting, archery & tennis', HST.emerald],
    ['EDUCATED', 'Spoke French & Latin, wrote music, debated theology', HST.sky],
    ['MAGNIFICENT', 'Generous court, dazzling displays of royal wealth', HST.gold],
    ['MYTH BUSTED', 'Health declined only AFTER his 1536 jousting injury!', HST.rose],
  ].map(([hd, bd, col], i) => {
    const g = G(renG); tr(g, (i % 2 === 0 ? -168 : 168), i < 2 ? -42 : 114);
    E('rect', { x: -154, y: -62, width: 308, height: 128, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 19, 276, FB, 600);
    ls.forEach((l, k) => T(g, 0, 10 + k * 26, l, { size: 19, weight: 600, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  /* 4. Verbatim Venetian Diplomat Quote ('quote') */
  const qBox = hstQuote(d.fg, {
    text: 'His Majesty is the handsomest potentate I ever set eyes on.',
    who: 'A Venetian diplomat',
    when: '1515',
    w: 690,
    size: 30,
  });
  const qWarn = chip(d.fg, 'Check provenance (NOP): diplomats flattered kings!', { size: 23, fill: '#78350F', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 5. Cardinal Thomas Wolsey ('wolsey') */
  const wolCard = hstCard(d.fg, '**CARDINAL THOMAS WOLSEY (1515–1529)**\n• A **butcher’s son** from Ipswich who rose through the Church.\n• Became **Lord Chancellor** (most senior minister & legal chief) and **cardinal** in **1515**.\n• Ran daily government for nearly **15 years**!', { w: 690, size: 26, tab: 'THOMAS #1: WOLSEY', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 6. Showpiece: Field of the Cloth of Gold (June 1520) ('gold') */
  const goldG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: linGrad('#1E293B', '#0F172A', true), stroke: HST.gold, 'stroke-width': 4 }, goldG);
  T(goldG, 0, -176, 'FIELD OF THE CLOTH OF GOLD · JUNE 1520', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(goldG, 0, -140, 'Invaded France (1513) · Then met Francis I near Calais (organised by Wolsey)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Green meadow floor
  E('rect', { x: -330, y: 102, width: 660, height: 102, rx: 12, fill: '#14532D' }, goldG);
  // Two golden pavilions (left Henry VIII, right Francis I)
  const mkTent = (cx, label, flagCol) => {
    const tG = G(goldG); tr(tG, cx, 102);
    E('polygon', { points: '-100,0 -88,-96 88,-96 100,0', fill: linGrad('#FDE047', '#B45309', true), stroke: '#78350F', 'stroke-width': 3.5 }, tG);
    E('polygon', { points: '-108,-94 0,-156 108,-94', fill: linGrad('#FEF08A', '#D97706', true), stroke: '#78350F', 'stroke-width': 3.5 }, tG);
    E('line', { x1: 0, y1: -156, x2: 0, y2: -194, stroke: '#FFE45C', 'stroke-width': 4 }, tG);
    E('polygon', { points: '0,-194 48,-181 0,-168', fill: flagCol, stroke: SC_INK, 'stroke-width': 2 }, tG);
    E('path', { d: 'M-24,0 V-56 Q0,-72 24,-56 V0 Z', fill: '#451A03' }, tG);
    T(tG, 0, 34, label, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return tG;
  };
  mkTent(-168, 'HENRY VIII (England)', '#DC2626');
  mkTent(168, 'FRANCIS I (France)', '#2563EB');
  T(goldG, 0, 178, '2+ weeks of golden cloth tents, feasts & jousting — peace did not last!', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 7. Defender of the Faith Coin + Foreshadowing ('defender') */
  const coinG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, coinG);
  T(coinG, 0, -174, '1521: DEFENDER OF THE FAITH', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const coin = G(coinG); tr(coin, -175, -10);
  E('circle', { r: 105, fill: ball('#FDE047', '#B45309'), stroke: '#FEF08A', 'stroke-width': 6 }, coin);
  E('circle', { r: 86, fill: 'none', stroke: '#78350F', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, coin);
  T(coin, 0, -14, 'F · D', { size: 52, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(coin, 0, 34, 'FID DEF', { size: 24, weight: 800, anchor: 'middle', fill: '#78350F' });
  const cTxt = G(coinG); tr(cTxt, 130, -14);
  const cLines = hstWrap('Henry attacked **Martin Luther** in a 1521 book.\nThe Pope rewarded him with **Defender of the Faith** — still on British coins today!', 23, 355, FB, 700);
  cLines.forEach((l, k) => T(cTxt, -175, -62 + k * 34, l, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
  E('rect', { x: -316, y: 122, width: 632, height: 74, rx: 14, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3 }, coinG);
  T(coinG, 0, 167, 'Quiet ticking time bomb: he had married his brother’s widow!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('king') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('prince') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('wolsey') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('gold') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('defender') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(treeG, at('second') + 0.06, end('second') + 0.2, 775, 385);
  d.pop(kingCard, at('king') + 0.06, end('king') + 0.2, 775, 365);
  d.pop(renG, at('prince') + 0.06, end('prince') + 0.2, 775, 385);
  d.pop(qBox, at('quote') + 0.06, end('quote') + 0.2, 785, 325);
  d.pop(qWarn, mid('quote', 0.56), end('quote') + 0.2, 785, 525);
  d.pop(wolCard, at('wolsey') + 0.06, end('wolsey') + 0.2, 775, 365);
  d.pop(goldG, at('gold') + 0.06, end('gold') + 0.2, 775, 385);
  d.pop(coinG, at('defender') + 0.06, end('defender') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(arthX, P(t, mid('second', 0.42), 0.28, pop));
    traits.forEach((g, i) => op(g, P(t, mid('prince', 0.10 + i * 0.18), 0.28, pop)));
  };
});
