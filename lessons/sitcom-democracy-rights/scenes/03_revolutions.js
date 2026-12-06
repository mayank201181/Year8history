/* Scene 3: The age of revolutions, natural rights & abolition.
   Showpieces: Custom SVG Separation of Powers 3-Branch Balance Diagram (Montesquieu: Law-Makers,
   Leaders, Independent Courts balanced on a golden fulcrum), US Declaration 1776 verbatim quote,
   Locke -> USA -> France -> Haiti + Contradiction flow diagram, and 1807 Trade vs 1833 Slavery compare. */
scene('revolutions', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. John Locke 1689 ('locke') */
  const lockeCard = hstCard(d.fg,
    '**JOHN LOCKE (1632–1704) — TWO TREATISES (1689)**\n• **Natural rights (LLP):** **Life**, **Liberty**, **Property**\n• Rights exist **before any government**\n• Rule **by consent** — break that trust, and people may **replace** the ruler!',
    { w: 675, size: 26, tab: 'NATURAL RIGHTS · LLP', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Separation of Powers 3-Branch Balance Diagram ('sep') */
  const sepG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, sepG);
  T(sepG, 0, -188, 'MONTESQUIEU: SEPARATION OF POWERS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sepG, 0, -158, 'Split power into 3 independent branches so NO ruler holds total control!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Central fulcrum pedestal + animated balance beam
  E('polygon', { points: '-42,135 42,135 0,46', fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 3 }, sepG);
  E('rect', { x: -135, y: 135, width: 270, height: 22, rx: 8, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 2.5 }, sepG);
  const beamG = G(sepG); tr(beamG, 0, 46);
  E('line', { x1: -220, y1: 0, x2: 220, y2: 0, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, beamG);
  E('circle', { cx: 0, cy: 0, r: 12, fill: '#FFE45C', stroke: '#1E293B', 'stroke-width': 3 }, beamG);

  // Branch 1: Law-Makers (left)
  const b1 = G(sepG); tr(b1, -218, -56);
  E('rect', { x: -102, y: -66, width: 204, height: 132, rx: 16, fill: '#1E3A5F', stroke: HST.sky, 'stroke-width': 3.5 }, b1);
  T(b1, 0, -30, '1. LAW-MAKERS', { size: 20, weight: 800, anchor: 'middle', fill: HST.sky });
  T(b1, 0, 2, 'Parliament / Congress', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(b1, 0, 32, 'Debate & pass laws', { size: 17, weight: 600, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Branch 2: Leaders (top centre)
  const b2 = G(sepG); tr(b2, 0, -76);
  E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 16, fill: '#3B1D4E', stroke: HST.violet, 'stroke-width': 3.5 }, b2);
  T(b2, 0, -22, '2. LEADERS', { size: 20, weight: 800, anchor: 'middle', fill: HST.violet });
  T(b2, 0, 8, 'President / Ministers', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(b2, 0, 34, 'Run government', { size: 17, weight: 600, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // Branch 3: Independent Courts (right)
  const b3 = G(sepG); tr(b3, 218, -56);
  E('rect', { x: -102, y: -66, width: 204, height: 132, rx: 16, fill: '#144332', stroke: HST.emerald, 'stroke-width': 3.5 }, b3);
  T(b3, 0, -30, '3. COURTS', { size: 20, weight: 800, anchor: 'middle', fill: HST.emerald });
  T(b3, 0, 2, 'Independent Judges', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(b3, 0, 32, 'Fair trials & check laws', { size: 17, weight: 600, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Mutual check arrows + bottom strip
  E('rect', { x: -318, y: 172, width: 636, height: 42, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2 }, sepG);
  T(sepG, 0, 199, 'Each branch checks the others — protecting citizens from abuse!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. US Declaration Verbatim Quote ('us') */
  const usQuote = hstQuote(d.fg, {
    text: 'We hold these truths to be self-evident, that all men are created equal … Life, Liberty and the pursuit of Happiness.',
    who: 'US Declaration of Independence (Thomas Jefferson)',
    when: '4 Jul 1776',
    w: 710, size: 26,
  });

  /* 4. Flow Diagram: Locke -> USA -> France -> Haiti + Contradiction ('const' + 'contra' + 'haiti') */
  const flowG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -192, 'HOW NATURAL RIGHTS TRAVELLED — & WHO WAS LEFT OUT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkBox = (x, y, w, h, title, l1, l2, fill, stroke) => {
    const g = G(flowG); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, -24, title, { size: 17.5, weight: 800, anchor: 'middle', fill: stroke });
    T(g, 0, 6, l1, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 30, l2, { size: 16, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const fUS = mkBox(-220, -96, 206, 114, 'USA (1776–91)', 'President & Congress', 'Free speech · Fair trials', '#1E3A5F', HST.sky);
  const fFR = mkBox(0, -96, 206, 114, 'FRANCE (1789)', 'Rights of Man:', '“Free & equal in rights”', '#3B1D4E', HST.violet);
  const fHT = mkBox(220, -96, 206, 114, 'HAITI (1791–1804)', 'Enslaved people win', 'freedom & first state!', '#144332', HST.emerald);

  const fCon = G(flowG); tr(fCon, 0, 56);
  E('rect', { x: -322, y: -62, width: 644, height: 126, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: HST.crimson, 'stroke-width': 3 }, fCon);
  T(fCon, 0, -26, 'THE CONTRADICTION: UNIVERSAL WORDS, HUGE EXCLUSIONS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fCon, 0, 6, '• Jefferson enslaved 600+ people · US slavery lasted until 1865', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fCon, 0, 38, '• Olympe de Gouges (1791) executed 1793 · French women voted 1944', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const fHaitiNote = G(flowG); tr(fHaitiNote, 0, 178);
  E('rect', { x: -322, y: -36, width: 644, height: 72, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: HST.emerald, 'stroke-width': 2.5 }, fHaitiNote);
  T(fHaitiNote, 0, -4, 'WORDS OUTGREW THEIR WRITERS!', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(fHaitiNote, 0, 24, 'Enslaved people, women & campaigners used those words to win rights', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. British abolition campaigners ('abol1') */
  const ab1Card = hstCard(d.fg,
    '**BRITISH ABOLITION (ENDING BY LAW)**\n• **Campaigners:** Thomas Clarkson, William Wilberforce, & formerly enslaved writer **Olaudah Equiano**\n• **Methods:** mass petitions & sugar boycotts\n• **Resistance:** revolts by enslaved people (e.g. **Jamaica 1831–32**)',
    { w: 685, size: 25, tab: 'MASS CAMPAIGN + RESISTANCE', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 6. 1807 Trade vs 1833 Slavery compare ('abol2') */
  const ab2Comp = hstCompare(d.fg,
    { title: '1807: SLAVE TRADE', body: 'Abolished the British **slave trade**\nShips could no longer trade enslaved people\n**Slavery itself went on!**', col: HST.amber },
    { title: '1833: SLAVERY ACT', body: 'Abolished **slavery** in most of Empire (**1834**)\n**£20 million** paid to slave owners\nUnpaid **‘apprenticeships’** to **1838**', col: HST.emerald },
    { w: 700 }
  );
  const twoStamp = hstStamp(d.fg, '1807 ≠ 1833!', '#F59E0B');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sep') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('us') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('const') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('contra') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'annoyed' } } })
    .shot(at('haiti') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('abol1') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('abol2') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } });

  d.pop(lockeCard, at('locke') + 0.06, end('locke') + 0.2, 775, 375);
  d.pop(sepG, at('sep') + 0.06, end('sep') + 0.2, 775, 385);
  d.pop(usQuote, at('us') + 0.06, end('us') + 0.2, 775, 375);
  d.pop(ab1Card, at('abol1') + 0.06, end('abol1') + 0.2, 775, 375);
  d.pop(ab2Comp, at('abol2') + 0.06, end('abol2') + 0.25, 775, 325);

  return t => {
    d.upd(t);
    // Gentle balance beam rock on separation of powers
    const tilt = Math.sin(t * 2.1) * (S.reduce ? 1 : 4.5);
    tr(beamG, 0, 46, 1, tilt);
    op(b1, P(t, mid('sep', 0.14), 0.28, pop));
    op(b2, P(t, mid('sep', 0.34), 0.28, pop));
    op(b3, P(t, mid('sep', 0.54), 0.28, pop));

    // Flow panel spans const + contra + haiti
    const flVis = win(t, at('const') - 0.04, end('haiti') + 0.22, 0.20);
    op(flowG, flVis);
    if (flVis > 0) {
      tr(flowG, 775, 385, 0.96);
      op(fUS, P(t, at('const') + 0.08, 0.3, pop));
      op(fFR, P(t, mid('const', 0.45), 0.3, pop));
      op(fCon, P(t, at('contra') + 0.08, 0.35, pop));
      op(fHT, P(t, at('haiti') + 0.08, 0.35, pop));
      op(fHaitiNote, P(t, mid('haiti', 0.25), 0.35, pop));
    }

    const st2 = t >= mid('abol2', 0.50);
    op(twoStamp, st2 ? 1 : 0);
    if (st2) { tr(twoStamp, 775, 575, 0.90); twoStamp.set(P(t, mid('abol2', 0.50), 0.36, linear)); }
  };
});
