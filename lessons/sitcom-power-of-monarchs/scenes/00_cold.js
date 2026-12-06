/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his absurd "One-Ticket Crown Machine" promising 20 years of rule from any single button;
   Arjun, Tick, and Scroll demolish all three buttons with William I, Edgar Ætheling, John, and Henry VIII;
   Ms Patel launches the Term 1 enquiry; Archive Fever Ep 5 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 5: How Did Monarchs Gain and Keep Power?'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's "ONE-TICKET CROWN MACHINE" */
  const machG = G(d.fg);
  E('rect', { x: -340, y: -235, width: 680, height: 470, rx: 24, fill: '#2B1B3D', stroke: HST.gold, 'stroke-width': 6 }, machG);
  E('rect', { x: -318, y: -215, width: 636, height: 64, rx: 14, fill: '#7F1D1D', stroke: '#FFE45C', 'stroke-width': 3 }, machG);
  // tiny golden crown icon on header
  E('polygon', { points: '-292,-169 -298,-196 -282,-182 -272,-200 -262,-182 -246,-196 -252,-169', fill: '#FFE45C', stroke: '#451A03', 'stroke-width': 2 }, machG);
  T(machG, 14, -173, 'ONE-TICKET CROWN MACHINE!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkBtn = (cx, title, sub, fill, stroke) => {
    const b = G(machG); tr(b, cx, -18);
    E('rect', { x: -96, y: -112, width: 192, height: 224, rx: 18, fill: '#1A1128', stroke, 'stroke-width': 3.5 }, b);
    E('circle', { cx: 0, cy: -34, r: 52, fill: ball(fill, '#1E1B4B'), stroke: '#FFFFFF', 'stroke-width': 3.5 }, b);
    T(b, 0, -24, 'PRESS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 52, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(b, 0, 82, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    const xMark = cross(b, 48, '#EF4444'); tr(xMark, 0, -10);
    b.xMark = xMark;
    return b;
  };

  const b1 = mkBtn(-212, '1. SWORD', 'Win 1 battle!', '#DC2626', '#F87171');
  const b2 = mkBtn(0,    '2. BLOOD', 'Royal family!', '#0284C7', '#38BDF8');
  const b3 = mkBtn(212,  '3. GOD',   'Claim favour!', '#7C3AED', '#A78BFA');

  // Dispenser slot at bottom
  E('rect', { x: -295, y: 122, width: 590, height: 84, rx: 16, fill: '#120B1F', stroke: '#F59E0B', 'stroke-width': 3 }, machG);
  T(machG, 0, 156, 'GUARANTEED 20-YEAR REIGN FROM ONE TICKET!', { size: 21, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(machG, 0, 188, '(Patent pending — by Quill)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const noStamp = hstStamp(d.fg, 'NO SINGLE TICKET!', '#EF4444');

  const bloodCard = hstCard(d.fg, '**ROYAL BLOOD ALONE FAILS!**\n• **1066:** Edgar Ætheling had royal blood, **zero army**.\n• **1199:** **John** took the crown ahead of his nephew **Arthur**!', { w: 640, size: 27, tab: 'BLOOD CHECK', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });
  const godCard = hstCard(d.fg, '**EVEN SACRED KINGS FACED LIMITS!**\n• **1215:** Barons forced John to accept **Magna Carta**.\n• **1525:** Taxpayers forced **Henry VIII** to drop a tax!', { w: 640, size: 27, tab: 'LIMIT CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const patelCard = hstCard(d.fg, '**TERM 1 BIG ENQUIRY:**\n**Under what circumstances did kings rise to power?**\nComparing **William I (1066)** · **John (1199)** · **Henry VIII (1509)**', { w: 680, size: 27, tab: 'THREE CASE STUDIES', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**6 BIG IDEAS IN THIS EPISODE:**\n**1.** Legitimacy   **2.** Tools of control   **3.** Limits on power\n**4.** Three kings   **5.** Beyond England   **6.** Enquiry essay', { w: 680, size: 27, tab: 'YOUR ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('machine') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('sword') - 0.05, { set: 'room', cast: { arjun: { x: 210, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('blood') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.06, mood: 'shock', sweat: 1 } } })
    .shot(at('god') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('patel') - 0.05, { set: 'room', cast: { ms_patel: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('machine') + 0.1, 2.8);
  d.lower('arjun', at('sword') + 0.1, 2.8);
  d.lower('tick', at('blood') + 0.1, 2.8);
  d.lower('scroll', at('god') + 0.1, 2.8);
  d.lower('ms_patel', at('patel') + 0.1, 2.8);
  d.shake(at('sword') + 0.12, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(bloodCard, at('blood') + 0.06, end('blood') + 0.2, 785, 365);
  d.pop(godCard, at('god') + 0.06, end('god') + 0.2, 785, 365);
  d.pop(patelCard, at('patel') + 0.06, end('patel') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.06, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const mVis = win(t, at('machine') - 0.05, end('sword') + 0.22, 0.22);
    op(machG, mVis);
    if (mVis > 0) {
      tr(machG, 775, 380, 0.96);
      op(b1.xMark, P(t, mid('sword', 0.18), 0.25, pop));
      op(b2.xMark, P(t, mid('sword', 0.46), 0.25, pop));
      op(b3.xMark, P(t, mid('sword', 0.68), 0.25, pop));
    }
    const stOn = t >= mid('sword', 0.35) && t <= end('sword') + 0.2;
    op(noStamp, stOn ? 1 : 0);
    if (stOn) { tr(noStamp, 775, 130); noStamp.set(P(t, mid('sword', 0.35), 0.38, linear)); }
  };
});
