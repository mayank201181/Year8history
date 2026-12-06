/* Scene 5: The 'Golden Twenties', 1924-29 (golden).
   Showpiece 1: 5-step "Real Dollars Lift Lost Youth" timeline (Rentenmark, Dawes, Locarno, League, Young).
   Showpiece 2: Custom SVG Dawes Plan Circular-Loan Diagram (USA -> loans -> Germany -> reparations ->
   Britain & France -> war-debt repayments -> USA, with animated golden coins & danger warning).
   Showpiece 3: Berlin Culture & 1928 Nazis=12 seats card + Surface Gold vs Hidden Cracks + FRAGILE! stamp. */
scene('golden', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('scroll'); d.who('quill');

  /* 1. Gustav Stresemann profile ('stres') */
  const strCard = hstCard(d.fg, '**GUSTAV STRESEMANN (1923–1929)**\n• **Chancellor** for about **100 days** in autumn 1923\n• **Foreign Minister** until his death on **3 October 1929**\n• Built a **chain of confidence**: stable money → US loans → peace abroad', { w: 690, size: 26, tab: 'KEY ARCHITECT', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. 5-step Real Dollars Lift Lost Youth Timeline ('renten' & 'diplo') */
  const rdlly = hstTimeline(d.fg, 'REAL DOLLARS LIFT LOST YOUTH (1923–29)', [
    ['Nov 23', '**R**entenmark — new currency ends hyperinflation'],
    ['1924', '**D**awes Plan — affordable reparations & US loans'],
    ['1925', '**L**ocarno Treaties — accepts western borders'],
    ['Sep 26', '**L**eague of Nations — permanent Council seat'],
    ['1929', '**Y**oung Plan — cuts reparations (59 yrs to pay)'],
  ], { w: 720, stroke: HST.gold });

  /* 3. Showpiece: Custom SVG Dawes Plan Circular-Loan Diagram ('dawes' + 'circle') */
  const circG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, circG);
  T(circG, 0, -196, 'DAWES PLAN (1924): CIRCLE OF BORROWED MONEY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Triangle nodes: USA (0,-124), GERMANY (-210, 92), BRITAIN & FRANCE (210, 92)
  const mkNode = (cx, cy, title, sub, fill, stroke) => {
    const g = G(circG); tr(g, cx, cy);
    E('rect', { x: -118, y: -42, width: 236, height: 84, rx: 14, fill, stroke, 'stroke-width': 3.5 }, g);
    T(g, 0, -6, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 22, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  mkNode(0, -120, 'U.S.A.', 'banks & investors', '#0C4A6E', HST.sky);
  mkNode(-205, 86, 'GERMANY', 'firms & government', '#312E81', HST.violet);
  mkNode(205, 86, 'BRITAIN & FRANCE', 'wartime allies', '#78350F', HST.gold);

  // Three connecting arrows
  const a1 = arrow(circG, -84, -76, -182, 40, { color: HST.sky, width: 6, head: 18 });
  T(circG, -232, -40, 'DAWES LOAN', { size: 19, weight: 800, anchor: 'middle', fill: HST.sky });
  T(circG, -232, -16, '800m marks (mostly US)', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const a2 = arrow(circG, -84, 86, 82, 86, { color: HST.emerald, width: 6, head: 18 });
  T(circG, 0, 68, 'REPARATIONS', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(circG, 0, 122, '(French left Ruhr 1925)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const a3 = arrow(circG, 182, 40, 84, -76, { color: HST.gold, width: 6, head: 18 });
  T(circG, 232, -40, 'WAR-DEBT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(circG, 232, -16, 'REPAYMENTS', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Animated gold dollar coin travelling along each leg during 'circle'
  const coins = [0, 1, 2].map(() => {
    const cg = G(circG);
    E('circle', { r: 14, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cg);
    T(cg, 0, 6, '$', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return cg;
  });

  // Danger banner at bottom of diagram
  const warnBox = G(circG);
  E('rect', { x: -308, y: 156, width: 616, height: 60, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: HST.crimson, 'stroke-width': 2.5 }, warnBox);
  T(warnBox, 0, 193, 'Remove US loans → the whole circle breaks!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* 4. Culture & Calm Politics ('culture') */
  const cultCard = hstCard(d.fg, '**WEIMAR’S CULTURAL BOOM & CALM POLITICS**\n• **Bauhaus** design · Berlin cabarets · **Metropolis** (1927)\n• New roads, housing & factories rebuilt confidence\n• **May 1928 election**: Nazis won only **12 seats (2.6%)**!', { w: 690, size: 26, tab: '1924–29 HIGH POINT', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 5. Golden Surface vs Hidden Cracks ('cracks' + 'volcano') */
  const goldenComp = hstCompare(d.fg,
    { title: 'GOLDEN ON THE SURFACE', body: '**Rentenmark** + **Dawes Plan** rebuilt industry.\n\n**Locarno** & **League of Nations** restored respect; Nazis down to **12 seats**.', col: HST.gold },
    { title: 'CRACKS UNDERNEATH', body: 'Built on recallable **short-term US loans**.\n\nFarmers struggled; **1.4m** jobless (1928); savers ruined; **Hindenburg** (1925) distrusted democracy.', col: HST.crimson },
    { w: 720 }
  );
  const volcChip = chip(d.fg, 'Stresemann: “Dancing on a volcano” — real, yet FRAGILE!', { size: 22, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  const fragStamp = hstStamp(d.fg, 'FRAGILE!', '#F59E0B');

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('renten') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('dawes') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('circle') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('diplo') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cracks') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'annoyed' } } })
    .shot(at('volcano') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(strCard, at('stres') + 0.06, end('stres') + 0.2, 775, 365);
  d.pop(cultCard, at('culture') + 0.06, end('culture') + 0.2, 775, 365);
  d.pop(volcChip, at('volcano') + 0.08, end('volcano') + 0.25, 780, 610);

  return t => {
    d.upd(t);
    // Timeline appears for renten (step 1) and returns for diplo (all 5 steps)
    const tl1 = win(t, at('renten') - 0.05, end('renten') + 0.2, 0.2);
    const tl2 = win(t, at('diplo') - 0.05, end('diplo') + 0.2, 0.2);
    const tlV = Math.max(tl1, tl2);
    op(rdlly, tlV);
    if (tlV > 0) {
      tr(rdlly, 775, 385, 0.96);
      if (t < at('dawes') - 0.05) rdlly.step(P(t, at('renten') + 0.1, 0.4, linear));
      else rdlly.step(2 + P(t, at('diplo') + 0.05, 0.35, linear) + P(t, mid('diplo', 0.36), 0.35, linear) + P(t, mid('diplo', 0.66), 0.35, linear));
    }

    // Circular-loan diagram stays up across dawes + circle
    const cVis = win(t, at('dawes') - 0.05, end('circle') + 0.22, 0.22);
    op(circG, cVis);
    if (cVis > 0) {
      tr(circG, 775, 385, 0.96);
      a1.set(P(t, at('dawes') + 0.12, 0.55, easeOut));
      a2.set(P(t, mid('circle', 0.18), 0.55, easeOut));
      a3.set(P(t, mid('circle', 0.50), 0.55, easeOut));
      op(warnBox, P(t, mid('circle', 0.65), 0.3, pop));
      const cOn = t >= at('circle') + 0.1;
      const legs = [[[-84, -76], [-182, 40]], [[-84, 86], [82, 86]], [[182, 40], [84, -76]]];
      coins.forEach((cg, i) => {
        op(cg, cOn ? 1 : 0);
        if (cOn) {
          const ph = ((t * 0.55) + i * 0.33) % 1;
          tr(cg, lerp(legs[i][0][0], legs[i][1][0], ph), lerp(legs[i][0][1], legs[i][1][1], ph));
        }
      });
    }

    // Golden vs Cracks stays up across cracks + volcano
    const gVis = win(t, at('cracks') - 0.05, end('volcano') + 0.25, 0.22);
    op(goldenComp, gVis);
    if (gVis > 0) tr(goldenComp, 780, 382, 0.94);
    const fs = t >= mid('volcano', 0.55);
    op(fragStamp, fs ? 1 : 0);
    if (fs) { tr(fragStamp, 780, 118, 0.84); fragStamp.set(P(t, mid('volcano', 0.55), 0.36, linear)); }
  };
});
