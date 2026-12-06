/* Scene 1: Early ideas — Athens to the first Parliaments.
   Showpieces: Athenian 1-in-10 dot grid (30,000 adult male citizens vs 250k-300k inhabitants),
   Pericles (c. 431 BC) & Magna Carta Clause 39 (1215) verbatim primary source quotes,
   Roman Republic vs Democracy comparison, and 1215 -> 1265 -> 1295 Parliament timeline. */
scene('early', S => {
  const { at, end, mid } = S;
  const d = hstDirector(S);

  d.add('stage', hstStageBg(d.bg));
  d.add('room', hstArchive(d.bg));
  d.who('ms_patel'); d.who('scroll'); d.who('arjun'); d.who('tick'); d.who('quill');

  /* 1. Democracy etymology + Athens c. 508 BC ('etym') */
  const etymCard = hstCard(d.fg,
    '**DEMOCRACY** = Greek **demos** (people) + **kratos** (power)\n• **Athens (c. 508 BC, Cleisthenes):** **direct democracy**\n• Citizens voted directly in the **Assembly**, picked officials **by lot**, & could **ostracise** (exile 10 yrs) rivals',
    { w: 680, size: 26, tab: 'DIRECT DEMOCRACY', tabCol: '#0F766E', stroke: HST.teal, boldFill: '#FFE45C' });

  /* 2. Pericles verbatim quote ('pericles') */
  const periQuote = hstQuote(d.fg, {
    text: 'Our constitution is called a democracy because power is in the hands not of a minority but of the whole people.',
    who: 'Pericles (reported by Thucydides)',
    when: 'c. 431 BC',
    w: 700, size: 27,
  });

  /* 3. Showpiece: Athenian 1-in-10 Citizen Dot Grid ('excl') */
  const gridG = G(d.fg);
  E('rect', { x: -348, y: -232, width: 696, height: 464, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: HST.gold, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -184, 'ATHENS: WHO ACTUALLY VOTED? (~1 IN 10)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dots = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      const idx = row * 10 + col;
      const isCit = idx < 5; // 5 out of 50 = exact 1 in 10!
      const cx = -270 + col * 60, cy = -124 + row * 48;
      const c = E('circle', {
        cx, cy, r: 15,
        fill: isCit ? '#FFE45C' : '#334155',
        stroke: isCit ? '#F59E0B' : '#64748B',
        'stroke-width': 2.5,
      }, gridG);
      dots.push({ c, isCit, idx });
    }
  }
  E('rect', { x: -308, y: 118, width: 292, height: 86, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: HST.gold, 'stroke-width': 2.5 }, gridG);
  T(gridG, -162, 152, '~30,000 VOTED (~1 in 10)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gridG, -162, 182, 'Adult male Athenian citizens', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 12, y: 118, width: 298, height: 86, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: HST.crimson, 'stroke-width': 2.5 }, gridG);
  T(gridG, 161, 152, 'EXCLUDED (250k–300k total)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gridG, 161, 182, 'Women · Enslaved · Metics', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. Roman Republic vs Democracy ('rome') */
  const romeComp = hstCompare(d.fg,
    { title: 'ROMAN REPUBLIC (509 BC)', body: '**No monarch** (republic)\nTwo **consuls** elected yearly\nAdvised by the **Senate**\n**Rich families dominated**', col: HST.sky },
    { title: 'TRUE DEMOCRACY', body: 'Ordinary citizens hold power\nVotes **not weighted** by wealth\n**Republic** does NOT automatically mean **democracy**!', col: HST.emerald },
    { w: 700 }
  );
  const repStamp = hstStamp(d.fg, 'REPUBLIC ≠ DEMOCRACY!', '#F59E0B');

  /* 5. Magna Carta Quote ('magna') */
  const mcQuote = hstQuote(d.fg, {
    text: 'No free man shall be seized or imprisoned … except by the lawful judgement of his equals or by the law of the land.',
    who: 'Magna Carta, Clause 39 (+ Clause 12: common counsel)',
    when: '15 Jun 1215',
    w: 700, size: 26,
  });

  /* 6. Magna Carta limit ('mclim') */
  const mcLimCard = hstCard(d.fg,
    '**MAGNA CARTA (1215): LIMITATIONS**\n• Protected **barons** and **‘free men’** — NOT unfree peasants (**villeins**)\n• Put the **king under the law**, NOT ordinary people in charge!',
    { w: 660, size: 27, tab: 'EXAM CHECK', tabCol: '#DC2626', stroke: HST.rose, boldFill: '#FFE45C' });

  /* 7. Representative Parliaments timeline ('parl') */
  const parlTL = hstTimeline(d.fg, 'ENGLAND’S FIRST REPRESENTATIVE PARLIAMENTS', [
    ['1215', '**Magna Carta** — king under law; common counsel'],
    ['1265', '**de Montfort** — first **burgesses** (towns) + knights'],
    ['1295', '**Model Parliament** (Edward I) — Commons roots'],
  ], { w: 740, stroke: HST.gold });

  /* 8. Taxes & 40-shilling rule ('tax') */
  const taxCard = hstCard(d.fg,
    '**WHY DID KINGS SHARE ANY VOICE?**\n**Bargain:** **Taxes** in return for a **say**!\n• Medieval Parliaments represented **property**, not people\n• From c. **1430**: county vote needed **40-shilling** freehold land (lasted until **1832**!)',
    { w: 670, size: 26, tab: 'TAXES & PROPERTY', tabCol: '#B45309', stroke: HST.amber, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pericles') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('excl') - 0.05, { set: 'stage', cast: { arjun: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('rome') - 0.05, { set: 'stage', cast: { tick: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('magna') - 0.05, { set: 'room', cast: { scroll: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('mclim') - 0.05, { conf: 'arjun', cast: { arjun: { x: 265, y: 455, s: 1.06, mood: 'smug' } } })
    .shot(at('parl') - 0.05, { set: 'stage', cast: { ms_patel: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tax') - 0.05, { set: 'room', cast: { quill: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(etymCard, at('etym') + 0.06, end('etym') + 0.2, 775, 375);
  d.pop(periQuote, at('pericles') + 0.06, end('pericles') + 0.2, 775, 375);
  d.pop(gridG, at('excl') + 0.06, end('excl') + 0.2, 775, 385);
  d.pop(romeComp, at('rome') + 0.06, end('rome') + 0.2, 775, 330);
  d.pop(mcQuote, at('magna') + 0.06, end('magna') + 0.2, 775, 375);
  d.pop(mcLimCard, at('mclim') + 0.06, end('mclim') + 0.2, 785, 370);
  d.pop(parlTL, at('parl') + 0.06, end('parl') + 0.2, 775, 380);
  d.pop(taxCard, at('tax') + 0.06, end('tax') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Dot grid highlight wave
    const pGrid = P(t, at('excl') + 0.12, 0.9, linear);
    dots.forEach(({ c, isCit, idx }) => {
      const k = clamp((pGrid * 50 - idx) * 0.6);
      op(c, isCit ? 1 : 0.25 + 0.75 * k);
    });
    // Republic stamp
    const rs = t >= mid('rome', 0.56) && t <= end('rome') + 0.2;
    op(repStamp, rs ? 1 : 0);
    if (rs) { tr(repStamp, 775, 575, 0.84); repStamp.set(P(t, mid('rome', 0.56), 0.36, linear)); }
    // Parliament timeline progressive steps
    if (t >= at('parl') - 0.05 && t <= end('parl') + 0.3) {
      parlTL.step(1 + P(t, mid('parl', 0.22), 0.35, linear) + P(t, mid('parl', 0.58), 0.35, linear));
    }
  };
});
