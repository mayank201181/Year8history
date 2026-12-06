/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["No single 'ticket'", "Sword, royal blood, or claiming God's favour alone could not guarantee lasting rule."], ["Hastings (1066)", "Battle William I won by the sword, yet still needed coronation and fought revolts."], ["Edgar Ætheling", "Royal claimant in 1066 with zero army, showing blood alone could not win."], ["Magna Carta (1215)", "Agreement barons forced on John, proving even sacred kings faced limits."]],
      qs: [
        { q: "In 1066, why did Edgar Ætheling's claim to the English throne fail despite his royal blood?", o: ["Barons forced him to agree to Magna Carta", "He had no army to enforce his claim", "Taxpayers forced him to abandon a royal tax", "He was beaten to the throne by his uncle John"], a: 1, e: "Edgar Ætheling had royal blood in 1066 but zero army, proving that royal blood alone was not enough to win or keep the throne." },
        { q: "A student argues: 'Once William I won Hastings in 1066 by the sword, his rule was automatically secure.' Which evidence from the cold open best disproves this?", o: ["Edgar Ætheling had royal blood in 1066 without an army", "Barons forced John into Magna Carta in 1215", "William still rushed to be crowned and had to fight years of revolts", "Taxpayers made Henry VIII drop a tax in 1525"], a: 2, e: "Winning by the sword was not enough on its own: William still rushed to be crowned and had to fight years of revolts after 1066." }
      ]
    },
    legitimacy: {
      title: "Claims to the throne",
      words: [["Legitimacy", "Being accepted as the rightful ruler, turning obedience into duty instead of using force."], ["Primogeniture", "Custom that the eldest son inherits the throne, though medieval rules stayed flexible."], ["Witan", "Anglo-Saxon council that chose Harold Godwinson as king in January 1066."], ["Usurper", "An unlawful taker of the throne, giving rivals an excuse to rebel."], ["Divine Right of Kings", "Idea, not a medieval law, that kings answer only to God (c. 1600)."], ["Anointing", "Marking a king as sacred with holy oil during his coronation ceremony."]],
      qs: [
        { q: "Which statement about the Divine Right of Kings is accurate?", o: ["It was an idea, not a medieval law, set out around 1600 by James VI and I", "It was a binding medieval law enforced by the Witan in 1066", "It was the custom that a king's eldest son automatically inherited the crown", "It was the coronation ritual of anointing a king with holy oil"], a: 0, e: "The Divine Right of Kings was an idea that kings answered to God alone, set out around 1600 by James VI and I, rather than a medieval law." },
        { q: "In 1199, strict primogeniture pointed to John's nephew Arthur of Brittany, yet John became king instead. What does this best show about medieval succession?", o: ["Coronation and anointing were no longer used after 1066", "Only kings who conquered England in battle were accepted as legitimate", "The Witan continued to elect every English king after the Norman Conquest", "Succession rules were flexible, so being an adult on the spot could beat strict blood order"], a: 3, e: "Succession rules were flexible rather than fixed laws: although strict primogeniture favoured Arthur of Brittany, John was an adult on the spot and was accepted as king." }
      ]
    },
    tools: {
      title: "Six pillars of royal control",
      words: [["Six pillars of control", "Castles, patronage, law, taxes, the Church, and propaganda standing on legitimacy."], ["Patronage", "Giving land, offices, and favours so supporters' wealth depended on the king."], ["Domesday survey (1085–86)", "Survey ordered in 1085 and carried out in 1086 for William's geld tax."], ["Act of Supremacy (1534)", "Law making Henry VIII Supreme Head of the Church of England."], ["Propaganda", "Images and ceremonies shaping belief so a king's power looked natural."]],
      qs: [
        { q: "What was royal patronage, described as the 'glue' of royal control?", o: ["Charging barons record scutage and fines to pay mercenary armies", "Using seals, portraits, and ceremonies to shape public belief", "Rewarding loyal supporters with land, offices, and favours so their wealth depended on the king", "Replacing English bishops with loyal archbishops such as Lanfranc"], a: 2, e: "Patronage meant rewarding loyal supporters with land, offices, and favours so they had a personal stake in defending the king." },
        { q: "Domesday Book recorded land as it was 'in the time of King Edward', skipping over Harold Godwinson. Which tool of control does this detail best illustrate?", o: ["Propaganda — shaping belief by treating Harold's reign as if it had never been lawful", "Patronage — granting estates and offices to supporters in return for loyalty", "Armies and castles — using stone keeps like the Tower of London to deter revolts", "Church control — appointing loyal bishops such as Lanfranc to preach obedience"], a: 0, e: "Recording land 'in the time of King Edward' worked as propaganda, shaping belief by quietly treating Harold's reign as if it had never been lawful." }
      ]
    },
    limits: {
      title: "Limits on royal power",
      words: [["Kingship as a bargain", "Subjects owed loyalty in return for protection and justice, checked by five limits."], ["Interdict (1208–14)", "Papal ban on most church services across England imposed by Innocent III."], ["Excommunication (1209)", "Expulsion from the Church by the Pope; John still remained king."], ["Magna Carta clause 39 (1215)", "Runnymede promise that no free man be imprisoned except by lawful judgement or law."], ["Amicable Grant (1525)", "Tax Henry VIII demanded without Parliament; taxpayer refusal forced him to drop it."], ["Parliament", "Assembly of Lords and Commons that Henry VIII used to pass Reformation laws."]],
      qs: [
        { q: "What was the difference between the interdict (1208–14) and excommunication (1209) imposed on King John by Pope Innocent III?", o: ["An interdict forced John into Magna Carta, while excommunication removed him from the throne", "An interdict banned most church services across England, while excommunication expelled John from the Church", "An interdict taxed barons without Parliament, while excommunication stripped John of Normandy", "An interdict expelled John from the Church, while excommunication banned church services across England"], a: 1, e: "Pope Innocent III's interdict (1208–14) banned most church services across England, while excommunication (1209) expelled John personally from the Church — though he remained king." },
        { q: "After abandoning the Amicable Grant (1525), Henry VIII broke with Rome through Parliament in 1534. How did this choice affect royal power?", o: ["It stripped Henry of royal power immediately so Parliament executed Sir Thomas More without him", "It proved kings never had to bargain with subjects, preventing all rebellions against Henry", "It ended England's interdict and persuaded the Pope to approve Henry's royal titles", "It strengthened Henry in the short term by making his changes law, but made Parliament essential in the long term"], a: 3, e: "Passing the 1534 Act of Supremacy and Treason Act through Parliament strengthened Henry short-term by making his changes harder to challenge, while making Parliament essential long-term." }
      ]
    },
    compare: {
      title: "Comparing three kings' rise",
      words: [["William I's rise (1066)", "Crisis plus conquest: weak blood claim, Hastings victory, papal banner, and low security."], ["John's rise (1199)", "Disputed inheritance after Richard I; backed by allies, shaky until Arthur vanished (1203)."], ["Henry VIII's rise (1509)", "Peaceful inheritance aged 17 with high security, built on Bosworth (1485)."], ["Two Arthurs", "Arthur of Brittany (John's rival, 1203) vs Prince Arthur (Henry VIII's brother, 1502)."], ["Continuity and change", "All three had a claim and anointing; only William won his own battle."], ["Key pattern", "Weaker claims required more force, luck, and allies, producing a shakier start."]],
      qs: [
        { q: "Which statement correctly distinguishes the 'two Arthurs' from English royal history?", o: ["Arthur of Brittany was Henry VIII's older brother who died in 1502, while Prince Arthur was John's rival who vanished in 1203", "Arthur of Brittany was Edward the Confessor's heir in 1066, while Prince Arthur won Bosworth in 1485", "Arthur of Brittany was John's 12-year-old rival who vanished in 1203, while Prince Arthur was Henry VIII's older brother who died in 1502", "Both Arthurs were rival claimants defeated by William I at Hastings on 14 October 1066"], a: 2, e: "Arthur of Brittany was John's 12-year-old rival who disappeared in 1203, whereas Prince Arthur was Henry VIII's older brother whose death in 1502 made Henry heir." },
        { q: "Using the key pattern from this scene, why did Henry VIII enjoy high security on day one in April 1509 compared with William I in 1066?", o: ["Henry VIII inherited a strong claim built on Henry VII's victory at Bosworth (1485) and marriage to Elizabeth of York, whereas William had a weak blood link and conquered by force", "Henry VIII was the only one of the three kings to be crowned and anointed by the Church", "Henry VIII won his own battle under a papal banner, whereas William inherited peacefully", "Henry VIII needed no luck to become heir, whereas William relied on Eleanor of Aquitaine and William Marshal"], a: 0, e: "Weaker claims meant shakier starts: Henry VIII inherited peacefully after Henry VII won Bosworth (1485) and married Elizabeth of York, whereas William's weak blood link and conquest left low security." }
      ]
    },
    global: {
      title: "Monarchy beyond England",
      words: [["Three global blocks", "Sacred approval, lineage, and force — used by rulers across England and Asia."], ["Mandate of Heaven", "Chinese idea (c. 1046 BC) that Heaven grants rule conditionally to virtuous rulers."], ["Sejarah Melayu", "Early 1600s Malay Annals court history containing the Sang Nila Utama founding legend."], ["Daulat", "Sacred sovereignty of a Malay ruler, central to Parameswara's Malacca Sultanate (c. 1400)."], ["Akbar", "Mughal emperor from 1556 who combined conquest at Panipat, Rajput alliances, and tolerance."], ["Sulh-i kul", "Akbar's policy of 'peace with all', paired with abolishing the jizya tax (1564)."]],
      qs: [
        { q: "How did China's Mandate of Heaven (claimed by the Zhou c. 1046 BC) differ most clearly from English ideas of an anointed king?", o: ["The Mandate rejected any role for a higher power, while English kings claimed God's approval", "The Mandate was openly conditional so a successful rebel could be legitimate, whereas English anointed kings were sacred for life", "The Mandate ended when Portugal arrived in 1511, whereas English monarchy ended in 1912", "The Mandate relied only on descent from Alexander the Great, whereas English kings relied on conquest"], a: 1, e: "Both traditions claimed approval from a higher power, but the Mandate of Heaven was openly conditional so a cruel ruler could lose it and a successful rebel could become legitimate." },
        { q: "A student uses the Sejarah Melayu to claim: 'This proves Sang Nila Utama met a real lion in Singapore in 1299.' How should a historian evaluate this source?", o: ["Reject the source completely because archaeology at Fort Canning shows Temasek was empty in the 1300s", "Accept 1299 as confirmed fact because the Sejarah Melayu was written as an eyewitness diary in 1299", "Accept the lion story as fact because Parameswara recorded it when Portugal took Malacca in 1511", "Treat the lion and 1299 date as unconfirmed legend, but value the text as evidence of how Malay rulers claimed sacred lineage"], a: 3, e: "Compiled centuries later (early 1600s), the Sejarah Melayu is a legend — lions never lived in Singapore and 1299 is unconfirmed — yet it reveals Malay claims to sacred lineage while Fort Canning confirms Temasek was a busy 1300s port." }
      ]
    },
    essay: {
      title: "Writing the enquiry essay",
      words: [["Factor-based planning", "Organising paragraphs by factors (inheritance, force, crisis, Church) using multiple kings as evidence."], ["PEEL paragraph", "Paragraph structure: Point, Evidence from kings, Explain how, and Link back."], ["Linking factors", "Explaining how causes connect, such as crisis opening the door for force."], ["Substantiated judgement", "Conclusion naming the main factor, proving it with a criterion, and answering counter-arguments."], ["Criterion", "Clear standard, like day-one security, used to prove which factor mattered most."], ["Counter-argument", "The strongest opposing view, answered in your conclusion to defend your judgement."]],
      qs: [
        { q: "In the enquiry essay 'Under what circumstances did kings rise to power?', what should a substantiated judgement include?", o: ["A clear choice of the main factor, proved with a criterion such as day-one security, while answering the strongest counter-argument", "A balanced final sentence stating simply that all four factors were equally important", "Three separate chronological life stories of William I, John, and Henry VIII", "Brand-new dates and case studies that were not discussed in the body paragraphs"], a: 0, e: "A substantiated judgement chooses the main factor, proves it using a clear criterion like day-one security, and answers the strongest counter-argument rather than saying 'all factors were important'." },
        { q: "A student wants top marks by linking factors in a PEEL paragraph on 'Under what circumstances did kings rise to power?'. Which sentence does this best?", o: ["William I was crowned in 1066, John became king in 1199, and Henry VIII inherited in 1509", "Church support was important because every single king was crowned by an archbishop", "Force and inheritance worked together: Henry VII's victory at Bosworth (1485) created the peaceful inheritance Henry VIII enjoyed in 1509", "All four factors — inheritance, force, crisis, and the Church — were equally important for every monarch"], a: 2, e: "Showing how Henry VII's victory at Bosworth (1485) created Henry VIII's peaceful inheritance explicitly links force and inheritance rather than listing dates or making vague claims." }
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
