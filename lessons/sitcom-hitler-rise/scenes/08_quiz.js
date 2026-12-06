/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED
   Revision Board (v2.0) — Peak 37.3% (never a majority), Appointed Chancellor 30 Jan 1933,
   All 7 steps 1933–34 in strict order — stamped FACT-CHECKED! by Tick while Scroll adds a
   sticky reminder to label Otto Wels's speech with its provenance! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED Revision Board (v2.0), sitting cleanly below small QUICK-FIRE QUIZ header at y=140
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S REVISED BOARD (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Fixed Vote & Appointment Check
  const lf = G(panel); tr(lf, -165, 18);
  E('rect', { x: -150, y: -120, width: 300, height: 268, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, lf);
  T(lf, 0, -88, 'ZERO MYTHS CHECKLIST', { size: 18, weight: 800, anchor: 'middle', fill: '#14532D' });
  T(lf, 0, -48, 'Peak free vote: 37.3%', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(lf, 0, -22, '(NEVER a majority!)', { size: 17, weight: 700, anchor: 'middle', fill: '#15803D', font: FB });
  T(lf, 0, 18, '1923 Putsch: FAILED', { size: 19, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(lf, 0, 56, '30 Jan 1933: APPOINTED', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(lf, 0, 82, 'Chancellor by Hindenburg', { size: 17, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(lf, 0, 118, '2 Aug 1934: FÜHRER', { size: 19, weight: 800, anchor: 'middle', fill: '#14532D' });

  // Top right: 7 Steps in order
  const rt = G(panel); tr(rt, 152, -46);
  E('rect', { x: -154, y: -56, width: 308, height: 118, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, rt);
  T(rt, 0, -24, '7 STEPS (1933–34) IN ORDER:', { size: 17, weight: 800, anchor: 'middle', fill: '#075985' });
  T(rt, 0, 8, 'Fire · Election · Enabling Act', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  T(rt, 0, 38, 'Unions · Parties · Long Knives · Führer', { size: 16, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom right: Scroll's provenance sticky note
  const note = G(panel); tr(note, 152, 92);
  E('rect', { x: -154, y: -54, width: 308, height: 112, rx: 14, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 3 }, note);
  T(note, 0, -22, 'SCROLL’S ARCHIVE NOTE', { size: 17, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(note, 0, 10, 'Add provenance tag to:', { size: 19, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(note, 0, 38, 'Otto Wels, SPD · 23 March 1933!', { size: 17, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  const chkStamp = hstStamp(stg, 'FACT-CHECKED!', '#22C55E');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 415);
      const st2 = t >= mid('sting2', 0.14);
      op(chkStamp, st2 ? 1 : 0);
      if (st2) { tr(chkStamp, 760, 648, 0.72); chkStamp.set(P(t, mid('sting2', 0.14), 0.38, linear)); }
    },
  });
  return base;
});
