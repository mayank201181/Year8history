/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Representation", "Who decides and gets a say in government."], ["Equality and rights", "Who counts as 'the people' and which freedoms are protected."], ["Change and continuity", "Tracking what changed over time alongside what stayed the same."], ["Turning points", "Major moments that decisively shift how democracy develops."], ["Rate of change", "How fast change happens: slow, fast, or in sudden leaps."]],
      qs: [
        { q: "Which two core threads does Ms Patel say we should follow to trace how democracy developed?", o: ["Military power (who fights) and trade wealth (who owns property)", "Representation (who decides) and equality and rights (who counts as 'the people')", "Open voting (how ballots work) and parchment charters (what kings promise)", "Ancient empires (who conquered) and modern constitutions (who writes laws)"], a: 1, e: "Ms Patel sets out the two core threads of the enquiry: representation (who decides) and equality and rights (who counts as 'the people')." },
        { q: "A class charter declares 'all students share power', yet only prefects may vote by raising hands. Using Scroll and Arjun's checks, what is the best historical judgement?", o: ["The charter proves the class is fully democratic because the promise is written down.", "Open voting guarantees fairness because everyone can see how prefects voted.", "A written promise is not proof; excluding non-prefects and using open voting weakens democracy.", "Because prefects voted, the rate of change towards democracy must have been sudden."], a: 2, e: "Scroll warns that a written promise is not proof—always ask who was left out—and Arjun notes excluding groups and open voting invite bullying rather than democracy." }
      ]
    },
    early: {
      title: "Athens to the first Parliaments",
      words: [["Democracy", "From Greek demos (people) and kratos (power): government by the people."], ["Direct democracy", "Citizens vote on decisions themselves, like adult male Athenians from c. 508 BC."], ["Republic", "A state with no monarch, like Rome from 509 BC; not automatically democratic."], ["Magna Carta (1215)", "Charter putting the king under law; protected barons and free men, not villeins."], ["Burgesses", "Townsmen first summoned in 1265 (de Montfort) and regularly from 1295 (Model Parliament)."], ["Representative Parliament", "A few people speak for many, representing property in return for taxes."]],
      qs: [
        { q: "What was new about Simon de Montfort's Parliament of 1265?", o: ["It abolished the monarchy and elected two consuls each year.", "It gave unfree peasants (villeins) the right to vote in county elections.", "It introduced direct democracy where every citizen voted in one Assembly.", "It was the first time burgesses (townsmen) were summoned alongside shire knights."], a: 3, e: "In 1265 Simon de Montfort summoned burgesses (townsmen) alongside shire knights for the first time, setting the precedent made regular in Edward I's 1295 Model Parliament." },
        { q: "A student argues: 'Ancient Rome after 509 BC was a full democracy because it had no king and elected two consuls every year.' How should you correct this claim?", o: ["Point out that a republic is not automatically a democracy, as rich families dominated Rome.", "Agree, because any state without a monarch automatically counts as a democracy.", "Explain that Rome only became a democracy after Magna Carta introduced common counsel.", "Correct the method, because Rome was a direct democracy that chose all officials by lot."], a: 0, e: "Rome became a republic (no monarch) in 509 BC, yet rich families dominated the Senate and elections, showing that a republic is not automatically a democracy." }
      ]
    },
    crown: {
      title: "Parliament vs the Crown",
      words: [["Divine Right of Kings", "Belief that monarchs are chosen by God and answer only to God."], ["Personal Rule (1629–40)", "Eleven years when Charles I ruled without Parliament, raising taxes like Ship Money."], ["Civil Wars (1642–51)", "Conflict won by Parliament's New Model Army; Charles I executed 30 January 1649."], ["Glorious Revolution (1688)", "Politicians invited William and Mary to replace James II, who fled England."], ["Bill of Rights (1689)", "Bans monarchs from suspending laws, taxing, or keeping a peacetime army without Parliament."], ["Constitutional monarchy", "System where the monarch reigns within laws set by Parliament, not absolute power."]],
      qs: [
        { q: "Which three powers did Parliament's 1689 Bill of Rights ban a monarch from using without Parliament's consent?", o: ["Appointing bishops, fighting Scotland, and summoning burgesses from towns", "Creating a republic, arresting five MPs, and collecting 40-shilling land rents", "Suspending laws, raising taxes, and keeping a standing army in peacetime", "Signing foreign treaties, abolishing the Senate, and banning free elections"], a: 2, e: "The 1689 Bill of Rights barred monarchs from suspending laws, raising taxes, or keeping a peacetime army without Parliament, establishing a constitutional monarchy." },
        { q: "A student writes: 'The 1689 Bill of Rights was a turning point because William and Mary signed it, bringing full democracy to Britain.' What two corrections are needed for top marks?", o: ["Replace William and Mary with Oliver Cromwell, and note that Britain became a republic in 1689.", "Compare Crown power before and after 1689, and add the limit that only wealthy men could vote.", "Explain that Charles I accepted the Bill of Rights after Personal Rule, and that all women voted.", "Swap the date to 1649, and explain that Divine Right grew stronger after the Glorious Revolution."], a: 1, e: "Arjun stresses that a turning-point answer must compare before and after (limits on the Crown) while adding the limit that only wealthy men could vote." }
      ]
    },
    revolutions: {
      title: "Revolutions, natural rights & abolition",
      words: [["Natural rights (Locke)", "Inherent rights to Life, Liberty, and Property (LLP); rulers govern by consent."], ["Separation of powers", "Montesquieu's idea splitting law-makers, leaders, and independent courts to prevent total power."], ["US Declaration (1776)", "4 July 1776 claim that 'all men are created equal' with unalienable rights."], ["Rights of Man (1789)", "26 August 1789 French declaration stating men are 'free and equal in rights'."], ["Haitian Revolution (1791–1804)", "Enslaved people won freedom, founding the first state built by formerly enslaved people."], ["British abolition (1807 & 1833)", "1807 banned the slave trade; 1833 banned slavery itself (in force from 1834)."]],
      qs: [
        { q: "Which pair of dates accurately splits Britain's abolition of the slave trade and its abolition of slavery itself?", o: ["1807 ended the slave trade; 1833 ended slavery (in force from 1834).", "1776 ended the slave trade; 1789 ended slavery itself.", "1791 ended the slave trade; 1804 ended slavery itself.", "1833 ended the slave trade; 1865 ended slavery across the British Empire."], a: 0, e: "Britain abolished the slave trade in 1807, while slavery itself was banned by the 1833 Act (in force from 1834, with unpaid 'apprenticeships' until 1838)." },
        { q: "A new republic writes 'all people are equal' in its constitution, yet lets one ruler control law-makers and courts while excluding women from voting. Which two concepts from this scene best diagnose these flaws?", o: ["Divine Right of Kings and the medieval 40-shilling county land rule", "Athenian ostracism by vote and the £20 million compensation to slave owners", "Locke's property right alone and Edward I's 1295 Model Parliament", "Montesquieu's separation of powers and the contradiction of excluded groups"], a: 3, e: "Montesquieu's separation of powers splits law-makers, leaders, and independent courts to prevent total power, while excluding women mirrors the 1776/1789 contradiction highlighted by Olympe de Gouges." }
      ]
    },
    vote: {
      title: "Widening the vote in Britain",
      words: [["Rotten boroughs", "Constituencies like Old Sarum electing MPs with tiny electorates; abolished in 1832."], ["Reform Acts (1832, 1867, 1884)", "Slowly widened male voting: 5% to 7%, 16%, then 28% of UK adults."], ["Chartists (1838)", "Demanded six points (Very Sensible People Pay Equal Yearly); five later became law."], ["Secret ballot (1872)", "Ended open voting, bribery, and intimidation without changing who qualified to vote."], ["1918 Act (turning point)", "Gave votes to all men 21+ and propertied women 30+ (28% to 74%)."], ["Equal Franchise (1928)", "Gave women equal voting rights at 21 (about 97%); 1969 lowered age to 18."]],
      qs: [
        { q: "Which of the Chartists' six points (1838) is the ONLY one that never became law in Britain?", o: ["A secret ballot to stop bribery and intimidation", "Payment of MPs so working men could afford to serve", "Annual (yearly) parliamentary elections", "Removing the property qualification to become an MP"], a: 2, e: "Five of the six Chartist points eventually became law—including the 1872 secret ballot—while only yearly (annual) elections never happened." },
        { q: "In 1920, a 25-year-old British woman renting a flat in Manchester asks whether she can vote in a UK general election. Using the rules from this scene, what is the right answer?", o: ["No, because 1918 limited women's votes to ages 30+ with property; equal votes at 21 came in 1928.", "Yes, because the 1918 Act immediately gave every woman aged 21+ equal voting rights with men.", "No, because industrial Manchester still had no MPs until plural voting finally ended in 1948.", "Yes, because the 1832 Great Reform Act already gave votes to all £10 town householders."], a: 0, e: "The 1918 Act gave votes to all men 21+ and only women 30+ with property; women aged 21+ did not gain equal franchise until 1928 (and 1832 specified 'male persons')." }
      ]
    },
    udhr: {
      title: "Human rights after 1945",
      words: [["Human rights", "Freedoms belonging to every human, standing above any government or majority vote."], ["Nuremberg trials (1945–46)", "Post-war trials prosecuting leading Nazis for 'crimes against humanity' after the Holocaust."], ["United Nations (24 Oct 1945)", "Founded 24 October 1945 for peace and rights; Eleanor Roosevelt chaired its commission."], ["UDHR (10 Dec 1948)", "30-article UN declaration (48–0, 8 abstentions): 'all human beings' free and equal."], ["Declaration vs binding law", "UDHR set a moral standard; later 1950 and 1966 treaties added legal force."], ["Civil rights & anti-apartheid", "Campaigns using rights standards: US 1964/1965 Acts and South Africa's 1994 election."]],
      qs: [
        { q: "When was the Universal Declaration of Human Rights (UDHR) adopted, and what was its main limit in 1948?", o: ["24 October 1945; it contained only 10 articles and excluded fair courts.", "10 December 1948; it was a declaration rather than a legally binding law.", "10 December 1948; it passed with 8 votes against and omitted secret elections.", "24 October 1945; it applied only to European states tried at Nuremberg."], a: 1, e: "Adopted on 10 December 1948 (48 for, 0 against, 8 abstentions), the UDHR was a declaration rather than a legally binding law; later treaties like the 1950 European Convention and 1966 UN covenants added legal force." },
        { q: "A government wins a majority in an election, then passes a law stripping a minority group of fair trials and free expression. Based on the post-1945 lesson taught in this scene, why is this unacceptable?", o: ["Because only the Nuremberg court could pass national laws after 1945.", "Because the UDHR immediately dissolved national parliaments across all UN member states.", "Because elections only count as valid when a legislature votes with zero abstentions.", "Because human rights protect minorities and stand above any government or majority vote."], a: 3, e: "Hitler's legal appointment and use of laws before the Holocaust showed elections alone do not make a free society; human rights protect minorities above any government or majority." }
      ]
    },
    singapore: {
      title: "Democracy in Singapore",
      words: [["Rendel Constitution (1955)", "25 of 32 Assembly seats elected, automatic registration; David Marshall Chief Minister."], ["Self-government (1959)", "51 elected seats, Lee Kuan Yew PM; Britain kept defence and foreign affairs."], ["Compulsory voting (1959)", "Since 1959, registered Singapore citizens aged 21+ are required to vote."], ["NCMPs (1984)", "Non-Constituency MP seats offered to top-performing losing opposition candidates to guarantee opposition voices."], ["GRCs (1988)", "Group Representation Constituencies electing MP teams including at least one minority-community member."], ["Elected President (1991; vote 1993)", "1991 constitutional change (first election 1993) creating an elected President with custodial powers."]],
      qs: [
        { q: "Which three changes drove the massive jump in Singapore's voters and turnout (from 22,000 to 590,000) between 1948 and 1959?", o: ["Automatic registration (1955), the 1957 citizenship law, and compulsory voting (1959)", "The 1948 six-seat rule, the 1963 merger with Malaysia, and the 1966 National Pledge", "Lowering voting age to 18, introducing NCMPs (1984), and creating GRCs (1988)", "Abolishing rotten boroughs, introducing the 1872 secret ballot, and electing a President (1993)"], a: 0, e: "Automatic registration (1955), the 1957 citizenship law for residents born in China, India, and Malaya, and compulsory voting (1959) drove the rapid surge in voters and turnout." },
        { q: "A student writes in an exam: 'Singapore became independent in 1959, and GRCs are obviously a brilliant idea that everyone should support.' Following Tick's timeline and Scroll's historian's rule, how should this answer be corrected?", o: ["Keep 1959 as the independence date, and replace GRCs with NCMPs introduced in 1991.", "Change independence to the 1963 merger, and argue strongly against GRCs to show personal opinion.", "Keep both points, because 1959 ended British defence control and party opinions earn extra marks.", "Correct 1959 to internal self-government (independence: 9 August 1965), and describe GRCs factually and neutrally."], a: 3, e: "1959 brought full internal self-government while Britain kept defence and foreign affairs (independence came on 9 August 1965), and historians describe features like GRCs (1988) factually and neutrally without arguing party politics." }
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
