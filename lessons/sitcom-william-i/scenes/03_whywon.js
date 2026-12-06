/* Scene 3: Why did William win at Hastings?
   PHL framework (Preparation, Harold, Luck), Showpiece custom SVG Linked Cause Web
   with animated causal link arrows (exploited / gave a chance / forced a rush),
   counterfactual wind test, and 5-mark model judgement. */
scene('whywon', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('room', hstArchive(d.bg));
  d.add('stage', hstStageBg(d.bg));
  d.who('ms_patel'); d.who('quill'); d.who('arjun'); d.who('tick'); d.who('scroll');

  // 1. PHL Intro banner
  const phlIntro = hstCard(d.fg, '**WHY DID WILLIAM WIN? USE PHL!**\nDon’t just retell the battle — sort causes into **3 boxes**:\n**P** = Preparation   ·   **H** = Harold’s problems   ·   **L** = Luck\nThen **link the boxes** and reach a judgement!', { w: 710, size: 26, tab: 'CAUSATION SKILL', tabCol: '#6D28D9', stroke: HST.gold, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Custom SVG Linked PHL Cause Web (spans prep, harold, luck, arrows)
  const webG = G(d.fg);
  E('rect', { x: -370, y: -250, width: 740, height: 500, rx: 22, fill: 'rgba(18,14,30,0.97)', stroke: HST.gold, 'stroke-width': 4 }, webG);
  T(webG, 0, -210, 'WHY WILLIAM WON · LINKED PHL CAUSE WEB', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  // Box P (top-left)
  const boxP = G(webG); tr(boxP, -198, -82);
  E('rect', { x: -148, y: -96, width: 296, height: 192, rx: 16, fill: '#1E2952', stroke: HST.sky, 'stroke-width': 3.5 }, boxP);
  T(boxP, 0, -64, 'P · PREPARATION', { size: 21, weight: 800, anchor: 'middle', fill: HST.sky });
  T(boxP, -134, -30, '• ~700 ships + horses', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
  T(boxP, -134, 0, '• Pope Alexander II banner', { size: 17, weight: 700, fill: '#FFE45C', font: FB });
  T(boxP, -134, 30, '• Archers + infantry + knights', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
  T(boxP, -134, 60, '• Helmet rally & feigned retreats', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });

  // Box H (top-right)
  const boxH = G(webG); tr(boxH, 198, -82);
  E('rect', { x: -148, y: -96, width: 296, height: 192, rx: 16, fill: '#45121B', stroke: HST.rose, 'stroke-width': 3.5 }, boxH);
  T(boxH, 0, -64, 'H · HAROLD’S PROBLEMS', { size: 20, weight: 800, anchor: 'middle', fill: HST.rose });
  T(boxH, -134, -30, '• ~200 mi march each way', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
  T(boxH, -134, 0, '• Fought 14 Oct (didn’t wait)', { size: 17, weight: 700, fill: '#FFE45C', font: FB });
  T(boxH, -134, 30, '• Very few English archers', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
  T(boxH, -134, 60, '• Fyrd broke ranks downhill', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });

  // Box L (bottom-centre)
  const boxL = G(webG); tr(boxL, 0, 145);
  E('rect', { x: -292, y: -82, width: 584, height: 164, rx: 16, fill: '#422006', stroke: HST.amber, 'stroke-width': 3.5 }, boxL);
  T(boxL, 0, -50, 'L · LUCK & TIMING', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE047' });
  T(boxL, -270, -16, '• Southern army sent home 8 Sept  ·  Hardrada invaded first', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  T(boxL, -270, 16, '• Contrary winds delayed William until Harold was 250 mi north', { size: 18, weight: 700, fill: '#FFE45C', font: FB });
  T(boxL, -270, 48, '• Harold & both brothers killed late in the day', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });

  // Causal link arrows between P, H, L (appear on 'arrows' line!)
  const linkG = G(webG);
  const arrPH = arrow(linkG, -42, -82, 42, -82, { color: '#56D69B', width: 5, head: 14 });
  T(linkG, 0, -104, 'exploited', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const arrLP = arrow(linkG, -125, 62, -175, 18, { color: '#FDE047', width: 5, head: 14 });
  T(linkG, -248, 44, 'gave opening', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE047' });
  const arrLH = arrow(linkG, 125, 62, 175, 18, { color: '#FB7185', width: 5, head: 14 });
  T(linkG, 248, 44, 'forced rush', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });

  // 3. Counterfactual card
  const counterCard = hstCard(d.fg, '**COUNTERFACTUAL TEST**\nSuppose the wind changed in **mid-August** while Harold’s full army still guarded the south coast — luck vanishes!\nYet even against a tired wall, a weaker commander could still have lost.', { w: 710, size: 26, tab: 'THINK DEEPER', tabCol: '#0284C7', stroke: HST.sky, boldFill: '#FFE45C' });

  // 4. 5-mark model judgement card
  const judgeCard = hstCard(d.fg, '**5-MARK JUDGEMENT MODEL**\n“Harold lost rather than William winning” → **Disagree overall!**\nHarold’s mistakes created weaknesses, **but** they only turned fatal because **William’s prepared army and leadership** could exploit them.', { w: 720, size: 26, tab: 'EXPLAIN THE ARROWS', tabCol: '#0F766E', stroke: HST.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { ms_patel: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('prep') - 0.05, { set: 'stage', cast: { quill: { x: 210, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('harold') - 0.05, { set: 'stage', cast: { arjun: { x: 210, y: 495, s: 0.92, mood: 'shock' } } })
    .shot(at('luck') - 0.05, { set: 'stage', cast: { tick: { x: 215, y: 470, s: 0.92, mood: 'shock' } } })
    .shot(at('arrows') - 0.05, { set: 'stage', cast: { ms_patel: { x: 210, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('counter') - 0.05, { conf: 'arjun', cast: { arjun: { x: 235, y: 465, s: 1.0, mood: 'neutral' } } })
    .shot(at('judge') - 0.05, { set: 'room', cast: { scroll: { x: 225, y: 465, s: 0.95, mood: 'smug' } } });

  d.pop(phlIntro, at('phl') + 0.05, end('phl') + 0.15, 775, 365);
  d.pop(webG, at('prep') + 0.05, end('arrows') + 0.15, 780, 390);
  d.pop(counterCard, at('counter') + 0.05, end('counter') + 0.15, 780, 370);
  d.pop(judgeCard, at('judge') + 0.05, end('judge') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    op(boxP, P(t, at('prep') + 0.08, 0.4, pop));
    op(boxH, P(t, at('harold') + 0.08, 0.4, pop));
    op(boxL, P(t, at('luck') + 0.08, 0.4, pop));
    const pArr = P(t, at('arrows') + 0.08, 0.45, ease);
    op(linkG, pArr);
    arrLP.set(P(t, at('arrows') + 0.1, 0.4, ease));
    arrLH.set(P(t, mid('arrows', 0.28), 0.4, ease));
    arrPH.set(P(t, mid('arrows', 0.52), 0.4, ease));
  };
});
