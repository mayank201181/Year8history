/* Scene 5: Causation & consequence.
   Showpiece: Custom SVG Animated Causation Dominoes (Long-term fuel 1919-23 -> Short-term heat 1929-32 ->
   Trigger spark 30 Jan 1933 -> Hitler Chancellor), Linked chain arrows, 2.6% counterfactual badge,
   PESRMI 6-category mnemonic grid, France 1789 timeline, and Intended/Unintended Consequence Matrix. */
scene('causation', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('quill'); d.who('scroll');

  /* 1. Fire Metaphor Triad ('fire') */
  const fireG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.amber, 'stroke-width': 4 }, fireG);
  T(fireG, 0, -174, 'BIG EVENTS WORK LIKE A FIRE', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fCols = [
    ['FUEL', 'LONG-TERM', 'Conditions building over years', '#1E3A8A', HST.sky],
    ['HEAT', 'SHORT-TERM', 'Pressures soon before the event', '#78350F', HST.amber],
    ['SPARK', 'TRIGGER', 'Final event setting it off', '#7F1D1D', HST.crimson],
  ].map(([icon, hd, bd, fill, col], i) => {
    const g = G(fireG); tr(g, -220 + i * 220, 12);
    E('rect', { x: -98, y: -140, width: 196, height: 280, rx: 18, fill, stroke: col, 'stroke-width': 4 }, g);
    E('circle', { cx: 0, cy: -74, r: 40, fill: 'rgba(255,255,255,0.12)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -64, icon, { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 8, hd, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const ls = hstWrap(bd, 19, 170, FB, 600);
    ls.forEach((l, k) => T(g, 0, 46 + k * 26, l, { size: 19, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return g;
  });

  /* 2. Showpiece: Custom SVG Animated Causation Dominoes ('hitler') */
  const domG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, domG);
  T(domG, 0, -190, 'CAUSATION DOMINOES: HITLER APPOINTED (30 JAN 1933)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // floor line
  E('line', { x1: -324, y1: 158, x2: 324, y2: 158, stroke: '#64748B', 'stroke-width': 4 }, domG);
  const mkDomino = (px, col, fill, tag, yrs, items) => {
    // Pivot at bottom-right corner (0, 0) so tipping rotates cleanly clockwise!
    const wrap = G(domG); tr(wrap, px, 158);
    const body = G(wrap);
    E('rect', { x: -166, y: -286, width: 166, height: 286, rx: 14, fill, stroke: col, 'stroke-width': 4 }, body);
    E('line', { x1: -152, y1: -182, x2: -14, y2: -182, stroke: col, 'stroke-width': 2.5, opacity: 0.65 }, body);
    T(body, -83, -242, tag, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(body, -83, -208, yrs, { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    items.forEach((it, k) => T(body, -83, -142 + k * 42, it, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    wrap.tip = deg => body.setAttribute('transform', `rotate(${deg.toFixed(1)} 0 0)`);
    return wrap;
  };
  const d1 = mkDomino(-150, HST.sky, '#1E1B4B', 'LONG-TERM', '1919–1923', ['Versailles', 'Weak coalitions', 'Hyperinflation']);
  const d2 = mkDomino(56, HST.amber, '#451A03', 'SHORT-TERM', '1929–1932', ['Wall St Crash', '~6m jobless', 'SA & propaganda']);
  const d3 = mkDomino(262, HST.crimson, '#450A0A', 'TRIGGER', 'Jan 1933', ['Papen persuades', 'Hindenburg', '→ Chancellor']);
  T(domG, 0, 200, 'No single domino explains it alone — each pushed the next!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Linking Causes Chain ('link') */
  const linkG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.teal, 'stroke-width': 4 }, linkG);
  T(linkG, 0, -176, 'LINK CAUSES — DO NOT JUST LIST THEM!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chainSteps = [
    ['Wall Street Crash (1929)', 'caused mass unemployment (~6 million)', HST.sky],
    ['which boosted Nazi promises', 'winning seats (largest party, July 1932)', HST.gold],
    ['which led conservative advisers', 'to think they could use Hitler (Jan 1933)', HST.emerald],
  ].map(([top, sub, col], i) => {
    const g = G(linkG); tr(g, 0, -96 + i * 116);
    E('rect', { x: -304, y: -38, width: 608, height: 76, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -4, top, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 26, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    if (i < 2) arrow(linkG, 0, -56 + i * 116, 0, -24 + i * 116, { color: '#FFE45C', width: 5, head: 14 });
    return g;
  });

  /* 4. Ranking Causes + 2.6% Counterfactual ('rank') */
  const rankCard = hstCard(d.fg, '**HOW TO RANK THE MOST IMPORTANT CAUSE**\n• Was it **necessary** (would it happen without it)?\n• Did it **shape the other causes**?\n• Did it hit at the **decisive moment**?', { w: 670, size: 27, tab: 'RANKING TESTS', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const stat26 = chip(d.fg, 'Counterfactual: in 1928 (pre-Crash), Nazis won only 2.6%!', { size: 24, fill: '#7F1D1D', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 5. PESRMI Categories + Henry VIII 1534 ('cats') */
  const catG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, catG);
  T(catG, 0, -186, 'PLEASE EAT SOME RIPE MANGOES INDOORS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cats = [
    ['**P**olitical', HST.sky], ['**E**conomic', HST.emerald], ['**S**ocial', HST.amber],
    ['**R**eligious', HST.violet], ['**M**ilitary', HST.crimson], ['**I**ndividuals', HST.rose],
  ].map(([txt, col], i) => {
    const g = G(catG); tr(g, -214 + (i % 3) * 214, -92 + Math.floor(i / 3) * 96);
    E('rect', { x: -94, y: -34, width: 188, height: 68, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, 10, txt, { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: col });
    return g;
  });
  E('rect', { x: -318, y: 84, width: 636, height: 118, rx: 16, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, catG);
  T(catG, 0, 118, 'Example: Henry VIII’s Break with Rome (1534)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(catG, 0, 152, 'Individual (male heir) · Religious (Protestant ideas)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(catG, 0, 182, 'Economic (Church wealth) · Political (total power)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 6. France 1789 Timeline ('france') */
  const frTL = hstTimeline(d.fg, 'FRANCE 1789: LINKED CAUSE CHAIN', [
    ['Long', '**Unfair estate system** & Enlightenment ideas'],
    ['1788', 'Royal **debt** & bad harvest → high bread prices'],
    ['May 89', 'Trigger: Louis XVI calls the **Estates-General**'],
    ['14 Jul', 'Parisians storm the **Bastille** → Revolution!'],
  ], { w: 710, stroke: HST.sky });

  /* 7. Consequences 2x2 Matrix ('conseq' + 'unint') */
  const conG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, conG);
  T(conG, 0, -184, 'CONSEQUENCES (RESULTS)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cBox = (cx, cy, hd, bd, col) => {
    const g = G(conG); tr(g, cx, cy);
    E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -34, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 19, 286, FB, 600);
    ls.forEach((l, k) => T(g, 0, -2 + k * 26, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  };
  const cb1 = cBox(-170, -64, 'INTENDED', 'Magna Carta (1215): barons aimed to limit King John’s power.', HST.sky);
  const cb2 = cBox(170, -64, 'SHORT-TERM', 'Pope annulled Magna Carta within weeks; civil war followed.', HST.amber);
  const cb3 = cBox(-170, 114, 'LONG-TERM', 'Inspired ideas about rights & law across centuries.', HST.emerald);
  const cb4 = cBox(170, 114, 'UNINTENDED', 'Great Leap Forward (1958–62): famine, est. 15–45m deaths.', HST.rose);

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hitler') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('link') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rank') - 0.05, { conf: 'ms_patel', cast: { ms_patel: { x: 265, y: 455, s: 1.04, mood: 'neutral' } } })
    .shot(at('cats') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('france') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('conseq') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('unint') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } });

  d.pop(fireG, at('fire') + 0.06, end('fire') + 0.2, 775, 385);
  d.pop(domG, at('hitler') + 0.06, end('hitler') + 0.2, 775, 385);
  d.pop(linkG, at('link') + 0.06, end('link') + 0.2, 775, 385);
  d.pop(rankCard, at('rank') + 0.06, end('rank') + 0.2, 785, 325);
  d.pop(stat26, mid('rank', 0.56), end('rank') + 0.2, 785, 555);
  d.pop(catG, at('cats') + 0.06, end('cats') + 0.2, 775, 385);
  d.pop(frTL, at('france') + 0.06, end('france') + 0.2, 775, 385);

  return t => {
    d.upd(t);
    fCols.forEach((g, i) => op(g, P(t, mid('fire', 0.16 + i * 0.22), 0.3, pop)));
    // Dominoes tipping animation during 'hitler'
    const p1 = P(t, mid('hitler', 0.16), 0.42, easeOut);
    const p2 = P(t, mid('hitler', 0.40), 0.42, easeOut);
    const p3 = P(t, mid('hitler', 0.62), 0.42, easeOut);
    d1.tip(lerp(0, 10, p1));
    d2.tip(lerp(0, 10, p2));
    d3.tip(lerp(0, 6, p3));
    chainSteps.forEach((g, i) => op(g, P(t, mid('link', 0.15 + i * 0.24), 0.3, pop)));
    cats.forEach((g, i) => op(g, P(t, mid('cats', 0.14 + i * 0.09), 0.25, pop)));
    frTL.step(1 + 3.8 * P(t, at('france') + 0.06, Math.max(0.5, (end('france') - at('france')) * 0.62), linear));
    // Consequence matrix stays across conseq + unint
    const cVis = win(t, at('conseq') - 0.05, end('unint') + 0.25, 0.22);
    op(conG, cVis);
    if (cVis > 0) {
      tr(conG, 775, 385, 0.97);
      op(cb1, P(t, mid('conseq', 0.16), 0.28, pop));
      op(cb2, P(t, mid('conseq', 0.46), 0.28, pop));
      op(cb3, P(t, mid('conseq', 0.72), 0.28, pop));
      op(cb4, P(t, mid('unint', 0.10), 0.35, pop));
    }
  };
});
