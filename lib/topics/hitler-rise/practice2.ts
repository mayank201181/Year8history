import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ======================================================================= P3
  {
    id: "hitler-rise-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "hitler-rise-p3-q01",
        question: "Explain what the Nazi Party meant by *Lebensraum* and why historians condemn this idea as racist. (2 marks)",
        marks: 2,
        modelAnswer:
          "Lebensraum meant 'living space' — the Nazi aim of conquering land in eastern Europe for Germans to settle. Historians condemn this idea as racist because it falsely treated the Slavic peoples already living in eastern Europe as inferior and sought to take their land by war.",
        markScheme: [
          {
            point: "Defines Lebensraum as 'living space' — conquering land in eastern Europe for Germans to settle",
            keywords: ["living space", "eastern europe", "conquer", "settle", "land"],
          },
          {
            point: "Explains why it was racist: treated Slavic peoples already living there as inferior",
            keywords: ["slavic", "inferior", "already living", "people living there", "racist", "falsely"],
          },
        ],
        commonError: "Giving only the literal translation ('living space') without explaining where the Nazis aimed to conquer or why treating Slavic peoples as inferior was racist.",
        difficulty: "warmup",
        guideRef: "early-nazi-party",
        hints: [
          "Start by translating 'Lebensraum' and saying which part of Europe the Nazis aimed to conquer.",
          "Then explain how this idea treated the people who already lived on that land.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q02",
        question: "Describe three obstacles that prevented Adolf Hitler from being a full dictator on 30 January 1933, the day he became Chancellor. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, Hitler was hemmed in inside government: only three Nazis (Hitler, Frick and Göring) sat in a cabinet dominated by conservatives, and the Nazis lacked a majority in the Reichstag, which still made the laws. Second, President Paul von Hindenburg remained head of state and could dismiss Hitler at any time, while the regular army stayed independent and suspicious of the SA. Third, other political parties, independent trade unions and a free press still existed and could criticise him — and inside his own movement, SA leader Ernst Röhm wanted a 'second revolution'.",
        markScheme: [
          {
            point: "Cabinet or Reichstag limit (only three Nazis in cabinet / no Reichstag majority)",
            keywords: ["three nazis", "3 nazis", "cabinet", "no majority", "reichstag", "conservatives"],
          },
          {
            point: "Presidential or military limit (Hindenburg could dismiss him / independent army suspicious of the SA)",
            keywords: ["hindenburg", "dismiss", "army", "independent", "president"],
          },
          {
            point: "External or internal opposition (other parties, trade unions, free press, or Röhm's SA)",
            keywords: ["other parties", "trade unions", "unions", "free press", "röhm", "rohm", "second revolution"],
          },
        ],
        commonError: "Assuming Hitler became an all-powerful Führer on 30 January 1933 instead of recognising the constitutional and political checks still limiting a Chancellor.",
        difficulty: "warmup",
        guideRef: "consolidating-power",
        hints: [
          "Think about three different areas: inside the cabinet and Reichstag, above Hitler (the President and army), and in wider German society.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q03",
        question:
          "Look at the Nazi Party's Reichstag results from 1928 to 1932: May 1928 (12 seats), September 1930 (107 seats), July 1932 (230 seats) and November 1932 (196 seats). Describe how Nazi support changed across these four elections and explain the main trigger for the sharp rise after 1928. (3 marks)",
        marks: 3,
        modelAnswer:
          "Between 1928 and July 1932 the Nazis surged from a tiny fringe party of 12 seats (2.6% of the vote) to 107 seats in 1930 and 230 seats (37.3%) in July 1932, making them the largest party in the Reichstag — though still well short of a majority. However, their support did not rise endlessly: in November 1932 they suffered a setback, losing 34 seats to fall to 196. The main trigger for the huge jump after 1928 was the Great Depression following the October 1929 Wall Street Crash, when recalled American loans pushed German unemployment to about 6 million by 1932 and drove desperate voters away from the Weimar parties.",
        markScheme: [
          {
            point: "Describes the dramatic surge from fringe party (12 seats) to 107 and largest party at 230 seats (without a majority)",
            keywords: ["fringe", "largest party", "surged", "rose", "37", "no majority", "short of a majority"],
          },
          {
            point: "Identifies the November 1932 dip/setback (lost 34 seats, falling to 196)",
            keywords: ["fell", "fall", "lost 34", "34 seats", "dip", "setback", "dropped", "declined"],
          },
          {
            point: "Explains the trigger: the Wall Street Crash (1929) and Great Depression causing mass unemployment (about 6 million)",
            keywords: ["depression", "wall street", "1929", "6 million", "unemployment", "loans", "desperate"],
          },
        ],
        commonError: "Claiming Nazi votes rose steadily every single time and overlooking the 34-seat drop in November 1932.",
        difficulty: "core",
        guideRef: "why-people-voted-nazi",
        hints: [
          "Describe the overall pattern carefully — did the numbers go straight up, or was there a dip at the end?",
          "Name the economic event of October 1929 and give the 1932 unemployment figure to explain the jump after 1928.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q04",
        question:
          "> “In two months we'll have pushed Hitler so far into a corner that he'll squeak.” — remark attributed to Franz von Papen, January 1933\n\nWhat can you infer from this remark about why conservative elites agreed to Hitler becoming Chancellor? Support your answer with historical knowledge. (3 marks)",
        marks: 3,
        modelAnswer:
          "This remark suggests that Germany's conservative elites badly underestimated Hitler and believed they could control and use him for their own ends. Papen's boast that they would have pushed him 'into a corner' so that he would 'squeak' within 'two months' shows arrogant overconfidence that Hitler would be weak inside government. Historical knowledge confirms why they believed this: following Papen's secret deal with Hitler in Cologne on 4 January 1933, Papen became Vice-Chancellor and only three Nazis (Hitler, Frick and Göring) sat in a conservative-dominated cabinet, so the elites thought they had 'hired' Hitler's mass support while keeping real power.",
        markScheme: [
          {
            point: "Makes a clear inference: conservatives underestimated Hitler / believed they could control or use him",
            keywords: ["underestimated", "control", "box him in", "overconfident", "overconfidence", "use him", "hired", "tame"],
          },
          {
            point: "Uses specific wording from the remark ('corner', 'squeak', 'two months') to support the inference",
            keywords: ["corner", "squeak", "two months", "boast", "suggests"],
          },
          {
            point: "Adds accurate own knowledge (only three Nazis in cabinet, Papen as Vice-Chancellor, 4 January Cologne deal, mass support)",
            keywords: ["three nazis", "3 nazis", "vice-chancellor", "vice chancellor", "cologne", "cabinet", "mass support", "frick", "göring", "goring"],
          },
        ],
        commonError: "Simply paraphrasing Papen's words without making an inference about conservative overconfidence and backing it up with details of the January 1933 cabinet.",
        difficulty: "core",
        guideRef: "becoming-chancellor",
        hints: [
          "Start with 'This remark suggests that…' to make an explicit inference.",
          "Pick short words from the quote to prove your inference, then add facts about the January 1933 cabinet.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q05",
        question: "Explain how the Nazi regime tried to win the loyalty of young people in Germany after 1933. (4 marks)",
        marks: 4,
        modelAnswer:
          "The Nazi regime targeted young people both outside and inside school. Outside lessons, boys were drawn into the Hitler Youth and girls into the League of German Girls, which filled their free time with Nazi activities and slogans. Inside schools, lessons were rewritten to spread Nazi ideas such as extreme nationalism and loyalty to the Führer. Schools also taught false 'race science' — pseudoscience dressed up as biology — to spread antisemitism and racist myths about a 'master race'. The Nazis invested so heavily in youth not to win immediate votes (the voting age was 20), but to mould children into a future generation of loyal followers who would accept the dictatorship.",
        markScheme: [
          {
            point: "Names the Nazi youth organisations (Hitler Youth and League of German Girls)",
            keywords: ["hitler youth", "league of german girls", "youth organisation", "youth groups"],
          },
          {
            point: "Explains how schools and lessons were changed to spread Nazi ideology",
            keywords: ["school", "lessons", "rewritten", "curriculum", "classroom", "teachers"],
          },
          {
            point: "Mentions false 'race science' / racist indoctrination and recognises it as false/pseudoscience",
            keywords: ["race science", "pseudoscience", "false", "racist", "antisemitism", "master race"],
          },
          {
            point: "Explains the long-term purpose: shaping children into a future loyal generation",
            keywords: ["future", "generation", "next generation", "loyal", "adults", "mould", "shape"],
          },
        ],
        commonError: "Mentioning only the Hitler Youth without including the League of German Girls, rewritten school lessons, false 'race science', or the long-term goal of shaping the next generation.",
        difficulty: "core",
        guideRef: "the-nazi-police-state",
        hints: [
          "Cover both places where young people spent their time: youth organisations AND schools.",
          "Be specific about what was taught in Nazi lessons, making clear that 'race science' was false.",
          "Finish by explaining WHY a dictatorship cared so much about children who were too young to vote.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q06",
        question: "Explain how Hitler exploited the Reichstag Fire (27 February 1933) to weaken his opponents before the Enabling Act vote. (4 marks)",
        marks: 4,
        modelAnswer:
          "When the Reichstag burned on 27 February 1933, a Dutch Communist, Marinus van der Lubbe, was arrested at the scene, and Hitler immediately claimed a Communist uprising was underway. The very next day, 28 February, Hitler persuaded President Hindenburg to sign an emergency decree suspending basic civil rights, including free speech, a free press and protection from arrest. Using these powers, the Nazis arrested thousands of Communists and campaigned for the 5 March election with control of the police, state radio and SA intimidation. Crucially, when the Reichstag met on 23 March to vote on the Enabling Act — which needed a two-thirds majority — the 81 Communist deputies had been arrested or driven into hiding, clearing the way for the Act to pass by 444 votes to 94.",
        markScheme: [
          {
            point: "Identifies Marinus van der Lubbe / blaming the Communists for a supposed uprising",
            keywords: ["van der lubbe", "lubbe", "dutch communist", "blamed", "communists", "uprising"],
          },
          {
            point: "Explains the 28 February emergency decree signed by Hindenburg suspending civil rights",
            keywords: ["emergency decree", "28 feb", "civil rights", "free speech", "free press", "hindenburg", "suspended"],
          },
          {
            point: "Explains mass arrests of Communists and intimidation during the 5 March election",
            keywords: ["thousands", "arrested", "5 march", "march election", "intimidation", "police", "radio"],
          },
          {
            point: "Links directly to the Enabling Act vote: 81 Communist deputies barred/in hiding, helping secure the two-thirds majority",
            keywords: ["81", "deputies", "hiding", "two-thirds", "two thirds", "444", "23 march"],
          },
        ],
        commonError: "Describing the Reichstag Fire on its own without tracing the chain from the 28 February emergency decree to the arrest of the 81 Communist deputies before 23 March.",
        difficulty: "core",
        guideRef: "consolidating-power",
        hints: [
          "Follow the exact timeline: 27 February → 28 February → 5 March → 23 March 1933.",
          "Name the Dutch Communist arrested and explain what Hindenburg signed the next day.",
          "Show how arresting Communist deputies directly affected the two-thirds majority needed for the Enabling Act.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q07",
        question:
          "> “We demand the union of all Germans to form a Greater Germany.” — Point 1 of the Nazi 25-Point Programme, February 1920\n\nHow useful is the Nazi 25-Point Programme of 1920 to a historian studying what the Nazi Party wanted? (4 marks)",
        marks: 4,
        modelAnswer:
          "The 25-Point Programme is very useful because of its provenance: it is a primary source published by the newly renamed NSDAP in February 1920, directly recording the party's official stated aims at its beginning. Its content reveals core ideas that lasted throughout Nazi history — extreme nationalism ('Greater Germany'), tearing up the Treaty of Versailles, and racist plans to deny Jewish people German citizenship. However, a historian must also recognise its limitations: a party manifesto is written to win support and cannot prove by itself what a party will actually do once in power. In fact, although the Nazis called themselves 'National Socialist' and included some anti-big-business promises in 1920, they later played those points down, worked closely with big business and shut down trade unions in 1933.",
        markScheme: [
          {
            point: "Useful for provenance: a primary source from February 1920 showing the early NSDAP's official stated aims",
            keywords: ["primary", "official", "stated aims", "nsdap", "1920", "early"],
          },
          {
            point: "Useful for content: reveals enduring core aims (extreme nationalism, overturning Versailles, denying Jewish citizenship)",
            keywords: ["nationalism", "versailles", "racist", "jewish", "citizenship", "antisemitic", "greater germany"],
          },
          {
            point: "Identifies limitation: a programme/manifesto shows promises to attract voters, not guaranteed later actions",
            keywords: ["limited", "limitation", "however", "doesn't prove", "does not prove", "cannot prove", "promises", "manifesto"],
          },
          {
            point: "Supports limitation with own knowledge: anti-big-business points played down; Hitler worked with big business and crushed unions",
            keywords: ["big business", "socialist", "trade unions", "unions", "dropped", "played down"],
          },
        ],
        commonError: "Assuming a political programme proves everything the party later did, rather than weighing what it IS useful for alongside what it cannot prove.",
        difficulty: "core",
        guideRef: "early-nazi-party",
        hints: [
          "Ask 'useful for what?' — consider both the provenance (who wrote it and when) and the content.",
          "Remember which core ideas from 1920 stayed constant.",
          "Then add a limitation: did the Nazis actually keep the anti-big-business parts of the programme once in power?",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q08",
        question: "Describe how the Nazi persecution of Jewish people escalated between 1933 and 1938, and explain how these steps connect to the Holocaust. (4 marks)",
        marks: 4,
        modelAnswer:
          "Nazi persecution intensified step by step. In 1933 it began with the one-day boycott of Jewish shops on 1 April, soon followed by laws dismissing Jewish civil servants from their jobs. In September 1935 the Nuremberg Laws stripped Jewish people of German citizenship and banned marriage between Jewish and non-Jewish Germans, writing racism directly into state law. By 9–10 November 1938 persecution turned to organised nationwide violence in Kristallnacht ('Night of Broken Glass'): synagogues were burned, Jewish homes and shops attacked, at least 91 Jewish people killed and about 30,000 Jewish men sent to concentration camps. These escalating stages connect directly to the Holocaust — the deliberate, state-organised murder of about six million Jewish people (as well as Roma and Sinti, disabled people and others) during the Second World War — because removing rights gradually normalised hatred, made each harsher step seem less shocking to bystanders, and left victims stripped of legal protection.",
        markScheme: [
          {
            point: "1933 stage: 1 April boycott of Jewish shops and dismissal of Jewish civil servants",
            keywords: ["boycott", "1 april", "april 1933", "civil servants", "shops", "jobs"],
          },
          {
            point: "1935 stage: Nuremberg Laws removed German citizenship and banned marriage between Jewish and non-Jewish Germans",
            keywords: ["nuremberg", "1935", "citizenship", "marriage", "law"],
          },
          {
            point: "1938 stage: Kristallnacht — synagogues burned, shops/homes attacked, at least 91 killed, about 30,000 Jewish men sent to camps",
            keywords: ["kristallnacht", "broken glass", "synagogues", "91", "30,000", "30000", "november 1938"],
          },
          {
            point: "Connects to the Holocaust (about six million Jewish people murdered in WWII) by explaining how gradual steps normalised persecution and stripped rights",
            keywords: ["six million", "6 million", "second world war", "normalised", "normalized", "less shocking", "gradual", "step by step", "roma"],
          },
        ],
        commonError: "Mixing up the dates of the boycott (1933), Nuremberg Laws (1935) and Kristallnacht (1938), or failing to distinguish pre-war persecution from wartime mass murder in the Holocaust.",
        difficulty: "challenge",
        guideRef: "the-nazi-police-state",
        hints: [
          "Structure the first part chronologically: 1933 → 1935 → 1938, giving concrete evidence for each stage.",
          "Define the Holocaust accurately, including when it took place and the scale of the crime.",
          "Explain HOW removing rights step by step helped make later mass murder possible.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q09",
        question: "Explain why the Great Depression led to a dictatorship in Germany, even though Britain and the United States also suffered mass unemployment without becoming dictatorships. (5 marks)",
        marks: 5,
        modelAnswer:
          "The Great Depression after the 1929 Wall Street Crash hit Germany, Britain and the USA alike — leaving about 6 million Germans jobless by 1932 — which proves that economic crisis alone does not automatically create a dictatorship. Germany took a different path because the crisis struck a young democracy already burdened by long-term resentments over defeat in 1918 and the Treaty of Versailles, along with powerful elites (army officers, judges and landowners) who had never accepted democracy. Unlike Britain and the USA, Weimar's political system suffered from weak government: proportional representation produced unstable coalitions that collapsed in 1930, leaving chancellors dependent on President Hindenburg's Article 48 decrees. At the same time, rising Communist support (100 seats in November 1932) terrified middle-class voters, while Hitler's charismatic speeches and Goebbels' propaganda channelled desperation into 230 Nazi seats. Finally, because real power sat with a tiny circle around Hindenburg, Papen's backstairs deal put Hitler in office in January 1933 — proving it was the lethal combination of crisis, weak government and charismatic leadership that set Germany apart.",
        markScheme: [
          {
            point: "Acknowledges the shared crisis (1929 Crash / mass unemployment of ~6 million in Germany) and concludes crisis alone is not enough",
            keywords: ["6 million", "1929", "wall street", "alone", "not enough", "shared"],
          },
          {
            point: "Explains Germany's long-term weaknesses (Versailles bitterness, young democracy, anti-democratic elites)",
            keywords: ["versailles", "elites", "judges", "landowners", "army officers", "young democracy", "defeat"],
          },
          {
            point: "Explains Weimar's weak government (proportional representation, unstable coalitions, Article 48 decrees)",
            keywords: ["proportional", "coalitions", "article 48", "decree", "weak government"],
          },
          {
            point: "Explains Nazi leadership/propaganda and fear of Communism channelling anger into votes",
            keywords: ["goebbels", "propaganda", "speeches", "charismatic", "communism", "communist", "230"],
          },
          {
            point: "Explains the final trigger / synthesis: Papen and Hindenburg's deal combining crisis, weak government and leadership",
            keywords: ["papen", "hindenburg", "deal", "combination", "together", "trigger"],
          },
        ],
        commonError: "Simply explaining why the Depression was bad in Germany without identifying the specific German political and leadership factors that Britain and the USA did not share.",
        difficulty: "challenge",
        guideRef: "why-hitler-came-to-power",
        hints: [
          "Start by stating what comparing Germany with Britain and the USA proves about the Depression.",
          "Identify at least three things Germany had that Britain and the USA did not: long-term Weimar weaknesses, weak coalition government using Article 48, and Hitler/Goebbels plus fear of Communism.",
          "Finish by showing how these factors linked together in January 1933.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "hitler-rise-p3-q10",
        question: "'Terror mattered more than legality in turning Hitler from Chancellor into Führer between January 1933 and August 1934.' How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "There is strong evidence that terror was essential. Immediately after the Reichstag Fire (27 February 1933), thousands of Communists were arrested and the first major concentration camp, Dachau, opened in March 1933. During the Enabling Act vote on 23 March, 81 Communist deputies were absent through arrest or hiding while armed SA and SS men packed the hall; in May 1933 union offices were raided and leaders arrested. In June 1934 the Night of the Long Knives used outright murder by the SS to eliminate Ernst Röhm, SA leaders and political rivals such as Kurt von Schleicher.\n\nHowever, legality was equally vital. Hitler was appointed legally by Hindenburg on 30 January 1933, civil rights were suspended by a presidential emergency decree on 28 February, the Enabling Act passed the Reichstag by 444 votes to 94, and Germany became a one-party state by a law of 14 July 1933. Legality mattered deeply because it kept judges, civil servants and the army obeying the government rather than resisting or launching a civil war, and after Hindenburg's death on 2 August 1934 soldiers swore a personal oath to Hitler as Führer.\n\nOverall I disagree that terror mattered more than legality: neither could have worked alone. Terror silenced anyone who might expose or challenge the regime, while legal-looking procedures persuaded Germany's state institutions to cooperate — it was their combination that dismantled democracy in just eighteen months.",
        markScheme: [
          {
            point: "Argues for terror with specific 1933 evidence (Communist arrests, Dachau, SA/SS packing the Reichstag, raiding trade unions)",
            keywords: ["dachau", "arrested", "communists", "intimidation", "sa", "unions", "packed"],
          },
          {
            point: "Argues for terror with 1934 evidence (Night of the Long Knives: SS murdering Röhm, SA leaders and Schleicher)",
            keywords: ["night of the long knives", "röhm", "rohm", "schleicher", "murdered", "ss", "june 1934"],
          },
          {
            point: "Argues for legality with specific legal steps (appointed by Hindenburg, 28 Feb decree, Enabling Act 444–94, July 1933 law)",
            keywords: ["appointed", "decree", "enabling act", "444", "july 1933", "law", "legal"],
          },
          {
            point: "Explains WHY legality mattered (judges, civil servants and army kept obeying; avoided civil war; army oath after Hindenburg's death)",
            keywords: ["obey", "obeying", "judges", "civil servants", "army", "oath", "civil war", "hindenburg"],
          },
          {
            point: "Explains how terror and legality reinforced each other",
            keywords: ["together", "combination", "silenced", "cooperate", "neither", "both"],
          },
          {
            point: "Reaches a clear, justified overall judgement on 'how far'",
            keywords: ["overall", "agree", "disagree", "most", "equally", "judgement"],
          },
        ],
        commonError: "Telling the story of 1933–34 in chronological order without sorting events into 'terror' versus 'legality' and reaching a reasoned judgement.",
        difficulty: "challenge",
        guideRef: "consolidating-power",
        hints: [
          "Sort your evidence from 1933–34 into two columns: acts of terror/violence, and legal or legal-looking steps.",
          "Ask WHY legality mattered to judges, civil servants and soldiers — what might have happened if Hitler had used pure violence?",
          "Conclude with a clear judgement on whether one mattered more or whether they depended on each other.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
  // ======================================================================= P4
  {
    id: "hitler-rise-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "hitler-rise-p4-q01",
        question: "Explain the difference between the SA and the SS in Nazi Germany, naming the leader of each organisation. (2 marks)",
        marks: 2,
        modelAnswer:
          "The SA (Stormtroopers or 'Brownshirts'), set up in 1921 and led by Ernst Röhm, was the Nazi Party's mass private army that guarded meetings and fought opponents in the streets until its leadership was purged in 1934. By contrast, the SS — originally Hitler's black-uniformed bodyguard, led by Heinrich Himmler — became the Nazi state's elite force, carried out the Night of the Long Knives, controlled the police and ran the concentration camps.",
        markScheme: [
          {
            point: "Accurately describes the SA (Brownshirts / Stormtroopers, party private army) and names Ernst Röhm",
            keywords: ["brownshirts", "stormtroopers", "private army", "röhm", "rohm"],
          },
          {
            point: "Accurately describes the SS (black-uniformed elite force / bodyguard, ran concentration camps) and names Heinrich Himmler",
            keywords: ["himmler", "black", "elite", "bodyguard", "camps", "concentration"],
          },
        ],
        commonError: "Swapping the leaders or roles of the SA (Brownshirts, Röhm) and the SS (black-uniformed elite, Himmler).",
        difficulty: "warmup",
        guideRef: "the-nazi-police-state",
        hints: [
          "Compare their uniforms, their leaders and their roles before and after 1934.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q02",
        question: "Explain why Nazi racial ideas about a superior 'Aryan' race were false, and give one historical fact from the First World War that disproves Nazi lies about Jewish Germans. (3 marks)",
        marks: 3,
        modelAnswer:
          "Nazi claims that Germans belonged to a superior 'Aryan' master race were completely false and racist pseudoscience — there is no such thing as a 'master race'. The Nazis invented these lies to turn Jewish people into scapegoats for Germany's problems and later used them to justify persecution and mass murder. History directly disproves Nazi claims that Jewish Germans were disloyal outsiders: Jewish Germans were fellow citizens, and about 100,000 served in the German army during the First World War.",
        markScheme: [
          {
            point: "States clearly that Nazi racial claims were false, racist pseudoscience and there is no 'master race'",
            keywords: ["pseudoscience", "master race", "no master race", "racist", "lies", "myth"],
          },
          {
            point: "Explains the Nazi purpose/consequence: scapegoating Jewish people and justifying persecution and murder",
            keywords: ["scapegoat", "blamed", "persecution", "murder", "justify"],
          },
          {
            point: "Gives the WWI evidence: Jewish Germans were fellow citizens, and about 100,000 served in the German army",
            keywords: ["100,000", "100000", "served", "german army", "fellow citizens", "soldiers"],
          },
        ],
        commonError: "Repeating Nazi racial beliefs as if they were real science at the time, without explicitly calling them false and racist pseudoscience.",
        difficulty: "warmup",
        guideRef: "early-nazi-party",
        hints: [
          "State directly whether a 'master race' exists and explain why the Nazis spread these lies.",
          "Recall the approximate number of Jewish Germans who fought in the German army in the First World War.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q03",
        question:
          "> “Freedom and life can be taken from us, but not our honour.” — Otto Wels, leader of the Social Democratic Party (SPD), speaking in the Reichstag, 23 March 1933\n\nWhat can you infer from this speech about conditions inside the Reichstag during the Enabling Act vote? Support your answer with historical knowledge. (3 marks)",
        marks: 3,
        modelAnswer:
          "This speech suggests that opposing Hitler on 23 March 1933 put deputies in serious personal danger of arrest or death, yet the SPD still refused to surrender its principles. Wels's warning that 'freedom and life can be taken from us' shows he expected violent retaliation, while insisting on 'honour' shows defiant courage. Historical knowledge confirms how intimidating the vote was: 81 Communist deputies had already been arrested or forced into hiding after the Reichstag Fire decree, armed SA and SS men packed the building, the Catholic Centre Party voted in favour after promises to protect the Church, and only the SPD's 94 deputies voted against the 444 votes in favour.",
        markScheme: [
          {
            point: "Makes a clear inference: opposing deputies faced real danger of arrest, intimidation or death (yet stood firm)",
            keywords: ["danger", "intimidat", "threat", "fear", "arrest", "death", "brave", "defiant", "courage"],
          },
          {
            point: "Quotes or cites specific words from the speech ('freedom and life', 'honour') to justify the inference",
            keywords: ["freedom and life", "honour", "honor", "taken from us", "suggests"],
          },
          {
            point: "Adds accurate own knowledge (SA/SS packed the building, 81 Communist deputies arrested/in hiding, 444 to 94 vote, only SPD voted against)",
            keywords: ["sa", "ss", "81", "communist", "444", "94", "only", "packed", "centre party"],
          },
        ],
        commonError: "Praising Otto Wels in general terms without inferring the physical danger implied by 'freedom and life' and backing it up with details of the 23 March 1933 vote.",
        difficulty: "core",
        guideRef: "consolidating-power",
        hints: [
          "Focus on the words 'freedom and life can be taken from us' — why would a politician say that during a parliamentary vote?",
          "Support your inference with facts about who was missing from the chamber and who surrounded the deputies on 23 March 1933.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q04",
        question: "Explain why historians say the simple claim 'the unemployed voted Hitler into power' is misleading. (4 marks)",
        marks: 4,
        modelAnswer:
          "This claim is misleading for several reasons. First, historians studying voting patterns found that many unemployed industrial workers actually voted for the Communist Party (KPD), whose Reichstag seats rose to 100 in November 1932, rather than for the Nazis. Second, Nazi support was strongest among Protestant middle-class voters, farmers, small shopkeepers and small-town or rural Germans — while Catholic voters largely remained loyal to the Centre Party. Third, nobody voted Hitler into an outright majority: in a free election the Nazis peaked at 37.3% (230 seats in July 1932), meaning almost two in three Germans voted for other parties. Finally, Hitler was not voted into power at all — he was appointed Chancellor by President Hindenburg on 30 January 1933 after backstairs deals, at a moment when Nazi votes had just fallen to 196 seats.",
        markScheme: [
          {
            point: "Many unemployed workers actually voted Communist (KPD rose to 100 seats in November 1932)",
            keywords: ["communist", "kpd", "100 seats", "industrial workers", "workers voted"],
          },
          {
            point: "Identifies strongest Nazi voter groups (Protestant middle classes, farmers, shopkeepers, rural/small-town) or Catholic Centre Party loyalty",
            keywords: ["protestant", "middle class", "farmers", "shopkeepers", "rural", "small-town", "catholic", "centre party"],
          },
          {
            point: "Points out the Nazis never won a majority in a free election (peak ~37% / 230 seats; almost two in three chose other parties)",
            keywords: ["majority", "37", "230", "two in three", "other parties", "never won"],
          },
          {
            point: "Distinguishes voting from appointment: Hitler was appointed Chancellor by Hindenburg in January 1933 when Nazi seats had fallen (196)",
            keywords: ["appointed", "hindenburg", "january 1933", "196", "fallen", "backstairs", "papen"],
          },
        ],
        commonError: "Assuming that because unemployment and Nazi seats rose at the same time, unemployed workers must have formed a majority of Nazi voters.",
        difficulty: "core",
        guideRef: "why-people-voted-nazi",
        hints: [
          "Check TWO parts of the claim: WHO actually voted Nazi, and HOW Hitler actually got into office.",
          "Remember which party won 100 seats in November 1932 among many jobless industrial workers.",
          "Include the Nazis' peak free-election share (37%) and the fact that Hitler was appointed, not elected Chancellor.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q05",
        question: "Explain how President Hindenburg's use of Article 48 between 1930 and 1932 weakened German democracy and helped pave the way for Hitler. (4 marks)",
        marks: 4,
        modelAnswer:
          "Article 48 of the Weimar constitution allowed the President to govern by emergency decree without the approval of the Reichstag. From 1930 onwards, because the Depression broke down coalition governments and no chancellor could win a parliamentary majority, Heinrich Brüning, Franz von Papen and Kurt von Schleicher all depended on Hindenburg's Article 48 decrees to rule. This bypassed parliament and shifted real power away from elected deputies to the elderly President and a small circle of anti-democratic conservative advisers. As a result, choosing Germany's government turned into backstairs intrigue — allowing Papen and Hindenburg's son Oskar to persuade Hindenburg to appoint Hitler Chancellor on 30 January 1933 even though the Nazis lacked a Reichstag majority.",
        markScheme: [
          {
            point: "Explains what Article 48 allowed: ruling by presidential emergency decree without the Reichstag",
            keywords: ["emergency decree", "decree", "without the reichstag", "without parliament", "constitution"],
          },
          {
            point: "Explains why it was used from 1930: coalitions collapsed in the Depression; Brüning, Papen and Schleicher lacked a majority",
            keywords: ["coalition", "no majority", "majority", "brüning", "bruning", "papen", "schleicher"],
          },
          {
            point: "Explains how this shifted real power to the President and his small conservative circle",
            keywords: ["real power", "circle", "advisers", "conservatives", "bypassed", "depended"],
          },
          {
            point: "Links directly to Hitler: turned government into backstairs intrigue, enabling Papen and Oskar to persuade Hindenburg to appoint Hitler",
            keywords: ["backstairs", "intrigue", "persuade", "oskar", "appoint", "30 january", "january 1933"],
          },
        ],
        commonError: "Confusing Article 48 (a Weimar constitutional power used before 1933) with the Enabling Act (passed by Hitler's government in March 1933).",
        difficulty: "core",
        guideRef: "becoming-chancellor",
        hints: [
          "First define what Article 48 actually allowed the President to do.",
          "Explain why chancellors from 1930 to 1932 had to rely on it, naming at least two of them.",
          "Finally show how putting power in Hindenburg's circle opened the door to the January 1933 deal.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q06",
        question:
          "A historian wants to find out what ordinary Germans genuinely thought about Hitler in 1936. Compare the usefulness of an official Nazi photograph of cheering crowds at a Nuremberg rally with the secret diary kept by Victor Klemperer in Dresden. (4 marks)",
        marks: 4,
        modelAnswer:
          "The official Nuremberg rally photograph has clear limits for showing what ordinary Germans genuinely thought: its purpose was Nazi propaganda, and the people attending a party rally were mostly committed supporters rather than a typical cross-section of Germany. Even so, it is not useless — it is very useful for showing how the regime staged mass spectacles and wanted to present itself. By contrast, Victor Klemperer's secret diary is especially valuable because it was written privately at the time without hindsight, recording honestly how growing Nazi restrictions and persecution affected daily life. Yet Klemperer's diary is also limited: it captures one persecuted Jewish-born professor's experience in Dresden, not the views of every ordinary German — so a historian needs to cross-check multiple sources rather than rely on either one alone.",
        markScheme: [
          {
            point: "Evaluates the photograph's limitations (official Nazi propaganda; rally crowds were committed supporters, not typical Germans)",
            keywords: ["propaganda", "supporters", "typical", "biased", "staged", "not typical"],
          },
          {
            point: "Notes what the photograph IS useful for (how the regime wanted to present itself / scale of rallies)",
            keywords: ["not useless", "present itself", "wanted to show", "spectacle", "useful for"],
          },
          {
            point: "Evaluates Klemperer's diary's strengths (private, written at the time without hindsight, honest record of persecution)",
            keywords: ["private", "secret", "at the time", "hindsight", "persecution", "day by day", "restrictions"],
          },
          {
            point: "Evaluates Klemperer's diary's limitation (one person's viewpoint in one city, so historians must cross-check sources)",
            keywords: ["one person", "one city", "viewpoint", "every german", "cross-check", "multiple sources", "limited"],
          },
        ],
        commonError: "Dismissing the Nazi rally photograph as completely 'useless' because it is propaganda, or claiming Klemperer's diary proves what every German thought.",
        difficulty: "core",
        guideRef: "the-nazi-police-state",
        hints: [
          "Apply 'useful for what?' to BOTH sources — give a strength AND a limitation for each.",
          "Think about NOP (Nature, Origin, Purpose): an official public photograph versus a secret private diary.",
          "Finish by explaining why neither source alone answers the question completely.",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q07",
        question: "Explain why the death of President Hindenburg on 2 August 1934 was the final step in turning Hitler into an absolute dictator. (4 marks)",
        marks: 4,
        modelAnswer:
          "Until August 1934, President Paul von Hindenburg remained the last constitutional check on Hitler's power because as head of state he still held the authority to dismiss the Chancellor and commanded the allegiance of the German army. When Hindenburg died on 2 August 1934, Hitler immediately merged the offices of Chancellor and President, taking the supreme title of Führer ('leader'). Because Hitler had already won the army leaders' gratitude by crushing the SA in the Night of the Long Knives (30 June 1934), German soldiers now swore an oath of personal loyalty to Hitler himself rather than to the constitution. Finally, the regime held an August 1934 plebiscite — producing a roughly 90% 'yes' vote in a one-party dictatorship without free choice — sealing Hitler's total control with no legal check left standing.",
        markScheme: [
          {
            point: "Explains why Hindenburg had still been a check (could dismiss Hitler / authority over the army)",
            keywords: ["check", "dismiss", "head of state", "constitutional", "last check"],
          },
          {
            point: "Explains Hitler merging the posts of Chancellor and President to become Führer",
            keywords: ["merged", "combined", "chancellor and president", "führer", "fuhrer", "leader"],
          },
          {
            point: "Explains the army swearing a personal oath of loyalty to Hitler (linked to the Night of the Long Knives)",
            keywords: ["oath", "loyalty", "soldiers", "army", "personally", "night of the long knives"],
          },
          {
            point: "Notes total control sealed / August 1934 plebiscite (~90% 'yes' under dictatorship) leaving no remaining check",
            keywords: ["plebiscite", "90", "total control", "no check", "no remaining", "dictatorship"],
          },
        ],
        commonError: "Confusing Hindenburg's death in August 1934 with Hitler becoming Chancellor in January 1933 or passing the Enabling Act in March 1933.",
        difficulty: "core",
        guideRef: "consolidating-power",
        hints: [
          "Ask what power President Hindenburg STILL held even after the Enabling Act.",
          "Explain the two decisive changes that happened right after 2 August 1934: Hitler's new title and the soldiers' new oath.",
          "Mention how the August 1934 plebiscite rubber-stamped the change.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q08",
        question: "Explain why historians view the 1936 Berlin Olympics as both a propaganda success and an awkward embarrassment for the Nazi regime. (4 marks)",
        marks: 4,
        modelAnswer:
          "In several ways the 1936 Berlin Olympics worked as a major propaganda showcase for Joseph Goebbels' ministry: the regime projected the image of a modern, prosperous, peaceful-looking Germany to international visitors and boosted national pride at home. Officials even carefully stage-managed Berlin by temporarily taking down some antisemitic signs while foreign guests were present. Underneath this polished front, however, Nazi persecution continued — German Jewish athletes were largely shut out of the German team, with only token participation allowed. Worst of all for Nazi propaganda, the African American athlete Jesse Owens won four gold medals in front of the world, visibly undermining false Nazi claims about a superior 'Aryan' race.",
        markScheme: [
          {
            point: "Propaganda success: presented a modern, successful, peaceful-looking Germany to foreign visitors and boosted pride at home",
            keywords: ["modern", "peaceful", "showcase", "national pride", "foreign", "world", "goebbels"],
          },
          {
            point: "Stage-management: temporarily removed some antisemitic signs while foreigners were in Berlin",
            keywords: ["signs", "taken down", "removed", "hidden", "temporarily", "antisemitic"],
          },
          {
            point: "Underlying reality of persecution: German Jewish athletes largely excluded (only token participation)",
            keywords: ["jewish athletes", "shut out", "excluded", "token", "persecution"],
          },
          {
            point: "Awkward embarrassment: African American athlete Jesse Owens won four gold medals, undermining Nazi racist 'Aryan' claims",
            keywords: ["jesse owens", "owens", "four gold", "4 gold", "undermin", "aryan", "racist"],
          },
        ],
        commonError: "Describing only how the Nazis used the Olympics to show off without mentioning the hidden antisemitic signs, excluded Jewish athletes, or Jesse Owens' four gold medals.",
        difficulty: "challenge",
        guideRef: "the-nazi-police-state",
        hints: [
          "Split your answer into two sides: how the Games helped Nazi propaganda, and what went against the regime's claims.",
          "Include specific evidence: what happened to antisemitic signs, Jewish German athletes, and Jesse Owens.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q09",
        question: "'Nazi propaganda and Hitler's speaking skills were more important than Weimar's political weaknesses in bringing Hitler to power.' How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "Nazi propaganda and Hitler's speaking skills were vital in turning the Depression into a mass movement. Joseph Goebbels ran nationwide campaigns using posters, rallies, newspapers, films, loudspeaker vans and Hitler's 1932 'Hitler over Germany' flights, while Hitler offered desperate voters simple scapegoats and tailored promises — work for the jobless, order and anti-Communism for the middle classes. Together they lifted the Nazis from 12 seats in 1928 to 230 seats in July 1932.\n\nHowever, Weimar's political weaknesses mattered even more at the decisive moment. Proportional representation produced unstable coalitions that collapsed in 1930, so Brüning, Papen and Schleicher governed by Hindenburg's Article 48 decrees while anti-democratic elites looked to bypass parliament. Crucially, Hitler's charisma and propaganda had a ceiling: the Nazis never won a majority in a free election (peaking at 37.3%) and actually lost 34 seats in November 1932. Hitler became Chancellor only because Papen and Hindenburg gambled on appointing him in January 1933.\n\nOverall I disagree: propaganda and speeches built the mass following that made Hitler impossible to ignore, so the two factors worked together — yet Weimar's weak government was more important because it enabled a tiny circle of elites to turn a falling minority vote into the Chancellorship.",
        markScheme: [
          {
            point: "Argues for propaganda and speeches with precise evidence (Goebbels, flights, rallies, tailored promises, 12 → 230 seats)",
            keywords: ["goebbels", "rallies", "flights", "posters", "scapegoats", "230", "12"],
          },
          {
            point: "Argues for Weimar's political weaknesses with precise evidence (proportional representation, coalitions, Article 48, anti-democratic elites)",
            keywords: ["proportional", "coalitions", "article 48", "decree", "elites", "hindenburg"],
          },
          {
            point: "Uses counter-evidence showing the ceiling of propaganda (never a majority, peak ~37%, lost 34 seats in Nov 1932, appointed via Jan 1933 deal)",
            keywords: ["37", "never won a majority", "34 seats", "november 1932", "papen", "appointed"],
          },
          {
            point: "Links both factors together (propaganda created the mass base; weak government turned it into office)",
            keywords: ["together", "linked", "mass following", "impossible to ignore", "turned"],
          },
          {
            point: "Reaches a clear, justified overall judgement on 'how far'",
            keywords: ["overall", "agree", "disagree", "more important", "judgement"],
          },
        ],
        commonError: "Writing two separate descriptions of propaganda and Weimar weaknesses without testing the ceiling of propaganda (37% / November 1932 dip) or reaching a clear judgement.",
        difficulty: "challenge",
        guideRef: "why-hitler-came-to-power",
        hints: [
          "Argue FOR propaganda and speeches with concrete examples from 1930–32.",
          "Then argue FOR Weimar's political weaknesses — what ceiling did propaganda hit in 1932?",
          "Link the two factors and end with a clear judgement saying which mattered more and why.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "hitler-rise-p4-q10",
        question: "'By July 1932, it was inevitable that Adolf Hitler would become Chancellor of Germany.' How far do you agree with this statement? (6 marks)",
        marks: 6,
        modelAnswer:
          "There are some reasons why Hitler's rise looked hard to stop by July 1932. In that election the Nazis surged to 230 seats (37.3%), becoming the largest party in the Reichstag amid roughly 6 million unemployed and growing middle-class fear of Communism. No stable democratic coalition could govern without them, making Hitler a major political force.\n\nYet strong evidence shows his appointment was far from inevitable. In August 1932 President Hindenburg, who despised the former corporal, flatly refused Hitler's demand to be Chancellor and offered only Vice-Chancellor. By November 1932 Nazi momentum was stalling: they lost 34 seats and about two million votes (falling to 196 seats, 33.1%), ran short of money, and suffered internal division when Gregor Strasser resigned after Schleicher's attempts to split the party. Even at their peak, almost two in three German voters rejected the Nazis, with Catholics loyal to the Centre Party and many unemployed workers backing the Communists. Ultimately, Hitler became Chancellor on 30 January 1933 only because of specific, avoidable human decisions: Franz von Papen sought revenge on Schleicher, met Hitler secretly in Cologne on 4 January 1933, and joined Hindenburg's son Oskar in persuading the President that three Nazis in cabinet could be controlled.\n\nOverall I strongly disagree that Hitler's appointment was inevitable. If Hindenburg had held firm for a few more months while Nazi votes and funds were falling, the party might well have split or faded — it took a fatal miscalculation by conservative elites to open the door.",
        markScheme: [
          {
            point: "Argues why it looked likely in July 1932 (230 seats / 37.3%, largest party, ~6 million unemployed, no stable coalition)",
            keywords: ["230", "37", "largest party", "6 million", "coalition", "communism"],
          },
          {
            point: "Uses August 1932 as counter-evidence: Hindenburg disliked Hitler and refused to make him Chancellor",
            keywords: ["august 1932", "refused", "corporal", "vice-chancellor", "vice chancellor", "despised"],
          },
          {
            point: "Uses November–December 1932 as counter-evidence: lost 34 seats (196), short of money, Strasser resigned",
            keywords: ["november 1932", "34 seats", "196", "money", "strasser", "stalling", "two million"],
          },
          {
            point: "Notes the ceiling on Nazi support (almost two in three voted for other parties; Catholics and many jobless workers resisted)",
            keywords: ["two in three", "other parties", "catholics", "centre party", "communists", "rejected"],
          },
          {
            point: "Explains the non-inevitable human choices of January 1933 (Papen's revenge on Schleicher, 4 January Cologne deal, Oskar persuading Hindenburg, three Nazis in cabinet)",
            keywords: ["papen", "revenge", "schleicher", "cologne", "oskar", "three nazis", "control", "miscalculation"],
          },
          {
            point: "Reaches a clear counterfactual judgement: not inevitable; holding firm might have seen the Nazis split or fade",
            keywords: ["overall", "disagree", "not inevitable", "if hindenburg", "held firm", "split", "faded"],
          },
        ],
        commonError: "Using hindsight to assume that because Hitler became Chancellor in 1933 it must have been inevitable, ignoring Hindenburg's August 1932 refusal and the Nazis' late-1932 decline.",
        difficulty: "challenge",
        guideRef: "becoming-chancellor",
        hints: [
          "Beware of hindsight! Test whether Hitler's appointment was really guaranteed after July 1932.",
          "Look at what actually happened in August 1932 and November–December 1932.",
          "Use a counterfactual in your judgement: what might have happened if Hindenburg had refused Papen's deal in January 1933?",
        ],
        strategy: "Consider the counterfactual",
      },
    ],
  },
];
