/* Scene 6: How much did the Revolution change?
   Showpiece: Custom SVG Change & Continuity Scale by 1815 (7 horizontal judgement sliders matching guide.ts),
   Olympe de Gouges & NOP card + verbatim Article 10 hstQuote, Haitian Revolution timeline
   (1791 -> 1794 -> 1802 -> 1804 -> 1848), and Global Legacy + Singapore Constitution Article 12! */
scene('legacy', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Liberty, Equality, Fraternity framing ('motto') */
  const motCard = hstCard(d.fg, '**“LIBERTY, EQUALITY, FRATERNITY”**\nBecame the official motto of the French Republic.\n\n**Two essential historian questions:**\n• **Change FOR WHOM?** (Peasants? Women? Enslaved people?)\n• **DID IT LAST** by 1815?', { w: 690, size: 25, tab: 'CHANGE & CONTINUITY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 2. Showpiece: Custom SVG Change & Continuity Scale by 1815 ('scale') */
  const scG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -200, 'HOW MUCH HAD CHANGED BY 1815?', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sx0 = -28, sx1 = 312;
  T(scG, sx0, -162, 'Little change', { size: 17, weight: 800, anchor: 'start', fill: '#FCA5A5', font: FB });
  T(scG, sx1, -162, 'Lasting change', { size: 17, weight: 800, anchor: 'end', fill: '#86EFAC', font: FB });
  const rows = [
    ['Feudal dues & privilege', 0.94, '#4ADE80'],
    ['Equality before law (men)', 0.85, '#4ADE80'],
    ['Protestants & Jews’ rights', 0.78, '#4ADE80'],
    ['Men’s vote / representation', 0.45, '#FBBF24'],
    ['One-man rule (king → emp.)', 0.25, '#F87171'],
    ['Freedom for enslaved people', 0.15, '#F87171'],
    ['Women’s political rights', 0.06, '#F87171'],
  ];
  const dots = rows.map(([lbl, frac, col], i) => {
    const yy = -124 + i * 50;
    T(scG, -330, yy + 6, lbl, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    E('line', { x1: sx0, y1: yy, x2: sx1, y2: yy, stroke: '#64748B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, scG);
    E('line', { x1: (sx0 + sx1) / 2, y1: yy - 7, x2: (sx0 + sx1) / 2, y2: yy + 7, stroke: '#94A3B8', 'stroke-width': 2 }, scG);
    const dot = E('circle', { cx: sx0, cy: yy, r: 10, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, scG);
    return { dot, tx: lerp(sx0, sx1, frac) };
  });
  T(scG, 0, 218, 'Each dot is a historical **judgement** to argue with, not a fixed fact!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 3. Olympe de Gouges & NOP ('gouges') */
  const gCard = hstCard(d.fg, '**WOMEN’S RIGHTS & OLYMPE DE GOUGES**\n• Divorce allowed (1792), yet **women’s clubs banned (1793)**\n• French women had **no vote until 1944**!\n• **Sep 1791:** Playwright **Olympe de Gouges** wrote the **Declaration of the Rights of Woman** (guillotined **Nov 1793**)\n• **NOP check:** Great for **demands**, less useful for **results**!', { w: 705, size: 23, tab: 'PROVENANCE (NOP)', tabCol: '#BE185D', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 4. Verbatim Olympe de Gouges Article 10 Quote ('gquote') */
  const gQuote = hstQuote(d.fg, {
    text: 'Woman has the right to mount the **scaffold**; she must equally have the right to mount the **rostrum**.',
    who: 'Olympe de Gouges · Declaration of the Rights of Woman (Art. 10)',
    when: 'September 1791',
    w: 705, size: 26,
  });

  /* 5. Haitian Revolution Timeline ('haiti') */
  const haitiTL = hstTimeline(d.fg, 'SAINT-DOMINGUE & HAITI: FIGHTING FOR FREEDOM', [
    ['Aug 91', 'Enslaved revolt (**Toussaint Louverture**)'],
    ['Feb 94', 'Revolt forces **slavery abolished** (4 Feb)'],
    ['1802', 'Napoleon **restores slavery** in colonies'],
    ['Jan 04', '**Haiti independent** (**Dessalines**) · **1848** end'],
  ], { w: 716, stroke: HST.emerald });
  const haitiChip = chip(d.fg, 'Haiti: the first state founded by formerly enslaved people!', { size: 22, fill: '#14532D', stroke: HST.emerald, sw: 3, color: '#FFE45C' });

  /* 6. Global Legacy & Singapore Constitution Article 12 ('today') */
  const legG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, legG);
  T(legG, 0, -186, 'LASTING LEGACY: FROM 1789 TO SINGAPORE TODAY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lChips = [
    ['Metric system', 'Metre & kilogram', HST.sky],
    ['Written codes', 'One law for all', HST.amber],
    ['UDHR (1948)', 'Human rights', HST.emerald],
  ].map(([hd, sub, col], i) => {
    const g = G(legG); tr(g, -218 + i * 218, -104);
    E('rect', { x: -98, y: -42, width: 196, height: 84, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -6, hd, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 24, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  // Singapore Article 12 Parchment Box
  E('rect', { x: -322, y: -36, width: 644, height: 176, rx: 16, fill: '#FEF9EC', stroke: '#DC2626', 'stroke-width': 4 }, legG);
  T(legG, 0, 0, 'CONSTITUTION OF SINGAPORE · ARTICLE 12', { size: 20, weight: 800, anchor: 'middle', fill: '#991B1B' });
  T(legG, 0, 42, '“**All persons** are equal before the law', { size: 24, weight: 700, anchor: 'middle', fill: '#1E293B', boldFill: '#DC2626', font: FB });
  T(legG, 0, 76, 'and entitled to the equal protection of the law.”', { size: 24, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(legG, 0, 118, '1789 said “Men”  →  Today: “ALL PERSONS”!', { size: 20, weight: 800, anchor: 'middle', fill: '#15803D' });
  T(legG, 0, 192, 'Universal words outlived setbacks — giving excluded groups tools for rights!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gouges') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'neutral' } } })
    .shot(at('gquote') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('haiti') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('today') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(motCard, at('motto') + 0.06, end('motto') + 0.2, 775, 365);
  d.pop(scG, at('scale') + 0.06, end('scale') + 0.2, 775, 385);
  d.pop(gCard, at('gouges') + 0.06, end('gouges') + 0.2, 785, 365);
  d.pop(gQuote, at('gquote') + 0.06, end('gquote') + 0.2, 775, 365);
  d.pop(haitiTL, at('haiti') + 0.06, end('haiti') + 0.2, 775, 345);
  d.pop(haitiChip, mid('haiti', 0.56), end('haiti') + 0.2, 775, 595);
  d.pop(legG, at('today') + 0.06, end('today') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    dots.forEach(({ dot, tx }, i) => {
      const p = P(t, at('scale') + 0.14 + i * 0.18, 0.55, easeOut);
      attr(dot, 'cx', lerp(sx0, tx, p).toFixed(1));
    });
    haitiTL.step(1 + 3.8 * P(t, at('haiti') + 0.06, Math.max(0.6, (end('haiti') - at('haiti')) * 0.65), linear));
    lChips.forEach((g, i) => op(g, P(t, at('today') + 0.10 + i * 0.18, 0.26, pop)));
  };
});
