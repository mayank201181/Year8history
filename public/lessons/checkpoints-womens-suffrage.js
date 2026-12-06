/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Suffragists", "Peaceful campaigners for votes for women, distinct from militant suffragettes."], ["Suffragettes", "Militant campaigners for votes for women, started by Emmeline Pankhurst in 1903."], ["1918 reform", "Gave British women over 30 with property the vote, not all women."], ["1928 equal vote", "Gave all British women over 21 the vote on equal terms with men."], ["New Zealand (1893)", "First self-governing country to give women the national vote, in 1893."], ["Female opposition", "Many women opposed votes too, including Queen Victoria and the 1908 Anti-Suffrage League."]],
      qs: [
        { q: "In what year did British women finally gain equal voting rights at age 21?", o: ["1893", "1903", "1918", "1928"], a: 3, e: "The 1918 reform only gave the vote to women over 30 with property; equal votes at 21 came in 1928." },
        { q: "A student writes: 'Emmeline Pankhurst led peaceful suffragettes from 1866, and only men opposed them.' Which correction is completely accurate?", o: ["Suffragettes were militant, Pankhurst started in 1903, and many women opposed votes for women too.", "Suffragists were militant, Pankhurst started in 1903, and only men opposed votes for women.", "Suffragettes were peaceful, Pankhurst started in 1866, and Queen Victoria supported votes for women.", "Suffragettes were militant, Pankhurst started in 1893, and opposition only began in 1918."], a: 0, e: "Suffragists were peaceful while suffragettes were militant, Pankhurst began in 1903, and women like Queen Victoria opposed suffrage too." }
      ]
    },
    victorian: {
      title: "Victorian Britain & separate spheres",
      words: [["Suffrage", "The right to vote in political elections."], ["Franchise", "The right to vote; the rules saying who may vote."], ["Electorate", "All the people who are allowed to vote in an election."], ["Separate spheres", "Victorian belief that men belonged in public life and women in the home."], ["Married Women's Property Acts", "1870 let wives keep earnings; 1882 let them own property in their own right."], ["Reform Acts (1832, 1867, 1884)", "Widened parliamentary voting for men only, reaching roughly 29% of adults."]],
      qs: [
        { q: "What did the Victorian idea of 'separate spheres' mean?", o: ["Men and women voted in separate polling stations for different MPs.", "Men belonged in the public sphere of work and politics, while women belonged in the private sphere of home and family.", "Wives controlled family earnings, while husbands controlled inherited property.", "Women could vote in parliamentary elections, while men voted on local school boards."], a: 1, e: "Separate spheres divided Victorian society into men's public sphere (work and politics) and women's private sphere (home and family)." },
        { q: "In 1875, a married mill worker earns wages and wants to own a cottage in her own right. Based on the Married Women's Property Acts, what is her legal position?", o: ["She cannot legally keep either her wages or the cottage.", "She can legally keep her wages and own the cottage in her own right.", "She can keep her own wages under the 1870 Act, but wives could not own property in their own right until 1882.", "She can own the cottage under the 1870 Act, but her husband still owns her wages until 1882."], a: 2, e: "The 1870 Married Women's Property Act let wives keep their own earnings, while the 1882 Act allowed them to own property in their own right." }
      ]
    },
    suffragists: {
      title: "The suffragists (NUWSS)",
      words: [["NUWSS", "National Union of Women's Suffrage Societies (1897), peaceful suffragist group led by Millicent Fawcett."], ["John Stuart Mill", "MP who presented the 1866 petition (1,500 women) and proposed 'person' in 1867."], ["Lobbying", "Persuading MPs of every political party to support a change in the law."], ["Mud March (1907)", "Peaceful NUWSS march of over 3,000 women through London in pouring rain."], ["Election Fighting Fund", "NUWSS fund from 1912 that backed pro-suffrage Labour candidates."], ["Constitutional methods", "Peaceful, legal campaigning like petitions, pamphlets, meetings, and marches to win MPs over."]],
      qs: [
        { q: "Who led the NUWSS, formed in 1897 as the main peaceful suffragist organisation?", o: ["Emmeline Pankhurst", "John Stuart Mill", "Millicent Fawcett", "Queen Victoria"], a: 2, e: "Millicent Fawcett led the NUWSS (formed in 1897), using peaceful, constitutional methods in red, white, and green." },
        { q: "A local NUWSS branch in 1912 wants to persuade hesitant male MPs using Millicent Fawcett's strategy. Which action best fits their approach?", o: ["Breaking the law to force newspapers to report on women's suffrage.", "Refusing to lobby MPs from any political party because all MPs are men.", "Abandoning public marches and petitions because the NUWSS had very few members.", "Holding a peaceful march, lobbying MPs, and backing a pro-suffrage Labour candidate via the Election Fighting Fund."], a: 3, e: "The NUWSS stayed peaceful to prove women responsible and win over MPs, combining marches and lobbying with the 1912 Election Fighting Fund." }
      ]
    },
    suffragettes: {
      title: "The suffragettes (WSPU)",
      words: [["WSPU", "Women's Social and Political Union (1903), militant women-only group led by Emmeline Pankhurst."], ["Militancy", "Aggressive or law-breaking protest, escalating from heckling to window-smashing and arson."], ["Hunger strike", "Refusing food in prison as a protest, begun by Marion Wallace Dunlop in 1909."], ["Force-feeding", "Painfully feeding hunger-striking prisoners through a tube against their will, sparking public outrage."], ["Cat and Mouse Act (1913)", "Law releasing weak hunger strikers to recover, then re-arresting them afterwards."], ["Emily Wilding Davison", "Suffragette fatally struck by the King's horse at the 1913 Derby; intentions debated."]],
      qs: [
        { q: "What was the purpose of Parliament's April 1913 'Cat and Mouse Act'?", o: ["To ban suffragettes from wearing purple, white, and green in public.", "To release weak hunger-striking prisoners to recover, then re-arrest them.", "To let arrested suffragettes pay a fine instead of going to prison.", "To force the WSPU to merge with the peaceful NUWSS."], a: 1, e: "The 1913 Cat and Mouse Act released weak hunger strikers to recover, then re-arrested them once they were well again." },
        { q: "A student writes in an exam: 'At the 1913 Epsom Derby, Emily Wilding Davison definitely committed suicide for the vote.' How should this claim be improved?", o: ["Change the date to 1909, when Marion Wallace Dunlop went to the Derby.", "Explain that she survived the collision and later led the 1912 window-smashing.", "Note that historians debate her intentions, as her return ticket and newsreel film suggest she may have tried attaching colours to the horse.", "State that she was a peaceful NUWSS member protesting against WSPU arson."], a: 2, e: "Historians debate Emily Wilding Davison's intentions at the 1913 Derby because evidence like a return ticket and newsreel film suggests she may have tried attaching suffragette colours." }
      ]
    },
    opposition: {
      title: "Opposition to votes for women",
      words: [["Anti-suffragist", "A woman or man who opposed giving women the vote."], ["Women's National Anti-Suffrage League", "Organised 1908 opposition group including novelist Mary Ward; merged with men in 1910."], ["H. H. Asquith", "Liberal Prime Minister (1908–16) who opposed and blocked women's suffrage reforms."], ["Conciliation Bills (1910–12)", "Three failed cross-party bills to enfranchise about a million property-owning women."], ["Source utility", "Even biased sources like anti-suffrage postcards are useful for showing opponents' fears."]],
      qs: [
        { q: "What happened to the three Conciliation Bills of 1910–12?", o: ["All three failed, with the March 1912 bill defeated by 14 votes.", "The 1912 bill passed, giving the vote to a million property-owning women.", "Prime Minister H. H. Asquith introduced them to boost Conservative support.", "Mary Ward backed them to unite the men's and women's anti-suffrage leagues."], a: 0, e: "All three cross-party Conciliation Bills (1910–12) for about a million property-owning women failed; March 1912 lost by 14 votes." },
        { q: "A historian examines a biased 1910 postcard showing a crying baby and an unhappy husband in an apron while his wife attends a suffrage meeting. How should the historian evaluate its usefulness?", o: ["Reject it as completely useless because it is clearly biased and exaggerated.", "Use it as reliable proof that most suffrage campaigners neglected their families.", "Treat it as reliable evidence of how Prime Minister Asquith voted on the Conciliation Bills.", "Recognise that while unreliable about campaigners, it is very useful for showing opponents' fears about threats to separate spheres."], a: 3, e: "Ask 'useful for what?': a biased anti-suffrage postcard is unreliable about campaigners, yet very useful for revealing opponents' fears about separate spheres." }
      ]
    },
    warvote: {
      title: "War work & the vote, 1914–1928",
      words: [["War work (1914–18)", "Vital jobs done by women, including nearly a million in munitions, shattering old assumptions."], ["Speaker's Conference (1917)", "Cross-party conference in January 1917 that recommended giving the vote to some women."], ["Representation of the People Act (1918)", "Gave votes to all men over 21 and women over 30 with property."], ["Constance Markievicz", "First woman elected MP (December 1918, Sinn Féin), though she refused her seat."], ["Nancy Astor", "First woman MP to actually take her seat in the House of Commons (1919)."], ["Equal Franchise Act (1928)", "Gave women the vote at age 21 on equal terms with men."]],
      qs: [
        { q: "Who was the first woman elected as a British MP, and who was the first woman to take her seat?", o: ["Nancy Astor was elected first in 1918, and Constance Markievicz took her seat in 1919.", "Constance Markievicz was elected first in December 1918 but refused her seat; Nancy Astor took hers in 1919.", "Millicent Fawcett was elected first in 1918, and Emmeline Pankhurst took her seat in 1919.", "Emmeline Pankhurst was elected first in 1918, and Nancy Astor took her seat in 1928."], a: 1, e: "Constance Markievicz (Sinn Féin) was the first woman elected MP in December 1918 but refused her seat; Nancy Astor was first to sit in 1919." },
        { q: "In December 1918, which of these people could legally vote under the February 1918 Representation of the People Act?", o: ["A 24-year-old woman munitions worker who rents a room in a boarding house.", "A 28-year-old woman who owns a large house and pays taxes.", "A 22-year-old man who rents a cheap room and never served in the war.", "A 19-year-old man who never served in the armed forces."], a: 2, e: "The February 1918 Act gave the vote to all men over 21 (19 if they served), while women had to be over 30 with a property qualification." }
      ]
    },
    whywon: {
      title: "Why women won & global view",
      words: [["War as opportunity", "War forced voting reform for soldiers, not a simple reward for young munitions workers."], ["Historical interpretations", "Historians disagree: Martin Pugh stresses suffragists and politics; June Purvis stresses suffragettes' courage."], ["Representation", "Having a voice in government, usually through elected representatives such as MPs."], ["Change and continuity", "Votes transformed representation, yet few women MPs followed and Equal Pay came in 1970."], ["Global suffrage dates", "New Zealand led self-governing countries in 1893; the USA followed in 1920."], ["Singapore (1948 & 1961)", "Women voted from Singapore's first 1948 election; the 1961 Women's Charter strengthened marriage rights."]],
      qs: [
        { q: "In Singapore, when did women first vote alongside men, and what did the 1961 Women's Charter do?", o: ["Women first voted in the 1948 Legislative Council election, and the 1961 Women's Charter strengthened marriage rights including monogamy for non-Muslim marriages.", "Women first voted in 1961 under the Women's Charter, which gave women over 30 the vote.", "Women first voted in 1928 alongside Britain, and the 1961 Women's Charter introduced equal pay.", "Women first voted in 1893 after New Zealand, and the 1961 Women's Charter let women stand as MPs."], a: 0, e: "Women in Singapore voted alongside men from the first Legislative Council election in 1948, and the 1961 Women's Charter strengthened marriage and family rights." },
        { q: "An essay argues: 'British women won the vote in 1918 simply as a reward for their war work.' Which piece of evidence best challenges this claim?", o: ["New Zealand gave women the national vote in 1893, and the USA followed in 1920.", "Most young munitions workers were under 30 and therefore could not vote in 1918.", "Prime Minister Asquith changed his mind about women's suffrage in 1917.", "Britain passed the Equal Pay Act in 1970, long after 1918."], a: 1, e: "Because most young munitions workers were under 30 and excluded in 1918, war was more an opportunity to rewrite voting rules than a simple reward." }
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
