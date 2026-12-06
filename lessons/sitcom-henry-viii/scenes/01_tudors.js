/* Scene 1: Bosworth and the first Tudor (Section 1: Wars of the Roses & Henry VII).
   Showpiece: Animated Lancaster Red Rose + York White Rose merging into a custom SVG Tudor Rose,
   plus Bosworth 1485 battlefield card, Dynasty & Margaret Beaufort claim, Pretenders comparison
   (Simnel & Warbeck), Nobles/Bonds/21 Aug 1485 control board, and 1509 peaceful handover stamp. */
scene('tudors', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('scroll'); d.who('arjun');

  /* Helper: stylised 5-petal Tudor/Lancaster/York heraldic rose */
  const drawRose = (parent, r, col, innerCol, stroke) => {
    const g = G(parent);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * TAU / 5;
      E('circle', { cx: (Math.cos(a) * r * 0.52).toFixed(1), cy: (Math.sin(a) * r * 0.52).toFixed(1), r: r * 0.56, fill: col, stroke: stroke || SC_INK, 'stroke-width': 3 }, g);
    }
    if (innerCol) {
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i + 0.5) * TAU / 5;
        E('circle', { cx: (Math.cos(a) * r * 0.30).toFixed(1), cy: (Math.sin(a) * r * 0.30).toFixed(1), r: r * 0.32, fill: innerCol, stroke: stroke || SC_INK, 'stroke-width': 2.5 }, g);
      }
    }
    E('circle', { r: r * 0.24, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 2.5 }, g);
    return g;
  };

  /* 1. Wars of the Roses (1455–1485) Clash Board ('roses') */
  const warG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, warG);
  T(warG, 0, -176, 'THE WARS OF THE ROSES (1455–1485)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(warG, 0, -140, 'Two royal branches descended from King Edward III', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Left: House of Lancaster
  const lBox = G(warG); tr(lBox, -168, 22);
  E('rect', { x: -146, y: -128, width: 292, height: 274, rx: 18, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 4 }, lBox);
  const rRed = drawRose(lBox, 48, '#DC2626', null); tr(rRed, 0, -48);
  T(lBox, 0, 44, 'HOUSE OF LANCASTER', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lBox, 0, 78, 'Red rose · Henry IV, V, VI', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lBox, 0, 110, '→ Beauforts → Henry Tudor', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Right: House of York
  const yBox = G(warG); tr(yBox, 168, 22);
  E('rect', { x: -146, y: -128, width: 292, height: 274, rx: 18, fill: '#1E293B', stroke: '#E2E8F0', 'stroke-width': 4 }, yBox);
  const rWht = drawRose(yBox, 48, '#F8FAFC', null); tr(rWht, 0, -48);
  T(yBox, 0, 44, 'HOUSE OF YORK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(yBox, 0, 78, 'White rose · Edward IV', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(yBox, 0, 110, '→ Richard III (king 1483–85)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // VS badge
  const vs = chip(warG, 'VS', { size: 28, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' }); tr(vs, 0, 12);

  /* 2. Battle of Bosworth ('bosworth') */
  const bosG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, bosG);
  T(bosG, 0, -174, 'BATTLE OF BOSWORTH · 22 AUGUST 1485', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bRows = [
    ['Henry Tudor (aged 28)', 'Beats and kills Yorkist king Richard III', HST.gold],
    ['Sir William Stanley', 'Troops join Henry at the decisive moment!', HST.emerald],
    ['Result', 'Crown won by battle → Henry becomes Henry VII', HST.sky],
  ].map(([hd, bd, col], i) => {
    const r = G(bosG); tr(r, 0, -90 + i * 106);
    E('rect', { x: -312, y: -40, width: 624, height: 82, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -288, -6, hd, { size: 24, weight: 800, fill: col });
    T(r, -288, 26, bd, { size: 21, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 3. Dynasty & Weak Blood Claim ('claim') */
  const claimCard = hstCard(d.fg, '**DYNASTY:** A family ruling across generations (Tudors **1485–1603**).\n**THE PROBLEM:** Henry VII’s blood claim via **Margaret Beaufort** was weak.\nWinning by battle proved anyone with an army could try the same!', { w: 690, size: 27, tab: 'WINNING ≠ KEEPING', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 4. Showpiece: Animated Red + White Rose → Tudor Rose ('unite') */
  const mergeG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, mergeG);
  T(mergeG, 0, -174, 'UNITING THE HOUSES · JANUARY 1486', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mergeG, 0, -136, 'Henry VII marries Elizabeth of York (Edward IV’s daughter)', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const mRed = drawRose(mergeG, 62, '#DC2626', null);
  const mWht = drawRose(mergeG, 62, '#F8FAFC', null);
  const mTudor = G(mergeG);
  E('circle', { r: 120, fill: glow('#FFE45C'), opacity: 0.65 }, mTudor);
  drawRose(mTudor, 84, '#DC2626', '#F8FAFC');
  const mCap = T(mergeG, 0, 152, 'THE TUDOR ROSE — Lancaster + York united!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mergeG, 0, 188, 'Removed Yorkist grievance so nobles had less reason to rebel', { size: 20, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. Pretenders Comparison ('rivals') */
  const rivCmp = hstCompare(d.fg,
    { title: 'LAMBERT SIMNEL', col: HST.sky, body: '• **Pretender** (false royal claimant)\n• Supporters beaten at **Battle of Stoke (1487)**\n• Only a boy — pardoned & sent to the **royal kitchens**!' },
    { title: 'PERKIN WARBECK', col: HST.rose, body: '• Claimed to be one of the **Princes in the Tower**\n• Captured in **1497**\n• **Executed in 1499** — proving rebellion would fail!' },
    { w: 710 });

  /* 6. Nobles, Bonds, Treasury & 21 Aug Trick ('nobles') */
  const ctrlG = G(d.fg);
  E('rect', { x: -350, y: -228, width: 700, height: 456, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.teal, 'stroke-width': 4 }, ctrlG);
  T(ctrlG, 0, -178, 'HOW HENRY VII LOCKED DOWN POWER', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cPillars = [
    ['NOBLES & BONDS', 'Limited private armies; nobles signed **bonds** (huge fines if disloyal).', HST.sky],
    ['FULL TREASURY', 'Collected taxes & fines carefully — left the Crown rich & independent.', HST.emerald],
    ['21 AUGUST 1485 TRICK!', 'Dated his reign the day **before** Bosworth — so opponents were traitors!', HST.amber],
  ].map(([hd, bd, col], i) => {
    const r = G(ctrlG); tr(r, 0, -90 + i * 110);
    E('rect', { x: -314, y: -42, width: 628, height: 86, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -290, -8, hd, { size: 22, weight: 800, fill: col });
    T(r, -290, 26, bd, { size: 19, weight: 600, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 7. Peaceful Handover 1509 ('peaceful') */
  const peaceCard = hstCard(d.fg, '**1485 → 1509 (24 YEARS OF SECURITY)**\nWhen Henry VII died in **1509**, his son **Henry VIII** inherited the crown without a single battle — his father’s real achievement!', { w: 670, size: 28, tab: 'RESULT: 1509', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });
  const peaceStamp = hstStamp(d.fg, 'PEACEFUL HANDOVER!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('bosworth') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('claim') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('unite') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rivals') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nobles') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('peaceful') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(warG, at('roses') + 0.06, end('roses') + 0.2, 775, 385);
  d.pop(bosG, at('bosworth') + 0.06, end('bosworth') + 0.2, 775, 385);
  d.pop(claimCard, at('claim') + 0.06, end('claim') + 0.2, 775, 365);
  d.pop(mergeG, at('unite') + 0.06, end('unite') + 0.2, 775, 385);
  d.pop(rivCmp, at('rivals') + 0.06, end('rivals') + 0.2, 775, 380);
  d.pop(ctrlG, at('nobles') + 0.06, end('nobles') + 0.2, 775, 385);
  d.pop(peaceCard, at('peaceful') + 0.06, end('peaceful') + 0.25, 775, 325);

  return t => {
    d.upd(t);
    bRows.forEach((r, i) => op(r, P(t, mid('bosworth', 0.10 + i * 0.28), 0.28, pop)));
    // Animated rose merge during 'unite'
    const mp = P(t, mid('unite', 0.22), 1.4, ease);
    const sep = lerp(185, 0, mp);
    tr(mRed, -sep, 4);
    tr(mWht, sep, 4);
    op(mRed, 1 - P(t, mid('unite', 0.45), 0.35, linear));
    op(mWht, 1 - P(t, mid('unite', 0.45), 0.35, linear));
    const tp = P(t, mid('unite', 0.42), 0.55, pop);
    op(mTudor, clamp(tp * 2));
    tr(mTudor, 0, 4, Math.max(0.01, 0.5 + 0.5 * tp));
    op(mCap, P(t, mid('unite', 0.50), 0.3, linear));

    cPillars.forEach((r, i) => op(r, P(t, mid('nobles', 0.08 + i * 0.28), 0.28, pop)));

    const stOn = t >= mid('peaceful', 0.52);
    op(peaceStamp, stOn ? 1 : 0);
    if (stOn) { tr(peaceStamp, 775, 555); peaceStamp.set(P(t, mid('peaceful', 0.52), 0.38, linear)); }
  };
});
