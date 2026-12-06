/* Scene 1: John's Angevin inheritance (1199).
   Showpiece: Custom SVG Angevin Family Tree (Henry II & Eleanor -> 4 sons -> Arthur 12 vs John 32),
   Feudal Vassalage hierarchy, Royal Treasury Drain Gauge (150,000 marks ransom),
   1199 Disputed Succession comparison, and 1202-1203 Mirebeau / Arthur rumour timeline. */
scene('inheritance', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('quill'); d.who('tick'); d.who('arjun');

  /* 1. Angevin Empire overview card ('empire') */
  const empCard = hstCard(d.fg, '**THE ANGEVIN EMPIRE** (John born **1166**)\nParents: **Henry II** (1154–1189) + **Eleanor of Aquitaine**\nStretched from the Scottish border to the Pyrenees:\n**England** + **Normandy, Anjou, Maine, Touraine, Aquitaine**', { w: 690, size: 26, tab: 'INHERITED EMPIRE', tabCol: '#6D28D9', stroke: HST.violet, boldFill: '#FFE45C' });

  /* 2. Feudal Vassalage Diagram ('vassal') */
  const vasG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, vasG);
  T(vasG, 0, -176, 'KEY TERM: VASSAL', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vasG, 0, -140, 'Holds land from a lord in return for loyalty & service', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Top box: King of France
  E('rect', { x: -220, y: -102, width: 440, height: 86, rx: 16, fill: '#1E3A8A', stroke: HST.sky, 'stroke-width': 3.5 }, vasG);
  T(vasG, 0, -64, 'KING OF FRANCE (Overlord)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vasG, 0, -34, 'Official overlord of French lands', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Arrow down
  const vasArr = arrow(vasG, 0, -12, 0, 62, { color: HST.gold, width: 6, head: 18 });
  T(vasG, 14, 32, 'French lands held as a VASSAL', { size: 18, weight: 800, anchor: 'start', fill: '#FDE68A', font: FB });
  // Bottom box: King of England
  E('rect', { x: -240, y: 68, width: 480, height: 118, rx: 16, fill: '#3B1822', stroke: HST.amber, 'stroke-width': 3.5 }, vasG);
  T(vasG, 0, 108, 'KING OF ENGLAND', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vasG, 0, 138, 'Independent king in **England**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC', font: FB });
  T(vasG, 0, 166, 'Yet a **vassal** to France for Normandy & Aquitaine!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece Custom SVG Angevin Family Tree ('lackland') */
  const treeG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -192, 'THE ANGEVIN FAMILY TREE', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Parents
  E('rect', { x: -225, y: -168, width: 450, height: 64, rx: 14, fill: '#312E81', stroke: '#A5B4FC', 'stroke-width': 3 }, treeG);
  T(treeG, 0, -140, 'Henry II (1154–1189)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(treeG, 0, -114, 'married Eleanor of Aquitaine', { size: 18, weight: 700, anchor: 'middle', fill: '#C7D2FE', font: FB });
  // Branches
  E('line', { x1: 0, y1: -104, x2: 0, y2: -74, stroke: '#94A3B8', 'stroke-width': 3 }, treeG);
  E('line', { x1: -246, y1: -74, x2: 246, y2: -74, stroke: '#94A3B8', 'stroke-width': 3 }, treeG);
  const sons = [
    [-246, 'Henry', 'Young King', 'died 1183', '#334155', '#94A3B8'],
    [-82,  'Richard I', 'Lionheart', 'died 1199', '#334155', '#94A3B8'],
    [82,   'Geoffrey', 'of Brittany', 'died 1186', '#334155', '#94A3B8'],
    [246,  'JOHN', '“Lackland”', 'born 1166', '#92400E', '#FFE45C'],
  ];
  const sonCrosses = [];
  sons.forEach(([cx, n1, n2, n3, fill, stroke], idx) => {
    E('line', { x1: cx, y1: -74, x2: cx, y2: -44, stroke: '#94A3B8', 'stroke-width': 3 }, treeG);
    E('rect', { x: cx - 74, y: -44, width: 148, height: 108, rx: 12, fill, stroke, 'stroke-width': 3 }, treeG);
    T(treeG, cx, -12, n1, { size: 22, weight: 800, anchor: 'middle', fill: idx === 3 ? '#FFE45C' : '#FFFFFF' });
    T(treeG, cx, 16, n2, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(treeG, cx, 44, n3, { size: 17, weight: 700, anchor: 'middle', fill: idx === 3 ? '#FDE68A' : '#FCA5A5', font: FB });
    if (idx < 3) {
      const cr = cross(treeG, 24, '#EF4444'); tr(cr, cx, 10);
      sonCrosses.push(cr);
    }
  });
  // Geoffrey -> Arthur box below
  E('line', { x1: 82, y1: 64, x2: 82, y2: 112, stroke: '#F87171', 'stroke-width': 3 }, treeG);
  E('rect', { x: -42, y: 112, width: 248, height: 78, rx: 12, fill: '#450A0A', stroke: '#F87171', 'stroke-width': 3 }, treeG);
  T(treeG, 82, 144, 'Arthur of Brittany (age 12)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(treeG, 82, 172, 'Son of John’s OLDER brother!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Note on Lackland
  E('rect', { x: -320, y: 112, width: 256, height: 78, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2.5 }, treeG);
  T(treeG, -192, 144, 'Youngest of 4 sons', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(treeG, -192, 172, 'Expected almost no land!', { size: 17, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  /* 4. Royal Treasury Drain Gauge ('richard') */
  const treasG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.crimson, 'stroke-width': 4 }, treasG);
  T(treasG, 0, -176, 'WHY WAS THE CROWN BROKE IN 1199?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(treasG, 0, -138, 'Richard I “the Lionheart” died 6 April 1199 (crossbow wound)', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const trBar = meter(treasG, { w: 540, h: 42, color: HST.gold, track: '#1E1B4B', label: 'ENGLISH ROYAL TREASURY' });
  tr(trBar, -270, -56);
  const trCosts = [
    ['Third Crusade', 'Huge war costs · only 6 months in England', HST.amber],
    ['150,000-Mark Ransom', '2–3× the Crown’s yearly income! (1 mark = 2/3 pound)', HST.crimson],
  ].map(([h, sub, col], i) => {
    const g = G(treasG); tr(g, 0, 56 + i * 96);
    E('rect', { x: -295, y: -36, width: 590, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -4, h, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 26, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });

  /* 5. Disputed Succession Compare ('rivals' + 'choice') */
  const rivalCmp = hstCompare(d.fg,
    { title: 'JOHN (aged 32)', body: '• **Adult brother**\n• Named heir by dying Richard\n• Backed by **Eleanor**, **William Marshal** & **Hubert Walter**', col: HST.gold },
    { title: 'ARTHUR (aged 12)', body: '• Son of **older brother** Geoffrey\n• Stronger strict **blood claim**\n• Backed by **Philip II** (seen as a French puppet)', col: HST.rose },
    { w: 710 }
  );
  const choiceStamp = hstStamp(d.fg, 'INHERITANCE + CHOICE', '#22C55E');

  /* 6. Crowned 27 May 1199 + 1066 Parallel ('crowned') */
  const crownG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, crownG);
  // Gold medieval crown SVG
  E('path', { d: 'M-82,-74 L-96,-142 L-42,-104 L0,-154 L42,-104 L96,-142 L82,-74 Z', fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, crownG);
  E('rect', { x: -86, y: -76, width: 172, height: 22, rx: 6, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 3 }, crownG);
  T(crownG, 0, -10, 'CROWNED AT WESTMINSTER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crownG, 0, 32, '27 May 1199', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -300, y: 66, width: 600, height: 112, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: HST.sky, 'stroke-width': 2.5 }, crownG);
  T(crownG, 0, 102, 'PATTERN WITH 1066:', { size: 22, weight: 800, anchor: 'middle', fill: HST.sky });
  T(crownG, 0, 134, '1066: Adult **Harold** beat young Edgar', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(crownG, 0, 162, '1199: Adult **John** beat 12-year-old Arthur!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. Dark Rumour: Arthur Vanishes ('arthur') */
  const arthTL = hstTimeline(d.fg, 'THE SHADOW OVER JOHN’S THRONE', [
    ['1193', 'John plotted with Philip II vs Richard'],
    ['1202', 'John captures **Arthur** at Mirebeau'],
    ['1203', 'Arthur **vanishes** — murder rumour!'],
  ], { w: 710, stroke: HST.crimson });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('vassal') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('lackland') - 0.05, { set: 'stage', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('richard') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('rivals') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('choice') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('crowned') - 0.05, { set: 'room', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('arthur') - 0.05, { conf: 'scroll', cast: { scroll: { x: 265, y: 445, s: 1.04, mood: 'sad' } } });

  d.pop(empCard, at('empire') + 0.06, end('empire') + 0.2, 775, 365);
  d.pop(vasG, at('vassal') + 0.06, end('vassal') + 0.2, 775, 385);
  d.pop(treeG, at('lackland') + 0.06, end('lackland') + 0.2, 775, 385);
  d.pop(treasG, at('richard') + 0.06, end('richard') + 0.2, 775, 385);
  d.pop(crownG, at('crowned') + 0.06, end('crowned') + 0.2, 775, 380);
  d.pop(arthTL, at('arthur') + 0.06, end('arthur') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    vasArr.set(P(t, mid('vassal', 0.25), 0.55, easeOut));
    sonCrosses.forEach((cr, i) => op(cr, P(t, mid('lackland', 0.45 + i * 0.14), 0.25, pop)));
    // Treasury drains from 0.92 down to 0.08 during 'richard'
    const drain = P(t, mid('richard', 0.20), 2.2, ease);
    trBar.set(lerp(0.92, 0.08, drain));
    trCosts.forEach((g, i) => op(g, P(t, mid('richard', 0.22 + i * 0.28), 0.35, pop)));
    // Rivals comparison stays across rivals + choice
    const rvVis = win(t, at('rivals') - 0.05, end('choice') + 0.22, 0.22);
    op(rivalCmp, rvVis);
    if (rvVis > 0) tr(rivalCmp, 775, 345);
    const chOn = t >= mid('choice', 0.35) && t <= end('choice') + 0.22;
    op(choiceStamp, chOn ? 1 : 0);
    if (chOn) { tr(choiceStamp, 775, 575); choiceStamp.set(P(t, mid('choice', 0.35), 0.38, linear)); }
    arthTL.step(1 + P(t, mid('arthur', 0.25), 0.4, linear) + P(t, mid('arthur', 0.58), 0.4, linear));
  };
});
