/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["1911 Revolution", "Revolution toppling China's emperor, linked to Sun Yat-sen's movement when Mao was 17."], ["Long March", "1934 retreat where nine in ten never arrived, turned into legend by propaganda."], ["One-party state", "A country where only one political party is allowed to hold power."], ["Enquiry framework", "Dictatorships come to power through crisis, weak government, and leadership."]],
      qs: [
        { q: "How did Mao Zedong actually come to power in 1949?", o: ["By winning China's first free national election", "By leading the 1911 revolution that toppled the emperor", "Through civil war, establishing a one-party state", "By winning a decisive battle during the Long March"], a: 2, e: "Mao took power through civil war, not free elections, and built a one-party state." },
        { q: "A historian explains a dictatorship's rise by grouping causes under national emergency, collapsing ministers, and a decisive movement head. Which three enquiry factors from the scene match these?", o: ["Crisis, weak government, and leadership", "Civil war, free elections, and propaganda", "Land reform, Great Leap Forward, and Cultural Revolution", "Revolution, retreat, and imperial rule"], a: 0, e: "The enquiry asks how dictatorships come to power by looking for crisis, weak government, and leadership." }
      ]
    },
    crisis: {
      title: "China in crisis, 1839–1927",
      words: [["Century of humiliation", "Period from 1839 when foreign powers defeated China and forced unequal treaties."], ["Unequal treaties", "Forced treaties giving foreign powers land, trade rights, and special legal privileges."], ["Qing dynasty", "China's last imperial dynasty (1644–1912), ruled by Manchu emperors until Puyi abdicated."], ["Warlords", "Military commanders with private armies who divided China after Yuan Shikai died (1916)."], ["May Fourth Movement (1919)", "Beijing student protests against Versailles giving Shandong rights to Japan, sparking new ideas."], ["CCP & Guomindang (GMD)", "Communist Party (July 1921, Shanghai) and Sun's Nationalist Party (nationalism, democracy, livelihood)."]],
      qs: [
        { q: "What did the Treaty of Nanjing (1842) give to Britain after the First Opium War?", o: ["Taiwan and control of Shandong province", "Hong Kong, along with special foreign rights under an unequal treaty", "Leadership of the eight-nation army in Beijing", "Control of Shanghai for the Chinese Communist Party"], a: 1, e: "The 1842 Treaty of Nanjing handed Hong Kong to Britain as the first unequal treaty giving foreigners special rights." },
        { q: "In an exam answer on why the Qing dynasty fell in 1911, which sentence best applies the skill of linking factors?", o: ["China lost the First Opium War in 1839–42 and also faced the Boxer Rebellion in 1900.", "Emperor Puyi was six years old, and Sun Yat-sen raised revolutionary funds in Singapore.", "Warlords divided China in 1916, which triggered the Wuchang army revolt five years earlier.", "Foreign defeats exposed Qing weakness, convincing patriots to back revolution instead of saving the dynasty."], a: 3, e: "Linking factors explains how foreign humiliation exposed Qing weakness, convincing patriots to back revolution in 1911." }
      ]
    },
    civilwar: {
      title: "Nationalists vs Communists",
      words: [["First United Front (1923–27)", "GMD–CCP alliance against warlords, ended by Chiang Kai-shek's Shanghai Massacre."], ["Shanghai Massacre (April 1927)", "Chiang Kai-shek's purge killing thousands of Communists, starting the civil war."], ["Mao's peasant strategy", "Building rural bases like Jiangxi Soviet by sharing landlords' land with peasants."], ["Long March (1934–35)", "Red Army's roughly 10,000 km retreat to Shaanxi; about 8,000 of 86,000 arrived."], ["Zunyi Conference (January 1935)", "Meeting during the Long March where Mao gained military leadership over discredited rivals."], ["Long March legend", "Propaganda turning survival (like Luding Bridge) into heroism, spread by Edgar Snow."]],
      qs: [
        { q: "Roughly how many of the 86,000 Red Army marchers who left Jiangxi in October 1934 reached Shaanxi in October 1935?", o: ["About 8,000 (roughly 1 in 10)", "About 43,000 (roughly half)", "About 75,000 (nearly 9 in 10)", "About 86,000 (almost all survived)"], a: 0, e: "Only about 8,000 of roughly 86,000 marchers — about 1 in 10 — reached Shaanxi in October 1935." },
        { q: "After the 1927 Shanghai Massacre, Soviet advisers urge the CCP to focus on city workers even though over 80% of Chinese are peasants. Applying Mao's strategy, what should the CCP do?", o: ["Keep concentrating only on city factories to follow Soviet advice", "Build rural bases and win poor peasants by sharing out landlords' land", "Give up armed struggle and wait for GMD leaders to share power", "Hand military command back to warlords in the northern provinces"], a: 1, e: "Against Soviet advice, Mao focused on the countryside, building rural bases like the Jiangxi Soviet by sharing landlords' land with poor peasants." }
      ]
    },
    victory: {
      title: "War & Communist victory, 1937–49",
      words: [["Second United Front (1937–45)", "Tense GMD–CCP alliance against Japan, forced by the 1936 Xi'an Incident."], ["Guerrilla warfare", "Small, mobile surprise attacks relying on local people's support rather than big battles."], ["GMD weaknesses", "Heavy war losses, corruption, brutal conscription, famine taxes, and runaway 1948 inflation."], ["CCP strengths", "Rent cuts, land reform, strict soldier discipline, and membership surging to 1.2 million."], ["LIPS mnemonic", "Land reform, Inflation and corruption, Peasant support, Sino-Japanese War explaining the 1949 Communist victory."], ["People's Republic of China (PRC)", "Communist state Mao proclaimed on 1 October 1949 while Chiang retreated to Taiwan."]],
      qs: [
        { q: "What happened to Chinese Communist Party (CCP) membership between 1937 and 1945 during the war against Japan?", o: ["It fell from 1.2 million to 40,000 after heavy battles in Chongqing", "It stayed fixed at 50 members until the 1946–49 Civil War began", "It surged from about 40,000 to 1.2 million", "It merged permanently into Chiang Kai-shek's Guomindang"], a: 2, e: "Through guerrilla warfare, rent cuts, and strict discipline, CCP membership surged from about 40,000 in 1937 to 1.2 million in 1945." },
        { q: "In 1948 a villager watches GMD banknotes become worthless while arriving PLA soldiers do not take 'a single needle or piece of thread' and share landlords' land. Using LIPS, what does this show?", o: ["The Second United Front keeping both parties united against Japan", "GMD armies gaining fresh support after retreating to Chongqing", "CCP victory depending only on having more weapons than the GMD", "GMD weaknesses like inflation working together with CCP strengths like land reform and discipline"], a: 3, e: "Runaway 1948 inflation wrecked GMD support while PLA discipline and land reform won peasants, showing how GMD weaknesses and CCP strengths worked together." }
      ]
    },
    fifties: {
      title: "Building Mao's China, 1950–57",
      words: [["Land reform (1950–52)", "Accused landlords at 'speak bitterness' meetings, sharing land; 1950–53 campaign deaths exceeded a million."], ["Marriage Law (1950)", "Reform banning forced marriage and allowing divorce, alongside village literacy and health campaigns."], ["First Five-Year Plan (1953–57)", "Soviet-backed plan roughly quadrupling steel output from 1.35 to 5.35 million tonnes."], ["Collective farms", "Cooperatives grouping almost all peasant households by late 1956 to share land."], ["Hundred Flowers Campaign (1956–57)", "Mao invited criticism of the Party, before critics attacked its monopoly of power."], ["Anti-Rightist Campaign (1957)", "Crackdown labelling about 550,000 'rightists', costing jobs or sending them to labour camps."]],
      qs: [
        { q: "Roughly how many people were labelled 'rightists' during the Anti-Rightist Campaign from June 1957?", o: ["About 50,000", "About 550,000", "About 1.35 million", "About 5.35 million"], a: 1, e: "From June 1957, Mao's Anti-Rightist Campaign labelled about 550,000 people 'rightists', firing them or sending them to labour camps." },
        { q: "In early 1958 a university lecturer notices a dangerous flaw in a new Party policy. Following the 1957 Anti-Rightist Campaign, why is she most likely to stay silent?", o: ["She fears being labelled a 'rightist', losing her job, or being sent to a labour camp", "The 1950 Marriage Law forbade citizens from speaking at village meetings", "China's collective farms had already abolished all schools and newspapers", "The Hundred Flowers Campaign ended the Communist Party's monopoly of power"], a: 0, e: "The 1957 Anti-Rightist crackdown on about 550,000 'rightists' taught intellectuals that criticising the Party was dangerous, removing honest warnings before 1958." }
      ]
    },
    greatleap: {
      title: "The Great Leap Forward, 1958–62",
      words: [["Great Leap Forward (1958–62)", "Mass-mobilisation drive aiming to overtake Britain's industrial output within 15 years."], ["People's communes", "About 25,000 giant farms sharing land, labour, and kitchens, with private plots abolished."], ["Backyard furnaces", "Makeshift smelters turning pots and tools into useless iron while crops went unharvested."], ["False reporting", "Exaggerated harvest claims (375 vs 200 million tonnes) driving excessive grain collection."], ["Lushan Conference (1959)", "Meeting where Mao purged Marshal Peng Dehuai for criticising Great Leap policies."], ["Great Famine (1959–61)", "Mostly man-made famine killing an estimated 15–45 million (around 30 million commonly cited)."]],
      qs: [
        { q: "How should historians state the death toll of the Great Famine (1959–61)?", o: ["Exactly 30 million deaths, proven by complete government census records", "About 550,000 deaths, mostly among university lecturers in Beijing", "An estimate of roughly 15 to 45 million deaths (around 30 million commonly cited), because records were hidden", "Roughly 1 to 2 million deaths, mainly among urban steelworkers"], a: 2, e: "Because records were incomplete or hidden, always give an estimate: roughly 15 to 45 million deaths, with around 30 million commonly cited." },
        { q: "In 1958 a commune leader invents a bumper grain figure out of fear, and neighbouring communes copy him. Applying the scene's explanation, what happens next?", o: ["Beijing sends emergency food aid immediately because communes reported extra grain", "A free press exposes the inflated figures, ending people's communes in 1958", "Private plots are automatically restored to cover the missing harvest", "The state takes and exports grain based on the fake numbers, leaving villages to starve"], a: 3, e: "False harvest reports caused the state to take and export grain on fake numbers, leaving villages starving while lack of a free press hid the crisis." }
      ]
    },
    culturalrev: {
      title: "Cultural Revolution & cult of Mao",
      words: [["Cultural Revolution (1966–76)", "Mao's campaign to regain authority, purge 'capitalist roaders', and renew revolutionary spirit."], ["Red Guards", "Student groups loyal to Mao attacking the 'Four Olds', teachers, and officials."], ["'Four Olds' (Old CCHI)", "Old Customs, Culture, Habits, and Ideas targeted by Red Guards."], ["Cult of personality", "Propaganda presenting Mao as almost god-like, notably through the Little Red Book."], ["Source provenance", "Checking who made a source, when, and why — asking 'useful for what?'"], ["'Gang of Four'", "Jiang Qing and allies arrested weeks after Mao died (9 September 1976)."]],
      qs: [
        { q: "What were the 'Four Olds' (Old CCHI) attacked by the Red Guards from 1966?", o: ["Old Cities, Communes, Hospitals, and Industries", "Old Customs, Culture, Habits, and Ideas", "Old Courts, Constitutions, Histories, and Institutions", "Old Cadres, Commanders, Houses, and Incomes"], a: 1, e: "Using the mnemonic Old CCHI, the 'Four Olds' attacked by Red Guards were old Customs, Culture, Habits, and Ideas." },
        { q: "A student says a 1960s smiling-Mao propaganda poster is 'useless' for studying the Cultural Revolution because it hides suffering. Applying the provenance rule, what is the better judgement?", o: ["It is useful for showing how the cult of personality worked, even though it hides persecution", "It is completely reliable evidence of how ordinary families felt in 1966", "It should be replaced entirely by Jung Chang's 1991 memoir because memoirs have no bias", "It proves the Cultural Revolution had no opposition inside the Communist Party"], a: 0, e: "Always check provenance and ask 'useful for what?': a 1960s poster shows the cult of personality, whereas Wild Swans shows one family's persecution." }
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
