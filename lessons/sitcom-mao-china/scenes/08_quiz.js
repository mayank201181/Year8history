/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's FIXED
   "Mao's China: 3 Verified Facts (v2.0)" poster (1911 Sun Yat-sen / Mao aged 17;
   1934-35 Long March 86,000 -> 8,000 retreat turned legend; 1949 Civil War victory)
   stamped VERIFIED! by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's FIXED poster (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -320, y: -172, width: 640, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -138, "QUILL’S REVISED MAO’S CHINA POSTER (v2.0)", { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkFix = (y, yr, text, sub, bg, bd) => {
    const r = G(panel); tr(r, 0, y);
    E('rect', { x: -312, y: -42, width: 624, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    E('rect', { x: -298, y: -28, width: 112, height: 56, rx: 10, fill: bd }, r);
    T(r, -242, 8, yr, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -168, -6, text, { size: 21, weight: 800, fill: '#0F172A' });
    T(r, -168, 22, sub, { size: 15.5, weight: 700, fill: '#334155', font: FB });
    tr(tick(r, 18, '#15803D'), 280, 0);
  };
  mkFix(-68, '1911', 'Sun Yat-sen’s movement ends Qing rule', 'Mao Zedong was only 17 · Puyi abdicates Feb 1912', '#DCFCE7', '#15803D');
  mkFix(30, '1934–35', 'Long March: ~86,000 → ~8,000 retreat', 'Zunyi (1935) + propaganda turned survival into legend', '#FEF9C3', '#B45309');
  mkFix(128, '1949', 'CCP wins Civil War → PRC proclaimed', '1 Oct 1949 · One-party state · Chiang retreats to Taiwan', '#E0F2FE', '#0369A1');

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
      if (st2) { tr(verStamp, 935, 622, 0.78); verStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
