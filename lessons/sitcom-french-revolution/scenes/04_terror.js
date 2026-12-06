/* Scene 4: Republic and the Reign of Terror (respectful, serious, analytical tone).
   Showpiece: Custom SVG 1789-1804 To-Scale Revolution Timeline (exact yearly ticks),
   Flight to Varennes, War & sans-culottes, Tick's Sep 1792 -> Jan 1793 Chronology Alert,
   Committee of Public Safety & Law of Suspects, verbatim Robespierre hstQuote,
   and factual death-toll breakdown (~17,000 official, >50% peasants & workers). */
scene('terror', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll');

  /* 1. Flight to Varennes & 1791 Constitution ('varennes') */
  const varCard = hstCard(d.fg, '**20–21 JUNE 1791 · FLIGHT TO VARENNES**\nThe royal family tried to escape in disguise towards the eastern border, but were recognised and stopped.\nTrust in Louis XVI collapsed!\n\n**1791 CONSTITUTION:** Kept a limited king — only tax-paying **“active citizens”** (men) could vote.', { w: 695, size: 24, tab: 'TRUST COLLAPSES', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 2. War & Tuileries Palace ('war') */
  const warCard = hstCard(d.fg, '**APRIL 1792 · FOREIGN WAR RADICALISES PARIS**\n• France declared war on **Austria**; **Prussia** joined (Britain in 1793)\n• Fear of invasion made people suspect traitors at home\n• **10 August 1792:** Crowds including **sans-culottes** (radical long-trousered Parisian workers) stormed the **Tuileries Palace** — king imprisoned!', { w: 700, size: 24, tab: 'WAR & RADICALISATION', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 3. Tick's Order Check: Republic (Sep 1792) BEFORE Execution (Jan 1793) ('republic') */
  const repG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.sky, 'stroke-width': 4 }, repG);
  T(repG, 0, -182, 'STRICT ORDER CHECK: 1792 → 1793', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Step 1
  const rStep1 = G(repG); tr(rStep1, 0, -86);
  E('rect', { x: -312, y: -56, width: 624, height: 112, rx: 14, fill: '#0C2D48', stroke: HST.sky, 'stroke-width': 3.5 }, rStep1);
  T(rStep1, -288, -18, '1st · 21–22 SEPTEMBER 1792', { size: 22, weight: 800, fill: '#7DD3FC' });
  T(rStep1, -288, 16, '**National Convention** (elected by almost all adult men)', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rStep1, -288, 44, 'abolishes monarchy → **FRENCH REPUBLIC** (no monarch!)', { size: 20, weight: 700, fill: '#E0F2FE', boldFill: '#86EFAC', font: FB });
  const repArr = arrow(repG, 0, -24, 0, 26, { color: '#FFE45C', width: 6, head: 16 });
  // Step 2
  const rStep2 = G(repG); tr(rStep2, 0, 108);
  E('rect', { x: -312, y: -76, width: 624, height: 146, rx: 14, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3.5 }, rStep2);
  T(rStep2, -288, -36, '2nd · 21 JANUARY 1793 (4 MONTHS LATER)', { size: 22, weight: 800, fill: '#FCA5A5' });
  T(rStep2, -288, -2, 'Louis XVI — tried as plain **“Louis Capet”** — guillotined in Paris', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rStep2, -288, 30, 'Marie Antoinette executed in **October 1793**', { size: 20, weight: 700, fill: '#FECDD3', boldFill: '#FFE45C', font: FB });
  T(rStep2, -288, 56, 'Narrow majority voted for death amid fear of foreign armies', { size: 17, weight: 600, fill: '#CBD5E1', font: FB });

  /* 4. Reign of Terror ('terror') */
  const terCard = hstCard(d.fg, '**THE REIGN OF TERROR (1793–1794)**\n• **Threats:** Foreign war, civil war in the **Vendée**, food shortages\n• **Committee of Public Safety:** emergency rule under **Maximilien Robespierre**\n• **Law of Suspects (Sep 1793):** arrest almost anyone suspected of opposing the Revolution', { w: 700, size: 24, tab: 'EMERGENCY RULE', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 5. Verbatim Robespierre Quote ('quote') */
  const robQuote = hstQuote(d.fg, {
    text: 'Terror is nothing other than **justice**, prompt, severe, inflexible.',
    who: 'Maximilien Robespierre · National Convention',
    when: 'February 1794 (translated)',
    w: 700, size: 29,
  });
  const robNote = chip(d.fg, 'Destroyed 1789’s promise of presumption of innocence!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFE45C' });

  /* 6. Factual Toll Breakdown ('toll') */
  const tollG = G(d.fg);
  E('rect', { x: -350, y: -222, width: 700, height: 444, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, tollG);
  T(tollG, 0, -174, 'THE HUMAN TOLL: BE PRECISE!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big stat box
  E('rect', { x: -308, y: -138, width: 616, height: 122, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, tollG);
  T(tollG, 0, -86, 'About **17,000** official executions', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(tollG, 0, -44, 'Many thousands more died in prison or without trial — full toll is debated', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  // Myth vs Fact bar
  E('rect', { x: -308, y: 12, width: 616, height: 174, rx: 14, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3 }, tollG);
  T(tollG, 0, 50, 'WHO WERE THE VICTIMS? (MYTH BUSTER)', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Visual split bar (>50% peasants & workers)
  E('rect', { x: -272, y: 74, width: 544, height: 46, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, tollG);
  const wBar = E('rect', { x: -270, y: 76, width: 0, height: 42, rx: 8, fill: '#F59E0B' }, tollG);
  T(tollG, -108, 104, 'OVER HALF: Peasants & workers', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(tollG, 185, 104, 'Others / Nobles', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(tollG, 0, 158, 'Nobles were a **small minority** — most victims were ordinary people.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. Showpiece: Custom SVG 1789–1804 To-Scale Revolution Timeline ('fall') */
  const tlG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -200, 'FROM REVOLUTION TO EMPIRE, 1789–1804 (TO SCALE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tx0 = -304, tx1 = 292, ty = 14;
  const xYr = yr => tx0 + ((yr - 1789) / 15) * (tx1 - tx0);
  E('line', { x1: tx0, y1: ty, x2: tx1, y2: ty, stroke: '#F8FAFC', 'stroke-width': 4 }, tlG);
  // Yearly ticks 1789..1804
  for (let yr = 1789; yr <= 1804; yr++) {
    const xx = xYr(yr);
    E('line', { x1: xx, y1: ty - 7, x2: xx, y2: ty + 7, stroke: '#94A3B8', 'stroke-width': 2 }, tlG);
  }
  // Highlight bracket 1792-1794
  E('rect', { x: xYr(1792) - 8, y: ty - 16, width: xYr(1794) - xYr(1792) + 16, height: 32, rx: 8, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2 }, tlG);

  const tlEvents = [
    [1789, 'Bastille', -96, HST.sky, 'start'],
    [1791, 'Varennes', 74, HST.sky, 'middle'],
    [1792, 'Republic', -138, HST.gold, 'middle'],
    [1793, 'Louis exec.\n& Terror', 112, HST.crimson, 'middle'],
    [1794, 'Robespierre\nfalls (28 Jul)', -84, HST.crimson, 'middle'],
    [1795, 'Directory', 68, HST.emerald, 'middle'],
    [1799, 'Napoleon’s\ncoup', -106, HST.emerald, 'middle'],
    [1802, 'Slavery\nrestored', 84, HST.violet, 'middle'],
    [1804, 'Emperor &\nHaiti indep.', -114, HST.violet, 'end'],
  ];
  const tlPins = tlEvents.map(([yr, lbl, dy, col, anch]) => {
    const xx = xYr(yr), g = G(tlG);
    const yEnd = dy < 0 ? ty + dy + 32 : ty + dy - 18;
    E('line', { x1: xx, y1: ty, x2: xx, y2: yEnd, stroke: col, 'stroke-width': 2, 'stroke-dasharray': '3 3' }, g);
    E('circle', { cx: xx, cy: ty, r: 6.5, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, g);
    const lx = anch === 'start' ? xx - 6 : (anch === 'end' ? xx + 6 : xx);
    T(g, lx, ty + dy, String(yr), { size: 17, weight: 800, anchor: anch, fill: col });
    lbl.split('\n').forEach((ln, k) => {
      T(g, lx, ty + dy + 18 + k * 17, ln, { size: 14.5, weight: 700, anchor: anch, fill: '#F8FAFC', font: FB });
    });
    return g;
  });
  E('rect', { x: -318, y: 176, width: 636, height: 46, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: HST.crimson, 'stroke-width': 2 }, tlG);
  T(tlG, 0, 206, 'Robespierre arrested **27 July**, guillotined **28 July 1794** — Terror ends!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('war') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('republic') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'shock' } } })
    .shot(at('terror') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('quote') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('toll') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('fall') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } });

  d.pop(varCard, at('varennes') + 0.06, end('varennes') + 0.2, 775, 365);
  d.pop(warCard, at('war') + 0.06, end('war') + 0.2, 775, 365);
  d.pop(repG, at('republic') + 0.06, end('republic') + 0.2, 785, 385);
  d.pop(terCard, at('terror') + 0.06, end('terror') + 0.2, 775, 365);
  d.pop(robQuote, at('quote') + 0.06, end('quote') + 0.2, 775, 330);
  d.pop(robNote, mid('quote', 0.56), end('quote') + 0.2, 775, 535);
  d.pop(tollG, at('toll') + 0.06, end('toll') + 0.2, 775, 385);
  d.pop(tlG, at('fall') + 0.06, end('fall') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(rStep1, P(t, at('republic') + 0.08, 0.3, pop));
    repArr.set(P(t, mid('republic', 0.44), 0.35, easeOut));
    op(rStep2, P(t, mid('republic', 0.50), 0.3, pop));
    const wp = P(t, mid('toll', 0.52), 0.65, easeOut);
    attr(wBar, 'width', (326 * wp).toFixed(1));
    tlPins.forEach((g, i) => op(g, P(t, at('fall') + 0.08 + i * 0.14, 0.25, pop)));
  };
});
