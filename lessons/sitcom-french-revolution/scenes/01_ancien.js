/* Scene 1: France under the Ancien Régime.
   Showpiece: Custom SVG Three Estates Pyramid comparing population share (<1%, ~2%, ~97%)
   with who paid the taille (NO, NO, YES) + animated Pray, Fight, Pay labels,
   plus Versailles / Madame Deficit card, 1788 tax puzzle, and Bourgeoisie myth-buster. */
scene('ancien', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('scroll'); d.who('ms_patel'); d.who('quill'); d.who('arjun'); d.who('tick');

  /* 1. Ancien Régime definition ('def') */
  const defCard = hstCard(d.fg, '**ANCIEN RÉGIME (“OLD ORDER”)**\nFrance before 1789 was an **absolute monarchy**:\nNo elected parliament · No written constitution\nto limit the king’s power.', { w: 660, size: 28, tab: 'BEFORE 1789', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Louis XVI & Divine Right ('louis') */
  const louisCard = hstCard(d.fg, '**KING LOUIS XVI (REIGNED 1774–1792)**\n• Claimed **Divine Right** (power straight from God)\n• **Estates-General** had not met since **1614**\n• **Lettre de cachet** (sealed royal order): jail **without trial**!', { w: 680, size: 26, tab: 'ABSOLUTE POWER', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 3. Versailles & Marie Antoinette ('versailles') */
  const versG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, versG);
  T(versG, 0, -166, 'PALACE OF VERSAILLES (OUTSIDE PARIS)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized golden palace facade silhouette
  E('rect', { x: -245, y: -62, width: 490, height: 112, rx: 6, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3.5 }, versG);
  E('polygon', { points: '-115,-62 0,-124 115,-62', fill: '#D97706', stroke: '#78350F', 'stroke-width': 3 }, versG);
  for (let i = -4; i <= 4; i++) {
    E('rect', { x: i * 48 - 12, y: -42, width: 24, height: 42, rx: 10, fill: '#1E293B', stroke: '#B45309', 'stroke-width': 2 }, versG);
  }
  E('rect', { x: -28, y: 10, width: 56, height: 40, rx: 6, fill: '#78350F' }, versG);
  // Marie Antoinette label strip
  E('rect', { x: -305, y: 78, width: 610, height: 112, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, versG);
  T(versG, 0, 114, 'Queen **Marie Antoinette** (Austrian-born)', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(versG, 0, 148, 'Blamed for royal spending · Critics nicknamed her:', { size: 20, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(versG, 0, 178, '“MADAME DEFICIT”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. 1788 Tax Discovery Puzzle ('puzzle') */
  const puzG = G(d.fg);
  E('rect', { x: -350, y: -220, width: 700, height: 440, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, puzG);
  T(puzG, 0, -172, 'FRANCE, 1788: WHO PAYS THE TAILLE?', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzG, 0, -138, '(The taille = the main direct royal tax)', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const pCards = [
    ['1. BISHOP', 'Church owns vast estates; collects tithe', HST.violet, '#1E1B4B'],
    ['2. COUNT', 'Owns grand château; collects feudal dues', HST.gold, '#451A03'],
    ['3. PEASANT', 'Rents a few fields; struggles to feed family', HST.emerald, '#0F2E22'],
  ].map(([who, desc, col, bg], i) => {
    const g = G(puzG); tr(g, -220 + i * 220, 14);
    E('rect', { x: -98, y: -118, width: 196, height: 224, rx: 16, fill: bg, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -76, who, { size: 22, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(desc, 19, 170, FB, 600);
    ls.forEach((l, k) => T(g, 0, -30 + k * 28, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    T(g, 0, 82, 'PAYS?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });
  T(puzG, 0, 178, 'Predict before the tax collector arrives!', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 5. Showpiece: Custom SVG Three Estates Pyramid ('pyramid' + 'third') */
  const pyrG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -200, 'THE THREE ESTATES IN 1789', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Column headers on right
  T(pyrG, 70, -158, 'Pop.', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(pyrG, 186, -158, 'Taille?', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(pyrG, 294, -158, 'Hook', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tier 1: First Estate (Clergy)
  const e1 = G(pyrG);
  E('polygon', { points: '-170,-170 -96,-72 -244,-72', fill: '#818CF8', stroke: '#E0E7FF', 'stroke-width': 3 }, e1);
  T(e1, -170, -104, '1st: Clergy', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(e1, -170, -82, 'Church tithe', { size: 14, weight: 700, anchor: 'middle', fill: '#1E1B4B', font: FB });
  E('line', { x1: -92, y1: -72, x2: 336, y2: -72, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, e1);
  T(e1, 70, -106, '< 1%', { size: 24, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  E('rect', { x: 146, y: -132, width: 80, height: 38, rx: 8, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2.5 }, e1);
  T(e1, 186, -106, 'NO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(e1, 294, -106, 'PRAY', { size: 22, weight: 800, anchor: 'middle', fill: '#C7D2FE' });

  // Tier 2: Second Estate (Nobility)
  const e2 = G(pyrG);
  E('polygon', { points: '-244,-68 -96,-68 -58,14 -282,14', fill: '#FBBF24', stroke: '#FEF3C7', 'stroke-width': 3 }, e2);
  T(e2, -170, -24, '2nd: Nobility', { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(e2, -170, 0, 'top jobs · feudal dues', { size: 15, weight: 700, anchor: 'middle', fill: '#451A03', font: FB });
  E('line', { x1: -54, y1: 14, x2: 336, y2: 14, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, e2);
  T(e2, 70, -22, '~2%', { size: 24, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  E('rect', { x: 146, y: -46, width: 80, height: 38, rx: 8, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2.5 }, e2);
  T(e2, 186, -20, 'NO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(e2, 294, -20, 'FIGHT', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Tier 3: Third Estate (Everyone else)
  const e3 = G(pyrG);
  E('polygon', { points: '-282,18 -58,18 -6,162 -334,162', fill: '#4ADE80', stroke: '#DCFCE7', 'stroke-width': 3 }, e3);
  T(e3, -170, 74, '3rd: Everyone else', { size: 23, weight: 800, anchor: 'middle', fill: '#052E16' });
  T(e3, -170, 104, 'bourgeoisie · workers · peasants', { size: 16, weight: 700, anchor: 'middle', fill: '#064E3B', font: FB });
  T(e3, -170, 134, 'taille · tithe · gabelle · dues', { size: 16, weight: 800, anchor: 'middle', fill: '#14532D', font: FB });
  T(e3, 70, 88, '~97%', { size: 28, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('rect', { x: 146, y: 60, width: 80, height: 42, rx: 8, fill: '#15803D', stroke: '#BBF7D0', 'stroke-width': 2.5 }, e3);
  T(e3, 186, 89, 'YES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(e3, 294, 89, 'PAY', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Bottom bar inside pyramid box
  E('rect', { x: -332, y: 178, width: 664, height: 46, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2 }, pyrG);
  T(pyrG, 0, 208, 'Pyramid shows **rank**, not size · Tax followed **status, not wealth**!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Bourgeoisie myth-buster ('bourg') */
  const bourgCard = hstCard(d.fg, '**PRIVILEGE = EXEMPTION BY BIRTH, NOT POVERTY**\nThird Estate (~97%) was **NOT** all poor peasants:\n• **Bourgeoisie** — rich bankers, merchants & lawyers\n• Skilled town workers + ~20 million peasants\nUnited by **no privilege** & **no political voice**!', { w: 680, size: 25, tab: 'MYTH BUSTER', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const notPoorStamp = hstStamp(d.fg, 'NOT ALL POOR!', '#22C55E');

  /* 7. Worked Exam Tip ('exam') */
  const examCard = hstCard(d.fg, '**DESCRIBE TWO FEATURES (4 MARKS)**\nFeature + **precise fact** turns 1 mark into 2!\n• **Feature 1:** Divided by birth — Third Estate was **~97%**\n• **Feature 2:** Privilege — 1st & 2nd exempt from **taille**;\n  Third paid **taille**, **tithe** & **gabelle** (salt tax)', { w: 690, size: 25, tab: 'MODEL ANSWER TIP', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('louis') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('versailles') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('puzzle') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('pyramid') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('third') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bourg') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('exam') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(defCard, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(louisCard, at('louis') + 0.06, end('louis') + 0.2, 775, 365);
  d.pop(versG, at('versailles') + 0.06, end('versailles') + 0.2, 775, 385);
  d.pop(puzG, at('puzzle') + 0.06, end('puzzle') + 0.2, 785, 385);
  d.pop(bourgCard, at('bourg') + 0.06, end('bourg') + 0.2, 785, 330);
  d.pop(examCard, at('exam') + 0.06, end('exam') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    pCards.forEach((g, i) => op(g, P(t, mid('puzzle', 0.14 + i * 0.20), 0.28, pop)));
    // Pyramid stays up across pyramid + third
    const pVis = win(t, at('pyramid') - 0.05, end('third') + 0.22, 0.22);
    op(pyrG, pVis);
    if (pVis > 0) {
      tr(pyrG, 775, 385, 0.97);
      op(e1, P(t, mid('pyramid', 0.14), 0.30, pop));
      op(e2, P(t, mid('pyramid', 0.52), 0.30, pop));
      op(e3, P(t, at('third') + 0.06, 0.34, pop));
    }
    const np = t >= mid('bourg', 0.38) && t <= end('bourg') + 0.2;
    op(notPoorStamp, np ? 1 : 0);
    if (np) { tr(notPoorStamp, 785, 575, 0.90); notPoorStamp.set(P(t, mid('bourg', 0.38), 0.36, linear)); }
  };
});
