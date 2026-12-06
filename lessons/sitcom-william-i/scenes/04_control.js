/* Scene 4: Securing control — Castles & the Harrying of the North.
   Christmas Day 1066 coronation (few thousand Normans vs 1.5–2 million English),
   rebellions 1068–71, Showpiece custom SVG Motte-and-Bailey Castle Cutaway,
   stone keeps (White Tower), serious & respectful Harrying of the North (1069–70)
   with Orderic Vitalis provenance check, and Norman takeover of land by 1086. */
scene('control', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('quill'); d.who('scroll');

  // 1. Christmas Day 1066 & numbers problem
  const xmasCard = hstCard(d.fg, '**CROWNED CHRISTMAS DAY (25 DEC) 1066**\nHastings won the crown — **NOT** the country!\nA few thousand Norman soldiers had to hold **1.5 to 2 million** English people.', { w: 710, size: 27, tab: 'WESTMINSTER ABBEY', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  // 2. Five years of rebellions timeline
  const rebTl = hstTimeline(d.fg, 'FIVE YEARS OF ENGLISH REBELLIONS (1068–71)', [
    ['1068',    '**Exeter** (18 days) & **Edwin/Morcar** → castles'],
    ['1069',    '**North:** York/Durham + Edgar Ætheling + Danes'],
    ['1070–71', '**Hereward the Wake** at **Ely** (fell 1071)'],
  ], { w: 730, stroke: HST.crimson });

  // 3. SHOWPIECE: Custom SVG Motte-and-Bailey Castle Cutaway (spans motte + whycastle)
  const casG = G(d.fg);
  E('rect', { x: -365, y: -240, width: 730, height: 480, rx: 22, fill: 'rgba(18,14,30,0.97)', stroke: HST.gold, 'stroke-width': 4 }, casG);
  T(casG, 0, -200, 'MOTTE-AND-BAILEY CASTLE (SIDE CUTAWAY)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Sky backdrop inside frame
  E('rect', { x: -340, y: -175, width: 680, height: 335, rx: 14, fill: linGrad('#1E3A5F', '#0F172A', true), stroke: '#475569', 'stroke-width': 2.5 }, casG);
  // Ground + ditches
  E('rect', { x: -340, y: 105, width: 680, height: 55, fill: '#3F2E21' }, casG);
  // Left & right ditches (water/moat)
  E('polygon', { points: '-326,105 -316,136 -284,136 -274,105', fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 2.5 }, casG);
  E('polygon', { points: '274,105 284,136 316,136 326,105', fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 2.5 }, casG);
  T(casG, -300, 152, 'ditch', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(casG, 300, 152, 'ditch', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Motte (earth mound)
  const motteP = G(casG);
  E('polygon', { points: '-270,105 -186,-30 -94,-30 -10,105', fill: linGrad('#22C55E', '#15803D', true), stroke: '#86EFAC', 'stroke-width': 3 }, motteP);
  T(motteP, -140, 42, 'MOTTE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(motteP, -140, 68, '(earth mound)', { size: 18, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // Wooden Keep on top of motte
  const keepP = G(casG);
  E('rect', { x: -176, y: -116, width: 72, height: 86, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 3 }, keepP);
  [-176, -149, -122].forEach(bx => E('rect', { x: bx, y: -130, width: 18, height: 14, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 2.5 }, keepP));
  E('rect', { x: -148, y: -88, width: 16, height: 24, rx: 4, fill: '#1E293B' }, keepP);
  T(keepP, -140, -144, 'WOODEN KEEP (tower)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bridge from motte to bailey
  const bridgeP = G(casG);
  E('line', { x1: -94, y1: -26, x2: 18, y2: 46, stroke: '#F59E0B', 'stroke-width': 8, 'stroke-linecap': 'round' }, bridgeP);
  T(bridgeP, -22, -6, 'bridge', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bailey (fenced yard with palisade, hall, stables)
  const baileyP = G(casG);
  // Palisade fence posts
  for (let px = 14; px <= 268; px += 18) {
    E('line', { x1: px, y1: 30, x2: px, y2: 105, stroke: '#D97706', 'stroke-width': 5 }, baileyP);
  }
  E('line', { x1: 12, y1: 42, x2: 270, y2: 42, stroke: '#FDE68A', 'stroke-width': 3.5 }, baileyP);
  T(baileyP, 142, 16, 'PALISADE (wooden fence)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Hall
  E('rect', { x: 36, y: 58, width: 92, height: 47, fill: '#3B82F6', stroke: '#BFDBFE', 'stroke-width': 2.5 }, baileyP);
  E('polygon', { points: '30,58 82,36 134,58', fill: '#1D4ED8', stroke: '#BFDBFE', 'stroke-width': 2.5 }, baileyP);
  T(baileyP, 82, 89, 'Hall', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Stables
  E('rect', { x: 148, y: 68, width: 102, height: 37, fill: '#BE123C', stroke: '#FECDD3', 'stroke-width': 2.5 }, baileyP);
  T(baileyP, 199, 93, 'Stables', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(baileyP, 130, 138, 'BAILEY: soldiers, horses & stores', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Stone keep badge for 'whycastle'
  const stoneChip = chip(casG, 'Fast (forced labour) · Hundreds built · Later stone (White Tower)', { size: 18, h: 40, fill: '#4C1D95', stroke: HST.gold, color: '#FFE45C' });
  tr(stoneChip, 0, 202);

  // 4. SERIOUS & RESPECTFUL: Harrying of the North (1069–70)
  const harryCard = hstCard(d.fg, '**THE HARRYING OF THE NORTH (1069–70)**\nAfter the northern rising, William’s soldiers deliberately destroyed **villages, crops, animals, and ploughs**, mainly across **Yorkshire**.\nWith food and farms gone, thousands starved — a deliberate attack on civilians.', { w: 720, size: 26, tab: 'WINTER 1069–70', tabCol: '#7F1D1D', stroke: '#F87171', boldFill: '#FCA5A5' });

  // 5. Orderic Vitalis provenance check + 1086 Domesday corroboration
  const ordCard = hstCard(d.fg, '**CHECKING THE EVIDENCE: ORDERIC VITALIS**\n• Monk writing **50–60 years later**: claimed **over 100,000** died and wrote he could not praise William for this cruelty.\n• **Historians’ view:** Exact figure can’t be checked (may be too high) — yet in **1086** Domesday still marked many Yorkshire villages **“waste”**.', { w: 720, size: 24, tab: 'PROVENANCE & CORROBORATION', tabCol: '#92400E', stroke: HST.gold, boldFill: '#FFE45C' });

  // 6. Land transfer by 1086
  const landCard = hstCard(d.fg, '**NEW LANDOWNERS BY 1086**\nAs rebel English earls and **thegns** lost land or died, William gave their estates to loyal **Norman** followers.\nBy **1086**, only a tiny share of England’s land stayed in English hands.', { w: 700, size: 27, tab: 'ELITE REPLACED', tabCol: '#1E3A8A', stroke: HST.sky, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { tick: { x: 225, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('rebels') - 0.05, { set: 'stage', cast: { ms_patel: { x: 215, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('motte') - 0.05, { set: 'stage', cast: { arjun: { x: 210, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('whycastle') - 0.05, { set: 'stage', cast: { quill: { x: 215, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('harry') - 0.05, { set: 'stage', cast: { ms_patel: { x: 215, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('orderic') - 0.05, { conf: 'scroll', cast: { scroll: { x: 235, y: 460, s: 0.98, mood: 'sad' } } })
    .shot(at('land') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(xmasCard, at('xmas') + 0.05, end('xmas') + 0.15, 775, 365);
  d.pop(rebTl, at('rebels') + 0.05, end('rebels') + 0.15, 780, 380);
  d.pop(casG, at('motte') + 0.05, end('whycastle') + 0.15, 780, 385);
  d.pop(harryCard, at('harry') + 0.05, end('harry') + 0.15, 780, 370);
  d.pop(ordCard, at('orderic') + 0.05, end('orderic') + 0.15, 780, 380);
  d.pop(landCard, at('land') + 0.05, end('land') + 0.25, 780, 370);

  return t => {
    d.upd(t);
    rebTl.step(1 + 2.3 * P(t, at('rebels') + 0.15, Math.max(2.0, end('rebels') - at('rebels') - 0.35), linear));
    // Castle builds piece by piece on 'motte'
    op(motteP, P(t, at('motte') + 0.08, 0.4, pop));
    op(keepP, P(t, mid('motte', 0.28), 0.4, pop));
    op(bridgeP, P(t, mid('motte', 0.5), 0.35, pop));
    op(baileyP, P(t, mid('motte', 0.62), 0.45, pop));
    op(stoneChip, P(t, at('whycastle') + 0.1, 0.45, pop));
  };
});
