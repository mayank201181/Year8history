/* Scene 2: Nationalists vs Communists, 1927–1935.
   Showpiece: Custom SVG Long March Schematic Route & Attrition Bar (86,000 -> ~8,000, ~1 in 10),
   verbatim hstQuote parchment boxes (August 1927 barrel of a gun; December 1935 seeding-machine),
   Peasant vs Urban strategy compare, and Zunyi Conference paradox. */
scene('civilwar', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('tick'); d.who('scroll'); d.who('ms_patel'); d.who('arjun'); d.who('quill');

  /* 1. Split & Shanghai Massacre ('split') */
  const splitTl = hstTimeline(d.fg, 'FROM UNITED FRONT TO CIVIL WAR', [
    ['1923–27', '**First United Front**: GMD & CCP fight warlords'],
    ['1925', 'Sun Yat-sen dies; **Chiang Kai-shek** leads GMD'],
    ['Apr 1927', '**Shanghai Massacre**: thousands of CCP killed'],
  ], { w: 710, stroke: HST.crimson });

  /* 2. Verbatim Quote 1 ('barrel') */
  const q1 = hstQuote(d.fg, {
    text: 'Political power grows out of the barrel of a gun.',
    who: 'Mao Zedong',
    when: 'August 1927',
    w: 690,
    size: 32,
  });

  /* 3. Peasant Strategy ('peasant') */
  const peasCmp = hstCompare(d.fg,
    { title: 'Soviet / Urban Model', col: HST.sky, body: 'Russia 1917: **factory workers** in big cities.\nIn Chinese cities, Chiang’s forces easily hunted Communists down.' },
    { title: "Mao's Peasant Strategy", col: HST.gold, body: 'Over **80%** of Chinese were **peasants**!\nRural **Jiangxi Soviet (1931)**: take landlords’ land to win farmers.' },
    { w: 700 }
  );

  /* 4. Custom Showpiece: Long March Route & Attrition Meter ('march' + 'zunyi') */
  const marchG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, marchG);
  T(marchG, 0, -200, 'THE LONG MARCH (OCT 1934 – OCT 1935)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Schematic route box on left
  E('rect', { x: -328, y: -172, width: 410, height: 320, rx: 14, fill: '#171126', stroke: '#4C3375', 'stroke-width': 2.5 }, marchG);
  T(marchG, -123, -142, 'Schematic Route (~10,000 km; official 12,500)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Path from Ruijin (bottom right of map) -> Zunyi -> Luding -> Shaanxi/Yan'an (top middle)
  const routePts = 'M42,102 L-64,96 L-150,58 L-248,68 L-258,-22 L-244,-72 L-134,-110 L-88,-102';
  const routePath = E('path', { d: routePts, fill: 'none', stroke: '#EF4444', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, marchG);

  const stops = [
    [42, 102, 'Ruijin', 'Oct 1934', '#FCA5A5', 'end', -14, 18],
    [-150, 58, 'Zunyi', 'Jan 1935', '#FFE45C', 'middle', 0, 26],
    [-258, -22, 'Luding Bridge', 'May 1935', '#FDE68A', 'start', 16, 4],
    [-244, -72, 'Mountains &', 'Swamps', '#93C5FD', 'start', 18, -16],
    [-88, -102, "Shaanxi / Yan'an", 'Oct 1935', '#56D69B', 'start', 16, -2],
  ].map(([x, y, l1, l2, col, anc, dx, dy]) => {
    const s = G(marchG); tr(s, x, y);
    E('circle', { r: 7, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, s);
    T(s, dx, dy, l1, { size: 16, weight: 800, anchor: anc, fill: col });
    T(s, dx, dy + 18, l2, { size: 14, weight: 700, anchor: anc, fill: '#E2E8F0', font: FB });
    return s;
  });

  // Attrition panel on right of marchG
  E('rect', { x: 100, y: -172, width: 228, height: 320, rx: 14, fill: '#2B1120', stroke: HST.rose, 'stroke-width': 3 }, marchG);
  T(marchG, 214, -138, 'SURVIVORS', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(marchG, 214, -100, 'Start: ~86,000', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 130, y: -82, width: 168, height: 26, rx: 8, fill: '#EF4444' }, marchG);
  T(marchG, 214, -22, 'Arrived: ~8,000', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 130, y: -4, width: 168, height: 26, rx: 8, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, marchG);
  const survBar = E('rect', { x: 130, y: -4, width: 168, height: 26, rx: 8, fill: '#22C55E' }, marchG);
  T(marchG, 214, 62, '≈ 1 in 10', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(marchG, 214, 96, 'A desperate', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
  T(marchG, 214, 122, 'RETREAT!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Bottom bar inside marchG: Zunyi paradox callout (appears during 'zunyi')
  const zunBox = G(marchG);
  E('rect', { x: -328, y: 162, width: 656, height: 64, rx: 12, fill: '#1E1B4B', stroke: HST.gold, 'stroke-width': 3 }, zunBox);
  T(zunBox, 0, 190, 'ZUNYI CONFERENCE (JAN 1935): Old tactics discredited → Mao leads!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zunBox, 0, 215, "Survivors rebuild at Yan'an · Mao becomes Party Chairman (1943)", { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 5. Legend & Edgar Snow ('legend') */
  const legCard = hstCard(d.fg, '**PROPAGANDA TURNED SURVIVAL INTO LEGEND**\n• **Luding Bridge (May 1935):** symbol of courage (historians still debate the real fighting)\n• **Edgar Snow** interviewed Mao (**1936**) and spread the story worldwide in **Red Star Over China (1937)**', { w: 680, size: 26, tab: 'MYTH VS EVIDENCE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 6. Verbatim Quote 2 ('seeding') */
  const q2 = hstQuote(d.fg, {
    text: 'The Long March is a manifesto… a propaganda force… a seeding-machine.',
    who: 'Mao Zedong',
    when: 'Speech, December 1935',
    w: 700,
    size: 29,
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('barrel') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('peasant') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('march') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('zunyi') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('legend') - 0.05, { conf: 'quill', cast: { quill: { x: 260, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('seeding') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(splitTl, at('split') + 0.06, end('split') + 0.2, 775, 385);
  d.pop(q1, at('barrel') + 0.06, end('barrel') + 0.2, 775, 375);
  d.pop(peasCmp, at('peasant') + 0.06, end('peasant') + 0.2, 775, 380);
  d.pop(legCard, at('legend') + 0.06, end('legend') + 0.2, 785, 375);
  d.pop(q2, at('seeding') + 0.06, end('seeding') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    splitTl.step(1 + P(t, mid('split', 0.16), 0.35, linear) + P(t, mid('split', 0.48), 0.35, linear));

    const mVis = win(t, at('march') - 0.04, end('zunyi') + 0.2, 0.2);
    op(marchG, mVis);
    if (mVis > 0) {
      tr(marchG, 775, 390, 0.97);
      const rp = P(t, at('march') + 0.15, Math.max(2.2, (end('march') - at('march')) * 0.72), easeOut);
      routePath.setAttribute('stroke-dashoffset', (1 - rp).toFixed(4));
      stops.forEach((s, i) => op(s, P(t, at('march') + 0.15 + i * 0.55, 0.28, pop)));
      // Shrink bar from 168px (~86,000) down to 16px (~8,000)
      const shrink = P(t, mid('march', 0.52), 0.9, easeOut);
      attr(survBar, 'width', lerp(168, 18, shrink));
      op(zunBox, P(t, at('zunyi') + 0.08, 0.32, pop));
    }
  };
});
