/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks banner + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll'); d.who('quill');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in all three case studies\n**6** classic exam traps that cost students easy marks!', { w: 670, size: 29, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -350, y: -228, width: 700, height: 456, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -178, '3 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. Cracks Widen, Leaders Enter', 'Crisis → Weak government → Leadership → Entry to power', HST.sky],
    ['2. 33 – 49 – 75 : H, M, P', 'Hitler 1933 · Mao 1949 · Pol Pot 1975 (alphabetical = date order!)', HST.gold],
    ['3. Tough Rulers Impose Power on Youth', 'Terror · Removing rivals · Ideology · Propaganda · Youth', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -320, y: -44, width: 640, height: 92, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -298, -8, hd, { size: 23, weight: 800, fill: col });
    T(r, -298, 24, bd, { size: 18.5, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 695, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Saying Hitler won a majority, or Mao & Pol Pot rose the same way.', 'Hitler peaked at **37.3%** (appointed **30 Jan 1933**); Mao & Pol Pot won **civil wars**!', HST.sky);
  const cT2 = mkTrap(2, 'Claiming crisis automatically produces a dictatorship.', 'Crisis was **necessary, not sufficient** — **Britain & the USA** stayed democratic!', HST.amber);
  const cT3 = mkTrap(3, 'Thinking all dictators are charismatic, or mixing Nazism & Communism.', '**Pol Pot** hid behind **Angkar** (with an **a**!); Nazism & Communism were bitter enemies!', HST.rose);
  const cT4 = mkTrap(4, 'Mixing up dates or writing only about Hitler.', 'Use **33 – 49 – 75: H, M, P** and compare **all three** case studies!', HST.gold);
  const cT5 = mkTrap(5, 'Telling life stories, using vague claims, or listing unlinked factors.', 'Give **precise figures** (~6m jobless, 1937, 1969–73) and **link** the chain!', HST.violet);
  const cT6 = mkTrap(6, 'Repeating your intro without a criterion, or careless tone on atrocities.', 'Weigh with a **criterion**, and write about atrocities soberly as **crimes**!', HST.emerald);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 345);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.26), 0.26, pop)));
    const stOn = t >= mid('t6', 0.46);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.46), 0.38, linear)); }
  };
});
