/* Scene 5: Human rights after 1945 (respectful, serious tone).
   Showpieces: Custom SVG UDHR 30-Article Hub-and-Spoke Card (10 Dec 1948 · 30 Articles radiating
   to Art 1-2, 4-5, 9-11, 18-19, 21, 23 & 26 + verbatim Article 1), 1948 Declaration vs Legal Treaties
   compare, and US Civil Rights & Anti-Apartheid timeline (1955-56, 1963, 1964-65, 1994). */
scene('udhr', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('arjun'); d.who('scroll'); d.who('tick');

  /* 1. Lessons of WWII & the Holocaust ('lesson') — respectful tone */
  const lesCard = hstCard(d.fg,
    '**LESSONS OF THE SECOND WORLD WAR (1939–45)**\n• Hitler was appointed legally after winning the most seats, then used **laws** to strip away rights\n• **The Holocaust:** Nazi murder of about **six million Jews**, Roma & Sinti, disabled people, and others',
    { w: 690, size: 25, tab: 'NEVER AGAIN', tabCol: '#7F1D1D', stroke: '#94A3B8', boldFill: '#FFE45C' });

  /* 2. Elections alone are not enough ('above') */
  const abvCard = hstCard(d.fg,
    '**ELECTIONS ALONE ≠ A FREE SOCIETY**\n• Majority rule can clash with **minority rights**\n• **Human rights** belong to every person simply for being human — standing **ABOVE** any government!',
    { w: 675, size: 26, tab: 'CORE PRINCIPLE', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 3. Nuremberg & UN 1945 ('un') */
  const unCard = hstCard(d.fg,
    '**1945–46: ACCOUNTABILITY & THE UNITED NATIONS**\n• **Nuremberg trials (1945–46):** Nazis tried for **‘crimes against humanity’**\n• **United Nations** founded **24 October 1945**\n• Human Rights Commission chaired by **Eleanor Roosevelt**',
    { w: 685, size: 25, tab: 'BUILDING A WORLD STANDARD', tabCol: '#1D4ED8', stroke: HST.sky, boldFill: '#FFE45C' });

  /* 4. Global drafters ('team') */
  const teamCard = hstCard(d.fg,
    '**A GLOBAL DRAFTING TEAM**\n• **Eleanor Roosevelt** (Chair, USA)  ·  **René Cassin** (France)\n• **Peng Chun Chang** (China)  ·  **Charles Malik** (Lebanon)\n• **Hansa Mehta** (India): changed wording to **‘all human beings’** instead of ‘all men’!',
    { w: 685, size: 25, tab: 'WORLDWIDE VOICES', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 5. 10 December 1948 Vote ('adopt') */
  const adoptCard = hstCard(d.fg,
    '**10 DECEMBER 1948 — PARIS (HUMAN RIGHTS DAY)**\nUniversal Declaration of Human Rights (**UDHR**) adopted!\n**48** votes FOR  ·  **0** AGAINST  ·  **8** abstentions\n**30 Articles** for every human being on Earth',
    { w: 675, size: 26, tab: 'HUMAN RIGHTS DAY', tabCol: '#15803D', stroke: HST.emerald, boldFill: '#FFE45C' });

  /* 6. Showpiece: Custom SVG UDHR 30-Article Hub-and-Spoke Card ('arts') */
  const hubG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -200, 'THE UDHR: KEY ARTICLES (10 DEC 1948 · 30 ARTICLES)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spokes from centre (0, -28)
  const spokePts = [[-205, -124], [205, -124], [-205, -28], [205, -28], [-205, 68], [205, 68]];
  spokePts.forEach(([sx, sy]) => {
    E('line', { x1: 0, y1: -28, x2: sx, y2: sy, stroke: '#94A3B8', 'stroke-width': 2.5 }, hubG);
  });

  // Centre hub ellipse
  E('ellipse', { cx: 0, cy: -28, rx: 86, ry: 50, fill: '#0C4A6E', stroke: HST.sky, 'stroke-width': 3.5 }, hubG);
  T(hubG, 0, -34, 'UDHR', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hubG, 0, -8, '30 Articles', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const artData = [
    [-216, -124, 'Articles 1–2',   'Born free & equal;',     'no discrimination',   '#1E3A5F', HST.sky],
    [ 216, -124, 'Articles 4–5',   'No slavery; no torture', 'or cruel treatment',  '#4C1D24', HST.crimson],
    [-216,  -28, 'Articles 9–11',  'No arbitrary arrest;',   'independent courts',  '#422B0D', HST.gold],
    [ 216,  -28, 'Articles 18–19', 'Freedom of thought,',    'religion & speech',   '#3B1D4E', HST.violet],
    [-216,   68, 'Article 21',     'Free, secret, equal',    'universal elections', '#144332', HST.emerald],
    [ 216,   68, 'Articles 23 & 26', 'Work, equal pay,',     'and education',       '#134E4A', HST.teal],
  ];
  const artNodes = artData.map(([x, y, hd, l1, l2, fill, stroke]) => {
    const g = G(hubG); tr(g, x, y);
    E('rect', { x: -116, y: -40, width: 232, height: 80, rx: 12, fill, stroke, 'stroke-width': 2.5 }, g);
    T(g, 0, -15, hd, { size: 18, weight: 800, anchor: 'middle', fill: stroke });
    T(g, 0, 8, l1, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 28, l2, { size: 16, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });

  // Verbatim Article 1 parchment strip at bottom
  E('rect', { x: -328, y: 128, width: 656, height: 92, rx: 14, fill: '#FEF9EC', stroke: '#B45309', 'stroke-width': 3 }, hubG);
  T(hubG, 0, 164, '“All human beings are born free and equal in dignity and rights.”', { size: 18.5, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(hubG, 0, 198, '— Universal Declaration of Human Rights, Article 1 (1948)', { size: 17, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });

  /* 7. Weakness vs Later Treaties ('weak') */
  const weakComp = hstCompare(d.fg,
    { title: '1948 LIMIT', body: 'A **declaration**, NOT a legally binding law!\nNo court in 1948 could punish countries that broke it', col: HST.amber },
    { title: 'LATER LEGAL FORCE', body: '**1950** European Convention on Human Rights (courts!)\n**1966** UN Covenants\nSet a **shared global standard**!', col: HST.emerald },
    { w: 700 }
  );

  /* 8. From Words to Reality: Civil Rights & Anti-Apartheid ('impact') */
  const impTL = hstTimeline(d.fg, 'FROM WORDS TO REALITY: GLOBAL RIGHTS CAMPAIGNS', [
    ['1955', '**Rosa Parks** & Montgomery boycott (1955–56)'],
    ['1963', '**Martin Luther King**: “I have a dream”'],
    ['1964', 'US **Civil Rights (1964)** & **Voting Rights (1965)**'],
    ['1994', '**South Africa**: **apartheid** ends; **Mandela**!'],
  ], { w: 740, stroke: HST.emerald });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('above') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('un') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('team') - 0.05, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('adopt') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('arts') - 0.05, { set: 'stage', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('weak') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('impact') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(lesCard, at('lesson') + 0.06, end('lesson') + 0.2, 775, 375);
  d.pop(abvCard, at('above') + 0.06, end('above') + 0.2, 775, 375);
  d.pop(unCard, at('un') + 0.06, end('un') + 0.2, 775, 375);
  d.pop(teamCard, at('team') + 0.06, end('team') + 0.2, 775, 375);
  d.pop(adoptCard, at('adopt') + 0.06, end('adopt') + 0.2, 775, 375);
  d.pop(hubG, at('arts') + 0.06, end('arts') + 0.2, 775, 385);
  d.pop(weakComp, at('weak') + 0.06, end('weak') + 0.2, 785, 370);
  d.pop(impTL, at('impact') + 0.06, end('impact') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    artNodes.forEach((n, i) => op(n, P(t, mid('arts', 0.06 + i * 0.11), 0.26, pop)));
    if (t >= at('impact') - 0.05 && t <= end('impact') + 0.3) {
      impTL.step(1 + P(t, mid('impact', 0.22), 0.28, linear) + P(t, mid('impact', 0.44), 0.28, linear) + P(t, mid('impact', 0.66), 0.28, linear));
    }
  };
});
