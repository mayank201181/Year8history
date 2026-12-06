/* Scene 2: Parliament vs the Crown (1625–1689).
   Showpiece: Custom SVG Crown vs Parliament 1625–1689 scale timeline (11 yrs Personal Rule,
   Civil Wars 1642–51, 11 yrs Republic 1649–60, 1660 Restoration, 1688–89 Glorious Revolution & Bill of Rights),
   Charles I verbatim scaffold quote (30 Jan 1649), and Before vs After 1689 Turning Point comparison. */
scene('crown', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('quill'); d.who('tick'); d.who('ms_patel'); d.who('scroll'); d.who('arjun');

  /* 1. Divine Right of Kings ('divine') */
  const divCard = hstCard(d.fg,
    '**THE DIVINE RIGHT OF KINGS**\nBelief that monarchs are **chosen by God** and answer **only to God** — not Parliament!\n• **James I** & his son **Charles I** (king from **1625**)',
    { w: 660, size: 27, tab: 'ABSOLUTE CLAIM', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Crown vs Parliament 1625–1689 Scale Timeline ('rule' + 'war' + 'rep' + 'glor') */
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -198, 'CROWN vs PARLIAMENT, 1625–1689 (TO SCALE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const x0 = -305, x1 = 305, axisY = 4;
  const xYr = yr => x0 + ((yr - 1620) / 75) * (x1 - x0);

  // Era bars above axis
  const barRule = G(tlG);
  E('rect', { x: xYr(1629), y: -162, width: xYr(1640) - xYr(1629), height: 28, rx: 6, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2 }, barRule);
  T(barRule, xYr(1640) + 12, -142, 'Personal Rule: 11 yrs no Parliament (1629–40)', { size: 16.5, weight: 800, fill: '#FCA5A5', font: FB });

  const barWar = G(tlG);
  E('rect', { x: xYr(1642), y: -120, width: xYr(1651) - xYr(1642), height: 28, rx: 6, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 2 }, barWar);
  T(barWar, xYr(1651) + 12, -100, 'Civil Wars (1642–51): New Model Army wins', { size: 16.5, weight: 800, fill: '#FDE68A', font: FB });

  const barRep = G(tlG);
  E('rect', { x: xYr(1649), y: -78, width: xYr(1660) - xYr(1649), height: 28, rx: 6, fill: '#6366F1', stroke: '#C7D2FE', 'stroke-width': 2 }, barRep);
  T(barRep, xYr(1660) + 12, -58, 'Republic (1649–60): 11 yrs no king', { size: 16.5, weight: 800, fill: '#C7D2FE', font: FB });

  // Main axis
  E('line', { x1: x0, y1: axisY, x2: x1, y2: axisY, stroke: '#F8FAFC', 'stroke-width': 4 }, tlG);

  const mkPin = (yr, dy, dateLbl, descLbl, col) => {
    const xx = xYr(yr), g = G(tlG);
    E('line', { x1: xx, y1: axisY, x2: xx, y2: axisY + dy, stroke: col, 'stroke-width': 3 }, g);
    E('circle', { cx: xx, cy: axisY, r: 8, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, xx, axisY + dy + 22, dateLbl, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, xx, axisY + dy + 42, descLbl, { size: 16, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
    return g;
  };
  const pin25 = mkPin(1625, 22, '1625', 'Charles I', HST.gold);
  const pin42 = mkPin(1642, 74, '1642', '5 MPs / War', HST.amber);
  const pin49 = mkPin(1649, 22, '1649', 'Executed', HST.crimson);
  const pin60 = mkPin(1660, 74, '1660', 'Restored', HST.sky);
  const pin88 = mkPin(1688.5, 22, '1688–89', 'Bill of Rights', HST.emerald);

  // Bottom callout banner (switches per beat)
  const noteRule = G(tlG);
  E('rect', { x: -315, y: 152, width: 630, height: 68, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2.5 }, noteRule);
  T(noteRule, 0, 182, 'Ship Money raised without consent · War with Scotland → 1640 recall', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(noteRule, 0, 206, 'Parliament’s main lever against the king = TAXES!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const noteCrom = G(tlG);
  E('rect', { x: -315, y: 152, width: 630, height: 68, rx: 14, fill: 'rgba(99,102,241,0.22)', stroke: '#A5B4FC', 'stroke-width': 2.5 }, noteCrom);
  T(noteCrom, 0, 182, 'Oliver Cromwell = Lord Protector (1653–58)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(noteCrom, 0, 206, 'EXAM TRAP: Oliver (1650s) ≠ Thomas Cromwell (Henry VIII, 1530s)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const noteGlor = G(tlG);
  E('rect', { x: -315, y: 152, width: 630, height: 68, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: HST.emerald, 'stroke-width': 2.5 }, noteGlor);
  T(noteGlor, 0, 182, '1688 Glorious Revolution: James II flees → William & Mary invited', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(noteGlor, 0, 206, 'Little fighting in England — but war followed in Ireland & Scotland', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. Charles I Verbatim Quote ('exec') */
  const execQuote = hstQuote(d.fg, {
    text: 'A subject and a sovereign are clean different things.',
    who: 'King Charles I, speech on the scaffold (Whitehall)',
    when: '30 Jan 1649',
    w: 700, size: 30,
  });

  /* 4. Bill of Rights 1689 checklist ('bor') */
  const borCard = hstCard(d.fg,
    '**THE BILL OF RIGHTS (1689) — CONDITIONS FOR THE CROWN**\n• **No suspending laws** without Parliament\n• **No taxes** & **no peacetime army** without Parliament\n• **Free elections**, **free speech in Parliament**, frequent Parliaments\n• No excessive bail or **‘cruel and unusual punishments’**',
    { w: 690, size: 25, tab: '1689 BILL OF RIGHTS', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 5. Before vs After 1689 Turning Point ('turn') */
  const turnComp = hstCompare(d.fg,
    { title: 'BEFORE 1689', body: 'Kings claimed **Divine Right**\nCharles I raised **Ship Money** without Parliament\nJames II suspended laws', col: HST.crimson },
    { title: 'AFTER 1689', body: '**Constitutional monarchy**\nMonarch reigns **within laws** made by Parliament\n(Still NOT democracy: wealthy few voted!)', col: HST.emerald },
    { w: 700 }
  );
  const tpStamp = hstStamp(d.fg, 'TURNING POINT!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('rule') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('war') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('exec') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('rep') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('glor') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bor') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('turn') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } });

  d.pop(divCard, at('divine') + 0.06, end('divine') + 0.2, 775, 375);
  d.pop(execQuote, at('exec') + 0.06, end('exec') + 0.2, 775, 375);
  d.pop(borCard, at('bor') + 0.06, end('bor') + 0.2, 775, 375);
  d.pop(turnComp, at('turn') + 0.06, end('turn') + 0.25, 785, 325);

  return t => {
    d.upd(t);
    // Timeline visible on rule+war AND rep+glor (hides cleanly during exec quote)
    const tl1 = win(t, at('rule') - 0.04, end('war') + 0.18, 0.20);
    const tl2 = win(t, at('rep') - 0.04, end('glor') + 0.20, 0.20);
    const tlVis = Math.max(tl1, tl2);
    op(tlG, tlVis);
    if (tlVis > 0) {
      tr(tlG, 775, 385, 0.96);
      op(barRule, P(t, at('rule') + 0.08, 0.35, pop));
      op(pin25, P(t, at('rule') + 0.06, 0.3, pop));
      op(barWar, P(t, at('war') + 0.08, 0.35, pop));
      op(pin42, P(t, at('war') + 0.08, 0.3, pop));
      op(pin49, P(t, at('rep') - 0.1, 0.3, pop));
      op(barRep, P(t, at('rep') + 0.08, 0.35, pop));
      op(pin60, P(t, at('glor') + 0.06, 0.3, pop));
      op(pin88, P(t, mid('glor', 0.42), 0.3, pop));
      op(noteRule, tl1);
      op(noteCrom, win(t, at('rep') - 0.02, end('rep') + 0.14, 0.16));
      op(noteGlor, win(t, at('glor') - 0.02, end('glor') + 0.20, 0.16));
    }
    const tp = t >= mid('turn', 0.42);
    op(tpStamp, tp ? 1 : 0);
    if (tp) { tr(tpStamp, 785, 575, 0.88); tpStamp.set(P(t, mid('turn', 0.42), 0.38, linear)); }
  };
});
