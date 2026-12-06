/* Scene 3: Quarrel with the Pope (1205-1213).
   Showpiece: Custom SVG Locked English Church Archway (Interdict March 1208),
   Banned vs Allowed hstCompare, Excommunication + Seized Church Income Gauge,
   May 1213 Papal Fief U-Turn Diagram, and "SHREWD MOVE!" double irony. */
scene('church', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('scroll'); d.who('arjun');

  /* 1. 1205-1207 Archbishop Dispute ('langton') */
  const langG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, langG);
  T(langG, 0, -178, 'WHO BECOMES ARCHBISHOP OF CANTERBURY?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(langG, 0, -144, '1205: Archbishop Hubert Walter dies', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Two rejected choices
  E('rect', { x: -310, y: -112, width: 290, height: 108, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, langG);
  T(langG, -165, -72, 'JOHN’S CHOICE', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(langG, -165, -36, 'John de Gray (royal ally)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const xJ = cross(langG, 26, '#EF4444'); tr(xJ, -165, -56);

  E('rect', { x: 20, y: -112, width: 290, height: 108, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, langG);
  T(langG, 165, -72, 'MONKS’ CHOICE', { size: 21, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(langG, 165, -36, 'Secretly picked their own', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const xM = cross(langG, 26, '#EF4444'); tr(xM, 165, -56);

  // Pope's choice below
  const popePick = G(langG); tr(popePick, 0, 108);
  E('rect', { x: -290, y: -74, width: 580, height: 148, rx: 16, fill: '#312E81', stroke: HST.gold, 'stroke-width': 4 }, popePick);
  T(popePick, 0, -32, 'POPE INNOCENT III REJECTS BOTH!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(popePick, 0, 12, 'Consecrates **Stephen Langton** (1207)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC' });
  T(popePick, 0, 48, 'John refuses Langton & expels Canterbury’s monks!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 2. Showpiece: Custom SVG Locked Church Doors ('interdict') */
  const intG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, intG);
  T(intG, 0, -184, 'THE INTERDICT (MARCH 1208 – 1214)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stone Gothic archway
  E('path', { d: 'M-145,148 L-145,-35 Q-145,-145 0,-158 Q145,-145 145,-35 L145,148 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 5 }, intG);
  // Heavy wooden church doors
  E('path', { d: 'M-112,148 L-112,-28 Q-112,-115 0,-126 Q112,-115 112,-28 L112,148 Z', fill: '#78350F', stroke: '#451A03', 'stroke-width': 4 }, intG);
  E('line', { x1: 0, y1: -126, x2: 0, y2: 148, stroke: '#451A03', 'stroke-width': 5 }, intG);
  // Iron chains crossing doors
  const chainG = G(intG);
  E('line', { x1: -125, y1: -30, x2: 125, y2: 96, stroke: '#CBD5E1', 'stroke-width': 12, 'stroke-dasharray': '18 8', 'stroke-linecap': 'round' }, chainG);
  E('line', { x1: 125, y1: -30, x2: -125, y2: 96, stroke: '#CBD5E1', 'stroke-width': 12, 'stroke-dasharray': '18 8', 'stroke-linecap': 'round' }, chainG);
  // Padlock in centre
  E('path', { d: 'M-22,22 L-22,0 A22,22 0 0 1 22,0 L22,22', fill: 'none', stroke: '#F5B731', 'stroke-width': 8 }, chainG);
  E('rect', { x: -34, y: 18, width: 68, height: 54, rx: 10, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 4 }, chainG);
  T(chainG, 0, 52, 'SHUT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(intG, 0, 192, 'Papal ban stopping normal church services nationwide!', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Banned vs Allowed ('ban') */
  const banCmp = hstCompare(d.fg,
    { title: 'BANNED (1208–14)', body: '• Normal church services (**Mass**)\n• Burial in consecrated **churchyards**\n• Terrifying for ordinary people!', col: HST.crimson },
    { title: 'STILL ALLOWED', body: '• **Baptism** of newborn babies\n• **Confession** for the dying\n• Everything else silenced!', col: HST.emerald },
    { w: 710 }
  );

  /* 4. Excommunication & John Profits ('profit') */
  const profG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, profG);
  T(profG, 0, -176, '1209: JOHN EXCOMMUNICATED — YET PROFITS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -305, y: -140, width: 610, height: 92, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, profG);
  T(profG, 0, -104, 'EXCOMMUNICATION (1209)', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(profG, 0, -70, 'Cut off from the Church and its sacraments by the Pope', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const cashBar = meter(profG, { w: 540, h: 44, color: HST.gold, track: '#1E1B4B', label: 'SEIZED CHURCH LANDS & INCOME → WAR CHEST' });
  tr(cashBar, -270, 20);
  E('rect', { x: -305, y: 108, width: 610, height: 82, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2.5 }, profG);
  T(profG, 0, 144, 'Most bishops fled abroad — John pocketed huge sums', { size: 21, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(profG, 0, 174, 'to fund his armies and allies against France!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. 1212-13 Dual Threat Squeeze ('uturn') */
  const utCard = hstCard(d.fg, '**WHY THE SHOCKING 1213 U-TURN?**\n**Threat 1:** Philip II of France preparing to **invade England**\n**Threat 2:** English **barons plotting** against John (1212)\nAn **excommunicated** king gave enemies a **“holy cause”**!', { w: 690, size: 26, tab: 'DANGER CLOSES IN', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 6. May 1213 Papal Fief & Shrewd Irony ('fief' + 'irony') */
  const fiefG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, fiefG);
  T(fiefG, 0, -184, 'MAY 1213: ENGLAND BECOMES A PAPAL FIEF', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -312, y: -144, width: 268, height: 140, rx: 16, fill: '#312E81', stroke: HST.violet, 'stroke-width': 3.5 }, fiefG);
  T(fiefG, -178, -104, 'POPE INNOCENT III', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(fiefG, -178, -68, 'Becomes England’s', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fiefG, -178, -40, 'OVERLORD & ALLY!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fArr = arrow(fiefG, -34, -74, 38, -74, { color: HST.gold, width: 6, head: 16 });
  E('rect', { x: 44, y: -144, width: 268, height: 140, rx: 16, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3.5 }, fiefG);
  T(fiefG, 178, -104, 'KING JOHN', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(fiefG, 178, -68, 'Accepts Langton;', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fiefG, 178, -40, 'pays **1,000 marks/yr**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(fiefG, 0, 26, 'Papal fief = land held from the Pope · Interdict ends 1214', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Double irony panel revealed on 'irony'
  const irBox = G(fiefG);
  E('rect', { x: -312, y: 56, width: 624, height: 144, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: HST.emerald, 'stroke-width': 3 }, irBox);
  T(irBox, 0, 92, 'THE DOUBLE IRONY:', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(irBox, 0, 128, '• Old enemy **Pope Innocent III** later **annulled Magna Carta**!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(irBox, 0, 164, '• **Stephen Langton** helped the barons write their demands!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  const shrewdStamp = hstStamp(d.fg, 'SHREWD MOVE!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('interdict') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('ban') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('profit') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('uturn') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('fief') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('irony') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } });

  d.shake(mid('interdict', 0.45), 8);
  d.pop(langG, at('langton') + 0.06, end('langton') + 0.2, 775, 385);
  d.pop(intG, at('interdict') + 0.06, end('interdict') + 0.2, 775, 385);
  d.pop(banCmp, at('ban') + 0.06, end('ban') + 0.2, 775, 370);
  d.pop(profG, at('profit') + 0.06, end('profit') + 0.2, 785, 385);
  d.pop(utCard, at('uturn') + 0.06, end('uturn') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    op(xJ, P(t, mid('langton', 0.42), 0.25, pop));
    op(xM, P(t, mid('langton', 0.50), 0.25, pop));
    op(popePick, P(t, mid('langton', 0.58), 0.35, pop));
    // Interdict chain slam
    const chP = P(t, mid('interdict', 0.42), 0.35, pop);
    op(chainG, clamp(chP * 2));
    tr(chainG, 0, 0, Math.max(0.01, 1.35 - 0.35 * chP));
    // Cash bar fills up
    cashBar.set(lerp(0.08, 0.94, P(t, mid('profit', 0.35), 1.8, ease)));
    // Papal fief stays up for fief + irony
    const fVis = win(t, at('fief') - 0.05, end('irony') + 0.25, 0.22);
    op(fiefG, fVis);
    if (fVis > 0) {
      tr(fiefG, 780, 412, 0.94);
      fArr.set(P(t, mid('fief', 0.25), 0.55, easeOut));
      op(irBox, P(t, at('irony') + 0.1, 0.35, pop));
    }
    const shOn = t >= mid('irony', 0.18) && t <= end('irony') + 0.24;
    op(shrewdStamp, shOn ? 1 : 0);
    if (shOn) { tr(shrewdStamp, 780, 102, 0.84); shrewdStamp.set(P(t, mid('irony', 0.18), 0.38, linear)); }
  };
});
