/* Scene 6: Writing the enquiry essay ("Under what circumstances did kings rise to power?").
   Showpiece: Wei Ling vs Arjun openings (hstCompare), Custom SVG 4-Factor PEEL Essay Blueprint
   with glowing cross-factor link connectors, PEEL vertical stack, Substantiated Judgement card,
   and worked Church-criterion evaluation. */
scene('essay', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick');

  /* 1. Wei Ling vs Arjun openings ('openings') */
  const opCmp = hstCompare(d.fg,
    { title: 'AVOID: STORYTELLING', body: '“William was born in Normandy… landed at Pevensey…”\nTells a story — does **not** explain or compare yet!', col: HST.crimson },
    { title: 'WIN: BY FACTORS!', body: '“Kings rose via **inheritance, force, crisis & Church**…”\nAnswers immediately & compares **all three kings**!', col: HST.emerald },
    { w: 710 });

  /* 2. SHOWPIECE: Custom SVG 4-Factor Essay Blueprint ('factors' + 'links') */
  const bpG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -200, 'ENQUIRY ESSAY BLUEPRINT (BY FACTORS)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Intro box
  E('rect', { x: -290, y: -178, width: 580, height: 58, rx: 14, fill: '#312E81', stroke: HST.violet, 'stroke-width': 3 }, bpG);
  T(bpG, 0, -142, 'INTRODUCTION: Answer the question & preview judgement', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 4 Factor boxes
  const fData = [
    [-252, 'P1 Inheritance', 'All 3 claimed blood', 'Strongest: Henry', HST.sky],
    [-84,  'P2 Force',       'Hastings 1066',       'Bosworth 1485',    HST.crimson],
    [84,   'P3 Crisis/Luck', '1066 crisis; wind',   'Arthur died 1502', HST.amber],
    [252,  'P4 Church',      'All 3 anointed',      'Papal banner',     HST.violet],
  ];
  const fBoxes = fData.map(([cx, hd, l1, l2, col]) => {
    const g = G(bpG); tr(g, cx, -12);
    E('rect', { x: -74, y: -74, width: 148, height: 148, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -40, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -4, l1, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 24, l2, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('rect', { x: -46, y: 40, width: 92, height: 24, rx: 8, fill: col }, g);
    T(g, 0, 58, 'PEEL', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return g;
  });

  // Glowing link connectors between factors (highlight on 'links')
  const linkBars = G(bpG);
  [-168, 0, 168].forEach(lx => {
    E('line', { x1: lx - 10, y1: -12, x2: lx + 10, y2: -12, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, linkBars);
    E('circle', { cx: lx, cy: -12, r: 8, fill: '#FFE45C', stroke: '#1E1B4B', 'stroke-width': 2.5 }, linkBars);
  });

  // Link callout strip
  const linkStrip = G(bpG);
  E('rect', { x: -328, y: 80, width: 656, height: 60, rx: 12, fill: '#78350F', stroke: HST.gold, 'stroke-width': 3 }, linkStrip);
  T(linkStrip, 0, 106, 'LINK FACTORS FOR TOP MARKS!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(linkStrip, 0, 130, '1066 crisis → force walked in · Bosworth (1485) → Henry VIII’s heir!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Conclusion box
  E('rect', { x: -290, y: 154, width: 580, height: 70, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3.5 }, bpG);
  T(bpG, 0, 184, 'CONCLUSION: SUBSTANTIATED JUDGEMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(bpG, 0, 212, 'Name the key factor + criterion + answer counter-argument', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. PEEL Vertical Stack ('peel') */
  const peelG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, peelG);
  T(peelG, 0, -184, 'BUILD EVERY PARAGRAPH WITH PEEL', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['P', 'POINT',    'Make one clear claim about a single factor', HST.sky],
    ['E', 'EVIDENCE', 'Precise facts from at least TWO kings!', HST.gold],
    ['E', 'EXPLAIN',  'Show HOW this factor helped win the crown', HST.amber],
    ['L', 'LINK',     'Connect back to the question + another factor', HST.emerald],
  ].map(([ltr, hd, desc, col], i) => {
    const r = G(peelG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -316, y: -38, width: 632, height: 76, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -302, y: -28, width: 56, height: 56, rx: 12, fill: col }, r);
    T(r, -274, 12, ltr, { size: 34, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -228, -4, hd, { size: 22, weight: 800, fill: col });
    T(r, -228, 24, desc, { size: 19, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 4. Substantiated Judgement Card ('judge') */
  const judCard = hstCard(d.fg, '**SUBSTANTIATED JUDGEMENT**\n• **NEVER** end with “all factors were important”!\n• Name the biggest factor + prove with a **criterion** (e.g. **day-one security** or appears in every case).\n• Deal with the strongest **counter-argument**!', { w: 680, size: 26, tab: 'TOP-MARK CONCLUSION', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });
  const judStamp = hstStamp(d.fg, 'USE A CRITERION!', '#22C55E');

  /* 5. Worked Example: Was Church Support the Key? ('church_ex') */
  const chCmp = hstCompare(d.fg,
    { title: 'CASE FOR CHURCH', body: 'All three kings were **crowned & anointed**.\nWilliam used a **papal banner** in 1066.', col: HST.sky },
    { title: 'CASE AGAINST (VERDICT)', body: 'John stayed king **excommunicated (1209–13)**.\nHenry VIII broke with Rome (**1534**) & stayed secure!\n→ Church **confirmed** power, did not create it.', col: HST.emerald },
    { w: 710 });

  /* Shots */
  d.shot(0, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('peel') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('links') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('judge') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('church_ex') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } });

  d.pop(opCmp, at('openings') + 0.06, end('openings') + 0.2, 785, 375);
  d.pop(peelG, at('peel') + 0.06, end('peel') + 0.2, 775, 385);
  d.pop(judCard, at('judge') + 0.06, end('judge') + 0.2, 775, 345);
  d.pop(chCmp, at('church_ex') + 0.06, end('church_ex') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    // Blueprint appears on 'factors', returns with glowing links on 'links'!
    const b1 = win(t, at('factors') - 0.05, end('factors') + 0.2, 0.22);
    const b2 = win(t, at('links') - 0.05, end('links') + 0.2, 0.22);
    const bVis = Math.max(b1, b2);
    op(bpG, bVis);
    if (bVis > 0) {
      tr(bpG, 775, 385, 0.96);
      const inLinks = t >= at('links') - 0.05;
      fBoxes.forEach((b, i) => op(b, inLinks ? 1 : P(t, mid('factors', 0.12 + i * 0.16), 0.26, pop)));
      op(linkBars, inLinks ? P(t, mid('links', 0.12), 0.3, pop) : 0);
      op(linkStrip, inLinks ? P(t, mid('links', 0.25), 0.3, pop) : 0);
    }
    pRows.forEach((r, i) => op(r, P(t, mid('peel', 0.10 + i * 0.18), 0.26, pop)));
    const js = t >= mid('judge', 0.50) && t <= end('judge') + 0.2;
    op(judStamp, js ? 1 : 0);
    if (js) { tr(judStamp, 775, 575); judStamp.set(P(t, mid('judge', 0.50), 0.38, linear)); }
  };
});
