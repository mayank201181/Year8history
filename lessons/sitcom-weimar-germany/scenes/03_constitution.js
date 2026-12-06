/* Scene 3: The Weimar Constitution (constitution).
   Showpiece 1: Custom SVG Weimar Constitution Architecture Diagram (The People 20+ ->
   President 7 yrs + glowing red Article 48 switch, Chancellor, Reichstag 4 yrs PR, Reichsrat).
   Showpiece 2: Custom SVG PR Vote-Split Bar (30/25/15/12/10/8% vs 50% majority line -> ~20 coalitions).
   Showpiece 3: Verbatim Article 48 quote + Custom SVG Emil Gumbel (1919-22) Biased Justice Bar Chart
   + 1949 Basic Law lesson card. */
scene('constitution', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('tick'); d.who('scroll');

  /* 1. Democratic Strengths ('strengths') */
  const strCard = hstCard(d.fg, '**AUGUST 1919: DEEPLY DEMOCRATIC!**\n• All men **and women** aged **20+** could vote\n• **Bill of rights**: free speech, free press, religion & assembly\n• Elected **Reichstag** (PR) & elected **President**', { w: 690, size: 26, tab: 'STRENGTHS', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 2. Showpiece 1: Custom SVG Weimar Constitution Structure Diagram ('struct') */
  const archG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, archG);
  T(archG, 0, -200, 'STRUCTURE OF THE WEIMAR CONSTITUTION', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom: THE PEOPLE
  const bPeople = G(archG);
  E('rect', { x: -315, y: 146, width: 630, height: 74, rx: 14, fill: '#7F1D1D', stroke: HST.rose, 'stroke-width': 3 }, bPeople);
  T(bPeople, 0, 178, 'THE PEOPLE (All men & women aged 20+)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bPeople, 0, 204, 'Bill of rights: free speech, free press, religion & assembly', { size: 17, weight: 600, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Middle: REICHSTAG & REICHSRAT
  const bParl = G(archG);
  E('rect', { x: -135, y: -4, width: 290, height: 102, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3 }, bParl);
  T(bParl, 10, 28, 'REICHSTAG (Parliament)', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(bParl, 10, 56, 'Makes laws & votes budget', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bParl, 10, 82, 'Seats by PR → many parties', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 175, y: 4, width: 148, height: 86, rx: 14, fill: '#0C4A6E', stroke: HST.sky, 'stroke-width': 3 }, bParl);
  T(bParl, 249, 34, 'REICHSRAT', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bParl, 249, 58, 'States’ reps', { size: 16, weight: 600, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bParl, 249, 78, 'can delay laws', { size: 15, weight: 600, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Top-left: PRESIDENT (with red Article 48 switch) & Top-right: CHANCELLOR
  const bTop = G(archG);
  E('rect', { x: -315, y: -176, width: 280, height: 112, rx: 14, fill: '#451A03', stroke: HST.gold, 'stroke-width': 3.5 }, bTop);
  T(bTop, -175, -144, 'PRESIDENT (every 7 yrs)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bTop, -175, -116, 'Heads army · Can dissolve Reichstag', { size: 15, weight: 600, anchor: 'middle', fill: '#FEF3C7', font: FB });
  E('rect', { x: -295, y: -102, width: 240, height: 28, rx: 8, fill: '#DC2626' }, bTop);
  T(bTop, -175, -82, 'ARTICLE 48: RULE BY DECREE!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 45, y: -176, width: 270, height: 112, rx: 14, fill: '#1E1B4B', stroke: HST.violet, 'stroke-width': 3.5 }, bTop);
  T(bTop, 180, -144, 'CHANCELLOR', { size: 22, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(bTop, 180, -114, 'Runs daily government', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bTop, 180, -88, 'Needs Reichstag support', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Arrows connecting boxes
  const aP2Pres = arrow(archG, -248, 144, -248, -60, { color: HST.gold, width: 4, head: 14 });
  T(archG, -238, 42, 'elect 7 yrs', { size: 16, weight: 700, fill: '#FDE68A', font: FB });
  const aP2Parl = arrow(archG, 10, 144, 10, 102, { color: HST.emerald, width: 4, head: 14 });
  T(archG, 24, 130, 'elect 4 yrs (PR)', { size: 16, weight: 700, fill: '#86EFAC', font: FB });
  const aPres2Ch = arrow(archG, -34, -124, 42, -124, { color: '#FFFFFF', width: 4, head: 14 });
  T(archG, 4, -138, 'appoints', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const aParl2Ch = arrow(archG, 118, -6, 152, -62, { color: HST.emerald, width: 4, head: 14 });
  T(archG, 166, -24, 'must back', { size: 15, weight: 700, fill: '#86EFAC', font: FB });

  /* 3. Showpiece 2: Custom SVG PR Vote-Split & Coalition Wobble ('pr' + 'coal') */
  const prG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, prG);
  T(prG, 0, -188, 'PROPORTIONAL REPRESENTATION (PR) TRAP', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prG, 0, -154, 'Seats match exact vote share → NO party wins over 50%!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Horizontal stacked percentage bar (total width 600 px from x=-300 to +300)
  const splits = [
    ['A', 30, '#38BDF8'], ['B', 25, '#A78BFA'], ['C', 15, '#F59E0B'],
    ['D', 12, '#F43F5E'], ['E', 10, '#22C55E'], ['Oth', 8, '#94A3B8'],
  ];
  let curX = -300;
  const barSegs = splits.map(([lbl, pct, col]) => {
    const bw = pct * 6, g = G(prG);
    E('rect', { x: curX, y: -112, width: bw - 3, height: 84, rx: 8, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, curX + (bw - 3) / 2, -74, lbl, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, curX + (bw - 3) / 2, -46, pct + '%', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
    curX += bw;
    return g;
  });
  // Dashed 50% majority line at x = 0
  E('line', { x1: 0, y1: -128, x2: 0, y2: -10, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, prG);
  T(prG, 0, 18, '50% NEEDED FOR A MAJORITY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coalition consequence panel revealed on 'coal'
  const coalBox = G(prG);
  E('rect', { x: -308, y: 44, width: 616, height: 158, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: HST.crimson, 'stroke-width': 3 }, coalBox);
  T(coalBox, 0, 82, 'RESULT: UNSTABLE COALITIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(coalBox, 0, 122, 'Several parties must team up — if one walks out, it collapses!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(coalBox, 0, 166, 'About **20 different governments** in 14 years (1919–33)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });

  /* 4. Verbatim Article 48 quote ('art48') */
  const art48Q = hstQuote(d.fg, {
    text: 'If public safety and order in the German Reich are seriously disturbed or endangered, the **Reich President may take the measures necessary** for their restoration…',
    who: 'Article 48, Weimar Constitution',
    when: '1919 (translated)',
    w: 710, size: 24,
  });
  const artBadge = chip(d.fg, 'EMERGENCY SWITCH: Rule by decree without the Reichstag!', { size: 22, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });

  /* 5. Hostile Old Elites ('elites') + Emil Gumbel Justice Chart ('gumbel') */
  const elitesCard = hstCard(d.fg, '**HOSTILE ELITES FROM THE KAISER’S ERA**\n• **Judges** · **Army officers** · **Senior civil servants**\nKept their powerful jobs — and many openly disliked democracy!', { w: 680, size: 27, tab: 'FLAW 3', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  const gumG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.rose, 'stroke-width': 4 }, gumG);
  T(gumG, 0, -176, 'BIASED JUDGES: EMIL GUMBEL (1919–22)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gumG, 0, -142, 'Political murders counted by statistician Emil Gumbel:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bar 1: Right-wing 354 murders
  T(gumG, -305, -80, 'RIGHT-WING GROUPS', { size: 21, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -305, y: -64, width: 520, height: 52, rx: 10, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gumG);
  T(gumG, 232, -29, '354', { size: 28, weight: 800, fill: '#FFE45C' });
  T(gumG, -305, 16, 'Outcome: **most went unpunished!** (Hitler served ~9 months for 1923)', { size: 19, weight: 700, fill: '#FECDD3', boldFill: '#FFE45C', font: FB });
  // Bar 2: Left-wing 22 murders
  T(gumG, -305, 76, 'LEFT-WING GROUPS', { size: 21, weight: 800, fill: '#7DD3FC' });
  E('rect', { x: -305, y: 92, width: 38, height: 52, rx: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gumG);
  T(gumG, -250, 127, '22', { size: 28, weight: 800, fill: '#7DD3FC' });
  T(gumG, -305, 174, 'Outcome: **10 people sentenced to death!**', { size: 21, weight: 700, fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* 6. Verdict & 1949 Basic Law ('verdict') */
  const verdCard = hstCard(d.fg, '**NOT DOOMED — UNTIL CRISIS STRUCK!**\nWest Germany’s **1949 Basic Law** learned directly from Weimar:\n• **5% minimum vote** rule to prevent tiny splinter parties\n• **No Article 48** presidential rule by decree!', { w: 690, size: 26, tab: 'LESSONS LEARNED', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('struct') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pr') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('coal') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('art48') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('elites') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('gumbel') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(strCard, at('strengths') + 0.06, end('strengths') + 0.2, 775, 365);
  d.pop(archG, at('struct') + 0.06, end('struct') + 0.2, 775, 385);
  d.pop(art48Q, at('art48') + 0.06, end('art48') + 0.2, 785, 330);
  d.pop(artBadge, mid('art48', 0.65), end('art48') + 0.2, 785, 540);
  d.pop(elitesCard, at('elites') + 0.06, end('elites') + 0.2, 775, 365);
  d.pop(gumG, at('gumbel') + 0.06, end('gumbel') + 0.2, 775, 380);
  d.pop(verdCard, at('verdict') + 0.06, end('verdict') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Architecture diagram step-in
    op(bPeople, P(t, at('struct') + 0.05, 0.25, pop));
    op(bParl, P(t, mid('struct', 0.22), 0.28, pop));
    op(bTop, P(t, mid('struct', 0.48), 0.28, pop));
    aP2Pres.set(P(t, mid('struct', 0.36), 0.4, easeOut));
    aP2Parl.set(P(t, mid('struct', 0.20), 0.35, easeOut));
    aPres2Ch.set(P(t, mid('struct', 0.56), 0.35, easeOut));
    aParl2Ch.set(P(t, mid('struct', 0.68), 0.35, easeOut));

    // PR bar stays up across pr + coal
    const pVis = win(t, at('pr') - 0.05, end('coal') + 0.22, 0.22);
    op(prG, pVis);
    if (pVis > 0) {
      tr(prG, 775, 385, 0.96);
      barSegs.forEach((g, i) => op(g, P(t, mid('pr', 0.14 + i * 0.10), 0.22, pop)));
      op(coalBox, P(t, at('coal') + 0.08, 0.32, pop));
    }
  };
});
