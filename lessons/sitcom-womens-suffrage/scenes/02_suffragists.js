/* Scene 2: The suffragists (NUWSS).
   Showpiece: 1866-67 J.S. Mill petition timeline, Custom SVG NUWSS Red-White-Green Ceremonial Banner
   (1897, Millicent Fawcett), 4-tile Persuasion Methods grid, Mud March 1907 & Great Pilgrimage 1913,
   1912 Election Fighting Fund & 50,000 members bar, PEEL peaceful logic, and 1903 frustration tension. */
scene('suffragists', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('scroll'); d.who('arjun'); d.who('quill');

  /* 1. 1866-67 Origins Timeline ('start') */
  const stTL = hstTimeline(d.fg, 'THE CAMPAIGN BEGAN IN THE 1860s!', [
    ['1866', '**J. S. Mill** presents **~1,500-woman** petition'],
    ['1867', 'Mill proposes “man” → “person” in Bill'],
    ['Vote', 'MPs reject it by **196 votes to 73**'],
  ], { w: 710, stroke: HST.emerald });

  /* 2. Showpiece: Custom SVG NUWSS Red-White-Green Banner ('nuwss') */
  const nuG = G(d.fg);
  // Brass banner pole & cords
  E('rect', { x: -335, y: -222, width: 670, height: 14, rx: 7, fill: '#D97706', stroke: '#78350F', 'stroke-width': 3 }, nuG);
  E('circle', { cx: -335, cy: -215, r: 13, fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 3 }, nuG);
  E('circle', { cx: 335, cy: -215, r: 13, fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 3 }, nuG);
  // Three authentic vertical NUWSS colour stripes: Red, White, Green
  E('rect', { x: -310, y: -208, width: 105, height: 416, fill: '#DC2626', stroke: '#1E293B', 'stroke-width': 3 }, nuG);
  E('rect', { x: -205, y: -208, width: 410, height: 416, fill: '#FEF9EC', stroke: '#1E293B', 'stroke-width': 3 }, nuG);
  E('rect', { x: 205, y: -208, width: 105, height: 416, fill: '#16A34A', stroke: '#1E293B', 'stroke-width': 3 }, nuG);
  // Gold fringe tassels at bottom
  for (let i = 0; i < 19; i++) {
    const tx = -295 + i * 32.5;
    E('line', { x1: tx, y1: 208, x2: tx, y2: 228, stroke: '#F5B731', 'stroke-width': 4, 'stroke-linecap': 'round' }, nuG);
  }
  // Banner typography on cream centre
  E('rect', { x: -182, y: -182, width: 364, height: 52, rx: 12, fill: '#14532D' }, nuG);
  T(nuG, 0, -148, 'SUFFRAGISTS · NUWSS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nuG, 0, -90, 'Founded 1897', { size: 30, weight: 800, anchor: 'middle', fill: '#991B1B' });
  T(nuG, 0, -48, 'National Union of Women’s', { size: 22, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(nuG, 0, -20, 'Suffrage Societies', { size: 22, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  E('rect', { x: -176, y: 12, width: 352, height: 76, rx: 14, fill: '#DCFCE7', stroke: '#16A34A', 'stroke-width': 3 }, nuG);
  T(nuG, 0, 44, 'Led by Millicent Fawcett', { size: 24, weight: 800, anchor: 'middle', fill: '#14532D' });
  T(nuG, 0, 74, 'Peaceful · Legal · Constitutional', { size: 19, weight: 700, anchor: 'middle', fill: '#166534', font: FB });
  T(nuG, 0, 134, 'Colours: RED · WHITE · GREEN', { size: 21, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(nuG, 0, 168, 'Aim: persuade Parliament step by step', { size: 19, weight: 700, anchor: 'middle', fill: '#475569', font: FB });

  /* 3. 4-Tile Persuasion Methods ('methods') */
  const methG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.emerald, 'stroke-width': 4 }, methG);
  T(methG, 0, -182, 'NUWSS CONSTITUTIONAL METHODS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mTiles = [
    ['PETITIONS', 'Mass signatures presented peacefully to Parliament', HST.sky],
    ['MEETINGS & PAMPHLETS', 'Public talks and leaflets winning over ordinary voters', HST.gold],
    ['THE COMMON CAUSE', 'Their own newspaper (from 1909) spreading the case', HST.emerald],
    ['LOBBYING MPs', 'Persuading MPs of every party inside Westminster', HST.amber],
  ].map(([hd, bd, col], i) => {
    const cx = (i % 2 === 0) ? -168 : 168, cy = (i < 2) ? -58 : 108;
    const g = G(methG); tr(g, cx, cy);
    E('rect', { x: -152, y: -66, width: 304, height: 132, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    hstWrap(bd, 19, 272, FB, 600).forEach((l, k) => T(g, 0, 12 + k * 27, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 4. Peaceful Mass Marches ('marches') */
  const marComp = hstCompare(d.fg,
    { title: 'MUD MARCH (FEB 1907)', body: 'Over **3,000 women** marched through London in **pouring rain**.\n\nShowed discipline and calm determination!', col: HST.sky },
    { title: 'GREAT PILGRIMAGE (1913)', body: 'Marchers walked from **all over Britain** to a huge peaceful rally in **Hyde Park**.\n\nProved mass nationwide support!', col: HST.emerald },
    { w: 710 }
  );

  /* 5. Election Fighting Fund & 50,000 Members ('size') */
  const szG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.emerald, 'stroke-width': 4 }, szG);
  T(szG, 0, -174, 'THE LARGEST SUFFRAGE ORGANISATION', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -308, y: -124, width: 616, height: 126, rx: 16, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, szG);
  T(szG, 0, -86, '1912: ELECTION FIGHTING FUND', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(szG, 0, -50, 'Backed **Labour Party** candidates because Labour', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(szG, 0, -20, 'officially supported **votes for women**!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(szG, -304, 48, 'NUWSS Membership by 1914 (hundreds of local branches):', { size: 20, weight: 700, fill: '#CBD5E1', font: FB });
  const memBar = meter(szG, { w: 610, h: 42, color: HST.emerald, track: '#0F172A' }); tr(memBar, -305, 68);
  const memTxt = T(szG, 0, 160, '~50,000 MEMBERS BY 1914!', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 6. Why Peaceful Methods? ('why') */
  const whyCard = hstCard(d.fg, '**WHY USE PEACEFUL METHODS?**\n• **Reason 1:** Only an **all-male Parliament** could pass the law — breaking it gave MPs an excuse to refuse!\n• **Reason 2:** Calm, lawful campaigning answered claims that women were too **emotional** to vote.', { w: 680, size: 26, tab: 'EXAM PEEL REASONS', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 7. The Limitation ('limit') */
  const limCard = hstCard(d.fg, '**THE RISK OF POLITENESS (BY 1903)**\n• Newspapers often **ignored** polite petitions\n• Nearly **40 years** since 1866 — still **no national vote**\n• Some frustrated women decided to try **something louder**…', { w: 680, size: 27, tab: 'TURNING POINT 1903', tabCol: '#991B1B', stroke: HST.rose, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('nuwss') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('methods') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('marches') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('size') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('limit') - 0.05, { conf: 'quill', cast: { quill: { x: 265, y: 450, s: 1.04, mood: 'annoyed' } } });

  d.pop(stTL, at('start') + 0.06, end('start') + 0.2, 775, 380);
  d.pop(nuG, at('nuwss') + 0.06, end('nuwss') + 0.2, 775, 385);
  d.pop(methG, at('methods') + 0.06, end('methods') + 0.2, 775, 385);
  d.pop(marComp, at('marches') + 0.06, end('marches') + 0.2, 775, 375);
  d.pop(szG, at('size') + 0.06, end('size') + 0.2, 775, 385);
  d.pop(whyCard, at('why') + 0.06, end('why') + 0.2, 785, 365);
  d.pop(limCard, at('limit') + 0.06, end('limit') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    stTL.step(1 + 2.8 * P(t, at('start') + 0.06, Math.max(0.5, (end('start') - at('start')) * 0.65), linear));
    mTiles.forEach((g, i) => op(g, P(t, mid('methods', 0.10 + i * 0.16), 0.26, pop)));
    const mp = P(t, mid('size', 0.35), 0.65, easeOut);
    memBar.set(mp);
    op(memTxt, clamp(mp * 2));
  };
});
