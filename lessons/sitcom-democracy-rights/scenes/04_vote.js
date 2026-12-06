/* Scene 4: Widening the vote in Britain (1831–1969).
   Showpieces: Custom SVG Animated UK Adult Voter-Share Bar Chart (to scale: 5% -> 7% -> 16% -> 28%
   -> 74% LEAP in 1918 -> 97% in 1928 -> ~100% age 18 in 1969) + Chartists' 6-Point animated checklist
   (Very Sensible People Pay Equal Yearly: 5 green ticks + 1 red cross on Yearly elections). */
scene('vote', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('quill'); d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. Rotten boroughs pre-1832 ('rotten') */
  const rotCard = hstCard(d.fg,
    '**BEFORE 1832: ONLY ~5% OF UK ADULTS VOTED**\n• **Rotten boroughs** (like **Old Sarum**) had tiny electorates yet elected MPs\n• Huge industrial cities (**Manchester**, **Birmingham**) had **ZERO MPs**!',
    { w: 675, size: 26, tab: 'UNFAIR SYSTEM', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 2. Showpiece: Animated UK Adult Voter-Share Bar Chart ('slow' + 'leap' + 'equal') */
  const barG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -198, 'SHARE OF UK ADULTS ABLE TO VOTE (TO SCALE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const baseY = 128, maxH = 260;
  // Horizontal gridlines (0%, 25%, 50%, 75%, 100%)
  [0, 25, 50, 75, 100].forEach(pct => {
    const yy = baseY - (pct / 100) * maxH;
    E('line', { x1: -275, y1: yy, x2: 320, y2: yy, stroke: pct === 0 ? '#F8FAFC' : '#334155', 'stroke-width': pct === 0 ? 3 : 1.5 }, barG);
    T(barG, -285, yy + 6, pct + '%', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  E('line', { x1: -275, y1: baseY - maxH, x2: -275, y2: baseY, stroke: '#F8FAFC', 'stroke-width': 3 }, barG);

  const barSpec = [
    { yr: '1831', sub: 'Before', pct: 5,   lbl: '5%',    col: '#818CF8' },
    { yr: '1832', sub: '1st Act', pct: 7,  lbl: '7%',    col: '#818CF8' },
    { yr: '1867', sub: '2nd Act', pct: 16, lbl: '16%',   col: '#818CF8' },
    { yr: '1884', sub: '3rd Act', pct: 28, lbl: '28%',   col: '#818CF8' },
    { yr: '1918', sub: 'W 30+',   pct: 74, lbl: '74%',   col: '#22C55E' },
    { yr: '1928', sub: 'Equal',   pct: 97, lbl: '97%',   col: '#22C55E' },
    { yr: '1969', sub: 'Age 18',  pct: 99, lbl: '~100%', col: '#38BDF8' },
  ];
  const bars = barSpec.map((b, i) => {
    const cx = -232 + i * 84;
    const h = (b.pct / 100) * maxH;
    const rect = E('rect', { x: cx - 26, y: baseY, width: 52, height: 0, rx: 6, fill: b.col, stroke: '#F8FAFC', 'stroke-width': 2 }, barG);
    const valT = T(barG, cx, baseY - h - 10, b.lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(barG, cx, baseY + 26, b.yr, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(barG, cx, baseY + 46, b.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { rect, valT, h };
  });

  // Bottom status note (changes between slow phase and leap/hook phase)
  const noteSlow = T(barG, 0, 212, '52 years (1832–84): SLOW & GRADUAL — men only, zero women!', { size: 19, weight: 800, anchor: 'middle', fill: '#A5B4FC', font: FB });
  const noteLeap = T(barG, 0, 212, '1918 LEAP (28% → 74%)! Hook: 32–67–84, then 18–28–69', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  const leapStamp = hstStamp(d.fg, 'TURNING POINT!', '#22C55E');

  /* 3. Chartists 6-Point Animated Checklist ('chart' + 'chart2') */
  const chG = G(d.fg);
  E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -198, 'THE CHARTISTS’ 6 POINTS (1838 PEOPLE’S CHARTER)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chG, 0, -168, 'Hook: Very Sensible People Pay Equal Yearly', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const chPts = [
    ['V — Votes for all men 21+',          'Became law: 1918', true],
    ['S — Secret ballot (no bribery!)',    'Became law: 1872 Ballot Act', true],
    ['P — No Property rule for MPs',       'Became law: 1858', true],
    ['P — Pay for MPs',                    'Became law: 1911', true],
    ['E — Equal-sized constituencies',     'Largely achieved over time', true],
    ['Y — Yearly (annual) elections',      'NEVER happened!', false],
  ].map(([lbl, res, ok], i) => {
    const r = G(chG); tr(r, 0, -118 + i * 56);
    E('rect', { x: -318, y: -22, width: 636, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: ok ? HST.sky : HST.crimson, 'stroke-width': 2.5 }, r);
    T(r, -298, 7, lbl, { size: 19, weight: 800, fill: '#FFFFFF' });
    const resT = T(r, 260, 7, res, { size: 17, weight: 700, anchor: 'end', fill: ok ? '#86EFAC' : '#FCA5A5', font: FB });
    const ic = ok ? tick(r, 11, '#22C55E') : cross(r, 10, '#EF4444');
    tr(ic, 290, 0);
    return { r, resT, ic };
  });
  const chFoot = T(chG, 0, 218, 'Petitions rejected (1839, 1842, 1848) — yet 5 of 6 became law!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Continuity card ('cont') */
  const contCard = hstCard(d.fg,
    '**CONTINUITY & MODERN DEBATE**\n• Even after **1928**, university graduates & business owners kept a **second vote** until **1948** (‘one person, one vote’)\n• Today, Britain still debates lowering the voting age to **16**!',
    { w: 675, size: 26, tab: 'CONTINUITY TO 1948', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('slow') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('chart') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chart2') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('leap') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('equal') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cont') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(rotCard, at('rotten') + 0.06, end('rotten') + 0.2, 775, 375);
  d.pop(contCard, at('cont') + 0.06, end('cont') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Bar chart appears on 'slow' (bars 0..3) and again on 'leap'+'equal' (bars 0..6)
    const b1 = win(t, at('slow') - 0.04, end('slow') + 0.18, 0.18);
    const b2 = win(t, at('leap') - 0.04, end('equal') + 0.22, 0.18);
    const bVis = Math.max(b1, b2);
    op(barG, bVis);
    if (bVis > 0) {
      tr(barG, 775, 385, 0.96);
      const starts = [
        at('slow') + 0.05, mid('slow', 0.14), mid('slow', 0.50), mid('slow', 0.72),
        mid('leap', 0.25), mid('equal', 0.08), mid('equal', 0.44),
      ];
      bars.forEach((b, i) => {
        const p = P(t, starts[i], 0.45, easeOut);
        const hh = b.h * p;
        attr(b.rect, 'y', baseY - hh);
        attr(b.rect, 'height', hh);
        op(b.valT, clamp((p - 0.5) * 2));
      });
      op(noteSlow, b1);
      op(noteLeap, b2);
    }

    // Leap stamp briefly pops on 'leap'
    const ls = t >= mid('leap', 0.52) && t <= end('leap') + 0.18;
    op(leapStamp, ls ? 1 : 0);
    if (ls) { tr(leapStamp, 625, 250, 0.76); leapStamp.set(P(t, mid('leap', 0.52), 0.36, linear)); }

    // Chartists panel spans chart + chart2
    const cVis = win(t, at('chart') - 0.04, end('chart2') + 0.20, 0.18);
    op(chG, cVis);
    if (cVis > 0) {
      tr(chG, 775, 385, 0.96);
      chPts.forEach(({ r, resT, ic }, i) => {
        op(r, P(t, mid('chart', 0.12 + i * 0.12), 0.24, pop));
        const pRes = P(t, mid('chart2', 0.12 + i * 0.11), 0.26, pop);
        op(resT, pRes);
        op(ic, pRes);
      });
      op(chFoot, P(t, at('chart2') + 0.08, 0.3, linear));
    }
  };
});
