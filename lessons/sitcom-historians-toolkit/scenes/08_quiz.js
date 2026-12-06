/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED History poster
   (Norman knight with zero wristwatches, 1600s = 17th century, tiny NOP checklist) stamped APPROVED by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED History Poster (sits below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S REVISED HISTORY POSTER (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Fixed 1066 Norman Knight (NO wristwatch — shield & sword cleanly held!)
  const kn = G(panel); tr(kn, -178, 12);
  E('rect', { x: -130, y: -118, width: 260, height: 268, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, kn);
  T(kn, 0, -90, '1066 NORMAN KNIGHT', { size: 18, weight: 800, anchor: 'middle', fill: '#14532D' });
  E('path', { d: 'M-44,82 Q-40,12 0,8 Q40,12 44,82 Z', fill: '#64748B', stroke: SC_INK, 'stroke-width': 3 }, kn);
  E('path', { d: 'M-72,14 L-28,14 L-32,66 Q-50,92 -50,92 Q-68,66 -72,14 Z', fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 3 }, kn);
  E('path', { d: 'M-50,24 V78 M-64,44 H-36', stroke: '#FFE45C', 'stroke-width': 3.5 }, kn);
  E('circle', { cx: 0, cy: -22, r: 24, fill: '#FDBA74', stroke: SC_INK, 'stroke-width': 3 }, kn);
  E('path', { d: 'M-28,-26 Q-24,-66 0,-76 Q24,-66 28,-26 Z', fill: '#94A3B8', stroke: SC_INK, 'stroke-width': 3 }, kn);
  E('rect', { x: -3.5, y: -30, width: 7, height: 18, rx: 2, fill: '#64748B', stroke: SC_INK, 'stroke-width': 2 }, kn);
  E('circle', { cx: -9, cy: -20, r: 2.8, fill: SC_INK }, kn);
  E('circle', { cx: 9, cy: -20, r: 2.8, fill: SC_INK }, kn);
  T(kn, 0, 122, 'ZERO WRISTWATCHES!', { size: 18, weight: 800, anchor: 'middle', fill: '#15803D' });

  // Top right: Fixed centuries card
  const cBox = G(panel); tr(cBox, 134, -46);
  E('rect', { x: -172, y: -60, width: 344, height: 118, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, cBox);
  T(cBox, 0, -24, 'FIXED CENTURIES:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(cBox, 0, 12, '1600s = 17th Century!', { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(cBox, 0, 42, '1900 = 19th (no year 0!)', { size: 19, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom right: Tiny NOP sticky note
  const nBox = G(panel); tr(nBox, 134, 92);
  E('rect', { x: -172, y: -56, width: 344, height: 116, rx: 14, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 3 }, nBox);
  T(nBox, 0, -22, 'NOP CHECKLIST', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(nBox, 0, 12, 'Nature · Origin · Purpose', { size: 21, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(nBox, 0, 42, '(Verified by Scroll!)', { size: 18, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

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
      if (st2) { tr(appStamp, 915, 575, 0.84); appStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
