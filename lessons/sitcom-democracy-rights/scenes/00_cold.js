/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his gold-crowned rigged ballot box ("PRESIDENT-FOR-LIFE · ONLY FEATHERS VOTE · 1215 = EQUAL RIGHTS");
   Arjun, Tick, and Scroll demolish all 3 blunders; Ms Patel frames the enquiry question and two threads;
   Archive Fever Ep 13 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 13: The Road to Democracy & Rights'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Showpiece: Quill's Rigged Gold-Crowned Ballot Box */
  const boxG = G(d.fg);
  E('rect', { x: -340, y: -235, width: 680, height: 470, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, boxG);
  E('rect', { x: -320, y: -215, width: 640, height: 54, rx: 12, fill: '#7F1D1D' }, boxG);
  T(boxG, 0, -178, 'QUILL’S “DEMOCRATIC” BALLOT BOX', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Gold-crowned ballot box with feather ballot sticking out
  const p1 = G(boxG); tr(p1, -172, 16);
  E('rect', { x: -136, y: -148, width: 272, height: 326, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, p1);
  // Gold crown on top of box
  E('path', { d: 'M-58,-90 L-44,-130 L-16,-104 L0,-136 L16,-104 L44,-130 L58,-90 Z', fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, p1);
  E('circle', { cx: 0, cy: -136, r: 5, fill: '#EF4444' }, p1);
  E('circle', { cx: -44, cy: -130, r: 4, fill: '#38BDF8' }, p1);
  E('circle', { cx: 44, cy: -130, r: 4, fill: '#38BDF8' }, p1);
  // Ballot box body
  E('rect', { x: -94, y: -74, width: 188, height: 156, rx: 12, fill: '#9F1239', stroke: SC_INK, 'stroke-width': 4 }, p1);
  E('rect', { x: -46, y: -62, width: 92, height: 10, rx: 4, fill: '#0F172A' }, p1);
  // Ballot paper labelled "QUILL"
  E('rect', { x: -32, y: -96, width: 64, height: 42, rx: 4, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 2.5 }, p1);
  T(p1, 0, -70, 'QUILL ✓', { size: 15, weight: 800, anchor: 'middle', fill: '#9F1239' });
  T(p1, 0, -14, 'PRESIDENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(p1, 0, 14, 'FOR LIFE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(p1, 0, 46, 'OPEN VOTE — WATCHING!', { size: 12, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(p1, 0, 118, 'RULE 1: ONLY', { size: 20, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  T(p1, 0, 144, 'FEATHERS MAY VOTE!', { size: 20, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  const x1 = cross(p1, 46, '#DC2626'); tr(x1, 0, 10);

  // Top right panel: Open vote intimidation
  const p2 = G(boxG); tr(p2, 138, -60);
  E('rect', { x: -168, y: -72, width: 336, height: 142, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, p2);
  T(p2, 0, -34, 'BALLOT METHOD:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(p2, 0, 8, '100% OPEN VOTE!', { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p2, 0, 44, '(No secret ballot allowed!)', { size: 19, weight: 700, anchor: 'middle', fill: '#475569', font: FB });
  const x2 = cross(p2, 34, '#DC2626'); tr(x2, 122, 0);

  // Bottom right panel: Magna Carta myth
  const p3 = G(boxG); tr(p3, 138, 108);
  E('rect', { x: -168, y: -76, width: 336, height: 154, rx: 14, fill: '#FCE7F3', stroke: '#BE185D', 'stroke-width': 3 }, p3);
  T(p3, 0, -38, 'QUILL’S HISTORY FACT:', { size: 19, weight: 800, anchor: 'middle', fill: '#9D174D' });
  T(p3, 0, 4, '1215 Magna Carta =', { size: 26, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p3, 0, 38, 'Equal votes for all peasants!', { size: 20, weight: 700, anchor: 'middle', fill: '#831843', font: FB });
  const x3 = cross(p3, 34, '#DC2626'); tr(x3, 122, 0);

  /* Reaction cards & stamps */
  const notDemStamp = hstStamp(d.fg, 'NOT DEMOCRACY!', '#EF4444');
  const tickCard = hstCard(d.fg, '**2,500 YEARS OF CHANGE (NOT TO SCALE!)**\n• Athens (c. **508 BC**) to Magna Carta (**1215**) = **~1,700 years**\n• Most voting rights arrived in the last **150 years**!', { w: 650, size: 27, tab: 'CHRONOLOGY CHECK', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const scrollCard = hstCard(d.fg, '**WORDS vs REALITY**\nA bold promise on parchment is **not proof** it happened!\nAlways ask: **Who was included? Who was left out?**', { w: 650, size: 27, tab: 'SOURCE CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**ENQUIRY: How & why has democracy developed?**\n**Thread 1 — Representation:** who gets a say?\n**Thread 2 — Equality & rights:** who counts as ‘the people’?', { w: 680, size: 27, tab: 'TERM 3 ENQUIRY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const skillsCard = hstCard(d.fg, '**3 BIG HISTORICAL SKILLS THIS EPISODE**\n• **Change & continuity** (what shifted, what stayed)\n• **Turning points** (before vs after)\n• **Rate of change** (slow, gradual, or sudden leaps!)', { w: 670, size: 26, tab: 'KEY SKILLS', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('box') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('arjun') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('tick') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('scroll') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('skills') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('box') + 0.1, 2.8);
  d.lower('arjun', at('arjun') + 0.1, 2.8);
  d.lower('tick', at('tick') + 0.1, 2.8);
  d.lower('scroll', at('scroll') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 3.0);
  d.shake(at('arjun') + 0.12, 8);
  d.shake(at('tick') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(tickCard, at('tick') + 0.08, end('tick') + 0.2, 785, 365);
  d.pop(scrollCard, at('scroll') + 0.08, end('scroll') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.08, end('patel') + 0.2, 775, 360);
  d.pop(skillsCard, at('skills') + 0.08, end('skills') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const bVis = win(t, at('box') - 0.05, end('arjun') + 0.22, 0.22);
    op(boxG, bVis);
    if (bVis > 0) {
      tr(boxG, 775, 405, 0.90);
      op(x1, P(t, mid('arjun', 0.18), 0.24, pop));
      op(x2, P(t, mid('arjun', 0.46), 0.24, pop));
      op(x3, P(t, mid('arjun', 0.68), 0.24, pop));
    }
    const stOn = t >= mid('arjun', 0.28) && t <= end('arjun') + 0.2;
    op(notDemStamp, stOn ? 1 : 0);
    if (stOn) { tr(notDemStamp, 775, 118, 0.90); notDemStamp.set(P(t, mid('arjun', 0.28), 0.38, linear)); }
  };
});
