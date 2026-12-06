/* Scene 8: Quick-fire quiz + callback stinger.
   Uses hstQuizScene (automatically hides outroC before sting1), then reveals Quill's upgraded
   "FIVE-TICKET, SIX-PILLAR ROYAL BLUEPRINT (v2.0)" with Magna Carta check, Two Arthurs warning sticker,
   and Bosworth 1485 badge — stamped ROYAL STANDARD! by Scroll! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Quill's Upgraded Royal Blueprint (sits below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -342, y: -192, width: 684, height: 384, rx: 24, fill: '#FEF9EC', stroke: HST.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -322, y: -174, width: 644, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -140, 'QUILL’S ROYAL BLUEPRINT (v2.0 · NO SHORTCUTS!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Mini 6-Pillar Temple + 5 Tickets Checked
  const leftB = G(panel); tr(leftB, -168, 22);
  E('rect', { x: -146, y: -130, width: 292, height: 274, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3 }, leftB);
  T(leftB, 0, -100, '5 TICKETS + 6 PILLARS', { size: 19, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Mini golden pediment roof
  E('polygon', { points: '-118,-44 0,-82 118,-44', fill: '#F5B731', stroke: '#78350F', 'stroke-width': 2.5 }, leftB);
  T(leftB, 0, -52, 'ROYAL POWER', { size: 14, weight: 800, anchor: 'middle', fill: '#1E1B4B' });
  // 6 tiny pillars
  for (let i = 0; i < 6; i++) {
    E('rect', { x: -108 + i * 38, y: -38, width: 26, height: 84, rx: 3, fill: '#1E293B', stroke: '#0F766E', 'stroke-width': 2 }, leftB);
  }
  E('rect', { x: -118, y: 50, width: 236, height: 28, rx: 5, fill: '#15803D' }, leftB);
  T(leftB, 0, 69, 'LEGITIMACY BASE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftB, 0, 114, 'NO ONE-TICKET MACHINES!', { size: 17, weight: 800, anchor: 'middle', fill: '#14532D' });

  // Top right: Magna Carta + Bosworth 1485 check
  const topR = G(panel); tr(topR, 152, -46);
  E('rect', { x: -164, y: -62, width: 328, height: 120, rx: 14, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, topR);
  T(topR, 0, -28, 'ROYAL LIMITS & DATES:', { size: 18, weight: 800, anchor: 'middle', fill: '#075985' });
  T(topR, 0, 6, 'Magna Carta: 1215 ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(topR, 0, 38, 'Bosworth: 1485 · Supremacy: 1534', { size: 17, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Bottom right: Giant Two Arthurs Warning Sticker
  const botR = G(panel); tr(botR, 152, 94);
  E('rect', { x: -164, y: -60, width: 328, height: 122, rx: 14, fill: '#FEF08A', stroke: '#DC2626', 'stroke-width': 3.5 }, botR);
  T(botR, 0, -24, 'TWO ARTHURS WARNING!', { size: 19, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(botR, 0, 10, 'Arthur of Brittany: 1203 (John)', { size: 18, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(botR, 0, 40, 'Prince Arthur: 1502 (Henry VIII)', { size: 18, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });

  // Scroll's giant ROYAL STANDARD! stamp
  const royalStamp = hstStamp(stg, 'ROYAL STANDARD!', '#22C55E');

  const base = hstQuizScene(S, {
    accent: HST.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hstPop(panel, t, at('sting1'), 760, 445);
      const st2 = t >= mid('sting2', 0.14);
      op(royalStamp, st2 ? 1 : 0);
      if (st2) { tr(royalStamp, 760, 445); royalStamp.set(P(t, mid('sting2', 0.14), 0.4, linear)); }
    },
  });
  return base;
});
