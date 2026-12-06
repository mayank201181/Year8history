/* Scene 6: Why did Hitler come to power? (judgement).
   Showpiece: Custom SVG Three-Condition Factor-Linking Diagram (Crisis + Leadership +
   Weak Government -> Elites' miscalculation -> 30 Jan 1933) strictly from guide.ts,
   plus Five Ws strip, Counterfactual Test, For vs Against Depression, and 8-Mark Essay Blueprint. */
scene('judgement', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll');

  /* 1. Four Cause Categories ('enquiry') */
  const enqCard = hstCard(d.fg, '**UNDER WHAT CIRCUMSTANCES DID DICTATORSHIPS RISE?**\n• **Long-term**: Versailles bitterness, weak Weimar constitution, hostile elites\n• **Short-term crisis**: Great Depression (~6m jobless), fear of Communism\n• **Nazi strengths**: Hitler’s speaking, Goebbels’ propaganda, SA organisation\n• **Final trigger**: Papen & Hindenburg’s backstairs miscalculation', { w: 710, size: 23, tab: '4 TYPES OF CAUSE', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 2. Showpiece: Three-Condition Factor-Linking Diagram ('three' + 'fivews') */
  const flowG = G(d.fg);
  E('rect', { x: -356, y: -244, width: 712, height: 488, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -206, 'LINKING THE FACTORS TO 30 JANUARY 1933', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 1: 3 condition boxes
  const r1 = [
    [-228, 'CRISIS', 'Depression: ~6m\njobless; fear of\nCommunism', HST.amber],
    [0, 'LEADERSHIP', 'Hitler’s speeches;\nGoebbels; SA &\nparty organisation', HST.emerald],
    [228, 'WEAK GOVT', 'Coalitions fail;\nArticle 48 decrees\nbypass Reichstag', HST.sky],
  ].map(([cx, hd, bd, col]) => {
    const g = G(flowG); tr(g, cx, -132);
    E('rect', { x: -104, y: -54, width: 208, height: 108, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -26, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(g, 0, 2 + k * 21, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return g;
  });

  // Row 2: Intermediate effects
  const r2 = G(flowG);
  arrow(r2, -210, -76, -155, -36, { color: HST.amber, width: 3.5, head: 11 });
  arrow(r2, -10, -76, -85, -36, { color: HST.emerald, width: 3.5, head: 11 });
  arrow(r2, 210, -76, 175, -36, { color: HST.sky, width: 3.5, head: 11 });
  E('rect', { x: -316, y: -34, width: 288, height: 64, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: HST.rose, 'stroke-width': 2.5 }, r2);
  T(r2, -172, -6, 'Millions vote Nazi:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(r2, -172, 18, 'largest party by July 1932 (230)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 28, y: -34, width: 288, height: 64, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: HST.rose, 'stroke-width': 2.5 }, r2);
  T(r2, 172, -6, 'Power in a few hands:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(r2, 172, 18, 'circle around President Hindenburg', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Row 3: Elites' miscalculation -> 30 Jan 1933
  const r3 = G(flowG);
  arrow(r3, -135, 32, -65, 68, { color: HST.rose, width: 3.5, head: 11 });
  arrow(r3, 135, 32, 65, 68, { color: HST.rose, width: 3.5, head: 11 });
  E('rect', { x: -310, y: 70, width: 620, height: 50, rx: 10, fill: 'rgba(56,189,248,0.2)', stroke: HST.sky, 'stroke-width': 2.5 }, r3);
  T(r3, 0, 102, 'Elites’ miscalculation (Jan 1933): Papen persuades Hindenburg', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  arrow(r3, 0, 122, 0, 146, { color: HST.crimson, width: 4, head: 11 });
  E('rect', { x: -310, y: 148, width: 620, height: 48, rx: 10, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 3 }, r3);
  T(r3, 0, 179, 'HITLER APPOINTED CHANCELLOR — 30 JAN 1933', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Five Ws ribbon (pops during 'fivews')
  const fiveBar = G(flowG);
  E('rect', { x: -340, y: 204, width: 680, height: 32, rx: 8, fill: 'rgba(245,183,49,0.22)', stroke: HST.gold, 'stroke-width': 2 }, fiveBar);
  T(fiveBar, 0, 225, '**5 Ws:** Weimar weaknesses · Wall Street · Words · Worry · Wheeler-dealing', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Counterfactual Test ('counter') */
  const cntCard = hstCard(d.fg, '**THE COUNTERFACTUAL TEST**\n• **Counterfactual** = imagine a factor had NEVER happened\n• Remove the **Great Depression**: in **May 1928** the Nazis were a fringe party with just **12 seats (2.6%)**!\n• Without the crisis, Hitler had almost no mass audience.', { w: 700, size: 25, tab: 'TEST YOUR CAUSE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4. Weigh Both Sides ('against') */
  const sideCmp = hstCompare(d.fg,
    { title: 'FOR DEPRESSION', body: '• Turned Nazis from **12** (1928) to **230** seats (Jul 32)\n• **~6 million** jobless made people desperate\n• Made propaganda & elite deals matter', col: HST.emerald },
    { title: 'NOT ENOUGH ALONE', body: '• Hit **Britain & USA** with NO dictators!\n• Nazi votes **fell** in Nov 1932 (-34 seats)\n• Needed **Papen & Hindenburg’s** Jan 1933 deal', col: HST.rose },
    { w: 710 }
  );

  /* 5. 8-Mark 'How Far' Blueprint ('essay') + Verdict ('verdict') */
  const essCard = hstCard(d.fg, '**8-MARK “HOW FAR DO YOU AGREE?” BLUEPRINT**\n1. **Argue FOR** the Depression (12 → 230 seats; ~6m jobless)\n2. **Argue AGAINST** (Britain/USA; falling votes; elites’ deal)\n3. **LINK** crisis + leadership + weak government\n4. **Reach a reasoned JUDGEMENT** — which made the others matter?', { w: 705, size: 24, tab: 'EXAM TECHNIQUE', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  const verdCard = hstCard(d.fg, '**OVERALL JUDGEMENT**\nThe **Great Depression** mattered most because it **made every other factor count** — crisis + propaganda won votes, while weak government opened the door.\nWatch for this exact **3-part pattern** in **Mao** and **Pol Pot**!', { w: 705, size: 25, tab: 'BIG PATTERN', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fivews') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('counter') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('against') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'neutral' } } })
    .shot(at('essay') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verdict') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(enqCard, at('enquiry') + 0.06, end('enquiry') + 0.2, 775, 370);
  d.pop(cntCard, at('counter') + 0.06, end('counter') + 0.2, 775, 370);
  d.pop(sideCmp, at('against') + 0.06, end('against') + 0.2, 785, 380);
  d.pop(essCard, at('essay') + 0.06, end('essay') + 0.2, 775, 375);
  d.pop(verdCard, at('verdict') + 0.06, end('verdict') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    const fVis = win(t, at('three') - 0.05, end('fivews') + 0.22, 0.22);
    op(flowG, fVis);
    if (fVis > 0) {
      tr(flowG, 776, 385, 0.95);
      r1.forEach((b, i) => op(b, P(t, mid('three', 0.05 + i * 0.22), 0.3, pop)));
      op(r2, P(t, mid('three', 0.65), 0.35, easeOut));
      op(r3, P(t, mid('three', 0.85), 0.35, pop));
      op(fiveBar, P(t, at('fivews'), 0.35, pop));
    }
  };
});
