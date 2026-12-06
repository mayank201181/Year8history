/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED Tudor Display
   (1485 = Henry VII vs 1509 = Henry VIII, Kept Catholic Mass, 4 Separate Thomases, Zero Greensleeves)
   stamped APPROVED! by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED Tudor Display (sits below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S FIXED TUDOR EXHIBITION (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Fixed 1485 vs 1509 panel with Tudor Rose
  const lf = G(panel); tr(lf, -176, 16);
  E('rect', { x: -134, y: -120, width: 268, height: 270, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, lf);
  T(lf, 0, -90, 'CORRECT HENRYS!', { size: 19, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Small heraldic Tudor Rose
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * TAU / 5;
    E('circle', { cx: (Math.cos(a) * 20).toFixed(1), cy: (-18 + Math.sin(a) * 20).toFixed(1), r: 22, fill: '#DC2626', stroke: SC_INK, 'stroke-width': 2.5 }, lf);
  }
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i + 0.5) * TAU / 5;
    E('circle', { cx: (Math.cos(a) * 12).toFixed(1), cy: (-18 + Math.sin(a) * 12).toFixed(1), r: 12, fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 2 }, lf);
  }
  E('circle', { cx: 0, cy: -18, r: 9, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 2 }, lf);
  T(lf, 0, 56, '1485: Henry VII', { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(lf, 0, 86, '1509: Henry VIII', { size: 20, weight: 800, anchor: 'middle', fill: '#15803D' });
  T(lf, 0, 122, '(Peaceful handover!)', { size: 17, weight: 700, anchor: 'middle', fill: '#14532D', font: FB });

  // Top right: Fixed Religion + Zero Greensleeves
  const r1 = G(panel); tr(r1, 134, -44);
  E('rect', { x: -172, y: -60, width: 344, height: 118, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, r1);
  T(r1, 0, -24, 'RELIGION & MYTHS:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(r1, 0, 10, 'Kept Catholic Mass!', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(r1, 0, 42, 'Zero mentions of Greensleeves!', { size: 18, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom right: Four separate Thomases
  const r2 = G(panel); tr(r2, 134, 94);
  E('rect', { x: -172, y: -56, width: 344, height: 118, rx: 14, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 3 }, r2);
  T(r2, 0, -22, 'FOUR SEPARATE THOMASES:', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(r2, 0, 12, 'Wolsey · Cromwell', { size: 21, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(r2, 0, 42, 'Cranmer · More', { size: 21, weight: 800, anchor: 'middle', fill: '#92400E' });

  // Scroll's giant APPROVED wax-seal stamp
  const appStamp = hstStamp(stg, 'APPROVED!', '#22C55E');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 445);
      const st2 = t >= mid('sting2', 0.14);
      op(appStamp, st2 ? 1 : 0);
      if (st2) { tr(appStamp, 760, 445); appStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
