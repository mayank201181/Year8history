/* Scene 5: Napoleon and the end of Revolution.
   Showpiece: Animated Directory -> 1799 Coup -> 1804 Emperor Timeline, 99%+ Plebiscite Audit Box,
   Kept vs Betrayed Comparison (hstCompare), verbatim Napoleonic Code Article 213 hstQuote,
   and Split-the-Ideals model essay judgement card. */
scene('napoleon', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('scroll'); d.who('quill');

  /* 1. Rise of Napoleon Timeline ('coup' + 'emperor') */
  const riseTL = hstTimeline(d.fg, 'FROM DIRECTORY TO EMPEROR (1795–1804)', [
    ['1795', '**The Directory** (5 Directors, unstable)'],
    ['Nov 99', '**Coup d’état** (9 Nov) → **First Consul**'],
    ['1802', 'Named **Consul for life** (Italian hero)'],
    ['Dec 04', 'Crowned **Emperor** (Notre-Dame, 2 Dec)'],
  ], { w: 710, stroke: HST.gold });
  const coupChip = chip(d.fg, 'Coup d’état = sudden, illegal seizure of power (usually army-backed)', { size: 20, fill: '#451A03', stroke: HST.amber, sw: 3, color: '#FFE45C' });

  /* 2. Plebiscite Audit ('pleb') */
  const plebG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.sky, 'stroke-width': 4 }, plebG);
  T(plebG, 0, -180, 'PLEBISCITES (1802 & 1804): OVER 99% “YES”!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plebG, 0, -146, 'Plebiscite = a national yes / no vote on a single question', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Left: Real support
  E('rect', { x: -322, y: -114, width: 304, height: 244, rx: 14, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3 }, plebG);
  T(plebG, -170, -76, 'REAL SUPPORT', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(plebG, -170, -34, 'After 10 years of chaos,', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plebG, -170, -4, 'people wanted **ORDER**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(plebG, -170, 32, 'and security to keep land', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(plebG, -170, 62, '& the end of feudal dues.', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Right: Controlled vote
  E('rect', { x: 18, y: -114, width: 304, height: 244, rx: 14, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3 }, plebG);
  T(plebG, 170, -76, 'CONTROLLED VOTE', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(plebG, 170, -34, 'Voters signed names in', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plebG, 170, -4, '**PUBLIC REGISTERS** —', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(plebG, 170, 32, 'saying “no” was risky!', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(plebG, 170, 68, 'Brother **Lucien** inflated', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(plebG, 170, 96, 'the 1800 plebiscite count!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Bottom strip
  E('rect', { x: -322, y: 152, width: 644, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2 }, plebG);
  T(plebG, 0, 184, 'Evidence of **real support** AND a government **controlling the outcome**!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Kept vs Betrayed Balance ('kept' + 'betray') */
  const balG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -190, 'DID NAPOLEON BETRAY THE REVOLUTION?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kCol = G(balG);
  E('rect', { x: -334, y: -158, width: 322, height: 368, rx: 16, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3.5 }, kCol);
  T(kCol, -173, -120, 'KEPT FROM REVOLUTION', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  [
    '• Equality before the law (men)',
    '• No return of feudal dues',
    '• Careers “open to talent”',
    '• Religious toleration (1801)',
    '• Peasants kept Church land',
    '• **Napoleonic Code (1804)**\n  exported across Europe',
  ].forEach((ln, k) => {
    T(kCol, -314, -76 + k * 44, ln, { size: 18, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 23 });
  });

  const bCol = G(balG);
  E('rect', { x: 12, y: -158, width: 322, height: 368, rx: 16, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3.5 }, bCol);
  T(bCol, 173, -120, 'REVERSED / BETRAYED', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [
    '• Censorship: most Paris\n  newspapers closed (1800)',
    '• Powerful police ministry',
    '• Weak assemblies & plebiscites',
    '• Hereditary Emperor & nobility',
    '• **Slavery restored (1802)**',
  ].forEach((ln, k) => {
    const yy = k === 0 ? -76 : -48 + k * 48;
    T(bCol, 32, yy, ln, { size: 18, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 23 });
  });

  /* 4. Verbatim Napoleonic Code Article 213 ('code') */
  const codeQuote = hstQuote(d.fg, {
    text: 'The husband owes protection to his wife; the wife owes **obedience** to her husband.',
    who: 'Napoleonic Code · Article 213',
    when: 'March 1804',
    w: 700, size: 28,
  });
  const codeNote = chip(d.fg, 'Wives needed a husband’s permission for property or contracts; divorce harder', { size: 19, fill: '#3B1124', stroke: HST.rose, sw: 3, color: '#FECDD3' });

  /* 5. Waterloo & Split the Ideals Judgement ('judge') */
  const judgeCard = hstCard(d.fg, '**WATERLOO (1815) & MODEL ESSAY JUDGEMENT**\nDefeated at **Waterloo** → Bourbon monarchy returns (**Louis XVIII**).\n\n**Top tip on “How far do you agree?”:**\nDon’t say “a bit of both” — **SPLIT THE IDEALS!**\n• **KEPT:** Legal equality for men (Napoleonic Code)\n• **BETRAYED:** Political liberty & representation!', { w: 700, size: 24, tab: '6-MARK ESSAY SKILL', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('emperor') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('pleb') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('kept') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('betray') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('code') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('judge') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(plebG, at('pleb') + 0.06, end('pleb') + 0.2, 785, 385);
  d.pop(codeQuote, at('code') + 0.06, end('code') + 0.2, 775, 330);
  d.pop(codeNote, mid('code', 0.45), end('code') + 0.2, 775, 535);
  d.pop(judgeCard, at('judge') + 0.06, end('judge') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Rise timeline stays across coup + emperor
    const rVis = win(t, at('coup') - 0.05, end('emperor') + 0.22, 0.22);
    op(riseTL, rVis);
    if (rVis > 0) {
      tr(riseTL, 775, 355);
      const st = t < at('emperor') ? 1 + 1.5 * P(t, at('coup') + 0.06, Math.max(0.5, end('coup') - at('coup')), linear)
                                   : 2.5 + 2.0 * P(t, at('emperor'), Math.max(0.5, (end('emperor') - at('emperor')) * 0.7), linear);
      riseTL.step(st);
    }
    const ccVis = win(t, mid('coup', 0.45), end('coup') + 0.18, 0.18);
    op(coupChip, ccVis);
    if (ccVis > 0) tr(coupChip, 775, 610);

    // Kept vs Betrayed stays across kept + betray
    const bVis = win(t, at('kept') - 0.05, end('betray') + 0.22, 0.22);
    op(balG, bVis);
    if (bVis > 0) {
      tr(balG, 775, 385, 0.97);
      op(kCol, P(t, at('kept') + 0.06, 0.32, pop));
      op(bCol, P(t, at('betray') + 0.06, 0.32, pop));
    }
  };
});
