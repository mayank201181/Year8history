/* Scene 8: Quick-fire quiz + respectful classroom callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED
   Revision Flashcards (v2.0) showing '70/'75/'79, 'estimated 1.5–2 million', and 'whereas'
   underlined twice — stamped APPROVED! by Scroll. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED Revision Flashcards (v2.0) — sits neatly below small QUICK-FIRE QUIZ header at y=140
  E('rect', { x: -340, y: -188, width: 680, height: 376, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -170, width: 640, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S REVISED FLASHCARDS (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, badge, main, sub, fill, stroke) => {
    const r = G(panel); tr(r, 0, y);
    E('rect', { x: -308, y: -42, width: 616, height: 84, rx: 12, fill, stroke, 'stroke-width': 3 }, r);
    E('rect', { x: -294, y: -28, width: 108, height: 32, rx: 8, fill: stroke }, r);
    T(r, -240, -6, badge, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -172, -4, main, { size: 22, weight: 800, fill: '#0F172A' });
    T(r, -172, 26, sub, { size: 18, weight: 700, fill: '#334155', font: FB });
    return r;
  };

  mkRow(-68, 'DATES', '’70 Coup · ’75 Capture · ’79 Collapse', 'Lon Nol (1970) · Khmer Rouge (1975) · Vietnam (1979)', '#DCFCE7', '#15803D');
  mkRow(30, 'ACCURACY', 'Historians estimate 1.5–2 million', 'Execution, starvation, overwork & untreated disease', '#E0F2FE', '#0369A1');
  const r3 = mkRow(128, 'COMPARE', 'both  ·  whereas  ·  unlike', 'Pol Pot (civil war + Angkar) vs Hitler (1933 + speeches)', '#FEF3C7', '#B45309');
  // Double underline cleanly under 'whereas'
  E('line', { x1: -98, y1: 3, x2: -12, y2: 3, stroke: '#B45309', 'stroke-width': 3 }, r3);
  E('line', { x1: -98, y1: 9, x2: -12, y2: 9, stroke: '#B45309', 'stroke-width': 3 }, r3);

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
      if (st2) { tr(appStamp, 985, 224, 0.72); appStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
