/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["33 – 49 – 75: H, M, P", "Hitler took power in 1933, Mao in 1949, and Pol Pot in 1975."], ["Routes to power", "Hitler was appointed (37.3% peak); Mao and Pol Pot won civil wars."], ["Opposing ideologies", "Nazism and Communism were bitter enemies, not the same ideology."], ["Three core factors", "Dictatorships grow where crisis, weak government, and leadership meet."]],
      qs: [
        { q: "Which order correctly matches Hitler, Mao, and Pol Pot with the years they took power?", o: ["Hitler 1933, Mao 1975, Pol Pot 1949", "Hitler 1933, Mao 1949, Pol Pot 1975", "Hitler 1949, Mao 1933, Pol Pot 1975", "Hitler 1975, Mao 1949, Pol Pot 1933"], a: 1, e: "Use 33 – 49 – 75: H, M, P — alphabetical order (Hitler, Mao, Pol Pot) matches the years 1933, 1949, and 1975." },
        { q: "A student writes: 'Hitler, Mao, and Pol Pot all won over 50% in elections and shared the same ideology.' Which correction is accurate?", o: ["All three were appointed by presidents, and all three followed Communism.", "Hitler won over 50%, whereas Mao and Pol Pot were appointed after peaceful protests.", "The Nazis peaked at 37.3% before Hitler was appointed, Mao and Pol Pot won civil wars, and Nazism and Communism were bitter enemies.", "Mao peaked at 37.3% in elections, while Hitler and Pol Pot shared Nazi ideology after winning civil wars."], a: 2, e: "The Nazis never won a majority (peaking at 37.3%), Mao and Pol Pot took power through civil wars, and Nazism and Communism were opposing ideologies." }
      ]
    },
    spectrum: {
      title: "Democracy vs dictatorship",
      words: [["Democracy", "Power from the people through free elections, rights, and rule of law."], ["Authoritarian vs totalitarian", "Authoritarian regimes crush opposition; totalitarian ones aim to control all life, even thoughts."], ["Political spectrum", "Scale from democracy to dictatorship; Germany slid along it via the Enabling Act."], ["Ideology", "Big ideas for society: Communism abolished private property; Nazism combined Fascism, racism, and antisemitism."], ["Cult of personality", "Propaganda presenting the leader as heroic and almost superhuman."], ["Censorship", "Silencing critics and controlling what can be published, broadcast, or said."]],
      qs: [
        { q: "What is the key difference between an authoritarian regime and a totalitarian regime?", o: ["Totalitarian regimes aim to control every part of life, even thoughts, while authoritarian ones mainly crush opposition.", "Authoritarian regimes hold free multi-party elections, whereas totalitarian regimes use a written constitution.", "Authoritarian regimes abolish private property, whereas totalitarian regimes always preserve full press freedom.", "Totalitarian regimes allow peaceful removal of leaders, while authoritarian regimes rely only on emergency decrees."], a: 0, e: "Authoritarian regimes demand obedience and crush opposition, whereas totalitarian regimes aim for total control over politics, daily life, and even thoughts." },
        { q: "A country holds an election with only one party's list on the ballot and has a written constitution. Using this scene's test, why is it still NOT a democracy?", o: ["Because democracies cannot have a written constitution or emergency laws.", "Because democracy only exists when a country follows Communist ideology.", "Because Abraham Lincoln's 1863 Gettysburg speech banned elections during wartime.", "Because elections without real choice do not protect rights or let people remove leaders peacefully."], a: 3, e: "Like the Nazi November 1933 one-candidate ballot and Democratic Kampuchea's 1976 constitution, ballots and constitutions do not make a democracy without real choice and accountability." }
      ]
    },
    crisis: {
      title: "Crisis: war & collapse",
      words: [["Crisis", "Sudden emergency normal systems struggle to handle, fuelling desperation, blame, and violence."], ["Wall Street Crash (Oct 1929)", "Triggered Germany's Great Depression, about 6 million unemployed, and surging Nazi votes."], ["Scapegoats", "Groups unfairly blamed during crises, such as 'November Criminals' or 'class enemies'."], ["Necessary but not sufficient", "A factor present in every case that still cannot cause dictatorship alone."], ["US bombing (1969–73)", "Vietnam War spillover that wrecked Cambodian villages and drove refugees into Phnom Penh."]],
      qs: [
        { q: "After the October 1929 Wall Street Crash, how did the Nazi Party's vote share change between May 1928 and July 1932?", o: ["It rose from 2.6% in May 1928 to 18.3% in July 1932.", "It jumped from 18.3% to over 50%, giving the Nazis an outright majority.", "It surged from 2.6% to 37.3% as German unemployment reached about 6 million.", "It stayed near 2.6% until hyperinflation struck in 1932."], a: 2, e: "After the October 1929 Wall Street Crash, German unemployment reached about 6 million by 1932 and the Nazi vote rose from 2.6% (May 1928) to 18.3% (Sept 1930) to 37.3% (July 1932)." },
        { q: "A classmate argues: 'Severe economic or wartime crisis automatically creates a dictatorship.' Which evidence from this scene best refutes that claim?", o: ["Britain and the USA stayed democratic during the Great Depression, and Singapore moved towards elections after 1942–45.", "Germany suffered defeat in 1918, the Treaty of Versailles in 1919, and hyperinflation in 1923.", "China faced the 1911–12 Qing collapse and Japan's 1937–45 invasion before 1949.", "Cambodia experienced US bombing in 1969–73 and civil war in 1970–75."], a: 0, e: "Britain, the USA, and post-war Singapore prove that crisis was necessary (it came first in all three dictatorships) but not sufficient on its own." }
      ]
    },
    weakgov: {
      title: "Weak government & elites",
      words: [["Article 48", "Weimar clause allowing the President to rule by emergency decree without parliament."], ["30 January 1933", "Date President Hindenburg appointed Hitler Chancellor after Papen claimed conservatives could control him."], ["Guomindang (GMD)", "Chiang Kai-shek's Nationalist government, weakened by corruption and failing Chinese peasants."], ["Lon Nol", "General who toppled Sihanouk (March 1970) and led Cambodia's corrupt, US-backed regime."], ["Cracks Widen, Leaders Enter", "Causal pipeline: Crisis exposes Weak government, creating an opening Leaders exploit into power."], ["Elite miscalculation", "Existing elites (Papen, Hindenburg, Sihanouk) backing extremists they falsely believed they could control."]],
      qs: [
        { q: "What weak-government failure undermined General Lon Nol's US-backed regime in Cambodia after March 1970?", o: ["It had about 20 coalition governments in 14 years under proportional representation.", "It divided Cambodia among rival warlords starting in 1916.", "It rejected all US aid and abolished money across the countryside.", "It was riddled with corruption, paid 'phantom soldiers' on paper, and lost control of the countryside."], a: 3, e: "After toppling Prince Sihanouk in March 1970, Lon Nol's corrupt US-backed regime paid non-existent 'phantom soldiers' on paper and steadily lost control of the countryside." },
        { q: "What pattern connects Franz von Papen and President Hindenburg in Germany (1933) with exiled Prince Sihanouk in Cambodia (1970–75)?", o: ["All three led civil wars that successfully stopped extremists from taking power.", "All three were elites who gambled on backing extremists, wrongly believing they could use or control them.", "All three were military generals who ruled by Article 48 decrees.", "All three voluntarily handed power to Communist parties after free elections."], a: 1, e: "Papen and Hindenburg appointed Hitler on 30 January 1933 thinking conservatives could control him, while exiled Sihanouk backed the Khmer Rouge only to become a virtual prisoner after 17 April 1975." }
      ]
    },
    leaders: {
      title: "Leadership: structure vs agency",
      words: [["Counterfactual", "A 'what if' test removing one cause to judge how important it was."], ["Charismatic authority", "Max Weber's term for power from followers believing a leader has heroic qualities."], ["Long March (1934–35)", "10,000-km Communist retreat where Mao rose to leadership at Zunyi (January 1935)."], ["Angkar", "'The Organisation': faceless name hiding Pol Pot's Khmer Rouge leadership."], ["Structure vs individual", "Debate over whether deep forces or individuals' choices matter more in history."]],
      qs: [
        { q: "What was 'Angkar' (spelled with an 'a') during the Khmer Rouge rise and rule in Cambodia?", o: ["'The Organisation' — the faceless name behind which Pol Pot and Khmer Rouge leaders hid.", "The ancient Khmer temple city where Prince Sihanouk held free elections.", "The 10,000-km guerrilla retreat that made Pol Pot a famous public speaker.", "The propaganda flight campaign that carried Pol Pot from city to city in 1975."], a: 0, e: "Angkar (spelled with an 'a', not the ancient temple city Angkor) meant 'the Organisation', hiding Pol Pot's identity until the Communist Party was announced in 1977." },
        { q: "An essay claims: 'Public charisma was essential for every dictator to gain power.' How should you test and challenge this claim using this scene?", o: ["Agree completely, because Hitler's speeches won him an outright majority of German votes.", "Cite Thomas Carlyle's 'great man' view to prove economic crises played no role.", "Point to Pol Pot, who stayed hidden behind Angkar and borrowed Sihanouk's popularity, showing ruthless organisation mattered more than public charisma.", "Argue that Mao had no strategy and rose only because Edgar Snow flew him across China."], a: 2, e: "Pol Pot disproves the claim that public charisma was essential: hidden behind Angkar, he relied on secretive, ruthless organisation and Sihanouk's borrowed popularity." }
      ]
    },
    control: {
      title: "Keeping control & human cost",
      words: [["Fear and belief", "Dictators blend terror and propaganda; terror alone makes enemies, belief alone is fragile."], ["Tough Rulers Impose Power on Youth", "Five control methods: Terror, Removing rivals, Ideology, Propaganda, and controlling Youth."], ["S-21 (Tuol Sleng)", "Notorious Khmer Rouge prison in Cambodia, now a genocide museum honouring victims."], ["'Year Zero'", "Khmer Rouge policy restarting Cambodian society by abolishing money, markets, schools, and religion."], ["The Holocaust", "Nazi crime murdering about 6 million Jewish people, plus Roma and disabled people."], ["1948 UN Genocide Convention", "Post-war international safeguard making genocide a crime under international law."]],
      qs: [
        { q: "Which statement accurately describes the human cost of the three dictatorships taught in this scene?", o: ["About 6 million people died in Cambodia, while Mao's regime lasted under 4 years.", "Around 1.5 to 2 million Jewish people were murdered in the Holocaust, and Hitler ruled for 27 years.", "Tens of millions died in Germany's 1958–62 famine, while Cambodia lost fewer than 100,000 people.", "About 6 million Jewish people were murdered in the Holocaust, an estimated tens of millions died in Mao's 1958–62 famine, and around 1.5 to 2 million died in Cambodia (1975–79)."], a: 3, e: "These regimes committed terrible crimes: about 6 million Jewish people (plus Roma and disabled people) in the Holocaust, an estimated tens of millions in Mao's 1958–62 famine, and around 1.5–2 million (about a quarter of the population) in Cambodia." },
        { q: "A 4-mark exam question asks for ONE similarity and ONE difference in how Hitler and Pol Pot kept control. Which pair is historically accurate?", o: ["Similarity: both abolished money under 'Year Zero'. Difference: only Hitler purged rivals.", "Similarity: both used terror (SS/Dachau vs Angkar/S-21). Difference: Hitler built a Führer cult while Pol Pot stayed hidden behind Angkar.", "Similarity: both kept private business running. Difference: Pol Pot built a public cult of personality while Hitler stayed hidden.", "Similarity: both ruled through the Red Guards from 1966. Difference: only Pol Pot controlled young people."], a: 1, e: "Both regimes relied on terror (SS, Gestapo, and Dachau vs Angkar purges and S-21), but Hitler centred power on Goebbels' Führer cult while Pol Pot stayed hidden behind faceless Angkar." }
      ]
    },
    judgement: {
      title: "Judging causes in essays",
      words: [["Five-step 'How far' plan", "Intro (verdict and criterion), Agree, Disagree, Link, and Conclusion for 8-mark essays."], ["Criterion", "Clear test to rank causes: necessary, in every case, root, or outcome."], ["Counter-example", "Example testing sufficiency, such as Britain and the USA staying democratic."], ["Link paragraph", "Top-band step showing crisis exposed weak government, creating an opening leaders exploited."], ["Balanced verdict", "Crisis explains why dictators got a chance; weak government and leadership explain how."]],
      qs: [
        { q: "In the five-step plan for an 8-mark 'How far do you agree?' essay, what is the exact order of sections?", o: ["Story of Hitler, Story of Mao, Story of Pol Pot, Summary, Sources", "Agree, Conclusion, Intro, Counter-example, Biographical notes", "Intro (verdict plus criterion), Agree, Disagree, Link, Conclusion", "Definitions, Timeline, Agree, List of crises, Final slogan"], a: 2, e: "An 8-mark 'How far' essay follows five steps: Intro (verdict plus criterion), Agree, Disagree, Link, and Conclusion." },
        { q: "A student writes: 'Crisis was the main reason because there were lots of crises in Germany, China, and Cambodia, and crises are very bad.' Which rewrite best applies this scene's mark-scheme rules?", o: ["'Crisis was the main reason because Germany had a very bad Depression and Hitler gave loud speeches.'", "'Crisis was the only reason, because every country hit by the Great Depression automatically became a dictatorship.'", "'In conclusion, all three dictators were terrible people, so leadership and crises were equally bad.'", "'Crisis was the main root cause because it came first in all three cases, but Britain and the USA show it was not sufficient — crisis exposed weak governments, creating openings that leaders exploited.'"], a: 3, e: "A top-band judgement states a clear criterion (root cause present in every case), tests sufficiency with counter-examples (Britain and the USA), and links crisis, weak government, and leadership." }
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
