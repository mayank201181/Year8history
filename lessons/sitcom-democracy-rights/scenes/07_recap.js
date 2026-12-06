/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks banner + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick'); d.who('quill');

  const introCard = hstCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** memory hooks to lock in 2,500 years of dates\n**6** classic exam traps that cost students easy marks!',
    { w: 660, size: 29, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -180, '4 MEMORY HOOKS TO REMEMBER', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. L · L · P (Locke)', 'Life, Liberty, Property (Jefferson swapped in Happiness)', HST.gold],
    ['2. Very Sensible People Pay Equal Yearly', 'Chartists’ 6 points (5 became law; Yearly never did!)', HST.sky],
    ['3. 32 – 67 – 84, then 18 – 28 – 69', 'Britain’s voting Acts: slow men’s Acts → 1918/28/69 leap', HST.violet],
    ['4. 48 – 55 – 59 – 63 – 65', 'Singapore: 6 seats · Rendel · Self-rule · Merger · Independence', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -110 + i * 92);
    E('rect', { x: -318, y: -38, width: 636, height: 76, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -6, hd, { size: 22, weight: 800, fill: col });
    T(r, -298, 22, bd, { size: 18, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 690, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Saying everyone voted in Athens or 1215 Magna Carta.', 'Athens = **~1 in 10** (adult male citizens); 1215 = **barons & free men**, not peasants!', HST.gold);
  const cT2 = mkTrap(2, 'Confusing 1807 & 1833, or Oliver & Thomas Cromwell.', '**1807** = slave **trade**; **1833** = **slavery**! **Oliver (1650s)** ≠ Thomas (1530s)!', HST.amber);
  const cT3 = mkTrap(3, 'Writing “everyone could vote” after a Reform Act.', 'Name group + share: **1832** (~7%, middle-class men), **1918** (women **30+**), **1928** (equal **21**)!', HST.sky);
  const cT4 = mkTrap(4, 'Describing only the event for turning points or rate of change.', 'Show **BEFORE & AFTER** for turning points; use **slow, gradual, or sudden** for rate!', HST.violet);
  const cT5 = mkTrap(5, 'Calling the 1948 UDHR a law, or treating pledges as reality.', 'UDHR = **declaration (not binding)**; pledges show **aims and ideals**, not proof!', HST.rose);
  const cT6 = mkTrap(6, 'Calling 1959 independence, or arguing modern party politics.', '**1959** = **self-government**, **1965** = **independence**! Stay strictly **factual & neutral**!', HST.emerald);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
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
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 340);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.16), 0.24, pop)));
    const stOn = t >= mid('t6', 0.48);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.48), 0.38, linear)); }
  };
});
