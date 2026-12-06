/* Scene 1: The early Nazi Party, 1919–28 (early).
   Showpiece: Animated 5-step Early Nazi Party Timeline (1919–28), verbatim Point 1 quote
   (Feb 1920), explicit debunking of Nazi racist lies (~100,000 Jewish Germans in WW1),
   1923 Munich Putsch failure, and Before/After Tactics Pivot comparison. */
scene('early', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('tick'); d.who('scroll'); d.who('arjun');

  const rootsCard = hstCard(d.fg, '**ADOLF HITLER & THE DAP (1919)**\n• Born in Austria (**1889**); fought in German army in WW1\n• Furious at defeat & the Treaty of Versailles\n• **Sept 1919**: joined Anton Drexler’s tiny **German Workers’ Party (DAP)** in Munich', { w: 695, size: 25, tab: 'SEPTEMBER 1919', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  const tl = hstTimeline(d.fg, 'EARLY NAZI PARTY MILESTONES (1919–1921)', [
    ['Sep 1919', 'Hitler joins tiny **DAP** in Munich'],
    ['Feb 1920', 'Renamed **NSDAP** (Nazis); **25-Point Programme**'],
    ['1921', 'Hitler becomes **leader**; sets up **SA** (Brownshirts)'],
  ], { w: 710, stroke: HST.amber });

  const quoteBox = hstQuote(d.fg, {
    text: 'We demand the union of all Germans to form a Greater Germany.',
    who: 'Point 1, Nazi 25-Point Programme',
    when: 'February 1920',
    w: 700,
    size: 27,
  });
  const aimsCard = hstCard(d.fg, '**CORE NAZI AIMS:** Overturn Versailles · **Lebensraum** (“living space” in eastern Europe) · “National community” · One all-powerful dictator', { w: 700, size: 23, stroke: HST.gold, boldFill: '#FFE45C' });

  /* Serious, dignified debunking card */
  const raceCard = hstCard(d.fg, '**NAZI RACISM & ANTISEMITISM — FALSE LIES**\n• **Antisemitism** = hostility to or hatred of Jewish people\n• False claim of a superior “Aryan” race — **there is NO “master race”**\n• About **100,000 Jewish Germans** served in the German army in WW1\n• These racist lies were later used to justify persecution and murder', { w: 710, size: 24, tab: 'FACT CHECK', tabCol: '#991B1B', stroke: HST.crimson, boldFill: '#FFE45C' });

  /* Munich Putsch ('putsch') */
  const putschCard = hstCard(d.fg, '**8–9 NOVEMBER 1923: MUNICH PUTSCH**\n• **Putsch** = attempt to seize power by force\n• Hitler & ~**2,000** supporters marched in Munich\n• Police opened fire: **16 Nazis** & **4 police officers** killed\n• Army & police stayed loyal to the Weimar Republic', { w: 700, size: 25, tab: 'FORCE FAILED', tabCol: '#DC2626', stroke: HST.crimson, boldFill: '#FFE45C' });
  const failStamp = hstStamp(d.fg, 'FAILED!', '#EF4444');

  /* 1924 Trial & Mein Kampf ('trial') */
  const trialCard = hstCard(d.fg, '**1924: TRIAL & MEIN KAMPF**\n• Violent coup could not beat a loyal state & army\n• Yet Hitler’s trial brought **national publicity**\n• In prison he wrote **Mein Kampf** (“My Struggle”), setting out his ideas & new strategy', { w: 695, size: 25, tab: 'TURNING POINT', tabCol: '#0369A1', stroke: HST.sky, boldFill: '#FFE45C' });

  /* Tactics Pivot Compare ('legal') */
  const pivotCmp = hstCompare(d.fg,
    { title: '1923: FORCE', body: '• Armed **Munich Putsch**\n• Army & police loyal\n• Crushed in one day\n• Hitler jailed', col: HST.crimson },
    { title: 'AFTER 1924: BALLOT BOX', body: '• Party refounded **1925**\n• Win power **legally** via votes\n• Use democracy’s freedoms\n• Destroy democracy from within', col: HST.emerald },
    { w: 710 }
  );

  /* May 1928 Fringe check ('fringe') */
  const fringeCard = hstCard(d.fg, '**MAY 1928 ELECTION: STILL ON THE FRINGE**\nDuring the 1924–29 recovery, the Nazis won just:\n• **12 Reichstag seats** — only **2.6%** of the vote!\nThey needed a crisis before mass voters would listen.', { w: 695, size: 26, tab: 'MAY 1928', tabCol: '#B45309', stroke: HST.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('nsdap') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('quote') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'neutral' } } })
    .shot(at('racism') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('putsch') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('trial') - 0.05, { set: 'room', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('legal') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('fringe') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'smug' } } });

  d.shake(mid('putsch', 0.55), 8);
  d.pop(rootsCard, at('roots') + 0.06, end('roots') + 0.2, 775, 370);
  d.pop(tl, at('nsdap') + 0.06, end('nsdap') + 0.2, 775, 370);
  d.pop(quoteBox, at('quote') + 0.06, end('quote') + 0.2, 785, 290);
  d.pop(aimsCard, mid('quote', 0.42), end('quote') + 0.2, 785, 515);
  d.pop(raceCard, at('racism') + 0.06, end('racism') + 0.2, 775, 375);
  d.pop(putschCard, at('putsch') + 0.06, end('putsch') + 0.2, 775, 340);
  d.pop(trialCard, at('trial') + 0.06, end('trial') + 0.2, 775, 370);
  d.pop(pivotCmp, at('legal') + 0.06, end('legal') + 0.2, 775, 380);
  d.pop(fringeCard, at('fringe') + 0.06, end('fringe') + 0.25, 785, 370);

  return t => {
    d.upd(t);
    tl.step(1 + 2 * P(t, mid('nsdap', 0.15), 1.4, linear));
    const fs = t >= mid('putsch', 0.55) && t <= end('putsch') + 0.2;
    op(failStamp, fs ? 1 : 0);
    if (fs) { tr(failStamp, 775, 565); failStamp.set(P(t, mid('putsch', 0.55), 0.36, linear)); }
  };
});
