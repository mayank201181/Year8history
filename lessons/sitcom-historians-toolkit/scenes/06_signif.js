/* Scene 6: Significance, change, continuity & PEEL.
   Showpiece: Davison 1913 vs 1918 Act comparison, Counsell's 5 Rs card (Magna Carta 1215),
   Eleanor Roosevelt 1948 verbatim hstQuote, Change vocabulary tiles, Custom SVG Women's Vote
   Two-Step Graph + Napoleon continuity callout, Singapore 1965 continuity split, and PEEL blocks. */
scene('signif', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick');

  /* 1. Significance Debate ('debate' + 'crit') */
  const debComp = hstCompare(d.fg,
    { title: 'EMILY WILDING DAVISON', body: 'Epsom Derby, **June 1913**.\n\nCriterion: **Remembered / famous** — iconic story.', col: HST.rose },
    { title: '1918 VOTING ACT', body: 'Representation of the People Act (**1918**).\n\nCriterion: **Resulting in change** — vote for **~8.4m** women over 30!', col: HST.emerald },
    { w: 710 }
  );
  const critPill = chip(d.fg, 'Significance ≠ famous — it is a judgement WITH criteria!', { size: 23, fill: '#4C1D95', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 2. Christine Counsell's 5 Rs ('fivers') */
  const rG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, rG);
  T(rG, 0, -188, 'COUNSELL’S 5 Rs · MAGNA CARTA (1215)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rRows = [
    ['**R**emarkable', 'A king forced to accept written limits on his power', HST.sky],
    ['**R**emembered', 'Reissued 1216, 1217, 1225 · 800th anniversary in 2015', HST.gold],
    ['**R**esonant', 'People still connect it to later human rights debates', HST.violet],
    ['**R**esulting in change', 'Spread the long-term idea that rulers are under the law', HST.emerald],
    ['**R**evealing', 'Shows barons’ deep anger over John’s taxes & justice', HST.rose],
  ].map(([hd, bd, col], i) => {
    const r = G(rG); tr(r, 0, -126 + i * 76);
    E('rect', { x: -322, y: -32, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -4, hd, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: col });
    T(r, -304, 21, bd, { size: 18, weight: 600, fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 3. Eleanor Roosevelt verbatim quote + shifts over time ('res') */
  const roosQ = hstQuote(d.fg, {
    text: '…hoped the Universal Declaration of Human Rights would become **“the international Magna Carta of all men everywhere”**.',
    who: 'Eleanor Roosevelt',
    when: '1948',
    w: 700, size: 26,
  });
  const shiftPill = chip(d.fg, 'Significance shifts: bigger in 1600s (vs Stuart kings) than 1220s!', { size: 20, fill: '#1E1B4B', stroke: HST.sky, sw: 3, color: '#FFFFFF' });

  /* 4. Change Vocabulary ('change') */
  const chG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.teal, 'stroke-width': 4 }, chG);
  T(chG, 0, -180, 'DESCRIBING CHANGE PRECISELY', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chBoxes = [
    ['RATE', 'Fast or slow? Sudden jump or gradual steps?', HST.sky],
    ['EXTENT', 'How much changed — and for which groups?', HST.gold],
    ['NATURE', 'Better or worse (progress or regress), for whom?', HST.emerald],
    ['TURNING POINT', 'Moment direction shifts (e.g. Enabling Act, Mar 1933)', HST.rose],
  ].map(([hd, bd, col], i) => {
    const cx = (i % 2 === 0) ? -168 : 168, cy = (i < 2) ? -58 : 106;
    const g = G(chG); tr(g, cx, cy);
    E('rect', { x: -152, y: -64, width: 304, height: 128, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    const ls = hstWrap(bd, 19, 274, FB, 600);
    ls.forEach((l, k) => T(g, 0, 10 + k * 26, l, { size: 19, weight: 600, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return g;
  });

  /* 5. Showpiece: Women's Vote Two-Step Graph + Continuity ('steps') */
  const stepG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, stepG);
  T(stepG, 0, -190, 'WOMEN’S VOTE IN UK: CHANGE IN TWO STEPS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Step graph baseline
  E('line', { x1: -305, y1: 60, x2: 315, y2: 60, stroke: '#94A3B8', 'stroke-width': 2.5 }, stepG);
  // Step polyline: no vote (-305..60), jump at 1918 (x=95) up to y=-26, jump at 1928 (x=235) up to y=-110
  const stepPath = E('polyline', { points: '-305,32 95,32 95,-26 235,-26 235,-110 315,-110', fill: 'none', stroke: HST.emerald, 'stroke-width': 6, 'stroke-linejoin': 'round' }, stepG);
  T(stepG, -125, 16, 'No vote — campaigning grows', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(stepG, 165, -44, 'Over 30', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stepG, 275, -126, 'Equal (21)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [[-265, '1897', 'NUWSS', HST.sky], [-165, '1903', 'WSPU', HST.sky], [-15, '1913', 'Davison', HST.rose], [95, '1918', 'Act', HST.gold], [235, '1928', 'Equal Act', HST.emerald]].forEach(([xx, yr, lbl, col]) => {
    E('circle', { cx: xx, cy: 60, r: 7, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, stepG);
    T(stepG, xx, 86, yr, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(stepG, xx, 106, lbl, { size: 16, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  // Continuity callout at bottom
  const contBox = G(stepG);
  E('rect', { x: -318, y: 126, width: 636, height: 84, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, contBox);
  T(contBox, 0, 158, 'ALWAYS CHECK CONTINUITY (what stayed the same):', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(contBox, 0, 190, 'France 1792: monarchy ended → 1804: Napoleon Emperor (one-man rule!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 6. Singapore 1965 Turning Point & Continuity ('sgcont') */
  const sgComp = hstCompare(d.fg,
    { title: 'CHANGE (9 AUG 1965)', body: 'A major **turning point**:\nSeparation from Malaysia → **independent nation**!', col: HST.gold },
    { title: 'CONTINUITY', body: 'What stayed the same:\n**Parliamentary system** & **English common law**.', col: HST.teal },
    { w: 710 }
  );

  /* 7. PEEL Building Blocks ('peel') */
  const peelG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, peelG);
  T(peelG, 0, -188, 'WRITING IT UP: PEEL + JUDGEMENT', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['P', 'POINT', 'Answer the question directly', HST.sky],
    ['E', 'EVIDENCE', 'Precise dates, names & facts', HST.violet],
    ['E', 'EXPLAIN', 'HOW evidence proves the point (big marks!)', HST.gold],
    ['L', 'LINK', 'Back to the question or next point', HST.emerald],
  ].map(([ltr, hd, bd, col], i) => {
    const r = G(peelG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -315, y: -28, width: 630, height: 60, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -315, y: -28, width: 58, height: 60, rx: 12, fill: col }, r);
    T(r, -286, 12, ltr, { size: 32, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -242, 10, hd, { size: 22, weight: 800, fill: col });
    T(r, -110, 10, bd, { size: 18, weight: 600, fill: '#FFFFFF', font: FB });
    return r;
  });
  const judgBox = G(peelG);
  E('rect', { x: -315, y: 144, width: 630, height: 66, rx: 14, fill: '#4C1D95', stroke: '#FFE45C', 'stroke-width': 3.5 }, judgBox);
  T(judgBox, 0, 186, 'Substantiated judgement: **“Overall… because…”**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('crit') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fivers') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('res') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('change') - 0.05, { set: 'room', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('steps') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sgcont') - 0.05, { conf: 'ms_patel', cast: { ms_patel: { x: 265, y: 455, s: 1.04, mood: 'happy' } } })
    .shot(at('peel') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(rG, at('fivers') + 0.06, end('fivers') + 0.2, 775, 385);
  d.pop(roosQ, at('res') + 0.06, end('res') + 0.2, 775, 330);
  d.pop(shiftPill, mid('res', 0.56), end('res') + 0.2, 775, 550);
  d.pop(chG, at('change') + 0.06, end('change') + 0.2, 775, 385);
  d.pop(stepG, at('steps') + 0.06, end('steps') + 0.2, 775, 385);
  d.pop(sgComp, at('sgcont') + 0.06, end('sgcont') + 0.2, 785, 365);
  d.pop(peelG, at('peel') + 0.06, end('peel') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const dVis = win(t, at('debate') - 0.05, end('crit') + 0.22, 0.22);
    op(debComp, dVis);
    if (dVis > 0) tr(debComp, 775, 325);
    const cVis = win(t, at('crit') + 0.05, end('crit') + 0.22, 0.22);
    op(critPill, cVis);
    if (cVis > 0) tr(critPill, 775, 555);
    rRows.forEach((r, i) => op(r, P(t, mid('fivers', 0.06 + i * 0.12), 0.24, pop)));
    chBoxes.forEach((g, i) => op(g, P(t, mid('change', 0.08 + i * 0.14), 0.26, pop)));
    op(stepPath, P(t, at('steps') + 0.12, 0.4, linear));
    op(contBox, P(t, mid('steps', 0.46), 0.30, pop));
    pRows.forEach((r, i) => op(r, P(t, mid('peel', 0.06 + i * 0.12), 0.24, pop)));
    op(judgBox, P(t, mid('peel', 0.56), 0.28, pop));
  };
});
