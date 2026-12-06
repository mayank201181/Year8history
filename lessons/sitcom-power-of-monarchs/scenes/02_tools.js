/* Scene 2: Six pillars of royal control.
   Showpiece: Custom SVG Pillars-of-Power Temple Diagram (ROYAL POWER pediment roof, 6 animated pillars
   standing on FOUNDATION: LEGITIMACY, pillars highlight for each tool, then crack & tilt roof under John 1215!),
   Patronage showcase, and Custom SVG Propaganda Gallery (Great Seal, Bayeux Tapestry, Domesday, Holbein). */
scene('tools', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('quill'); d.who('tick'); d.who('arjun'); d.who('scroll');

  /* SHOWPIECE: Custom SVG Pillars-of-Power Temple Diagram */
  const templeG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, templeG);
  // Mnemonic banner at top
  E('rect', { x: -328, y: -228, width: 656, height: 42, rx: 12, fill: '#78350F', stroke: HST.gold, 'stroke-width': 2.5 }, templeG);
  T(templeG, 0, -200, 'Can Lords Lose The Crown, Please?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Roof group (tilts when John's pillars crack!)
  const roofG = G(templeG);
  E('polygon', { points: '-316,-110 0,-178 316,-110', fill: linGrad('#FDE68A', '#D97706', true), stroke: '#451A03', 'stroke-width': 4 }, roofG);
  T(roofG, 0, -124, 'ROYAL POWER', { size: 28, weight: 800, anchor: 'middle', fill: '#1E1B4B' });

  // Six stone pillars
  const pillarData = [
    ['1. Army &', 'Castles', HST.crimson],
    ['2. Land &', 'Patronage', HST.gold],
    ['3. Law &', 'Justice', HST.sky],
    ['4. Taxes &', 'Domesday', HST.amber],
    ['5. The', 'Church', HST.violet],
    ['6. Image &', 'Propaganda', HST.emerald],
  ];
  const pillars = pillarData.map(([l1, l2, col], i) => {
    const x = -255 + i * 102;
    const pg = G(templeG); tr(pg, x, 0);
    const box = E('rect', { x: -43, y: -102, width: 86, height: 186, rx: 6, fill: '#1E293B', stroke: col, 'stroke-width': 3.5 }, pg);
    E('rect', { x: -48, y: -106, width: 96, height: 14, rx: 3, fill: col }, pg);
    E('rect', { x: -48, y: 74, width: 96, height: 14, rx: 3, fill: col }, pg);
    T(pg, 0, -22, l1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 2, l2, { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    // Red crack path (hidden unless backfiring!)
    const crack = E('path', { d: 'M-14,-82 L12,-34 L-10,12 L16,58', fill: 'none', stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, pg);
    op(crack, 0);
    return { pg, box, crack, col };
  });

  // Foundation slab
  E('rect', { x: -316, y: 92, width: 632, height: 46, rx: 8, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3.5 }, templeG);
  T(templeG, 0, 122, 'FOUNDATION: LEGITIMACY (Blood · Chosen · Church · Victory)', { size: 19, weight: 800, anchor: 'middle', fill: '#DCFCE7' });

  // Dynamic caption strip at bottom of temple frame
  const stripBox = E('rect', { x: -328, y: 150, width: 656, height: 78, rx: 14, fill: '#1E1B4B', stroke: HST.sky, 'stroke-width': 2.5 }, templeG);
  const stripL1 = T(templeG, 0, 182, '', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stripL2 = T(templeG, 0, 212, '', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Detail Cards for Patronage, Church & Propaganda */
  const patDef = hstCard(d.fg, '**PATRONAGE = THE GLUE**\nRewarding loyal followers with **land, offices, and favours**.\nIf a baron owes his estates to the king, he has every reason to **defend** him!', { w: 670, size: 28, tab: 'PILLAR 2: PATRONAGE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  const patCmp = hstCompare(d.fg,
    { title: 'WILLIAM I (1066+)', body: 'Gave English land to **Norman barons** for knight service.\nBarons crushed revolts to keep their new estates!', col: HST.sky },
    { title: 'HENRY VIII (1536+)', body: 'Granted or sold **monastery lands** to nobles & gentry.\nNew owners had a stake in the **Reformation** lasting!', col: HST.emerald },
    { w: 700 });

  const churchCard = hstCard(d.fg, '**PILLAR 5: CONTROLLING THE CHURCH**\n• **William I:** Replaced English bishops; made **Lanfranc** Archbishop of Canterbury.\n• **John:** Fought Pope Innocent III, then submitted (**1213**).\n• **Henry VIII:** **Act of Supremacy** & **Treason Act (1534)**.', { w: 680, size: 26, tab: 'PILLAR 5: THE CHURCH', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Custom SVG Propaganda Gallery ('prop') */
  const propG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.emerald, 'stroke-width': 4 }, propG);
  T(propG, 0, -192, 'PILLAR 6: PROPAGANDA (SHAPING BELIEF)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkTile = (cx, cy, title, l1, l2, col) => {
    const g = G(propG); tr(g, cx, cy);
    E('rect', { x: -162, y: -84, width: 324, height: 168, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -44, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 2, l1, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 34, l2, { size: 17, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  };
  const pTiles = [
    mkTile(-170, -76, 'WILLIAM’S GREAT SEAL', 'King enthroned on one side,', 'warrior on horseback on the other', HST.gold),
    mkTile(170,  -76, 'BAYEUX TAPESTRY', 'Stitched for half-brother Odo;', 'told the Norman side of 1066', HST.sky),
    mkTile(-170, 114, 'DOMESDAY BOOK (1086)', 'Land “in the time of King Edward”', '— quietly erasing Harold’s reign!', HST.rose),
    mkTile(170,  114, 'HOLBEIN’S HENRY VIII', 'Broad-shouldered portraits, coins', '& palaces — power looked natural!', HST.emerald),
  ];

  const backStamp = hstStamp(d.fg, 'BACKFIRED 1215!', '#EF4444');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('force') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('lawtax') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('patronage') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pat_ex') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('backfire') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'shock', sweat: 1 } } })
    .shot(at('church') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('prop') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.shake(mid('backfire', 0.45), 9);

  d.pop(patDef, at('patronage') + 0.06, end('patronage') + 0.2, 775, 365);
  d.pop(patCmp, at('pat_ex') + 0.06, end('pat_ex') + 0.2, 785, 375);
  d.pop(churchCard, at('church') + 0.06, end('church') + 0.2, 775, 365);
  d.pop(propG, at('prop') + 0.06, end('prop') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Temple appears for temple + force + lawtax, then returns cracked for backfire!
    const tVis1 = win(t, at('temple') - 0.05, end('lawtax') + 0.2, 0.22);
    const tVis2 = win(t, at('backfire') - 0.05, end('backfire') + 0.2, 0.22);
    const tVis = Math.max(tVis1, tVis2);
    op(templeG, tVis);
    if (tVis > 0) {
      tr(templeG, 775, 385, 0.96);
      const inBack = t >= at('backfire') - 0.05 && t <= end('backfire') + 0.25;
      const inForce = t >= at('force') - 0.05 && t < at('lawtax') - 0.05;
      const inLawTax = t >= at('lawtax') - 0.05 && t < at('patronage') - 0.05;

      pillars.forEach(({ box, crack, col }, i) => {
        const hi = (inForce && i === 0) || (inLawTax && (i === 2 || i === 3));
        const cracked = inBack && (i === 1 || i === 2 || i === 3);
        attr(box, 'fill', cracked ? '#450A0A' : (hi ? '#312E81' : '#1E293B'));
        attr(box, 'stroke-width', hi || cracked ? 5 : 3);
        op(crack, cracked ? P(t, mid('backfire', 0.25 + (i - 1) * 0.12), 0.25, linear) : 0);
      });

      const tilt = inBack ? -6 * P(t, mid('backfire', 0.45), 0.35, pop) : 0;
      tr(roofG, 0, inBack ? 8 * P(t, mid('backfire', 0.45), 0.35, easeOut) : 0, 1, tilt);

      if (inBack) {
        attr(stripBox, 'stroke', HST.crimson);
        setText(stripL1, 'JOHN MISUSED THE TOOLS (1215)');
        setText(stripL2, 'Record scutage & fines · sold justice · seized land & hostages!');
      } else if (inLawTax) {
        attr(stripBox, 'stroke', HST.amber);
        setText(stripL1, 'PILLARS 3 & 4: LAW + DOMESDAY SURVEY (1085–86)');
        setText(stripL2, 'Shire courts & Forest laws · Domesday showed who could pay the geld');
      } else if (inForce) {
        attr(stripBox, 'stroke', HST.crimson);
        setText(stripL1, 'PILLAR 1: ARMIES & CASTLES');
        setText(stripL2, 'William: castles & Tower of London · John: mercenaries · Henry VIII: navy');
      } else {
        attr(stripBox, 'stroke', HST.gold);
        setText(stripL1, 'SIX PILLARS WORKING TOGETHER');
        setText(stripL2, 'Force wins a throne — patronage, law, money & belief keep it!');
      }
    }
    const bs = t >= mid('backfire', 0.62) && t <= end('backfire') + 0.2;
    op(backStamp, bs ? 1 : 0);
    if (bs) { tr(backStamp, 775, 130); backStamp.set(P(t, mid('backfire', 0.62), 0.38, linear)); }

    pTiles.forEach((g, i) => op(g, P(t, mid('prop', 0.12 + i * 0.18), 0.28, pop)));
  };
});
