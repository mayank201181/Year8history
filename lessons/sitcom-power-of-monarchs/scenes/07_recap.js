/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks panel + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('quill'); d.who('scroll'); d.who('tick');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in the whole topic\n**6** classic exam traps that cost students easy marks!', { w: 660, size: 30, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -352, y: -225, width: 704, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -176, '3 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. SOURCES OF LEGITIMACY', 'Born, Chosen, Conquered, Crowned — by God’s will', 'Blood · Chosen · Conquest · Church coronation · Divine Right', HST.sky],
    ['2. SIX TOOLS OF CONTROL',  'Can Lords Lose The Crown, Please?', 'Castles · Land/patronage · Law · Taxes · Church · Propaganda', HST.gold],
    ['3. FIVE LIMITS ON POWER',  'Big Popes Rarely Make Peace', 'Barons · Popes · Rebellions · Magna Carta · Parliament', HST.rose],
  ].map(([tag, hook, exp, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -322, y: -48, width: 644, height: 96, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -20, tag, { size: 17, weight: 800, fill: col });
    T(r, -300, 10, hook, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, -300, 36, exp, { size: 16, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 690, size: 27, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Writing 3 mini-stories or narrating William at Pevensey.', 'Compare **factor by factor** with **PEEL** using multiple kings!', HST.sky);
  const cT2 = mkTrap(2, 'Writing “the Church mattered” with zero evidence.', 'Cite the **papal banner**, **Hubert Walter**, or **1534 Act of Supremacy**!', HST.gold);
  const cT3 = mkTrap(3, 'Ending your essay with “all the factors were important”.', 'Write a **substantiated judgement** backed by a clear **criterion**!', HST.emerald);
  const cT4 = mkTrap(4, 'Mixing up the two Arthurs!', '**Arthur of Brittany** = John’s nephew (**1203**); **Prince Arthur** = Henry’s brother (**1502**)!', HST.amber);
  const cT5 = mkTrap(5, 'Treating Sang Nila Utama (1299) as fact — or Henry VIII as unstoppable.', 'Treat 1299 as **legend** (lineage claim), and cite the **1525 Amicable Grant**!', HST.violet);
  const cT6 = mkTrap(6, 'Mixing up key dates in your essay!', '**Magna Carta 1215** (not 1216) · **Supremacy 1534** (not 1536) · **Bosworth 1485** (not 1509)!', HST.rose);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.10 + i * 0.24), 0.28, pop)));
    const stOn = t >= mid('t6', 0.56);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.56), 0.38, linear)); }
  };
});
