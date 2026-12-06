/* Scene 3: The suffragettes (WSPU).
   Showpiece: Custom SVG NUWSS-vs-WSPU Side-by-Side Comparison Banners (Red-White-Green vs Purple-White-Green),
   Oct 1905 Prison-for-Publicity card, Animated 3-Step Militancy Escalation Staircase (1905-14),
   hstQuote verbatim Emmeline Pankhurst (1908), Hunger Strike & Cat and Mouse Act Cycle (April 1913),
   and Emily Wilding Davison (4 June 1913) Debated Intentions panel. */
scene('suffragettes', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('quill'); d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll');

  /* 1. WSPU Founded 10 Oct 1903 ('wspu') */
  const wspuCard = hstCard(d.fg, '**WOMEN’S SOCIAL AND POLITICAL UNION (WSPU)**\n• Founded **10 October 1903** in **Manchester**\n• Led by **Emmeline Pankhurst** with daughters **Christabel** & **Sylvia**\n• **Women-only** organisation\n• Motto: **“Deeds not words”**', { w: 690, size: 26, tab: '10 OCT 1903 · MANCHESTER', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 2. Showpiece: Custom SVG NUWSS vs WSPU Side-by-Side Comparison Banners ('name') */
  const cmpG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(20,14,34,0.96)', stroke: HST.gold, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -196, 'NEVER MIX THEM UP!  NUWSS  vs  WSPU', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawBanner = (cx, cfg) => {
    const g = G(cmpG); tr(g, cx, -12);
    // brass crossbar
    E('rect', { x: -162, y: -158, width: 324, height: 10, rx: 5, fill: '#D97706', stroke: '#78350F', 'stroke-width': 2 }, g);
    E('circle', { cx: -162, cy: -153, r: 8, fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 2 }, g);
    E('circle', { cx: 162, cy: -153, r: 8, fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 2 }, g);
    // 3 vertical authentic colour bands
    E('rect', { x: -152, y: -148, width: 38, height: 300, fill: cfg.leftCol, stroke: '#1E293B', 'stroke-width': 2 }, g);
    E('rect', { x: -114, y: -148, width: 228, height: 300, fill: '#FEF9EC', stroke: '#1E293B', 'stroke-width': 2 }, g);
    E('rect', { x: 114, y: -148, width: 38, height: 300, fill: cfg.rightCol, stroke: '#1E293B', 'stroke-width': 2 }, g);
    // header ribbon
    E('rect', { x: -108, y: -136, width: 216, height: 44, rx: 8, fill: cfg.headFill }, g);
    T(g, 0, -106, cfg.title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // rows
    cfg.rows.forEach((line, k) => {
      T(g, 0, -64 + k * 34, line, { size: k === 0 ? 19 : 17, weight: k === 0 ? 800 : 700, anchor: 'middle', fill: k === 0 ? cfg.accent : '#1E293B', font: k === 0 ? FD : FB });
    });
    // bottom colour label strip
    E('rect', { x: -108, y: 112, width: 216, height: 30, rx: 6, fill: cfg.badgeFill }, g);
    T(g, 0, 133, cfg.colours, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  };

  const bNu = drawBanner(-174, {
    leftCol: '#DC2626', rightCol: '#16A34A', headFill: '#14532D', accent: '#991B1B', badgeFill: '#166534',
    title: 'SUFFRAGISTS',
    rows: ['NUWSS · 1897', 'Millicent Fawcett', 'Peaceful & legal', 'Petitions & marches', '~50,000 by 1914'],
    colours: 'RED · WHITE · GREEN',
  });
  const bWs = drawBanner(174, {
    leftCol: '#7C3AED', rightCol: '#16A34A', headFill: '#5B21B6', accent: '#5B21B6', badgeFill: '#6D28D9',
    title: 'SUFFRAGETTES',
    rows: ['WSPU · 1903', 'Emmeline Pankhurst', '“Deeds not words”', 'Militancy (law-breaking)', '1906 Daily Mail name'],
    colours: 'PURPLE · WHITE · GREEN',
  });
  // Shared goal ribbon across bottom
  E('rect', { x: -318, y: 162, width: 636, height: 52, rx: 12, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 3 }, cmpG);
  T(cmpG, 0, 196, 'SHARED GOAL: VOTES FOR WOMEN  ·  DIFFERENT METHODS!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* 3. Oct 1905 Prison for Publicity ('prison') */
  const priCard = hstCard(d.fg, '**OCTOBER 1905 · MANCHESTER**\n• **Christabel Pankhurst** & **Annie Kenney** heckled a Liberal meeting\n• Arrested and offered a fine or prison — they **chose prison**!\n• **Result:** Front-page **publicity**! Newspapers could no longer ignore them.', { w: 690, size: 26, tab: 'THE LOGIC OF MILITANCY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 4. Animated 3-Step Militancy Escalation Staircase ('escalate') */
  const escG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.rose, 'stroke-width': 4 }, escG);
  T(escG, 0, -184, 'HOW MILITANCY ESCALATED (1905–1914)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const steps = [
    { x: -222, y: 74, h: 128, yrs: '1905–08', hd: 'DISRUPTION', lines: ['Heckling MPs', 'Marches & rallies', 'Women’s Sunday', '(Hyde Park 1908)'], col: HST.sky, fill: '#1E1B4B' },
    { x: 0, y: 12, h: 190, yrs: '1908–12', hd: 'PROPERTY', lines: ['Chaining to railings', 'Smashing windows', 'Mass London smash', '(March 1912)'], col: HST.amber, fill: '#451A03' },
    { x: 222, y: -50, h: 252, yrs: '1912–14', hd: 'EXTREME', lines: ['Arson on empty', 'buildings & bombs', 'Post boxes, golf', 'courses & paintings'], col: HST.crimson, fill: '#450A0A' },
  ].map(s => {
    const g = G(escG);
    E('rect', { x: s.x - 102, y: s.y, width: 204, height: s.h, rx: 14, fill: s.fill, stroke: s.col, 'stroke-width': 3.5 }, g);
    T(g, s.x, s.y - 42, s.yrs, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, s.x, s.y - 16, s.hd, { size: 19, weight: 800, anchor: 'middle', fill: s.col });
    s.lines.forEach((l, k) => T(g, s.x, s.y + 32 + k * 27, l, { size: 17, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 5. Emmeline Pankhurst 1908 Trial Verbatim Quote ('quote') */
  const emmQ = hstQuote(d.fg, {
    text: 'We are here, not because we are **law-breakers**; we are here in our efforts to become **law-makers**.',
    who: 'Emmeline Pankhurst, at her trial',
    when: '1908',
    w: 710, size: 26,
  });

  /* 6. Prison, Hunger Strikes & Force-Feeding ('hunger') */
  const hunCard = hstCard(d.fg, '**PRISON & HUNGER STRIKES (FROM 1909)**\n• Over **1,000** suffragettes went to prison\n• **1909**: **Marion Wallace Dunlop** began the first **hunger strike** (refusing food)\n• Government used painful **force-feeding** by tube → huge **public outrage**!', { w: 690, size: 26, tab: 'PRISON CRISIS', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 7. Custom SVG Cat and Mouse Act Cycle (April 1913) ('catmouse') */
  const cmG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.amber, 'stroke-width': 4 }, cmG);
  T(cmG, 0, -184, 'THE “CAT AND MOUSE ACT” (APRIL 1913)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cmG, 0, -152, 'Prisoners (Temporary Discharge for Ill-Health) Act', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cmBox = (cx, cy, num, hd, sub, col) => {
    const g = G(cmG); tr(g, cx, cy);
    E('rect', { x: -138, y: -48, width: 276, height: 96, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -12, `${num}. ${hd}`, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 22, sub, { size: 18, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB });
    return g;
  };
  const cm1 = cmBox(-168, -62, '1', 'HUNGER STRIKE', 'Prisoner refuses food', HST.rose);
  const cm2 = cmBox(168, -62, '2', 'GROWS WEAK', 'Too ill to stay in cell', HST.amber);
  const cm3 = cmBox(168, 108, '3', 'RELEASED', 'Sent home to recover', HST.sky);
  const cm4 = cmBox(-168, 108, '4', 'RE-ARRESTED!', 'Thrown straight back in jail', HST.crimson);
  const ca1 = arrow(cmG, -24, -62, 24, -62, { color: '#FFE45C', width: 5, head: 14 });
  const ca2 = arrow(cmG, 168, -8, 168, 54, { color: '#FFE45C', width: 5, head: 14 });
  const ca3 = arrow(cmG, 24, 108, -24, 108, { color: '#FFE45C', width: 5, head: 14 });
  const ca4 = arrow(cmG, -168, 54, -168, -8, { color: '#EF4444', width: 5, head: 14 });

  /* 8 & 9. Emily Wilding Davison (4 June 1913) & Debated Intentions ('davison' + 'debate') */
  const davCard = hstCard(d.fg, '**EMILY WILDING DAVISON · 4 JUNE 1913**\n• Stepped onto the **Epsom Derby** racecourse\n• Struck by the **King’s horse**; died **four days later**\n• **Thousands** lined London’s streets for her funeral', { w: 690, size: 27, tab: '4 JUNE 1913 · EPSOM DERBY', tabCol: '#5B21B6', stroke: HST.violet, boldFill: '#FFE45C' });
  const debCard = hstCard(d.fg, '**NEVER CALL IT CERTAIN SUICIDE!**\n• Historians **still debate her intentions**\n• Evidence: a **return train ticket** + **newsreel film** studies\n• Suggests she may have tried attaching **suffragette colours** to the horse!', { w: 690, size: 25, tab: 'EVIDENCE & DEBATE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const debStamp = hstStamp(d.fg, 'INTENTIONS DEBATED!', '#F5B731');

  /* Shots */
  d.shot(0, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('name') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('prison') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('escalate') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('hunger') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('catmouse') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('davison') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('debate') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'neutral' } } });

  d.pop(wspuCard, at('wspu') + 0.06, end('wspu') + 0.2, 775, 365);
  d.pop(cmpG, at('name') + 0.06, end('name') + 0.2, 775, 385);
  d.pop(priCard, at('prison') + 0.06, end('prison') + 0.2, 775, 365);
  d.pop(escG, at('escalate') + 0.06, end('escalate') + 0.2, 775, 385);
  d.pop(emmQ, at('quote') + 0.06, end('quote') + 0.2, 785, 370);
  d.pop(hunCard, at('hunger') + 0.06, end('hunger') + 0.2, 775, 365);
  d.pop(cmG, at('catmouse') + 0.06, end('catmouse') + 0.2, 775, 385);
  d.pop(davCard, at('davison') + 0.06, end('davison') + 0.2, 775, 365);
  d.pop(debCard, at('debate') + 0.06, end('debate') + 0.25, 785, 330);

  return t => {
    d.upd(t);
    op(bNu, P(t, mid('name', 0.08), 0.3, pop));
    op(bWs, P(t, mid('name', 0.24), 0.3, pop));
    steps.forEach((g, i) => op(g, P(t, mid('escalate', 0.10 + i * 0.26), 0.3, pop)));
    op(cm1, P(t, mid('catmouse', 0.04), 0.22, pop));
    ca1.set(P(t, mid('catmouse', 0.14), 0.22, easeOut));
    op(cm2, P(t, mid('catmouse', 0.20), 0.22, pop));
    ca2.set(P(t, mid('catmouse', 0.30), 0.22, easeOut));
    op(cm3, P(t, mid('catmouse', 0.36), 0.22, pop));
    ca3.set(P(t, mid('catmouse', 0.46), 0.22, easeOut));
    op(cm4, P(t, mid('catmouse', 0.52), 0.22, pop));
    ca4.set(P(t, mid('catmouse', 0.62), 0.22, easeOut));
    const ds = t >= mid('debate', 0.48) && t <= end('debate') + 0.25;
    op(debStamp, ds ? 1 : 0);
    if (ds) { tr(debStamp, 785, 575, 0.86); debStamp.set(P(t, mid('debate', 0.48), 0.38, linear)); }
  };
});
