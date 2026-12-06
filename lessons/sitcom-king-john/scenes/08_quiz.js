/* Scene 8: Quick-fire quiz (short: "?") + Sitcom Callback Stinger.
   Uses hstQuizScene (which automatically hides the Practise outro card at sting1),
   then appends custom stinger art ON TOP of hstQuizScene's layers so it renders visibly! */
scene('quiz', S => {
  const { at, mid } = S;

  // Build quiz layers first so our stinger elements sit ABOVE Lbg/Lcast/Lfg!
  const quizUpd = hstQuizScene(S, {
    title: 'QUICK-FIRE QUIZ',
    accent: HST.gold,
  });

  const stingG = G(S.root);
  E('rect', { x: -330, y: -195, width: 660, height: 390, rx: 22, fill: '#FEF9EC', stroke: '#15803D', 'stroke-width': 5 }, stingG);
  E('rect', { x: -310, y: -175, width: 620, height: 52, rx: 12, fill: '#14532D' }, stingG);
  T(stingG, 0, -140, 'QUILL’S FACT-CHECKED POSTER  ✓', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixes = [
    [-154, -46, 'GREAT SEAL', 'Sealed in wax\n(never signed!)', '#991B1B', '#FFE45C'],
    [154,  -46, 'ZERO ROBIN HOOD', '1400s legend\nremoved!', '#166534', '#86EFAC'],
    [-154, 92,  '1225 LAW', 'Reissued 1216, 17, 25\n→ English law!', '#1E3A8A', '#93C5FD'],
    [154,  92,  'MATTHEW PARIS', 'CHECK PROVENANCE!\n(NOP badge added)', '#9D174D', '#FBCFE8'],
  ];
  fixes.forEach(([cx, cy, h, sub, bgCol, strokeCol]) => {
    const g = G(stingG); tr(g, cx, cy);
    E('rect', { x: -140, y: -56, width: 280, height: 112, rx: 14, fill: bgCol, stroke: strokeCol, 'stroke-width': 3 }, g);
    T(g, 0, -20, h, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 12, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  });

  const c61Stamp = hstStamp(S.root, 'CLAUSE 61 · 25 BARONS!', '#EF4444');
  op(stingG, 0);
  op(c61Stamp, 0);

  return t => {
    quizUpd(t);
    const sVis = t >= at('sting1') - 0.04;
    op(stingG, sVis ? P(t, at('sting1') - 0.04, 0.35, pop) : 0);
    if (sVis) tr(stingG, 765, 398, 0.94);
    const stOn = t >= mid('sting2', 0.30);
    op(c61Stamp, stOn ? 1 : 0);
    if (stOn) { tr(c61Stamp, 765, 642, 0.88); c61Stamp.set(P(t, mid('sting2', 0.30), 0.38, linear)); }
  };
});
