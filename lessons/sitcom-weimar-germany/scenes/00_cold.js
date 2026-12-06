/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his chaotic 1923 bread exhibit (wheelbarrow overflowing with 200 billion marks
   plus 3 classic Weimar traps: Germany invaded in 1918, £6.6bn fixed in 1919, 1923 Putsch put Hitler in power).
   Arjun, Tick and Scroll demolish all 3 myths; Ms Patel frames the Term 2 enquiry;
   Archive Fever Ep 6 Title Card with all 5 cast members. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 6: Weimar Germany in Crisis'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  /* Location pill */
  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's 1923 Prop Board & Wheelbarrow of 200 Billion Marks */
  const boardG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, boardG);
  E('rect', { x: -325, y: -215, width: 650, height: 54, rx: 12, fill: '#7F1D1D' }, boardG);
  T(boardG, 0, -178, 'QUILL’S 1923 EXHIBIT: 1 LOAF = 200 BILLION!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left illustration: Custom SVG Wheelbarrow overflowing with paper marks + single loaf of bread
  const wb = G(boardG); tr(wb, -172, 24);
  E('rect', { x: -152, y: -156, width: 304, height: 344, rx: 14, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, wb);
  T(wb, 0, -124, 'NOVEMBER 1923', { size: 21, weight: 800, anchor: 'middle', fill: '#78350F' });
  // Bread loaf on pedestal at top-right of panel
  E('ellipse', { cx: 68, cy: -52, rx: 52, ry: 26, fill: '#D97706', stroke: SC_INK, 'stroke-width': 3 }, wb);
  E('path', { d: 'M38,-62 Q52,-76 68,-60 M68,-64 Q82,-76 96,-58', fill: 'none', stroke: '#FEF3C7', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, wb);
  T(wb, 68, -10, '1 LOAF', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F' });
  // "=" sign
  T(wb, -12, -44, '=', { size: 34, weight: 800, anchor: 'middle', fill: '#991B1B' });
  // Pile of green-cream banknotes inside wheelbarrow
  const notes = [[-96, -8], [-64, -22], [-34, -12], [-80, -34], [-46, -30], [-14, -4]];
  notes.forEach(([nx, ny], i) => {
    const ng = G(wb); tr(ng, nx, ny, 1, (i % 2 ? 12 : -14));
    E('rect', { x: -30, y: -15, width: 60, height: 30, rx: 4, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 2.5 }, ng);
    T(ng, 0, 6, '100B', { size: 13, weight: 800, anchor: 'middle', fill: '#14532D' });
  });
  // Wheelbarrow tray, legs, handles & wheel
  E('path', { d: 'M-116,12 L18,12 L-8,76 L-96,76 Z', fill: '#92400E', stroke: SC_INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, wb);
  E('line', { x1: -116, y1: 12, x2: -136, y2: -6, stroke: '#451A03', 'stroke-width': 8, 'stroke-linecap': 'round' }, wb);
  E('line', { x1: -86, y1: 76, x2: -94, y2: 112, stroke: '#451A03', 'stroke-width': 7, 'stroke-linecap': 'round' }, wb);
  E('line', { x1: 6, y1: 60, x2: 38, y2: 96, stroke: '#451A03', 'stroke-width': 7, 'stroke-linecap': 'round' }, wb);
  E('circle', { cx: 42, cy: 98, r: 28, fill: '#475569', stroke: SC_INK, 'stroke-width': 4 }, wb);
  E('circle', { cx: 42, cy: 98, r: 10, fill: '#CBD5E1', stroke: SC_INK, 'stroke-width': 2.5 }, wb);
  T(wb, 0, 162, '200 BILLION MARKS!', { size: 22, weight: 800, anchor: 'middle', fill: '#991B1B' });

  // Right side: 3 False Claim cards
  const mkClaim = (cy, yr, txt, bg, st) => {
    const g = G(boardG); tr(g, 152, cy);
    E('rect', { x: -162, y: -50, width: 324, height: 100, rx: 14, fill: bg, stroke: st, 'stroke-width': 3 }, g);
    T(g, -142, -16, yr, { size: 19, weight: 800, fill: st });
    T(g, -142, 16, txt, { size: 18, weight: 700, fill: '#0F172A', font: FB });
    const xEl = cross(g, 26, '#DC2626'); tr(xEl, 128, 0);
    return { g, xEl };
  };
  const c1 = mkClaim(-84, 'CLAIM 1 · 1918', 'Enemies invaded Germany?', '#FEE2E2', '#B91C1C');
  const c2 = mkClaim(30, 'CLAIM 2 · 1919', '£6.6bn fixed at Versailles?', '#E0F2FE', '#0369A1');
  const c3 = mkClaim(144, 'CLAIM 3 · 1923', 'Putsch put Hitler in power?', '#FCE7F3', '#BE185D');

  /* Stamps & cards */
  const mythStamp = hstStamp(d.fg, '3 CLASSIC TRAPS!', '#EF4444');
  const tickCard = hstCard(d.fg, '**DATE CHECK!**\n• **1923 Munich Putsch FAILED** — Hitler took power legally in **January 1933**\n• Reparations (**£6.6 billion**) were fixed in **1921**, not 1919!', { w: 660, size: 27, tab: 'CHRONOLOGY FIX', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const scrollCard = hstCard(d.fg, '**WEIMAR REPUBLIC (1918–1933)**\nGermany’s brand-new democracy — born in defeat, tested by treaty anger, hyperinflation, and the Great Depression.', { w: 660, size: 27, tab: '14 YEARS OF CRISIS', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const enqCard = hstCard(d.fg, '**TERM 2 ENQUIRY QUESTION**\n**Under what circumstances did dictatorships come to power?**\nDefeat · Versailles · Weak government · Two economic disasters', { w: 680, size: 27, tab: 'BIG ENQUIRY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**YOUR DETECTIVE QUESTION**\nFor every crisis in this episode, ask:\n**How did this make it easier for an extremist to win support?**', { w: 660, size: 28, tab: 'KEEP ASKING', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('wheel') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('dates') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('scroll') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('enquiry') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('road') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('wheel') + 0.1, 2.8);
  d.lower('arjun', at('myth') + 0.1, 2.8);
  d.lower('tick', at('dates') + 0.1, 2.8);
  d.lower('scroll', at('scroll') + 0.1, 2.8);
  d.lower('ms_patel', at('enquiry') + 0.1, 2.8);
  d.shake(at('myth') + 0.1, 8);
  d.shake(at('dates') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(tickCard, at('dates') + 0.06, end('dates') + 0.2, 785, 365);
  d.pop(scrollCard, at('scroll') + 0.06, end('scroll') + 0.2, 785, 365);
  d.pop(enqCard, at('enquiry') + 0.06, end('enquiry') + 0.2, 775, 365);
  d.pop(roadCard, at('road') + 0.06, end('road') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const bVis = win(t, at('wheel') - 0.05, end('myth') + 0.22, 0.22);
    op(boardG, bVis);
    if (bVis > 0) {
      tr(boardG, 775, 422, 0.90);
      op(c1.xEl, P(t, mid('myth', 0.18), 0.25, pop));
      op(c2.xEl, P(t, mid('myth', 0.48), 0.25, pop));
      op(c3.xEl, P(t, mid('myth', 0.68), 0.25, pop));
    }
    const stOn = t >= mid('myth', 0.28) && t <= end('myth') + 0.2;
    op(mythStamp, stOn ? 1 : 0);
    if (stOn) { tr(mythStamp, 775, 108, 0.88); mythStamp.set(P(t, mid('myth', 0.28), 0.36, linear)); }
  };
});
