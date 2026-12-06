/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["July 1932 peak", "Nazis never won a free-election majority; their peak was about 37%."], ["Munich Putsch (1923)", "Hitler's violent attempt to seize power in 1923, which failed."], ["Appointed Chancellor", "Hitler was appointed Chancellor on 30 January 1933, not elected dictator."], ["Führer (Aug 1934)", "Title Hitler took as dictator in August 1934, eighteen months later."]],
      qs: [
        { q: "What was the Nazi Party's highest share of the vote in a free election?", o: ["Over 50% in January 1933", "About 25% in 1928", "About 37% in July 1932", "Over 60% in August 1934"], a: 2, e: "The Nazis never won a majority in a free election; their peak was about 37% in July 1932." },
        { q: "A classmate writes: 'Hitler seized power in 1923 and became Führer on 30 January 1933.' Which correction is completely accurate?", o: ["The 1923 Munich Putsch failed, Hitler was appointed Chancellor in January 1933, and he became Führer in August 1934.", "The 1923 Munich Putsch succeeded, and Hitler was elected Führer in July 1932.", "Hitler won over 50% of the vote in 1928 and became Chancellor in August 1934.", "Hitler seized power by force in January 1933 and became Führer the same day."], a: 0, e: "The 1923 Munich Putsch failed; Hitler was appointed Chancellor on 30 January 1933 and became Führer eighteen months later in August 1934." }
      ]
    },
    early: {
      title: "The early Nazi Party, 1919–28",
      words: [["NSDAP (1920)", "National Socialist German Workers' Party, renamed from the DAP with 25 Points."], ["SA ('Brownshirts')", "Stormtroopers: the Nazi Party's private army, formed in 1921."], ["Lebensraum", "'Living space': Nazi aim to conquer eastern European land for Germans."], ["Antisemitism", "Hatred of Jewish people; Nazi 'master race' claims were false, racist lies."], ["Munich Putsch (Nov 1923)", "Failed violent coup; police fired, the army stayed loyal, and Hitler was jailed."], ["Mein Kampf", "'My Struggle', written in prison; Hitler shifted to winning power legally via elections."]],
      qs: [
        { q: "What did the Nazi concept of Lebensraum mean?", o: ["A peaceful agreement with Weimar parties to keep the Treaty of Versailles", "A 'living space' aim to conquer land in eastern Europe for Germans", "A plan to turn the German Workers' Party into a democratic coalition", "A training programme for the SA private army inside Munich"], a: 1, e: "Lebensraum ('living space') was the Nazi goal of conquering land in eastern Europe for Germans to settle." },
        { q: "After the Munich Putsch collapsed in November 1923 because police fired and the army stayed loyal, how did Hitler adapt his strategy when refounding the party in 1925?", o: ["He abandoned his aims of overturning Versailles and building a dictatorship.", "He merged the NSDAP into the German army to launch a larger violent coup.", "He disbanded the SA and stopped making public speeches or publishing ideas.", "He kept the same aims but switched to winning power legally through elections."], a: 3, e: "Hitler changed his method, not his aims: since violence failed against a loyal army and police, he aimed to win legally via elections and destroy democracy from within." }
      ]
    },
    votes: {
      title: "Why did Germans vote Nazi?",
      words: [["Great Depression", "Crisis after the 1929 Wall Street Crash; about 6 million jobless by 1932."], ["Reichstag", "Germany's parliament; Nazi seats jumped from 12 (1928) to 230 (July 1932)."], ["Propaganda", "One-sided persuasion run by Joseph Goebbels using posters, rallies, films, and flights."], ["Fear of Communism", "KPD reached 100 seats (Nov 1932), pushing middle-class and business voters toward Nazis."], ["Source inference", "Explaining what a source suggests, not just describing it, backed by own knowledge."]],
      qs: [
        { q: "How did the Nazi Party's Reichstag seats change from May 1928 to their free-election peak in July 1932?", o: ["From 107 seats (18.3%) to 288 seats (43.9%)", "From 12 seats (2.6%) to 196 seats (33.1%)", "From 12 seats (2.6%) to 230 seats (37.3%)", "From 12 seats (2.6%) to 330 seats (51.0%)"], a: 2, e: "Nazi seats jumped from 12 (2.6%) in May 1928 to a free-election peak of 230 seats (37.3%) in July 1932, still under 50%." },
        { q: "A 1932 Nazi poster shows exhausted, jobless Germans beneath 'Our last hope: Hitler'. Which response makes a valid historical inference?", o: ["The poster proves that over half of unemployed industrial workers voted Nazi in 1932.", "It suggests voters felt desperate in the Depression after Weimar parties failed, with about 6 million jobless by 1932.", "The poster shows tired, jobless men and women standing beneath four printed words.", "It shows the Nazis appealed only to Communist voters rather than middle-class or rural supporters."], a: 1, e: "A valid inference goes beyond description to explain what a source suggests — here, Depression despair after Weimar parties failed, supported by about 6 million jobless." }
      ]
    },
    chancellor: {
      title: "How Hitler became Chancellor",
      words: [["Paul von Hindenburg", "85-year-old President who legally appointed Hitler Chancellor on 30 January 1933."], ["Article 48", "Presidential emergency decree power used from 1930 when no coalition held a majority."], ["Brüning, Papen, Schleicher", "Three chancellors (1930–Jan 1933) who all failed to build a Reichstag majority."], ["Backstairs intrigue", "Secret insider deals, including Papen meeting Hitler in Cologne on 4 January 1933."], ["'Boxed in' cabinet", "Only three Nazis (Hitler, Frick, Göring) sat in a conservative cabinet; conservatives miscalculated."]],
      qs: [
        { q: "Who were the only three Nazis in Hitler's first cabinet when Hindenburg appointed him Chancellor on 30 January 1933?", o: ["Hitler, Goebbels, and Papen", "Hitler, Brüning, and Schleicher", "Hitler, Drexler, and Oskar von Hindenburg", "Hitler, Frick, and Göring"], a: 3, e: "Only three Nazis — Hitler, Wilhelm Frick, and Hermann Göring — sat in the first cabinet, alongside Papen as Vice-Chancellor." },
        { q: "In January 1933, Papen boasted: 'In two months we'll have pushed Hitler so far into a corner that he'll squeak.' Why did Papen and Hindenburg think they could control Hitler?", o: ["Papen was Vice-Chancellor and conservatives outnumbered the three Nazis in cabinet.", "The Nazis had just won over 50% of Reichstag seats and agreed to disband the SA.", "Hitler had agreed to abolish Article 48 decrees and hand power back to Brüning.", "Hindenburg had already banned Nazi rallies after refusing Hitler in August 1932."], a: 0, e: "Conservatives thought Hitler was 'boxed in' because Papen was Vice-Chancellor and only three Nazis sat in the cabinet — a fatal miscalculation." }
      ]
    },
    dictator: {
      title: "From Chancellor to Führer",
      words: [["'Legal revolution'", "Destroying democracy through lawful-looking steps backed by terror, keeping officials obedient."], ["Reichstag Fire (27 Feb 1933)", "Fire followed by Hindenburg's decree suspending civil rights and jailing thousands of Communists."], ["Enabling Act (23 Mar 1933)", "Law passed 444 to 94 letting Hitler's cabinet make laws without the Reichstag."], ["One-party state (14 Jul 1933)", "After shutting unions on 2 May, Nazis banned all other political parties."], ["Night of the Long Knives", "30 June 1934 SS purge murdering SA chief Ernst Röhm, SA leaders, and Schleicher."], ["Führer (2 Aug 1934)", "After Hindenburg died, Hitler merged President and Chancellor, receiving personal army oaths."]],
      qs: [
        { q: "What did the Enabling Act of 23 March 1933 allow Hitler's government to do?", o: ["Combine the posts of President and Chancellor immediately", "Make laws in the cabinet without the Reichstag's approval", "Replace the regular German army with Ernst Röhm's SA", "Hold an election in which the Nazis won over 50% alone"], a: 1, e: "Passed 444 to 94 (with only the SPD voting against), the Enabling Act allowed Hitler's cabinet to make laws without parliament." },
        { q: "In June 1934, why did Hitler order the SS to murder Ernst Röhm and other SA leaders during the Night of the Long Knives, rather than targeting Communists or Jewish people?", o: ["The SA had voted against the Enabling Act alongside the Social Democrats.", "Röhm had tried to arrest President Hindenburg after the Reichstag Fire.", "Removing SA rivals eliminated an internal threat and won the German army's backing.", "The SS needed to prove that Germany was still a multi-party democracy."], a: 2, e: "The army distrusted the SA and Röhm; purging SA leaders (plus rivals like Schleicher) removed a threat and won the army's backing." }
      ]
    },
    control: {
      title: "Terror, propaganda & persecution",
      words: [["SS and Gestapo", "Himmler's elite SS ran camps like Dachau; Gestapo secret police arrested via tip-offs."], ["Goebbels' propaganda", "Controlled press, radio, film, cheap radios, Nuremberg rallies, and the 1936 Berlin Olympics."], ["Pseudoscience", "False, racist lies like Nazi 'race science' dressed up as science."], ["Nuremberg Laws (Sept 1935)", "Stripped Jewish people of German citizenship and banned marriage with non-Jewish Germans."], ["Kristallnacht (9–10 Nov 1938)", "Synagogues burned, at least 91 killed, and about 30,000 Jewish men sent to camps."], ["Holocaust", "WW2 murder of about 6 million Jewish people, plus Roma, Sinti, and disabled people."]],
      qs: [
        { q: "What did the Nuremberg Laws of September 1935 do?", o: ["Organised a one-day boycott of Jewish shops across Germany", "Opened the Dachau concentration camp for political prisoners", "Burned synagogues and sent about 30,000 Jewish men to concentration camps", "Stripped Jewish people of German citizenship and banned marriage with non-Jewish Germans"], a: 3, e: "Passed in September 1935, the Nuremberg Laws stripped Jewish people of German citizenship and banned marriage between Jewish and non-Jewish Germans." },
        { q: "Why did the Nazis' book burnings on 10 May 1933 sit at the overlap between terror and propaganda?", o: ["They frightened writers and readers into silence while censoring opposing ideas so Nazi messages went unchallenged.", "They were organised by Röhm's SA to replace Himmler's SS and shut down the Gestapo.", "They showed that the Nazis relied only on fear and had stopped using radio or film.", "They targeted only foreign athletes visiting for the 1936 Berlin Olympics."], a: 0, e: "Book burning worked as both fear and censorship: intimidating critics silenced rival voices so Goebbels' propaganda faced no challenge." }
      ]
    },
    judgement: {
      title: "Why did Hitler come to power?",
      words: [["Three linked conditions", "Crisis (Depression), weak government (Article 48), and charismatic leadership combined to enable dictatorship."], ["The Five Ws", "Weimar weaknesses, Wall Street, Words, Worry about Communism, and Wheeler-dealing by elites."], ["Counterfactual", "Testing a cause's importance by imagining what would have happened without it."], ["'How far' judgement", "Weigh evidence for and against, link factors, then justify which mattered most."]],
      qs: [
        { q: "In the 'Five Ws' memory device for why Hitler came to power, what does 'Wheeler-dealing' stand for?", o: ["The Wall Street Crash recalling American loans in October 1929", "The backstairs deal by Papen and Hindenburg that appointed Hitler Chancellor", "Hitler's 'Hitler over Germany' election flights in 1932", "Middle-class Germans' worry about a Communist revolution"], a: 1, e: "In the Five Ws, 'Wheeler-dealing' refers to the backstairs political deal by Papen and Hindenburg that appointed Hitler Chancellor." },
        { q: "A student writing an 8-mark 'How far' essay argues that the Great Depression alone explains Hitler's rise. Which counterfactual point best challenges that one-sided argument?", o: ["In May 1928, before the Depression, the Nazis held only 12 Reichstag seats.", "By 1932, unemployment in Germany had climbed to about 6 million people.", "Britain and the USA stayed democratic despite the Depression, and without the Jan 1933 elites' deal as votes fell, Hitler might never have ruled.", "After the October 1929 Wall Street Crash recalled US loans, Nazi seats rose from 12 in 1928 to 230 in July 1932."], a: 2, e: "A strong counter-argument notes that Britain and the USA stayed democratic despite the Depression, and without the Jan 1933 deal as votes fell, Hitler might never have ruled." }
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
