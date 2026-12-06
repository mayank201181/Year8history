/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Henry VII vs Henry VIII", "Henry VII won Bosworth in 1485; Henry VIII inherited peacefully in 1509."], ["Two-stage rise", "Peaceful inheritance in 1509, followed by huge growth in royal power during his reign."], ["Broke with the Pope", "Henry VIII rejected the Pope but kept Catholic beliefs rather than becoming Protestant."], ["Four Thomases", "Four different Tudor figures: Wolsey, Cromwell, Cranmer, and More."]],
      qs: [
        { q: "Which statement accurately describes how Henry VIII first became king?", o: ["He won the Battle of Bosworth in 1485 and took the crown by conquest.", "He inherited peacefully in 1509 because his father Henry VII had secured the crown.", "He defeated a rival claimant in a disputed succession like King John.", "He was chosen by Parliament after converting England to Protestantism in 1509."], a: 1, e: "Henry VII won Bosworth in 1485, allowing his son Henry VIII to inherit peacefully in 1509." },
        { q: "A student writes: 'Henry VIII turned England Protestant and relied on one adviser named Thomas.' Which revision accurately fixes both mistakes?", o: ["Henry VIII turned England Protestant and relied on two advisers: Thomas Wolsey and Thomas More.", "Henry VIII kept his loyalty to the Pope and relied on four advisers: Wolsey, Cromwell, Cranmer, and More.", "Henry VIII broke with the Pope but kept Catholic beliefs, dealing with four Thomases: Wolsey, Cromwell, Cranmer, and More.", "Henry VIII rejected Catholic beliefs after winning Bosworth and worked with four Thomases: Wolsey, Cromwell, Cranmer, and More."], a: 2, e: "Henry VIII broke with the Pope without becoming Protestant, and Wolsey, Cromwell, Cranmer, and More were four separate people." }
      ]
    },
    tudors: {
      title: "Bosworth and the first Tudor",
      words: [["Wars of the Roses", "Civil wars (1455–1485) between the royal houses of Lancaster and York."], ["Battle of Bosworth", "Battle on 22 August 1485 where Henry Tudor defeated and killed Richard III."], ["Dynasty", "A family that rules a country across several generations, like the Tudors."], ["Tudor rose", "Symbol joining Lancaster's red rose and York's white rose to show union."], ["Pretender", "Someone who falsely claims a right to the throne, like Simnel or Warbeck."], ["Bonds", "Agreements signed by nobles promising huge fines to the king if disloyal."]],
      qs: [
        { q: "Which two pretenders challenged Henry VII, and what happened to them?", o: ["Lambert Simnel lost at Stoke (1487) and worked in the royal kitchens; Perkin Warbeck was captured (1497) and executed (1499).", "Lambert Simnel was executed at Bosworth (1485); Perkin Warbeck lost at Stoke (1487) and was pardoned.", "Sir William Stanley lost at Stoke (1487) and was executed; Richard III was captured in 1497 and executed in 1499.", "Perkin Warbeck lost at Stoke (1487) and worked in the royal kitchens; Lambert Simnel was captured in 1497 and executed in 1499."], a: 0, e: "Simnel lost at Stoke (1487) and worked in the royal kitchens, while Warbeck was captured in 1497 and executed in 1499." },
        { q: "A Yorkist noble considers rebelling against Henry VII in 1488. Which combination of Henry VII's methods removes BOTH the motive to rebel and the ability to fight?", o: ["Relying on his strong blood claim through Margaret Beaufort and letting nobles keep private armies.", "Executing every surviving Yorkist relative and emptying the royal treasury to fund foreign wars.", "Hiring Lambert Simnel in the royal kitchens and removing the white rose from the Tudor rose.", "Marrying Elizabeth of York (shown by the Tudor rose), while limiting private armies and enforcing bonds."], a: 3, e: "Marrying Elizabeth of York united both houses to reduce Yorkist motives to rebel, while bonds and limits on private armies curbed nobles' power to fight." }
      ]
    },
    young: {
      title: "Young Henry: Renaissance prince",
      words: [["Heir", "The person who will inherit the throne next."], ["Dispensation", "Special papal permission to break a Church rule, like marrying a brother's widow."], ["Renaissance", "Europe's rebirth of learning and arts; a Renaissance prince was educated, cultured, and athletic."], ["Lord Chancellor", "The king's most senior minister and legal chief; Cardinal Wolsey held it from 1515."], ["Field of the Cloth of Gold", "Dazzling June 1520 meeting near Calais between Henry VIII and Francis I of France."], ["Defender of the Faith", "Papal title given to Henry in 1521 after his book attacked Martin Luther."]],
      qs: [
        { q: "Why did Henry VIII need a papal dispensation before marrying in 1509?", o: ["Because he was only 17 years old and needed permission to become king.", "Because he wanted to arrest his father's tax collectors Empson and Dudley.", "Because Catherine of Aragon was the widow of his elder brother, Prince Arthur.", "Because he wanted the Pope to award him the title Defender of the Faith."], a: 2, e: "Marrying a brother's widow went against Church rules, so Henry needed a papal dispensation to marry Catherine of Aragon." },
        { q: "A historian reads the 1515 Venetian diplomat's praise of Henry VIII as 'the handsomest potentate I ever set eyes on.' Applying provenance checks, how should they use this source?", o: ["Reject it completely because Henry VIII was already unhealthy and unable to joust in 1515.", "Treat it with caution because foreign diplomats often flattered kings, though it matches his Renaissance prince image.", "Accept it as neutral, objective fact because Venetian diplomats had no reason to praise English kings.", "Dismiss it as a forgery because Henry VIII was still only a ten-year-old heir in 1515."], a: 1, e: "Checking provenance shows a foreign diplomat might flatter a king, so the quote fits Henry's Renaissance image but must be treated with caution." }
      ]
    },
    matter: {
      title: "The 'Great Matter'",
      words: [["Great Matter", "Henry VIII's attempt from 1527 to end his marriage to Catherine of Aragon."], ["Annulment", "A ruling that a marriage was never valid in the first place."], ["Leviticus", "Biblical book Henry cited to argue God punished marrying a brother's widow."], ["Sack of Rome (1527)", "May 1527 attack by Charles V's troops leaving Pope Clement VII under his control."], ["Blackfriars court (1529)", "Special 1529 London court where Catherine appealed to Henry before Campeggio adjourned it."]],
      qs: [
        { q: "How was Emperor Charles V related to Catherine of Aragon, and why did this block Henry's annulment?", o: ["Charles V was Catherine's brother, and he defeated Wolsey at the 1529 Blackfriars court.", "Charles V was Catherine's father, and he refused to grant Henry a papal dispensation.", "Charles V was Catherine's cousin, and he married Princess Mary to protect her claim.", "Charles V was Catherine's nephew, and his troops sacked Rome in May 1527, controlling Pope Clement VII."], a: 3, e: "Charles V was Catherine's nephew; after his troops sacked Rome in May 1527, Pope Clement VII dared not offend him by granting an annulment." },
        { q: "A student writes: 'Henry VIII asked the Pope for a modern divorce because he was tired of Catherine.' Which revision accurately applies Henry's real case?", o: ["Henry sought an annulment — a ruling that the marriage was never valid — citing Leviticus to argue marrying his brother's widow was wrong.", "Henry sought a modern divorce by arguing Catherine had broken her vows at the 1529 Blackfriars court.", "Henry sought an annulment because Catherine had borne no surviving children at all during their 18-year marriage.", "Henry sought a papal dispensation in 1527 to stay married to Catherine while taking Anne Boleyn as a second queen."], a: 0, e: "Henry wanted an annulment declaring the marriage had never been valid, citing Leviticus to argue God was punishing him for marrying his brother's widow." }
      ]
    },
    rome: {
      title: "The Break with Rome",
      words: [["Act of Supremacy (1534)", "November 1534 law making Henry VIII Supreme Head of the Church of England."], ["Act in Restraint of Appeals", "1533 law blocking legal cases from being appealed to Rome."], ["Treason Act (1534)", "1534 law making speaking against the king's titles treason, punishable by death."], ["Reformation", "16th-century movement challenging the Pope and Catholic Church, leading to Protestant churches."], ["Protestant", "A Christian rejecting the Pope's authority and many Catholic teachings."], ["HMPR motives", "Four motives for the Break with Rome: Heir, Money, Power, and Religion."]],
      qs: [
        { q: "What did the November 1534 Act of Supremacy declare?", o: ["That English churches must abandon Catholic beliefs like the Mass and become Protestant.", "That Henry VIII and his heirs were the only Supreme Head on earth of the Church of England.", "That Archbishop Thomas Cranmer, rather than Henry VIII, would oversee Church courts and taxes.", "That Princess Mary remained sole heir to the throne despite Henry's marriage to Anne Boleyn."], a: 1, e: "The November 1534 Act of Supremacy made Henry VIII the only Supreme Head on earth of the Church of England, replacing the Pope." },
        { q: "You must answer: 'Henry VIII broke with Rome only because he wanted to marry Anne Boleyn.' Applying the HMPR motives, which judgement is strongest?", o: ["Fully agree: once Anne gave birth to Elizabeth in September 1533, Henry had no further political or financial motives.", "Fully disagree: Henry had no interest in marrying Anne Boleyn and broke with Rome solely to abolish the Catholic Mass.", "Partly agree: needing a male heir and marrying Anne triggered the break, while money, royal power, and Reformation ideas made it permanent.", "Partly agree: Sir Thomas More and Thomas Wolsey persuaded Henry to break with Rome mainly to increase the Pope's taxes."], a: 2, e: "Needing an heir triggered the break in 1533, while money, power over the Church, and Reformation religious ideas explain why Henry made it permanent." }
      ]
    },
    monasteries: {
      title: "Dissolution of the Monasteries",
      words: [["Dissolution of the Monasteries", "Closing of about 800 religious houses (1536–1540) to take their land and wealth."], ["Valor Ecclesiasticus", "1535 survey measuring the wealth of the Church in England and Wales."], ["Provenance (NOP)", "Checking a source's Nature, Origin, and Purpose to judge reliability and usefulness."], ["Pilgrimage of Grace", "October 1536 northern rebellion led by Robert Aske against closing the monasteries."], ["Court of Augmentations", "Body handling monastery land, gold, and lead, selling land to gentry to fund wars."]],
      qs: [
        { q: "What happened during the Pilgrimage of Grace (1536–1537)?", o: ["Around 30,000 northerners led by Robert Aske protested closing monasteries; after a 1537 rising, Henry broke Norfolk's pardon and executed about 200 people.", "The Duke of Norfolk led 30,000 northerners against Henry VIII and forced Parliament to reopen Waltham Abbey in 1537.", "About 800 abbots marched on London in 1535 to stop the Valor Ecclesiasticus, and Henry pardoned Robert Aske.", "Northern rebels demanded England become Protestant and attacked Fountains Abbey before Cromwell's commissioners defeated them in 1540."], a: 0, e: "About 30,000 northerners led by Robert Aske protested the Dissolution; after a 1537 rising, Henry broke Norfolk's promised pardon and executed around 200 people." },
        { q: "A historian reads a 1535 commissioner's report claiming monks at an abbey were corrupt. Applying NOP provenance checks, what is the best evaluation?", o: ["It is completely unbiased proof that corruption was Henry's only motive, because the commissioners were independent.", "It proves the 1536 Act closed larger monasteries first before inspecting smaller houses under £200.", "It shows the commissioners worked for the Pope to protect monastery wealth from the Court of Augmentations.", "It is likely exaggerated because Cromwell paid the commissioners for quick visits meant to give Henry excuses to close houses for money."], a: 3, e: "Checking NOP shows Cromwell paid the commissioners for brief inspections whose purpose was providing excuses, while money and ending loyalty to Rome were the main motives." }
      ]
    },
    wives: {
      title: "Wives, image and royal power",
      words: [["Propaganda", "Images, words, or events designed to shape what people think, like Holbein's portrait."], ["Holbein's Whitehall portrait (1537)", "Official painting projecting Henry's strength and wealth despite injury, rebellion, and no son yet."], ["Six wives' order", "Aragon, Boleyn, Seymour, Cleves, Howard, Parr: annulled, beheaded, died; annulled, beheaded, survived."], ["Great Bible (1539)", "1539 Bible whose title page showed Henry handing God's word to his people."], ["Old Coppernose", "Nickname from lowered silver in Henry's late coins letting copper show on his nose."], ["Tudor succession", "All three surviving children ruled: Edward VI, Mary, and Elizabeth I, ending in 1603."]],
      qs: [
        { q: "Which option lists Henry VIII's six wives in the correct order and correctly identifies the mother of Edward VI?", o: ["Aragon, Boleyn, Cleves, Seymour, Howard, Parr — with Anne of Cleves as Edward's mother.", "Aragon, Boleyn, Seymour, Cleves, Howard, Parr — with Jane Seymour as Edward's mother.", "Aragon, Seymour, Boleyn, Cleves, Howard, Parr — with Anne Boleyn as Edward's mother.", "Aragon, Boleyn, Seymour, Howard, Cleves, Parr — with Catherine Parr as Edward's mother."], a: 1, e: "The order is Aragon, Boleyn, Seymour, Cleves, Howard, Parr (A Bold Sailor Crossed Heavy Pacific), and Jane Seymour gave birth to Edward on 12 October 1537." },
        { q: "A historian asks how useful Hans Holbein's 1537 Whitehall portrait is for studying Henry VIII. Applying NOP, which conclusion is accurate?", o: ["It is completely reliable evidence of Henry's athletic health at age 46, because Holbein painted him after his 1536 jousting injury.", "It is useless to historians because official royal propaganda never reveals anything about how kings kept power.", "It is limited as evidence of Henry's real health at 46, yet very useful for showing the powerful, unbeatable image he wanted to project.", "It is mainly useful for showing why Henry lowered silver in his coins and earned the nickname 'Old Coppernose'."], a: 2, e: "Holbein's official 1537 portrait was royal propaganda: unreliable for Henry's real health at 46, but highly useful for the powerful image he wanted to project." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
