/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Great Seal", "Royal seal used to approve Magna Carta copies; John never signed it."], ["Free men", "Barons, churchmen, and townspeople protected by Magna Carta, excluding unfree peasants."], ["Villeins", "Unfree medieval peasants excluded from Magna Carta's protections for free men."], ["Robin Hood", "A 1400s legend, not a real outlaw who fought King John."], ["Inheritance (1199)", "How John gained his empire, unlike William I's rise by conquest."]],
      qs: [
        { q: "How did King John officially approve Magna Carta in 1215?", o: ["He signed his name on the charter with a pen", "Copies were sealed with his Great Seal", "He gave a spoken promise with no written charter", "The Pope signed the charter on his behalf"], a: 1, e: "Medieval kings did not sign charters; copies of Magna Carta were sealed with John's Great Seal." },
        { q: "A student writes: 'Magna Carta gave democracy to every villein in 1215 and ended John's misrule immediately.' Which correction is accurate?", o: ["Magna Carta freed all villeins in 1215, though churchmen were excluded", "Magna Carta created democracy in 1215, though it failed to protect townspeople", "Magna Carta protected free men rather than villeins, and the Pope cancelled it within ten weeks", "Magna Carta ended John's misrule immediately, though democracy arrived in 1199"], a: 2, e: "Magna Carta protected free men rather than unfree villeins, democracy came centuries later, and the Pope cancelled the 1215 charter within ten weeks." }
      ]
    },
    inheritance: {
      title: "John's Angevin inheritance (1199)",
      words: [["Angevin Empire", "Lands ruled by Henry II and Eleanor: England plus half of France."], ["Vassal", "Someone holding land from a lord in return for loyalty."], ["Lackland", "John's nickname as youngest of four sons, expected to inherit little land."], ["150,000-mark ransom", "Richard I's huge ransom (two to three years' income), leaving the Crown broke."], ["Arthur of Brittany", "John's 12-year-old rival nephew, backed by Philip II; vanished by 1203."], ["Inheritance plus choice", "How John won in 1199: blood claim backed by Richard and powerful leaders."]],
      qs: [
        { q: "Why was the English Crown already short of money when John became king on 27 May 1199?", o: ["Richard I's Third Crusade and a 150,000-mark ransom (two to three times yearly income) had drained the Crown", "Henry II had given away all of Aquitaine before his death", "John had already spent the treasury fighting Arthur at Mirebeau", "England had stopped collecting taxes after 1166"], a: 0, e: "Richard I had paid for the Third Crusade and a 150,000-mark ransom — around two to three times the Crown's yearly income — leaving the Crown broke." },
        { q: "You are an English baron in April 1199 choosing between John (32) and Arthur of Brittany (12). Even though strict blood order favours Arthur, why does 'inheritance plus choice' explain backing John?", o: ["Fixed medieval law always gave the throne to a dead king's youngest brother", "Backing John automatically cancelled England's duty as a French vassal", "Arthur had no blood claim because he was only a nephew", "Nobles preferred an adult named by Richard and backed by key leaders over a child seen as a French puppet"], a: 3, e: "With no fixed succession rule, powerful figures such as Eleanor, William Marshal, and Archbishop Hubert Walter backed adult John, named heir by Richard, over 12-year-old Arthur, whom Philip II backed." }
      ]
    },
    normandy: {
      title: "Losing Normandy & Bouvines",
      words: [["Forfeit (1202)", "Philip II declaring John's French lands lost after the Lusignan appeal."], ["Feudal bargain", "Two-way medieval loyalty: lords gave protection in return for vassals' service."], ["Loss of Normandy (1204)", "Château Gaillard fell in March and Rouen surrendered in June 1204."], ["Softsword", "Critics' insulting nickname for John, which stuck after he lost lands to Philip II."], ["Battle of Bouvines (1214)", "27 July 1214 defeat of John's allies by Philip II; John was in Poitou."]],
      qs: [
        { q: "Which two key Norman strongholds fell to Philip II in 1204, completing the loss of Normandy?", o: ["Mirebeau in March 1204 and Poitou in June 1204", "Bouvines in March 1204 and Gascony in June 1204", "Château Gaillard in March 1204 and Rouen in June 1204", "Anjou in March 1204 and Flanders in June 1204"], a: 2, e: "Château Gaillard fell in March 1204 and Rouen surrendered in June 1204, ending English control of Normandy held since 1066." },
        { q: "A student writes: 'King John was defeated in person by Philip II at the Battle of Bouvines on 27 July 1214.' How should you correct this answer?", o: ["Explain that John was in Poitou while Philip II crushed his allies, Emperor Otto IV and the Count of Flanders, at Bouvines", "Change the date to June 1204, when John fought Philip II at Bouvines", "Explain that John won at Bouvines, but lost Normandy soon after", "Replace Philip II with Hugh de Lusignan, who defeated John's allies at Bouvines"], a: 0, e: "John was not at Bouvines; he was in Poitou while Philip II crushed his allies, Emperor Otto IV and the Count of Flanders, on 27 July 1214." }
      ]
    },
    church: {
      title: "Quarrel with the Pope (1205–1213)",
      words: [["Stephen Langton", "Archbishop of Canterbury consecrated by Pope Innocent III in 1207; refused by John."], ["Interdict (1208–1214)", "Papal ban stopping Mass and churchyard burials; only baby baptisms and dying confessions allowed."], ["Excommunication (1209)", "Pope Innocent III cutting King John off from the Church in 1209."], ["Papal fief (1213)", "England held as land from the Pope for 1,000 marks a year."], ["Pope Innocent III", "Pope who imposed the Interdict, excommunicated John, then became his protector in 1213."]],
      qs: [
        { q: "Under Pope Innocent III's Interdict of March 1208, which two church ceremonies were still allowed in England?", o: ["Normal Mass and churchyard burials", "Baby baptisms and confessions for the dying", "Royal coronations and church weddings", "Sunday Mass and monks' prayers in Canterbury"], a: 1, e: "The Interdict stopped normal Mass and churchyard burials across England, allowing only baby baptisms and confessions for the dying." },
        { q: "A historian argues that making England a papal fief in May 1213 was a shrewd move rather than simple defeat. Which evidence best supports this view?", o: ["John stopped paying any money to Rome once the Interdict ended", "Stephen Langton refused to help the barons write their demands", "Philip II immediately handed Normandy back to England in 1213", "John turned Pope Innocent III into his protector against invasion and rebels, and the Pope later annulled Magna Carta"], a: 3, e: "By submitting in May 1213 and paying 1,000 marks a year, John removed enemies' holy excuse to attack and gained Innocent III as an ally who later annulled Magna Carta." }
      ]
    },
    barons: {
      title: "Money, fear & angry barons",
      words: [["Barons", "Great landholders who owed military service and payments to the king."], ["Scutage", "“Shield money” paid instead of sending knights; charged 11 times in 17 years."], ["Reliefs", "Feudal fees charged to inherit land, set at enormous sums by John."], ["Selling justice", "Making people pay the king to have lawsuits heard or heard quickly."], ["De Braose case (1210)", "Matilda de Braose and her son died in John's prison, spreading fear."], ["Capture of London (17 May 1215)", "Rebels seized England's richest city, forcing John to negotiate."]],
      qs: [
        { q: "What was scutage, and how often did King John charge it during his reign?", o: ["“Shield money” paid instead of sending knights, charged 11 times in 17 years", "A fee to inherit a father's land, charged only once in 1207", "A fine for breaking royal forest law, charged every month after 1212", "A payment by rich widows to stay unmarried, charged 17 times in 11 years"], a: 0, e: "Scutage (“shield money”) was paid instead of providing knights for the king's army, and John charged it 11 times in 17 years." },
        { q: "Earlier kings also charged scutage and reliefs, yet barons rebelled against John in 1215. Which explanation best links long-term causes to the short-term trigger?", o: ["John never lived in England, so barons rebelled because he ignored royal justice", "Every single baron in England rebelled in 1212 immediately after the £60,000 tax", "John pushed fees harshly and spread fear through hostages and the de Braose deaths, then defeat at Bouvines in July 1214 left him weak with nothing to show for the money", "Barons were happy to pay higher scutage, and rebelled only because Matilda de Braose captured London"], a: 2, e: "Harsh taxes caused anger and hostages plus the de Braose prison deaths (1210) caused fear; defeat at Bouvines (July 1214) was the trigger that made barons refuse another scutage and rebel." }
      ]
    },
    charter: {
      title: "Magna Carta: seal, failure & survival",
      words: [["Charter", "Formal written grant of rights approved by a royal seal."], ["Clause 12", "Bans scutage or extra aid without common counsel: no tax without consent."], ["Clause 39 (Rule of law)", "No free man punished without lawful judgement or the law of the land."], ["Clause 40", "Promises that right and justice will never be sold, denied, or delayed."], ["Clause 61", "Let 25 barons seize the king's lands and castles if he broke the charter."], ["Reissues (1216, 1217, 1225)", "Charter reissued without Clauses 12 and 61; Henry III's 1225 version became law."]],
      qs: [
        { q: "Which clause of the 1215 Magna Carta allowed a council of 25 barons to seize the king's lands and castles if he broke his promises?", o: ["Clause 1", "Clause 12", "Clause 39", "Clause 61"], a: 3, e: "Clause 61 gave 25 barons the power to seize royal lands and castles if John broke the charter; it was dropped from later reissues." },
        { q: "Suppose the king charges a new scutage without consulting the kingdom and then imprisons a free baron without lawful judgement. Which two clauses of the 1215 Magna Carta has he broken?", o: ["Clause 1 and Clause 61", "Clause 12 and Clause 39", "Clause 12 and Clause 40", "Clause 39 and Clause 61"], a: 1, e: "Clause 12 banned scutage without the common counsel of the kingdom, and Clause 39 forbade punishing any free man without lawful judgement or the law of the land." }
      ]
    },
    legacy: {
      title: "Chroniclers, bias & long-term legacy",
      words: [["Chronicler", "Medieval writer, often a monk like Matthew Paris, recording events year by year."], ["Provenance (NOP)", "Checking a source's Nature, Origin, and Purpose to judge its usefulness."], ["Parchment rolls", "Surviving royal government records showing John was an energetic, hard-working administrator."], ["Mixed verdict", "Modern historians' view: John was able and energetic, yet cruel and untrustworthy."], ["Long-term significance", "Magna Carta's later impact on Parliament, the US Bill of Rights, and human rights."], ["Article 9 (Singapore)", "Singapore Constitution clause echoing Clause 39: liberty protected “save in accordance with law”."]],
      qs: [
        { q: "What evidence did modern historians such as W. L. Warren use to reach a mixed verdict on King John?", o: ["The 1400s Robin Hood ballads and Shakespeare's play King John", "King John's personal diary written at Newark in 1216", "Thousands of surviving royal parchment rolls recording government business", "Only the chronicles written by Roger of Wendover and Matthew Paris"], a: 2, e: "Modern historians read thousands of surviving royal parchment rolls, showing an able, hard-working administrator whose cruelty and untrustworthiness still cost him loyalty." },
        { q: "Matthew Paris wrote in the mid-1200s: 'Foul as it is, Hell itself is made fouler by the presence of John.' Using provenance (NOP) and 'useful for what?', how should a historian evaluate this source?", o: ["It is limited for judging John's real character because Paris was a monk writing decades later from rumours, yet very useful for showing how bitterly churchmen remembered him", "It is completely reliable proof of John's character because St Albans monks were eyewitnesses to every royal council", "It is completely useless to historians because a biased chronicler tells us nothing about the Middle Ages", "It is mainly useful for proving that Shakespeare copied Matthew Paris when writing about Magna Carta"], a: 0, e: "Checking provenance shows Paris was a churchman writing decades after John taxed the Church, so his chronicle is limited for John's real character but very useful for showing churchmen's hostility." }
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
