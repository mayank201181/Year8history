/* Scene 2: Crisis: war, defeat and economic collapse.
   Showpiece 1: Animated Nazi Vote Share Bar Chart (2.6% -> 18.3% -> 37.3%, Wall Street Crash bolt, 50% line).
   Showpiece 2: 3-Country Parallel Crisis Timeline (1910-1980: Germany, China, Cambodia).
   Plus 4 ways crisis helps dictators, Necessary vs Sufficient test (Britain, USA, Singapore). */
scene('crisis', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('arjun'); d.who('tick'); d.who('ms_patel'); d.who('scroll');

  /* 1. Showpiece 1: Animated Nazi Vote Share Bar Chart ('jump' + 'crash') */
  const chartG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, chartG);
  T(chartG, 0, -186, 'NAZI PARTY VOTE SHARE IN GERMAN ELECTIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chart baseline y = 88, height = 220px for 55% (4px per %)
  const baseY = 88, pxPct = 4.0;
  E('line', { x1: -285, y1: baseY, x2: 295, y2: baseY, stroke: '#94A3B8', 'stroke-width': 3 }, chartG);
  // 50% dashed majority line
  const majY = baseY - 50 * pxPct;
  E('line', { x1: -285, y1: majY, x2: 295, y2: majY, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, chartG);
  T(chartG, 290, majY - 8, '50% MAJORITY (NEVER REACHED)', { size: 17, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });

  const bars = [
    { x: -195, pct: 2.6, lbl: 'May 1928', col: HST.sky },
    { x: 0, pct: 18.3, lbl: 'Sept 1930', col: HST.amber },
    { x: 195, pct: 37.3, lbl: 'July 1932', col: HST.crimson },
  ].map(b => {
    const r = E('rect', { x: b.x - 54, y: baseY, width: 108, height: 0, rx: 8, fill: b.col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, chartG);
    const val = T(chartG, b.x, baseY - 12, b.pct + '%', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(chartG, b.x, baseY + 30, b.lbl, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { ...b, r, val };
  });

  // Wall Street Crash lightning marker (appears on 'crash')
  const crashMark = G(chartG);
  E('line', { x1: -98, y1: -50, x2: -98, y2: baseY, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, crashMark);
  E('rect', { x: -242, y: -96, width: 288, height: 46, rx: 10, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 3 }, crashMark);
  T(crashMark, -98, -66, '⚡ Oct 1929: Wall St Crash!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const crashNote = G(chartG); tr(crashNote, 0, 174);
  E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 12, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, crashNote);
  T(crashNote, 0, -6, 'US loans recalled → **about 6 million** unemployed by 1932', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(crashNote, 0, 22, 'Coalition fails (Mar 1930) → Brüning rules by **Article 48**', { size: 19, weight: 600, anchor: 'middle', fill: '#E2E8F0', boldFill: '#38BDF8', font: FB });

  /* 2. Four Ways Crisis Helps Dictators ('four') */
  const fourG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.amber, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -184, '4 WAYS CRISIS HELPS DICTATORS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fCards = [
    [-170, -66, '1. DESPERATION', 'Hungry, jobless, afraid people listen to extreme promises.', HST.sky],
    [170, -66, '2. BLAME', 'The existing government looks helpless and loses respect.', HST.amber],
    [-170, 108, '3. NORMALISED VIOLENCE', 'War leaves weapons, armed men & force as a habit.', HST.crimson],
    [170, 108, '4. SCAPEGOATS', 'Someone to blame: ‘November Criminals’ or ‘class enemies’.', HST.violet],
  ].map(([cx, cy, hd, bd, col]) => {
    const g = G(fourG); tr(g, cx, cy);
    E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -34, hd, { size: 21, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 19, 286, FB, 600);
    ls.forEach((l, k) => T(g, 0, 0 + k * 27, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 3. Showpiece 2: 3-Country Parallel Crisis Timelines ('germany' + 'china' + 'cambodia') */
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -186, 'PARALLEL TIMELINES: CRISIS CAME FIRST IN ALL 3', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Map year 1910..1980 onto x = -300..300 (600px / 70yrs = 8.57px/yr)
  const yrX = y => -300 + (y - 1910) * (600 / 70);
  const mkRow = (cy, label, detail, c0, c1, d1) => {
    const g = G(tlG); tr(g, 0, cy);
    T(g, -304, -22, label, { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(g, -304, 4, detail, { size: 17, weight: 600, fill: '#CBD5E1', font: FB });
    E('rect', { x: yrX(c0), y: 14, width: Math.max(12, yrX(c1) - yrX(c0)), height: 24, rx: 5, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, g);
    E('rect', { x: yrX(c1), y: 14, width: Math.max(12, yrX(d1) - yrX(c1)), height: 24, rx: 5, fill: '#EF4444', stroke: '#FEE2E2', 'stroke-width': 2 }, g);
    return g;
  };
  const rGer = mkRow(-118, '**Germany** → Hitler (1933)', '1918 defeat · 1919 Versailles · 1923 hyperinflation · 1929 Depression', 1918, 1933, 1945);
  const rChn = mkRow(-22, '**China** → Mao (1949)', '1911–12 Qing falls · 1937–45 Japan · civil wars · late-40s inflation', 1911, 1949, 1976);
  const rCam = mkRow(74, '**Cambodia** → Pol Pot (1975)', 'Vietnam War · 1969–73 US bombing · 1970–75 civil war', 1969, 1975, 1979);

  // Shared year axis
  E('line', { x1: -300, y1: 146, x2: 300, y2: 146, stroke: '#94A3B8', 'stroke-width': 3 }, tlG);
  for (let y = 1910; y <= 1980; y += 10) {
    const x = yrX(y);
    E('line', { x1: x, y1: 140, x2: x, y2: 152, stroke: '#94A3B8', 'stroke-width': 2.5 }, tlG);
    T(tlG, x, 174, String(y), { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  }
  // Legend
  E('rect', { x: -240, y: 192, width: 22, height: 14, rx: 3, fill: '#F59E0B' }, tlG);
  T(tlG, -210, 204, 'Crisis & instability', { size: 18, weight: 700, fill: '#FDE68A', font: FB });
  E('rect', { x: 40, y: 192, width: 22, height: 14, rx: 3, fill: '#EF4444' }, tlG);
  T(tlG, 70, 204, 'Dictatorship', { size: 18, weight: 700, fill: '#FCA5A5', font: FB });

  /* 4. Necessary vs Sufficient ('necsuff') */
  const necComp = hstCompare(d.fg,
    { title: 'NECESSARY CAUSE', body: 'Had to be there for events to happen.\n\n**Crisis came first** in Germany, China, AND Cambodia.', col: HST.amber },
    { title: 'NOT SUFFICIENT ALONE', body: 'Did NOT guarantee dictatorship:\n• **Britain & USA** stayed democratic in the Depression\n• **Singapore** moved towards elections after **1942–45**!', col: HST.emerald },
    { w: 710 }
  );
  const necChip = chip(d.fg, 'Crisis alone does NOT automatically produce a dictator!', { size: 23, fill: '#14532D', stroke: HST.emerald, sw: 3, color: '#FFE45C' });

  /* 5. Soil takeaway ('soil') */
  const soilCard = hstCard(d.fg, '**CRISIS IS THE SOIL — NOT THE WHOLE STORY!**\nCrisis creates the **demand** for radical promises.\n**Weak government** and **leadership** decide whether that demand becomes a dictatorship.', { w: 660, size: 27, tab: 'BIG TAKEAWAY', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('crash') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('four') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('germany') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('china') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('cambodia') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('necsuff') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('soil') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.06, mood: 'smug' } } });

  d.shake(at('crash') + 0.08, 7);
  d.pop(fourG, at('four') + 0.06, end('four') + 0.2, 775, 385);
  d.pop(necComp, at('necsuff') + 0.06, end('necsuff') + 0.2, 775, 340);
  d.pop(necChip, mid('necsuff', 0.50), end('necsuff') + 0.2, 775, 575);
  d.pop(soilCard, at('soil') + 0.06, end('soil') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    // Vote chart across jump + crash
    const cVis = win(t, at('jump') - 0.05, end('crash') + 0.22, 0.22);
    op(chartG, cVis);
    if (cVis > 0) {
      tr(chartG, 775, 385, 0.97);
      bars.forEach((b, i) => {
        const p = P(t, mid('jump', 0.10 + i * 0.25), 0.45, easeOut);
        const h = Math.max(4, b.pct * pxPct * p);
        attr(b.r, 'y', baseY - h);
        attr(b.r, 'height', h);
        attr(b.val, 'y', baseY - h - 12);
        op(b.val, p);
      });
      op(crashMark, P(t, at('crash') + 0.08, 0.28, pop));
      op(crashNote, P(t, mid('crash', 0.35), 0.28, pop));
    }
    fCards.forEach((g, i) => op(g, P(t, mid('four', 0.14 + i * 0.18), 0.26, pop)));
    // Parallel timelines across germany + china + cambodia
    const tVis = win(t, at('germany') - 0.05, end('cambodia') + 0.22, 0.22);
    op(tlG, tVis);
    if (tVis > 0) {
      tr(tlG, 775, 385, 0.97);
      op(rGer, P(t, at('germany') + 0.06, 0.3, pop));
      op(rChn, P(t, at('china') + 0.06, 0.3, pop));
      op(rCam, P(t, at('cambodia') + 0.06, 0.3, pop));
    }
  };
});
