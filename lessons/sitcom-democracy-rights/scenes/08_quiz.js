/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's upgraded
   Room H2 Secret Ballot Box v2.0 (padlocked, secret ballot, one person one vote, all archive members
   eligible, rules above the ruler) stamped DEMOCRATIC! by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's Upgraded Secret Ballot Box v2.0 (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, 'QUILL’S UPGRADED BALLOT BOX (v2.0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Fair padlocked secret ballot box (NO crown!)
  const bx = G(panel); tr(bx, -172, 16);
  E('rect', { x: -136, y: -116, width: 272, height: 266, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, bx);
  // Sealed wooden/teal ballot box
  E('rect', { x: -86, y: -62, width: 172, height: 136, rx: 12, fill: '#0F766E', stroke: SC_INK, 'stroke-width': 4 }, bx);
  E('rect', { x: -42, y: -48, width: 84, height: 10, rx: 4, fill: '#0F172A' }, bx);
  // Private folded ballot slipping in
  E('rect', { x: -28, y: -92, width: 56, height: 48, rx: 4, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 2.5 }, bx);
  T(bx, 0, -64, 'SECRET', { size: 13, weight: 800, anchor: 'middle', fill: '#0F766E' });
  T(bx, 0, 2, 'ROOM H2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bx, 0, 30, 'FAIR VOTE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Padlock on front bottom
  E('path', { d: 'M-12,56 V44 A12,12 0 0,1 12,44 V56', fill: 'none', stroke: '#F5B731', 'stroke-width': 5 }, bx);
  E('rect', { x: -18, y: 54, width: 36, height: 28, rx: 6, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3 }, bx);
  T(bx, 0, 118, 'PADLOCK GUARDED BY ARJUN!', { size: 15, weight: 800, anchor: 'middle', fill: '#14532D' });

  // Top right: Equal franchise rules
  const rBox = G(panel); tr(rBox, 134, -44);
  E('rect', { x: -172, y: -58, width: 344, height: 116, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, rBox);
  T(rBox, 0, -22, 'FAIR ELECTION RULES:', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(rBox, 0, 12, 'ALL Archive Members Vote!', { size: 23, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(rBox, 0, 42, '1 Person = 1 Secret Vote', { size: 19, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom right: Posted Charter
  const cBox = G(panel); tr(cBox, 134, 92);
  E('rect', { x: -172, y: -56, width: 344, height: 114, rx: 14, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 3 }, cBox);
  T(cBox, 0, -22, 'ROOM H2 CHARTER:', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(cBox, 0, 12, 'Rules Stand Above Rulers', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(cBox, 0, 40, '(Verified by Scroll & Tick!)', { size: 18, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  // Scroll's giant DEMOCRATIC! stamp
  const demStamp = hstStamp(stg, 'DEMOCRATIC!', '#22C55E');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 445);
      const st2 = t >= mid('sting2', 0.14);
      op(demStamp, st2 ? 1 : 0);
      if (st2) { tr(demStamp, 760, 646, 0.72); demStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
