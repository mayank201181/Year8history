/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED 1923 Bread Exhibit
   (clean loaf price tag 0.63 -> 200 billion marks, fixed 1921 reparations & failed 1923 Putsch badges)
   stamped VERIFIED! by Tick while Scroll reminds Quill he still owes Room H2 one prop loaf! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED 1923 Bread Exhibit (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S REVISED 1923 EXHIBIT (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Fixed loaf price progression box
  const br = G(panel); tr(br, -172, 18);
  E('rect', { x: -136, y: -120, width: 272, height: 266, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, br);
  T(br, 0, -90, 'LOAF PRICE TIMELINE', { size: 18, weight: 800, anchor: 'middle', fill: '#14532D' });
  E('ellipse', { cx: 0, cy: -42, rx: 46, ry: 22, fill: '#D97706', stroke: SC_INK, 'stroke-width': 3 }, br);
  E('path', { d: 'M-22,-50 Q-10,-62 2,-48 M4,-52 Q16,-62 28,-46', fill: 'none', stroke: '#FEF3C7', 'stroke-width': 3, 'stroke-linecap': 'round' }, br);
  T(br, 0, 10, '1918: 0.63 marks', { size: 19, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(br, 0, 42, 'Jan 1923: 250 marks', { size: 19, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(br, 0, 74, 'Sep 1923: ~1.5 million', { size: 19, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });
  T(br, 0, 108, 'Nov 1923: ~200 BILLION!', { size: 19, weight: 800, anchor: 'middle', fill: '#B91C1C' });

  // Top right: Fixed dates checklist
  const fBox = G(panel); tr(fBox, 138, -44);
  E('rect', { x: -168, y: -58, width: 336, height: 116, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, fBox);
  T(fBox, 0, -24, 'ZERO MIXED DATES:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(fBox, 0, 10, '1921: £6.6bn reparations set', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  T(fBox, 0, 40, '1923 Putsch FAILED (Jan 1933)', { size: 19, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom right: Prop bread IOU sticky note
  const iou = G(panel); tr(iou, 138, 94);
  E('rect', { x: -168, y: -56, width: 336, height: 112, rx: 14, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 3 }, iou);
  T(iou, 0, -20, 'ROOM H2 ARCHIVE NOTE', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(iou, 0, 12, 'IOU: 1 real prop loaf', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(iou, 0, 40, '(No 1923 paper marks accepted!)', { size: 17, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  // Tick's giant VERIFIED! stamp
  const verStamp = hstStamp(stg, 'VERIFIED!', '#22C55E');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 445);
      const st2 = t >= mid('sting2', 0.14);
      op(verStamp, st2 ? 1 : 0);
      if (st2) { tr(verStamp, 935, 622, 0.76); verStamp.set(P(t, mid('sting2', 0.14), 0.38, linear)); }
    },
  });
  return base;
});
