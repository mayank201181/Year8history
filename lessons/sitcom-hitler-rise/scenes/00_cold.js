/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his 'HOW HITLER WON 1933' revision board packed with 3 classic Year 8 myths
   (won over 50% of votes, seized power in 1923, became Führer on 30 Jan 1933).
   Arjun & Tick fact-check every myth; Scroll introduces the 1928->1933->1934 arc;
   Ms Patel frames the enquiry & sober study of persecution; Ep 7 Title Card with all 5 cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, "Episode 7: Hitler's Rise to Power"), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's 3-Myth Revision Board */
  const boardG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, boardG);
  E('rect', { x: -325, y: -210, width: 650, height: 54, rx: 12, fill: '#7F1D1D' }, boardG);
  T(boardG, 0, -173, 'QUILL’S REVISION BOARD: HITLER’S RISE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkMyth = (cy, badge, headline, sub, bg, st) => {
    const g = G(boardG); tr(g, 0, cy);
    E('rect', { x: -315, y: -50, width: 630, height: 100, rx: 14, fill: bg, stroke: st, 'stroke-width': 3.5 }, g);
    T(g, -290, -16, badge, { size: 18, weight: 800, fill: st });
    T(g, -290, 14, headline, { size: 23, weight: 800, fill: '#0F172A' });
    T(g, -290, 39, sub, { size: 18, weight: 600, fill: '#475569', font: FB });
    const xEl = cross(g, 28, '#DC2626'); tr(xEl, 265, 0);
    return { g, xEl };
  };
  const m1 = mkMyth(-86, 'HEADLINE 1 · VOTES', '“Won over 50% of the vote!”', 'Claim: Elected dictator by a majority', '#FEE2E2', '#B91C1C');
  const m2 = mkMyth(28, 'HEADLINE 2 · 1923', '“Seized power by force in 1923!”', 'Claim: Violent coup put Hitler in charge', '#E0F2FE', '#0369A1');
  const m3 = mkMyth(142, 'HEADLINE 3 · 30 JAN 1933', '“Became Führer on 30 Jan 1933!”', 'Claim: Instant dictatorship on day one', '#FCE7F3', '#BE185D');

  const mythStamp = hstStamp(d.fg, '3 CLASSIC MYTHS!', '#EF4444');
  const tickCard = hstCard(d.fg, '**CHRONOLOGY CHECK!**\n• **Nov 1923 Munich Putsch FAILED**\n• **30 Jan 1933**: **appointed Chancellor** legally\n• **2 Aug 1934**: became **Führer** (after Hindenburg died)', { w: 675, size: 26, tab: 'DATE FIX', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const arcCard = hstCard(d.fg, '**FROM FRINGE TO DICTATORSHIP**\n• **May 1928**: just **12 seats** (2.6%)\n• **Jan 1933**: Chancellor of Germany\n• **Aug 1934**: total dictatorship (~18 months later)', { w: 670, size: 27, tab: '1928 → 1934', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const enqCard = hstCard(d.fg, '**TERM 2 GERMANY STORY (PART 2)**\nHow **crisis**, **weak government** & **charismatic leadership** combined — how the law destroyed democracy — and a sober look at **Nazi persecution**.', { w: 685, size: 26, tab: 'BIG ENQUIRY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**EPISODE 7 ROADMAP**\n1. Early Nazi Party (1919–28) · 2. Depression & votes\n3. The Jan 1933 deal · 4. Steps to dictatorship\n5. Terror, propaganda & persecution · 6. Judgement', { w: 685, size: 25, tab: '6 CHAPTERS', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('board') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('nomaj') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('dates') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('scroll') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('road') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'neutral' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('board') + 0.1, 2.8);
  d.lower('arjun', at('nomaj') + 0.1, 2.8);
  d.lower('tick', at('dates') + 0.1, 2.8);
  d.lower('scroll', at('scroll') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 2.8);
  d.shake(at('nomaj') + 0.08, 8);
  d.shake(at('dates') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(tickCard, at('dates') + 0.06, end('dates') + 0.2, 785, 365);
  d.pop(arcCard, at('scroll') + 0.06, end('scroll') + 0.2, 785, 365);
  d.pop(enqCard, at('patel') + 0.06, end('patel') + 0.2, 775, 365);
  d.pop(roadCard, at('road') + 0.06, end('road') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const bVis = win(t, at('board') - 0.05, end('nomaj') + 0.22, 0.22);
    op(boardG, bVis);
    if (bVis > 0) {
      tr(boardG, 775, 415, 0.94);
      op(m1.xEl, P(t, mid('nomaj', 0.18), 0.25, pop));
      op(m2.xEl, P(t, mid('nomaj', 0.45), 0.25, pop));
      op(m3.xEl, P(t, mid('nomaj', 0.65), 0.25, pop));
    }
    const stOn = t >= mid('nomaj', 0.25) && t <= end('nomaj') + 0.2;
    op(mythStamp, stOn ? 1 : 0);
    if (stOn) { tr(mythStamp, 775, 130, 0.90); mythStamp.set(P(t, mid('nomaj', 0.25), 0.36, linear)); }
  };
});
