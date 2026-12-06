/* Scene 1: Chronology, centuries & periods.
   Showpiece: Custom SVG BCE/CE Century Timeline (55 BC <- 54 BC | No Year 0 | 1066..1965),
   Hundreds+1 rule & 1600s=17th / 1900=19th trap, 1215-1066=149 yr gap bracket,
   European vs Singapore periods bars, and Anachronism icons. */
scene('chronology', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('quill');

  /* 1. Chronology definition ('def') */
  const defCard = hstCard(d.fg, '**CHRONOLOGY**\nPutting events in the **right order** + knowing **how far apart** they are.\n**CAUSE → EFFECT** (never the wrong way round!)', { w: 660, size: 29, tab: 'THE SKELETON OF HISTORY', tabCol: '#0F766E', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Custom SVG BC/BCE vs AD/CE Axis ('bcad') */
  const bcG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, bcG);
  T(bcG, 0, -182, 'BC / BCE  vs  AD / CE', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axis split
  E('line', { x1: -310, y1: -10, x2: 310, y2: -10, stroke: '#F8FAFC', 'stroke-width': 4 }, bcG);
  // Divider (No Year 0)
  E('rect', { x: -46, y: -42, width: 92, height: 64, rx: 12, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, bcG);
  T(bcG, 0, -14, 'NO', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bcG, 0, 10, 'YEAR 0', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left arrow (BC counts backwards)
  const arrBC = arrow(bcG, -58, -10, -310, -10, { color: HST.sky, width: 6, head: 18 });
  T(bcG, -185, -124, 'BC / BCE', { size: 26, weight: 800, anchor: 'middle', fill: HST.sky });
  T(bcG, -185, -94, 'Before Christ / Before Common Era', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(bcG, -185, -66, '← Bigger numbers are EARLIER', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Right arrow (AD counts forwards)
  const arrAD = arrow(bcG, 58, -10, 310, -10, { color: HST.emerald, width: 6, head: 18 });
  T(bcG, 185, -124, 'AD / CE', { size: 26, weight: 800, anchor: 'middle', fill: HST.emerald });
  T(bcG, 185, -94, 'Anno Domini / Common Era', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(bcG, 185, -66, 'Counts FORWARDS →', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Caesar example pins
  const c55 = G(bcG); tr(c55, -245, -10);
  E('circle', { r: 10, fill: '#F43F5E', stroke: '#FFFFFF', 'stroke-width': 3 }, c55);
  E('line', { x1: 0, y1: 12, x2: 0, y2: 52, stroke: '#F43F5E', 'stroke-width': 3 }, c55);
  E('rect', { x: -86, y: 52, width: 172, height: 78, rx: 12, fill: '#3B1124', stroke: '#F43F5E', 'stroke-width': 3 }, c55);
  T(c55, 0, 82, '55 BC', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(c55, 0, 112, 'Caesar 1st raid', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const c54 = G(bcG); tr(c54, -95, -10);
  E('circle', { r: 10, fill: HST.sky, stroke: '#FFFFFF', 'stroke-width': 3 }, c54);
  E('line', { x1: 0, y1: 12, x2: 0, y2: 142, stroke: HST.sky, 'stroke-width': 3 }, c54);
  E('rect', { x: -84, y: 142, width: 168, height: 74, rx: 12, fill: '#0C2D48', stroke: HST.sky, 'stroke-width': 3 }, c54);
  T(c54, 0, 172, '54 BC', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(c54, 0, 200, '2nd raid (later)', { size: 18, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  E('rect', { x: 45, y: 72, width: 270, height: 112, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: HST.emerald, 'stroke-width': 2.5 }, bcG);
  T(bcG, 180, 108, 'Same exact numbers!', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(bcG, 180, 140, '55 BC = 55 BCE', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bcG, 180, 168, 'AD 1066 = 1066 CE', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. Centuries + Decades ('cent') */
  const centG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, centG);
  T(centG, 0, -175, 'CENTURY RULE: HUNDREDS + 1', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const centRows = [
    ['1066', '10 + 1 =', '11th century', HST.sky],
    ['1600s', '16 + 1 =', '17th century', HST.gold],
    ['1789', '17 + 1 =', '18th century', HST.emerald],
  ].map(([yr, eq, res, col], i) => {
    const r = G(centG); tr(r, 0, -96 + i * 82);
    E('rect', { x: -305, y: -30, width: 610, height: 64, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -210, 10, yr, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -40, 10, eq, { size: 26, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(r, 170, 10, res, { size: 30, weight: 800, anchor: 'middle', fill: col });
    return r;
  });
  E('rect', { x: -305, y: 130, width: 610, height: 66, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: HST.violet, 'stroke-width': 2.5 }, centG);
  T(centG, 0, 172, 'Decade check: the **1920s** = **1920–1929**', { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 4. No Year 0 Trap ('zero') */
  const zeroCard = hstCard(d.fg, '**THE DOUBLE-ZERO TRAP (NO YEAR 0!)**\n1st century: **1–100**\n19th century: **1801–1900** (1900 closes the 19th!)\n20th century: **1901–2000**', { w: 660, size: 29, tab: 'WATCH OUT!', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const zStamp = hstStamp(d.fg, '1900 = 19th!', '#22C55E');

  /* 5. Full Course Timeline 1000..2000 ('order' + 'gap' + 'periods') */
  const tlG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -202, 'YEAR 8 COURSE TIMELINE (1000–2000)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tx0 = -310, tx1 = 310, ty = -24;
  const xYear = yr => tx0 + ((yr - 1000) / 1000) * (tx1 - tx0);
  E('line', { x1: tx0, y1: ty, x2: tx1, y2: ty, stroke: '#F8FAFC', 'stroke-width': 4 }, tlG);
  // Century ticks 1000..2000
  for (let yr = 1000; yr <= 2000; yr += 100) {
    const xx = xYear(yr);
    E('line', { x1: xx, y1: ty - 8, x2: xx, y2: ty + 8, stroke: '#94A3B8', 'stroke-width': 2 }, tlG);
    if (yr < 2000) {
      const cNum = yr / 100 + 1;
      T(tlG, xx + 31, ty + 28, cNum + 'th', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    }
  }
  T(tlG, tx0, ty + 50, '1000', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(tlG, xYear(1500), ty + 50, '1500', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(tlG, tx1, ty + 50, '2000', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  // 5 Course Events
  const evData = [
    [1066, 'Hastings', '11th', -120, HST.sky],
    [1215, 'Magna Carta', '13th', -64, HST.gold],
    [1534, 'Supremacy', '16th', -120, HST.amber],
    [1789, 'Bastille', '18th', -64, HST.rose],
    [1965, 'Singapore', '20th', -120, HST.emerald],
  ];
  const evEls = evData.map(([yr, lbl, cen, dy, col]) => {
    const xx = xYear(yr), g = G(tlG);
    E('line', { x1: xx, y1: ty, x2: xx, y2: ty + dy + 28, stroke: col, 'stroke-width': 2.5 }, g);
    E('circle', { cx: xx, cy: ty, r: 8, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, xx, ty + dy, `${yr} (${cen})`, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, xx, ty + dy + 22, lbl, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });

  // Gap calculation bracket (1066 -> 1215 = 149 years)
  const gapG = G(tlG);
  const gx1 = xYear(1066), gx2 = xYear(1215);
  E('path', { d: `M${gx1},${ty + 62} V${ty + 86} H${gx2} V${ty + 62}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, gapG);
  E('rect', { x: -305, y: 74, width: 610, height: 126, rx: 16, fill: '#1E1B4B', stroke: '#FFE45C', 'stroke-width': 3.5 }, gapG);
  T(gapG, 0, 114, 'WORKED GAP CHECK (AD − AD)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gapG, 0, 152, '1215 − 1066 = **149 years** after Hastings!', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(gapG, 0, 184, 'Both sit in the **Medieval** period (c. 500–1500)', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#7DD3FC', font: FB });

  // Period bands (European + Singapore) for 'periods'
  const perG = G(tlG);
  // European bars aligned to timeline: Medieval 1000-1500, Early Modern 1500-1750, Modern 1750-2000 (+ note Ancient <500)
  E('rect', { x: tx0, y: 58, width: 310, height: 42, rx: 6, fill: '#4338CA', stroke: '#C7D2FE', 'stroke-width': 2 }, perG);
  T(perG, tx0 + 155, 85, 'Medieval (c. 500–1500)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: xYear(1500), y: 58, width: 155, height: 42, rx: 6, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 2 }, perG);
  T(perG, xYear(1625), 85, 'Early modern', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: xYear(1750), y: 58, width: 155, height: 42, rx: 6, fill: '#15803D', stroke: '#BBF7D0', 'stroke-width': 2 }, perG);
  T(perG, xYear(1875), 85, 'Modern (1750+)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(perG, 0, 126, 'Before c. AD 500 = **Ancient** (e.g. Roman Britain)', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  // Singapore milestones strip
  E('rect', { x: -312, y: 142, width: 624, height: 84, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2.5 }, perG);
  T(perG, 0, 174, 'SINGAPORE: 14th c. Temasek  ·  1819 British post', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(perG, 0, 206, '1942–45 Japanese Occupation  ·  1965 Independence', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 6. Anachronism catch ('anach') */
  const anachCard = hstCard(d.fg, '**SPOTTING AN ANACHRONISM**\nSomething placed in the **wrong time**:\n• A **Norman knight** holding a gun\n• **Henry VIII** checking a wristwatch\nQuickest way to catch a **fake or careless source**!', { w: 660, size: 27, tab: 'FAKE DETECTOR', tabCol: '#DC2626', stroke: HST.rose, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bcad') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cent') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('zero') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('order') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gap') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('periods') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('anach') - 0.05, { conf: 'quill', cast: { quill: { x: 265, y: 450, s: 1.04, mood: 'happy' } } });

  d.pop(defCard, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(bcG, at('bcad') + 0.06, end('bcad') + 0.2, 775, 385);
  d.pop(centG, at('cent') + 0.06, end('cent') + 0.2, 775, 385);
  d.pop(zeroCard, at('zero') + 0.06, end('zero') + 0.2, 785, 345);
  d.pop(anachCard, at('anach') + 0.06, end('anach') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    // bcad animations
    arrBC.set(P(t, at('bcad') + 0.12, 0.50, easeOut));
    arrAD.set(P(t, mid('bcad', 0.20), 0.50, easeOut));
    op(c55, P(t, mid('bcad', 0.42), 0.28, pop));
    op(c54, P(t, mid('bcad', 0.58), 0.28, pop));
    // cent rows
    centRows.forEach((r, i) => op(r, P(t, mid('cent', 0.14 + i * 0.16), 0.28, pop)));
    // zero stamp
    const zs = t >= mid('zero', 0.48) && t <= end('zero') + 0.2;
    op(zStamp, zs ? 1 : 0);
    if (zs) { tr(zStamp, 785, 575); zStamp.set(P(t, mid('zero', 0.48), 0.38, linear)); }
    // Timeline stays up across order + gap + periods
    const tlVis = win(t, at('order') - 0.05, end('periods') + 0.22, 0.22);
    op(tlG, tlVis);
    if (tlVis > 0) {
      tr(tlG, 775, 385, 0.97);
      evEls.forEach((g, i) => op(g, P(t, mid('order', 0.08 + i * 0.13), 0.26, pop)));
      op(gapG, win(t, at('gap') - 0.02, end('gap') + 0.18, 0.2));
      op(perG, win(t, at('periods') - 0.02, end('periods') + 0.22, 0.2));
    }
  };
});
