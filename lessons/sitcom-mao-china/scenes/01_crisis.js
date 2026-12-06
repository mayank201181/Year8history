/* Scene 1: China in crisis, 1839–1927.
   Showpiece: Custom SVG Crisis -> 1911 Vacuum Cause Diagram (Opium Wars/unequal treaties +
   Japan 1894–95/Boxers 1900 + weak Qing -> Wuchang 1911 & Puyi 1912 -> Warlords 1916–28 ->
   May Fourth 1919 -> CCP 1921 vs GMD), plus Singapore Sun Yat-sen link. */
scene('crisis', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('scroll'); d.who('ms_patel'); d.who('tick'); d.who('arjun');

  /* 1. Century of Humiliation ('humil') */
  const humilG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, humilG);
  T(humilG, 0, -176, "THE 'CENTURY OF HUMILIATION' (from 1839)", { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const hItems = [
    ['1839–42 & 1856–60', 'Opium Wars — Britain fights to sell opium in China', HST.rose],
    ['1842 Treaty of Nanjing', 'Hong Kong given to Britain; ports forced open', HST.gold],
    ['Unequal treaties', 'Foreign powers gain special trade & own legal courts', HST.sky],
  ].map(([dt, ds, col], i) => {
    const r = G(humilG); tr(r, 0, -96 + i * 106);
    E('rect', { x: -315, y: -42, width: 630, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -292, -8, dt, { size: 22, weight: 800, fill: col });
    T(r, -292, 24, ds, { size: 20, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 2. Custom Cause Diagram: Defeats + Weak Qing -> 1911 Fall -> Warlords ('defeats' + 'rev1911' + 'warlords') */
  const diagG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, diagG);
  T(diagG, 0, -200, 'FROM FOREIGN DEFEATS TO A POWER VACUUM', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top 3 cause boxes
  const mkBox = (parent, x, y, w, h, title, l1, l2, fill, stroke) => {
    const b = G(parent); tr(b, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill, stroke, 'stroke-width': 3 }, b);
    T(b, 0, -h / 2 + 28, title, { size: 19, weight: 800, anchor: 'middle', fill: stroke });
    T(b, 0, -h / 2 + 54, l1, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    if (l2) T(b, 0, -h / 2 + 78, l2, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  };
  const bDef1 = mkBox(diagG, -220, -124, 210, 96, 'Japan 1894–95', 'Defeats China', 'Takes Taiwan', '#3B1124', HST.rose);
  const bDef2 = mkBox(diagG, 0, -124, 210, 96, 'Boxers 1900', '8-nation army', 'Enters Beijing', '#3B1124', HST.amber);
  const bDef3 = mkBox(diagG, 220, -124, 210, 96, 'Weak Qing', 'Manchu rulers', '(1644–1912)', '#312E81', HST.violet);

  const aDown1 = arrow(diagG, 0, -72, 0, -34, { color: HST.gold, width: 5, head: 15 });

  // Middle box: 1911 Revolution + Singapore link
  const b1911 = G(diagG); tr(b1911, 0, 26);
  E('rect', { x: -320, y: -56, width: 640, height: 112, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3.5 }, b1911);
  T(b1911, 0, -24, '10 OCT 1911: WUCHANG REVOLT → 1911 REVOLUTION', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(b1911, 0, 8, 'Sun Yat-sen (raised funds in Singapore!) leads Republic', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(b1911, 0, 38, 'Six-year-old emperor Puyi abdicates (Feb 1912) — 2,000+ yrs end', { size: 18, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  const aDown2 = arrow(diagG, 0, 86, 0, 124, { color: HST.amber, width: 5, head: 15 });

  // Bottom box: Weak Republic & Warlords
  const bWar = G(diagG); tr(bWar, 0, 178);
  E('rect', { x: -320, y: -48, width: 640, height: 96, rx: 14, fill: '#451A03', stroke: HST.amber, 'stroke-width': 3.5 }, bWar);
  T(bWar, 0, -14, 'WEAK REPUBLIC → WARLORD ERA (1916–28)', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(bWar, 0, 22, 'Yuan Shikai dies (1916) → rival commanders with private armies', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. May Fourth Movement ('may4') */
  const may4Card = hstCard(d.fg, '**4 MAY 1919: MAY FOURTH MOVEMENT**\nTreaty of **Versailles** handed Germany’s rights in **Shandong** to **Japan** instead of China.\nBeijing students protested — sparking a hunt for **new ideas** (including communism)!', { w: 670, size: 27, tab: 'TURNING POINT · 1919', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 4. Two New Parties ('parties') */
  const parCmp = hstCompare(d.fg,
    { title: 'CCP (July 1921)', col: HST.rose, body: 'Founded in **Shanghai** (~50 members).\n**Mao Zedong** (from Hunan) was an early delegate.\nInspired by Russia’s 1917 revolution.' },
    { title: 'Guomindang (GMD)', col: HST.sky, body: 'Nationalist Party rebuilt by **Sun Yat-sen**.\n**Three Principles:**\nNationalism, democracy, people’s livelihood.' },
    { w: 700 }
  );

  /* 5. Linked Factors ('link') */
  const linkCard = hstCard(d.fg, '**LINK THE FACTORS (EXAM GOLD!)**\n**Foreign humiliation** exposed **Qing weakness**\n→ Qing dynasty collapsed (**1911–12**)\n→ Warlord chaos left a **power vacuum** for new parties!', { w: 670, size: 28, tab: 'MODEL EXPLANATION', tabCol: '#0F766E', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('defeats') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('rev1911') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('warlords') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('may4') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('parties') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('link') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.04, mood: 'happy' } } });

  d.pop(humilG, at('humil') + 0.06, end('humil') + 0.2, 775, 385);
  d.pop(may4Card, at('may4') + 0.06, end('may4') + 0.2, 775, 375);
  d.pop(parCmp, at('parties') + 0.06, end('parties') + 0.2, 775, 380);
  d.pop(linkCard, at('link') + 0.06, end('link') + 0.25, 785, 370);

  return t => {
    d.upd(t);
    hItems.forEach((r, i) => op(r, P(t, mid('humil', 0.08 + i * 0.22), 0.28, pop)));

    const dVis = win(t, at('defeats') - 0.04, end('warlords') + 0.2, 0.2);
    op(diagG, dVis);
    if (dVis > 0) {
      tr(diagG, 775, 390, 0.97);
      op(bDef1, P(t, mid('defeats', 0.08), 0.28, pop));
      op(bDef2, P(t, mid('defeats', 0.34), 0.28, pop));
      op(bDef3, P(t, mid('defeats', 0.58), 0.28, pop));
      aDown1.set(P(t, at('rev1911') + 0.05, 0.38, easeOut));
      op(b1911, P(t, at('rev1911') + 0.14, 0.32, pop));
      aDown2.set(P(t, at('warlords') + 0.05, 0.38, easeOut));
      op(bWar, P(t, at('warlords') + 0.16, 0.32, pop));
    }
  };
});
