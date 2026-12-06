/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his chaotic "Henry VIII Exhibition" board (1485 Bosworth claim, Protestant + Greensleeves myth,
   "Thomas Everything"); Tick, Arjun, and Scroll demolish all 3 mistakes; Ms Patel frames the Term 1 enquiry
   and two-stage rise; Archive Fever Ep 4 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 4: Henry VIII and the Tudors'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's Chaotic "Henry VIII Exhibition" Board */
  const boardG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, boardG);
  E('rect', { x: -325, y: -215, width: 650, height: 56, rx: 12, fill: '#7F1D1D' }, boardG);
  T(boardG, 0, -177, 'HENRY VIII EXHIBITION!  (by Quill)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1 (left): "Won Bosworth 1485!" with crown & sword
  const p1 = G(boardG); tr(p1, -195, 16);
  E('rect', { x: -125, y: -145, width: 250, height: 320, rx: 14, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, p1);
  T(p1, 0, -112, 'CLAIM 1: 1485', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F' });
  // miniature crown icon
  E('path', { d: 'M-52,-20 L-62,-72 L-22,-42 L0,-82 L22,-42 L62,-72 L52,-20 Z', fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, p1);
  E('rect', { x: -54, y: -24, width: 108, height: 18, rx: 5, fill: '#DC2626', stroke: SC_INK, 'stroke-width': 3 }, p1);
  T(p1, 0, 32, '“Henry VIII won', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p1, 0, 62, 'at Bosworth', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p1, 0, 92, 'in 1485!”', { size: 22, weight: 800, anchor: 'middle', fill: '#991B1B' });
  T(p1, 0, 138, '(Wrong Henry!)', { size: 19, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });
  const x1 = cross(p1, 46, '#DC2626'); tr(x1, 0, 12);

  // Panel 2 (top right): Protestant + Greensleeves myth
  const p2 = G(boardG); tr(p2, 128, -58);
  E('rect', { x: -186, y: -72, width: 372, height: 146, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, p2);
  T(p2, 0, -36, 'CLAIM 2: RELIGION & MUSIC', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(p2, 0, 6, '“Became Protestant &', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p2, 0, 38, 'wrote Greensleeves!”', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const x2 = cross(p2, 34, '#DC2626'); tr(x2, 136, 0);

  // Panel 3 (bottom right): Thomas Everything
  const p3 = G(boardG); tr(p3, 128, 108);
  E('rect', { x: -186, y: -74, width: 372, height: 148, rx: 14, fill: '#FCE7F3', stroke: '#BE185D', 'stroke-width': 3 }, p3);
  T(p3, 0, -38, 'CLAIM 3: CHIEF ADVISER', { size: 19, weight: 800, anchor: 'middle', fill: '#9D174D' });
  T(p3, 0, 6, '“Thomas Everything”', { size: 28, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p3, 0, 42, '(One guy did it all?!)', { size: 20, weight: 700, anchor: 'middle', fill: '#831843', font: FB });
  const x3 = cross(p3, 34, '#DC2626'); tr(x3, 136, 0);

  /* Correction & Framing Cards */
  const tickCard = hstCard(d.fg, '**WRONG HENRY!**\n• **Henry VII** (his father) won Bosworth in **1485**.\n• **Henry VIII** inherited **peacefully in 1509**!', { w: 630, size: 28, tab: 'CHRONOLOGY FIX', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const arjunCard = hstCard(d.fg, '**TWO MYTHS BUSTED!**\n• Henry VIII broke with the Pope but kept most **Catholic beliefs**!\n• Greensleeves was first recorded in **1580** — decades after he died!', { w: 650, size: 27, tab: 'FACT CHECK', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });
  const scrollCard = hstCard(d.fg, '**FOUR DIFFERENT THOMASES!**\n**1.** Cardinal Thomas **Wolsey**\n**2.** Thomas **Cromwell**   **3.** Thomas **Cranmer**\n**4.** Sir Thomas **More**', { w: 630, size: 28, tab: 'PROVENANCE ALERT', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const enqCard = hstCard(d.fg, '**TERM 1 ENQUIRY:** Under what circumstances did kings rise to power?\n• **William I:** conquest · **King John:** disputed crown\n• **Henry VIII:** **two stages** — peaceful start, then huge power growth!', { w: 680, size: 26, tab: 'KINGS & POWER', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**TODAY IN ROOM H2:**\n**1.** Bosworth & Henry VII   **2.** Young Henry\n**3.** Great Matter   **4.** Break with Rome\n**5.** Monasteries   **6.** Six Wives, Image & Power', { w: 660, size: 27, tab: 'EPISODE 4 ROADMAP', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('display') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bosworth') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'shock', sweat: 1 } } })
    .shot(at('protest') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.96, mood: 'annoyed' } } })
    .shot(at('thomases') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('enquiry') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('display') + 0.1, 2.8);
  d.lower('tick', at('bosworth') + 0.1, 2.8);
  d.lower('arjun', at('protest') + 0.1, 2.8);
  d.lower('scroll', at('thomases') + 0.1, 2.8);
  d.lower('ms_patel', at('enquiry') + 0.1, 3.0);
  d.shake(at('bosworth') + 0.08, 9);
  d.shake(at('protest') + 0.12, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(boardG, at('display') + 0.05, end('display') + 0.18, 775, 375, 0.96);
  d.pop(tickCard, at('bosworth') + 0.06, end('bosworth') + 0.2, 785, 365);
  d.pop(arjunCard, at('protest') + 0.06, end('protest') + 0.2, 775, 365);
  d.pop(scrollCard, at('thomases') + 0.06, end('thomases') + 0.2, 785, 365);
  d.pop(enqCard, at('enquiry') + 0.06, end('enquiry') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.06, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    op(x1, P(t, mid('display', 0.45), 0.22, pop));
    op(x2, P(t, mid('display', 0.68), 0.22, pop));
    op(x3, P(t, mid('display', 0.85), 0.22, pop));
  };
});
