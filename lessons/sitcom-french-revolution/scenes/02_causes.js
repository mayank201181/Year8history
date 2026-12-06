/* Scene 2: Causes of the Revolution.
   Showpiece: Custom SVG BREAD Causes-to-Revolution Flow Diagram (Long-term -> Short-term -> Trigger -> 1789),
   Enlightenment 3-thinker panel, verbatim Rousseau hstQuote, American War dual-pile badge,
   Royal Debt half-spending bar, 1788 harvest/bread surge, and PEEL linked chain. */
scene('causes', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('quill'); d.who('arjun'); d.who('tick');

  /* 1. BREAD Mnemonic ('bread') */
  const breadG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, breadG);
  T(breadG, 0, -188, 'CAUSES OF 1789: REMEMBER “BREAD”', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bRows = [
    ['B', 'Bad harvest (1788) & soaring bread prices', 'SHORT-TERM', HST.amber],
    ['R', 'Royal debt & Assembly of Notables refusal', 'SHORT-TERM', HST.crimson],
    ['E', 'Enlightenment ideas (reason & rights)', 'LONG-TERM', HST.sky],
    ['A', 'American example (1778–83) — ideas & debt', 'BOTH!', HST.violet],
    ['D', 'Divided society of Three Estates', 'LONG-TERM', HST.emerald],
  ].map(([lettr, desc, tag, col], i) => {
    const r = G(breadG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -318, y: -29, width: 636, height: 58, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.8 }, r);
    E('rect', { x: -308, y: -21, width: 42, height: 42, rx: 8, fill: col }, r);
    T(r, -287, 9, lettr, { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -252, 7, desc, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    T(r, 304, 7, tag, { size: 16, weight: 800, anchor: 'end', fill: col });
    return r;
  });

  /* 2. Enlightenment Thinkers ('enlight') */
  const enlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, enlG);
  T(enlG, 0, -174, 'THE ENLIGHTENMENT (18th CENTURY)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(enlG, 0, -140, 'Reason — not tradition — should decide how countries are run', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const thinkers = [
    ['MONTESQUIEU', '1748', 'The Spirit of the Laws\nSeparate powers of government', HST.sky, '#0C2D48'],
    ['VOLTAIRE', '1700s', 'Attacked religious intolerance & censorship; backed free speech', HST.amber, '#451A03'],
    ['ROUSSEAU', '1762', 'The Social Contract\nSovereignty belongs to the people', HST.emerald, '#0F2E22'],
  ].map(([nm, yr, bd, col, fill], i) => {
    const g = G(enlG); tr(g, -224 + i * 224, 24);
    E('rect', { x: -102, y: -136, width: 204, height: 280, rx: 16, fill, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -96, nm, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -68, yr, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const ls = hstWrap(bd, 18, 178, FB, 700);
    ls.forEach((l, k) => T(g, 0, -24 + k * 27, l, { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 3. Verbatim Rousseau Quote ('quote') */
  const rousQuote = hstQuote(d.fg, {
    text: 'Man is born **free**, and everywhere he is in **chains**.',
    who: 'Jean-Jacques Rousseau · The Social Contract',
    when: '1762',
    w: 700, size: 30,
  });

  /* 4. American Example dual-pile card ('america') */
  const amCard = hstCompare(d.fg,
    { title: 'IDEAS (LONG-TERM)', body: 'French veterans like the **Marquis de Lafayette** saw colonists throw off a king (**1778–83**).', col: HST.sky },
    { title: 'DEBT (SHORT-TERM)', body: 'Funding the war against Britain pushed the French crown towards **bankruptcy**!', col: HST.rose },
    { w: 700 }
  );
  const amBanner = chip(d.fg, 'The American War sat across TWO cause piles!', { size: 23, fill: '#4C1D95', stroke: HST.violet, sw: 3, color: '#FFE45C' });

  /* 5. Royal Debt & 1787 Assembly of Notables ('debt') */
  const debtG = G(d.fg);
  E('rect', { x: -350, y: -220, width: 700, height: 440, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, debtG);
  T(debtG, 0, -172, 'SHORT-TERM CRISIS 1: ROYAL DEBT', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(debtG, 0, -124, 'By **1788**, about **HALF** of government spending paid debt interest!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  // Spending meter bar
  E('rect', { x: -290, y: -86, width: 580, height: 64, rx: 14, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3 }, debtG);
  const debtBar = E('rect', { x: -286, y: -82, width: 0, height: 56, rx: 10, fill: '#DC2626' }, debtG);
  T(debtG, -145, -46, '~50% DEBT INTEREST', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(debtG, 145, -46, 'Everything else', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // 1787 Notables box
  E('rect', { x: -295, y: 18, width: 590, height: 158, rx: 16, fill: '#450A0A', stroke: '#F87171', 'stroke-width': 3 }, debtG);
  T(debtG, 0, 58, '1787: ASSEMBLY OF NOTABLES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(debtG, 0, 96, 'Ministers proposed taxing the privileged nobles & clergy…', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(debtG, 0, 134, 'The Notables **REFUSED**!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C' });

  /* 6. 1788 Harvest & Hunger ('hunger') */
  const hungCard = hstCard(d.fg, '**SHORT-TERM CRISIS 2: HUNGER (1788–89)**\n• Hailstorms ruined the **1788 harvest**\n• Followed by a bitterly cold winter\n• Paris bread prices nearly **DOUBLED** by early 1789\n  (when workers already spent ~half their wages on bread!)', { w: 690, size: 25, tab: 'BREAD CRISIS', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 7. Showpiece: Linked Cause Flow -> Trigger ('trigger' + 'peel') */
  const flowG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -200, 'WHY REVOLUTION BROKE OUT IN 1789', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 Column boxes
  const mkCol = (cx, hd, col, bg, items) => {
    const g = G(flowG); tr(g, cx, -32);
    E('rect', { x: -102, y: -134, width: 204, height: 244, rx: 14, fill: bg, stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -100, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    items.forEach((it, k) => {
      E('rect', { x: -90, y: -76 + k * 58, width: 180, height: 48, rx: 8, fill: 'rgba(255,255,255,0.08)' }, g);
      T(g, 0, -45 + k * 58, it, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    });
    return g;
  };
  const fc1 = mkCol(-232, 'LONG-TERM', HST.sky, '#1E1B4B', ['Unfair Three Estates', 'Enlightenment ideas', 'American example']);
  const fc2 = mkCol(0, 'SHORT-TERM', HST.amber, '#451A03', ['Royal debt (~50%)', 'Notables refuse (1787)', 'Bad harvest (1788)']);
  const fc3 = mkCol(232, 'TRIGGER', HST.crimson, '#450A0A', ['Aug 1788: Louis calls', 'Estates-General', '(1st since 1614!)']);

  const fa1 = arrow(flowG, -128, -32, -104, -32, { color: '#FFE45C', width: 4.5, head: 11 });
  const fa2 = arrow(flowG, 104, -32, 128, -32, { color: '#FFE45C', width: 4.5, head: 11 });
  // Bottom convergence bar
  E('line', { x1: -232, y1: 78, x2: -232, y2: 112, stroke: '#FFE45C', 'stroke-width': 3.5 }, flowG);
  E('line', { x1: 0, y1: 78, x2: 0, y2: 112, stroke: '#FFE45C', 'stroke-width': 3.5 }, flowG);
  E('line', { x1: 232, y1: 78, x2: 232, y2: 112, stroke: '#FFE45C', 'stroke-width': 3.5 }, flowG);
  E('line', { x1: -232, y1: 112, x2: 232, y2: 112, stroke: '#FFE45C', 'stroke-width': 3.5 }, flowG);
  const faDown = arrow(flowG, 0, 112, 0, 146, { color: '#FFE45C', width: 5, head: 15 });

  // Trigger footer (cahiers) vs PEEL footer (link causes)
  const trigFoot = G(flowG);
  E('rect', { x: -320, y: 150, width: 640, height: 74, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3 }, trigFoot);
  T(trigFoot, 0, 182, 'REVOLUTION, MAY 1789 · 175-year gap since 1614!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trigFoot, 0, 210, 'Communities wrote **cahiers de doléances** (lists of grievances)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC', font: FB });

  const peelFoot = G(flowG);
  E('rect', { x: -320, y: 150, width: 640, height: 74, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, peelFoot);
  T(peelFoot, 0, 180, 'EXAM SKILL (PEEL): LINK CAUSES, DON’T JUST LIST!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(peelFoot, 0, 209, 'Debt → Tax refusal → **Forced** Estates-General + Hunger & Ideas', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDE68A', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('enlight') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('quote') - 0.05, { conf: 'quill', cast: { quill: { x: 265, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('america') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('debt') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('hunger') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('trigger') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('peel') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(breadG, at('bread') + 0.06, end('bread') + 0.2, 775, 385);
  d.pop(enlG, at('enlight') + 0.06, end('enlight') + 0.2, 775, 385);
  d.pop(rousQuote, at('quote') + 0.06, end('quote') + 0.2, 785, 365);
  d.pop(amCard, at('america') + 0.06, end('america') + 0.2, 775, 330);
  d.pop(amBanner, mid('america', 0.42), end('america') + 0.2, 775, 550);
  d.pop(debtG, at('debt') + 0.06, end('debt') + 0.2, 775, 385);
  d.pop(hungCard, at('hunger') + 0.06, end('hunger') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    bRows.forEach((r, i) => op(r, P(t, mid('bread', 0.16 + i * 0.14), 0.26, pop)));
    thinkers.forEach((g, i) => op(g, P(t, mid('enlight', 0.18 + i * 0.22), 0.28, pop)));
    // Debt bar fills to ~50% (286px out of 572px)
    const dp = P(t, at('debt') + 0.12, 0.7, easeOut);
    attr(debtBar, 'width', (286 * dp).toFixed(1));
    // Linked cause flow stays across trigger + peel
    const fVis = win(t, at('trigger') - 0.05, end('peel') + 0.25, 0.22);
    op(flowG, fVis);
    if (fVis > 0) {
      tr(flowG, 775, 385, 0.97);
      op(fc1, P(t, at('trigger') + 0.04, 0.25, pop));
      op(fc2, P(t, mid('trigger', 0.14), 0.25, pop));
      op(fc3, P(t, mid('trigger', 0.28), 0.25, pop));
      fa1.set(P(t, mid('trigger', 0.18), 0.35, easeOut));
      fa2.set(P(t, mid('trigger', 0.32), 0.35, easeOut));
      faDown.set(P(t, mid('trigger', 0.45), 0.35, easeOut));
      op(trigFoot, win(t, mid('trigger', 0.36), end('trigger') + 0.18, 0.2));
      op(peelFoot, win(t, at('peel') - 0.02, end('peel') + 0.25, 0.2));
    }
  };
});
