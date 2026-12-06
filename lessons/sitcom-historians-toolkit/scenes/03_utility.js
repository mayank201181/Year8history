/* Scene 3: Usefulness vs reliability.
   Showpiece: 1932 Nazi election poster archive display, Reliability vs Utility split,
   Bias/Exaggeration/Propaganda strips + UNRELIABLE != USELESS stamp,
   Animated Utility Formula Diagram (Content + Provenance + Own Knowledge -> Judgement),
   and 4-source Utility Showcase + Marie Antoinette myth warning. */
scene('utility', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('quill'); d.who('arjun'); d.who('scroll');

  /* 1. 1932 Nazi Election Poster Archival Case ('poster' + 'wrong') */
  const posterBox = G(d.fg);
  E('rect', { x: -340, y: -225, width: 680, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: '#94A3B8', 'stroke-width': 4 }, posterBox);
  T(posterBox, 0, -180, 'ARCHIVE SOURCE · GERMANY, 1932', { size: 24, weight: 800, anchor: 'middle', fill: '#CBD5E1', ls: 1 });
  // inner archival poster frame (sombre, respectful museum tones)
  E('rect', { x: -255, y: -146, width: 510, height: 264, rx: 14, fill: '#27242C', stroke: '#D97706', 'stroke-width': 3.5 }, posterBox);
  // subtle silhouettes of tired crowd
  for (let i = -3; i <= 3; i++) {
    const cx = i * 54;
    E('circle', { cx, cy: 14 + (i % 2) * 8, r: 16, fill: '#475569' }, posterBox);
    E('path', { d: `M${cx - 22},94 Q${cx - 20},42 ${cx},38 Q${cx + 20},42 ${cx + 22},94 Z`, fill: '#334155' }, posterBox);
  }
  E('rect', { x: -230, y: -122, width: 460, height: 84, rx: 10, fill: '#1E1B24', stroke: '#F59E0B', 'stroke-width': 2.5 }, posterBox);
  T(posterBox, 0, -70, '“Our last hope: Hitler”', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(posterBox, 0, 152, 'Nazi Party election poster · Great Depression (1932)', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(posterBox, 0, 186, 'Shows poor, tired-looking German men & women', { size: 20, weight: 600, anchor: 'middle', fill: '#94A3B8', font: FB });

  const uselessStamp = hstStamp(d.fg, 'USELESS?!', '#EF4444');

  /* 2. Reliability vs Utility comparison ('dist') */
  const distComp = hstCompare(d.fg,
    { title: 'RELIABILITY', body: 'Can we **trust** what the source says to be **accurate**?\n\nA propaganda poster is **unreliable** about Hitler’s promises.', col: HST.rose },
    { title: 'UTILITY (USEFULNESS)', body: 'How much does it help answer a **particular enquiry**?\n\nAlways ask: **useful FOR what?**', col: HST.emerald },
    { w: 710 }
  );

  /* 3. Vocabulary strips + UNRELIABLE != USELESS stamp ('vocab') */
  const vocabG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, vocabG);
  T(vocabG, 0, -176, 'KEY SOURCE TERMS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vRows = [
    ['BIAS', 'A one-sided view favouring one side or person.', HST.sky],
    ['EXAGGERATION', 'Making something seem bigger or worse than it was.', HST.amber],
    ['PROPAGANDA', 'Designed to persuade people to think or act a certain way.', HST.rose],
  ].map(([term, def, col], i) => {
    const r = G(vocabG); tr(r, 0, -104 + i * 86);
    E('rect', { x: -315, y: -32, width: 630, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -295, -2, term, { size: 22, weight: 800, fill: col });
    T(r, -295, 24, def, { size: 19, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });
  const okBanner = E('rect', { x: -315, y: 128, width: 630, height: 66, rx: 14, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3 }, vocabG);
  const okTxt = T(vocabG, 0, 170, 'Biased propaganda IS evidence of **methods & targets**!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const unSt = hstStamp(d.fg, 'UNRELIABLE ≠ USELESS', '#22C55E');

  /* 4. Showpiece: Utility Formula Diagram ('three') */
  const formG = G(d.fg);
  E('rect', { x: -356, y: -232, width: 712, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, formG);
  T(formG, 0, -184, '3 INGREDIENTS FOR JUDGING UTILITY', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fBox = (cx, title, l1, l2, l3, fill, stroke) => {
    const g = G(formG); tr(g, cx, -54);
    E('rect', { x: -104, y: -92, width: 208, height: 184, rx: 16, fill, stroke, 'stroke-width': 3.5 }, g);
    T(g, 0, -56, title, { size: 20, weight: 800, anchor: 'middle', fill: stroke });
    T(g, 0, -14, l1, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 16, l2, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 52, l3, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return g;
  };
  const fb1 = fBox(-232, '1. CONTENT', 'What it shows:', 'Desperate crowd', 'Hitler as saviour', '#1E1B4B', HST.sky);
  const fb2 = fBox(0, '2. PROVENANCE', 'NOP: Nazi Party', '1932 election', 'Purpose: win votes', '#332411', HST.gold);
  const fb3 = fBox(232, '3. KNOWLEDGE', '~6 million jobless', 'by 1932; Nazis', 'won ~37% (Jul 32)', '#0F2E22', HST.emerald);
  T(formG, -116, -46, '+', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formG, 116, -46, '+', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // converging lines into JUDGEMENT
  E('line', { x1: -232, y1: 38, x2: -90, y2: 102, stroke: '#94A3B8', 'stroke-width': 3.5 }, formG);
  E('line', { x1: 0, y1: 38, x2: 0, y2: 102, stroke: '#94A3B8', 'stroke-width': 3.5 }, formG);
  E('line', { x1: 232, y1: 38, x2: 90, y2: 102, stroke: '#94A3B8', 'stroke-width': 3.5 }, formG);
  const jBox = G(formG); tr(jBox, 0, 152);
  E('rect', { x: -270, y: -50, width: 540, height: 100, rx: 16, fill: '#4C1D95', stroke: '#FFE45C', 'stroke-width': 4 }, jBox);
  T(jBox, 0, -10, 'JUDGEMENT', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jBox, 0, 26, 'How useful — and FOR WHAT enquiry?', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. Limitation + Judgement ('limit') */
  const limCard = hstCard(d.fg, '**WEIGH LIMITATIONS → GIVE A JUDGEMENT**\n• **Cannot prove** whether voters actually believed it\n• **Leaves out** weak Weimar governments & fear of communism\n**Verdict:** Very useful for **Nazi methods**; only partly useful alone for why support grew.', { w: 690, size: 26, tab: 'MODEL JUDGEMENT', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 6. Four-Source Showcase + Myth Check ('table') */
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -188, 'BIASED YET USEFUL — MORE EXAMPLES', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const exRows = [
    ['Holbein’s Henry VIII portraits', 'Flattering royal image → how Henry wanted to be seen', HST.gold],
    ['Suffragette newspapers', 'Campaigners’ view → aims, methods & view of govt', HST.violet],
    ['Churchill’s war memoirs', 'Post-war defence (1942 Singapore) → beliefs & reputation', HST.sky],
  ].map(([src, why, col], i) => {
    const r = G(tblG); tr(r, 0, -118 + i * 84);
    E('rect', { x: -322, y: -32, width: 644, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -2, src, { size: 22, weight: 800, fill: col });
    T(r, -304, 24, why, { size: 19, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });
  E('rect', { x: -322, y: 108, width: 644, height: 96, rx: 14, fill: '#450A0A', stroke: HST.rose, 'stroke-width': 3 }, tblG);
  T(tblG, -304, 140, 'MYTH WARNING: “Let them eat cake”', { size: 22, weight: 800, fill: '#FDA4AF' });
  T(tblG, -304, 170, 'No reliable evidence Marie Antoinette said it — a similar line', { size: 19, weight: 600, fill: '#FFFFFF', font: FB });
  T(tblG, -304, 194, 'appeared in Rousseau’s Confessions while she was a child!', { size: 19, weight: 600, fill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('wrong') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('dist') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('vocab') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('limit') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.shake(at('wrong') + 0.2, 8);
  d.pop(distComp, at('dist') + 0.06, end('dist') + 0.2, 785, 365);
  d.pop(vocabG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 412, 0.91);
  d.pop(formG, at('three') + 0.06, end('three') + 0.2, 775, 385);
  d.pop(limCard, at('limit') + 0.06, end('limit') + 0.2, 775, 365);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const pVis = win(t, at('poster') - 0.05, end('wrong') + 0.22, 0.22);
    op(posterBox, pVis);
    if (pVis > 0) tr(posterBox, 775, 385, 0.97);
    const us = t >= mid('wrong', 0.35) && t <= end('wrong') + 0.2;
    op(uselessStamp, us ? 1 : 0);
    if (us) { tr(uselessStamp, 775, 360); uselessStamp.set(P(t, mid('wrong', 0.35), 0.38, linear)); }
    // vocab reveals
    vRows.forEach((r, i) => op(r, P(t, mid('vocab', 0.08 + i * 0.16), 0.28, pop)));
    op(okBanner, P(t, mid('vocab', 0.56), 0.28, linear));
    op(okTxt, P(t, mid('vocab', 0.56), 0.28, linear));
    const ust = t >= mid('vocab', 0.56) && t <= end('vocab') + 0.2;
    op(unSt, ust ? 1 : 0);
    if (ust) { tr(unSt, 775, 118, 0.88); unSt.set(P(t, mid('vocab', 0.56), 0.38, linear)); }
    // utility formula reveals
    op(fb1, P(t, mid('three', 0.08), 0.28, pop));
    op(fb2, P(t, mid('three', 0.26), 0.28, pop));
    op(fb3, P(t, mid('three', 0.44), 0.28, pop));
    op(jBox, P(t, mid('three', 0.60), 0.28, pop));
    // table rows
    exRows.forEach((r, i) => op(r, P(t, mid('table', 0.08 + i * 0.18), 0.28, pop)));
  };
});
