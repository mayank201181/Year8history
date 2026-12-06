/* Scene 5: Controlling Germany: terror, propaganda & persecution (control).
   Showpiece 1: Custom SVG Terror-vs-Propaganda Control Loop Diagram (SS/Himmler, Gestapo, Dachau
   <-> Goebbels, cheap radios, rallies, 1936 Olympics, bridged by 10 May 1933 Book Burnings).
   Showpiece 2: Sober, dignified Custom SVG Step-by-Step Escalation of Persecution (1933–45)
   strictly from guide.ts (1933 Boycott -> 1935 Nuremberg Laws -> 1938 Kristallnacht ->
   1941–45 The Holocaust & remembering Anne Frank). */
scene('control', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Showpiece 1: Custom SVG Terror-vs-Propaganda Control Loop ('both' -> 'books') */
  const loopG = G(d.fg);
  E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(24,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, loopG);
  T(loopG, 0, -200, 'TWO LINKED WEAPONS: TERROR & PROPAGANDA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left pillar: TERROR (FEAR)
  const terCol = G(loopG);
  E('rect', { x: -334, y: -168, width: 308, height: 298, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: HST.crimson, 'stroke-width': 3.5 }, terCol);
  T(terCol, -180, -134, 'TERROR (FEAR)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(terCol, -180, -108, 'Crush anyone who resisted', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  const tItems = [
    ['• **SS** (Heinrich **Himmler**):', '  black-uniformed elite; ran camps'],
    ['• **Gestapo** (secret police):', '  arrests without trial + tip-offs'],
    ['• **Concentration camps**:', '  **Dachau** opened March 1933'],
  ];
  tItems.forEach(([l1, l2], i) => {
    T(terCol, -318, -68 + i * 64, l1, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(terCol, -318, -44 + i * 64, l2, { size: 16, weight: 600, fill: '#E2E8F0', boldFill: '#FCA5A5', font: FB });
  });

  // Right pillar: PROPAGANDA (BELIEF)
  const propCol = G(loopG);
  E('rect', { x: 26, y: -168, width: 308, height: 298, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: HST.gold, 'stroke-width': 3.5 }, propCol);
  T(propCol, 180, -134, 'PROPAGANDA (BELIEF)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(propCol, 180, -108, 'Win over the majority', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  const pItems = [
    ['• **Joseph Goebbels** (Mar 1933):', '  controlled press, radio, film, arts'],
    ['• **Cheap radios** & **rallies**:', '  Hitler’s speeches in every home'],
    ['• **1936 Berlin Olympics**:', '  international showcase for regime'],
  ];
  pItems.forEach(([l1, l2], i) => {
    T(propCol, 42, -68 + i * 64, l1, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(propCol, 42, -44 + i * 64, l2, { size: 16, weight: 600, fill: '#E2E8F0', boldFill: '#FDE68A', font: FB });
  });

  // Interlocking reinforcement arrows & 10 May 1933 Book Burnings bridge
  const bridgeG = G(loopG);
  arrow(bridgeG, -22, -55, 22, -55, { color: '#FCA5A5', width: 4.5, head: 13 });
  arrow(bridgeG, 22, 15, -22, 15, { color: '#FFE45C', width: 4.5, head: 13 });
  E('rect', { x: -334, y: 146, width: 668, height: 78, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: HST.violet, 'stroke-width': 3 }, bridgeG);
  T(bridgeG, 0, 176, '**10 MAY 1933 BOOK BURNINGS** — BOTH FEAR & CENSORSHIP!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(bridgeG, 0, 206, 'Terror silenced critics so propaganda went unchallenged — each strengthened the other.', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 2. Young People & False 'Race Science' ('youth') */
  const youthCard = hstCard(d.fg, '**TARGETING YOUNG PEOPLE**\n• **Hitler Youth** & **League of German Girls**\n• School lessons spread Nazi ideas, including false **“race science”**\n• **Pseudoscience** = false, racist ideas dressed up as science — NEVER real science!', { w: 705, size: 25, tab: 'YOUTH & SCHOOLS', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* 3. Showpiece 2: Sober Step-by-Step Persecution Escalation Staircase ('persec1' -> 'holocaust') */
  const persG = G(d.fg);
  E('rect', { x: -356, y: -244, width: 712, height: 488, rx: 22, fill: 'rgba(18,22,34,0.98)', stroke: '#94A3B8', 'stroke-width': 3.5 }, persG);
  T(persG, 0, -204, 'PERSECUTION OF JEWISH PEOPLE ESCALATED STEP BY STEP', { size: 21, weight: 800, anchor: 'middle', fill: '#F8FAFC' });

  const sBaseY = 128;
  E('line', { x1: -322, y1: sBaseY, x2: 322, y2: sBaseY, stroke: '#CBD5E1', 'stroke-width': 2.5 }, persG);

  const stairData = [
    [-234, 126, '#CBD5E1', '#0F172A', '1 Apr 1933', 'Boycott of\nJewish shops;\ncivil servants\ndismissed'],
    [-78, 174, '#94A3B8', '#0F172A', 'Sep 1935', 'Nuremberg\nLaws:\ncitizenship\ntaken away;\nmarriage banned'],
    [78, 224, '#64748B', '#FFFFFF', '9–10 Nov 38', 'Kristallnacht:\nsynagogues\nburned; 91+\nkilled; ~30,000\nsent to camps'],
    [234, 278, '#334155', '#FFFFFF', '1941–1945', 'The Holocaust:\n~6 million\nJewish people\nmurdered;\nRoma, disabled\n& others'],
  ];
  const stairs = stairData.map(([cx, h, fill, tc, yr, body]) => {
    const g = G(persG);
    E('rect', { x: cx - 72, y: sBaseY - h, width: 144, height: h, rx: 8, fill, stroke: '#E2E8F0', 'stroke-width': 2 }, g);
    T(g, cx, sBaseY - h + 24, yr, { size: 17, weight: 800, anchor: 'middle', fill: tc });
    body.split('\n').forEach((ln, k) => T(g, cx, sBaseY - h + 48 + k * 19, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: tc, font: FB }));
    return g;
  });

  const anneBar = G(persG);
  E('rect', { x: -332, y: 144, width: 664, height: 80, rx: 12, fill: 'rgba(248,250,252,0.08)', stroke: '#CBD5E1', 'stroke-width': 2 }, anneBar);
  T(anneBar, 0, 174, 'Every victim was a person with a name and a life — like **Anne Frank** (1929–1945).', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(anneBar, 0, 204, 'Rights removed by law → open violence → mass murder. Early warning signs matter.', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('terror') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('prop') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('books') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('youth') - 0.05, { set: 'room', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('persec1') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('persec2') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('kristall') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('holocaust') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } });

  d.pop(youthCard, at('youth') + 0.06, end('youth') + 0.2, 775, 370);

  return t => {
    d.upd(t);
    const lVis = win(t, at('both') - 0.05, end('books') + 0.22, 0.22);
    op(loopG, lVis);
    if (lVis > 0) {
      tr(loopG, 776, 385, 0.95);
      op(terCol, P(t, at('both'), 0.4, easeOut));
      op(propCol, P(t, mid('both', 0.35), 0.4, easeOut));
      op(bridgeG, P(t, at('books'), 0.4, pop));
    }
    const pVis = win(t, at('persec1') - 0.05, end('holocaust') + 0.3, 0.22);
    op(persG, pVis);
    if (pVis > 0) {
      tr(persG, 776, 385, 0.95);
      const sTimes = [at('persec1'), at('persec2'), at('kristall'), at('holocaust')];
      stairs.forEach((st, i) => op(st, P(t, sTimes[i], 0.4, easeOut)));
      op(anneBar, P(t, mid('holocaust', 0.42), 0.4, easeOut));
    }
  };
});
