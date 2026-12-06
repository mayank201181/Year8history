/* Scene 2: The Treaty of Versailles, 1919 (versailles).
   Showpiece: Big Three + DIKTAT! stamp, Custom SVG LAMB 4-Quadrant Interactive Board
   with schematic Polish Corridor / East Prussia / Rhineland mini-map, 1921 reparations date badge,
   verbatim Deutsche Zeitung (28 June 1919) quote, and Historians' Debate comparison. */
scene('versailles', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('scroll'); d.who('arjun'); d.who('ms_patel'); d.who('tick');

  /* 1. Big Three + Diktat ('diktat') */
  const dikCard = hstCard(d.fg, '**28 JUNE 1919 · HALL OF MIRRORS**\nDrawn up by the **Big Three**:\n• **Clemenceau** (France) · **Lloyd George** (Britain) · **Wilson** (USA)\nGermany was barred from negotiating — sign or face renewed war!', { w: 690, size: 26, tab: 'TREATY OF VERSAILLES', tabCol: '#991B1B', stroke: HST.gold, boldFill: '#FFE45C' });
  const dikStamp = hstStamp(d.fg, 'DIKTAT!', '#EF4444');

  /* 2. Showpiece: Custom SVG LAMB 4-Quadrant Board ('lamb'..'blame') */
  const lambG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, lambG);
  T(lambG, 0, -196, 'VERSAILLES TERMS: L · A · M · B', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkQuad = (cx, cy, letter, title, lines, col) => {
    const g = G(lambG); tr(g, cx, cy);
    const box = E('rect', { x: -162, y: -92, width: 324, height: 184, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, g);
    E('circle', { cx: -124, cy: -56, r: 24, fill: col }, g);
    T(g, -124, -47, letter, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -88, -47, title, { size: 24, weight: 800, fill: col });
    lines.forEach((ln, i) => T(g, -144, -8 + i * 29, ln, { size: 19, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB }));
    g.box = box; g.col = col;
    return g;
  };
  const qL = mkQuad(-170, -68, 'L', 'LAND', ['~**13%** Europe + all colonies', '**Alsace-Lorraine** → France', '**Polish Corridor** splits E. Prussia', '**Saar** (League 15y) · No Austria'], HST.rose);
  const qA = mkQuad(170, -68, 'A', 'ARMY', ['Limited to **100,000** men', 'No conscription, tanks, planes', 'No submarines allowed', '**Rhineland demilitarised**'], HST.sky);
  const qM = mkQuad(-170, 134, 'M', 'MONEY', ['**Reparations** (war damage)', '**132 billion gold marks**', 'Equals **£6.6 billion**', 'Figure fixed in **1921** (not 1919!)'], HST.amber);
  const qB = mkQuad(170, 134, 'B', 'BLAME', ['**Article 231**: War Guilt Clause', 'Cost **zero marks** directly', 'Justified making Germany pay', 'Deepest public **humiliation**!'], HST.violet);
  const quads = [qL, qA, qM, qB];

  // Callout chip for 1921 trap on Money & mini Polish Corridor diagram badge on Land
  const mapChip = G(d.fg);
  E('rect', { x: -165, y: -34, width: 330, height: 68, rx: 14, fill: '#1E293B', stroke: HST.rose, 'stroke-width': 3 }, mapChip);
  // mini schematic strip: [Rhineland] [GERMANY] [Polish Corridor] [E. Prussia]
  E('rect', { x: -145, y: -18, width: 34, height: 36, rx: 4, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 1.5 }, mapChip);
  E('rect', { x: -108, y: -18, width: 120, height: 36, rx: 4, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 1.5 }, mapChip);
  T(mapChip, -48, 6, 'GERMANY', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 16, y: -18, width: 42, height: 36, rx: 4, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2 }, mapChip);
  T(mapChip, 37, 5, 'POL', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 62, y: -18, width: 84, height: 36, rx: 4, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 1.5 }, mapChip);
  T(mapChip, 104, 6, 'E. PRUSSIA', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const date1921 = chip(d.fg, 'DATE TRAP: £6.6bn fixed in 1921, NOT 1919!', { size: 22, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });

  /* 3. Verbatim Deutsche Zeitung primary quote ('quote') */
  const dzQuote = hstQuote(d.fg, {
    text: 'Vengeance! German nation! Today in the **Hall of Mirrors** the disgraceful treaty is being signed. **Do not forget it!**',
    who: 'Deutsche Zeitung (nationalist paper)',
    when: '28 June 1919',
    w: 710, size: 26,
  });

  /* 4. Historians' Debate ('debate') */
  const debComp = hstCompare(d.fg,
    { title: 'WHY GERMANS HATED IT', body: '**Diktat** (no negotiation) + **Article 231** humiliation.\n\nAnger hit **Weimar’s democrats** — a lasting grievance for extremists.', col: HST.rose },
    { title: 'WAS IT UNFAIRLY HARSH?', body: 'Germany kept its industrial **Ruhr** heartland.\n\nIn **March 1918**, Germany forced the harsher **Brest-Litovsk** treaty on Russia.', col: HST.emerald },
    { w: 720 }
  );

  /* Shots */
  d.shot(0, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('lamb') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('land') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('army') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('money') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('blame') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('quote') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('debate') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(dikCard, at('diktat') + 0.06, end('diktat') + 0.2, 775, 345);
  d.pop(mapChip, mid('land', 0.45), end('land') + 0.18, 210, 178);
  d.pop(date1921, mid('money', 0.25), end('money') + 0.18, 785, 646);
  d.pop(dzQuote, at('quote') + 0.06, end('quote') + 0.2, 775, 370);
  d.pop(debComp, at('debate') + 0.06, end('debate') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    const ds = t >= mid('diktat', 0.65) && t <= end('diktat') + 0.2;
    op(dikStamp, ds ? 1 : 0);
    if (ds) { tr(dikStamp, 775, 565); dikStamp.set(P(t, mid('diktat', 0.65), 0.36, linear)); }

    const lVis = win(t, at('lamb') - 0.05, end('blame') + 0.22, 0.22);
    op(lambG, lVis);
    if (lVis > 0) {
      tr(lambG, 775, 382, 0.96);
      // Determine active spotlight quadrant
      let active = -1;
      if (t >= at('land') - 0.05 && t < at('army') - 0.05) active = 0;
      else if (t >= at('army') - 0.05 && t < at('money') - 0.05) active = 1;
      else if (t >= at('money') - 0.05 && t < at('blame') - 0.05) active = 2;
      else if (t >= at('blame') - 0.05) active = 3;
      quads.forEach((q, i) => {
        const revealed = P(t, mid('lamb', 0.08 + i * 0.14), 0.26, pop);
        const dim = active === -1 ? 1 : (active === i ? 1 : 0.35);
        op(q, revealed * dim);
        attr(q.box, 'stroke-width', active === i ? 5.5 : 3);
      });
    }
  };
});
