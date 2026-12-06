/* Scene 3: 1789 — the year everything changed.
   Showpiece: Custom SVG Declaration of the Rights of Man Parchment (26 Aug 1789, Tricolour cockade +
   verbatim Article 1) + Estates-General Voting Clash + Bastille 7-Prisoner Reality Panel +
   animated 1789 May-October Timeline (Every Tired Baker Gets Flour Delivered Weekly). */
scene('uprising', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. Estates-General Voting Clash ('vote') */
  const voteCard = hstCompare(d.fg,
    { title: 'VOTE BY ESTATE', body: '1st Estate (1) + 2nd Estate (1) outvote the 3rd Estate **2 to 1** every time!', col: HST.crimson },
    { title: 'VOTE BY HEAD', body: 'Every deputy gets 1 vote: the **Third Estate** had about as many deputies as both combined!', col: HST.emerald },
    { w: 700 }
  );
  const voteTop = chip(d.fg, '5 MAY 1789 · ESTATES-GENERAL OPENS AT VERSAILLES', { size: 22, fill: '#1E1B4B', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 2. National Assembly & Tennis Court Oath ('oath') */
  const oathCard = hstCard(d.fg, '**17 JUNE 1789 · NATIONAL ASSEMBLY**\nThird Estate claims to speak for the **whole nation**, not the king.\n\n**20 JUNE 1789 · TENNIS COURT OATH**\nLocked out of their hall, deputies swear in an indoor tennis court **not to separate until France has a constitution**!', { w: 690, size: 25, tab: 'POLITICAL BREAKTHROUGH', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 3. Storming of the Bastille Fact Panel ('bastille') */
  const bastG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.crimson, 'stroke-width': 4 }, bastG);
  T(bastG, 0, -186, '14 JULY 1789 · STORMING OF THE BASTILLE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Trigger strip
  E('rect', { x: -318, y: -158, width: 636, height: 74, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: HST.amber, 'stroke-width': 2.5 }, bastG);
  T(bastG, 0, -126, 'King ringed Paris with troops & sacked popular minister **Necker**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bastG, 0, -98, 'Parisians feared an attack — and needed **GUNPOWDER**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FCA5A5', font: FB });
  // Stylized Bastille towers on left
  const tw = G(bastG); tr(tw, -192, 34);
  E('rect', { x: -96, y: -56, width: 192, height: 118, rx: 6, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, tw);
  [-74, -22, 22, 74].forEach(bx => {
    E('rect', { x: bx - 18, y: -88, width: 36, height: 150, rx: 5, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, tw);
    E('rect', { x: bx - 18, y: -96, width: 12, height: 12, fill: '#94A3B8' }, tw);
    E('rect', { x: bx + 6, y: -96, width: 12, height: 12, fill: '#94A3B8' }, tw);
  });
  E('path', { d: 'M-22,62 L-22,12 A22,22 0 0 1 22,12 L22,62 Z', fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, tw);
  T(tw, 0, 96, '~100 attackers died', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Reality card on right
  E('rect', { x: -48, y: -62, width: 366, height: 198, rx: 14, fill: '#3B1124', stroke: HST.rose, 'stroke-width': 3 }, bastG);
  T(bastG, 135, -24, 'ONLY 7 PRISONERS INSIDE:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bastG, 135, 14, '• 4 forgers', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bastG, 135, 46, '• 2 men thought mentally ill', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bastG, 135, 78, '• 1 nobleman (family request)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bastG, 135, 116, 'Zero political prisoners freed!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(bastG, 0, 186, 'Why it mattered: **gunpowder** + **symbol** of royal tyranny!', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C' });

  /* 4. Significance, Great Fear & 4 August ('symbol') */
  const symCard = hstCard(d.fg, '**WHY THE BASTILLE WAS HUGE**\n• Louis lost control of Paris, recalled **Necker** & wore the **cockade**\n• **Great Fear (late Jul–Aug):** peasants burned feudal records in châteaux\n• **4 August 1789:** Assembly **abolished feudal privileges** in one night!\n• **14 July** is France’s national day (since 1880)', { w: 700, size: 24, tab: 'CONSEQUENCES & SYMBOL', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 5. Showpiece: Custom SVG Declaration of the Rights of Man Parchment ('decl' + 'infer') */
  const declG = G(d.fg);
  // Parchment shadow + rolled parchment body
  E('rect', { x: -340, y: -206, width: 688, height: 422, rx: 18, fill: '#000000', opacity: 0.30 }, declG);
  E('rect', { x: -346, y: -214, width: 692, height: 420, rx: 16, fill: linGrad('#FEF9EC', '#F3E3B8', true), stroke: '#92400E', 'stroke-width': 5 }, declG);
  // Rolled wooden rods top & bottom
  E('rect', { x: -362, y: -228, width: 724, height: 24, rx: 12, fill: '#B45309', stroke: '#451A03', 'stroke-width': 3.5 }, declG);
  E('rect', { x: -362, y: 194, width: 724, height: 24, rx: 12, fill: '#B45309', stroke: '#451A03', 'stroke-width': 3.5 }, declG);
  // Tricolour cockade rosette top-left
  const ck = G(declG); tr(ck, -284, -152);
  E('circle', { r: 30, fill: '#DC2626', stroke: '#1E293B', 'stroke-width': 2.5 }, ck);
  E('circle', { r: 20, fill: '#F8FAFC' }, ck);
  E('circle', { r: 10, fill: '#1D4ED8' }, ck);
  T(declG, 24, -162, 'DECLARATION OF THE RIGHTS OF MAN', { size: 23, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  T(declG, 24, -132, 'AND OF THE CITIZEN · 26 AUGUST 1789', { size: 19, weight: 800, anchor: 'middle', fill: '#92400E', font: FB });
  E('line', { x1: -230, y1: -114, x2: 295, y2: -114, stroke: '#B45309', 'stroke-width': 2.5 }, declG);
  // Verbatim Article 1 box
  E('rect', { x: -310, y: -96, width: 620, height: 158, rx: 12, fill: 'rgba(180,83,9,0.10)', stroke: '#B45309', 'stroke-width': 2 }, declG);
  T(declG, -288, -62, 'ARTICLE 1 (VERBATIM):', { size: 18, weight: 800, fill: '#991B1B' });
  T(declG, 0, -20, '“Men are born and remain **free and equal in rights**.', { size: 23, weight: 700, anchor: 'middle', fill: '#1E293B', boldFill: '#B91C1C', font: FB });
  T(declG, 0, 14, 'Social distinctions may be founded only', { size: 23, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(declG, 0, 46, 'upon **the general good**.”', { size: 23, weight: 700, anchor: 'middle', fill: '#1E293B', boldFill: '#1D4ED8', font: FB });
  // Natural rights chips along bottom of parchment
  const nrChips = [
    ['Liberty', -244, 122],
    ['Property', -110, 124],
    ['Security', 26, 124],
    ['Presumed innocent', 202, 206],
  ];
  nrChips.forEach(([lbl, cx, cw]) => {
    E('rect', { x: cx - cw / 2, y: 92, width: cw, height: 42, rx: 10, fill: '#1E1B4B', stroke: '#B45309', 'stroke-width': 2 }, declG);
    T(declG, cx, 119, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  T(declG, 0, 170, 'Sovereignty belongs to the **nation**, not the king!', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F', boldFill: '#991B1B', font: FB });

  /* Inference overlay banner during 'infer' */
  const inferCard = hstCard(d.fg, '**SOURCE INFERENCE (“THIS SUGGESTS…”)**\n• **“Equal in rights”** → rejects privilege by birth (Three Estates)\n• **“Only upon the general good”** → rank must serve society!', { w: 700, size: 24, tab: 'MODEL ANSWER FRAME', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 6. Full 1789 Timeline + Women's March + Mnemonic ('march') */
  const tl1789 = hstTimeline(d.fg, '1789: EVERY TIRED BAKER GETS FLOUR…', [
    ['5 May', '**E**states-General opens at Versailles'],
    ['20 Jun', '**T**ennis Court Oath (National Assembly)'],
    ['14 Jul', '**B**astille stormed → **G**reat Fear'],
    ['Aug 89', '**F**eudal dues end · **D**eclaration (26 Aug)'],
    ['Oct 89', '**W**omen’s March → **Constitutional monarchy**'],
  ], { w: 716, stroke: HST.gold });
  const lrChip = chip(d.fg, 'Hook: …Delivered Weekly · Seating gave political LEFT & RIGHT!', { size: 20, fill: '#1E3A8A', stroke: HST.sky, sw: 3, color: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('oath') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bastille') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('symbol') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('decl') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('infer') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('march') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(voteTop, at('vote') + 0.04, end('vote') + 0.2, 775, 165);
  d.pop(voteCard, at('vote') + 0.08, end('vote') + 0.2, 775, 395);
  d.pop(oathCard, at('oath') + 0.06, end('oath') + 0.2, 775, 365);
  d.pop(bastG, at('bastille') + 0.06, end('bastille') + 0.2, 775, 385);
  d.pop(symCard, at('symbol') + 0.06, end('symbol') + 0.2, 775, 365);
  d.pop(inferCard, at('infer') + 0.06, end('infer') + 0.2, 775, 565);
  d.pop(tl1789, at('march') + 0.06, end('march') + 0.25, 775, 360);
  d.pop(lrChip, mid('march', 0.62), end('march') + 0.25, 775, 632);

  return t => {
    d.upd(t);
    // Declaration parchment stays up across decl + infer (shifts up slightly for infer card!)
    const dVis = win(t, at('decl') - 0.05, end('infer') + 0.22, 0.22);
    op(declG, dVis);
    if (dVis > 0) {
      const sh = P(t, at('infer') - 0.05, 0.45, ease);
      tr(declG, 775, lerp(385, 258, sh), lerp(0.95, 0.74, sh));
    }
    tl1789.step(1 + 4.8 * P(t, at('march') + 0.06, Math.max(0.6, (end('march') - at('march')) * 0.55), linear));
  };
});
