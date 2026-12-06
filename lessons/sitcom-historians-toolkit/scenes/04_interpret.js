/* Scene 4: Interpretations — why historians disagree.
   Showpiece: Source vs Interpretation split, hstQuote verbatim Matthew Paris verdict on King John,
   Custom SVG Interpretation Spectrum of King John (VILLAIN <-> CAPABLE RULER),
   4-Pillar Why Interpretations Differ grid, Year 8 debates (incl. Singapore 2019 Bicentennial),
   and 4-step Evaluation Pipeline. */
scene('interpret', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('scroll'); d.who('quill'); d.who('arjun'); d.who('ms_patel');

  /* 1. Source vs Interpretation ('def') */
  const defComp = hstCompare(d.fg,
    { title: 'A SOURCE', body: 'Comes **from the past** itself.\n\nChronicle, law, letter, poster, coin, photo, speech.', col: HST.gold },
    { title: 'AN INTERPRETATION', body: 'A **later account** built from sources.\n\nHistorian’s book, documentary, museum, film, statue.', col: HST.violet },
    { w: 710 }
  );

  /* 2. Matthew Paris verbatim quote ('john1') */
  const parisQ = hstQuote(d.fg, {
    text: 'Foul as it is, **Hell itself is made fouler** by the presence of John.',
    who: 'Matthew Paris, St Albans Abbey',
    when: 'mid-1200s',
    w: 700, size: 28,
  });
  const johnBanner = chip(d.fg, 'KING JOHN (reigned 1199–1216)', { size: 24, fill: '#7F1D1D', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 3. Showpiece: Custom SVG Interpretation Spectrum of King John ('john2') */
  const specG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, specG);
  T(specG, 0, -182, 'INTERPRETATION SPECTRUM: KING JOHN', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Spectrum bar with gradient & arrows
  E('rect', { x: -310, y: -8, width: 620, height: 16, rx: 8, fill: linGrad('#EF4444', '#22C55E', false) }, specG);
  T(specG, -310, 42, '← VILLAIN', { size: 23, weight: 800, anchor: 'start', fill: '#FCA5A5' });
  T(specG, 310, 42, 'CAPABLE RULER →', { size: 23, weight: 800, anchor: 'end', fill: '#86EFAC' });
  // 4 plotted markers
  const mkNode = (cx, up, col, t1, t2) => {
    const g = G(specG);
    E('line', { x1: cx, y1: 0, x2: cx, y2: up ? -66 : 86, stroke: col, 'stroke-width': 3 }, g);
    E('circle', { cx, cy: 0, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
    const by = up ? -136 : 88;
    E('rect', { x: cx - 122, y: by, width: 244, height: 72, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, by + 28, t1, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, by + 54, t2, { size: 17, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const sp1 = mkNode(-215, true, HST.crimson, 'Matthew Paris (1200s)', 'Monk chronicler');
  const sp2 = mkNode(-105, false, HST.rose, 'Robin Hood films', 'Needs a villain');
  const sp3 = mkNode(75, true, HST.amber, 'Recent historians', 'Hard-working, cruel');
  const sp4 = mkNode(210, false, HST.emerald, 'W. L. Warren (1961)', 'Capable administrator');

  /* 4. Four Reasons Interpretations Differ ('why') */
  const whyG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.violet, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -182, '4 REASONS INTERPRETATIONS DIFFER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pillars = [
    ['1. EVIDENCE', 'What records or stories were available?', HST.sky],
    ['2. FOCUS', 'Which question or side of the person was studied?', HST.gold],
    ['3. CONTEXT', 'When was it written? What had just happened?', HST.emerald],
    ['4. VALUES & PURPOSE', 'Moral lesson, entertainment, or balanced history?', HST.rose],
  ].map(([hd, bd, col], i) => {
    const cx = (i % 2 === 0) ? -168 : 168, cy = (i < 2) ? -58 : 108;
    const g = G(whyG); tr(g, cx, cy);
    E('rect', { x: -152, y: -66, width: 304, height: 132, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 20, 270, FB, 600);
    ls.forEach((l, k) => T(g, 0, 10 + k * 28, l, { size: 20, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 5. Worked Comparison: Paris vs Modern Historians ('model') */
  const modComp = hstCompare(d.fg,
    { title: 'MATTHEW PARIS (1200s)', body: 'Monk after the **1208 Interdict** (Church quarrel).\nRelied on **stories & rumours** to teach a **moral lesson**.', col: HST.rose },
    { title: 'MODERN HISTORIANS', body: 'Read daily **royal government records** of justice & finance.\nAim for **evidence-based balance**.', col: HST.emerald },
    { w: 710 }
  );
  const notLie = chip(d.fg, 'Different views ≠ someone is lying!', { size: 25, fill: '#4C1D95', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 6. Other Year 8 Interpretation Debates ('other') */
  const othG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, othG);
  T(othG, 0, -184, 'INTERPRETATION DEBATES IN YEAR 8', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const debRows = [
    ['Hitler’s rise', 'Mass Depression votes vs Jan 1933 conservative deal', HST.rose],
    ['French Revolution', 'Class conflict (Lefebvre) vs politics & ideas (Cobban, Furet)', HST.sky],
    ['Suffragettes', 'Did militancy win the vote, or harden opposition?', HST.violet],
    ['Singapore 2019', 'Bicentennial framed 1819 in 700-yr Temasek story (1299)', HST.emerald],
  ].map(([hd, bd, col], i) => {
    const r = G(othG); tr(r, 0, -108 + i * 86);
    E('rect', { x: -322, y: -32, width: 644, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -2, hd, { size: 22, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 18, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 7. How to Evaluate an Interpretation ('eval') */
  const evalCard = hstCard(d.fg, '**HOW TO EVALUATE AN INTERPRETATION**\n**1.** Spot its **main claim**\n**2.** Test against evidence **for and against**\n**3.** Check **how it was made** (NOP for interpretations)\n**4.** Judge **how far** it is convincing!', { w: 680, size: 27, tab: '4-STEP CHECKLIST', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('john1') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('john2') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('model') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('other') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(defComp, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(johnBanner, at('john1') + 0.06, end('john1') + 0.2, 775, 195);
  d.pop(parisQ, at('john1') + 0.14, end('john1') + 0.2, 775, 395);
  d.pop(specG, at('john2') + 0.06, end('john2') + 0.2, 775, 385);
  d.pop(whyG, at('why') + 0.06, end('why') + 0.2, 775, 385);
  d.pop(modComp, at('model') + 0.06, end('model') + 0.2, 785, 325);
  d.pop(notLie, mid('model', 0.62), end('model') + 0.2, 785, 555);
  d.pop(othG, at('other') + 0.06, end('other') + 0.2, 775, 385);
  d.pop(evalCard, at('eval') + 0.06, end('eval') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    op(sp1, P(t, mid('john2', 0.08), 0.28, pop));
    op(sp2, P(t, mid('john2', 0.22), 0.28, pop));
    op(sp3, P(t, mid('john2', 0.38), 0.28, pop));
    op(sp4, P(t, mid('john2', 0.54), 0.32, pop));
    pillars.forEach((g, i) => op(g, P(t, mid('why', 0.08 + i * 0.14), 0.26, pop)));
    debRows.forEach((r, i) => op(r, P(t, mid('other', 0.08 + i * 0.14), 0.26, pop)));
  };
});
