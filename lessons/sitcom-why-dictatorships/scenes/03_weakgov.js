/* Scene 3: Weak government & elites.
   Showpiece: Animated 5-Stage Conditions-to-Control Pipeline (Crisis -> Weak Government ->
   Opening -> Leader & Party -> Dictatorship + feedback loop "New emergencies: Reichstag Fire 1933").
   Also covers Jan 1933 Hindenburg/Papen puzzle, Weimar / China / Cambodia weak states,
   Elite Miscalculation trio, and Route-to-Power contrast (appointed vs civil wars). */
scene('weakgov', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('scroll'); d.who('tick'); d.who('ms_patel'); d.who('arjun');

  /* 1. January 1933 Hindenburg/Papen Dilemma ('gamble') */
  const gamCard = hstCard(d.fg, '**JANUARY 1933: HINDENBURG’S GAMBLE**\n• Three chancellors (**Brüning, Papen, Schleicher**) failed in under a year\n• **Franz von Papen** offers: appoint Hitler Chancellor, **only 3 Nazis** in cabinet — “we conservatives will control him!”\n• Result: **Führer** within 18 months!', { w: 690, size: 25, tab: 'DECISION POINT', tabCol: '#991B1B', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 2. Weimar Weaknesses ('weimar') */
  const weiCard = hstCard(d.fg, '**GERMANY: WEIMAR REPUBLIC WEAKNESSES**\n• Proportional representation → **~20 coalitions** in 14 years\n• Disloyal elites (judges, army, civil servants missed the Kaiser)\n• **Article 48** decrees bypassed parliament from **1930**\n• Hindenburg appointed Hitler (**30 Jan 1933**) — 10 months after beating him!', { w: 695, size: 24, tab: 'CASE 1: GERMANY', tabCol: '#1D4ED8', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 3. China Weaknesses ('china') */
  const chnCard = hstCard(d.fg, '**CHINA: QING COLLAPSE TO CORRUPT GMD**\n• Weak government = cannot fix economy, keep order, or hold loyalty\n• Qing fell (**1911–12**) → rival **warlords** split China (**1916**)\n• Chiang Kai-shek’s **Guomindang (GMD)** looked corrupt, gave little **land reform**, lost areas to Japan (**1937**) & suffered inflation', { w: 695, size: 24, tab: 'CASE 2: CHINA', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4. Cambodia Weaknesses ('cambodia') */
  const camCard = hstCard(d.fg, '**CAMBODIA: GENERAL LON NOL’S REGIME**\n• Overthrew **Prince Sihanouk** in **March 1970**\n• Depended on **US aid** and riddled with corruption — officers claimed pay for **‘phantom soldiers’** existing only on paper\n• Steadily lost control of the countryside to the Khmer Rouge', { w: 695, size: 24, tab: 'CASE 3: CAMBODIA', tabCol: '#9F1239', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 5. Elite Miscalculation Trio ('elites') */
  const elG = G(d.fg);
  E('rect', { x: -350, y: -222, width: 700, height: 444, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, elG);
  T(elG, 0, -172, 'ELITES WHO GAMBLED ON EXTREMISTS — AND LOST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const elCols = [
    ['FRANZ VON PAPEN', 'Believed conservatives could control Hitler with only 3 Nazis in cabinet.', HST.sky],
    ['HINDENBURG', 'Appointed Hitler Chancellor on 30 Jan 1933 — sidelined within months.', HST.amber],
    ['PRINCE SIHANOUK', 'Backed Khmer Rouge from exile — kept a virtual prisoner after 17 Apr 1975!', HST.rose],
  ].map(([nm, txt, col], i) => {
    const g = G(elG); tr(g, -220 + i * 220, 14);
    E('rect', { x: -102, y: -136, width: 204, height: 272, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -96, nm, { size: 18, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(txt, 19, 178, FB, 600);
    ls.forEach((l, k) => T(g, 0, -46 + k * 28, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });
  const misStamp = hstStamp(d.fg, 'MISJUDGED!', '#EF4444');

  /* 6. Different Routes to Power ('routes') */
  const routeComp = hstCompare(d.fg,
    { title: 'APPOINTED INSIDE DEMOCRACY', body: '**Adolf Hitler (30 Jan 1933)**\nAppointed Chancellor legally by Hindenburg — then dismantled democracy via decrees & Enabling Act.', col: HST.sky },
    { title: 'WON CIVIL WARS BY FORCE', body: '**Mao Zedong (1 Oct 1949)**\nWon Chinese Civil War; proclaimed PRC.\n\n**Pol Pot (17 Apr 1975)**\nKhmer Rouge captured Phnom Penh.', col: HST.crimson },
    { w: 710 }
  );

  /* 7. Showpiece: Conditions-to-Control Pipeline ('pipeline' + 'link') */
  const pipeG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, pipeG);
  T(pipeG, 0, -186, 'THE CONDITIONS-TO-CONTROL PIPELINE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkNode = (cx, cy, num, hd, l1, l2, fill, stroke) => {
    const g = G(pipeG); tr(g, cx, cy);
    E('rect', { x: -94, y: -56, width: 188, height: 112, rx: 14, fill, stroke, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, `${num}. ${hd}`, { size: 17.5, weight: 800, anchor: 'middle', fill: stroke });
    T(g, 0, 8, l1, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 34, l2, { size: 16.5, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };

  // Top row left -> right: 1 Crisis -> 2 Weak Gov -> 3 Opening
  const n1 = mkNode(-236, -82, '1', 'CRISIS', 'War, defeat,', 'economic collapse', '#451A03', HST.amber);
  const n2 = mkNode(0, -82, '2', 'WEAK GOV', 'Cannot fix crisis', 'or keep order', '#450A0A', HST.rose);
  const n3 = mkNode(236, -82, '3', 'OPENING', 'People demand', 'order & action', '#0C2D48', HST.sky);

  // Bottom row right -> left: 4 Leader -> 5 Dictatorship -> Feedback loop
  const n4 = mkNode(236, 86, '4', 'LEADER', 'Party exploits gap:', 'votes, guns, deals', '#2E1065', HST.violet);
  const n5 = mkNode(0, 86, '5', 'DICTATORSHIP', 'Rivals removed;', 'permanent power', '#7F1D1D', HST.crimson);
  const n6 = G(pipeG); tr(n6, -236, 86);
  E('rect', { x: -94, y: -56, width: 188, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, n6);
  T(n6, 0, -22, 'NEW EMERGENCIES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(n6, 0, 8, 'Justify more power', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(n6, 0, 34, 'e.g. Reichstag Fire 1933', { size: 15.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Pipeline connecting arrows (spacious 48px gaps)
  const a12 = arrow(pipeG, -140, -82, -96, -82, { color: '#FFE45C', width: 5, head: 14 });
  const a23 = arrow(pipeG, 96, -82, 140, -82, { color: '#FFE45C', width: 5, head: 14 });
  const a34 = arrow(pipeG, 236, -24, 236, 28, { color: '#FFE45C', width: 5, head: 14 });
  const a45 = arrow(pipeG, 140, 86, 96, 86, { color: '#FFE45C', width: 5, head: 14 });
  const a56 = arrow(pipeG, -96, 86, -140, 86, { color: '#FFE45C', width: 4.5, head: 14 });
  const hookBanner = G(pipeG); tr(hookBanner, 0, 186);
  E('rect', { x: -320, y: -30, width: 640, height: 60, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3 }, hookBanner);
  T(hookBanner, 0, 10, 'MEMORY HOOK: **Cracks Widen, Leaders Enter!**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('weimar') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('china') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('cambodia') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('elites') - 0.05, { conf: 'scroll', cast: { scroll: { x: 260, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('routes') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pipeline') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('link') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.06, mood: 'happy' } } });

  d.pop(gamCard, at('gamble') + 0.06, end('gamble') + 0.2, 775, 365);
  d.pop(weiCard, at('weimar') + 0.06, end('weimar') + 0.2, 775, 365);
  d.pop(chnCard, at('china') + 0.06, end('china') + 0.2, 775, 365);
  d.pop(camCard, at('cambodia') + 0.06, end('cambodia') + 0.2, 775, 365);
  d.pop(elG, at('elites') + 0.06, end('elites') + 0.2, 785, 385);
  d.pop(routeComp, at('routes') + 0.06, end('routes') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    elCols.forEach((g, i) => op(g, P(t, mid('elites', 0.08 + i * 0.22), 0.28, pop)));
    const ms = t >= mid('elites', 0.62) && t <= end('elites') + 0.2;
    op(misStamp, ms ? 1 : 0);
    if (ms) { tr(misStamp, 785, 585, 0.86); misStamp.set(P(t, mid('elites', 0.62), 0.36, linear)); }

    // Pipeline stays up across pipeline + link
    const pVis = win(t, at('pipeline') - 0.05, end('link') + 0.25, 0.22);
    op(pipeG, pVis);
    if (pVis > 0) {
      tr(pipeG, 775, 385, 0.97);
      const nodes = [n1, n2, n3, n4, n5, n6];
      const arrs = [a12, a23, a34, a45, a56];
      nodes.forEach((n, i) => op(n, P(t, mid('pipeline', 0.04 + i * 0.14), 0.26, pop)));
      arrs.forEach((a, i) => a.set(P(t, mid('pipeline', 0.12 + i * 0.14), 0.24, linear)));
      op(hookBanner, P(t, at('link') + 0.06, 0.3, pop));
    }
  };
});
