/* Scene 1: The succession crisis of 1066.
   Edward's death (5 Jan), Witan & legitimacy (6 Jan), Four Claimants scoreboard,
   William's 1051/1064 timeline, verbatim Anglo-Saxon Chronicle quote, source split,
   Tostig's 1065 exile, and 4-mark model answer. */
scene('crisis', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  // 1. Death card (5 Jan 1066)
  const deathCard = hstCard(d.fg, '**5 JANUARY 1066**\nKing **Edward the Confessor** dies at Westminster with **no children**.\nEngland had **no fixed rule** for choosing the next king!', { w: 690, size: 28, tab: 'SUCCESSION CRISIS', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  // 2. Witan + Legitimacy card (6 Jan 1066)
  const witanCard = hstCard(d.fg, '**LEGITIMACY** = being accepted as the rightful ruler.\nOn **6 January 1066** (Edward’s funeral day), the **Witan** — council of nobles & churchmen — chose **Harold Godwinson**, Earl of Wessex.', { w: 710, size: 27, tab: '6 JANUARY 1066', tabCol: '#0F766E', stroke: HST.emerald, boldFill: '#FFE45C' });

  // 3. Showpiece: Four Claimants Scoreboard (720 x 470)
  const boardG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, boardG);
  T(boardG, 0, -190, 'FOUR CLAIMANTS TO THE THRONE (1066)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const cData = [
    ['1. HAROLD GODWINSON', 'Earl of Wessex · Chosen by Witan & dying king’s wish', HST.emerald, 'ENGLISH'],
    ['2. WILLIAM OF NORMANDY', 'Edward’s cousin link · 1051 promise & 1064 sacred oath', HST.sky, 'NORMAN'],
    ['3. HARALD HARDRADA', 'King of Norway · Old c. 1040 Magnus–Harthacnut deal', HST.rose, 'VIKING'],
    ['4. EDGAR ÆTHELING', 'Great-nephew (~14) · Royal prince (Ætheling), no army', HST.amber, 'BLOOD'],
  ];
  const cRows = cData.map(([name, desc, col, tag], i) => {
    const r = G(boardG); tr(r, 0, -124 + i * 96);
    E('rect', { x: -334, y: -38, width: 668, height: 78, rx: 14, fill: 'rgba(42,30,64,0.9)', stroke: col, 'stroke-width': 3 }, r);
    const tg = chip(r, tag, { size: 19, h: 34, fill: col, color: '#140E21', padX: 14 });
    tr(tg, 265, 0);
    T(r, -312, -4, name, { size: 23, weight: 800, fill: col });
    T(r, -312, 25, desc, { size: 20, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  // 4. William's road-to-crisis timeline (hstTimeline with short dates!)
  const willTl = hstTimeline(d.fg, 'WILLIAM’S EVIDENCE (NORMAN SOURCES)', [
    ['Kinship', 'Edward’s mother **Emma** was William’s great-aunt'],
    ['1051', 'Claimed **promise** of the crown from Edward'],
    ['1064', 'Harold’s **oath on holy relics** to back William'],
    ['6 Jan', 'Harold crowned — seen as an **oath-breaker**'],
  ], { w: 720, stroke: HST.sky });

  // 5. Verbatim Anglo-Saxon Chronicle 1066 quote
  const quoteBox = hstQuote(d.fg, {
    w: 710, size: 27,
    text: 'Earl Harold succeeded to the kingdom of England, as the king had granted it to him, and as he had been chosen for it.',
    who: 'Anglo-Saxon Chronicle',
    when: '1066 entry (modern trans.)',
  });

  // 6. Source split comparison
  const splitComp = hstCompare(d.fg,
    { title: 'ENGLISH SOURCES', body: 'Written by English monks\nStress **Edward’s deathbed wish** and the **Witan’s choice**', col: HST.emerald },
    { title: 'NORMAN SOURCES', body: 'Written mostly **after 1066**\nStress the **1051 promise** and Harold’s **1064 sacred oath**', col: HST.sky },
    { w: 710 }
  );

  // 7. Tostig family trouble
  const tostigCard = hstCard(d.fg, '**FAMILY PROBLEM: TOSTIG (1065)**\nHarold’s brother **Tostig** was driven out as Earl of Northumbria in **1065**.\nHarold didn’t back him — so Tostig allied with **Harald Hardrada**!', { w: 700, size: 27, tab: 'DANGEROUS ALLY', tabCol: '#BE123C', stroke: HST.rose, boldFill: '#FFE45C' });

  // 8. Exam walkthrough card
  const examCard = hstCard(d.fg, '**4-MARK “EXPLAIN WHY” MODEL**\n• **Harold:** Witan’s choice + Edward’s deathbed wish (English rule)\n• **William:** 1051 promise + 1064 sacred oath on holy relics\n• **Link:** Different rules of legitimacy clashed → **armies decided!**', { w: 720, size: 25, tab: 'EXAM TIP · 4 MARKS', tabCol: '#6D28D9', stroke: HST.gold, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { tick: { x: 225, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('witan') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('claimants') - 0.05, { set: 'stage', cast: { arjun: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('william') - 0.05, { set: 'stage', cast: { scroll: { x: 225, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 235, y: 460, s: 1.0, mood: 'neutral' } } })
    .shot(at('split') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tostig') - 0.05, { conf: 'arjun', cast: { arjun: { x: 235, y: 465, s: 1.0, mood: 'shock' } } })
    .shot(at('exam') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(deathCard, at('death') + 0.05, end('death') + 0.15, 775, 365);
  d.pop(witanCard, at('witan') + 0.05, end('witan') + 0.15, 775, 365);
  d.pop(boardG, at('claimants') + 0.05, end('claimants') + 0.15, 780, 390);
  d.pop(willTl, at('william') + 0.05, end('william') + 0.15, 780, 385);
  d.pop(quoteBox, at('quote') + 0.05, end('quote') + 0.15, 780, 375);
  d.pop(splitComp, at('split') + 0.05, end('split') + 0.15, 780, 375);
  d.pop(tostigCard, at('tostig') + 0.05, end('tostig') + 0.15, 780, 370);
  d.pop(examCard, at('exam') + 0.05, end('exam') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    cRows.forEach((r, i) => op(r, P(t, mid('claimants', 0.05 + i * 0.2), 0.35, pop)));
    willTl.step(1 + 3.2 * P(t, at('william') + 0.15, Math.max(2.5, end('william') - at('william') - 0.4), linear));
  };
});
