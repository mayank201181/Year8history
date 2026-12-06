/* Scene 5: Keeping control & human cost.
   Showpiece 1: Custom SVG 3-Dictatorship Comparative Matrix (Hitler / Mao / Pol Pot x 5 methods).
   Showpiece 2: Custom SVG 3-Circle Similarities vs Differences Venn Diagram.
   Plus 4-mark Hitler vs Pol Pot comparison + lifespans, and a calm, dignified dark museum memorial
   panel covering the human cost soberly as crimes, closing with modern democratic safeguards. */
scene('control', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Fear + Belief + Mnemonic ('fearbel') */
  const fbCard = hstCard(d.fg, '**KEEPING POWER = FEAR + BELIEF**\n• Terror alone is expensive & makes enemies; belief alone is fragile.\n• First step: **remove rivals quickly!**\n\n**Hook:** **T**ough **R**ulers **I**mpose **P**ower on **Y**outh\n(Terror · Removing rivals · Ideology · Propaganda · Youth)', { w: 695, size: 24, tab: '5 CONTROL TOOLS', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece 1: Custom SVG 3-Dictatorship Comparative Matrix ('m_terror' + 'm_prop' + 'm_rivals') */
  const matG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(20,15,32,0.97)', stroke: HST.gold, 'stroke-width': 4 }, matG);
  const colX = [-135, 61, 257];
  // Column headers
  [['HITLER (GERMANY)', HST.sky, '#0C2D48'], ['MAO (CHINA)', HST.amber, '#451A03'], ['POL POT (CAMBODIA)', HST.rose, '#4C0519']].forEach(([hd, col, fill], i) => {
    E('rect', { x: colX[i] - 95, y: -216, width: 190, height: 40, rx: 10, fill, stroke: col, 'stroke-width': 3 }, matG);
    T(matG, colX[i], -190, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
  });
  E('rect', { x: -344, y: -216, width: 108, height: 40, rx: 10, fill: '#272038', stroke: '#94A3B8', 'stroke-width': 2 }, matG);
  T(matG, -290, -190, 'METHOD', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const matrixData = [
    ['Terror', HST.crimson, ['SS (Himmler), Gestapo', 'Camps (Dachau 1933)'], ['Landlord campaigns', 'Camps · Red Guards 66'], ['Angkar purges · S-21', '(Tuol Sleng) · fields']],
    ['Propaganda', HST.gold, ['Goebbels radio/rallies', 'Huge Führer cult'], ['Little Red Book · songs', 'Cult of Chairman Mao'], ['Radio & meetings', 'Hidden behind Angkar']],
    ['Youth', HST.sky, ['Hitler Youth', 'Nazi school curriculum'], ['Red Guards · schools', 'closed 1966 → farms'], ['Children separated', 'Trained as guards']],
    ['Rivals', HST.violet, ['Parties banned Jul 33', 'Long Knives 30 Jun 34'], ['Anti-Rightist (1957)', 'Liu Shaoqi purged'], ['Repeated Party purges', 'Weakened the regime']],
    ['Ideology', HST.emerald, ['Race & nation', 'Private business kept'], ['Class · collectivised', 'Communes (1958)'], ['‘Year Zero’: money,', 'schools, faith abolished']],
  ];
  const matRows = matrixData.map(([label, col, c0, c1, c2], rIdx) => {
    const g = G(matG);
    const y0 = -168 + rIdx * 78;
    const bg = E('rect', { x: -348, y: y0 - 2, width: 698, height: 74, rx: 10, fill: 'rgba(255,228,92,0.14)', stroke: '#FFE45C', 'stroke-width': 2.5, opacity: 0 }, g);
    E('rect', { x: -344, y: y0 + 2, width: 108, height: 66, rx: 9, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -290, y0 + 41, label, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    [c0, c1, c2].forEach((lines, ci) => {
      E('rect', { x: colX[ci] - 95, y: y0 + 2, width: 190, height: 66, rx: 9, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 1.8 }, g);
      T(g, colX[ci], y0 + 29, lines[0], { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
      T(g, colX[ci], y0 + 52, lines[1], { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    });
    g.hi = v => op(bg, v);
    return g;
  });

  /* 3. Showpiece 2: Custom SVG Similarities vs Differences 3-Circle Venn Diagram ('venn') */
  const vennG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(20,15,32,0.97)', stroke: HST.gold, 'stroke-width': 4 }, vennG);
  T(vennG, 0, -194, 'SIMILARITIES VS DIFFERENCES (VENN DIAGRAM)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three overlapping circles (spacious geometry verified: Hitler (-96,-34), Mao (+96,-34), Pol Pot (0,+86), r=134/134/126)
  const vH = E('circle', { cx: -96, cy: -34, r: 134, fill: 'rgba(56,189,248,0.22)', stroke: HST.sky, 'stroke-width': 4 }, vennG);
  const vM = E('circle', { cx: 96, cy: -34, r: 134, fill: 'rgba(245,158,11,0.22)', stroke: HST.amber, 'stroke-width': 4 }, vennG);
  const vP = E('circle', { cx: 0, cy: 86, r: 126, fill: 'rgba(244,63,94,0.24)', stroke: HST.rose, 'stroke-width': 4 }, vennG);

  // Outer titles cleanly placed near circle arcs
  T(vennG, -274, -148, 'HITLER', { size: 21, weight: 800, anchor: 'middle', fill: HST.sky });
  T(vennG, 274, -148, 'MAO', { size: 21, weight: 800, anchor: 'middle', fill: HST.amber });
  T(vennG, -196, 188, 'POL POT', { size: 21, weight: 800, anchor: 'middle', fill: HST.rose });

  // Unique outer wings (tucked comfortably inside circle rims)
  const wingTxt = (cx, cy, lines, col) => lines.forEach((l, k) => T(vennG, cx, cy + k * 22, l, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB }));
  wingTxt(-152, -62, ['Appointed 1933', 'Nazism / race', 'Kept private biz'], '#BAE6FD');
  wingTxt(152, -62, ['Ruled 27 years', 'Communes (1958)', 'Cultural Rev (66)'], '#FEF08A');
  wingTxt(0, 148, ['Hidden Angkar', '‘Year Zero’: no money', 'Ruled <4 years'], '#FECDD3');

  // Pairwise overlaps
  const pairHM = G(vennG);
  E('rect', { x: -64, y: -124, width: 128, height: 48, rx: 10, fill: 'rgba(15,23,42,0.86)', stroke: HST.gold, 'stroke-width': 2 }, pairHM);
  T(pairHM, 0, -104, 'Huge public', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pairHM, 0, -84, 'leader cults', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const pairMP = G(vennG);
  E('rect', { x: 48, y: 50, width: 128, height: 48, rx: 10, fill: 'rgba(15,23,42,0.88)', stroke: HST.amber, 'stroke-width': 2 }, pairMP);
  T(pairMP, 112, 70, 'Communism &', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(pairMP, 112, 89, 'won civil wars', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Centre shared core (generous bottom padding, zero overlap with pairMP)
  const centerCore = G(vennG);
  E('rect', { x: -82, y: -46, width: 164, height: 86, rx: 14, fill: 'rgba(20,15,32,0.95)', stroke: HST.emerald, 'stroke-width': 3 }, centerCore);
  T(centerCore, 0, -24, 'ALL 3 SHARED:', { size: 14.5, weight: 800, anchor: 'middle', fill: HST.emerald });
  T(centerCore, 0, -4, 'One-party · Terror', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(centerCore, 0, 14, 'Youth · Censorship', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(centerCore, 0, 31, 'Purging rivals', { size: 13.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 4. 4-Mark Hitler vs Pol Pot + Lifespans ('compare') */
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -184, '4-MARK COMPARISON: HITLER VS POL POT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -152, width: 644, height: 96, rx: 14, fill: '#0F2E22', stroke: HST.emerald, 'stroke-width': 3 }, cmpG);
  T(cmpG, -300, -118, 'SIMILARITY: BOTH RELIED ON TERROR', { size: 19, weight: 800, fill: HST.emerald });
  T(cmpG, -300, -86, 'Germany: SS, Gestapo & Dachau (1933) · Cambodia: Angkar & S-21.', { size: 16.5, weight: 600, fill: '#F1F5F9', font: FB });

  E('rect', { x: -322, y: -42, width: 644, height: 96, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, cmpG);
  T(cmpG, -300, -8, 'DIFFERENCE: ROLE OF THE LEADER', { size: 19, weight: 800, fill: '#FDA4AF' });
  T(cmpG, -300, 24, 'Hitler: huge Führer cult (Goebbels) · Pol Pot: hidden behind Angkar.', { size: 16.5, weight: 600, fill: '#F1F5F9', font: FB });

  // Regime lifespan bar chart at bottom
  T(cmpG, -318, 92, 'HOW LONG EACH REGIME LASTED:', { size: 18, weight: 800, fill: '#FFE45C' });
  [['Mao (1949–76)', 27, 420, HST.amber], ['Hitler (1933–45)', 12, 187, HST.sky], ['Pol Pot (1975–79 · fell 7 Jan 1979)', 4, 62, HST.rose]].forEach(([lb, yrs, bw, col], i) => {
    const yy = 110 + i * 36;
    E('rect', { x: -318, y: yy, width: bw, height: 24, rx: 6, fill: col }, cmpG);
    T(cmpG, -308 + bw + 6, yy + 18, `${yrs === 4 ? '<4' : yrs} yrs · ${lb}`, { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
  });

  /* 5. Dignified, Sober Memorial Panel: Human Cost ('cost1' + 'cost2') */
  const memG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: '#12131C', stroke: '#94A3B8', 'stroke-width': 3.5 }, memG);
  T(memG, 0, -184, 'THE HUMAN COST — THESE WERE CRIMES', { size: 24, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const mRows = [
    ['THE HOLOCAUST (NAZI GERMANY)', 'About **6 million Jewish people** murdered, plus Roma, disabled people, and many others.', '#CBD5E1'],
    ['MAO’S CHINA (1949–1976)', 'Historians estimate **tens of millions** died, most in the **Great Leap Forward (1958–62)** famine.', '#CBD5E1'],
    ['DEMOCRATIC KAMPUCHEA (1975–1979)', 'Around **1.5 to 2 million people** (about a **quarter** of the population) died from execution, starvation, overwork, and disease.', '#CBD5E1'],
  ].map(([hd, bd, col], i) => {
    const r = G(memG); tr(r, 0, -104 + i * 108);
    E('rect', { x: -322, y: -44, width: 644, height: 92, rx: 14, fill: '#1E2030', stroke: '#64748B', 'stroke-width': 2.5 }, r);
    T(r, -300, -14, hd, { size: 18, weight: 800, fill: '#FDE68A' });
    const ls = hstWrap(bd, 18.5, 600, FB, 600);
    ls.forEach((l, k) => T(r, -300, 14 + k * 24, l, { size: 18.5, weight: 600, fill: col, boldFill: '#FFFFFF', font: FB }));
    return r;
  });
  const memFoot = T(memG, 0, 198, 'Behind every number were real people: parents, children, teachers, farmers, monks.', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 6. Safeguarding Democracy Today ('today') */
  const todCard = hstCard(d.fg, '**SAFEGUARDING DEMOCRACY AFTER 1945**\n• **UN Genocide Convention (1948):** genocide is an international crime\n• **West Germany’s Basic Law (1949):** built to avoid Weimar’s flaws\n• **Tuol Sleng Genocide Museum:** preserving names & faces of victims\n• **Today:** learning to spot scapegoating and propaganda!', { w: 695, size: 24, tab: 'NEVER AGAIN', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('mterror') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('mprop') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('mrivals') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('venn') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('cost1') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('cost2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('today') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(fbCard, at('fearbel') + 0.06, end('fearbel') + 0.2, 775, 365);
  d.pop(vennG, at('venn') + 0.06, end('venn') + 0.2, 775, 385);
  d.pop(cmpG, at('compare') + 0.06, end('compare') + 0.2, 775, 385);
  d.pop(todCard, at('today') + 0.06, end('today') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Comparative Matrix stays up across mterror + mprop + mrivals
    const mVis = win(t, at('mterror') - 0.05, end('mrivals') + 0.22, 0.22);
    op(matG, mVis);
    if (mVis > 0) {
      tr(matG, 775, 385, 0.97);
      const tT = t >= at('mterror') - 0.05 && t < at('mprop') - 0.05;
      const tP = t >= at('mprop') - 0.05 && t < at('mrivals') - 0.05;
      const tR = t >= at('mrivals') - 0.05;
      matRows[0].hi(tT ? 1 : 0);
      matRows[1].hi(tP ? 1 : 0);
      matRows[2].hi(tP ? 1 : 0);
      matRows[3].hi(tR ? 1 : 0);
      matRows[4].hi(tR ? 1 : 0);
      op(matRows[0], P(t, at('mterror') + 0.04, 0.25, pop));
      op(matRows[1], P(t, at('mprop') + 0.04, 0.25, pop));
      op(matRows[2], P(t, mid('mprop', 0.35), 0.25, pop));
      op(matRows[3], P(t, at('mrivals') + 0.04, 0.25, pop));
      op(matRows[4], P(t, mid('mrivals', 0.35), 0.25, pop));
    }
    // Venn animations
    op(centerCore, P(t, mid('venn', 0.14), 0.28, pop));
    op(pairHM, P(t, mid('venn', 0.44), 0.28, pop));
    op(pairMP, P(t, mid('venn', 0.62), 0.28, pop));
    // Memorial panel across cost1 + cost2
    const cVis = win(t, at('cost1') - 0.05, end('cost2') + 0.25, 0.22);
    op(memG, cVis);
    if (cVis > 0) {
      tr(memG, 775, 385, 0.97);
      op(mRows[0], P(t, mid('cost1', 0.16), 0.35, linear));
      op(mRows[1], P(t, mid('cost1', 0.56), 0.35, linear));
      op(mRows[2], P(t, at('cost2') + 0.06, 0.35, linear));
      op(memFoot, P(t, mid('cost2', 0.48), 0.35, linear));
    }
  };
});
