/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Harold Godwinson", "King of England in 1066, not the Norwegian king Harald Hardrada."], ["Harald Hardrada", "King of Norway in 1066, a separate ruler from Harold Godwinson."], ["Provenance", "Who made a source, when, and why, used to test its reliability."], ["Domesday Book", "Survey ordered by William at Christmas 1085 and carried out in 1086."], ["Conquest", "Taking power by force, alongside William's claim to be the rightful heir."]],
      qs: [
        { q: "When did William order and carry out the Domesday Book survey?", o: ["Ordered in January 1066 and carried out in October 1066", "Ordered at Christmas 1085 and carried out in 1086", "Ordered at Christmas 1066 and carried out in 1067", "Ordered in 1070 and carried out in 1071"], a: 1, e: "William ordered the Domesday survey at Christmas 1085 and carried it out in 1086, not 1066." },
        { q: "A student's poster claims Harold definitely died from an arrow in the eye because the Bayeux Tapestry shows it. What should you advise first?", o: ["Check the Tapestry's provenance — who made it, when, and why — since the arrow is not proven.", "Accept the arrow as 100% proven because images are always more accurate than written books.", "Change the name to Harald Hardrada, because he was the King of England at Hastings.", "Date the Tapestry to Christmas 1085, when William ordered all historical records to be kept."], a: 0, e: "The arrow in the eye is not proven; historians check a source's provenance — who made it, when, and why." }
      ]
    },
    crisis: {
      title: "The succession crisis of 1066",
      words: [["Legitimacy", "Being accepted as rightful ruler rather than simply holding power by force."], ["Witan", "Council of leading nobles and churchmen that helped choose the Anglo-Saxon king."], ["Claimant", "Someone claiming a right to the throne; four competed in 1066."], ["Ætheling", "Anglo-Saxon title for a royal prince eligible to be king, like Edgar."], ["1051 promise & 1064 oath", "Edward's 1051 promise and Harold's 1064 relic oath, mostly from Norman writers."], ["Tostig", "Harold's brother, exiled from Northumbria in 1065, who allied with Harald Hardrada."]],
      qs: [
        { q: "What was the Witan's role on 6 January 1066, the day after Edward the Confessor died?", o: ["It was the Norman council that recorded Edward's 1051 promise to William.", "It was the c. 1040 deal between Magnus and Harthacnut backing Harald Hardrada.", "It was the council of nobles and churchmen that chose Harold Godwinson as king.", "It was the council of royal princes supporting 14-year-old Edgar Ætheling's claim."], a: 2, e: "On 6 January 1066, the Witan (council of nobles and churchmen) chose Harold Godwinson, Earl of Wessex, as king." },
        { q: "English monks in 1066 stressed Edward's grant and the Witan's choice, while post-1066 Norman writers stressed Harold's 1064 oath. How should a historian explain this split?", o: ["England had a fixed succession law, so one writer simply misread the official rule.", "Only the post-1066 Norman account can be trusted because later writers are always neutral.", "The English monks confused Harold Godwinson with his exiled brother Tostig in Northumbria.", "Each side emphasised a different rule of legitimacy that favoured its own claimant."], a: 3, e: "England had no fixed succession rule; English writers stressed Edward's wish and the Witan, while post-1066 Norman writers stressed the 1051 promise and 1064 oath." }
      ]
    },
    battles: {
      title: "The battles of 1066",
      words: [["Fierce Swords, Pevensey, Hastings", "Fulford (20 Sept), Stamford Bridge (25 Sept), Pevensey (28 Sept), Hastings (14 Oct)."], ["Shield wall", "Tight English line of overlapping shields held on Senlac ridge at Hastings."], ["Housecarls", "Professional Anglo-Saxon warriors who fought with axes in the shield wall."], ["Fyrd", "Part-time Anglo-Saxon soldiers who fought alongside the professional housecarls."], ["Feigned retreat", "Pretending to flee to lure enemy troops downhill out of position."], ["Bayeux Tapestry", "70-metre 1070s embroidery probably made for Bishop Odo showing the Norman view."]],
      qs: [
        { q: "Which sequence gives the correct order and dates of the autumn 1066 invasions?", o: ["Gate Fulford (20 Sept) → Stamford Bridge (25 Sept) → Pevensey (28 Sept) → Hastings (14 Oct)", "Stamford Bridge (20 Sept) → Gate Fulford (25 Sept) → Pevensey (28 Sept) → Hastings (14 Oct)", "Pevensey (20 Sept) → Gate Fulford (25 Sept) → Stamford Bridge (28 Sept) → Hastings (14 Oct)", "Gate Fulford (8 Sept) → Stamford Bridge (20 Sept) → Pevensey (25 Sept) → Hastings (28 Sept)"], a: 0, e: "Use 'Fierce Swords, Pevensey, Hastings': Gate Fulford (20 Sept), Stamford Bridge (25 Sept), Pevensey landing (28 Sept), and Hastings (14 Oct)." },
        { q: "A historian is evaluating how useful the Bayeux Tapestry is for studying the Battle of Hastings. Which conclusion best applies provenance (NOP)?", o: ["It is completely useless for historians because a stitched embroidery cannot show real medieval weapons or battle tactics.", "It proves Harold died from an arrow in the eye because only one figure is stitched beneath the Latin caption.", "It is useful for weapons, tactics, and the Norman view, yet one-sided and repaired in the 1800s so it needs cross-referencing.", "It is a neutral English eyewitness record stitched on Senlac ridge immediately after the Battle of Hastings in October 1066."], a: 2, e: "Made in the 1070s probably for Bishop Odo (William's half-brother), the Tapestry is great for weapons, tactics, and the Norman view, but one-sided and repaired in the 1800s." }
      ]
    },
    whywon: {
      title: "Why did William win at Hastings?",
      words: [["PHL framework", "Sort causes of Hastings into Preparation, Harold's problems, and Luck, then link them."], ["Papal banner", "Flag from Pope Alexander II signalling Church blessing, helping William recruit knights."], ["Harold's problems", "Tired troops after 200-mile marches, fighting without reinforcements, few archers, broken ranks."], ["Linking factors", "Explaining how luck, Harold's problems, and William's preparation interacted rather than listing boxes."], ["Counterfactual", "Testing a cause by asking what would have happened if it changed."]],
      qs: [
        { q: "Why was Pope Alexander II's papal banner an important part of William's preparation?", o: ["It forced Harold to dismiss his southern coastal army on 8 September.", "It signalled Church blessing for the invasion, helping William recruit knights.", "It supplied William with roughly 700 English warships to cross the Channel.", "It stopped Harald Hardrada from invading the north of England before William."], a: 1, e: "Pope Alexander II's papal banner gave the invasion Church blessing, helping William recruit knights from beyond Normandy." },
        { q: "In an essay on 'Why did William win at Hastings?', which sentence best demonstrates linking factors ('arrows between boxes')?", o: ["First William landed at Pevensey, then Harold marched south, and later Harold's brothers were killed during the fighting.", "William won solely because contrary winds kept him in port, so his preparation and battle tactics made no real difference.", "Harold marched roughly 200 miles between London and York, and William also prepared several hundred ships for his cavalry.", "Contrary winds and Hardrada's attack rushed Harold into fighting tired, which William's well-prepared mixed army exploited."], a: 3, e: "Strongest answers explain how factors combined: luck created an opening and rushed Harold, while William's prepared army exploited those weaknesses." }
      ]
    },
    control: {
      title: "Castles & the Harrying of the North",
      words: [["Christmas Day 1066", "Date William was crowned in Westminster Abbey, though rebellions lasted until 1071."], ["Motte-and-bailey castle", "Earth mound (motte) with wooden tower beside a fenced yard (bailey), built fast."], ["Keep", "Main castle tower, later built in stone like London's White Tower."], ["Harrying of the North", "William's 1069–70 destruction of northern villages, crops, animals, and ploughs, causing famine."], ["Hereward the Wake", "English rebel leader who held out against William at Ely (1070–71)."], ["Orderic Vitalis", "Monk who condemned the Harrying 50–60 years later; his 100,000 figure is unproven."]],
      qs: [
        { q: "What were the two main parts of an early Norman motte-and-bailey castle?", o: ["A stone cathedral built by English bishops beside a royal market square", "A wooden coastal fort at Pevensey linked directly to a harbour for supply ships", "A steep earth mound (motte) with a wooden tower, bridged to a fenced yard (bailey)", "A large stone tower like London's White Tower surrounded by a town wall of brick"], a: 2, e: "A motte-and-bailey castle combined a steep earth mound (motte) topped by a wooden tower or keep with a fenced yard (bailey)." },
        { q: "A student writes: 'Orderic Vitalis proves that exactly 100,000 people died in the Harrying of the North.' How should you correct this claim?", o: ["Orderic wrote 50–60 years later so 100,000 cannot be checked, though 1086 Domesday entries of 'waste' confirm severe devastation.", "Orderic was an eyewitness in Yorkshire during 1069–70, so historians accept his 100,000 figure as an exact, proven death toll.", "No serious famine hit Yorkshire because the 1086 Domesday Book recorded every northern village and plough as fully intact.", "Orderic praised William's Harrying as necessary and fair, so he deliberately underestimated the real number of northern deaths."], a: 0, e: "Orderic Vitalis wrote 50–60 years later and condemned William's cruelty; his exact 100,000 figure cannot be checked, though 1086 Domesday still marked Yorkshire villages 'waste'." }
      ]
    },
    feudal: {
      title: "Feudal system & Domesday Book",
      words: [["Feudal system", "Later historians' label for land granted down in return for loyalty and service."], ["Tenants-in-chief", "Barons and bishops granted large estates by the king in return for knights."], ["Villeins", "Unfree peasants who farmed the lord's land and could not leave without permission."], ["Oath of fealty", "Loyalty pledge sworn to a lord; Salisbury (1086) bound landholders directly to William."], ["Domesday Book", "1086 survey of about 13,000 places recording holders, values, and resources, with no appeals."], ["Geld", "Anglo-Saxon land tax William calculated and raised using the 1086 Domesday survey."]],
      qs: [
        { q: "In the feudal hierarchy ('Kings Build Knights’ Villages'), what did knights typically owe their lord in return for a manor?", o: ["Working on the lord's land without permission to leave the manor", "Supplying an entire regional army of barons and bishops to Gloucester", "Carrying out the 1086 Domesday survey across London and Winchester", "Providing military service to their lord, usually around 40 days a year"], a: 3, e: "Knights received manors from tenants-in-chief (barons and bishops) in return for military service, usually around 40 days a year." },
        { q: "The Anglo-Saxon Chronicle (1085) complains that not 'one ox nor one cow nor one pig' was left out of William's survey. What is the best historical inference from this wording?", o: ["The English writer welcomed Domesday because it gave villagers a formal way to appeal unfair land taxes.", "The English writer deeply resented how thorough and intrusive the Norman survey felt to ordinary people.", "Domesday was a full population census that counted every man, woman, and child in London and the far north.", "William only wanted to count farm animals and ignored landholders, estate values, ploughs, mills, and woods."], a: 1, e: "Listing tiny details like a single ox, cow, or pig suggests the English writer deeply resented an intrusive survey aimed at geld tax and Norman control." }
      ]
    },
    impact: {
      title: "How much did the Conquest change?",
      words: [["Change for whom?", "Key question comparing elite revolution against continuity for ordinary English peasants."], ["Lanfranc", "Italian-born Archbishop of Canterbury (1070) who replaced English bishops and rebuilt cathedrals."], ["Forest law", "Harsh rules reserving areas like the New Forest (c. 1079) for royal hunting."], ["Continuity", "Things that stayed similar: peasant farming, shires, sheriffs, coins, geld, English, Catholic faith."], ["Norman French & Latin", "Languages of the royal court and government records, while most people spoke English."], ["Four steps to power", "Succession crisis, claimed legitimacy, military conquest, and making control stick (until 1087)."]],
      qs: [
        { q: "Who did William appoint as Archbishop of Canterbury in 1070 to replace English bishops and reorganise the English Church?", o: ["Lanfranc, an Italian-born scholar", "Bishop Odo of Bayeux, William's half-brother", "Orderic Vitalis, a monk in Normandy", "William II (Rufus), William's son"], a: 0, e: "In 1070, William appointed Italian-born scholar Lanfranc as Archbishop of Canterbury to replace English bishops and rebuild huge Norman cathedrals." },
        { q: "For a 6-mark essay asking how far you agree that 'the Norman Conquest changed everything in England', which judgement is strongest?", o: ["Fully agree, because shires, sheriffs, silver pennies, and the geld tax were all abolished across England after 1066.", "Completely disagree, because English earls, thegns, and bishops kept almost all their land and power after 1070.", "Fully agree, because Norman French quickly replaced everyday English among ordinary peasant villagers before 1087.", "Partly agree: it was a revolution for the elite and Church leaders, yet brought far more continuity for most peasants."], a: 3, e: "Asking 'change for whom?' shows dramatic change for nobles and bishops (plus castles and Forest law), alongside major continuity in peasant life, shires, sheriffs, geld, and everyday English." }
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
