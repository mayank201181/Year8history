/* Scene 2: Why did Germans vote Nazi? (votes).
   Showpiece 1: Custom SVG Depression Surge & Nazi Reichstag Seats/Vote Chart (1928–33)
   drawn to scale (12 -> 107 -> 230 -> 196 dip -> 288) with Oct 1929 Depression ~6m unemployed
   ribbon AND dashed 50% MAJORITY LINE (NEVER REACHED!) + NEVER A MAJORITY! stamp.
   Showpiece 2: Custom SVG 4-Group Tailored Promises Grid + Fear of Communism nuance
   + 1932 Nazi Election Poster Verbatim Quote & 3-Mark Inference Walkthrough. */
scene('votes', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. Oct 1929 Great Depression trigger ('crash') */
  const crashCard = hstCard(d.fg, '**OCTOBER 1929: WALL STREET CRASH**\n• Triggered the **Great Depression**\n• US loans recalled → German firms collapsed\n• By **1932**: about **6 million** Germans unemployed!\n• Desperate voters looked for radical answers', { w: 695, size: 26, tab: 'THE TRIGGER', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 2. Showpiece 1: Custom SVG Depression & Nazi Reichstag Seats/Vote Chart ('chart' + 'nomaj') */
  const chartG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, chartG);
  T(chartG, 0, -200, 'NAZI REICHSTAG SEATS & VOTE SHARE (1928–33)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Depression ribbon
  E('rect', { x: -322, y: -182, width: 644, height: 34, rx: 8, fill: 'rgba(239,68,68,0.22)', stroke: HST.crimson, 'stroke-width': 2 }, chartG);
  T(chartG, 0, -159, 'Oct 1929 Wall Street Crash → ~6 MILLION UNEMPLOYED BY 1932', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Plot area: y from 130 (0%) to -110 (50% -> 4.8 px per %)
  const baseY = 132, pxPerPct = 4.65;
  E('line', { x1: -280, y1: baseY, x2: 315, y2: baseY, stroke: '#F8FAFC', 'stroke-width': 2.5 }, chartG);
  E('line', { x1: -280, y1: -116, x2: -280, y2: baseY, stroke: '#F8FAFC', 'stroke-width': 2.5 }, chartG);
  [0, 10, 20, 30, 40, 50].forEach(pct => {
    const yy = baseY - pct * pxPerPct;
    E('line', { x1: -280, y1: yy, x2: 315, y2: yy, stroke: pct === 50 ? '#EF4444' : '#334155', 'stroke-width': pct === 50 ? 3 : 1.4, 'stroke-dasharray': pct === 50 ? '10 6' : null }, chartG);
    T(chartG, -290, yy + 6, pct + '%', { size: 16, weight: 700, anchor: 'end', fill: pct === 50 ? '#FCA5A5' : '#94A3B8', font: FB });
  });

  // 50% Majority Callout (glows during 'nomaj')
  const majLine = G(chartG);
  E('rect', { x: -250, y: baseY - 50 * pxPerPct - 28, width: 410, height: 28, rx: 6, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2 }, majLine);
  T(majLine, -45, baseY - 50 * pxPerPct - 8, '50% MAJORITY LINE — NEVER REACHED!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eData = [
    ['May 28', 12, 2.6, '#38BDF8', ''],
    ['Sep 30', 107, 18.3, '#F5B731', ''],
    ['Jul 32', 230, 37.3, '#FB923C', 'Largest'],
    ['Nov 32', 196, 33.1, '#A78BFA', 'Dip (-34)'],
    ['Mar 33†', 288, 43.9, '#EF4444', 'Not free'],
  ];
  const eBars = eData.map(([lbl, seats, pct, col, note], i) => {
    const cx = -212 + i * 116, fullH = pct * pxPerPct;
    const rect = E('rect', { x: cx - 34, y: baseY, width: 68, height: 0, rx: 6, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, chartG);
    const topT = T(chartG, cx, baseY - fullH - 10, seats + ' seats', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const pctT = T(chartG, cx, baseY - fullH + 22, pct.toFixed(1) + '%', { size: 16, weight: 800, anchor: 'middle', fill: pct < 8 ? '#FFE45C' : '#0F172A' });
    if (pct < 8) attr(pctT, 'y', baseY - fullH - 32);
    T(chartG, cx, baseY + 26, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    if (note) T(chartG, cx, baseY + 48, note, { size: 15, weight: 700, anchor: 'middle', fill: i === 4 ? '#FCA5A5' : '#FFE45C', font: FB });
    return { rect, topT, pctT, fullH };
  });
  T(chartG, 0, 212, '†March 1933 held after Hitler became Chancellor amid arrests & intimidation', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const nomajStamp = hstStamp(d.fg, 'NEVER A MAJORITY!', '#EF4444');

  /* 3. Goebbels' Propaganda ('goebbels') */
  const propCard = hstCard(d.fg, '**JOSEPH GOEBBELS & PROPAGANDA (FROM 1930)**\n• **Propaganda** = one-sided or false info designed to persuade\n• Posters, mass rallies, newspapers, films & loudspeaker vans\n• **1932 “Hitler over Germany”**: flew from city to city, addressing several huge crowds in one day', { w: 700, size: 25, tab: 'MODERN PROPAGANDA', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4. Showpiece 2: Custom SVG 4-Group Tailored Promises Grid ('promises') */
  const promG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.amber, 'stroke-width': 4 }, promG);
  T(promG, 0, -184, 'PROMISES TO EVERY GROUP + HITLER & THE SA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const quads = [
    [-168, -74, 'UNEMPLOYED', 'Promised **work & bread**\n(6m jobless by 1932)', HST.crimson],
    [168, -74, 'FARMERS & SHOPS', 'Promised **help & protection**\nfrom debt & ruin', HST.gold],
    [-168, 56, 'BUSINESSPEOPLE', 'Promised **order** & safety\nfrom **Communism**', HST.sky],
    [168, 56, 'EX-SOLDIERS & YOUTH', 'Promised **national pride**\n& tearing up Versailles', HST.emerald],
  ].map(([qx, qy, hd, bd, col]) => {
    const g = G(promG); tr(g, qx, qy);
    E('rect', { x: -158, y: -56, width: 316, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -24, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(g, 0, 8 + k * 28, ln, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return g;
  });
  E('rect', { x: -326, y: 136, width: 652, height: 68, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2.5 }, promG);
  T(promG, 0, 165, '**Hitler’s speaking** offered simple scapegoats · Marching **SA** looked', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(promG, 0, 190, 'strong and disciplined while intimidating political opponents.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. Fear of Communism & Voting Nuance ('fear') */
  const fearCmp = hstCompare(d.fg,
    { title: 'FEAR OF COMMUNISM', body: '• **KPD** rose to **100 seats** (Nov 1932)\n• Middle-class & business voters feared revolution\n• Saw Nazis as the strongest barrier', col: HST.crimson },
    { title: 'WHO VOTED NAZI?', body: '• Many **unemployed workers** voted Communist\n• Nazis did best among **Protestant** middle-class, **farmers** & small towns', col: HST.sky },
    { w: 710 }
  );

  /* 6. 1932 Election Poster Quote + Inference ('poster' + 'infer') */
  const posterQuote = hstQuote(d.fg, {
    text: 'Our last hope: Hitler',
    who: 'Nazi election poster',
    when: '1932',
    w: 700,
    size: 32,
  });
  const inferCard = hstCard(d.fg, '**3-MARK INFERENCE WALKTHROUGH**\n• **Image** (exhausted, jobless crowd) → targets Depression victims\n• **Words** (“last hope”) → suggests Weimar parties had failed\n• **Own knowledge** → about **6 million** unemployed by 1932!', { w: 700, size: 24, tab: 'SOURCE SKILL', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('chart') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('nomaj') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('goebbels') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('promises') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('fear') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'neutral' } } })
    .shot(at('poster') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('infer') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.shake(mid('nomaj', 0.35), 8);
  d.pop(crashCard, at('crash') + 0.06, end('crash') + 0.2, 775, 365);
  d.pop(propCard, at('goebbels') + 0.06, end('goebbels') + 0.2, 775, 365);
  d.pop(promG, at('promises') + 0.06, end('promises') + 0.2, 775, 385);
  d.pop(fearCmp, at('fear') + 0.06, end('fear') + 0.2, 785, 380);
  d.pop(posterQuote, at('poster') + 0.06, end('infer') + 0.2, 775, 250);
  d.pop(inferCard, at('infer') + 0.06, end('infer') + 0.25, 775, 515);

  return t => {
    d.upd(t);
    const cVis = win(t, at('chart') - 0.05, end('nomaj') + 0.22, 0.22);
    op(chartG, cVis);
    if (cVis > 0) {
      tr(chartG, 775, 345, 0.90);
      eBars.forEach(({ rect, topT, pctT, fullH }, i) => {
        const p = P(t, mid('chart', 0.08 + i * 0.16), 0.42, easeOut);
        attr(rect, 'y', baseY - fullH * p); attr(rect, 'height', fullH * p);
        op(topT, p); op(pctT, p);
      });
      op(majLine, P(t, at('nomaj'), 0.35, pop));
    }
    const nm = t >= mid('nomaj', 0.42) && t <= end('nomaj') + 0.2;
    op(nomajStamp, nm ? 1 : 0);
    if (nm) { tr(nomajStamp, 775, 635, 0.78); nomajStamp.set(P(t, mid('nomaj', 0.42), 0.36, linear)); }
    quads.forEach((q, i) => op(q, P(t, mid('promises', 0.06 + i * 0.16), 0.28, pop)));
  };
});
