/* Scene 0: Cold open (no card). Room H2, Raffles Quay Academy, Singapore.
   Quill unveils his 3-bullet "Mao's China" revision poster full of classic misconceptions
   (1911 Mao topples emperor, 1934 Long March huge battle victory, 1949 Mao wins election).
   Tick, Scroll and Arjun correct all three; Ms Patel sets the Term 2 Dictatorships enquiry;
   Archive Fever Ep 8 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', hstArchive(d.bg));
  d.add('title', hstTitle(d.bg, 'Episode 8: Mao and Communist China'), (t, g) => g.set(clamp((t - at('title')) / 1.7)));

  d.who('arjun'); d.who('ms_patel'); d.who('scroll'); d.who('tick'); d.who('quill');

  const loc = pill('Room H2 · Raffles Quay Academy · Singapore', { stroke: HST.gold });

  /* Custom Showpiece: Quill's 3-Bullet Misconception Poster */
  const posterG = G(d.fg);
  E('rect', { x: -335, y: -230, width: 670, height: 460, rx: 22, fill: '#FEF9EC', stroke: '#92400E', 'stroke-width': 6 }, posterG);
  E('rect', { x: -315, y: -210, width: 630, height: 56, rx: 12, fill: '#7F1D1D' }, posterG);
  T(posterG, 0, -172, "MAO'S CHINA IN 3 BULLETS!  (by Quill)", { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, yr, claim, sub, bg, bd) => {
    const r = G(posterG); tr(r, 0, y);
    E('rect', { x: -305, y: -52, width: 610, height: 104, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    E('rect', { x: -290, y: -34, width: 112, height: 68, rx: 10, fill: bd }, r);
    T(r, -234, 10, yr, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -158, -6, claim, { size: 24, weight: 800, fill: '#0F172A' });
    T(r, -158, 28, sub, { size: 19, weight: 600, fill: '#475569', font: FB });
    const xEl = cross(r, 26, '#DC2626'); tr(xEl, 262, 0);
    return { r, xEl };
  };
  const r1 = mkRow(-82, '1911', 'Mao topples China’s emperor!', '(Wait… how old was Mao?)', '#FEF3C7', '#B45309');
  const r2 = mkRow(40, '1934', 'Long March wins a huge battle!', '(Actually a 1-in-10 retreat!)', '#FCE7F3', '#BE185D');
  const r3 = mkRow(162, '1949', 'Mao wins China’s election!', '(No free elections — civil war!)', '#E0F2FE', '#0369A1');

  const err1Card = hstCard(d.fg, '**1911 REVOLUTION MYTH**\nMao Zedong was only **17 years old** in 1911!\nThe revolution belonged to **Sun Yat-sen’s** movement.', { w: 640, size: 28, tab: 'CHRONOLOGY CHECK', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });
  const err2Card = hstCard(d.fg, '**LONG MARCH (1934–35)**\nNot a battle victory — a desperate **retreat**!\nRoughly **9 in 10** marchers never arrived.\n**Propaganda** turned survival into legend.', { w: 640, size: 27, tab: 'MYTH VS EVIDENCE', tabCol: '#991B1B', stroke: HST.rose, boldFill: '#FFE45C' });
  const err3Card = hstCard(d.fg, '**HOW MAO TOOK POWER (1949)**\nNo free election! The Communists won a brutal **civil war** and built a **one-party state**.', { w: 640, size: 28, tab: 'STRIKE THREE', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  const enqCard = hstCard(d.fg, '**TERM 2 ENQUIRY QUESTION**\nUnder what circumstances did **dictatorships** come to power?\n**1.** Crisis   **2.** Weak government   **3.** Leadership', { w: 680, size: 28, tab: 'DICTATORSHIPS · CHINA', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });
  const roadCard = hstCard(d.fg, '**FROM 1911 TO 1976**\n• Crisis, Civil War & Long March (**1839–1949**)\n• Land Reform & Five-Year Plan (**1950–57**)\n• Great Leap Forward (**1958–62**) & Cultural Rev (**1966–76**)', { w: 680, size: 26, tab: 'EPISODE ROADMAP', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  const st1 = hstStamp(d.fg, 'AGE 17!', '#EF4444');
  const st3 = hstStamp(d.fg, 'CIVIL WAR!', '#38BDF8');

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('poster') - 0.05, { set: 'room', cast: { quill: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('err1') - 0.05, { conf: 'tick', cast: { tick: { x: 260, y: 445, s: 1.06, mood: 'shock', sweat: 1 } } })
    .shot(at('err2') - 0.05, { conf: 'scroll', cast: { scroll: { x: 260, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('err3') - 0.05, { conf: 'arjun', cast: { arjun: { x: 260, y: 455, s: 1.04, mood: 'smug' } } })
    .shot(at('enquiry') - 0.05, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('road') - 0.05, { set: 'room', cast: { arjun: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      arjun:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      ms_patel: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      scroll:   { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tick:     { x: 808, y: 635, s: 0.44, mood: 'happy' },
      quill:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('quill', at('poster') + 0.1, 2.7);
  d.lower('tick', at('err1') + 0.1, 2.6);
  d.lower('scroll', at('err2') + 0.1, 2.6);
  d.lower('arjun', at('err3') + 0.1, 2.6);
  d.lower('ms_patel', at('enquiry') + 0.1, 2.8);
  d.shake(at('err1') + 0.08, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(err1Card, at('err1') + 0.06, end('err1') + 0.2, 785, 340);
  d.pop(err2Card, at('err2') + 0.06, end('err2') + 0.2, 785, 365);
  d.pop(err3Card, at('err3') + 0.06, end('err3') + 0.2, 785, 340);
  d.pop(enqCard, at('enquiry') + 0.06, end('enquiry') + 0.2, 775, 365);
  d.pop(roadCard, at('road') + 0.06, end('road') + 0.2, 775, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const pVis = win(t, at('poster') - 0.05, end('poster') + 0.2, 0.2);
    op(posterG, pVis);
    if (pVis > 0) {
      tr(posterG, 775, 390, 0.94);
      op(r1.r, P(t, mid('poster', 0.08), 0.25, pop));
      op(r2.r, P(t, mid('poster', 0.36), 0.25, pop));
      op(r3.r, P(t, mid('poster', 0.66), 0.25, pop));
      op(r1.xEl, 0); op(r2.xEl, 0); op(r3.xEl, 0);
    }
    const s1 = t >= mid('err1', 0.38) && t <= end('err1') + 0.2;
    op(st1, s1 ? 1 : 0);
    if (s1) { tr(st1, 785, 555); st1.set(P(t, mid('err1', 0.38), 0.36, linear)); }
    const s3 = t >= mid('err3', 0.42) && t <= end('err3') + 0.2;
    op(st3, s3 ? 1 : 0);
    if (s3) { tr(st3, 785, 555); st3.set(P(t, mid('err3', 0.42), 0.36, linear)); }
  };
});
