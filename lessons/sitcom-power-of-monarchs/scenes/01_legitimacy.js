/* Scene 1: Claims to the throne — what made a king legitimate?
   Showpiece: Custom SVG "Two Things Every King Needed" flow diagram (5 sources -> Legitimacy + Power -> Secure Throne),
   1199 Succession Fork (John vs Arthur of Brittany), William's Stacked Claims Checklist, Divine Right myth-buster,
   and 1066 -> 2023 Coronation Anointing continuity card. */
scene('legitimacy', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Legitimacy vs Power ('def') */
  const defCmp = hstCompare(d.fg,
    { title: 'LEGITIMACY', body: 'Accepted as the **rightful** ruler.\n**1066:** Edgar Ætheling had royal blood, **no army**.', col: HST.sky },
    { title: 'POWER', body: 'Force & money to make people **obey**.\n**1066:** William had a superb army, weak blood link.', col: HST.gold },
    { w: 700 });

  /* 2. Why legitimacy mattered ('why') */
  const whyCard = hstCard(d.fg, '**WHY LEGITIMACY MATTERED**\n• No police force & no standing army!\n• Kings relied on **nobles choosing to obey** — bringing knights and taxes.\n• Legitimacy made obedience a **duty**, cheaper and safer than constant war.', { w: 670, size: 27, tab: 'THE BIG REASON', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 3. Showpiece: Five Sources Flow Diagram ('five') */
  const flowG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -198, 'FIVE SOURCES OF LEGITIMACY', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -178, width: 656, height: 42, rx: 12, fill: '#3B1D5E', stroke: HST.violet, 'stroke-width': 2.5 }, flowG);
  T(flowG, 0, -150, 'Born, Chosen, Conquered, Crowned — by God’s will', { size: 21, weight: 800, anchor: 'middle', fill: '#FEF3C7' });

  const srcs = [
    ['1. Blood (inheritance)', HST.sky, -98],
    ['2. Chosen (nobles / Witan)', HST.sky, -38],
    ['3. Church & coronation', HST.sky, 22],
    ['4. Divine Right (idea)', HST.violet, 82],
    ['5. Conquest (the sword)', HST.rose, 142],
  ];
  const srcEls = srcs.map(([lbl, col, y]) => {
    const r = G(flowG); tr(r, -200, y);
    E('rect', { x: -130, y: -23, width: 260, height: 46, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, 0, 7, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return r;
  });

  // Middle boxes: LEGITIMACY & POWER
  E('rect', { x: -18, y: -76, width: 170, height: 100, rx: 14, fill: '#0C4A6E', stroke: HST.sky, 'stroke-width': 3.5 }, flowG);
  T(flowG, 67, -34, 'LEGITIMACY', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(flowG, 67, -4, 'Right to rule', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -18, y: 88, width: 170, height: 96, rx: 14, fill: '#78350F', stroke: HST.gold, 'stroke-width': 3.5 }, flowG);
  T(flowG, 67, 130, 'POWER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flowG, 67, 158, 'Force to rule', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right box: SECURE THRONE
  const thrBox = G(flowG);
  E('rect', { x: 188, y: -6, width: 146, height: 112, rx: 16, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 4 }, thrBox);
  T(thrBox, 261, 42, 'SECURE', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(thrBox, 261, 74, 'THRONE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const flowArrs = [
    arrow(flowG, -70, -98, -22, -46, { color: HST.sky, width: 3.5, head: 11 }),
    arrow(flowG, -70, -38, -22, -32, { color: HST.sky, width: 3.5, head: 11 }),
    arrow(flowG, -70, 22, -22, -16, { color: HST.sky, width: 3.5, head: 11 }),
    arrow(flowG, -70, 82, -22, 0, { color: HST.violet, width: 3.5, head: 11 }),
    arrow(flowG, -70, 142, -22, 136, { color: HST.rose, width: 3.5, head: 11 }),
    arrow(flowG, 152, -26, 186, 30, { color: HST.emerald, width: 4.5, head: 13 }),
    arrow(flowG, 152, 136, 186, 74, { color: HST.emerald, width: 4.5, head: 13 }),
  ];
  T(flowG, 0, 218, 'A claim was an argument — kings needed BOTH legitimacy and power!', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 4. Primogeniture & Witan ('primo') */
  const primoCard = hstCard(d.fg, '**RULES WERE FLEXIBLE, NOT FIXED!**\n• **Primogeniture:** custom that the eldest son inherits.\n• **Witan:** Anglo-Saxon council of leading nobles and churchmen.\n• **Jan 1066:** the Witan chose **Harold Godwinson**!', { w: 670, size: 27, tab: 'FLEXIBLE RULES', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 5. Custom SVG 1199 Succession Fork ('john') */
  const forkG = G(d.fg);
  E('rect', { x: -348, y: -228, width: 696, height: 456, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, forkG);
  T(forkG, 0, -182, '1199 SUCCESSION FORK: WHO GETS THE CROWN?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -190, y: -154, width: 380, height: 64, rx: 14, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 3 }, forkG);
  T(forkG, 0, -114, 'Richard I dies (April 1199, no son)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const fArrL = arrow(forkG, -90, -88, -165, -26, { color: HST.rose, width: 4.5, head: 13 });
  const fArrR = arrow(forkG, 90, -88, 165, -26, { color: HST.emerald, width: 4.5, head: 13 });

  // Left: Arthur
  E('rect', { x: -318, y: -22, width: 294, height: 204, rx: 16, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3.5 }, forkG);
  T(forkG, -171, 18, 'ARTHUR OF BRITTANY', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(forkG, -171, 52, 'Age 12 · Geoffrey’s son', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(forkG, -171, 86, 'Strict primogeniture claim', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(forkG, -171, 120, 'Backed by Philip II of France', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(forkG, -171, 158, 'PASSED OVER', { size: 20, weight: 800, anchor: 'middle', fill: '#F87171' });

  // Right: John
  E('rect', { x: 24, y: -22, width: 294, height: 204, rx: 16, fill: '#14532D', stroke: HST.emerald, 'stroke-width': 3.5 }, forkG);
  T(forkG, 171, 18, 'KING JOHN', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(forkG, 171, 52, 'Richard’s adult brother', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(forkG, 171, 86, 'On the spot & accepted', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(forkG, 171, 120, 'Crowned by Hubert Walter', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(forkG, 171, 158, 'CROWNED 27 MAY 1199', { size: 20, weight: 800, anchor: 'middle', fill: '#4ADE80' });

  /* 6. Stacking Claims Checklist ('stack') */
  const stackG = G(d.fg);
  E('rect', { x: -350, y: -236, width: 700, height: 472, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, stackG);
  T(stackG, 0, -190, 'WILLIAM STACKS HIS CLAIMS (NO USURPER!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sRows = [
    ['1. Edward’s promise', 'Claimed Edward the Confessor named him heir'],
    ['2. Harold’s 1064 oath', 'Claimed Harold swore to support William'],
    ['3. Papal backing', 'Pope’s banner framed invasion as a holy cause'],
    ['4. Hastings (14 Oct 1066)', 'Victory by the sword — seen as God’s verdict'],
    ['5. Christmas Day 1066', 'Crowned at Westminster Abbey by Archbishop Ealdred (after Berkhamsted)'],
  ].map(([t1, t2], i) => {
    const r = G(stackG); tr(r, 0, -132 + i * 76);
    E('rect', { x: -322, y: -32, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: i === 4 ? HST.emerald : HST.gold, 'stroke-width': 2.5 }, r);
    tr(tick(r, 14, HST.emerald), -294, 0);
    T(r, -264, -5, t1, { size: 20, weight: 800, fill: '#FFE45C' });
    T(r, -264, 20, t2, { size: 17, weight: 600, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 7. Divine Right Myth Buster ('divine') */
  const divCard = hstCard(d.fg, '**DIVINE RIGHT OF KINGS**\n• Kings appointed by God, answering to God alone.\n• **NOT a medieval law!** Set out most fully around **1600** by **James VI and I** (King of England from **1603**).\n• Medieval kings still swore a coronation oath!', { w: 670, size: 26, tab: 'MYTH BUSTER', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const divStamp = hstStamp(d.fg, 'IDEA, NOT LAW!', '#EF4444');

  /* 8. Anointing Continuity 1066 -> 2023 ('anoint') */
  const anCard = hstCard(d.fg, '**SACRED ANOINTING: 1066 → 2023**\n• Blessing a new monarch with **holy oil** turned a man into a sacred king.\n• **25 Dec 1066:** William I anointed in Westminster Abbey.\n• **6 May 2023:** **King Charles III** anointed in the exact same ceremony!', { w: 670, size: 27, tab: 'LIVING HISTORY', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('five') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('primo') - 0.05, { set: 'room', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('john') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('stack') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('divine') - 0.05, { conf: 'ms_patel', cast: { ms_patel: { x: 265, y: 455, s: 1.04, mood: 'neutral' } } })
    .shot(at('anoint') - 0.05, { set: 'room', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(defCmp, at('def') + 0.06, end('def') + 0.2, 775, 375);
  d.pop(whyCard, at('why') + 0.06, end('why') + 0.2, 785, 365);
  d.pop(flowG, at('five') + 0.06, end('five') + 0.2, 775, 385);
  d.pop(primoCard, at('primo') + 0.06, end('primo') + 0.2, 775, 365);
  d.pop(forkG, at('john') + 0.06, end('john') + 0.2, 775, 385);
  d.pop(stackG, at('stack') + 0.06, end('stack') + 0.2, 775, 385);
  d.pop(divCard, at('divine') + 0.06, end('divine') + 0.2, 785, 345);
  d.pop(anCard, at('anoint') + 0.06, end('anoint') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    srcEls.forEach((r, i) => op(r, P(t, mid('five', 0.08 + i * 0.14), 0.28, pop)));
    flowArrs.forEach((a, i) => a.set(P(t, mid('five', 0.14 + i * 0.09), 0.35, easeOut)));
    op(thrBox, P(t, mid('five', 0.65), 0.3, pop));
    fArrL.set(P(t, mid('john', 0.18), 0.4, easeOut));
    fArrR.set(P(t, mid('john', 0.52), 0.4, easeOut));
    sRows.forEach((r, i) => op(r, P(t, mid('stack', 0.08 + i * 0.16), 0.25, pop)));
    const ds = t >= mid('divine', 0.48) && t <= end('divine') + 0.2;
    op(divStamp, ds ? 1 : 0);
    if (ds) { tr(divStamp, 785, 575); divStamp.set(P(t, mid('divine', 0.48), 0.38, linear)); }
  };
});
