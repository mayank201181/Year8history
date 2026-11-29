import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================== PAPER 1
  {
    id: "democracy-rights-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "democracy-rights-m1-q01",
        question: "The word 'democracy' comes from two Greek words, *demos* and *kratos*. What do they mean together?",
        options: ["Rule by the best", "Rule by one man", "Power of the people", "Power of the wealthy"],
        answerIndex: 2,
        explanation:
          "*Demos* means 'the people' and *kratos* means 'power' or 'rule'. 'Rule by the best' is *aristocracy* (from *aristos*, best) — tempting because Athens was run by aristocrats before its democracy began.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: ["Think of 'demography' — the study of populations of people."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q02",
        question: "What was the 'Divine Right of Kings'?",
        options: [
          "The belief that kings are chosen by God and answer only to God",
          "A law saying kings must ask Parliament before raising taxes",
          "The Church's right to choose the next king",
          "The people's right to remove a king who ruled badly",
        ],
        answerIndex: 0,
        explanation:
          "Divine Right meant a monarch's power came from God, so no Parliament or people could judge him — Charles I believed this. A law making kings ask Parliament before taxing is almost the opposite idea: that is what the Bill of Rights imposed in 1689.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: ["'Divine' means 'from God'."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q03",
        question: "Which three natural rights did the philosopher John Locke say all people have?",
        options: [
          "Liberty, equality and fraternity",
          "Life, liberty and the pursuit of happiness",
          "Peace, order and good government",
          "Life, liberty and property",
        ],
        answerIndex: 3,
        explanation:
          "Locke named life, liberty and property. 'Life, liberty and the pursuit of happiness' is very close — but that is Thomas Jefferson's adaptation in the US Declaration of Independence (1776). 'Liberty, equality, fraternity' was a slogan of the French Revolution.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: ["Jefferson changed one of Locke's three words in 1776 — which one sounds like something you can own?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q04",
        question: "Before 1832, what was a 'rotten borough'?",
        options: [
          "A town whose MP had been convicted of bribery",
          "A constituency with very few voters that still elected MPs",
          "A new industrial town that had no MP",
          "A borough where the Chartists had won control",
        ],
        answerIndex: 1,
        explanation:
          "Rotten boroughs, such as Old Sarum, had almost no voters but still returned MPs, often chosen by a wealthy patron. A new industrial town with no MP (such as Manchester) was the opposite problem — the Great Reform Act of 1832 tackled both.",
        difficulty: "warmup",
        guideRef: "widening-the-vote",
        hints: ["Think of Old Sarum: an empty hill that elected two MPs."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q05",
        question: "Why did world leaders decide to write a Universal Declaration of Human Rights soon after 1945?",
        options: [
          "To make Germany pay for the war",
          "Because the war and the Holocaust showed a state could strip people of every right",
          "To create a world government with its own army",
          "Because the League of Nations had promised one in 1919",
        ],
        answerIndex: 1,
        explanation:
          "The Second World War and the Holocaust showed that a government could use its own laws to remove all rights, so the drafters wanted rights that belong to every human being. Making Germany pay is about reparations after the First World War (1919), not human rights after 1945.",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: ["What had just happened in Europe between 1939 and 1945?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q06",
        question: "What happened to Singapore on 9 August 1965?",
        options: [
          "Singapore joined Malaysia",
          "Singapore held its first elections",
          "Singapore gained full internal self-government",
          "Singapore became an independent, sovereign republic",
        ],
        answerIndex: 3,
        explanation:
          "9 August 1965 is Singapore's independence day (National Day). Joining Malaysia is the classic confusion: the merger was on 16 September 1963, less than two years earlier. The first elections were in 1948 and self-government came in 1959.",
        difficulty: "warmup",
        guideRef: "democracy-in-singapore",
        hints: ["What does Singapore celebrate every year on 9 August?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q07",
        question: "Why is Simon de Montfort's Parliament of 1265 often seen as an important step towards representation?",
        options: [
          "It was the first Parliament to include representatives of the towns as well as the shires",
          "It gave every adult man in England the right to vote",
          "It forced King John to seal Magna Carta",
          "It abolished the House of Lords",
        ],
        answerIndex: 0,
        explanation:
          "De Montfort summoned burgesses from the towns as well as knights from the shires — the first time townsmen sat in Parliament. Magna Carta is tempting, but it was sealed by King John fifty years earlier, in 1215; in 1265 the king was Henry III.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: ["Use the chronology: who was king in 1265, and when was Magna Carta?", "Who were the 'new' people summoned in 1265? Burgesses came from boroughs."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q08",
        question: "Why did Charles I recall Parliament in 1640, after eleven years of ruling without it?",
        options: [
          "Parliament's army had defeated him and forced him to",
          "He wanted Parliament to approve his marriage",
          "He needed money for a war with Scotland, and only Parliament could grant large taxes",
          "The Bill of Rights made it a legal requirement",
        ],
        answerIndex: 2,
        explanation:
          "War with Scotland cost far more than Charles could raise alone, and large taxes needed Parliament's consent — money was Parliament's lever. The Bill of Rights is an anachronism: it came in 1689, almost fifty years later. Parliament's army defeated Charles only in the Civil War of the 1640s.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: ["What could Parliament give a king that he could not easily get anywhere else?", "Spot the anachronisms: which options describe events after 1640?"],
        strategy: "Spot the anachronism",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q09",
        question:
          "> “Men are born and remain free and equal in rights. Social distinctions may be founded only upon the general good.” — Declaration of the Rights of Man and of the Citizen, Article 1, 26 August 1789\n\nWhat was this article mainly attacking?",
        options: [
          "Britain's rule over its American colonies",
          "The king's control of the army",
          "The Pope's power to appoint French bishops",
          "A society in which privileges, like those of nobles, depended on birth",
        ],
        answerIndex: 3,
        explanation:
          "'Born and remain … equal' and 'social distinctions … only upon the general good' attack the old system in which nobles and clergy had privileges such as tax exemptions. British rule over America is the wrong revolution — that was the target of the US Declaration of 1776.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: ["Focus on the phrase 'social distinctions'. Who had special status in France before 1789?", "Think of the three estates: clergy, nobles and everyone else."],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q10",
        question: "Which of these was NOT one of the six points of the People's Charter (1838)?",
        options: ["A secret ballot", "Votes for women", "Payment of MPs", "Annual elections for Parliament"],
        answerIndex: 1,
        explanation:
          "The Charter demanded votes for all men over 21. Some Chartists supported women's suffrage, but it was left out of the six points. A secret ballot, payment of MPs and annual elections were all on the list.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: ["Recall the six points with the mnemonic 'Very Sensible People Pay Equal Yearly'.", "The 'V' was votes for which group exactly?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q11",
        question:
          "Historians' rough estimates of the share of UK adults who could vote:\n\n| Year | 1832 | 1867 | 1884 | 1918 | 1928 |\n|---|---|---|---|---|---|\n| Share (about) | 7% | 16% | 28% | 74% | 97% |\n\nBetween which two dates did the share rise by the most?",
        options: ["1832 and 1867", "1867 and 1884", "1884 and 1918", "1918 and 1928"],
        answerIndex: 2,
        explanation:
          "From 28% to 74% is a rise of about 46 percentage points — the biggest jump, which is why 1918 is called a turning point. 1918 to 1928 (74% to 97%) is a rise of only about 23 points, even though 1928 brought equal votes for women.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: ["Work out each rise by subtracting.", "28 → 74 and 74 → 97: which gap is bigger?"],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q12",
        question: "The UDHR (1948) was a 'declaration', not a binding treaty. What did this mean in practice?",
        options: [
          "It set out standards, but no court could force governments to obey it",
          "Only countries that had fought Germany had to follow it",
          "It applied only to the 48 countries that voted for it",
          "Any country that abstained could cancel it",
        ],
        answerIndex: 0,
        explanation:
          "A declaration states principles but creates no court or punishment. It is tempting to think it bound only the 48 countries that voted for it — but it bound no one legally; its power lay in the standard it set, which later treaties and campaigners used.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: ["What is the difference between a promise and a law?", "Ask: if a government broke the UDHR in 1950, who could punish it?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q13",
        question: "Voting in Singapore has been compulsory since 1959. What happens to a registered voter who does not vote in an election?",
        options: [
          "They are sent to prison for a week",
          "Their name is removed from the register until they apply to be restored",
          "They lose their citizenship",
          "Nothing — the rule is no longer applied",
        ],
        answerIndex: 1,
        explanation:
          "A non-voter is struck off the register and must apply to be restored (with a small fee if they had no valid reason). Prison and loss of citizenship are far harsher than the real rule, and the rule is still applied today.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: ["The penalty is about the electoral register, not the courts.", "A person who misses the vote can't vote next time — unless they do what?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q14",
        question:
          "> “I think that the poorest he that is in England hath a life to live, as the greatest he; and therefore … every man that is to live under a government ought first by his own consent to put himself under that government.” — Colonel Thomas Rainsborough, Putney Debates, 1647\n\nWhat was Rainsborough arguing for, and what happened to the idea?",
        options: [
          "The Divine Right of Kings; restored with the monarchy in 1660",
          "Votes for women as well as men; achieved in 1928",
          "Votes for property-owners only; confirmed by the Bill of Rights in 1689",
          "Votes for poor men as well as rich; rejected then, achieved for all men only in 1918",
        ],
        answerIndex: 3,
        explanation:
          "Rainsborough says even 'the poorest he' should consent to government — votes for ordinary men, not just property-owners. His opponent Henry Ireton argued for a property qualification, and that view won: all men over 21 got the vote only in 1918. 'Votes for women' is tempting, but he says 'he' and 'every man'.",
        difficulty: "challenge",
        guideRef: "parliament-vs-crown",
        hints: [
          "Read the words carefully: who is 'the poorest he'?",
          "Is he talking about men, women, or both?",
          "When did Britain finally give the vote to all men, without a property rule?",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q15",
        question:
          "> “…regardless of race, language or religion, to build a democratic society based on justice and equality…” — National Pledge of Singapore, 1966\n\nWhich feature of Singapore's electoral system was introduced with the stated aim of guaranteeing that Parliament reflects this multiracial ideal?",
        options: [
          "Group Representation Constituencies (1988)",
          "Compulsory voting (1959)",
          "The Non-Constituency MP scheme (1984)",
          "Automatic registration of voters (1955)",
        ],
        answerIndex: 0,
        explanation:
          "In a GRC a team of MPs is elected together, and at least one must be from a minority community, to guarantee multiracial representation. The NCMP scheme is the tempting wrong answer: it was designed to guarantee some *opposition* members in Parliament, not minority members.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "The pledge is about race, language and religion. Which feature is about minorities?",
          "Two of the options are about who votes; two are about who sits in Parliament.",
          "NCMPs and GRCs have different purposes: one is about opposition, one is about minorities.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q16",
        question: "Why did medieval English kings summon barons, knights and wealthy townsmen to early Parliaments in the 13th century?",
        options: [
          "Because Clause 39 of Magna Carta required monarchs to hold annual elections for Parliament",
          "Because English kings wanted to copy the direct Assembly and lottery system of ancient Athens",
          "Because kings needed money, and taxing the realm was easier with taxpayers' consent",
          "Because kings wanted unfree peasants from every village to vote directly on new royal laws",
        ],
        answerIndex: 2,
        explanation:
          "Parliament grew out of a practical bargain: kings needed money, and collecting taxes across the realm was far easier with the consent of wealthy taxpayers such as barons, knights and burgesses. Clause 39 of Magna Carta is a common trap — it protected 'free men' from unlawful imprisonment and said nothing about elections.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: [
          "Ask 'who benefits?' — what did medieval kings urgently need when fighting wars?",
          "Think about the bargain at the root of representation in England: taxes in return for a voice.",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q17",
        question: "Which French Enlightenment writer promoted the 'separation of powers', an idea built into the US Constitution of 1787?",
        options: ["Montesquieu", "John Locke", "Olympe de Gouges", "Thomas Jefferson"],
        answerIndex: 0,
        explanation:
          "Montesquieu argued for dividing government power into separate branches so no ruler could become a tyrant, shaping the US Constitution's elected President, Congress and courts. John Locke is the tempting slip — he was English and is most famous for natural rights and government by consent rather than the separation of powers.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "Check the nationality in the question: this thinker was French, not English or American.",
          "His idea stops one branch of government holding all power at once.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q18",
        question: "Why did the Great Reform Act of 1832 disappoint working-class reformers and help trigger the Chartist movement in 1838?",
        options: [
          "It abolished Britain's secret ballot and forced voters to declare their votes aloud in public",
          "It gave the vote to rural farm labourers across the countryside while excluding middle-class townsmen",
          "It stripped the vote from every landowner who held freehold property worth 40 shillings a year",
          "Its £10 householder rule mainly enfranchised middle-class men, leaving most workers voteless",
        ],
        answerIndex: 3,
        explanation:
          "The 1832 Act raised the electorate from roughly 5% to only about 7% of adults by giving the vote to £10 town householders, shutting out most working-class men and sparking Chartism in 1838. Saying it gave farm labourers the vote confuses 1832 with the Third Reform Act of 1884, and the secret ballot did not arrive until 1872.",
        difficulty: "challenge",
        guideRef: "widening-the-vote",
        hints: [
          "Recall the classic misconception: did 1832 give working men the vote?",
          "Check the rough share of adults who could vote after 1832: about 7%.",
          "Who qualified under the £10 householder rule in towns?",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q19",
        question:
          "How did the Universal Declaration of Human Rights (1948) mark a major change from earlier rights documents such as the English Bill of Rights (1689) and the US Bill of Rights (1791)?",
        options: [
          "It created an international court that could immediately arrest leaders who broke its rules",
          "It claimed rights for every human being worldwide rather than for the citizens of a single nation",
          "It was the first document in history to mention fair trials or limits on cruel punishments",
          "It gave every adult in the world the legal right to vote at age 18",
        ],
        answerIndex: 1,
        explanation:
          "Earlier rights documents were written for one country, whereas the UDHR claimed universal rights for every human being regardless of national law. Thinking it set up an international court is a classic misconception — the UDHR was a non-binding declaration, not an enforceable law. Fair trials and bans on cruel punishments already existed in earlier documents like 1689 and 1791.",
        difficulty: "challenge",
        guideRef: "human-rights-after-1945",
        hints: [
          "Focus on the word 'Universal' in the title.",
          "Who was covered by the English Bill of Rights (1689) and the US Bill of Rights (1791)?",
          "Check for traps: did the 1948 declaration have its own enforcement court?",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m1-q20",
        question: "From about 1430 until 1832, what was the main qualification for voting in English county elections?",
        options: [
          "Renting a house in a town worth at least £10 a year",
          "Being an adult male citizen born to English parents, regardless of wealth",
          "Owning freehold land worth at least 40 shillings a year",
          "Holding a university degree or sitting as a bishop in the House of Lords",
        ],
        answerIndex: 2,
        explanation:
          "For roughly four hundred years from about 1430 to 1832, the county vote belonged to men owning freehold land worth at least 40 shillings a year, tying political power directly to property. Renting a £10 house in a town is the classic confusion — that was introduced for boroughs by the Great Reform Act of 1832.",
        difficulty: "challenge",
        guideRef: "early-democracy",
        hints: [
          "Notice the time span: four centuries of continuity before 1832.",
          "Was the county rule about renting a house in a town, or owning land?",
          "Recall the exact amount of annual value required for freehold land.",
        ],
        strategy: "Use precise evidence",
      },
    ],
  },
  // =========================================================== PAPER 2
  {
    id: "democracy-rights-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "democracy-rights-m2-q01",
        question: "Who could vote in the Assembly of ancient Athens?",
        options: [
          "Every adult who lived in Athens",
          "Adult male citizens",
          "Wealthy landowners, men and women",
          "Members of the Senate",
        ],
        answerIndex: 1,
        explanation:
          "Only adult male citizens — perhaps 30,000 people out of a population of around 250,000–300,000. Women, enslaved people and foreign residents were excluded. The Senate belongs to Rome, not Athens.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: ["Three big groups were excluded: women, enslaved people and foreigners."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q02",
        question: "Who was Olaudah Equiano?",
        options: [
          "The leader of the Haitian Revolution",
          "A French writer who demanded rights for women",
          "The MP who led the anti-slave-trade campaign in Parliament",
          "A formerly enslaved man whose autobiography helped the abolition campaign",
        ],
        answerIndex: 3,
        explanation:
          "Equiano, who had been enslaved as a child, bought his freedom and published his life story in 1789, which became powerful evidence for abolitionists. The MP who led the campaign in Parliament was William Wilberforce — a common mix-up.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: ["He was not an MP — he wrote from his own experience."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q03",
        question: "Which women gained the vote in UK parliamentary elections in 1918?",
        options: [
          "Women over 30 who met a property qualification",
          "All women over 21",
          "All women over 18",
          "Only women who had worked in munitions factories",
        ],
        answerIndex: 0,
        explanation:
          "In 1918 the vote went to women over 30 who met a property qualification (or were married to a man who did). All women over 21 is the classic slip — that came ten years later, with the Equal Franchise Act of 1928.",
        difficulty: "warmup",
        guideRef: "widening-the-vote",
        hints: ["1918 had an age limit AND a property rule for women. 1928 removed both."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q04",
        question: "What did Rosa Parks do in Montgomery, Alabama, in December 1955?",
        options: [
          "She led the March on Washington",
          "She was elected to the US Congress",
          "She refused to give up her bus seat to a white passenger, sparking a bus boycott",
          "She chaired the committee that drafted the UDHR",
        ],
        answerIndex: 2,
        explanation:
          "Her arrest on 1 December 1955 sparked the Montgomery bus boycott (1955–56). The March on Washington was in 1963 and is linked to Martin Luther King's 'I have a dream' speech; the UDHR committee was chaired by Eleanor Roosevelt.",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: ["The protest that followed lasted over a year and involved buses."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q05",
        question: "What was the Rendel Constitution, used for Singapore's 1955 election?",
        options: [
          "A constitution creating a Legislative Assembly in which most seats were elected",
          "The constitution of independent Singapore, written in 1965",
          "The agreement by which Singapore joined Malaysia",
          "A British law that suspended elections in Singapore",
        ],
        answerIndex: 0,
        explanation:
          "Following the Rendel Commission, the 1955 Legislative Assembly had 32 seats, 25 of them elected, and voters were registered automatically. It is not the independence constitution — that came a decade later, after 9 August 1965.",
        difficulty: "warmup",
        guideRef: "democracy-in-singapore",
        hints: ["It was used in 1955 — so it cannot be about events in 1963 or 1965."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q06",
        question: "What is a constitutional monarchy?",
        options: [
          "A system in which the monarch makes laws without Parliament",
          "A republic with an elected president",
          "A system in which the monarch reigns but must govern within laws made by Parliament",
          "A system in which the Church chooses the monarch",
        ],
        answerIndex: 2,
        explanation:
          "In a constitutional monarchy the monarch keeps the crown but is bound by laws made by Parliament — the settlement created by the Bill of Rights in 1689. A monarch who makes laws without Parliament is an absolute monarch, what Charles I and James II were accused of trying to be.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: ["A constitution is a set of rules. Who has to obey them in this system?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q07",
        question: "Which statement best describes a difference between Athenian democracy and Edward I's Parliament of 1295?",
        options: [
          "Athens was ruled by a king; the Parliament of 1295 abolished the monarchy",
          "Both were direct democracies in which every adult voted",
          "Athens chose officials by inheritance; Parliament chose them by lot",
          "In Athens citizens voted on decisions themselves; in 1295 a few men represented whole shires and towns",
        ],
        answerIndex: 3,
        explanation:
          "Athens was a direct democracy; the 1295 Parliament was representative — knights and burgesses spoke for their shires and towns. The option about lot and inheritance swaps things round: it was Athens that chose many officials by lot.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: ["Use the key terms: direct vs representative.", "In which system did ordinary citizens vote on decisions in person?"],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q08",
        question: "Which of these was a term of the Bill of Rights of 1689?",
        options: [
          "Parliament could put the monarch on trial",
          "The monarch could not keep a standing army in peacetime without Parliament's consent",
          "All adult men were given the vote",
          "Parliament had to elect a new monarch every seven years",
        ],
        answerIndex: 1,
        explanation:
          "The Bill of Rights banned a peacetime standing army, taxes and the suspending of laws without Parliament's consent. It did not widen the vote at all — only a small minority of wealthy men voted, and all men had to wait until 1918.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: ["The Bill of Rights limited the monarch's power over money, laws and armed force.", "Did 1689 change who could vote?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q09",
        question: "The Slavery Abolition Act of 1833 ended slavery in most of the British Empire. Which statement about it is accurate?",
        options: [
          "Formerly enslaved people received £20 million in compensation",
          "Slave owners received £20 million, and freed people had to work as unpaid 'apprentices' for several years",
          "It abolished the slave trade, which had continued until then",
          "It applied to the United States as well as British colonies",
        ],
        answerIndex: 1,
        explanation:
          "The £20 million went to slave owners for their 'lost property', not to the people who had been enslaved, and 'apprenticeship' kept freed people in unpaid work until 1838. The slave trade had already been abolished in 1807, so the option about the trade confuses two different Acts.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: ["Ask 'who benefits?' — who was the money paid to?", "Which earlier Act dealt with the slave trade?"],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q10",
        question: "Which group of men gained the vote from the Second Reform Act of 1867?",
        options: [
          "All men over 21",
          "Farm labourers in the countryside",
          "Only men who owned freehold land worth 40 shillings a year",
          "Male householders in the towns, including many skilled workers",
        ],
        answerIndex: 3,
        explanation:
          "1867 gave the vote to male householders in the boroughs (towns), roughly doubling the electorate. Farm labourers are the tempting slip — rural householders had to wait for the Third Reform Act of 1884. All men over 21 voted only from 1918.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: ["Sort the three 19th-century Acts: 1832 middle class, 1867 ___, 1884 countryside.", "1867 focused on the boroughs — towns and cities."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q11",
        question:
          "Article 21 of the UDHR says the will of the people 'shall be expressed in periodic and genuine elections which shall be by universal and equal suffrage and shall be held by secret vote'. Which earlier British reform does the phrase 'secret vote' echo?",
        options: ["The Ballot Act of 1872", "The Bill of Rights of 1689", "The Great Reform Act of 1832", "Clause 39 of Magna Carta"],
        answerIndex: 0,
        explanation:
          "The Ballot Act of 1872 introduced the secret ballot in Britain, one of the Chartists' six points. The Bill of Rights asked for 'free' elections, which is tempting — but it said nothing about voting in secret, and voting stayed public until 1872.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: ["Before this reform, people voted out loud in public.", "Which Chartist point became law in the 1870s?"],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q12",
        question: "Why was the Non-Constituency Member of Parliament (NCMP) scheme introduced in Singapore in 1984?",
        options: [
          "To give seats to MPs from minority communities",
          "To guarantee some opposition members in Parliament, even if few opposition candidates win",
          "To let unelected experts be nominated to Parliament",
          "To let Singaporeans living overseas elect their own MPs",
        ],
        answerIndex: 1,
        explanation:
          "NCMP seats are offered to the best-performing losing opposition candidates, so that Parliament always includes some opposition members. Guaranteeing minority MPs is the purpose of GRCs (1988); nominating unelected experts describes the separate Nominated MP scheme (1990).",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: ["'Non-constituency' means they did not win a constituency.", "So who would they be — winners or the best of the losing candidates?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q13",
        question: "In 1959 Singapore gained full internal self-government. Which powers did Britain keep?",
        options: [
          "Control of education and housing",
          "The right to choose the Prime Minister",
          "Control of defence and foreign affairs",
          "Control of all elections",
        ],
        answerIndex: 2,
        explanation:
          "Internal self-government meant Singapore's elected government ran domestic matters such as housing and education, while Britain kept defence and foreign affairs. The Prime Minister came from the elected Assembly — Lee Kuan Yew took office in June 1959.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: ["'Internal' self-government — so which matters were NOT internal?", "Think about armies and relations with other countries."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q14",
        question: "Why is the Haitian Revolution (1791–1804) significant in the history of rights?",
        options: [
          "Enslaved people freed themselves and founded a state, proving the excluded could claim 'universal' rights",
          "It was the first time a European country abolished the slave trade",
          "It inspired the US Declaration of Independence",
          "It created the first democracy in which women could vote",
        ],
        answerIndex: 0,
        explanation:
          "In Haiti (then the French colony of Saint-Domingue) enslaved people rose up, ended slavery and founded the first state created by formerly enslaved people. It cannot have inspired the US Declaration — that came first, in 1776, fifteen years before the revolt began.",
        difficulty: "challenge",
        guideRef: "age-of-revolutions",
        hints: [
          "Use the chronology: which events in the options happened before 1791?",
          "Who led the change in Haiti — politicians in Europe, or enslaved people themselves?",
          "Link it to the contradiction in the 1776 and 1789 declarations.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q15",
        question: "After the Equal Franchise Act of 1928 about 97% of UK adults could vote. Which inequality remained until 1948?",
        options: [
          "Women still had to be over 30 to vote",
          "Voting was still done in public",
          "Working-class men still needed to own property to vote",
          "University graduates and business owners could still have two votes",
        ],
        answerIndex: 3,
        explanation:
          "Plural voting let some people vote twice — once where they lived and once for a university or business premises — until the 1948 Act made it 'one person, one vote'. Women over 30 is wrong: the 1928 Act had already lowered women's voting age to 21.",
        difficulty: "challenge",
        guideRef: "widening-the-vote",
        hints: [
          "Continuity can hide inside change. Equal *access* to the vote is not the same as equal *weight* of votes.",
          "Which options were already fixed by 1872, 1918 or 1928?",
          "Think 'one person, one vote'.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q16",
        question: "What was 'Ship Money', which caused fierce anger during Charles I's Personal Rule (1629–40)?",
        options: [
          "A payment Parliament demanded from William of Orange before offering him the crown",
          "A tax Charles I raised without Parliament's consent while ruling alone for eleven years",
          "The £20 million compensation Parliament later paid to slave-ship owners",
          "A fine charged to MPs who refused to attend Parliament in London",
        ],
        answerIndex: 1,
        explanation:
          "During his Personal Rule (1629–40), Charles I raised Ship Money without calling Parliament, convincing many MPs that he was breaking old laws limiting royal taxation. Confusing it with the £20 million compensation mixes up two different centuries — that compensation was paid to slave owners under the 1833 Abolition Act.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Connect the dates 1629–40: Charles I was trying to fund his government without calling Parliament.",
          "What was the main issue at the heart of the clash between Crown and Parliament?",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q17",
        question: "Which right is set out in Article 5 of the Universal Declaration of Human Rights (1948)?",
        options: [
          "The right to take part in government through genuine elections held by secret vote",
          "The right to a fair and public hearing by an independent court",
          "Freedom from torture or cruel, inhuman or degrading treatment",
          "The principle that all human beings are born free and equal in dignity and rights",
        ],
        answerIndex: 2,
        explanation:
          "Article 5 states that no one shall be subjected to torture or to cruel, inhuman or degrading treatment. Mixing up the article numbers is an easy slip: equality in dignity and rights is Article 1, a fair public hearing is Article 10, and genuine secret elections are Article 21.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "Remember the four key articles highlighted in the guide: 1, 5, 10 and 21.",
          "Article 1 is equality and Article 21 is voting; Article 5 protects physical safety and human dignity.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q18",
        question: "Why do historians describe the Roman Republic (from 509 BC) as a republic rather than a democracy?",
        options: [
          "It had no king and elected officials, yet rich families dominated and voting was weighted towards the wealthy",
          "It had a hereditary monarch who ruled by Divine Right alongside an elected Senate",
          "Citizens voted directly on every law in a single Assembly where every vote counted equally",
          "Officials and jurors were chosen completely by lot from the poorest residents of Rome",
        ],
        answerIndex: 0,
        explanation:
          "A republic simply means a state without a monarch — Rome elected officials such as two consuls each year, advised by the Senate, yet wealthy families dominated and voting favoured the rich. Choosing officials by lot and voting directly in an Assembly are classic traps: both belong to ancient Athens, not Rome.",
        difficulty: "challenge",
        guideRef: "early-democracy",
        hints: [
          "Start with the definition of 'republic': does a republic have a king?",
          "Now ask who actually held power in Rome: ordinary citizens equally, or rich families?",
          "Watch out for features that actually belong to Athens.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q19",
        question:
          "Between 1948 and 1959 the number of registered voters in Singapore rose from about 22,000 to about 590,000. Which pair of changes best explains this dramatic growth in the electoral register?",
        options: [
          "Lowering the voting age from 21 to 18 and abolishing property qualifications for MPs",
          "Introducing Group Representation Constituencies and the Non-Constituency MP scheme",
          "Allowing women to vote for the first time in 1955 and merging with Malaysia",
          "Automatic voter registration in 1955 and a 1957 citizenship law allowing more residents to become citizens",
        ],
        answerIndex: 3,
        explanation:
          "Automatic registration under the 1955 Rendel Constitution lifted the register to about 300,000, and the 1957 citizenship law allowed many residents born in China, India, Malaya and elsewhere to become Singapore citizens, raising it to about 590,000 by 1959. Lowering the voting age to 18 is a classic error — Singapore's voting age stayed at 21 — and women could already vote in 1948.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "Check the dates: which options describe events in the 1960s or 1980s, after 1959?",
          "Did Singapore lower its voting age to 18, or exclude women in 1948?",
          "Think about how residents got onto the electoral roll and how non-British-subjects became citizens.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m2-q20",
        question: "How did ordinary people in Britain campaign to put pressure on Parliament to end the slave trade and slavery?",
        options: [
          "By marching on Westminster to present the Chartists' six-point petitions in 1807 and 1833",
          "By appealing to the United Nations Commission on Human Rights to punish British slave traders",
          "By organising mass petitions and sugar boycotts alongside resistance by enslaved people",
          "By refusing to pay Charles I's Ship Money until Parliament passed the Slavery Abolition Act",
        ],
        answerIndex: 2,
        explanation:
          "Abolitionists such as Thomas Clarkson, William Wilberforce and Olaudah Equiano mobilised mass petitions and boycotts of slave-grown sugar, while revolts by enslaved people such as in Jamaica (1831–32) heightened pressure on Parliament. The Chartists are an anachronism for 1807 — the People's Charter was published in 1838 — and the UN was founded in 1945.",
        difficulty: "challenge",
        guideRef: "age-of-revolutions",
        hints: [
          "Spot the anachronisms: when were the Chartists, the UN and Ship Money?",
          "How could ordinary consumers who could not vote still protest against plantation slavery?",
          "Remember that campaigning in Britain worked alongside resistance by enslaved people in the colonies.",
        ],
        strategy: "Spot the anachronism",
      },
    ],
  },
  // =========================================================== PAPER 3
  {
    id: "democracy-rights-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "democracy-rights-m3-q01",
        question: "In the Roman Republic, which officials were elected each year to lead the state?",
        options: ["Two emperors", "A king chosen by the Senate", "Two consuls", "Officials chosen by lot from all citizens"],
        answerIndex: 2,
        explanation:
          "Romans elected two consuls each year, so no single man held supreme power for long. Choosing officials by lot was an Athenian practice, and emperors came only after the Republic ended.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: ["The Romans had expelled their kings and did not want one man to rule — so how many leaders?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q02",
        question: "Who ruled England as Lord Protector from 1653 to 1658?",
        options: ["Oliver Cromwell", "Thomas Cromwell", "Charles II", "William of Orange"],
        answerIndex: 0,
        explanation:
          "Oliver Cromwell, the general of Parliament's New Model Army, ruled as Lord Protector until his death in 1658. Thomas Cromwell is the classic trap: he was Henry VIII's chief minister and was executed in 1540, more than a century earlier.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: ["Two famous Cromwells lived about 100 years apart. Which one was alive in the 1650s?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q03",
        question: "What was apartheid?",
        options: [
          "The Nazi plan to murder Europe's Jews",
          "South Africa's system of racial segregation and discrimination",
          "The US campaign for civil rights in the 1950s and 1960s",
          "The UN committee that drafted the UDHR",
        ],
        answerIndex: 1,
        explanation:
          "Apartheid ('apartness') was South Africa's system of racial segregation, introduced from 1948 and ended with the first all-race elections in 1994. The US civil rights movement fought segregation in America — a similar struggle, but a different country.",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: ["The word comes from Afrikaans and means 'apartness'."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q04",
        question: "Who became Singapore's first Prime Minister when it gained full internal self-government in 1959?",
        options: ["David Marshall", "Lim Yew Hock", "Yusof Ishak", "Lee Kuan Yew"],
        answerIndex: 3,
        explanation:
          "Lee Kuan Yew became Prime Minister in June 1959. David Marshall is the tempting answer, but he was Chief Minister (1955–56) under the Rendel Constitution, followed by Lim Yew Hock (1956–59). Yusof Ishak became head of state, and later Singapore's first President.",
        difficulty: "warmup",
        guideRef: "democracy-in-singapore",
        hints: ["Before 1959 the leader's title was 'Chief Minister', not 'Prime Minister'."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q05",
        question: "Why did reformers want a secret ballot, which Britain introduced in 1872?",
        options: [
          "So women could vote without their husbands knowing",
          "So votes could be counted faster",
          "So landlords and employers could not bribe or bully voters by watching how they voted",
          "So MPs could vote in Parliament without being named",
        ],
        answerIndex: 2,
        explanation:
          "Before 1872 people declared their vote in public, so a landlord or employer could punish a tenant or worker who voted the 'wrong' way, and bribes could be checked. The option about women is an anachronism: no women could vote in parliamentary elections until 1918.",
        difficulty: "warmup",
        guideRef: "widening-the-vote",
        hints: ["If everyone can see how you vote, who might put pressure on you?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q06",
        question: "What did the Act passed by the British Parliament in 1807 abolish?",
        options: [
          "The British slave trade — buying, shipping and selling enslaved Africans",
          "Slavery throughout the British Empire",
          "Slavery in the United States",
          "The 'apprenticeship' system for freed people",
        ],
        answerIndex: 0,
        explanation:
          "The 1807 Act ended the British slave trade, but people already enslaved in British colonies stayed enslaved. Abolishing slavery itself is the classic confusion: that needed the Slavery Abolition Act of 1833, in force from 1834.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: ["There were two separate Acts, 26 years apart.", "Ending the *trade* is not the same as freeing people who were already enslaved."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q07",
        question: "Clause 39 of Magna Carta (1215) protected 'free men' from being imprisoned without lawful judgement. Why does this NOT make Magna Carta democratic?",
        options: [
          "Clause 39 was removed before King John sealed the charter",
          "Most people were unfree peasants (villeins), and the charter gave no one a vote",
          "It applied only to the clergy",
          "It applied only in London",
        ],
        answerIndex: 1,
        explanation:
          "Only 'free men' were protected, and most English people were unfree villeins; the charter also gave no one the right to vote. Clause 39 was not removed — it is one of the few clauses still part of English law today.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: ["Who counted as a 'free man' in 1215?", "Does Magna Carta say anything about who chooses the government?"],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q08",
        question: "Which list puts these events in the correct chronological order?",
        options: [
          "Civil War begins → Personal Rule → Restoration → Glorious Revolution",
          "Personal Rule → Civil War begins → Glorious Revolution → Restoration",
          "Personal Rule → Restoration → Civil War begins → Glorious Revolution",
          "Personal Rule → Civil War begins → Restoration → Glorious Revolution",
        ],
        answerIndex: 3,
        explanation:
          "Personal Rule (1629–40) → Civil War begins (1642) → Restoration (1660) → Glorious Revolution (1688). The tempting slip is putting the Glorious Revolution before the Restoration — but the 1688 revolution removed James II, a king of the restored monarchy.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: ["Attach a date to each event first.", "1629, 1642, 1660, 1688 — the Glorious Revolution removed a king, so the monarchy must already have been restored."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q09",
        question: "A student writes: 'In 1789 the Declaration of the Rights of Man gave French women the vote.' What is wrong with this?",
        options: [
          "Women were left out — Olympe de Gouges protested in 1791, and French women won the vote only in 1944",
          "Nothing — it gave all French adults the vote",
          "The Declaration was written in 1776, not 1789",
          "It gave women the vote but not men",
        ],
        answerIndex: 0,
        explanation:
          "The Declaration spoke of the rights of 'men' and 'citizens', and women gained no political rights; Olympe de Gouges wrote her *Declaration of the Rights of Woman* in response in 1791. 1776 is the date of the US Declaration of Independence — a different document.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: ["Spot the anachronism: when did women anywhere first win national votes?", "Who wrote a reply called the *Declaration of the Rights of Woman*?"],
        strategy: "Spot the anachronism",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q10",
        question: "What was the main change made by the Third Reform Act of 1884?",
        options: [
          "It gave women over 30 the vote",
          "It introduced the secret ballot",
          "It abolished most rotten boroughs",
          "It extended the householder vote to men in the countryside",
        ],
        answerIndex: 3,
        explanation:
          "The 1884 Act gave rural householders, such as farm labourers, the same vote as town householders had won in 1867 — about two in three men could now vote. Rotten boroughs were abolished in 1832 and the secret ballot came in 1872.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: ["1867 helped men in the towns. Who was still left out?", "Think of the countryside."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q11",
        question: "Why were the Nuremberg trials (1945–46) significant for human rights?",
        options: [
          "They were the first trials ever held for murder",
          "Leaders were held personally responsible for 'crimes against humanity', even when acting under their own laws",
          "They created the United Nations",
          "They ended apartheid in South Africa",
        ],
        answerIndex: 1,
        explanation:
          "Nuremberg established that following your own state's laws or orders is no defence for crimes against humanity — rights stand above any one government. The UN was founded separately, by its Charter, in October 1945.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: ["Many Nazi actions had been 'legal' under Nazi law.", "What principle did the trials establish about obeying your own government's laws?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q12",
        question: "Which statement about Singapore and Malaysia is accurate?",
        options: [
          "Singapore joined Malaysia in 1959 and left in 1963",
          "Singapore joined Malaysia on 9 August 1965",
          "Singapore joined Malaysia in September 1963 and became independent in August 1965",
          "Singapore was never part of Malaysia",
        ],
        answerIndex: 2,
        explanation:
          "Singapore joined Malaysia (with Malaya, Sabah and Sarawak) on 16 September 1963 and separated to become independent on 9 August 1965. 9 August 1965 is the date it LEFT Malaysia, not joined it; 1959 was self-government.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: ["Merger came first, independence second.", "Merger: September 1963. Independence: 9 August 1965."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q13",
        question: "Which list puts these steps in Singapore's history in the correct order?",
        options: [
          "Rendel election → first elections → self-government → merger",
          "First elections → Rendel election → self-government → merger",
          "First elections → self-government → Rendel election → merger",
          "First elections → Rendel election → merger → self-government",
        ],
        answerIndex: 1,
        explanation:
          "First elections (1948) → Rendel election (1955) → full internal self-government (1959) → merger with Malaysia (1963). Self-government came before merger: Singapore negotiated the merger as a self-governing state.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: ["Put a date on each: 1948, 1955, 1959, 1963.", "Each step widened representation — elected seats went from 6, to 25 of 32, to all 51."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q14",
        question:
          "Clause 12 of Magna Carta (1215) said certain special taxes could not be raised without 'the common counsel of the realm'. Which later document most directly turned this principle into a lasting legal limit on the English monarch?",
        options: [
          "The US Declaration of Independence (1776)",
          "The People's Charter (1838)",
          "The Bill of Rights (1689)",
          "The Universal Declaration of Human Rights (1948)",
        ],
        answerIndex: 2,
        explanation:
          "The Bill of Rights made it illegal for the Crown to raise money without Parliament's consent — clause 12's idea, now permanent. The US Declaration is tempting because it complained of taxes 'without our Consent', but it broke away from the British Crown rather than limiting it in England, and the People's Charter was never passed.",
        difficulty: "challenge",
        guideRef: "early-democracy",
        hints: [
          "The key idea is 'no tax without consent'. Which body gave consent in England?",
          "Which of these documents was actually law in England AND limited the monarch?",
          "Remember the terms Parliament set for William and Mary.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q15",
        question:
          "> “Where, after all, do universal human rights begin? In small places, close to home — so close and so small that they cannot be seen on any maps of the world.” — Eleanor Roosevelt, speech at the United Nations, 1958\n\nWhat is the most reasonable inference from this source?",
        options: [
          "Roosevelt thought the UDHR had failed and should be abandoned",
          "Roosevelt believed human rights mattered only in small countries",
          "Roosevelt thought governments alone were responsible for protecting rights",
          "Roosevelt believed rights only become real when respected in everyday life, such as homes, schools and workplaces",
        ],
        answerIndex: 3,
        explanation:
          "'Small places, close to home' suggests rights must be lived in ordinary places, not just written in declarations. 'Small countries' is a literal misreading: she means everyday places, which 'cannot be seen on any maps'. Nothing suggests she wanted to abandon the UDHR — she had chaired its drafting.",
        difficulty: "challenge",
        guideRef: "human-rights-after-1945",
        hints: [
          "Inference means what the source suggests, not just what it says.",
          "What kind of places 'cannot be seen on any maps'?",
          "Check the provenance: what was her connection to the UDHR?",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q16",
        question:
          "What name is given to the first ten amendments to the US Constitution, ratified in 1791 to protect freedoms such as speech, religion and fair trials?",
        options: [
          "The US Bill of Rights",
          "The US Declaration of Independence",
          "The People's Charter",
          "The Declaration of the Rights of Man and of the Citizen",
        ],
        answerIndex: 0,
        explanation:
          "The first ten amendments added to the US Constitution in 1791 are the US Bill of Rights, guaranteeing freedoms including speech, religion and fair trials. The US Declaration of Independence is a frequent mix-up — it was issued earlier, on 4 July 1776, to announce separation from Britain rather than amend the Constitution.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: ["It shares a name with England's famous 1689 document limiting royal power."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q17",
        question:
          "Why did the Glorious Revolution and Bill of Rights (1688–89) prove a more lasting check on royal power than the execution of Charles I (1649)?",
        options: [
          "The Bill of Rights permanently abolished the monarchy and created a lasting republic",
          "William and Mary widened the vote to all adult men over 21, uniting the whole country",
          "Parliament wrote its powers into law as the condition of the crown, unlike Cromwell's army-backed republic",
          "James II defeated Parliament's New Model Army and signed Magna Carta to end the conflict",
        ],
        answerIndex: 2,
        explanation:
          "In 1689 Parliament created a lasting bargain written into law by making William and Mary accept the Bill of Rights as the price of the crown, whereas the republic of 1649–60 depended on Oliver Cromwell's army and collapsed after his death. Thinking the Bill of Rights abolished the monarchy or gave all men the vote are common errors — it kept the crown as a constitutional monarchy and did not widen the vote.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Compare a bargain written into law with a republic held together by military force.",
          "Did 1689 end the monarchy, or set legal rules for the monarch?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q18",
        question:
          "Two of the Chartists' six points were designed so that working-class men could afford to sit in Parliament as MPs themselves, not only vote for wealthy candidates. Which two points were they?",
        options: [
          "A secret ballot and annual elections",
          "No property qualification for MPs and payment of MPs",
          "Votes for all men over 21 and equal-sized constituencies",
          "Abolition of rotten boroughs and votes for women at 21",
        ],
        answerIndex: 1,
        explanation:
          "Removing the property qualification (achieved in 1858) let non-wealthy men stand for Parliament, and paying MPs (achieved in 1911) meant working men could afford to live while serving. Choosing a secret ballot and annual elections is tempting, yet those points aimed to stop intimidation and keep MPs accountable rather than help ordinary workers stand for election.",
        difficulty: "challenge",
        guideRef: "widening-the-vote",
        hints: [
          "Ask 'who benefits?' — why could a factory worker not become an MP in 1838 even if he won an election?",
          "Two barriers stopped working men becoming MPs: one was a legal wealth test, the other was how to earn a living.",
          "Check your dates: these two points became law in 1858 and 1911.",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q19",
        question:
          "How did Britain's reserved powers in Singapore under full internal self-government (1959) differ from those Britain kept under the Rendel Constitution (1955)?",
        options: [
          "In 1959 Britain surrendered defence and foreign affairs as well, making Singapore fully independent",
          "In 1959 Britain took back control of housing, schools and local budgets from elected Singapore ministers",
          "Nothing changed in 1959: appointed British officials still held a majority of Assembly seats until 1965",
          "In 1955 Britain kept defence, foreign affairs and internal security; in 1959 it kept defence and foreign affairs, and shared internal security through an Internal Security Council",
        ],
        answerIndex: 3,
        explanation:
          "Under the 1955 Rendel Constitution Britain kept defence, foreign affairs and internal security; in 1959 full internal self-government gave Singapore's fully elected Assembly control of most internal affairs, while Britain kept defence and foreign affairs and internal security was shared through an Internal Security Council (British, Singaporean and Malayan members). Believing 1959 brought full independence is a classic misconception — independence did not come until 9 August 1965.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "Compare the exact powers Britain kept in 1955 with those it kept in 1959.",
          "Which third power was on Britain's list in 1955 alongside defence and foreign affairs?",
          "Watch out for the trap of confusing self-government (1959) with independence (1965).",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m3-q20",
        question:
          "Why did describing rights as 'natural' and universal — as John Locke did — change later campaigns for equality?",
        options: [
          "Rights ceased to be royal gifts, so enslaved people, women and colonised peoples could claim them too",
          "Governments were forbidden from collecting any taxes unless citizens voted directly in an Assembly",
          "Kings in Britain and France immediately abolished slavery and granted equal votes to women in 1689",
          "Elected parliaments across Europe were replaced by local officials and jurors chosen randomly by lot",
        ],
        answerIndex: 0,
        explanation:
          "Before Locke, rights were viewed as privileges handed down by a monarch; once declared natural and universal, enslaved people, women and colonised peoples could turn the revolutionaries' own language against the societies that left them out. Claiming kings ended slavery or enfranchised women in 1689 is a major anachronism — both took centuries of struggle.",
        difficulty: "challenge",
        guideRef: "age-of-revolutions",
        hints: [
          "Before Locke, where were rights thought to come from?",
          "If rights belong to people by nature before any government exists, who can claim them?",
          "Spot the anachronism: did slavery end or women win the vote in 1689?",
        ],
        strategy: "Zoom out to the big picture",
      },
    ],
  },
  // =========================================================== PAPER 4
  {
    id: "democracy-rights-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "democracy-rights-m4-q01",
        question: "Which Athenian reformer introduced the changes around 508 BC that launched direct democracy in Athens?",
        options: ["Pericles", "Cleisthenes", "Simon de Montfort", "Thomas Jefferson"],
        answerIndex: 1,
        explanation:
          "Reforms by Cleisthenes around 508 BC established Athenian direct democracy, allowing citizens to speak and vote in the Assembly. Pericles is the tempting distractor because of his famous 431 BC speech praising Athenian democracy, yet he spoke more than seventy years after Cleisthenes' reforms.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: ["Pericles gave a famous speech in 431 BC, but an earlier reformer began Athenian democracy around 508 BC."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q02",
        question: "What name was given to the English republic established after King Charles I was executed in 1649?",
        options: ["The Restoration", "The Constitutional Monarchy", "The Model Parliament", "The Commonwealth"],
        answerIndex: 3,
        explanation:
          "After Charles I's execution on 30 January 1649, England became a republic called the Commonwealth until the monarchy returned in 1660. Calling it the Restoration mixes up the end of the republic (1660) with the republic itself, and constitutional monarchy began with the Bill of Rights in 1689.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: ["It was England's eleven-year republic before Charles II returned in 1660."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q03",
        question: "In what year was the French *Declaration of the Rights of Man and of the Citizen* issued?",
        options: ["1789", "1776", "1791", "1807"],
        answerIndex: 0,
        explanation:
          "The French *Declaration of the Rights of Man and of the Citizen* was issued on 26 August 1789 during the French Revolution. 1776 is the classic mix-up — that is the US Declaration of Independence — while 1791 saw Olympe de Gouges' reply and the US Bill of Rights.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: ["It was issued on 26 August, thirteen years after the US Declaration of Independence."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q04",
        question: "Which growing industrial towns gained MPs for the first time under the Great Reform Act of 1832?",
        options: ["Old Sarum and Runnymede", "Oxford and Cambridge", "Manchester and Birmingham", "Canterbury and York"],
        answerIndex: 2,
        explanation:
          "The Great Reform Act of 1832 abolished many rotten boroughs and gave parliamentary seats to rapidly growing industrial towns such as Manchester and Birmingham. Old Sarum is the classic trap — it was a nearly empty rotten borough that *lost* its MPs in 1832 rather than gaining them.",
        difficulty: "warmup",
        guideRef: "widening-the-vote",
        hints: ["Think of big new factory cities in the Midlands and northern England."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q05",
        question: "On what date was the Universal Declaration of Human Rights adopted by the UN General Assembly?",
        options: ["24 October 1945", "10 December 1948", "20 March 1948", "27 April 1994"],
        answerIndex: 1,
        explanation:
          "The UN General Assembly adopted the UDHR in Paris on 10 December 1948, marked annually as Human Rights Day. 24 October 1945 is the classic confusion — that is the date the United Nations itself was founded — while 20 March 1948 was Singapore's first election.",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: ["Human Rights Day is celebrated on this date every year, three years after the UN was founded."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q06",
        question: "What is the minimum voting age in Singapore's parliamentary elections today?",
        options: ["21", "18", "25", "30"],
        answerIndex: 0,
        explanation:
          "Singapore's voting age remains 21. Answering 18 is a frequent slip caused by mixing up Singapore with Britain, which lowered its voting age from 21 to 18 under the Representation of the People Act of 1969.",
        difficulty: "warmup",
        guideRef: "democracy-in-singapore",
        hints: ["Unlike Britain (which changed in 1969), Singapore kept its original voting age."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q07",
        question: "Why did ancient Athens choose many government officials and jurors **by lot** (random draw) rather than by election?",
        options: [
          "So enslaved people and foreign residents could take turns holding public office",
          "So wealthy Roman senators could control the decisions made in the Assembly",
          "Because Athenian citizens were forbidden by law from voting in person",
          "To give ordinary citizens, not only the rich, a fair chance to hold office",
        ],
        answerIndex: 3,
        explanation:
          "Choosing officials and jurors by lot gave ordinary Athenian male citizens a real chance to serve in government rather than letting only rich or famous speakers dominate elections. Including enslaved people or foreign residents is a misconception — only adult male citizens could take part in the lottery or the Assembly.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: [
          "Think about who tends to win elections when rich men can buy fame and influence.",
          "Remember who counted as a citizen in Athens before picking an option.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q08",
        question:
          "During the Glorious Revolution of 1688, James II fled with little fighting in England. What happened elsewhere in Britain and Ireland?",
        options: [
          "Ireland and Scotland immediately became independent republics",
          "There was no fighting anywhere in Britain or Ireland, making it completely bloodless",
          "There was serious war in Ireland and Scotland",
          "Scotland invited Charles II back to take the throne",
        ],
        answerIndex: 2,
        explanation:
          "Although James II fled England with little fighting, the revolution was not bloodless across the whole archipelago: war broke out in both Ireland and Scotland. Assuming it was completely peaceful everywhere is a common oversimplification of the term 'Glorious Revolution', and Charles II had already died in 1685.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "The phrase 'Glorious Revolution' refers mainly to events in England — was the whole of Britain and Ireland peaceful?",
          "Check the chronology: Charles II had died three years earlier, in 1685.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q09",
        question: "Which prominent British abolitionist was an MP who led the campaign against the slave trade inside Parliament?",
        options: ["William Wilberforce", "Olaudah Equiano", "John Locke", "Thomas Jefferson"],
        answerIndex: 0,
        explanation:
          "William Wilberforce led the parliamentary campaign for abolition alongside outside organisers such as Thomas Clarkson and writers such as Olaudah Equiano. Mixing up Wilberforce with Equiano is a classic slip: Equiano was a formerly enslaved man whose 1789 autobiography strengthened the movement outside Parliament.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "This question specifically asks for the MP inside Parliament, not the formerly enslaved writer.",
          "Think of the trio named in the guide: Thomas Clarkson, Olaudah Equiano and ___.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q10",
        question: "How did the Great Reform Act of 1832 affect women's right to vote in British parliamentary elections?",
        options: [
          "It allowed wealthy widows who owned £10 houses to vote in towns",
          "It explicitly excluded women by using the words 'male persons' for voters",
          "It gave women over 30 the vote if they met a property qualification",
          "It lowered the voting age for both men and women to 21",
        ],
        answerIndex: 1,
        explanation:
          "The 1832 Great Reform Act wrote the exclusion of women directly into statute by defining qualified voters as 'male persons'. Thinking women over 30 gained the vote confuses 1832 with the Representation of the People Act of 1918, almost a century later.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Recall the exact wording added in 1832 to specify who could vote.",
          "Spot the anachronism: when did any women first gain the parliamentary vote in Britain?",
        ],
        strategy: "Spot the anachronism",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q11",
        question: "In what year were British MPs first paid a salary, achieving one of the Chartists' six points?",
        options: ["1858", "1872", "1884", "1911"],
        answerIndex: 3,
        explanation:
          "MPs began to be paid in 1911, enabling working-class men to serve in Parliament without private wealth. 1858 and 1872 are tempting Chartist dates, but 1858 abolished the property qualification for MPs and 1872 introduced the secret ballot.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Match each Chartist victory to its year: property rule ended 1858, secret ballot 1872, payment of MPs ___.",
          "It happened shortly before the First World War.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q12",
        question:
          "The team drafting the UDHR included Eleanor Roosevelt (USA), René Cassin (France), Peng Chun Chang (China), Charles Malik (Lebanon) and Hansa Mehta (India). What does this group show about the Declaration?",
        options: [
          "Only European governments were allowed to suggest articles for the final draft",
          "Every drafter came from a country that had already ended colonialism and segregation",
          "Delegates from several continents and traditions shaped it, not just one nation",
          "Only countries that had run the Nuremberg trials were invited to take part",
        ],
        answerIndex: 2,
        explanation:
          "With drafters from the USA, France, China, Lebanon and India — including Hansa Mehta's change to 'all human beings' — the UDHR drew on voices across continents and cultures. Assuming the drafters' countries had already solved every inequality is wrong: segregation in the USA and European empires still existed in 1948.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "Look at the countries listed: USA, France, China, Lebanon, India.",
          "Check the historical reality of 1948: had racial segregation and colonial rule already ended?",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q13",
        question:
          "Which major 1963 event featured Martin Luther King Jr.'s 'I have a dream' speech and helped build pressure for the US Civil Rights Act of 1964?",
        options: [
          "The Montgomery bus boycott",
          "The March on Washington",
          "The adoption of the UDHR in Paris",
          "South Africa's first all-race elections",
        ],
        answerIndex: 1,
        explanation:
          "Martin Luther King Jr. delivered his 'I have a dream' speech at the March on Washington in 1963, helping pave the way for the Civil Rights Act (1964) and Voting Rights Act (1965). The Montgomery bus boycott is a common slip — that took place earlier, in 1955–56, sparked by Rosa Parks.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "Separate the 1955–56 bus protest in Alabama from the huge 1963 demonstration in the US capital.",
          "Think of the city where the speech took place in 1963.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q14",
        question: "Who wrote Singapore's National Pledge in 1966, calling for 'a democratic society based on justice and equality'?",
        options: ["S. Rajaratnam", "David Marshall", "Lee Kuan Yew", "Lim Yew Hock"],
        answerIndex: 0,
        explanation:
          "Singapore's National Pledge was written by S. Rajaratnam in 1966, the year after independence. Naming Lee Kuan Yew is the most common slip because he was Singapore's Prime Minister, while David Marshall and Lim Yew Hock had served as Chief Ministers in the 1950s.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Check the attribution under the National Pledge quote in the guide.",
          "He was a senior leader in independent Singapore, not the first Prime Minister or a 1950s Chief Minister.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q15",
        question: "Following the 1991 constitutional change creating an elected President in Singapore, in what year was the first presidential election held?",
        options: ["1984", "1988", "1993", "1991"],
        answerIndex: 2,
        explanation:
          "Although the Constitution was changed in 1991, Singapore's first presidential election was held in 1993. Picking 1991 is the classic trap — that was the year the constitutional change passed, not the year voters first cast ballots for President. 1984 introduced NCMPs and 1988 introduced GRCs.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Notice the two dates linked to the elected presidency: when the law changed, and when the first election took place.",
          "1984 was NCMPs and 1988 was GRCs — narrow down between the two 1990s years.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q16",
        question:
          "A student claims: 'Edward I's Model Parliament of 1295 turned England into a representative democracy.' What is the strongest historical objection to this claim?",
        options: [
          "Edward I refused to summon any knights from the shires or burgesses from towns until 1689",
          "Ancient Athens was a representative democracy, whereas medieval England practised direct democracy",
          "The Model Parliament abolished the English monarchy and established a parliamentary republic",
          "It represented wealthy property-owners to approve royal taxes, while most people had no vote",
        ],
        answerIndex: 3,
        explanation:
          "Edward I's Model Parliament summoned lords, bishops, two knights from each shire and two burgesses from each town, making it representative, yet it represented property and status rather than ordinary people — most peasants had no say. Claiming Edward I summoned no knights or townsmen is factually wrong because both sat in 1295.",
        difficulty: "challenge",
        guideRef: "early-democracy",
        hints: [
          "Separate the two key ideas: being *representative* is not the same as being *democratic*.",
          "Ask: who did knights and burgesses represent, and why did Edward I call them?",
          "Check whether the other options contradict basic facts about 1295 or Athens.",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q17",
        question:
          "Which provision of England's Bill of Rights (1689) most closely anticipates a protection later included in Article 5 of the UDHR (1948)?",
        options: [
          "The ban on 'cruel and unusual punishments'",
          "The rule banning a standing army in peacetime without Parliament's consent",
          "The rule requiring Parliaments to be held frequently",
          "The ban on suspending laws without Parliament's consent",
        ],
        answerIndex: 0,
        explanation:
          "The Bill of Rights banned 'cruel and unusual punishments', directly anticipating Article 5 of the UDHR ('no torture or cruel, inhuman or degrading treatment'). The rules on peacetime armies, frequent Parliaments and suspending laws are tempting because they are real 1689 terms, yet they regulate Crown–Parliament power rather than cruel punishment.",
        difficulty: "challenge",
        guideRef: "parliament-vs-crown",
        hints: [
          "First recall what Article 5 of the UDHR forbids.",
          "Now match that protection to one of the four bullet-point terms of the 1689 Bill of Rights.",
          "Three of these terms limit royal control over laws, armies or Parliament; only one protects prisoners from abuse.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q18",
        question:
          "In 1831–32 a major revolt by enslaved people broke out in Jamaica. How did revolts like this contribute to the Slavery Abolition Act of 1833?",
        options: [
          "They persuaded the United States Congress to abolish American slavery in 1833 as well",
          "They forced Parliament to pay £20 million compensation directly to freed workers in 1834",
          "They raised pressure alongside petitions and boycotts, making slavery harder to defend",
          "They forced Parliament to abolish the transatlantic British slave trade for the first time",
        ],
        answerIndex: 2,
        explanation:
          "Revolts by enslaved people, such as in Jamaica in 1831–32, combined with mass petitions and sugar boycotts in Britain to raise pressure on Parliament to pass the 1833 Act. Thinking the £20 million went to freed people is a major misconception (it went to slave owners), and the slave trade had already ended in 1807.",
        difficulty: "challenge",
        guideRef: "age-of-revolutions",
        hints: [
          "Eliminate factual errors: when did the British slave trade end, and when did US slavery end?",
          "Who received the £20 million compensation in 1833?",
          "Remember that abolition resulted from BOTH British campaigns AND resistance by enslaved people.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q19",
        question:
          "Which statement best describes the **rate of change** in the share of UK adults who could vote between 1832 and 1928?",
        options: [
          "Steady, even growth of roughly 10% every single decade from 1832 right through to 1928",
          "Slow steps over 52 years (7% to 28% by 1884), then a sudden leap to 74% (1918) and 97% (1928)",
          "A sudden leap above 70% in 1832, followed by gradual declines until equal voting in 1928",
          "No expansion at all across the 1800s until men and women won equal voting together in 1928",
        ],
        answerIndex: 1,
        explanation:
          "From 1832 to 1884 three cautious Reform Acts raised the adult electorate gradually from about 7% to about 28%, before a rapid turning-point leap in just ten years: 74% in 1918 and 97% in 1928. Claiming steady equal growth every decade is the classic trap — the graph clearly shows slow steps followed by a sudden jump.",
        difficulty: "challenge",
        guideRef: "widening-the-vote",
        hints: [
          "Check the key numbers: 1832 (~7%), 1867 (~16%), 1884 (~28%), 1918 (~74%), 1928 (~97%).",
          "Was the rise smooth and even, or slow at first and then sudden?",
          "Remember the exam mistake: rate of change needs words like 'slow', 'gradual' and 'sudden leap'.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m4-q20",
        question:
          "Which statement gives the most historically accurate and neutral explanation of Singapore's Group Representation Constituencies (GRCs)?",
        options: [
          "Introduced in 1959, GRCs completely replaced Singapore's Westminster-style parliamentary system and elected Prime Minister",
          "GRCs are clearly the finest electoral arrangement in the modern world and have never been debated by anyone",
          "Introduced in 1984, GRCs offer extra parliamentary seats to the best-performing losing opposition candidates",
          "Introduced in 1988, GRCs elect teams including a minority MP to guarantee multiracial representation, and remain debated",
        ],
        answerIndex: 3,
        explanation:
          "Good historical writing describes changes accurately (GRCs began in 1988 with team elections including at least one Malay, Indian or other minority member), explains the stated reason (guaranteeing multiracial representation), and recognises that electoral rules are debated. Calling GRCs 'clearly the best' breaks historical neutrality, and confusing them with losing opposition seats mixes up GRCs with the 1984 NCMP scheme.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "Check the exam-mistake rule for Singapore: describe changes accurately, give stated reasons, and stay factual and neutral.",
          "Watch out for mixing up 1984 (NCMPs) with 1988 (GRCs).",
          "A historian avoids one-sided opinions about present-day politics.",
        ],
        strategy: "Use precise evidence",
      },
    ],
  },
  // =========================================================== PAPER 5
  {
    id: "democracy-rights-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "democracy-rights-m5-q01",
        question: "In Simon de Montfort's Parliament (1265) and Edward I's Model Parliament (1295), who were the 'burgesses'?",
        options: [
          "Bishops summoned from England's cathedrals",
          "Unfree peasants chosen from farming villages",
          "Representatives summoned from the towns (boroughs)",
          "Roman officials elected each year alongside consuls",
        ],
        answerIndex: 2,
        explanation:
          "Burgesses were wealthy townsmen representing the boroughs (towns), summoned alongside knights from the shires — the first time towns sat in Parliament. Confusing burgesses with peasants is a common mistake: unfree villeins had no voice in medieval Parliaments.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: ["Notice the link between the words 'burgess' and 'borough'."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q02",
        question: "Which English king was replaced by William of Orange and Mary during the Glorious Revolution of 1688?",
        options: ["James II", "Charles I", "Charles II", "James I"],
        answerIndex: 0,
        explanation:
          "James II, the Catholic brother of Charles II, fled England in 1688 when leading politicians invited William of Orange and Mary to intervene. Choosing Charles I is a common chronology slip — Charles I was executed nearly forty years earlier, in January 1649.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: ["He was Mary's father and the Catholic brother of Charles II."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q03",
        question: "In what year did John Locke publish *Two Treatises of Government*, setting out his theory of natural rights and government by consent?",
        options: ["1649", "1776", "1789", "1689"],
        answerIndex: 3,
        explanation:
          "Locke published *Two Treatises of Government* in 1689, the same year as England's Bill of Rights, arguing that governments exist by consent to protect life, liberty and property. 1776 and 1789 are tempting traps because the US and French declarations later drew on Locke's ideas, long after his death in 1704.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: ["It was published in the exact same year as England's Bill of Rights."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q04",
        question: "Which of the Chartists' six points became law in Britain in 1858?",
        options: [
          "Secret ballot voting in parliamentary elections",
          "Ending the property qualification for MPs",
          "Regular annual salaries paid to sitting MPs",
          "Parliamentary votes for every man aged over 21",
        ],
        answerIndex: 1,
        explanation:
          "In 1858 Parliament abolished the property qualification for MPs — the first of the Chartists' demands to become law. The secret ballot came in 1872, payment of MPs in 1911 and votes for all men over 21 in 1918, so mixing up these dates is a common revision error.",
        difficulty: "warmup",
        guideRef: "widening-the-vote",
        hints: ["This was the earliest of the Chartist points to become law — fourteen years before the secret ballot."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q05",
        question: "In which city did the UN General Assembly adopt the Universal Declaration of Human Rights on 10 December 1948?",
        options: ["New York", "Nuremberg", "Paris", "London"],
        answerIndex: 2,
        explanation:
          "The UN General Assembly adopted the UDHR in Paris on 10 December 1948. New York is the classic tempting trap because the UN headquarters is there today, while Nuremberg was the German city where leading Nazis were tried in 1945–46.",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: ["It was the same European capital where the 1789 Declaration of the Rights of Man was issued."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q06",
        question: "When Singapore merged with Malaysia on 16 September 1963, how many members did Singapore send to the Malaysian Parliament?",
        options: ["6", "25", "51", "15"],
        answerIndex: 3,
        explanation:
          "After merger in 1963 Singapore kept its own elected Assembly and sent 15 members to the Malaysian Parliament. The other numbers are classic Singapore election traps: 6 was the elected seats in 1948, 25 in 1955 and 51 in 1959.",
        difficulty: "warmup",
        guideRef: "democracy-in-singapore",
        hints: ["Eliminate the seat totals from 1948 (6), 1955 (25) and 1959 (51)."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q07",
        question: "Who was summoned to sit in Edward I's 'Model Parliament' of 1295?",
        options: [
          "Lords, bishops, two knights from each shire and two burgesses from each town",
          "Only barons and bishops chosen directly by the Pope",
          "Every free man in England who owned freehold land worth 40 shillings a year",
          "Two annually elected consuls advised by a Senate of wealthy landowners",
        ],
        answerIndex: 0,
        explanation:
          "Edward I's Model Parliament brought together lords, bishops, two knights from each shire and two burgesses from each town — the representatives who grew into the House of Commons. Mentioning two consuls and a Senate mixes up medieval England with the ancient Roman Republic.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: [
          "Think of both the nobility/Church AND the representatives from shires and towns.",
          "Spot the Roman Republic distractor before choosing.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q08",
        question: "Which force defeated King Charles I's Royalist armies during the English Civil Wars (1642–51)?",
        options: [
          "William of Orange's Dutch invasion army",
          "Parliament's New Model Army",
          "Simon de Montfort's baronial army",
          "The Chartist Reform League",
        ],
        answerIndex: 1,
        explanation:
          "Parliament's New Model Army — led by generals including Oliver Cromwell — defeated the Royalists in the Civil Wars. William of Orange is a classic chronology mix-up: he landed in England in 1688 against James II, nearly forty years after Charles I's execution.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Spot the anachronisms: de Montfort lived in the 1260s, William of Orange landed in 1688, and the Chartists campaigned in the 1830s–40s.",
          "Oliver Cromwell was a general in this Parliamentary force.",
        ],
        strategy: "Spot the anachronism",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q09",
        question: "Why did King Charles I refuse to accept the authority of the court that tried him for treason in January 1649?",
        options: [
          "The English Bill of Rights forbade Parliament from putting any ruler on trial",
          "He had already signed a law agreeing to rule as a constitutional monarch under MPs",
          "He demanded to be judged before the consuls and Senate of the Roman Republic instead",
          "He believed in Divine Right — that a king answered only to God, not his subjects",
        ],
        answerIndex: 3,
        explanation:
          "Charles I refused to recognise the court's right to try him because he believed in the Divine Right of Kings: as he said on the scaffold, 'a subject and a sovereign are clean different things'. Citing the Bill of Rights is an anachronism because it was passed forty years later, in 1689.",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Connect Charles's courtroom refusal to his core political belief about where a king's power came from.",
          "Remember his scaffold words on 30 January 1649: 'a subject and a sovereign are clean different things.'",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q10",
        question:
          "In what year was slavery finally abolished in the United States, nearly ninety years after the Declaration of Independence claimed 'all men are created equal'?",
        options: ["1865", "1807", "1833", "1791"],
        answerIndex: 0,
        explanation:
          "Slavery continued in the United States until 1865 — one of the starkest examples of the contradiction in the 1776 Declaration. Picking 1807 or 1833 confuses American history with Britain, which abolished the British slave trade in 1807 and slavery in most of the British Empire by the 1833 Act.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "Keep British and American abolition dates separate: 1807 and 1833 were British Acts.",
          "1791 was the US Bill of Rights — US slavery lasted more than seventy years after that.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q11",
        question: "In which three years did Parliament reject the Chartists' giant petitions?",
        options: [
          "1832, 1867 and 1884",
          "1858, 1872 and 1911",
          "1839, 1842 and 1848",
          "1918, 1928 and 1969",
        ],
        answerIndex: 2,
        explanation:
          "Following publication of the People's Charter in 1838, Parliament rejected massive Chartist petitions in 1839, 1842 and 1848. Choosing 1832, 1867 and 1884 mixes up the petitions with the three 19th-century Reform Acts, while 1858, 1872 and 1911 are dates when individual Chartist points later became law.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "The People's Charter was published in 1838 — the petitions followed over the next decade.",
          "Avoid the sets of dates for the Reform Acts (32–67–84 and 18–28–69).",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q12",
        question: "Why did the Ballot Act of 1872 produce no immediate increase in the percentage of British adults who could vote?",
        options: [
          "Because the House of Lords blocked it from coming into force until 1918",
          "Because it changed *how* voters cast their ballots (in secret) rather than *who* qualified to vote",
          "Because it took the vote away from rural householders at the same time",
          "Because it applied only to university graduates and business owners",
        ],
        answerIndex: 1,
        explanation:
          "The Ballot Act of 1872 introduced the secret ballot to end open voting, bribery and intimidation, without altering the property qualifications that decided who could vote. Thinking it was blocked until 1918 or stripped rural men of votes is wrong — rural householders did not gain the vote until 1884.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Distinguish between *who* can vote (the franchise) and *how* they vote (open vs secret).",
          "In the guide's table, 1872 says '(no change in numbers)' — why?",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q13",
        question: "When the UN General Assembly voted to adopt the UDHR in 1948, what was the outcome of the vote?",
        options: [
          "48 votes in favour, none against, and 8 abstentions",
          "Unanimous approval by every member state with zero abstentions",
          "Rejected on the first vote until Eleanor Roosevelt removed Article 21",
          "Passed by 30 votes to 10, with Britain and France voting against",
        ],
        answerIndex: 0,
        explanation:
          "The UDHR passed with 48 votes for, none against and 8 abstentions. Assuming it passed with zero abstentions is a common myth, while confusing '30' with the vote count mixes up the number of articles in the Declaration (30) with the votes cast.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "No country voted against it, yet not every country voted yes.",
          "Don't mix up the number of articles (30) with the number of votes in favour (48).",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q14",
        question: "Which article of the Universal Declaration of Human Rights (1948) guarantees a fair and public hearing by an independent court?",
        options: ["Article 1", "Article 5", "Article 21", "Article 10"],
        answerIndex: 3,
        explanation:
          "Article 10 sets out the right to a fair and public hearing by an independent court. Confusing it with the other highlighted articles is a common slip: Article 1 is equality in dignity and rights, Article 5 bans torture and cruel treatment, and Article 21 covers genuine secret elections.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "Eliminate the articles you know best: Article 1 (born free and equal), Article 5 (no torture), Article 21 (elections).",
          "In the UDHR map, Articles 9–11 cover arbitrary arrest and fair trials.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q15",
        question:
          "How did women's voting rights in Singapore's first elections (1948) compare with women's voting rights in Britain after the Great Reform Act (1832)?",
        options: [
          "Women were excluded in both 1832 Britain and 1948 Singapore until 1959",
          "Women could vote from the very first elections in Singapore in 1948, whereas Britain's 1832 Act explicitly excluded women",
          "Only women over 30 with property could vote in Singapore in 1948, copying Britain's 1918 Act",
          "Women could vote in Britain in 1832, whereas Singapore excluded women until independence in 1965",
        ],
        answerIndex: 1,
        explanation:
          "In Singapore's very first elections on 20 March 1948, women could vote on the same basis as men (as registered British subjects), whereas Britain's 1832 Act explicitly shut women out with the words 'male persons' and British women did not win equal terms until 1928. Assuming Singapore excluded women in 1948 is a common error caused by projecting Britain's 19th-century history onto 20th-century Singapore.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Check the 1948 row of the Singapore table: could women vote from the start?",
          "Compare that with Britain's 1832 Act, which used the words 'male persons'.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q16",
        question:
          "> “No free man shall be seized or imprisoned … except by the lawful judgement of his equals or by the law of the land.” — Magna Carta, clause 39, 1215\n\nWhich of these articles of the Universal Declaration of Human Rights (1948) most directly expands this medieval safeguard to *every* human being?",
        options: [
          "Article 21 — the right to genuine elections by universal suffrage and secret vote",
          "Article 23 — the right to work and equal pay for equal work",
          "Article 10 — the right to a fair and public hearing by an independent court",
          "Article 26 — the right to education",
        ],
        answerIndex: 2,
        explanation:
          "Clause 39 protected 'free men' from arbitrary imprisonment without lawful judgement, a principle expanded to all human beings in UDHR Article 10 (a fair and public hearing by an independent court). (Article 9, 'No one shall be subjected to arbitrary arrest, detention or exile', is the closest match of all, but it is not one of the options.) Article 21 is tempting because Magna Carta is often misremembered as democratic, yet Clause 39 is about justice and fair trials, not elections.",
        difficulty: "challenge",
        guideRef: "early-democracy",
        hints: [
          "Read the exact concern of Clause 39: seizure, imprisonment and lawful judgement.",
          "Is Clause 39 about voting, jobs, education or fair trials?",
          "Match lawful judgement to the UDHR article on courts.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q17",
        question:
          "Which modern British practice is a living reminder of the constitutional monarchy created by the Bill of Rights in 1689?",
        options: [
          "The monarch still collects Ship Money whenever MPs disagree over annual tax budgets",
          "The monarch chooses any Prime Minister they personally prefer, even one without the support of the House of Commons",
          "The monarch still presides over treason trials inside the House of Commons each year",
          "The monarch opens Parliament each session by reading a speech written by the government",
        ],
        answerIndex: 3,
        explanation:
          "Today the British monarch opens each session of Parliament with a speech written by the government — showing that the monarch reigns, yet governs within laws and decisions made by Parliament as settled in 1689. Raising Ship Money, or picking a Prime Minister who lacks the Commons' support, would contradict constitutional monarchy: today the monarch appoints whoever can command a majority in the Commons.",
        difficulty: "challenge",
        guideRef: "parliament-vs-crown",
        hints: [
          "Recall the definition of constitutional monarchy: the monarch reigns, while Parliament and the elected government hold real lawmaking power.",
          "Which option shows both continuity of the crown AND the supremacy of the elected government?",
          "Eliminate practices that belonged to Charles I's Personal Rule before 1689.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q18",
        question: "Which list puts these milestones in the age of revolutions and abolition in the correct chronological order?",
        options: [
          "US Declaration → Locke's *Two Treatises* → French *Rights of Man* → Haitian Revolution begins → British slave trade abolished",
          "Locke's *Two Treatises* → US Declaration → French *Rights of Man* → Haitian Revolution begins → British slave trade abolished",
          "Locke's *Two Treatises* → French *Rights of Man* → US Declaration → British slave trade abolished → Haitian Revolution begins",
          "Locke's *Two Treatises* → US Declaration → Haitian Revolution begins → French *Rights of Man* → British slave trade abolished",
        ],
        answerIndex: 1,
        explanation:
          "The correct sequence is Locke's *Two Treatises* (1689) → US Declaration of Independence (1776) → French *Declaration of the Rights of Man* (1789) → Haitian Revolution begins (1791) → British slave trade abolished (1807). Putting the French Declaration before the US Declaration or placing Locke after 1776 reverses cause and effect.",
        difficulty: "challenge",
        guideRef: "age-of-revolutions",
        hints: [
          "Attach a year to each event: Locke (1689), USA (1776), France (1789), Haiti (1791), British slave trade (1807).",
          "Check which revolution came first: American (1776) or French (1789)?",
          "Remember that Locke's ideas inspired the revolutions, so his book must come first.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q19",
        question:
          "Why did the drafters of the UDHR (1948) insist that human rights belong to every person simply for being human, rather than being gifts granted by a national government?",
        options: [
          "Because Hitler had come to power legally and then used Germany's own laws to strip Jews and others of every right",
          "Because no country in Europe had ever written a bill of rights before 1945",
          "Because the UN Charter abolished all national parliaments and elections",
          "Because the Nuremberg trials had acquitted Nazi leaders who claimed they obeyed German law",
        ],
        answerIndex: 0,
        explanation:
          "Hitler's party won the most seats in elections, he was appointed legally, and his regime then used German laws to strip Jews, Roma and Sinti, disabled people and others of every right before the Holocaust — proving rights given by a state can be removed by a state. Saying Nuremberg acquitted leaders is the exact opposite of what happened: Nuremberg convicted leading Nazis for 'crimes against humanity'.",
        difficulty: "challenge",
        guideRef: "human-rights-after-1945",
        hints: [
          "Think about how the Nazi regime stripped people of rights in the 1930s — did it break German law, or *use* German law?",
          "Check the Nuremberg trials distractor: did Nuremberg accept 'we obeyed state laws' as a defence?",
          "Link the lesson of the Holocaust to placing rights above any single government.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m5-q20",
        question: "Why did Britain hand over political power in Singapore in rapid stages between 1948 and 1959?",
        options: [
          "The Chartists' six points in Britain legally required Westminster to end colonial rule by 1959",
          "Singapore fought a prolonged armed civil war against Britain similar to England in 1642–51",
          "The Japanese occupation (1942–45) and decolonisation in India (1947) and Malaya (1957) sped up self-rule",
          "The newly founded United Nations took direct control of governing Singapore's Assembly in 1948",
        ],
        answerIndex: 2,
        explanation:
          "Singapore's path to democracy grew out of post-war decolonisation: the Japanese occupation (1942–45) shattered belief that Britain was unbeatable, and independence in India (1947) and Malaya (1957) pushed Britain to transfer power through staged constitutions in 1948, 1955 and 1959. Claiming the UN governed Singapore or invoking the Chartists confuses unrelated parts of the topic.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "Zoom out to the wider post-1945 context in Asia: what happened in 1942–45, 1947 and 1957?",
          "Did Singapore win self-government through a civil war, UN trusteeship, or staged constitutional handovers?",
          "Remember the guide's explanation of why representation widened in a decade in Singapore.",
        ],
        strategy: "Zoom out to the big picture",
      },
    ],
  },
  // =========================================================== PAPER 6
  {
    id: "democracy-rights-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "democracy-rights-m6-q01",
        question: "What is the key difference between a **direct democracy** and a **representative democracy**?",
        options: [
          "A direct democracy has a monarch, whereas a representative democracy is always a republic",
          "A direct democracy allows women to vote, whereas a representative democracy excludes them",
          "A direct democracy holds elections every five years, whereas a representative democracy holds them yearly",
          "In a direct democracy citizens vote on decisions themselves, whereas in a representative democracy they elect people to decide for them",
        ],
        answerIndex: 3,
        explanation:
          "In a direct democracy (such as the Athenian Assembly) citizens speak and vote on decisions themselves; in a representative democracy citizens elect representatives such as MPs to make decisions on their behalf. Confusing 'direct vs representative' with 'monarchy vs republic' mixes up two different concepts — Britain is a representative democracy with a constitutional monarch.",
        difficulty: "warmup",
        guideRef: "early-democracy",
        hints: ["Think of the everyday meanings of 'direct' (yourself) and 'representative' (someone speaking for you)."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q02",
        question: "Which Stuart king ruled England immediately before Charles I (who became king in 1625) and also believed in the Divine Right of Kings?",
        options: ["Charles II", "James I", "James II", "William III"],
        answerIndex: 1,
        explanation:
          "James I was Charles I's father and taught the Divine Right of Kings before Charles inherited the throne in 1625. Mixing up James I and James II is a classic Stuart trap: James II was Charles I's *son*, who ruled in the 1680s and fled in 1688.",
        difficulty: "warmup",
        guideRef: "parliament-vs-crown",
        hints: ["Don't mix up the two Stuart kings named James — one was Charles I's father, the other his son."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q03",
        question: "In the US Declaration of Independence (1776), which phrase did Thomas Jefferson use in place of John Locke's 'property'?",
        options: [
          "The consent of the governed",
          "The separation of powers",
          "The pursuit of Happiness",
          "Equal and universal suffrage",
        ],
        answerIndex: 2,
        explanation:
          "Locke's natural rights were 'life, liberty and property'; Jefferson adapted them in 1776 to 'Life, Liberty and the pursuit of Happiness'. 'The consent of the governed' also appears in the Declaration, which makes it tempting — yet it reflects Locke's idea of government by consent rather than replacing 'property'.",
        difficulty: "warmup",
        guideRef: "age-of-revolutions",
        hints: ["Recall the mnemonic 'LLP — Life, Liberty, Property' and Jefferson's famous trio of 'unalienable Rights'."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q04",
        question: "What does the historical term **'universal suffrage'** mean?",
        options: [
          "The right of all adults to vote",
          "Voting in private using a secret ballot box",
          "Allowing graduates and business owners to cast a second vote",
          "Holding a general election every year",
        ],
        answerIndex: 0,
        explanation:
          "Suffrage (or franchise) means the right to vote, so universal suffrage means all adults can vote. Voting in private is the secret ballot (1872), casting a second vote is plural voting (ended 1948), and yearly elections were the Chartists' sixth point.",
        difficulty: "warmup",
        guideRef: "widening-the-vote",
        hints: ["Think of the words 'suffragists' and 'suffragettes' — what right were they campaigning for?"],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q05",
        question:
          "During the Holocaust, the Nazi regime murdered about six million Jewish people. Which other groups does the guide highlight as victims of Nazi persecution and murder?",
        options: [
          "Only captured enemy soldiers in prison camps",
          "Only politicians who had drafted the UDHR",
          "Roma and Sinti people, disabled people and others",
          "Only citizens of South Africa living under apartheid",
        ],
        answerIndex: 2,
        explanation:
          "Alongside the murder of about six million Jews, the Nazis persecuted and murdered Roma and Sinti people, disabled people and others, demonstrating that a modern state could strip entire groups of all rights by law. Mentioning UDHR drafters or apartheid confuses events from 1948 onwards with the Second World War (1939–45).",
        difficulty: "warmup",
        guideRef: "human-rights-after-1945",
        hints: ["Look back at the 'Lessons of war' paragraph in Section 5 of the guide."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q06",
        question: "Under Singapore's Rendel Constitution election on 2 April 1955, how many of the 32 seats in the new Legislative Assembly were elected?",
        options: ["6", "15", "32", "25"],
        answerIndex: 3,
        explanation:
          "In 1955 under the Rendel Constitution, 25 of the 32 Legislative Assembly seats were elected — a major step up from the 6 elected seats in 1948. Choosing 32 (all seats) confuses 1955 with full internal self-government in 1959, when all 51 seats were elected.",
        difficulty: "warmup",
        guideRef: "democracy-in-singapore",
        hints: ["Most seats were elected in 1955, but not quite all 32 — full election of every seat came in 1959."],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q07",
        question:
          "Roughly what share of the total population of ancient Athens and its surrounding land were citizens allowed to vote in the Assembly?",
        options: [
          "About one in ten (around 30,000 out of 250,000–300,000 inhabitants)",
          "About half (all free men and women born in Athens)",
          "Nearly three quarters (all adults except enslaved people)",
          "Every resident over the age of 21",
        ],
        answerIndex: 0,
        explanation:
          "Historians estimate around 30,000 adult male citizens out of a population of perhaps 250,000–300,000 — roughly one person in ten. Guessing 'about half' is a common trap because students forget that enslaved people and foreign residents were excluded alongside women.",
        difficulty: "core",
        guideRef: "early-democracy",
        hints: [
          "Remember all three excluded groups: women, enslaved people AND foreign residents.",
          "Divide roughly 30,000 citizens by roughly 300,000 inhabitants.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q08",
        question: "Why did England's eleven-year republic (1649–60) collapse, leading to the Restoration of Charles II?",
        options: [
          "Charles I escaped execution in Whitehall and gathered a fresh Royalist army abroad",
          "It depended on Oliver Cromwell and his army, and broke down after he died in 1658",
          "William of Orange invaded England in 1660 to restore the Stuart dynasty by force",
          "The Bill of Rights of 1689 ordered Parliament to invite Charles II back as king",
        ],
        answerIndex: 1,
        explanation:
          "The republic relied on Oliver Cromwell (Lord Protector 1653–58) and the army rather than a lasting agreed settlement; after Cromwell died in 1658 it broke down, and Charles II returned in 1660. Mentioning William of Orange or the Bill of Rights is an anachronism from nearly thirty years later (1688–89).",
        difficulty: "core",
        guideRef: "parliament-vs-crown",
        hints: [
          "Check the dates: Charles I died in 1649, Oliver Cromwell died in 1658, and William of Orange came in 1688.",
          "What held the republic together between 1653 and 1658?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q09",
        question: "How did the US Constitution (1787) and US Bill of Rights (1791) put Enlightenment political ideas into practice?",
        options: [
          "They set up a constitutional monarchy led by a British prince with limits on taxes",
          "They abolished slavery across all thirteen states and granted equal votes to women",
          "They created an elected President and Congress, separation of powers, and free speech",
          "They required every American citizen to vote personally on laws in one direct Assembly",
        ],
        answerIndex: 2,
        explanation:
          "The US Constitution established an elected President and Congress with separation of powers, and the 1791 Bill of Rights (first ten amendments) protected freedom of speech, freedom of religion and fair trials. Saying it abolished slavery immediately is false — slavery lasted in the USA until 1865 — and the US system was representative, not direct Athenian democracy.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "Recall Montesquieu's idea of separation of powers and the freedoms listed in the guide's table for 1787–91.",
          "Check for false claims about slavery, monarchy or Athenian direct democracy.",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q10",
        question:
          "Although Thomas Jefferson owned enslaved people when he drafted 'all men are created equal' in 1776, why do historians still consider the US Declaration of Independence revolutionary?",
        options: [
          "Its universal words were later quoted by abolitionists, women and Martin Luther King",
          "Jefferson freed every enslaved person across all thirteen colonies on 4 July 1776",
          "The Declaration granted women and Native Americans equal national voting rights in 1776",
          "It placed the thirteen American colonies directly under England's Bill of Rights of 1689",
        ],
        answerIndex: 0,
        explanation:
          "The words proved bigger than their authors: once 'all men are created equal' was declared a universal truth, abolitionists, women's rights campaigners and Martin Luther King (1963) quoted it to demand that the promise be kept. Claiming Jefferson freed all enslaved people in 1776 is untrue — Jefferson enslaved over 600 people during his life and US slavery lasted until 1865.",
        difficulty: "core",
        guideRef: "age-of-revolutions",
        hints: [
          "Ask: can a promise still change history even when its author breaks it?",
          "Think of who later quoted 'all men are created equal' in the 19th century and in 1963.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q11",
        question: "Roughly what proportion of British **men** could vote after the Third Reform Act of 1884?",
        options: [
          "Only about one in twenty men",
          "All men aged 21 and over",
          "Nearly three quarters of all adults, including women over 30",
          "About two in three men (roughly 28% of all adults)",
        ],
        answerIndex: 3,
        explanation:
          "By extending the householder vote to the countryside, the 1884 Act enfranchised about two in three men — roughly 28% of all adults, since no women could vote yet. Answering 'all men aged 21 and over' confuses 1884 with the 1918 Representation of the People Act.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Read carefully: the question asks about the share of *men*, not all adults, in 1884.",
          "Remember the common exam mistake: did 1884 give *all* men the vote, or did that wait until 1918?",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q12",
        question:
          "Why did British MPs — elected under narrower voting rules — pass the Second (1867) and Third (1884) Reform Acts?",
        options: [
          "Because the monarch used Divine Right to force Parliament to pass both Acts",
          "Partly out of party competition, as each party hoped the newly added voters would support it in elections",
          "Because Britain had just fought the First World War and wanted to reward returning soldiers",
          "Because the United Nations threatened sanctions unless Britain widened the vote",
        ],
        answerIndex: 1,
        explanation:
          "Alongside public pressure, party competition drove 1867 and 1884: Disraeli's Conservatives (1867) and Gladstone's Liberals (1884) each hoped newly enfranchised voters would back their party. Linking them to returning First World War soldiers confuses 1867 and 1884 with the 1918 Act.",
        difficulty: "core",
        guideRef: "widening-the-vote",
        hints: [
          "Spot the anachronisms: Divine Right ended in 1689, the First World War ended in 1918, and the UN began in 1945.",
          "Think about why rival political parties might compete to give new groups of men the vote.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q13",
        question:
          "The UDHR (1948) was not legally binding. How were some of its human rights principles later given real legal force?",
        options: [
          "Through later binding treaties like the 1966 UN covenants and the 1950 European Convention on Human Rights, which set up its own court",
          "By inserting all 30 UDHR articles directly into England's medieval Magna Carta in 1949",
          "By empowering the UN General Assembly to abolish national parliaments in member countries",
          "They never gained binding legal force in any international treaty or regional court",
        ],
        answerIndex: 0,
        explanation:
          "Although the 1948 UDHR itself was a non-binding declaration, later binding treaties — such as the UN covenants of 1966 — and regional systems like the European Convention on Human Rights (1950) enabled people to take governments to court. Claiming its principles never gained legal force anywhere ignores those treaties and courts.",
        difficulty: "core",
        guideRef: "human-rights-after-1945",
        hints: [
          "Look at the misconceptions and real-world notes in Section 5 of the guide.",
          "What turns a declaration into something a court can enforce?",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q14",
        question: "Which feature of Singapore's parliamentary system today was inherited directly from Britain's Westminster model?",
        options: [
          "Compulsory voting for every registered citizen in parliamentary general elections",
          "Group Representation Constituencies electing multiracial teams of MPs together",
          "Constituency MPs, with the party holding a parliamentary majority forming government",
          "A directly elected President exercising custodial powers over the national reserves",
        ],
        answerIndex: 2,
        explanation:
          "Singapore inherited the Westminster parliamentary framework in which MPs are elected in constituencies and the party with a majority in Parliament forms the government. Compulsory voting (1959), GRCs (1988) and the elected President (1991/1993) are distinctive Singaporean features that differ from Britain's system.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Three of these features are specifically *different* from Britain's system today.",
          "Which one describes how both Britain and Singapore form a government in Parliament?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q15",
        question: "In Singapore's first elections on 20 March 1948, why did elected members still NOT control the colonial Legislative Council?",
        options: [
          "Women were barred from standing for office or voting in Singapore until 1959",
          "Only 6 seats were elected, so officials and nominated members stayed the majority",
          "Singapore had already merged with Malaysia and sent its MPs to Kuala Lumpur",
          "Compulsory voting applied only to British army officers and senior colonial staff",
        ],
        answerIndex: 1,
        explanation:
          "In 1948 only 6 seats in the Legislative Council were elected, so appointed colonial officials and nominated members still outnumbered elected representatives. Saying Singapore was part of Malaysia is an anachronism (merger was 1963), and women were actually allowed to vote in 1948.",
        difficulty: "core",
        guideRef: "democracy-in-singapore",
        hints: [
          "Check the number of elected seats in 1948 and who held the rest of the seats.",
          "Eliminate anachronisms from 1959 (compulsory voting) and 1963 (merger).",
        ],
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q16",
        question:
          "> “No suspending laws and no taxes without Parliament's consent; no standing army in peacetime without Parliament's consent; free elections, free speech in Parliament, and Parliaments held frequently.” — Summary of the Bill of Rights, 1689\n\nWhy do historians call the Bill of Rights a turning point for **Parliament** rather than a turning point for **democracy**?",
        options: [
          "William and Mary ignored the Bill of Rights and ruled without calling Parliament for eleven years",
          "It granted parliamentary votes to women aged over 30 while barring working-class men from elections",
          "It abolished the British monarchy and created a military republic led by Oliver Cromwell as Protector",
          "It shifted real power from Crown to Parliament, yet only a small minority of wealthy men could vote",
        ],
        answerIndex: 3,
        explanation:
          "The 1689 Bill of Rights permanently made the monarch subject to Parliament's laws, yet it did not widen the franchise — only a tiny minority of wealthy men could vote for MPs. Dissolving Parliament for eleven years describes Charles I's Personal Rule (1629–40), and Cromwell died in 1658, long before 1689.",
        difficulty: "challenge",
        guideRef: "parliament-vs-crown",
        hints: [
          "Separate two questions: 'Does Parliament control the monarch?' and 'Do ordinary people choose Parliament?'",
          "Who could actually vote in England in 1689?",
          "Watch out for chronology traps from 1629–40, 1653–58 and 1918.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q17",
        question: "Which list puts these milestones in Britain's voting history in the correct chronological order?",
        options: [
          "40-shilling county rule (c. 1430) → Great Reform Act (1832) → Secret ballot (1872) → Equal Franchise Act (1928) → Plural voting abolished (1948)",
          "Great Reform Act (1832) → 40-shilling county rule (c. 1430) → Secret ballot (1872) → Plural voting abolished (1948) → Equal Franchise Act (1928)",
          "40-shilling county rule (c. 1430) → Secret ballot (1872) → Great Reform Act (1832) → Equal Franchise Act (1928) → Plural voting abolished (1948)",
          "40-shilling county rule (c. 1430) → Great Reform Act (1832) → Equal Franchise Act (1928) → Secret ballot (1872) → Plural voting abolished (1948)",
        ],
        answerIndex: 0,
        explanation:
          "The correct order spans over five centuries: 40-shilling freehold rule (c. 1430) → Great Reform Act (1832) → Ballot Act (1872) → Equal Franchise Act (1928) → abolition of plural voting (1948). Putting plural voting before 1928 misses a key continuity: university graduates and business owners kept a second vote for twenty years after women gained equal terms.",
        difficulty: "challenge",
        guideRef: "widening-the-vote",
        hints: [
          "Check the first and last dates first: c. 1430 is medieval, and plural voting ended after the Second World War (1948).",
          "Did the secret ballot come before or after the Great Reform Act of 1832?",
          "Check 1928 vs 1948 — equal terms for women came twenty years before 'one person, one vote'.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q18",
        question: "How can **majority rule** (elections) and **human rights** sometimes come into tension, as shown in this topic?",
        options: [
          "Universal adult suffrage makes it impossible for any country to maintain written laws or courts",
          "International human rights declarations forbid democratic countries from holding secret elections",
          "An elected majority can pass laws stripping minorities of rights, which human rights forbid",
          "Representative democracies are never permitted to let independent courts review government laws",
        ],
        answerIndex: 2,
        explanation:
          "The 1930s showed that elections alone do not guarantee freedom: Hitler's party won the most seats and used state laws to strip minorities of rights, which is why the UDHR protects individuals and minorities even against a majority or government. Claiming human rights forbid secret elections is false — Article 21 explicitly calls for genuine secret elections.",
        difficulty: "challenge",
        guideRef: "human-rights-after-1945",
        hints: [
          "Recall the Section 5 'Think deeper' question: democracy means rule by the majority, while human rights protect individuals and minorities.",
          "Think of Germany in the 1930s or segregated laws in democracies — can a majority vote away someone's rights?",
          "Check UDHR Article 21 and Article 10 to rule out false statements about elections and courts.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q19",
        question:
          "Compare the pace of widening representation in Britain (1832–1928) and Singapore (1948–1959). Which conclusion is best supported by the evidence?",
        options: [
          "Britain widened representation far faster than Singapore, completing the shift to equal voting in eleven years",
          "Both countries took almost a full century to move from restricted colonial councils to universal adult voting",
          "Neither Britain nor Singapore changed who qualified to vote in elections until after the 1969 voting-age Act",
          "Singapore moved to a fully elected Assembly in 11 years (1948–59), while Britain took 96 years (1832–1928)",
        ],
        answerIndex: 3,
        explanation:
          "Singapore expanded from 6 elected seats (1948) to a fully elected 51-seat Assembly with compulsory voting (1959) in just 11 years amid Asian decolonisation, whereas Britain took 96 years from the 1832 Great Reform Act to the 1928 Equal Franchise Act. Swapping the two countries reverses the actual rate of change.",
        difficulty: "challenge",
        guideRef: "democracy-in-singapore",
        hints: [
          "Calculate both time spans: 1928 − 1832 = 96 years; 1959 − 1948 = 11 years.",
          "Which country changed faster, and what wider historical force (decolonisation) helps explain why?",
          "Avoid statements that reverse the two countries or ignore 1918/1928 and 1955/1959.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "democracy-rights-m6-q20",
        question:
          "Britain abolished the slave trade in 1807, yet did not abolish slavery in most of the British Empire until 1833. Why was ending the **trade** easier for Parliament to pass than abolishing **slavery** itself?",
        options: [
          "No enslaved people remained living or working in any British colony after the 1807 Act passed",
          "Abolishing slavery took owners' 'property', and wealthy owners in Parliament demanded £20m compensation",
          "Parliament had no constitutional authority to pass laws affecting British colonies until 1833",
          "Campaigners such as Olaudah Equiano and William Wilberforce opposed freeing enslaved workers",
        ],
        answerIndex: 1,
        explanation:
          "Ending the trade stopped new shipments of enslaved Africans without immediately taking away plantation owners' existing 'property'; abolishing slavery itself threatened powerful slave-owning interests represented in Parliament, who accepted the 1833 Act only with £20 million in compensation and forced 'apprenticeships' until 1838. Saying no enslaved people lived in British colonies after 1807 is the classic confusion between abolishing the trade and abolishing slavery.",
        difficulty: "challenge",
        guideRef: "age-of-revolutions",
        hints: [
          "Ask 'who benefits?' — who owned plantations and held political influence in Britain's Parliament before 1832?",
          "Think about the difference between banning future sales (1807) and freeing people already treated as 'property' (1833).",
          "What huge payout in 1833 proves how strongly slave owners protected their financial interests?",
        ],
        strategy: "Ask \"who benefits?\"",
      },
    ],
  },
];
