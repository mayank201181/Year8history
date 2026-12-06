/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED
   3-Dictatorship Comparison Wall (33-49-75: H, M, P, appointed vs civil wars, Angkar with an A,
   and Cracks Widen, Leaders Enter) stamped APPROVED! by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED Comparison Wall (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S REVISED COMPARISON WALL (v2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Fixed dates 33 - 49 - 75: H, M, P
  const dBox = G(panel); tr(dBox, 0, -64);
  E('rect', { x: -312, y: -44, width: 624, height: 88, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, dBox);
  T(dBox, 0, -12, '33 – 49 – 75 : H, M, P  (STRICT DATE ORDER!)', { size: 22, weight: 800, anchor: 'middle', fill: '#14532D' });
  T(dBox, 0, 22, 'Hitler (1933)  ·  Mao (1949)  ·  Pol Pot (1975)', { size: 21, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });

  // Bottom-left: Routes & Angkar spelling
  const rBox = G(panel); tr(rBox, -158, 76);
  E('rect', { x: -154, y: -74, width: 308, height: 148, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, rBox);
  T(rBox, 0, -40, 'ROUTES & STYLES:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(rBox, 0, -8, 'Hitler: appointed (37.3% peak)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#0F172A', font: FB });
  T(rBox, 0, 20, 'Mao & Pol Pot: won civil wars', { size: 17.5, weight: 700, anchor: 'middle', fill: '#0F172A', font: FB });
  T(rBox, 0, 50, 'Angkar (with an A!)', { size: 19, weight: 800, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom-right: Linked chain hook
  const cBox = G(panel); tr(cBox, 158, 76);
  E('rect', { x: -154, y: -74, width: 308, height: 148, rx: 14, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 3 }, cBox);
  T(cBox, 0, -40, 'LINKED CAUSAL CHAIN:', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(cBox, 0, -4, 'Cracks Widen,', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(cBox, 0, 26, 'Leaders Enter!', { size: 23, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(cBox, 0, 54, '(Verified by Scroll & Tick!)', { size: 17, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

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
      if (st2) { tr(appStamp, 760, 622, 0.78); appStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
