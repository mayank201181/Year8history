/* History kit: recurring cast, sets and visual props of ARCHIVE FEVER, the Claude-inspired
   Sitcom for Year 8 History. Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "hist"].
   Every top-level name here starts with `hst` or `HST`. */

const HST = {
  ink: '#1E293B', navy: '#1B1626',
  gold: '#F5B731', amber: '#F59E0B', crimson: '#EF4444', rose: '#F06A8A',
  sky: '#38BDF8', teal: '#14B8A6', emerald: '#22C55E', violet: '#A78BFA', parchment: '#FEF9EC',
};

const HST_CAST = {
  arjun:    { name: 'ARJUN NAIR, 13', role: 'Year 8 · Raffles Quay Academy · Source detective.' },
  ms_patel: { name: 'MS PATEL', role: 'Head of Year 8 History · Never confuses cause with consequence.' },
  scroll:   { name: 'SCROLL', role: 'Talking parchment · Demanding exact dates & provenance since 1215.' },
  tick:     { name: 'TICK', role: 'Brass pocket watch · Keeps every timeline in strict order.' },
  quill:    { name: 'QUILL', role: 'Dramatic feather pen · Prone to exaggeration · Fact-checked daily.' },
};

const HST_TINT = {
  arjun: ['#19253B', '#2C4266'], ms_patel: ['#2B182E', '#4F2A54'],
  scroll: ['#332411', '#5E421F'], tick: ['#142B2D', '#244E52'],
  quill: ['#38141E', '#6B2438'], narr: ['#1A1828', '#302C4A'],
};

