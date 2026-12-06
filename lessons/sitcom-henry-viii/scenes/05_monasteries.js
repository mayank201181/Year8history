/* Scene 5: Dissolution of the Monasteries (Section 5).
   Showpiece: Custom SVG Dissolution Wealth-Flow Chart (~800 religious houses → The Crown /
   Court of Augmentations → splits into Kept by King, Sold/given to Nobles & Gentry, Spent on Wars & Forts,
   plus "Who lost out?" panel for monks, poor, rebels, and Fountains Abbey ruins).
   Also: ~800 houses overview, Valor Ecclesiasticus (1535), NOP provenance audit on commissioners,
   1535–1540 timeline, Pilgrimage of Grace (Oct 1536), verbatim Pilgrims' Oath (hstQuote),
   and Duke of Norfolk betrayal + ~200 executions (1537). */
scene('monasteries', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('arjun'); d.who('tick');

  /* 1. ~800 Religious Houses Overview ('houses') */
  const hCard = hstCard(d.fg, '**ABOUT 800 RELIGIOUS HOUSES IN 1530s ENGLAND**\nMonasteries, nunneries, and friaries owned a **huge share** of England’s land.\n• Gave **food and alms** to the poor\n• Cared for the **sick** · Sheltered **travellers**', { w: 690, size: 26, tab: 'BEFORE DISSOLUTION', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 2. Valor Ecclesiasticus + Commissioners ('valor') */
  const valCmp = hstCompare(d.fg,
    { title: 'VALOR ECCLESIASTICUS', col: HST.gold, body: '• **1535** official survey measuring the **wealth of the whole Church**.\n• Showed Henry exactly how rich the monasteries were!' },
    { title: 'COMMISSIONERS’ REPORTS', col: HST.crimson, body: '• Cromwell sent inspectors to monasteries in **1535**.\n• Reported lazy monks, broken rules & bad behaviour.' },
    { w: 710 });

  /* 3. NOP Provenance Audit on Commissioners ('nop') */
  const nopCard = hstCard(d.fg, '**PROVENANCE AUDIT (N · O · P)**\n• **Origin:** Chosen & paid by **Thomas Cromwell**; visited only 1–2 days.\n• **Purpose:** Give Henry an **excuse** to close houses!\n• **Real motives:** **Money** + removing loyalty to the **Pope**!', { w: 690, size: 26, tab: 'SOURCE DETECTIVE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const biasStamp = hstStamp(d.fg, 'EXAGGERATED EXCUSE!', '#EF4444');

  /* 4. Stages of Closure Timeline ('stages') */
  const stgTL = hstTimeline(d.fg, 'DISSOLUTION IN STAGES · 1535–1540', [
    ['1535', '**Valor Ecclesiasticus** surveys Church wealth'],
    ['1536', 'Parliament closes **smaller houses** (< £200/year)'],
    ['1538–40', '**Larger houses** pressured to surrender'],
    ['1539–40', 'Resisting abbots (Glastonbury) executed; **Waltham Abbey** last (Mar 1540)'],
  ], { w: 720, stroke: HST.amber });

  /* 5. Pilgrimage of Grace ('grace') */
  const grCard = hstCard(d.fg, '**THE PILGRIMAGE OF GRACE · OCTOBER 1536**\n• Major northern rebellion — around **30,000** people joined!\n• Led by lawyer **Robert Aske**.\n• Demanded monasteries saved & “evil counsellors” (Cromwell) removed — while claiming **loyalty to Henry**!', { w: 690, size: 25, tab: 'NORTHERN REBELLION', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 6. Verbatim Pilgrims' Oath Quote ('oath') */
  const oathQ = hstQuote(d.fg, {
    text: 'Ye shall not enter into this our Pilgrimage of Grace for the commonwealth, but only for the love that ye do bear unto Almighty God, his faith, and to Holy Church militant…',
    who: "The pilgrims' oath",
    when: '1536',
    w: 710,
    size: 24,
  });

  /* 7. Broken Promises & Executions ('crush') */
  const crCard = hstCard(d.fg, '**HOW HENRY CRUSHED THE REBELLION (1536–37)**\n• Outnumbered, the **Duke of Norfolk** promised a **pardon** and a **parliament** — rebels went home.\n• After a new rising in early **1537**, Henry **broke his promises**!\n• About **200** people executed, including **Robert Aske** (hanged in chains at York).', { w: 690, size: 25, tab: 'BROKEN PROMISES', tabCol: '#7F1D1D', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 8. Showpiece: Custom SVG Dissolution Wealth-Flow Chart ('wealth') */
  const flowG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -190, 'WHERE DID THE MONASTERIES’ WEALTH GO? (1536–40)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Node 1 (left): ~800 houses
  const n1 = G(flowG); tr(n1, -242, -52);
  E('rect', { x: -94, y: -62, width: 188, height: 124, rx: 14, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 3 }, n1);
  T(n1, 0, -24, '~800 HOUSES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(n1, 0, 6, 'Land, buildings,', { size: 16, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(n1, 0, 28, 'gold, silver &', { size: 16, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(n1, 0, 50, 'lead roofs', { size: 16, weight: 600, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Arrow 1 → 2
  const fa1 = arrow(flowG, -146, -52, -104, -52, { color: HST.gold, width: 6, head: 14 });

  // Node 2 (center): The Crown / Court of Augmentations
  const n2 = G(flowG); tr(n2, -16, -52);
  E('rect', { x: -86, y: -62, width: 172, height: 124, rx: 14, fill: '#78350F', stroke: HST.gold, 'stroke-width': 3.5 }, n2);
  T(n2, 0, -20, 'THE CROWN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(n2, 0, 12, 'Court of', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(n2, 0, 36, 'Augmentations', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3 Output branches on right
  const brs = [
    [-124, 'KEPT BY KING', 'Rents & royal income', '#451A03', HST.gold],
    [-40, 'NOBLES & GENTRY', 'Sold/given → stake vs Rome!', '#064E3B', HST.emerald],
    [44, 'WARS & FORTS', 'Paid for wars & coastal forts', '#450A0A', HST.crimson],
  ].map(([cy, hd, bd, fill, col]) => {
    const g = G(flowG); tr(g, 224, cy);
    E('rect', { x: -112, y: -34, width: 224, height: 68, rx: 12, fill, stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -4, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });
  const fa2 = arrow(flowG, 72, -76, 110, -124, { color: HST.gold, width: 4.5, head: 12 });
  const fa3 = arrow(flowG, 72, -52, 110, -40, { color: HST.emerald, width: 4.5, head: 12 });
  const fa4 = arrow(flowG, 72, -26, 110, 44, { color: HST.crimson, width: 4.5, head: 12 });

  // Bottom dashed panel: Who lost out?
  const lostG = G(flowG); tr(lostG, 0, 152);
  E('rect', { x: -332, y: -56, width: 664, height: 118, rx: 14, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, lostG);
  T(lostG, -310, -24, 'WHO LOST OUT?', { size: 20, weight: 800, fill: HST.rose });
  T(lostG, -310, 6, '• Monks & nuns lost homes (many got pensions)  ·  Poor lost alms & shelter', { size: 15, weight: 700, fill: '#F1F5F9', font: FB });
  T(lostG, -310, 36, '• Pilgrimage rebels crushed (1537)  ·  Great abbeys like Fountains became ruins!', { size: 15, weight: 700, fill: '#CBD5E1', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('valor') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('nop') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.04, mood: 'shock' } } })
    .shot(at('stages') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.95, mood: 'neutral' } } })
    .shot(at('grace') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('oath') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'neutral' } } })
    .shot(at('crush') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('wealth') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(hCard, at('houses') + 0.06, end('houses') + 0.2, 775, 365);
  d.pop(valCmp, at('valor') + 0.06, end('valor') + 0.2, 775, 380);
  d.pop(nopCard, at('nop') + 0.06, end('nop') + 0.2, 785, 325);
  d.pop(stgTL, at('stages') + 0.06, end('stages') + 0.2, 775, 385);
  d.pop(grCard, at('grace') + 0.06, end('grace') + 0.2, 775, 365);
  d.pop(oathQ, at('oath') + 0.06, end('oath') + 0.2, 785, 375);
  d.pop(crCard, at('crush') + 0.06, end('crush') + 0.2, 775, 365);
  d.pop(flowG, at('wealth') + 0.06, end('wealth') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const stOn = t >= mid('nop', 0.50) && t <= end('nop') + 0.2;
    op(biasStamp, stOn ? 1 : 0);
    if (stOn) { tr(biasStamp, 785, 550); biasStamp.set(P(t, mid('nop', 0.50), 0.36, linear)); }
    stgTL.step(1 + 3.5 * P(t, at('stages') + 0.1, end('stages') - at('stages') - 0.5, linear));
    // Wealth flow chart animates left to right, then losers box
    fa1.set(P(t, mid('wealth', 0.10), 0.4, easeOut));
    op(n2, P(t, mid('wealth', 0.14), 0.3, pop));
    fa2.set(P(t, mid('wealth', 0.28), 0.38, easeOut));
    fa3.set(P(t, mid('wealth', 0.34), 0.38, easeOut));
    fa4.set(P(t, mid('wealth', 0.40), 0.38, easeOut));
    brs.forEach((g, i) => op(g, P(t, mid('wealth', 0.30 + i * 0.08), 0.28, pop)));
    op(lostG, P(t, mid('wealth', 0.62), 0.35, pop));
  };
});
