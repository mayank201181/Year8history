/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Tudor Memory Hooks banner + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll'); d.who('quill');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**4** Tudor memory hooks to lock in the facts\n**6** classic exam traps that cost students easy marks!', { w: 660, size: 30, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -184, '4 TUDOR MEMORY HOOKS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. H M P R', '“Heirs Make Popes Rage” (Heir, Money, Power, Religion)', HST.sky],
    ['2. Four Thomases', 'Wolsey Fell, Cromwell Fixed, Cranmer Freed, More Refused', HST.gold],
    ['3. Six Wives Order', 'A Bold Sailor Crossed Heavy Pacific (Aragon → Parr)', HST.emerald],
    ['4. Six Wives Fates', 'Divorced (annulled), beheaded, died; divorced, beheaded, survived', HST.rose],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -104 + i * 92);
    E('rect', { x: -324, y: -34, width: 648, height: 72, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -4, hd, { size: 21, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 690, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Saying Henry VIII won the Battle of Bosworth in 1485.', '**Henry VII** won Bosworth (**1485**); **Henry VIII** inherited peacefully (**1509**)!', HST.sky);
  const cT2 = mkTrap(2, 'Writing that Henry VIII became a Protestant.', 'He broke with the Pope but kept most **Catholic beliefs** (like the Mass)!', HST.crimson);
  const cT3 = mkTrap(3, 'Saying modern “divorce” or giving only one motive for Rome.', 'Say **annulment**, and link **Heir, Money, Power & Religion (HMPR)**!', HST.gold);
  const cT4 = mkTrap(4, 'Confusing the four Thomases, or calling Charles V Catherine’s father/brother.', 'Keep the 4 Thomases distinct — and **Charles V** was Catherine’s **nephew**!', HST.violet);
  const cT5 = mkTrap(5, 'Just retelling the six wives instead of answering about power/succession.', 'Link wives to **succession & court power** — and keep Annes/Catherines straight!', HST.amber);
  const cT6 = mkTrap(6, 'Taking commissioners’ reports or Holbein portraits at face value.', 'Always check **NOP provenance** and ask **useful FOR what**!', HST.emerald);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.20), 0.26, pop)));
    const stOn = t >= mid('t6', 0.56);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.56), 0.38, linear)); }
  };
});
