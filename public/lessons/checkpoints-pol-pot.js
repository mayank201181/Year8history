/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Pol Pot", "Leader of the Khmer Rouge; died in 1998 without facing a court."], ["Lon Nol", "Led the US-backed coup in 1970; often confused with Pol Pot."], ["Khmer Rouge", "Movement led by Pol Pot; had only a few thousand fighters before 1970."], ["Estimated death toll", "Historians estimate 1.5 to 2 million died under Khmer Rouge rule."], ["January 1979", "When the Khmer Rouge regime fell; Pol Pot died untried in 1998."]],
      qs: [
        { q: "What is historians' estimate for how many people died under the Khmer Rouge regime?", o: ["Only a few thousand people", "Around 1.5 to 2 million people", "Around 500,000 people", "Around 5 to 6 million people"], a: 1, e: "Historians estimate 1.5 to 2 million people died under the Khmer Rouge; exact figures are unknown, so always give it as an estimate." },
        { q: "A student writes: 'Lon Nol led the Khmer Rouge until he was convicted in 1979.' Which sentence corrects every mistake?", o: ["Pol Pot led the 1970 US-backed coup; Lon Nol led the Khmer Rouge, the regime fell in 1979, and Lon Nol died untried in 1998.", "Lon Nol led the 1970 coup; Pol Pot led the Khmer Rouge, the regime fell in January 1979, and Pol Pot was convicted soon after.", "Lon Nol led the 1970 coup; Pol Pot led the Khmer Rouge, the regime fell in January 1979, and Pol Pot died untried in 1998.", "Pol Pot led the Khmer Rouge from 1970; the regime finally collapsed in 1998 after Pol Pot was convicted by a court."], a: 2, e: "Lon Nol led the US-backed 1970 coup, Pol Pot led the Khmer Rouge, the regime fell in January 1979, and Pol Pot died in 1998 without facing a court." }
      ]
    },
    before: {
      title: "Cambodia before 1970",
      words: [["Long-term conditions", "Weaknesses that do not make disaster inevitable but leave a country vulnerable to crisis."], ["French protectorate", "French control over Cambodia from 1863 until independence on 9 November 1953."], ["Norodom Sihanouk", "Led independence on 9 November 1953; ruled as Prince from 1955 seeking neutrality."], ["Two Cambodias", "Sharp divide between poor, indebted rural rice farmers and city life in Phnom Penh."], ["Saloth Sar", "Pol Pot's real name; studied in Paris (1949–53), led communists from 1963."], ["Khmer Rouge", "'Red Khmers', Sihanouk's name for Cambodia's communist rebels; began armed struggle in 1968."]],
      qs: [
        { q: "In what year did Cambodia win independence from France under King Norodom Sihanouk?", o: ["1863", "1953", "1955", "1963"], a: 1, e: "Cambodia became a French protectorate in 1863 and won independence on 9 November 1953 under King Norodom Sihanouk, who ruled as Prince from 1955." },
        { q: "An exam asks for a 'long-term condition' before 1970 that left Cambodia vulnerable to a revolutionary movement. Which example best fits?", o: ["The gap of 'two Cambodias' left poor, indebted rice farmers feeling cut off from wealthier Phnom Penh.", "The Khmer Rouge already had a massive, popular army across Cambodia before 1970.", "Building Angkor Wat in the 12th century made civil war in the 1970s unavoidable.", "Prince Sihanouk broke off relations with North Vietnam in 1965 to join the US side."], a: 0, e: "Long-term conditions are underlying weaknesses, like the rural–urban gap of 'two Cambodias', that do not make disaster inevitable but leave a country vulnerable." }
      ]
    },
    war: {
      title: "The Vietnam War spills over",
      words: [["Ideology vs motivation", "What leaders believed versus why ordinary people joined: grief, anger, loyalty, or fear."], ["Ho Chi Minh trail", "North Vietnam's supply route south through Laos and eastern Cambodia."], ["Secret US bombing", "Nixon's 1969–73 bombing; estimates range from tens of thousands to over 100,000 deaths."], ["Coup (18 March 1970)", "Sudden, illegal seizure of power removing Sihanouk; Lon Nol formed the Khmer Republic."], ["Khmer Republic", "Lon Nol's weak, corrupt US-backed regime after 1970, plagued by phantom soldiers."], ["Some Wars Bring Lasting Ordeals", "Mnemonic: Sihanouk, War spillover, Bombing, Lon Nol's weakness, and Outside support."]],
      qs: [
        { q: "In the mnemonic 'Some Wars Bring Lasting Ordeals' for why the Khmer Rouge grew, what does 'Outside support' refer to?", o: ["US air strikes, military supplies, and financial aid sent to support General Lon Nol's army", "Weapons sent by France alongside peacekeeping trainers sent by the United Nations to Phnom Penh", "North Vietnam training and fighting beside them, and China sending weapons and hosting Sihanouk", "Secret army bases and weapon shipments sent by Thailand and Laos to help remove Sihanouk in 1970"], a: 2, e: "Early on, North Vietnam trained and fought beside the Khmer Rouge, while China supplied weapons and hosted Sihanouk in Beijing." },
        { q: "In 1972, a Cambodian villager whose village was hit by US bombing joins the Khmer Rouge after hearing exiled Prince Sihanouk back them. How does a historian explain this?", o: ["As pure ideology, showing the villager fully agreed with every communist belief of the leaders", "As proof the Khmer Rouge had been a huge, popular mass movement long before the war began", "As Lon Nol's strategy, because the US-backed Khmer Republic secretly recruited for the rebels", "As motivation rather than ideology, driven by grief, anger at bombing, and loyalty to Sihanouk"], a: 3, e: "Historians separate ideology (what leaders believed) from motivation (ordinary people's grief, anger at bombing, loyalty to Sihanouk, or fear)." }
      ]
    },
    power: {
      title: "Capture & rule by Angkar, 1975",
      words: [["17 April 1975", "Date the Khmer Rouge captured Phnom Penh and forced residents into the countryside."], ["Democratic Kampuchea", "Khmer Rouge name for Cambodia from January 1976, with Pol Pot as Prime Minister."], ["Angkar", "'The Organisation', the secret Khmer Rouge leadership everyone had to obey."], ["Brother Number One", "Pol Pot's secret code name; Nuon Chea was Brother Number Two."], ["Three regime influences", "Maoism ('Super Great Leap Forward'), extreme nationalism against Vietnam, and total self-reliance."]],
      qs: [
        { q: "What was 'Angkar', and what code name did Pol Pot use behind it?", o: ["'The Organisation', the secret leadership; Pol Pot was Brother Number One", "'The Republic', Lon Nol's exiled council; Pol Pot was Brother Number Two", "'The Assembly', the public parliament; Pol Pot was Brother Number Three", "'The Palace', Prince Sihanouk's court; Pol Pot was Chairman of Kampuchea"], a: 0, e: "People had to obey Angkar ('the Organisation') without knowing its leaders; Pol Pot was 'Brother Number One' and Nuon Chea was 'Brother Number Two'." },
        { q: "Soldiers told Phnom Penh's 2 million residents — even hospital patients — to leave for 'three days' to avoid US bombs. How do historians best explain why the regime really emptied the capital?", o: ["They genuinely expected US air raids and planned to bring residents home once three days passed.", "They viewed cities as corrupt and capitalist and meant to remake people through rural farm labour.", "They wanted to clear Phnom Penh so Prince Sihanouk could restore the old Khmer Empire there.", "They were forced to abandon Phnom Penh because Vietnamese armies had already surrounded the city."], a: 1, e: "Although food claims and blocking opposition mattered, historians stress ideology: the Khmer Rouge saw cities as corrupt and aimed to remake society through farm labour." }
      ]
    },
    yearzero: {
      title: "Year Zero: a society torn apart",
      words: [["Year Zero", "Restarting history from nothing as a classless, agrarian society of peasant rice farmers."], ["M-M-P-S-R", "Five things abolished: Money, Markets, Private property, Schools, and Religion."], ["Cooperative", "Collective farm where people dug canals and grew rice for impossible targets."], ["Base (Old) people", "Peasants from pre-1975 Khmer Rouge zones who got more trust and food."], ["New people", "City dwellers forced out on 17 April 1975 who faced constant suspicion."], ["Purge", "Violent removal of anyone suspected of disloyalty, including Khmer Rouge members."]],
      qs: [
        { q: "What do the five letters in the 'Year Zero' mnemonic M-M-P-S-R stand for?", o: ["Monarchy, Military, Politics, Soldiers, and Rice", "Medicine, Monks, Prisons, Slogans, and Rations", "Maps, Museums, Press, Strikes, and Radio", "Money, Markets, Private property, Schools, and Religion"], a: 3, e: "Under 'Year Zero', the Khmer Rouge abolished Money, Markets (blowing up the national bank), Private property, Schools, and Religion." },
        { q: "In 1976, a former Phnom Penh secondary-school teacher forced into a rural cooperative hides that she can read French. Based on Khmer Rouge categories, why was she in severe danger?", o: ["She was both a 'New person' from the city and an educated teacher, groups suspected and targeted.", "She counted as a 'Base person', so she was expected to lead local youth groups and arrange marriages.", "She worked in a cooperative that hit the 3 tonnes per hectare rice target, which Angkar banned.", "Only city dwellers were trusted by Angkar, while pre-1975 rural peasants faced constant suspicion."], a: 0, e: "City dwellers forced out on 17 April were 'New people' facing constant suspicion, and educated teachers and doctors were targeted so survivors hid reading or French." }
      ]
    },
    fall: {
      title: "Genocide and the fall, 1975–79",
      words: [["S-21 (Tuol Sleng)", "Secret prison in a former Phnom Penh high school, run by Duch."], ["Killing fields", "Hundreds of execution and mass-grave sites across Cambodia, such as Choeung Ek."], ["Genocide", "Acts intended to destroy a national, ethnic, racial, or religious group, wholly or partly."], ["7 January 1979", "Date Vietnamese forces captured Phnom Penh after invading on 25 December 1978."], ["Eastern Zone purges (1978)", "Purges that drove Khmer Rouge officers like Heng Samrin to defect to Vietnam."], ["UN seat (post-1979)", "Kept by the Khmer Rouge because China, the USA, and ASEAN opposed Vietnam."]],
      qs: [
        { q: "What was S-21, who ran it, and where were most of its prisoners killed?", o: ["A rural cooperative run by Nuon Chea, where prisoners were sent to the Thai border", "A secret prison in former high school Tuol Sleng run by Duch; most were killed at Choeung Ek", "Lon Nol's former army headquarters run by Heng Samrin; most were killed in the Eastern Zone", "A border camp near Vietnam run by Pol Pot; most were killed during the 1978 invasion"], a: 1, e: "Tuol Sleng, a former Phnom Penh high school, became secret prison S-21 under Kaing Guek Eav (Duch); most prisoners were killed 15 km away at Choeung Ek." },
        { q: "A student asks: 'If the Khmer Rouge controlled almost every part of life, why did the regime collapse in just two weeks after Vietnam invaded on 25 December 1978?' Which explanation best links internal weakness to the invasion?", o: ["The Khmer Rouge had already disbanded its army in 1977 once border clashes with Vietnam ended peacefully.", "China, the USA, and ASEAN sent troops alongside Vietnam to remove Pol Pot from Phnom Penh in January 1979.", "The 1978 Eastern Zone purges drove officers like Heng Samrin to Vietnam, while hunger and terror broke loyalty.", "Pol Pot died in Phnom Penh in January 1979, leaving the Khmer Rouge with no leaders to continue fighting."], a: 2, e: "The regime's own brutality weakened it from within: 1978 Eastern Zone purges drove officers like Heng Samrin to Vietnam, while hunger and terror broke loyalty to Angkar." }
      ]
    },
    justice: {
      title: "Justice, memory & comparisons",
      words: [["Four aims of justice", "Punishment, truth (an official record), recognition of victims, and deterrence."], ["ECCC", "Extraordinary Chambers in the Courts of Cambodia; UN-backed hybrid court begun in 2006."], ["ECCC verdicts", "Duch (2010, life 2012); Nuon Chea and Khieu Samphan (genocide, 16 November 2018)."], ["Civil parties", "Formal victim participants at the ECCC, helping build a permanent legal record."], ["Memorials & testimony", "Tuol Sleng museum, Choeung Ek, Documentation Center, school lessons (2009), Vann Nath, Loung Ung."], ["Comparative language", "Words like 'both', 'whereas', and 'unlike' that directly compare Pol Pot, Hitler, and Mao."]],
      qs: [
        { q: "Who was convicted of genocide by the ECCC on 16 November 2018?", o: ["Nuon Chea and Khieu Samphan", "Pol Pot and Ieng Sary", "Duch and Pol Pot", "Lon Nol and Norodom Sihanouk"], a: 0, e: "Nuon Chea and Khieu Samphan were convicted of genocide on 16 November 2018 (life sentences); Duch was convicted in 2010 (life 2012), while Ieng Sary died in 2013 and Pol Pot in 1998." },
        { q: "An essay asks you to explain one similarity and one difference between how Hitler and Pol Pot came to power. Which sentence applies comparative language accurately?", o: ["Both were legally appointed during a crisis, whereas Pol Pot relied on public speeches in Phnom Penh, unlike Hitler hiding his identity behind a secret group.", "Both won civil wars against weak governments, whereas Hitler gained support during the Vietnam War, unlike Pol Pot who became Chancellor in January 1933.", "Both rose without any national crisis, whereas Hitler built a strong Weimar government in 1933, unlike Pol Pot who strengthened Lon Nol's Khmer Republic.", "Both rose in crisis under weak governments, whereas Hitler was appointed Chancellor in January 1933, unlike Pol Pot winning civil war in 1975 behind Angkar."], a: 3, e: "Strong comparisons use 'both', 'whereas', and 'unlike' with exact facts: both exploited crisis and weak governments, whereas Hitler was appointed Chancellor in January 1933 unlike Pol Pot winning civil war in 1975 behind Angkar." }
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
