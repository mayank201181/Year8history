/* Scene 1: Democracy vs dictatorship.
   Showpiece: Animated Democracy -> Authoritarian -> Totalitarian Spectrum board with Germany's
   1919 -> 1930-32 -> 1933-34 slide, Lincoln 1863 verbatim quote, Fake Democracy traps,
   Communism vs Fascism/Nazism comparison, 5 Shared Tools grid, and 4-mark exam walkthrough. */
scene('spectrum', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('arjun');

  /* 1. Core question ('core') */
  const coreCard = hstCard(d.fg, '**THE BIG QUESTION OF GOVERNMENT:**\nWho holds power — and **can they be removed?**\n\n**Democracy:** power from the people · free, fair elections with real choice · rights · rule of law.', { w: 690, size: 26, tab: 'KEY IDEA', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 2. Lincoln verbatim quote ('lincoln') */
  const lincQ = hstQuote(d.fg, {
    text: '“…government of the people, by the people, for the people, shall not perish from the earth.”',
    who: 'Abraham Lincoln, Gettysburg Address',
    when: '1863',
    w: 690, size: 28,
  });

  /* 3. Showpiece: Animated Democracy -> Authoritarian -> Totalitarian Spectrum ('spec' + 'slide') */
  const specG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, specG);
  T(specG, 0, -186, 'THE SPECTRUM OF GOVERNMENT', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(specG, -325, -148, '← More freedom & choice', { size: 19, weight: 700, fill: '#86EFAC', font: FB });
  T(specG, 325, -148, 'More state control →', { size: 19, weight: 700, anchor: 'end', fill: '#FCA5A5', font: FB });

  const zones = [
    ['DEMOCRACY', '#14532D', HST.emerald, ['Free, fair elections', 'Protected rights', 'Voted out peacefully']],
    ['AUTHORITARIAN', '#78350F', HST.amber, ['Opposition crushed', 'Censorship used', 'Some private life left']],
    ['TOTALITARIAN', '#7F1D1D', HST.crimson, ['One party & ideology', 'Terror & propaganda', 'Controls even thoughts']],
  ].map(([hd, fill, col, pts], i) => {
    const g = G(specG); tr(g, -220 + i * 220, -28);
    E('rect', { x: -102, y: -96, width: 204, height: 192, rx: 14, fill, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -58, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    pts.forEach((pt, k) => T(g, 0, -14 + k * 34, pt, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  // Autocracy note during 'spec', Germany slide bar during 'slide'
  const autoNote = G(specG); tr(autoNote, 0, 148);
  E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: HST.sky, 'stroke-width': 3 }, autoNote);
  T(autoNote, 0, -10, '**Dictatorship:** rulers cannot be voted out', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(autoNote, 0, 24, '**Autocracy:** one person holds unlimited power (e.g. a medieval king)', { size: 19, weight: 600, anchor: 'middle', fill: '#E2E8F0', boldFill: '#38BDF8', font: FB });

  const slideTrack = G(specG); tr(slideTrack, 0, 148);
  E('rect', { x: -322, y: -56, width: 644, height: 112, rx: 14, fill: '#1E1630', stroke: HST.gold, 'stroke-width': 3 }, slideTrack);
  T(slideTrack, 0, -28, 'GERMANY SLIDES RIGHT IN JUST FOUR YEARS:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -240, y1: 12, x2: 240, y2: 12, stroke: '#94A3B8', 'stroke-width': 6, 'stroke-linecap': 'round' }, slideTrack);
  [[-220, '1919–30', 'Weimar', HST.emerald], [0, '1930–32', 'Art. 48 decrees', HST.amber], [220, '1933–34', 'Enabling Act', HST.crimson]].forEach(([x, yr, lb, col]) => {
    E('circle', { cx: x, cy: 12, r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, slideTrack);
    T(slideTrack, x, 42, `${yr} · ${lb}`, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  const sliderDot = G(slideTrack);
  E('circle', { r: 22, fill: glow('#FFE45C'), opacity: 0.7 }, sliderDot);
  E('polygon', { points: '0,-18 -11,-2 11,-2', fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, sliderDot);

  /* 4. Fake Democracy Trap ('trap') */
  const trapG = G(d.fg);
  E('rect', { x: -350, y: -222, width: 700, height: 444, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.rose, 'stroke-width': 4 }, trapG);
  T(trapG, 0, -174, 'TRICKY TESTS: NOT REAL DEMOCRACIES!', { size: 26, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const tBoxes = [
    ['EMERGENCY DECREES (ARTICLE 48)', 'Democracies can have emergency powers — ONLY if **temporary and checked**! In 1930–32, decrees bypassed parliament.', HST.amber],
    ['ONE-CANDIDATE BALLOTS & CONSTITUTIONS', 'Nazi Germany held a **Nov 1933** election (only Nazis on the ballot) and Democratic Kampuchea had a **1976** constitution — zero real choice!', HST.crimson],
  ].map(([hd, bd, col], i) => {
    const g = G(trapG); tr(g, 0, -64 + i * 168);
    E('rect', { x: -316, y: -68, width: 632, height: 136, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, -294, -30, hd, { size: 21, weight: 800, fill: col });
    const ls = hstWrap(bd, 20, 588, FB, 600);
    ls.forEach((l, k) => T(g, -294, 4 + k * 28, l, { size: 20, weight: 600, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB }));
    return g;
  });

  /* 5. Ideologies Comparison ('ideol') */
  const ideolComp = hstCompare(d.fg,
    { title: 'COMMUNISM (Mao, Pol Pot)', body: 'Aims to abolish **private property** and **class differences**.\n\nIn practice: rule by one **Communist Party** claiming to act for workers & peasants.', col: HST.crimson },
    { title: 'FASCISM & NAZISM (Hitler)', body: '**Fascism:** nation above individual; glorifies a strong leader.\n\n**Nazism** added extreme **racism** and **antisemitism**.', col: HST.sky },
    { w: 710 }
  );
  const enemyChip = chip(d.fg, 'BITTER ENEMIES — NOT THE SAME IDEOLOGY!', { size: 24, fill: '#7F1D1D', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 6. Five Shared Tools ('tools') */
  const toolsG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, toolsG);
  T(toolsG, 0, -184, '5 SHARED TOOLS OF DICTATORSHIPS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const toolRows = [
    ['1. One-party state', 'Only one political party allowed; all others banned.', HST.sky],
    ['2. Propaganda', 'Spreading the regime’s one-sided message everywhere.', HST.gold],
    ['3. Censorship', 'Silencing or banning every rival newspaper, book or view.', HST.amber],
    ['4. Cult of personality', 'Presenting the leader as heroic, almost superhuman.', HST.violet],
    ['5. Terror', 'Secret police, prisons and camps to crush resistance.', HST.crimson],
  ].map(([hd, bd, col], i) => {
    const r = G(toolsG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -318, y: -30, width: 636, height: 62, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -2, hd, { size: 21, weight: 800, fill: col });
    T(r, -298, 22, bd, { size: 18, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 7. 4-Mark Exam Tip ('exam') */
  const examCard = hstCard(d.fg, '**4-MARK MODEL: TWO TOTALITARIAN FEATURES**\n• **Feature 1 + Example:** One-party state — Nazis banned all other parties in **July 1933**.\n• **Feature 2 + Example:** Terror — **Red Guards** attacked ‘bourgeois’ targets from **1966**.\n**Avoid:** features democracies also have (e.g. holding elections)!', { w: 695, size: 24, tab: 'EXAM WALKTHROUGH', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('lincoln') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('spec') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('trap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.06, mood: 'annoyed' } } })
    .shot(at('slide') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('ideol') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('tools') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('exam') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(coreCard, at('core') + 0.06, end('core') + 0.2, 775, 365);
  d.pop(lincQ, at('lincoln') + 0.06, end('lincoln') + 0.2, 775, 365);
  d.pop(trapG, at('trap') + 0.06, end('trap') + 0.2, 785, 375);
  d.pop(ideolComp, at('ideol') + 0.06, end('ideol') + 0.2, 775, 340);
  d.pop(enemyChip, mid('ideol', 0.55), end('ideol') + 0.2, 775, 572);
  d.pop(toolsG, at('tools') + 0.06, end('tools') + 0.2, 775, 385);
  d.pop(examCard, at('exam') + 0.06, end('exam') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Spectrum panel visible during 'spec' AND again during 'slide'
    const s1 = win(t, at('spec') - 0.05, end('spec') + 0.18, 0.2);
    const s2 = win(t, at('slide') - 0.05, end('slide') + 0.18, 0.2);
    const sv = Math.max(s1, s2);
    op(specG, sv);
    if (sv > 0) {
      tr(specG, 775, 385, 0.97);
      const isSlide = t >= at('slide') - 0.08;
      zones.forEach((z, i) => op(z, isSlide ? 1 : P(t, mid('spec', 0.08 + i * 0.22), 0.28, pop)));
      op(autoNote, isSlide ? 0 : P(t, mid('spec', 0.06), 0.25, linear));
      op(slideTrack, isSlide ? 1 : 0);
      if (isSlide) {
        const p = P(t, mid('slide', 0.14), Math.max(0.6, (end('slide') - at('slide')) * 0.62), ease);
        tr(sliderDot, lerp(-220, 220, p), 12);
      }
    }
    tBoxes.forEach((b, i) => op(b, P(t, mid('trap', 0.08 + i * 0.32), 0.28, pop)));
    toolRows.forEach((r, i) => op(r, P(t, mid('tools', 0.06 + i * 0.13), 0.24, pop)));
  };
});
