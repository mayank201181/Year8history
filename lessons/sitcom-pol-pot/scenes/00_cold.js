/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill shows his 3 rushed revision flashcards with classic exam mix-ups;
   Arjun, Scroll, and Tick fix each one; Ms Patel sets a deeply respectful, sober tone
   with a candlelight remembrance card; Arjun frames the Term 2 enquiry; Ep 9 Title Card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 9: Pol Pot and the Khmer Rouge'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Showpiece: Quill's 3-Card Revision Sheet */
  const boardG = G(d.fg);
  E('rect', { x: -335, y: -235, width: 670, height: 470, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, boardG);
  E('rect', { x: -315, y: -215, width: 630, height: 54, rx: 12, fill: '#7F1D1D' }, boardG);
  T(boardG, 0, -179, 'QUILL’S QUICK REVISION CARDS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkFlash = (y, num, title, sub, fill, stroke) => {
    const fg = G(boardG); tr(fg, 0, y);
    E('rect', { x: -305, y: -54, width: 610, height: 108, rx: 14, fill, stroke, 'stroke-width': 3 }, fg);
    E('rect', { x: -290, y: -38, width: 92, height: 34, rx: 8, fill: stroke }, fg);
    T(fg, -244, -14, 'CARD ' + num, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(fg, -182, -10, title, { size: 25, weight: 800, fill: '#1E293B' });
    T(fg, -182, 26, sub, { size: 20, weight: 700, fill: '#475569', font: FB });
    const xEl = cross(fg, 30, '#DC2626'); tr(xEl, 255, 0);
    return { fg, xEl };
  };

  const c1 = mkFlash(-86, 1, 'Lon Nol led the Khmer Rouge!', 'Wait... who led the 1970 coup?', '#FEF3C7', '#B45309');
  const c2 = mkFlash(38, 2, 'The Khmer Rouge were always huge!', 'Huge popular party before 1970?', '#E0F2FE', '#0369A1');
  const c3 = mkFlash(162, 3, 'Pol Pot was convicted in 1979!', 'Did he ever face a court?', '#FCE7F3', '#BE185D');

  const fix1Stamp = hstStamp(d.fg, 'MIX-UP!', '#EF4444');
  const fix2Card = hstCard(d.fg, '**BEFORE 1970: ONLY A FEW THOUSAND**\nA tiny jungle movement with little support.\n**War**, **US bombing**, and a **weak government** turned them into an army.', { w: 635, size: 27, tab: 'FACT CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const fix3Card = hstCard(d.fg, '**CHECK THE TIMELINE!**\n• **Jan 1979:** Khmer Rouge regime fell\n• **Apr 1998:** Pol Pot died under house arrest\nHe **never appeared before a court**.', { w: 635, size: 27, tab: 'CHRONOLOGY CHECK', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Sober Remembrance & Care Card with Gentle Candlelight */
  const careG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: '#FDE68A', 'stroke-width': 4 }, careG);
  // Warm candle on left of card
  const can = G(careG); tr(can, -245, 25);
  E('circle', { cx: 0, cy: -86, r: 58, fill: glow('#FDE68A'), opacity: 0.55 }, can);
  const flame = E('path', { d: 'M0,-126 Q18,-96 0,-74 Q-18,-96 0,-126 Z', fill: '#FDE047', stroke: '#F59E0B', 'stroke-width': 2 }, can);
  E('line', { x1: 0, y1: -74, x2: 0, y2: -60, stroke: '#1E293B', 'stroke-width': 3 }, can);
  E('rect', { x: -24, y: -60, width: 48, height: 145, rx: 6, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, can);
  E('ellipse', { cx: 0, cy: 88, rx: 40, ry: 10, fill: '#B45309', stroke: '#78350F', 'stroke-width': 2.5 }, can);
  T(careG, 55, -150, 'HANDLING THIS TOPIC WITH CARE', { size: 24, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(careG, -155, -92, 'Historians estimate **1.5–2 million** died', { size: 26, weight: 700, fill: '#FFFFFF', boldFill: '#FDE68A' });
  T(careG, -155, -52, 'in Cambodia between **1975 and 1979**.', { size: 26, weight: 700, fill: '#FFFFFF', boldFill: '#FDE68A' });
  E('line', { x1: -155, y1: -20, x2: 295, y2: -20, stroke: 'rgba(253,230,138,0.35)', 'stroke-width': 2 }, careG);
  T(careG, -155, 24, 'Teachers · Farmers · Monks', { size: 25, weight: 800, fill: '#E2E8F0' });
  T(careG, -155, 62, 'Children · Grandparents', { size: 25, weight: 800, fill: '#E2E8F0' });
  T(careG, -155, 118, 'Real people with **names and families** —', { size: 24, weight: 700, fill: '#CBD5E1', boldFill: '#FFFFFF', font: FB });
  T(careG, -155, 152, 'never just statistics.', { size: 24, weight: 700, fill: '#CBD5E1', font: FB });

  const enqCard = hstCard(d.fg, '**TERM 2 ENQUIRY (Hitler · Mao · Pol Pot):**\n**Under what circumstances do dictatorships come to power?**\nPlus: how Cambodia sought **justice and remembrance**.', { w: 655, size: 28, tab: 'OUR ENQUIRY', tabCol: '#4C1D95', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('cards') - 0.05, { set: 'room', cast: { quill: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fix1') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.96, mood: 'annoyed' } } })
    .shot(at('fix2') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'neutral' } } })
    .shot(at('fix3') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'annoyed' } } })
    .shot(at('care') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.95, mood: 'sad' } } })
    .shot(at('enquiry') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.05, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'neutral' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'neutral' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'neutral' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'neutral' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'neutral' },
    } });

  d.lower('quill', at('cards') + 0.1, 2.6);
  d.lower('arjun', at('fix1') + 0.1, 2.6);
  d.lower('scroll', at('fix2') + 0.1, 2.6);
  d.lower('tick', at('fix3') + 0.1, 2.6);
  d.lower('ms_patel', at('care') + 0.1, 3.0);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(fix2Card, at('fix2') + 0.08, end('fix2') + 0.2, 785, 365);
  d.pop(fix3Card, at('fix3') + 0.08, end('fix3') + 0.2, 785, 365);
  d.pop(careG, at('care') + 0.08, end('care') + 0.2, 775, 375);
  d.pop(enqCard, at('enquiry') + 0.08, end('enquiry') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const bVis = win(t, at('cards') - 0.05, end('fix1') + 0.22, 0.22);
    op(boardG, bVis);
    if (bVis > 0) {
      tr(boardG, 775, 400, 0.92);
      op(c1.xEl, P(t, mid('fix1', 0.20), 0.25, pop));
      op(c2.xEl, P(t, mid('fix1', 0.46), 0.25, pop));
      op(c3.xEl, P(t, mid('fix1', 0.68), 0.25, pop));
    }
    const stOn = t >= mid('fix1', 0.25) && t <= end('fix1') + 0.2;
    op(fix1Stamp, stOn ? 1 : 0);
    if (stOn) { tr(fix1Stamp, 775, 118, 0.92); fix1Stamp.set(P(t, mid('fix1', 0.25), 0.36, linear)); }
    if (!S.reduce) {
      const fScale = 0.95 + 0.07 * Math.sin(t * 7);
      flame.setAttribute('transform', `translate(0 -74) scale(${fScale.toFixed(3)}) translate(0 74)`);
    }
  };
});
