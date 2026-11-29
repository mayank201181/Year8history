import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ========================================================= WRITTEN PAPER 3
  {
    id: "historians-toolkit-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "historians-toolkit-p3-q01",
        question:
          "Julius Caesar raided Britain in **55 BC** and again in **54 BC**, and Emperor Claudius invaded Britain in **AD 43**. (a) Explain why 55 BC came before 54 BC. (b) Explain why the gap between 55 BC and AD 43 is 97 years rather than 98 years. (c) Name the historical period in which all three events belong. (3 marks)",
        marks: 3,
        modelAnswer:
          "(a) BC years count backwards towards 1 BC, so larger BC numbers are earlier in time — meaning 55 BC came one year before 54 BC. (b) There was no year 0 between 1 BC and AD 1, so simply adding 55 and 43 overcounts by one year; subtracting 1 gives 97 years. (c) All three events belong to the Ancient period (before c. AD 500).",
        markScheme: [
          {
            point: "Explains that BC counts backwards towards 1 BC, so bigger BC numbers are earlier",
            keywords: ["backwards", "bigger", "larger", "earlier", "counts down"],
          },
          {
            point: "Explains that there was no year 0 between 1 BC and AD 1 (so 55 + 43 − 1 = 97)",
            keywords: ["year 0", "no zero", "subtract", "overcount", "1 bc"],
          },
          {
            point: "Identifies the Ancient period (before c. AD 500)",
            keywords: ["ancient", "500"],
          },
        ],
        commonError: "Adding 55 + 43 = 98 by assuming a year 0 existed between 1 BC and AD 1, or calling Roman Britain 'medieval'.",
        difficulty: "warmup",
        guideRef: "chronology-and-periods",
        hints: [
          "Think about which direction BC numbers count as you move forward in time.",
          "What year came straight after 1 BC — was there a year 0?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q02",
        question:
          "Explain what an **anachronism** is and why spotting one helps a historian evaluate a source, giving one clear historical example. (2 marks)",
        marks: 2,
        modelAnswer:
          "An anachronism is an object, detail, or idea placed in the wrong historical time period — for example, a Norman knight carrying a gun at the Battle of Hastings in 1066, or Henry VIII checking a wristwatch. Spotting an anachronism helps a historian quickly catch a fake, careless, or much later source that could not have been made at the time it claims.",
        markScheme: [
          {
            point: "Defines anachronism as something placed in the wrong time period and gives an accurate example",
            keywords: ["wrong time", "wrong period", "gun", "musket", "wristwatch", "1066", "henry"],
          },
          {
            point: "Explains that spotting anachronisms helps detect fake, later, or careless sources",
            keywords: ["fake", "careless", "later", "forgery", "catch", "not made"],
          },
        ],
        commonError: "Giving only an example without explaining what the word means or why it helps historians test sources.",
        difficulty: "warmup",
        guideRef: "chronology-and-periods",
        hints: [
          "Define the term first, then add one clear example such as a Norman knight with a gun.",
          "If a document claiming to be from 1066 mentions a modern object, what does that tell a historian?",
        ],
        strategy: "Spot the anachronism",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q03",
        question:
          "A student claims: *“The Bayeux Tapestry is a primary source, so it must be more reliable than a modern history textbook about 1066.”* Explain why this student is mistaken. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, 'primary' and 'secondary' describe when and by whom a source was made, not whether its account is accurate — being primary never guarantees reliability. Second, the Bayeux Tapestry was embroidered soon after 1066 probably for Bishop Odo, William's half-brother, so it presents a one-sided Norman version designed to justify the Conquest. Third, a modern textbook can be more balanced because its author can compare and cross-reference many primary sources from both Norman and English sides rather than relying on one viewpoint.",
        markScheme: [
          {
            point: "Clarifies that primary/secondary describes when/by whom a source was made, not whether it is reliable",
            keywords: ["when", "guarantees", "not whether", "accurate", "does not mean"],
          },
          {
            point: "Explains why the Bayeux Tapestry has limits to reliability (made for Normans / Bishop Odo to justify Conquest)",
            keywords: ["norman", "odo", "half-brother", "justify", "one-sided", "biased"],
          },
          {
            point: "Explains why a modern textbook can be more balanced (cross-references many sources from opposing sides)",
            keywords: ["balanced", "compare", "cross-reference", "many sources", "both", "opposing"],
          },
        ],
        commonError: "Swinging to the opposite extreme and claiming that primary sources are always unreliable or that secondary textbooks are always completely true.",
        difficulty: "core",
        guideRef: "sources-and-evidence",
        hints: [
          "What do the labels 'primary' and 'secondary' actually measure?",
          "Whose side was the Bayeux Tapestry made for, and what advantage does a modern historian have when writing a textbook?",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q04",
        question:
          "Study the source.\n\n> “What is the Third Estate? Everything. What has it been until now in the political order? Nothing. What does it want to be? Something.” — Abbé Sieyès, pamphlet *What is the Third Estate?*, January 1789\n\nUse **NOP** (Nature, Origin, Purpose) to analyse the provenance of this source. (3 marks)",
        marks: 3,
        modelAnswer:
          "Nature: it is a printed political pamphlet meant for public reading rather than a private diary or official tax record, so it uses punchy, persuasive language. Origin: it was written by Abbé Sieyès in France in January 1789, just months before the Estates-General met in May 1789 during a deep financial and political crisis. Purpose: it was written to persuade readers that the Third Estate — the vast majority of French people — deserved a real voice in politics and to challenge the unfair privileges of the clergy and nobility.",
        markScheme: [
          {
            point: "Nature: identifies it as a printed political pamphlet for public circulation (persuasive rather than private)",
            keywords: ["public", "printed", "persuasive", "political", "private"],
          },
          {
            point: "Origin: connects the author and date (France, early 1789, just before the Estates-General / during crisis)",
            keywords: ["estates-general", "estates general", "france", "may 1789", "crisis", "months before"],
          },
          {
            point: "Purpose: explains it aimed to persuade readers and demand political power for the Third Estate / attack noble and clergy privileges",
            keywords: ["persuade", "privileges", "nobility", "nobles", "clergy", "power", "voice", "demand"],
          },
        ],
        commonError: "Simply repeating the caption ('it is a pamphlet by Sieyès in 1789') without explaining what its Nature, Origin, and Purpose mean for how it was written.",
        difficulty: "core",
        guideRef: "sources-and-evidence",
        hints: [
          "Structure your answer with three clear parts: Nature, Origin, Purpose.",
          "Think about what happened in France just a few months after January 1789 (the Estates-General in May).",
          "Who was meant to read a cheap printed pamphlet, and what did Sieyès want them to feel?",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q05",
        question:
          "Hans Holbein painted portraits of Henry VIII showing him standing broad-shouldered, richly dressed, and commanding. How useful are Holbein's portraits for an enquiry into **Henry VIII's kingship and image**? Use content, provenance, and your own knowledge to reach a judgement. (4 marks)",
        marks: 4,
        modelAnswer:
          "The content of Holbein's portraits is very useful because it presents Henry as wealthy, physically imposing, and unmistakably in charge, illustrating Tudor kingship as a display of strength. Their provenance strengthens their usefulness for studying royal image: Holbein was a court painter working for Henry in the 1530s to project majesty and authority, so the portraits show directly how the king wanted his subjects and rival rulers to see him. From my own knowledge, however, royal portraits were flattering propaganda — they hid physical decline or personal flaws and leave out unpopular policies, financial pressures, or what ordinary people actually thought of Henry. Overall, the portraits are extremely useful for understanding how Henry crafted an image of royal power, but limited for discovering his realistic appearance or public opinion.",
        markScheme: [
          {
            point: "Uses content: links pose, clothing, and strength to Tudor display of royal wealth and authority",
            keywords: ["wealthy", "strength", "authority", "imposing", "majesty", "in charge"],
          },
          {
            point: "Uses provenance as a strength: court painter working for Henry to project power — reveals how Henry wanted to be seen",
            keywords: ["court", "wanted", "seen", "project", "1530s", "commissioned"],
          },
          {
            point: "Uses provenance/own knowledge for a limitation: flattering royal propaganda that hides flaws and omits ordinary people's views or unpopular policies",
            keywords: ["flattering", "propaganda", "flaws", "ordinary", "leaves out", "hide", "unpopular"],
          },
          {
            point: "Reaches a clear overall judgement explaining what they are useful (and less useful) FOR",
            keywords: ["overall", "extremely useful", "very useful", "limited", "however"],
          },
        ],
        commonError: "Dismissing Holbein's portraits as useless because they flatter Henry, instead of explaining that flattery is the exact evidence needed for studying royal image.",
        difficulty: "core",
        guideRef: "utility-and-reliability",
        hints: [
          "Cover all three ingredients: Content, Provenance (NOP), and Own Knowledge.",
          "Remember the exact enquiry: 'Henry VIII's kingship and image' — does flattery weaken or strengthen usefulness here?",
          "Finish with a clear 'Overall…' verdict distinguishing what the portraits show from what they leave out.",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q06",
        question:
          "Explain the difference between **reliability** and **utility**, and use one historical example to show how an unreliable source can still be highly useful to a historian. (4 marks)",
        marks: 4,
        modelAnswer:
          "Reliability asks whether we can trust what a source says to be accurate and truthful. Utility (usefulness) asks a different question: how much does the source help us answer a particular historical enquiry? A source can be unreliable yet very useful because bias and persuasion are themselves evidence. For example, a 1932 Nazi election poster declaring 'Our last hope: Hitler' is unreliable as a factual picture of what Hitler would achieve because it is party propaganda designed to win votes. However, it is highly useful for an enquiry into Nazi campaigning methods, because it shows directly how the Nazis targeted desperate unemployed Germans during the Great Depression.",
        markScheme: [
          {
            point: "Defines reliability accurately (how far a source can be trusted to be accurate)",
            keywords: ["trust", "accurate", "truthful", "rely"],
          },
          {
            point: "Defines utility accurately (how helpful a source is for a particular enquiry/question)",
            keywords: ["particular", "enquiry", "question", "help", "usefulness"],
          },
          {
            point: "Gives a clear historical example of an unreliable or biased source (e.g. 1932 Nazi poster, 1958 Great Leap Forward poster, Bayeux Tapestry, Holbein portrait, suffragette newspaper)",
            keywords: ["1932", "nazi", "poster", "bayeux", "holbein", "suffragette", "1958", "churchill", "propaganda"],
          },
          {
            point: "Explains specifically what enquiry that source IS useful for because its bias reveals attitudes, aims, or methods",
            keywords: ["methods", "attitudes", "targeted", "aims", "shows", "reveals", "desperate", "depression"],
          },
        ],
        commonError: "Treating reliability and utility as synonyms, or naming a biased source without explaining which specific enquiry makes it useful.",
        difficulty: "core",
        guideRef: "utility-and-reliability",
        hints: [
          "Define each word separately in your first two sentences.",
          "Pick one concrete example from the toolkit — such as the 1932 Nazi election poster — and explain first why it is unreliable, then what question it IS useful for.",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q07",
        question:
          "Explain **two** reasons why historians have given different interpretations of the French Revolution, referring to **Georges Lefebvre** and later revisionist historians such as **Alfred Cobban** and **François Furet**. (4 marks)",
        marks: 4,
        modelAnswer:
          "Historians disagree because Lefebvre emphasised social and economic class conflict — arguing that a rising middle class overthrew noble privileges — whereas later revisionists such as Cobban and Furet emphasised politics and Enlightenment ideas instead. One reason for this difference is focus (the questions asked): Lefebvre looked closely at class tensions and wealth, while Furet and Cobban asked how political crises, debates, and revolutionary ideology drove events. A second reason is context (when they wrote) and re-evaluating evidence: writing in a later era, revisionists tested older class-based claims against fresh studies of the evidence and challenged earlier assumptions. Thus their disagreement shows historians weighing different factors rather than one side lying.",
        markScheme: [
          {
            point: "Accurately contrasts the two views (class conflict / rising middle class vs politics and ideas)",
            keywords: ["class", "middle class", "politics", "ideas", "enlightenment"],
          },
          {
            point: "Explains a first reason why interpretations differ (focus / questions asked — stressing different causes)",
            keywords: ["focus", "question", "emphasised", "stressed", "looked closely"],
          },
          {
            point: "Explains a second reason why interpretations differ (when written / context, author's values, or re-examining evidence)",
            keywords: ["context", "later era", "when", "evidence", "re-evaluating", "values", "challenged"],
          },
          {
            point: "Concludes that differing interpretations reflect selection and weighing of evidence rather than dishonesty",
            keywords: ["weighing", "selection", "lying", "disagreement", "factors"],
          },
        ],
        commonError: "Saying that either Lefebvre or the revisionists must have lied or ignored all primary sources, instead of using the four reasons interpretations differ.",
        difficulty: "core",
        guideRef: "interpretations",
        hints: [
          "First state what each side argued: class conflict vs politics and ideas.",
          "Now apply two of the four reasons why interpretations differ: evidence, focus, context (when written), and values/purpose.",
          "Finish by explaining what this debate shows about how history works.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q08",
        question:
          "Explain the difference between **intended** and **unintended** consequences in history, illustrating each with an accurate example from the Year 8 course. (4 marks)",
        marks: 4,
        modelAnswer:
          "An intended consequence is a result that the people taking action deliberately set out to achieve. For example, when the rebel barons forced King John to seal Magna Carta in 1215, placing written limits on royal taxation and power was an intended consequence — it was exactly what they wanted. An unintended consequence is an outcome that the actors did not plan or aim for. For example, Mao's Great Leap Forward (1958–62) aimed to industrialise China very rapidly, yet it led to a terrible famine in which historians estimate between about 15 and 45 million people died — a catastrophic unintended consequence of the policy.",
        markScheme: [
          {
            point: "Defines intended consequence as a planned or desired outcome",
            keywords: ["deliberately", "planned", "aimed", "set out", "wanted"],
          },
          {
            point: "Gives an accurate historical example of an intended consequence (e.g. Magna Carta 1215 limiting John's power; Enabling Act 1933 bypassing Reichstag)",
            keywords: ["magna carta", "1215", "barons", "limit", "john", "enabling act", "1933"],
          },
          {
            point: "Defines unintended consequence as an outcome that was not planned or desired",
            keywords: ["did not plan", "not aim", "unplanned", "unexpected", "not what"],
          },
          {
            point: "Gives an accurate historical example of an unintended consequence (e.g. Mao's Great Leap Forward 1958–62 leading to famine killing an estimated 15–45 million)",
            keywords: ["mao", "great leap", "1958", "famine", "15", "45 million", "industrialise"],
          },
        ],
        commonError: "Confusing causes with consequences (choosing something that happened BEFORE the event) or forgetting to define both terms clearly.",
        difficulty: "core",
        guideRef: "causation-and-consequence",
        hints: [
          "Remember chronology: consequences always happen AFTER an event or policy.",
          "Use Magna Carta (1215) for an intended consequence and Mao's Great Leap Forward (1958–62) for an unintended consequence.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q09",
        question:
          "Explain why Henry VIII broke with Rome in 1534. Sort the causes into at least **three categories** (such as individual, political, economic, or religious) and show how at least two of them were linked. (5 marks)",
        marks: 5,
        modelAnswer:
          "One individual cause was Henry's desperate desire for a male heir and his wish to marry Anne Boleyn. His first wife, Catherine of Aragon, had only one surviving child, Mary, and Henry feared civil war without a son; when Anne became pregnant in late 1532, he married her secretly in January 1533. A political cause was Henry's wish for total authority over his kingdom: Pope Clement VII refused to annul Henry's marriage partly because he was under the power of Catherine's nephew, Emperor Charles V, so Henry used Parliament to pass the Act of Supremacy in 1534 making himself Supreme Head of the Church of England. There were also religious and economic causes: advisers such as Thomas Cranmer and Thomas Cromwell drew on Protestant ideas challenging the Pope's authority, while breaking with Rome opened the way for Henry to seize Church wealth through the Dissolution of the Monasteries. These causes were closely linked: Henry's personal need for an heir collided with papal politics, which led him to rely on Protestant-leaning advisers and political supremacy to break free and later claim Church wealth.",
        markScheme: [
          {
            point: "Explains an individual cause with precise detail (male heir, Catherine/Mary, Anne Boleyn, 1532–33)",
            keywords: ["heir", "son", "catherine", "mary", "anne", "boleyn", "1533"],
          },
          {
            point: "Explains a political cause with precise detail (total authority/power over kingdom, Pope Clement VII / Charles V, Act of Supremacy)",
            keywords: ["authority", "power", "pope", "clement", "charles v", "act of supremacy", "parliament"],
          },
          {
            point: "Explains a religious or economic cause with detail (Protestant ideas, Cranmer/Cromwell, or Church wealth/monasteries)",
            keywords: ["protestant", "cranmer", "cromwell", "wealth", "monasteries", "dissolution", "money"],
          },
          {
            point: "Explicitly links at least two causal categories, showing how one drove or enabled another",
            keywords: ["linked", "collided", "led him", "which led", "enabled", "because"],
          },
          {
            point: "Sustains accurate factual detail across the explanation",
            keywords: ["supreme head", "annul", "secretly", "civil war", "church of england"],
          },
        ],
        commonError: "Writing a narrative story about Henry's wives without labelling causal categories or explaining how the factors linked together.",
        difficulty: "challenge",
        guideRef: "causation-and-consequence",
        hints: [
          "Recall the categories: Political, Economic, Social, Religious, Military, Individuals.",
          "Explain at least three distinct categories with precise names and dates (Catherine, Anne, Clement VII, Cranmer/Cromwell, 1533–34).",
          "Finish with a linking sentence showing how one category triggered or reinforced another.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "historians-toolkit-p3-q10",
        question:
          "Compare the significance of **Emily Wilding Davison's death at the Epsom Derby (June 1913)** with the **Representation of the People Act (1918)** in the story of votes for women in Britain. Use Counsell's **5 Rs** to reach a substantiated judgement. (5 marks)",
        marks: 5,
        modelAnswer:
          "Emily Wilding Davison's protest at the Epsom Derby in June 1913 — dying of her injuries four days later — is highly significant under the criteria of Remarkable and Remembered. Contemporaries were shocked, her dramatic sacrifice kept the WSPU campaign in the headlines, and her story remains one of the most famous episodes of the suffrage struggle; it is also Revealing about how far militant campaigners were willing to go. However, it did not immediately change the law. By contrast, the Representation of the People Act of 1918 scores far higher under Resulting in change: it gave the vote in general elections to about 8.4 million women over 30 who met a property qualification. Even so, its significance had limits, as younger and poorer women remained excluded until the Equal Franchise Act of 1928 gave equal votes at 21. Overall, which event seems more significant depends on your criteria, but the 1918 Act was more significant overall because resulting in lasting legal change directly transformed political rights for millions, whereas Davison's death mainly drew attention to the cause.",
        markScheme: [
          {
            point: "Applies at least one of the 5 Rs to Davison (June 1913) with accurate detail (Remarkable / Remembered / Revealing; publicity/headlines)",
            keywords: ["remarkable", "remembered", "revealing", "headlines", "famous", "publicity", "wspu"],
          },
          {
            point: "Applies 'Resulting in change' to the 1918 Act with precise evidence (about 8.4 million women over 30 with property)",
            keywords: ["resulting in change", "8.4", "over 30", "property", "legal"],
          },
          {
            point: "Recognises a limitation of at least one event (Davison didn't change the law directly; 1918 left out women under 30/poorer until 1928)",
            keywords: ["1928", "under 30", "equal", "excluded", "did not", "limits"],
          },
          {
            point: "Explains that significance is a judgement depending on which criteria are prioritised",
            keywords: ["criteria", "depends", "priorit", "judgement"],
          },
          {
            point: "Reaches a clear substantiated judgement ('Overall… because…')",
            keywords: ["overall", "more significant", "because", "transformed"],
          },
        ],
        commonError: "Calling Davison more significant simply because she is 'more famous', without naming Counsell's criteria or weighing legal change.",
        difficulty: "challenge",
        guideRef: "significance-and-change",
        hints: [
          "Match Davison (1913) to Remembered, Remarkable, or Revealing — and ask what she did NOT change directly.",
          "Match the 1918 Act to Resulting in change — and note what remained unchanged until 1928.",
          "End with 'Overall… because…', clearly stating which criterion carries the most weight for your verdict.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
  // ========================================================= WRITTEN PAPER 4
  {
    id: "historians-toolkit-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "historians-toolkit-p4-q01",
        question:
          "Explain why European period labels such as **medieval** and **early modern** are useful to historians, and explain why Singapore's history is often divided into different periods. Give **two** accurate examples of periods or milestones in Singapore's past. (3 marks)",
        marks: 3,
        modelAnswer:
          "Period labels are useful because they group long stretches of time that share broad features — such as medieval Europe (roughly c. 500–1500) and early modern Europe (c. 1500–1750) — making big patterns of change easier to see. However, those boundaries were invented around European turning points, so they do not fit Singapore's major shifts. Historians therefore divide Singapore's past around its own milestones, such as 14th-century Temasek, the British trading post from 1819, the Japanese Occupation of 1942–45, and independence in 1965.",
        markScheme: [
          {
            point: "Explains why period labels help historians (group long stretches of time to track patterns/change)",
            keywords: ["group", "stretches", "patterns", "easier", "features", "500", "1500"],
          },
          {
            point: "Explains why Singapore uses different boundaries (European labels reflect European turning points, not local ones)",
            keywords: ["boundaries", "turning points", "do not fit", "local", "own"],
          },
          {
            point: "Gives at least two accurate Singapore milestones/periods (Temasek 14th century, 1819 trading post, 1942–45 Japanese Occupation, 1965 independence)",
            keywords: ["temasek", "1819", "1942", "occupation", "1965", "independence"],
          },
        ],
        commonError: "Listing Singapore dates without explaining WHY European boundaries (c. 500, c. 1500, c. 1750) are not a neat fit for Southeast Asian history.",
        difficulty: "warmup",
        guideRef: "chronology-and-periods",
        hints: [
          "First explain what period labels help historians do with long stretches of time.",
          "Then explain why dates like c. 1500 matter in Europe more than in Singapore, and name two Singapore milestones (such as Temasek, 1819, 1942–45, or 1965).",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q02",
        question:
          "A student writes that the year **1900** belongs to the **20th century** and that the decade called **“the 1920s”** runs from **1921 to 1930**. Correct both mistakes and explain why each is wrong. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, 1900 belongs to the 19th century, not the 20th: because there was no year 0, each century closes on a year ending in 00 (the 19th century ran 1801–1900, while the 20th ran 1901–2000). Second, 'the 1920s' means 1920–1929 rather than 1921–1930, because named decades group all ten years sharing the same opening digits (192-).",
        markScheme: [
          {
            point: "Corrects 1900 to the 19th century and explains there was no year 0 / centuries end on 00 (1801–1900)",
            keywords: ["19th", "year 0", "1801", "1901", "ends", "closes"],
          },
          {
            point: "Corrects 'the 1920s' to 1920–1929 and explains decades are named by their opening digits",
            keywords: ["1920", "1929", "digits", "ten years", "opening"],
          },
        ],
        commonError: "Applying the century rule (ending on 0) to decades, or applying the decade rule (starting on 0) to centuries.",
        difficulty: "warmup",
        guideRef: "chronology-and-periods",
        hints: [
          "Remember: the 1st century was AD 1–100, so every century finishes on a 00 year.",
          "For decades, check which ten years begin with the digits '192'.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q03",
        question:
          "The **Bayeux Tapestry** shows a figure under the name 'Harold' with what may be an arrow near his eye, whereas another early account, the ***Carmen de Hastingae Proelio***, states that Harold was cut down by Norman knights. Explain what a careful historian should conclude about how King Harold died in 1066, and why neither source settles the question on its own. (3 marks)",
        marks: 3,
        modelAnswer:
          "A careful historian should conclude that exactly how King Harold died remains uncertain, because these two early accounts contradict each other and fail to corroborate one another. The Bayeux Tapestry cannot settle the question on its own: even though it is a primary source, it was embroidered for the Norman side and its stitching has been restored over the centuries, leaving the arrow scene debated. Likewise, the *Carmen de Hastingae Proelio* cannot automatically be trusted over the Tapestry simply because it uses words rather than pictures, as written primary sources can also contain errors or bias.",
        markScheme: [
          {
            point: "Concludes that how Harold died remains uncertain because the two sources do not corroborate / disagree",
            keywords: ["uncertain", "disagree", "contradict", "corroborate", "not sure", "cannot be sure"],
          },
          {
            point: "Explains why the Bayeux Tapestry does not settle it alone (being primary does not guarantee accuracy; Norman viewpoint; stitching restored over centuries)",
            keywords: ["primary", "restored", "stitching", "norman", "debated", "guarantee"],
          },
          {
            point: "Explains why the *Carmen* does not automatically win either (written accounts are not automatically more reliable than pictures / can also be biased or mistaken)",
            keywords: ["words", "pictures", "written", "bias", "errors", "mistaken", "automatically"],
          },
        ],
        commonError: "Declaring that Harold definitely died from an arrow in the eye because the Bayeux Tapestry is a famous primary source, instead of accepting uncertainty when sources disagree.",
        difficulty: "core",
        guideRef: "sources-and-evidence",
        hints: [
          "Do the two early accounts corroborate each other, or do they conflict?",
          "Why does being a primary source not automatically prove the Tapestry is right — and what happened to its stitching over the centuries?",
          "Is a written account automatically more trustworthy than a visual source?",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q04",
        question:
          "Explain what **corroboration** means in history, and explain why agreement between two sources from **opposing sides** is stronger evidence than agreement between two copies of the same chronicle. (3 marks)",
        marks: 3,
        modelAnswer:
          "Corroboration (also called cross-referencing) means checking one historical source against other sources to see whether they agree. When two independent sources from opposing sides agree — for example, a Norman chronicle and an English chronicle describing the same event in 1066 — the evidence is very strong because rival sides had no reason to invent the same detail together. By contrast, two copies of the same chronicle do not provide real corroboration because they are not independent: they simply repeat one writer's account twice.",
        markScheme: [
          {
            point: "Defines corroboration (cross-referencing) as checking a source against others to see if they agree",
            keywords: ["cross-referencing", "checking", "against", "compare", "agree"],
          },
          {
            point: "Explains why opposing sources agreeing is strong (rival sides had no motive/reason to agree — e.g. Norman and English)",
            keywords: ["no reason", "rival", "norman", "english", "invent", "motive"],
          },
          {
            point: "Explains why two copies of one chronicle are weak (not independent — just one account repeated)",
            keywords: ["independent", "repeat", "one writer", "one account", "copied"],
          },
        ],
        commonError: "Confusing corroboration with inference, or assuming that having two physical copies of a document doubles its reliability.",
        difficulty: "core",
        guideRef: "sources-and-evidence",
        hints: [
          "Give the definition first (think of the synonym 'cross-referencing').",
          "Ask: why is it impressive when enemies agree, and how many witnesses actually exist in two copies of one text?",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q05",
        question:
          "A Chinese government poster from 1958 shows smiling peasants standing beside towering piles of harvested grain during the Great Leap Forward. How useful is this poster for an enquiry into **life in China during the Great Leap Forward (1958–62)**? Use content, provenance, and your own knowledge to reach a judgement. (4 marks)",
        marks: 4,
        modelAnswer:
          "From its content, the poster portrays ordinary peasants as cheerful and prosperous amid huge grain harvests, showing the picture of success and abundance promoted during the campaign. Its provenance — official propaganda produced by the Chinese government in 1958 to inspire hard work and win support — makes it very useful for studying the regime's aims and methods of persuasion. However, my own knowledge shows that this image is deeply unreliable about real living conditions: harvest figures were heavily exaggerated and the Great Leap Forward resulted in a terrible famine in which historians estimate between about 15 and 45 million people died, all of which the poster conceals. Overall, the poster is very useful for understanding official government propaganda, but poor on its own for revealing the reality of peasant life during 1958–62.",
        markScheme: [
          {
            point: "Uses content: depicts cheerful/prosperous peasants and abundant grain harvests",
            keywords: ["cheerful", "prosperous", "abundance", "success", "harvests", "happy"],
          },
          {
            point: "Uses provenance as a strength: 1958 government propaganda designed to persuade/inspire — reveals official aims and messaging",
            keywords: ["propaganda", "official", "aims", "persuade", "inspire", "regime", "messaging"],
          },
          {
            point: "Uses own knowledge to show major limitation: harvests were exaggerated and terrible famine followed (estimated 15–45 million deaths)",
            keywords: ["exaggerated", "famine", "15", "45 million", "conceals", "hides", "reality"],
          },
          {
            point: "Reaches a clear overall judgement distinguishing what it is useful for vs what it cannot show",
            keywords: ["overall", "very useful", "poor", "limited", "however"],
          },
        ],
        commonError: "Taking the poster at face value as proof of abundant harvests, or dismissing it completely without explaining its usefulness for studying propaganda.",
        difficulty: "core",
        guideRef: "utility-and-reliability",
        hints: [
          "Structure with Content, Provenance (NOP), Own Knowledge, and Judgement.",
          "What happened in reality during 1958–62 that this 1958 poster completely hides?",
          "Even though it exaggerates, what enquiry IS the poster very useful for?",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q06",
        question:
          "Explain why a historian investigating **how people in Victorian Britain imagined the Norman Conquest** would treat an 1880 painting of the Battle of Hastings very differently from a historian investigating **what actually happened at Hastings in 1066**. (4 marks)",
        marks: 4,
        modelAnswer:
          "Whether a source is primary or secondary — and how useful it is — depends entirely on the enquiry question being asked. For the historian studying what actually happened in 1066, an 1880 painting is a secondary source created more than 800 years after the battle by an artist who was not an eyewitness. It therefore has very limited reliability for 1066 itself, as it may include later myths or Victorian anachronisms rather than contemporary details. By contrast, for the historian studying how Victorians imagined the Conquest, the 1880 painting becomes a primary source produced directly in the period being studied. It is highly useful for that enquiry because its style, choices, and heroics reveal Victorian attitudes, values, and ideas about the medieval past.",
        markScheme: [
          {
            point: "Classifies the painting as a secondary source for 1066 (painted over 800 years later, not an eyewitness)",
            keywords: ["secondary", "800", "eyewitness", "centuries later"],
          },
          {
            point: "Explains its weakness for 1066 (may reflect myths, later assumptions, or anachronisms rather than 1066 reality)",
            keywords: ["limited", "myths", "anachronisms", "unreliable", "not there"],
          },
          {
            point: "Classifies the painting as a primary source for Victorian attitudes (created during the 1880s, the period studied)",
            keywords: ["primary", "1880s", "period being studied", "made at the time"],
          },
          {
            point: "Explains its usefulness for Victorian ideas (reveals Victorian attitudes/values and shows utility depends on the enquiry)",
            keywords: ["attitudes", "values", "useful", "depends", "enquiry"],
          },
        ],
        commonError: "Insisting that the 1880 painting is ALWAYS a secondary source, without recognising that primary/secondary status shifts with the enquiry question.",
        difficulty: "core",
        guideRef: "utility-and-reliability",
        hints: [
          "Compare the two enquiries side by side: what period is each historian actually investigating?",
          "In which enquiry is the 1880 painting a secondary source, and in which is it a primary source?",
          "Tie both sides back to the rule: 'useful for what?'",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q07",
        question:
          "In 2019, Singapore's Bicentennial marked 200 years since Stamford Raffles arrived in 1819, yet deliberately placed it inside a **700-year history** stretching back to Temasek. Explain why interpretations of Singapore's beginnings have changed over time, and what this shows about how interpretations are made. (4 marks)",
        marks: 4,
        modelAnswer:
          "For a long time, many accounts treated Raffles' establishment of a British trading post in 1819 as the beginning of modern Singapore's story, reflecting a colonial perspective focused on British trade and administration. By 2019, however, an independent Singapore deliberately reframed 1819 within a 700-year history reaching back to 14th-century Temasek (and the traditional date of 1299 for Singapura). This shift happened because context, purpose, and values changed: a modern sovereign nation wanted a fuller identity rooted in its deeper regional past rather than starting only with British arrival, supported by historical and archaeological interest in pre-1819 Singapore. This demonstrates that interpretations are never fixed lists of dates; they involve active choices about where to start, what to emphasise, and what questions matter in the present.",
        markScheme: [
          {
            point: "Explains the earlier framing centred on 1819 and the British trading post / colonial focus",
            keywords: ["trading post", "colonial", "british", "earlier", "beginning"],
          },
          {
            point: "Explains the 2019 reframing back to 14th-century Temasek / 1299",
            keywords: ["14th", "1299", "singapura", "reframed", "deeper", "pre-1819"],
          },
          {
            point: "Explains WHY interpretations changed (changing context, values, purpose, and independent national identity)",
            keywords: ["context", "values", "purpose", "identity", "independent", "nation"],
          },
          {
            point: "Draws the broader toolkit lesson: interpretations involve choices shaped by the present and what people choose to emphasise",
            keywords: ["choices", "present", "emphasise", "not fixed", "never fixed"],
          },
        ],
        commonError: "Claiming that the Bicentennial meant 1819 was no longer significant, rather than explaining that 1819 was reframed within a longer story.",
        difficulty: "core",
        guideRef: "interpretations",
        hints: [
          "Did the 2019 Bicentennial erase 1819, or place it inside a longer timeline?",
          "Use the four reasons interpretations differ — especially context (when made), values, and purpose.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q08",
        question:
          "A student argues: *“Because Franz von Papen persuading President Hindenburg happened right before Hitler became Chancellor on 30 January 1933, that trigger must have been the most important cause.”* Explain why historians do not automatically treat the **trigger** as the most important cause, using evidence from Germany (1919–1933) and at least **two** tests for ranking causes. (5 marks)",
        marks: 5,
        modelAnswer:
          "Historians compare causation to a fire: long-term conditions are fuel, short-term pressures are heat, and the trigger is only the final spark. Coming last does not automatically make a trigger the biggest cause, because a spark does nothing without fuel and heat built up beforehand. Using the necessity (counterfactual) test, the Great Depression after the 1929 Wall Street Crash looks essential: in 1928, before the Depression, the Nazis won only about 2.6% of the vote, suggesting Hitler would never have neared power without economic collapse. Using the 'affecting other causes' test, mass unemployment — about six million Germans by 1932 — sharpened long-term resentment from the Treaty of Versailles (1919), hyperinflation (1923), and weak Weimar coalitions, lifting the Nazis to about 37% in July 1932 and convincing conservative politicians they needed Hitler. Even so, Papen's deal passes the 'decisive moment' test because Nazi votes actually fell to about 33% in November 1932, so Hitler needed that appointment to enter office. Overall, the trigger was vital at the decisive moment, but it could never have worked without the long-term and short-term causes that made Hitler impossible to ignore.",
        markScheme: [
          {
            point: "Explains why the trigger is not automatically most important (final spark only works because deeper conditions built up first)",
            keywords: ["spark", "fuel", "heat", "last", "automatically", "built up"],
          },
          {
            point: "Applies the necessity / counterfactual test with precise German evidence (2.6% in 1928 before Wall Street Crash 1929 / Depression)",
            keywords: ["necessary", "necessity", "counterfactual", "2.6", "1928", "1929", "depression"],
          },
          {
            point: "Applies a second ranking test (affecting other causes OR decisive moment) with precise evidence (6 million unemployed, 37% July 1932, or 33% Nov 1932)",
            keywords: ["affecting", "decisive moment", "six million", "6 million", "37", "33", "november"],
          },
          {
            point: "Connects long-term causes (Versailles 1919, hyperinflation 1923, weak coalitions) with short-term and trigger causes",
            keywords: ["versailles", "1919", "hyperinflation", "1923", "coalitions", "long-term"],
          },
          {
            point: "Reaches a balanced verdict on the role of the trigger compared with deeper causes",
            keywords: ["overall", "without", "impossible to ignore", "could never"],
          },
        ],
        commonError: "Simply disagreeing with the student without applying explicit ranking criteria (necessary, affected other causes, decisive moment) and precise German election/unemployment figures.",
        difficulty: "challenge",
        guideRef: "causation-and-consequence",
        hints: [
          "Recall the fire analogy: fuel (long-term), heat (short-term), spark (trigger).",
          "Name and apply at least two of the three ranking tests: Was it necessary? Did it affect other causes? Did it come at the decisive moment?",
          "Back up your tests with exact numbers: 2.6% (1928), ~6 million unemployed (1932), ~37% (July 1932), ~33% (November 1932).",
        ],
        strategy: "Consider the counterfactual",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q09",
        question:
          "Describe and explain the **rate**, **extent**, and **nature** of change in women's voting rights in Britain between 1897 and 1928, and identify one **continuity** that remained after 1918. (5 marks)",
        marks: 5,
        modelAnswer:
          "In terms of rate, change did not happen smoothly: despite decades of peaceful NUWSS campaigning from 1897 (led by Millicent Fawcett) and the WSPU (founded 1903), whose militant action began in 1905, the law did not budge until change arrived in two sudden big steps — in 1918 and again ten years later in 1928. In terms of extent, the 1918 Representation of the People Act was huge yet partial: it enfranchised about 8.4 million women over 30 who met a property qualification, leaving younger and poorer women excluded until the 1928 Equal Franchise Act extended voting rights to all women at 21 on equal terms with men. In terms of nature, these reforms represented major political progress for British women by giving them a democratic voice, although progress was uneven between older property-holding women and younger working women during 1918–28. Finally, there was important continuity after 1918: Parliament remained overwhelmingly male, with very few female MPs elected — Nancy Astor, the first woman to take her seat in the Commons, did not enter until 1919 — showing that winning the vote did not immediately bring equal political power.",
        markScheme: [
          {
            point: "Explains rate of change (decades of campaigning with no legal change, then two big steps in 1918 and 1928)",
            keywords: ["steps", "smoothly", "decades", "sudden", "nuwss", "wspu"],
          },
          {
            point: "Explains extent of change with precise detail (~8.4 million women over 30 with property in 1918; equal at 21 in 1928)",
            keywords: ["8.4", "over 30", "property", "partial", "21", "equal"],
          },
          {
            point: "Explains nature of change (political progress for women, though uneven across age/class at first)",
            keywords: ["progress", "better", "uneven", "democratic", "voice"],
          },
          {
            point: "Identifies and explains a continuity after 1918 (very few women MPs / Nancy Astor 1919 / men kept power, OR women under 30 excluded until 1928)",
            keywords: ["astor", "1919", "male", "few", "mps", "parliament", "under 30"],
          },
          {
            point: "Uses accurate dates and campaign names across 1897–1928",
            keywords: ["fawcett", "1903", "representation of the people", "equal franchise"],
          },
        ],
        commonError: "Describing suffrage events as a story without explicitly separating rate (speed/steps), extent (how many/who), nature (progress/regress), and continuity.",
        difficulty: "challenge",
        guideRef: "significance-and-change",
        hints: [
          "Make four clear mini-sections: Rate, Extent, Nature, and Continuity.",
          "Rate = steps vs smooth line; Extent = 8.4 million over 30 with property vs equal at 21; Nature = progress or regress, and for whom?",
          "For continuity after 1918, think about who actually sat in the House of Commons (Nancy Astor, 1919).",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "historians-toolkit-p4-q10",
        question:
          "“The significance of a historical event is fixed at the moment it happens.” How far do you agree with this statement? Explain your answer using **two** historical examples from the Year 8 course and structured **PEEL** paragraphs ending with a substantiated judgement. (6 marks)",
        marks: 6,
        modelAnswer:
          "There is strong evidence against the statement because an event's significance often grows or shifts centuries later. Magna Carta (1215) had very little immediate effect: Pope Innocent III annulled it within weeks and civil war broke out. Yet it was reissued in 1216, 1217, and 1225, used by English lawyers in the 1600s to challenge the Stuart kings, and praised in 1948 by Eleanor Roosevelt as a model for an 'international Magna Carta' in the Universal Declaration of Human Rights. This shows that Magna Carta became highly Resonant and Resulted in change primarily because later generations kept reusing its promise of lawful judgement, proving its significance grew over time rather than being fixed in 1215.\n\nA second example showing shifting significance is Stamford Raffles' arrival in Singapore in 1819. For generations, 1819 was treated as the starting point of modern Singapore, yet the 2019 Bicentennial deliberately placed it inside a longer 700-year story stretching back to 14th-century Temasek. This explains how changing values and national identity alter which events are Remembered and how prominently they are judged.\n\nOn the other hand, some events are immediately Remarkable and transformative right away. When Singapore separated from Malaysia on 9 August 1965, it instantly became a sovereign nation, joined the United Nations in September 1965, and introduced National Service in 1967; similarly, Hitler's Enabling Act of March 1933 immediately let him make laws without the Reichstag. Even in these cases, however, later generations still decide how those turning points are remembered and interpreted.\n\nOverall, I largely disagree with the statement: although major turning points can have huge immediate impact, historical significance is a judgement made with criteria such as Counsell's 5 Rs, and it grows, shrinks, or shifts as later generations connect past events to their own times.",
        markScheme: [
          {
            point: "Uses a first course example effectively to challenge the statement (e.g. Magna Carta: annulled in 1215, yet reissued 1216/1217/1225, used against Stuart kings in 1600s, cited by Eleanor Roosevelt 1948)",
            keywords: ["magna carta", "annulled", "1216", "1225", "stuart", "1600s", "roosevelt", "1948"],
          },
          {
            point: "Uses a second course example effectively to show shifting significance (e.g. Singapore 1819 reframed in 2019 Bicentennial within 700-year history to Temasek)",
            keywords: ["raffles", "1819", "bicentennial", "2019", "700", "temasek"],
          },
          {
            point: "Considers a counter-argument where immediate impact was clear at the time (e.g. 9 August 1965 Singapore independence, Enabling Act March 1933, or Battle of Hastings 1066)",
            keywords: ["1965", "united nations", "national service", "enabling act", "1933", "hastings", "1066", "immediate"],
          },
          {
            point: "Applies explicit significance criteria (such as Counsell's 5 Rs: Remarkable, Remembered, Resonant, Resulting in change, Revealing)",
            keywords: ["5 rs", "resonant", "remembered", "remarkable", "resulting in change", "criteria"],
          },
          {
            point: "Demonstrates clear PEEL explanation ('This shows…', 'This explains…') linking evidence directly to the question",
            keywords: ["this shows", "this explains", "proving", "grew over time", "later generations"],
          },
          {
            point: "Reaches a clear substantiated 'how far' judgement ('Overall, I disagree / largely disagree… because…')",
            keywords: ["overall", "disagree", "largely", "because", "judgement"],
          },
        ],
        commonError: "Arguing only one side without testing a counter-example of immediate impact, or narrating facts about Magna Carta without using criteria and PEEL explanation to answer 'how far'.",
        difficulty: "challenge",
        guideRef: "significance-and-change",
        hints: [
          "Plan two PEEL paragraphs against the statement: Magna Carta (1215 → 1600s → 1948) and Singapore (1819 → 2019 Bicentennial).",
          "Add a counter-argument paragraph: can an event be hugely significant straight away (such as 9 August 1965 or the Enabling Act of March 1933)?",
          "Weave in Counsell's 5 Rs (Resonant, Remembered, Remarkable, Resulting in change) as explicit criteria.",
          "Finish with 'Overall, I agree / partly agree / largely disagree… because…'.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
];
