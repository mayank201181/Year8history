/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks board + 6 numbered Exam Trap cards popping sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll'); d.who('quill');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in Hitler’s Rise to Power\n**6** classic exam traps that cost easy marks!', { w: 670, size: 30, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks board ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -172, '3 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. A dozen, a hundred, largest, dip, high', 'Nazi seats: 12 (28) → 107 (30) → 230 (Jul 32) → 196 (Nov 32) → 288 (Mar 33)', HST.sky],
    ['2. Fat Elephants Eat Ugly Purple Nuts Hungrily', 'Fire · Election · Enabling Act · Unions · Parties · Long Knives · Hindenburg', HST.rose],
    ['3. The Five Ws (Why Hitler rose)', 'Weimar weaknesses · Wall Street · Words · Worry (Communism) · Wheeler-dealing', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -90 + i * 114);
    E('rect', { x: -322, y: -44, width: 644, height: 92, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -8, hd, { size: 21, weight: 800, fill: col });
    T(r, -300, 24, bd, { size: 15.5, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Saying Hitler won a majority, took power in 1923, or became Führer in Jan 1933.', '**1923 Putsch failed** · **Appointed Chancellor 30 Jan 1933** (peak ~37%) · **Führer Aug 1934**!', HST.sky);
  const cT2 = mkTrap(2, 'Scrambling the 1933–34 consolidation steps.', '**Reichstag Fire** (Feb 33) → **Enabling Act** (Mar 33) → **Long Knives** (Jun 34) → **Hindenburg dies** (Aug 34)!', HST.gold);
  const cT3 = mkTrap(3, 'Confusing the SA and SS, or the targets of the Night of the Long Knives.', '**SA** = Röhm’s Brownshirts (purged Jun 34) · **SS** = Himmler’s elite running camps!', HST.rose);
  const cT4 = mkTrap(4, 'Saying “the unemployed elected Hitler” or votes rose non-stop.', 'Many jobless backed Communists; Nazis peaked among middle-class/rural Protestants & **fell to 196** in Nov 32!', HST.amber);
  const cT5 = mkTrap(5, 'Taking propaganda posters or rally photos at face value.', 'Always check **purpose (NOP)** & cite **Goebbels**, flights, rallies, and radio!', HST.teal);
  const cT6 = mkTrap(6, 'Writing one-sided “how far” essays or unlinked lists of causes.', 'Weigh **both sides**, **link** crisis + weak government + leadership, & give a clear judgement!', HST.violet);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.22), 0.26, pop)));
    const stOn = t >= mid('t6', 0.48);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.48), 0.36, linear)); }
  };
});
