/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his "King John Blockbuster" movie poster full of 4 myths (felt-tip pen signing Magna Carta,
   freeing every peasant, creating democracy, fighting Robin Hood). Arjun, Scroll and Tick bust all 4 myths;
   Ms Patel frames Term 1's two core questions; Archive Fever Ep 3 Title Card with 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 3: King John and Magna Carta'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  /* Location pill */
  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's "King John Blockbuster" Myth Poster */
  const posterG = G(d.fg);
  E('rect', { x: -338, y: -238, width: 676, height: 476, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, posterG);
  E('rect', { x: -318, y: -218, width: 636, height: 56, rx: 12, fill: '#7F1D1D' }, posterG);
  T(posterG, 0, -180, 'KING JOHN: THE BLOCKBUSTER!  (by Quill)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1 (top-left): King John "signing" Magna Carta with a giant neon felt-tip pen
  const p1 = G(posterG); tr(p1, -158, -58);
  E('rect', { x: -152, y: -90, width: 304, height: 178, rx: 14, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, p1);
  T(p1, 0, -60, 'MYTH 1: “SIGNED IT!”', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F' });
  // mini parchment sheet
  E('rect', { x: -115, y: -42, width: 150, height: 108, rx: 6, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 2.5 }, p1);
  for (let i = 0; i < 4; i++) E('line', { x1: -98, y1: -20 + i * 16, x2: 18, y2: -20 + i * 16, stroke: '#B45309', 'stroke-width': 2.5 }, p1);
  // dramatic squiggle signature
  E('path', { d: 'M-96,46 Q-74,30 -54,48 T-10,44 T18,46', fill: 'none', stroke: '#2563EB', 'stroke-width': 4, 'stroke-linecap': 'round' }, p1);
  // giant blue felt-tip marker pen
  const penG = G(p1); tr(penG, 72, 2, 1, -35);
  E('rect', { x: -12, y: -56, width: 24, height: 84, rx: 6, fill: '#2563EB', stroke: SC_INK, 'stroke-width': 3 }, penG);
  E('polygon', { points: '-10,28 10,28 0,52', fill: '#0F172A' }, penG);
  E('rect', { x: -12, y: -68, width: 24, height: 14, rx: 3, fill: '#60A5FA', stroke: SC_INK, 'stroke-width': 2.5 }, penG);
  T(p1, 0, 74, '“With a felt-tip pen!”', { size: 16, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  const x1 = cross(p1, 38, '#DC2626'); tr(x1, 0, 4);

  // Panel 2 (top-right): "FREED EVERY PEASANT!"
  const p2 = G(posterG); tr(p2, 160, -58);
  E('rect', { x: -152, y: -90, width: 304, height: 178, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, p2);
  T(p2, 0, -60, 'MYTH 2: RIGHTS FOR ALL?', { size: 19, weight: 800, anchor: 'middle', fill: '#166534' });
  T(p2, 0, -8, '“FREED EVERY', { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p2, 0, 24, 'PEASANT IN 1215!”', { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p2, 0, 62, '(Even unfree villeins?)', { size: 18, weight: 700, anchor: 'middle', fill: '#15803D', font: FB });
  const x2 = cross(p2, 34, '#DC2626'); tr(x2, 108, 12);

  // Panel 3 (bottom-left): "ROBIN HOOD!"
  const p3 = G(posterG); tr(p3, -158, 130);
  E('rect', { x: -152, y: -86, width: 304, height: 172, rx: 14, fill: '#FCE7F3', stroke: '#BE185D', 'stroke-width': 3 }, p3);
  T(p3, 0, -56, 'MYTH 3: STARRING…', { size: 19, weight: 800, anchor: 'middle', fill: '#9D174D' });
  // mini green archer hat + arrow
  E('path', { d: 'M-112,24 Q-78,-30 -44,24 Z', fill: '#16A34A', stroke: SC_INK, 'stroke-width': 2.5 }, p3);
  E('line', { x1: -64, y1: -8, x2: -44, y2: -32, stroke: '#DC2626', 'stroke-width': 4, 'stroke-linecap': 'round' }, p3);
  T(p3, 38, -2, 'ROBIN HOOD', { size: 24, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(p3, 38, 28, 'vs KING JOHN!', { size: 22, weight: 800, anchor: 'middle', fill: '#9D174D' });
  T(p3, 0, 64, '(100% real eyewitness?)', { size: 18, weight: 700, anchor: 'middle', fill: '#831843', font: FB });
  const x3 = cross(p3, 34, '#DC2626'); tr(x3, 108, 10);

  // Panel 4 (bottom-right): "DEMOCRACY 1215!"
  const p4 = G(posterG); tr(p4, 160, 130);
  E('rect', { x: -152, y: -86, width: 304, height: 172, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, p4);
  T(p4, 0, -56, 'MYTH 4: INSTANT PEACE!', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(p4, 0, -6, '“DEMOCRACY', { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p4, 0, 26, 'CREATED 1215!”', { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(p4, 0, 62, '(And peace forever?)', { size: 18, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  const x4 = cross(p4, 34, '#DC2626'); tr(x4, 108, 10);

  /* Stamp + Great Seal emblem for 'seal' */
  const sealStamp = hstStamp(d.fg, 'SEALED, NOT SIGNED!', '#EF4444');
  const waxBadge = G(d.fg);
  E('circle', { r: 62, fill: ball('#DC2626', '#7F1D1D'), stroke: '#FFE45C', 'stroke-width': 5 }, waxBadge);
  E('circle', { r: 46, fill: 'none', stroke: '#FCA5A5', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, waxBadge);
  T(waxBadge, 0, -6, 'GREAT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(waxBadge, 0, 18, 'SEAL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Confessional & framing cards */
  const freeCard = hstCard(d.fg, '**WHO DID 1215 ACTUALLY PROTECT?**\n• **Free men** (barons, churchmen, townspeople)\n• **NOT** unfree peasants (**villeins**) — the majority!\n• **Robin Hood** = legend (earliest ballads: **1400s**)', { w: 650, size: 26, tab: 'FACT CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const tickCard = hstCard(d.fg, '**DEMOCRACY IN 1215? NO!**\n• Democracy came **centuries later**\n• Pope Innocent III **cancelled (annulled)** Magna Carta within **ten weeks**!', { w: 640, size: 27, tab: 'TIMELINE REALITY', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**TERM 1 ENQUIRY QUESTIONS:**\n**1.** How did King John **rise to power** in **1199**?\n**2.** Step by step, how did he **lose** it?', { w: 660, size: 28, tab: 'KINGS & POWER', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**EPISODE 3 ROADMAP:**\n**1199** Inheritance  →  **1204** Normandy lost\n**1208–13** Pope quarrel  →  **1214–15** Barons & **Magna Carta**\nPlus: **Chronicler bias** & global legacy!', { w: 670, size: 26, tab: 'YOUR ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('poster') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('seal') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('free') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('tick') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'shock', sweat: 1 } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('poster') + 0.1, 2.8);
  d.lower('arjun', at('seal') + 0.1, 2.8);
  d.lower('scroll', at('free') + 0.1, 2.8);
  d.lower('tick', at('tick') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 3.0);
  d.shake(at('seal') + 0.14, 8);
  d.shake(at('tick') + 0.12, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(freeCard, at('free') + 0.08, end('free') + 0.2, 785, 365);
  d.pop(tickCard, at('tick') + 0.08, end('tick') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.08, end('patel') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const pVis = win(t, at('poster') - 0.05, end('seal') + 0.22, 0.22);
    op(posterG, pVis);
    if (pVis > 0) {
      tr(posterG, 775, 405, 0.94);
      op(x1, P(t, mid('seal', 0.20), 0.25, pop));
      op(x2, P(t, mid('seal', 0.45), 0.25, pop));
      op(x3, P(t, mid('seal', 0.60), 0.25, pop));
      op(x4, P(t, mid('seal', 0.75), 0.25, pop));
    }
    const stOn = t >= mid('seal', 0.32) && t <= end('seal') + 0.22;
    op(sealStamp, stOn ? 1 : 0);
    if (stOn) { tr(sealStamp, 775, 102, 0.84); sealStamp.set(P(t, mid('seal', 0.32), 0.38, linear)); }
    const wbVis = win(t, mid('seal', 0.55), end('seal') + 0.22, 0.18);
    op(waxBadge, wbVis);
    if (wbVis > 0) tr(waxBadge, 1082, 595, 0.8 + 0.18 * P(t, mid('seal', 0.55), 0.35, pop));
  };
});
