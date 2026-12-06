/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his chaotic "French Revolution Playbill" (Marie Antoinette cake quote,
   Bastille freed hundreds of political prisoners, Louis XVI executed before the Republic);
   Scroll, Arjun and Tick demolish all 3 errors; Ms Patel introduces the Term 3 enquiry;
   Archive Fever Ep 11 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 11: The French Revolution'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  /* Location pill */
  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's French Revolution Disaster Playbill */
  const billG = G(d.fg);
  E('rect', { x: -340, y: -235, width: 680, height: 470, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, billG);
  // Tricolour top header bar (blue, white, red)
  E('rect', { x: -320, y: -215, width: 213, height: 54, rx: 10, fill: '#1D4ED8' }, billG);
  E('rect', { x: -107, y: -215, width: 214, height: 54, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2 }, billG);
  E('rect', { x: 107, y: -215, width: 213, height: 54, rx: 10, fill: '#DC2626' }, billG);
  E('rect', { x: -248, y: -210, width: 496, height: 44, rx: 8, fill: '#1E1B4B', stroke: '#FFE45C', 'stroke-width': 2.5 }, billG);
  T(billG, 0, -179, 'THE FRENCH REVOLUTION!  (by Quill)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1 (left): Marie Antoinette cake myth
  const p1 = G(billG); tr(p1, -186, 18);
  E('rect', { x: -130, y: -158, width: 260, height: 338, rx: 14, fill: '#FCE7F3', stroke: '#BE185D', 'stroke-width': 3 }, p1);
  T(p1, 0, -124, 'FAMOUS QUOTE:', { size: 19, weight: 800, anchor: 'middle', fill: '#9D174D' });
  // Mini cartoon frosted cake
  E('rect', { x: -58, y: -20, width: 116, height: 54, rx: 10, fill: '#FDE68A', stroke: SC_INK, 'stroke-width': 3 }, p1);
  E('path', { d: 'M-58,-12 Q-38,10 -18,-8 Q0,12 18,-8 Q38,10 58,-12 L58,-26 Q58,-36 48,-36 L-48,-36 Q-58,-36 -58,-26 Z', fill: '#F472B6', stroke: SC_INK, 'stroke-width': 3 }, p1);
  E('rect', { x: -5, y: -62, width: 10, height: 26, rx: 3, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 2 }, p1);
  E('ellipse', { cx: 0, cy: -72, rx: 7, ry: 11, fill: '#F59E0B' }, p1);
  E('rect', { x: -72, y: 34, width: 144, height: 12, rx: 6, fill: '#CBD5E1', stroke: SC_INK, 'stroke-width': 2.5 }, p1);
  T(p1, 0, 86, '“Let them eat cake!”', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p1, 0, 118, '— Marie Antoinette', { size: 18, weight: 700, anchor: 'middle', fill: '#831843', font: FB });
  T(p1, 0, 146, '(100% genuine?!) ', { size: 17, weight: 700, anchor: 'middle', fill: '#BE185D', font: FB });
  const x1 = cross(p1, 44, '#DC2626'); tr(x1, 0, 10);

  // Panel 2 (top right): Bastille myth
  const p2 = G(billG); tr(p2, 134, -68);
  E('rect', { x: -180, y: -72, width: 360, height: 152, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, p2);
  T(p2, 0, -38, '14 JULY 1789 · THE BASTILLE', { size: 18, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(p2, 0, 4, '“Crowds freed HUNDREDS', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p2, 0, 32, 'of political prisoners!”', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p2, 0, 62, '(Actually… only 7 prisoners!)', { size: 17, weight: 700, anchor: 'middle', fill: '#B45309', font: FB });
  const x2 = cross(p2, 34, '#DC2626'); tr(x2, 134, 6);

  // Panel 3 (bottom right): Wrong order myth
  const p3 = G(billG); tr(p3, 134, 112);
  E('rect', { x: -180, y: -78, width: 360, height: 162, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, p3);
  T(p3, 0, -44, 'ORDER OF EVENTS:', { size: 18, weight: 800, anchor: 'middle', fill: '#075985' });
  T(p3, 0, -4, '1. Louis XVI executed', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p3, 0, 28, '2. THEN Republic declared!', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p3, 0, 62, '(Wait — backwards by 4 months!)', { size: 17, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  const x3 = cross(p3, 34, '#DC2626'); tr(x3, 134, 6);

  /* Fact-check reaction cards & stamps */
  const cakeCard = hstCard(d.fg, '**MYTH BUSTED · CHECK PROVENANCE!**\nNo good evidence proves Marie Antoinette said “Let them eat cake”.\nA similar line appeared in **Rousseau’s Confessions** while she was still a child in Austria!', { w: 640, size: 26, tab: 'SCROLL FACT CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const bastStamp = hstStamp(d.fg, 'ONLY 7 PRISONERS!', '#EF4444');
  const bastCard = hstCard(d.fg, '**14 JULY 1789 · STORMING THE BASTILLE**\nInside: only **7 prisoners** (not hundreds!).\nThe crowd wanted **gunpowder** — and its fall became a huge **symbol**!', { w: 630, size: 26, tab: 'STRIKE TWO', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });
  const orderCard = hstCard(d.fg, '**STRICT CHRONOLOGY CHECK!**\n**1.** Republic begins: **September 1792**\n**2.** Louis XVI executed: **21 January 1793**\n(Four months **later**!)', { w: 630, size: 27, tab: 'TICK CHRONOLOGY', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**HOW AND WHY HAS DEMOCRACY DEVELOPED?**\n• **1788:** Absolute king claiming power from God\n• **1793:** King executed · France is a **Republic**\n• **1804:** France has an **Emperor** (Napoleon)!', { w: 670, size: 26, tab: 'TERM 3 ENQUIRY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**OUR BIG QUESTION TODAY**\nWhy did revolution erupt — how did it turn violent —\nand how far did **equality**, **representation** and\n**human rights** change… and **for whom**?', { w: 650, size: 26, tab: 'EPISODE ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('playbill') - 0.05, { set: 'room', cast: { quill: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cake') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('bastille') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('order') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('playbill') + 0.1, 2.8);
  d.lower('scroll', at('cake') + 0.1, 2.8);
  d.lower('arjun', at('bastille') + 0.1, 2.8);
  d.lower('tick', at('order') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 3.0);
  d.shake(at('cake') + 0.1, 7);
  d.shake(at('order') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(cakeCard, at('cake') + 0.08, end('cake') + 0.2, 785, 365);
  d.pop(bastCard, at('bastille') + 0.08, end('bastille') + 0.2, 775, 420);
  d.pop(orderCard, at('order') + 0.08, end('order') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.08, end('patel') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const bVis = win(t, at('playbill') - 0.05, end('playbill') + 0.22, 0.22);
    op(billG, bVis);
    if (bVis > 0) {
      tr(billG, 775, 395, 0.92);
      op(x1, P(t, mid('playbill', 0.42), 0.22, pop));
      op(x2, P(t, mid('playbill', 0.64), 0.22, pop));
      op(x3, P(t, mid('playbill', 0.82), 0.22, pop));
    }
    const stOn = t >= mid('bastille', 0.22) && t <= end('bastille') + 0.2;
    op(bastStamp, stOn ? 1 : 0);
    if (stOn) { tr(bastStamp, 775, 165, 0.88); bastStamp.set(P(t, mid('bastille', 0.22), 0.36, linear)); }
  };
});
