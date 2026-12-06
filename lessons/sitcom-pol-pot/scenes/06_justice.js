/* Scene 6: Justice, memory & comparisons.
   Showpiece: Verbatim Survivor Quote (hstQuote) + ECCC Hybrid Court Verdicts Table (2003–2018) +
   Memory & Testimony Showcase + Custom SVG 3-Dictator Comparison Matrix (Hitler | Mao | Pol Pot). */
scene('justice', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('scroll'); d.who('arjun');

  /* 1. Four Purposes of Justice + Verbatim Survivor View ('purpose') */
  const purpG = G(d.fg);
  const pCard = G(purpG); tr(pCard, 0, -135);
  E('rect', { x: -345, y: -64, width: 690, height: 128, rx: 18, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 3.5 }, pCard);
  T(pCard, 0, -24, 'FOUR PURPOSES OF JUSTICE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aims = ['Punishment', 'Truth', 'Recognition', 'Deterrence'];
  aims.forEach((a, i) => {
    const xx = -244 + i * 163;
    E('rect', { x: xx - 74, y: -4, width: 148, height: 48, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2 }, pCard);
    T(pCard, xx, 27, a, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  const survQ = hstQuote(purpG, {
    text: 'A verdict, even a late one, is the official record that this happened to us.',
    who: 'Cambodian survivor view',
    when: 'on late trials',
    w: 690, size: 26,
  });
  tr(survQ, 0, 86);

  /* 2. ECCC Hybrid Court ('eccc') */
  const ecccCard = hstCard(d.fg, '**THE ECCC (HYBRID COURT)**\n**Extraordinary Chambers in the Courts of Cambodia**\n• Agreed by **Cambodia & the UN** in **2003**; began work in **2006**\n• “Hybrid” court: **Cambodian + international judges** working together', { w: 685, size: 27, tab: 'UN-BACKED TRIBUNAL', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 3. Showpiece: ECCC Verdicts Table ('verdicts') */
  const verG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, verG);
  T(verG, 0, -182, 'ECCC VERDICTS (2010–2018)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vRows = [
    ['Duch (Kaing Guek Eav)', 'Head of S-21', 'Convicted 2010; life sentence (2012)', HST.sky],
    ['Nuon Chea', 'Brother No. 2', 'Convicted 2014 & genocide (16 Nov 2018) — life', HST.crimson],
    ['Khieu Samphan', 'Head of state', 'Convicted 2014 & genocide (16 Nov 2018) — life', HST.crimson],
    ['Ieng Sary', 'Foreign minister', 'Died in 2013 before a verdict', '#94A3B8'],
  ].map(([nm, rl, vd, col], i) => {
    const r = G(verG); tr(r, 0, -104 + i * 86);
    E('rect', { x: -322, y: -34, width: 644, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, -4, nm, { size: 21, weight: 800, fill: col });
    T(r, 300, -4, rl, { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    T(r, -300, 23, vd, { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 4. Weighing the ECCC ('weigh') */
  const weighComp = hstCompare(d.fg,
    { title: 'CRITICS ARGUE', body: 'Only **three** leaders convicted, after **decades** of delay and huge financial cost.', col: HST.rose },
    { title: 'SUPPORTERS REPLY', body: 'Thousands of survivors joined as **civil parties** — creating a permanent, tested record.', col: HST.emerald },
    { w: 710 });

  /* 5. Memory Institutions ('memory') */
  const memCard = hstCard(d.fg, '**HOW CAMBODIA REMEMBERS**\n• **Tuol Sleng Genocide Museum** & **Choeung Ek** memorial (visited by people worldwide, including many from **Singapore**)\n• **Documentation Center of Cambodia** archives evidence\n• Taught in Cambodian schools since **2009**', { w: 685, size: 26, tab: 'REMEMBRANCE', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  /* 6. Survivor Voices ('voices') */
  const voiCard = hstCard(d.fg, '**REMEMBERING PEOPLE, NOT NUMBERS**\n• **Vann Nath** — survivor painter who documented Tuol Sleng\n• **Loung Ung** — writer of **First They Killed My Father**\n\nTestimony reverses dehumanisation by naming real lives.', { w: 675, size: 27, tab: 'SURVIVOR TESTIMONY', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 7. Showpiece: 3-Dictator Comparison Matrix ('comp1' + 'comp2') */
  const cmpG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(22,18,38,0.97)', stroke: HST.gold, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -192, 'COMPARING DICTATORS: HITLER · MAO · POL POT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Column headers: Category | Hitler | Mao | Pol Pot
  const cols = [-274, -108, 76, 256];
  T(cmpG, cols[1], -150, 'HITLER', { size: 20, weight: 800, anchor: 'middle', fill: HST.sky });
  T(cmpG, cols[2], -150, 'MAO', { size: 20, weight: 800, anchor: 'middle', fill: HST.amber });
  T(cmpG, cols[3], -150, 'POL POT', { size: 20, weight: 800, anchor: 'middle', fill: HST.rose });

  const simHi = E('rect', { x: -340, y: -136, width: 680, height: 158, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, cmpG);
  const difHi = E('rect', { x: -340, y: 34, width: 680, height: 158, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: HST.gold, 'stroke-width': 3 }, cmpG);

  const gridRows = [
    [-98, 'CRISIS', ['WWI defeat,', 'Depression'], ['Japanese war,', 'civil war'], ['Vietnam War,', 'US bombing']],
    [-20, 'WEAK GOVT', ['Weimar', 'Republic'], ['Nationalist', '(GMD) regime'], ['Lon Nol’s', 'Khmer Rep.']],
    [72, 'ROUTE', ['Appointed', 'Jan 1933'], ['Won civil', 'war, 1949'], ['Won civil', 'war, 1975']],
    [150, 'STYLE', ['Public', 'speeches'], ['Cult of', 'personality'], ['Hidden behind', 'Angkar']],
  ];
  gridRows.forEach(([y, cat, h, m, p]) => {
    T(cmpG, -326, y + 6, cat, { size: 17, weight: 800, fill: '#FFE45C' });
    [h, m, p].forEach((pair, j) => {
      T(cmpG, cols[j + 1], y - 6, pair[0], { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
      T(cmpG, cols[j + 1], y + 17, pair[1], { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    });
  });

  const cmpFoot = T(cmpG, 0, 218, 'Use comparative connectives: **both** · **whereas** · **unlike**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const cmpStamp = hstStamp(d.fg, 'BOTH · WHEREAS · UNLIKE', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('eccc') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('verdicts') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('weigh') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.05, mood: 'neutral' } } })
    .shot(at('memory') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('voices') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('comp1') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('comp2') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(purpG, at('purpose') + 0.06, end('purpose') + 0.2, 775, 390);
  d.pop(ecccCard, at('eccc') + 0.06, end('eccc') + 0.2, 775, 365);
  d.pop(verG, at('verdicts') + 0.06, end('verdicts') + 0.2, 775, 385);
  d.pop(weighComp, at('weigh') + 0.06, end('weigh') + 0.2, 785, 385);
  d.pop(memCard, at('memory') + 0.06, end('memory') + 0.2, 775, 365);
  d.pop(voiCard, at('voices') + 0.06, end('voices') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    vRows.forEach((r, i) => op(r, P(t, mid('verdicts', 0.06 + i * 0.17), 0.24, pop)));
    // Comparison grid spans comp1 + comp2
    const cVis = win(t, at('comp1') - 0.05, end('comp2') + 0.25, 0.22);
    op(cmpG, cVis);
    if (cVis > 0) {
      tr(cmpG, 775, 412, 0.94);
      const inC2 = t >= at('comp2') - 0.05;
      op(simHi, inC2 ? 0.25 : P(t, mid('comp1', 0.14), 0.35, easeOut));
      op(difHi, inC2 ? P(t, at('comp2') + 0.08, 0.35, easeOut) : 0);
      op(cmpFoot, inC2 ? 1 : 0.45);
    }
    const stOn = t >= mid('comp2', 0.56);
    op(cmpStamp, stOn ? 1 : 0);
    if (stOn) { tr(cmpStamp, 775, 114, 0.62); cmpStamp.set(P(t, mid('comp2', 0.56), 0.38, linear)); }
  };
});
