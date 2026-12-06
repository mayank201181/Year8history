/* Scene 6: Chroniclers, bias & long-term legacy.
   Showpiece #1: Custom SVG Medieval Chronicler Bias Lens (animated brass NOP magnifying lens sweeping over
   Matthew Paris's chronicle to expose monk origin, decades-later rumours, and Interdict grudge),
   hstQuote verbatim Matthew Paris, Royal Parchment Rolls vs Chronicles comparison, Mixed Verdict + myths,
   Showpiece #2: Magna Carta's Global Afterlife Timeline (1225 -> 1948) + Singapore Constitution Art. 9 & Malay Annals. */
scene('legacy', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('scroll'); d.who('quill'); d.who('arjun'); d.who('ms_patel'); d.who('tick');

  /* 1. Chronicler Definition ('chron') */
  const chronCard = hstCard(d.fg, '**WHO CALLED HIM “BAD KING JOHN”?**\nA **chronicler** was a writer — often a **monk** — recording events year by year.\nMost famous chroniclers of John (writing AFTER he died):\n• **Roger of Wendover** (1220s–30s)  ·  **Matthew Paris** (1250s)\n  — both monks of **St Albans Abbey**!', { w: 690, size: 25, tab: 'MEDIEVAL CHRONICLERS', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Verbatim Matthew Paris Quote ('paris') */
  const parisQ = hstQuote(d.fg, {
    text: '**Foul as it is**, Hell itself is made **fouler** by the presence of **John**.',
    who: 'Matthew Paris, monk of St Albans Abbey (translated)',
    when: 'mid-1200s',
    w: 710, size: 28,
  });

  /* 3. Showpiece #1: Medieval Chronicler Bias Lens ('nop') */
  const lensG = G(d.fg);
  E('rect', { x: -352, y: -232, width: 704, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, lensG);
  T(lensG, 0, -186, 'CHRONICLER BIAS LENS: CHECK N · O · P!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Miniature parchment strip being inspected
  E('rect', { x: -305, y: -152, width: 610, height: 82, rx: 12, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, lensG);
  T(lensG, 0, -118, '“Hell itself is made fouler by the presence of John.”', { size: 20, weight: 800, anchor: 'middle', fill: '#7F1D1D', font: FB });
  T(lensG, 0, -88, '— Matthew Paris, St Albans Chronicle (mid-1200s)', { size: 17, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });
  // Three NOP filter cards below
  const nopRows = [
    ['NATURE', 'Monk’s moral chronicle of good & bad kings', HST.sky],
    ['ORIGIN', 'Written decades later — partly from rumours', HST.amber],
    ['PURPOSE', 'John taxed the Church → bitter monk bias!', HST.rose],
  ].map(([k, desc, col], i) => {
    const g = G(lensG); tr(g, 0, -18 + i * 78);
    E('rect', { x: -305, y: -30, width: 610, height: 64, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -284, 8, k, { size: 21, weight: 800, fill: col });
    T(g, -162, 7, desc, { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });
  // Animated Brass Magnifying Glass sweeping across the chronicle quote
  const magG = G(lensG);
  E('line', { x1: 30, y1: 30, x2: 72, y2: 72, stroke: '#92400E', 'stroke-width': 14, 'stroke-linecap': 'round' }, magG);
  E('line', { x1: 30, y1: 30, x2: 72, y2: 72, stroke: '#F5B731', 'stroke-width': 7, 'stroke-linecap': 'round' }, magG);
  E('circle', { r: 44, fill: 'rgba(186,230,253,0.25)', stroke: '#F5B731', 'stroke-width': 8 }, magG);
  E('path', { d: 'M-22,-18 A28,28 0 0 1 10,-26', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.8 }, magG);

  /* 4. Useful FOR What? ('useful') */
  const useCmp = hstCompare(d.fg,
    { title: 'LIMITED FOR…', body: '• Finding out what John was **really like**\n• Exaggerated & hostile\n• Needs checking against other evidence', col: HST.rose },
    { title: 'VERY USEFUL FOR…', body: '• Showing how bitterly **churchmen remembered** John\n• Reveals Church anger after the Interdict!', col: HST.emerald },
    { w: 710 }
  );

  /* 5. Chronicles vs Royal Parchment Rolls ('records') */
  const recCmp = hstCompare(d.fg,
    { title: 'MONK CHRONICLES', body: '• Stories & rumours written **after** John died\n• Paint John as cruel, greedy & godless', col: HST.amber },
    { title: 'ROYAL RECORDS (W. L. Warren)', body: '• Thousands of surviving **parchment rolls**\n• Show an **energetic, hard-working** ruler facing **Philip II**!', col: HST.sky },
    { w: 710 }
  );

  /* 6. Mixed Verdict + Myths ('verdict') */
  const verdG = G(d.fg);
  E('rect', { x: -348, y: -225, width: 696, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, verdG);
  T(verdG, 0, -178, 'HISTORIANS’ MIXED VERDICT TODAY', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -310, y: -140, width: 292, height: 158, rx: 16, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3.5 }, verdG);
  T(verdG, -164, -98, 'STRENGTHS', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(verdG, -164, -56, '• Able & energetic\n• Travelled constantly\n• Efficient government', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  E('rect', { x: 18, y: -140, width: 292, height: 158, rx: 16, fill: '#3B1124', stroke: HST.crimson, 'stroke-width': 3.5 }, verdG);
  T(verdG, 164, -98, 'FATAL FLAWS', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(verdG, 164, -56, '• Suspicious & cruel\n• Untrustworthy\n• Destroyed barons’ loyalty', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  // Myths strip below
  const mythBox = G(verdG);
  E('rect', { x: -310, y: 46, width: 620, height: 146, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 3 }, mythBox);
  T(mythBox, 0, 84, 'NOT HISTORICAL EVIDENCE ABOUT 1215:', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mythBox, 0, 122, '✕  **Robin Hood** — legend! Earliest ballads date from the **1400s**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mythBox, 0, 158, '✕  **Shakespeare’s King John (1590s)** — doesn’t even mention Magna Carta!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. Showpiece #2: Magna Carta's Global Afterlife Timeline ('afterlife') */
  const aftTL = hstTimeline(d.fg, 'MAGNA CARTA’S AFTERLIFE: GREW OVER TIME!', [
    ['1225', 'Becomes **English law** (3 clauses remain)'],
    ['1265', 'Tax-by-consent helps **Parliament** grow'],
    ['1628', 'Lawyers reuse it against **Charles I**'],
    ['1791', '**US Bill of Rights** echoes Clause 39'],
    ['1948', '**UN Declaration of Human Rights**'],
  ], { w: 720, stroke: HST.sky });

  /* 8. Eleanor Roosevelt + Singapore Art. 9 & Malay Annals ('world') */
  const worldG = G(d.fg);
  E('rect', { x: -352, y: -232, width: 704, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, worldG);
  T(worldG, 0, -186, 'MAGNA CARTA’S LEGACY TODAY', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Eleanor Roosevelt box
  E('rect', { x: -314, y: -152, width: 628, height: 122, rx: 14, fill: '#FEF9EC', stroke: '#B45309', 'stroke-width': 3.5 }, worldG);
  T(worldG, 0, -110, '“the international Magna Carta of all men everywhere”', { size: 21, weight: 800, anchor: 'middle', fill: '#991B1B', font: FB });
  T(worldG, 0, -72, '— Eleanor Roosevelt on the 1948 UN Declaration of Human Rights', { size: 18, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });
  // Singapore Constitution Article 9 box
  const sgBox = G(worldG);
  E('rect', { x: -314, y: -6, width: 628, height: 108, rx: 14, fill: '#1E293B', stroke: HST.sky, 'stroke-width': 3 }, sgBox);
  T(sgBox, 0, 28, 'SINGAPORE’S CONSTITUTION · ARTICLE 9', { size: 21, weight: 800, anchor: 'middle', fill: HST.sky });
  T(sgBox, 0, 60, 'No person deprived of life or personal liberty', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sgBox, 0, 86, '**“save in accordance with law”** — echoes **Clause 39**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#86EFAC', font: FB });
  // Malay Annals box
  const maBox = G(worldG);
  E('rect', { x: -314, y: 118, width: 628, height: 88, rx: 14, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3 }, maBox);
  T(maBox, 0, 152, 'MALAY ANNALS (SEJARAH MELAYU)', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(maBox, 0, 184, 'Mutual covenant between ruler & subjects — duties on BOTH sides!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('paris') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('nop') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('useful') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('records') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('verdict') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('afterlife') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('world') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(chronCard, at('chron') + 0.06, end('chron') + 0.2, 775, 370);
  d.pop(parisQ, at('paris') + 0.06, end('paris') + 0.2, 775, 365);
  d.pop(lensG, at('nop') + 0.06, end('nop') + 0.2, 785, 385);
  d.pop(useCmp, at('useful') + 0.06, end('useful') + 0.2, 775, 370);
  d.pop(recCmp, at('records') + 0.06, end('records') + 0.2, 775, 370);
  d.pop(verdG, at('verdict') + 0.06, end('verdict') + 0.2, 775, 385);
  d.pop(aftTL, at('afterlife') + 0.06, end('afterlife') + 0.2, 775, 388);
  d.pop(worldG, at('world') + 0.06, end('world') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Brass bias lens sweeps across quote during 'nop'
    const sw = P(t, at('nop') + 0.15, 2.2, ease);
    tr(magG, lerp(-205, 195, sw), -110 + Math.sin(t * 2.6) * 6);
    nopRows.forEach((g, i) => op(g, P(t, mid('nop', 0.14 + i * 0.18), 0.28, pop)));
    op(mythBox, P(t, mid('verdict', 0.50), 0.3, pop));
    aftTL.step(1 + 4 * P(t, mid('afterlife', 0.14), 3.6, linear));
    op(sgBox, P(t, mid('world', 0.36), 0.32, pop));
    op(maBox, P(t, mid('world', 0.68), 0.32, pop));
  };
});
