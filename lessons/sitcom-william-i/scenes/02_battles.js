/* Scene 2: The battles of 1066.
   Double invasion timeline (Fierce Swords, Pevensey, Hastings), 3-day Pevensey landing,
   Showpiece custom SVG Battle of Hastings Tactics Diagram (Senlac ridge, shield wall,
   housecarls & fyrd, Norman archers/infantry/cavalry, helmet moment & animated feigned retreat),
   and Bayeux Tapestry provenance & arrow-in-the-eye puzzle. */
scene('battles', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('arjun'); d.who('ms_patel'); d.who('quill'); d.who('scroll');

  // 1. Double invasion alert (8 Sept)
  const doubleCard = hstCard(d.fg, '**DOUBLE INVASION IN THREE WEEKS!**\n**8 September 1066:** Harold’s southern coastal army ran out of supplies and went home — leaving the south coast unguarded!', { w: 700, size: 28, tab: 'AUTUMN 1066', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  // 2. Chronology timeline: Fierce Swords, Pevensey, Hastings
  const seqTl = hstTimeline(d.fg, 'FIERCE SWORDS, PEVENSEY, HASTINGS (1066)', [
    ['20 Sept', '**Gate Fulford:** Hardrada beats Edwin & Morcar'],
    ['25 Sept', '**Stamford Bridge:** Hardrada & Tostig killed!'],
    ['28 Sept', '**Pevensey:** William lands unopposed in south'],
    ['14 Oct',  '**Hastings:** Harold meets William on Senlac'],
  ], { w: 730, stroke: HST.gold });

  // 3. Pevensey 3-day gap panel
  const pevG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, pevG);
  T(pevG, 0, -125, 'ONLY THREE DAYS APART!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -305, y: -85, width: 250, height: 112, rx: 14, fill: '#1E3A5F', stroke: HST.sky, 'stroke-width': 3 }, pevG);
  T(pevG, -180, -45, '25 SEPTEMBER', { size: 22, weight: 800, anchor: 'middle', fill: HST.sky });
  T(pevG, -180, -8, 'Stamford Bridge\n(Yorkshire)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const pevArr = arrow(pevG, -42, -29, 42, -29, { color: HST.gold, width: 6 });
  T(pevG, 0, -44, '3 days', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 55, y: -85, width: 250, height: 112, rx: 14, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3 }, pevG);
  T(pevG, 180, -45, '28 SEPTEMBER', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pevG, 180, -8, 'William lands at\nPevensey (unopposed)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pevG, 0, 76, '**28 − 25 = 3 days!** William built a wooden fort at Hastings.', { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(pevG, 0, 118, 'Harold hurried back south, gathering men on the march.', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. SHOWPIECE: Custom SVG Battle of Hastings Tactics Diagram (spans ridge, normans, feigned)
  const tacG = G(d.fg);
  E('rect', { x: -365, y: -240, width: 730, height: 480, rx: 22, fill: 'rgba(18,14,30,0.97)', stroke: HST.gold, 'stroke-width': 4 }, tacG);
  T(tacG, 0, -198, 'BATTLE OF HASTINGS · 14 OCTOBER 1066', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Sky + Senlac ridge hill
  E('rect', { x: -340, y: -172, width: 680, height: 344, rx: 14, fill: linGrad('#1E293B', '#0F172A', true), stroke: '#475569', 'stroke-width': 2.5 }, tacG);
  // Hill slope (Senlac ridge at top-left/centre, lower slope at bottom-right)
  E('path', { d: 'M-340,-35 Q-140,-105 90,-55 Q230,-20 340,75 L340,172 L-340,172 Z', fill: linGrad('#166534', '#14532D', true), stroke: '#22C55E', 'stroke-width': 3 }, tacG);
  T(tacG, -185, -104, 'SENLAC RIDGE (HIGH GROUND)', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // English shield wall (overlapping shields along ridge!)
  const wallG = G(tacG);
  const shields = [];
  for (let i = 0; i < 9; i++) {
    const sx = -265 + i * 38, sy = -62 + Math.abs(i - 3) * 3.5;
    const sh = G(wallG); tr(sh, sx, sy);
    E('ellipse', { rx: 18, ry: 23, fill: '#1D4ED8', stroke: '#FFE45C', 'stroke-width': 3 }, sh);
    E('circle', { r: 5, fill: '#FFE45C' }, sh);
    // axe/spear tip above
    E('line', { x1: 6, y1: -22, x2: 10, y2: -38, stroke: '#E2E8F0', 'stroke-width': 3 }, sh);
    shields.push({ sh, sx, sy, idx: i });
  }
  const wallLbl = chip(wallG, 'SHIELD WALL: Housecarls + Fyrd', { size: 18, h: 34, fill: '#1E3A8A', stroke: '#60A5FA', color: '#FFFFFF' });
  tr(wallLbl, -145, -146);

  // Norman uphill attack layers (archers, infantry, cavalry + helmet badge)
  const normG = G(tacG);
  // Archer volleys
  const volleys = [
    arrow(normG, -170, 124, -210, -22, { color: '#FDE047', width: 3.5, bend: -35 }),
    arrow(normG, -40, 130, -85, -26, { color: '#FDE047', width: 3.5, bend: -30 }),
    arrow(normG, 95, 132, 15, -20, { color: '#FDE047', width: 3.5, bend: -25 }),
  ];
  const normChip1 = chip(normG, 'ARCHERS', { size: 18, h: 34, fill: '#7C2D12', stroke: '#F59E0B', color: '#FEF3C7' });
  tr(normChip1, -225, 140);
  const normChip2 = chip(normG, 'INFANTRY', { size: 18, h: 34, fill: '#7F1D1D', stroke: '#EF4444', color: '#FEE2E2' });
  tr(normChip2, -65, 140);
  const normChip3 = chip(normG, 'MOUNTED KNIGHTS', { size: 18, h: 34, fill: '#881337', stroke: '#FB7185', color: '#FFE4E6' });
  tr(normChip3, 145, 140);
  const helmetBadge = chip(normG, 'William lifts helmet!', { size: 18, h: 34, fill: '#4C1D95', stroke: '#FFE45C', color: '#FFE45C' });
  tr(helmetBadge, 195, -146);

  // Feigned retreat animated loop arrows + thinning wall note
  const feignG = G(tacG);
  const fDown = arrow(feignG, 88, -16, 224, 66, { color: '#FB7185', width: 5, bend: -22 });
  const fTurn = arrow(feignG, 240, 82, 128, 38, { color: '#FFE45C', width: 5, bend: 28 });
  T(feignG, 232, -46, '1. Normans pretend', { size: 18, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(feignG, 232, -24, 'to flee downhill', { size: 18, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(feignG, 212, 108, '2. Turn & cut down chasers!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom status bar inside tactics panel
  const tacFoot = T(tacG, 0, 212, 'Hold the ridge: overlapping shields block uphill charges!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Bayeux Tapestry provenance panel (tapestry + arrow)
  const tapG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: '#FEF9EC', stroke: '#B45309', 'stroke-width': 5 }, tapG);
  E('rect', { x: -355, y: -215, width: 710, height: 58, rx: 18, fill: '#78350F' }, tapG);
  T(tapG, 0, -177, 'THE BAYEUX TAPESTRY · PROVENANCE & PUZZLE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Embroidered strip banner
  E('rect', { x: -332, y: -138, width: 664, height: 148, rx: 12, fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 3 }, tapG);
  T(tapG, 0, -104, 'HIC HAROLD REX INTERFECTUS EST', { size: 22, weight: 800, anchor: 'middle', fill: '#7F1D1D', ls: 1 });
  T(tapG, 0, -78, '“Here King Harold is killed.”', { size: 20, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });
  // Two figures under the Latin words
  const fig1 = G(tapG); tr(fig1, -162, -24);
  E('rect', { x: -152, y: -34, width: 304, height: 64, rx: 10, fill: '#FFFBEB', stroke: '#B45309', 'stroke-width': 2.5 }, fig1);
  T(fig1, 0, -7, 'Figure A: Arrow near eye', { size: 18, weight: 800, anchor: 'middle', fill: '#991B1B', font: FB });
  T(fig1, 0, 18, 'Later writers · 1800s repairs!', { size: 17, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });
  const fig2 = G(tapG); tr(fig2, 162, -24);
  E('rect', { x: -152, y: -34, width: 304, height: 64, rx: 10, fill: '#FFFBEB', stroke: '#B45309', 'stroke-width': 2.5 }, fig2);
  T(fig2, 0, -7, 'Figure B: Cut down by knight', { size: 18, weight: 800, anchor: 'middle', fill: '#1E3A8A', font: FB });
  T(fig2, 0, 18, 'Matches earliest accounts', { size: 17, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });

  // Provenance facts below strip
  const tapMeta = G(tapG);
  T(tapMeta, -326, 48, '• **Length:** ~70 m embroidery, probably made in England', { size: 20, weight: 700, fill: '#1E293B', boldFill: '#991B1B', font: FB });
  T(tapMeta, -326, 86, '• **Origin:** Made in **1070s** for **Bishop Odo** (half-brother)', { size: 20, weight: 700, fill: '#1E293B', boldFill: '#991B1B', font: FB });
  T(tapMeta, -326, 124, '• **Verdict:** Arrow-in-the-eye is **UNCERTAIN**!', { size: 20, weight: 700, fill: '#1E293B', boldFill: '#B91C1C', font: FB });
  const uncStamp = hstStamp(d.fg, 'UNCERTAIN!', '#DC2626');

  // 6. NOP Utility card
  const utilCard = hstCard(d.fg, '**BAYEUX TAPESTRY UTILITY (NOP)**\n✓ **Very useful** for weapons, tactics, and the Norman view\n✗ **Limitation:** One-sided (tells winners’ story; shows Harold as oath-breaker; repaired 1800s) → **cross-reference!**', { w: 720, size: 26, tab: '5-MARK SOURCE TIP', tabCol: '#0F766E', stroke: HST.emerald, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { tick: { x: 225, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('north') - 0.05, { set: 'stage', cast: { tick: { x: 225, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pevensey') - 0.05, { set: 'stage', cast: { arjun: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('ridge') - 0.05, { set: 'stage', cast: { ms_patel: { x: 210, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('normans') - 0.05, { set: 'stage', cast: { quill: { x: 215, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('feigned') - 0.05, { set: 'stage', cast: { arjun: { x: 210, y: 495, s: 0.92, mood: 'shock' } } })
    .shot(at('tapestry') - 0.05, { set: 'room', cast: { scroll: { x: 220, y: 465, s: 0.94, mood: 'smug' } } })
    .shot(at('arrow') - 0.05, { conf: 'scroll', cast: { scroll: { x: 230, y: 460, s: 0.98, mood: 'annoyed' } } })
    .shot(at('utility') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(doubleCard, at('double') + 0.05, end('double') + 0.15, 775, 365);
  d.pop(seqTl, at('north') + 0.05, end('north') + 0.15, 780, 385);
  d.pop(pevG, at('pevensey') + 0.05, end('pevensey') + 0.15, 780, 375);
  d.pop(tacG, at('ridge') + 0.05, end('feigned') + 0.15, 780, 385);
  d.pop(tapG, at('tapestry') + 0.05, end('arrow') + 0.15, 780, 385);
  d.pop(utilCard, at('utility') + 0.05, end('utility') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    seqTl.step(1 + 3.2 * P(t, at('north') + 0.15, Math.max(2.5, end('north') - at('north') - 0.35), linear));
    pevArr.set(P(t, mid('pevensey', 0.2), 0.45, ease));

    // Hastings tactics diagram multi-beat animation
    const pNorm = P(t, at('normans') + 0.1, 0.5, ease);
    const pHel = P(t, mid('normans', 0.55), 0.35, pop);
    const pFeign = P(t, at('feigned') + 0.1, 0.5, ease);
    const pBreak = P(t, mid('feigned', 0.2), 0.8, ease);
    op(normG, pNorm);
    volleys.forEach((v, i) => v.set(P(t, at('normans') + 0.12 + i * 0.1, 0.5, ease)));
    op(helmetBadge, pHel);
    op(feignG, pFeign);
    fDown.set(P(t, at('feigned') + 0.12, 0.45, ease));
    fTurn.set(P(t, mid('feigned', 0.42), 0.45, ease));
    // Rightmost 3 shields break ranks downhill when feigned retreat happens
    shields.forEach(({ sh, sx, sy, idx }) => {
      if (idx >= 6) {
        tr(sh, lerp(sx, sx + 52, pBreak), lerp(sy, sy + 64, pBreak), 1, pBreak * 18);
        op(sh, lerp(1, 0.45, P(t, mid('feigned', 0.55), 0.5, linear)));
      } else {
        tr(sh, sx, sy); op(sh, 1);
      }
    });
    if (t >= at('feigned') - 0.05) setText(tacFoot, 'Gyrth, Leofwine & Harold killed · ~5,000–10,000 men per side');
    else if (t >= at('normans') - 0.05) setText(tacFoot, 'Combined arms uphill: archers, infantry & mounted knights');
    else setText(tacFoot, 'Hold the ridge: overlapping shields block uphill charges!');

    // Tapestry two figures highlight during arrow line
    const pFig = P(t, at('arrow') + 0.05, 0.4, pop);
    op(fig1, t >= at('arrow') - 0.05 ? pFig : 0.45);
    op(fig2, t >= at('arrow') - 0.05 ? pFig : 0.45);
    const showUnc = t >= mid('arrow', 0.65) && t < end('arrow') + 0.15;
    if (showUnc) { tr(uncStamp, 985, 555, 0.72); uncStamp.set(P(t, mid('arrow', 0.65), 0.35, linear)); }
    else op(uncStamp, 0);
  };
});
