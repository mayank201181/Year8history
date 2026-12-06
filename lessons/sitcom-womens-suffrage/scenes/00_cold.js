/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his chaotic "Votes for Women" museum banner with 3 classic myths
   (mixing up suffragists/suffragettes & 1866, 1918 = all women at 21, only men opposed);
   Arjun, Tick and Scroll demolish all 3; Ms Patel frames 1900 -> 1928; Ep 12 Title Card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 12: Votes for Women'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Showpiece: Quill's "Votes for Women" Museum Disaster Banner */
  const banG = G(d.fg);
  // wooden banner pole + gold finials
  E('rect', { x: -355, y: -244, width: 710, height: 14, rx: 7, fill: '#92400E', stroke: '#451A03', 'stroke-width': 3 }, banG);
  E('circle', { cx: -355, cy: -237, r: 12, fill: '#F5B731', stroke: '#451A03', 'stroke-width': 3 }, banG);
  E('circle', { cx: 355, cy: -237, r: 12, fill: '#F5B731', stroke: '#451A03', 'stroke-width': 3 }, banG);
  // parchment cloth backdrop
  E('rect', { x: -335, y: -230, width: 670, height: 465, rx: 20, fill: '#FEF9EC', stroke: '#7C3AED', 'stroke-width': 5 }, banG);
  // bunting strip at top (purple, white, green)
  const bCols = ['#7C3AED', '#FFFFFF', '#16A34A', '#7C3AED', '#FFFFFF', '#16A34A', '#7C3AED', '#FFFFFF', '#16A34A'];
  bCols.forEach((col, i) => {
    const bx = -305 + i * 76;
    E('polygon', { points: `${bx - 30},-226 ${bx + 30},-226 ${bx},-194`, fill: col, stroke: '#1E293B', 'stroke-width': 2 }, banG);
  });
  E('rect', { x: -312, y: -184, width: 624, height: 50, rx: 12, fill: '#5B21B6' }, banG);
  T(banG, 0, -150, 'VOTES FOR WOMEN!  (Curated by Quill)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1 (left): Suffragist / Suffragette + 1866 mix-up
  const p1 = G(banG); tr(p1, -162, 40);
  E('rect', { x: -152, y: -152, width: 304, height: 318, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p1);
  T(p1, 0, -120, 'MYTH #1 · WHO LED WHO?', { size: 18, weight: 800, anchor: 'middle', fill: '#5B21B6' });
  // mini purple sash badge
  E('rect', { x: -115, y: -96, width: 230, height: 46, rx: 10, fill: '#7C3AED', stroke: '#1E293B', 'stroke-width': 2.5 }, p1);
  T(p1, 0, -66, 'PEACEFUL SUFFRAGETTES', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(p1, 0, -10, 'Emmeline Pankhurst', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p1, 0, 22, 'led the peaceful', { size: 20, weight: 700, anchor: 'middle', fill: '#475569', font: FB });
  T(p1, 0, 52, '1866 petition!', { size: 24, weight: 800, anchor: 'middle', fill: '#7C3AED' });
  T(p1, 0, 102, '(Suffragists = same thing?)', { size: 17, weight: 700, anchor: 'middle', fill: '#64748B', font: FB });
  const x1 = cross(p1, 46, '#DC2626'); tr(x1, 0, 14);

  // Panel 2 (top right): 1918 = all women at 21
  const p2 = G(banG); tr(p2, 162, -38);
  E('rect', { x: -152, y: -74, width: 304, height: 150, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p2);
  T(p2, 0, -40, 'MYTH #2 · BIG DATE', { size: 18, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(p2, 0, 2, '1918: ALL WOMEN', { size: 24, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p2, 0, 34, 'EQUAL AT 21!', { size: 24, weight: 800, anchor: 'middle', fill: '#B45309' });
  T(p2, 0, 62, '(Britain 1st in the world!)', { size: 16, weight: 700, anchor: 'middle', fill: '#64748B', font: FB });
  const x2 = cross(p2, 34, '#DC2626'); tr(x2, 108, 6);

  // Panel 3 (bottom right): Only men opposed it
  const p3 = G(banG); tr(p3, 162, 126);
  E('rect', { x: -152, y: -72, width: 304, height: 146, rx: 14, fill: '#FCE7F3', stroke: '#BE185D', 'stroke-width': 3 }, p3);
  T(p3, 0, -38, 'MYTH #3 · OPPOSITION', { size: 18, weight: 800, anchor: 'middle', fill: '#9D174D' });
  T(p3, 0, 4, 'ONLY MEN OPPOSED', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p3, 0, 36, 'VOTES FOR WOMEN!', { size: 22, weight: 800, anchor: 'middle', fill: '#9D174D' });
  const x3 = cross(p3, 34, '#DC2626'); tr(x3, 108, 6);

  /* Reaction cards & stamps */
  const mixStamp = hstStamp(d.fg, 'MIX-UP TRAP!', '#EF4444');
  const tickCard = hstCard(d.fg, '**CHECK THE DATES!**\n• **1918**: women **over 30** with property (NOT 21!)\n• **1928**: equal voting at **21**\n• **1893**: **New Zealand** led self-governing countries!', { w: 650, size: 27, tab: 'CHRONOLOGY FIX', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const oppCard = hstCard(d.fg, '**WOMEN OPPOSED IT TOO!**\n• **Queen Victoria** called it “mad, wicked folly” (1870)\n• **1908**: **Women’s National Anti-Suffrage League**\nCheck your evidence before hanging banners!', { w: 650, size: 27, tab: 'ARCHIVE CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**HOW & WHY DID DEMOCRACY GROW?**\n• **1900**: **0** women in Britain could vote for an MP\n• **1928**: **every woman over 21** could vote\nSixty years of petitions, protest, and a world war!', { w: 670, size: 27, tab: 'DEMOCRACY & RIGHTS', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**TODAY IN ROOM H2:**\n**1.** Victorian limits   **2.** Suffragists   **3.** Suffragettes\n**4.** Opposition   **5.** War, 1918 & 1928   **6.** Why women won!', { w: 670, size: 26, tab: 'EPISODE ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('banner') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mix') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('dates') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('opp') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('banner') + 0.1, 2.8);
  d.lower('arjun', at('mix') + 0.1, 2.8);
  d.lower('tick', at('dates') + 0.1, 2.8);
  d.lower('scroll', at('opp') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 3.0);
  d.shake(at('mix') + 0.12, 8);
  d.shake(at('dates') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(tickCard, at('dates') + 0.08, end('dates') + 0.2, 785, 365);
  d.pop(oppCard, at('opp') + 0.08, end('opp') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.08, end('patel') + 0.2, 775, 360);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const bVis = win(t, at('banner') - 0.05, end('mix') + 0.22, 0.22);
    op(banG, bVis);
    if (bVis > 0) {
      tr(banG, 775, 405, 0.91);
      op(x1, P(t, mid('mix', 0.22), 0.25, pop));
      op(x2, P(t, mid('mix', 0.48), 0.25, pop));
      op(x3, P(t, mid('mix', 0.68), 0.25, pop));
    }
    const stOn = t >= mid('mix', 0.30) && t <= end('mix') + 0.2;
    op(mixStamp, stOn ? 1 : 0);
    if (stOn) { tr(mixStamp, 775, 118, 0.94); mixStamp.set(P(t, mid('mix', 0.30), 0.38, linear)); }
  };
});
