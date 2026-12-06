/* Scene 5: Monarchy beyond England.
   Showpiece: Custom SVG Mandate of Heaven Dynastic Cycle (Zhou c. 1046 BC - 1912),
   China vs England comparison, Sang Nila Utama legend vs Fort Canning archaeology (Sejarah Melayu),
   Malacca Sultanate (Parameswara, daulat, 1511), and Mughal Emperor Akbar + Abu'l-Fazl verbatim hstQuote. */
scene('global', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('quill'); d.who('scroll');

  /* 1. Three Universal Building Blocks ('world') */
  const worldCard = hstCard(d.fg, '**SHARED PATTERN ACROSS THE WORLD**\nEngland · China · Malay World · Mughal India\nAll rulers stacked the same **three building blocks**:\n**1.** Sacred approval   **2.** Lineage   **3.** Force', { w: 680, size: 28, tab: 'BEYOND ENGLAND', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 2. SHOWPIECE: Custom SVG Mandate of Heaven Dynastic Cycle ('mandate') */
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -200, 'CHINA: MANDATE OF HEAVEN (DYNASTIC CYCLE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Centre label
  E('circle', { cx: 0, cy: 12, r: 74, fill: '#2B1B40', stroke: HST.gold, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, cycG);
  T(cycG, 0, 2, 'Zhou Idea', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycG, 0, 28, 'c. 1046 BC', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cycG, 0, 52, 'to 1912', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mkNode = (cx, cy, t1, t2, fill, stroke) => {
    const n = G(cycG); tr(n, cx, cy);
    E('rect', { x: -124, y: -42, width: 248, height: 84, rx: 14, fill, stroke, 'stroke-width': 3.5 }, n);
    T(n, 0, -6, t1, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(n, 0, 22, t2, { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    return n;
  };
  const n1 = mkNode(0,    -134, '1. VIRTUOUS RULER',  'Gains Heaven’s Mandate', '#78350F', HST.gold);
  const n2 = mkNode(216,   12,  '2. PEACE & ORDER',   'Good harvests, stability', '#14532D', HST.emerald);
  const n3 = mkNode(0,     158, '3. CORRUPT RULE',    'Ruler grows cruel or weak', '#7F1D1D', HST.crimson);
  const n4 = mkNode(-216,  12,  '4. MANDATE LOST',    'Floods, famine & revolt!', '#1E3A8A', HST.sky);

  const cArrs = [
    arrow(cycG, 126, -120, 214, -34, { color: HST.emerald, width: 4.5, head: 13, bend: -28 }),
    arrow(cycG, 214,  58,  126, 144, { color: HST.crimson, width: 4.5, head: 13, bend: -28 }),
    arrow(cycG, -126, 144, -214, 58, { color: HST.sky,     width: 4.5, head: 13, bend: -28 }),
    arrow(cycG, -214, -34, -126, -120,{ color: HST.gold,   width: 4.5, head: 13, bend: -28 }),
  ];

  /* 3. China vs England ('diff') */
  const cnCmp = hstCompare(d.fg,
    { title: 'CHINA: CONDITIONAL', body: 'Right comes from **Heaven** (Tian).\nA bad ruler **loses it** — a successful rebel becomes legitimate!', col: HST.gold },
    { title: 'ENGLAND: SACRED LIFE', body: 'Anointed king chosen by **God**.\nRebellion seen as **sin & treason** — John stayed king even when excommunicated!', col: HST.sky },
    { w: 710 });

  /* 4. Singapura Legend ('singapura') */
  const sgCard = hstCard(d.fg, '**THE SEJARAH MELAYU (MALAY ANNALS)**\n• Court history — best-known version from the **early 1600s**.\n• Prince **Sang Nila Utama** sails from Palembang to **Temasek**.\n• Throws crown into storm → sees a “lion” → names it **Singapura** (“lion city”)!', { w: 690, size: 26, tab: 'SINGAPURA LEGEND', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 5. Legend vs Archaeology ('legend') */
  const legCmp = hstCompare(d.fg,
    { title: 'LIMITS (NOT FACT)', body: 'Lions **never lived** in Singapore.\nTraditional date **1299** cannot be confirmed!', col: HST.crimson },
    { title: 'USEFULNESS + DIGS', body: 'Shows Malay claim to **sacred lineage** (Alexander the Great).\n**Fort Canning** proves Temasek was a busy **1300s** port!', col: HST.emerald },
    { w: 710 });
  const legStamp = hstStamp(d.fg, 'LEGEND, NOT FACT!', '#EF4444');

  /* 6. Malacca Sultanate ('malacca') */
  const malCard = hstCard(d.fg, '**THE MALACCA SULTANATE (c. 1400–1511)**\n• Founded c. **1400** by **Parameswara** (called Iskandar Shah in the Malay Annals).\n• Combined **daulat** (sacred sovereignty), **Islam**, trade wealth & Ming recognition.\n• Captured by **Portugal** in **1511**.', { w: 690, size: 26, tab: 'MALAY WORLD', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 7. Mughal India: Akbar + Abu'l-Fazl verbatim quote ('akbar') */
  const akG = G(d.fg);
  const akTop = hstCard(akG, '**MUGHAL EMPEROR AKBAR (1556–1605)**\nEmperor aged **13** (Panipat) · Timur & Genghis Khan line · Hindu **Rajput** alliances · ended **jizya** tax (**1564**) · **sulh-i kul** (peace with all)', { w: 700, size: 23, tab: 'MUGHAL INDIA', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  tr(akTop, 0, -108);
  const akQuote = hstQuote(akG, {
    text: 'a light emanating from God',
    who: 'Abu’l-Fazl, court historian to Akbar',
    when: 'Mughal India',
    w: 700, size: 28,
  });
  tr(akQuote, 0, 120);

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mandate') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('diff') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('singapura') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('legend') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('malacca') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('akbar') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(worldCard, at('world') + 0.06, end('world') + 0.2, 775, 365);
  d.pop(cycG, at('mandate') + 0.06, end('mandate') + 0.2, 775, 385);
  d.pop(cnCmp, at('diff') + 0.06, end('diff') + 0.2, 785, 375);
  d.pop(sgCard, at('singapura') + 0.06, end('singapura') + 0.2, 775, 365);
  d.pop(legCmp, at('legend') + 0.06, end('legend') + 0.2, 775, 345);
  d.pop(malCard, at('malacca') + 0.06, end('malacca') + 0.2, 775, 365);
  d.pop(akG, at('akbar') + 0.06, end('akbar') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const nodes = [n1, n2, n3, n4];
    nodes.forEach((n, i) => op(n, P(t, mid('mandate', 0.06 + i * 0.18), 0.28, pop)));
    cArrs.forEach((a, i) => a.set(P(t, mid('mandate', 0.14 + i * 0.18), 0.32, easeOut)));
    const ls = t >= mid('legend', 0.22) && t <= end('legend') + 0.2;
    op(legStamp, ls ? 1 : 0);
    if (ls) { tr(legStamp, 775, 575); legStamp.set(P(t, mid('legend', 0.22), 0.38, linear)); }
  };
});
