/* Scene 6: How much did the Conquest change England?
   "Change for whom?", Showpiece custom SVG Change-and-Continuity Scale (elite nobles,
   Lanfranc 1070 & cathedrals, French/Latin & Forest law vs shires/sheriffs/geld,
   peasant farming, everyday English), 6-mark model judgement, and 4-step Term 1 Enquiry Capstone. */
scene('impact', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('quill'); d.who('arjun'); d.who('tick');

  // 1. "Change for whom?" intro card
  const whomCard = hstCard(d.fg, '**DID THE CONQUEST CHANGE EVERYTHING?**\nGreat historians ask a sharper question:\n**CHANGE FOR WHOM?**\nAn English noble’s son, a villein’s wife, and a monk saw very different worlds!', { w: 710, size: 27, tab: 'CHANGE & CONTINUITY', tabCol: '#6D28D9', stroke: HST.gold, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Custom SVG Change-and-Continuity Scale (spans elite, langlaw, cont)
  const scaleG = G(d.fg);
  E('rect', { x: -370, y: -250, width: 740, height: 500, rx: 22, fill: 'rgba(18,14,30,0.97)', stroke: HST.gold, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -210, 'ENGLAND AFTER 1066 · CHANGE OR CONTINUITY?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Spectrum bar at top
  E('rect', { x: -330, y: -178, width: 330, height: 24, rx: 6, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2 }, scaleG);
  E('rect', { x: 0, y: -178, width: 330, height: 24, rx: 6, fill: '#166534', stroke: '#86EFAC', 'stroke-width': 2 }, scaleG);
  T(scaleG, -320, -186, 'MUCH CHANGE', { size: 19, weight: 800, fill: '#FCA5A5' });
  T(scaleG, 320, -186, 'MUCH CONTINUITY', { size: 19, weight: 800, anchor: 'end', fill: '#86EFAC' });

  // Plot rows (x position on spectrum)
  const mkDot = (x, y, col, label, anchor) => {
    const r = G(scaleG);
    E('line', { x1: -330, y1: y, x2: 330, y2: y, stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 2 }, r);
    E('circle', { cx: x, cy: y, r: 10, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, r);
    const tx = anchor === 'end' ? x - 18 : x + 18;
    T(r, tx, y + 7, label, { size: 20, weight: 700, anchor: anchor || 'start', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  };
  const rElite1 = mkDot(-295, -120, '#EF4444', '**Earls & landowners** replaced by Normans', 'start');
  const rElite2 = mkDot(-265, -72,  '#EF4444', '**Church:** Lanfranc (1070) & Norman cathedrals', 'start');
  const rLang1  = mkDot(-215, -24,  '#F59E0B', '**French** at court, **Latin** records (beef/pork)', 'start');
  const rLang2  = mkDot(-175, 24,   '#F59E0B', '**Castles & Forest law** (New Forest, c. 1079)', 'start');
  const rCont1  = mkDot(235,  88,   '#22C55E', '**Shires, sheriffs, coins & geld tax** kept', 'end');
  const rCont2  = mkDot(285,  136,  '#22C55E', '**Peasant farming & village life** carried on', 'end');
  const rCont3  = mkDot(260,  184,  '#22C55E', '**Everyday English & Catholic faith** stayed', 'end');

  // 3. 6-mark model judgement
  const judgeCard = hstCard(d.fg, '**6-MARK JUDGEMENT: “CHANGED EVERYTHING”?**\n**Partly agree!**\n• **Revolution for the elite:** landowners, bishops, castles, court language\n• **Continuity for the majority:** peasants’ farming, shires, sheriffs, English\nChanged **who** ruled — far less **how** most people lived!', { w: 720, size: 25, tab: '6-MARK MODEL', tabCol: '#0F766E', stroke: HST.emerald, boldFill: '#56D69B' });

  // 4. SHOWPIECE: 4-step Term 1 Enquiry Capstone + 1087 death
  const enqG = G(d.fg);
  E('rect', { x: -365, y: -235, width: 730, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, enqG);
  T(enqG, 0, -192, 'TERM 1 ENQUIRY · HOW DID WILLIAM RISE?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const steps = [
    ['1', 'SUCCESSION CRISIS', 'Edward died with no heir & no fixed rule', HST.crimson],
    ['2', 'CLAIMED LEGITIMACY', '1051 promise, 1064 oath, kinship & papal banner', HST.sky],
    ['3', 'MILITARY CONQUEST', 'Prepared army, strong command & key luck', HST.amber],
    ['4', 'MAKING IT STICK', 'Coronation, castles, feudal land, harsh force & Domesday', HST.emerald],
  ].map(([num, title, sub, col], i) => {
    const r = G(enqG); tr(r, 0, -128 + i * 82);
    E('rect', { x: -334, y: -32, width: 668, height: 66, rx: 14, fill: 'rgba(42,30,64,0.9)', stroke: col, 'stroke-width': 3 }, r);
    E('circle', { cx: -298, cy: 1, r: 20, fill: col }, r);
    T(r, -298, 9, num, { size: 22, weight: 800, anchor: 'middle', fill: '#140E21' });
    T(r, -264, -4, title, { size: 21, weight: 800, fill: col });
    T(r, -264, 22, sub, { size: 19, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });
  const diedFoot = chip(enqG, 'William died in Normandy (1087) → son William II (Rufus)', { size: 20, h: 40, fill: '#3B1E18', stroke: HST.gold, color: '#FFE45C' });
  tr(diedFoot, 0, 198);

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('elite') - 0.05, { set: 'stage', cast: { scroll: { x: 215, y: 465, s: 0.92, mood: 'smug' } } })
    .shot(at('langlaw') - 0.05, { set: 'stage', cast: { quill: { x: 215, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('cont') - 0.05, { set: 'stage', cast: { arjun: { x: 210, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('judge') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('enquiry') - 0.05, { set: 'stage', cast: { tick: { x: 220, y: 465, s: 0.94, mood: 'happy' } } });

  d.pop(whomCard, at('whom') + 0.05, end('whom') + 0.15, 775, 365);
  d.pop(scaleG, at('elite') + 0.05, end('cont') + 0.15, 780, 390);
  d.pop(judgeCard, at('judge') + 0.05, end('judge') + 0.15, 780, 375);
  d.pop(enqG, at('enquiry') + 0.05, end('enquiry') + 0.25, 780, 390);

  return t => {
    d.upd(t);
    op(rElite1, P(t, at('elite') + 0.08, 0.35, pop));
    op(rElite2, P(t, mid('elite', 0.42), 0.35, pop));
    op(rLang1, P(t, at('langlaw') + 0.08, 0.35, pop));
    op(rLang2, P(t, mid('langlaw', 0.55), 0.35, pop));
    op(rCont1, P(t, at('cont') + 0.08, 0.35, pop));
    op(rCont2, P(t, mid('cont', 0.35), 0.35, pop));
    op(rCont3, P(t, mid('cont', 0.65), 0.35, pop));
    steps.forEach((r, i) => op(r, P(t, mid('enquiry', 0.06 + i * 0.16), 0.35, pop)));
    op(diedFoot, P(t, mid('enquiry', 0.72), 0.35, pop));
  };
});
