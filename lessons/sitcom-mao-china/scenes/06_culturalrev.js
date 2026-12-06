/* Scene 6: The Cultural Revolution & the cult of Mao (1966–1976).
   Showpiece: Custom SVG Four Olds Wheel (Old CCHI), Cult of Personality Diagram (Little Red Book,
   badges, The East is Red overriding Party/Law/Family), Source A vs B provenance check,
   and Custom SVG 1949–1976 PRC Timeline ending with 9 September 1976 & 1981 verdict. */
scene('culturalrev', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('scroll'); d.who('arjun');

  /* 1. Why Mao Launched Cultural Revolution 1966 ('why') */
  const whyCmp = hstCompare(d.fg,
    { title: 'Power Motive', col: HST.rose, body: 'After the Great Leap, **Liu Shaoqi** & **Deng Xiaoping** led recovery.\nMao wanted to restore authority & purge **‘capitalist roaders’**.' },
    { title: 'Ideology Motive', col: HST.gold, body: 'Mao feared the Party was becoming a **privileged elite**.\nWanted to renew China’s **revolutionary spirit**.' },
    { w: 700 }
  );

  /* 2. Showpiece: Red Guards & Four Olds Wheel ('guards') */
  const fourG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -188, "RED GUARDS & THE 'FOUR OLDS' (FROM 1966)", { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fourG, 0, -154, 'Student rallies in Tiananmen Square — smashing temples, books & art', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const oldNodes = [
    [-204, -56, 'C', 'Old Customs', 'Traditional ways', HST.crimson],
    [204, -56, 'C', 'Old Culture', 'Temples, art & books', HST.amber],
    [-204, 96, 'H', 'Old Habits', 'Daily routines', HST.sky],
    [204, 96, 'I', 'Old Ideas', 'Traditional beliefs', HST.violet],
  ].map(([x, y, ltr, hd, sub, col]) => {
    const n = G(fourG);
    E('line', { x1: 0, y1: 20, x2: x, y2: y, stroke: col, 'stroke-width': 4 }, n);
    E('rect', { x: x - 122, y: y - 48, width: 244, height: 96, rx: 14, fill: '#171126', stroke: col, 'stroke-width': 3.5 }, n);
    E('circle', { cx: x - 86, cy: y, r: 21, fill: col }, n);
    T(n, x - 86, y + 8, ltr, { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(n, x - 52, y - 6, hd, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(n, x - 52, y + 22, sub, { size: 15, weight: 600, fill: '#CBD5E1', font: FB });
    return n;
  });
  E('circle', { cx: 0, cy: 20, r: 58, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 4 }, fourG);
  T(fourG, 0, 14, 'FOUR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fourG, 0, 42, 'OLDS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -290, y: 170, width: 580, height: 44, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2.5 }, fourG);
  T(fourG, 0, 199, 'Memory hook: **Old CCHI** — “Cats Can Hide Inside”', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Persecution & Lost Education ('persec') */
  const perCard = hstCard(d.fg, '**PERSECUTION & DISRUPTED EDUCATION**\n• Teachers, writers & officials faced brutal **‘struggle sessions’**; **Liu Shaoqi** died in custody (**1969**).\n• Death estimates: **several hundred thousand to ~2 million**.\n• Schools closed (**1966**); university exams halted until **1977**.\n• From **1968**, ~**17 million** youths ‘sent down’ to the countryside.', { w: 690, size: 24, tab: 'HUMAN & SOCIAL IMPACT', tabCol: '#7F1D1D', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 4. Showpiece: Cult of Personality Diagram ('cult') */
  const cultG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -188, 'THE CULT OF PERSONALITY AT ITS PEAK', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cultG, 0, -154, 'Propaganda making one leader seem heroic, wise & almost god-like', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Glowing emblem + Little Red Book icon at centre-top
  const bookG = G(cultG); tr(bookG, 0, -48);
  E('circle', { r: 86, fill: glow('#EF4444'), opacity: 0.55 }, bookG);
  E('rect', { x: -48, y: -64, width: 96, height: 124, rx: 8, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 4 }, bookG);
  E('rect', { x: -48, y: -64, width: 14, height: 124, rx: 4, fill: '#991B1B' }, bookG);
  T(bookG, 6, -12, '★', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bookG, 6, 22, 'LITTLE', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bookG, 6, 40, 'RED BOOK', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 propaganda pillars around the book
  const cPillars = [
    [-218, -74, 'Portraits Everywhere', 'Leader imagery across China', HST.gold],
    [218, -74, 'Mao Badges', 'Worn daily to prove loyalty', HST.amber],
    [-218, 28, "‘The East is Red’", 'Sung in schools & rallies', HST.rose],
    [218, 28, 'Quotations Book', 'Printed in enormous numbers', HST.crimson],
  ].map(([x, y, hd, sb, col]) => {
    const p = G(cultG); tr(p, x, y);
    E('rect', { x: -116, y: -38, width: 232, height: 76, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, p);
    T(p, 0, -6, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(p, 0, 22, sb, { size: 16, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB });
    return p;
  });

  // Bottom bar: Why it mattered
  const cultFoot = G(cultG);
  E('rect', { x: -320, y: 112, width: 640, height: 96, rx: 14, fill: '#3B1124', stroke: HST.gold, 'stroke-width': 3 }, cultFoot);
  T(cultFoot, 0, 146, 'WHY IT WORKED: ONE MAN OUTRANKED ALL INSTITUTIONS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cultFoot, 0, 182, 'Loyalty to Mao personally overrode **Party**, **Law**, **Teachers** & **Parents**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });

  /* 5. Source A vs Source B Provenance & Utility ('sources') */
  const srcCmp = hstCompare(d.fg,
    { title: 'Source A: 1960s Poster', col: HST.amber, body: 'Smiling Mao like a red sun above cheering crowds.\n**Useful for:** how the cult & propaganda worked.\n**Limit:** hides all suffering.' },
    { title: 'Source B: Wild Swans (1991)', col: HST.sky, body: 'Memoir by **Jung Chang**, written in Britain; parents persecuted.\n**Useful for:** inside view of persecution.\n**Limit:** one family, decades later.' },
    { w: 710 }
  );
  const srcBadge = chip(d.fg, 'PROVENANCE (NOP) · ASK: USEFUL FOR WHAT?', { size: 22, fill: '#4C1D95', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 6. Showpiece: 1949–1976 PRC Timeline ('end76') */
  const prcTlG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, prcTlG);
  T(prcTlG, 0, -190, "PEOPLE'S REPUBLIC OF CHINA: 1949–1976 (27 YEARS)", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lx0 = -308, lx1 = 308, ly = -4;
  const xPRC = yr => lx0 + ((yr - 1949) / (1976 - 1949)) * (lx1 - lx0);
  E('line', { x1: lx0, y1: ly, x2: lx1, y2: ly, stroke: '#F8FAFC', 'stroke-width': 4.5 }, prcTlG);
  // Span bars for Great Leap (58-62) and Cultural Rev (66-76)
  E('rect', { x: xPRC(1958), y: ly - 7, width: xPRC(1962) - xPRC(1958), height: 14, rx: 4, fill: HST.amber }, prcTlG);
  E('rect', { x: xPRC(1966), y: ly - 7, width: xPRC(1976) - xPRC(1966), height: 14, rx: 4, fill: HST.crimson }, prcTlG);

  const prcPts = [
    [1949, '1949', 'PRC founded', -94, HST.emerald, 'start'],
    [1951, '1950–52', 'Land reform', 66, HST.sky, 'start'],
    [1955, '1953–57', '1st Plan', -54, HST.sky, 'middle'],
    [1957, '1957', 'Anti-Rightist', 108, HST.violet, 'middle'],
    [1960, '1958–62', 'Great Leap', -112, HST.amber, 'middle'],
    [1966, '1966', 'Cultural Rev', 66, HST.crimson, 'middle'],
    [1968, '1968', 'Army reins in', -58, HST.rose, 'middle'],
    [1976, '9 Sep 1976', 'Mao dies', -112, HST.gold, 'end'],
  ].map(([yr, dt, lb, dy, col, anc]) => {
    const xx = xPRC(yr), g = G(prcTlG);
    E('line', { x1: xx, y1: ly, x2: xx, y2: ly + dy + (dy < 0 ? 22 : -18), stroke: col, 'stroke-width': 2.5 }, g);
    E('circle', { cx: xx, cy: ly, r: 7.5, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, xx, ly + dy, dt, { size: 16, weight: 800, anchor: anc, fill: col });
    T(g, xx, ly + dy + 20, lb, { size: 15, weight: 700, anchor: anc, fill: '#FFFFFF', font: FB });
    return g;
  });

  // Arrest of Gang of Four footer
  const gangBox = G(prcTlG);
  E('rect', { x: -322, y: 146, width: 644, height: 66, rx: 12, fill: '#312E81', stroke: HST.gold, 'stroke-width': 3 }, gangBox);
  T(gangBox, 0, 175, '9 SEPTEMBER 1976: MAO DIES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gangBox, 0, 201, 'Weeks later: widow **Jiang Qing** & the **‘Gang of Four’** are arrested', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  /* 7. Historical Verdict & Enquiry Link ('verdict') */
  const verCard = hstCard(d.fg, '**HOW DO HISTORIANS JUDGE MAO?**\n• **1981 CCP verdict:** often summed up as **‘70% right, 30% wrong’**.\n• **Outside debate:** uniting China vs enormous human cost (e.g. **Frank Dikötter**).\n• **Enquiry link:** **Crisis** + **Weak government** + **Leadership**.', { w: 690, size: 25, tab: 'INTERPRETATIONS & ENQUIRY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('guards') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('persec') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('cult') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('sources') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.04, mood: 'smug' } } })
    .shot(at('end76') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(whyCmp, at('why') + 0.06, end('why') + 0.2, 775, 380);
  d.pop(fourG, at('guards') + 0.06, end('guards') + 0.2, 775, 385);
  d.pop(perCard, at('persec') + 0.06, end('persec') + 0.2, 775, 375);
  d.pop(cultG, at('cult') + 0.06, end('cult') + 0.2, 775, 385);
  d.pop(srcCmp, at('sources') + 0.06, end('sources') + 0.2, 785, 355);
  d.pop(srcBadge, mid('sources', 0.45), end('sources') + 0.2, 785, 575);
  d.pop(prcTlG, at('end76') + 0.06, end('end76') + 0.2, 775, 385);
  d.pop(verCard, at('verdict') + 0.06, end('verdict') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    oldNodes.forEach((n, i) => op(n, P(t, mid('guards', 0.16 + i * 0.14), 0.26, pop)));
    cPillars.forEach((p, i) => op(p, P(t, mid('cult', 0.14 + i * 0.13), 0.25, pop)));
    op(cultFoot, P(t, mid('cult', 0.65), 0.28, pop));
    prcPts.forEach((g, i) => op(g, P(t, at('end76') + 0.10 + i * 0.22, 0.24, pop)));
    op(gangBox, P(t, mid('end76', 0.52), 0.30, pop));
  };
});
