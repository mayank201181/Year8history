/* Scene 5: The Great Leap Forward, 1958–1962 (strictly respectful, analytical tone).
   Showpiece: Custom SVG Great Leap Forward Cause-Effect Chain + Grain Output Claims vs Reality
   Bar Chart (1957–61: 375m claimed vs ~200m actual), Lushan / Amartya Sen feedback check,
   and careful Estimate Range framing for the Great Famine (1959–61). */
scene('greatleap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('scroll');

  /* 1. Aim ('aim') */
  const aimCard = hstCard(d.fg, '**THE GREAT LEAP FORWARD (1958–62)**\n• **1957 goal:** overtake **Britain’s** industrial output within **15 years**.\n• Method: **mass mobilisation** of China’s people instead of slow Soviet-style planning.', { w: 680, size: 27, tab: 'AMBITIOUS TARGET', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. People's Communes ('communes') */
  const comCard = hstCard(d.fg, '**PEOPLE’S COMMUNES (1958)**\n• About **25,000** giant communes across China by late 1958.\n• Thousands of households sharing land, labour, and **communal kitchens**.\n• **Private plots abolished** — cutting incentive to tend crops.', { w: 680, size: 26, tab: 'MASS COLLECTIVISATION', tabCol: '#991B1B', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 3. Backyard Furnaces & Bad Science ('furnaces') */
  const furCmp = hstCompare(d.fg,
    { title: 'Backyard Furnaces', col: HST.amber, body: 'Millions melted pots, tools & door handles for steel.\nProduced mostly **useless low-quality iron**.\nCrops left **unharvested** in fields!' },
    { title: 'Bad Science', col: HST.rose, body: '**Close planting** crowded crops.\nKilling **sparrows** (‘Four Pests’ campaign) let **insect pests multiply**, ruining harvests.' },
    { w: 710 }
  );

  /* 4. Showpiece: Grain Output Claims vs Reality + Cause-Effect Chain ('false') */
  const glG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, glG);
  T(glG, 0, -206, 'GRAIN OUTPUT (MILLION TONNES): CLAIMS VS REALITY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini bar chart (top half of glG: y from -172 to 36)
  const baseY = 18;
  E('line', { x1: -295, y1: baseY, x2: 315, y2: baseY, stroke: '#94A3B8', 'stroke-width': 3 }, glG);
  E('line', { x1: -295, y1: -162, x2: -295, y2: baseY, stroke: '#94A3B8', 'stroke-width': 3 }, glG);
  [0, 200, 400].forEach(v => {
    const yy = baseY - (v / 400) * 172;
    T(glG, -306, yy + 6, String(v), { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // 6 bars: 1957(195), 1958 claimed(375), 1958 actual(200), 1959(170), 1960(144), 1961(148)
  const barsData = [
    [-250, 195, '195', '1957', HST.sky, false],
    [-156, 375, '375', '58 claim', HST.gold, true],
    [-76, 200, '~200', '58 real', HST.sky, false],
    [22, 170, '170', '1959', HST.amber, false],
    [120, 144, '144', '1960', HST.crimson, false],
    [218, 148, '148', '1961', HST.rose, false],
  ];
  const barEls = barsData.map(([bx, val, topLbl, botLbl, col, dashed]) => {
    const h = (val / 400) * 172;
    const r = E('rect', {
      x: bx, y: baseY, width: 64, height: 0, rx: 5,
      fill: col, stroke: dashed ? '#FFFFFF' : 'none', 'stroke-width': dashed ? 2.5 : 0, 'stroke-dasharray': dashed ? '6 4' : null,
    }, glG);
    const tl = T(glG, bx + 32, baseY - h - 8, topLbl, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(glG, bx + 32, baseY + 24, botLbl, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { r, tl, h };
  });

  // Cause-Effect Chain strip (bottom half of glG: y = 84..216)
  T(glG, 0, 74, 'THE GREAT LEAP CAUSE-EFFECT CHAIN', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cSteps = [
    [-254, '1. FEAR', 'Afraid of being', 'called rightist', HST.amber],
    [-85, '2. FAKE CLAIMS', '375m claimed', '(~200m real)', HST.gold],
    [85, '3. STATE TAKES', 'Requisitioned &', 'exported grain', HST.rose],
    [254, '4. FAMINE', 'Villages left', 'without food', HST.crimson],
  ].map(([cx, hd, l1, l2, col]) => {
    const g = G(glG); tr(g, cx, 148);
    E('rect', { x: -76, y: -56, width: 152, height: 112, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -24, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 8, l1, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 34, l2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  const ca1 = arrow(glG, -176, 148, -163, 148, { color: HST.gold, width: 4, head: 11 });
  const ca2 = arrow(glG, -7, 148, 6, 148, { color: HST.rose, width: 4, head: 11 });
  const ca3 = arrow(glG, 163, 148, 176, 148, { color: HST.crimson, width: 4, head: 11 });

  /* 5. Lushan & Free Press ('lushan') */
  const lushCard = hstCard(d.fg, '**WHY DID NOBODY STOP IT?**\n• **Lushan Conference (1959):** Marshal **Peng Dehuai** criticised the Leap — Mao **purged** him.\n• No free press, no opposition: economist **Amartya Sen** later noted that democracies with a free press force rulers to hear bad news.', { w: 690, size: 25, tab: 'SILENCED FEEDBACK · 1959', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 6. Great Famine 1959–61 ('famine') */
  const famCard = hstCard(d.fg, '**THE GREAT FAMINE (1959–61)**\n• Deadliest famine in recorded history; **rural peasants** were hit hardest.\n• **ALWAYS STATE AS AN ESTIMATE** (records incomplete or hidden):\n  Historians estimate **15 to 45 million** deaths (~**30 million** commonly cited).', { w: 690, size: 25, tab: 'HUMAN COST · ESTIMATE', tabCol: '#7F1D1D', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 7. Recovery 1959–62 ('recovery') */
  const recCard = hstCard(d.fg, '**AFTERMATH & RECOVERY (1959–62)**\n• Mao stepped down as **head of state (1959)**, staying **Party Chairman**.\n• **Liu Shaoqi** and **Deng Xiaoping** led recovery and allowed **private plots** again.\n• **1962:** Liu called the disaster **mostly man-made** — Mao did not forget.', { w: 690, size: 25, tab: 'POLITICAL FALLOUT', tabCol: '#4338CA', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('communes') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('furnaces') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('false') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('lushan') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('famine') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('recovery') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(aimCard, at('aim') + 0.06, end('aim') + 0.2, 775, 370);
  d.pop(comCard, at('communes') + 0.06, end('communes') + 0.2, 775, 370);
  d.pop(furCmp, at('furnaces') + 0.06, end('furnaces') + 0.2, 775, 380);
  d.pop(glG, at('false') + 0.06, end('false') + 0.2, 775, 390);
  d.pop(lushCard, at('lushan') + 0.06, end('lushan') + 0.2, 775, 370);
  d.pop(famCard, at('famine') + 0.06, end('famine') + 0.2, 775, 370);
  d.pop(recCard, at('recovery') + 0.06, end('recovery') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    barEls.forEach(({ r, tl, h }, i) => {
      const p = P(t, at('false') + 0.15 + i * 0.22, 0.55, easeOut);
      attr(r, 'y', baseY - h * p);
      attr(r, 'height', h * p);
      op(tl, P(t, at('false') + 0.35 + i * 0.22, 0.25, pop));
    });
    cSteps.forEach((g, i) => op(g, P(t, mid('false', 0.22 + i * 0.11), 0.25, pop)));
    ca1.set(P(t, mid('false', 0.32), 0.25, easeOut));
    ca2.set(P(t, mid('false', 0.43), 0.25, easeOut));
    ca3.set(P(t, mid('false', 0.54), 0.25, easeOut));
  };
});
