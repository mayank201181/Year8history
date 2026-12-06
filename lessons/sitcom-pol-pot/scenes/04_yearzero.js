/* Scene 4: Year Zero: a society torn apart.
   Showpiece: Custom SVG Year Zero Ruralisation Flowchart ("5 Doors Shut" MMPSR) +
   Forced Labour 3× Rice Target Chart + Base vs New People + Verbatim Khmer Rouge Slogan (hstQuote) +
   Escalating Purge Cycle. */
scene('yearzero', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Year Zero & Agrarian Aim ('aim') */
  const aimCard = hstCard(d.fg, '**“YEAR ZERO” — RESTARTING HISTORY FROM NOTHING**\n**Agrarian** = based on farming.\nAim: a pure, classless, self-sufficient society of peasant rice farmers.\n**Utopian ideal** + **total control** went together.', { w: 675, size: 28, tab: 'THE IDEOLOGY', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Year Zero Ruralisation Flowchart ("5 Doors Shut" MMPSR) ('mmpsr') */
  const mmG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, mmG);
  T(mmG, 0, -190, 'YEAR ZERO RURALISATION: 5 DOORS SHUT (MMPSR)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top banner flow: Old Society -> Abolished -> Rural Cooperatives
  E('rect', { x: -318, y: -162, width: 170, height: 44, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, mmG);
  T(mmG, -233, -133, 'OLD SOCIETY', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const fa1 = arrow(mmG, -142, -140, -86, -140, { color: '#EF4444', width: 4, head: 12 });
  E('rect', { x: -82, y: -162, width: 170, height: 44, rx: 10, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 2 }, mmG);
  T(mmG, 3, -133, 'MMPSR SHUT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fa2 = arrow(mmG, 94, -140, 144, -140, { color: '#F59E0B', width: 4, head: 12 });
  E('rect', { x: 148, y: -162, width: 170, height: 44, rx: 10, fill: '#14532D', stroke: '#86EFAC', 'stroke-width': 2 }, mmG);
  T(mmG, 233, -133, 'COOPERATIVES', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const doors = [
    ['M', 'MONEY', 'Abolished — national bank blown up', HST.crimson],
    ['M', 'MARKETS', 'All shops, trade & commerce shut down', HST.amber],
    ['P', 'PROPERTY', 'Land, tools & pots taken by collective', HST.gold],
    ['S', 'SCHOOLS', 'Schools closed; books & libraries destroyed', HST.sky],
    ['R', 'RELIGION', 'Monks forced out; Cham Islam banned', HST.violet],
  ].map(([ltr, hd, bd, col], i) => {
    const r = G(mmG); tr(r, 0, -76 + i * 66);
    E('rect', { x: -318, y: -26, width: 636, height: 52, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -306, y: -18, width: 38, height: 36, rx: 8, fill: col }, r);
    T(r, -287, 8, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -254, 7, hd, { size: 20, weight: 800, fill: col });
    T(r, -124, 7, bd, { size: 17.5, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 3. Religion & Family Life ('relfam') */
  const rfCard = hstCard(d.fg, '**RELIGION & FAMILY LIFE TORN APART**\n• Buddhist **monks** forced out of their orders\n• **Islam** (faith of the **Cham** minority) banned\n• Families ate in **communal canteens**; youth groups encouraged to report on adults; **Angkar** arranged marriages', { w: 675, size: 26, tab: 'TOTAL CONTROL', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 4. Forced Labour Cooperatives & 3x Rice Target ('coops') */
  const coopG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.amber, 'stroke-width': 4 }, coopG);
  T(coopG, 0, -176, 'FORCED LABOUR IN COOPERATIVES', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coopG, 0, -140, 'Cooperative = collective farm digging canals & growing rice', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bar comparison: Normal yield vs KR Target (3 tonnes/hectare)
  E('rect', { x: -290, y: -96, width: 580, height: 210, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, coopG);
  T(coopG, -264, -56, 'Normal yield (~1 tonne/ha)', { size: 20, weight: 700, fill: '#94A3B8', font: FB });
  const barN = E('rect', { x: -264, y: -42, width: 165, height: 38, rx: 8, fill: '#38BDF8' }, coopG);
  T(coopG, -84, -15, '1×', { size: 22, weight: 800, fill: '#7DD3FC' });
  T(coopG, -264, 34, 'Khmer Rouge target: **3 tonnes / hectare**', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  const barK = E('rect', { x: -264, y: 48, width: 495, height: 42, rx: 8, fill: '#EF4444' }, coopG);
  T(coopG, 245, 76, '~3×!', { size: 22, weight: 800, fill: '#FFE45C' });
  // Bottom consequence
  E('rect', { x: -290, y: 132, width: 580, height: 68, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, coopG);
  T(coopG, 0, 174, 'Result: **exhaustion**, **tiny rations**, and **almost no medicine**.', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Two Classes: Base vs New People ('classes') */
  const clsComp = hstCompare(d.fg,
    { title: '“BASE” (OLD) PEOPLE', body: 'Peasants from rural areas held **before 1975**.\nSlightly more **food and trust**.', col: HST.sky },
    { title: '“NEW” PEOPLE', body: 'City dwellers forced out in 1975 (**“17 April people”**).\n**Least food**, hardest work, constant suspicion.', col: HST.rose },
    { w: 710 });

  /* 6. Who Was Targeted ('targets') */
  const tgtG = G(d.fg);
  E('rect', { x: -350, y: -226, width: 700, height: 452, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.rose, 'stroke-width': 4 }, tgtG);
  T(tgtG, 0, -178, 'WHO WAS TARGETED?', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const tItems = [
    ['Former officials & soldiers', 'Anyone linked to Lon Nol’s republic'],
    ['Educated people', 'Teachers, doctors, students (hid reading or French)'],
    ['Religious & ethnic groups', 'Monks · Vietnamese · Cham Muslims · Chinese Cambodians'],
    ['Khmer Rouge members', 'Increasingly accused of treachery in purges'],
  ].map(([hd, bd], i) => {
    const r = G(tgtG); tr(r, 0, -104 + i * 86);
    E('rect', { x: -316, y: -34, width: 632, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#F06A8A', 'stroke-width': 2.5 }, r);
    T(r, -296, -4, hd, { size: 21, weight: 800, fill: '#FFE45C' });
    T(r, -296, 22, bd, { size: 18, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 7. Verbatim Primary Source Slogan ('slogan') */
  const slQuote = hstQuote(d.fg, {
    text: 'To keep you is no gain; to lose you is no loss.',
    who: 'Khmer Rouge slogan',
    when: 'remembered by many survivors',
    w: 690, size: 32,
  });

  /* 8. Escalating Purges Cycle ('purges') */
  const pgG = G(d.fg);
  E('rect', { x: -350, y: -226, width: 700, height: 452, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, pgG);
  T(pgG, 0, -178, 'WHY THE TERROR ESCALATED', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pSteps = [
    [-165, -72, '1. IMPOSSIBLE PLAN', '3 tonnes/ha rice target', HST.amber],
    [165, -72, '2. PLAN FAILS', 'Hunger & shortages grow', HST.rose],
    [165, 62, '3. BLAME “ENEMIES”', 'Leaders refuse to blame plan', HST.crimson],
    [-165, 62, '4. WIDER PURGES', 'Violent removal of “disloyal”', HST.violet],
  ];
  const pEls = pSteps.map(([x, y, hd, bd, col]) => {
    const b = G(pgG); tr(b, x, y);
    E('rect', { x: -135, y: -42, width: 270, height: 84, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -8, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 22, bd, { size: 18, weight: 600, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return b;
  });
  const pa1 = arrow(pgG, -24, -72, 24, -72, { color: '#FFE45C', width: 4, head: 12 });
  const pa2 = arrow(pgG, 165, -24, 165, 14, { color: '#EF4444', width: 4, head: 12 });
  const pa3 = arrow(pgG, 24, 62, -24, 62, { color: '#A78BFA', width: 4, head: 12 });
  const pa4 = arrow(pgG, -165, 14, -165, -24, { color: '#F59E0B', width: 4, head: 12 });
  T(pgG, 0, 164, '**Purge** = removing people seen as disloyal, often by prison or killing.', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('mmpsr') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('relfam') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('coops') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('classes') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('targets') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('slogan') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'sad' } } })
    .shot(at('purges') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(aimCard, at('aim') + 0.06, end('aim') + 0.2, 775, 365);
  d.pop(mmG, at('mmpsr') + 0.06, end('mmpsr') + 0.2, 775, 385);
  d.pop(rfCard, at('relfam') + 0.06, end('relfam') + 0.2, 775, 365);
  d.pop(coopG, at('coops') + 0.06, end('coops') + 0.2, 775, 385);
  d.pop(clsComp, at('classes') + 0.06, end('classes') + 0.2, 775, 385);
  d.pop(tgtG, at('targets') + 0.06, end('targets') + 0.2, 775, 385);
  d.pop(slQuote, at('slogan') + 0.06, end('slogan') + 0.2, 785, 365);
  d.pop(pgG, at('purges') + 0.06, end('purges') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    fa1.set(P(t, at('mmpsr') + 0.1, 0.35, easeOut));
    fa2.set(P(t, mid('mmpsr', 0.25), 0.35, easeOut));
    doors.forEach((r, i) => op(r, P(t, mid('mmpsr', 0.08 + i * 0.13), 0.24, pop)));
    attr(barN, 'width', 165 * P(t, mid('coops', 0.15), 0.4, easeOut));
    attr(barK, 'width', 495 * P(t, mid('coops', 0.35), 0.5, easeOut));
    tItems.forEach((r, i) => op(r, P(t, mid('targets', 0.06 + i * 0.16), 0.24, pop)));
    pEls.forEach((b, i) => op(b, P(t, mid('purges', 0.06 + i * 0.16), 0.24, pop)));
    pa1.set(P(t, mid('purges', 0.18), 0.3, easeOut));
    pa2.set(P(t, mid('purges', 0.34), 0.3, easeOut));
    pa3.set(P(t, mid('purges', 0.50), 0.3, easeOut));
    pa4.set(P(t, mid('purges', 0.64), 0.3, easeOut));
  };
});
