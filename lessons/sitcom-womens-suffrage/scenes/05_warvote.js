/* Scene 5: War work & the vote, 1914-1928.
   Showpiece: Aug 1914 response, hstQuote verbatim Millicent Fawcett (Aug 1914), 6-tile War Work grid,
   Soldiers' vote + Dec 1916 Lloyd George + Jan 1917 Speaker's Conference,
   Custom SVG 1897-1928 Suffrage Milestone Ladder (climbing to Feb 1918 then 1928!),
   1918 vs 1928 Electorate Scale Bars (40% minority vs >50% equal), and Markievicz / Astor MPs. */
scene('warvote', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('scroll'); d.who('ms_patel'); d.who('arjun');

  /* 1. Aug 1914 War Response ('war1914') */
  const warComp = hstCompare(d.fg,
    { title: 'WSPU (SUFFRAGETTES)', body: '**Halted militancy** at once.\n\nGovernment **freed prisoners**.\n\nEmmeline & Christabel strongly backed the war effort.', col: HST.violet },
    { title: 'NUWSS (SUFFRAGISTS)', body: 'Supported the nation & organised **relief work**.\n\nKept the **suffrage campaign** alive throughout the war!', col: HST.emerald },
    { w: 710 }
  );

  /* 2. Millicent Fawcett Aug 1914 Verbatim Quote ('fawcett') */
  const fawQ = hstQuote(d.fg, {
    text: 'Let us show ourselves **worthy of citizenship**, whether our claim to it be recognised or not.',
    who: 'Millicent Fawcett, NUWSS',
    when: 'August 1914',
    w: 710, size: 27,
  });

  /* 3. Women's War Work 6-Tile Grid ('warwork') */
  const wwG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, wwG);
  T(wwG, 0, -182, 'WOMEN’S WAR WORK (1914–1918)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wwTiles = [
    ['MUNITIONS', 'Nearly 1 million women by 1918', HST.amber],
    ['BUSES & TRAMS', 'Kept Britain’s transport moving', HST.sky],
    ['LAND ARMY', 'Farming & food production', HST.emerald],
    ['NURSING', 'Front-line & home hospitals', HST.rose],
    ['OFFICES', 'Clerks, banks & civil service', HST.violet],
    ['POLICE PATROLS', 'Order & public safety', HST.teal],
  ].map(([hd, bd, col], i) => {
    const colI = i % 3, rowI = Math.floor(i / 3);
    const g = G(wwG); tr(g, -220 + colI * 220, -48 + rowI * 144);
    E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -16, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    hstWrap(bd, 17, 172, FB, 600).forEach((l, k) => T(g, 0, 14 + k * 23, l, { size: 17, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });
  T(wwG, 0, 198, 'Shattered the claim that women were weak or belonged only at home!', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* 4. Soldiers' Vote & Political Rewrite ('rewrite') */
  const rwTL = hstTimeline(d.fg, 'WHY PARLIAMENT HAD TO REWRITE THE LAW', [
    ['Problem', 'Soldiers lost votes (old **residency** rule)'],
    ['Dec 1916', '**Lloyd George** replaces Asquith as PM'],
    ['Jan 1917', '**Speaker’s Conference** backs women’s votes'],
  ], { w: 710, stroke: HST.sky });

  /* 5. Showpiece: Custom SVG 1897-1928 Suffrage Milestone Ladder ('act1918' + 'act1928') */
  const ladG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -200, 'SUFFRAGE MILESTONE LADDER (1897–1928)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical brass ladder rails on left
  E('line', { x1: -298, y1: -158, x2: -298, y2: 204, stroke: '#D97706', 'stroke-width': 8, 'stroke-linecap': 'round' }, ladG);
  E('line', { x1: -182, y1: -158, x2: -182, y2: 204, stroke: '#D97706', 'stroke-width': 8, 'stroke-linecap': 'round' }, ladG);
  const rungs = [
    ['1928', 'Equal Franchise Act: **all 21+** (~29m, 97%)', HST.emerald, '#0F2E22'],
    ['Feb 1918', '**Men 21+** · **women 30+ property** (~8.4m)', HST.gold, '#3B2808'],
    ['1914', 'WWI begins · WSPU halts militancy · War work', HST.amber, '#2A1D12'],
    ['1913', 'Cat & Mouse Act · Emily Wilding Davison', HST.rose, '#3B1124'],
    ['1903', 'WSPU — Emmeline Pankhurst (“Deeds not words”)', HST.violet, '#261742'],
    ['1897', 'NUWSS — Millicent Fawcett (peaceful campaign)', HST.sky, '#102438'],
  ].map(([yr, desc, col, bg], i) => {
    const yy = -132 + i * 64;
    const g = G(ladG); tr(g, 0, yy);
    // brass rung bar
    E('line', { x1: -298, y1: 0, x2: -182, y2: 0, stroke: col, 'stroke-width': 7 }, g);
    E('rect', { x: -292, y: -21, width: 104, height: 42, rx: 10, fill: bg, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -240, 7, yr, { size: 18, weight: 800, anchor: 'middle', fill: col });
    // description plate
    E('rect', { x: -168, y: -24, width: 500, height: 48, rx: 12, fill: bg, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -152, 7, desc, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return g;
  });
  // Glowing highlight frame for 1918 (index 1) or 1928 (index 0)
  const hi1918 = E('rect', { x: -308, y: -68 - 28, width: 644, height: 56, rx: 14, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, ladG);
  const hi1928 = E('rect', { x: -308, y: -132 - 28, width: 644, height: 56, rx: 14, fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, ladG);
  const pankNote = T(ladG, 0, 224, 'Emmeline Pankhurst died June 1928 — weeks before equal votes passed!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 6. 1918 Electorate Compromise Bars ('compromise') */
  const elG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, elG);
  T(elG, 0, -148, '1918: HUGE CHANGE — NOT EQUALITY!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(elG, -310, -98, '1918 Electorate (~21 million voters · ~74% of adults):', { size: 20, weight: 700, fill: '#E2E8F0', font: FB });
  // Women 40% (~8.4m) + Men 60% (~13m) scaled bar (total width 620)
  const wBar18 = E('rect', { x: -310, y: -78, width: 0, height: 60, rx: 8, fill: HST.rose, stroke: '#FFFFFF', 'stroke-width': 2.5 }, elG);
  const mBar18 = E('rect', { x: -62, y: -78, width: 0, height: 60, rx: 8, fill: HST.sky, stroke: '#FFFFFF', 'stroke-width': 2.5 }, elG);
  T(elG, -186, -40, 'Women ~8.4m (40%)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(elG, 124, -40, 'Men ~13m (60%)', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Comparison details
  E('rect', { x: -310, y: 12, width: 620, height: 146, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: HST.amber, 'stroke-width': 3 }, elG);
  T(elG, 0, 50, 'Why age 30+ and property for women?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(elG, 0, 90, '• Kept women a **minority (~40%)** after heavy male war deaths', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(elG, 0, 126, '• Women had to be **9 years older** than men (30 vs 21)!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const neStamp = hstStamp(d.fg, 'NOT EQUAL YET!', '#EF4444');

  /* 7. First Women MPs: Nov 1918, Markievicz & Astor ('mps') */
  const mpComp = hstCompare(d.fg,
    { title: 'CONSTANCE MARKIEVICZ', body: 'Elected **December 1918** (Sinn Féin).\n\n**First woman elected** as an MP — refused to take her seat in Westminster!', col: HST.amber },
    { title: 'NANCY ASTOR', body: 'Elected **1919**.\n\n**First woman to TAKE her seat** in the House of Commons!\n\n(Nov 1918 Act let women 21+ stand.)', col: HST.emerald },
    { w: 710 }
  );

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('fawcett') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('warwork') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rewrite') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('act1918') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('compromise') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('mps') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('act1928') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(warComp, at('war1914') + 0.06, end('war1914') + 0.2, 775, 375);
  d.pop(fawQ, at('fawcett') + 0.06, end('fawcett') + 0.2, 785, 370);
  d.pop(wwG, at('warwork') + 0.06, end('warwork') + 0.2, 775, 385);
  d.pop(rwTL, at('rewrite') + 0.06, end('rewrite') + 0.2, 775, 380);
  d.pop(elG, at('compromise') + 0.06, end('compromise') + 0.2, 775, 330);
  d.pop(mpComp, at('mps') + 0.06, end('mps') + 0.2, 775, 375);

  return t => {
    d.upd(t);
    wwTiles.forEach((g, i) => op(g, P(t, mid('warwork', 0.08 + i * 0.11), 0.25, pop)));
    rwTL.step(1 + 2.8 * P(t, at('rewrite') + 0.06, Math.max(0.5, (end('rewrite') - at('rewrite')) * 0.65), linear));
    // Milestone Ladder appears for act1918 (climbing to 1918 rung) AND returns for act1928 (climbing to 1928 top rung!)
    const in18 = win(t, at('act1918') - 0.05, end('act1918') + 0.22, 0.22);
    const in28 = win(t, at('act1928') - 0.05, end('act1928') + 0.30, 0.22);
    const ladVis = Math.max(in18, in28);
    op(ladG, ladVis);
    if (ladVis > 0) {
      tr(ladG, 775, 385, 0.97);
      if (t < at('act1928') - 0.1) {
        // Reveal rungs bottom-up (indices 5..1) during act1918; keep top 1928 dimmed
        [5, 4, 3, 2, 1].forEach((idx, step) => op(rungs[idx], P(t, mid('act1918', 0.04 + step * 0.11), 0.25, pop)));
        op(rungs[0], 0.22);
        op(hi1918, P(t, mid('act1918', 0.45), 0.3, linear));
        op(hi1928, 0);
        op(pankNote, 0);
      } else {
        // All rungs bright, top 1928 rung lights up!
        rungs.forEach((r, idx) => op(r, idx === 0 ? P(t, at('act1928') + 0.05, 0.35, pop) : 0.85));
        op(hi1918, 0);
        op(hi1928, P(t, mid('act1928', 0.18), 0.3, linear));
        op(pankNote, P(t, mid('act1928', 0.58), 0.3, linear));
      }
    }
    // 1918 Electorate scale bars animation
    const bp = P(t, mid('compromise', 0.14), 0.6, easeOut);
    attr(wBar18, 'width', 248 * bp);
    attr(mBar18, 'width', 372 * bp);
    const nes = t >= mid('compromise', 0.56) && t <= end('compromise') + 0.2;
    op(neStamp, nes ? 1 : 0);
    if (nes) { tr(neStamp, 775, 575, 0.9); neStamp.set(P(t, mid('compromise', 0.56), 0.38, linear)); }
  };
});
