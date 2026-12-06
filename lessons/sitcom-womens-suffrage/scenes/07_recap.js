/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks banner + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('quill'); d.who('tick'); d.who('scroll');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in Votes for Women\n**6** classic exam traps that cost students easy marks!', { w: 660, size: 30, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -180, '3 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. SuffraGETTE vs SuffraGIST', 'SuffraGETTEs tried to GET the vote by force; suffraGISTs gave the GIST politely!', HST.violet],
    ['2. The 2 in 1928 → 21', '1928 = equal voting at 21 (1918 = women 30+ with property only!).', HST.sky],
    ['3. Green, White, Violet', '“Give Women Votes” — handy hook for WSPU colours (purple, white, green).', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -318, y: -44, width: 636, height: 92, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -10, hd, { size: 22, weight: 800, fill: col });
    hstWrap(bd, 18, 590, FB, 600).forEach((l, k) => T(r, -298, 18 + k * 22, l, { size: 18, weight: 600, fill: '#F1F5F9', font: FB }));
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 690, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Mixing up suffragists and suffragettes, or saying WSPU started it.', '**Suffragists** = peaceful NUWSS (Fawcett, 1866 roots); **Suffragettes** = militant WSPU (Pankhurst, 1903).', HST.violet);
  const cT2 = mkTrap(2, 'Saying all women got the vote in 1918 (or forgetting men).', '**1918**: women **30+ with property** + **all men 21+**. Equal at **21** = **1928**!', HST.sky);
  const cT3 = mkTrap(3, 'Calling 1918 a simple “reward for war work”.', 'Young **munitions workers (<30)** couldn’t vote — war was mainly an **opportunity**!', HST.amber);
  const cT4 = mkTrap(4, 'Telling Emily Wilding Davison’s 1913 death as certain suicide.', 'Always note historians **debate her intentions** (return ticket + newsreel).', HST.rose);
  const cT5 = mkTrap(5, 'Saying only men opposed suffrage, or biased postcards are useless.', '**Mary Ward** & 1908 League opposed it; biased cards reveal **opponents’ fears**!', HST.gold);
  const cT6 = mkTrap(6, 'Writing only one factor, or listing methods without why.', '**Weigh & link** factors, explain **why**, and reach a clear judgement!', HST.emerald);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.24), 0.28, pop)));
    const stOn = t >= mid('t6', 0.46);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.46), 0.38, linear)); }
  };
});
