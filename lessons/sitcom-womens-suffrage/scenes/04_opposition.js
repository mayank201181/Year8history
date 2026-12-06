/* Scene 4: Opposition to votes for women.
   Showpiece: 1908 Women's National Anti-Suffrage League (Mary Ward), Custom SVG Edwardian Anti-Suffrage Postcard
   with Biased != Useless NOP Utility Overlay, Arguments vs Campaigners' Replies Board,
   PM H. H. Asquith (1908-16), and Conciliation Bills (1910-12, March 1912 lost by 14 votes). */
scene('opposition', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('scroll'); d.who('arjun'); d.who('ms_patel'); d.who('quill'); d.who('tick');

  /* 1. Women opposed too! ('notjustmen') */
  const antiCard = hstCard(d.fg, '**ANTI-SUFFRAGISTS INCLUDED WOMEN!**\n• **1908**: **Women’s National Anti-Suffrage League** founded\n• Co-led by popular novelist **Mary Ward** (Mrs Humphry Ward)\n• **1910**: merged with a men’s league into one national body', { w: 690, size: 26, tab: 'ORGANISED OPPOSITION', tabCol: '#9D174D', stroke: HST.rose, boldFill: '#FFE45C' });
  const wStamp = hstStamp(d.fg, 'WOMEN OPPOSED TOO!', '#F06A8A');

  /* 2 & 3. Showpiece: Custom SVG Edwardian Anti-Suffrage Postcard + Utility Overlay ('postcard' + 'utility') */
  const pcG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 20, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, pcG);
  // vintage postcard header + postage stamp top-right
  E('rect', { x: -332, y: -210, width: 520, height: 48, rx: 10, fill: '#78350F' }, pcG);
  T(pcG, -72, -178, 'EDWARDIAN ANTI-SUFFRAGE POSTCARD (c. 1908–14)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 222, y: -210, width: 106, height: 68, rx: 6, fill: '#FEE2E2', stroke: '#B91C1C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, pcG);
  T(pcG, 275, -182, '1d', { size: 24, weight: 800, anchor: 'middle', fill: '#991B1B' });
  T(pcG, 275, -156, 'POSTAGE', { size: 13, weight: 800, anchor: 'middle', fill: '#991B1B' });

  // Illustrated scene box on left of postcard
  E('rect', { x: -326, y: -146, width: 356, height: 292, rx: 12, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, pcG);
  // Cold fireplace + laundry pile + crying baby icon + aproned husband figure
  E('rect', { x: -306, y: -124, width: 112, height: 84, rx: 8, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 2.5 }, pcG);
  T(pcG, -250, -90, 'FIRE OUT', { size: 16, weight: 800, anchor: 'middle', fill: '#334155' });
  T(pcG, -250, -64, 'WASHING PILED', { size: 14, weight: 700, anchor: 'middle', fill: '#64748B', font: FB });
  // Stylized miserable husband in apron
  const hus = G(pcG); tr(hus, -110, -40);
  E('circle', { cx: 0, cy: -52, r: 26, fill: '#FDBA74', stroke: SC_INK, 'stroke-width': 3 }, hus);
  E('circle', { cx: -8, cy: -56, r: 3, fill: SC_INK }, hus);
  E('circle', { cx: 8, cy: -56, r: 3, fill: SC_INK }, hus);
  E('path', { d: 'M-10,-40 Q0,-48 10,-40', fill: 'none', stroke: SC_INK, 'stroke-width': 3, 'stroke-linecap': 'round' }, hus); // sad frown
  E('path', { d: 'M-36,42 Q-34,-20 0,-24 Q34,-20 36,42 Z', fill: '#334155', stroke: SC_INK, 'stroke-width': 3 }, hus);
  E('rect', { x: -24, y: -12, width: 48, height: 54, rx: 6, fill: '#FFFFFF', stroke: '#94A3B8', 'stroke-width': 2.5 }, hus); // white apron
  T(hus, 0, 22, 'APRON', { size: 12, weight: 800, anchor: 'middle', fill: '#475569' });
  // Crying baby badge
  E('rect', { x: -306, y: 24, width: 316, height: 48, rx: 10, fill: '#FECDD3', stroke: '#BE123C', 'stroke-width': 2.5 }, pcG);
  T(pcG, -148, 54, '“WAHH!” Crying babies · Chaos at home', { size: 17, weight: 800, anchor: 'middle', fill: '#881337', font: FB });
  // Table note
  E('rect', { x: -306, y: 84, width: 316, height: 46, rx: 8, fill: '#FFFFFF', stroke: '#78350F', 'stroke-width': 2.5 }, pcG);
  T(pcG, -148, 113, 'Note: “Gone to a Suffrage Meeting!”', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Right column of postcard: Message
  T(pcG, 188, -94, 'WHAT IS THE', { size: 22, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(pcG, 188, -64, 'ARTIST FEARING?', { size: 22, weight: 800, anchor: 'middle', fill: '#991B1B' });
  T(pcG, 188, -14, 'Uses humour & ridicule', { size: 19, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(pcG, 188, 16, 'to warn voting would', { size: 19, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(pcG, 188, 46, 'turn “separate spheres”', { size: 19, weight: 800, anchor: 'middle', fill: '#991B1B', font: FB });
  T(pcG, 188, 76, 'upside down!', { size: 19, weight: 800, anchor: 'middle', fill: '#991B1B', font: FB });
  T(pcG, 0, 194, 'Cheap mass-produced cards → shows these ideas sold well!', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Utility Overlay sliding onto bottom of postcard during 'utility'
  const utilBox = G(pcG);
  E('rect', { x: -334, y: -12, width: 668, height: 228, rx: 18, fill: 'rgba(20,14,38,0.96)', stroke: HST.emerald, 'stroke-width': 4.5 }, utilBox);
  T(utilBox, 0, 32, 'TOOLKIT CHECK: BIASED ≠ USELESS!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(utilBox, 0, 78, 'Always ask: **USEFUL FOR WHAT?**', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(utilBox, 0, 122, '✗ Unreliable about what suffragists were really like', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(utilBox, 0, 158, '✓ VERY USEFUL evidence of what opponents feared!', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(utilBox, 0, 194, '(Check Nature, Origin & Purpose — NOP!)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 4 & 5. Arguments vs Campaigners' Replies Board ('args1' + 'replies') */
  const argG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, argG);
  T(argG, -172, -194, 'ANTI-SUFFRAGE CLAIM', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(argG, 174, -194, 'CAMPAIGNERS’ REPLY', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const pairs = [
    ['Women belong at home', 'Laws affect homes, schools & wages'],
    ['Too emotional for politics', 'Women already ran councils & charities'],
    ['Don’t fight in wars / empire', 'Many male voters never fought either'],
    ['Violence proves unfit', 'Men used violence in earlier reforms'],
    ['Most women don’t want it', 'NUWSS alone had ~50,000 members!'],
  ];
  const leftRows = [], rightRows = [];
  pairs.forEach(([a, r], i) => {
    const yy = -132 + i * 78;
    const lg = G(argG); tr(lg, -172, yy);
    E('rect', { x: -162, y: -28, width: 324, height: 60, rx: 12, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 2.5 }, lg);
    T(lg, 0, 8, a, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    leftRows.push(lg);

    const rg = G(argG); tr(rg, 174, yy);
    E('rect', { x: -162, y: -28, width: 324, height: 60, rx: 12, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 2.5 }, rg);
    T(rg, 0, 8, r, { size: 17, weight: 700, anchor: 'middle', fill: '#ECFDF5', font: FB });
    rightRows.push(rg);
  });

  /* 6. PM H. H. Asquith ('asquith') */
  const asqCard = hstCard(d.fg, '**OPPOSITION IN PARLIAMENT**\n• Liberal PM **H. H. Asquith (1908–16)** firmly opposed votes for women\n• Party politics: some Liberals feared giving votes to **property-owning women** would help the **Conservatives**!', { w: 690, size: 26, tab: 'WESTMINSTER ROADBLOCK', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 7. Conciliation Bills 1910-12 ('concil') */
  const conTL = hstTimeline(d.fg, 'CONCILIATION BILLS (1910–1912)', [
    ['Aim', 'Votes for **~1 million** property-owning women'],
    ['1910–11', 'First two bills **stalled** by government'],
    ['Mar 1912', '3rd bill **lost by 14 votes** (after windows)'],
    ['Debate', 'Did militancy **harden opposition**? Debated!'],
  ], { w: 710, stroke: HST.sky });

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('postcard') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('utility') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('args1') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('replies') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('asquith') - 0.05, { conf: 'ms_patel', cast: { ms_patel: { x: 265, y: 455, s: 1.04, mood: 'neutral' } } })
    .shot(at('concil') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } });

  d.pop(antiCard, at('notjustmen') + 0.06, end('notjustmen') + 0.2, 775, 330);
  d.pop(asqCard, at('asquith') + 0.06, end('asquith') + 0.2, 785, 365);
  d.pop(conTL, at('concil') + 0.06, end('concil') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const ws = t >= mid('notjustmen', 0.48) && t <= end('notjustmen') + 0.2;
    op(wStamp, ws ? 1 : 0);
    if (ws) { tr(wStamp, 775, 575, 0.88); wStamp.set(P(t, mid('notjustmen', 0.48), 0.38, linear)); }
    // Postcard stays across postcard + utility
    const pcVis = win(t, at('postcard') - 0.05, end('utility') + 0.22, 0.22);
    op(pcG, pcVis);
    if (pcVis > 0) {
      tr(pcG, 775, 385, 0.97);
      const uP = P(t, at('utility') + 0.08, 0.38, pop);
      op(utilBox, clamp(uP * 2));
      tr(utilBox, 0, lerp(120, 0, clamp(uP)));
    }
    // Arguments vs Replies stays across args1 + replies
    const aVis = win(t, at('args1') - 0.05, end('replies') + 0.22, 0.22);
    op(argG, aVis);
    if (aVis > 0) {
      tr(argG, 775, 385, 0.97);
      leftRows.forEach((r, i) => op(r, P(t, mid('args1', 0.08 + i * 0.14), 0.24, pop)));
      rightRows.forEach((r, i) => op(r, P(t, mid('replies', 0.08 + i * 0.14), 0.24, pop)));
    }
    conTL.step(1 + 3.8 * P(t, at('concil') + 0.06, Math.max(0.5, (end('concil') - at('concil')) * 0.65), linear));
  };
});
