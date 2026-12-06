/* Scene 5: The feudal system and the Domesday Book.
   Land-for-loyalty puzzle, Showpiece custom SVG Feudal System Pyramid
   (Kings Build Knights' Villages + animated Land ↓ / Service ↑ arrows),
   Oath of fealty & Oath of Salisbury (1086), Domesday survey (Christmas 1085 / 1086),
   verbatim Anglo-Saxon Chronicle (1085) quote, 2-mark inference, and 4 purposes. */
scene('feudal', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  // 1. Problem framing
  const probCard = hstCard(d.fg, '**WILLIAM’S POST-CONQUEST PUZZLE**\nLittle cash, no system of wages — yet William claimed **ALL the land**!\nHis bargain of **land in return for loyalty & service** is what later historians call the **feudal system**.', { w: 710, size: 26, tab: 'LAND = POWER', tabCol: '#6D28D9', stroke: HST.gold, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Custom SVG Feudal System Pyramid (spans pyramid + fealty)
  const pyrG = G(d.fg);
  E('rect', { x: -370, y: -250, width: 740, height: 500, rx: 22, fill: 'rgba(18,14,30,0.97)', stroke: HST.gold, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -210, 'FEUDAL PYRAMID · KINGS BUILD KNIGHTS’ VILLAGES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Four stacked trapezoids on left-centre (cx = -120)
  const t1 = G(pyrG);
  E('polygon', { points: '-120,-172 -68,-95 -172,-95', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, t1);
  T(t1, -120, -110, 'KING', { size: 21, weight: 800, anchor: 'middle', fill: '#1E1B4B' });
  T(t1, 40, -135, 'Owns all land; grants estates', { size: 20, weight: 700, fill: '#FDE68A', font: FB });

  const t2 = G(pyrG);
  E('polygon', { points: '-172,-95 -68,-95 -20,-12 -220,-12', fill: '#6366F1', stroke: '#E0E7FF', 'stroke-width': 3 }, t2);
  T(t2, -120, -56, 'TENANTS-IN-CHIEF', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(t2, -120, -32, '(Barons & bishops)', { size: 15, weight: 700, anchor: 'middle', fill: '#E0E7FF', font: FB });
  T(t2, 40, -58, 'Scattered estates → loyalty,', { size: 20, weight: 700, fill: '#E0E7FF', font: FB });
  T(t2, 40, -32, 'advice & agreed knights', { size: 20, weight: 700, fill: '#E0E7FF', font: FB });

  const t3 = G(pyrG);
  E('polygon', { points: '-220,-12 -20,-12 24,72 -264,72', fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 3 }, t3);
  T(t3, -120, 36, 'KNIGHTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(t3, 52, 24, 'Manors → military service', { size: 20, weight: 700, fill: '#BAE6FD', font: FB });
  T(t3, 52, 50, '(usually ~40 days a year)', { size: 20, weight: 700, fill: '#BAE6FD', font: FB });

  const t4 = G(pyrG);
  E('polygon', { points: '-264,72 24,72 68,156 -308,156', fill: '#15803D', stroke: '#BBF7D0', 'stroke-width': 3 }, t4);
  T(t4, -120, 114, 'VILLEINS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(t4, -120, 140, '(Unfree peasants)', { size: 18, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(t4, 84, 108, 'Strip & protection → farm', { size: 19, weight: 700, fill: '#BBF7D0', font: FB });
  T(t4, 84, 134, 'land; can’t leave freely', { size: 19, weight: 700, fill: '#BBF7D0', font: FB });

  // Vertical side arrows on far left (-342 Land ↓, -306 Service ↑)
  const arrLand = arrow(pyrG, -342, -142, -342, 128, { color: '#FFE45C', width: 5, head: 14 });
  T(pyrG, -342, 150, 'LAND', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const arrServ = arrow(pyrG, -304, 128, -304, -142, { color: '#56D69B', width: 5, head: 14 });
  T(pyrG, -304, -160, 'LOYALTY', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Oath of fealty + Salisbury 1086 bar along bottom of pyramid panel
  const fealtyChip = chip(pyrG, 'Oath of fealty + Salisbury (1086) · Later label; real life messier', { size: 18, h: 42, fill: '#4C1D95', stroke: HST.gold, color: '#FFE45C' });
  tr(fealtyChip, 0, 206);

  // 3. Domesday survey facts panel
  const domeCard = hstCard(d.fg, '**THE DOMESDAY SURVEY (1085–86)**\n• Ordered **Christmas 1085** at **Gloucester** (Danish threat); carried out **1086**\n• Recorded ~**13,000** places: landholders (1066 & 1086), values, ploughs, mills, woods\n• **Not** a full head-count census — omitted **London, Winchester & far north**', { w: 725, size: 24, tab: '1086 — NOT 1066!', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  // 4. Verbatim Anglo-Saxon Chronicle (1085) quote
  const quoteBox = hstQuote(d.fg, {
    w: 720, size: 25,
    text: '…there was no single hide nor a yard of land, nor indeed … one ox nor one cow nor one pig which was left out, and not put down in his record.',
    who: 'Anglo-Saxon Chronicle',
    when: '1085 entry (modern trans.)',
  });

  // 5. 2-mark inference card
  const inferCard = hstCard(d.fg, '**2-MARK INFERENCE MODEL**\nWhy list tiny details — “one ox nor one cow nor one pig”?\n**This suggests** English monks deeply resented how **thorough and intrusive** the Norman survey felt — a symbol of foreign control and tax!', { w: 710, size: 26, tab: 'INFERENCE SKILL', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  // 6. Four purposes + Judgement Day nickname
  const purpCard = hstCard(d.fg, '**FOUR PURPOSES OF DOMESDAY**\n**1.** Work out land tax (**geld**)    **2.** Check resources for **defence**\n**3.** Settle **land disputes**    **4.** Record **Norman ownership** in law\nNicknamed **“Domesday”** after Judgement Day: **no appeals!**', { w: 720, size: 25, tab: 'KNOWLEDGE = POWER', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pyramid') - 0.05, { set: 'stage', cast: { arjun: { x: 210, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('fealty') - 0.05, { set: 'stage', cast: { scroll: { x: 215, y: 465, s: 0.92, mood: 'smug' } } })
    .shot(at('domesday') - 0.05, { set: 'stage', cast: { tick: { x: 220, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 235, y: 460, s: 0.98, mood: 'neutral' } } })
    .shot(at('infer') - 0.05, { conf: 'arjun', cast: { arjun: { x: 235, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('purpose') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(probCard, at('problem') + 0.05, end('problem') + 0.15, 775, 365);
  d.pop(pyrG, at('pyramid') + 0.05, end('fealty') + 0.15, 780, 390);
  d.pop(domeCard, at('domesday') + 0.05, end('domesday') + 0.15, 780, 375);
  d.pop(quoteBox, at('quote') + 0.05, end('quote') + 0.15, 780, 375);
  d.pop(inferCard, at('infer') + 0.05, end('infer') + 0.15, 780, 375);
  d.pop(purpCard, at('purpose') + 0.05, end('purpose') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    [t1, t2, t3, t4].forEach((tier, i) => op(tier, P(t, mid('pyramid', 0.05 + i * 0.2), 0.35, pop)));
    arrLand.set(P(t, mid('pyramid', 0.15), 0.6, ease));
    arrServ.set(P(t, mid('pyramid', 0.45), 0.6, ease));
    op(fealtyChip, P(t, at('fealty') + 0.1, 0.4, pop));
  };
});
