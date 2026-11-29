import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ======================================================================= P3
  {
    id: "mao-china-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "mao-china-p3-q01",
        question: "Describe two ways foreign powers humiliated China during the 19th century. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, Britain defeated China in the First Opium War (1839–42) and forced it to sign the Treaty of Nanjing (1842), which handed Hong Kong to Britain and opened ports to foreign trade. Second, China was forced into 'unequal treaties' giving foreigners special rights such as being tried in their own courts, and was later defeated by Japan in 1894–95, losing Taiwan (before an eight-nation army crushed the Boxer Rebellion in 1900).",
        markScheme: [
          {
            point: "Describes a first example of 19th-century foreign humiliation (e.g. Opium Wars / Treaty of Nanjing 1842 / losing Hong Kong / opening treaty ports)",
            keywords: ["opium", "nanjing", "1842", "hong kong", "ports", "britain"],
          },
          {
            point: "Describes a second distinct example (e.g. unequal treaties and foreign courts / defeat by Japan 1894–95 losing Taiwan / eight-nation army in 1900)",
            keywords: ["unequal", "courts", "taiwan", "1895", "1894", "japan", "boxer", "1900", "eight-nation"],
          },
        ],
        commonError: "Giving vague statements like 'foreigners were mean to China' or mentioning Japan's 1937 invasion, which happened in the 20th century rather than the 19th.",
        difficulty: "warmup",
        guideRef: "china-in-crisis",
        hints: [
          "Stick to the 19th century (1800s): think of 1839–42, 1856–60, 1894–95 and 1900.",
          "Name two separate defeats or treaties and add a specific loss (like Hong Kong, Taiwan or foreign courts) to each.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "mao-china-p3-q02",
        question: "Explain how China's political crisis deepened between the abdication of Emperor Puyi in 1912 and the rise of the warlords after 1916. (3 marks)",
        marks: 3,
        modelAnswer:
          "Although Puyi's abdication in February 1912 ended more than 2,000 years of imperial rule, the new Republic under provisional president Sun Yat-sen was too weak to govern the whole country. General Yuan Shikai soon took over and held China together mainly by military force. When Yuan died in 1916, central authority collapsed and China split among rival regional warlords commanding private armies, leaving a power vacuum of fighting, poverty and foreign pressure.",
        markScheme: [
          {
            point: "Explains that Sun Yat-sen's new Republic was weak after more than 2,000 years of imperial rule ended",
            keywords: ["sun yat-sen", "weak", "republic", "2,000", "imperial", "provisional"],
          },
          {
            point: "Explains that General Yuan Shikai took over and held power by force until his death in 1916",
            keywords: ["yuan shikai", "general", "force", "died", "1916"],
          },
          {
            point: "Explains the result: China broke up among rival warlords with private armies, creating a dangerous power vacuum",
            keywords: ["warlords", "private armies", "split", "vacuum", "divided", "fighting"],
          },
        ],
        commonError: "Jumping straight from 1911 to Mao Zedong without explaining Yuan Shikai's takeover or how the warlord era left China divided.",
        difficulty: "warmup",
        guideRef: "china-in-crisis",
        hints: [
          "Trace the steps in order: Sun Yat-sen (1912) → who took over from him → what happened when that general died in 1916?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "mao-china-p3-q03",
        question: "Explain why the Shanghai Massacre of April 1927 was a major turning point in the history of the Chinese Communist Party. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, the Shanghai Massacre shattered the First United Front (1923–27): Chiang Kai-shek's troops and allied gangsters killed thousands of Communists and trade unionists, turning former allies into enemies in a long civil war. Second, it convinced Mao that the CCP could never rely on unarmed politics — in August 1927 he declared that 'political power grows out of the barrel of a gun' and concluded the party needed its own Red Army. Third, because China's cities were now deadly traps, Mao shifted strategy to the countryside, building rural bases such as the Jiangxi Soviet (1931) based on peasant support rather than city factory workers.",
        markScheme: [
          {
            point: "Ended the First United Front and began the civil war after Chiang's troops and gangsters killed thousands of Communists",
            keywords: ["first united front", "civil war", "chiang", "gangsters", "thousands", "killed"],
          },
          {
            point: "Taught Mao that the CCP needed its own armed force ('political power grows out of the barrel of a gun')",
            keywords: ["barrel of a gun", "gun", "army", "red army", "armed", "force"],
          },
          {
            point: "Pushed Mao away from dangerous cities towards a rural peasant strategy (e.g. mountain base / Jiangxi Soviet)",
            keywords: ["countryside", "peasants", "peasant", "rural", "jiangxi", "cities"],
          },
        ],
        commonError: "Only describing the killings in Shanghai without explaining how the massacre changed Mao's military and rural strategy.",
        difficulty: "core",
        guideRef: "nationalists-vs-communists",
        hints: [
          "Start with what ended in April 1927 (an alliance) and what began (a war).",
          "Recall Mao's blunt quotation from August 1927 — what did it mean for the CCP?",
          "Think about geography: why did Mao move from cities to the countryside?",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p3-q04",
        question: "In 1936 the American journalist Edgar Snow interviewed Mao at the Communist base and published *Red Star Over China* (1937), spreading famous stories of the Long March such as the Luding Bridge crossing (May 1935) around the world.\n\nExplain one reason why Snow's book is useful to a historian studying the Long March, and two reasons why historians must treat it with caution. (4 marks)",
        marks: 4,
        modelAnswer:
          "Snow's book is useful because he visited the Communist base and interviewed Mao and other survivors in 1936 — very soon after the march ended in October 1935 — so it preserves an immediate record of the Communists' own ideas and shows how the heroic legend spread internationally. However, historians must treat it with caution for two reasons. First, Snow was not on the march himself, so he relied heavily on what Mao and CCP leaders chose to tell him. Second, the Communists had a clear propaganda purpose — Mao called the march a 'manifesto' and a 'seeding-machine' — so episodes like the Luding Bridge were presented as heroic victories while downplaying the fact that roughly 9 out of 10 of the 86,000 marchers did not arrive. Overall, the book is much better evidence for how the CCP wanted the march remembered than as a complete military record.",
        markScheme: [
          {
            point: "Usefulness: written close to the events (1936–37) from direct interviews with Mao/survivors, showing CCP aims and how the legend spread worldwide",
            keywords: ["1936", "soon after", "direct", "interviews", "ideas", "worldwide", "spread", "remembered"],
          },
          {
            point: "Caution 1 (origin/access): Snow did not take part in the march himself and depended on what Mao and Communists told him",
            keywords: ["not on", "did not take part", "relied", "told him", "eyewitness", "second-hand"],
          },
          {
            point: "Caution 2 (purpose/exaggeration): CCP propaganda turned a retreat (about 86,000 to 8,000, ~9 in 10 lost) into a heroic myth; fighting at Luding Bridge is debated",
            keywords: ["propaganda", "heroic", "retreat", "86,000", "8,000", "9 out of 10", "exaggerated", "debated"],
          },
          {
            point: "Balanced judgement linking usefulness to provenance ('useful for what?')",
            keywords: ["overall", "however", "useful for", "better evidence", "legend", "military record"],
          },
        ],
        commonError: "Dismissing Snow's book as completely useless because he listened to Mao, instead of separating what it IS useful for from its limitations.",
        difficulty: "core",
        guideRef: "nationalists-vs-communists",
        hints: [
          "Check NOP: when did Snow interview Mao, and why does that closeness in time make his book valuable?",
          "Ask two critical questions: was Snow actually on the march, and why did Mao want to impress a foreign journalist?",
          "Finish with a short judgement about what the book is *most* useful for.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "mao-china-p3-q05",
        question: "Describe two ways the Guomindang lost popular support between 1937 and 1949, and explain how this loss of support helped the Communists win the Civil War. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, during the war against Japan (1937–45), Chiang Kai-shek's government retreated inland to Chongqing and relied on corruption, brutal forced conscription and heavy grain taxes — continuing to tax villagers even during the Henan famine of 1942–43 — which alienated peasants. Second, during the Civil War (1946–49), runaway inflation destroyed the GMD economy so that by 1948 its money was almost worthless, wiping out wages and savings and turning middle-class citizens and soldiers against Chiang. This collapse of support helped the Communists win because demoralised GMD units deserted or changed sides, handing recruits and US-supplied weapons to the People's Liberation Army, which went on to win decisive battles in Manchuria and at Huaihai (1948–49).",
        markScheme: [
          {
            point: "First GMD failure: corruption, brutal conscription and heavy grain taxes (e.g. during the 1942–43 Henan famine)",
            keywords: ["corruption", "conscription", "grain taxes", "taxes", "henan", "famine", "chongqing"],
          },
          {
            point: "Second GMD failure: runaway inflation making money almost worthless by 1948 and ruining savings/wages",
            keywords: ["inflation", "worthless", "1948", "savings", "wages", "middle"],
          },
          {
            point: "Explains the direct effect on the GMD war effort: collapsing morale, desertions and whole units changing sides",
            keywords: ["morale", "deserted", "desertions", "changed sides", "defect", "surrendered"],
          },
          {
            point: "Links to Communist victory: strengthened the PLA to win key battles (Manchuria / Huaihai 1948–49) and take power in 1949",
            keywords: ["pla", "manchuria", "huaihai", "decisive", "weapons", "recruits", "1949"],
          },
        ],
        commonError: "Listing GMD weaknesses without tracing how unpopularity turned into battlefield collapse and Communist victories.",
        difficulty: "core",
        guideRef: "war-and-communist-victory",
        hints: [
          "Pick one weakness from the wartime countryside (taxes, conscription, Henan famine) and one economic disaster from 1946–49 (inflation).",
          "Then show the chain reaction: angry soldiers and civilians → desertions → PLA victories in 1948–49.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p3-q06",
        question: "Describe the aims and methods of China's First Five-Year Plan (1953–57), and give one precise piece of evidence showing its industrial result. (3 marks)",
        marks: 3,
        modelAnswer:
          "The main aim of the First Five-Year Plan was to build up China's heavy industry — especially steelworks, mines and power stations — so the new PRC could modernise quickly. To achieve this, Mao's government copied Soviet-style central planning, using Soviet loans and thousands of Soviet advisers while pushing peasants into collective farms (cooperatives) by the end of 1956. Its industrial impact was striking: China's steel output roughly quadrupled, rising from about 1.35 million tonnes in 1952 to about 5.35 million tonnes in 1957.",
        markScheme: [
          {
            point: "States the aim: building heavy industry (steelworks, mines, power stations)",
            keywords: ["heavy industry", "steelworks", "mines", "power stations", "modernise"],
          },
          {
            point: "Describes the methods: Soviet-style central planning with Soviet loans and thousands of Soviet advisers (and/or collective farms)",
            keywords: ["soviet", "loans", "advisers", "planning", "collective", "cooperatives"],
          },
          {
            point: "Gives precise industrial evidence: steel output rose from about 1.35 million tonnes (1952) to about 5.35 million tonnes (1957) / roughly quadrupled",
            keywords: ["1.35", "5.35", "quadrupled", "four times", "steel output"],
          },
        ],
        commonError: "Confusing the First Five-Year Plan (1953–57, Soviet advisers and real steelworks) with the Great Leap Forward (1958–62, backyard furnaces and communes).",
        difficulty: "core",
        guideRef: "maos-new-china",
        hints: [
          "Focus strictly on 1953–57 — do not mention backyard furnaces or communes.",
          "Think about which communist ally helped China, what kind of factories were built, and the exact steel figures from 1952 and 1957.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "mao-china-p3-q07",
        question: "Official records show that in 1958 cadres claimed a grain harvest of 375 million tonnes when the real harvest was about 200 million tonnes, and actual output then fell to 170 million tonnes (1959) and 144 million tonnes (1960).\n\nExplain why officials sent in false reports and how those inflated figures turned falling harvests into the Great Famine. (4 marks)",
        marks: 4,
        modelAnswer:
          "Officials sent in false reports mainly out of fear. After the Anti-Rightist Campaign of 1957 labelled about 550,000 critics 'rightists', local cadres feared punishment if they admitted missing impossible Great Leap targets, so they competed to claim record harvests. Because Beijing believed the harvest was 375 million tonnes instead of around 200 million, the state collected far too much grain from the villages — and even kept exporting grain abroad — leaving peasants without enough food to survive. Meanwhile, actual grain production dropped sharply to 170 million and then 144 million tonnes because communes, backyard furnaces (taking farmers off the fields) and bad science like killing sparrows ruined farming. When Marshal Peng Dehuai warned Mao at Lushan in 1959 he was purged, so the crisis continued until an estimated 15 to 45 million people (around 30 million commonly cited) had died.",
        markScheme: [
          {
            point: "Explains why officials lied: fear of being labelled 'rightists' after the 1957 Anti-Rightist Campaign if they missed impossible targets",
            keywords: ["fear", "afraid", "rightist", "rightists", "anti-rightist", "1957", "punished"],
          },
          {
            point: "Explains the mechanism: the state collected grain based on the inflated figures and even continued exporting grain, stripping villages of food",
            keywords: ["collected", "took", "state", "export", "exporting", "villages", "not enough"],
          },
          {
            point: "Explains why actual output kept dropping (communes, backyard furnaces pulling workers from fields, bad science such as killing sparrows/close planting)",
            keywords: ["communes", "furnaces", "unharvested", "sparrows", "close planting", "insects"],
          },
          {
            point: "Explains why nobody stopped it (Peng Dehuai purged at Lushan 1959) and/or cites the famine toll carefully as an estimate (15–45 million)",
            keywords: ["peng", "lushan", "purged", "estimate", "15", "45", "30 million"],
          },
        ],
        commonError: "Repeating the numbers from the prompt without explaining *why* officials exaggerated them or *how* false claims caused the state to take too much food.",
        difficulty: "core",
        guideRef: "great-leap-forward",
        hints: [
          "Connect 1958 back to 1957: what happened to people who gave bad news or criticised the Party?",
          "Trace the grain: if Beijing thinks a village grew almost double its real crop, how much grain does the state take?",
          "Mention why actual harvests fell in 1959–60 and why no one stopped the policy at Lushan.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p3-q08",
        question: "Describe two ways the Cultural Revolution (1966–76) damaged education and culture in China. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, the Cultural Revolution severely disrupted schooling and universities. Schools closed in 1966 as millions of students joined the Red Guards, teachers and writers were humiliated or beaten at 'struggle sessions', and normal university entrance exams did not return until 1977 — while from 1968 about 17 million city youths were 'sent down' to the countryside. Second, Red Guards launched violent attacks on the 'Four Olds' — old customs, old culture, old habits and old ideas — smashing ancient temples, burning books and destroying historic art across China.",
        markScheme: [
          {
            point: "Identifies damage to education (schools closed / universities disrupted / teachers persecuted / youths sent down)",
            keywords: ["schools", "universities", "teachers", "education", "sent down"],
          },
          {
            point: "Gives precise detail on education (closed in 1966, entrance exams returned only in 1977, struggle sessions, or about 17 million youths sent down from 1968)",
            keywords: ["1966", "1977", "entrance exams", "struggle sessions", "17 million", "1968"],
          },
          {
            point: "Identifies damage to culture (attacks on the 'Four Olds' by Red Guards)",
            keywords: ["four olds", "customs", "culture", "habits", "ideas", "red guards"],
          },
          {
            point: "Gives precise detail on cultural destruction (smashing temples, burning or destroying books and art)",
            keywords: ["temples", "books", "art", "smashing", "destroying", "destroyed"],
          },
        ],
        commonError: "Giving only one example (such as closing schools) or naming the 'Four Olds' without stating what they were or what Red Guards destroyed.",
        difficulty: "core",
        guideRef: "cultural-revolution",
        hints: [
          "Split your answer clearly into two areas: (1) schools, teachers and universities, and (2) cultural heritage and the 'Four Olds'.",
          "Add at least one exact fact or date (such as 1966, 1977, 17 million, or temples/books/art) to each point.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "mao-china-p3-q09",
        question: "Compare how useful a 1960s Chinese propaganda poster showing a smiling Mao glowing like a red sun above cheering crowds is with Jung Chang's memoir *Wild Swans* (1991), written in Britain about her parents' persecution, for a historian studying the Cultural Revolution. (4 marks)",
        marks: 4,
        modelAnswer:
          "The 1960s propaganda poster is very useful for showing how the regime built the cult of personality — presenting Mao as almost god-like above crowds waving the Little Red Book — but its purpose as state propaganda means it hides the violence, fear and suffering of the period. *Wild Swans* (1991) is very useful for giving a vivid inside account of what persecution felt like for officials and their families during struggle sessions; however, its provenance limits it because Jung Chang wrote it decades later, outside China, as the daughter of victims, so one family's experience may not speak for every citizen. Neither source is 'better' overall: a historian needs both because each answers a different question — the poster shows the official image, while the memoir reveals personal human cost.",
        markScheme: [
          {
            point: "Evaluates the poster's usefulness AND limitation (shows cult of personality / official image, but state propaganda hides suffering)",
            keywords: ["cult of personality", "official", "god-like", "hides", "suffering", "propaganda"],
          },
          {
            point: "Evaluates the memoir's usefulness (vivid personal/inside view of persecution for a family)",
            keywords: ["vivid", "inside", "personal", "experience", "persecution", "family"],
          },
          {
            point: "Evaluates the memoir's provenance limitation (written decades later, outside China, by a victim's daughter, only one family)",
            keywords: ["decades later", "outside china", "victim", "one family", "represent", "perspective"],
          },
          {
            point: "Reaches a comparative judgement ('useful for what?' — neither wins outright; both are needed for different questions)",
            keywords: ["both", "neither", "depends", "different", "useful for what", "overall"],
          },
        ],
        commonError: "Calling the poster 'useless because it is biased propaganda' or claiming the memoir is '100% reliable because the author lived through it'.",
        difficulty: "challenge",
        guideRef: "cultural-revolution",
        hints: [
          "Avoid extreme judgements — for EACH source, name one thing it reveals well AND one limitation from its provenance (NOP).",
          "Ask 'useful for what?' to explain why historians combine official propaganda with personal memoirs rather than throwing either away.",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "mao-china-p3-q10",
        question: "Consider the counterfactual: if Japan had never launched a full-scale invasion of China in July 1937, would the Chinese Communist Party still have won power in 1949? Explain your view. (5 marks)",
        marks: 5,
        modelAnswer:
          "Without Japan's full-scale invasion in July 1937, it is very unlikely that the Communists would have won power by 1949. In 1936–37 the CCP was weak and isolated in remote Shaanxi after losing roughly 9 in 10 marchers on the Long March, with only about 40,000 members, whereas Chiang Kai-shek had a much larger army that had already driven them out of Jiangxi. Japan's invasion transformed the balance: it forced the Second United Front, drained the GMD's best troops and richest cities as Chiang retreated to Chongqing, and helped unleash wartime corruption and runaway inflation. Meanwhile, guerrilla warfare behind Japanese lines let the CCP build a patriotic image, win peasants with lower rents and discipline, and expand to about 1.2 million members by 1945. Admittedly, the GMD already suffered from corruption and neglected rural poverty, so peasant unrest might eventually have helped the Communists — yet overall, Japan's invasion was the decisive shock that rescued the CCP from near-defeat and shattered the GMD's strength.",
        markScheme: [
          {
            point: "Assesses the CCP's weak starting position in 1936–37 (isolated Long March survivors at Yan'an, ~40,000 members vs Chiang's larger army)",
            keywords: ["weak", "isolated", "yan'an", "yanan", "40,000", "long march", "smaller"],
          },
          {
            point: "Explains how Japan's invasion damaged the GMD (heavy fighting, lost richest cities/best troops, Chongqing retreat, inflation/corruption)",
            keywords: ["gmd", "fighting", "losses", "cities", "chongqing", "inflation", "drained"],
          },
          {
            point: "Explains how Japan's invasion let the CCP grow (Second United Front breathing space, guerrilla war, patriotic image, ~1.2 million members by 1945)",
            keywords: ["second united front", "guerrilla", "patriotic", "1.2 million", "1945", "peasants"],
          },
          {
            point: "Considers the other side (GMD's existing corruption and peasant poverty could still have caused long-term unrest)",
            keywords: ["however", "admittedly", "still", "corruption", "poverty", "unrest", "eventually"],
          },
          {
            point: "Reaches a clear, supported counterfactual judgement",
            keywords: ["unlikely", "decisive", "overall", "would not", "rescued", "judgement"],
          },
        ],
        commonError: "Simply guessing 'yes' or 'no' without testing the counterfactual against the CCP's tiny size in 1937 and what the war actually did to both sides.",
        difficulty: "challenge",
        guideRef: "war-and-communist-victory",
        hints: [
          "Start with the facts of 1936–37: how big was the CCP right after the Long March, and what was Chiang planning to do?",
          "Contrast what the 1937–45 war did to the GMD with what it did for the CCP (use membership figures).",
          "Briefly consider whether GMD flaws might still have given Mao a chance later — then reach a clear judgement.",
        ],
        strategy: "Consider the counterfactual",
      },
    ],
  },
  // ======================================================================= P4
  {
    id: "mao-china-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "mao-china-p4-q01",
        question: "Explain what Sun Yat-sen's 'Three Principles of the People' were and how overseas Chinese in Singapore supported his revolutionary movement. (2 marks)",
        marks: 2,
        modelAnswer:
          "Sun Yat-sen's 'Three Principles of the People' — the foundation of his Nationalist Party (Guomindang) — were nationalism, democracy and the people's livelihood. Overseas Chinese communities in Singapore supported his movement by donating money and hosting his visits to build backing against the Qing dynasty, remembered today at the Sun Yat Sen Nanyang Memorial Hall in Balestier.",
        markScheme: [
          {
            point: "Names the Three Principles: nationalism, democracy and the people's livelihood",
            keywords: ["nationalism", "democracy", "livelihood"],
          },
          {
            point: "Explains the Singapore link: overseas Chinese raised money and support during Sun's visits (e.g. Nanyang Memorial Hall)",
            keywords: ["money", "funds", "raised", "donating", "visits", "nanyang", "memorial hall"],
          },
        ],
        commonError: "Mixing up Sun Yat-sen's Three Principles with Bolshevik slogans ('peace, land and bread') or Communist policies.",
        difficulty: "warmup",
        guideRef: "china-in-crisis",
        hints: [
          "Think of the three goals Sun wanted for a modern China: independence as a nation, a republic instead of an emperor, and welfare for ordinary people.",
          "Remember why there is a memorial hall to Sun Yat-sen in Singapore.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "mao-china-p4-q02",
        question: "Explain why historians warn students not to describe the Long March (1934–35) as a simple Communist military victory. (3 marks)",
        marks: 3,
        modelAnswer:
          "Historians reject calling the Long March a simple victory because it was actually a desperate retreat forced when Chiang Kai-shek's fifth encirclement campaign surrounded the Jiangxi Soviet with fortified blockhouses. The human cost was catastrophic: of roughly 86,000 soldiers and officials who set out in October 1934, only about 8,000 reached Shaanxi a year later — meaning roughly 9 out of 10 did not arrive. Its reputation as a triumph came later from Communist propaganda (such as retelling the Luding Bridge crossing and Edgar Snow's *Red Star Over China*), which turned survival into a heroic legend.",
        markScheme: [
          {
            point: "Explains it was a forced retreat after Chiang's fifth encirclement campaign / fortified blockhouses squeezed Jiangxi",
            keywords: ["retreat", "encirclement", "blockhouses", "jiangxi", "forced", "escape"],
          },
          {
            point: "Uses precise casualty figures: about 86,000 set out and only about 8,000 arrived (~9 out of 10 did not make it)",
            keywords: ["86,000", "8,000", "1 in 10", "9 out of 10", "9 in 10", "losses"],
          },
          {
            point: "Explains that the 'victory' image was created by Communist propaganda and myth-making (e.g. Luding Bridge / Edgar Snow)",
            keywords: ["propaganda", "legend", "myth", "luding", "snow", "heroic"],
          },
        ],
        commonError: "Simply narrating the route over mountains and rivers instead of explaining the gap between military defeat and propaganda legend.",
        difficulty: "warmup",
        guideRef: "nationalists-vs-communists",
        hints: [
          "Contrast what happened militarily (why did they leave Jiangxi, and how many survived?) with how the CCP retold the story afterwards.",
        ],
        strategy: "Myth vs evidence: ask who told the story and why",
      },
      {
        kind: "written",
        id: "mao-china-p4-q03",
        question: "Explain how the Communist Party's military tactics and army discipline helped it build peasant support between 1937 and 1949. (3 marks)",
        marks: 3,
        modelAnswer:
          "From 1937 the Communists fought a mobile guerrilla war behind Japanese lines from Yan'an rather than losing their forces in huge set-piece battles, which let them establish rural bases and earn a patriotic reputation. Equally important was strict army discipline: soldiers were ordered not to take 'a single needle or piece of thread' from villagers, creating a sharp contrast with looting armies and brutal GMD conscription. Together with cutting rents and taxes and carrying out land reform as the PLA advanced, this trust persuaded rural villagers to supply food, intelligence and new recruits.",
        markScheme: [
          {
            point: "Explains guerrilla warfare behind Japanese lines from Yan'an building rural bases and a patriotic image",
            keywords: ["guerrilla", "behind", "yan'an", "yanan", "bases", "patriotic"],
          },
          {
            point: "Explains strict discipline ('not a single needle or piece of thread') contrasting with looting and brutal GMD conscription",
            keywords: ["needle", "thread", "discipline", "looting", "respect", "conscription", "contrast"],
          },
          {
            point: "Explains how trust translated into practical support (recruits, food, intelligence, alongside rent cuts / land reform)",
            keywords: ["recruits", "food", "intelligence", "information", "rents", "land reform", "trust"],
          },
        ],
        commonError: "Talking only about land reform while ignoring guerrilla tactics and the strict rules on how Communist soldiers treated villagers.",
        difficulty: "core",
        guideRef: "war-and-communist-victory",
        hints: [
          "Cover BOTH parts of the question: (1) how the CCP fought (guerrilla tactics) and (2) how soldiers behaved ('needle and thread').",
          "End by explaining what villagers gave the Communists in return.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p4-q04",
        question: "Explain how land reform (1950–52) and 'speak bitterness' meetings helped the Communist Party tighten its political grip on China's countryside. (3 marks)",
        marks: 3,
        modelAnswer:
          "During land reform, Party work teams entered villages, classified residents by class and organised 'speak bitterness' meetings where peasants publicly denounced landlords for past abuses. Redistributing landlords' property to hundreds of millions of poor farmers won gratitude from the rural majority. Politically, it went even further: many landlords were beaten or killed — alongside campaigns against 'counter-revolutionaries' (1950–53) that killed well over a million people — destroying the old landowning elite that might have opposed Communist rule and binding villagers to the Party because they had personally taken part.",
        markScheme: [
          {
            point: "Describes how Party work teams sorted villages into classes and ran 'speak bitterness' meetings denouncing landlords",
            keywords: ["work teams", "classes", "denounced", "accused", "landlords", "abuses"],
          },
          {
            point: "Explains how sharing out land rewarded poor peasants and built loyalty to the new regime",
            keywords: ["shared", "redistributed", "redistributing", "poor", "hundreds of millions", "gratitude", "rewarded"],
          },
          {
            point: "Explains the political control effect: killing/destroying the landlord class (potential opposition) and binding villagers to the Party through participation",
            keywords: ["destroyed", "destroying", "elite", "opposed", "binding", "bound", "over a million", "killed"],
          },
        ],
        commonError: "Describing land reform only as a generous sharing of farms without explaining how violence and participation cemented one-party control.",
        difficulty: "core",
        guideRef: "maos-new-china",
        hints: [
          "Remember land reform did *two* jobs at once: rewarding one group and eliminating another.",
          "Think about why making villagers stand up and accuse landlords tied those villagers to the Communist Party.",
        ],
        strategy: "Ask \"who benefits?\"",
      },
      {
        kind: "written",
        id: "mao-china-p4-q05",
        question: "Mao later claimed that the Hundred Flowers Campaign (1956–57) had been a deliberate trap to draw enemies into the open, whereas many historians argue he was genuinely shocked by the criticism and reacted.\n\nExplain why historians find it hard to prove which interpretation is right, and explain why the outcome mattered enormously in 1958. (4 marks)",
        marks: 4,
        modelAnswer:
          "Historians find it hard to prove Mao's true motive because we cannot see inside his mind, and in a closed one-party state private leadership records were hidden or controlled. Moreover, Mao had an obvious reason afterwards to claim it was a clever trap — admitting he had misjudged public anger when intellectuals attacked the Party's monopoly of power in May–June 1957 would have made him look weak. Yet whichever view is right, the consequence for 1958 was identical: the Anti-Rightist Campaign labelled about 550,000 people 'rightists', sending many to labour camps. This taught educated Chinese and officials that criticising the Party was dangerous, so when the Great Leap Forward began in 1958, experts stayed silent and officials sent up false reports rather than warning of famine.",
        markScheme: [
          {
            point: "Explains the evidence problem: hard to prove private motives / secret records in a one-party state",
            keywords: ["motives", "mind", "evidence", "records", "secret", "hidden", "closed", "one-party"],
          },
          {
            point: "Explains why Mao's later 'trap' claim is suspect (saving face after critics attacked the Party's monopoly of power)",
            keywords: ["monopoly", "weak", "face", "misjudged", "later", "excuse", "justify"],
          },
          {
            point: "Explains the immediate crackdown: Anti-Rightist Campaign punished about 550,000 people as 'rightists'",
            keywords: ["anti-rightist", "550,000", "rightists", "labour camps", "punished"],
          },
          {
            point: "Links the silence directly to 1958: fear prevented experts and officials from warning about the Great Leap Forward and famine",
            keywords: ["great leap", "silent", "silence", "false reports", "famine", "warning", "dangerous"],
          },
        ],
        commonError: "Simply stating which side you agree with without explaining why the evidence is limited and how 1957 shaped the Great Leap Forward in 1958.",
        difficulty: "core",
        guideRef: "maos-new-china",
        hints: [
          "Ask what kind of evidence would prove whether Mao planned a trap — and why that evidence is hard to find in a dictatorship.",
          "Think about why Mao might prefer people to believe it was a clever trap rather than a surprise.",
          "Connect June 1957 (550,000 'rightists') directly to 1958 (the Great Leap Forward).",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p4-q06",
        question: "Explain why the purge of Marshal Peng Dehuai at the Lushan Conference (1959) made the Great Famine worse. (3 marks)",
        marks: 3,
        modelAnswer:
          "At the Lushan Conference in 1959, Defence Minister Marshal Peng Dehuai wrote to Mao warning that Great Leap Forward policies were causing serious harm in the countryside. Instead of listening, Mao treated Peng's criticism as a personal attack and purged him from his post. That sent a terrifying signal to every other Party leader and local official: speaking the truth meant ruin, so nobody else dared challenge the communes, inflated grain requisitions or food exports, allowing the policies to continue and the famine of 1959–61 to deepen.",
        markScheme: [
          {
            point: "States what Peng Dehuai did: as Defence Minister/veteran general, he criticised the Great Leap Forward at Lushan in 1959",
            keywords: ["defence minister", "criticised", "warned", "warning", "wrote", "great leap"],
          },
          {
            point: "Explains Mao's reaction: treated criticism as a personal attack and purged him",
            keywords: ["personal attack", "purged", "removed", "dismissed", "treated"],
          },
          {
            point: "Explains the wider consequence: silenced other leaders/officials out of fear, so disastrous policies continued and starvation worsened through 1959–61",
            keywords: ["silent", "dared", "fear", "continued", "deepen", "worsened", "requisitions", "exports"],
          },
        ],
        commonError: "Only saying 'Peng was purged because he disagreed with Mao' without explaining how his removal frightened everyone else into keeping the famine policies going.",
        difficulty: "core",
        guideRef: "great-leap-forward",
        hints: [
          "Start with what Marshal Peng Dehuai did at Lushan in 1959 and how Mao responded.",
          "Then explain the wider effect on other Party leaders and officials — why did nobody else dare to speak up afterwards?",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p4-q07",
        question: "Explain why historians give a range of estimates for the death toll of the Great Famine (1959–61) rather than one exact number, and explain which group in China suffered most. (4 marks)",
        marks: 4,
        modelAnswer:
          "Historians estimate that between roughly 15 million and 45 million people died in the Great Famine, with around 30 million commonly cited. They cannot give a single exact figure because the Communist government hid the scale of the catastrophe and official population records from 1959–61 were incomplete or falsified. By far the worst-hit group were peasants in the countryside, who died of hunger and related disease — tragically, the very people Mao's revolution had promised to lift up. Rural villagers suffered far more than urban workers because the state seized grain from the countryside based on false harvest reports to keep city ration guarantees supplied and to continue exporting grain abroad.",
        markScheme: [
          {
            point: "Gives the mainstream estimate range carefully (roughly 15–45 million; around 30 million commonly cited)",
            keywords: ["15", "45", "30 million", "estimate", "range"],
          },
          {
            point: "Explains why it is an estimate: records were incomplete, falsified or hidden by the government",
            keywords: ["incomplete", "hidden", "records", "falsified", "concealed"],
          },
          {
            point: "Identifies the worst-affected group: rural peasants in the countryside (dying of hunger and related disease)",
            keywords: ["peasants", "countryside", "rural", "villagers", "hunger", "disease"],
          },
          {
            point: "Explains why they suffered more than cities: grain was taken from villages to feed cities with ration guarantees and for export",
            keywords: ["cities", "ration", "seized", "taken", "export", "exporting"],
          },
        ],
        commonError: "Writing 'exactly 30 million people died' as a settled fact, or failing to explain *why* villages starved while cities were better protected.",
        difficulty: "core",
        guideRef: "great-leap-forward",
        hints: [
          "Give the historian range (not a single 'exact' number) and explain what happened to official records at the time.",
          "Contrast who grew the food (villages) with who had state ration guarantees (cities).",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "mao-china-p4-q08",
        question: "Explain how the political aftermath of the Great Leap Forward (1959–62) helped lead to the launch of the Cultural Revolution in 1966. (4 marks)",
        marks: 4,
        modelAnswer:
          "The disaster of the Great Leap Forward damaged Mao's authority: in 1959 he stepped down as head of state while remaining Party Chairman, leaving day-to-day recovery to more pragmatic leaders. Liu Shaoqi and Deng Xiaoping stabilised China in the early 1960s by scaling back commune extremes and allowing peasants to farm private plots again. Tensions deepened in 1962 when Liu told a Party conference that the famine was mostly man-made rather than natural — a blunt criticism Mao never forgave. Convinced he was being sidelined and that the Party was turning into a privileged elite abandoning revolution, Mao launched the Cultural Revolution in 1966, mobilising Red Guards to purge Liu and Deng as 'capitalist roaders'.",
        markScheme: [
          {
            point: "Mao stepped down as head of state in 1959 (keeping Party Chairman), weakening his day-to-day control",
            keywords: ["stepped down", "head of state", "1959", "chairman", "authority"],
          },
          {
            point: "Liu Shaoqi and Deng Xiaoping led the early-1960s recovery and allowed private plots again",
            keywords: ["liu shaoqi", "deng xiaoping", "recovery", "private plots", "pragmatic"],
          },
          {
            point: "Liu's 1962 verdict that the disaster was mostly man-made angered Mao",
            keywords: ["1962", "man-made", "natural", "forgave", "forget", "criticism"],
          },
          {
            point: "Connects directly to 1966: fearing he was sidelined and the Party was losing revolutionary spirit, Mao used Red Guards to purge 'capitalist roaders'",
            keywords: ["sidelined", "capitalist roaders", "privileged elite", "red guards", "purge"],
          },
        ],
        commonError: "Describing the famine and the Red Guards separately without showing how Liu Shaoqi and Deng Xiaoping's 1961–62 recovery policies drove Mao to strike back in 1966.",
        difficulty: "challenge",
        guideRef: "great-leap-forward",
        hints: [
          "Trace the chain from 1959 to 1966: what title did Mao give up in 1959, and who took charge of fixing the economy?",
          "Recall what Liu Shaoqi allowed peasants to do again — and what he said at a 1962 Party conference.",
          "Show how Mao labelled these rivals in 1966.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "mao-china-p4-q09",
        question: "Mao's portrait still hangs over Tiananmen Gate in Beijing and appears on Chinese banknotes, yet historians outside China such as Frank Dikötter emphasise the enormous human cost of his rule.\n\nExplain two reasons why judgements of Mao differ so sharply. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, judgements differ because of provenance and political purpose. In 1981 the Chinese Communist Party issued an official verdict often summed up as '70% right, 30% wrong': it admitted serious mistakes such as the Cultural Revolution, yet insisted Mao's achievements came first because the CCP still ruled China and could not destroy its founder's reputation without undermining its own legitimacy. Keeping Mao's image on Tiananmen Gate and banknotes reflects that continuing political need. Second, judgements differ because historians select and weigh different evidence: outside China, independent historians such as Frank Dikötter have no need to protect Party legitimacy and focus heavily on victims' experiences — the millions killed in land reform, the Great Famine and the Cultural Revolution — whereas other writers give more weight to Mao uniting China and ending the 'century of humiliation'.",
        markScheme: [
          {
            point: "Reason 1 (provenance/purpose): CCP's 1981 '70% right, 30% wrong' verdict protects Party legitimacy because the CCP still rules China",
            keywords: ["1981", "70%", "30%", "legitimacy", "founder", "purpose", "still ruled", "still rules"],
          },
          {
            point: "Explains how the CCP balanced admitting mistakes (Cultural Revolution) with keeping Mao's image/achievements first",
            keywords: ["mistakes", "cultural revolution", "achievements", "reputation", "admitted"],
          },
          {
            point: "Reason 2 (independence & focus/selection of evidence): outside historians like Frank Dikötter are independent and weigh the huge human cost (land reform, famine, persecution)",
            keywords: ["independent", "victims", "famine", "land reform", "persecution", "weigh"],
          },
          {
            point: "Contrasts this with interpretations stressing uniting China / ending foreign humiliation",
            keywords: ["uniting", "united", "humiliation", "evidence", "select", "focus"],
          },
        ],
        commonError: "Claiming one side is simply lying or making up facts instead of explaining how provenance, political purpose and weighting of evidence shape historical interpretations.",
        difficulty: "challenge",
        guideRef: "cultural-revolution",
        hints: [
          "Reason 1: look at WHO produced the official Chinese view (the CCP) and what it would lose if Mao were condemned completely.",
          "Reason 2: compare what independent historians outside China choose to measure first (human suffering versus national unity).",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "mao-china-p4-q10",
        question: "'Mao Zedong succeeded in uniting China, but the human cost of his policies outweighed his achievements.'\n\nHow far do you agree with this judgement on Mao's rule (1949–76)? (6 marks)",
        marks: 6,
        modelAnswer:
          "There is a strong case for recognising Mao's achievements. After decades of foreign humiliation, warlords, Japanese invasion and civil war, the proclamation of the People's Republic on 1 October 1949 united mainland China under one stable government and ended runaway inflation. In the early 1950s many Chinese welcomed practical gains: land reform shared estates with poor peasants, the 1950 Marriage Law banned forced marriages and allowed women to divorce, literacy and public-health campaigns reached villages, and the First Five-Year Plan (1953–57) roughly quadrupled steel output from about 1.35 to 5.35 million tonnes. However, even the 1950s carried a heavy price in a one-party state: well over a million people were killed in land reform and campaigns against 'counter-revolutionaries' (1950–53), peasants' new plots were soon absorbed into collective farms by 1956, and about 550,000 critics were labelled 'rightists' in 1957. Worse still, Mao's Great Leap Forward (1958–62) — communes, backyard furnaces, false reports and grain requisitions — triggered the Great Famine (1959–61), in which historians estimate roughly 15 to 45 million people (around 30 million commonly cited) died. Finally, the Cultural Revolution (1966–76) unleashed Red Guards against the 'Four Olds', caused an estimated several hundred thousand to two million deaths, closed schools and disrupted university entry until 1977, and sent about 17 million youths to the countryside. Overall, I strongly agree with the statement: while Mao did end a century of division — which is why the CCP's 1981 verdict called him '70% right, 30% wrong' — the staggering scale of avoidable suffering and loss of life during his campaigns far outweighed those achievements.",
        markScheme: [
          {
            point: "Achievement 1: ended decades of humiliation, warlords and civil war by uniting China under the PRC in 1949",
            keywords: ["united", "uniting", "1949", "prc", "warlords", "humiliation", "peace"],
          },
          {
            point: "Achievement 2: 1950s social and industrial gains (Marriage Law 1950, literacy/health, land for peasants, First Five-Year Plan steel 1.35m to 5.35m tonnes)",
            keywords: ["marriage law", "literacy", "health", "1.35", "5.35", "quadrupled", "five-year plan"],
          },
          {
            point: "Cost 1 (1950s repression): one-party state, over a million killed in land reform/anti-counter-revolutionary campaigns, collectivisation, ~550,000 'rightists' in 1957",
            keywords: ["one-party", "over a million", "550,000", "rightists", "collective", "counter-revolutionaries"],
          },
          {
            point: "Cost 2 (Great Leap Forward & Great Famine 1958–61): communes, backyard furnaces, false reports, estimated 15–45 million deaths (~30 million cited)",
            keywords: ["great leap", "famine", "communes", "furnaces", "15", "45", "30 million"],
          },
          {
            point: "Cost 3 (Cultural Revolution 1966–76): Red Guards, Four Olds, several hundred thousand to ~2 million deaths, schools closed / 1977 / 17 million sent down",
            keywords: ["cultural revolution", "red guards", "four olds", "two million", "1977", "17 million"],
          },
          {
            point: "Balanced, supported overall judgement weighing achievements against human cost (e.g. engaging with the 1981 '70% right, 30% wrong' verdict)",
            keywords: ["overall", "strongly agree", "agree", "disagree", "outweighed", "70%", "judgement"],
          },
        ],
        commonError: "Writing a one-sided rant or only praising the 1950s without weighing both achievements and disasters across the full 1949–76 period, or quoting famine deaths as an exact fact instead of an estimate.",
        difficulty: "challenge",
        guideRef: "cultural-revolution",
        hints: [
          "Structure across Mao's whole rule (1949–76): start with genuine achievements (unification, 1950s social and industrial gains).",
          "Then weigh the human cost across three stages: early 1950s/1957 repression, the Great Leap Forward (give the death toll as an estimate), and the Cultural Revolution.",
          "Finish with a clear judgement on 'how far' you agree — you can even compare your verdict with the CCP's 1981 '70% right, 30% wrong' formula.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
];
