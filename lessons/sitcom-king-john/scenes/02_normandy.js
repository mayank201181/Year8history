/* Scene 2: Losing Normandy & Bouvines (1200-1214).
   Showpiece: Custom SVG Animated Angevin Map (Normandy, Anjou, Maine & Touraine turning red 1204-05
   while England, Ireland & Gascony stay green), Feudal Bargain Balance tipping,
   Linked Consequences chain, and Bouvines Exam Trap Map ("JOHN WASN'T THERE!"). */
scene('normandy', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('scroll'); d.who('ms_patel'); d.who('tick'); d.who('quill'); d.who('arjun');

  /* 1. War Trigger Chain ('war') */
  const warTL = hstTimeline(d.fg, 'HOW THE WAR WITH FRANCE BEGAN', [
    ['1200', 'John marries **Isabella of Angoulême**'],
    ['1201', 'Lusignans appeal to overlord **Philip II**'],
    ['1202', 'Philip declares French lands **forfeit**'],
  ], { w: 720, stroke: HST.amber });

  /* 2. Feudal Bargain Balance ('bargain') */
  const barG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -176, 'THE BROKEN FEUDAL BARGAIN', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Fulcrum triangle
  E('polygon', { points: '-34,42 34,42 0,-18', fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 3 }, barG);
  const beamG = G(barG); tr(beamG, 0, -18);
  E('line', { x1: -240, y1: 0, x2: 240, y2: 0, stroke: '#F8FAFC', 'stroke-width': 8, 'stroke-linecap': 'round' }, beamG);
  E('rect', { x: -275, y: -76, width: 205, height: 64, rx: 12, fill: '#1E3A8A', stroke: HST.sky, 'stroke-width': 3 }, beamG);
  T(beamG, -172, -48, 'LORD PROTECTS', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(beamG, -172, -24, 'John leaves Dec 1203', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: 70, y: -76, width: 205, height: 64, rx: 12, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, beamG);
  T(beamG, 172, -48, 'VASSALS SERVE', { size: 19, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(beamG, 172, -24, 'Trust destroyed!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: -300, y: 72, width: 600, height: 118, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: HST.crimson, 'stroke-width': 2.5 }, barG);
  T(barG, 0, 108, 'Why Norman lords switched to Philip II:', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(barG, 0, 140, '• Prisoners treated harshly   • Arthur vanished', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(barG, 0, 168, '• John sailed back to England in **December 1203**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: Animated Angevin Map ('fall' + 'soft') */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: '#0F1B2E', stroke: HST.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -196, 'COLLAPSE OF THE ANGEVIN EMPIRE (1204–1205)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Kept green regions (England, Ireland, Gascony)
  E('ellipse', { cx: -262, cy: -85, rx: 46, ry: 54, fill: '#166534', stroke: '#86EFAC', 'stroke-width': 3 }, mapG);
  T(mapG, -262, -80, 'Ireland', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('polygon', { points: '-195,-165 -105,-160 -78,-42 -185,-32 -205,-96', fill: '#166534', stroke: '#86EFAC', 'stroke-width': 3 }, mapG);
  T(mapG, -142, -92, 'ENGLAND', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mapG, -142, -68, '(Kept)', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(mapG, -25, -14, 'English Channel', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Normandy (animates from green/amber to crimson)
  const normPoly = E('polygon', { points: '-145,10 15,2 32,58 -45,74 -140,66', fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 3.5 }, mapG);
  T(mapG, -55, 42, 'NORMANDY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Anjou, Maine, Touraine (fade to crimson in 'soft')
  const amtG = G(mapG);
  E('polygon', { points: '-140,68 -45,74 42,64 50,128 -148,130', fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, amtG);
  T(amtG, -48, 106, 'Anjou · Maine · Touraine (1205)', { size: 18, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  // Gascony (kept green)
  E('polygon', { points: '-135,142 18,140 28,205 -125,208', fill: '#166534', stroke: '#86EFAC', 'stroke-width': 3 }, mapG);
  T(mapG, -55, 180, 'Gascony (Kept)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // French royal lands (Paris)
  E('polygon', { points: '32,2 145,-12 162,72 52,82', fill: '#1E3A8A', stroke: '#93C5FD', 'stroke-width': 3 }, mapG);
  T(mapG, 100, 32, 'Philip II', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mapG, 100, 56, '(Paris)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Castle fall callouts on right
  const pin1 = G(mapG); tr(pin1, 240, -78);
  E('rect', { x: -102, y: -40, width: 204, height: 80, rx: 12, fill: '#450A0A', stroke: '#F87171', 'stroke-width': 3 }, pin1);
  T(pin1, 0, -8, 'Château Gaillard', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pin1, 0, 20, 'Fell March 1204', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const pin2 = G(mapG); tr(pin2, 240, 26);
  E('rect', { x: -102, y: -40, width: 204, height: 80, rx: 12, fill: '#450A0A', stroke: '#F87171', 'stroke-width': 3 }, pin2);
  T(pin2, 0, -8, 'Rouen', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pin2, 0, 20, 'Surrendered June 1204', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Legend bottom-right
  E('rect', { x: 138, y: 102, width: 204, height: 106, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#64748B', 'stroke-width': 2 }, mapG);
  E('rect', { x: 154, y: 122, width: 18, height: 18, rx: 4, fill: '#166534', stroke: '#86EFAC', 'stroke-width': 2 }, mapG);
  T(mapG, 182, 138, 'Kept by John', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  E('rect', { x: 154, y: 162, width: 18, height: 18, rx: 4, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, mapG);
  T(mapG, 182, 178, 'Lost 1204–05', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });

  const softStamp = hstStamp(d.fg, '“SOFTSWORD!”', '#F59E0B');

  /* 4. Linked Consequences Chain ('impact') */
  const impG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, impG);
  T(impG, 0, -186, 'WHY LOSING NORMANDY MATTERED (LINKED!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const impSteps = [
    ['1. Land & money lost', 'Rich duchy held since 1066 is gone', HST.crimson],
    ['2. Reputation shattered', 'Mocked as “Softsword” & “Lackland”', HST.amber],
    ['3. Barons lose estates', 'Cross-Channel nobles forced to choose', HST.rose],
    ['4. John stays in England', 'Squeezes taxes hard to win France back!', HST.sky],
  ].map(([h, sub, col], i) => {
    const g = G(impG); tr(g, 0, -112 + i * 94);
    E('rect', { x: -300, y: -34, width: 600, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -276, -2, h, { size: 22, weight: 800, fill: col });
    T(g, -276, 24, sub, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    if (i < 3) E('path', { d: 'M0,36 L0,56 M-8,48 L0,57 L8,48', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
    return g;
  });

  /* 5. 1214 Pincer & Bouvines Trap ('plan' + 'trap' + 'bouvines') */
  const bouvG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, bouvG);
  T(bouvG, 0, -184, 'THE 1214 COMEBACK PLAN & BOUVINES TRAP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: South-West (Poitou - John)
  E('rect', { x: -324, y: -140, width: 296, height: 248, rx: 16, fill: '#1E293B', stroke: HST.sky, 'stroke-width': 3.5 }, bouvG);
  T(bouvG, -176, -100, 'SOUTH-WEST: POITOU', { size: 22, weight: 800, anchor: 'middle', fill: HST.sky });
  T(bouvG, -176, -54, 'KING JOHN', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bouvG, -176, -18, 'was campaigning HERE!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bouvG, -176, 28, 'Retreated without', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(bouvG, -176, 56, 'fighting at Bouvines.', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right box: North-East (Bouvines - Allies)
  E('rect', { x: 28, y: -140, width: 296, height: 248, rx: 16, fill: '#3B1124', stroke: HST.crimson, 'stroke-width': 3.5 }, bouvG);
  T(bouvG, 176, -100, 'NORTH-EAST: BOUVINES', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bouvG, 176, -54, '27 JULY 1214', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bouvG, 176, -16, 'John’s ALLIES fought:', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bouvG, 176, 20, '• Emperor Otto IV', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(bouvG, 176, 50, '• Count of Flanders', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(bouvG, 176, 86, 'CRUSHED by Philip II!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Bottom summary bar
  E('rect', { x: -324, y: 132, width: 648, height: 70, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2.5 }, bouvG);
  T(bouvG, 0, 174, 'Result: John returns home **broke**, **humiliated** & facing **rebellion**!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const trapStamp = hstStamp(d.fg, 'JOHN WASN’T THERE!', '#EF4444');

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('bargain') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('fall') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('soft') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('impact') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('plan') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bouvines') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'shock' } } });

  d.shake(at('bouvines') + 0.14, 9);
  d.pop(warTL, at('war') + 0.06, end('war') + 0.2, 775, 375);
  d.pop(barG, at('bargain') + 0.06, end('bargain') + 0.2, 775, 385);
  d.pop(impG, at('impact') + 0.06, end('impact') + 0.2, 775, 385);

  return t => {
    d.upd(t);
    warTL.step(1 + P(t, mid('war', 0.30), 0.35, linear) + P(t, mid('war', 0.65), 0.35, linear));
    // Tip the feudal bargain beam
    const tip = P(t, mid('bargain', 0.30), 0.9, ease);
    tr(beamG, 0, -18, 1, lerp(0, 16, tip));
    // Map across fall + soft
    const mVis = win(t, at('fall') - 0.05, end('soft') + 0.22, 0.22);
    op(mapG, mVis);
    if (mVis > 0) {
      tr(mapG, 775, 385, 0.97);
      op(normPoly, 0.45 + 0.55 * P(t, mid('fall', 0.25), 0.5, linear));
      op(pin1, P(t, mid('fall', 0.45), 0.3, pop));
      op(pin2, P(t, mid('fall', 0.72), 0.3, pop));
      op(amtG, P(t, at('soft') + 0.1, 0.45, pop));
    }
    const ss = t >= mid('soft', 0.45) && t <= end('soft') + 0.22;
    op(softStamp, ss ? 1 : 0);
    if (ss) { tr(softStamp, 775, 100, 0.82); softStamp.set(P(t, mid('soft', 0.45), 0.38, linear)); }
    impSteps.forEach((g, i) => op(g, P(t, mid('impact', 0.10 + i * 0.20), 0.3, pop)));
    // Bouvines panel across plan + trap + bouvines
    const bVis = win(t, at('plan') - 0.05, end('bouvines') + 0.25, 0.22);
    op(bouvG, bVis);
    if (bVis > 0) tr(bouvG, 780, 412, 0.94);
    const ts = t >= at('bouvines') + 0.16 && t <= end('bouvines') + 0.24;
    op(trapStamp, ts ? 1 : 0);
    if (ts) { tr(trapStamp, 780, 105, 0.84); trapStamp.set(P(t, at('bouvines') + 0.16, 0.38, linear)); }
  };
});
