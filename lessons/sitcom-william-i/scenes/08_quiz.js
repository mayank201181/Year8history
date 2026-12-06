/* Scene 8: Quick-fire quiz + callback stinger (Quill unveils his corrected 1066 exhibition
   poster — Harold Godwinson vs Harald Hardrada separated, arrow marked Uncertain, Domesday 1086 —
   stamped VERIFIED by Scroll while Tick beams!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Corrected 1066 poster callback panel
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 22, fill: '#FEF9EC', stroke: '#B45309', 'stroke-width': 5 }, panel);
  E('rect', { x: -345, y: -200, width: 690, height: 60, rx: 18, fill: '#065F46' }, panel);
  T(panel, 0, -161, 'QUILL’S FIXED 1066 EXHIBITION POSTER', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  const fixRows = [
    ['✓  Harold Godwinson (England) vs Harald Hardrada (Norway)', '#065F46', -88],
    ['✓  Arrow in eye: UNCERTAIN (check Bayeux provenance!)', '#92400E', -8],
    ['✓  Domesday: ordered Christmas 1085 · carried out 1086', '#1E3A8A', 72],
  ].map(([txt, col, y]) => {
    const r = G(panel); tr(r, 0, y);
    E('rect', { x: -315, y: -32, width: 630, height: 64, rx: 14, fill: '#ECFDF5', stroke: '#10B981', 'stroke-width': 3 }, r);
    T(r, -294, 7, txt, { size: 19, weight: 800, fill: col, font: FB });
    return r;
  });

  const foot = T(panel, 0, 152, '“Not a single cog out of place — Room H2 conquered 1066!”', { size: 23, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });
  const verStamp = hstStamp(stg, 'VERIFIED!', '#16A34A');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 400);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.12 + i * 0.24), 0.35, pop)));
      op(foot, P(t, at('sting2') + 0.1, 0.35, linear));
      const pSt = P(t, mid('sting2', 0.32), 0.35, linear);
      if (t >= mid('sting2', 0.32)) { tr(verStamp, 1015, 162, 0.66); verStamp.set(pSt); }
      else op(verStamp, 0);
    },
  });
  return base;
});
