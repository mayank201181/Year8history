import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "french-revolution-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "french-revolution-p3-q01",
        question: "Describe two ways in which Louis XVI exercised absolute power under the Ancien Régime before 1789. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, Louis XVI claimed to rule by Divine Right, meaning his authority came from God and he did not have to answer to any elected parliament — the Estates-General had not met since 1614. Second, he could make laws, raise taxes and even imprison subjects without a trial by issuing a *lettre de cachet*, a sealed royal order.",
        markScheme: [
          {
            point: "Ruled by Divine Right with no elected parliament (Estates-General had not met since 1614)",
            keywords: ["divine right", "god", "parliament", "1614", "estates-general"],
          },
          {
            point: "Could make laws, raise taxes or imprison people without trial using a *lettre de cachet*",
            keywords: ["lettre de cachet", "without trial", "imprison", "sealed", "raise taxes", "make laws"],
          },
        ],
        commonError: "Only naming the Three Estates instead of explaining how the king himself held unchecked power.",
        difficulty: "warmup",
        guideRef: "ancien-regime",
        hints: [
          "Focus on the king's own authority: who did he answer to, and what could he order on his own?",
          "Include a precise detail such as 1614 or the French term for a sealed arrest order.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q02",
        question: "Describe two Enlightenment ideas that challenged the Ancien Régime in eighteenth-century France. (2 marks)",
        marks: 2,
        modelAnswer:
          "One idea came from Montesquieu, who argued in *The Spirit of the Laws* (1748) that the powers of government should be separated so no single ruler held total control. A second idea came from Jean-Jacques Rousseau, who argued in *The Social Contract* (1762) that sovereignty belonged to the people rather than a king; Voltaire also attacked religious intolerance and censorship.",
        markScheme: [
          {
            point: "First distinct Enlightenment thinker and idea (e.g. Montesquieu on separation of powers, 1748)",
            keywords: ["montesquieu", "separated", "separation of powers", "spirit of the laws", "1748"],
          },
          {
            point: "Second distinct Enlightenment thinker and idea (e.g. Rousseau on popular sovereignty / Social Contract 1762, or Voltaire on religious intolerance and censorship)",
            keywords: ["rousseau", "sovereignty", "social contract", "1762", "voltaire", "intolerance", "censorship"],
          },
        ],
        commonError: "Mixing up which philosopher held which idea — especially confusing Montesquieu's separation of powers with Rousseau's sovereignty of the people.",
        difficulty: "warmup",
        guideRef: "causes-of-the-revolution",
        hints: [
          "Name two writers from Montesquieu, Voltaire and Rousseau and match each to his main argument.",
          "Include a book title or date (1748 or 1762) to make your description precise.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q03",
        question: "Explain how the bad harvest of 1788 and royal bankruptcy combined to turn unrest into a revolution in 1789. (3 marks)",
        marks: 3,
        modelAnswer:
          "Hailstorms ruined the 1788 harvest and a bitterly cold winter followed, causing Paris bread prices to almost double by early 1789 when most workers already spent around half their wages on bread. At the same time, war debts meant about half of royal spending went on interest, and after the Assembly of Notables refused new taxes in 1787, Louis XVI had to call the Estates-General. Together these two crises linked up: bankruptcy created a weak government forced to summon an assembly at the exact moment hunger made ordinary people desperate enough to fight for change.",
        markScheme: [
          {
            point: "Explains the harvest/hunger crisis with evidence (1788 hailstorms, harsh winter, bread prices almost doubled, half of wages on bread)",
            keywords: ["hailstorms", "winter", "bread", "doubled", "half their wages", "hunger"],
          },
          {
            point: "Explains royal bankruptcy forcing a political crisis (war debt, half of spending on interest, Notables refused 1787, Estates-General called)",
            keywords: ["interest", "notables", "1787", "estates-general", "debt", "taxes"],
          },
          {
            point: "Links both factors (weak bankrupt government met angry, hungry people at the same moment)",
            keywords: ["together", "linked", "exact moment", "weak", "desperate", "combined"],
          },
        ],
        commonError: "Describing the harvest and the debt in two separate paragraphs without explaining how they interacted in 1789.",
        difficulty: "core",
        guideRef: "causes-of-the-revolution",
        hints: [
          "Explain each crisis briefly with one precise statistic (half of wages; half of spending on interest).",
          "Ask: what political step did bankruptcy force Louis XVI to take in 1788–89?",
          "Finish with a linking sentence explaining why both happening together proved explosive.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q04",
        question: "Explain why the Tennis Court Oath (20 June 1789) was a decisive step away from absolute monarchy. (3 marks)",
        marks: 3,
        modelAnswer:
          "Three days after the Third Estate declared itself the National Assembly, deputies arrived to find their meeting hall locked, so they gathered in an indoor tennis court. There they swore a solemn oath not to separate until France had a written constitution. This was a decisive break with absolute monarchy because it openly defied Louis XVI's claim to rule alone by Divine Right and insisted that royal power must be limited by law in a constitutional monarchy.",
        markScheme: [
          {
            point: "Explains the immediate context (locked out of their meeting hall after declaring the National Assembly, met in an indoor tennis court)",
            keywords: ["locked", "hall", "national assembly", "indoor", "17 june"],
          },
          {
            point: "States the pledge accurately (swore not to separate until France had a constitution)",
            keywords: ["separate", "constitution", "swore", "pledge"],
          },
          {
            point: "Explains why it broke with absolute monarchy (defied Divine Right, pushed France towards constitutional monarchy where law limits the king)",
            keywords: ["defied", "divine right", "limited", "constitutional monarchy", "rule alone"],
          },
        ],
        commonError: "Claiming the deputies swore to abolish the monarchy or execute Louis XVI — in June 1789 they wanted a constitution to limit the king, not a republic.",
        difficulty: "core",
        guideRef: "revolution-of-1789",
        hints: [
          "Explain why the deputies ended up inside a tennis court in the first place.",
          "State clearly what they promised to write before separating.",
          "Contrast a constitution limiting royal power with Divine Right rule.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q05",
        question: "Explain how popular action in Paris and the countryside pushed the Revolution further between July and October 1789. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, on 14 July 1789 a Paris crowd hunting for gunpowder stormed the Bastille, showing Louis XVI had lost control of his capital and forcing him to pull back troops and recall Necker. Second, news of revolt fed the Great Fear in late July and early August, when peasants attacked châteaux and burned records of feudal dues, pushing the National Assembly to abolish feudal privileges on 4 August. Third, on 5–6 October thousands of Parisian women marched to Versailles over bread prices and forced the royal family to move to Paris. Each burst of pressure from below overcame royal resistance and drove deputies to make deeper legal and political changes.",
        markScheme: [
          {
            point: "Explains impact of the storming of the Bastille (14 July: gunpowder, king lost control of Paris, withdrew troops / recalled Necker)",
            keywords: ["bastille", "14 july", "gunpowder", "necker", "troops", "control of his capital"],
          },
          {
            point: "Explains impact of the Great Fear (peasants attacked châteaux / burned feudal records → pushed Assembly to abolish feudal privileges on 4 August)",
            keywords: ["great fear", "châteaux", "chateaux", "burned", "4 august", "feudal privileges"],
          },
          {
            point: "Explains impact of the Women's March on Versailles (5–6 October over bread → forced royal family to move to Paris)",
            keywords: ["women's march", "versailles", "october", "bread", "move to paris", "royal family"],
          },
          {
            point: "Links popular direct action to accelerating political change (“pressure from below”)",
            keywords: ["pressure from below", "overcame", "pushed", "deeper", "resistance", "drove"],
          },
        ],
        commonError: "Simply listing the three events in order without showing how each crowd action forced the king or the Assembly to go further.",
        difficulty: "core",
        guideRef: "revolution-of-1789",
        hints: [
          "Pick three moments of crowd action: July in Paris, late July–August in the countryside, October at Versailles.",
          "After each event, use a linking phrase such as “this forced…” or “this pushed…” to state the political result.",
          "Finish with a sentence explaining the overall pattern of pressure from below.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q06",
        question: "Explain how the Flight to Varennes (June 1791) damaged hopes for a stable constitutional monarchy in France. (3 marks)",
        marks: 3,
        modelAnswer:
          "On 20–21 June 1791 Louis XVI and his family tried to flee Paris in disguise towards the eastern border, but they were recognised and stopped at Varennes. Because he had tried to escape towards foreign monarchies, trust in the king collapsed and many people now saw him as a traitor who would never genuinely accept limits on his power. As a result, although the 1791 Constitution still kept him on the throne, calls for a republic grew stronger and the constitutional monarchy became fragile.",
        markScheme: [
          {
            point: "Describes what happened (royal family fled in disguise towards the eastern border and was caught/stopped at Varennes)",
            keywords: ["disguise", "eastern border", "escape", "flee", "caught", "stopped"],
          },
          {
            point: "Explains the impact on public trust (people saw Louis as a traitor unwilling to accept the Revolution)",
            keywords: ["trust", "traitor", "accept", "limits", "collapsed"],
          },
          {
            point: "Explains the political consequence (undermined the 1791 Constitution and strengthened calls for a republic)",
            keywords: ["1791 constitution", "republic", "fragile", "undermined", "stronger"],
          },
        ],
        commonError: "Claiming that Louis XVI escaped to Austria or was immediately executed in 1791 — he was brought back to Paris and not executed until January 1793.",
        difficulty: "core",
        guideRef: "radical-revolution",
        hints: [
          "Explain both what Louis tried to do and what actually happened at Varennes.",
          "Think about how ordinary people viewed a constitutional king who secretly tried to run to the border.",
          "Link the loss of trust to the growing demand for a republic.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q07",
        question:
          "> “Terror is nothing other than justice, prompt, severe, inflexible.” — Maximilien Robespierre, speech to the National Convention, February 1794 (translated)\n\nHow useful is this speech to a historian studying why the Reign of Terror happened? (4 marks)",
        marks: 4,
        modelAnswer:
          "This speech is very useful for understanding the ideological justification behind the Terror, because it shows Robespierre equating terror with “justice” needed to defend the Republic. Its provenance adds value: spoken by the leading member of the Committee of Public Safety to persuade deputies in the National Convention, it gives direct evidence of how the Terror's leaders explained their actions. However, it is limited because it is one leader's self-justifying argument and leaves out the wider practical causes, such as war with Austria, Prussia and Britain, civil war in the Vendée and food shortages, as well as the reality that the Law of Suspects led to roughly 17,000 official executions, mostly of ordinary people. Overall, it is highly useful for studying Robespierre's ideas, but a historian must cross-reference it with wider evidence to explain all the causes of the Terror.",
        markScheme: [
          {
            point: "Explains usefulness of content (shows Robespierre framed terror as necessary justice/ideology to protect the Republic)",
            keywords: ["ideological", "justification", "republic", "defend", "ideas", "equating"],
          },
          {
            point: "Uses provenance (NOP: speech by Committee of Public Safety's best-known leader to persuade the Convention in Feb 1794)",
            keywords: ["committee of public safety", "persuade", "provenance", "leader", "official"],
          },
          {
            point: "Identifies limitations using contextual knowledge (one-sided justification; omits war with Austria/Prussia/Britain, Vendée civil war, shortages, or Law of Suspects / ~17,000 executions)",
            keywords: ["vendée", "vendee", "austria", "prussia", "britain", "shortages", "suspects", "17,000", "17000", "leaves out", "omits"],
          },
          {
            point: "Reaches a balanced judgement on “useful for what?” (useful for Robespierre's mindset, limited for full causes)",
            keywords: ["overall", "cross-reference", "highly useful", "wider evidence", "limited", "however"],
          },
        ],
        commonError: "Dismissing the speech as “biased so useless” — a biased speech by Robespierre is prime evidence of how he justified emergency rule.",
        difficulty: "core",
        guideRef: "radical-revolution",
        hints: [
          "Apply NOP: who spoke these words, to which audience, and for what purpose?",
          "Explain what the word “justice” tells us about Robespierre's mindset.",
          "Name key causes of the Terror that the short extract does NOT mention (war, Vendée, shortages).",
          "Conclude with “useful for what?” — strong for ideas, incomplete for all causes.",
        ],
        strategy: "Ask “useful for what?”",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q08",
        question: "Explain why the Directory (1795–99) failed to keep control of France and how this enabled Napoleon Bonaparte to seize power. (4 marks)",
        marks: 4,
        modelAnswer:
          "Created after Robespierre's fall, the Directory consisted of five Directors and a two-chamber parliament with voting limited by property again, which made it unpopular and politically unstable. Unable to win broad support or steady government, it relied increasingly on the army to keep order. Meanwhile, Napoleon Bonaparte had become a national hero through his military victories in Italy (1796–97), and exhausted citizens longed for stability and protection of revolutionary gains like peasants' land. This weakness gave Napoleon his opening: on 9 November 1799 he overthrew the Directory in a military coup d'état and took power as First Consul.",
        markScheme: [
          {
            point: "Explains the Directory's unpopularity and instability (five Directors, two-chamber parliament, property voting restored)",
            keywords: ["five directors", "two-chamber", "property", "unpopular", "unstable"],
          },
          {
            point: "Explains the Directory's growing reliance on the army",
            keywords: ["relied", "army", "military", "keep order"],
          },
          {
            point: "Explains Napoleon's appeal (hero from 1796–97 Italian victories; offered stability and protection for gains like land)",
            keywords: ["italy", "1796", "hero", "stability", "victories", "land"],
          },
          {
            point: "Links weakness to the coup d'état of 9 November 1799 making him First Consul",
            keywords: ["9 november 1799", "coup", "first consul", "1799", "overthrew"],
          },
        ],
        commonError: "Jumping straight from Robespierre's execution in 1794 to Napoleon's coup in 1799 without explaining the five years of the Directory in between.",
        difficulty: "challenge",
        guideRef: "napoleon",
        hints: [
          "Describe what the Directory looked like and why it struggled to keep support.",
          "Which institution did it depend on more and more between 1795 and 1799?",
          "Why was Napoleon famous by 1799, and what date did he launch his coup?",
          "Link the Directory's weakness directly to why people accepted Napoleon as First Consul.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q09",
        question: "“The Napoleonic Code of 1804 was Napoleon's greatest achievement, yet it also revealed the limits of revolutionary equality.” How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "I strongly agree with both halves of this judgement. The Civil Code of 1804 was Napoleon's most lasting work because it gave France one clear, uniform set of laws guaranteeing equality before the law for men, property rights and religious freedom, confirming that feudal privilege by birth would never return. Furthermore, Napoleon's armies carried the Code across Europe, abolishing feudal privileges in conquered lands and shaping modern civil law in Europe and Latin America. However, the Code sharply exposed the limits of equality for women: Article 213 declared that wives owed obedience to their husbands, married women needed a husband's permission to manage property or sign contracts, and divorce became much harder, especially for wives. Alongside Napoleon's restoration of slavery in 1802 and censorship of newspapers, this proves his equality had clear boundaries. Overall, the Code truly was his greatest lasting achievement for male civil equality and modern law, yet its treatment of married women shows revolutionary equality remained incomplete.",
        markScheme: [
          {
            point: "Explains the Code's core achievements in France (one uniform law, equality before the law for men, property rights, religious freedom, no return of feudal privilege)",
            keywords: ["uniform", "property", "religious freedom", "feudal", "equality before the law"],
          },
          {
            point: "Explains wider European/long-term impact (spread by armies across Europe, ended feudalism abroad, influenced civil law globally)",
            keywords: ["europe", "armies", "conquered", "latin america", "lasting", "shaped"],
          },
          {
            point: "Explains how the Code limited women's equality (Article 213 obedience, husband's permission for property/contracts, divorce harder for wives)",
            keywords: ["article 213", "obedience", "permission", "contracts", "divorce", "subordinate"],
          },
          {
            point: "Places the Code in wider context of Napoleon's limits (e.g. slavery restored 1802, censorship, plebiscites)",
            keywords: ["slavery", "1802", "censorship", "newspapers", "plebiscites"],
          },
          {
            point: "Reaches a clear, supported overall judgement weighing both parts of the statement",
            keywords: ["overall", "strongly agree", "incomplete", "boundaries", "however"],
          },
        ],
        commonError: "Claiming the Napoleonic Code banned divorce completely or brought back noble privileges — divorce was restricted rather than totally banned, and noble feudal privileges stayed abolished.",
        difficulty: "challenge",
        guideRef: "napoleon",
        hints: [
          "First explain what the 1804 Civil Code kept and spread across France and Europe.",
          "Then examine Article 213, married women's property rights and divorce.",
          "Mention one wider limit outside the Code (such as slavery in 1802 or press censorship).",
          "End with a balanced judgement addressing BOTH “greatest achievement” and “limits of equality”.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "french-revolution-p3-q10",
        question:
          "“Between 1789 and 1815, the French Revolution achieved lasting change for peasants and religious minorities, but mostly continuity or reversal for poorer men, women and enslaved people.” How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "I largely agree, though there was one major colonial exception. For peasants, change was deep and permanent: feudal dues and the tithe were abolished between 1789 and 1793, peasants kept the Church land they bought, and feudal burdens never came back. Religious minorities also experienced lasting change: Protestants gained full civil rights in December 1789 and kept them, while Jews became full citizens by 1791 and retained citizenship, though with some restrictions under Napoleon. By contrast, gains for poorer men were reversed: after brief near-universal male voting in 1792, the Directory restored property qualifications in 1795 and Napoleon's plebiscites offered little real choice. For women there was mostly continuity and even legal reversal, as divorce was allowed in 1792 but clubs were banned in 1793, women gained no vote until 1944, and the 1804 Code forced wives to obey husbands. For enslaved people, abolition in February 1794 was reversed when Napoleon restored slavery in 1802 (lasting in French colonies until 1848); however, the statement must be qualified because enslaved people in Saint-Domingue defeated Napoleon's army and won permanent freedom as independent Haiti on 1 January 1804. Overall, the statement accurately captures the uneven balance of change and continuity inside France by 1815, provided we remember Haiti's self-won exception and the lasting power of the Revolution's universal rights language.",
        markScheme: [
          {
            point: "Lasting change for peasants (feudal dues and tithe abolished 1789–93, Church land kept, never restored)",
            keywords: ["feudal dues", "tithe", "church land", "never came back", "never restored"],
          },
          {
            point: "Lasting change for religious minorities (Protestants Dec 1789; Jews citizens by 1791, kept with some restrictions under Napoleon)",
            keywords: ["protestants", "jews", "1791", "december 1789", "restrictions"],
          },
          {
            point: "Reversal for poorer men (1792 vote for almost all men reversed by Directory property rules 1795 and Napoleon's plebiscites)",
            keywords: ["1792", "directory", "property", "plebiscites", "1795"],
          },
          {
            point: "Continuity/reversal for women (divorce 1792, clubs banned 1793, 1804 Code obedience, no vote until 1944)",
            keywords: ["divorce", "clubs", "1793", "1944", "obey", "1804"],
          },
          {
            point: "Reversal AND key exception for enslaved people (abolished 1794, restored 1802, final abolition 1848 — BUT Haiti won independence 1804)",
            keywords: ["1794", "1802", "1848", "haiti", "saint-domingue", "1804"],
          },
          {
            point: "Reaches a nuanced, supported judgement qualifying the statement (agrees broadly for France, notes Haiti and long-term rights legacy)",
            keywords: ["overall", "largely agree", "qualified", "exception", "uneven", "universal"],
          },
        ],
        commonError: "Treating all enslaved people as having the same outcome by 1815 — slavery returned in French colonies like Guadeloupe, but Saint-Domingue won independence as Haiti in 1804.",
        difficulty: "challenge",
        guideRef: "revolution-change-and-continuity",
        hints: [
          "Work group by group: peasants, Protestants and Jews first, then poorer men, women and enslaved people.",
          "Include precise dates (1789, 1791, 1792, 1793, 1794, 1795, 1802, 1804, 1848, 1944) to prove change or reversal.",
          "Watch out for two subtle nuances: restrictions on Jews under Napoleon, and Haiti's 1804 independence.",
          "End with a clear judgement that explains how far you agree and what exception you must add.",
        ],
        strategy: "Look for change AND continuity",
      },
    ],
  },
  {
    id: "french-revolution-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "french-revolution-p4-q01",
        question: "Describe two contrasts between the privileges of the First and Second Estates and the burdens placed on the Third Estate before 1789. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, taxation fell almost entirely on status rather than wealth: the clergy (under 1%, paying only a voluntary “free gift”) and nobility (about 1.5–2%) were exempt from the *taille*, whereas the Third Estate (about 97%) paid the *taille*, the tithe to the Church, the *gabelle* salt tax and feudal dues. Second, the Second Estate collected feudal dues and held the top posts in the army, Church and government, while even wealthy Third Estate bourgeoisie were excluded from privilege and political voice.",
        markScheme: [
          {
            point: "Tax contrast: clergy/nobility exempt from the *taille* (Church paid voluntary free gift), while Third Estate (about 97%) paid taille, tithe, gabelle and feudal dues",
            keywords: ["taille", "exempt", "free gift", "gabelle", "tithe", "97"],
          },
          {
            point: "Opportunity/status contrast: nobility collected feudal dues and held top jobs in army/Church/government, while Third Estate (including rich bourgeoisie) lacked privilege and political voice",
            keywords: ["top jobs", "top posts", "bourgeoisie", "feudal dues", "army", "political voice"],
          },
        ],
        commonError: "Saying the clergy paid the tithe to the king — the Third Estate paid the tithe *to* the Church, while the Church paid only a voluntary “free gift”.",
        difficulty: "warmup",
        guideRef: "ancien-regime",
        hints: [
          "Make contrast 1 about taxes (naming specific taxes and exemptions).",
          "Make contrast 2 about jobs, feudal dues and political voice.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q02",
        question: "Describe two lasting everyday or political legacies of the French Revolution that remain influential in the modern world. (2 marks)",
        marks: 2,
        modelAnswer:
          "One legacy is the political language of “left” and “right”, which began with seating in the 1789 Assembly where reformers sat on the president's left and the king's supporters sat on his right. A second legacy is the metric system of metres and kilograms, introduced by revolutionary France to replace hundreds of inconsistent local weights and measures; other lasting legacies include Bastille Day (14 July), civil law codes inspired by the Napoleonic Code and human rights documents such as the 1948 Universal Declaration of Human Rights.",
        markScheme: [
          {
            point: "First accurate modern legacy from the guide (e.g. political “left” and “right” from 1789 Assembly seating)",
            keywords: ["left", "right", "seating", "assembly", "metric", "metres", "kilograms"],
          },
          {
            point: "Second distinct modern legacy (e.g. metric system, Bastille Day 14 July, Napoleonic Code influencing civil law, or 1948 Universal Declaration of Human Rights)",
            keywords: ["metric", "kilograms", "bastille day", "14 july", "napoleonic code", "universal declaration", "1948", "singapore"],
          },
        ],
        commonError: "Describing something temporary like the Directory or the Terror instead of a legacy that still exists in the modern world.",
        difficulty: "warmup",
        guideRef: "revolution-of-1789",
        hints: [
          "Think about how we label political parties today or how we measure length and weight.",
          "Give a clear link between the modern legacy and its revolutionary origin.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q03",
        question: "Explain how France's involvement in the American War of Independence (1778–83) weakened Louis XVI's position at home. (3 marks)",
        marks: 3,
        modelAnswer:
          "Financially, helping the American colonists defeat Britain was hugely expensive and forced the French crown to borrow heavily, so by 1788 about half of government spending went on paying debt interest. Ideologically, French soldiers such as the Marquis de Lafayette returned home inspired by liberty and having seen a people successfully throw off a king. These two effects linked together to weaken Louis XVI: crippling debt forced him to demand new taxes and summon the Estates-General at the very time subjects were newly confident about challenging absolute monarchy.",
        markScheme: [
          {
            point: "Explains financial damage (expensive war borrowing against Britain; by 1788 about half of spending went on debt interest)",
            keywords: ["borrow", "debt", "half", "interest", "1788", "britain", "expensive"],
          },
          {
            point: "Explains ideological impact (returning soldiers such as Lafayette brought home ideas of liberty and the example of throwing off a king)",
            keywords: ["lafayette", "soldiers", "liberty", "throw off", "example", "ideas"],
          },
          {
            point: "Links both impacts to Louis XVI's crisis in 1788–89 (forced tax crisis / Estates-General while ideas challenged absolute rule)",
            keywords: ["linked", "taxes", "estates-general", "challenging", "absolute", "weakened"],
          },
        ],
        commonError: "Only mentioning money or only mentioning ideas — the American war sits across *both* short-term debt and long-term ideas.",
        difficulty: "core",
        guideRef: "causes-of-the-revolution",
        hints: [
          "Split your answer into two tracks: money and ideas.",
          "Name one famous French volunteer who returned from America.",
          "Link the war's debt directly to the calling of the Estates-General.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q04",
        question: "Explain why the Women's March on Versailles (5–6 October 1789) was a turning point in the relationship between the king and the people of Paris. (3 marks)",
        marks: 3,
        modelAnswer:
          "Driven by soaring bread prices and food shortages, thousands of Parisian women marched to the Palace of Versailles to confront the king directly. Their immediate impact was dramatic: they forced Louis XVI and his family to leave Versailles and move permanently into Paris, to the Tuileries Palace. This marked a decisive turning point because the royal family was no longer isolated in a remote court; living under the watchful eyes and direct pressure of the Parisian crowd greatly weakened Louis's ability to resist further revolutionary change.",
        markScheme: [
          {
            point: "Explains the motive/action (thousands of Parisian women marched to Versailles over bread prices/shortages)",
            keywords: ["bread", "shortages", "thousands", "marched", "hunger"],
          },
          {
            point: "Explains the immediate physical change (forced Louis XVI and the royal family to relocate from Versailles to Paris / Tuileries Palace)",
            keywords: ["move", "relocate", "royal family", "tuileries", "left versailles", "leave versailles"],
          },
          {
            point: "Explains why it was a turning point in power (no longer isolated; under the eyes and pressure of the Parisian crowd)",
            keywords: ["eyes", "pressure", "isolated", "crowd", "resist", "control"],
          },
        ],
        commonError: "Writing that the Women's March won women the vote or immediately put Louis XVI on trial — women did not gain the vote until 1944, and Louis's trial came in December 1792.",
        difficulty: "core",
        guideRef: "revolution-of-1789",
        hints: [
          "Start with *why* the women marched in October 1789.",
          "State where the royal family had lived before October and where they lived afterwards.",
          "Explain how living in Paris changed the balance of power between king and crowd.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q05",
        question: "Explain why historians are careful when stating the death toll of the Reign of Terror (1793–94) and who its victims actually were. (3 marks)",
        marks: 3,
        modelAnswer:
          "Historians avoid claiming an exact death toll because records only cover official sentences: they estimate about 17,000 people were officially executed, often by guillotine. Many thousands more died in overcrowded prisons or were killed without any trial, especially in areas of civil war, so the full total was far higher and remains an estimate that historians still debate. Historians also correct the myth that most victims were nobles, since records show more than half of those officially executed were ordinary peasants and workers, while aristocrats were only a small minority.",
        markScheme: [
          {
            point: "Gives the careful official figure (about 17,000 official executions, rather than an exact total)",
            keywords: ["17,000", "17000", "official", "guillotine", "about"],
          },
          {
            point: "Explains why the full total is an estimate/debated (many thousands more died in prison or were killed without trial)",
            keywords: ["prison", "without trial", "without any trial", "estimate", "debated", "higher"],
          },
          {
            point: "Corrects the myth about victims (more than half were ordinary peasants and workers; nobles were a small minority)",
            keywords: ["peasants", "workers", "ordinary", "more than half", "minority", "myth"],
          },
        ],
        commonError: "Stating “exactly 17,000 nobles died by guillotine” — this makes two mistakes at once by treating an estimate as exact and repeating the myth that victims were mainly nobles.",
        difficulty: "core",
        guideRef: "radical-revolution",
        hints: [
          "Use the exact phrasing “about 17,000 official executions”.",
          "Explain what other deaths happened outside official courtrooms.",
          "Check the Known Misconceptions: were most victims aristocrats or ordinary people?",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q06",
        question: "Explain how the foreign war that began in April 1792 transformed France from a constitutional monarchy into a republic by September 1792. (4 marks)",
        marks: 4,
        modelAnswer:
          "In April 1792 France declared war on Austria, and Prussia soon joined Austria; early French defeats created panic over foreign invasion and worsened food shortages. Because Louis XVI had already destroyed trust in the Flight to Varennes and his queen Marie Antoinette was Austrian, many people suspected the royal family of helping enemies abroad. That fear exploded into direct action on 10 August 1792, when crowds stormed the Tuileries Palace and the king was imprisoned. A new assembly — the National Convention, elected by almost all adult men — then abolished the monarchy on 21 September 1792, and the Republic began the very next day.",
        markScheme: [
          {
            point: "Explains outbreak and wartime crisis (war declared on Austria April 1792, Prussia joined, early defeats and fear of invasion)",
            keywords: ["austria", "prussia", "defeats", "invasion", "shortages"],
          },
          {
            point: "Explains how war turned suspicion onto the king (enemies at home / distrust after Varennes / Austrian queen)",
            keywords: ["suspected", "varennes", "traitor", "marie antoinette", "enemies", "trust"],
          },
          {
            point: "Explains the decisive event of 10 August 1792 (crowds stormed the Tuileries Palace and imprisoned Louis XVI)",
            keywords: ["10 august", "tuileries", "imprisoned", "stormed"],
          },
          {
            point: "Explains the creation of the Republic (National Convention elected by almost all adult men abolished monarchy on 21 September, Republic began 22 September)",
            keywords: ["national convention", "21 september", "22 september", "abolished", "adult men"],
          },
        ],
        commonError: "Putting Louis XVI's execution before the declaration of the Republic — the monarchy was abolished in September 1792, four months before his execution in January 1793.",
        difficulty: "core",
        guideRef: "radical-revolution",
        hints: [
          "Follow the exact chain of dates: April 1792 → 10 August 1792 → 21–22 September 1792.",
          "Explain why military defeats made Parisians distrust Louis XVI specifically.",
          "Name both the palace stormed in August and the new assembly that met in September.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q07",
        question:
          "> “The husband owes protection to his wife; the wife owes obedience to her husband.” — Napoleonic Code, Article 213, 1804\n\nExplain what this extract reveals about Napoleon's attitude to equality, and explain one limitation of using this article alone to judge the Napoleonic Code. (4 marks)",
        marks: 4,
        modelAnswer:
          "The word “obedience” reveals that Napoleon did not believe in legal equality between men and women; instead, he placed wives under their husbands' legal authority. In practice, the Code reinforced this subordination by requiring married women to get their husband's permission to manage property or sign contracts, and by making divorce much harder, especially for wives. However, a major limitation of judging the Code from Article 213 alone is that it hides where Napoleon *did* preserve revolutionary equality: other articles created one uniform law for France, confirmed equality before the law for men, protected property and religious freedom, and ended feudal privileges even across conquered European lands. Therefore, Article 213 exposes gender inequality clearly, but historians need the wider Code to see why it was still a landmark for male civil equality.",
        markScheme: [
          {
            point: "Infers Napoleon's attitude from the extract (“obedience” shows wives made legally subordinate to husbands / inequality between men and women)",
            keywords: ["subordinate", "authority", "inequality", "obedience", "men and women"],
          },
          {
            point: "Adds precise detail on how the Code restricted women (husband's permission for property/contracts; divorce harder for wives)",
            keywords: ["permission", "property", "contracts", "divorce", "harder"],
          },
          {
            point: "Explains the limitation: Article 213 alone ignores the gains kept elsewhere in the Code (uniform law, equality before the law for men, religious freedom, end of feudal privilege, spread in Europe)",
            keywords: ["uniform", "religious freedom", "feudal", "europe", "equality before the law", "hides", "ignores"],
          },
          {
            point: "Summarises the balanced view (useful for gender inequality, incomplete for judging the Code as a whole)",
            keywords: ["therefore", "wider code", "landmark", "overall", "incomplete", "however"],
          },
        ],
        commonError: "Concluding from Article 213 that the entire Napoleonic Code reversed every revolutionary gain — in fact, it permanently entrenched legal equality for men and ended feudalism.",
        difficulty: "core",
        guideRef: "napoleon",
        hints: [
          "Start with an inference from the key word “obedience”.",
          "Back up your inference with two concrete rules from the 1804 Code about married women.",
          "Then zoom out: what important parts of the Civil Code are missing if you only read Article 213?",
        ],
        strategy: "Ask “useful for what?”",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q08",
        question: "Explain why the Reign of Terror came to an end in July 1794 rather than continuing indefinitely. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, the wartime emergency that had originally justified extreme measures began to fade: French military victories by June 1794, such as at Fleurus, reduced the threat of foreign invasion, making harsh terror seem less necessary. Second, fear spread inside the government itself, as deputies in the National Convention worried that under sweeping laws like the Law of Suspects they could be arrested and guillotined next. Acting to save themselves, the Convention turned against Robespierre, arresting him on 27 July 1794 and executing him by guillotine the next day. With its leading voice gone, the Terror wound down and was replaced in 1795 by the more conservative Directory.",
        markScheme: [
          {
            point: "Explains the easing military threat (French victories by June 1794, e.g. Fleurus, reduced fear of invasion so emergency rule seemed less needed)",
            keywords: ["victories", "fleurus", "june 1794", "invasion", "less necessary", "eased"],
          },
          {
            point: "Explains fear among Convention deputies (feared they themselves could be arrested/executed next)",
            keywords: ["convention", "deputies", "next", "feared", "save themselves"],
          },
          {
            point: "Gives precise details of Robespierre's fall (arrested 27 July 1794, guillotined 28 July 1794)",
            keywords: ["robespierre", "27 july", "28 july", "arrested", "guillotined", "next day"],
          },
          {
            point: "Explains the political outcome (Terror wound down, followed by the Directory in 1795)",
            keywords: ["wound down", "directory", "1795", "replaced", "conservative"],
          },
        ],
        commonError: "Claiming that Napoleon overthrew Robespierre or that Louis XVI stopped the Terror — Louis XVI was already dead (January 1793) and Napoleon's coup came five years later (November 1799).",
        difficulty: "challenge",
        guideRef: "radical-revolution",
        hints: [
          "Think of one reason from the battlefield (June 1794) and one reason inside the National Convention.",
          "Who had the legal power to arrest Robespierre, and why did they feel personally threatened?",
          "Include the exact July 1794 dates and what replaced emergency rule afterwards.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q09",
        question:
          "“Napoleon survived in power for fifteen years mainly because he offered the French people order and stability, not because he used censorship and police control.” How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "I partly agree, because consent and stability were vital to Napoleon's appeal, though police control was equally essential to keeping critics quiet. After a decade of upheaval, the Terror and the unstable Directory, Napoleon won broad acceptance by providing order, military glory from campaigns such as Italy (1796–97), and security for core revolutionary gains: peasants kept Church land under the 1801 Concordat, feudal dues never returned, and the 1804 Code guaranteed equality before the law for men and careers open to talent. However, repression also played a major role in sustaining his rule: in 1800 he closed most Paris newspapers, relied on a powerful police ministry, left elected assemblies with little real power, and stage-managed public-register plebiscites (with 1800 results inflated by his brother Lucien). The two methods worked together: protecting land and legal equality satisfied the majority, while censorship and police silenced political opponents who still wanted liberty; notably, once military victory finally collapsed at Waterloo in 1815, his regime fell. Overall, offering order and protecting revolutionary gains was the foundation of his fifteen-year survival, while censorship and police control protected that foundation from challenge.",
        markScheme: [
          {
            point: "Explains the case for order/stability/consent (ended upheaval of Directory, military prestige from Italy, Concordat 1801 protected peasants' Church land, Code kept equality for men and careers open to talent)",
            keywords: ["directory", "italy", "concordat", "church land", "talent", "code", "feudal"],
          },
          {
            point: "Explains the case for repression/control (closed most Paris newspapers in 1800, powerful police ministry, weak assemblies, public-register plebiscites / Lucien inflating 1800 figures)",
            keywords: ["newspapers", "1800", "police ministry", "plebiscites", "lucien", "public"],
          },
          {
            point: "Links consent and control (security won over the majority while repression silenced critics demanding liberty)",
            keywords: ["worked together", "majority", "silenced", "liberty", "opponents"],
          },
          {
            point: "Notes the limit/condition of his survival (military success mattered too — fell after Waterloo in 1815)",
            keywords: ["waterloo", "1815", "defeat", "collapsed", "victory"],
          },
          {
            point: "Reaches a supported overall judgement weighing “mainly”",
            keywords: ["overall", "partly agree", "foundation", "equally", "judgement"],
          },
        ],
        commonError: "Writing a one-sided answer that either praises Napoleon's reforms or only lists his dictatorship methods without weighing how both kept him in power.",
        difficulty: "challenge",
        guideRef: "napoleon",
        hints: [
          "Paragraph 1: why did peasants, Catholics and ambitious men willingly accept Napoleon?",
          "Paragraph 2: how did censorship, the police ministry and public plebiscites stop opposition?",
          "Think about what happened when military victory ran out in 1815.",
          "Finish with a clear judgement on whether order or control mattered more, and why.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "french-revolution-p4-q10",
        question:
          "“The ideas of the 1789 Declaration of the Rights of Man were more revolutionary in the long term than in their immediate effects between 1789 and 1815.” How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "I largely agree, although the immediate effects between 1789 and 1815 should not be underestimated. In the short term, the Declaration helped transform French society permanently for men: feudal privilege by birth ended for good, Protestants and Jews became full citizens by 1791, sovereignty was claimed for the nation rather than a Divine Right king, and Napoleon's 1804 Code preserved equality before the law for men across France and much of Europe. Yet between 1789 and 1815 many of the Declaration's promises were broken or narrowly applied: the Terror's Law of Suspects destroyed fair trial and presumption of innocence, Napoleon imposed censorship and plebiscites, women gained no vote until 1944 and were subordinated by the 1804 Code, and slavery was restored in 1802. What made the Declaration truly revolutionary in the long term was its universal language, which excluded groups could turn against lawmakers: Olympe de Gouges rewrote it in her 1791 *Declaration of the Rights of Woman*, enslaved people in Saint-Domingue fought for those principles to win Haitian independence in 1804, and later suffragettes used the same logic of equal rights. Over the following centuries its language directly inspired landmarks such as the 1948 Universal Declaration of Human Rights and modern constitutions declaring all persons equal before the law. Overall, while 1789–1815 destroyed privilege by birth for men, the Declaration's deepest revolutionary power lay in the long term, because its universal words outlived Terror, empire and exclusion.",
        markScheme: [
          {
            point: "Immediate revolutionary achievements (1789–1815: end of feudal privilege, Protestants/Jews citizens, national sovereignty, male equality before the law kept in 1804 Code)",
            keywords: ["feudal", "protestants", "jews", "sovereignty", "1804 code", "short term"],
          },
          {
            point: "Immediate limits and reversals (Terror / Law of Suspects broke fair trial; Napoleon's censorship/plebiscites; women excluded until 1944 / subordinated; slavery restored 1802)",
            keywords: ["suspects", "fair trial", "censorship", "1944", "1802", "subordinated"],
          },
          {
            point: "How excluded groups turned universal language against exclusion (Olympe de Gouges 1791; Saint-Domingue / Haiti 1804)",
            keywords: ["de gouges", "1791", "haiti", "saint-domingue", "1804", "universal"],
          },
          {
            point: "Long-term global legacy (suffragettes, 1948 Universal Declaration of Human Rights, modern constitutions / “all persons”)",
            keywords: ["suffragettes", "universal declaration", "1948", "all persons", "constitutions"],
          },
          {
            point: "Explicitly contrasts fragile short-term results with enduring long-term impact",
            keywords: ["outlived", "contrasts", "deepest", "following centuries", "setbacks", "while"],
          },
          {
            point: "Reaches a clear, well-supported judgement on “how far”",
            keywords: ["overall", "largely agree", "judgement", "power lay", "underestimated"],
          },
        ],
        commonError: "Writing only about 1789 and forgetting to trace either the reversals of 1793–1815 or the long-term global legacy (1804 Haiti, 1944 women's vote, 1948 Universal Declaration).",
        difficulty: "challenge",
        guideRef: "revolution-change-and-continuity",
        hints: [
          "Split your evidence into two time frames: immediate results (1789–1815) versus long-term legacy (19th–20th centuries).",
          "In 1789–1815, balance what DID change (feudalism ended, religious minorities, male legal equality) against what stalled or reversed (Terror, Napoleon, women, slavery).",
          "Explain *why* the Declaration's wording mattered later: universal language let excluded groups argue from its own principle.",
          "Include specific long-term milestones such as de Gouges (1791), Haiti (1804), women's suffrage and the 1948 Universal Declaration.",
        ],
        strategy: "Zoom out to the big picture",
      },
    ],
  },
];
