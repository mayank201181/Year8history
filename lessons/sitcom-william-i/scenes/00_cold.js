/* Scene 0: Cold open (no card). Room H2 display morning — Quill's 1066 exhibition poster with
   3 classic misconceptions (Harold vs Harold, 100% proven arrow in eye, 1066 Domesday Book),
   fact-checked by Arjun, Scroll, Tick, and framed by Ms Patel's Term 1 enquiry question. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 2 · William I and the Norman Conquest'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  // Custom SVG: Quill's 1066 Disaster Exhibition Poster (660x430 centred)
  const posterG = G(d.fg);
  E('rect', { x: -330, y: -215, width: 660, height: 430, rx: 22, fill: '#FEF9EC', stroke: '#B45309', 'stroke-width': 5 }, posterG);
  E('rect', { x: -330, y: -215, width: 660, height: 64, rx: 20, fill: '#7F1D1D' }, posterG);
  T(posterG, 0, -173, 'QUILL’S 1066 EXHIBITION POSTER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  // Blunder 1: Harold vs Harold
  const b1 = G(posterG); tr(b1, 0, -96);
  E('rect', { x: -302, y: -42, width: 604, height: 84, rx: 14, fill: '#FEE2E2', stroke: '#DC2626', 'stroke-width': 3 }, b1);
  // Two identical stick crowns
  [-245, -165].forEach(cx => {
    E('circle', { cx, cy: 6, r: 16, fill: '#FDBA74', stroke: '#1E293B', 'stroke-width': 2.5 }, b1);
    E('polygon', { points: `${cx - 14},-10 ${cx - 10},-26 ${cx},-16 ${cx + 10},-26 ${cx + 14},-10`, fill: '#F59E0B', stroke: '#1E293B', 'stroke-width': 2 }, b1);
  });
  T(b1, -205, 12, 'vs', { size: 20, weight: 800, anchor: 'middle', fill: '#991B1B' });
  T(b1, -125, -4, '1. “HAROLD vs HAROLD!”', { size: 25, weight: 800, fill: '#991B1B' });
  T(b1, -125, 26, 'Wait… same guy fighting himself?!', { size: 20, weight: 700, fill: '#7F1D1D', font: FB });

  // Blunder 2: Arrow in eye 100% proven
  const b2 = G(posterG); tr(b2, 0, 8);
  E('rect', { x: -302, y: -42, width: 604, height: 84, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, b2);
  // Target eye + arrow icon
  E('circle', { cx: -242, cy: 0, r: 24, fill: '#FFFFFF', stroke: '#DC2626', 'stroke-width': 4 }, b2);
  E('circle', { cx: -242, cy: 0, r: 10, fill: '#DC2626' }, b2);
  E('line', { x1: -286, y1: -18, x2: -244, y2: -2, stroke: '#1E293B', 'stroke-width': 4 }, b2);
  E('polygon', { points: '-240,0 -254,-8 -250,4', fill: '#1E293B' }, b2);
  T(b2, -196, -4, '2. ARROW IN EYE = 100% PROVEN!', { size: 24, weight: 800, fill: '#92400E' });
  T(b2, -196, 26, '“The Tapestry shows it, so it’s total fact!”', { size: 20, weight: 700, fill: '#78350F', font: FB });

  // Blunder 3: Domesday 1066
  const b3 = G(posterG); tr(b3, 0, 112);
  E('rect', { x: -302, y: -42, width: 604, height: 84, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, b3);
  E('rect', { x: -280, y: -26, width: 58, height: 52, rx: 8, fill: '#6D28D9', stroke: '#1E293B', 'stroke-width': 2.5 }, b3);
  T(b3, -251, 8, '1066', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b3, -206, -4, '3. DOMESDAY BOOK: 1066!', { size: 24, weight: 800, fill: '#5B21B6' });
  T(b3, -206, 26, '“William counted every single person!”', { size: 20, weight: 700, fill: '#4C1D95', font: FB });

  // Individual debunk cards for Arjun, Scroll, Tick
  const haroldsCard = hstCompare(d.fg,
    { title: 'HAROLD GODWINSON', body: '**King of England**\nEarl of Wessex\nFought at Stamford Bridge & Hastings', col: HST.sky },
    { title: 'HARALD HARDRADA', body: '**King of Norway**\nViking warrior claimant\nKilled at Stamford Bridge', col: HST.rose },
    { w: 690 }
  );
  const stampTwo = hstStamp(d.fg, 'TWO DIFFERENT MEN!', '#EF4444');

  const arrowCard = hstCard(d.fg, '**ARROW IN THE EYE = UNCERTAIN!**\nAlways check the **provenance** of the Bayeux Tapestry:\n**WHO** made it · **WHEN** (1070s) · **WHY** (Norman victory!)', { w: 670, size: 28, tab: 'PROVENANCE CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  // Tick's Domesday date fix panel
  const domeG = G(d.fg);
  E('rect', { x: -335, y: -150, width: 670, height: 300, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.teal, 'stroke-width': 4 }, domeG);
  T(domeG, 0, -104, 'DOMESDAY BOOK — CHECK THE DATE!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -64, width: 175, height: 84, rx: 14, fill: '#450A0A', stroke: '#EF4444', 'stroke-width': 3 }, domeG);
  T(domeG, -202, -12, '1066', { size: 42, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const strike1066 = strike(domeG, -274, -22, -130, '#EF4444');
  const arr20 = arrow(domeG, -102, -22, 66, -22, { color: HST.gold, width: 6 });
  T(domeG, -18, -36, '+20 yrs!', { size: 22, weight: 800, anchor: 'middle', fill: HST.gold });
  E('rect', { x: 78, y: -64, width: 214, height: 84, rx: 14, fill: '#064E3B', stroke: '#22C55E', 'stroke-width': 3.5 }, domeG);
  T(domeG, 185, -12, '1086', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(domeG, 0, 66, 'Ordered **Christmas 1085** · Carried out **1086**', { size: 26, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(domeG, 0, 108, 'Twenty years AFTER Hastings!', { size: 23, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  const enquiryCard = hstCard(d.fg, '**TERM 1 ENQUIRY QUESTION**\nUnder what circumstances did kings rise to power?\nWilliam won by **conquest** — yet claimed to be the **rightful heir**.', { w: 700, size: 28, tab: 'BIG ENQUIRY', tabCol: '#6D28D9', stroke: HST.gold, boldFill: '#FFE45C' });

  const roadmapCard = hstCard(d.fg, '**EPISODE 2 ROADMAP**\n**1.** 1066 crisis   **2.** Battles & Hastings   **3.** Why William won\n**4.** Castles & Harrying   **5.** Feudal & Domesday   **6.** Change & impact', { w: 710, size: 26, tab: 'TODAY IN H2', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 360] })
    .shot(at('poster') - 0.05, { set: 'room', cast: { quill: { x: 225, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('harolds') - 0.05, { set: 'room', cast: { arjun: { x: 220, y: 490, s: 0.96, mood: 'shock' } } })
    .shot(at('arrow') - 0.05, { conf: 'scroll', cast: { scroll: { x: 245, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('domesday') - 0.05, { conf: 'tick', cast: { tick: { x: 245, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('enquiry') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 800, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('poster') + 0.1, 2.8);
  d.lower('arjun', at('harolds') + 0.1, 2.8);
  d.lower('scroll', at('arrow') + 0.1, 2.8);
  d.lower('tick', at('domesday') + 0.1, 2.8);
  d.lower('ms_patel', at('enquiry') + 0.1, 3.0);
  d.shake(at('domesday') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.2, 600, 560);
  d.pop(posterG, at('poster') + 0.06, end('poster') + 0.2, 775, 365);
  d.pop(haroldsCard, at('harolds') + 0.06, end('harolds') + 0.2, 775, 360);
  d.pop(arrowCard, at('arrow') + 0.06, end('arrow') + 0.2, 780, 365);
  d.pop(domeG, at('domesday') + 0.06, end('domesday') + 0.2, 780, 365);
  d.pop(enquiryCard, at('enquiry') + 0.06, end('enquiry') + 0.2, 775, 360);
  d.pop(roadmapCard, at('roadmap') + 0.06, end('roadmap') + 0.2, 775, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // Poster blunders pop in sequence
    [b1, b2, b3].forEach((b, i) => op(b, P(t, mid('poster', 0.1 + i * 0.25), 0.35, pop)));
    // Stamp on Harold vs Harald
    const showStamp = t >= mid('harolds', 0.55) && t < end('harolds') + 0.2;
    if (showStamp) { tr(stampTwo, 775, 575); stampTwo.set(P(t, mid('harolds', 0.55), 0.35, linear)); }
    else op(stampTwo, 0);
    // Domesday strike + arrow
    strike1066.set(P(t, mid('domesday', 0.25), 0.35, ease));
    arr20.set(P(t, mid('domesday', 0.48), 0.4, ease));
  };
});
