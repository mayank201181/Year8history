/* Scene 3: Capture & rule by Angkar, 1975.
   Showpiece: Custom SVG 17 April 1975 Evacuation Flow + Shadow of Angkar Code-Name Hierarchy +
   Three Ideological Pillars (Maoism, Extreme Nationalism, Self-Reliance). */
scene('power', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('tick'); d.who('ms_patel'); d.who('arjun'); d.who('scroll');

  /* 1. 17 April 1975 Capture ('april17') */
  const capCard = hstCard(d.fg, '**17 APRIL 1975: FALL OF PHNOM PENH**\n• **1 April 1975:** Lon Nol flees the capital\n• **17 April 1975:** Young Khmer Rouge soldiers in black enter Phnom Penh\nSome residents cheered, hoping the five-year civil war was over.', { w: 675, size: 28, tab: 'CAPTURE OF CAPITAL', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* 2. Showpiece: Evacuation of >2 Million Flow ('evac') */
  const evacG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, evacG);
  T(evacG, 0, -182, 'THE FORCED EVACUATION OF PHNOM PENH', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Step 1: City
  const e1 = G(evacG); tr(e1, -215, -36);
  E('rect', { x: -110, y: -74, width: 220, height: 148, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, e1);
  T(e1, 0, -34, 'PHNOM PENH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(e1, 0, 2, 'Over 2 million people', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(e1, 0, 32, 'Including sick patients', { size: 18, weight: 600, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(e1, 0, 56, 'from city hospitals', { size: 18, weight: 600, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Arrow 1->2
  const ea1 = arrow(evacG, -95, -36, -18, -36, { color: '#EF4444', width: 5, head: 15 });
  // Step 2: The Roads / Lie
  const e2 = G(evacG); tr(e2, 92, -36);
  E('rect', { x: -102, y: -74, width: 204, height: 148, rx: 14, fill: '#450A0A', stroke: '#EF4444', 'stroke-width': 3 }, e2);
  T(e2, 0, -34, 'ORDERED OUT', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(e2, 0, 2, 'Told US bombs coming;', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(e2, 0, 28, '“return in 3 days”', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(e2, 0, 56, 'Many elderly & ill died', { size: 17, weight: 600, anchor: 'middle', fill: '#FECACA', font: FB });
  // Arrow 2->3
  const ea2 = arrow(evacG, 202, -36, 252, -36, { color: '#F59E0B', width: 5, head: 14 });
  // Step 3: Rural Farms
  const e3 = G(evacG); tr(e3, 294, -36);
  E('rect', { x: -42, y: -74, width: 84, height: 148, rx: 14, fill: '#14532D', stroke: '#22C55E', 'stroke-width': 3 }, e3);
  T(e3, 0, -24, 'RURAL', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(e3, 0, 8, 'FARMS', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(e3, 0, 42, 'No return', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Bottom summary bar
  E('rect', { x: -322, y: 78, width: 644, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, evacG);
  T(evacG, 0, 118, 'Other towns were emptied within days too.', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(evacG, 0, 156, 'Old officials and officers were singled out, and many killed.', { size: 18.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Why Empty the Capital? ('whyevac') */
  const whyG = G(d.fg);
  E('rect', { x: -348, y: -228, width: 696, height: 456, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -180, 'WHY EMPTY THEIR OWN CAPITAL CITY?', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['1. PRACTICAL', 'Leaders claimed the swollen city could not be fed.', '#94A3B8', false],
    ['2. CONTROL', 'Scattering residents made organised opposition almost impossible.', HST.sky, false],
    ['3. IDEOLOGICAL ★', 'Cities seen as corrupt & capitalist — remake everyone on farms!', HST.gold, true],
  ].map(([hd, bd, col, hi], i) => {
    const r = G(whyG); tr(r, 0, -88 + i * 116);
    E('rect', { x: -314, y: -44, width: 628, height: 88, rx: 14, fill: hi ? 'rgba(245,183,49,0.22)' : 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': hi ? 4 : 2.5 }, r);
    T(r, -290, -10, hd, { size: 23, weight: 800, fill: col });
    T(r, -290, 24, bd, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 4. Democratic Kampuchea ('dk') */
  const dkCard = hstCard(d.fg, '**JANUARY 1976: DEMOCRATIC KAMPUCHEA**\n• Cambodia renamed **Democratic Kampuchea**\n• Prince **Sihanouk** returned as figurehead, resigned in 1976, and was held under **house arrest**\n• **Pol Pot** became Prime Minister', { w: 675, size: 28, tab: 'NEW STATE (1976)', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 5. Showpiece: Shadow of Angkar ('angkar' + 'brothers') */
  const angG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(18,14,30,0.97)', stroke: '#A78BFA', 'stroke-width': 4 }, angG);
  T(angG, 0, -192, 'RULE BY “ANGKAR” (THE ORGANISATION)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mysterious top hood/veil box
  E('rect', { x: -305, y: -158, width: 610, height: 92, rx: 16, fill: '#1E1B4B', stroke: '#C4B5FD', 'stroke-width': 3.5 }, angG);
  T(angG, 0, -118, 'ANGKAR  (“THE ORGANISATION”)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(angG, 0, -84, 'Secret leadership · Party unannounced until Sept 1977', { size: 18, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  // Angkar mystery note (shown on 'angkar')
  const angNote = G(angG);
  E('rect', { x: -295, y: -24, width: 590, height: 210, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2.5 }, angNote);
  T(angNote, 0, 26, 'People were told to **obey Angkar** without', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(angNote, 0, 62, 'ever being told **who led it**.', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(angNote, 0, 114, 'Few Cambodians even knew **Pol Pot** was **Saloth Sar**!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FCA5A5', font: FB });
  T(angNote, 0, 154, 'No public face → no one could appeal or organise against it.', { size: 20, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Brothers hierarchy (swaps in on 'brothers')
  const broG = G(angG);
  const bCards = [
    [-165, 2, 'POL POT', 'Brother Number One (PM)', HST.crimson],
    [165, 2, 'NUON CHEA', 'Brother Number Two', HST.amber],
    [-165, 98, 'IENG SARY', 'Foreign affairs', HST.sky],
    [165, 98, 'KHIEU SAMPHAN', 'Head of state', HST.violet],
  ];
  bCards.forEach(([x, y, nm, rl, col]) => {
    const bc = G(broG); tr(bc, x, y);
    E('rect', { x: -152, y: -38, width: 304, height: 76, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 3 }, bc);
    T(bc, 0, -6, nm, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(bc, 0, 24, rl, { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
  });
  E('rect', { x: -322, y: 154, width: 644, height: 60, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2.5 }, broG);
  T(broG, 0, 191, 'Unlike **Hitler’s** speeches, **secrecy** made Angkar seem everywhere.', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Three Ideological Influences ('influences') */
  const infG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, infG);
  T(infG, 0, -180, 'THREE IDEAS THAT SHAPED THE REGIME', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pillars = [
    ['1. MAOISM', 'Peasants at heart of revolution; claimed a “Super Great Leap Forward” (Pol Pot met Mao, 1975).', HST.crimson],
    ['2. EXTREME NATIONALISM', 'Pride in ancient Angkor; deep hostility towards Vietnam.', HST.amber],
    ['3. TOTAL SELF-RELIANCE', 'Cut off from almost every country except allies like China.', HST.teal],
  ].map(([hd, bd, col], i) => {
    const p = G(infG); tr(p, 0, -88 + i * 116);
    E('rect', { x: -318, y: -44, width: 636, height: 88, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, p);
    T(p, -294, -10, hd, { size: 22, weight: 800, fill: col });
    const lns = hstWrap(bd, 19, 588, FB, 700);
    lns.forEach((ln, k) => T(p, -294, 18 + k * 23, ln, { size: 19, weight: 700, fill: '#F1F5F9', font: FB }));
    return p;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('evac') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('whyevac') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('dk') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('angkar') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('brothers') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.05, mood: 'neutral' } } })
    .shot(at('influences') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(capCard, at('april17') + 0.06, end('april17') + 0.2, 775, 365);
  d.pop(evacG, at('evac') + 0.06, end('evac') + 0.2, 775, 385);
  d.pop(whyG, at('whyevac') + 0.06, end('whyevac') + 0.2, 775, 385);
  d.pop(dkCard, at('dk') + 0.06, end('dk') + 0.2, 775, 365);
  d.pop(infG, at('influences') + 0.06, end('influences') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    ea1.set(P(t, mid('evac', 0.14), 0.4, easeOut));
    ea2.set(P(t, mid('evac', 0.42), 0.4, easeOut));
    wRows.forEach((r, i) => op(r, P(t, mid('whyevac', 0.08 + i * 0.22), 0.26, pop)));
    // Angkar panel spans angkar + brothers
    const aVis = win(t, at('angkar') - 0.05, end('brothers') + 0.22, 0.22);
    op(angG, aVis);
    if (aVis > 0) {
      tr(angG, 780, 385, 0.97);
      const inBro = t >= at('brothers') - 0.05;
      op(angNote, inBro ? 0 : 1);
      op(broG, inBro ? P(t, at('brothers'), 0.3, easeOut) : 0);
    }
    pillars.forEach((p, i) => op(p, P(t, mid('influences', 0.08 + i * 0.22), 0.26, pop)));
  };
});
