/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his "One-Size-Fits-All Dictator Recipe" board with three big myths;
   Arjun, Tick and Scroll dismantle each myth; Ms Patel frames the Term 2 finale;
   Archive Fever Ep 10 Title Card with 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 10: Why Do Dictatorships Rise?'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Showpiece: Quill's "One-Size-Fits-All Dictator Recipe" Disaster Board */
  const posterG = G(d.fg);
  E('rect', { x: -340, y: -232, width: 680, height: 464, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, posterG);
  E('rect', { x: -320, y: -214, width: 640, height: 56, rx: 12, fill: '#7F1D1D' }, posterG);
  T(posterG, 0, -176, 'QUILL’S DICTATOR RECIPE  (100% SIMPLE!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1 (top): >50% election myth
  const p1 = G(posterG); tr(p1, 0, -82);
  E('rect', { x: -312, y: -56, width: 624, height: 112, rx: 14, fill: '#FEE2E2', stroke: '#DC2626', 'stroke-width': 3 }, p1);
  T(p1, -288, -18, 'MYTH 1: ROUTE TO POWER', { size: 19, weight: 800, fill: '#991B1B' });
  T(p1, -288, 16, '“Hitler, Mao & Pol Pot were all elected by over 50%!”', { size: 22, weight: 800, fill: '#1E293B', font: FB });
  T(p1, -288, 42, '(Just win half the ballots — easy!)', { size: 18, weight: 600, fill: '#7F1D1D', font: FB });
  const x1 = cross(p1, 34, '#DC2626'); tr(x1, 260, 0);

  // Panel 2 (bottom-left): Famous speaker myth
  const p2 = G(posterG); tr(p2, -158, 92);
  E('rect', { x: -154, y: -96, width: 308, height: 192, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, p2);
  T(p2, 0, -60, 'MYTH 2: STYLE', { size: 19, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(p2, 0, -20, '“All 3 were loud,', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p2, 0, 12, 'famous speakers!”', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p2, 0, 56, '(Even Pol Pot?!)', { size: 18, weight: 700, anchor: 'middle', fill: '#B45309', font: FB });
  const x2 = cross(p2, 32, '#DC2626'); tr(x2, 108, -50);

  // Panel 3 (bottom-right): Same ideology + scrambled dates
  const p3 = G(posterG); tr(p3, 158, 92);
  E('rect', { x: -154, y: -96, width: 308, height: 192, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, p3);
  T(p3, 0, -60, 'MYTH 3: IDEOLOGY & DATES', { size: 18, weight: 800, anchor: 'middle', fill: '#075985' });
  T(p3, 0, -20, '“Same ideology!”', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p3, 0, 18, '1975 → 1933 → 1949', { size: 22, weight: 800, anchor: 'middle', fill: '#DC2626' });
  T(p3, 0, 56, '(Order doesn’t matter!)', { size: 18, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  const x3 = cross(p3, 32, '#DC2626'); tr(x3, 108, -50);

  const voteStamp = hstStamp(d.fg, 'NEVER A MAJORITY!', '#EF4444');
  const dateCard = hstCard(d.fg, '**33 – 49 – 75 : H, M, P**\n• **Hitler** (Germany) — **1933**\n• **Mao** (China) — **1949**\n• **Pol Pot** (Cambodia) — **1975**\nAlphabetical order matches date order!', { w: 640, size: 27, tab: 'DATE HOOK', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const mythCard = hstCard(d.fg, '**TWO MORE MYTHS BUSTED!**\n• **Pol Pot** stayed hidden behind faceless **Angkar**\n• **Nazism** (race, nation) & **Communism** (class) were **bitter enemies** — NOT the same ideology!', { w: 660, size: 26, tab: 'FACT CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**TERM 2 SYNTHESIS: 3 DICTATORS, 3 COUNTRIES**\n• **Adolf Hitler** (Germany) · **Mao Zedong** (China) · **Pol Pot** (Cambodia)\nTesting where **crisis**, **weak government**, and **leadership** meet.', { w: 680, size: 26, tab: 'BIG ENQUIRY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**OUR 6-SCENE INVESTIGATION:**\n**1.** Spectrum   **2.** Crisis   **3.** Weak Gov & Pipeline\n**4.** Leadership   **5.** Control & Human Cost   **6.** Judging Causes', { w: 680, size: 25, tab: 'ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('recipe') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('votes') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('dates') - 0.05, { conf: 'tick', cast: { tick: { x: 260, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('myths') - 0.05, { conf: 'scroll', cast: { scroll: { x: 260, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('recipe') + 0.1, 2.8);
  d.lower('arjun', at('votes') + 0.1, 2.8);
  d.lower('tick', at('dates') + 0.1, 2.8);
  d.lower('scroll', at('myths') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 3.0);
  d.shake(at('votes') + 0.12, 8);
  d.shake(at('dates') + 0.08, 9);

  d.pop(loc, at('open') + 0.08, end('open') + 0.25, 600, 565);
  d.pop(dateCard, at('dates') + 0.06, end('dates') + 0.2, 785, 365);
  d.pop(mythCard, at('myths') + 0.06, end('myths') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.06, end('patel') + 0.2, 775, 360);
  d.pop(roadCard, at('roadmap') + 0.06, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const pVis = win(t, at('recipe') - 0.05, end('votes') + 0.22, 0.22);
    op(posterG, pVis);
    if (pVis > 0) {
      tr(posterG, 775, 385, 0.88);
      op(x1, P(t, mid('votes', 0.16), 0.25, pop));
      op(x2, P(t, mid('votes', 0.50), 0.25, pop));
      op(x3, P(t, mid('votes', 0.72), 0.25, pop));
    }
    const stOn = t >= mid('votes', 0.24) && t <= end('votes') + 0.2;
    op(voteStamp, stOn ? 1 : 0);
    if (stOn) { tr(voteStamp, 775, 108, 0.88); voteStamp.set(P(t, mid('votes', 0.24), 0.38, linear)); }
  };
});
