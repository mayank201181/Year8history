/* Scene 3: How Hitler became Chancellor (chancellor).
   Showpiece 1: Custom SVG Hindenburg & Four Chancellors Power-Broker Diagram (Article 48 rule:
   Brüning -> Papen -> Schleicher -> Hitler).
   Showpiece 2: Custom SVG First Cabinet Visual ('Only 3 Nazis': Hitler, Frick, Göring surrounded
   by conservatives + Papen as Vice-Chancellor) + verbatim Franz von Papen Jan 1933 quote. */
scene('chancellor', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('scroll');

  /* 1. Appointed, NOT elected ('appoint') */
  const appCard = hstCard(d.fg, '**APPOINTED — NOT ELECTED BY A MAJORITY!**\n• Hitler did **not** seize power by force in 1933\n• He was **appointed Chancellor** (head of government)\n• Appointed legally by 85-year-old President **Paul von Hindenburg**', { w: 700, size: 26, tab: '30 JANUARY 1933', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece 1: Hindenburg & Four Chancellors Diagram ('art48' + 'three') */
  const powG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, powG);
  T(powG, 0, -190, 'REAL POWER: HINDENBURG & ARTICLE 48 (1930–33)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Hindenburg box
  E('rect', { x: -320, y: -166, width: 640, height: 76, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: HST.gold, 'stroke-width': 3.5 }, powG);
  T(powG, 0, -133, 'PRESIDENT PAUL VON HINDENBURG (aged 85)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(powG, 0, -104, 'Appoints chancellors · Rules via **Article 48** decrees (no majority!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  const chData = [
    [-250, 'BRÜNING', '1930–32', 'Hunger\nChancellor\nCuts by decree', HST.sky],
    [-84, 'PAPEN', 'Jun–Nov 32', 'Tiny support\nCalled Jul 32\nelection', HST.sky],
    [82, 'SCHLEICHER', 'Dec 32–Jan 33', 'Army general\nFailed to split\nthe Nazis', HST.sky],
    [248, 'HITLER', '30 Jan 1933', 'Largest party\n3 Nazis in\ncabinet', HST.crimson],
  ];
  const chBoxes = chData.map(([cx, nm, dt, desc, col], i) => {
    const g = G(powG);
    E('line', { x1: cx * 0.6, y1: -90, x2: cx, y2: -32, stroke: col, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
    E('rect', { x: cx - 74, y: -32, width: 148, height: 186, rx: 14, fill: i === 3 ? 'rgba(239,68,68,0.22)' : 'rgba(56,189,248,0.14)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -4, nm, { size: 18, weight: 800, anchor: 'middle', fill: col === HST.crimson ? '#FCA5A5' : '#FFE45C' });
    T(g, cx, 22, dt, { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    desc.split('\n').forEach((ln, k) => T(g, cx, 56 + k * 28, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });
  T(powG, 0, 198, 'Four chancellors in under 3 years — chosen by the President, not parliament!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Aug & Nov 1932 Stalling ('refuse') */
  const refCard = hstCard(d.fg, '**AUGUST–NOVEMBER 1932: NAZI RISE STALLS!**\n• **Aug 1932**: Hindenburg refused Hitler’s demand to be Chancellor\n• **Nov 1932**: Nazis lost **34 seats** (230 → **196**) & **2 million votes**\n• Party was short of money — their rise seemed to be fading!', { w: 700, size: 25, tab: 'FALLING SUPPORT', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 4. 4 Jan 1933 Backstairs Intrigue ('deal') */
  const dealCard = hstCard(d.fg, '**4 JANUARY 1933: BACKSTAIRS INTRIGUE**\n• **Backstairs intrigue** = secret deals by powerful insiders\n• Wanting revenge on Schleicher, **Papen** met Hitler secretly at a banker’s house in **Cologne**\n• Deal: **Hitler** as Chancellor, **Papen** as Vice-Chancellor!', { w: 700, size: 25, tab: 'SECRET COLOGNE DEAL', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 5. Showpiece 2: First Cabinet Visual — Only 3 Nazis ('cabinet') */
  const cabG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, cabG);
  T(cabG, 0, -178, 'HITLER’S FIRST CABINET (30 JAN 1933)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cabG, 0, -148, 'Papen & Hindenburg’s son Oskar persuaded the President:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3 Nazi seats highlighted red
  E('rect', { x: -315, y: -120, width: 630, height: 126, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: HST.crimson, 'stroke-width': 3 }, cabG);
  T(cabG, 0, -88, 'ONLY 3 NAZIS IN THE CABINET:', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [['ADOLF HITLER', 'Chancellor'], ['WILHELM FRICK', 'Nazi minister'], ['HERMANN GÖRING', 'Nazi minister']].forEach(([n, r], i) => {
    const bx = -200 + i * 200;
    E('rect', { x: bx - 90, y: -70, width: 180, height: 62, rx: 10, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2 }, cabG);
    T(cabG, bx, -42, n, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cabG, bx, -20, r, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // Conservative majority box below
  E('rect', { x: -315, y: 26, width: 630, height: 112, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: HST.sky, 'stroke-width': 3 }, cabG);
  T(cabG, 0, 60, 'SURROUNDED BY CONSERVATIVES', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cabG, 0, 92, '**Franz von Papen** as Vice-Chancellor + conservative ministers', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cabG, 0, 120, 'Elites believed they had “boxed Hitler in”!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cabG, 0, 184, 'They thought Hitler could be used and tamed — a fatal miscalculation.', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 6. Verbatim Papen Quote ('quote') + Fatal Miscalculation ('misjudge') */
  const papenQuote = hstQuote(d.fg, {
    text: "In two months we'll have pushed Hitler so far into a corner that he'll squeak.",
    who: 'Attributed to Franz von Papen',
    when: 'January 1933',
    w: 700,
    size: 27,
  });
  const janStamp = hstStamp(d.fg, '30 JAN 1933', '#F5B731');
  const misCard = hstCard(d.fg, '**FATAL MISCALCULATION**\n• Conservatives thought they had “hired” Hitler for his mass votes\n• They distrusted democracy & feared Communism\n• Weak government turned crisis into a **backstairs deal** that handed Hitler the keys to the state!', { w: 700, size: 25, tab: 'DISASTROUSLY WRONG', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('art48') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('refuse') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('deal') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('cabinet') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('misjudge') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'annoyed' } } });

  d.pop(appCard, at('appoint') + 0.06, end('appoint') + 0.2, 775, 365);
  d.pop(refCard, at('refuse') + 0.06, end('refuse') + 0.2, 775, 365);
  d.pop(dealCard, at('deal') + 0.06, end('deal') + 0.2, 775, 365);
  d.pop(cabG, at('cabinet') + 0.06, end('cabinet') + 0.2, 775, 385);
  d.pop(papenQuote, at('quote') + 0.06, end('quote') + 0.2, 785, 335);
  d.pop(misCard, at('misjudge') + 0.06, end('misjudge') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    const pVis = win(t, at('art48') - 0.05, end('three') + 0.22, 0.22);
    op(powG, pVis);
    if (pVis > 0) {
      tr(powG, 775, 385, 0.96);
      chBoxes.forEach((b, i) => {
        const startT = i < 3 ? mid('three', 0.08 + i * 0.24) : mid('three', 0.85);
        op(b, P(t, startT, 0.3, pop));
      });
    }
    const js = t >= mid('quote', 0.12) && t <= end('quote') + 0.2;
    op(janStamp, js ? 1 : 0);
    if (js) { tr(janStamp, 785, 550, 0.88); janStamp.set(P(t, mid('quote', 0.12), 0.36, linear)); }
  };
});
