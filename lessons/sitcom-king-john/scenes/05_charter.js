/* Scene 5: Magna Carta: seal, failure & survival (1215-1225).
   Showpiece #1: Custom SVG Runnymede Wax-Seal Parchment Charter (animated Great Seal stamping onto parchment),
   Showpiece #2: Custom SVG King-Under-the-Law Balance Scales (Clause 39: Rule of Law),
   hstQuote verbatim Clause 40, Clause 61 enforcement, Pope Innocent III annulment (24 Aug 1215),
   First Barons' War + John's death (Oct 1216), and 1216 -> 1217 -> 1225 Survival Flowchart. */
scene('charter', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('scroll'); d.who('ms_patel'); d.who('arjun'); d.who('quill'); d.who('tick');

  /* 1. Showpiece #1: Runnymede Wax-Seal Parchment Charter ('runny') */
  const runnyG = G(d.fg);
  // Parchment body + wooden rollers
  E('rect', { x: -330, y: -206, width: 660, height: 412, rx: 14, fill: linGrad('#FEF9EC', '#EAD7A7', true), stroke: '#92400E', 'stroke-width': 5 }, runnyG);
  E('rect', { x: -350, y: -228, width: 700, height: 32, rx: 16, fill: '#B45309', stroke: '#451A03', 'stroke-width': 4 }, runnyG);
  E('rect', { x: -350, y: 196, width: 700, height: 32, rx: 16, fill: '#B45309', stroke: '#451A03', 'stroke-width': 4 }, runnyG);
  T(runnyG, 0, -146, 'MAGNA CARTA  (“GREAT CHARTER”)', { size: 30, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  T(runnyG, 0, -108, 'Runnymede (Thames meadow near Windsor) · 15 June 1215', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });
  // Faux Latin calligraphy lines
  for (let i = 0; i < 6; i++) {
    E('line', { x1: -275, y1: -66 + i * 28, x2: i === 5 ? 40 : 275, y2: -66 + i * 28, stroke: '#92400E', 'stroke-width': 3.5, opacity: 0.45, 'stroke-linecap': 'round' }, runnyG);
  }
  T(runnyG, -275, 118, 'Written in Latin · 63 clauses', { size: 21, weight: 800, fill: '#451A03', font: FB });
  T(runnyG, -275, 150, '4 original 1215 copies survive today', { size: 19, weight: 700, fill: '#78350F', font: FB });
  // Molten red wax ribbon + Great Seal stamping down!
  const sealG = G(runnyG); tr(sealG, 195, 106);
  E('polygon', { points: '-22,20 -34,70 -10,56 0,74 10,56 34,70 22,20', fill: '#991B1B', stroke: '#450A0A', 'stroke-width': 2.5 }, sealG);
  E('circle', { r: 58, fill: glow('#EF4444'), opacity: 0.55 }, sealG);
  E('circle', { r: 48, fill: ball('#DC2626', '#7F1D1D'), stroke: '#FFE45C', 'stroke-width': 4 }, sealG);
  E('circle', { r: 36, fill: 'none', stroke: '#FCA5A5', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, sealG);
  T(sealG, 0, -4, 'GREAT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sealG, 0, 17, 'SEAL', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sealChip = chip(d.fg, 'SEALED WITH WAX — NEVER SIGNED!', { size: 24, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFFFFF' });

  /* 2. Charter definition ('charter') */
  const chDef = hstCard(d.fg, '**WHAT IS A CHARTER?**\nA formal written grant of rights, approved with a royal **seal**.\n• **63 Latin clauses** (numbered centuries later)\n• Most fixed barons’ specific complaints (reliefs, widows, forests)\n• **Four landmark clauses** carried lasting principles!', { w: 690, size: 26, tab: '63 CLAUSES', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3. Clauses 1 & 12 ('c12') */
  const c12G = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, c12G);
  T(c12G, 0, -166, 'LANDMARK CLAUSES: CHURCH & TAX', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -305, y: -124, width: 610, height: 112, rx: 16, fill: '#312E81', stroke: HST.violet, 'stroke-width': 3.5 }, c12G);
  T(c12G, -278, -80, 'CLAUSE 1', { size: 24, weight: 800, fill: '#DDD6FE' });
  T(c12G, -278, -42, '“The English Church shall be **free**.”  (Church rights)', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const c12Box = G(c12G);
  E('rect', { x: -305, y: 18, width: 610, height: 162, rx: 16, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3.5 }, c12Box);
  T(c12Box, -278, 62, 'CLAUSE 12  ·  NO TAX WITHOUT CONSENT!', { size: 24, weight: 800, fill: '#86EFAC' });
  T(c12Box, -278, 102, 'No **scutage** or extra aid without the', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c12Box, -278, 134, '**common counsel of the kingdom**', { size: 24, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(c12Box, -278, 164, '(except three customary feudal aids)', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });

  /* 4. Showpiece #2: King-Under-the-Law Balance Scales ('c39') */
  const lawG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, lawG);
  T(lawG, 0, -184, 'CLAUSE 39: THE RULE OF LAW', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Balance pillar
  E('rect', { x: -84, y: 36, width: 168, height: 20, rx: 8, fill: '#B45309' }, lawG);
  E('rect', { x: -9, y: -110, width: 18, height: 148, fill: '#D97706' }, lawG);
  const lawBeam = G(lawG); tr(lawBeam, 0, -100);
  E('line', { x1: -200, y1: 0, x2: 200, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, lawBeam);
  // Left pan: Heavy LAW OF THE LAND book (goes DOWN = supreme!)
  E('line', { x1: -182, y1: 0, x2: -182, y2: 72, stroke: '#E2E8F0', 'stroke-width': 3 }, lawBeam);
  E('rect', { x: -252, y: 24, width: 140, height: 64, rx: 10, fill: '#14532D', stroke: '#86EFAC', 'stroke-width': 3.5 }, lawBeam);
  T(lawBeam, -182, 54, 'LAW OF', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lawBeam, -182, 76, 'THE LAND', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Right pan: Crown (held accountable beneath the Law!)
  E('line', { x1: 182, y1: 0, x2: 182, y2: 72, stroke: '#E2E8F0', 'stroke-width': 3 }, lawBeam);
  E('path', { d: 'M134,64 L126,24 L158,44 L182,16 L206,44 L238,24 L230,64 Z', fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 2.5 }, lawBeam);
  T(lawBeam, 182, 86, 'THE KING', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Bottom rule card
  E('rect', { x: -310, y: 82, width: 620, height: 118, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: HST.emerald, 'stroke-width': 3 }, lawG);
  T(lawG, 0, 118, 'No **free man** imprisoned or punished except by', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(lawG, 0, 148, '**lawful judgement** or the **law of the land**!', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C', font: FB });
  T(lawG, 0, 180, 'Principle: **Even the king is UNDER the law!**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });

  /* 5. Verbatim Clause 40 Quote + Villeins Limit ('c40') */
  const q40 = hstQuote(d.fg, {
    text: 'To no one will we **sell**, to no one **deny** or **delay** right or **justice**.',
    who: 'Clause 40, Magna Carta (modern translation)',
    when: '15 June 1215',
    w: 710, size: 28,
  });
  const limChip = chip(d.fg, 'Limit: “Free men” = minority · NOT unfree peasants (villeins)!', { size: 23, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  /* 6. Clause 61 Enforcement ('c61') */
  const c61Card = hstCard(d.fg, '**CLAUSE 61: THE SECURITY CLAUSE**\nA council of **25 barons** could seize the king’s **castles and lands** if John broke the charter!\n**Why it doomed 1215:** No medieval king would accept barons policing him for long!', { w: 670, size: 26, tab: '25 BARONS POLICE THE KING', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 7. Annulled + First Barons' War ('annul') */
  const annCard = hstCard(d.fg, '**1215 COLLAPSED IN TEN WEEKS!**\n• Neither side trusted the other\n• John appealed to overlord **Pope Innocent III**\n• **24 August 1215:** Pope **annuls** Magna Carta\n• Result: **First Barons’ War (1215–1217)** begins!', { w: 680, size: 26, tab: 'SHORT-TERM FAILURE', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const annStamp = hstStamp(d.fg, 'ANNULLED!', '#EF4444');

  /* 8. Louis Invades & John Dies ('death') */
  const dTL = hstTimeline(d.fg, 'WAR & KING JOHN’S DEATH (1216)', [
    ['May', 'Rebels invite Prince **Louis of France**'],
    ['Oct', 'John dies of **dysentery** at Newark'],
    ['Heir', '9-year-old son becomes **Henry III**'],
  ], { w: 710, stroke: HST.sky });

  /* 9. Showpiece #3: 1216 -> 1217 -> 1225 Survival Flowchart ('reissue') */
  const survG = G(d.fg);
  E('rect', { x: -352, y: -225, width: 704, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.emerald, 'stroke-width': 4 }, survG);
  T(survG, 0, -180, 'HOW MAGNA CARTA SURVIVED — CHANGED!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sNodes = [
    [-222, -40, '1216 & 1217', 'William Marshal\nreissues charter\nfor Henry III', HST.amber],
    [0,    -40, 'DROPPED:', 'Clauses 12 & 61\nremoved so rebels\nleave Louis!', HST.sky],
    [222,  -40, '1225 LAW!', 'Henry III reissues\nfor a tax — becomes\nENGLISH LAW!', HST.emerald],
  ].map(([cx, cy, top, body, col], i) => {
    const g = G(survG); tr(g, cx, cy);
    E('rect', { x: -96, y: -88, width: 192, height: 186, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -48, top, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -4, body, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 27 });
    if (i < 2) E('path', { d: 'M100,0 L122,0 M114,-8 L123,0 L114,8', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    return g;
  });
  E('rect', { x: -312, y: 100, width: 624, height: 84, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: HST.emerald, 'stroke-width': 2.5 }, survG);
  T(survG, 0, 136, 'Memory hook:', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(survG, 0, 166, '**Sixteen, seventeen, twenty-five** — that’s how the charter stayed alive!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('charter') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('c12') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('c39') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('c40') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('c61') - 0.05, { conf: 'quill', cast: { quill: { x: 265, y: 450, s: 1.04, mood: 'shock' } } })
    .shot(at('annul') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('death') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('reissue') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'happy' } } });

  d.shake(mid('runny', 0.58), 7);
  d.shake(mid('annul', 0.45), 9);

  d.pop(runnyG, at('runny') + 0.06, end('runny') + 0.2, 775, 365);
  d.pop(sealChip, mid('runny', 0.62), end('runny') + 0.2, 775, 625);
  d.pop(chDef, at('charter') + 0.06, end('charter') + 0.2, 775, 365);
  d.pop(c12G, at('c12') + 0.06, end('c12') + 0.2, 775, 385);
  d.pop(lawG, at('c39') + 0.06, end('c39') + 0.2, 775, 385);
  d.pop(q40, at('c40') + 0.06, end('c40') + 0.2, 775, 325);
  d.pop(limChip, mid('c40', 0.55), end('c40') + 0.2, 775, 540);
  d.pop(c61Card, at('c61') + 0.06, end('c61') + 0.2, 785, 370);
  d.pop(annCard, at('annul') + 0.06, end('annul') + 0.2, 775, 385);
  d.pop(dTL, at('death') + 0.06, end('death') + 0.2, 775, 375);
  d.pop(survG, at('reissue') + 0.06, end('reissue') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Wax seal slams onto Runnymede parchment
    const sp = P(t, mid('runny', 0.55), 0.40, pop);
    op(sealG, clamp(sp * 2));
    tr(sealG, 195, 106, Math.max(0.01, lerp(1.85, 1.0, sp)));
    op(c12Box, P(t, mid('c12', 0.30), 0.35, pop));
    // King-under-the-law beam tilts cleanly so LAW weighs heavier (down on left)
    tr(lawBeam, 0, -100, 1, lerp(0, -12, P(t, mid('c39', 0.25), 0.8, ease)));
    // Annulled stamp
    const anOn = t >= mid('annul', 0.42) && t <= end('annul') + 0.2;
    op(annStamp, anOn ? 1 : 0);
    if (anOn) { tr(annStamp, 775, 102, 0.84); annStamp.set(P(t, mid('annul', 0.42), 0.38, linear)); }
    dTL.step(1 + P(t, mid('death', 0.34), 0.35, linear) + P(t, mid('death', 0.68), 0.35, linear));
    sNodes.forEach((g, i) => op(g, P(t, mid('reissue', 0.12 + i * 0.26), 0.3, pop)));
  };
});
