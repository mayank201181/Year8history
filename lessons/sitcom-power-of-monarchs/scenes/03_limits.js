/* Scene 3: Limits on royal power.
   Showpiece: Custom SVG Kingship Balancing Scale (Crown's Tools vs 5 Limits),
   Timeline of Limits on Royal Authority (1075-1536), verbatim Magna Carta Clause 39 parchment (hstQuote),
   1525 Amicable Grant U-turn, and 1534 Act of Supremacy through Parliament. */
scene('limits', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('scroll'); d.who('arjun');

  /* 1. Showpiece: Custom SVG Kingship Balancing Scale ('bargain') */
  const balG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -198, 'KINGSHIP: A BARGAIN & BALANCING ACT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -178, width: 640, height: 42, rx: 12, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 2.5 }, balG);
  T(balG, 0, -150, '5 Limits: Big Popes Rarely Make Peace', { size: 22, weight: 800, anchor: 'middle', fill: '#FEF3C7' });

  // Fulcrum base
  E('polygon', { points: '0,62 -44,142 44,142', fill: linGrad('#FDE68A', '#D97706', true), stroke: '#451A03', 'stroke-width': 3.5 }, balG);
  E('rect', { x: -76, y: 142, width: 152, height: 18, rx: 6, fill: '#B45309', stroke: '#451A03', 'stroke-width': 3 }, balG);

  // Tilting beam group around pivot (0, 62)
  const beamG = G(balG);
  E('line', { x1: -292, y1: 0, x2: 292, y2: 0, stroke: '#F8FAFC', 'stroke-width': 7, 'stroke-linecap': 'round' }, beamG);
  E('circle', { cx: 0, cy: 0, r: 10, fill: '#FFE45C', stroke: '#1E1B4B', 'stroke-width': 3 }, beamG);

  // Left pan: Crown's Tools
  E('rect', { x: -306, y: -162, width: 268, height: 154, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3 }, beamG);
  T(beamG, -172, -126, 'CROWN’S TOOLS', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(beamG, -172, -92, 'Armies & castles', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(beamG, -172, -64, 'Land & patronage', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(beamG, -172, -36, 'Law, taxes & Church', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right pan: 5 Limits
  E('rect', { x: 38, y: -162, width: 268, height: 154, rx: 14, fill: '#7F1D1D', stroke: HST.rose, 'stroke-width': 3 }, beamG);
  T(beamG, 172, -126, '5 LIMITS ON POWER', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(beamG, 172, -92, 'Barons · The Pope', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(beamG, 172, -64, 'Rebellions', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(beamG, 172, -36, 'Magna Carta · Parliament', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(balG, 0, 198, 'Loyalty in return for protection, justice & respect for custom', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(balG, 0, 226, 'Push too hard — and powerful groups push back!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Timeline of Limits on Royal Authority ('barons') */
  const limTL = hstTimeline(d.fg, 'TIMELINE OF LIMITS ON ROYAL AUTHORITY', [
    ['1075', 'Revolt of the Earls tests **William I**'],
    ['1204 / 14', 'John loses **Normandy** & **Bouvines** defeat'],
    ['1208–14', 'Papal **Interdict** & **Excommunication** (1209)'],
    ['1215', 'United barons force **Magna Carta** at Runnymede'],
    ['1525–36', '**Amicable Grant** dropped; **1534** Parliament Acts'],
  ], { w: 740, stroke: HST.gold });

  /* 3. Interdict vs Excommunication ('pope') */
  const popeCmp = hstCompare(d.fg,
    { title: 'INTERDICT (1208–14)', body: 'Papal ban on **most church services** across England.\nImposed by **Pope Innocent III**.', col: HST.amber },
    { title: 'EXCOMMUNICATION (1209)', body: 'John **expelled from the Church** by the Pope.\nHe submitted in **1213**.', col: HST.violet },
    { w: 700 });

  /* 4. Excommunication Myth Buster ('excomm') */
  const exCard = hstCard(d.fg, '**DID EXCOMMUNICATION COST JOHN HIS THRONE?**\n**NO!** John stayed king throughout **1209–13**!\nIt was his **barons in 1215** — not the Pope — who forced written limits onto parchment.', { w: 670, size: 27, tab: 'MYTH ALERT', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const exStamp = hstStamp(d.fg, 'STAYED KING!', '#22C55E');

  /* 5. Rebellions ('revolt') — respectful, accurate treatment */
  const revCmp = hstCompare(d.fg,
    { title: 'WILLIAM I (1069–70)', body: 'Faced English revolts **1067–75**.\nAnswered northern rising with the **Harrying of the North** — many thousands died, mostly from famine.', col: HST.sky },
    { title: 'HENRY VIII (1536–37)', body: '**Pilgrimage of Grace** (Oct 1536).\nHistorians estimate around **30,000** marched against religious change.', col: HST.rose },
    { w: 710 });

  /* 6. Magna Carta Verbatim Clause 39 ('magna') */
  const mcQuote = hstQuote(d.fg, {
    text: 'No free man shall be seized or imprisoned … except by the lawful judgement of his equals or by the law of the land.',
    who: 'Magna Carta, clause 39 · Runnymede',
    when: '15 June 1215',
    w: 710, size: 26,
  });

  /* 7. Amicable Grant 1525 ('amicable') */
  const amCard = hstCard(d.fg, '**1525: THE AMICABLE GRANT**\n• Henry VIII demanded a tax **without asking Parliament** (Lords & Commons).\n• People in **Suffolk** and elsewhere refused to pay.\n• Henry **abandoned** the tax and pardoned protesters!', { w: 670, size: 27, tab: 'MYTH: NEVER BACKED DOWN?', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });
  const amStamp = hstStamp(d.fg, 'BACKED DOWN!', '#F59E0B');

  /* 8. Parliament & 1534 Act of Supremacy ('parl') */
  const parlCard = hstCard(d.fg, '**BREAKING WITH ROME THROUGH PARLIAMENT**\n• **Act of Supremacy (1534):** made Henry Supreme Head by statute.\n• **Treason Act (1534):** Sir Thomas More executed (**1535**).\n• **Short term:** boosted Henry. **Long term:** made **Parliament** essential!', { w: 690, size: 26, tab: 'KING + PARLIAMENT', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('barons') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('pope') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('excomm') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('revolt') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('magna') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('amicable') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'shock' } } })
    .shot(at('parl') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(balG, at('bargain') + 0.06, end('bargain') + 0.2, 775, 385);
  d.pop(limTL, at('barons') + 0.06, end('barons') + 0.2, 775, 390);
  d.pop(popeCmp, at('pope') + 0.06, end('pope') + 0.2, 775, 375);
  d.pop(exCard, at('excomm') + 0.06, end('excomm') + 0.2, 785, 345);
  d.pop(revCmp, at('revolt') + 0.06, end('revolt') + 0.2, 775, 375);
  d.pop(mcQuote, at('magna') + 0.06, end('magna') + 0.2, 775, 375);
  d.pop(amCard, at('amicable') + 0.06, end('amicable') + 0.2, 785, 345);
  d.pop(parlCard, at('parl') + 0.06, end('parl') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Gentle seesaw sway on balancing scale
    const sway = Math.sin((t - at('bargain')) * 1.8) * 5;
    tr(beamG, 0, 62, 1, sway);
    // Step timeline rows in
    if (t >= at('barons') - 0.05 && t <= end('barons') + 0.3) {
      limTL.step(1 + 4 * P(t, at('barons') + 0.15, Math.max(1.5, end('barons') - at('barons') - 0.6), linear));
    }
    const es = t >= mid('excomm', 0.48) && t <= end('excomm') + 0.2;
    op(exStamp, es ? 1 : 0);
    if (es) { tr(exStamp, 785, 575); exStamp.set(P(t, mid('excomm', 0.48), 0.38, linear)); }
    const as = t >= mid('amicable', 0.56) && t <= end('amicable') + 0.2;
    op(amStamp, as ? 1 : 0);
    if (as) { tr(amStamp, 785, 575); amStamp.set(P(t, mid('amicable', 0.56), 0.38, linear)); }
  };
});
