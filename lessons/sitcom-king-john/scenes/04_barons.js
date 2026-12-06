/* Scene 4: Money, fear & angry barons (1204-May 1215).
   Showpiece: Animated Scutage Counter ("11 times in 17 years"), 4-Tile Royal Squeeze Grid,
   Crooked Selling-Justice Scales, Anger + Fear Pressure Meters, de Braose Archive Case File,
   Bouvines Trigger Chain, and May 1215 Capture of London Timeline. */
scene('barons', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('quill'); d.who('tick');

  /* 1. Feudal Bargain ('feudal') */
  const feudCard = hstCard(d.fg, '**BARONS & THE FEUDAL BARGAIN**\nGreat landholders held land directly from the king.\n• Earlier kings charged feudal fees too\n• John pushed every right **far more often** and **far more harshly**!', { w: 680, size: 27, tab: 'PUSHED TO THE LIMIT', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Scutage Counter 11x in 17 Years ('scutage') */
  const scutG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, scutG);
  T(scutG, 0, -176, 'SCUTAGE (“SHIELD MONEY”)', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scutG, 0, -138, 'Money paid to the king INSTEAD of sending knights to fight', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated row of 11 gold shield-coins
  const coins = [];
  for (let i = 0; i < 11; i++) {
    const col = i % 6, row = Math.floor(i / 6);
    const cx = (row === 0 ? -225 + col * 90 : -180 + col * 90), cy = -58 + row * 84;
    const cg = G(scutG); tr(cg, cx, cy);
    E('circle', { r: 32, fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 3 }, cg);
    T(cg, 0, 9, String(i + 1), { size: 26, weight: 800, anchor: 'middle', fill: '#1E293B' });
    coins.push(cg);
  }
  E('rect', { x: -290, y: 100, width: 580, height: 90, rx: 16, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3.5 }, scutG);
  const scCount = T(scutG, 0, 140, 'CHARGED 11 TIMES IN 17 YEARS!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scutG, 0, 172, 'Often at higher rates — for wars that kept failing!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Four-Tile Royal Squeeze Grid ('fees') */
  const feeG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.amber, 'stroke-width': 4 }, feeG);
  T(feeG, 0, -180, 'JOHN’S OTHER MONEY SQUEEZES', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const feeItems = [
    ['RELIEFS', 'Huge fees before heirs\ncould inherit land', HST.amber],
    ['WIDOWS & HEIRS', 'Rich widows paid to avoid\nbeing forced to remarry', HST.rose],
    ['1207 NEW TAX', 'Tax on rents & goods\nraised about £60,000!', HST.sky],
    ['FOREST LAW', 'Heavy fines for breaking\nroyal forest rules', HST.emerald],
  ].map(([title, desc, col], i) => {
    const cx = (i % 2 === 0 ? -162 : 162), cy = (i < 2 ? -56 : 106);
    const g = G(feeG); tr(g, cx, cy);
    E('rect', { x: -150, y: -66, width: 300, height: 132, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, title, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 12, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
    return g;
  });

  /* 4. Crooked Selling Justice Scales ('justice') */
  const justG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.rose, 'stroke-width': 4 }, justG);
  T(justG, 0, -172, 'SELLING JUSTICE & A HANDS-ON KING', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stand
  E('rect', { x: -70, y: 54, width: 140, height: 18, rx: 6, fill: '#B45309' }, justG);
  E('rect', { x: -8, y: -90, width: 16, height: 146, fill: '#D97706' }, justG);
  const jBeam = G(justG); tr(jBeam, 0, -82);
  E('line', { x1: -190, y1: 0, x2: 190, y2: 0, stroke: '#F5B731', 'stroke-width': 8, 'stroke-linecap': 'round' }, jBeam);
  // Left pan: Fair Law (light, tipped high)
  E('line', { x1: -175, y1: 0, x2: -175, y2: 68, stroke: '#CBD5E1', 'stroke-width': 3 }, jBeam);
  E('path', { d: 'M-228,68 Q-175,94 -122,68 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, jBeam);
  T(jBeam, -175, 58, 'FAIR LAW', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Right pan: Bag of Gold (heavy, tipped low)
  E('line', { x1: 175, y1: 0, x2: 175, y2: 68, stroke: '#CBD5E1', 'stroke-width': 3 }, jBeam);
  E('path', { d: 'M122,68 Q175,94 228,68 Z', fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, jBeam);
  E('circle', { cx: 175, cy: 40, r: 28, fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 3 }, jBeam);
  T(jBeam, 175, 48, '£££', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  E('rect', { x: -305, y: 100, width: 610, height: 88, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: HST.rose, 'stroke-width': 2.5 }, justG);
  T(justG, 0, 136, 'Rivals paid John to speed up court cases — and after 1204,', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(justG, 0, 166, 'John lived in **England**, so barons felt every demand directly!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Anger + Fear Dual Meters ('fear') */
  const fearG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, fearG);
  T(fearG, 0, -170, 'ANGER + FEAR = REBELLION', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mAng = meter(fearG, { w: 540, h: 36, color: HST.amber, track: '#1E1B4B', label: 'MONEY COMPLAINTS → ANGER' });
  tr(mAng, -270, -78);
  const mFear = meter(fearG, { w: 540, h: 36, color: HST.crimson, track: '#1E1B4B', label: 'DEBTS & BARONS’ SONS AS HOSTAGES → FEAR' });
  tr(mFear, -270, 32);
  E('rect', { x: -295, y: 112, width: 590, height: 74, rx: 14, fill: '#450A0A', stroke: '#F87171', 'stroke-width': 2.5 }, fearG);
  T(fearG, 0, 156, 'A baron who owed the king money could be **ruined at any moment**!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. de Braose Archive Case File ('braose') */
  const brCard = hstCard(d.fg, '**THE DE BRAOSE CASE (1208–1210)**\n• Former favourite **William de Braose** fell out over debts\n• His wife **Matilda** refused to hand her sons to John\n• **1210:** Matilda & her eldest son died in John’s prison (probably starved)\n**Lesson for barons:** **Nobody was safe!**', { w: 700, size: 25, tab: 'CASE FILE · FEAR', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 7. Bouvines Trigger Flow ('trigger') */
  const trigG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -180, 'CAUSES LINK TO THE 1214 TRIGGER', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tBoxes = [
    ['Long-term anger & fear', 'Normandy lost · 11× scutage · de Braose · 1212 plot', '#334155', HST.amber],
    ['TRIGGER: BOUVINES (27 July 1214)', 'Money spent · allies crushed · John returns weak!', '#7F1D1D', HST.crimson],
    ['BARONS ACT!', 'Refuse another scutage — prepare to force rules on John!', '#14532D', HST.emerald],
  ].map(([h, sub, fill, col], i) => {
    const g = G(trigG); tr(g, 0, -96 + i * 124);
    E('rect', { x: -305, y: -44, width: 610, height: 88, rx: 14, fill, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -8, h, { size: 23, weight: 800, anchor: 'middle', fill: col === HST.crimson ? '#FFE45C' : col });
    T(g, 0, 24, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    if (i < 2) E('path', { d: 'M0,48 L0,72 M-9,62 L0,73 L9,62', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    return g;
  });

  /* 8. May 1215 Capture of London Timeline ('london') */
  const lonTL = hstTimeline(d.fg, 'MAY 1215: REBELLION BREAKS OUT', [
    ['5 May', 'Rebel barons **renounce loyalty**'],
    ['17 May', 'Rebels capture **London** (richest city!)'],
    ['Result', 'Not all rebelled — yet John **must talk**!'],
  ], { w: 720, stroke: HST.emerald });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('scutage') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('fees') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('justice') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('fear') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('braose') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'sad' } } })
    .shot(at('trigger') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('london') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'happy' } } });

  d.pop(feudCard, at('feudal') + 0.06, end('feudal') + 0.2, 775, 365);
  d.pop(scutG, at('scutage') + 0.06, end('scutage') + 0.2, 775, 385);
  d.pop(feeG, at('fees') + 0.06, end('fees') + 0.2, 775, 385);
  d.pop(justG, at('justice') + 0.06, end('justice') + 0.2, 775, 385);
  d.pop(fearG, at('fear') + 0.06, end('fear') + 0.2, 775, 385);
  d.pop(brCard, at('braose') + 0.06, end('braose') + 0.2, 785, 370);
  d.pop(trigG, at('trigger') + 0.06, end('trigger') + 0.2, 775, 385);
  d.pop(lonTL, at('london') + 0.06, end('london') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Scutage coins pop in 1..11
    coins.forEach((cg, i) => op(cg, P(t, mid('scutage', 0.14 + i * 0.055), 0.22, pop)));
    const shownN = Math.min(11, Math.max(1, Math.round(lerp(1, 11, P(t, mid('scutage', 0.15), 2.2, linear)))));
    setText(scCount, `CHARGED ${shownN} TIMES IN 17 YEARS!`);
    feeItems.forEach((g, i) => op(g, P(t, mid('fees', 0.12 + i * 0.20), 0.28, pop)));
    tr(jBeam, 0, -82, 1, lerp(0, 14, P(t, mid('justice', 0.22), 0.85, ease)));
    mAng.set(lerp(0.1, 0.92, P(t, mid('fear', 0.12), 0.9, ease)));
    mFear.set(lerp(0.1, 0.96, P(t, mid('fear', 0.42), 1.0, ease)));
    tBoxes.forEach((g, i) => op(g, P(t, mid('trigger', 0.12 + i * 0.26), 0.3, pop)));
    lonTL.step(1 + P(t, mid('london', 0.30), 0.35, linear) + P(t, mid('london', 0.62), 0.35, linear));
  };
});
