/* Scene 3: The 'Great Matter' (Section 3).
   Showpiece: Custom SVG Pope's Dilemma Tug-of-War (Henry VIII vs Emperor Charles V, Catherine's nephew,
   controlling Rome after May 1527, trapping Pope Clement VII in the middle), plus 1527 succession crisis,
   civil war fear, Anne Boleyn & Leviticus, Annulment vs Divorce comparison, 1529 Blackfriars court,
   and Wolsey's fall (1529–30). */
scene('matter', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('quill'); d.who('scroll'); d.who('tick');

  /* 1. 1527 Crisis Dashboard ('crisis') */
  const criG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, criG);
  T(criG, 0, -174, 'THE ‘GREAT MATTER’ · 1527', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cStats = [
    ['18 YEARS', 'Married to Catherine (aged 41 in 1527)', HST.sky],
    ['6+ PREGNANCIES', 'Son Henry (Jan 1511) died after ~7 weeks', HST.amber],
    ['1 SURVIVING CHILD', 'Princess Mary (born Feb 1516) — NO male heir!', HST.crimson],
  ].map(([big, sub, col], i) => {
    const r = G(criG); tr(r, 0, -90 + i * 108);
    E('rect', { x: -312, y: -42, width: 624, height: 84, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -288, -6, big, { size: 25, weight: 800, fill: col });
    T(r, -288, 26, sub, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 2. Fear of Civil War ('fear') */
  const fearCard = hstCard(d.fg, '**WHY DID A SON MATTER SO MUCH?**\n• **No woman** had ever been accepted as ruling queen of England.\n• Last female claim (1100s) triggered years of civil war.\n• The **Wars of the Roses** had ended only **40 years** earlier!', { w: 690, size: 27, tab: 'FEAR OF CIVIL WAR', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 3. Anne Boleyn + Leviticus ('anne') */
  const anneCmp = hstCompare(d.fg,
    { title: 'ANNE BOLEYN (~1526)', col: HST.rose, body: '• Lady at court Henry fell in love with.\n• **Refused to be his mistress** — she wanted to be **queen**!\n• Made ending the first marriage urgent.' },
    { title: 'CONSCIENCE & BIBLE', col: HST.gold, body: '• Henry pointed to **Leviticus** in the Bible: marrying a brother’s wife brings childlessness.\n• Argued the Pope’s 1509 dispensation had been **wrong**!' },
    { w: 710 });

  /* 4. Annulment vs Modern Divorce ('annul') */
  const annCard = hstCard(d.fg, '**NOT A MODERN DIVORCE!**\n• Henry sought an **ANNULMENT** — a Church ruling that his marriage to Catherine had **never been valid** in the first place.\n• Popes had granted annulments to kings before — so why not now?', { w: 680, size: 27, tab: 'KEY TERM', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const annStamp = hstStamp(d.fg, 'ANNULMENT!', '#F5B731');

  /* 5. Showpiece: Custom SVG Pope's Dilemma Tug-of-War ('pope') */
  const popeG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, popeG);
  T(popeG, 0, -188, 'THE POPE’S DILEMMA · MAY 1527', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top centre: Pope Clement VII
  const pBox = G(popeG); tr(pBox, 0, -108);
  E('rect', { x: -138, y: -44, width: 276, height: 88, rx: 16, fill: '#334155', stroke: '#F8FAFC', 'stroke-width': 4 }, pBox);
  T(pBox, 0, -6, 'POPE CLEMENT VII', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pBox, 0, 24, 'Trapped in the middle!', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Bottom left: Henry VIII
  const hBox = G(popeG); tr(hBox, -210, 82);
  E('rect', { x: -124, y: -56, width: 248, height: 112, rx: 16, fill: '#451A03', stroke: HST.gold, 'stroke-width': 3.5 }, hBox);
  T(hBox, 0, -16, 'HENRY VIII', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hBox, 0, 14, '“Grant my', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hBox, 0, 38, 'annulment!”', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Bottom right: Charles V + Catherine link
  const cBox = G(popeG); tr(cBox, 198, 62);
  E('rect', { x: -136, y: -66, width: 272, height: 132, rx: 16, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 4 }, cBox);
  T(cBox, 0, -30, 'EMPEROR CHARLES V', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cBox, 0, 2, 'Catherine’s NEPHEW!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cBox, 0, 30, 'Troops sacked Rome', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cBox, 0, 52, '(May 1527) → “REFUSE!”', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Arrows pulling on Pope
  const aLeft = arrow(popeG, -175, 22, -72, -60, { color: HST.gold, width: 6, head: 16 });
  const aRight = arrow(popeG, 165, -8, 72, -60, { color: HST.crimson, width: 7, head: 18 });
  // Bottom note
  E('rect', { x: -318, y: 158, width: 636, height: 52, rx: 12, fill: '#1E293B', stroke: HST.sky, 'stroke-width': 2.5 }, popeG);
  T(popeG, 0, 191, 'TRAP: Charles V was Catherine’s NEPHEW — NOT brother or father!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  /* 6. Blackfriars Court 1529 ('court') */
  const crtCard = hstCard(d.fg, '**BLACKFRIARS COURT · 1529**\n• Catherine insisted her marriage to Arthur was **never consummated** — so her marriage to Henry was valid.\n• She knelt before Henry in public and appealed to Rome.\n• **July 1529:** **Cardinal Campeggio** adjourned the court — case called back to Rome!', { w: 690, size: 25, tab: 'CATHERINE FIGHTS BACK', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 7. Fall of Wolsey ('fall') */
  const fallTL = hstTimeline(d.fg, 'THE FALL OF CARDINAL WOLSEY', [
    ['Jul 1529', 'Blackfriars court fails — case returns to **Rome**'],
    ['Oct 1529', 'Wolsey stripped of **Lord Chancellor**'],
    ['1530', 'Arrested for treason; falls ill & **dies at Leicester**'],
    ['Result', 'Normal route blocked → Henry seeks a **radical break**'],
  ], { w: 710, stroke: HST.rose });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('fear') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.04, mood: 'shock' } } })
    .shot(at('anne') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('annul') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('pope') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.95, mood: 'shock' } } })
    .shot(at('court') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('fall') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } });

  d.pop(criG, at('crisis') + 0.06, end('crisis') + 0.2, 775, 385);
  d.pop(fearCard, at('fear') + 0.06, end('fear') + 0.2, 785, 365);
  d.pop(anneCmp, at('anne') + 0.06, end('anne') + 0.2, 775, 380);
  d.pop(annCard, at('annul') + 0.06, end('annul') + 0.2, 785, 325);
  d.pop(popeG, at('pope') + 0.06, end('pope') + 0.2, 775, 385);
  d.pop(crtCard, at('court') + 0.06, end('court') + 0.2, 775, 365);
  d.pop(fallTL, at('fall') + 0.06, end('fall') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    cStats.forEach((r, i) => op(r, P(t, mid('crisis', 0.10 + i * 0.26), 0.28, pop)));
    const stOn = t >= mid('annul', 0.45) && t <= end('annul') + 0.2;
    op(annStamp, stOn ? 1 : 0);
    if (stOn) { tr(annStamp, 785, 545); annStamp.set(P(t, mid('annul', 0.45), 0.36, linear)); }
    // Pope's tug-of-war arrows animate in
    aLeft.set(P(t, mid('pope', 0.14), 0.5, easeOut));
    aRight.set(P(t, mid('pope', 0.38), 0.5, easeOut));
    // Gentle wobble on trapped Pope box
    const wob = t >= at('pope') && t <= end('pope') + 0.2 ? Math.sin(t * 7) * 5 : 0;
    tr(pBox, wob, -108);
    fallTL.step(1 + 3.5 * P(t, at('fall') + 0.1, end('fall') - at('fall') - 0.5, linear));
  };
});
