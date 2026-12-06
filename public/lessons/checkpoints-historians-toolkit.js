/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Anachronism", "Something placed in the wrong time period."], ["No year 0", "Because there was no year 0, 1900 closes the 19th century."], ["Provenance", "Where a source comes from, checked before trusting a historical claim."], ["The Historian's Toolkit", "Core skills: chronology, sources, usefulness, interpretations, causes, and significance."]],
      qs: [
        { q: "In History, what is an anachronism?", o: ["A source written long after an event happened", "Something placed in the wrong time period", "A famous quote that cannot be proven", "A year ending in 00 that closes a century"], a: 1, e: "An anachronism is something placed in the wrong time period, such as a 1066 Norman knight checking a wristwatch." },
        { q: "A student finds a famous quote online and wants to put it on a History poster, like Marie Antoinette's 'Let them eat cake'. Applying Scroll's advice, what should they do first?", o: ["Include it immediately because widely known quotes are always accurate", "Use it as long as it has no wristwatch or other anachronism", "Check its provenance to see whether a reliable source proves it was said", "Move it to the previous century because there was no year 0"], a: 2, e: "Historians check provenance first, because famous stories like 'Let them eat cake' are not automatically backed by reliable sources." }
      ]
    },
    chronology: {
      title: "Chronology, centuries & periods",
      words: [["Chronology", "Putting events in time order and knowing how far apart they are."], ["BC / AD (BCE / CE)", "BC and BCE count backwards; AD and CE count forwards with matching numbers."], ["Century", "100 years; add one to hundreds, except 00 years close the old century."], ["Periods", "Later labels grouping long stretches of time: Ancient, Medieval, Early modern, Modern."], ["Anachronism", "Something placed in the wrong time, like a Norman knight with a gun."]],
      qs: [
        { q: "How do BC and BCE dates work, and which of Julius Caesar's raids on Britain came earlier?", o: ["They count forwards, so 54 BC came before 55 BC", "BC counts backwards while BCE counts forwards using different numbers", "They count backwards from year 0, so 54 BC came before 55 BC", "They count backwards with the same numbers, so 55 BC came before 54 BC"], a: 3, e: "BC and BCE match each other and count backwards, so bigger numbers are earlier: 55 BC came before 54 BC." },
        { q: "Applying the rules for centuries and European periods, where does Henry VIII's Act of Supremacy (1534) belong?", o: ["16th century, Early modern period", "15th century, Medieval period", "15th century, Early modern period", "16th century, Medieval period"], a: 0, e: "For 1534, add one to the hundreds for the 16th century, and c. 1500–1750 is the Early modern period." }
      ]
    },
    sources: {
      title: "Primary sources, inference & NOP",
      words: [["Primary source", "Evidence produced at the time being studied, or by someone involved."], ["Secondary source", "An account produced later, usually using primary sources, like a textbook."], ["Inference", "Working out what a source suggests beyond what it directly says."], ["NOP (Provenance)", "Nature (what kind), Origin (who, when, where), and Purpose (why, for whom)."], ["Corroboration", "Cross-referencing sources against each other to check whether they agree."]],
      qs: [
        { q: "What does NOP stand for when testing a source's provenance?", o: ["Name, Order, Period", "Notes, Opinion, Proof", "Nature, Origin, Purpose", "Narrative, Outcome, Perspective"], a: 2, e: "NOP stands for Nature (what kind of source), Origin (who, when, where), and Purpose (why, for whom)." },
        { q: "The Anglo-Saxon Chronicle (1085) says William I's Domesday survey left out not even 'one pig' and calls it 'a shame to relate'. Which statement is a valid inference?", o: ["The chronicle states that William's survey recorded oxen, cows, and pigs", "This suggests some English people resented the survey, because it calls it 'a shame to relate'", "This proves the chronicle is a secondary source written long after 1066", "Because the chronicle is a primary source, everything it says must be completely balanced"], a: 1, e: "An inference reads between the lines using 'This suggests… because it says…', rather than merely repeating what the source directly states." }
      ]
    },
    utility: {
      title: "Usefulness vs reliability",
      words: [["Reliability", "How far a source can be trusted to be accurate."], ["Utility", "How useful a source is for answering a particular enquiry."], ["Bias", "A one-sided view that favours one side or person."], ["Exaggeration", "Stretching facts to make something seem bigger or worse than it was."], ["Propaganda", "Material designed to persuade people to think or act a certain way."], ["Judging utility", "Use Content, Provenance (NOP), and Own knowledge, then give a balanced judgement."]],
      qs: [
        { q: "What is the difference between reliability and utility?", o: ["Reliability asks if we can trust a source; utility asks how useful it is for a particular enquiry", "Reliability applies only to primary sources; utility applies only to secondary sources", "Reliability means a source has bias; utility means it has no bias", "Reliability uses Content only; utility uses Provenance only"], a: 0, e: "Reliability asks how far we can trust a source to be accurate, while utility asks how helpful it is for a specific enquiry." },
        { q: "A historian examines a 1932 Nazi election poster reading 'Our last hope: Hitler'. Which judgement applies utility correctly?", o: ["It is biased propaganda, so historians should discard it as completely useless", "It proves that all German voters believed Hitler would solve the Great Depression", "It explains every reason Nazi support grew, including fear of communism and weak Weimar governments", "It is unreliable about Hitler, yet very useful for showing Nazi propaganda methods and who they targeted"], a: 3, e: "Biased propaganda is unreliable about its claims yet very useful for showing aims and methods, though it cannot prove voters believed it or cover other factors." }
      ]
    },
    interpret: {
      title: "Why historians disagree",
      words: [["Interpretation", "A later account of the past built from sources, like a book or film."], ["Evidence available", "The specific sources and records accessible when an interpretation is made."], ["Focus", "The particular question or aspect of a topic an author chooses to examine."], ["Context & purpose", "When an interpretation was written and the author's values or goal."], ["Evaluating interpretations", "Spot the claim, test evidence for and against, check creation, judge how far."]],
      qs: [
        { q: "Which set lists the four reasons historians' interpretations differ?", o: ["Nature, Origin, Purpose, and Corroboration", "Evidence available, focus, when written (context), and the author's values and purpose", "Chronology, centuries, periods, and anachronisms", "Reliability, utility, bias, and exaggeration"], a: 1, e: "Interpretations differ because of the evidence available, the focus chosen, when they were written (context), and the author's values and purpose." },
        { q: "Matthew Paris wrote that 'Hell itself is made fouler by the presence of John', while W. L. Warren (1961) called King John a hard-working, capable administrator with serious flaws. Why do their interpretations clash?", o: ["Paris wrote after the 1208 Interdict using rumours for a moral lesson, whereas Warren studied royal government records", "One of them must be lying, because historians only disagree when someone invents evidence", "Warren only studied John's Church quarrel, whereas Paris examined royal government records", "Paris's interpretation is automatically right because he wrote closer to King John's lifetime"], a: 0, e: "Different evidence, context, and purpose explain the clash: Paris was a monk writing after the 1208 Interdict using rumours, while Warren read royal records." }
      ]
    },
    causation: {
      title: "Causation & consequence",
      words: [["Long-term cause", "Underlying conditions that build up over years before an event."], ["Short-term cause", "Pressures in the months or few years before that make an event likely."], ["Trigger", "The final event or spark that sets off a bigger change."], ["Linking causes", "Showing how causes acted on each other rather than merely listing them."], ["Cause categories", "Political, Economic, Social, Religious, Military, and Individuals."], ["Consequence", "A result of an event: intended or unintended, short-term or long-term."]],
      qs: [
        { q: "In History, what is a trigger cause?", o: ["An underlying condition that builds up over many years like fuel", "An unintended consequence that appears decades after an event", "The final event or spark that sets off a bigger change", "Always the single most important cause of any historical event"], a: 2, e: "A trigger is the final spark that sets off conditions built up by long-term and short-term causes; being last does not automatically make it most important." },
        { q: "Which sentence best applies the skill of linking causes to explain Hitler becoming Chancellor on 30 January 1933?", o: ["Hitler became Chancellor because of Versailles, hyperinflation, the Wall Street Crash, and SA violence", "The Treaty of Versailles in 1919 was the trigger that immediately put Hitler in power in 1933", "Von Papen persuading Hindenburg was the only cause needed, since the Nazis won 2.6% in 1928", "The Wall Street Crash caused mass unemployment, which boosted Nazi promises, won seats, and led advisers to back Hitler"], a: 3, e: "Strong historical explanations link causes ('which led to…') to show how one factor shaped the next, rather than just listing them." }
      ]
    },
    signif: {
      title: "Significance, change & PEEL",
      words: [["Significance (5 Rs)", "Importance judged by criteria: Remarkable, Remembered, Resonant, Resulting in change, Revealing."], ["Change (rate, extent, nature)", "How fast, how much, and whether things got better or worse."], ["Turning point", "A moment when the direction of change shifts significantly."], ["Continuity", "Things that stay the same during a period of change."], ["PEEL", "Point, Evidence, Explain, Link — structure for analytical history paragraphs."], ["Substantiated judgement", "A supported conclusion stating 'Overall… because…' backed by a reason."]],
      qs: [
        { q: "What are Christine Counsell's 5 Rs for judging historical significance?", o: ["Remarkable, Remembered, Resonant, Resulting in change, Revealing", "Reliable, Recorded, Recent, Repeated, Relevant", "Rate, Result, Reason, Reliability, Reaction", "Point, Evidence, Explain, Link, Judgement"], a: 0, e: "Counsell's 5 Rs give clear criteria for significance: Remarkable, Remembered, Resonant, Resulting in change, and Revealing." },
        { q: "On 9 August 1965, Singapore became independent while keeping its parliamentary system and English common law. How should a historian describe these two features?", o: ["Independence was continuity, while the parliamentary system was a turning point", "Both independence and English common law were examples of continuity", "Independence was a turning point, while the parliamentary system and English common law showed continuity", "Both independence and the parliamentary system were turning points"], a: 2, e: "A turning point shifts the direction of change (independence on 9 August 1965), while continuity describes what stays the same (parliament and English common law)." }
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
