/* Scene 1: Victorian Britain & separate spheres.
   Showpiece: Custom SVG Separate Spheres Split, Married Women's Property Acts bar (1870 & 1882),
   Animated Men-Only Reform Acts Bar Chart (1832 ~7% "male persons", 1867 ~16%, 1884 ~29%),
   hstQuote verbatim Queen Victoria (1870), and Golden Key -> Parliament badge. */
scene('victorian', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('arjun'); d.who('tick');

  /* 1. Key Vocabulary + Ellen Hart 1865 ('terms') */
  const termG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, termG);
  T(termG, 0, -184, 'THREE ESSENTIAL TERMS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tChips = [
    ['SUFFRAGE', 'The right to vote in political elections', HST.sky],
    ['FRANCHISE', 'The right to vote (rules on who may vote)', HST.emerald],
    ['ELECTORATE', 'All the people allowed to vote', HST.violet],
  ].map(([hd, bd, col], i) => {
    const r = G(termG); tr(r, 0, -110 + i * 74);
    E('rect', { x: -316, y: -28, width: 632, height: 58, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -296, 9, hd, { size: 22, weight: 800, fill: col });
    T(r, -120, 8, bd, { size: 20, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });
  const ellenBox = G(termG); tr(ellenBox, 0, 146);
  E('rect', { x: -316, y: -56, width: 632, height: 112, rx: 14, fill: '#3B1124', stroke: HST.amber, 'stroke-width': 3 }, ellenBox);
  T(ellenBox, 0, -22, '1865 EXAMPLE: MRS ELLEN HART', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ellenBox, 0, 10, 'Married Manchester cotton-mill worker', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ellenBox, 0, 38, 'No vote for her — nor her husband (rented house!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 2. Custom SVG Separate Spheres Split ('spheres') */
  const sphG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, sphG);
  T(sphG, 0, -182, 'VICTORIAN “SEPARATE SPHERES”', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Dashed centre divider
  E('line', { x1: 0, y1: -140, x2: 0, y2: 186, stroke: '#94A3B8', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, sphG);
  // Left dome: Public sphere (Men)
  const spL = G(sphG); tr(spL, -172, 10);
  E('circle', { cx: 0, cy: 0, r: 146, fill: 'rgba(56,189,248,0.16)', stroke: HST.sky, 'stroke-width': 4.5 }, spL);
  T(spL, 0, -86, 'PUBLIC SPHERE', { size: 23, weight: 800, anchor: 'middle', fill: HST.sky });
  T(spL, 0, -54, '(Men)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  T(spL, 0, -6, '• Paid work', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spL, 0, 28, '• Business', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spL, 0, 62, '• Politics & Parliament', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right dome: Private sphere (Women)
  const spR = G(sphG); tr(spR, 172, 10);
  E('circle', { cx: 0, cy: 0, r: 146, fill: 'rgba(240,106,138,0.16)', stroke: HST.rose, 'stroke-width': 4.5 }, spR);
  T(spR, 0, -86, 'PRIVATE SPHERE', { size: 23, weight: 800, anchor: 'middle', fill: HST.rose });
  T(spR, 0, -54, '(Women)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  T(spR, 0, -6, '• Home & family', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spR, 0, 28, '• Raising children', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spR, 0, 62, '• Caring & morality', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sphG, 0, 200, 'Many Victorians — women included — thought this was natural!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Married Women's Property Acts ('laws') */
  const propTL = hstTimeline(d.fg, 'MARRIED WOMEN’S PROPERTY LAWS', [
    ['Before', 'Wife’s **wages & property** belonged to husband'],
    ['1870', '**Property Act**: wives kept **own earnings**'],
    ['1882', '**Property Act**: wives could **own property**!'],
  ], { w: 710, stroke: HST.emerald });

  /* 4. Divorce & Education Gaps ('dived') */
  const divedComp = hstCompare(d.fg,
    { title: 'DIVORCE LAW', body: 'After **1857**, husbands divorced for adultery alone.\n\nWives needed adultery **plus** cruelty or desertion.\n\nEqual grounds: **1923**!', col: HST.rose },
    { title: 'EDUCATION & JOBS', body: 'Women studied at **Girton, Cambridge** (**1869**).\n\nCambridge gave full degrees only in **1948**!\n\nLower pay than men.', col: HST.sky },
    { w: 710 }
  );

  /* 5. Showpiece: Men-Only Reform Acts Bar Chart ('reforms') */
  const barG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -192, 'MEN-ONLY REFORM ACTS (% OF ADULTS VOTING)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  const bx0 = -280, bx1 = 300, by0 = 112, bh = 230;
  E('line', { x1: bx0, y1: by0, x2: bx1, y2: by0, stroke: '#94A3B8', 'stroke-width': 3 }, barG);
  E('line', { x1: bx0, y1: by0 - bh, x2: bx0, y2: by0, stroke: '#94A3B8', 'stroke-width': 3 }, barG);
  [0, 25, 50].forEach(pct => {
    const yy = by0 - (pct / 50) * bh;
    E('line', { x1: bx0, y1: yy, x2: bx1, y2: yy, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, barG);
    T(barG, bx0 - 12, yy + 6, pct + '%', { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  const refBars = [
    { yr: '1832', pct: 7, lbl: 'Wealthier men', note: '“male persons”', cx: -165, col: HST.sky },
    { yr: '1867', pct: 16, lbl: 'Town working men', note: '2nd Reform Act', cx: 10, col: HST.amber },
    { yr: '1884', pct: 29, lbl: 'Rural male tenants', note: '3rd Reform Act', cx: 185, col: HST.emerald },
  ].map(b => {
    const maxH = (b.pct / 50) * bh;
    const rect = E('rect', { x: b.cx - 48, y: by0, width: 96, height: 0, rx: 8, fill: b.col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, barG);
    const valT = T(barG, b.cx, by0 - maxH - 12, '~' + b.pct + '%', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(barG, b.cx, by0 + 28, b.yr, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(barG, b.cx, by0 + 52, b.lbl, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(barG, b.cx, by0 + 73, b.note, { size: 16, weight: 800, anchor: 'middle', fill: b.col, font: FB });
    return { rect, valT, maxH };
  });
  E('rect', { x: -308, y: 196, width: 616, height: 34, rx: 10, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 2 }, barG);
  T(barG, 0, 220, '0% women in Parliament votes · Even after 1884, ~4 in 10 men excluded!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 6. Small Local Gains ('local') */
  const locCard = hstCard(d.fg, '**SMALL LOCAL GAINS CAME FIRST**\n• **1869**: some single women ratepayers could vote in **town council** elections\n• **1870**: women could vote for — and sit on — **school boards**\nStill **zero** parliamentary votes!', { w: 680, size: 26, tab: 'LOCAL FOOTSTEPS', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 7. Queen Victoria 1870 Verbatim Quote ('victoria') */
  const vicQ = hstQuote(d.fg, {
    text: 'The Queen is most anxious to enlist every one who can speak or write to join in checking this **mad, wicked folly** of ‘Woman’s Rights’…',
    who: 'Queen Victoria, private letter',
    when: '1870',
    w: 710, size: 25,
  });

  /* 8. Golden Key -> Parliament ('key') */
  const keyG = G(d.fg);
  E('rect', { x: -350, y: -222, width: 700, height: 444, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, keyG);
  T(keyG, 0, -172, 'WHY CAMPAIGN FOR THE VOTE FIRST?', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Custom SVG Golden Key
  const kArt = G(keyG); tr(kArt, -155, 8);
  E('circle', { cx: -52, cy: 0, r: 44, fill: 'none', stroke: '#F5B731', 'stroke-width': 14 }, kArt);
  E('circle', { cx: -52, cy: 0, r: 22, fill: '#FEF3C7', opacity: 0.2 }, kArt);
  E('rect', { x: -12, y: -9, width: 155, height: 18, rx: 6, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, kArt);
  E('rect', { x: 96, y: 9, width: 16, height: 30, rx: 3, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, kArt);
  E('rect', { x: 122, y: 9, width: 16, height: 22, rx: 3, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, kArt);
  T(kArt, 32, -52, 'THE VOTE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Arrow -> Parliament doors box
  const kArr = arrow(keyG, 6, 8, 92, 8, { color: '#56D69B', width: 7, head: 20 });
  const parl = G(keyG); tr(parl, 210, 8);
  E('rect', { x: -112, y: -102, width: 224, height: 204, rx: 16, fill: '#1E1B4B', stroke: HST.sky, 'stroke-width': 3.5 }, parl);
  T(parl, 0, -64, 'PARLIAMENT', { size: 23, weight: 800, anchor: 'middle', fill: HST.sky });
  T(parl, 0, -24, 'Makes laws on:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(parl, 0, 14, '• Property', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(parl, 0, 48, '• Divorce', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(parl, 0, 82, '• Education', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(keyG, 0, 174, '“The vote was the **key** to unlocking every other right!”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('spheres') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('laws') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('dived') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('reforms') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('local') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('victoria') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('key') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(termG, at('terms') + 0.06, end('terms') + 0.2, 775, 385);
  d.pop(sphG, at('spheres') + 0.06, end('spheres') + 0.2, 775, 385);
  d.pop(propTL, at('laws') + 0.06, end('laws') + 0.2, 775, 380);
  d.pop(divedComp, at('dived') + 0.06, end('dived') + 0.2, 775, 375);
  d.pop(barG, at('reforms') + 0.06, end('reforms') + 0.2, 775, 385);
  d.pop(locCard, at('local') + 0.06, end('local') + 0.2, 775, 365);
  d.pop(vicQ, at('victoria') + 0.06, end('victoria') + 0.2, 785, 370);
  d.pop(keyG, at('key') + 0.06, end('key') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    tChips.forEach((r, i) => op(r, P(t, mid('terms', 0.06 + i * 0.16), 0.26, pop)));
    op(ellenBox, P(t, mid('terms', 0.56), 0.3, pop));
    op(spL, P(t, mid('spheres', 0.14), 0.3, pop));
    op(spR, P(t, mid('spheres', 0.42), 0.3, pop));
    propTL.step(1 + 2.8 * P(t, at('laws') + 0.06, Math.max(0.5, (end('laws') - at('laws')) * 0.65), linear));
    // Animate Reform Act bars rising
    refBars.forEach((b, i) => {
      const p = P(t, mid('reforms', 0.10 + i * 0.20), 0.48, easeOut);
      const h = b.maxH * p;
      attr(b.rect, 'y', by0 - h);
      attr(b.rect, 'height', h);
      op(b.valT, p);
    });
    kArr.set(P(t, mid('key', 0.30), 0.45, easeOut));
  };
});
