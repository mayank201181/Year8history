import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================== Written Paper 3
  {
    id: "democracy-rights-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "democracy-rights-p3-q01",
        question: "Describe two ways in which ancient Athens practised direct democracy from about 508 BC. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, after Cleisthenes' reforms, any adult male citizen could attend the Assembly to speak and vote personally on laws and major decisions rather than electing representatives. Second, Athens chose many officials and jurors by lot (random draw) so ordinary citizens had a fair chance to hold office; citizens could also vote to ostracise — exile for ten years — any man judged too powerful.",
        markScheme: [
          {
            point: "Describes direct participation in the Assembly (citizens spoke and voted on decisions themselves)",
            keywords: ["assembly", "speak", "themselves", "personally", "cleisthenes", "laws"],
          },
          {
            point: "Describes a second feature: officials/jurors chosen by lot OR ostracism (ten-year exile of a too-powerful man)",
            keywords: ["lot", "jurors", "officials", "ostracise", "ostracism", "exile", "ten years"],
          },
        ],
        commonError: "Describing who was excluded from voting instead of explaining how Athenian direct democracy actually worked.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: [
          "Think about what Athenian citizens actually did in the Assembly — did they elect MPs or vote themselves?",
          "Add a second concrete mechanism: choosing officials and jurors by lot, or ostracism.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q02",
        question: "Describe two limits that the Bill of Rights (1689) placed on the English monarch's power. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, the monarch could no longer raise taxes or suspend laws without Parliament's consent, ending practices such as Charles I's Ship Money and James II's suspension of laws. Second, the monarch was forbidden to keep a standing army in peacetime without Parliament's approval, while Parliament also secured free speech, frequent meetings and a ban on cruel and unusual punishments.",
        markScheme: [
          {
            point: "Identifies one specific 1689 limit (no taxes without Parliament's consent OR no suspending laws without Parliament)",
            keywords: ["taxes", "tax", "suspend", "suspending", "consent"],
          },
          {
            point: "Identifies a second specific 1689 limit (no peacetime standing army without Parliament, free speech/frequent Parliaments, or no cruel and unusual punishments)",
            keywords: ["standing army", "peacetime", "army", "free speech", "frequent", "cruel", "bail"],
          },
        ],
        commonError: "Claiming the Bill of Rights abolished the monarchy or gave ordinary people the vote — it created a constitutional monarchy and did not widen the franchise.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: [
          "Recall the big issues that had caused conflict under Charles I and James II: money, laws and soldiers.",
          "Name two exact conditions William and Mary accepted as the price of the crown.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q03",
        question: "Explain why medieval English kings summoned representatives to Parliament in the 13th century, and how this tied the vote to property. (3 marks)",
        marks: 3,
        modelAnswer:
          "Medieval kings summoned representatives because they urgently needed money, and raising taxes across the whole kingdom was much easier with the agreement of the wealthy groups who would actually pay. This began a bargain of taxes in return for a political voice: Simon de Montfort summoned knights from the shires and burgesses from the towns in 1265, and Edward I repeated this in his Model Parliament of 1295. Because Parliament grew out of taxing landowners and prosperous townsmen rather than consulting ordinary peasants, representation belonged to property rather than people — shown by the c. 1430 county rule restricting the vote to men owning freehold land worth at least 40 shillings a year, which lasted until 1832.",
        markScheme: [
          {
            point: "Explains the financial motive: kings needed money and taxing was easier with the consent of taxpayers",
            keywords: ["money", "taxes", "taxing", "agreement", "consent", "bargain"],
          },
          {
            point: "Gives precise 13th-century evidence of who was summoned (barons, knights, burgesses; 1265 and/or 1295)",
            keywords: ["knights", "burgesses", "1265", "1295", "de montfort", "model parliament", "townsmen"],
          },
          {
            point: "Explains why this tied the vote to property (represented property/status, not people; e.g. 40-shilling freehold rule from c. 1430 to 1832)",
            keywords: ["40 shillings", "freehold", "1430", "1832", "wealthy", "landowners", "status"],
          },
        ],
        commonError: "Describing what happened in 1265 and 1295 without explaining the money-for-a-voice bargain that tied voting rights to property for centuries.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: [
          "Ask 'who benefits?' — what did medieval kings want when they called wealthy men to Westminster?",
          "Include knights from the shires and burgesses from the towns (1265 / 1295).",
          "Finish by linking taxes on landowners to the 40-shilling freehold rule (c. 1430–1832).",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q04",
        question: "Explain why England's republic (1649–60) ended in the Restoration of the monarchy under Charles II. (3 marks)",
        marks: 3,
        modelAnswer:
          "After Charles I was executed on 30 January 1649, England became a republic called the Commonwealth, and from 1653 to 1658 the New Model Army general Oliver Cromwell ruled as Lord Protector. The republic failed to build a lasting legal settlement backed by broad consent; instead, it depended heavily on Cromwell's leadership and the support of the army. When Oliver Cromwell died in 1658 the republic broke down, leading England to bring back the monarchy under Charles II in 1660.",
        markScheme: [
          {
            point: "Identifies how the republic was governed (Commonwealth after 1649 execution; Oliver Cromwell as Lord Protector 1653–58)",
            keywords: ["commonwealth", "oliver cromwell", "lord protector", "1653", "1658", "executed"],
          },
          {
            point: "Explains the core structural weakness (depended on Cromwell and the army rather than a lasting agreed legal settlement)",
            keywords: ["army", "depended", "relied", "military", "settlement", "consent"],
          },
          {
            point: "Explains the immediate trigger for the Restoration (Cromwell's death in 1658 caused the republic to collapse, bringing Charles II back in 1660)",
            keywords: ["died", "death", "collapsed", "broke down", "1660", "returned"],
          },
        ],
        commonError: "Confusing Oliver Cromwell (1650s) with Thomas Cromwell (Henry VIII's minister in the 1530s), or thinking Charles I returned to the throne himself.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Recall who ruled England from 1653 to 1658 — make sure you get the first name right!",
          "What force held the republic together, and what happened after 1658?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q05",
        question: "Explain why the British Parliament abolished the slave trade in 1807 and slavery in most of the British Empire in 1833. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, abolitionists built a powerful mass campaign in Britain: figures such as Thomas Clarkson, MP William Wilberforce and the formerly enslaved writer Olaudah Equiano — whose autobiography exposed the horrors of slavery — organised huge petitions and boycotts of slave-grown sugar to pressure Parliament. Second, enslaved people themselves resisted directly: revolts such as the major uprising in Jamaica in 1831–32 raised the pressure and showed slavery was increasingly unstable and costly to police. Parliament first ended the buying, shipping and selling of enslaved Africans in 1807, before passing the Slavery Abolition Act of 1833 (in force from 1834) to end slavery in most of the Empire. However, passage in 1833 still involved a harsh compromise to win over slave-owning interests: £20 million compensation was paid to slave owners, and freed people were forced into unpaid apprenticeships until 1838.",
        markScheme: [
          {
            point: "Explains the public and parliamentary campaign in Britain (Wilberforce, Clarkson, Equiano; petitions and sugar boycotts)",
            keywords: ["wilberforce", "clarkson", "equiano", "petitions", "sugar", "boycotts", "boycott"],
          },
          {
            point: "Explains resistance by enslaved people raising pressure (e.g. Jamaica revolt 1831–32)",
            keywords: ["revolts", "revolt", "jamaica", "1831", "resistance", "uprising", "enslaved people"],
          },
          {
            point: "Clearly distinguishes the two Acts (1807 ended the trade; 1833 ended slavery itself, in force 1834)",
            keywords: ["shipping", "selling", "in force", "1834", "trade", "slavery abolition act"],
          },
          {
            point: "Explains the political compromise/limit that helped 1833 pass (£20 million to slave owners, unpaid apprenticeships to 1838)",
            keywords: ["£20 million", "20 million", "compensation", "owners", "apprenticeships", "1838"],
          },
        ],
        commonError: "Confusing the 1807 Act (which ended only the slave trade) with the 1833 Act (which abolished slavery), or mentioning only British MPs and ignoring resistance by enslaved people.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "Sort causes into two big forces: campaigning inside Britain AND resistance by enslaved people in the colonies.",
          "Name specific campaigners (Clarkson, Wilberforce, Equiano) and methods (petitions, sugar boycotts).",
          "Keep 1807 (trade) and 1833 (slavery) strictly separate, and mention the £20 million compensation and apprenticeships.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q06",
        question: "Explain how the Second Reform Act (1867), the Ballot Act (1872) and the Third Reform Act (1884) together changed voting in Britain. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, the 1867 Act widened the urban electorate by giving the vote to all male householders in towns, including many skilled working-class men, roughly doubling the electorate to about 16% of adults. Second, the 1872 Act introduced the secret ballot: although it did not raise the number of voters, it changed how elections worked by ending open voting, bribery and intimidation by landlords or employers. Third, the 1884 Act extended the householder vote into the countryside to rural workers such as farm labourers, so about 28% of adults — roughly two in three men — could now vote. Taken together, these three Acts show slow, gradual step-by-step widening driven partly by party competition, yet women remained completely excluded throughout the 19th century.",
        markScheme: [
          {
            point: "Explains what 1867 changed (urban male householders / skilled workers; electorate roughly doubled to about 16% of adults)",
            keywords: ["towns", "urban", "skilled", "doubled", "16%", "boroughs"],
          },
          {
            point: "Explains what 1872 changed (secret ballot ended open voting, bribery and intimidation, without adding new voters)",
            keywords: ["secret ballot", "bribery", "intimidation", "open voting", "how", "no change"],
          },
          {
            point: "Explains what 1884 changed (rural householders / countryside / farm labourers; about 28% of adults or two in three men)",
            keywords: ["countryside", "rural", "farm", "28%", "two in three"],
          },
          {
            point: "Judges the overall pattern (gradual step-by-step expansion for men, while women were still excluded)",
            keywords: ["gradual", "step", "women", "excluded", "party competition", "slow"],
          },
        ],
        commonError: "Writing that 'everyone could vote' by 1884 or forgetting that the 1872 Ballot Act changed how people voted rather than increasing voter numbers.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Deal with each Act clearly: towns (1867), secret voting (1872), countryside (1884).",
          "Use approximate shares (~16% in 1867, ~28% or two in three men in 1884) instead of saying 'everyone'.",
          "Finish with a sentence summing up the overall pattern of change AND continuity (who was still left out?).",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q07",
        question: "Explain why the Universal Declaration of Human Rights (1948) mattered even though it was not legally binding. (4 marks)",
        marks: 4,
        modelAnswer:
          "Because the UDHR was a declaration rather than a binding treaty, no court in 1948 could punish governments that broke it, and colonial empires and racial segregation continued. Even so, it mattered first because its 30 articles set a global standard claiming rights for every human being simply for being human, unlike earlier national documents such as 1689, 1776 or 1789. Second, campaigners used the UDHR's language to expose the gap between governments' promises and reality — helping drive the US civil rights movement (leading to the 1964 Civil Rights Act and 1965 Voting Rights Act) and the long struggle that ended apartheid in South Africa in 1994. Finally, it provided the foundation for later binding treaties and courts, such as the European Convention on Human Rights (1950) and the UN covenants of 1966, which gave many of its rights real legal force.",
        markScheme: [
          {
            point: "Explains the weakness accurately (declaration, not a binding treaty; no court could enforce it in 1948)",
            keywords: ["declaration", "treaty", "court", "punish", "enforce"],
          },
          {
            point: "Explains its power as a universal global standard (30 articles for every human being, beyond any single nation)",
            keywords: ["standard", "30 articles", "universal", "every human", "global", "single nation"],
          },
          {
            point: "Explains how campaigners used it against the gap between promise and practice (US civil rights and/or anti-apartheid)",
            keywords: ["campaigners", "civil rights", "apartheid", "gap", "promise", "1964", "1965", "1994"],
          },
          {
            point: "Explains its influence on later binding treaties and courts (e.g. 1950 European Convention, 1966 UN covenants)",
            keywords: ["1950", "european convention", "1966", "covenants", "legal force", "later treaties"],
          },
        ],
        commonError: "Assuming the UDHR was either an enforceable world law or completely pointless because it was non-binding — you must explain how a non-binding standard still created real change.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "Start by stating clearly what 'not legally binding' meant in 1948.",
          "Think about how campaigners in the USA and South Africa could use a global standard against governments.",
          "Include later treaties and courts (1950 European Convention, 1966 UN covenants) that turned ideals into law.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q08",
        question: "Describe how representation in Singapore changed step by step between the first elections of 1948 and full internal self-government in 1959. (4 marks)",
        marks: 4,
        modelAnswer:
          "Representation began cautiously on 20 March 1948, when only 6 seats in the colonial Legislative Council were elected — leaving officials and nominated members in the majority — and only British subjects who registered (about 22,000 people, including women from the start) could vote. On 2 April 1955, the Rendel Constitution widened representation sharply: 25 of 32 seats in a new Legislative Assembly were elected, automatic voter registration lifted the roll to about 300,000, and David Marshall became Chief Minister, though Britain kept defence, foreign affairs and internal security. A 1957 citizenship law then allowed many residents born in China, India, Malaya and elsewhere to become Singapore citizens, expanding the electorate to roughly 590,000. Finally, on 30 May 1959, all 51 Assembly seats were elected with compulsory voting and Lee Kuan Yew became the first Prime Minister running internal affairs, although Britain still retained defence and foreign affairs.",
        markScheme: [
          {
            point: "Describes 1948 accurately (6 elected seats in Legislative Council; British subjects registering; ~22,000; women could vote)",
            keywords: ["6 seats", "six seats", "legislative council", "22,000", "british subjects", "nominated"],
          },
          {
            point: "Describes 1955 accurately (Rendel Constitution; 25 of 32 seats elected; automatic registration ~300,000; David Marshall Chief Minister)",
            keywords: ["rendel", "25", "32", "automatic", "300,000", "marshall", "chief minister"],
          },
          {
            point: "Describes the 1957 citizenship change (~590,000 voters) and/or the expansion of who counted as a citizen",
            keywords: ["1957", "citizenship", "590,000", "china", "india", "malaya"],
          },
          {
            point: "Describes 1959 accurately (all 51 seats elected, compulsory voting, Lee Kuan Yew Prime Minister; Britain kept defence and foreign affairs)",
            keywords: ["51", "compulsory", "lee kuan yew", "prime minister", "defence", "foreign affairs"],
          },
        ],
        commonError: "Claiming Singapore became fully independent in 1959 — Britain still controlled defence and foreign affairs until merger (1963) and independence (9 August 1965).",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Use the sequence mnemonic: 6 seats (1948) → Rendel (1955) → citizenship law (1957) → self-rule (1959).",
          "Track BOTH how many seats were elected (6 → 25 of 32 → all 51) AND who could vote (~22,000 → ~300,000 → ~590,000).",
          "Note clearly what powers Britain still kept in 1959.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q09",
        question: "'Magna Carta (1215) was the beginning of democracy in England.' How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "In 1215 itself, there is strong evidence to disagree with this claim. King John sealed Magna Carta under pressure from rebellious barons, and its protections applied only to barons and 'free men' — excluding the majority of English people, who were unfree peasants (villeins). Moreover, the charter gave no one a vote and created no democratic Parliament. On the other hand, Magna Carta did establish vital principles that later grew in importance: Clause 12 stated that special taxes could not be raised without 'the common counsel of the realm', and Clause 39 guaranteed that no free man could be imprisoned without lawful judgement. Centuries later, MPs opposing Charles I and drafters of the 1689 Bill of Rights reinterpreted those clauses to limit royal power and defend the rule of law. Overall, I largely disagree that it was democracy in 1215, yet it was an important starting point for limiting the monarch — a foundation that later generations turned towards representative government.",
        markScheme: [
          {
            point: "Challenges the statement: Magna Carta mainly protected barons and 'free men', excluding most unfree peasants (villeins)",
            keywords: ["barons", "free men", "villeins", "peasants", "unfree"],
          },
          {
            point: "Challenges the statement: it gave no one the vote and did not create a democratic government in 1215",
            keywords: ["no vote", "no one a vote", "not democratic", "king john", "rebellious"],
          },
          {
            point: "Supports long-term significance with exact clauses: Clause 12 (common counsel for taxes) and/or Clause 39 (lawful judgement)",
            keywords: ["clause 12", "common counsel", "clause 39", "lawful judgement", "imprisoned", "special taxes"],
          },
          {
            point: "Explains how its importance grew later through reinterpretation (e.g. MPs vs Charles I, Bill of Rights 1689)",
            keywords: ["reinterpreted", "later", "charles i", "1689", "bill of rights", "rule of law"],
          },
          {
            point: "Reaches a clear, supported overall judgement weighing 1215 reality against long-term legacy",
            keywords: ["overall", "disagree", "partly", "foundation", "starting point", "however"],
          },
        ],
        commonError: "Agreeing completely that Magna Carta gave ordinary medieval people democratic rights — in 1215 most peasants were unfree villeins and nobody gained a vote.",
        difficulty: "challenge",
        guideRef: "early-democracy",
        hints: [
          "Separate what Magna Carta actually did in 1215 from how later generations reinterpreted it.",
          "Ask 'who benefits?' in 1215 — who were 'free men', and who were villeins?",
          "Quote or cite Clause 12 and Clause 39 when evaluating the other side of the argument.",
          "Finish with a clear judgement on 'how far' you agree.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "democracy-rights-p3-q10",
        question:
          "Read the source below:\n\n> “All human beings are born free and equal in dignity and rights.” — Universal Declaration of Human Rights, Article 1, 10 December 1948\n\nExplain how far this article shows **change** and how far it shows **continuity** compared with the rights declarations of 1776 and 1789. (5 marks)",
        marks: 5,
        modelAnswer:
          "The article clearly shows continuity in its core philosophy: its claim that people are 'born free and equal' directly echoes the French Declaration of the Rights of Man (1789), the US Declaration of Independence (1776), and John Locke's earlier idea of natural rights existing before any government. Yet it also marks two decisive changes. First, the phrase 'all human beings' — credited to the Indian delegate Hansa Mehta — replaced 'all men', explicitly including women who had been shut out in 1776 and 1789 (when Olympe de Gouges protested and was later executed). Second, unlike the national declarations of the USA and France, the UDHR was adopted by the United Nations to apply to every person worldwide, responding to the Nazi Holocaust's proof that states could strip rights by law. However, one painful continuity remained after 1948: just as slavery persisted after 1776, colonial rule, US segregation and South African apartheid survived after 1948 because the UDHR was not legally binding. Overall, Article 1 shows major change in *who* was promised rights, alongside continuity in both the natural-rights ideal and the ongoing gap between words and practice.",
        markScheme: [
          {
            point: "Identifies continuity in the natural-rights ideal (echoes 1776, 1789 and Locke's natural rights)",
            keywords: ["echoes", "locke", "natural rights", "1776", "1789", "philosophy"],
          },
          {
            point: "Explains change in inclusion of women ('all human beings' via Hansa Mehta vs 'all men' / exclusion of women like Olympe de Gouges)",
            keywords: ["hansa mehta", "mehta", "all men", "women", "de gouges", "replaced"],
          },
          {
            point: "Explains change in scope (global/universal UN standard for every person worldwide vs single-nation declarations after the Holocaust)",
            keywords: ["worldwide", "global", "united nations", "single", "national", "holocaust"],
          },
          {
            point: "Identifies continuity in the gap between promise and practice (non-binding; colonies, US segregation, apartheid continued)",
            keywords: ["gap", "not legally binding", "segregation", "apartheid", "colonial", "colonies", "slavery"],
          },
          {
            point: "Reaches a balanced overall judgement on 'how far' it shows change vs continuity",
            keywords: ["overall", "however", "major change", "alongside", "both", "therefore"],
          },
        ],
        commonError: "Focusing only on what changed in 1948 (or only on similarities) instead of weighing both change AND continuity with precise evidence from 1776, 1789 and 1948.",
        difficulty: "challenge",
        guideRef: "human-rights-after-1945",
        hints: [
          "Compare the exact wording of 1948 ('all human beings') with 1776 and 1789 ('all men'). Who changed that phrase?",
          "Compare the *scope*: who did 1776 and 1789 speak for, versus who did the UN speak for in 1948?",
          "Now look for continuity: both in the underlying Enlightenment idea AND in the gap between promises and reality.",
          "End with a clear 'how far' judgement weighing change against continuity.",
        ],
        strategy: "Look for change AND continuity",
      },
    ],
  },
  // =========================================================== Written Paper 4
  {
    id: "democracy-rights-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "democracy-rights-p4-q01",
        question: "Describe two ways in which the US Constitution (1787) and Bill of Rights (1791) protected citizens' freedoms or limited government power. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, the US Constitution created an elected President and Congress built around Montesquieu's separation of powers, stopping any single ruler or branch from holding absolute authority. Second, the US Bill of Rights — the first ten amendments ratified in 1791 — explicitly protected individual freedoms such as freedom of speech, freedom of religion and the right to fair trials.",
        markScheme: [
          {
            point: "Describes how the Constitution limited government power (elected President and Congress; separation of powers)",
            keywords: ["president", "congress", "separation of powers", "montesquieu", "branches", "elected"],
          },
          {
            point: "Describes freedoms protected by the 1791 Bill of Rights / first ten amendments (speech, religion, fair trials)",
            keywords: ["ten amendments", "speech", "religion", "fair trials", "trials", "amendments"],
          },
        ],
        commonError: "Quoting 'all men are created equal' from the 1776 Declaration of Independence instead of describing the 1787 Constitution and 1791 Bill of Rights.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: [
          "Separate 1776 (the Declaration of Independence) from 1787–91 (the Constitution and first ten amendments).",
          "Name both a structural limit on power (separation of powers / elected branches) and specific individual freedoms.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q02",
        question: "Describe two specific rights set out in the articles of the Universal Declaration of Human Rights (1948). (2 marks)",
        marks: 2,
        modelAnswer:
          "One right is set out in Article 5, which forbids torture and cruel, inhuman or degrading treatment. A second right is Article 21, which guarantees the right to take part in government through genuine elections held by universal and equal suffrage and a secret vote (other valid rights include equality in dignity under Article 1, a fair public hearing under Article 10, freedom of expression, and rights to work and education).",
        markScheme: [
          {
            point: "Accurately describes one specific UDHR right (e.g. Article 1 equality, Article 5 no torture, Article 10 fair trial, Article 21 secret elections, or Articles 18–19/23/26)",
            keywords: ["torture", "cruel", "dignity", "fair", "independent court", "no discrimination"],
          },
          {
            point: "Accurately describes a second distinct UDHR right (e.g. Article 21 genuine secret elections, education, equal pay, expression, or another listed article)",
            keywords: ["article 21", "secret vote", "universal", "genuine elections", "education", "equal pay", "expression", "article 10"],
          },
        ],
        commonError: "Writing vague phrases like 'freedom' or 'being treated nicely' instead of describing specific UDHR articles accurately.",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: [
          "Pick two of the four key articles highlighted in the guide: Article 1, Article 5, Article 10 or Article 21.",
          "Describe clearly what each chosen article protects.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q03",
        question: "Explain one similarity and one difference between how power worked in ancient Athens (from c. 508 BC) and in the Roman Republic (from 509 BC). (3 marks)",
        marks: 3,
        modelAnswer:
          "One clear similarity is that neither state was ruled by a king and both excluded most residents from equal political power: in Athens only adult male citizens (around one in ten of the population, excluding women, enslaved people and foreign residents) could vote, while in Rome wealthy families dominated politics. The main difference was how citizens took part in government. Athens practised direct democracy after Cleisthenes' reforms, where any citizen could speak and vote personally in the Assembly and many officials and jurors were chosen by lot. By contrast, Rome was an elected republic — led by two consuls chosen each year and advised by the Senate — in which voting was weighted towards the rich rather than giving ordinary citizens an equal direct say.",
        markScheme: [
          {
            point: "Identifies a valid similarity with evidence (neither had a monarch and/or both kept most people out of equal power: women/enslaved/foreigners excluded in Athens; rich families dominated Rome)",
            keywords: ["no king", "neither", "excluded", "women", "enslaved", "wealthy", "dominated"],
          },
          {
            point: "Explains how Athens differed (direct democracy: Cleisthenes' reforms, citizens spoke and voted in the Assembly, officials/jurors chosen by lot)",
            keywords: ["direct", "assembly", "lot", "cleisthenes", "personally", "jurors"],
          },
          {
            point: "Explains how Rome differed (elected republic: two consuls each year, advised by the Senate, voting weighted towards the rich)",
            keywords: ["consuls", "senate", "weighted", "elected", "two consuls", "rich"],
          },
        ],
        commonError: "Treating the Roman Republic and Athenian democracy as identical, or describing each city separately without making a clear similarity and difference.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: [
          "Compare case studies by asking the same two questions of both: who was left out, and how were decisions made?",
          "Similarity: did either state have a king, and could everyone vote equally?",
          "Difference: contrast Athens' direct Assembly and lottery with Rome's consuls, Senate and wealth-weighted voting.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q04",
        question: "Explain two inequalities that still remained in Britain's voting system after the Representation of the People Act of 1918, and state when each was ended. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, women were not given the vote on the same terms as men in 1918: while all men could vote at 21, women had to be at least 30 and meet a property qualification (or be married to a man who did); this gender inequality was ended ten years later by the Equal Franchise Act of 1928. Second, plural voting survived, allowing university graduates and owners of business premises to cast a second vote, which meant some wealthier citizens had greater electoral weight than others; this inequality lasted until 1948, when 'one person, one vote' finally became the rule.",
        markScheme: [
          {
            point: "Explains the unequal voting rules for women in 1918 (aged 30+ with property qualification vs men at 21) and dates its end to 1928",
            keywords: ["30", "property", "1928", "equal franchise", "21"],
          },
          {
            point: "Explains plural voting (second vote for university graduates and business owners) and dates its end to 1948",
            keywords: ["plural", "second vote", "university", "business", "1948", "one person, one vote"],
          },
          {
            point: "Explains clearly why these rules created unequal political power (excluding younger/poorer women; giving some voters double weight)",
            keywords: ["unequal", "weight", "same terms", "excluded", "gender", "wealthier"],
          },
        ],
        commonError: "Thinking that 1918 gave all women the vote (confusing 1918 with 1928) or forgetting that plural voting continued until 1948.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Check 1918 vs 1928 first: which women were still left out in 1918?",
          "Look for hidden continuity even after 1928: did every voter have *one* vote?",
          "Give the exact ending year for each inequality (1928 and 1948).",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q05",
        question:
          "Explain how the relationship between the English monarch and Parliament changed between Charles I's Personal Rule (1629–40) and the accession of William and Mary (1689). (4 marks)",
        marks: 4,
        modelAnswer:
          "During his Personal Rule from 1629 to 1640, Charles I governed on the belief in the Divine Right of Kings — that monarchs answered only to God — ruling for eleven years without calling Parliament and raising taxes such as Ship Money without its consent. Only war with Scotland forced him to recall Parliament in 1640, and his attempt to arrest five MPs in January 1642 triggered civil war. By 1689 the balance of power had reversed dramatically: following Charles's execution (1649), the Commonwealth republic, the Restoration (1660) and James II's flight in the Glorious Revolution (1688), Parliament invited William and Mary to accept the throne on strict legal conditions in the Bill of Rights. Under this new constitutional monarchy, the monarch could not raise taxes, keep a peacetime standing army or suspend laws without Parliament's consent — meaning Parliament now set the legal rules under which the Crown governed.",
        markScheme: [
          {
            point: "Describes Crown dominance during the Personal Rule (Divine Right of Kings, eleven years without Parliament, Ship Money without consent)",
            keywords: ["divine right", "eleven years", "11 years", "ship money", "without consent", "god"],
          },
          {
            point: "Explains key turning steps between 1640 and 1688 (Scottish war recall, five MPs/Civil War, 1649 execution, 1688 Glorious Revolution / James II fled)",
            keywords: ["scotland", "civil war", "1649", "execution", "glorious revolution", "james ii"],
          },
          {
            point: "Explains the new legal limits set in 1689 (Bill of Rights conditions: no taxes, peacetime standing army or suspending laws without Parliament)",
            keywords: ["bill of rights", "standing army", "peacetime", "suspend", "conditions", "taxes"],
          },
          {
            point: "Summarises the structural change (from Divine Right / personal royal rule to constitutional monarchy where Parliament sets the rules)",
            keywords: ["constitutional monarchy", "balance", "reversed", "rules", "crown governed", "legal"],
          },
        ],
        commonError: "Narrating events between 1629 and 1689 without clearly contrasting how royal power worked *before* (Personal Rule) and *after* (Bill of Rights constitutional monarchy).",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Set out a clear 'before' picture (1629–40): what did Charles I believe, and how did he raise money?",
          "Briefly connect the turning steps (war with Scotland, Civil War, 1649, 1688) to the 'after' picture in 1689.",
          "Name exact conditions in the Bill of Rights and use the key term 'constitutional monarchy'.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q06",
        question: "Explain how enslaved people and women challenged the limits of the 'universal' rights promised in the age of revolutions (1776–1833). (4 marks)",
        marks: 4,
        modelAnswer:
          "Although the US Declaration (1776) and French Declaration (1789) used universal language, both left slavery intact and excluded women — yet excluded groups turned those very ideals against their rulers. Women challenged their exclusion directly: in 1791 the French writer Olympe de Gouges published the *Declaration of the Rights of Woman and of the Female Citizen*, demanding equal rights for women, though she was executed in 1793 and French women did not win the vote until 1944. Enslaved people forced the issue through both armed resistance and public testimony: the Haitian Revolution (1791–1804) overthrew slavery and founded the first state created by formerly enslaved people, while revolts such as in Jamaica (1831–32) and Olaudah Equiano's 1789 autobiography helped push Britain to abolish the slave trade (1807) and slavery in most of the Empire (1833). These challenges mattered because they proved that once rights were declared natural and universal, oppressed groups could claim them for themselves.",
        markScheme: [
          {
            point: "Explains how women challenged exclusion (Olympe de Gouges, 1791 *Declaration of the Rights of Woman*, executed 1793 / French vote 1944)",
            keywords: ["olympe de gouges", "de gouges", "1791", "rights of woman", "1793", "1944"],
          },
          {
            point: "Explains how enslaved people challenged slavery via the Haitian Revolution (1791–1804, first state founded by formerly enslaved people)",
            keywords: ["haitian", "haiti", "1804", "first state", "formerly enslaved"],
          },
          {
            point: "Includes British Empire abolition resistance/testimony (Olaudah Equiano's autobiography and/or Jamaica revolt 1831–32 -> 1807/1833)",
            keywords: ["equiano", "autobiography", "jamaica", "1831", "1807", "1833"],
          },
          {
            point: "Explains the bigger significance (turning universal/natural-rights words back against societies that excluded them)",
            keywords: ["natural", "claim", "ideals", "contradiction", "against", "because"],
          },
        ],
        commonError: "Discussing only enslaved people OR only women — the question explicitly asks about how BOTH groups challenged the limits of revolutionary rights.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "Make sure you include evidence for BOTH groups named in the prompt: women and enslaved people.",
          "For women: recall Olympe de Gouges (1791) and what happened to her in 1793.",
          "For enslaved people: include the Haitian Revolution (1791–1804), Equiano and the Jamaica revolt (1831–32).",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q07",
        question: "Explain the stated reasons why Singapore introduced three institutional changes between 1984 and 1991: NCMPs, GRCs and an elected President. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, Non-Constituency MPs (NCMPs) were introduced in 1984 to offer parliamentary seats to the best-performing losing opposition candidates, with the stated aim of guaranteeing that Parliament always includes some opposition members. Second, Group Representation Constituencies (GRCs) began in 1988, electing teams of MPs together with at least one member from a minority community (Malay, Indian or another minority) so as to guarantee multiracial representation. Third, a 1991 constitutional change created an elected President (first elected in 1993) with custodial powers, such as safeguarding the national reserves. Taken together, these reforms adapted Britain's inherited Westminster framework for an independent, multiracial city-state — and, like electoral rules in every democracy, historians describe their stated aims factually while noting that their effects remain debated.",
        markScheme: [
          {
            point: "Explains NCMPs (1984): seats offered to best-performing losing opposition candidates to guarantee opposition voices in Parliament",
            keywords: ["1984", "opposition", "losing", "best-performing", "non-constituency"],
          },
          {
            point: "Explains GRCs (1988): teams of MPs including at least one minority member (Malay/Indian/other) to guarantee multiracial representation",
            keywords: ["1988", "team", "teams", "minority", "multiracial", "malay", "indian"],
          },
          {
            point: "Explains the elected President (1991 change, first election 1993): custodial powers such as safeguarding national reserves",
            keywords: ["1991", "1993", "custodial", "reserves", "safeguarding", "national reserves"],
          },
          {
            point: "Maintains factual, neutral historical framing (designed for an independent multiracial city-state; adapted from Westminster; debated like all electoral systems)",
            keywords: ["multiracial city-state", "westminster", "debated", "adapted", "independent", "factually"],
          },
        ],
        commonError: "Swapping the purposes of NCMPs (opposition seats, 1984) and GRCs (minority representation, 1988), or giving one-sided political opinions instead of factual, neutral history.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Keep all three dates and stated purposes sharp: 1984 (NCMPs = opposition), 1988 (GRCs = minorities), 1991/1993 (President = custodial powers).",
          "Stay strictly factual and neutral — state the official reasons given and note that electoral rules are debated.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q08",
        question: "Explain why elections alone did not prevent the loss of human rights in Nazi Germany, and how the Nuremberg trials (1945–46) responded to that lesson. (4 marks)",
        marks: 4,
        modelAnswer:
          "Elections alone did not protect rights in Germany because Hitler was appointed legally after his party won more seats than any other, and his regime then used German laws step by step to strip Jewish people — along with Roma and Sinti people, disabled people and others — of their rights before murdering about six million Jews in the Holocaust. This demonstrated that a modern state can destroy every right legally, and that majority politics cannot be trusted to protect minorities without higher safeguards. The Nuremberg trials (1945–46) directly addressed that lesson by putting leading Nazis on trial for 'crimes against humanity', establishing that leaders are personally responsible for atrocities even when acting under their own country's laws. That principle directly underpinned the 1948 Universal Declaration of Human Rights, which placed basic rights above any single government.",
        markScheme: [
          {
            point: "Explains how the Nazis came to power legally (party won most seats in elections) and used laws to strip rights step by step",
            keywords: ["hitler", "legally", "laws", "most seats", "strip", "step by step"],
          },
          {
            point: "Gives precise evidence of the human cost (Holocaust: about six million Jews, Roma and Sinti, disabled people)",
            keywords: ["holocaust", "six million", "6 million", "jews", "roma", "sinti", "disabled"],
          },
          {
            point: "Explains how the Nuremberg trials responded (tried leading Nazis for 'crimes against humanity'; obeying national laws is no defence)",
            keywords: ["crimes against humanity", "personally", "responsible", "leading nazis", "defence", "obeying"],
          },
          {
            point: "Links the lesson to universal rights standing above any single government (1948 UDHR / limits on majorities)",
            keywords: ["above", "udhr", "1948", "minorities", "safeguards", "universal"],
          },
        ],
        commonError: "Describing the Holocaust without explaining the constitutional lesson (that the Nazis used legal power to strip rights) or failing to explain the legal principle set at Nuremberg.",
        difficulty: "challenge",
        guideRef: "human-rights-after-1945",
        hints: [
          "Focus on the shocking lesson of the 1930s: did Hitler destroy rights by ignoring laws, or by *using* laws?",
          "Include exact victim groups from the guide (about six million Jews, Roma and Sinti, disabled people).",
          "State the exact charge used at Nuremberg ('crimes against humanity') and why 'we obeyed German law' failed as a defence.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q09",
        question: "'The Representation of the People Act of 1918 was a more important turning point for British democracy than the Great Reform Act of 1832.' How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "There is a powerful case that 1918 was the greater turning point. Measured by scale, the 1918 Act produced the biggest jump in British history: the share of UK adults who could vote leaped from about 28% (after 1884) to about 74% at a single stroke, giving the vote to all men over 21 and finally breaking the male-only barrier by enfranchising women over 30 who met a property rule — paving the way for equal voting in 1928. On the other hand, 1832 has a strong claim to be the decisive starting point: although it only nudged the electorate from roughly 5% to 7% (£10 town householders) and explicitly excluded women as 'male persons', it abolished many rotten boroughs like Old Sarum, gave industrial cities such as Manchester and Birmingham MPs, and for the first time broke the ancient principle that the voting system could not be reformed — opening the door to 1867, 1884 and the Chartists. Overall, I largely agree with the statement: 1832 was a crucial turning point for *beginning* reform, yet 1918 was the more important turning point for *democracy*, because it transformed Britain from a minority male electorate into a mass electorate that included women for the first time.",
        markScheme: [
          {
            point: "Argues for 1918 using scale/numbers (leap from ~28% to ~74% of adults — biggest jump)",
            keywords: ["28%", "74%", "biggest", "jump", "leap", "all men"],
          },
          {
            point: "Argues for 1918 using inclusion of women (women 30+ with property broke male-only barrier; paved way for 1928)",
            keywords: ["women", "30", "1928", "male-only", "barrier", "equal"],
          },
          {
            point: "Argues for 1832 using concrete reforms and precedent (rotten boroughs like Old Sarum abolished, Manchester/Birmingham seats, first precedent for reform)",
            keywords: ["rotten boroughs", "old sarum", "manchester", "birmingham", "precedent", "door", "first"],
          },
          {
            point: "Notes the limits of 1832 (~5% to ~7%, £10 middle-class householders, excluded women via 'male persons')",
            keywords: ["5%", "7%", "£10", "male persons", "middle", "1867", "1884"],
          },
          {
            point: "Reaches a clear, criterion-based judgement weighing scale of democracy (1918) against starting precedent (1832)",
            keywords: ["overall", "agree", "however", "criterion", "mass", "because"],
          },
        ],
        commonError: "Describing 1832 and 1918 separately without comparing them against a clear test for 'turning point' (such as scale of change vs setting a precedent).",
        difficulty: "challenge",
        guideRef: "widening-the-vote",
        hints: [
          "Recall Section 4's 'Think deeper' question: is the biggest change (1918) always more important than the first breakthrough (1832)?",
          "Use exact approximate percentages: ~5% → ~7% in 1832 vs ~28% → ~74% in 1918.",
          "Include what changed AND what stayed limited in each Act.",
          "Finish with a clear judgement stating which criterion decides your answer.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "democracy-rights-p4-q10",
        question:
          "'Winning a representative parliament was only half the battle; protecting equal rights for everyone proved much harder.' How far do you agree? Use evidence from at least **two** periods or countries you have studied. (6 marks)",
        marks: 6,
        modelAnswer:
          "There is strong evidence across several periods to agree that securing equal rights took far longer than creating representative assemblies. In Britain, Parliament began taking shape in 1265 and 1295 and won decisive supremacy over the Crown in the 1689 Bill of Rights, yet it represented only a wealthy minority for centuries: working men waited until 1867–1918, women waited until 1928 for equal voting, and plural voting lasted until 1948. Similarly, in the age of revolutions, the United States created an elected Congress and Bill of Rights (1787–91) and France issued the Rights of Man (1789), yet slavery continued in the USA until 1865, French women waited until 1944 (after Olympe de Gouges was executed in 1793), and Black Americans needed the civil rights movement and the 1964–65 Acts to exercise equal rights; Nazi Germany even showed in the 1930s that legal elections could be used to destroy every human right. However, the statement should not downplay how hard winning representation itself was — Parliament fought a bloody civil war (1642–51) against Charles I before limiting the monarch. Furthermore, in some later contexts equality and representation advanced together far faster: in Singapore, women voted from the very first elections in 1948, the Assembly became fully elected within eleven years (1959), and GRCs (1988) were introduced with the stated aim of guaranteeing multiracial representation. Overall, I largely agree with the statement: across 2,500 years, setting up assemblies of the powerful happened repeatedly before ordinary citizens, women, enslaved people and minorities won equal rights, and protecting those rights required ongoing struggle and global standards like the 1948 UDHR.",
        markScheme: [
          {
            point: "Supports the statement using Britain (Parliaments 1265/1295 and 1689 Bill of Rights came long before equal votes for working men, women in 1928, or end of plural voting in 1948)",
            keywords: ["1689", "1265", "1295", "1928", "1948", "wealthy minority", "plural"],
          },
          {
            point: "Supports the statement using a second period/country (USA/France: 1776/1789/1791 vs slavery until 1865, women excluded / de Gouges 1793 / 1944, or US civil rights 1964–65 / apartheid 1994 / Nazi Germany)",
            keywords: ["1776", "1789", "1865", "1944", "de gouges", "civil rights", "apartheid", "nazi"],
          },
          {
            point: "Analyses why protecting equal rights was harder (representation often served property-owners/majorities, leaving excluded groups to fight for universal standards like UDHR)",
            keywords: ["excluded", "minorities", "udhr", "universal", "property", "struggle", "destroy"],
          },
          {
            point: "Challenges or complicates the statement: winning representative power itself was hard (e.g. English Civil War 1642–51, Charles I executed 1649, Glorious Revolution 1688)",
            keywords: ["civil war", "1642", "charles i", "hard", "bloody", "monarch"],
          },
          {
            point: "Adds contrasting/nuanced evidence (e.g. Singapore where women voted from 1948, fully elected Assembly by 1959, GRCs 1988 for multiracial representation)",
            keywords: ["singapore", "1959", "grc", "grcs", "1988", "multiracial", "faster"],
          },
          {
            point: "Reaches a sustained, balanced overall judgement explicitly weighing both threads (representation vs equality and rights)",
            keywords: ["overall", "largely agree", "partly agree", "however", "therefore", "because"],
          },
        ],
        commonError: "Writing about only one country or period, or telling a chronological story without comparing how hard it was to win representation versus how hard it was to secure equal rights.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "Remember the two big threads of the entire topic: **representation** (who gets a say) and **equality and rights** (who counts as 'the people').",
          "Pick at least two clear case studies — e.g. Britain (1689 vs 1928/1948) AND the USA/France (1776/1789 vs 1865/1944/1965).",
          "Challenge the quote too: was winning a representative parliament actually easy (think 1642–49), and did equality always lag centuries behind (compare Singapore 1948–59)?",
          "Close with a decisive overall judgement answering 'how far do you agree?'.",
        ],
        strategy: "Zoom out to the big picture",
      },
    ],
  },
];
