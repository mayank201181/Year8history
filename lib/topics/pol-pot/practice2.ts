import type { Paper } from "../../types.ts";

// Sensitive topic: the Khmer Rouge genocide. Written papers focus on causation, evidence, comparison, justice and memory.

export const morePapers: Paper[] = [
  // ======================================================================= P3
  {
    id: "pol-pot-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "pol-pot-p3-q01",
        question: "Describe two ways Prince Norodom Sihanouk's policy of neutrality in the 1960s was a fragile balancing act. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, Sihanouk tried to keep Cambodia out of the Vietnam War and broke off diplomatic relations with the USA in 1965, which angered American leaders. Second, he quietly let North Vietnamese troops use remote eastern border areas and receive supplies through the port of Sihanoukville, meaning Cambodia risked being dragged straight into the fighting if the war widened.",
        markScheme: [
          {
            point: "Describes breaking off relations with the USA (1965) while trying to stay out of the Vietnam War",
            keywords: ["1965", "broke off", "usa", "vietnam war", "keep cambodia out", "neutral"],
          },
          {
            point: "Describes quietly letting North Vietnamese troops use border areas and/or the port of Sihanoukville",
            keywords: ["north vietnamese", "border", "sihanoukville", "port", "supplies", "quietly"],
          },
        ],
        commonError: "Describing Sihanouk's neutrality as completely peaceful and balanced without mentioning that he quietly allowed North Vietnamese forces to use Cambodian border areas and Sihanoukville.",
        difficulty: "warmup",
        guideRef: "cambodia-before-1970",
        hints: [
          "Think about how Sihanouk dealt with the USA in 1965, and how he dealt with North Vietnam along Cambodia's border and coast.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q02",
        question: "Explain what the Khmer Rouge meant by 'Angkar' and give one example of how the leadership hid its identity from ordinary Cambodians. (2 marks)",
        marks: 2,
        modelAnswer:
          "'Angkar' meant 'the Organisation' — the secretive, faceless Khmer Rouge leadership that ordinary people were ordered to obey without knowing who ran it. One example of this secrecy is that top leaders used code names such as 'Brother Number One' for Pol Pot and 'Brother Number Two' for Nuon Chea (few people knew Pol Pot was Saloth Sar, and the Communist Party did not even announce its existence until September 1977).",
        markScheme: [
          {
            point: "Defines Angkar as 'the Organisation', the secretive leadership everyone had to obey",
            keywords: ["organisation", "organization", "secret", "faceless", "obey", "leadership"],
          },
          {
            point: "Gives a concrete example of hiding identity (code names, Pol Pot/Saloth Sar, or Communist Party hidden until September 1977)",
            keywords: ["brother number one", "brother number two", "code name", "saloth sar", "september 1977", "1977"],
          },
        ],
        commonError: "Translating 'Angkar' as 'the Brotherhood' because of the code names like 'Brother Number One', instead of 'the Organisation'.",
        difficulty: "warmup",
        guideRef: "khmer-rouge-take-power",
        hints: [
          "Start with the literal meaning of 'Angkar' and why it sounded impersonal.",
          "Then add one specific fact about code names, Pol Pot's real name, or September 1977.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q03",
        question: "Explain why the coup of 18 March 1970 proved to be a major turning point in favour of the Khmer Rouge. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, when the National Assembly removed Sihanouk while he was abroad, General Lon Nol set up the US-backed Khmer Republic — a weak, corrupt government whose army was crippled by 'phantom soldiers' and soaring prices, giving the Khmer Rouge a far weaker opponent to fight. Second, from exile in Beijing, Sihanouk formed an alliance with his former enemies, the Khmer Rouge, and called on Cambodians to join the struggle. Third, because millions of peasants revered Sihanouk, his prestige brought the small jungle group thousands of recruits while the Khmer Rouge kept real power for themselves.",
        markScheme: [
          {
            point: "Explains that the coup replaced Sihanouk with Lon Nol's weak, corrupt, US-backed Khmer Republic",
            keywords: ["lon nol", "khmer republic", "corrupt", "weak", "phantom", "national assembly"],
          },
          {
            point: "Explains that the coup pushed Sihanouk in exile in Beijing to ally with the Khmer Rouge",
            keywords: ["beijing", "exile", "alliance", "allied", "old enemies", "backed"],
          },
          {
            point: "Explains the impact on recruitment: peasants revered Sihanouk and joined in thousands, while the Khmer Rouge kept control",
            keywords: ["peasants", "revered", "recruits", "thousands", "real power", "prestige"],
          },
        ],
        commonError: "Writing as if Pol Pot led the 1970 coup — Lon Nol led the coup against Sihanouk, and it accidentally strengthened Pol Pot's Khmer Rouge.",
        difficulty: "core",
        guideRef: "war-spills-over",
        hints: [
          "Separate what happened inside Phnom Penh (who took power?) from what happened in exile in Beijing.",
          "Why did ordinary peasants respond so strongly when Sihanouk spoke out after March 1970?",
          "Use linking words like 'this meant that' to show why a tiny rebel group grew into a mass army.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q04",
        question: "Describe three ways the Khmer Rouge attacked religion, education and family life in order to erase Cambodia's old society. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, the regime abolished religion: Buddhist monks were forced to leave their orders and Islam, the faith of the Cham minority, was banned. Second, it dismantled education by closing schools and universities, destroying many books and libraries, and targeting teachers and students as suspicious links to the old city elite. Third, it broke up traditional family life by moving children into youth groups, encouraging them to report on adults, making families eat in communal canteens and letting Angkar arrange marriages.",
        markScheme: [
          {
            point: "Describes attack on religion (Buddhist monks forced from orders, temples closed/destroyed, or Islam banned for the Cham)",
            keywords: ["buddhist", "monks", "islam", "cham", "temples", "banned"],
          },
          {
            point: "Describes attack on education (schools/universities closed, books/libraries destroyed, or teachers targeted)",
            keywords: ["schools", "universities", "books", "libraries", "teachers", "closed"],
          },
          {
            point: "Describes attack on family life (children moved to youth groups, reporting on adults, arranged marriages, or communal canteens)",
            keywords: ["youth groups", "report", "marriages", "communal", "canteens", "children"],
          },
        ],
        commonError: "Writing about money and private property instead of the three areas specifically asked for in the question (religion, education and family life).",
        difficulty: "core",
        guideRef: "year-zero",
        hints: [
          "Make sure you write one clear sentence with precise detail for *each* of the three areas named in the prompt.",
          "Think about Buddhist monks and the Cham, schools and books, and youth groups and arranged marriages.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q05",
        question: "Explain the role of S-21 (Tuol Sleng) and Choeung Ek in the Khmer Rouge system of terror. (3 marks)",
        marks: 3,
        modelAnswer:
          "S-21 was a secret interrogation prison set up inside Tuol Sleng, a former Phnom Penh high school, run by Kaing Guek Eav, known as Duch. Historians estimate that between 12,000 and 20,000 prisoners — including many Khmer Rouge members accused of treachery — were photographed and forced to sign false confessions there, with only a handful surviving. Most prisoners were then taken about 15 km outside the city to Choeung Ek, one of hundreds of 'killing fields' containing around 20,000 mass graves across Cambodia, where they were executed to eliminate suspected enemies of Angkar.",
        markScheme: [
          {
            point: "Identifies S-21 as a secret prison in a former Phnom Penh high school (Tuol Sleng) run by Duch",
            keywords: ["high school", "secret prison", "duch", "kaing guek eav", "phnom penh", "interrogation"],
          },
          {
            point: "Describes what happened inside S-21 (12,000–20,000 held, including Khmer Rouge members, photographed, forced false confessions, handful survived)",
            keywords: ["confessions", "photographed", "12,000", "20,000", "khmer rouge members", "handful"],
          },
          {
            point: "Explains Choeung Ek's role as the killing field (~15 km away) where most S-21 prisoners were executed and buried in mass graves",
            keywords: ["15 km", "killing field", "killing fields", "executed", "mass graves", "killed"],
          },
        ],
        commonError: "Swapping the two sites — S-21 (Tuol Sleng) was the interrogation prison inside Phnom Penh, while Choeung Ek was the killing field outside the city.",
        difficulty: "core",
        guideRef: "genocide-and-fall",
        hints: [
          "Keep the two places distinct: what happened *inside* Phnom Penh, and what happened 15 km *outside* it?",
          "Include Duch, forced confessions, the estimated number of prisoners and why Khmer Rouge members themselves were held there.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q06",
        question: "Explain why purges and killings inside Democratic Kampuchea grew worse in 1977–78 instead of settling down once the regime controlled the country. (4 marks)",
        marks: 4,
        modelAnswer:
          "The Khmer Rouge leadership believed society could be remade completely in just a few years and set impossible farming targets, such as 3 tonnes of rice per hectare — about three times normal yields. Because these targets inevitably failed and harvests fell short, the leaders refused to admit their own policies were flawed; instead, they blamed hidden 'enemies' and 'traitors' for sabotaging the revolution. That paranoia drove ever-wider purges that reached deep into the Khmer Rouge's own ranks, sending party cadres to S-21 to sign false confessions and triggering violent purges in Cambodia's Eastern Zone in 1978. Each wave of arrests created new lists of 'suspects', turning terror into a self-feeding cycle that intensified right up to the regime's collapse.",
        markScheme: [
          {
            point: "Explains the impossible economic/farming targets (e.g. 3 tonnes of rice per hectare, three times normal yields)",
            keywords: ["impossible", "3 tonnes", "three times", "targets", "harvest", "plan"],
          },
          {
            point: "Explains that leaders blamed failures on hidden 'enemies' or 'traitors' rather than on their own plan",
            keywords: ["blamed", "enemies", "traitors", "sabotage", "sabotaging", "refused to admit"],
          },
          {
            point: "Gives specific evidence of purges widening into the party itself (S-21 cadres / 1978 Eastern Zone purges)",
            keywords: ["eastern zone", "1978", "s-21", "cadres", "own ranks", "false confessions"],
          },
          {
            point: "Explains the escalating cycle — forced confessions and fear produced more suspects rather than stability",
            keywords: ["cycle", "escalat", "paranoia", "suspects", "wider", "self-feeding"],
          },
        ],
        commonError: "Explaining only why the Khmer Rouge hated city dwellers in 1975, instead of explaining why purges *intensified* in 1977–78 and turned against the regime's own members.",
        difficulty: "core",
        guideRef: "year-zero",
        hints: [
          "Start with the unrealistic rice plan (3 tonnes per hectare) — what happened when cooperatives failed to meet it?",
          "When fanatical rulers refuse to blame their own plan, whom do they blame?",
          "Bring in specific evidence from 1977–78: S-21 prisoners and the Eastern Zone purges.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q07",
        question: "Explain why it took until 2006 for a UN-backed court (the ECCC) to begin trying Khmer Rouge leaders, and summarise the verdicts it reached. (4 marks)",
        marks: 4,
        modelAnswer:
          "Justice was delayed for decades because the Khmer Rouge did not disappear in January 1979: they retreated to jungle bases near the Thai border, still commanded an army, held Cambodia's UN seat with Cold War backing from China, the USA and ASEAN, and fought a civil war until the movement collapsed in the late 1990s. Only then could Cambodia and the United Nations agree in 2003 to create a hybrid court with Cambodian and international judges, which began work in 2006. The court first convicted Duch, head of S-21, in 2010 of crimes against humanity, raising his sentence to life imprisonment on appeal in 2012. In 2014 and again for genocide in November 2018, Nuon Chea and Khieu Samphan received life sentences, while Ieng Sary died in 2013 before a verdict and Pol Pot had already died in 1998.",
        markScheme: [
          {
            point: "Explains the long delay (armed Khmer Rouge on Thai border, civil war into late 1990s, Cold War backers / UN seat)",
            keywords: ["civil war", "thai border", "1990s", "cold war", "un seat", "army"],
          },
          {
            point: "Describes the creation of the ECCC (agreed 2003, hybrid court with Cambodian and international judges)",
            keywords: ["2003", "hybrid", "cambodian", "international judges", "united nations", "agreed"],
          },
          {
            point: "Summarises Duch's verdict (head of S-21, convicted 2010, life sentence on appeal 2012)",
            keywords: ["duch", "2010", "2012", "appeal", "crimes against humanity", "s-21"],
          },
          {
            point: "Summarises the senior leaders' outcomes (Nuon Chea and Khieu Samphan convicted 2014 and of genocide 2018 — life; Ieng Sary died 2013 / Pol Pot died 1998)",
            keywords: ["nuon chea", "khieu samphan", "genocide", "2018", "ieng sary", "1998"],
          },
        ],
        commonError: "Claiming that Pol Pot was convicted by the ECCC, or claiming the outside world simply did not know about the killings until the 2000s.",
        difficulty: "core",
        guideRef: "justice-and-memory",
        hints: [
          "Split your answer into two halves: first *why* no proper court could be set up during the 1980s and 1990s, then *what* the ECCC decided.",
          "Remember all four accused leaders (Duch, Nuon Chea, Khieu Samphan, Ieng Sary) and why Pol Pot was never tried.",
          "Check both dates for Duch (2010 and 2012) and for Nuon Chea and Khieu Samphan (2014 and 2018).",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q08",
        question: "A student writes: 'Because Cambodia had a poor countryside and one-man rule under Sihanouk, the Khmer Rouge takeover was already inevitable in 1968.' Using evidence from Cambodia before and after 1970, evaluate how convincing this claim is. (4 marks)",
        marks: 4,
        modelAnswer:
          "The student rightly spots important long-term conditions: most Cambodians were poor, indebted rice farmers who felt distant from French-influenced Phnom Penh, while Sihanouk's 15-year dominance and police harassment left no strong independent institutions to hold the country together if he fell. However, calling a Khmer Rouge victory 'inevitable' in 1968 is unconvincing because at that time the rebels had only a few thousand jungle fighters and very little popular support. What turned those background weaknesses into revolution were later short-term crises — US bombing from 1969 to 1973 (kept secret at first), Lon Nol's March 1970 coup, Sihanouk's decision from exile to back the rebels, and military help from North Vietnam and China. Overall the claim goes too far: pre-1970 conditions made Cambodia vulnerable to a crisis, not doomed to a Khmer Rouge takeover.",
        markScheme: [
          {
            point: "Acknowledges the real pre-1970 vulnerabilities (rural poverty/debt, city–countryside divide, one-man rule / weak institutions)",
            keywords: ["rice farmers", "debt", "phnom penh", "institutions", "long-term", "police"],
          },
          {
            point: "Challenges 'inevitable' using 1968–69 evidence (Khmer Rouge had only a few thousand fighters and little support)",
            keywords: ["few thousand", "little support", "small", "jungle", "tiny", "unconvincing"],
          },
          {
            point: "Explains the later short-term causes needed for victory (US bombing 1969–73, 1970 coup, Sihanouk's alliance, North Vietnam/China)",
            keywords: ["bombing", "coup", "1970", "alliance", "north vietnam", "china"],
          },
          {
            point: "Reaches a clear historical judgement distinguishing vulnerability from inevitability",
            keywords: ["overall", "vulnerable", "not doomed", "goes too far", "disagree", "conditions"],
          },
        ],
        commonError: "Agreeing blindly with the word 'inevitable' — historians distinguish between long-term conditions that create vulnerability and later events that actually trigger a takeover.",
        difficulty: "challenge",
        guideRef: "cambodia-before-1970",
        hints: [
          "First ask: what is *accurate* in what the student wrote about Cambodia before 1970?",
          "Then test the word 'inevitable' against the actual size of the Khmer Rouge in 1968–69.",
          "List the events *after* 1968 that transformed a tiny jungle group into an army of tens of thousands, then finish with a clear judgement.",
        ],
        strategy: "Consider the counterfactual",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q09",
        question:
          "After January 1979, countries including China, the USA and ASEAN members publicly condemned Khmer Rouge crimes, yet still allowed the Khmer Rouge (and later a coalition including them) to keep Cambodia's seat at the United Nations for years. Explain why foreign governments made this choice and evaluate what it shows about how the Cold War shaped South-East Asia. (4 marks)",
        marks: 4,
        modelAnswer:
          "Foreign governments made this choice because of Cold War geopolitics: Vietnam was backed by the Soviet Union, so China, the USA and ASEAN (including Singapore) strongly opposed Vietnam's military occupation of Cambodia and refused to recognise the new Vietnamese-backed People's Republic of Kampuchea in Phnom Penh. By voting to keep the ousted regime — and later a coalition including the Khmer Rouge — in Cambodia's UN seat, they tried to pressure Vietnam to withdraw. This shows that Cold War rivalries and fear of Soviet-backed expansion frequently outweighed human rights and the scale of the Khmer Rouge's crimes, even though those crimes were already widely known after 1979. Crucially, the choice had grave consequences inside Cambodia: international backing and diplomatic recognition helped the Khmer Rouge hold out near the Thai border, prolonged civil war into the late 1990s and delayed any war-crimes court for decades.",
        markScheme: [
          {
            point: "Explains the Cold War motive (Vietnam was Soviet-backed, so China, USA and ASEAN opposed its occupation and refused to recognise the People's Republic of Kampuchea)",
            keywords: ["soviet", "occupation", "recognise", "recognize", "people's republic", "opposed"],
          },
          {
            point: "Explains the diplomatic goal (pressuring Vietnam to withdraw rather than accepting an invasion)",
            keywords: ["withdraw", "pressure", "invasion", "geopolitics", "rivalry", "rivalries"],
          },
          {
            point: "Evaluates what it reveals about the Cold War (strategic rivalry outweighed human rights / well-known crimes)",
            keywords: ["outweighed", "human rights", "widely known", "strategic", "expansion", "priorit"],
          },
          {
            point: "Explains the long-term consequence inside Cambodia (helped Khmer Rouge survive on Thai border, prolonged civil war into 1990s, delayed justice)",
            keywords: ["thai border", "civil war", "1990s", "delayed", "justice", "survive"],
          },
        ],
        commonError: "Claiming foreign governments kept the Khmer Rouge at the UN because nobody knew about the killings — the crimes were already widely known after Tuol Sleng was discovered in 1979.",
        difficulty: "challenge",
        guideRef: "genocide-and-fall",
        hints: [
          "Zoom out to the Cold War: which superpower backed Vietnam in 1979, and who were its rivals?",
          "Ask what mattered more to foreign governments in the 1980s — opposing Vietnam's occupation or punishing Khmer Rouge crimes?",
          "Finish by linking that international decision to what happened inside Cambodia during the 1980s and 1990s.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "pol-pot-p3-q10",
        question: "'The Khmer Rouge regime's policies were driven more by a desire to build an ideal peasant society than by a desire for total control.' How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "There is strong evidence that utopian ideology drove Khmer Rouge policies. Influenced by Maoism (even claiming a 'Super Great Leap Forward'), extreme pride in Angkor and total self-reliance, the leaders wanted 'Year Zero' — a completely pure, classless agrarian nation of peasant rice farmers. That vision explains why they abolished money, blew up the national bank, eliminated private property, forced everyone into rural cooperatives and demanded 3 tonnes of rice per hectare. On the other hand, nearly every policy also delivered total political control. Emptying Phnom Penh scattered over 2 million potential opponents and let soldiers single out former officials; ruling in secret behind 'Angkar' stopped anyone organising against unnamed leaders; moving children into youth groups and taking cooking pots for communal canteens broke family loyalties and made everyone depend on the state for rations. Furthermore, terror systems like S-21, the killing fields of Choeung Ek, the persecution of 'New people', educated Cambodians, monks, Vietnamese and Cham Muslims, and the 1978 Eastern Zone purges went far beyond farming reform. Crucially, the two aims cannot be separated: because the leaders were fanatically certain they were building a perfect society, anyone who seemed to stand in the way or fail impossible targets was treated as an enemy to be eliminated. Overall I only partly agree: the dream of an ideal peasant society set the direction, but utopian fanaticism and total control worked together and reinforced one another.",
        markScheme: [
          {
            point: "Explains the ideological/utopian vision ('Year Zero', classless agrarian society, Maoism/'Super Great Leap Forward', self-reliance/Angkor)",
            keywords: ["year zero", "agrarian", "classless", "maoism", "super great leap", "self-reliance"],
          },
          {
            point: "Gives specific policy evidence for the peasant-society aim (abolishing money/bank/property, rural cooperatives, 3 tonnes per hectare)",
            keywords: ["national bank", "private property", "cooperatives", "3 tonnes", "money", "rice"],
          },
          {
            point: "Explains how key policies also imposed total control (evacuation scattered opposition, Angkar's secrecy, youth groups/canteens broke families and created food dependence)",
            keywords: ["angkar", "secrecy", "secret", "youth groups", "canteens", "scattered"],
          },
          {
            point: "Adds evidence of terror and targeting (S-21, Choeung Ek, New people, educated/monks/minorities, Eastern Zone purges)",
            keywords: ["s-21", "choeung ek", "new people", "cham", "eastern zone", "purges"],
          },
          {
            point: "Explains the core link: utopian certainty justified terror because anyone hindering a 'perfect' plan was treated as an enemy",
            keywords: ["cannot be separated", "perfect", "stand in the way", "enemy", "fanatic", "reinforced"],
          },
          {
            point: "Reaches a clear, balanced judgement directly answering 'how far'",
            keywords: ["overall", "partly agree", "disagree", "together", "however", "therefore"],
          },
        ],
        commonError: "Putting policies strictly into one side ('ideology') or the other ('control') without noticing how almost every 'Year Zero' change served both purposes at once.",
        difficulty: "challenge",
        guideRef: "year-zero",
        hints: [
          "Paragraph 1: build the strongest case *for* the 'ideal peasant society' side using 'Year Zero', Maoism, cooperatives and abolishing money.",
          "Paragraph 2: build the case *for* 'total control' using Phnom Penh's evacuation, Angkar's secrecy, family break-up and S-21.",
          "Paragraph 3: show why utopian ideals and terror are actually linked, not separate opposites.",
          "Finish with a clear 'Overall I partly agree / disagree...' judgement sentence.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
  // ======================================================================= P4
  {
    id: "pol-pot-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "pol-pot-p4-q01",
        question: "Explain how the Khmer Rouge used memory of the ancient Khmer Empire of Angkor to support their ideas. (2 marks)",
        marks: 2,
        modelAnswer:
          "From roughly the 9th to the 15th century, the Khmer Empire ruled much of mainland South-East Asia from Angkor and built Angkor Wat in the 12th century, a symbol still shown on Cambodia's flag. The Khmer Rouge used this proud past as extreme nationalist propaganda, arguing that if their ancestors could build Angkor, Cambodians could achieve anything — including rapid self-sufficient farming — if they relied only on themselves.",
        markScheme: [
          {
            point: "Identifies Angkor's historical greatness (ruled South-East Asia ~9th–15th century / built Angkor Wat in 12th century / symbol on Cambodia's flag)",
            keywords: ["12th century", "angkor wat", "south-east asia", "flag", "9th", "15th"],
          },
          {
            point: "Explains how the Khmer Rouge used it (extreme nationalism / arguing Cambodians could achieve anything through total self-reliance)",
            keywords: ["nationalist", "nationalism", "achieve anything", "relied only on themselves", "self-reliance", "self-sufficient"],
          },
        ],
        commonError: "Describing Angkor Wat only as a tourist site or old temple without linking it to Khmer Rouge nationalism and total self-reliance.",
        difficulty: "warmup",
        guideRef: "cambodia-before-1970",
        hints: [
          "Mention one concrete historical fact about Angkor (when it flourished or Angkor Wat), then explain the nationalist message the Khmer Rouge drew from it.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q02",
        question: "Define 'genocide' and explain why the ECCC ruled that the Khmer Rouge committed genocide against the Vietnamese and Cham peoples. (2 marks)",
        marks: 2,
        modelAnswer:
          "Genocide means acts committed with intent to destroy, in whole or in part, a national, ethnic, racial or religious group. In November 2018 the ECCC ruled that the regime committed genocide against ethnic Vietnamese and the Cham Muslim minority because the Khmer Rouge deliberately targeted them as distinct ethnic and religious groups — banning Cham religion and customs and killing large numbers of both communities.",
        markScheme: [
          {
            point: "Defines genocide accurately (intent to destroy, in whole or in part, a national, ethnic, racial or religious group)",
            keywords: ["intent", "destroy", "ethnic", "religious", "national", "racial"],
          },
          {
            point: "Explains why the ECCC applied it to Vietnamese and Cham (deliberately targeted as ethnic/religious groups; Cham Islam/customs banned and mass killings)",
            keywords: ["muslim", "minority", "islam", "customs", "targeted", "2018"],
          },
        ],
        commonError: "Defining genocide vaguely as 'killing lots of people' — in international law it specifically requires intent to destroy a national, ethnic, racial or religious group.",
        difficulty: "warmup",
        guideRef: "genocide-and-fall",
        hints: [
          "Check the four types of group named in the legal definition of genocide.",
          "Explain how the regime's treatment of the Vietnamese and the Cham Muslim minority matched that definition.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q03",
        question: "Describe the three main ideological influences that shaped Democratic Kampuchea between 1975 and 1979. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, Maoism placed peasant farmers at the heart of the revolution: Pol Pot met Mao Zedong in Beijing in 1975, relied on Chinese support, and boasted of a 'Super Great Leap Forward' with impossible rice targets. Second, extreme nationalism combined intense pride in the ancient empire of Angkor with deep hostility towards Vietnam and ethnic minorities inside Cambodia. Third, total self-reliance meant cutting Democratic Kampuchea off from almost the entire outside world, except for close allies such as China, to rebuild society from scratch.",
        markScheme: [
          {
            point: "Describes Maoism (peasants at heart of revolution, 'Super Great Leap Forward', Mao Zedong / Chinese support)",
            keywords: ["maoism", "mao", "peasants", "super great leap", "rice targets", "beijing"],
          },
          {
            point: "Describes extreme nationalism (pride in Angkor and deep hostility towards Vietnam)",
            keywords: ["nationalism", "angkor", "hostility", "vietnam", "minorities", "pride"],
          },
          {
            point: "Describes total self-reliance (cut off from almost every country except allies like China)",
            keywords: ["self-reliance", "cut off", "china", "allies", "scratch", "isolated"],
          },
        ],
        commonError: "Assuming the Khmer Rouge simply copied Soviet industrial communism — they were inspired by Maoist peasant revolution, extreme nationalism and self-reliance, and went even further than Mao.",
        difficulty: "core",
        guideRef: "khmer-rouge-take-power",
        hints: [
          "Recall the three rows in the guide's table of influences on Democratic Kampuchea.",
          "For each influence, give one concrete example of how it shaped policy or foreign relations.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q04",
        question: "Explain the difference between 'ideology' and 'motivation' when historians study why ordinary Cambodian villagers joined the Khmer Rouge between 1970 and 1975. (3 marks)",
        marks: 3,
        modelAnswer:
          "Ideology refers to the political beliefs of the Khmer Rouge leaders — the Marxism Saloth Sar absorbed in Paris, Maoism and the radical aim of creating a classless peasant society. Motivation, by contrast, refers to the practical and personal reasons why ordinary villagers actually joined or supported the rebels. Most peasants did not sign up because they understood communist theory; they joined out of grief and anger at the 1969–73 US bombing, deep loyalty to Prince Sihanouk after he allied with the rebels, hatred of Lon Nol's corrupt government, fear, or the feeling that there was no other choice.",
        markScheme: [
          {
            point: "Defines ideology as the leaders' political beliefs (communism/Marxism from Paris, Maoism, classless peasant society)",
            keywords: ["leaders", "believed", "beliefs", "marxism", "communist", "theory"],
          },
          {
            point: "Defines motivation as the personal/practical reasons ordinary people followed or joined",
            keywords: ["ordinary", "reasons", "followed", "personal", "practical", "why"],
          },
          {
            point: "Gives at least two concrete non-ideological peasant motivations (grief/anger at bombing, loyalty to Sihanouk, hatred of Lon Nol's corruption, fear)",
            keywords: ["bombing", "anger", "sihanouk", "loyalty", "corrupt", "grief"],
          },
        ],
        commonError: "Assuming that because thousands of peasants fought for the Khmer Rouge in 1970–75, they must all have supported Pol Pot's 'Year Zero' policies.",
        difficulty: "core",
        guideRef: "war-spills-over",
        hints: [
          "First define both terms clearly: whose beliefs are 'ideology', and whose reasons are 'motivation'?",
          "Picture a farmer in eastern Cambodia in 1972: list specific reasons that pushed villagers towards the rebels.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q05",
        question: "Explain why historians state the death toll under the Khmer Rouge as an estimate (around 1.5–2 million) rather than an exact number, and why this careful wording matters. (3 marks)",
        marks: 3,
        modelAnswer:
          "Between 1975 and 1979 Cambodia's population was roughly 8 million, so around 1.5–2 million deaths meant losing roughly a fifth to a quarter of all Cambodians. Exact figures will never be known because millions were uprooted during chaotic evacuations, and deaths occurred through starvation, overwork and untreated illnesses like malaria alongside unrecorded executions across hundreds of killing fields containing around 20,000 mass graves. Using careful language such as 'historians estimate' matters because accuracy builds historical credibility and prevents anyone dismissing the massive scale of the tragedy over minor disputes in numbers.",
        markScheme: [
          {
            point: "States the estimated scale accurately in context (roughly a fifth to a quarter of a population of about 8 million)",
            keywords: ["8 million", "fifth", "quarter", "population", "scale", "one in four"],
          },
          {
            point: "Explains why exact figures cannot be known (chaotic evacuations, starvation/overwork/disease, unrecorded killings across hundreds of sites / ~20,000 mass graves)",
            keywords: ["starvation", "disease", "malaria", "mass graves", "20,000", "unrecorded"],
          },
          {
            point: "Explains why careful wording matters (historical accuracy, honesty about evidence, prevents denial or dismissal of the scale)",
            keywords: ["accuracy", "credible", "credibility", "evidence", "denial", "honest"],
          },
        ],
        commonError: "Writing the death toll as a single exact figure (such as 'exactly 2 million people') instead of presenting it accurately as an estimate.",
        difficulty: "core",
        guideRef: "genocide-and-fall",
        hints: [
          "Put the 1.5–2 million figure next to Cambodia's total population (about 8 million).",
          "Explain what made record-keeping impossible during 1975–79 — think of all the causes of death, not just S-21.",
          "Finally, explain why honest historians prefer a well-supported range over a fake exact figure.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q06",
        question: "Compare the treatment of 'Base' (Old) people and 'New' people under the Khmer Rouge, and explain why the regime created this divide. (4 marks)",
        marks: 4,
        modelAnswer:
          "'Base' (Old) people were rural peasants from areas the Khmer Rouge had already controlled before 1975; they were given slightly more food and a little more trust by cooperative leaders. By contrast, 'New' people — also called '17 April people' — were the city dwellers forced out of Phnom Penh and other towns in April 1975, and they suffered the smallest rations, the hardest forced labour and constant suspicion. The regime created this divide partly for ideological reasons: it saw cities as corrupt, capitalist and tainted by French or American influence, so city dwellers were distrusted as remnants of the old society. It also served a political control purpose, rewarding areas that had backed the movement earlier while keeping suspected 'enemies' weak, watched and easy to single out.",
        markScheme: [
          {
            point: "Describes 'Base' (Old) people (peasants from areas held before 1975; slightly more food and trust)",
            keywords: ["before 1975", "peasants", "slightly more", "trust", "rural", "countryside"],
          },
          {
            point: "Contrasts 'New' people ('17 April people' evacuated from cities in 1975; least food, hardest work, constant suspicion)",
            keywords: ["17 april", "city", "evacuated", "smallest rations", "hardest", "suspicion"],
          },
          {
            point: "Explains the ideological reason (cities viewed as corrupt, foreign, capitalist remnants of the old society)",
            keywords: ["corrupt", "capitalist", "foreign", "old society", "ideological", "french"],
          },
          {
            point: "Explains the control reason (rewarding loyal base areas while keeping suspected opponents weak and watched)",
            keywords: ["control", "loyal", "watched", "weak", "enemies", "reward"],
          },
        ],
        commonError: "Describing 'New people' as babies born after 1975, or describing the two groups separately without explaining *why* the Khmer Rouge divided the population this way.",
        difficulty: "core",
        guideRef: "year-zero",
        hints: [
          "Use comparative language ('whereas', 'by contrast') when setting 'Base' people alongside 'New' people.",
          "Remember the alternative name '17 April people' — what date does that point to?",
          "Then give two reasons for the divide: one ideological (attitude to cities) and one about political control.",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q07",
        question: "Describe two ways — apart from the ECCC court trials — that Cambodia and survivors have kept the memory of Khmer Rouge victims alive, and explain why remembrance matters. (4 marks)",
        marks: 4,
        modelAnswer:
          "One way is through physical memorials and archives: the former S-21 prison at Tuol Sleng is now a genocide museum, a memorial at Choeung Ek honours those murdered at the killing fields, and the Documentation Center of Cambodia collects evidence and survivors' stories. A second way is through education and survivor testimony: since 2009 the history of Democratic Kampuchea has been taught in Cambodian schools, while survivors such as the painter Vann Nath and the writer Loung Ung (*First They Killed My Father*) have shared personal accounts. Remembrance matters deeply because genocide relies on turning human beings into anonymous categories and statistics; naming victims restores their humanity and establishes facts that cannot easily be denied. It also helps younger generations in Cambodia and worldwide recognise the warning signs of dehumanising language and dictatorship early.",
        markScheme: [
          {
            point: "Describes a first non-trial form of remembrance (Tuol Sleng museum, Choeung Ek memorial, or Documentation Center of Cambodia)",
            keywords: ["tuol sleng", "museum", "choeung ek", "memorial", "documentation center", "archives"],
          },
          {
            point: "Describes a second distinct form (school teaching since 2009, or survivor testimony like Vann Nath, Loung Ung, or Rithy Panh)",
            keywords: ["2009", "schools", "vann nath", "loung ung", "first they killed", "rithy panh"],
          },
          {
            point: "Explains why remembrance matters against dehumanisation (genocide turns people into categories/numbers; naming victims restores humanity and undeniable facts)",
            keywords: ["categories", "numbers", "names", "humanity", "denied", "facts"],
          },
          {
            point: "Explains its wider purpose for the future (helps younger generations recognise warning signs early)",
            keywords: ["warning signs", "future", "younger", "generations", "prevent", "learn"],
          },
        ],
        commonError: "Writing mainly about the ECCC verdicts, which the question specifically excludes ('apart from the ECCC court trials').",
        difficulty: "core",
        guideRef: "justice-and-memory",
        hints: [
          "Think of places people can visit (museums and memorials) AND voices people can read, see or study in school.",
          "Include specific names or dates (Tuol Sleng, Choeung Ek, 2009, Vann Nath, Loung Ung).",
          "In the second half, explain *what genocide tries to do to people's identities* and how remembrance reverses it.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q08",
        question:
          "When Vietnamese forces entered Phnom Penh in January 1979, they discovered thousands of prisoner photographs and signed confessions kept by Khmer Rouge staff at S-21 (Tuol Sleng). How useful are S-21's own prison photographs and signed confessions to a historian studying Democratic Kampuchea? (4 marks)",
        marks: 4,
        modelAnswer:
          "S-21's records are extremely useful as contemporary primary evidence from inside the regime: the photographs help identify individual victims — including many Khmer Rouge members — and show the organised scale of the secret prison, where an estimated 12,000 to 20,000 people were held under Duch, providing hard proof later used at the ECCC and displayed at the Tuol Sleng Genocide Museum. However, the signed confessions are completely unreliable as evidence of what prisoners had actually done, because prisoners were forced to sign false confessions so the regime could justify arresting and executing them at Choeung Ek. These files also have a major gap in scope: they reveal only one interrogation centre and hide the wider suffering across rural cooperatives, where starvation, overwork and untreated disease killed even more Cambodians. Overall, the S-21 archive is highly useful for proving how Angkar's terror system operated and for showing the leaders' paranoia, provided a historian cross-references it with survivors such as Vann Nath and wider evidence from mass graves.",
        markScheme: [
          {
            point: "Explains usefulness of the photographs and archive (contemporary primary evidence, identifies individual victims including Khmer Rouge members, proves scale 12,000–20,000, used at ECCC/museum)",
            keywords: ["primary", "identify", "12,000", "20,000", "duch", "eccc"],
          },
          {
            point: "Explains why the confessions are unreliable as factual truth (forced false confessions extracted to justify arrests and executions at Choeung Ek)",
            keywords: ["false", "forced", "unreliable", "justify", "choeung ek", "guilt"],
          },
          {
            point: "Identifies a limitation of scope/perspective (only one prison; omits starvation, overwork and disease in rural cooperatives and prisoners' real perspective)",
            keywords: ["one prison", "scope", "cooperatives", "starvation", "disease", "wider"],
          },
          {
            point: "Reaches a 'useful for what?' judgement (shows how the terror system and paranoia worked) and suggests cross-referencing with survivors/other evidence",
            keywords: ["overall", "paranoia", "cross-reference", "vann nath", "survivors", "mass graves"],
          },
        ],
        commonError: "Taking the signed confessions at face value as proof that prisoners were traitors, or dismissing the whole S-21 archive as useless because the confessions were false.",
        difficulty: "challenge",
        guideRef: "justice-and-memory",
        hints: [
          "Split the source into two parts: what do the *photographs and files* prove accurately, and why can we NOT trust what the *confessions* claim?",
          "Think about scope: what huge parts of life and death in Democratic Kampuchea happened *outside* S-21?",
          "Finish by deciding 'useful for what?' and naming other evidence (such as Vann Nath or Choeung Ek) to cross-reference against.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q09",
        question: "Explain how the relationship between the Khmer Rouge and Vietnam changed between 1970 and 1979, and explain why this shift mattered so much for Cambodia. (4 marks)",
        marks: 4,
        modelAnswer:
          "Between 1970 and 1975, North Vietnam and the Khmer Rouge were wartime allies against Lon Nol's US-backed Khmer Republic: North Vietnamese troops used eastern Cambodian border bases and the Ho Chi Minh trail, did much of the early fighting against Lon Nol's army and helped train Khmer Rouge fighters. After 1975, however, the relationship turned into bitter hostility driven by extreme Khmer Rouge nationalism: Democratic Kampuchea persecuted ethnic Vietnamese inside Cambodia and from 1977 launched raids across the border into Vietnam, killing thousands of Vietnamese civilians. When 1978 Eastern Zone purges drove Khmer Rouge officers like Heng Samrin to flee to Vietnam, Vietnam responded by invading on 25 December 1978 with around 150,000 troops and Cambodian defectors, capturing Phnom Penh on 7 January 1979. This dramatic turnaround mattered hugely because North Vietnam's early help had enabled the Khmer Rouge to win power in 1975, whereas Vietnam's later invasion ended Khmer Rouge rule yet sparked a decade of Cold War isolation and civil war.",
        markScheme: [
          {
            point: "Explains early wartime cooperation (1970–75: North Vietnam fought Lon Nol and trained the Khmer Rouge while using border bases/Ho Chi Minh trail)",
            keywords: ["allies", "trained", "train", "lon nol", "ho chi minh", "early fighting"],
          },
          {
            point: "Explains the post-1975 turn to hostility (extreme nationalism, persecuting ethnic Vietnamese, border raids from 1977 killing civilians)",
            keywords: ["hostility", "nationalism", "raids", "1977", "civilians", "ethnic vietnamese"],
          },
          {
            point: "Explains the 1978–79 climax (Eastern Zone defectors like Heng Samrin; invasion 25 December 1978 with ~150,000 troops; Phnom Penh captured 7 January 1979)",
            keywords: ["heng samrin", "25 december 1978", "150,000", "7 january 1979", "invaded", "invading"],
          },
          {
            point: "Evaluates why the shift mattered (first helped them seize power, then ended their regime and triggered Cold War conflict/civil war)",
            keywords: ["turnaround", "ended", "win power", "cold war", "civil war", "mattered"],
          },
        ],
        commonError: "Assuming Vietnam and the Khmer Rouge were always enemies from the beginning, forgetting their 1970–75 cooperation against Lon Nol.",
        difficulty: "challenge",
        guideRef: "genocide-and-fall",
        hints: [
          "Trace the timeline in two distinct phases: 1970–75 (before victory) and 1975–79 (after victory).",
          "Name concrete events in both phases: training against Lon Nol, 1977 border raids, 1978 Eastern Zone defectors and 25 December 1978 / 7 January 1979.",
          "Finish by explaining the big consequence of this reversal for Cambodia.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "pol-pot-p4-q10",
        question: "'Despite coming to power in very different countries, Hitler, Mao Zedong and Pol Pot rose to dictatorship for fundamentally similar reasons.' How far do you agree? Use evidence about all three leaders. (6 marks)",
        marks: 6,
        modelAnswer:
          "There are striking similarities in the underlying circumstances behind all three rises. First, every leader exploited a severe national crisis: Hitler gained mass support after Germany's First World War defeat and the Great Depression, Mao grew during the Japanese invasion and Chinese Civil War, and Pol Pot's Khmer Rouge expanded rapidly during the Vietnam War spillover and the 1969–73 US bombing. Second, all three faced weak, discredited governments that failed to cope — the Weimar Republic in Germany, the Nationalist (GMD) regime in China, and Lon Nol's corrupt Khmer Republic in Cambodia. However, the methods by which they seized power differed sharply. Hitler was legally appointed Chancellor in January 1933 after electoral gains within the Weimar constitution, whereas both Mao (in 1949) and Pol Pot (in 1975) won power by armed force in civil wars. Their leadership styles also contrasted strongly: Hitler relied on charismatic speeches and rallies and Mao built an enormous public cult of personality, unlike Pol Pot, who stayed hidden behind 'Angkar' and relied on Prince Sihanouk's prestige to win peasant recruits before 1975. Moreover, outside intervention played an unusually decisive role in Cambodia, where US bombing, North Vietnamese fighters and Chinese arms turned a tiny jungle group of a few thousand into a conquering army. Overall I partly agree: the *conditions* that opened the door — deep crisis combined with a weak government — were remarkably similar across Germany, China and Cambodia, yet the routes to power and leadership methods were fundamentally different.",
        markScheme: [
          {
            point: "Compares the similar role of severe crisis across all three (WWI/Depression; Japanese invasion/civil war; Vietnam War/US bombing)",
            keywords: ["depression", "japanese invasion", "us bombing", "crisis", "vietnam war", "all three"],
          },
          {
            point: "Compares weak existing governments across all three (Weimar Republic; Nationalist/GMD regime; Lon Nol's Khmer Republic)",
            keywords: ["weimar", "nationalist", "gmd", "khmer republic", "lon nol", "weak"],
          },
          {
            point: "Contrasts routes to power (Hitler legally appointed Chancellor in 1933 whereas Mao in 1949 and Pol Pot in 1975 won civil wars)",
            keywords: ["appointed", "1933", "1949", "1975", "civil wars", "whereas"],
          },
          {
            point: "Contrasts leadership styles (Hitler's charismatic speeches and Mao's cult of personality vs Pol Pot's secrecy behind Angkar / borrowing Sihanouk's prestige)",
            keywords: ["charismatic", "cult of personality", "angkar", "hidden", "sihanouk", "unlike"],
          },
          {
            point: "Notes Cambodia's distinctive outside pressures / tiny pre-crisis size (foreign war, North Vietnam and China turning a tiny group into an army)",
            keywords: ["outside", "north vietnamese", "chinese", "few thousand", "foreign", "tiny"],
          },
          {
            point: "Reaches a clear, comparative judgement distinguishing similar circumstances from different routes and styles",
            keywords: ["overall", "partly agree", "circumstances", "conditions", "methods", "different"],
          },
        ],
        commonError: "Writing three separate mini-essays on Hitler, Mao and Pol Pot without actively comparing them using words like 'both', 'all three', 'whereas' and 'unlike'.",
        difficulty: "challenge",
        guideRef: "justice-and-memory",
        hints: [
          "Organise your essay by *themes* (crisis, weak government, route to power, leadership style) rather than one leader per paragraph.",
          "Make sure every paragraph mentions specific facts about all three leaders — don't leave Mao out!",
          "Use comparative connectives ('all three', 'whereas', 'unlike') throughout.",
          "End with a balanced judgement: were the *circumstances* more similar than the *methods*?",
        ],
        strategy: "Compare case studies",
      },
    ],
  },
];
