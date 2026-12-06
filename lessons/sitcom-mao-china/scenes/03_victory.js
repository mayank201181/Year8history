/* Scene 3: War and Communist victory, 1937–1949.
   Showpiece: Wartime Balance Shift (GMD heavy losses vs CCP growth 40,000 -> 1.2m),
   1946–49 Civil War comparison, 1 October 1949 Tiananmen Gate PRC proclamation & Taiwan split,
   and LIPS mnemonic banner. */
scene('victory', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. Japanese Invasion Timeline ('japan') */
  const japTl = hstTimeline(d.fg, 'JAPANESE INVASION & SECOND UNITED FRONT', [
    ['1931', 'Japan seizes **Manchuria**'],
    ['Dec 1936', "**Xi'an Incident** forces **Second United Front**"],
    ['Jul 1937', 'Japan launches **full-scale invasion** of China'],
    ['Dec 1937', '**Nanjing Massacre**: huge civilian & POW toll'],
  ], { w: 720, stroke: HST.crimson });

  /* 2. Singapore Link ('sglink') */
  const sgCard = hstCard(d.fg, '**SINGAPORE LINK (1937–45)**\n• Overseas Chinese led by **Tan Kah Kee** raised funds for China’s war against Japan.\n• During Japan’s **1942–45** Occupation of Singapore, Japanese forces targeted Chinese men in the **Sook Ching** massacre.', { w: 680, size: 26, tab: 'SINGAPORE CONNECTION', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3. Wartime Shift: GMD Weaknesses vs CCP Growth ('gmd' + 'ccp') */
  const warG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, warG);
  T(warG, 0, -200, 'HOW WAR WITH JAPAN SHIFTED THE BALANCE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: GMD column
  const gmdCol = G(warG); tr(gmdCol, -172, 14);
  E('rect', { x: -162, y: -184, width: 324, height: 396, rx: 16, fill: '#0C2D48', stroke: HST.sky, 'stroke-width': 3.5 }, gmdCol);
  T(gmdCol, 0, -148, 'GUOMINDANG (GMD)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gmdCol, 0, -116, 'Fought most major battles!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  [
    '• Heavy army losses',
    '• Retreated inland to',
    '  Chongqing',
    '• Corruption & brutal',
    '  conscription',
    '• Heavy grain taxes in',
    '  Henan famine (1942–43)',
  ].forEach((ln, i) => T(gmdCol, -140, -76 + i * 32, ln, { size: 19, weight: 700, fill: '#F1F5F9', font: FB }));
  E('rect', { x: -136, y: 152, width: 272, height: 44, rx: 10, fill: '#991B1B' }, gmdCol);
  T(gmdCol, 0, 181, 'LOST POPULAR SUPPORT', { size: 18, weight: 800, anchor: 'middle', fill: '#FECACA' });

  // Right: CCP column with membership growth bar (40,000 -> 1.2m)
  const ccpCol = G(warG); tr(ccpCol, 172, 14);
  E('rect', { x: -162, y: -184, width: 324, height: 396, rx: 16, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3.5 }, ccpCol);
  T(ccpCol, 0, -148, 'COMMUNISTS (CCP)', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(ccpCol, 0, -116, 'Guerrilla war from Yan’an', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  [
    '• Surprise attacks behind',
    '  Japanese lines',
    '• Lowered peasant rents',
    '• Strict discipline: no',
    "  'needle or thread' taken",
  ].forEach((ln, i) => T(ccpCol, -140, -76 + i * 31, ln, { size: 19, weight: 700, fill: '#F1F5F9', font: FB }));
  // Membership bar
  T(ccpCol, 0, 96, 'CCP PARTY MEMBERSHIP', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ccpCol, -138, 126, '1937: ~40,000', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
  E('rect', { x: -138, y: 134, width: 18, height: 16, rx: 4, fill: '#F59E0B' }, ccpCol);
  T(ccpCol, -138, 174, '1945: ~1.2 MILLION', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: -138, y: 182, width: 276, height: 18, rx: 6, fill: '#1E293B' }, ccpCol);
  const memBar = E('rect', { x: -138, y: 182, width: 20, height: 18, rx: 6, fill: '#22C55E' }, ccpCol);

  /* 4. Civil War 1946–49 ('civil46') */
  const civCmp = hstCompare(d.fg,
    { title: 'GMD Collapse (1946–49)', col: HST.sky, body: 'More troops & US aid on paper — yet runaway **inflation** made money worthless by **1948**.\nWhole units deserted!' },
    { title: 'PLA Victory (1946–49)', col: HST.rose, body: '**People’s Liberation Army** won major battles in **Manchuria** & **Huaihai (1948–49)**.\nCarried out **land reform** as they advanced.' },
    { w: 710 }
  );

  /* 5. 1 October 1949 Proclamation ('prc') */
  const prcG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, prcG);
  T(prcG, 0, -172, '1 OCTOBER 1949 · TIANANMEN GATE, BEIJING', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylised gate silhouette
  E('path', { d: 'M-220,-115 L-260,-78 L260,-78 L220,-115 Z', fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 3 }, prcG);
  E('rect', { x: -230, y: -78, width: 460, height: 112, rx: 6, fill: '#991B1B', stroke: '#F59E0B', 'stroke-width': 3 }, prcG);
  [-120, 0, 120].forEach(ax => E('path', { d: `M${ax - 24},34 L${ax - 24},-6 A24,24 0 0 1 ${ax + 24},-6 L${ax + 24},34 Z`, fill: '#1F162B' }, prcG));
  T(prcG, 0, -34, "PEOPLE'S REPUBLIC OF CHINA (PRC)", { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -305, y: 60, width: 610, height: 64, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: HST.emerald, 'stroke-width': 3 }, prcG);
  T(prcG, 0, 100, 'Mao Zedong proclaims the **PRC** on mainland China', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC' });
  E('rect', { x: -305, y: 140, width: 610, height: 64, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: HST.sky, 'stroke-width': 3 }, prcG);
  T(prcG, 0, 180, '**Chiang Kai-shek** & ~2 million retreat to **Taiwan**', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });

  /* 6. LIPS Mnemonic ('lips') */
  const lipsG = G(d.fg);
  E('rect', { x: -348, y: -230, width: 696, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, lipsG);
  T(lipsG, 0, -182, 'WHY THE CCP WON IN 1949:  L · I · P · S', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lipsRows = [
    ['L', 'Land reform', 'Won peasant loyalty across the countryside', HST.emerald],
    ['I', 'Inflation & corruption', 'Ruined GMD money and middle-class support', HST.sky],
    ['P', 'Peasant support & discipline', 'Guerrilla morale vs GMD looting', HST.rose],
    ['S', 'Sino-Japanese War', 'Wore down GMD armies; let CCP grow', HST.amber],
  ].map(([ltr, hd, ds, col], i) => {
    const r = G(lipsG); tr(r, 0, -112 + i * 82);
    E('rect', { x: -315, y: -32, width: 630, height: 66, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -305, y: -24, width: 52, height: 50, rx: 10, fill: col }, r);
    T(r, -279, 12, ltr, { size: 32, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -236, -4, hd, { size: 22, weight: 800, fill: col });
    T(r, -236, 22, ds, { size: 19, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });
  T(lipsG, 0, 206, 'GMD weakness + CCP strength working TOGETHER!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('sglink') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('gmd') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('ccp') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('civil46') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('prc') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('lips') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.04, mood: 'happy' } } });

  d.pop(japTl, at('japan') + 0.06, end('japan') + 0.2, 775, 385);
  d.pop(sgCard, at('sglink') + 0.06, end('sglink') + 0.2, 775, 375);
  d.pop(civCmp, at('civil46') + 0.06, end('civil46') + 0.2, 775, 380);
  d.pop(prcG, at('prc') + 0.06, end('prc') + 0.2, 775, 385);
  d.pop(lipsG, at('lips') + 0.06, end('lips') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    japTl.step(1 + P(t, mid('japan', 0.16), 0.3, linear) + P(t, mid('japan', 0.38), 0.3, linear) + P(t, mid('japan', 0.62), 0.3, linear));

    const wVis = win(t, at('gmd') - 0.04, end('ccp') + 0.2, 0.2);
    op(warG, wVis);
    if (wVis > 0) {
      tr(warG, 775, 390, 0.97);
      op(gmdCol, P(t, at('gmd') + 0.06, 0.3, pop));
      op(ccpCol, P(t, at('ccp') + 0.06, 0.3, pop));
      const grow = P(t, mid('ccp', 0.50), 0.9, easeOut);
      attr(memBar, 'width', lerp(18, 276, grow));
    }

    lipsRows.forEach((r, i) => op(r, P(t, mid('lips', 0.08 + i * 0.14), 0.25, pop)));
  };
});
