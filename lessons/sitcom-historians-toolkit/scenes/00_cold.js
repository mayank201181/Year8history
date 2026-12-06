/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his chaotic "Welcome to History" poster (Norman knight wearing a wristwatch,
   1900 = 20th century, Marie Antoinette cake quote); Arjun, Tick and Scroll demolish all 3 mistakes;
   Ms Patel introduces The Historian's Toolkit; Archive Fever Ep 1 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, "Episode 1: The Historian's Toolkit"), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  /* Location pill */
  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's "Welcome to History" Disaster Poster */
  const posterG = G(d.fg);
  E('rect', { x: -335, y: -235, width: 670, height: 470, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, posterG);
  E('rect', { x: -315, y: -215, width: 630, height: 56, rx: 12, fill: '#7F1D1D' }, posterG);
  T(posterG, 0, -177, 'WELCOME TO HISTORY!  (by Quill)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1 (left): Norman knight (1066) checking glowing digital wristwatch
  const p1 = G(posterG); tr(p1, -185, 10);
  E('rect', { x: -125, y: -145, width: 250, height: 325, rx: 14, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, p1);
  T(p1, 0, -114, '1066 NORMAN KNIGHT', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F' });
  // knight body (chainmail + tunic)
  E('path', { d: 'M-52,102 Q-48,18 0,14 Q48,18 52,102 Z', fill: '#64748B', stroke: SC_INK, 'stroke-width': 3 }, p1);
  // red kite shield on left
  E('path', { d: 'M-82,16 L-34,16 L-38,76 Q-58,108 -58,108 Q-78,76 -82,16 Z', fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 3 }, p1);
  E('path', { d: 'M-58,28 V90 M-74,50 H-42', stroke: '#FFE45C', 'stroke-width': 4 }, p1);
  // knight head + conical Norman helmet with nasal bar
  E('circle', { cx: 0, cy: -22, r: 28, fill: '#FDBA74', stroke: SC_INK, 'stroke-width': 3 }, p1);
  E('path', { d: 'M-32,-26 Q-28,-74 0,-84 Q28,-74 32,-26 Z', fill: '#94A3B8', stroke: SC_INK, 'stroke-width': 3 }, p1);
  E('rect', { x: -4, y: -32, width: 8, height: 22, rx: 2, fill: '#64748B', stroke: SC_INK, 'stroke-width': 2 }, p1);
  E('circle', { cx: -11, cy: -20, r: 3, fill: SC_INK }, p1);
  E('circle', { cx: 11, cy: -20, r: 3, fill: SC_INK }, p1);
  // raised arm with glowing neon digital wristwatch!
  E('path', { d: 'M34,42 L78,12 L68,-6 L26,22 Z', fill: '#64748B', stroke: SC_INK, 'stroke-width': 3 }, p1);
  const watchG = G(p1); tr(watchG, 64, 4, 1, -24);
  E('circle', { r: 30, fill: glow('#38BDF8'), opacity: 0.7 }, watchG);
  E('rect', { x: -20, y: -14, width: 40, height: 28, rx: 6, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, watchG);
  T(watchG, 0, 6, '10:66', { size: 13, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(p1, 0, 146, '“Running late for', { size: 18, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(p1, 0, 168, 'Hastings!”', { size: 18, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  const x1 = cross(p1, 44, '#DC2626'); tr(x1, 0, 20);

  // Panel 2 (top right): 1900 = 20th Century mistake
  const p2 = G(posterG); tr(p2, 130, -64);
  E('rect', { x: -180, y: -72, width: 360, height: 144, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, p2);
  T(p2, 0, -34, 'CENTURY FACT:', { size: 20, weight: 800, anchor: 'middle', fill: '#075985' });
  T(p2, 0, 12, '1900 = 20th Century!', { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p2, 0, 48, '(Starts with 19 + 1 = 20?)', { size: 20, weight: 600, anchor: 'middle', fill: '#475569', font: FB });
  const x2 = cross(p2, 34, '#DC2626'); tr(x2, 132, 0);

  // Panel 3 (bottom right): Marie Antoinette cake quote
  const p3 = G(posterG); tr(p3, 130, 108);
  E('rect', { x: -180, y: -78, width: 360, height: 156, rx: 14, fill: '#FCE7F3', stroke: '#BE185D', 'stroke-width': 3 }, p3);
  T(p3, 0, -40, 'GUARANTEED QUOTE:', { size: 20, weight: 800, anchor: 'middle', fill: '#9D174D' });
  T(p3, 0, 4, '“Let them eat cake!”', { size: 30, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p3, 0, 42, '— Marie Antoinette (100% real!)', { size: 19, weight: 700, anchor: 'middle', fill: '#831843', font: FB });
  const x3 = cross(p3, 34, '#DC2626'); tr(x3, 132, 0);

  /* Reaction cards & stamps */
  const anachStamp = hstStamp(d.fg, 'ANACHRONISM!', '#EF4444');
  const tickCard = hstCard(d.fg, '**NO YEAR ZERO!**\n1st century: **1–100**\n19th century: **1801–1900** (1900 closes it!)\n20th century: **1901–2000**', { w: 620, size: 28, tab: 'CENTURY TRAP', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const scrollCard = hstCard(d.fg, '**WHERE IS THE PROVENANCE?**\nNo reliable source proves Marie Antoinette ever said “Let them eat cake”!\nAlways ask: **Who? When? Why?**', { w: 630, size: 28, tab: 'FACT CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**Every Year 8 topic uses the same toolkit:**\n1066 · Magna Carta · Henry VIII · French Revolution\nSuffragettes · Hitler · Mao · Singapore’s history', { w: 670, size: 27, tab: "THE HISTORIAN'S TOOLKIT", tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**6 Core Skills in Room H2:**\n**1.** Chronology   **2.** Sources & NOP   **3.** Utility\n**4.** Interpretations   **5.** Causation   **6.** Significance', { w: 670, size: 27, tab: 'YOUR ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('poster') - 0.05, { set: 'room', cast: { quill: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('anach') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('tick') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.08, mood: 'shock', sweat: 1 } } })
    .shot(at('scroll') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('poster') + 0.1, 2.8);
  d.lower('arjun', at('anach') + 0.1, 2.8);
  d.lower('tick', at('tick') + 0.1, 2.8);
  d.lower('scroll', at('scroll') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 3.0);
  d.shake(at('anach') + 0.12, 8);
  d.shake(at('tick') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(tickCard, at('tick') + 0.08, end('tick') + 0.2, 785, 365);
  d.pop(scrollCard, at('scroll') + 0.08, end('scroll') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.08, end('patel') + 0.2, 775, 360);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // Poster stays up for poster + anach
    const pVis = win(t, at('poster') - 0.05, end('anach') + 0.22, 0.22);
    op(posterG, pVis);
    if (pVis > 0) {
      tr(posterG, 775, 405, 0.91);
      op(x1, P(t, mid('anach', 0.22), 0.25, pop));
      op(x2, P(t, mid('anach', 0.50), 0.25, pop));
      op(x3, P(t, mid('anach', 0.68), 0.25, pop));
    }
    const stOn = t >= mid('anach', 0.30) && t <= end('anach') + 0.2;
    op(anachStamp, stOn ? 1 : 0);
    if (stOn) { tr(anachStamp, 775, 118, 0.94); anachStamp.set(P(t, mid('anach', 0.30), 0.38, linear)); }
  };
});
