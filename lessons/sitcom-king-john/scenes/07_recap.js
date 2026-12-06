/* Scene 7: Recap — Save yourself some marks (short: "★").
   3 Memory Hooks Board (A Normal Church Barely Copes / 12-39-40-61 / 16-17-25)
   plus 6 crisp Exam Trap cards covering every major King John & Magna Carta pitfall. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick'); d.who('quill');

  const introCard = hstCard(d.fg, '**SAVE YOURSELF SOME MARKS!**\n• **3 Memory Hooks** for dates, clauses & reissues\n• **6 Classic Exam Traps** to dodge every time!', { w: 660, size: 29, tab: 'EXAM CHECKLIST', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Board ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -186, 'THREE KING JOHN MEMORY HOOKS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hookRows = [
    ['1. ORDER OF TROUBLES', '“A Normal Church Barely Copes”', 'Arthur → Normandy 1204 → Church 1208 → Bouvines 1214 → Charter 1215', HST.sky],
    ['2. FOUR KEY CLAUSES', '“12 taxes · 39 jails · 40 sells · 61 polices”', '12 tax · 39 lawful judgement · 40 fair justice · 61 = 25 barons', HST.amber],
    ['3. HOW IT SURVIVED', '“16, 17, 25 — that’s how the charter stayed alive!”', 'Reissued 1216 & 1217 (no 12 & 61); 1225 version became law!', HST.emerald],
  ].map(([tag, line1, line2, col], i) => {
    const g = G(hookG); tr(g, 0, -96 + i * 124);
    E('rect', { x: -322, y: -48, width: 644, height: 102, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -300, -18, tag, { size: 18, weight: 800, fill: col });
    T(g, -300, 12, line1, { size: 22, weight: 800, fill: '#FFE45C' });
    T(g, -300, 40, line2, { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  });

  /* 6 Exam Trap Cards */
  const t1 = hstCard(d.fg, '**DO NOT WRITE “SIGNED”!**\n• Write **sealed** with his **Great Seal**\n• Protected **free men** (barons, churchmen, townspeople) — **NOT** unfree **villeins**!', { w: 670, size: 27, tab: 'TRAP 1 · SEAL & FREE MEN', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const t2 = hstCard(d.fg, '**JOHN WAS NOT AT BOUVINES!**\n• His allies (Otto IV) lost while John was in **Poitou**\n• Separate dates: **1204** Normandy · **1214** Bouvines · **1215** Magna Carta!', { w: 670, size: 27, tab: 'TRAP 2 · BOUVINES & DATES', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const t3 = hstCard(d.fg, '**NEVER MIX UP CLAUSE NUMBERS!**\n• **12** = No tax without common counsel\n• **39** = No punishment without lawful judgement\n• **40** = Justice never sold, denied or delayed\n• **61** = Council of **25 barons**', { w: 680, size: 26, tab: 'TRAP 3 · CLAUSE NUMBERS', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const t4 = hstCard(d.fg, '**LINK CAUSES — DON’T JUST TELL A STORY!**\n**Normandy lost (1204)** → heavy **scutage (11×)** → defeat at **Bouvines (1214)** → London captured → **Magna Carta (1215)**!', { w: 680, size: 27, tab: 'TRAP 4 · LINK FACTORS', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const t5 = hstCard(d.fg, '**CHECK PROVENANCE ON CHRONICLERS!**\n• **Matthew Paris** & **Roger of Wendover** = hostile monks writing decades later\n• Cross-reference with **royal records** — and NEVER cite **Robin Hood**!', { w: 680, size: 26, tab: 'TRAP 5 · PROVENANCE & MYTHS', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const t6 = hstCard(d.fg, '**COVER BOTH HALVES + LATER SIGNIFICANCE!**\n• **How John rose (1199):** inheritance + backing over Arthur\n• **Why 1215 mattered:** annulled in weeks, became significant because **later generations reused it**!', { w: 680, size: 26, tab: 'TRAP 6 · FULL ENQUIRY', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'quill', cast: { quill: { x: 265, y: 450, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 780, 385);
  d.pop(t1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(t2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(t3, at('t3') + 0.06, end('t3') + 0.2, 785, 365);
  d.pop(t4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(t5, at('t5') + 0.06, end('t5') + 0.2, 785, 365);
  d.pop(t6, at('t6') + 0.06, end('t6') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    hookRows.forEach((g, i) => op(g, P(t, mid('hooks', 0.06 + i * 0.30), 0.3, pop)));
  };
});
