/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED
   French Revolution Playbill (v2.0: zero cake quotes, 7 prisoners + gunpowder, Republic 1792 -> Execution 1793)
   stamped APPROVED! by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED Playbill (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S REVISED PLAYBILL (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Zero Cake Quotes badge
  const p1 = G(panel); tr(p1, -178, 12);
  E('rect', { x: -130, y: -118, width: 260, height: 268, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, p1);
  T(p1, 0, -84, 'PROVENANCE CHECKED', { size: 17, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Tricolour cockade badge
  E('circle', { cx: 0, cy: -10, r: 44, fill: '#DC2626', stroke: SC_INK, 'stroke-width': 3 }, p1);
  E('circle', { cx: 0, cy: -10, r: 29, fill: '#F8FAFC' }, p1);
  E('circle', { cx: 0, cy: -10, r: 15, fill: '#1D4ED8' }, p1);
  T(p1, 0, 74, 'ZERO CAKE QUOTES!', { size: 19, weight: 800, anchor: 'middle', fill: '#15803D' });
  T(p1, 0, 106, 'Verified with primary', { size: 17, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(p1, 0, 128, 'sources & NOP!', { size: 17, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });

  // Top right: Fixed Bastille fact
  const bBox = G(panel); tr(bBox, 134, -46);
  E('rect', { x: -172, y: -60, width: 344, height: 118, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, bBox);
  T(bBox, 0, -24, '14 JULY 1789 · BASTILLE:', { size: 18, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(bBox, 0, 12, '7 Prisoners + Gunpowder!', { size: 23, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(bBox, 0, 42, 'Massive symbol of liberty', { size: 18, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });

  // Bottom right: Fixed 1792 -> 1793 order
  const oBox = G(panel); tr(oBox, 134, 92);
  E('rect', { x: -172, y: -56, width: 344, height: 116, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, oBox);
  T(oBox, 0, -22, 'STRICT CHRONOLOGY:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(oBox, 0, 12, 'Republic (Sep 1792)', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(oBox, 0, 42, '→ Execution (21 Jan 1793)', { size: 19, weight: 800, anchor: 'middle', fill: '#0369A1', font: FB });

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
      if (st2) { tr(appStamp, 945, 608, 0.76); appStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
