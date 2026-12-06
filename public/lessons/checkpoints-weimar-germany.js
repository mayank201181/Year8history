/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Weimar Republic", "Germany's new democracy (1918–33) that faced defeat, Versailles, weak government, and economic crises."], ["Stab-in-the-back myth", "False belief Germany was undefeated, fed because no enemy stood on German soil."], ["Munich Putsch (1923)", "Hitler's failed 1923 bid for power; he took power legally in January 1933."], ["Reparations", "War-damage payments fixed at £6.6 billion in 1921, not in 1919."]],
      qs: [
        { q: "When was Germany's £6.6 billion reparations figure actually set?", o: ["1918", "1919", "1921", "1923"], a: 2, e: "The £6.6 billion reparations figure was fixed in 1921, not at Versailles in 1919." },
        { q: "A student writes: 'German soil was invaded in 1918, so everyone knew Germany lost, and the 1923 Munich Putsch put Hitler in power.' Which correction is accurate?", o: ["No enemy stood on German soil in 1918, and the 1923 Munich Putsch failed — Hitler took power legally in January 1933.", "Enemy armies reached Berlin in 1918, and Hitler used the 1923 Munich Putsch to end the Weimar Republic.", "No enemy stood on German soil in 1918, so Hitler legally became Chancellor straight after the 1923 Munich Putsch.", "Germany was invaded in 1918, which created the stab-in-the-back myth, although the 1923 Putsch failed."], a: 0, e: "No enemy stood on German soil in 1918 (feeding the false stab-in-the-back myth), and the 1923 Munich Putsch failed; Hitler took power legally in January 1933." }
      ]
    },
    defeat: {
      title: "Born in defeat, 1918–20",
      words: [["Armistice", "Agreement to stop fighting, signed by civilian politicians on 11 November 1918."], ["November Criminals", "Nationalists' insulting label for the civilian politicians who signed the 1918 armistice."], ["Spartacist Uprising", "January 1919 Communist rising under Luxemburg and Liebknecht, crushed by army and Freikorps."], ["Freikorps", "Armed right-wing ex-soldiers who crushed the Spartacists and staged the Kapp Putsch."], ["Kapp Putsch", "March 1920 violent right-wing takeover of Berlin, defeated by a workers' general strike."], ["Legitimacy", "People's belief in a government's right to rule, which early Weimar largely lacked."]],
      qs: [
        { q: "How were the Spartacist Uprising (January 1919) and the Kapp Putsch (March 1920) each defeated?", o: ["A workers' general strike defeated the Spartacist Uprising; the army crushed the Kapp Putsch.", "The army and Freikorps crushed the Spartacist Uprising; a workers' general strike defeated the Kapp Putsch.", "Allied troops crushed the Spartacist Uprising; Kaiser Wilhelm II's supporters defeated the Kapp Putsch.", "The Freikorps crushed both the Spartacist Uprising and the Kapp Putsch on Ebert's orders."], a: 1, e: "The army and right-wing Freikorps crushed the Communist Spartacists in January 1919, whereas the army refused to fight Kapp's Freikorps in March 1920 and a workers' general strike defeated them." },
        { q: "In November 1919, Field Marshal Hindenburg testified that the German army had been 'stabbed in the back'. Which fact from autumn 1918 best exposes why his claim was misleading?", o: ["Kaiser Wilhelm II refused to abdicate until the Weimar National Assembly met in 1919.", "Communists led by Rosa Luxemburg signed the armistice on 11 November 1918 without Ebert's consent.", "Enemy troops had already occupied Berlin in September 1918 before the Kiel mutiny began.", "Hindenburg and Ludendorff had themselves demanded an armistice on 29 September 1918 because Germany was exhausted."], a: 3, e: "On 29 September 1918, Hindenburg and Ludendorff themselves demanded an armistice after blockade shortages, a failed offensive, and fresh US troops exhausted Germany, yet they later blamed civilian 'November Criminals'." }
      ]
    },
    versailles: {
      title: "The Treaty of Versailles, 1919",
      words: [["Diktat", "A dictated peace; Germany was barred from negotiating the Treaty of Versailles."], ["LAMB", "Mnemonic for Versailles terms: Land, Army, Money (reparations), and Blame (Article 231)."], ["Polish Corridor", "Land lost to Poland, cutting East Prussia off from the rest of Germany."], ["Demilitarised", "No troops or weapons allowed, as imposed on Germany's Rhineland under Versailles."], ["Reparations", "War-damage payments fixed in 1921 at 132 billion gold marks (£6.6 billion)."], ["Article 231", "War Guilt Clause blaming Germany for the war, used to justify reparations."]],
      qs: [
        { q: "Under the Treaty of Versailles (28 June 1919), which set of LAMB terms is completely accurate?", o: ["13% of European land lost, army capped at 100,000 men, Rhineland demilitarised, and Article 231 War Guilt.", "The Ruhr given to France, army capped at 250,000 men, Rhineland demilitarised, and Article 231 War Guilt.", "13% of European land lost, union with Austria allowed, no tanks or submarines, and Article 231 War Guilt.", "Alsace-Lorraine to France, Saar to the League for 15 years, and reparations set at £6.6 billion in June 1919."], a: 0, e: "Versailles took 13% of Germany's European land (banning union with Austria while leaving Germany the Ruhr), capped the army at 100,000 with a demilitarised Rhineland, imposed Article 231, and left reparations to be set in 1921." },
        { q: "A student is weighing both sides of 'Was the Treaty of Versailles unfairly harsh on Germany?' Which evidence best supports the argument that it was NOT uniquely harsh?", o: ["The Big Three barred Germany from negotiating, making the treaty a Diktat.", "Germany kept its industrial Ruhr region and had forced harsher Brest-Litovsk terms on Russia in March 1918.", "Article 231 forced Germany to accept War Guilt and was used to justify reparations.", "The nationalist newspaper Deutsche Zeitung called for vengeance on 28 June 1919 over the Hall of Mirrors signing."], a: 1, e: "To balance the argument, historians note that Germany kept the Ruhr and had imposed far harsher terms on defeated Russia in the Treaty of Brest-Litovsk (March 1918)." }
      ]
    },
    constitution: {
      title: "The Weimar Constitution",
      words: [["Weimar Constitution", "August 1919 democratic rules giving men and women aged 20 and over votes and rights."], ["Reichstag", "German parliament elected every four years; the Chancellor needed its support."], ["Proportional representation (PR)", "Voting system matching seats to votes, producing many small parties and no majority."], ["Coalition", "Government of several parties teaming up; Weimar had about 20 between 1919 and 1933."], ["Article 48", "Emergency clause allowing the President to rule by decree, bypassing the Reichstag."], ["1949 Basic Law", "West Germany's post-war constitution giving the President no Article 48-style decree power."]],
      qs: [
        { q: "What did Article 48 of the Weimar Constitution allow the Reich President to do?", o: ["Ban any political party winning under 5% of the vote from entering the Reichstag.", "Appoint Kaiser-era judges and army officers to sit permanently in the Reichsrat.", "Extend the Reichstag's term from four years to seven years without holding an election.", "Rule by emergency decree to restore public safety and order, bypassing the Reichstag."], a: 3, e: "Article 48 let the President take emergency measures and rule by decree without parliament whenever public safety and order were seriously disturbed or endangered." },
        { q: "In an election under Weimar proportional representation (PR), Party A wins 30%, Party B 25%, Party C 15%, and smaller parties split the remaining 30%. What is the direct political result?", o: ["Party A governs alone because it won the largest single share of the vote.", "Smaller parties are barred from parliament, giving Party A an automatic majority.", "No party holds over half the seats, forcing a coalition government that collapses if partners fall out.", "The Reichsrat replaces the Reichstag until one party wins more than half the vote."], a: 2, e: "Under Weimar PR, seats matched vote shares with no 5% threshold, so no party won over half — producing unstable coalitions (about 20 governments from 1919 to 1933)." }
      ]
    },
    crisis: {
      title: "1923: the year of crisis",
      words: [["Ruhr occupation", "11 January 1923 French and Belgian occupation of Germany's coal and steel heartland."], ["Passive resistance", "Non-violent strikes ordered by Weimar so Ruhr workers refused to work for occupiers."], ["Hyperinflation", "Runaway price rises making money worthless; bread reached about 200 billion marks."], ["Ruhr, Resist, Print, Prices", "Mnemonic for 1923 hyperinflation: Ruhr occupation, passive resistance, printing money, soaring prices."], ["Munich Putsch", "Failed 8–9 November 1923 attempt by Hitler and Ludendorff to seize power."], ["Mein Kampf", "Book Hitler wrote in Landsberg prison, where he switched to winning through elections."]],
      qs: [
        { q: "Which exact chain of events triggered hyperinflation in Germany in 1923?", o: ["The Munich Putsch shut German banks → foreign investors fled → bread prices reached 200 billion marks.", "French and Belgian troops printed German marks in the Ruhr → wages doubled daily → prices spiralled.", "France and Belgium occupied the Ruhr → Weimar ordered passive resistance → the government printed money to pay strikers → prices exploded.", "Weimar cancelled reparations in January 1923 → Britain resumed its naval blockade → food shortages alone sent bread to 200 billion marks."], a: 2, e: "Remember Ruhr, Resist, Print, Prices: after French and Belgian troops occupied the Ruhr on 11 January 1923, Weimar ordered passive resistance and printed money to pay strikers as output and taxes fell." },
        { q: "In November 1923, a factory owner owes a bank 100,000 marks borrowed before the crisis, while a retired teacher has 100,000 marks in savings. How does hyperinflation affect them?", o: ["Both are equally ruined because 100,000 marks can no longer buy a single loaf of bread.", "The borrower gains by clearing the debt with worthless paper, while the retired saver is ruined.", "The retired saver gains because bank deposits automatically multiply with bread prices, while the borrower's debt grows.", "The borrower goes bankrupt from fixed payments, while the retired saver buys up factories cheaply."], a: 1, e: "Hyperinflation transferred wealth from savers to borrowers: like Herr Fischer, borrowers cleared debts cheaply with worthless marks, whereas savers and pensioners like Frau Weber lost everything." }
      ]
    },
    golden: {
      title: "The 'Golden Twenties', 1924–29",
      words: [["Gustav Stresemann", "Statesman who rebuilt Weimar confidence as Chancellor (1923) and Foreign Minister (1923–29)."], ["Rentenmark (1923)", "New currency launched in November 1923, stopping hyperinflation after ending Ruhr strikes."], ["Dawes Plan (1924)", "Made reparations affordable with an 800 million mark loan; French left the Ruhr (1925)."], ["Locarno Treaties (1925)", "Accepted Germany's western borders, paving the way to join the League of Nations (1926)."], ["Young Plan (1929)", "Reduced Germany's reparations bill and spread payments over 59 years."], ["Dancing on a volcano", "Stresemann's warning that Weimar's recovery was fragile, relying on recallable US loans."]],
      qs: [
        { q: "Which of Stresemann's recovery measures (1923–29) is accurately matched with what it achieved?", o: ["Rentenmark (1923) — accepted Germany's western borders with France and Belgium.", "Locarno Treaties (1925) — provided an 800 million mark loan to rebuild German industry.", "Young Plan (1929) — gave Germany a permanent seat on the League of Nations Council.", "Dawes Plan (1924) — made reparations affordable, brought an 800 million mark loan, and led French troops to leave the Ruhr by 1925."], a: 3, e: "Under Real Dollars Lift Lost Youth, the 1924 Dawes Plan made reparations affordable, brought an 800 million mark loan (much from US banks), and saw French troops leave the Ruhr by 1925." },
        { q: "Using Stresemann's 'circle of borrowed money' and 'dancing on a volcano' warning, what would happen to Weimar's recovery if US banks suddenly recalled their loans?", o: ["Germany's fragile recovery and reparations payments would collapse because prosperity relied on recallable US loans.", "Germany's economy would stay strong because farmers and 1923 savers had already recovered their wealth.", "Britain and France would stop paying US war debts and send an 800 million mark loan to Germany instead.", "The Rentenmark would immediately return bread prices to 200 billion marks overnight."], a: 0, e: "US banks lent to Germany, which paid reparations to Britain and France to repay US war debts — so withdrawing those short-term loans would make Weimar's fragile recovery collapse." }
      ]
    },
    depression: {
      title: "The Great Depression, 1929–33",
      words: [["Wall Street Crash", "October 1929 crash that made US banks recall short-term loans to Germany."], ["Great Depression", "Worldwide economic slump after October 1929; German unemployment reached about 6 million (1932)."], ["Heinrich Brüning", "'The Hunger Chancellor' (March 1930) who cut wages, benefits, and spending using decrees."], ["Article 48 rule", "Bypassing parliament: in 1932, 66 decrees crushed 5 Reichstag laws (13 sitting days)."], ["Extremist surge", "Nazis rose to 230 seats (July 1932) and Communists to 100 (November 1932)."], ["30 January 1933", "Date Hitler became Chancellor, with democracy hollowed out above and rejected below."]],
      qs: [
        { q: "What happened to lawmaking in Germany between 1930 and 1932 under Article 48 rule?", o: ["Reichstag laws fell from 98 in 1930 to 5 in 1932, while Article 48 decrees jumped from 5 to 66.", "Parliamentary democracy worked normally until 30 January 1933, when Hitler issued the first Article 48 decree.", "Brüning dissolved the Reichstag permanently in March 1930 so no laws were passed after 1930.", "Article 48 decrees dropped from 66 in 1930 to 5 in 1932 once the 1931 banking crisis ended."], a: 0, e: "Democracy broke down before Hitler: under Brüning and Hindenburg, Reichstag laws fell from 98 (1930) to 5 (1932) while emergency decrees surged from 5 to 66 and parliament sat just 13 days." },
        { q: "Unemployment reached about 6 million in early 1932 and Nazi seats rose from 12 (1928) to 230 (July 1932). A student claims: 'Only the Nazis gained from the Depression, and their voters were simply the unemployed.' Which reply best corrects this?", o: ["Only the Nazis grew, because Communist support fell sharply after 1928 as unemployment spread.", "The Nazis actually won fewer seats in July 1932 than in 1928 and only gained power after 30 January 1933.", "Neither extremist party gained much support, because farmers and shopkeepers stayed loyal to Brüning.", "Communists also grew to 100 seats (November 1932), backed by many unemployed; fear of revolution pushed farmers, shopkeepers, and the middle class toward Hitler."], a: 3, e: "The Communists rose from 54 seats (1928) to 100 (November 1932) with heavy support from unemployed workers, and fear of a Communist revolution drove farmers, shopkeepers, and the middle class toward Hitler." }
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
