/* Scene 6: The Great Depression, 1929-33 (depression).
   Showpiece 1: Custom SVG Registered Unemployed Bar Chart (1928-32, drawn to scale: 1.4m -> 5.6m, ~6m peak).
   Showpiece 2: Custom SVG Article 48 Decrees vs Reichstag Laws Flip Chart (1930 -> 1931 -> 1932, 13 days sat).
   Showpiece 3: Custom SVG Nazi vs Communist Reichstag Seats Chart (1928 -> Nov 1932)
   + Full Enquiry Causal Chain & 30 January 1933 closing card. */
scene('depression', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. Oct 1929 Wall Street Crash ('crash') */
  const crashCard = hstCard(d.fg, '**OCTOBER 1929: WALL STREET CRASH**\n• Weeks after **Stresemann** died (**3 Oct 1929**), NY shares collapsed\n• Sparked the **Great Depression** — a worldwide economic slump\n• Even hit **Singapore**: rubber & tin prices collapsed!', { w: 690, size: 26, tab: 'THE CIRCLE BREAKS', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const crashStamp = hstStamp(d.fg, 'CRASH!', '#EF4444');

  /* 2. Showpiece 1: Custom SVG Unemployment Bar Chart 1928-32 ('unemp') */
  const unG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, unG);
  T(unG, 0, -194, 'REGISTERED UNEMPLOYED IN GERMANY (1928–32)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unG, 0, -166, 'Yearly averages in millions · drawn strictly to scale', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Chart baseline y=135, scale 42 px per million (6m = 252 px -> y = -117)
  const baseY = 135, pxPerM = 42;
  for (let m = 0; m <= 6; m++) {
    const yy = baseY - m * pxPerM;
    E('line', { x1: -270, y1: yy, x2: 300, y2: yy, stroke: m === 6 ? '#EF4444' : '#334155', 'stroke-width': m === 6 ? 2.5 : 1.5, 'stroke-dasharray': m === 6 ? '8 6' : null }, unG);
    T(unG, -282, yy + 6, m + 'm', { size: 17, weight: 700, anchor: 'end', fill: m === 6 ? '#FCA5A5' : '#94A3B8', font: FB });
  }
  T(unG, -256, baseY - 6 * pxPerM - 10, 'Peak: ~6 million (early 1932 — roughly 1 in 3 workers!)', { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
  const uData = [
    ['1928', 1.4, HST.gold], ['1929', 1.9, HST.amber], ['1930', 3.1, '#FB923C'],
    ['1931', 4.5, HST.rose], ['1932', 5.6, HST.crimson],
  ];
  const uBars = uData.map(([yr, val, col], i) => {
    const cx = -210 + i * 112, fullH = val * pxPerM;
    const rect = E('rect', { x: cx - 34, y: baseY, width: 68, height: 0, rx: 6, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, unG);
    const lblY = val >= 5.0 ? baseY - fullH + 28 : baseY - fullH - 10;
    const valT = T(unG, cx, lblY, val.toFixed(1) + 'm', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(unG, cx, baseY + 28, yr, { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    return { rect, valT, fullH };
  });
  T(unG, 0, 206, 'US loans recalled + **1931 banking crisis** → unemployment roughly quadrupled!', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });

  /* 3. Brüning Card ('bruning') */
  const brunCard = hstCard(d.fg, '**DEMOCRACY BROKE BEFORE HITLER!**\n• **March 1930**: coalition split over unemployment benefit\n• Hindenburg appointed **Heinrich Brüning** (Centre Party)\n• Cut wages, benefits & spending → nicknamed **“the Hunger Chancellor”**', { w: 700, size: 26, tab: 'MARCH 1930', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 4. Showpiece 2: Article 48 Decrees vs Reichstag Laws Flip Chart ('decrees') */
  const decG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, decG);
  T(decG, 0, -194, 'PARLIAMENT BYPASSED: LAWS vs ARTICLE 48 DECREES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Legend
  E('rect', { x: -230, y: -168, width: 22, height: 18, rx: 4, fill: HST.emerald }, decG);
  T(decG, -200, -153, 'Reichstag Laws', { size: 18, weight: 800, fill: '#86EFAC', font: FB });
  E('rect', { x: 25, y: -168, width: 22, height: 18, rx: 4, fill: HST.crimson }, decG);
  T(decG, 55, -153, 'Article 48 Decrees', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });

  const dBaseY = 128, dScale = 2.35; // 100 items = 235 px -> top at -107
  E('line', { x1: -300, y1: dBaseY, x2: 300, y2: dBaseY, stroke: '#F8FAFC', 'stroke-width': 3 }, decG);
  const dData = [
    ['1930', 98, 5, '94 days sat'],
    ['1931', 34, 44, '41 days sat'],
    ['1932', 5, 66, 'ONLY 13 DAYS!'],
  ];
  const dCols = dData.map(([yr, laws, decs, days], i) => {
    const cx = -200 + i * 200;
    const hL = laws * dScale, hD = decs * dScale;
    const rL = E('rect', { x: cx - 54, y: dBaseY - hL, width: 48, height: hL, rx: 6, fill: HST.emerald, stroke: '#FFFFFF', 'stroke-width': 2 }, decG);
    const tL = T(decG, cx - 30, dBaseY - hL - 10, String(laws), { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
    const rD = E('rect', { x: cx + 6, y: dBaseY - hD, width: 48, height: hD, rx: 6, fill: HST.crimson, stroke: '#FFFFFF', 'stroke-width': 2 }, decG);
    const tD = T(decG, cx + 30, dBaseY - hD - 10, String(decs), { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(decG, cx, dBaseY + 30, yr, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(decG, cx, dBaseY + 58, days, { size: 17, weight: 800, anchor: 'middle', fill: i === 2 ? '#FFE45C' : '#94A3B8', font: FB });
    return { rL, tL, rD, tD, hL, hD };
  });

  /* 5. Showpiece 3: Extremist Reichstag Seats Chart ('seats' + 'comm') */
  const seatG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.rose, 'stroke-width': 4 }, seatG);
  T(seatG, 0, -194, 'EXTREMIST SEATS IN THE REICHSTAG (1928–32)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -240, y: -168, width: 22, height: 18, rx: 4, fill: HST.crimson }, seatG);
  T(seatG, -210, -153, 'Nazi seats', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  E('rect', { x: 25, y: -168, width: 22, height: 18, rx: 4, fill: HST.sky }, seatG);
  T(seatG, 55, -153, 'Communist seats', { size: 18, weight: 800, fill: '#7DD3FC', font: FB });

  const sBaseY = 112, sScale = 0.92; // 230 seats = 211.6 px -> y = -99.6
  E('line', { x1: -305, y1: sBaseY, x2: 305, y2: sBaseY, stroke: '#F8FAFC', 'stroke-width': 3 }, seatG);
  const sData = [
    ['May 1928', 12, 54], ['Sep 1930', 107, 77], ['Jul 1932', 230, 89], ['Nov 1932', 196, 100],
  ];
  const nBars = [], cBars = [];
  sData.forEach(([lbl, naz, com], i) => {
    const cx = -225 + i * 150;
    const hN = naz * sScale, hC = com * sScale;
    const gN = G(seatG);
    E('rect', { x: cx - 44, y: sBaseY - hN, width: 40, height: hN, rx: 5, fill: HST.crimson, stroke: '#FFFFFF', 'stroke-width': 2 }, gN);
    T(gN, cx - 24, sBaseY - hN - 8, String(naz), { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    nBars.push(gN);

    const gC = G(seatG);
    E('rect', { x: cx + 4, y: sBaseY - hC, width: 40, height: hC, rx: 5, fill: HST.sky, stroke: '#FFFFFF', 'stroke-width': 2 }, gC);
    T(gC, cx + 24, sBaseY - hC - 8, String(com), { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    cBars.push(gC);

    T(seatG, cx, sBaseY + 28, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  const commNote = G(seatG);
  E('rect', { x: -316, y: 154, width: 632, height: 64, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: HST.sky, 'stroke-width': 2.5 }, commNote);
  T(commNote, 0, 182, 'Many unemployed backed **Communists** — fear of revolution pushed', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(commNote, 0, 206, 'farmers, shopkeepers & middle-class voters toward **Hitler**!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Causal Chain ('link') + 30 January 1933 ('jan33') */
  const linkCard = hstCard(d.fg, '**LINKING THE CIRCUMSTANCES (1918–1933)**\n• **Versailles** left lasting national bitterness\n• **1923** shattered middle-class savers\n• **PR** weakened coalitions · **Article 48** bypassed parliament\n• **1929 Depression** broke the fragile US-loan recovery!', { w: 700, size: 25, tab: 'ENQUIRY LINK', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  const janCard = hstCard(d.fg, '**30 JANUARY 1933: HITLER APPOINTED CHANCELLOR**\nWeimar democracy had already been:\n• **Hollowed out from above** (Article 48 decree rule)\n• **Rejected from below** (mass votes for anti-democratic parties)', { w: 700, size: 26, tab: 'END OF THE ROAD', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('unemp') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('bruning') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('decrees') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('seats') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('comm') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'neutral' } } })
    .shot(at('link') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('jan33') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } });

  d.shake(mid('crash', 0.35), 9);
  d.pop(crashCard, at('crash') + 0.06, end('crash') + 0.2, 775, 345);
  d.pop(unG, at('unemp') + 0.06, end('unemp') + 0.2, 775, 385);
  d.pop(brunCard, at('bruning') + 0.06, end('bruning') + 0.2, 775, 365);
  d.pop(decG, at('decrees') + 0.06, end('decrees') + 0.2, 775, 385);
  d.pop(linkCard, at('link') + 0.06, end('link') + 0.2, 775, 370);
  d.pop(janCard, at('jan33') + 0.06, end('jan33') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    const cs = t >= mid('crash', 0.35) && t <= end('crash') + 0.2;
    op(crashStamp, cs ? 1 : 0);
    if (cs) { tr(crashStamp, 775, 565); crashStamp.set(P(t, mid('crash', 0.35), 0.36, linear)); }

    // Unemployment bars grow smoothly during 'unemp'
    uBars.forEach(({ rect, valT, fullH }, i) => {
      const p = P(t, mid('unemp', 0.14 + i * 0.13), 0.45, easeOut);
      const hh = fullH * p;
      attr(rect, 'y', baseY - hh); attr(rect, 'height', hh);
      op(valT, p);
    });

    // Decrees vs Laws bars grow cleanly during 'decrees'
    dCols.forEach(({ rL, tL, rD, tD, hL, hD }, i) => {
      const p = P(t, mid('decrees', 0.12 + i * 0.22), 0.45, easeOut);
      attr(rL, 'y', dBaseY - hL * p); attr(rL, 'height', hL * p); op(tL, p);
      attr(rD, 'y', dBaseY - hD * p); attr(rD, 'height', hD * p); op(tD, p);
    });

    // Extremist seats stays up across seats + comm
    const sVis = win(t, at('seats') - 0.05, end('comm') + 0.22, 0.22);
    op(seatG, sVis);
    if (sVis > 0) {
      tr(seatG, 780, 385, 0.96);
      nBars.forEach((g, i) => op(g, P(t, mid('seats', 0.12 + i * 0.18), 0.28, pop)));
      cBars.forEach((g, i) => op(g, P(t, mid('comm', 0.06 + i * 0.12), 0.26, pop)));
      op(commNote, P(t, mid('comm', 0.45), 0.3, pop));
    }
  };
});
