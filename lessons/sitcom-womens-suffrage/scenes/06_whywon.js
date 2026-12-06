/* Scene 6: Why women won & global view.
   Showpiece: Custom SVG Animated 3-Factor Causation Weigh-Scale (Suffragists + Suffragettes + WWI & Political Change)
   with "Opportunity, Not Simple Reward" munitions trap check, Linked Causation flow,
   Historians' Debate (Martin Pugh vs June Purvis), Change & Continuity (1970 Equal Pay Act),
   Global Suffrage Timeline (NZ 1893, Britain 1918/28, USA 1920), and Singapore Spotlight (1948 & 1961 Women's Charter). */
scene('whywon', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1 & 2. Showpiece: Custom SVG Animated 3-Factor Causation Weigh-Scale ('weigh' + 'trap') */
  const scG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -200, '3-FACTOR CAUSATION WEIGH-SCALE: WHY 1918?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Solid brass base & central pillar (shifted up so pans clear the bottom trap bar!)
  E('rect', { x: -135, y: 54, width: 270, height: 30, rx: 9, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 3 }, scG);
  T(scG, 0, 76, 'THE VOTE (1918 & 1928)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -9, y: -146, width: 18, height: 200, rx: 5, fill: linGrad('#F5B731', '#92400E', false), stroke: '#451A03', 'stroke-width': 2.5 }, scG);
  E('polygon', { points: '0,-172 -20,-142 20,-142', fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 3 }, scG);

  // Animated tilting beam (rotates around (0, -146))
  const beamWrap = G(scG); tr(beamWrap, 0, -146);
  const beam = G(beamWrap);
  E('rect', { x: -248, y: -6, width: 496, height: 12, rx: 6, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, beam);
  E('circle', { cx: 0, cy: 0, r: 12, fill: '#FEF3C7', stroke: '#78350F', 'stroke-width': 3 }, beam);
  E('circle', { cx: -226, cy: 0, r: 7, fill: '#FEF3C7', stroke: '#78350F', 'stroke-width': 2.5 }, beam);
  E('circle', { cx: 226, cy: 0, r: 7, fill: '#FEF3C7', stroke: '#78350F', 'stroke-width': 2.5 }, beam);

  // Left pan: Suffragists (counter-rotated so pan stays upright!)
  const panLWrap = G(beam); tr(panLWrap, -226, 0);
  const panL = G(panLWrap);
  E('line', { x1: 0, y1: 6, x2: -54, y2: 52, stroke: '#F5B731', 'stroke-width': 3 }, panL);
  E('line', { x1: 0, y1: 6, x2: 54, y2: 52, stroke: '#F5B731', 'stroke-width': 3 }, panL);
  E('rect', { x: -96, y: 52, width: 192, height: 118, rx: 14, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3.5 }, panL);
  T(panL, 0, 80, '1. SUFFRAGISTS', { size: 18, weight: 800, anchor: 'middle', fill: HST.emerald });
  T(panL, 0, 106, '50 yrs persuasion', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(panL, 0, 130, '~50,000 members', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(panL, 0, 154, 'Won MP support', { size: 16, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Centre suspended crest: Suffragettes (sits neatly between the pans, clearing base!)
  const panC = G(scG); tr(panC, 0, -58);
  E('rect', { x: -96, y: -36, width: 192, height: 102, rx: 14, fill: '#261742', stroke: HST.violet, 'stroke-width': 3.5 }, panC);
  T(panC, 0, -8, '2. SUFFRAGETTES', { size: 17, weight: 800, anchor: 'middle', fill: HST.violet });
  T(panC, 0, 18, 'Front-page publicity', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(panC, 0, 42, 'Force-feeding outrage', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right pan: WWI & Political Change (counter-rotated so pan stays upright!)
  const panRWrap = G(beam); tr(panRWrap, 226, 0);
  const panR = G(panRWrap);
  E('line', { x1: 0, y1: 6, x2: -54, y2: 52, stroke: '#F5B731', 'stroke-width': 3 }, panR);
  E('line', { x1: 0, y1: 6, x2: 54, y2: 52, stroke: '#F5B731', 'stroke-width': 3 }, panR);
  E('rect', { x: -96, y: 52, width: 192, height: 118, rx: 14, fill: '#451A03', stroke: HST.amber, 'stroke-width': 3.5 }, panR);
  T(panR, 0, 80, '3. WWI & POLITICS', { size: 18, weight: 800, anchor: 'middle', fill: HST.amber });
  T(panR, 0, 106, 'War work & attitudes', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(panR, 0, 130, 'Soldiers needed votes', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(panR, 0, 154, 'Lloyd George (1916)', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Counter-evidence card sitting CLEANLY BELOW the weigh-scale during 'trap' (zero overlap!)
  const trapBar = G(scG); tr(trapBar, 0, 158);
  E('rect', { x: -332, y: -62, width: 664, height: 128, rx: 16, fill: 'rgba(127,29,29,0.96)', stroke: '#FFE45C', 'stroke-width': 4 }, trapBar);
  T(trapBar, 0, -28, 'REWARD FOR WAR WORK? CHECK THE EVIDENCE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapBar, 0, 4, 'Even Asquith changed his mind (1917) — YET most **munitions workers**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(trapBar, 0, 30, 'were **under 30** and **could NOT vote in 1918**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trapBar, 0, 56, '→ War was an OPPORTUNITY, not a simple reward!', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* 3. Linked Causation Flow ('link') */
  const lnkG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.teal, 'stroke-width': 4 }, lnkG);
  T(lnkG, 0, -182, 'LINK THE FACTORS FOR TOP MARKS!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lBox1 = G(lnkG); tr(lBox1, -172, -52);
  E('rect', { x: -154, y: -74, width: 308, height: 148, rx: 16, fill: '#102438', stroke: HST.sky, 'stroke-width': 3.5 }, lBox1);
  T(lBox1, 0, -34, 'WAR & POLITICAL CHANGE', { size: 20, weight: 800, anchor: 'middle', fill: HST.sky });
  T(lBox1, 0, 4, 'Soldiers needed votes +', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lBox1, 0, 32, 'Lloyd George PM (1916)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lBox1, 0, 60, '→ Explains the TIMING!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const lBox2 = G(lnkG); tr(lBox2, 172, -52);
  E('rect', { x: -154, y: -74, width: 308, height: 148, rx: 16, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3.5 }, lBox2);
  T(lBox2, 0, -34, 'LONG CAMPAIGN (1866–1914)', { size: 19, weight: 800, anchor: 'middle', fill: HST.emerald });
  T(lBox2, 0, 4, 'Suffragist MP support +', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lBox2, 0, 32, 'Suffragette publicity', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lBox2, 0, 60, '→ Explains WHY WOMEN!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const la1 = arrow(lnkG, -120, 32, -32, 92, { color: '#FFE45C', width: 5, head: 15 });
  const la2 = arrow(lnkG, 120, 32, 32, 92, { color: '#FFE45C', width: 5, head: 15 });
  const lOut = G(lnkG); tr(lOut, 0, 146);
  E('rect', { x: -290, y: -48, width: 580, height: 96, rx: 16, fill: '#3B2808', stroke: '#FFE45C', 'stroke-width': 3.5 }, lOut);
  T(lOut, 0, -8, 'RESULT: 1918 & 1928 ACTS!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lOut, 0, 26, 'War was the trigger; decades of campaigning prepared the ground!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. Historians' Debate ('interp') */
  const histComp = hstCompare(d.fg,
    { title: 'MARTIN PUGH', body: 'Argues militancy after **1912** **damaged** the cause.\n\n**Suffragists** and **political change** mattered more!', col: HST.sky },
    { title: 'JUNE PURVIS', body: 'Argues the **suffragettes’ courage** was essential.\n\nThey kept votes for women **alive** and impossible to ignore!', col: HST.violet },
    { w: 710 }
  );

  /* 5. Change and Continuity ('cont') */
  const ccComp = hstCompare(d.fg,
    { title: 'MAJOR CHANGE', body: '**1918 & 1928** transformed **representation** (having a voice through elected MPs).\n\n~97% of adults could vote by 1928!', col: HST.emerald },
    { title: 'CONTINUITY', body: 'Inequality continued after 1928!\n\nFew women became MPs for decades.\n\nBritain’s **Equal Pay Act** waited until **1970**!', col: HST.rose },
    { w: 710 }
  );

  /* 6. Global Suffrage Timeline ('global') */
  const glTL = hstTimeline(d.fg, 'GLOBAL VIEW: WOMEN’S NATIONAL VOTE', [
    ['1893', '**New Zealand** — 1st country (25 yrs early!)'],
    ['1918', '**Britain** — partial (women 30+ property)'],
    ['1920', '**USA** — women win national vote'],
    ['1928', '**Britain** — Equal Franchise Act (all 21+)'],
  ], { w: 710, stroke: HST.gold });

  /* 7. Singapore Spotlight ('singapore') */
  const sgCard = hstCard(d.fg, '**WOMEN’S RIGHTS IN SINGAPORE**\n• **1948**: women voted **alongside men** in Singapore’s very first **Legislative Council** election!\n• **1961 Women’s Charter**: protected women’s rights in marriage & family — making **monogamy** the law for non-Muslim marriages.', { w: 690, size: 25, tab: 'SINGAPORE SPOTLIGHT', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('link') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('interp') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('cont') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('global') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('singapore') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(lnkG, at('link') + 0.06, end('link') + 0.2, 775, 385);
  d.pop(histComp, at('interp') + 0.06, end('interp') + 0.2, 785, 375);
  d.pop(ccComp, at('cont') + 0.06, end('cont') + 0.2, 775, 375);
  d.pop(glTL, at('global') + 0.06, end('global') + 0.2, 775, 385);
  d.pop(sgCard, at('singapore') + 0.06, end('singapore') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    // Weigh-scale stays up across weigh + trap
    const sVis = win(t, at('weigh') - 0.05, end('trap') + 0.22, 0.22);
    op(scG, sVis);
    if (sVis > 0) {
      tr(scG, 775, 385, 0.97);
      // Gentle rocking beam settling into balance; tilts right briefly when testing WWI during 'trap'
      const wP = clamp((t - at('weigh')) / Math.max(1, end('weigh') - at('weigh')));
      const trapTilt = t >= at('trap') ? -5 * win(t, at('trap'), end('trap'), 0.4) : 0;
      const deg = Math.sin(t * 2.2) * (1 - wP * 0.7) * 6 + trapTilt;
      beam.setAttribute('transform', `rotate(${deg.toFixed(2)})`);
      panL.setAttribute('transform', `rotate(${(-deg).toFixed(2)})`);
      panR.setAttribute('transform', `rotate(${(-deg).toFixed(2)})`);
      op(panL, P(t, mid('weigh', 0.16), 0.28, pop));
      op(panC, P(t, mid('weigh', 0.34), 0.28, pop));
      op(panR, P(t, mid('weigh', 0.52), 0.28, pop));
      op(trapBar, P(t, at('trap') + 0.12, 0.35, pop));
    }
    op(lBox1, P(t, mid('link', 0.10), 0.28, pop));
    op(lBox2, P(t, mid('link', 0.36), 0.28, pop));
    la1.set(P(t, mid('link', 0.50), 0.35, easeOut));
    la2.set(P(t, mid('link', 0.50), 0.35, easeOut));
    op(lOut, P(t, mid('link', 0.62), 0.32, pop));
    glTL.step(1 + 3.8 * P(t, at('global') + 0.06, Math.max(0.5, (end('global') - at('global')) * 0.65), linear));
  };
});
