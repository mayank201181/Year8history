/* Scene 4: Leadership and individuals (structure vs agency).
   Showpiece: Animated Structure vs Individual Balance Scales + 3-Leader Profile Strip
   (Hitler's speeches, Mao's peasant revolution & Long March, Pol Pot's hidden Angkar).
   Plus Historian A vs B counterfactual, Max Weber's charismatic authority, Angkar != Angkor
   spelling trap, and Karl Marx's verbatim 1852 quotation. */
scene('leaders', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick');

  /* 1. Historian A vs B + Counterfactual ('debate') */
  const debComp = hstCompare(d.fg,
    { title: 'HISTORIAN A (INDIVIDUAL)', body: '“Without **Hitler** there would have been no Nazi dictatorship — his speeches and will made it happen.”', col: HST.violet },
    { title: 'HISTORIAN B (CIRCUMSTANCES)', body: '“Without the **Depression**, Hitler would have stayed on the fringe — circumstances made him.”', col: HST.amber },
    { w: 710 }
  );
  const cfChip = chip(d.fg, 'Counterfactual (‘what if’ test): BOTH necessary, NEITHER sufficient!', { size: 22, fill: '#1E3A8A', stroke: HST.sky, sw: 3, color: '#FFE45C' });

  /* 2. Max Weber Charismatic Authority ('weber') */
  const webCard = hstCard(d.fg, '**MAX WEBER: CHARISMATIC AUTHORITY**\nPower that comes from followers’ belief that a leader has **extraordinary, almost heroic qualities**.\n\n**Test:** Did ALL THREE dictators rely on public charisma?', { w: 680, size: 26, tab: 'KEY TERM', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 3. Three-Leader Profile Strip ('hitler' + 'mao' + 'polpot') */
  const profG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, profG);
  T(profG, 0, -186, 'COMPARING THE THREE LEADERS’ STYLES', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pCols = [
    ['HITLER', 'Public Charisma', ['Dramatic speeches & rallies', 'Goebbels’ propaganda', '1932 ‘Hitler over Germany’', 'Yet peak 37.3% → deal!'], HST.sky, '#0C2D48'],
    ['MAO', 'Strategy & Legend', ['Peasant-based revolution', 'Guerrilla war & land reform', 'Zunyi (Jan 1935) · Long March', '~10,000 km (~1 in 10 lived)'], HST.amber, '#451A03'],
    ['POL POT', 'NO Public Charisma!', ['Hidden from ordinary people', 'Ruled via faceless Angkar', 'Party revealed only in 1977', 'Borrowed Sihanouk’s fame!'], HST.rose, '#4C0519'],
  ].map(([nm, sub, pts, col, fill], i) => {
    const g = G(profG); tr(g, -222 + i * 222, 16);
    E('rect', { x: -103, y: -162, width: 206, height: 324, rx: 16, fill, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -124, nm, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -94, sub, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: -82, y1: -76, x2: 82, y2: -76, stroke: col, 'stroke-width': 2, opacity: 0.6 }, g);
    pts.forEach((pt, k) => {
      const ls = hstWrap(pt, 16, 184, FB, 700);
      ls.forEach((l, j) => T(g, 0, -50 + k * 46 + j * 19, l, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    });
    return g;
  });
  const noCharStamp = hstStamp(d.fg, 'CHARISMA NOT ESSENTIAL!', '#F43F5E');

  /* 4. Angkar vs Angkor Spelling Trap ('angkar') */
  const angComp = hstCompare(d.fg,
    { title: 'ANGKAR (with an A)', body: '“**The Organisation**” — the faceless name under which the **Khmer Rouge** leadership gave orders.\n\nAlways spell with **-ar**!', col: HST.emerald },
    { title: 'ANGKOR (with an O)', body: 'The ancient temple city (**Angkor Wat**) of the medieval **Khmer kings**.\n\nDo **NOT** confuse the two in exams!', col: HST.rose },
    { w: 710 }
  );

  /* 5. Showpiece: Animated Structure vs Individual Balance Scales ('scale') */
  const balG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -186, 'STRUCTURE VS INDIVIDUAL (AGENCY)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Fulcrum triangle & base
  E('polygon', { points: '0,62 -36,138 36,138', fill: HST.emerald, stroke: '#FFFFFF', 'stroke-width': 3 }, balG);
  E('rect', { x: -94, y: 138, width: 188, height: 14, rx: 6, fill: '#94A3B8' }, balG);

  const beam = G(balG); tr(beam, 0, 58);
  E('line', { x1: -210, y1: 0, x2: 210, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 10, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 3 }, beam);

  // Left pan: CIRCUMSTANCES (STRUCTURE)
  const panL = G(balG);
  E('rect', { x: -130, y: -162, width: 260, height: 158, rx: 14, fill: '#451A03', stroke: HST.amber, 'stroke-width': 3.5 }, panL);
  E('line', { x1: 0, y1: -4, x2: 0, y2: 18, stroke: HST.amber, 'stroke-width': 4 }, panL);
  T(panL, 0, -128, 'CIRCUMSTANCES', { size: 21, weight: 800, anchor: 'middle', fill: HST.amber });
  T(panL, 0, -104, '(Structural forces)', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  ['War & defeat', 'Economic collapse', 'Weak governments'].forEach((s, k) =>
    T(panL, 0, -72 + k * 28, s, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB })
  );

  // Right pan: INDIVIDUALS (AGENCY)
  const panR = G(balG);
  E('rect', { x: -130, y: -162, width: 260, height: 158, rx: 14, fill: '#2E1065', stroke: HST.violet, 'stroke-width': 3.5 }, panR);
  E('line', { x1: 0, y1: -4, x2: 0, y2: 18, stroke: HST.violet, 'stroke-width': 4 }, panR);
  T(panR, 0, -128, 'INDIVIDUALS', { size: 21, weight: 800, anchor: 'middle', fill: HST.violet });
  T(panR, 0, -104, '(Carlyle’s 1840s ‘great man’)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  ['Hitler · Mao · Pol Pot', 'Disciplined organisation', 'Ruthlessness & ideology'].forEach((s, k) =>
    T(panR, 0, -72 + k * 28, s, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB })
  );
  T(balG, 0, 196, 'All 3 shared ruthless organisation — deciding each regime’s ideology!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 6. Karl Marx Verbatim Quote ('marx') */
  const marxQ = hstQuote(d.fg, {
    text: '“Men make their own history, but they do not make it as they please.”',
    who: 'Karl Marx',
    when: '1852',
    w: 690, size: 29,
  });
  const marxChip = chip(d.fg, 'Historians combine both: leaders exploited circumstances they did not create.', { size: 20, fill: '#14532D', stroke: HST.emerald, sw: 3, color: '#FFFFFF' });

  d.shot(0, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('weber') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hitler') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('mao') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('polpot') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('angkar') - 0.05, { conf: 'tick', cast: { tick: { x: 260, y: 445, s: 1.08, mood: 'shock' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('marx') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(debComp, at('debate') + 0.06, end('debate') + 0.2, 775, 340);
  d.pop(cfChip, mid('debate', 0.45), end('debate') + 0.2, 775, 565);
  d.pop(webCard, at('weber') + 0.06, end('weber') + 0.2, 775, 365);
  d.pop(angComp, at('angkar') + 0.06, end('angkar') + 0.2, 785, 365);
  d.pop(balG, at('scale') + 0.06, end('scale') + 0.2, 775, 385);
  d.pop(marxQ, at('marx') + 0.06, end('marx') + 0.25, 775, 325);
  d.pop(marxChip, mid('marx', 0.45), end('marx') + 0.25, 775, 530);

  return t => {
    d.upd(t);
    // 3-Leader strip across hitler + mao + polpot
    const pVis = win(t, at('hitler') - 0.05, end('polpot') + 0.22, 0.22);
    op(profG, pVis);
    if (pVis > 0) {
      tr(profG, 775, 385, 0.97);
      op(pCols[0], P(t, at('hitler') + 0.06, 0.3, pop));
      op(pCols[1], P(t, at('mao') + 0.06, 0.3, pop));
      op(pCols[2], P(t, at('polpot') + 0.06, 0.3, pop));
    }
    const nc = t >= mid('polpot', 0.65) && t <= end('polpot') + 0.2;
    op(noCharStamp, nc ? 1 : 0);
    if (nc) { tr(noCharStamp, 775, 610, 0.78); noCharStamp.set(P(t, mid('polpot', 0.65), 0.36, linear)); }

    // Gently rock the Structure vs Individual balance scales
    const tilt = S.reduce ? 0 : Math.sin((t - at('scale')) * 1.9) * 5.5;
    tr(beam, 0, 58, 1, tilt);
    const dy = Math.sin(tilt * Math.PI / 180) * 185;
    tr(panL, -185, 40 - dy);
    tr(panR, 185, 40 + dy);
  };
});
