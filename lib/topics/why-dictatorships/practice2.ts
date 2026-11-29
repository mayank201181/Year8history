import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ======================================================================= P3
  {
    id: "why-dictatorships-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "why-dictatorships-p3-q01",
        question:
          "Explain the difference between **propaganda** and **censorship**, giving one precise example of either tool from the dictatorships you have studied. (2 marks)",
        marks: 2,
        modelAnswer:
          "Propaganda means actively spreading the regime's own one-sided messages, slogans and images to win loyalty, whereas censorship means silencing or banning every competing opinion so no alternative view can be heard. For example, Joseph Goebbels used radio, rallies and films in Nazi Germany to build the Führer cult, while the Nazis burned forbidden books in 1933 to silence critics.",
        markScheme: [
          {
            point: "Distinguishes propaganda (spreading the regime's message) from censorship (silencing or banning other messages)",
            keywords: ["spreading", "silencing", "banning", "one-sided", "competing", "alternative"],
          },
          {
            point: "Supports with a precise example (e.g. Goebbels' rallies/radio/films, 1933 book burnings, Mao posters/Little Red Book, Angkar radio slogans)",
            keywords: ["goebbels", "rallies", "book burnings", "1933", "little red book", "posters", "radio", "angkar"],
          },
        ],
        commonError: "Swapping the two definitions or defining only one word without adding a specific historical example.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Think of them as two sides of information control: one *pushes out* a message, the other *blocks* rivals.",
          "Add one concrete example from Nazi Germany, Mao's China or Democratic Kampuchea.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q02",
        question:
          "Identify three essential features of a **democracy**, and explain why holding elections alone does not prove a country is democratic. (3 marks)",
        marks: 3,
        modelAnswer:
          "In a democracy, power belongs to the people: citizens choose leaders in free, fair elections with real choice, enjoy protected rights such as free speech under the rule of law, and can vote governments out peacefully. Simply staging a ballot does not prove democracy if opposition parties are banned and voters have no genuine alternative — for example, Nazi Germany held a Reichstag election in November 1933, yet only the Nazi Party's list appeared on the ballot paper after every other party had been outlawed in July 1933.",
        markScheme: [
          {
            point: "Identifies free, fair elections with real choice / peaceful removal of leaders",
            keywords: ["real choice", "free", "fair", "voted out", "vote governments out", "peacefully"],
          },
          {
            point: "Identifies protected rights (such as free speech) and the rule of law",
            keywords: ["free speech", "rights", "rule of law", "accountable"],
          },
          {
            point: "Explains why elections alone are not enough, ideally using a concrete example (e.g. November 1933 Nazi ballot)",
            keywords: ["banned", "one party", "only the nazi", "november 1933", "no genuine alternative", "no real choice"],
          },
        ],
        commonError: "Listing 'having a president' or 'having a constitution' instead of genuine democratic safeguards, or failing to explain what makes a single-party ballot undemocratic.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Check the key features in section 1: real choice, rights, rule of law, peaceful removal.",
          "Think of Nazi Germany's November 1933 election to explain why ballots alone prove nothing.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q03",
        question:
          "Explain three ways in which a sudden **crisis** — such as war, defeat or economic collapse — helps a would-be dictator gain support. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, a severe crisis creates desperation: people who are unemployed, hungry or afraid — like the 6 million unemployed Germans by 1932 — become far more willing to listen to radical promises of order and jobs. Second, crisis discredits the existing government, making leaders look helpless so citizens lose respect for the system and look elsewhere. Third, crises normalise violence and supply convenient scapegoats, allowing extremists to blame groups such as the 'November Criminals', foreign invaders or 'class enemies' and argue that force is needed to solve problems.",
        markScheme: [
          {
            point: "Explains desperation pushing afraid, hungry or unemployed people towards extreme promises",
            keywords: ["desperation", "desperate", "unemployed", "hungry", "extreme promises", "radical"],
          },
          {
            point: "Explains blame discrediting the existing government so it loses respect and trust",
            keywords: ["blame", "helpless", "discredit", "respect", "trust", "existing government"],
          },
          {
            point: "Explains either normalising violence (weapons, habit of solving problems by force) OR providing scapegoats ('November Criminals', 'class enemies', invaders)",
            keywords: ["violence", "force", "weapons", "scapegoat", "november criminals", "class enemies", "invaders"],
          },
        ],
        commonError: "Listing crises ('war, depression, bombing') instead of explaining HOW a crisis changes people's attitudes and political behaviour.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Recall the four numbered crisis effects in section 2: desperation, blame, violence becoming normal, and scapegoats.",
          "For each way, explain *how* it shifts ordinary people towards an extremist leader.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q04",
        question:
          "Explain how **proportional representation** and **Article 48** weakened Germany's Weimar Republic even before Hitler became Chancellor in January 1933. (4 marks)",
        marks: 4,
        modelAnswer:
          "Proportional representation awarded Reichstag seats closely in line with vote shares, which let many small parties enter parliament so no single party ever held a majority. As a result, Weimar depended on fragile coalitions — around 20 governments came and went in 14 years — making democracy look divided and indecisive. When the coalition collapsed during the Great Depression in 1930, Chancellor Brüning bypassed parliament by relying on Article 48, the constitutional clause letting President Hindenburg issue emergency decrees. Because Brüning, Papen and Schleicher all ruled by decree between 1930 and 1933, Germans grew used to authoritarian government without the Reichstag, clearing the path for Hindenburg to appoint Hitler Chancellor.",
        markScheme: [
          {
            point: "Explains how proportional representation created many small parties and unstable coalitions (about 20 governments in 14 years)",
            keywords: ["small parties", "coalitions", "no single party", "20 governments", "14 years", "unstable"],
          },
          {
            point: "Defines Article 48 as the President's emergency-decree power",
            keywords: ["emergency", "decree", "president", "hindenburg", "clause"],
          },
          {
            point: "Explains how chancellors (Brüning, Papen, Schleicher) used Article 48 from 1930 after the coalition broke down",
            keywords: ["1930", "brüning", "bruning", "papen", "schleicher", "bypassed", "collapsed"],
          },
          {
            point: "Links both weaknesses to the breakdown of democracy before January 1933",
            keywords: ["used to", "authoritarian", "without the reichstag", "path", "weakened", "divided"],
          },
        ],
        commonError: "Confusing Article 48 (used by Hindenburg and Brüning from 1930) with the Enabling Act (passed by Hitler in March 1933).",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Explain proportional representation first: what happened because seats matched vote shares closely?",
          "Then explain Article 48: who used it from 1930 onwards, and what did that do to the elected Reichstag?",
          "Finish by showing how both flaws prepared the ground before January 1933.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q05",
        question:
          "Explain why Chiang Kai-shek's Nationalist government (the GMD) lost the support of both rural peasants and urban citizens by the late 1940s. (4 marks)",
        marks: 4,
        modelAnswer:
          "In the countryside, the GMD alienated China's huge peasant majority because it relied on landlords, was widely viewed as corrupt and carried out very little land reform — driving poor farmers towards Mao's Communists, who redistributed land. Meanwhile, Japan's full-scale invasion from 1937 battered the Nationalists' best armies and seized their wealthiest coastal cities, making Chiang's regime look unable to defend China. In the late 1940s, runaway inflation destroyed wages and wiped out the savings of city dwellers and the urban middle class, who had once been the Nationalists' core supporters. Stripped of loyalty in both countryside and cities, the GMD collapsed during the civil war of 1946–49 and retreated to Taiwan.",
        markScheme: [
          {
            point: "Explains loss of peasant support: corruption, ties to landlords and lack of land reform",
            keywords: ["landlords", "corrupt", "corruption", "land reform", "redistributed"],
          },
          {
            point: "Explains how the Japanese invasion (from 1937) weakened the GMD and damaged its reputation",
            keywords: ["japan", "japanese", "1937", "invasion", "armies", "defend"],
          },
          {
            point: "Explains loss of urban support: runaway inflation in the late 1940s wiping out savings and wages",
            keywords: ["inflation", "savings", "wages", "middle class", "worthless"],
          },
          {
            point: "Links these twin failures to defeat in the 1946–49 civil war / retreat to Taiwan",
            keywords: ["1946", "1949", "civil war", "taiwan", "collapsed", "defeated"],
          },
        ],
        commonError: "Writing only about peasants and forgetting how late-1940s runaway inflation alienated the GMD's urban supporters.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Cover BOTH groups asked for in the question: rural peasants AND people living in cities.",
          "What did peasants want that the GMD refused to give, and what economic disaster hit city savers in the late 1940s?",
          "Include the impact of the Japanese invasion after 1937 and the 1946–49 civil war.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q06",
        question:
          "Describe the **Long March** (1934–35) and explain how it strengthened Mao Zedong's position and reputation. (4 marks)",
        marks: 4,
        modelAnswer:
          "In 1934, Chiang Kai-shek's Nationalists forced the Chinese Communists out of their southern base in Jiangxi, triggering a gruelling retreat of roughly 10,000 km to China's north-west; the human cost was immense, with only about one in ten of those who set out surviving to finish. Early in the march, at the Zunyi Conference in January 1935, Party leaders criticised the failed tactics that had lost Jiangxi, and Mao gained a leading role in directing military strategy. Afterwards, the Communists turned this desperate survival into a heroic legend — reinforced by accounts such as American journalist Edgar Snow's *Red Star Over China* (1937). That mythic story presented Mao and the Red Army as unbreakable, helping attract recruits and cementing his authority as the movement's leader.",
        markScheme: [
          {
            point: "Describes the retreat accurately: escaping the Nationalists from Jiangxi, roughly 10,000 km, heavy losses (about 1 in 10 survived)",
            keywords: ["jiangxi", "10,000", "10000", "retreat", "one in ten", "1 in 10", "north-west", "northwest"],
          },
          {
            point: "Identifies the Zunyi Conference (January 1935) where Mao gained a leading role",
            keywords: ["zunyi", "january 1935", "1935", "leading role", "conference"],
          },
          {
            point: "Explains how the march became a heroic legend (e.g. Communist storytelling, Edgar Snow's 1937 book)",
            keywords: ["legend", "heroic", "edgar snow", "red star", "story", "mythic"],
          },
          {
            point: "Links the march and its legend to Mao's growing authority and ability to win recruits",
            keywords: ["authority", "recruits", "cementing", "unbreakable", "attracted", "leader"],
          },
        ],
        commonError: "Describing the Long March as a triumphant offensive rather than a costly retreat, or forgetting the Zunyi Conference of January 1935.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: [
          "Start with the hard facts: who chased the Communists out of Jiangxi, how far did they retreat, and roughly how many survived?",
          "Name the January 1935 conference during the march that boosted Mao's power inside the Party.",
          "Explain how retelling the story afterwards turned survival into a political weapon.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q07",
        question:
          "Explain how Adolf Hitler moved from being a newly appointed Chancellor on 30 January 1933 to holding supreme power as **Führer** by August 1934. (4 marks)",
        marks: 4,
        modelAnswer:
          "Hitler dismantled Weimar democracy in rapid, linked steps. Less than a month after taking office, he exploited the Reichstag Fire (27 February 1933) to obtain an emergency decree under Article 48, suspending civil liberties and crushing Communist opponents. On 23 March 1933, the Enabling Act let his government pass laws without the Reichstag, and by July 1933 every other political party was banned, turning Germany into a one-party state while camps such as Dachau held opponents. Finally, Hitler removed internal threats in the Night of the Long Knives (30 June 1934), murdering SA leader Ernst Röhm and other rivals to secure the army's backing; when President Hindenburg died on 2 August 1934, Hitler combined Chancellor and President as Führer and made the army swear personal loyalty to him.",
        markScheme: [
          {
            point: "Explains the Reichstag Fire (27 February 1933) and emergency decree under Article 48 suspending rights / crushing Communists",
            keywords: ["reichstag fire", "february 1933", "article 48", "decree", "communists", "liberties"],
          },
          {
            point: "Explains the Enabling Act (23 March 1933) allowing laws without the Reichstag and banning all other parties (July 1933)",
            keywords: ["enabling act", "march 1933", "july 1933", "banned", "one-party"],
          },
          {
            point: "Explains the Night of the Long Knives (30 June 1934): murdering Röhm / SA rivals to win army support",
            keywords: ["long knives", "june 1934", "röhm", "rohm", "sa", "army"],
          },
          {
            point: "Explains Hindenburg's death (2 August 1934): merging Chancellor and President into Führer and the army's personal oath",
            keywords: ["hindenburg", "august 1934", "merged", "combined", "oath", "personal loyalty"],
          },
        ],
        commonError: "Assuming Hitler was already a total dictator on 30 January 1933 or muddling the chronological order of 1933 and 1934.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Divide the story into 1933 (destroying parliament and rival parties) and 1934 (removing internal rivals and the presidency).",
          "Name the four turning points in order: Reichstag Fire → Enabling Act & July party ban → Night of the Long Knives → Hindenburg's death.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q08",
        question:
          "Study the three stages of German government between 1919 and 1934: **Weimar democracy (1919–30)**, **rule by emergency decree (1930–32)** and **Nazi dictatorship (1933–34)**. Explain why historians place democracy and dictatorship on a **spectrum** rather than treating Germany's collapse as an overnight switch, giving precise evidence for each stage. (4 marks)",
        marks: 4,
        modelAnswer:
          "Historians use a spectrum because democracies rarely vanish in a single day; instead, essential safeguards can erode stage by stage. From 1919 to 1930, Weimar sat at the democratic end: Germans elected the Reichstag in free, multi-party elections and enjoyed rights such as a free press. Between 1930 and 1932, Germany drifted into the authoritarian middle ground when coalitions failed during the Depression and Chancellors Brüning, Papen and Schleicher governed using President Hindenburg's Article 48 decrees — sidelining parliament even though rival parties and newspapers still existed. Finally, in 1933–34 the Nazis pushed Germany to the totalitarian extreme through the Enabling Act (March 1933), banning every other party (July 1933), Gestapo terror and Goebbels' propaganda, showing a four-year slide across the spectrum.",
        markScheme: [
          {
            point: "Explains the spectrum idea: democratic safeguards eroded gradually rather than disappearing in one day",
            keywords: ["erode", "gradually", "single day", "four-year", "slide", "stage by stage", "safeguards"],
          },
          {
            point: "Gives precise evidence for Weimar's democratic stage (1919–30: free multi-party elections, Reichstag, rights/free press)",
            keywords: ["multi-party", "free press", "rights", "reichstag", "elected"],
          },
          {
            point: "Gives precise evidence for the authoritarian middle stage (1930–32: Brüning/Papen/Schleicher, Article 48 decrees, parliament sidelined while parties/press remained)",
            keywords: ["authoritarian", "article 48", "brüning", "bruning", "papen", "schleicher", "sidelined", "newspapers"],
          },
          {
            point: "Gives precise evidence for the totalitarian stage (1933–34: Enabling Act, parties banned July 1933, Gestapo terror, Goebbels' propaganda)",
            keywords: ["totalitarian", "enabling act", "july 1933", "banned", "gestapo", "goebbels", "propaganda"],
          },
        ],
        commonError: "Jumping straight from 1919 to 1933 and leaving out the crucial middle stage of 1930–32, when Article 48 decrees had already hollowed out Weimar democracy.",
        difficulty: "challenge",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Recall the spectrum diagram in section 1: Democracy → Authoritarian (drifting) → Totalitarian.",
          "Explain clearly what changed — and what still survived — during the middle stage of 1930–32.",
          "Support all three stages with exact constitutional and political evidence.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q09",
        question:
          "Compare how Mao's China and Democratic Kampuchea tried to reshape society and keep control. Give one similarity and two differences, and judge which regime attempted more extreme control. (5 marks)",
        marks: 5,
        modelAnswer:
          "One similarity is that both regimes were communist one-party states that used terror and purges to crush 'class enemies' and internal rivals — Mao targeted landlords, 'rightists' (1957) and senior leaders such as Liu Shaoqi, while the Khmer Rouge ran repeated party purges and executed thousands at S-21 prison and the killing fields.\n\nHowever, there were two sharp differences. First, Mao stood at the centre of an enormous public cult of personality — posters, badges, songs and the *Little Red Book* — whereas Pol Pot stayed hidden behind the faceless 'Angkar' and did not even announce the Communist Party publicly until 1977. Second, while Mao collectivised land into communes (1958) and closed schools during the Cultural Revolution (1966), the Khmer Rouge went far beyond that in 'Year Zero' (1975): they emptied Phnom Penh within days, abolished money, markets, schools and religion altogether, and separated children from their parents.\n\nOverall, Democratic Kampuchea attempted the more extreme totalitarian control because it tried to erase urban life, family structures and money completely overnight — though its extreme terror and purges also left it brittle, collapsing in under four years.",
        markScheme: [
          {
            point: "Identifies a valid similarity (communism, terror, purges, attacking class enemies) supported with evidence from both regimes",
            keywords: ["both", "terror", "purges", "landlords", "s-21", "liu shaoqi", "rightists"],
          },
          {
            point: "Explains the first difference: Mao's public cult of personality vs Pol Pot's secrecy behind Angkar",
            keywords: ["cult", "little red book", "badges", "hidden", "angkar", "faceless", "1977"],
          },
          {
            point: "Explains the second difference in reshaping society/economy: Mao's communes (1958) vs Khmer Rouge 'Year Zero' abolishing money, cities, schools and religion",
            keywords: ["communes", "1958", "year zero", "money", "markets", "emptied", "religion", "separated"],
          },
          {
            point: "Uses clear comparative framing throughout (similarly, whereas, however)",
            keywords: ["whereas", "however", "while", "similar", "difference"],
          },
          {
            point: "Reaches a clear, justified judgement on which regime attempted more extreme control",
            keywords: ["overall", "more extreme", "erase", "overnight", "totalitarian", "went far beyond"],
          },
        ],
        commonError: "Assuming that because both Mao and Pol Pot were communists, their cults of personality and economic policies were identical.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Use the comparison grid in section 5 to compare Mao's China and Democratic Kampuchea side by side.",
          "For differences, think about (1) how visible the leader was, and (2) what happened to cities, money, families and religion.",
          "Finish with a clear judgement explaining WHY one regime went even further.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "why-dictatorships-p3-q10",
        question:
          "“Leadership was the main reason dictators came to power — without Hitler, Mao and Pol Pot, their dictatorships would never have existed.” How far do you agree? Use all three case studies and state the criterion for your judgement. (6 marks)",
        marks: 6,
        modelAnswer:
          "I partly agree: using the criterion of *which factor explains the specific outcome*, leadership was crucial because the people at the top decided how openings were used and what kind of regime followed — yet using the criterion of *necessary root cause*, leadership alone could not have succeeded without crisis and weak government.\n\nThere is strong evidence for leadership across all three cases. Hitler's powerful speeches and Goebbels' propaganda (including the 1932 'Hitler over Germany' flights) turned the Nazis into a mass party of 37.3% by July 1932. In China, Mao adapted communism to rural peasants through guerrilla warfare, land reform and the Long March legend, winning millions of recruits. Even in Cambodia, Pol Pot built a secretive, disciplined, ruthless organisation capable of winning the civil war and imposing 'Year Zero'. Crucially, Hitler's racial Nazism, Mao's peasant communism and Pol Pot's abolition of money came from the leaders' own choices and ideologies, not automatically from economic collapse or war.\n\nHowever, leadership has major limits as the single main cause. Public charisma was not even essential — Pol Pot hid behind Angkar and borrowed Prince Sihanouk's popularity instead. More importantly, leaders depended on deep crises and weak governments they did not create: before the Depression the Nazis won just 2.6% in May 1928; before Japan invaded in 1937 the Chinese Communists had only about 40,000 members; and before the US bombing (1969–73) and Lon Nol's corrupt 1970 coup the Khmer Rouge were a tiny jungle group.\n\nThe factors formed an interlocking chain: crisis exposed weak governments (Weimar's Article 48 deadlock and Hindenburg's deal, the corrupt GMD, Lon Nol's collapsing regime), creating an opening that disciplined leaders exploited. Overall, I only partly agree: crisis and weak government were the necessary starting points explaining *why* an opening existed, while leadership was decisive in explaining *how* it was seized and *what kind* of dictatorship emerged.",
        markScheme: [
          {
            point: "States a clear position and names an explicit criterion for judgement (e.g. explains the outcome vs necessary root cause)",
            keywords: ["criterion", "necessary", "root", "explains", "partly agree", "mostly"],
          },
          {
            point: "Argues for leadership using precise evidence from Hitler and Mao (speeches/Goebbels/37.3%, peasant strategy/land reform/Long March)",
            keywords: ["goebbels", "speeches", "37", "peasant", "land reform", "guerrilla", "long march"],
          },
          {
            point: "Includes Pol Pot accurately — recognising his disciplined, ruthless party / shaping 'Year Zero' while noting he lacked public charisma (Angkar, Sihanouk)",
            keywords: ["pol pot", "angkar", "sihanouk", "disciplined", "ruthless", "year zero", "charisma"],
          },
          {
            point: "Challenges leadership using crisis evidence from at least two cases (e.g. 2.6% in 1928, 40,000 in 1937, US bombing 1969–73)",
            keywords: ["2.6", "1928", "40,000", "1937", "bombing", "1969", "depression"],
          },
          {
            point: "Incorporates weak government and explicitly links the factors (crisis → weak government → opening → leader)",
            keywords: ["article 48", "hindenburg", "corrupt", "lon nol", "gmd", "chain", "opening"],
          },
          {
            point: "Reaches a substantiated conclusion weighing leadership against circumstances using the stated criterion",
            keywords: ["overall", "why", "how", "what kind", "decisive", "starting point"],
          },
        ],
        commonError: "Treating all three leaders as charismatic speakers and ignoring Pol Pot, or forgetting to state and apply an explicit historical criterion.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Choose and name a clear criterion right at the start (e.g. 'explains why it became *this* kind of dictatorship' vs 'necessary root cause').",
          "Build the case FOR leadership using Germany, China AND Cambodia — don't ignore Pol Pot; deal directly with his lack of public charisma.",
          "Test the claim with pre-crisis numbers (1928, 1937, 1960s), link all three factors, and finish with a balanced verdict.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },

  // ======================================================================= P4
  {
    id: "why-dictatorships-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "why-dictatorships-p4-q01",
        question:
          "Although **Nazism** and **communism** were bitter enemies, historians often call Nazi Germany, Mao's China and Democratic Kampuchea **totalitarian**. Explain one major way their ideologies clashed and one shared tool both used to control society. (2 marks)",
        marks: 2,
        modelAnswer:
          "Their ideologies clashed fundamentally over society and property: Nazism was built around extreme nationalism, race and antisemitism while keeping private business, whereas communism focused on class struggle and aimed to abolish private property. Despite hating each other, both kinds of regime used shared totalitarian tools such as a one-party state, propaganda, censorship and terror — aiming to control politics, culture and even what citizens thought.",
        markScheme: [
          {
            point: "Explains a major ideological clash (race/nation/private business in Nazism vs class struggle/abolishing private property in communism)",
            keywords: ["race", "antisemitism", "private business", "class", "private property", "abolish"],
          },
          {
            point: "Identifies a shared totalitarian tool used by both (one-party state, propaganda, censorship, terror, controlling thoughts)",
            keywords: ["one-party", "propaganda", "censorship", "terror", "thoughts", "cult"],
          },
        ],
        commonError: "Assuming Nazism and communism were the same ideology just because both regimes used similar totalitarian methods.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Separate *what they believed* (ideology: race vs class; private business vs private property) from *how they ruled* (tools of control).",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q02",
        question: "Describe three signs that General **Lon Nol's** Khmer Republic (1970–75) was a weak government. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, Lon Nol took power in a coup in March 1970 while Prince Sihanouk was abroad, which cost his regime traditional loyalty in rural areas and drove Sihanouk into backing the Khmer Rouge from exile. Second, the Khmer Republic was riddled with corruption — some army officers even drew pay for 'phantom soldiers' who existed only on paper — despite depending heavily on American aid. Third, it steadily lost control of the countryside during the 1970–75 civil war, as refugees flooded into Phnom Penh until the capital itself fell in April 1975.",
        markScheme: [
          {
            point: "Mentions seizing power by coup (March 1970) / losing loyalty after overthrowing Sihanouk",
            keywords: ["coup", "march 1970", "sihanouk", "loyalty", "exile"],
          },
          {
            point: "Mentions corruption (such as 'phantom soldiers') and heavy dependence on US aid",
            keywords: ["corrupt", "corruption", "phantom", "on paper", "us aid", "american aid"],
          },
          {
            point: "Mentions losing control of the countryside / refugees flooding Phnom Penh / military collapse by April 1975",
            keywords: ["countryside", "refugees", "phnom penh", "1975", "lost control", "civil war"],
          },
        ],
        commonError: "Focusing only on the US bombing (a crisis factor) instead of describing the weaknesses inside Lon Nol's own government and army.",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: [
          "Focus strictly on Lon Nol's *government and army* rather than the US bombing.",
          "Think about how he got power (1970), corruption on army payrolls, US aid, and control of the countryside.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q03",
        question:
          "Explain what the sociologist Max Weber meant by **charismatic authority**, and describe one way Hitler built that image between 1930 and 1932. (3 marks)",
        marks: 3,
        modelAnswer:
          "Max Weber defined charismatic authority as power resting on followers' belief that a leader possesses extraordinary, almost heroic qualities — unlike traditional authority (inherited rank) or legal authority (constitutional office). Between 1930 and 1932, Hitler and propaganda chief Joseph Goebbels actively constructed this saviour image through dramatic mass rallies, posters and modern campaigning, most famously flying from city to city in the 1932 'Hitler over Germany' campaigns. By reaching huge crowds across Germany during the Depression, Hitler turned personal devotion into mass electoral support, lifting the Nazi vote to 37.3% in July 1932 — though still short of a majority.",
        markScheme: [
          {
            point: "Defines charismatic authority accurately: power from followers' belief in a leader's extraordinary or heroic qualities",
            keywords: ["belief", "extraordinary", "heroic", "special qualities", "followers"],
          },
          {
            point: "Describes a concrete 1930–32 Nazi method (mass rallies, Goebbels' propaganda, 'Hitler over Germany' flights, saviour image)",
            keywords: ["goebbels", "rallies", "flying", "flights", "hitler over germany", "saviour", "posters"],
          },
          {
            point: "Links this image-building to electoral impact with accurate nuance (vote rose to 37.3% in July 1932, without claiming a majority)",
            keywords: ["37", "july 1932", "mass", "short of a majority", "depression", "devotion"],
          },
        ],
        commonError: "Defining charisma merely as 'being nice' or claiming Hitler's charismatic speeches won him a majority of German votes.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: [
          "Check section 4's exact definition of Weber's term: where does charismatic power come from?",
          "Give a specific campaigning technique Hitler and Goebbels used in 1932, and be accurate about the vote figure.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q04",
        question:
          "Compare the political gambles made by **Franz von Papen** in Germany (1933) and **Prince Norodom Sihanouk** in Cambodia (1970). Explain why each man backed extremists and what happened to their plans. (4 marks)",
        marks: 4,
        modelAnswer:
          "Both men gambled that they could use extremist movements to advance their own political goals — and both misjudged them badly. In January 1933, Papen persuaded President Hindenburg to appoint Hitler Chancellor, with Papen as Vice-Chancellor and only three Nazis in the cabinet, believing conservatives could harness Hitler's mass popularity and keep him boxed in; instead, within about 18 months Hitler passed the Enabling Act, banned other parties and made himself Führer. Similarly, after General Lon Nol overthrew Sihanouk in March 1970, an angry Sihanouk allied with the Khmer Rouge from exile in Beijing, hoping his royal prestige would help defeat Lon Nol and restore him to power; instead, the Khmer Rouge used his name to win rural recruits and then kept him a virtual prisoner after capturing Phnom Penh in April 1975.",
        markScheme: [
          {
            point: "Explains Papen's motive and miscalculation in January 1933 (three Nazis in cabinet, Vice-Chancellor, thinking conservatives could control Hitler)",
            keywords: ["hindenburg", "three nazis", "3 nazis", "vice-chancellor", "control", "boxed in"],
          },
          {
            point: "Explains what actually happened to Papen's plan (Enabling Act, parties banned, Hitler became Führer within ~18 months)",
            keywords: ["enabling act", "banned", "führer", "fuhrer", "18 months", "dictator"],
          },
          {
            point: "Explains Sihanouk's motive in 1970 (furious after Lon Nol's coup, backed Khmer Rouge from Beijing hoping to return to power)",
            keywords: ["lon nol", "coup", "beijing", "exile", "return to power", "prestige"],
          },
          {
            point: "Explains what happened to Sihanouk (Khmer Rouge used him for recruits, kept him a virtual prisoner after 1975) and draws an explicit comparison",
            keywords: ["recruits", "virtual prisoner", "prisoner", "1975", "both", "similarly", "misjudged"],
          },
        ],
        commonError: "Writing about only one of the two men, or assuming Papen and Sihanouk supported Nazism and Khmer Rouge communism out of ideological agreement.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Structure cleanly: (1) Papen's hope vs reality, (2) Sihanouk's hope vs reality, (3) the shared pattern linking them.",
          "Include precise details: three Nazis in the 1933 cabinet, and Sihanouk's fate after April 1975.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q05",
        question:
          "Explain why totalitarian regimes combined **fear** (terror) with **belief** (propaganda and ideology) to keep control, using examples from at least two case studies. (4 marks)",
        marks: 4,
        modelAnswer:
          "Relying on terror alone is expensive, hard to sustain everywhere at once and creates bitter resentment, whereas relying on belief alone is fragile if people begin to doubt the regime's promises. Combining both tools solved the problem: propaganda, ideology and youth indoctrination persuaded most people to obey even when nobody was watching, while terror made terrifying examples of anyone who resisted. In Nazi Germany, Goebbels' radio, rallies and the Hitler Youth promoted devotion to the Führer cult alongside the SS, Gestapo and concentration camps such as Dachau. Likewise, in Mao's China, posters, badges and the *Little Red Book* built worship of Chairman Mao while labour camps and the Anti-Rightist Campaign (1957) punished critics.",
        markScheme: [
          {
            point: "Explains why terror alone (expensive, creates enemies) and belief alone (fragile) are insufficient",
            keywords: ["expensive", "enemies", "resentment", "fragile", "alone"],
          },
          {
            point: "Explains how combining them works (most obey without being watched; resisters are made examples)",
            keywords: ["without being watched", "obey", "examples", "resisted", "combining"],
          },
          {
            point: "Gives precise fear + belief examples from a first regime (e.g. Nazi Germany: Gestapo/SS/Dachau + Goebbels/Hitler Youth/Führer cult)",
            keywords: ["gestapo", "ss", "dachau", "goebbels", "hitler youth", "führer cult", "fuhrer cult"],
          },
          {
            point: "Gives precise fear + belief examples from a second regime (e.g. Mao's China or Democratic Kampuchea)",
            keywords: ["little red book", "labour camps", "anti-rightist", "1957", "posters", "s-21", "angkar", "purges"],
          },
        ],
        commonError: "Listing methods of terror and propaganda without explaining WHY regimes needed both working together.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Re-read 'Why it works' in section 5: what is the weakness of terror alone, and what is the weakness of belief alone?",
          "Back up your explanation with one terror example and one belief example from at least two different countries.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q06",
        question:
          "Explain why **Britain and the USA** in the Great Depression — and **Singapore** after the Japanese occupation (1942–45) — are important counter-examples when judging the causes of dictatorship. (4 marks)",
        marks: 4,
        modelAnswer:
          "Counter-examples allow historians to test whether a single cause automatically produces an outcome. Britain and the USA both suffered severe unemployment and economic pain during the Great Depression of the 1930s, yet both remained democracies rather than turning to a dictator like Hitler. In the same way, Singapore endured the crisis of Japanese occupation (1942–45) during the very same war that devastated China's Nationalists, yet after 1945 Singapore moved step by step towards elections and self-government rather than communist revolution. Together, these cases prove that crisis was a *necessary* condition in Germany, China and Cambodia, but NOT a *sufficient* one — weak governments and ruthless movements were also needed to turn crisis into dictatorship.",
        markScheme: [
          {
            point: "Explains the Britain and USA counter-example: hit hard by the Great Depression yet stayed democracies",
            keywords: ["unemployment", "1930s", "stayed democracies", "remained democracies", "democratic"],
          },
          {
            point: "Explains the Singapore counter-example: endured wartime occupation yet moved towards elections and self-government",
            keywords: ["elections", "self-government", "1945", "step by step", "china"],
          },
          {
            point: "Uses the causal concept of 'necessary' versus 'sufficient'",
            keywords: ["necessary", "sufficient", "not enough", "automatically"],
          },
          {
            point: "Concludes that other factors (weak government and leadership/movements) decided whether crisis produced dictatorship",
            keywords: ["weak government", "weak governments", "leadership", "movements", "other factors"],
          },
        ],
        commonError: "Concluding from Britain, the USA or Singapore that crisis did not matter at all in Germany or China, instead of distinguishing 'necessary' from 'sufficient'.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Explain what happened in Britain/the USA AND in post-war Singapore despite facing huge crises.",
          "Use the exact causal vocabulary: 'necessary' vs 'sufficient'.",
          "Finish by explaining what other factors must therefore have made the difference in Germany, China and Cambodia.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q07",
        question:
          "Summarise the human cost of Nazi Germany, Mao's China and Democratic Kampuchea, and explain how historians and international institutions remember these crimes responsibly. (4 marks)",
        marks: 4,
        modelAnswer:
          "The human cost of all three regimes was catastrophic, and historians state plainly that these were crimes. In the Holocaust, Nazi Germany murdered about 6 million Jewish people alongside Roma, disabled people and many others. Under Mao Zedong, historians estimate that tens of millions died, mostly in the famine caused by the Great Leap Forward (1958–62). In Cambodia between 1975 and 1979, around 1.5–2 million people — roughly a quarter of the population — died from execution, starvation, overwork and disease. Responsible history avoids sensational language and remembers that every statistic represents individual people — parents, children, teachers, farmers and monks — honoured through sites such as the Tuol Sleng Genocide Museum, Holocaust Memorial Day (27 January) and international justice under the 1948 UN Genocide Convention.",
        markScheme: [
          {
            point: "States Nazi Germany's human cost accurately: the Holocaust, about 6 million Jewish people murdered plus Roma, disabled people and others",
            keywords: ["holocaust", "6 million", "six million", "jewish", "roma", "disabled"],
          },
          {
            point: "States Mao's China's human cost accurately: estimated tens of millions dead, most in the Great Leap Forward famine (1958–62)",
            keywords: ["tens of millions", "famine", "great leap forward", "1958", "1962"],
          },
          {
            point: "States Democratic Kampuchea's human cost accurately: about 1.5–2 million (~a quarter of the population) from execution, starvation, overwork and disease",
            keywords: ["1.5", "2 million", "quarter", "execution", "starvation", "overwork", "disease"],
          },
          {
            point: "Explains sober, respectful remembrance and justice (recognising crimes/individuals, Tuol Sleng museum, Holocaust Memorial Day, 1948 UN Genocide Convention / 2018 convictions)",
            keywords: ["individual", "tuol sleng", "genocide convention", "1948", "27 january", "sensational", "sober", "2018"],
          },
        ],
        commonError: "Mixing up the death tolls across the three countries, or writing in a sensational tone instead of stating sober, precise facts about crimes against real people.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Give accurate, sober figures for all three regimes without mixing them up.",
          "Explain how historians avoid turning victims into mere numbers — think of museums, memorial days and international law from the guide.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q08",
        question:
          "Thomas Carlyle's **'great man' view** (1840s) argued that history is shaped by powerful individuals, whereas a **structural** view argues that deep forces matter more. Explain the difference between these two approaches and apply BOTH to ONE dictator you have studied. (4 marks)",
        marks: 4,
        modelAnswer:
          "The 'great man' (or individual agency) approach focuses on personal choices, ideas and willpower — arguing that specific leaders drove events through their own talents and decisions. By contrast, a structural explanation emphasises deep background circumstances that no single person invented — such as war, economic collapse, poverty and fragile institutions — arguing those conditions made dictatorship possible. Applied to Adolf Hitler, a structural account points to the Wall Street Crash (1929), about 6 million unemployed by 1932 and Weimar's Article 48 deadlock, while an individual-agency account points to Hitler's powerful speeches, Goebbels' rallies and Hitler's racist ideology that shaped the Nazi state. Most modern historians combine both approaches, showing that leaders exploited circumstances they did not create.",
        markScheme: [
          {
            point: "Defines the 'great man' / individual-agency approach (personal choices, willpower, ideas and leadership driving events)",
            keywords: ["agency", "choices", "decisions", "willpower", "talents", "leadership"],
          },
          {
            point: "Defines the structural approach (deep background circumstances: war, economic collapse, poverty, weak institutions)",
            keywords: ["circumstances", "economic", "institutions", "poverty", "conditions", "war"],
          },
          {
            point: "Applies structural evidence accurately to one chosen dictator (Hitler, Mao or Pol Pot)",
            keywords: ["wall street", "6 million", "article 48", "depression", "japan", "1937", "warlords", "bombing", "lon nol"],
          },
          {
            point: "Applies individual-agency evidence to the same dictator and explains how modern historians combine both",
            keywords: ["goebbels", "speeches", "racist", "peasant", "land reform", "angkar", "year zero", "combine", "exploited"],
          },
        ],
        commonError: "Describing the two theories in general terms without applying BOTH structural forces AND individual choices to a specific dictator.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Define both sides clearly first: individual agency (personal decisions) vs structure (background conditions).",
          "Pick the dictator you know best and give one precise structural fact AND one precise leadership/choice fact.",
          "Finish by noting how most modern historians combine the two views.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q09",
        question:
          "“Democratic Kampuchea collapsed in less than four years (1975–79) mainly because it relied far more on terror than on winning support.” How far do you agree? Compare Cambodia with either Nazi Germany or Mao's China. (5 marks)",
        marks: 5,
        modelAnswer:
          "There is strong evidence to agree that Pol Pot's overwhelming reliance on terror made Democratic Kampuchea uniquely unstable. Unlike Mao Zedong — who built a massive public cult of personality through posters, badges and the *Little Red Book* and ruled China for 27 years until his death in 1976 — Pol Pot hid behind the faceless 'Angkar', abolished money, schools and religion, separated families and sent thousands to S-21 prison. Crucially, Angkar launched repeated purges against its own Communist Party members and commanders, destroying trust and weakening the regime from inside.\n\nHowever, internal terror alone did not end the regime: outside military force delivered the final blow. Vietnam invaded Cambodia in December 1978 and Vietnamese forces captured Phnom Penh on 7 January 1979, overthrowing Pol Pot. Nazi Germany offers a sharp comparison here: Hitler combined Gestapo terror with strong propaganda and the Führer cult for 12 years (1933–45), yet his regime also fell only when defeated by foreign armies in war.\n\nOverall, I partly agree. Vietnam's invasion was the direct cause that actually removed the Khmer Rouge in January 1979, but Pol Pot's extreme terror and self-destructive purges explain why the regime had so little loyalty left and crumbled so quickly compared with Mao's 27-year rule.",
        markScheme: [
          {
            point: "Agrees by explaining Khmer Rouge reliance on terror, secrecy (Angkar) and extreme 'Year Zero' policies",
            keywords: ["angkar", "hidden", "s-21", "money", "schools", "religion", "families"],
          },
          {
            point: "Explains how repeated internal purges of the Party itself weakened Democratic Kampuchea from within",
            keywords: ["purges", "own", "party", "weakened", "inside", "within"],
          },
          {
            point: "Balances with the decisive outside event: the Vietnamese invasion (December 1978) and capture of Phnom Penh (7 January 1979)",
            keywords: ["vietnam", "vietnamese", "december 1978", "1978", "january 1979", "1979", "invaded"],
          },
          {
            point: "Draws an explicit comparison with Mao's China (27 years, public cult, ruled to death) OR Nazi Germany (12 years, Führer cult, defeated in WWII)",
            keywords: ["27 years", "little red book", "1976", "12 years", "führer cult", "fuhrer cult", "1945", "unlike"],
          },
          {
            point: "Reaches a substantiated judgement linking internal weakness (terror/purges) and external invasion",
            keywords: ["overall", "partly agree", "direct cause", "crumbled", "quickly", "loyalty"],
          },
        ],
        commonError: "Forgetting Vietnam's December 1978–January 1979 invasion, or failing to compare Cambodia explicitly with Nazi Germany or Mao's China.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Re-read 'Think deeper' in section 5: Mao ruled 27 years, Hitler 12, Pol Pot less than 4.",
          "Weigh two sides: internal methods (Angkar's secrecy, 'Year Zero', purges of its own party) vs outside events (Vietnam's invasion).",
          "Bring in Mao's China or Nazi Germany directly to test your judgement.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "why-dictatorships-p4-q10",
        question:
          "“Because crisis, weak government and leadership all worked together, it is impossible to say which factor mattered most in the rise of dictatorships.” How far do you agree? Use Germany, China and Cambodia, and test your argument with a clear criterion. (6 marks)",
        marks: 6,
        modelAnswer:
          "I mostly disagree: although the three factors clearly depended on one another in an interlocking chain, historians *can* reach a well-supported judgement about which mattered most by using a clear criterion rather than pretending all causes are equal.\n\nThe statement is partly right that the factors worked together in every case. In Germany, the Great Depression (about 6 million unemployed by 1932) broke Weimar's coalition, pushing Brüning into Article 48 decree rule and leading Hindenburg and Papen to appoint Hitler on 30 January 1933, while Hitler's propaganda had already lifted the Nazis to 37.3% in July 1932. In China, the 1911 Qing collapse, warlords and Japan's 1937 invasion exposed a corrupt GMD that neglected peasants and suffered runaway inflation, letting Mao's guerrilla strategy and land reform win power in October 1949. In Cambodia, the Vietnam War and US bombing (1969–73) overwhelmed Lon Nol's corrupt, US-funded regime, allowing Pol Pot's secretive Angkar (backed by Sihanouk) to take Phnom Penh in April 1975.\n\nHowever, saying all three worked together does not make ranking them impossible. By applying an explicit test — such as *which factor was the necessary root cause present at the start of every case?* — historians can argue persuasively that crisis mattered most because without the Depression, the Japanese invasion or the Vietnam War, the other factors never got their chance. Counter-examples sharpen that judgement further: Britain and the USA survived the Depression as democracies, proving crisis was necessary but not sufficient, and Pol Pot's secrecy proves public charisma was not even universal.\n\nOverall, declaring the causes 'impossible' to weigh dodges historical judgement. While there is no single mechanical answer, using a clear criterion lets us rank crisis as the most important *root* cause that set the chain in motion, while recognising that weak government and disciplined leadership turned crisis into dictatorship.",
        markScheme: [
          {
            point: "Takes a clear stance challenging 'impossible' while acknowledging that causes interacted",
            keywords: ["disagree", "partly", "can", "ranking", "interlocking", "chain"],
          },
          {
            point: "Shows how the factors linked in Germany (Depression / 6 million / 37.3%, Article 48 / Hindenburg / 1933, Hitler's propaganda)",
            keywords: ["depression", "6 million", "article 48", "hindenburg", "1933", "37"],
          },
          {
            point: "Shows how the factors linked in China (Qing 1911 / Japan 1937, corrupt GMD / inflation, Mao's peasant/guerrilla strategy / 1949)",
            keywords: ["1911", "1937", "gmd", "inflation", "guerrilla", "land reform", "1949"],
          },
          {
            point: "Shows how the factors linked in Cambodia (Vietnam War / bombing 1969–73, Lon Nol, Angkar / Sihanouk / 1975)",
            keywords: ["bombing", "1969", "lon nol", "angkar", "sihanouk", "1975"],
          },
          {
            point: "Applies an explicit criterion (e.g. necessary root cause / in every case / explains the outcome) AND tests it with a counter-example (Britain/USA or Pol Pot)",
            keywords: ["necessary", "sufficient", "root", "britain", "usa", "counter-example", "charisma"],
          },
          {
            point: "Reaches a clear verdict explaining why naming a criterion avoids dodging judgement",
            keywords: ["overall", "dodges", "rank", "set the chain", "verdict", "judgement"],
          },
        ],
        commonError: "Agreeing that 'all factors were equally important' (which dodges making a judgement) or leaving out China or Cambodia.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Remember what the guide says about 'equally important': it dodges the historical judgement.",
          "Show the linked chain briefly across ALL THREE countries — Germany, China and Cambodia.",
          "Explain how naming a clear criterion (e.g. 'necessary root cause') and testing with Britain/USA or Pol Pot lets a historian defend a clear ranking.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
];
