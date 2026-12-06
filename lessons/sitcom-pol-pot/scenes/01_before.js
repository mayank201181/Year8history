/* Scene 1: Cambodia before 1970.
   Showpiece: Custom SVG 1960s Cambodia Neighbourhood Map (Thailand, Laos, South Vietnam,
   Phnom Penh, Sihanoukville, Mekong, Tonle Sap) + Angkor Wat heritage badge +
   1863-1955 timeline + Two Cambodias compare + Saloth Sar -> Pol Pot profile. */
scene('before', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('arjun');

  /* 1. Long-term conditions ('cond') */
  const condCard = hstCard(d.fg, '**LONG-TERM CONDITIONS**\nBackground weaknesses do **not** make disaster inevitable.\nThey leave a country **vulnerable** if a major crisis strikes.', { w: 660, size: 29, tab: 'CAUSAL THINKING', tabCol: '#4C1D95', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 2. Khmer Empire & Angkor Wat ('angkor') */
  const angG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, angG);
  T(angG, 0, -172, 'A PROUD PAST: THE KHMER EMPIRE', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylised Angkor Wat 3-tower silhouette
  const wat = G(angG); tr(wat, 0, -28);
  E('rect', { x: -210, y: 36, width: 420, height: 22, rx: 4, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2 }, wat);
  E('rect', { x: -165, y: 12, width: 330, height: 26, rx: 4, fill: '#B45309', stroke: '#FEF3C7', 'stroke-width': 2 }, wat);
  // Central tower
  E('path', { d: 'M-36,12 L-26,-56 Q0,-108 26,-56 L36,12 Z', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2.5 }, wat);
  // Side towers
  E('path', { d: 'M-116,12 L-108,-36 Q-88,-76 -68,-36 L-60,12 Z', fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2.5 }, wat);
  E('path', { d: 'M60,12 L68,-36 Q88,-76 108,-36 L116,12 Z', fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2.5 }, wat);
  // Doorway
  E('rect', { x: -12, y: -14, width: 24, height: 26, rx: 4, fill: '#1F162B' }, wat);
  T(angG, 0, 74, '**9th–15th century:** Khmer Empire ruled mainland South-East Asia', { size: 19.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(angG, 0, 112, '**Angkor Wat** (built 12th century) still stands on Cambodia’s flag.', { size: 19.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FDE68A', font: FB });
  T(angG, 0, 158, 'Later used by the Khmer Rouge to preach extreme self-reliance.', { size: 19, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. French rule & 1953 Independence ('indep') */
  const indepTL = hstTimeline(d.fg, 'COLONIAL RULE TO INDEPENDENCE', [
    ['1863', 'Cambodia becomes a **French protectorate**'],
    ['1953', '**9 Nov:** Independent under **King Sihanouk**'],
    ['1955', 'Sihanouk rules as **Prince** for 15 years'],
  ], { w: 710, stroke: HST.sky });

  /* 4. Showpiece: Custom SVG 1960s Cambodia Neighbourhood Map ('neutral') */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(20,24,42,0.96)', stroke: HST.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -194, 'NEUTRALITY IN A DANGEROUS NEIGHBOURHOOD', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Map viewport frame
  const mp = G(mapG); tr(mp, -310, -172);
  E('rect', { x: 0, y: 0, width: 620, height: 325, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, mp);
  // Thailand (west)
  E('polygon', { points: '0,0 245,0 265,68 275,110 190,130 175,172 190,218 160,245 0,245', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, mp);
  // Laos (north)
  E('polygon', { points: '245,0 455,0 440,68 425,112 375,105 275,110 265,68', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, mp);
  // South Vietnam (east)
  E('polygon', { points: '455,0 620,0 620,280 465,325 385,295 435,235 462,182 425,112 440,68', fill: '#7C2D12', stroke: '#FB923C', 'stroke-width': 2 }, mp);
  // Cambodia (centre highlight)
  E('polygon', { points: '190,130 275,110 375,105 425,112 462,182 435,235 385,295 315,282 248,255 190,218 175,172', fill: '#4338CA', stroke: '#FFE45C', 'stroke-width': 3.5 }, mp);
  // Mekong & Tonle Sap
  E('ellipse', { cx: 278, cy: 174, rx: 32, ry: 13, fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 1.5 }, mp);
  E('path', { d: 'M360,8 L368,85 L376,138 L360,192 L348,224 L372,272 L404,316', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, mp);
  // Border zone highlight (east)
  const bZone = E('polygon', { points: '382,110 425,112 462,182 435,235 398,246 404,185 408,142', fill: 'rgba(239,68,68,0.45)', stroke: '#FCA5A5', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, mp);
  // Cities: Phnom Penh & Sihanoukville
  E('circle', { cx: 348, cy: 224, r: 7, fill: '#FFE45C', stroke: '#1E293B', 'stroke-width': 2.5 }, mp);
  T(mp, 336, 229, 'Phnom Penh', { size: 18, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  E('circle', { cx: 242, cy: 256, r: 6.5, fill: '#56D69B', stroke: '#1E293B', 'stroke-width': 2.5 }, mp);
  T(mp, 232, 276, 'Sihanoukville (port)', { size: 17, weight: 800, anchor: 'end', fill: '#86EFAC' });
  // Country labels
  T(mp, 92, 115, 'THAILAND', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(mp, 355, 58, 'LAOS', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(mp, 315, 148, 'CAMBODIA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mp, 535, 148, 'VIETNAM', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(mp, 535, 174, '(War raging)', { size: 17, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  // Bottom strip note
  T(mapG, 0, 186, '**1965:** Sihanouk breaks US ties, yet quietly lets North Vietnam', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mapG, 0, 215, 'use eastern border areas & supplies via **Sihanoukville**.', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#86EFAC', font: FB });

  /* 5. Two Cambodias ('twocamb') */
  const twoComp = hstCompare(d.fg,
    { title: 'THE COUNTRYSIDE', body: 'Most Cambodians were **poor rice farmers**, many deep in debt — far from city power.', col: HST.amber },
    { title: 'PHNOM PENH', body: 'French-style boulevards, schools, and government offices — felt like **another world**.', col: HST.sky },
    { w: 710 });

  /* 6. Saloth Sar -> Pol Pot ('saloth') */
  const sarTL = hstTimeline(d.fg, 'SALOTH SAR → POL POT', [
    ['1949', 'Studies in **Paris (1949–53)**; Marxist circle'],
    ['1950s', '**Teacher** back home; organises secretly'],
    ['1963', 'Leads communist party; flees to **jungle**'],
  ], { w: 710, stroke: HST.rose });

  /* 7. Small rebel movement ('small') */
  const smallCard = hstCard(d.fg, '**THE KHMER ROUGE ("RED KHMERS")**\nNicknamed by Prince Sihanouk.\nArmed struggle began in **1968** — yet before 1970 they had only **a few thousand fighters** and **little support**.', { w: 670, size: 28, tab: '1968 REALITY CHECK', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('angkor') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('indep') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('neutral') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('twocamb') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('saloth') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('small') - 0.05, { conf: 'tick', cast: { tick: { x: 265, y: 445, s: 1.05, mood: 'smug' } } });

  d.pop(condCard, at('cond') + 0.06, end('cond') + 0.2, 775, 365);
  d.pop(angG, at('angkor') + 0.06, end('angkor') + 0.2, 775, 385);
  d.pop(indepTL, at('indep') + 0.06, end('indep') + 0.2, 775, 385);
  d.pop(mapG, at('neutral') + 0.06, end('neutral') + 0.2, 775, 385);
  d.pop(twoComp, at('twocamb') + 0.06, end('twocamb') + 0.2, 775, 385);
  d.pop(sarTL, at('saloth') + 0.06, end('saloth') + 0.2, 775, 385);
  d.pop(smallCard, at('small') + 0.06, end('small') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    indepTL.step(P(t, at('indep') + 0.1, end('indep') - at('indep') - 0.4, linear) * 3.5);
    sarTL.step(P(t, at('saloth') + 0.1, end('saloth') - at('saloth') - 0.4, linear) * 3.5);
    op(bZone, P(t, mid('neutral', 0.35), 0.35, easeOut));
  };
});
