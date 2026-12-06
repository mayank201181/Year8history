/* Scene 7: Save yourself some marks (3 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('quill'); d.who('tick');

  const banner = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree 1066 memory hooks + six classic William I exam traps!', { w: 700, size: 31, stroke: HST.gold, boldFill: '#FFE45C' });

  // 3 memory hook rows in one clean panel
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -166, 'THREE WILLIAM I MEMORY HOOKS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hookData = [
    ['1', 'Fierce Swords, Pevensey, Hastings', 'Fulford 20 Sept → Stamford 25 → Pevensey 28 → Hastings 14 Oct', HST.sky],
    ['2', 'PHL — Preparation, Harold, Luck', 'Sort why William won into 3 boxes — then explain the LINKS!', HST.amber],
    ['3', 'Kings Build Knights’ Villages', 'King → Barons & bishops → Knights → Villeins (feudal pyramid)', HST.emerald],
  ];
  const hookRows = hookData.map(([num, title, sub, col], i) => {
    const r = G(hooksG); tr(r, 0, -90 + i * 116);
    E('rect', { x: -330, y: -46, width: 660, height: 94, rx: 16, fill: 'rgba(42,30,64,0.92)', stroke: col, 'stroke-width': 3 }, r);
    E('circle', { cx: -292, cy: 0, r: 22, fill: col }, r);
    T(r, -292, 8, num, { size: 24, weight: 800, anchor: 'middle', fill: '#140E21' });
    T(r, -254, -8, title, { size: 23, weight: 800, fill: col });
    T(r, -254, 24, sub, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Mixing up Harold & Harald, or Stamford Bridge & Hastings\n✓  **Harold Godwinson** (England) vs **Harald Hardrada** (Norway); 25 Sept vs 14 Oct!'],
    ['t2', 'TRAP 2', '✗  Telling the story of Hastings when asked WHY William won\n✓  Sort into **PHL**, **link** the factors, and reach a **judgement**!'],
    ['t3', 'TRAP 3', '✗  Stating the arrow-in-the-eye as fact, or ignoring provenance\n✓  Arrow is **uncertain** · Bayeux Tapestry = **Bishop Odo, 1070s**, 1800s repairs!'],
    ['t4', 'TRAP 4', '✗  Saying William ruled all England after Hastings, or 100,000 proven\n✓  Crowned **Christmas Day 1066**, revolts to **1071** · Orderic’s figure unchecked!'],
    ['t5', 'TRAP 5', '✗  Dating Domesday to 1066 or calling it a full person census\n✓  Ordered **Christmas 1085**, carried out **1086** · missed London, Winchester & north!'],
    ['t6', 'TRAP 6', '✗  Writing only about change in change-and-continuity answers\n✓  Balance **change AND continuity** — always ask **change for whom?**'],
  ].map(([id, tab, text]) => [id, hstCard(d.fg, text, { w: 705, size: 26, tab, tabCol: '#B91C1C', stroke: HST.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'arjun', cast: { arjun: { x: 235, y: 465, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'ms_patel', cast: { ms_patel: { x: 235, y: 465, s: 1.0, mood: 'neutral' } } })
    .shot(at('t3') - 0.05, { conf: 'scroll', cast: { scroll: { x: 235, y: 460, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'quill', cast: { quill: { x: 235, y: 460, s: 1.0, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'tick', cast: { tick: { x: 235, y: 460, s: 1.0, mood: 'shock', sweat: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_patel', cast: { ms_patel: { x: 235, y: 465, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.05, end('intro') + 0.15, 775, 360);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.15, 780, 385);
  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.05, end(id) + (idx === TRAPS.length - 1 ? 0.25 : 0.15), 780, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.28), 0.35, pop)));
  };
});
