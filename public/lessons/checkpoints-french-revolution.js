/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Provenance", "Checking a claim's evidence and origin before accepting a famous historical story."], ["Bastille (14 July 1789)", "Stormed for gunpowder; held only seven prisoners and mattered mainly as a symbol."], ["Republic (September 1792)", "Began four months before Louis XVI was executed in January 1793."], ["Equality, representation, and rights", "Core enquiry themes tested to judge how much changed, and for whom."]],
      qs: [
        { q: "When Parisians stormed the Bastille on 14 July 1789, how many prisoners were inside and what did the crowd mainly want?", o: ["Hundreds of political prisoners, to free them from tyranny", "Seven prisoners, and the crowd mainly wanted gunpowder", "Seventy prisoners, and the crowd wanted to capture Louis XVI", "No prisoners at all, and the crowd wanted royal bread stores"], a: 1, e: "On 14 July 1789 the Bastille held only seven prisoners; Parisians mainly wanted gunpowder, and its fall mattered as a symbol." },
        { q: "A student writes: 'Marie Antoinette proved her cruelty by saying Let them eat cake, and after Louis XVI died in 1792 France became a republic.' Which two corrections are accurate?", o: ["She actually said it in 1793, and the Republic began in 1789 right after the Bastille fell", "No evidence proves she said it, and Louis XVI was executed in 1789 before the Republic began", "No evidence proves she said it, and the Republic began in September 1792 before his January 1793 death", "Rousseau quoted her directly as queen, and Louis XVI kept the throne until Napoleon crowned himself in 1804"], a: 2, e: "A similar line appeared in Rousseau's Confessions when Marie Antoinette was a child, and the Republic began in September 1792—four months before Louis XVI's execution in January 1793." }
      ]
    },
    ancien: {
      title: "France under the Ancien Régime",
      words: [["Ancien Régime", "France's 'old order' before 1789: absolute monarchy unlimited by parliament or constitution."], ["Divine Right", "Louis XVI's claim that royal power came from God, not an elected body."], ["Lettre de cachet", "Sealed royal order allowing the king to jail anyone without trial."], ["Three Estates", "Clergy (under 1%), nobility (about 2%), and everyone else (about 97%)."], ["Taille, tithe, and gabelle", "Direct royal tax, Church tax, and salt tax paid by the Third Estate."], ["Bourgeoisie", "Wealthy bankers, merchants, and lawyers in the Third Estate without a political voice."]],
      qs: [
        { q: "Under the Ancien Régime, which group made up about 97% of France's population and paid the taille, tithe, and gabelle?", o: ["The Third Estate", "The Second Estate", "The First Estate", "The Estates-General"], a: 0, e: "The Third Estate (about 97%) paid the taille (main direct royal tax), the Church tithe, the gabelle (salt tax), and feudal dues." },
        { q: "In 1788, a wealthy French lawyer earns far more than a poor village nobleman. Under the Ancien Régime, which statement correctly explains their status and tax?", o: ["The lawyer belongs to the Second Estate because of his high income and is exempt from the taille", "Both men pay the taille equally because royal taxes under the Ancien Régime depend on wealth", "Neither man pays the taille because only poor peasant farmers belong to the Third Estate", "The lawyer belongs to the Third Estate bourgeoisie and pays the taille, while the nobleman is exempt"], a: 3, e: "Under privilege, tax followed status rather than wealth: wealthy bourgeoisie belonged to the Third Estate and paid the taille, whereas nobles were exempt." }
      ]
    },
    causes: {
      title: "Causes of the Revolution",
      words: [["BREAD", "Bad harvest, Royal debt, Enlightenment, American example, Divided estates."], ["Enlightenment", "Thinkers using reason to challenge tradition: Montesquieu, Voltaire, and Rousseau."], ["Assembly of Notables (1787)", "Privileged nobles and clergy who refused ministers' plans to tax them."], ["1788 bad harvest", "Hailstorms and bitter winter nearly doubled Paris bread prices by early 1789."], ["Estates-General (trigger)", "Called in August 1788 for May 1789, first meeting since 1614."], ["Cahiers de doléances", "Lists of grievances written across France before the 1789 Estates-General."]],
      qs: [
        { q: "Which Enlightenment thinker wrote The Social Contract (1762) arguing that sovereignty belongs to the people?", o: ["Montesquieu", "Rousseau", "Voltaire", "Lafayette"], a: 1, e: "Jean-Jacques Rousseau argued in The Social Contract (1762) that sovereignty belongs to the people; Montesquieu urged separating powers and Voltaire attacked intolerance." },
        { q: "When sorting 1789's causes into long-term, short-term, and trigger, how should a historian explain France's role in the American War (1778–83)?", o: ["It was the single trigger that automatically started street fighting in Paris in August 1788", "It belongs only under bad harvests because French involvement stopped farms from growing grain", "It sits in two piles: veterans like Lafayette spread new ideas while war costs deepened debt", "It persuaded the Assembly of Notables in 1787 to accept new royal taxes on the nobility"], a: 2, e: "Helping America (1778–83) sat in two piles—spreading ideas via veterans like Lafayette and deepening royal debt—linking into the tax crisis that forced the Estates-General." }
      ]
    },
    uprising: {
      title: "1789: the year everything changed",
      words: [["National Assembly (17 June 1789)", "Name declared by the Third Estate claiming to represent the nation."], ["Tennis Court Oath (20 June 1789)", "Deputies' pledge not to separate until France had a constitution."], ["Great Fear & 4 August", "Peasant attacks on châteaux pushed the Assembly to abolish feudal privileges."], ["Declaration of the Rights of Man", "26 August 1789 text promising equal rights, liberty, property, and presumed innocence."], ["Women's March on Versailles", "5–6 October 1789 march forcing Louis XVI and his family to Paris."], ["Constitutional monarchy", "System where the king's power is limited by law and a constitution."]],
      qs: [
        { q: "What did National Assembly deputies swear in the Tennis Court Oath on 20 June 1789?", o: ["To abolish the monarchy immediately and begin a republic", "To keep voting by estate so nobles and clergy won 2–1", "To march on Versailles and bring Louis XVI to Paris", "Not to separate until France had a constitution"], a: 3, e: "Locked out of their hall on 20 June 1789, National Assembly deputies swore the Tennis Court Oath not to separate until France had a constitution." },
        { q: "Article 1 of the 26 August 1789 Declaration states: 'Social distinctions may be founded only upon the general good.' Which inference best matches the source skill taught in this scene?", o: ["This suggests the Assembly wanted to keep the Three Estates system unchanged", "This suggests the Assembly rejected birth privilege and tied rank to usefulness", "This suggests the Assembly planned to pay every French citizen the exact same wage", "This suggests the Assembly wanted Louis XVI to keep absolute power by Divine Right"], a: 1, e: "Using the 'This suggests…' inference method, the line shows deputies rejected inherited privilege and wanted rank based on usefulness ('the general good'), not birth." }
      ]
    },
    terror: {
      title: "Republic and the Reign of Terror",
      words: [["Flight to Varennes (June 1791)", "Royal family's failed escape in disguise, destroying trust in Louis XVI."], ["Sans-culottes", "Radical long-trousered Paris workers who stormed the Tuileries Palace (10 August 1792)."], ["National Convention", "Assembly that abolished monarchy (21 September 1792) and began the Republic."], ["Committee of Public Safety", "Emergency body led by Robespierre that directed the Reign of Terror (1793–94)."], ["Law of Suspects (September 1793)", "Emergency law letting authorities arrest critics, destroying 1789's presumption of innocence."], ["Reign of Terror (1793–94)", "About 17,000 official executions, over half peasants and workers; ended July 1794."]],
      qs: [
        { q: "Which ordered set of dates correctly gives the abolition of the monarchy, the execution of Louis XVI, and the execution of Robespierre?", o: ["21 September 1792, 21 January 1793, and 28 July 1794", "21 January 1793, 21 September 1792, and 28 July 1794", "10 August 1792, 21 September 1792, and 27 July 1793", "21 June 1791, 21 January 1793, and 28 July 1794"], a: 0, e: "The National Convention abolished the monarchy on 21 September 1792 (Republic 22 September), guillotined Louis XVI on 21 January 1793, and executed Robespierre on 28 July 1794." },
        { q: "A classmate claims: 'Exactly 17,000 nobles were executed during the Reign of Terror, which upheld 1789's presumption of innocence.' Which correction is historically accurate?", o: ["Exactly 17,000 nobles died, and the Terror started in June 1791 right after the Flight to Varennes", "The Law of Suspects targeted only nobles and clergy, while peasants and workers stayed protected", "The Terror protected presumed innocence because Robespierre insisted on fair trials for suspects", "About 17,000 were officially executed (mostly peasants and workers), and presumed innocence ended"], a: 3, e: "Historians estimate about 17,000 official executions plus thousands more uncounted, over half of official victims were peasants and workers, and the Law of Suspects destroyed 1789's presumption of innocence." }
      ]
    },
    napoleon: {
      title: "Napoleon and the end of the Revolution",
      words: [["The Directory (1795–99)", "Unstable five-Director government with a property-limited vote before Napoleon's takeover."], ["Coup d'état (9 November 1799)", "Sudden, army-backed takeover by which Napoleon Bonaparte seized power."], ["Emperor (2 December 1804)", "Title Napoleon crowned himself with in Notre-Dame after Consul for life (1802)."], ["Plebiscite", "Yes-or-no national vote; Napoleon's claimed over 99% yes using risky public registers."], ["Napoleonic Code (1804)", "Laws keeping male legal equality and toleration, but making wives obey husbands."], ["Waterloo (1815)", "Napoleon's final defeat, followed by the return of Bourbon king Louis XVIII."]],
      qs: [
        { q: "How did Napoleon Bonaparte first seize power on 9 November 1799, and what major law code did he introduce in 1804?", o: ["Through a free national election; the Declaration of the Rights of Man", "Through a coup d'état (army-backed takeover); the Napoleonic Code", "By inheriting the throne from Louis XVIII; the Law of Suspects", "By appointment of the Estates-General; the 1791 Constitution"], a: 1, e: "Napoleon seized power in an army-backed coup d'état on 9 November 1799 and introduced the Napoleonic Code in 1804, the same year he crowned himself Emperor." },
        { q: "An essay asks: 'How far did Napoleon betray the ideals of the French Revolution?' Which judgement best applies this scene's 'split the ideals' method?", o: ["He betrayed every revolutionary ideal by bringing back feudal dues and stripping peasants of their land", "He upheld every revolutionary ideal because over 99% of French voters freely backed him in secret ballots", "He kept legal equality for men and no feudal dues, yet betrayed liberty via censorship and restoring slavery", "He protected political liberty and Paris newspapers, yet restored the Three Estates and the royal taille"], a: 2, e: "Splitting the ideals shows Napoleon preserved legal equality for men and the end of feudal dues, yet betrayed political liberty through censorship, weak assemblies, and restoring slavery (1802), while Article 213 subordinated wives." }
      ]
    },
    legacy: {
      title: "How much did the Revolution change?",
      words: [["Liberty, Equality, Fraternity", "Revolutionary motto judged by asking 'change for whom?' and 'did it last?'."], ["Change and continuity (by 1815)", "Peasants, Protestants, and Jews kept gains; poorer men lost real voting choice."], ["Olympe de Gouges", "Wrote the Declaration of the Rights of Woman (1791); guillotined in 1793."], ["Women's rights limits", "Women's clubs banned in 1793; French women waited until 1944 to vote."], ["Saint-Domingue & Haiti", "1791 revolt (Toussaint Louverture) forced 1794 abolition; Haiti won independence 1 January 1804."], ["Global legacy", "Influenced the metric system, 1948 UDHR, and Singapore's Article 12 ('all persons')."]],
      qs: [
        { q: "What happened to slavery in France's colonies between 1791 and 1848?", o: ["The 1789 Declaration abolished slavery permanently across all French colonies with no later reversal", "Napoleon abolished slavery in 1802 after French forces defeated Haiti's bid for independence", "Saint-Domingue gained independence in 1791 and France never attempted to restore colonial slavery", "Abolished in 1794 after Saint-Domingue's 1791 revolt, restored in 1802, Haiti independent 1804, ended 1848"], a: 3, e: "Enslaved people's 1791 Saint-Domingue revolt (including Toussaint Louverture) forced 1794 abolition; Napoleon restored slavery in 1802, Haiti won independence on 1 January 1804, and final French abolition came in 1848." },
        { q: "A historian wants to find out what political rights French women actually gained during the Revolution. How useful is Olympe de Gouges's Declaration of the Rights of Woman (1791)?", o: ["Useful for women's demands in 1791, not results—clubs were banned in 1793 and votes waited until 1944", "Reliable proof that women won equal political rights in 1791 and kept them under the Napoleonic Code", "Useless for any historical enquiry because a woman writer published it in 1791 rather than in 1815", "Useful mainly as evidence that French women accepted being excluded from political clubs and voting"], a: 0, e: "Using provenance (NOP), Olympe de Gouges's 1791 Declaration is strong evidence of women's demands, not results—women's clubs were banned in 1793 and French women could not vote until 1944." }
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
