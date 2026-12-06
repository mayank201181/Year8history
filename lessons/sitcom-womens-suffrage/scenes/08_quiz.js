/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED
   "Votes for Women" Museum Banner (v2.0) separating NUWSS & WSPU, showing 1918 (30+) -> 1928 (21+),
   plus New Zealand 1893 & Singapore 1948 — stamped VERIFIED! by Scroll. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED Votes for Women Banner (sits cleanly below QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -342, y: -192, width: 684, height: 384, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -322, y: -174, width: 644, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -140, 'QUILL’S REVISED VOTES FOR WOMEN BANNER (v2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top-left: Fixed NUWSS Suffragists panel (Red-White-Green accents)
  const b1 = G(panel); tr(b1, -162, -46);
  E('rect', { x: -152, y: -64, width: 304, height: 126, rx: 14, fill: '#DCFCE7', stroke: '#16A34A', 'stroke-width': 3 }, b1);
  E('rect', { x: -152, y: -64, width: 14, height: 126, rx: 4, fill: '#DC2626' }, b1);
  T(b1, 6, -30, 'SUFFRAGISTS · NUWSS', { size: 19, weight: 800, anchor: 'middle', fill: '#14532D' });
  T(b1, 6, 4, '1897 · Millicent Fawcett', { size: 19, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(b1, 6, 36, 'Peaceful · Red, White, Green', { size: 17, weight: 700, anchor: 'middle', fill: '#166534', font: FB });

  // Top-right: Fixed WSPU Suffragettes panel (Purple-White-Green accents)
  const b2 = G(panel); tr(b2, 162, -46);
  E('rect', { x: -152, y: -64, width: 304, height: 126, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, b2);
  E('rect', { x: -152, y: -64, width: 14, height: 126, rx: 4, fill: '#7C3AED' }, b2);
  T(b2, 6, -30, 'SUFFRAGETTES · WSPU', { size: 19, weight: 800, anchor: 'middle', fill: '#5B21B6' });
  T(b2, 6, 4, '1903 · Emmeline Pankhurst', { size: 18, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(b2, 6, 36, 'Militant · Purple, White, Green', { size: 17, weight: 700, anchor: 'middle', fill: '#6D28D9', font: FB });

  // Bottom-left: 1918 -> 1928 fixed dates
  const b3 = G(panel); tr(b3, -162, 102);
  E('rect', { x: -152, y: -62, width: 304, height: 124, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, b3);
  T(b3, 0, -28, 'EXACT UK DATES', { size: 19, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(b3, 0, 6, '1918: Men 21+ · Women 30+', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(b3, 0, 38, '1928: Equal voting at 21!', { size: 19, weight: 800, anchor: 'middle', fill: '#15803D', font: FB });

  // Bottom-right: Global milestones
  const b4 = G(panel); tr(b4, 162, 102);
  E('rect', { x: -152, y: -62, width: 304, height: 124, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, b4);
  T(b4, 0, -28, 'GLOBAL MILESTONES', { size: 19, weight: 800, anchor: 'middle', fill: '#075985' });
  T(b4, 0, 6, 'New Zealand: 1893 (1st!)', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  T(b4, 0, 38, 'Singapore: 1948 & 1961', { size: 19, weight: 800, anchor: 'middle', fill: '#0369A1', font: FB });

  // Scroll's giant VERIFIED wax-seal stamp
  const verStamp = hstStamp(stg, 'VERIFIED!', '#22C55E');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 415);
      const st2 = t >= mid('sting2', 0.14);
      op(verStamp, st2 ? 1 : 0);
      if (st2) { tr(verStamp, 760, 648, 0.78); verStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
