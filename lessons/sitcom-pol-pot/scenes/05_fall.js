/* Scene 5: Genocide and the fall, 1975–79.
   Showpiece: To-Scale Population & Estimated Death Toll Bar (8M vs 1.5–2M) +
   S-21 & Choeung Ek sober evidence cards + Legal Genocide box +
   Custom SVG 1970–1998 Cambodia Timeline (highlighting 1970–79, Cold War UN seat & ASEAN/Singapore). */
scene('fall', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Showpiece: To-Scale Population & Estimated Death Toll Bar ('toll') */
  const tollG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(22,18,34,0.97)', stroke: '#CBD5E1', 'stroke-width': 4 }, tollG);
  T(tollG, 0, -178, 'CAMBODIA 1975–79: ESTIMATED HUMAN COST', { size: 25, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(tollG, 0, -144, 'Drawn to scale · Population in 1975: about 8 million', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Scale bar: x=-280..+280 (560px = 8 million -> 70px per million; 1.5M = 105px, 2M = 140px)
  E('rect', { x: -280, y: -96, width: 560, height: 76, rx: 8, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, tollG);
  const barLow = E('rect', { x: -280, y: -96, width: 105, height: 76, rx: 4, fill: '#DC2626' }, tollG);
  const barRng = E('rect', { x: -175, y: -96, width: 35, height: 76, fill: '#F87171', opacity: 0.8 }, tollG);
  // Ticks 0, 2M, 4M, 6M, 8M
  [0, 2, 4, 6, 8].forEach(m => {
    const xx = -280 + m * 70;
    E('line', { x1: xx, y1: -20, x2: xx, y2: -6, stroke: '#CBD5E1', 'stroke-width': 2.5 }, tollG);
    T(tollG, xx, 18, m === 0 ? '0' : m + 'M', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  });
  // Legend & key takeaway
  E('rect', { x: -280, y: 42, width: 18, height: 18, rx: 3, fill: '#DC2626' }, tollG);
  T(tollG, -252, 57, 'Lower estimate (1.5 million)', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  E('rect', { x: 24, y: 42, width: 18, height: 18, rx: 3, fill: '#F87171' }, tollG);
  T(tollG, 52, 57, 'Range up to 2 million', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });

  E('rect', { x: -322, y: 86, width: 644, height: 112, rx: 14, fill: 'rgba(253,230,138,0.12)', stroke: '#FDE68A', 'stroke-width': 2.5 }, tollG);
  T(tollG, 0, 126, 'Roughly **one in five** to **one in four** people died.', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(tollG, 0, 166, 'Exact numbers are unknown — always write **“historians estimate”**.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FDE68A', font: FB });

  /* 2. Causes of Death Correction ('causesd') */
  const cDeath = hstCard(d.fg, '**HOW DID PEOPLE DIE? (KEY CORRECTION)**\n• **Executions** were widespread across Cambodia\n• Yet most estimates suggest **even more** died of:\n  **Starvation** · **Overwork** · **Untreated disease** (e.g. malaria)\nAll caused directly by Khmer Rouge policies.', { w: 675, size: 27, tab: 'EXAM ACCURACY', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3. S-21 (Tuol Sleng) Evidence Card ('s21') */
  const s21Card = hstCard(d.fg, '**TUOL SLENG — SECRET PRISON S-21**\n• Former high school in Phnom Penh\n• Run by **Kaing Guek Eav**, known as **Duch**\n• Est. **12,000 to 20,000** prisoners held — many were Khmer Rouge members forced to sign false confessions\n• Only a **handful** are known to have survived', { w: 685, size: 26, tab: 'EVIDENCE FILE: S-21', tabCol: '#475569', stroke: '#94A3B8', boldFill: '#FFE45C' });

  /* 4. Choeung Ek & Killing Fields ('fields') */
  const fldCard = hstCard(d.fg, '**CHOEUNG EK & THE “KILLING FIELDS”**\n• Most S-21 prisoners were taken **~15 km** from Phnom Penh to **Choeung Ek**\n• One of hundreds of killing sites across Cambodia\n• Around **20,000 mass graves** identified nationwide', { w: 675, size: 27, tab: 'HISTORICAL EVIDENCE', tabCol: '#475569', stroke: '#94A3B8', boldFill: '#FFE45C' });

  /* 5. Legal Definition of Genocide ('genocide') */
  const genCard = hstCard(d.fg, '**GENOCIDE (LEGAL DEFINITION)**\nActs committed with **intent to destroy**, in whole or in part, a **national, ethnic, racial, or religious group**.\n\nA UN-backed court later legally proved genocide against **Vietnamese** and **Cham** people.', { w: 680, size: 27, tab: 'KEY CONCEPT', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 6. Trigger & Invasion ('invade') */
  const invTL = hstTimeline(d.fg, 'TRIGGER: VIETNAMESE INVASION (1977–79)', [
    ['1977', 'Khmer Rouge raid Vietnamese border villages'],
    ['1978', '**25 Dec:** Vietnam invades (**~150,000 troops**)'],
    ['1979', '**7 Jan:** Vietnam captures **Phnom Penh**'],
  ], { w: 715, stroke: HST.sky });

  /* 7. Underlying Internal Weakness ('weak') */
  const weakCard = hstCard(d.fg, '**WHY IT COLLAPSED IN TWO WEEKS**\n• **1978 Eastern Zone purges** killed experienced officers and drove commanders like **Heng Samrin** to defect to Vietnam\n• **Hunger & terror** meant few Cambodians would fight for Angkar\nBrutality both **provoked** the invasion and left them too weak to resist.', { w: 680, size: 26, tab: 'INTERNAL COLLAPSE', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 8. Showpiece: Custom SVG 1970–1998 Cambodia Timeline ('after') */
  const cTL = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(22,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, cTL);
  T(cTL, 0, -190, 'CAMBODIA TIMELINE: 1970 TO 1998', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axis line (1970 to 1998)
  const x0 = -286, x1 = 276, ay = -22;
  const xY = yr => x0 + ((yr - 1970) / 28) * (x1 - x0);
  E('line', { x1: x0 - 16, y1: ay, x2: x1 + 16, y2: ay, stroke: '#F8FAFC', 'stroke-width': 4 }, cTL);
  // Highlight 1975-79 Khmer Rouge rule band
  E('rect', { x: xY(1975), y: ay - 11, width: xY(1979) - xY(1975), height: 22, rx: 4, fill: '#EF4444', opacity: 0.78 }, cTL);
  T(cTL, (xY(1975) + xY(1979)) / 2, ay + 36, 'KR Rule', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const pins = [
    [1970, '1970', 'Lon Nol coup', -84, HST.amber, 'start', -26],
    [1975, '1975', 'KR capture capital', -132, HST.crimson, 'middle', 0],
    [1979, 'Jan 1979', 'Vietnam takes capital', 64, HST.sky, 'middle', 0],
    [1991, '1991', 'Paris Peace', -84, HST.emerald, 'middle', 0],
    [1998, 'Apr 1998', 'Pol Pot dies untried', 64, HST.violet, 'end', 30],
  ];
  const pinEls = pins.map(([yr, dt, lb, dy, col, anch, dx]) => {
    const xx = xY(yr), g = G(cTL);
    E('line', { x1: xx, y1: ay, x2: xx, y2: ay + (dy < 0 ? dy + 28 : dy - 22), stroke: col, 'stroke-width': 2.5 }, g);
    E('circle', { cx: xx, cy: ay, r: 8, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, xx + dx, ay + dy, dt, { size: 19, weight: 800, anchor: anch, fill: col });
    T(g, xx + dx, ay + dy + 22, lb, { size: 16.5, weight: 700, anchor: anch, fill: '#FFFFFF', font: FB });
    return g;
  });

  // Cold War UN seat & ASEAN/Singapore box at bottom
  E('rect', { x: -334, y: 108, width: 668, height: 104, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: HST.sky, 'stroke-width': 2.5 }, cTL);
  T(cTL, 0, 142, 'COLD WAR POLITICS (1979–1990s)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cTL, 0, 172, '**China**, **USA**, and **ASEAN** (incl. **Singapore**) opposed Vietnam’s occupation —', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cTL, 0, 197, 'so the Khmer Rouge kept Cambodia’s **UN seat** for years from the Thai border.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('causesd') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('s21') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('fields') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('genocide') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.05, mood: 'neutral' } } })
    .shot(at('invade') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('weak') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('after') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } });

  d.pop(tollG, at('toll') + 0.06, end('toll') + 0.2, 775, 385);
  d.pop(cDeath, at('causesd') + 0.06, end('causesd') + 0.2, 775, 365);
  d.pop(s21Card, at('s21') + 0.06, end('s21') + 0.2, 775, 365);
  d.pop(fldCard, at('fields') + 0.06, end('fields') + 0.2, 775, 365);
  d.pop(genCard, at('genocide') + 0.06, end('genocide') + 0.2, 785, 365);
  d.pop(invTL, at('invade') + 0.06, end('invade') + 0.2, 775, 385);
  d.pop(weakCard, at('weak') + 0.06, end('weak') + 0.2, 775, 365);
  d.pop(cTL, at('after') + 0.06, end('after') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    attr(barLow, 'width', 105 * P(t, mid('toll', 0.14), 0.45, easeOut));
    attr(barRng, 'width', 35 * P(t, mid('toll', 0.36), 0.35, easeOut));
    invTL.step(P(t, at('invade') + 0.1, end('invade') - at('invade') - 0.4, linear) * 3.5);
    pinEls.forEach((g, i) => op(g, P(t, mid('after', 0.04 + i * 0.12), 0.24, pop)));
  };
});
