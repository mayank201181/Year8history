/* Scene 4: From Chancellor to Führer, 1933–34 (dictator).
   Showpiece: Custom SVG 7-Step 1933–34 Ladder to Dictatorship (colour-coded: Event Exploited,
   Legal/Legal-Looking Step, Force & Terror) progressing step by step from Reichstag Fire
   to Hindenburg's death & Führer + verbatim Otto Wels (SPD, 23 Mar 1933) quote. */
scene('dictator', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll');

  /* 1. Obstacles on 30 Jan 1933 ('checks') */
  const checksCard = hstCard(d.fg, '**30 JAN 1933: CHANCELLOR — NOT YET DICTATOR!**\n• Only **3 Nazis** in cabinet · **No Reichstag majority**\n• President **Hindenburg** could dismiss him at any time\n• Other parties, trade unions & a free press still existed\n• Independent **army** distrusted the **SA** (led by Röhm)', { w: 705, size: 24, tab: '6 OBSTACLES', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 2. The 'Legal Revolution' ('legalrev') */
  const legCard = hstCard(d.fg, '**THE “LEGAL REVOLUTION” (~18 MONTHS)**\n• Hitler removed every check using laws & decrees **backed by terror**\n• Because each step looked **lawful**, judges, civil servants, soldiers & ordinary Germans kept obeying!\n• Democracy’s own laws were used to destroy it.', { w: 705, size: 25, tab: 'WHY LEGALITY MATTERED', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 3. Showpiece: Custom SVG 7-Step 1933–34 Ladder to Dictatorship */
  const ladG = G(d.fg);
  E('rect', { x: -358, y: -250, width: 716, height: 500, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -210, '7 STEPS TO DICTATORSHIP (FEB 1933 – AUG 1934)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Legend row
  [[HST.gold, 'Event exploited', -240], [HST.sky, 'Legal / legal-looking', -35], [HST.crimson, 'Force & terror', 180]].forEach(([col, lbl, lx]) => {
    E('circle', { cx: lx, cy: -180, r: 7, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, ladG);
    T(ladG, lx + 14, -174, lbl, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
  });

  // Vertical spine
  E('line', { x1: -215, y1: -148, x2: -215, y2: 192, stroke: '#F5B731', 'stroke-width': 4 }, ladG);

  const stepsData = [
    ['27–28 Feb 33', '1. **Reichstag Fire** (van der Lubbe) → civil rights suspended', HST.gold],
    ['5 Mar 1933', '2. **Election**: 288 seats (**43.9%**) — still no majority alone', HST.sky],
    ['23 Mar 1933', '3. **Enabling Act** (**444–94**): cabinet makes laws without parliament', HST.sky],
    ['2 May 1933', '4. **Trade unions** shut down → Nazi German Labour Front', HST.crimson],
    ['14 Jul 1933', '5. **One-party state**: law makes Nazis the only legal party', HST.sky],
    ['30 Jun 1934', '6. **Night of the Long Knives**: SS murders Röhm, SA & rivals', HST.crimson],
    ['2 Aug 1934', '7. **Hindenburg dies** → Hitler **Führer**; personal army oath', HST.sky],
  ];

  const stepRows = stepsData.map(([dt, txt, col], i) => {
    const r = G(ladG), y = -132 + i * 54;
    tr(r, 0, y);
    const hl = E('rect', { x: -340, y: -23, width: 680, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    E('circle', { cx: -215, cy: 0, r: 9, fill: col, stroke: '#1F162B', 'stroke-width': 2.5 }, r);
    T(r, -230, 6, dt, { size: 15, weight: 800, anchor: 'end', fill: '#FDE68A', font: FB });
    T(r, -198, 6, txt, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: col === HST.crimson ? '#FCA5A5' : '#FFE45C', font: FB });
    return { r, hl };
  });

  // Footer lesson chip (appears during 'fuhrer')
  const modNote = G(ladG);
  E('rect', { x: -336, y: 214, width: 672, height: 28, rx: 7, fill: 'rgba(34,197,94,0.18)', stroke: HST.emerald, 'stroke-width': 1.5 }, modNote);
  T(modNote, 0, 233, 'Modern safeguards: Germany’s **1949 Basic Law** & Singapore’s **2/3** constitution rule', { size: 15, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#FFE45C', font: FB });

  /* 4. Otto Wels Verbatim Quote ('wels') */
  const welsQuote = hstQuote(d.fg, {
    text: 'Freedom and life can be taken from us, but not our honour.',
    who: 'Otto Wels, SPD leader',
    when: '23 March 1933',
    w: 705,
    size: 28,
  });
  const welsNote = hstCard(d.fg, '**ONLY THE SOCIAL DEMOCRATS (SPD) VOTED AGAINST!**\n• **81 Communist deputies** had been arrested or forced into hiding\n• **SA & SS** packed the hall · Catholic Centre Party promised Church protection\n• Passed **444 votes to 94** — legal foundation of dictatorship!', { w: 705, size: 23, stroke: HST.sky, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('legalrev') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'neutral' } } })
    .shot(at('fire') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('mar5') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('enabling') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('wels') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'sad' } } })
    .shot(at('unions') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('knives') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('fuhrer') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } });

  d.pop(checksCard, at('checks') + 0.06, end('checks') + 0.2, 775, 370);
  d.pop(legCard, at('legalrev') + 0.06, end('legalrev') + 0.2, 785, 370);
  d.pop(welsQuote, at('wels') + 0.06, end('wels') + 0.2, 785, 250);
  d.pop(welsNote, mid('wels', 0.28), end('wels') + 0.2, 785, 505);

  return t => {
    d.upd(t);
    const l1 = win(t, at('fire') - 0.05, end('enabling') + 0.2, 0.2);
    const l2 = win(t, at('unions') - 0.05, end('fuhrer') + 0.3, 0.2);
    const lVis = Math.max(l1, l2);
    op(ladG, lVis);
    if (lVis > 0) {
      tr(ladG, 778, 385, 0.95);
      const revT = [at('fire'), at('mar5'), at('enabling'), at('unions'), mid('unions', 0.45), at('knives'), at('fuhrer')];
      let activeIdx = 0;
      revT.forEach((rt, i) => { if (t >= rt - 0.02) activeIdx = i; });
      stepRows.forEach(({ r, hl }, i) => {
        const p = P(t, revT[i], 0.32, pop);
        op(r, p);
        attr(hl, 'fill', i === activeIdx ? 'rgba(245,183,49,0.22)' : 'rgba(255,255,255,0.05)');
        attr(hl, 'stroke-width', i === activeIdx ? 3.5 : 1.8);
      });
      op(modNote, P(t, mid('fuhrer', 0.55), 0.35, pop));
    }
  };
});
