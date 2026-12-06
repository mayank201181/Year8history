/* Scene 4: Building Mao's China, 1950–1957.
   Showpiece: One-Party State Hub, Steel Output Bar Chart (1.35m -> 5.35m tonnes),
   and 4-Step Hundred Flowers -> Anti-Rightist -> Silence Flow Diagram. */
scene('fifties', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('arjun'); d.who('tick');

  /* 1. One-Party State Hub ('oneparty') */
  const hubG = G(d.fg);
  E('rect', { x: -348, y: -225, width: 696, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -176, 'A ONE-PARTY STATE (FROM 1949)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hubG, 0, -142, 'Only one political party allowed to hold power', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const spokes = [
    [-215, -45, 'Government', HST.gold],
    [0, -68, 'Army (PLA)', HST.crimson],
    [215, -45, 'Courts', HST.sky],
    [-165, 132, 'Media & Press', HST.amber],
    [165, 132, 'Schools', HST.violet],
  ].map(([x, y, lbl, col]) => {
    const s = G(hubG);
    E('line', { x1: 0, y1: 35, x2: x, y2: y, stroke: col, 'stroke-width': 4 }, s);
    E('rect', { x: x - 96, y: y - 28, width: 192, height: 56, rx: 14, fill: '#1E1B4B', stroke: col, 'stroke-width': 3 }, s);
    T(s, x, y + 8, lbl, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return s;
  });
  E('circle', { cx: 0, cy: 35, r: 58, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 4.5 }, hubG);
  T(hubG, 0, 44, 'CCP', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Land Reform 1950–52 ('landref') */
  const landCard = hstCard(d.fg, '**LAND REFORM (1950–52)**\n• Party teams sorted villages by class & held **‘speak bitterness’** meetings accusing landlords.\n• Land shared among hundreds of millions of peasants.\n• Many landlords beaten or killed: deaths across land reform & **1950–53** ‘counter-revolutionary’ campaigns put **well over a million** (some estimates higher).', { w: 690, size: 25, tab: 'REWARD + TERROR', tabCol: '#991B1B', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 3. Social Reforms ('social') */
  const socCard = hstCard(d.fg, '**WELCOMED SOCIAL REFORMS (1950s)**\n• **Marriage Law (1950):** banned forced marriages and gave women the right to divorce.\n• **Literacy** and **public-health** campaigns reached China’s countryside.', { w: 670, size: 27, tab: 'CHANGE IN DAILY LIFE', tabCol: '#0F766E', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 4. First Five-Year Plan Steel Chart + Collectives ('plan') */
  const planG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, planG);
  T(planG, 0, -188, 'FIRST FIVE-YEAR PLAN (1953–57)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(planG, 0, -154, 'Soviet loans & advisers built steelworks, mines & power stations', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Steel bar chart on left
  E('rect', { x: -320, y: -124, width: 325, height: 322, rx: 14, fill: '#171126', stroke: HST.sky, 'stroke-width': 3 }, planG);
  T(planG, -158, -94, 'STEEL (million tonnes)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -288, y1: 148, x2: -28, y2: 148, stroke: '#94A3B8', 'stroke-width': 3 }, planG);
  // 1952 bar: 1.35m -> height 42px
  E('rect', { x: -248, y: 106, width: 74, height: 42, rx: 6, fill: HST.sky }, planG);
  T(planG, -211, 94, '1.35m', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(planG, -211, 176, '1952', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 1957 bar: 5.35m -> height 168px (animated, top at y=-20)
  const bar57 = E('rect', { x: -134, y: 148, width: 74, height: 0, rx: 6, fill: HST.emerald }, planG);
  const lbl57 = T(planG, -97, -34, '5.35m (≈4×!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(planG, -97, 176, '1957', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Collective farms panel on right
  const collBox = G(planG); tr(collBox, 170, 38);
  E('rect', { x: -148, y: -162, width: 296, height: 322, rx: 14, fill: '#2B1F10', stroke: HST.amber, 'stroke-width': 3 }, collBox);
  T(collBox, 0, -124, 'COLLECTIVE FARMS', { size: 21, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(collBox, 0, -90, '(Cooperatives)', { size: 19, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  [
    '• Land, tools & animals',
    '  pooled together',
    '• Party decided what',
    '  crops were grown',
    '• Almost ALL farming',
    '  households joined',
    '  by late 1956!',
  ].forEach((ln, i) => T(collBox, -126, -44 + i * 31, ln, { size: 19, weight: 700, fill: '#F1F5F9', font: FB }));

  /* 5. Showpiece: 4-Step Hundred Flowers -> Silence Flow ('flowers' + 'rightist' + 'silence') */
  const flowG = G(d.fg);
  E('rect', { x: -356, y: -235, width: 712, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -186, "FROM 'HUNDRED FLOWERS' TO SILENCE (1956–57)", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flowG, 0, -150, '“Let a hundred flowers bloom, let a hundred schools of thought contend.”', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const mkStep = (x, yr, l1, l2, l3, bg, bd) => {
    const s = G(flowG); tr(s, x, 8);
    E('rect', { x: -78, y: -120, width: 156, height: 240, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3.5 }, s);
    T(s, 0, -82, yr, { size: 18, weight: 800, anchor: 'middle', fill: bd });
    T(s, 0, -34, l1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(s, 0, 12, l2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(s, 0, 56, l3, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return s;
  };
  const fs1 = mkStep(-255, '1956', 'Mao invites', 'intellectuals', 'to criticise', '#14532D', HST.emerald);
  const fa1 = arrow(flowG, -174, 8, -162, 8, { color: HST.gold, width: 4, head: 12 });
  const fs2 = mkStep(-85, 'May–Jun 57', 'Critics attack', 'Party’s', 'monopoly', '#451A03', HST.amber);
  const fa2 = arrow(flowG, -4, 8, 8, 8, { color: HST.crimson, width: 4, head: 12 });
  const fs3 = mkStep(85, 'From Jun 57', 'Anti-Rightist', '~550,000', '‘rightists’', '#450A0A', HST.crimson);
  const fa3 = arrow(flowG, 166, 8, 178, 8, { color: HST.violet, width: 4, head: 12 });
  const fs4 = mkStep(255, 'Result', 'Critics', 'silenced', 'before 1958!', '#312E81', HST.violet);

  const flowFoot = G(flowG);
  E('rect', { x: -326, y: 152, width: 652, height: 60, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: HST.crimson, 'stroke-width': 2.5 }, flowFoot);
  T(flowFoot, 0, 189, 'Nobody dared warn Mao before the **Great Leap Forward (1958)**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('landref') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('social') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('plan') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('flowers') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('rightist') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('silence') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.04, mood: 'sad' } } });

  d.pop(hubG, at('oneparty') + 0.06, end('oneparty') + 0.2, 775, 385);
  d.pop(landCard, at('landref') + 0.06, end('landref') + 0.2, 775, 375);
  d.pop(socCard, at('social') + 0.06, end('social') + 0.2, 775, 370);
  d.pop(planG, at('plan') + 0.06, end('plan') + 0.2, 775, 385);

  return t => {
    d.upd(t);
    spokes.forEach((s, i) => op(s, P(t, mid('oneparty', 0.14 + i * 0.13), 0.25, pop)));

    const bh = lerp(0, 168, P(t, mid('plan', 0.22), 0.9, easeOut));
    attr(bar57, 'y', 148 - bh);
    attr(bar57, 'height', bh);
    op(lbl57, P(t, mid('plan', 0.48), 0.28, pop));
    op(collBox, P(t, mid('plan', 0.56), 0.32, pop));

    const fVis = win(t, at('flowers') - 0.04, end('silence') + 0.25, 0.2);
    op(flowG, fVis);
    if (fVis > 0) {
      tr(flowG, 780, 390, 0.97);
      op(fs1, P(t, at('flowers') + 0.06, 0.28, pop));
      fa1.set(P(t, mid('flowers', 0.52), 0.28, easeOut));
      op(fs2, P(t, mid('flowers', 0.58), 0.28, pop));
      fa2.set(P(t, at('rightist') + 0.08, 0.28, easeOut));
      op(fs3, P(t, at('rightist') + 0.16, 0.30, pop));
      fa3.set(P(t, at('silence') + 0.05, 0.28, easeOut));
      op(fs4, P(t, at('silence') + 0.12, 0.30, pop));
      op(flowFoot, P(t, mid('silence', 0.35), 0.30, pop));
    }
  };
});
