/* Scene 6: Wives, image and royal power (Section 6).
   Showpiece 1: Custom SVG Six Marriages Drawn to Scale (1509–1547) showing 24 yrs vs 14 yrs + 3 children.
   Showpiece 2: Custom SVG Tudor Succession & Religious Rollercoaster Timeline (1547–1603: Edward VI → Mary → Elizabeth I
   + St Andrew's Cathedral Singapore Anglican link).
   Also: 6 Wives mnemonic grid, Wives 3–6 summary, Holbein 1537 propaganda portrait breakdown, NOP utility verdict,
   Hampton Court / Great Bible / Old Coppernose trio, and 1547 Power Scorecard. */
scene('wives', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('quill'); d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. Six Wives Order & Fates Mnemonic Grid ('order') */
  const ordG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, ordG);
  T(ordG, 0, -186, 'A BOLD SAILOR CROSSED HEAVY PACIFIC', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wTiles = [
    ['1. ARAGON', 'Catherine of Aragon', 'Annulled (1533)', HST.crimson],
    ['2. BOLEYN', 'Anne Boleyn', 'Beheaded (1536)', HST.violet],
    ['3. SEYMOUR', 'Jane Seymour', 'Died (1537)', HST.emerald],
    ['4. CLEVES', 'Anne of Cleves', 'Annulled (1540)', HST.crimson],
    ['5. HOWARD', 'Catherine Howard', 'Beheaded (1542)', HST.violet],
    ['6. PARR', 'Catherine Parr', 'Survived (1547)', HST.gold],
  ].map(([key, name, fate, col], i) => {
    const g = G(ordG); tr(g, -216 + (i % 3) * 216, i < 3 ? -78 : 54);
    E('rect', { x: -98, y: -54, width: 196, height: 108, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -22, key, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 8, name, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 36, fate, { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
    return g;
  });
  E('rect', { x: -318, y: 136, width: 636, height: 68, rx: 12, fill: '#3B1E18', stroke: HST.gold, 'stroke-width': 2.5 }, ordG);
  T(ordG, 0, 166, '“Divorced, beheaded, died; divorced, beheaded, survived.”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ordG, 0, 192, '(Remember: “divorced” really means ANNULLED!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Showpiece 1: Six Marriages Drawn to Scale 1509–1547 ('scale') */
  const scG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.sky, 'stroke-width': 4 }, scG);
  T(scG, 0, -190, 'SIX MARRIAGES DRAWN TO SCALE (1509–1547)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const x0 = -310, x1 = 310, span = 620;
  const yrX = y => x0 + ((y - 1509) / 38) * span;
  // Top year axis
  E('line', { x1: x0, y1: -148, x2: x1, y2: -148, stroke: '#94A3B8', 'stroke-width': 3 }, scG);
  [1509, 1520, 1530, 1540, 1547].forEach(y => {
    const px = yrX(y);
    E('line', { x1: px, y1: -155, x2: px, y2: -141, stroke: '#FDE68A', 'stroke-width': 3 }, scG);
    T(scG, px, -162, String(y), { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  });
  // Marriage bars
  const bars = [
    [1509, 1533, '1. Catherine of Aragon (~24 yrs) — Annulled', '#EF4444', 'inside'],
    [1533, 1536.4, '2. Anne Boleyn — Beheaded May 1536', '#A78BFA', 'left'],
    [1536.4, 1537.8, '3. Jane Seymour — Died Oct 1537', '#22C55E', 'left'],
    [1540.0, 1540.5, '4. Anne of Cleves — Annulled 1540', '#EF4444', 'left'],
    [1540.6, 1542.1, '5. Catherine Howard — Executed 1542', '#A78BFA', 'left'],
    [1543.5, 1547, '6. Catherine Parr — Survived', '#F5B731', 'left'],
  ].map(([a, b, lbl, col, pos], i) => {
    const g = G(scG); const y = -114 + i * 44;
    const bx = yrX(a), bw = Math.max(10, yrX(b) - bx);
    E('rect', { x: bx, y: y - 14, width: bw, height: 28, rx: 6, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    if (pos === 'inside') {
      T(g, bx + 10, y + 6, lbl, { size: 16, weight: 800, fill: '#FFFFFF', font: FB });
    } else {
      T(g, bx - 10, y + 6, lbl, { size: 16, weight: 700, anchor: 'end', fill: '#F1F5F9', font: FB });
    }
    return g;
  });
  // Surviving children track at bottom
  E('line', { x1: x0, y1: 164, x2: x1, y2: 164, stroke: '#64748B', 'stroke-width': 2.5 }, scG);
  T(scG, x0, 144, 'Children who survived to rule:', { size: 16, weight: 800, fill: '#BAE6FD', font: FB });
  [[1516, 'Mary (1516)', 0, 194], [1533.7, 'Elizabeth (1533)', -28, 212], [1537.8, 'Edward (1537)', 34, 194]].forEach(([y, lbl, dx, ly]) => {
    const px = yrX(y);
    E('circle', { cx: px, cy: 164, r: 8, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, scG);
    T(scG, px + dx, ly, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  });

  /* 3. Wives 3–6 Key Facts ('edward') */
  const w36Card = hstCard(d.fg, '**WIVES 3 TO 6: HEIRS, ALLIANCES & FALLS**\n• **Jane Seymour:** bore **Edward (12 Oct 1537)**; died 12 days later.\n• **Anne of Cleves (1540):** Cromwell’s German alliance; annulled after 6 months → **Cromwell executed 28 July 1540**!\n• **Catherine Howard:** married same day; executed **Feb 1542**.\n• **Catherine Parr (1543):** survived Henry.', { w: 700, size: 23, tab: '1536–1547', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 4. Holbein 1537 Propaganda Portrait vs Reality ('holbein') */
  const holG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, holG);
  T(holG, 0, -188, 'PROPAGANDA: HOLBEIN’S WHITEHALL PORTRAIT (1537)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: stylised broad-shouldered Tudor King pose silhouette inside golden frame
  const fr = G(holG); tr(fr, -172, 14);
  E('rect', { x: -138, y: -158, width: 276, height: 324, rx: 14, fill: '#3B1E18', stroke: HST.gold, 'stroke-width': 5 }, fr);
  // Broad padded Tudor cloak + wide-planted legs
  E('path', { d: 'M-96,-64 Q0,-92 96,-64 L78,44 L-78,44 Z', fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 3.5 }, fr);
  E('path', { d: 'M-42,-64 L-32,44 M42,-64 L32,44', stroke: '#FDE047', 'stroke-width': 5 }, fr);
  // Head + Tudor flat velvet cap
  E('circle', { cx: 0, cy: -102, r: 24, fill: '#FDBA74', stroke: SC_INK, 'stroke-width': 3 }, fr);
  E('ellipse', { cx: 0, cy: -124, rx: 38, ry: 12, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 2.5 }, fr);
  // Wide planted legs & belt/dagger
  E('rect', { x: -64, y: 8, width: 128, height: 14, rx: 4, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 2.5 }, fr);
  E('path', { d: 'M-52,40 L-70,114 L-40,114 L-22,40 Z M52,40 L70,114 L40,114 L22,40 Z', fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 3 }, fr);
  T(fr, 0, 136, 'Wide stance · Padded shoulders', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(fr, 0, 155, 'Rich jewels · Belt & dagger', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Right: Message vs 1536-37 Reality
  const rTop = G(holG); tr(rTop, 162, -74);
  E('rect', { x: -162, y: -70, width: 324, height: 140, rx: 14, fill: '#064E3B', stroke: HST.emerald, 'stroke-width': 3 }, rTop);
  T(rTop, 0, -36, 'THE MESSAGE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rTop, 0, -4, 'Strong, rich, permanent,', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rTop, 0, 24, 'totally in control!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rTop, 0, 52, '(Designed to shape opinion)', { size: 16, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const rBot = G(holG); tr(rBot, 162, 92);
  E('rect', { x: -162, y: -76, width: 324, height: 156, rx: 14, fill: '#450A0A', stroke: HST.crimson, 'stroke-width': 3 }, rBot);
  T(rBot, 0, -44, 'THE 1536–37 REALITY', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rBot, 0, -12, '• Aged 46; bad 1536 jousting injury', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rBot, 0, 18, '• Pilgrimage of Grace rebellion', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rBot, 0, 48, '• Queen executed; still no son yet!', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 5. NOP Utility Verdict ('useful') */
  const useCard = hstCard(d.fg, '**HOW USEFUL IS HOLBEIN’S PORTRAIT? (N · O · P)**\n• **Origin & Purpose:** Official royal painter at Whitehall Palace — **propaganda**.\n• **Limited** for what Henry’s health really looked like at 46.\n• **VERY USEFUL** as evidence of the unbeatable image Henry **wanted**!', { w: 690, size: 25, tab: 'SOURCE UTILITY', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });
  const useStamp = hstStamp(d.fg, 'USEFUL FOR IMAGE!', '#22C55E');

  /* 6. Other Propaganda Trio ('other') */
  const othG = G(d.fg);
  E('rect', { x: -350, y: -220, width: 700, height: 440, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, othG);
  T(othG, 0, -170, 'MORE ROYAL IMAGE & DISPLAY', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oCards = [
    ['HAMPTON COURT', 'Splendid royal palace taken over from Wolsey', '#1E3A8A', HST.sky],
    ['GREAT BIBLE (1539)', 'Title page: Henry handing God’s word to his people', '#064E3B', HST.emerald],
    ['“OLD COPPERNOSE”', 'Less silver in late coins → copper showed on his nose!', '#78350F', HST.amber],
  ].map(([hd, bd, fill, col], i) => {
    const g = G(othG); tr(g, -220 + i * 220, 14);
    E('rect', { x: -100, y: -140, width: 200, height: 282, rx: 16, fill, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -82, hd, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const ls = hstWrap(bd, 19, 172, FB, 700);
    ls.forEach((l, k) => T(g, 0, -24 + k * 28, l, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  /* 7. 1547 Power Scorecard ('power') */
  const powCard = hstCard(d.fg, '**HENRY VIII’S POWER BY 28 JANUARY 1547 (AGED 55)**\n• **Supreme Head** of the Church + monastery wealth.\n• **Laws in Wales Acts (1535–1542)** + **King of Ireland (1541)** + stronger navy.\n• **THE TWIST:** Using **Parliament** to pass these laws made **Parliament** vital too!', { w: 690, size: 25, tab: '1509 → 1547', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 8. Showpiece 2: Tudor Succession & Religious Rollercoaster Timeline ('after') */
  const rollG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, rollG);
  T(rollG, 0, -190, 'ALL THREE CHILDREN RULED · TUDORS TO 1603', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Y-axis guides: Protestant (top) vs Catholic (bottom)
  E('line', { x1: -315, y1: -116, x2: 315, y2: -116, stroke: HST.sky, 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: 0.5 }, rollG);
  E('line', { x1: -315, y1: 58, x2: 315, y2: 58, stroke: HST.rose, 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: 0.5 }, rollG);
  T(rollG, -312, -130, 'MORE PROTESTANT', { size: 15, weight: 800, fill: HST.sky });
  T(rollG, -312, 82, 'RESTORE CATHOLICISM', { size: 15, weight: 800, fill: HST.rose });
  // Animated rollercoaster path connecting 1547 -> Edward VI -> Mary -> Elizabeth I
  const rcPath = E('path', {
    d: 'M-290,-26 C-245,-26 -235,-96 -175,-96 C-95,-96 -85,48 0,48 C85,48 115,-96 205,-96 L295,-96',
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, rollG);
  const rcNodes = [
    [-175, -96, 'EDWARD VI (1547)', 'Aged 9 · More Protestant', HST.sky, 22],
    [0, 48, 'MARY', 'Tried to restore Catholicism', HST.rose, 22],
    [205, -96, 'ELIZABETH I', 'More Protestant · To 1603', HST.emerald, 22],
  ].map(([cx, cy, name, sub, col, dy]) => {
    const g = G(rollG); tr(g, cx, cy);
    E('circle', { r: 14, fill: col, stroke: '#FFFFFF', 'stroke-width': 3.5 }, g);
    E('rect', { x: -102, y: dy < 0 ? -62 : 20, width: 204, height: 52, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, dy < 0 ? -38 : 44, name, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, dy < 0 ? -18 : 64, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });
  // Singapore global link banner at bottom
  const sgBox = G(rollG); tr(sgBox, 0, 166);
  E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: '#064E3B', stroke: HST.emerald, 'stroke-width': 3 }, sgBox);
  T(sgBox, 0, -4, 'SINGAPORE LINK: THE ANGLICAN COMMUNION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sgBox, 0, 24, 'St Andrew’s Cathedral in Singapore grew from this Church of England!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.95, mood: 'neutral' } } })
    .shot(at('edward') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('holbein') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('useful') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('other') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('power') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('after') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.95, mood: 'happy' } } });

  d.pop(ordG, at('order') + 0.06, end('order') + 0.2, 775, 385);
  d.pop(scG, at('scale') + 0.06, end('scale') + 0.2, 775, 385);
  d.pop(w36Card, at('edward') + 0.06, end('edward') + 0.2, 775, 365);
  d.pop(holG, at('holbein') + 0.06, end('holbein') + 0.2, 775, 385);
  d.pop(useCard, at('useful') + 0.06, end('useful') + 0.2, 785, 325);
  d.pop(othG, at('other') + 0.06, end('other') + 0.2, 775, 385);
  d.pop(powCard, at('power') + 0.06, end('power') + 0.2, 775, 365);
  d.pop(rollG, at('after') + 0.06, end('after') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    wTiles.forEach((g, i) => op(g, P(t, mid('order', 0.08 + i * 0.11), 0.24, pop)));
    bars.forEach((g, i) => op(g, P(t, mid('scale', 0.08 + i * 0.12), 0.25, pop)));
    op(rTop, P(t, mid('holbein', 0.14), 0.3, pop));
    op(rBot, P(t, mid('holbein', 0.52), 0.3, pop));
    const stOn = t >= mid('useful', 0.52) && t <= end('useful') + 0.2;
    op(useStamp, stOn ? 1 : 0);
    if (stOn) { tr(useStamp, 785, 550); useStamp.set(P(t, mid('useful', 0.52), 0.36, linear)); }
    oCards.forEach((g, i) => op(g, P(t, mid('other', 0.10 + i * 0.24), 0.28, pop)));
    // Rollercoaster path draws smoothly across 'after'
    const rp = P(t, at('after') + 0.25, Math.max(1.5, (end('after') - at('after')) * 0.72), easeOut);
    rcPath.setAttribute('stroke-dashoffset', (1 - rp).toFixed(4));
    rcNodes.forEach((g, i) => op(g, P(t, mid('after', 0.15 + i * 0.23), 0.28, pop)));
    op(sgBox, P(t, mid('after', 0.74), 0.32, pop));
  };
});
