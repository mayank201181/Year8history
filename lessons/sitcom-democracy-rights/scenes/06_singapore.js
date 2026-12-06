/* Scene 6: Democracy in Singapore (1948–present).
   Showpieces: Verbatim National Pledge (1966), Custom SVG Singapore Electorate Explosion Bar Chart
   (22k -> 300k -> 590k, >25x in 11 yrs!), Custom SVG Long Road to Rights & Singapore Scale Timeline
   (1948–1993 + 1215–1994+ rate-of-change comparison: Britain 96 yrs vs Singapore 11 yrs),
   and Singapore's Westminster Parliament features grid (factual & neutral). */
scene('singapore', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('scroll'); d.who('tick'); d.who('arjun'); d.who('ms_patel');

  /* 1. National Pledge verbatim quote ('pledge') */
  const pledgeQuote = hstQuote(d.fg, {
    text: 'We, the citizens of Singapore, pledge ourselves as one united people, regardless of race, language or religion, to build a democratic society based on justice and equality…',
    who: 'Singapore National Pledge (written by S. Rajaratnam)',
    when: '1966',
    w: 710, size: 25,
  });

  /* 2. Showpiece: Singapore Electorate Explosion Chart ('jump' + 'whyjump') */
  const sgBarG = G(d.fg);
  E('rect', { x: -350, y: -236, width: 700, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, sgBarG);
  T(sgBarG, 0, -192, 'SINGAPORE REGISTERED VOTERS: >25× IN 11 YEARS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bY = 98, maxBH = 220;
  E('line', { x1: -285, y1: bY, x2: 295, y2: bY, stroke: '#F8FAFC', 'stroke-width': 3 }, sgBarG);

  const sgBars = [
    { yr: '1948', lbl: '~22,000',  h: (22 / 600) * maxBH,  col: HST.amber,   cx: -175 },
    { yr: '1955', lbl: '~300,000', h: (300 / 600) * maxBH, col: HST.sky,     cx: 0 },
    { yr: '1959', lbl: '~590,000', h: (590 / 600) * maxBH, col: HST.emerald, cx: 175 },
  ].map(b => {
    const rect = E('rect', { x: b.cx - 56, y: bY, width: 112, height: 0, rx: 10, fill: b.col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, sgBarG);
    const vt = T(sgBarG, b.cx, bY - b.h - 14, b.lbl, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(sgBarG, b.cx, bY + 32, b.yr, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { rect, vt, h: b.h };
  });

  // 3 Cause chips revealed on 'whyjump'
  const causes = [
    [-212, '1955: Automatic', 'voter registration', HST.sky],
    [   0, '1957: Citizenship', 'law (born abroad)', HST.gold],
    [ 212, '1959: Compulsory', 'voting (high turnout)', HST.emerald],
  ].map(([cx, l1, l2, col]) => {
    const g = G(sgBarG); tr(g, cx, 180);
    E('rect', { x: -100, y: -34, width: 200, height: 68, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -4, l1, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, l2, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });

  /* 3. Showpiece: Singapore Path Scale Timeline 1948–1993 ('path1' + 'path2') */
  const sgTL = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, sgTL);
  T(sgTL, 0, -194, 'SINGAPORE’S PATH: 48 – 55 – 59 – 63 – 65', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sX0 = -300, sX1 = 300, sY = -14;
  const sPos = yr => sX0 + ((yr - 1945) / 50) * (sX1 - sX0);
  E('line', { x1: sX0, y1: sY, x2: sX1, y2: sY, stroke: '#F8FAFC', 'stroke-width': 4 }, sgTL);
  T(sgTL, sX0, sY + 28, '1945', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(sgTL, sX1, sY + 28, '1995', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  const mkSG = (yr, dy, dt, lbl, col, lx) => {
    const xx = sPos(yr), tx = xx + (lx || 0), g = G(sgTL);
    E('line', { x1: xx, y1: sY, x2: xx, y2: sY + dy, stroke: col, 'stroke-width': 3 }, g);
    E('circle', { cx: xx, cy: sY, r: 8, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    const ty = dy < 0 ? sY + dy - 26 : sY + dy + 22;
    T(g, tx, ty, dt, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, tx, ty + 20, lbl, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  };
  const m48 = mkSG(1948, -104, '1948', '6 seats (women vote!)', HST.amber, 24);
  const m55 = mkSG(1955,   38, '1955', 'Rendel · 25/32 · Marshall', HST.sky, -34);
  const m59 = mkSG(1959,  -44, '1959', 'Self-gov · 51 · LKY', HST.gold, -28);
  const m63 = mkSG(1963,   94, '1963', 'Merger w/ Malaysia', HST.violet, 16);
  const m65 = mkSG(1965, -104, '9 Aug 1965', 'INDEPENDENCE!', HST.emerald, 68);
  const m88 = mkSG(1988,   38, '1984–93', 'NCMP · GRC · Pres.', HST.rose, -8);

  const trap59 = G(sgTL); tr(trap59, 0, 188);
  E('rect', { x: -322, y: -32, width: 644, height: 64, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: HST.crimson, 'stroke-width': 2.5 }, trap59);
  T(trap59, 0, -2, 'EXAM TRAP: 1959 = SELF-GOVERNMENT (Britain kept defence & foreign affairs)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trap59, 0, 22, 'Full INDEPENDENCE arrived on 9 August 1965!', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* 4. Long Road to Rights (1215–1994+) & Speed Comparison ('speed') */
  const roadG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, roadG);
  T(roadG, 0, -192, 'THE LONG ROAD (1215–1994+) & RATE OF CHANGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini master timeline 1215 -> 1689 -> 1776/89 -> 1918 -> 1948 -> 1965 -> 1994
  E('line', { x1: -310, y1: -98, x2: 310, y2: -98, stroke: '#F8FAFC', 'stroke-width': 3.5 }, roadG);
  [
    [-295, '1215', 'Magna Carta', HST.amber],
    [-195, '1689', 'Bill of Rights', HST.crimson],
    [ -95, '1776–89', 'US / France', HST.violet],
    [   5, '1918', 'UK Leap', HST.sky],
    [ 105, '1948', 'UDHR', HST.emerald],
    [ 205, '1965', 'Singapore', HST.gold],
    [ 295, '1994', 'S. Africa', HST.teal],
  ].forEach(([xx, dt, lb, col]) => {
    E('circle', { cx: xx, cy: -98, r: 7, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, roadG);
    T(roadG, xx, -118, dt, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(roadG, xx, -72, lb, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // Speed comparison bars: Britain 96 yrs vs Singapore 11 yrs
  T(roadG, -305, -8, 'BRITAIN (1832–1928): 96 YEARS (1st Reform Act to equal votes)', { size: 18, weight: 800, fill: '#A5B4FC' });
  E('rect', { x: -305, y: 10, width: 610, height: 34, rx: 8, fill: '#4338CA', stroke: '#C7D2FE', 'stroke-width': 2.5 }, roadG);
  T(roadG, 0, 34, '96 YEARS (slow & gradual, then 1918 leap)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(roadG, -305, 86, 'SINGAPORE (1948–59): 11 YEARS (6 seats to fully elected Assembly)', { size: 18, weight: 800, fill: '#86EFAC' });
  E('rect', { x: -305, y: 104, width: 112, height: 34, rx: 8, fill: '#15803D', stroke: '#BBF7D0', 'stroke-width': 2.5 }, roadG);
  T(roadG, -176, 128, '11 YEARS! Driven by decolonisation after 1942–45', { size: 17.5, weight: 800, fill: '#FFE45C', font: FB });

  E('rect', { x: -315, y: 160, width: 630, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2 }, roadG);
  T(roadG, 0, 191, 'Same widening of who counts — at a MUCH faster rate of change!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Singapore's Parliament Today ('today') */
  const todCard = hstCard(d.fg,
    '**SINGAPORE’S WESTMINSTER PARLIAMENT TODAY**\n• **Compulsory voting** (since **1959**)  ·  **Voting age 21**\n• **NCMPs (1984):** top losing opposition candidates get seats\n• **GRCs (1988):** team constituencies guaranteeing **minority MPs**\n• **Elected President (1991; 1st vote 1993):** custodial powers over national reserves',
    { w: 700, size: 24, tab: 'DISTINCTIVE FEATURES', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 6. Historian's neutral rule ('neutral') */
  const neuCard = hstCard(d.fg,
    '**HISTORIAN’S RULE ON MODERN SYSTEMS**\n• Describe changes **factually and neutrally**\n• Explain the **reasons given** for each feature & **weigh evidence**\n• **Never** argue personal opinions about present-day political parties!',
    { w: 675, size: 26, tab: 'EXAM DISCIPLINE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('jump') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('whyjump') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('path1') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('path2') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('speed') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('today') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('neutral') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(pledgeQuote, at('pledge') + 0.06, end('pledge') + 0.2, 775, 375);
  d.pop(roadG, at('speed') + 0.06, end('speed') + 0.2, 775, 385);
  d.pop(todCard, at('today') + 0.06, end('today') + 0.2, 775, 375);
  d.pop(neuCard, at('neutral') + 0.06, end('neutral') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Electorate bar chart spans jump + whyjump
    const jVis = win(t, at('jump') - 0.04, end('whyjump') + 0.20, 0.18);
    op(sgBarG, jVis);
    if (jVis > 0) {
      tr(sgBarG, 775, 385, 0.96);
      sgBars.forEach((b, i) => {
        const p = P(t, mid('jump', 0.06 + i * 0.24), 0.45, easeOut);
        attr(b.rect, 'y', bY - b.h * p);
        attr(b.rect, 'height', b.h * p);
        op(b.vt, clamp((p - 0.4) * 2));
      });
      causes.forEach((c, i) => op(c, P(t, mid('whyjump', 0.08 + i * 0.25), 0.28, pop)));
    }

    // Singapore timeline spans path1 + path2
    const pVis = win(t, at('path1') - 0.04, end('path2') + 0.20, 0.18);
    op(sgTL, pVis);
    if (pVis > 0) {
      tr(sgTL, 775, 385, 0.96);
      op(m48, P(t, mid('path1', 0.22), 0.28, pop));
      op(m55, P(t, mid('path1', 0.56), 0.28, pop));
      op(m59, P(t, at('path2') + 0.08, 0.28, pop));
      op(m63, P(t, mid('path2', 0.54), 0.28, pop));
      op(m65, P(t, mid('path2', 0.72), 0.28, pop));
      op(m88, P(t, mid('path2', 0.82), 0.28, pop));
      op(trap59, P(t, mid('path2', 0.28), 0.35, pop));
    }
  };
});
