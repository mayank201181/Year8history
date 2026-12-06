/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks (LIPS, Lazy Pandas Find Leaves Crunchy, Old CCHI) + 5 numbered Exam Trap
   cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll'); d.who('quill');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in Mao’s China\n**5** classic exam traps that cost easy marks!', { w: 660, size: 30, tab: 'RECAP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks panel ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -352, y: -230, width: 704, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -182, '3 MEMORY HOOKS FOR MAO’S CHINA', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. L · I · P · S  (1949 Civil War)', 'Land reform · Inflation · Peasant support · Sino-Japanese War', HST.emerald],
    ['2. Lazy Pandas Find Leaves Crunchy', '1950 Land → 53 Plan → 56–57 Flowers → 58 Leap → 66 Cultural Rev', HST.sky],
    ['3. Old C · C · H · I  (Cats Can Hide Inside)', 'Four Olds: Customs, Culture, Habits, Ideas', HST.rose],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -92 + i * 116);
    E('rect', { x: -322, y: -46, width: 644, height: 92, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -10, hd, { size: 22, weight: 800, fill: col });
    T(r, -300, 26, bd, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 5 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => hstCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 690, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || HST.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Saying Mao led 1911, won an election, or confusing GMD & CCP.', '**Sun Yat-sen** led 1911 (Mao was 17); **GMD (Chiang)** vs **CCP (Mao)**; won by **civil war**!', HST.sky);
  const cT2 = mkTrap(2, 'Calling the Long March a victory or only telling its story.', 'It was a **1-in-10 retreat** — explain how **Zunyi (1935)** & legend raised Mao!', HST.gold);
  const cT3 = mkTrap(3, 'Explaining 1949 using only CCP strengths (or only GMD flaws).', 'Weigh **BOTH sides**: GMD war losses/inflation + CCP land reform/discipline!', HST.emerald);
  const cT4 = mkTrap(4, 'Blaming the Great Famine only on weather, or stating an exact toll.', 'Explain **policy, false reports & fear**; state an **estimate: 15–45 million (~30m)**!', HST.rose);
  const cT5 = mkTrap(5, 'Muddling 1958–62 with 1966–76, or skipping NOP & enquiry links.', '**Great Leap (58–62)** ≠ **Cultural Rev (66–76)**; use **NOP** & link **crisis, weak govt, leadership**!', HST.violet);

  const readyStamp = hstStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.25, 775, 335);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.22), 0.26, pop)));
    const stOn = t >= mid('t5', 0.50);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t5', 0.50), 0.38, linear)); }
  };
});
