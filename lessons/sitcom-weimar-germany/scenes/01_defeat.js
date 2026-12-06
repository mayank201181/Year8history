/* Scene 1: Born in defeat, 1918-20 (defeat).
   Showpiece: Animated 5-step 1918-19 Collapse Timeline (hstTimeline), Stab-in-the-Back MYTH! stamp,
   verbatim Hindenburg Nov 1919 hstQuote + provenance rebuttal,
   Left vs Right Uprisings comparison (Spartacist Jan 1919 vs Kapp Putsch Mar 1920),
   and Legitimacy model-answer card. */
scene('defeat', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('arjun'); d.who('scroll');

  /* 1. 5-step Collapse Timeline across exhaust + nov + weimar */
  const tl = hstTimeline(d.fg, 'BIRTH OF THE WEIMAR REPUBLIC (1918–19)', [
    ['29 Sep', '**Hindenburg & Ludendorff** demand an armistice'],
    ['Nov 18', 'Sailors mutiny at **Kiel**; revolution spreads'],
    ['9 Nov', '**Kaiser Wilhelm II** abdicates; **Ebert** takes charge'],
    ['11 Nov', 'Civilians sign the **armistice** ending WW1'],
    ['1919', 'Assembly meets at **Weimar**; Ebert first President'],
  ], { w: 720, stroke: HST.gold });

  /* 2. Stab-in-the-Back Myth card + MYTH! stamp ('myth') */
  const mythCard = hstCard(d.fg, '**THE STAB-IN-THE-BACK MYTH**\nNo enemy army stood on German soil in Nov 1918.\nNationalists blamed democratic signers — the **“November Criminals”** — claiming the army was betrayed at home!', { w: 680, size: 27, tab: 'FALSE BELIEF', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const mythStamp = hstStamp(d.fg, 'FALSE MYTH!', '#EF4444');

  /* 3. Verbatim Hindenburg Nov 1919 primary quote ('quote') */
  const hindQuote = hstQuote(d.fg, {
    text: 'As an English general has very truly said, the German army was **‘stabbed in the back’**.',
    who: 'Field Marshal Hindenburg (inquiry)',
    when: 'November 1919',
    w: 710, size: 26,
  });
  const hindFact = chip(d.fg, 'FACT CHECK: Hindenburg asked for the armistice on 29 Sep 1918!', { size: 22, fill: '#991B1B', stroke: HST.gold, sw: 3, color: '#FFE45C' });

  /* 4. Left vs Right Threats comparison ('spart' + 'kapp') */
  const threats = hstCompare(d.fg,
    { title: 'LEFT: SPARTACIST UPRISING', body: '**January 1919**\nCommunists led by **Rosa Luxemburg** & **Karl Liebknecht**.\n\nCrushed by the army & **Freikorps** (ex-soldiers); both leaders killed.', col: HST.rose },
    { title: 'RIGHT: KAPP PUTSCH', body: '**March 1920**\nRight-wing **Freikorps** under **Wolfgang Kapp** seized Berlin.\n\nArmy would not fight them; defeated by a workers’ **general strike**!', col: HST.sky },
    { w: 720 }
  );
  const putschChip = chip(d.fg, 'PUTSCH = a sudden, violent attempt to seize power', { size: 23, fill: '#1E1B4B', stroke: HST.sky, sw: 3, color: '#FFFFFF' });

  /* 5. Legitimacy & Model-Answer Link ('legit') */
  const legitCard = hstCard(d.fg, '**LEGITIMACY = BELIEF IN A GOVERNMENT’S RIGHT TO RULE**\n• Blamed for **defeat** (armistice + ‘November Criminals’)\n• Looked **weak** (needed Freikorps & general strike to survive)\nA lasting weakness that extremists later exploited!', { w: 690, size: 26, tab: 'WHY WEIMAR STRUGGLED', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('nov') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('weimar') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('spart') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('kapp') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('legit') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(mythCard, at('myth') + 0.06, end('myth') + 0.2, 775, 345);
  d.pop(hindQuote, at('quote') + 0.06, end('quote') + 0.2, 785, 330);
  d.pop(hindFact, mid('quote', 0.62), end('quote') + 0.2, 785, 535);
  d.pop(putschChip, mid('kapp', 0.22), end('kapp') + 0.2, 775, 575);
  d.pop(legitCard, at('legit') + 0.06, end('legit') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Timeline steps progressively across exhaust, nov, weimar
    const tlVis = win(t, at('exhaust') - 0.05, end('weimar') + 0.22, 0.22);
    op(tl, tlVis);
    if (tlVis > 0) {
      tr(tl, 775, 385, 0.97);
      let s = P(t, mid('exhaust', 0.45), 0.35, linear);
      s += P(t, at('nov') + 0.05, 0.3, linear);
      s += P(t, mid('nov', 0.32), 0.3, linear);
      s += P(t, mid('nov', 0.68), 0.3, linear);
      s += P(t, at('weimar') + 0.1, 0.35, linear);
      tl.step(s);
    }
    const ms = t >= mid('myth', 0.55) && t <= end('myth') + 0.2;
    op(mythStamp, ms ? 1 : 0);
    if (ms) { tr(mythStamp, 775, 565); mythStamp.set(P(t, mid('myth', 0.55), 0.36, linear)); }
    // Threats comparison stays up across spart + kapp
    const thVis = win(t, at('spart') - 0.05, end('kapp') + 0.22, 0.22);
    op(threats, thVis);
    if (thVis > 0) tr(threats, 775, 355, 0.96);
  };
});