function hstConf(parent, who) { const c = HST_TINT[who] || HST_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function hstLower(parent, kind) { const c = HST_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

function hstPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function hstOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function hstView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function hstOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function hstShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

function hstWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function hstCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === 'arjun') {
    c = scMake(parent, Object.assign(S, { seed: 13, bob: 2,
      draw: g => {
        const skin = '#C68B59', hair = '#181416';
        // burgundy cardigan over white shirt
        E('path', { d: 'M-100,140 Q-96,62 -40,52 L40,52 Q96,62 100,140 Z', fill: '#7F1D1D', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-26,52 L0,120 L26,52 Z', fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('polygon', { points: '-8,56 8,56 12,118 0,132 -12,118', fill: '#F59E0B', stroke: SC_INK, 'stroke-width': 2.5 }, g);
        E('rect', { x: -18, y: 28, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -30, rx: 72, ry: 78, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-78,-112 0,-116 Q78,-112 74,-34 Q46,-82 0,-78 Q-48,-82 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -22, eye: 14, gap: 50, mouthW: 34, mouthY: 32, lidCol: '#B07645' },
      sweat: [[-70, -70], [72, -62]],
    }));
  } else if (kind === 'ms_patel') {
    c = scMake(parent, Object.assign(S, { seed: 21, bob: 1.5, mood: o.mood || 'neutral',
      draw: g => {
        const skin = '#C99062', hair = '#1A1315';
        E('path', { d: 'M-82,-22 Q-86,42 -66,64 L66,64 Q86,42 82,-22 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('path', { d: 'M-104,140 Q-100,58 -42,48 L42,48 Q100,58 104,140 Z', fill: '#4C1D95', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-30,48 L0,122 L30,48 Z', fill: '#FEF3C7', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 82, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-76,-110 0,-114 Q76,-110 74,-34 Q54,-76 0,-74 Q-54,-76 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#B37A4E' },
      sweat: [[-68, -76], [70, -70]],
    }));
    const gl = G(c.firstChild); tr(gl, 0, -22);
    [-25, 25].forEach(x => E('circle', { cx: x, cy: 0, r: 19, fill: 'rgba(255,255,255,0.12)', stroke: '#F5B731', 'stroke-width': 4 }, gl));
    E('line', { x1: -6, y1: 0, x2: 6, y2: 0, stroke: '#F5B731', 'stroke-width': 4 }, gl);
  } else if (kind === 'scroll') {
    c = scMake(parent, Object.assign(S, { seed: 31, bob: 5, mood: o.mood || 'smug',
      draw: g => {
        // parchment body + rolled ends
        E('rect', { x: -86, y: -96, width: 172, height: 192, rx: 14, fill: linGrad('#FEF3C7', '#E8D5A3', true), stroke: SC_INK, 'stroke-width': 4.5 }, g);
        E('rect', { x: -102, y: -110, width: 204, height: 26, rx: 13, fill: '#D97706', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('rect', { x: -102, y: 84, width: 204, height: 26, rx: 13, fill: '#D97706', stroke: SC_INK, 'stroke-width': 4 }, g);
        // red wax seal at bottom right
        E('circle', { cx: 66, cy: 66, r: 22, fill: '#DC2626', stroke: SC_INK, 'stroke-width': 3.5 }, g);
        T(g, 66, 73, '★', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE047' });
      },
      face: { x: 0, y: -12, eye: 16, gap: 56, mouthW: 36, mouthY: 40, lidCol: '#E2C98E' },
      sweat: [[-78, -68], [78, -68]],
    }));
  } else if (kind === 'tick') {
    let hand = null;
    c = scMake(parent, Object.assign(S, { seed: 41, bob: 6, mood: o.mood || 'happy',
      draw: g => {
        E('circle', { cx: 0, cy: -116, r: 20, fill: 'none', stroke: '#F5B731', 'stroke-width': 8 }, g);
        E('rect', { x: -12, y: -104, width: 24, height: 18, rx: 4, fill: '#D97706', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('circle', { cx: 0, cy: 0, r: 96, fill: ball('#F5B731', '#B45309'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('circle', { cx: 0, cy: 0, r: 78, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 3.5 }, g);
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * TAU;
          E('line', { x1: (Math.cos(a) * 64).toFixed(1), y1: (Math.sin(a) * 64).toFixed(1), x2: (Math.cos(a) * 73).toFixed(1), y2: (Math.sin(a) * 73).toFixed(1), stroke: '#78350F', 'stroke-width': 3 }, g);
        }
        hand = E('line', { x1: 0, y1: -50, x2: 0, y2: -70, stroke: '#DC2626', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
      },
      face: { x: 0, y: -4, eye: 15, gap: 50, mouthW: 32, mouthY: 38, lidCol: '#EDE5CC' },
      sweat: [[-84, -56], [84, -56]],
      upd: (t) => { hand.setAttribute('transform', `rotate(${((t * 60) % 360).toFixed(1)} 0 0)`); },
    }));
  } else if (kind === 'quill') {
    c = scMake(parent, Object.assign(S, { seed: 53, bob: 8, mood: o.mood || 'happy',
      draw: g => {
        // dramatic plume feather + nib
        E('path', { d: 'M-16,120 L0,70 L16,120 Z', fill: '#CBD5E1', stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('path', { d: 'M0,84 C-78,60 -98,-26 -62,-100 C-26,-142 36,-138 66,-92 C96,-44 76,56 0,84 Z', fill: ball('#F43F5E', '#9F1239'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('path', { d: 'M0,84 Q-4,-20 6,-120', fill: 'none', stroke: '#FFE4E6', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.7 }, g);
      },
      face: { x: 0, y: -14, eye: 15, gap: 50, mouthW: 34, mouthY: 40, lidCol: '#BE123C' },
      sweat: [[-72, -52], [72, -52]],
    }));
  } else throw new Error('hstCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function hstTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1F162B', '#0E0A16', true) }, g);
  const logo = G(g); tr(logo, 600, 290);
  const kTag = chip(logo, 'CLAUDE-INSPIRED SITCOM · YEAR 8 HISTORY', { size: 24, fill: '#3B1E18', stroke: '#F5B731', sw: 3, color: '#F5B731' });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, 'ARCHIVE FEVER', { size: 96, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  hstOutline(t1, '#1F162B', 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 38, weight: 700, anchor: 'middle', fill: '#FEF3C7' });
  g.logo = logo; g.ep = ep;
  g.set = p => { const q = pop(clamp(p)); op(logo, clamp(p * 2.5)); tr(logo, 600, 280, Math.max(0.01, 0.72 + 0.28 * q)); };
  g.set(1);
  return g;
}

/* ---------- sets ---------- */
function hstArchive(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#EFE6D5', '#DFD0B8', true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#8B6B4A' }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#634A30' }, g);
  // window on right
  const w_ = G(g); tr(w_, 1015, 115);
  E('rect', { x: 0, y: 0, width: 160, height: 295, fill: linGrad('#8AD4FF', '#E4F4FF', true), stroke: '#FFF8EB', 'stroke-width': 10 }, w_);
  E('path', { d: 'M80,0 L80,295 M0,148 L160,148', stroke: '#FFF8EB', 'stroke-width': 7 }, w_);
  // archive corkboard / timeline board
  E('rect', { x: 340, y: 98, width: 640, height: 354, rx: 8, fill: '#78350F', stroke: '#451A03', 'stroke-width': 4 }, g);
  E('rect', { x: 354, y: 112, width: 612, height: 326, rx: 4, fill: '#FAF4E6' }, g);
  E('line', { x1: 390, y1: 275, x2: 930, y2: 275, stroke: '#B45309', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, g);
  T(g, 945, 142, 'H2', { size: 26, weight: 800, anchor: 'end', fill: '#92400E' });
  const post = (x, y, w, h, col, lines) => {
    const p = G(g); tr(p, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 6, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p);
    lines.forEach((l, k) => T(p, w / 2, 38 + k * 30, l, { size: 22, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(56, 150, 210, 110, '#FDE68A', ['WHO · WHEN', 'WHY?']);
  post(68, 295, 190, 136, '#FECDD3', ['CAUSE →', 'EVENT →', 'IMPACT']);
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#78350F', stroke: '#451A03', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#633312', stroke: '#451A03', 'stroke-width': 4 }, desk);
  g.upd = () => {};
  return g;
}

function hstStageBg(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1F172E', '#0F0B19', true) }, g);
  E('rect', { x: 0, y: 615, width: 1200, height: 135, fill: '#140E21' }, g);
  E('line', { x1: 0, y1: 615, x2: 1200, y2: 615, stroke: '#4C3375', 'stroke-width': 3 }, g);
  g.upd = () => {};
  return g;
}

/* ---------- history-on-screen props ---------- */
function hstCard(parent, text, o) {
  o = o || {};
  const w = o.w || 660, size = o.size || 30, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = hstWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(26,18,40,0.95)', stroke: o.stroke || HST.gold, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || '#FFE45C' }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 24, fill: o.tabCol || '#991B1B', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function hstQuote(parent, o) {
  o = o || {};
  const w = o.w || 720, size = o.size || 27;
  const lines = hstWrap(o.text || '', size, w - 90, FB, 700);
  const h = Math.max(185, lines.length * size * 1.34 + 106);
  const g = G(parent);
  E('rect', { x: -w / 2 + 6, y: -h / 2 + 8, width: w, height: h, rx: 20, fill: '#000000', opacity: 0.28 }, g);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 20, fill: '#FEF9EC', stroke: '#B45309', 'stroke-width': 4 }, g);
  E('rect', { x: -w / 2, y: -h / 2, width: 16, height: h, rx: 8, fill: '#B45309' }, g);
  T(g, -w / 2 + 34, -h / 2 + 52, '“', { size: 68, weight: 800, fill: '#D97706' });
  lines.forEach((l, k) => T(g, -w / 2 + 54, -h / 2 + 62 + k * size * 1.34, l, { size, weight: 700, fill: '#1E293B', boldFill: '#B91C1C', font: FB }));
  const attrTxt = [o.who, o.when].filter(Boolean).join(' · ');
  if (attrTxt) T(g, w / 2 - 30, h / 2 - 22, attrTxt, { size: 22, weight: 800, anchor: 'end', fill: '#78350F', font: FB });
  g.w = w; g.h = h;
  return g;
}

function hstTimeline(parent, title, events, o) {
  o = o || {};
  const w = o.w || 740, g = G(parent);
  const rowH = 74, h = 76 + events.length * rowH + 16;
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(24,18,38,0.96)', stroke: o.stroke || HST.gold, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 44, title, { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -w / 2 + 115, y1: -h / 2 + 78, x2: -w / 2 + 115, y2: h / 2 - 26, stroke: '#F5B731', 'stroke-width': 4 }, g);
  const rows = events.map(([date, desc], i) => {
    const r = G(g), y = -h / 2 + 98 + i * rowH;
    tr(r, 0, y);
    E('circle', { cx: -w / 2 + 115, cy: 0, r: 10, fill: '#FFE45C', stroke: '#1F162B', 'stroke-width': 3 }, r);
    T(r, -w / 2 + 100, 8, date, { size: 23, weight: 800, anchor: 'end', fill: '#FDE68A' });
    T(r, -w / 2 + 140, 8, desc, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });
  g.step = n => rows.forEach((r, i) => op(r, clamp(n - i)));
  g.step(events.length);
  return g;
}

function hstCompare(parent, left, right, o) {
  o = o || {};
  const w = o.w || 720, half = w / 2 - 10, g = G(parent);
  const drawCol = (cx, colData, stroke, defaultCol) => {
    const lines = hstWrap(colData.body, 24, half - 40, FB, 700);
    const h = Math.max(240, 72 + lines.length * 33 + 22);
    E('rect', { x: cx - half / 2, y: -h / 2, width: half, height: h, rx: 18, fill: 'rgba(24,18,38,0.95)', stroke, 'stroke-width': 3.5 }, g);
    T(g, cx, -h / 2 + 40, colData.title, { size: 25, weight: 800, anchor: 'middle', fill: stroke });
    lines.forEach((l, i) => T(g, cx - half / 2 + 22, -h / 2 + 78 + i * 33, l, { size: 23, weight: 700, fill: '#F1F5F9', boldFill: defaultCol, font: FB }));
  };
  drawCol(-w / 4 - 4, left, left.col || HST.sky, '#FFE45C');
  drawCol(w / 4 + 4, right, right.col || HST.rose, '#56D69B');
  return g;
}

function hstStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 48, FD, 800) + 60;
  E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: 'rgba(20,12,32,0.72)', stroke: col, 'stroke-width': 7 }, inner);
  T(inner, 0, 16, text, { size: 48, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.0, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function hstQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#221633', '#0D0817', true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || HST.gold, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: '#2B1B40', stroke: HST.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: HST.gold });
  hstOutline(head, '#1F162B', 12);
  const sub = T(Lfg, 720, 410, 'Say each answer out loud before it appears.', { size: 30, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: HST.gold });
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = hstCast(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = hstCard(Lfg, strip(ql.cap), { w: 690, size: 32, tab: 'QUESTION ' + k, tabCol: '#991B1B', stroke: HST.gold });
    const ac = al ? hstCard(Lfg, strip(al.cap), { w: 690, size: 30, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, HST.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? hstCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 33, stroke: HST.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      hstPop(qc, t, at(qid), 760, 315);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) hstPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) hstPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function hstDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => { const g = hstCast(castL, kind, o || {}); people[kind] = g; op(g, 0); return g; };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : hstLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = hstConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = hstShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    hstView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else hstOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
