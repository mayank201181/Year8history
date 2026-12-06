/* Scene 6: Making a judgement about causes (essay skills).
   Showpiece: 5-Step "How Far Do You Agree?" Essay Architecture + 4-Criteria Judgement Grid.
   Also critiques the weak student conclusion, stacks 3-country Agree evidence, tests Disagree
   with Britain/USA counter-example, shows the top-band Link chain, and closes with a model verdict. */
scene('judgement', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('arjun'); d.who('ms_patel'); d.who('tick'); d.who('scroll');

  /* 1. Critiquing the Weak Conclusion ('badconc') */
  const badG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, badG);
  T(badG, 0, -184, 'SPOT WHAT FAILS IN THIS CONCLUSION:', { size: 25, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('rect', { x: -322, y: -152, width: 644, height: 146, rx: 14, fill: '#FEF9EC', stroke: '#DC2626', 'stroke-width': 3.5 }, badG);
  const badLines = hstWrap('“In conclusion, crisis was the main reason because there were lots of crises in Germany, China and Cambodia, and crises are very bad.”', 22, 592, FB, 700);
  badLines.forEach((l, k) => T(badG, -296, -110 + k * 32, l, { size: 22, weight: 700, fill: '#1E293B', font: FB }));
  const missTags = [
    [-162, 62, '✗ NO CRITERION'],
    [162, 62, '✗ NO PRECISE EVIDENCE'],
    [-162, 146, '✗ NO COUNTER-ARGUMENT'],
    [162, 146, '✗ NO FACTOR LINKS'],
  ].map(([cx, cy, txt]) => {
    const g = G(badG); tr(g, cx, cy);
    E('rect', { x: -150, y: -28, width: 300, height: 56, rx: 12, fill: '#7F1D1D', stroke: '#EF4444', 'stroke-width': 3 }, g);
    T(g, 0, 8, txt, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });

  /* 2. Showpiece: 5-Step Essay Architecture ('plan') */
  const planG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, planG);
  T(planG, 0, -190, '5-STEP PLAN: “HOW FAR DO YOU AGREE?” (8 MARKS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pSteps = [
    ['1. INTRODUCTION', 'Answer straight away + state your criterion', HST.violet],
    ['2. AGREE: CRISIS', 'Precise evidence from Germany, China & Cambodia', HST.amber],
    ['3. DISAGREE: RIVALS', 'Weak government + leadership + counter-example', HST.sky],
    ['4. LINK FACTORS', 'Crisis → weak gov → opening → leader exploits it', HST.emerald],
    ['5. CONCLUSION', 'Weigh with your criterion & give a clear verdict!', HST.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(planG); tr(r, 0, -132 + i * 76);
    E('rect', { x: -320, y: -28, width: 640, height: 60, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, 2, hd, { size: 20, weight: 800, fill: col });
    T(r, -298, 24, bd, { size: 17.5, weight: 600, fill: '#F1F5F9', font: FB });
    if (i < 4) arrow(planG, 0, -100 + i * 76, 0, -84 + i * 76, { color: '#FFE45C', width: 4, head: 10 });
    return r;
  });

  /* 3. Agree: 3-Country Evidence Stack ('agree') */
  const agCard = hstCard(d.fg, '**AGREE (CRISIS) — USE ALL THREE CASES:**\n• **Germany:** Great Depression — **about 6 million** unemployed (1932); Nazi vote **2.6% → 37.3%**.\n• **China:** Japan invades (**1937**) — CCP grows from **~40,000** to **over a million** by 1945.\n• **Cambodia:** **US bombing (1969–73)** drives displaced peasants to Khmer Rouge.', { w: 700, size: 23, tab: 'STEP 2: AGREE', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 4. Disagree + Counter-example ('disagree') */
  const disCard = hstCard(d.fg, '**DISAGREE: RIVAL FACTORS + SUFFICIENCY TEST**\n• **Weak government:** Weimar’s **Article 48**, corrupt **GMD**, **Lon Nol’s** regime.\n• **Leadership:** Hitler’s propaganda, Mao’s peasant strategy, Pol Pot’s secret Party.\n• **Counter-example:** **Britain & the USA** suffered the Depression — yet stayed democracies!', { w: 700, size: 23, tab: 'STEP 3: DISAGREE', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 5. Four Criteria Grid ('criteria') */
  const critG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.violet, 'stroke-width': 4 }, critG);
  T(critG, 0, -184, '4 CRITERIA FOR “MOST IMPORTANT CAUSE”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cBoxes = [
    [-170, -64, '1. NECESSARY?', 'Would the dictator have come to power without it?', HST.sky],
    [170, -64, '2. IN EVERY CASE?', 'Does it appear in Germany, China AND Cambodia?', HST.amber],
    [-170, 110, '3. ROOT OR TRIGGER?', 'Did it create conditions early, or set events off at the end?', HST.emerald],
    [170, 110, '4. EXPLAINS OUTCOME?', 'Does it explain WHY it became this kind of dictatorship?', HST.rose],
  ].map(([cx, cy, hd, bd, col]) => {
    const g = G(critG); tr(g, cx, cy);
    E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -32, hd, { size: 21, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 19, 284, FB, 600);
    ls.forEach((l, k) => T(g, 0, 4 + k * 27, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 6. Linking Factors Top-Band Chain ('link') */
  const lnkG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.emerald, 'stroke-width': 4 }, lnkG);
  T(lnkG, 0, -172, 'STEP 4: LINK FACTORS FOR TOP-BAND MARKS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lChain = [
    ['1. CRISIS', 'Depression / Japanese invasion / US bombing', HST.amber],
    ['2. EXPOSES WEAK GOVERNMENT', 'Weimar Art. 48 / corrupt GMD / Lon Nol collapses', HST.rose],
    ['3. OPENING EXPLOITED BY LEADERS', 'Hitler, Mao & Pol Pot turn chaos into permanent rule', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const g = G(lnkG); tr(g, 0, -90 + i * 116);
    E('rect', { x: -316, y: -38, width: 632, height: 76, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -4, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 26, bd, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    if (i < 2) arrow(lnkG, 0, -50 + i * 116, 0, -18 + i * 116, { color: '#FFE45C', width: 5, head: 14 });
    return g;
  });

  /* 7. Model Substantiated Verdict ('verdict') */
  const verdCard = hstCard(d.fg, '**STEP 5: A SUBSTANTIATED VERDICT**\n• **Crisis** was the most important **root cause** — it came first in all three cases and created desperation (**WHY** dictators had a chance).\n• Yet crisis was **not sufficient** — **weak government** and **leadership** explain **HOW** they took power!', { w: 700, size: 25, tab: 'MODEL CONCLUSION', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('plan') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('agree') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('disagree') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('criteria') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('link') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(badG, at('badconc') + 0.06, end('badconc') + 0.2, 775, 385);
  d.pop(planG, at('plan') + 0.06, end('plan') + 0.2, 775, 385);
  d.pop(agCard, at('agree') + 0.06, end('agree') + 0.2, 775, 365);
  d.pop(disCard, at('disagree') + 0.06, end('disagree') + 0.2, 775, 365);
  d.pop(critG, at('criteria') + 0.06, end('criteria') + 0.2, 785, 385);
  d.pop(lnkG, at('link') + 0.06, end('link') + 0.2, 775, 385);
  d.pop(verdCard, at('verdict') + 0.06, end('verdict') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    missTags.forEach((g, i) => op(g, P(t, mid('badconc', 0.50 + i * 0.10), 0.24, pop)));
    pSteps.forEach((r, i) => op(r, P(t, mid('plan', 0.14 + i * 0.14), 0.24, pop)));
    cBoxes.forEach((g, i) => op(g, P(t, mid('criteria', 0.12 + i * 0.18), 0.24, pop)));
    lChain.forEach((g, i) => op(g, P(t, mid('link', 0.12 + i * 0.24), 0.26, pop)));
  };
});
