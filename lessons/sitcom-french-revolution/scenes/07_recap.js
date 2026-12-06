/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks banner (Pray Fight Pay, BREAD, Every Tired Baker Gets Flour Delivered Weekly)
   + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('quill'); d.who('scroll'); d.who('tick');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in dates & causes\n**6** classic French Revolution exam traps to dodge!', { w: 660, size: 30, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -174, '3 MEMORY HOOKS TO LOCK IT IN', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. PRAY, FIGHT, PAY', 'Clergy (1st), Nobility (2nd), Third Estate (~97% paid taxes!)', HST.sky],
    ['2. B · R · E · A · D', 'Bad harvest, Royal debt, Enlightenment, America, Divided estates', HST.amber],
    ['3. EVERY TIRED BAKER…', '…Gets Flour Delivered Weekly (May–Oct 1789 order!)', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -82 + i * 116);
    E('rect', { x: -322, y: -44, width: 644, height: 92, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -298, -8, hd, { size: 24, weight: 800, fill: col });
    T(r, -298, 28, bd, { size: 19, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 695, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Repeating cake myths or claiming hundreds freed from the Bastille.', 'No proof of cake quote; Bastille held **7 prisoners** (crowd wanted **gunpowder**)!', HST.rose);
  const cT2 = mkTrap(2, 'Calling the Third Estate all poor, or listing causes with no links.', 'Include the rich **bourgeoisie**, and **link** debt → tax refusal → Estates-General!', HST.gold);
  const cT3 = mkTrap(3, 'Putting Louis XVI’s execution before the French Republic.', '**Republic (Sep 1792)** came 4 months **before** execution (**21 Jan 1793**)!', HST.sky);
  const cT4 = mkTrap(4, 'Calling the Terror’s toll exact or claiming victims were mostly nobles.', 'Say **about 17,000 official executions** (full toll debated); **>50%** peasants & workers.', HST.crimson);
  const cT5 = mkTrap(5, 'Muddling 1789 Rights of Man with 1791 Rights of Woman, or slavery.', '**De Gouges (1791)**; slavery abolished 1794, restored **1802**, Haiti **1804**, ended **1848**.', HST.violet);
  const cT6 = mkTrap(6, 'Writing “a bit of both” with no judgement on “how far” essays.', 'Ask **change for whom?** and split **legal equality** from **political liberty**!', HST.emerald);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.22), 0.26, pop)));
    const stOn = t >= mid('t6', 0.48);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.48), 0.38, linear)); }
  };
});
