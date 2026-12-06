/* Scene 2: The Vietnam War spills over (1969–75).
   Showpiece: Custom SVG 1969–73 Ho Chi Minh Trail & US Bombing Map +
   Factor Convergence Diagram ("Some Wars Bring Lasting Ordeals") feeding into April 1975. */
scene('war', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('arjun');

  /* 1. Ideology vs Motivation ('motiv') */
  const motComp = hstCompare(d.fg,
    { title: 'IDEOLOGY', body: 'What the **Khmer Rouge leaders** believed — extreme communist revolution.', col: HST.rose },
    { title: 'MOTIVATION', body: 'Why **ordinary villagers** joined: grief, anger at bombing, loyalty to Sihanouk, or fear.', col: HST.sky },
    { w: 710 });

  /* 2. Showpiece Map: Ho Chi Minh Trail + US Secret Bombing 1969-73 ('trail' + 'bomb') */
  const wMap = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(20,22,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, wMap);
  T(wMap, 0, -196, 'VIETNAM WAR SPILLOVER & BOMBING (1969–73)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mp = G(wMap); tr(mp, -310, -172);
  E('rect', { x: 0, y: 0, width: 620, height: 318, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2 }, mp);
  E('polygon', { points: '0,0 225,0 245,62 255,102 180,122 165,166 180,212 150,242 0,242', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 1.5 }, mp);
  E('polygon', { points: '225,0 445,0 432,62 415,108 365,102 255,102 245,62', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 1.5 }, mp);
  E('polygon', { points: '445,0 620,0 620,275 458,318 375,288 426,230 452,178 415,108 432,62', fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 1.5 }, mp);
  E('polygon', { points: '180,122 255,102 365,102 415,108 452,178 426,230 375,288 308,274 240,248 180,212 165,166', fill: '#312E81', stroke: '#FFE45C', 'stroke-width': 3 }, mp);
  // Bombed eastern zone
  const bombZone = G(mp);
  E('polygon', { points: '362,104 415,108 452,178 426,230 372,248 386,184 392,138', fill: 'rgba(239,68,68,0.52)', stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bombZone);
  T(bombZone, 412, 166, 'US', { size: 14, weight: 800, anchor: 'middle', fill: '#FEE2E2' });
  T(bombZone, 412, 184, 'BOMBING', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FEE2E2' });
  T(bombZone, 412, 202, '1969–73', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ho Chi Minh trail animated dashed line
  const trailPath = E('path', { d: 'M515,8 L468,48 L442,92 L430,136 L422,176 L412,218 L434,268', fill: 'none', stroke: '#F87171', 'stroke-width': 5, 'stroke-dasharray': '12 7', 'stroke-linecap': 'round' }, mp);
  // Phnom Penh refugee swell
  const refBadge = G(mp);
  E('circle', { cx: 334, cy: 214, r: 16, fill: 'rgba(250,204,21,0.3)', stroke: '#FFE45C', 'stroke-width': 2.5 }, refBadge);
  const refArr = arrow(refBadge, 392, 196, 352, 210, { color: '#FFE45C', width: 3.5, head: 11 });
  E('circle', { cx: 334, cy: 214, r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, mp);
  T(mp, 316, 220, 'Phnom Penh', { size: 18, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(refBadge, 316, 242, '(swells to ~2M)', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  T(mp, 88, 108, 'THAILAND', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(mp, 340, 52, 'LAOS', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(mp, 286, 150, 'CAMBODIA', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mp, 540, 152, 'SOUTH', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(mp, 540, 173, 'VIETNAM', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Legend / caption box beneath map (swaps between trail and bomb)
  const trCap = T(wMap, 0, 184, '**Ho Chi Minh trail:** North Vietnam’s supply route through Laos & eastern Cambodia', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  const bmCap = G(wMap);
  T(bmCap, 0, 180, '**Mar 1969 – Aug 1973:** Secret US bombing ordered by President Nixon', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bmCap, 0, 210, 'Est. tens of thousands to **>100,000 deaths** · Hundreds of thousands displaced', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });

  /* 3. 18 March 1970 Coup ('coup') */
  const coupCard = hstCard(d.fg, '**18 MARCH 1970: LON NOL’S COUP**\nA **coup** = a sudden, illegal seizure of power.\nWhile Sihanouk was abroad, the National Assembly removed him. General **Lon Nol** set up the US-backed **Khmer Republic**.', { w: 670, size: 28, tab: '1970 TURNING POINT', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4. Sihanouk changes sides ('sihanouk') */
  const sihG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, sihG);
  T(sihG, 0, -166, 'SIHANOUK CHANGES SIDES (FROM BEIJING)', { size: 26, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const b1 = G(sihG); tr(b1, -205, -24);
  E('rect', { x: -115, y: -64, width: 230, height: 128, rx: 14, fill: '#1E3A5F', stroke: HST.sky, 'stroke-width': 3 }, b1);
  T(b1, 0, -24, 'SIHANOUK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b1, 0, 8, 'Exiled in Beijing', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(b1, 0, 36, 'Revered by peasants', { size: 18, weight: 600, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const aSih = arrow(sihG, -80, -24, 52, -24, { color: '#FFE45C', width: 5, head: 15 });
  const b2 = G(sihG); tr(b2, 185, -24);
  E('rect', { x: -125, y: -64, width: 250, height: 128, rx: 14, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3 }, b2);
  T(b2, 0, -24, 'KHMER ROUGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(b2, 0, 8, 'Thousands of recruits!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(b2, 0, 36, 'Kept real power themselves', { size: 18, weight: 600, anchor: 'middle', fill: '#FECACA', font: FB });
  E('rect', { x: -305, y: 78, width: 610, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: HST.gold, 'stroke-width': 2.5 }, sihG);
  T(sihG, 0, 116, 'Many villagers joined out of **loyalty to Sihanouk**,', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sihG, 0, 150, 'not because they agreed with Khmer Rouge ideology.', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 5. Outside support myth check ('allies') */
  const allCard = hstCard(d.fg, '**OUTSIDE SUPPORT (EARLY 1970s)**\n• **North Vietnam:** trained fighters & did early fighting against Lon Nol\n• **China:** supplied weapons & hosted Sihanouk\nThey only became bitter enemies with Vietnam **after 1975**!', { w: 675, size: 27, tab: 'MYTH CHECK', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });
  const allStamp = hstStamp(d.fg, 'EARLY ALLIES!', '#22C55E');

  /* 6. Weak Lon Nol regime ('lonnol') */
  const lonCard = hstCard(d.fg, '**LON NOL’S FAILING KHMER REPUBLIC**\n• Corrupt officers claimed pay for **“phantom soldiers”**\n• Prices soared · Heavily dependent on US aid\n• Lon Nol weakened by a **stroke in 1971**', { w: 670, size: 28, tab: 'WEAK GOVERNMENT', tabCol: '#991B1B', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 7. Showpiece: Factor Convergence + Mnemonic ('link') */
  const facG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, facG);
  T(facG, 0, -188, 'SOME WARS BRING LASTING ORDEALS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fRows = [
    ['S', 'Sihanouk’s backing', 'Peasant loyalty brought thousands of recruits', HST.sky],
    ['W', 'War spillover', 'Vietnam War & Ho Chi Minh trail crossed border', HST.amber],
    ['B', 'Bombing (1969–73)', 'Secret US bombing caused grief, anger, refugees', HST.crimson],
    ['L', 'Lon Nol’s weakness', 'Corrupt regime (“phantom soldiers”), 1971 stroke', HST.rose],
    ['O', 'Outside support', 'North Vietnam & China trained and armed rebels', HST.emerald],
  ].map(([ltr, hd, bd, col], i) => {
    const r = G(facG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -322, y: -29, width: 644, height: 58, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -290, cy: 0, r: 20, fill: col }, r);
    T(r, -290, 8, ltr, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -256, -4, hd, { size: 21, weight: 800, fill: col });
    T(r, -256, 20, bd, { size: 17.5, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('trail') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('bomb') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('coup') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.05, mood: 'neutral' } } })
    .shot(at('sihanouk') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('allies') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('lonnol') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('link') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(motComp, at('motiv') + 0.06, end('motiv') + 0.2, 775, 385);
  d.pop(coupCard, at('coup') + 0.06, end('coup') + 0.2, 785, 365);
  d.pop(sihG, at('sihanouk') + 0.06, end('sihanouk') + 0.2, 775, 385);
  d.pop(allCard, at('allies') + 0.06, end('allies') + 0.2, 775, 340);
  d.pop(lonCard, at('lonnol') + 0.06, end('lonnol') + 0.2, 775, 365);
  d.pop(facG, at('link') + 0.06, end('link') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Map stays visible across trail + bomb
    const mVis = win(t, at('trail') - 0.05, end('bomb') + 0.22, 0.22);
    op(wMap, mVis);
    if (mVis > 0) {
      tr(wMap, 775, 385, 0.98);
      if (!S.reduce) attr(trailPath, 'stroke-dashoffset', -((t * 36) % 38));
      const inBomb = t >= at('bomb') - 0.05;
      op(trCap, inBomb ? 0 : 1);
      op(bmCap, inBomb ? P(t, at('bomb'), 0.3, linear) : 0);
      op(bombZone, inBomb ? P(t, at('bomb') + 0.08, 0.4, easeOut) : 0);
      op(refBadge, inBomb ? P(t, mid('bomb', 0.48), 0.35, pop) : 0);
      refArr.set(inBomb ? P(t, mid('bomb', 0.45), 0.4, easeOut) : 0);
    }
    aSih.set(P(t, mid('sihanouk', 0.22), 0.45, easeOut));
    const stOn = t >= mid('allies', 0.35) && t <= end('allies') + 0.2;
    op(allStamp, stOn ? 1 : 0);
    if (stOn) { tr(allStamp, 775, 575, 0.9); allStamp.set(P(t, mid('allies', 0.35), 0.36, linear)); }
    fRows.forEach((r, i) => op(r, P(t, mid('link', 0.06 + i * 0.12), 0.24, pop)));
  };
});
