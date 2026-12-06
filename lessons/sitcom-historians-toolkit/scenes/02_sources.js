/* Scene 2: Primary sources, inference & NOP.
   Showpiece: Custom SVG Primary vs Secondary Magnifying Glass comparing Bayeux Tapestry vs 2015 textbook,
   PRIMARY != TRUE stamp, hstQuote verbatim 1085 Anglo-Saxon Chronicle, Inference frame card,
   animated radial NOP Hub, and Corroboration dual-chronicle check. */
scene('sources', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('scroll'); d.who('ms_patel'); d.who('arjun');

  /* 1. Source definition grid ('def') */
  const srcG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, srcG);
  T(srcG, 0, -162, 'WHAT IS A HISTORICAL SOURCE?', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(srcG, 0, -124, 'Anything left behind from the past that tells us about it:', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const srcItems = [
    ['Chronicle', HST.amber], ['Law', HST.sky], ['Letter', HST.rose], ['Poster', HST.violet],
    ['Photo', HST.teal], ['Coin', HST.gold], ['Building', HST.emerald], ['Speech', '#FB923C'],
  ];
  const srcTiles = srcItems.map(([lbl, col], i) => {
    const colIdx = i % 4, rowIdx = Math.floor(i / 4);
    const g = G(srcG); tr(g, -234 + colIdx * 156, -24 + rowIdx * 116);
    E('rect', { x: -66, y: -40, width: 132, height: 80, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, 9, lbl, { size: 23, weight: 800, anchor: 'middle', fill: col });
    return g;
  });

  /* 2. Showpiece: Primary vs Secondary Magnifying Glass ('prisec' + 'trap') */
  const magPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, magPanel);
  // Left column: Primary
  E('rect', { x: -328, y: -195, width: 312, height: 390, rx: 16, fill: '#2B1F12', stroke: HST.gold, 'stroke-width': 3.5 }, magPanel);
  T(magPanel, -172, -154, 'PRIMARY SOURCE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(magPanel, -172, -122, 'Made AT the time', { size: 20, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // mini Bayeux Tapestry banner illustration
  E('rect', { x: -294, y: -96, width: 244, height: 112, rx: 8, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, magPanel);
  E('line', { x1: -286, y1: -76, x2: -58, y2: -76, stroke: '#991B1B', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, magPanel);
  E('line', { x1: -286, y1: -2, x2: -58, y2: -2, stroke: '#991B1B', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, magPanel);
  T(magPanel, -172, -45, 'BAYEUX TAPESTRY', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(magPanel, -172, -18, 'c. 10–15 yrs after 1066', { size: 17, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });
  T(magPanel, -172, 54, 'Probably for Bishop Odo', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(magPanel, -172, 84, '(William’s half-brother)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const priNote = T(magPanel, -172, 148, 'Tells the **Norman side**!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C' });

  // Right column: Secondary
  E('rect', { x: 16, y: -195, width: 312, height: 390, rx: 16, fill: '#122438', stroke: HST.sky, 'stroke-width': 3.5 }, magPanel);
  T(magPanel, 172, -154, 'SECONDARY SOURCE', { size: 24, weight: 800, anchor: 'middle', fill: HST.sky });
  T(magPanel, 172, -122, 'Written LATER', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // mini 2015 textbook illustration
  E('rect', { x: 64, y: -96, width: 216, height: 112, rx: 10, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3 }, magPanel);
  E('rect', { x: 64, y: -96, width: 24, height: 112, rx: 4, fill: '#1E3A8A' }, magPanel);
  T(magPanel, 184, -48, 'SCHOOL TEXTBOOK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(magPanel, 184, -18, 'Published 2015', { size: 18, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  T(magPanel, 172, 54, 'Uses earlier primary', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(magPanel, 172, 84, 'sources & evidence', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const secNote = T(magPanel, 172, 148, 'Can be **more balanced**!', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C' });

  // Custom Brass Magnifying Glass sweeping across
  const glassG = G(magPanel);
  E('line', { x1: 38, y1: 38, x2: 88, y2: 88, stroke: '#92400E', 'stroke-width': 16, 'stroke-linecap': 'round' }, glassG);
  E('line', { x1: 38, y1: 38, x2: 88, y2: 88, stroke: '#F5B731', 'stroke-width': 8, 'stroke-linecap': 'round' }, glassG);
  E('circle', { r: 54, fill: 'rgba(186,230,253,0.22)', stroke: '#F5B731', 'stroke-width': 9 }, glassG);
  E('path', { d: 'M-28,-22 A36,36 0 0 1 12,-34', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.75 }, glassG);

  const trapStamp = hstStamp(d.fg, 'PRIMARY ≠ TRUE', '#EF4444');

  /* 3. Inference ('infer' + 'quote' + 'model') */
  const inferCard = hstCard(d.fg, '**INFERENCE = READING BETWEEN THE LINES**\nWork out what a source **suggests** beyond what it says directly — backed by its exact words!', { w: 660, size: 29, tab: 'SOURCE SKILL', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  const domQuote = hstQuote(d.fg, {
    text: '…nor indeed (**it is a shame to relate**, but it seemed no shame to him to do) one ox nor one cow nor **one pig** which was there left out, and not put down in his record.',
    who: 'Anglo-Saxon Chronicle',
    when: '1085 (Domesday survey)',
    w: 710, size: 24,
  });

  const modelCard = hstCard(d.fg, '**Frame:** “This suggests… because it says…”\n• **Tight royal control** — not even **‘one pig’** was left out\n• **English resentment** — called **‘a shame to relate’**', { w: 700, size: 26, tab: 'MODEL ANSWER', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 4. Custom SVG NOP Radial Hub ('nop') */
  const nopG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, nopG);
  T(nopG, 0, -190, 'PROVENANCE CHECK: N · O · P', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // connector lines
  E('line', { x1: 0, y1: 12, x2: -180, y2: -94, stroke: '#94A3B8', 'stroke-width': 4 }, nopG);
  E('line', { x1: 0, y1: 12, x2: 180, y2: -94, stroke: '#94A3B8', 'stroke-width': 4 }, nopG);
  E('line', { x1: 0, y1: 42, x2: 0, y2: 112, stroke: '#94A3B8', 'stroke-width': 4 }, nopG);
  // centre hub
  E('rect', { x: -115, y: -22, width: 230, height: 74, rx: 14, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 3.5 }, nopG);
  T(nopG, 0, 12, 'THE SOURCE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nopG, 0, 38, 'content + provenance', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  const nopBox = (cx, cy, title, l1, l2, fill, stroke) => {
    const g = G(nopG); tr(g, cx, cy);
    E('rect', { x: -148, y: -56, width: 296, height: 112, rx: 14, fill, stroke, 'stroke-width': 3.5 }, g);
    T(g, 0, -20, title, { size: 24, weight: 800, anchor: 'middle', fill: stroke });
    T(g, 0, 12, l1, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 38, l2, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  };
  const bN = nopBox(-180, -108, 'NATURE', 'What kind of source?', 'diary, poster, law, speech', '#1E1B4B', HST.sky);
  const bO = nopBox(180, -108, 'ORIGIN', 'Who? When? Where?', 'Were they there? Which side?', '#0F2E22', HST.emerald);
  const bP = nopBox(0, 154, 'PURPOSE', 'Why was it made?', 'Who was meant to see it?', '#3B1124', HST.rose);

  /* 5. Corroboration ('corrob') */
  const corrobCard = hstCompare(d.fg,
    { title: 'NORMAN CHRONICLE', body: 'Written from the **conquerors’** point of view', col: HST.sky },
    { title: 'ENGLISH CHRONICLE', body: 'Written from the **conquered** point of view', col: HST.amber },
    { w: 690 }
  );
  const corrobBanner = chip(d.fg, 'If opposing sides AGREE → Corroborated (more trustworthy!)', { size: 23, fill: '#14532D', stroke: HST.emerald, sw: 3, color: '#FFFFFF' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('prisec') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('infer') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('quote') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('model') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nop') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('corrob') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(srcG, at('def') + 0.06, end('def') + 0.2, 775, 380);
  d.pop(inferCard, at('infer') + 0.06, end('infer') + 0.2, 775, 365);
  d.pop(modelCard, at('model') + 0.06, end('model') + 0.2, 775, 530);
  d.pop(nopG, at('nop') + 0.06, end('nop') + 0.2, 785, 385);
  d.pop(corrobCard, at('corrob') + 0.06, end('corrob') + 0.25, 775, 330);
  d.pop(corrobBanner, mid('corrob', 0.35), end('corrob') + 0.25, 775, 545);

  return t => {
    d.upd(t);
    srcTiles.forEach((g, i) => op(g, P(t, mid('def', 0.14 + i * 0.09), 0.25, pop)));
    // Magnifying glass comparison stays up for prisec + trap
    const mVis = win(t, at('prisec') - 0.05, end('trap') + 0.22, 0.22);
    op(magPanel, mVis);
    if (mVis > 0) {
      tr(magPanel, 775, 385, 0.97);
      const sweep = P(t, mid('prisec', 0.50), 0.9, ease);
      tr(glassG, lerp(-172, 172, sweep), -42 + Math.sin(t * 2.5) * 8);
      op(priNote, P(t, mid('trap', 0.25), 0.3, linear));
      op(secNote, P(t, mid('trap', 0.55), 0.3, linear));
    }
    const ts = t >= at('trap') + 0.15 && t <= end('trap') + 0.2;
    op(trapStamp, ts ? 1 : 0);
    if (ts) { tr(trapStamp, 775, 130); trapStamp.set(P(t, at('trap') + 0.15, 0.38, linear)); }
    // Quote stays up for quote + model (shifted upward for model)
    const qVis = win(t, at('quote') - 0.05, end('model') + 0.22, 0.22);
    op(domQuote, qVis);
    if (qVis > 0) {
      const sh = P(t, at('model') - 0.05, 0.45, ease);
      tr(domQuote, 775, lerp(365, 240, sh), lerp(1, 0.92, sh));
    }
    // NOP boxes
    op(bN, P(t, mid('nop', 0.28), 0.28, pop));
    op(bO, P(t, mid('nop', 0.44), 0.28, pop));
    op(bP, P(t, mid('nop', 0.58), 0.28, pop));
  };
});
