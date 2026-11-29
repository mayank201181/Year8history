import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ======================================================================= M1
  {
    id: "why-dictatorships-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q01",
        question: "Which description best fits a **totalitarian** regime?",
        options: [
          "A government chosen in free elections that protects rights such as free speech",
          "A ruler who crushes political opposition but leaves most of people's private lives alone",
          "A regime that aims to control every part of life — work, culture, family and even thoughts",
          "A king who rules with the advice of a council of nobles",
        ],
        answerIndex: 2,
        explanation:
          "Totalitarian means aiming at *total* control, including what people think. A ruler who crushes opposition but leaves private life alone is **authoritarian** — a real dictatorship, but not trying to control everything.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: ["Look at the word itself: total-itarian."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q02",
        question: "Which crisis hit Germany in 1923?",
        options: [
          "Hyperinflation, when the mark became almost worthless",
          "The Wall Street Crash and mass unemployment",
          "A full-scale Japanese invasion",
          "The Reichstag Fire",
        ],
        answerIndex: 0,
        explanation:
          "In 1923, after the French and Belgian occupation of the Ruhr, the government printed money and prices spiralled out of control — hyperinflation. The Wall Street Crash came later, in October 1929, and the Reichstag Fire in February 1933.",
        difficulty: "warmup",
        guideRef: "crisis",
        hints: ["The French had just occupied the Ruhr and the government was printing money."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q03",
        question: "Who appointed Hitler Chancellor on 30 January 1933?",
        options: ["Franz von Papen", "Heinrich Brüning", "Friedrich Ebert", "President Paul von Hindenburg"],
        answerIndex: 3,
        explanation:
          "Only the President could appoint a Chancellor, and in 1933 that was Hindenburg. Papen persuaded him to do it (and became Vice-Chancellor), but Papen did not have the power to appoint anyone. Ebert, the first President, had died in 1925.",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: ["Under the Weimar Constitution, the head of state chose the Chancellor."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q04",
        question: "Which leader kept his identity hidden and ruled in the name of 'Angkar' (“the Organisation”)?",
        options: ["Mao Zedong", "Pol Pot", "Lon Nol", "Prince Norodom Sihanouk"],
        answerIndex: 1,
        explanation:
          "Pol Pot, the Khmer Rouge leader, ruled from the shadows; ordinary Cambodians were told to obey Angkar. Lon Nol was the general the Khmer Rouge defeated, and Sihanouk was the prince who backed them from exile.",
        difficulty: "warmup",
        guideRef: "charismatic-leadership",
        hints: ["Angkar was the name used in Cambodia under the Khmer Rouge."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q05",
        question:
          "In 1966 Mao encouraged groups of young people to attack the 'Four Olds' — old customs, culture, habits and ideas. What were these groups called?",
        options: ["The Hitler Youth", "The Red Guards", "The Brownshirts (SA)", "The Khmer Rouge"],
        answerIndex: 1,
        explanation:
          "The Red Guards were students and young people mobilised by Mao at the start of the Cultural Revolution. The Khmer Rouge (“Red Khmers”) were Cambodian communists, not Chinese youth groups; the Hitler Youth and the SA were German.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["Red is the colour of communism — and these were Chinese."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q06",
        question:
          "Study the Nazi share of the vote in German elections:\n\n| Election | Nazi vote |\n|---|---|\n| May 1928 | 2.6% |\n| September 1930 | 18.3% |\n| July 1932 | 37.3% |\n\nWhat best explains the rise between 1928 and 1932?",
        options: [
          "The Treaty of Versailles was signed, making Germans angry",
          "Hitler became Chancellor and used his power to win votes",
          "The failure of the Munich Putsch made Hitler famous",
          "The Great Depression caused mass unemployment and desperation",
        ],
        answerIndex: 3,
        explanation:
          "Only the Depression falls inside the window: the Wall Street Crash (October 1929) led to about 6 million unemployed by 1932, and voters turned to extremes. Versailles (1919) and the Putsch (1923) came *before* 1928, when the Nazis had only 2.6%, so they cannot explain the change; Hitler became Chancellor only in 1933.",
        difficulty: "core",
        guideRef: "crisis",
        hints: ["Which of these events happened between 1928 and 1932?", "Something happened on Wall Street in October 1929."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q07",
        question:
          "From 1930, Chancellor Brüning governed mainly through presidential decrees under Article 48. Why did this weaken Weimar democracy?",
        options: [
          "It got Germans used to government that bypassed the elected Reichstag",
          "It gave Hitler the power to make laws without the Reichstag for four years",
          "It banned every political party except the Nazis",
          "It introduced proportional representation, creating many small parties",
        ],
        answerIndex: 0,
        explanation:
          "Rule by decree meant the elected Reichstag was sidelined well before Hitler arrived, so democracy was already hollowed out. The four-year law-making power came from the **Enabling Act** of March 1933, not Article 48; proportional representation dated from the 1919 constitution.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: ["Who was making the laws if not the Reichstag?", "Don't confuse Article 48 (from 1919, used heavily 1930–33) with the Enabling Act (1933)."],
        strategy: "Link the factors",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q08",
        question: "Nazi Germany held a Reichstag election in November 1933. Why does this NOT show that Germany was still a democracy?",
        options: [
          "The Reichstag had already been abolished",
          "Women were no longer allowed to vote",
          "Only the Nazi Party's list of candidates was on the ballot, so voters had no real choice",
          "Hindenburg cancelled the result",
        ],
        answerIndex: 2,
        explanation:
          "Democracy needs a real choice. By November 1933 every other party had been banned (July 1933), so the ballot offered only the Nazi list. The Reichstag still existed (as a rubber stamp) and women still voted — so those options are simply false.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: ["What happened to the other parties in July 1933?", "An election only counts as democratic if voters can choose between real alternatives."],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q09",
        question: "What made Mao's strategy different from that of the Russian Communists who took power in 1917?",
        options: [
          "He relied on winning democratic elections in the cities",
          "He based the revolution on peasants in the countryside rather than factory workers in cities",
          "He allied permanently with Chiang Kai-shek's Nationalists",
          "He refused to use armed force",
        ],
        answerIndex: 1,
        explanation:
          "China was overwhelmingly rural, so Mao built his revolution on the peasants, using guerrilla war and land reform. The Russian Bolsheviks had seized power in the cities with the support of industrial workers. Mao's alliances with the Nationalists were temporary (1923–27 and from 1937), never permanent.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: ["Most Chinese people in the 1930s lived where?", "Think about who Mao recruited and where his bases were (Jiangxi, Yan'an)."],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q10",
        question: "Which order of events in Germany is correct?",
        options: [
          "Enabling Act → Reichstag Fire → Hindenburg dies → Night of the Long Knives",
          "Reichstag Fire → Night of the Long Knives → Enabling Act → Hindenburg dies",
          "Night of the Long Knives → Reichstag Fire → Enabling Act → Hindenburg dies",
          "Reichstag Fire → Enabling Act → Night of the Long Knives → Hindenburg dies",
        ],
        answerIndex: 3,
        explanation:
          "Reichstag Fire (27 February 1933) → Enabling Act (23 March 1933) → Night of the Long Knives (30 June 1934) → Hindenburg dies (2 August 1934). The fire came first and was used to justify emergency powers before the Enabling Act vote.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: ["Sort them into 1933 events and 1934 events first.", "The fire happened just before the March 1933 election; Hindenburg died in August 1934."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q11",
        question: "How did the US bombing of Cambodia (1969–73) help the Khmer Rouge?",
        options: [
          "It killed and uprooted many villagers, and the Khmer Rouge used the anger and chaos to win recruits",
          "It destroyed Lon Nol's army, leaving Phnom Penh undefended",
          "It forced the United States to recognise the Khmer Rouge as Cambodia's government",
          "It persuaded Prince Sihanouk to return and rule alongside Lon Nol",
        ],
        answerIndex: 0,
        explanation:
          "The bombing devastated the countryside; survivors who had lost homes and family were angry, and the Khmer Rouge used this in their recruiting. The bombs were aimed at Vietnamese communist forces and later at enemies of Lon Nol — they did not destroy Lon Nol's own army.",
        difficulty: "core",
        guideRef: "crisis",
        hints: ["Think about how people in bombed villages felt — and who they blamed.", "Whose side was the USA on in Cambodia's civil war?"],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q12",
        question: "When judging which cause was the 'most important', which test is the most useful?",
        options: [
          "Choose the factor you can write the most about",
          "Choose whichever factor happened first in time",
          "Ask which factor the others depended on — would the outcome have happened without it?",
          "Choose the factor that sounds the most dramatic",
        ],
        answerIndex: 2,
        explanation:
          "Asking whether the outcome needed a factor, and whether the other factors depended on it, is a real criterion. 'Happened first' is tempting but weak: the Treaty of Versailles came long before Hitler's rise, yet the Nazis had only 2.6% of the vote in 1928.",
        difficulty: "core",
        guideRef: "judging-causes",
        hints: ["A good criterion must work for any factor, in any case study.", "Does 'first' always mean 'most important'? Think about Versailles and the 1928 election."],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q13",
        question: "Which was a major reason why Chiang Kai-shek's Nationalists (GMD) lost the support of China's peasants?",
        options: [
          "They were seen as corrupt and did little to give land to poor peasants",
          "They abolished private property and forced peasants into communes",
          "They refused to fight the Japanese at any point after 1937",
          "They handed power back to the warlords in 1928",
        ],
        answerIndex: 0,
        explanation:
          "The GMD relied on landlords and officials, was widely seen as corrupt and carried out little land reform, so the Communists' land policies won peasants over. Communes were Mao's policy (1958), not the GMD's; and the GMD did fight Japan, suffering huge losses.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: ["What did peasants want most?", "Who were the GMD's allies in the countryside — landlords or tenants?"],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q14",
        question:
          "Britain and the USA suffered badly in the Great Depression but stayed democracies. What does this suggest about the causes of dictatorship in Germany?",
        options: [
          "The Depression had nothing to do with Hitler's rise",
          "The Depression must have been much milder in Germany than in Britain and the USA",
          "Dictatorship was bound to happen in any country hit by an economic crisis",
          "Crisis alone was not enough — Germany's weak democracy and other factors turned crisis into dictatorship",
        ],
        answerIndex: 3,
        explanation:
          "The comparison shows crisis was *not sufficient*: something else in Germany — a young, distrusted democracy, rule by decree, elites willing to gamble on Hitler — made the difference. It does not show the Depression was irrelevant: in Germany the Nazi vote rose from 2.6% to 37.3% as it hit.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "If crisis always caused dictatorship, what would we expect to see in Britain?",
          "Did Britain get a dictator?",
          "So crisis may have been necessary in Germany but not sufficient. Which option says that without over-claiming?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q15",
        question: "Which statement best represents a **structural** explanation of Hitler's rise?",
        options: [
          "Hitler's brilliant speeches and iron will made the Nazi dictatorship possible",
          "The Depression and the weakness of Weimar created conditions that favoured some kind of authoritarian rule, with or without Hitler",
          "Goebbels' clever propaganda tricked voters into supporting the Nazis",
          "Hitler's decision to change tactics after the Munich Putsch was the key turning point",
        ],
        answerIndex: 1,
        explanation:
          "A structural explanation stresses deep circumstances — economic collapse, weak institutions — over individual choices. The other three all put individuals (Hitler, Goebbels) and their decisions at the centre, which is the 'individual' or 'great man' side of the debate.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Structure = circumstances; agency = individuals' choices.",
          "Check each option: is the subject of the sentence a person or a set of conditions?",
          "Goebbels is a person too.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q16",
        question:
          "> “…government of the people, by the people, for the people, shall not perish from the earth.” — Abraham Lincoln, Gettysburg Address, 1863\n\nWhich feature of a political system best matches Lincoln's description of democracy?",
        options: [
          "A president governs permanently by emergency decrees whenever parliament disagrees",
          "Citizens vote in regular elections where only a single party's candidates appear on the ballot",
          "Leaders are accountable to citizens under the rule of law and can be voted out peacefully in free elections",
          "One ruler holds unlimited authority to protect the nation without needing consent from voters",
        ],
        answerIndex: 2,
        explanation:
          "Lincoln's phrase captures the heart of democracy: power comes from the people, who enjoy protected rights and can peacefully remove leaders in free, fair elections with real choice. A common trap is thinking that holding regular elections proves a system is democratic — single-party ballots, as in Nazi Germany in November 1933, offer no real choice, and permanent decree rule removes accountability.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Ask the core question from the guide: who holds power, and can they be removed peacefully?",
          "Does having a ballot paper automatically mean voters have a real choice?",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q17",
        question: "Why did Hitler, Mao and Pol Pot all combine terror with propaganda rather than relying on terror alone?",
        options: [
          "Terror alone is costly and creates enemies, whereas mixing fear with belief persuades most people to obey without being watched",
          "Propaganda was cheaper than hiring judges, so all three regimes closed down their prisons after their first year",
          "International law required dictatorships to publish posters and radio broadcasts before arresting opponents",
          "Terror worked only in cities, whereas propaganda worked only in rural farming villages",
        ],
        answerIndex: 0,
        explanation:
          "Combining fear and belief gave dictatorships far stronger control: propaganda, ideology and youth indoctrination encouraged most citizens to obey willingly, while terror punished the few who resisted and made examples of them. Students sometimes assume terror did all the work or that regimes stopped using prisons once propaganda began — in reality all three kept prisons and camps throughout their rule.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Think about what happens if a regime tries to watch every single citizen at gunpoint all the time.",
          "What does winning people's belief achieve that fear on its own cannot?",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q18",
        question:
          "Historians note four ways a crisis helps a would-be dictator: desperation, blame, normalising violence and scapegoats. Which example best illustrates **scapegoating**?",
        options: [
          "Unemployed German workers queuing outside labour exchanges in 1932",
          "Weimar coalition governments collapsing because parties disagreed over taxes",
          "Armed veterans clashing in German street battles between Nazis and Communists",
          "Radical leaders accusing 'November Criminals', 'imperialists' or 'class enemies' of causing the country's disaster",
        ],
        answerIndex: 3,
        explanation:
          "Scapegoating means unfairly pinning a national crisis on a targeted group — such as the Nazis blaming the 'November Criminals' and Jewish people, or communists denouncing 'imperialists' and 'class enemies'. A common mix-up is confusing scapegoating with desperation (unemployment queues) or normalising violence (street battles), which are different crisis effects.",
        difficulty: "challenge",
        guideRef: "crisis",
        hints: [
          "A scapegoat is a person or group unfairly blamed for other people's problems.",
          "Match each example to one of the four crisis effects: desperation, weak government/blame, violence, or scapegoats.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q19",
        question: "What major miscalculation did Franz von Papen (Germany, 1933) and Prince Sihanouk (Cambodia, 1970) have in common?",
        options: [
          "Both led armed communist revolutions that accidentally restored a monarchy",
          "Both refused to make any deal with extremist movements and resigned immediately",
          "Both backed extremists believing they could use them for their own aims, only to be sidelined once the extremists gained power",
          "Both invited foreign armies to invade their own capitals to end economic inflation",
        ],
        answerIndex: 2,
        explanation:
          "Papen persuaded Hindenburg to appoint Hitler Chancellor thinking conservatives could control him with only three Nazis in cabinet, while Sihanouk backed the Khmer Rouge from exile hoping to return to power — instead the Khmer Rouge kept him a virtual prisoner after 1975. Students often assume elites supported extremists because they shared their ideology, when in fact both men gambled on controlling groups they badly underestimated.",
        difficulty: "challenge",
        guideRef: "weak-government",
        hints: [
          "Why did Papen help Hitler into office in January 1933, and why did Sihanouk back the Khmer Rouge after Lon Nol's coup?",
          "Compare what each man hoped to gain with what actually happened to him afterwards.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m1-q20",
        question:
          "A historian argues: “Leadership was the most important factor because Hitler's racial obsession, Mao's peasant communism and Pol Pot's 'Year Zero' came from the people at the top, not from the crises.” Which criterion for judging importance is this historian using?",
        options: [
          "In every case — checking whether public charisma appeared in Germany, China and Cambodia alike",
          "Explains the outcome — asking which factor accounts for why each regime took the particular form it did",
          "Chronological order — assuming that whichever factor came earliest in time must be the most important",
          "Trigger — looking only for the single short-term event that sparked the final takeover",
        ],
        answerIndex: 1,
        explanation:
          "The historian is using the 'explains the outcome' criterion: crises created openings in all three countries, but the ideology and choices of the leaders at the top explain why each dictatorship looked so different once in power. A common student mistake is mixing this up with 'in every case' (which actually weakens the claim for public charisma because of Pol Pot) or 'happened first' (a poor test of importance).",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Look closely at what the historian says leadership explains: not just *that* a dictatorship arose, but *what kind* it became.",
          "Check the four criteria in the guide: Necessary? In every case? Root or trigger? Explains the outcome?",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },

  // ======================================================================= M2
  {
    id: "why-dictatorships-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q01",
        question: "Which ideology did both Mao Zedong and Pol Pot follow?",
        options: ["Fascism", "Communism", "Nazism", "Liberal democracy"],
        answerIndex: 1,
        explanation:
          "Both led Communist Parties and aimed to abolish private property and class differences — though Pol Pot's version was even more extreme. Fascism and Nazism (Hitler) were bitterly anti-communist.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: ["Both led parties with 'Communist' in the name."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q02",
        question: "What was the Long March (1934–35)?",
        options: [
          "Hitler's march through Munich in an attempt to seize power",
          "The route of Japan's invasion of China",
          "The Khmer Rouge advance into Phnom Penh",
          "A retreat of around 10,000 km by the Chinese Communists, escaping the Nationalists",
        ],
        answerIndex: 3,
        explanation:
          "In 1934 the Nationalists drove the Communists out of their Jiangxi base; they retreated around 10,000 km to the north-west, and only about one in ten who set out completed it. Hitler's march in Munich was the failed Putsch of 1923.",
        difficulty: "warmup",
        guideRef: "charismatic-leadership",
        hints: ["It made Mao's reputation — so it happened in China."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q03",
        question: "Who overthrew Prince Sihanouk in a coup in March 1970?",
        options: ["General Lon Nol", "Pol Pot", "Chiang Kai-shek", "Ho Chi Minh"],
        answerIndex: 0,
        explanation:
          "General Lon Nol took power while Sihanouk was abroad and set up the US-backed Khmer Republic. Pol Pot was on the other side: his Khmer Rouge fought Lon Nol's government and defeated it in 1975.",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: ["He was a Cambodian general who then fought the Khmer Rouge."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q04",
        question: "What was the Gestapo?",
        options: [
          "The Nazi youth movement for boys",
          "The Nazi Party's street fighters, also called the Brownshirts",
          "The Nazi secret state police",
          "The German parliament",
        ],
        answerIndex: 2,
        explanation:
          "The Gestapo (Geheime Staatspolizei) was the secret state police, set up in 1933, which hunted down opponents. The Brownshirts were the SA; the youth movement was the Hitler Youth; the parliament was the Reichstag.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["Its full German name meant 'Secret State Police'."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q05",
        question: "In which year did Japan launch its full-scale invasion of China?",
        options: ["1911", "1931", "1937", "1949"],
        answerIndex: 2,
        explanation:
          "Full-scale war began in July 1937 after a clash at the Marco Polo Bridge near Beijing. 1931 is a tempting trap: that was when Japan seized Manchuria in the north-east, a smaller-scale invasion. 1911 was the fall of the Qing; 1949 the Communist victory.",
        difficulty: "warmup",
        guideRef: "crisis",
        hints: ["It began with a clash at the Marco Polo Bridge near Beijing — six years after Japan took Manchuria."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q06",
        question: "What was the key difference between communism and Nazism as ideologies?",
        options: [
          "Communism focused on class and abolishing private property; Nazism focused on race and the nation and kept private business",
          "Communism allowed many parties to compete; Nazism allowed only one",
          "Nazism aimed to abolish money; communism aimed to keep markets free",
          "Communism was based on a racial hierarchy; Nazism rejected racial ideas",
        ],
        answerIndex: 0,
        explanation:
          "Communists saw history as a struggle between classes and wanted to abolish private property; Nazis saw it as a struggle between races and nations, and big German businesses stayed in private hands. The idea that communism allowed many parties is wrong: in practice, communist regimes were one-party states too.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: ["One ideology was about class, the other about race.", "What happened to private businesses in Nazi Germany?"],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q07",
        question:
          "In January 1933 Papen persuaded Hindenburg to appoint Hitler, with only three Nazis in the cabinet, claiming the conservatives would control him. What does this show about how Hitler came to power?",
        options: [
          "Hitler had won a majority of seats, so Hindenburg had no choice",
          "Papen secretly wanted Hitler to become a dictator",
          "The army forced Hindenburg to appoint Hitler at gunpoint",
          "Conservative elites misjudged Hitler, believing they could use his popularity and keep him under control",
        ],
        answerIndex: 3,
        explanation:
          "Papen and Hindenburg wanted Nazi mass support behind a conservative government and thought they could 'box in' Hitler. They were badly wrong. The Nazis never held a majority of seats in a free election — their peak was 230 of 608 seats in July 1932.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: ["Why limit the Nazis to three cabinet posts?", "What did Papen expect to happen — and what actually happened within about 18 months?"],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q08",
        question: "Why did Prince Sihanouk's support matter so much to the Khmer Rouge after 1970?",
        options: [
          "Sihanouk commanded the Cambodian army, which changed sides and joined the Khmer Rouge",
          "Many peasants revered Sihanouk, a former king, so his call to join the resistance brought the Khmer Rouge many recruits",
          "Sihanouk persuaded the USA to stop bombing areas held by the Khmer Rouge",
          "Sihanouk was secretly the Khmer Rouge leader known as Brother Number One",
        ],
        answerIndex: 1,
        explanation:
          "After Lon Nol's coup, Sihanouk allied with the Khmer Rouge from exile in Beijing. Many rural Cambodians respected him deeply, so his name gave the little-known Khmer Rouge legitimacy and recruits. Brother Number One was Pol Pot, not Sihanouk, and the army stayed with Lon Nol.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: ["Sihanouk had been king and was popular in the countryside.", "The Khmer Rouge lacked a famous public face — what could Sihanouk give them?"],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q09",
        question: "Which method of control was used by all three regimes — Nazi Germany, Mao's China and Democratic Kampuchea?",
        options: [
          "Terror against people labelled as enemies",
          "Abolishing money and markets",
          "Allowing opposition parties to stand in elections",
          "Keeping factories and big businesses in private hands",
        ],
        answerIndex: 0,
        explanation:
          "All three used terror: the SS and Gestapo, Mao's campaigns and labour camps, Angkar's purges and S-21. Abolishing money happened only in Cambodia, and keeping big business private only in Nazi Germany.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: ["Test each option against all three regimes.", "Which policy was unique to the Khmer Rouge — and which to the Nazis?"],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q10",
        question: "Which order of events in China is correct?",
        options: [
          "Long March → Communist Party founded → fall of the Qing → Japanese invasion",
          "Fall of the Qing → Long March → Communist Party founded → Japanese invasion",
          "Fall of the Qing → Communist Party founded → Long March → Japanese invasion",
          "Communist Party founded → fall of the Qing → Japanese invasion → Long March",
        ],
        answerIndex: 2,
        explanation:
          "Fall of the Qing (1911–12) → Chinese Communist Party founded (1921) → Long March (1934–35) → full-scale Japanese invasion (1937). The Party had to exist before it could make the Long March.",
        difficulty: "core",
        guideRef: "crisis",
        hints: ["Put a year next to each event.", "1911, 1921, 1934, 1937 — match them up."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q11",
        question: "Which sentence best LINKS two factors in Hitler's rise?",
        options: [
          "There was a Depression. There was also a weak government. Hitler was a good speaker.",
          "Because the Depression broke the coalition in 1930, Brüning ruled by Article 48 decree — which made it easier for Hindenburg to hand power to Hitler in 1933.",
          "The Depression was the most important factor because it was very serious.",
          "Hitler came to power in 1933 and became Führer in 1934.",
        ],
        answerIndex: 1,
        explanation:
          "Linking means showing how one factor caused or strengthened another — here the crisis (Depression) produced the weakness (rule by decree) that opened the door for Hitler. Simply listing three separate facts or narrating dates ('came to power in 1933 and became Führer in 1934') does not connect causes together.",
        difficulty: "core",
        guideRef: "judging-causes",
        hints: ["Look for connecting words like 'because', 'so', 'which made'.", "Does the sentence show one factor *causing* another?"],
        strategy: "Link the factors",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q12",
        question: "Which statement best describes a weakness in the Weimar Republic's relationship with Germany's elites?",
        options: [
          "Most army officers were Communists who wanted a revolution",
          "Judges were chosen by the Nazi Party",
          "All senior civil servants resigned in protest in 1919",
          "Many judges, army officers and civil servants preferred the old Kaiser's Germany and did little to defend the Republic",
        ],
        answerIndex: 3,
        explanation:
          "The Republic kept the old elites in their jobs, and many never accepted democracy — for example, judges gave Hitler a light sentence after the 1923 Putsch. Army officers were mostly conservative nationalists, not Communists.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: ["The Republic was created in 1918–19, but who still ran the courts and army?", "Think about Hitler's sentence after the Munich Putsch."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q13",
        question: "What did the Khmer Rouge mean by 'Year Zero'?",
        options: [
          "The year the Vietnamese army drove the Khmer Rouge out of Phnom Penh",
          "The year Cambodia won independence from France",
          "Restarting society from scratch — emptying the cities and abolishing money, schools and religion",
          "A plan to build heavy industry quickly, copied from the Soviet Union",
        ],
        answerIndex: 2,
        explanation:
          "'Year Zero' (from April 1975) expressed the aim of wiping out the past and building a pure, rural communist society. The regime rejected industry and city life rather than copying Soviet-style industrialisation. Independence from France was in 1953; Vietnam took Phnom Penh in January 1979.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: ["'Zero' suggests a fresh start.", "What happened to Phnom Penh's people within days of April 1975?"],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q14",
        question:
          "> A Chinese propaganda poster from 1967 shows Mao as a glowing sun above crowds of cheering people waving the *Little Red Book*.\n\nHow useful is this poster for a historian studying Mao's popularity?",
        options: [
          "Useful for showing how the regime wanted Mao to be seen, but weak evidence of what people privately felt, because it was made under strict censorship",
          "Very useful, because it proves that almost all Chinese people loved Mao",
          "Useless, because propaganda can never tell historians anything",
          "Useful, because government posters are usually neutral and balanced",
        ],
        answerIndex: 0,
        explanation:
          "Propaganda is excellent evidence of the *message* — the cult of personality at the height of the Cultural Revolution — but weak evidence of the *reaction*, since nobody could safely publish a different view. Calling it 'useless' throws away what it does show.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Check the provenance: who made it, when and why?",
          "Ask “useful for what?” — for what people felt, or for what the regime wanted?",
          "Propaganda is strong evidence of the message, weaker evidence of how people reacted.",
        ],
        strategy: "Ask “useful for what?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q15",
        question: "Suppose Hindenburg had refused to appoint Hitler in January 1933. Which is the most defensible conclusion?",
        options: [
          "Germany would definitely have stayed a stable democracy",
          "Hitler would certainly have seized power by force within weeks",
          "Nothing would have changed, because Hitler was bound to become Chancellor",
          "Hitler's path would have been much harder — the Nazi vote had fallen in November 1932 — but the crisis might still have led to some form of authoritarian rule",
        ],
        answerIndex: 3,
        explanation:
          "Good counterfactual reasoning avoids certainty and uses evidence. The Nazi vote fell from 37.3% to 33.1% in November 1932 and the party was short of money, so refusal would have hurt Hitler; but Weimar was already ruled by decree, so a return to full democracy was far from guaranteed. 'Definitely' and 'certainly' over-claim.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Be suspicious of options that use 'definitely', 'certainly' or 'nothing'.",
          "What was happening to the Nazi vote by November 1932?",
          "Was Weimar still a working democracy in 1932, or already ruled by decree?",
        ],
        strategy: "Consider the counterfactual",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q16",
        question: "Why did newly installed dictators such as Hitler and Mao act rapidly to remove rival parties and internal critics?",
        options: [
          "To satisfy the terms of peace treaties signed with foreign powers",
          "To eliminate organised opposition early before rivals could unite and challenge their grip on power",
          "To prepare the country for free, multi-party elections later that year",
          "To hand over government ministries to independent judges and civil servants",
        ],
        answerIndex: 1,
        explanation:
          "Removing rivals quickly — as Hitler did by banning all other parties by July 1933 and murdering SA leaders in June 1934, or Mao through campaigns against enemies and critics — prevented legal or armed opposition from uniting against the regime. A common misconception is thinking dictators only started removing rivals years later; in fact silencing opposition was usually their very first step after taking power.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Think about the discovery activity in 'How dictators kept control': what tool do dictators need in their first few months?",
          "Look at how quickly Hitler banned every other party after becoming Chancellor in January 1933.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q17",
        question:
          "The Treaty of Versailles was signed in June 1919, yet almost nine years later in May 1928 the Nazi Party won only 2.6% of the German vote. What does this gap suggest about Versailles as a cause of Hitler's rise?",
        options: [
          "Germans had completely forgotten about the Treaty of Versailles by 1928",
          "The Treaty of Versailles was actually repealed by the Weimar government in 1924",
          "Resentment of Versailles created lasting anger, but on its own it was not enough to turn the Nazis into a mass party during calmer years",
          "The Nazis did not begin campaigning against the Treaty of Versailles until after 1933",
        ],
        answerIndex: 2,
        explanation:
          "During Weimar's calmer spell (1924–29) voters mostly ignored the Nazis despite resentment over Versailles; it took the Great Depression after October 1929 to turn frustration into 37.3% of the vote by July 1932. A frequent exam mistake is treating Versailles (1919) as a direct, automatic cause of 1933 without explaining why the Nazis remained tiny in 1928.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "If Versailles alone made Germans vote Nazi, what should the Nazi vote have looked like in 1928?",
          "Remember Germany had a calmer spell in 1924–29 before the Wall Street Crash.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q18",
        question:
          "> “Men make their own history, but they do not make it as they please.” — Karl Marx, 1852\n\nHow does Marx's quotation best apply to the debate over how dictators came to power?",
        options: [
          "Leaders made real choices that shaped events, but only within deep circumstances of crisis and weak government that they did not create",
          "Individual dictators controlled every event around them and created economic crises whenever they wished",
          "Individuals had no influence on history at all, because wars and depressions alone decide everything automatically",
          "Only communist leaders could make history, while fascist leaders depended entirely on royal families",
        ],
        answerIndex: 0,
        explanation:
          "Marx's famous line bridges the 'structure vs individual' debate: 'make their own history' recognises agency (leaders' real choices), while 'not as they please' recognises structure (circumstances like the Depression or the Vietnam War that leaders did not choose). Students often misread the quote as claiming either that individuals control everything or that individuals matter not at all.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Split the sentence into its two halves: 'make their own history' and 'not as they please'.",
          "Which half points to individuals (agency) and which half points to circumstances (structure)?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q19",
        question:
          "After 1945, West Germany's Basic Law (1949) required parliament to agree on a replacement before removing a chancellor, and later added a 5% vote threshold for parties entering the Bundestag. Which Weimar weakness were these safeguards mainly designed to fix?",
        options: [
          "The lack of a German monarch to command the army during elections",
          "The absence of any written constitution in Germany between 1919 and 1933",
          "The low voter turnout caused by banning women from voting in the Weimar Republic",
          "Unstable, short-lived coalitions produced by fragmented proportional representation with many tiny parties",
        ],
        answerIndex: 3,
        explanation:
          "Weimar's proportional representation let dozens of small parties win seats, leading to around 20 shaky coalitions in 14 years and paralyzing parliament. West Germany's 5% threshold kept tiny fringe parties out and ensured chancellors could not be toppled without an agreed replacement. A common misconception is confusing Weimar's proportional-representation flaw with voting rights — women could already vote from 1919, and Weimar did have a written constitution.",
        difficulty: "challenge",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Think about why Weimar had roughly 20 governments in 14 years.",
          "What does keeping tiny parties out of parliament and requiring a replacement chancellor prevent?",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m2-q20",
        question:
          "Why is the distinction between a **necessary** cause and a **sufficient** cause so useful when evaluating the role of crisis in Germany, China and Cambodia?",
        options: [
          "It proves that economic and military crises were unimportant compared with personal charisma",
          "It lets historians show that crisis had to happen in every case, while recognising that crisis alone did not guarantee dictatorship",
          "It shows that any country hit by war or unemployment will automatically fall to a totalitarian party",
          "It proves that Britain and the USA did not really experience the Great Depression in the 1930s",
        ],
        answerIndex: 1,
        explanation:
          "A necessary cause had to be present for the outcome to happen, whereas a sufficient cause would produce the outcome all by itself. Calling crisis 'necessary but not sufficient' explains why crisis came first in Germany, China and Cambodia yet did NOT create dictatorships in Britain or the USA. Students often fall into an all-or-nothing trap — either saying crisis caused everything automatically or dismissing crisis because democracies survived it.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Test both words: 'necessary' = needed for it to happen; 'sufficient' = enough all on its own.",
          "Think of how Britain and the USA fit into the Great Depression comparison.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },

  // ======================================================================= M3
  {
    id: "why-dictatorships-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q01",
        question: "What is a 'cult of personality'?",
        options: [
          "A religious group that opposes a dictator",
          "A law that bans all political parties except one",
          "A secret police force that watches the leader's enemies",
          "Propaganda that presents the leader as heroic, wise and almost superhuman",
        ],
        answerIndex: 3,
        explanation:
          "A cult of personality builds the leader into a hero through posters, songs, badges and slogans — like the Führer cult or the cult of Chairman Mao. A law banning other parties creates a one-party state, which is a different feature.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: ["Think of Mao badges, posters and the Little Red Book."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q02",
        question:
          "Which laws of 1935 took away German citizenship from Jewish people and banned marriages between Jewish and non-Jewish Germans?",
        options: ["The Enabling Act", "The Nuremberg Laws", "The Reichstag Fire Decree", "The Treaty of Versailles"],
        answerIndex: 1,
        explanation:
          "The Nuremberg Laws (September 1935) stripped Jewish Germans of their citizenship — a major step in the persecution that led to the Holocaust. The Enabling Act (1933) gave Hitler's government law-making power; it did not deal with citizenship.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["They are named after the city where the Nazis held their huge annual rallies."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q03",
        question: "In April 1975, Lon Nol's government collapsed when the Khmer Rouge captured which city?",
        options: ["Saigon", "Hanoi", "Phnom Penh", "Bangkok"],
        answerIndex: 2,
        explanation:
          "The Khmer Rouge entered Phnom Penh, Cambodia's capital, on 17 April 1975. Saigon is a tempting trap: it fell to North Vietnamese forces less than two weeks later (30 April 1975) — but that was South Vietnam's capital.",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: ["It was Cambodia's capital — not Vietnam's."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q04",
        question: "Who ran the Nazi Party's propaganda from 1930 and became Minister of Propaganda in 1933?",
        options: ["Joseph Goebbels", "Heinrich Himmler", "Ernst Röhm", "Franz von Papen"],
        answerIndex: 0,
        explanation:
          "Goebbels organised rallies, posters, films and radio, and built the image of Hitler as Germany's saviour. Himmler led the SS, Röhm led the SA, and Papen was a conservative politician, not a Nazi propagandist.",
        difficulty: "warmup",
        guideRef: "charismatic-leadership",
        hints: ["He later controlled radio, film and the press for the Nazi state."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q05",
        question: "Which peace treaty, signed in June 1919, did many Germans call a 'Diktat' (a dictated peace)?",
        options: ["The Locarno Treaties", "The Treaty of Nanjing", "The Treaty of Brest-Litovsk", "The Treaty of Versailles"],
        answerIndex: 3,
        explanation:
          "The Treaty of Versailles (28 June 1919) was imposed on Germany without negotiation, which is why Germans called it a Diktat. Locarno (1925) was agreed freely by Germany; Nanjing (1842) ended the First Opium War in China; Brest-Litovsk (1918) was a harsh treaty Germany imposed on Russia.",
        difficulty: "warmup",
        guideRef: "crisis",
        hints: ["It was signed in the Hall of Mirrors near Paris."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q06",
        question: "Which is the best example of a **totalitarian** regime rather than just an authoritarian one?",
        options: [
          "Germany in 1930–32, when Chancellor Brüning governed mainly by decree but other parties and newspapers still operated",
          "Democratic Kampuchea, which abolished money, schools and religion and separated families under Angkar's control",
          "Lon Nol's Khmer Republic, a military-backed government that relied on US aid",
          "England under King John, who ruled with great personal power",
        ],
        answerIndex: 1,
        explanation:
          "Democratic Kampuchea tried to control every part of life, even family relationships — the mark of a totalitarian regime. Germany in 1930–32 had become more authoritarian, but parties, newspapers and private life carried on; a medieval king lacked the modern tools (mass propaganda, one party, ideology) to control people's thoughts.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: ["Totalitarian = control of *everything*, including private life.", "In which example did ordinary family life and private ownership disappear?"],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q07",
        question: "Why did runaway inflation in the late 1940s badly damage Chiang Kai-shek's Nationalists?",
        options: [
          "It wiped out the savings and wages of city people, many of whom had supported the Nationalists",
          "It caused Japan to launch its invasion of China",
          "It made the Nationalist army so rich that its soldiers refused to fight",
          "It led to the Treaty of Nanjing, which gave Hong Kong to Britain",
        ],
        answerIndex: 0,
        explanation:
          "Prices rose so fast that wages and savings became worthless, turning the urban middle classes — the GMD's natural supporters — against a government that seemed corrupt and helpless. The Japanese invasion (1937) and the Treaty of Nanjing (1842) came long before, so they cannot be effects of 1940s inflation.",
        difficulty: "core",
        guideRef: "crisis",
        hints: ["Check the dates of the other options first.", "Who suffers most when money loses its value — people with savings and fixed wages."],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q08",
        question: "How did proportional representation contribute to weak government in Weimar Germany?",
        options: [
          "It gave the President unlimited power to rule by decree",
          "It stopped women from voting",
          "It let many small parties win seats, so governments were shaky coalitions that often collapsed",
          "It meant only the two largest parties could sit in the Reichstag",
        ],
        answerIndex: 2,
        explanation:
          "Seats matched vote share closely, so many parties won seats and no party ever had a majority — about 20 governments came and went in 14 years. Rule by decree came from Article 48, a different part of the constitution; women over 20 could vote from 1919.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: ["Proportional representation = seats in proportion to votes.", "What happens when no party has a majority?"],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q09",
        question: "Which statement best describes Hitler's role in the Nazis' rise to power?",
        options: [
          "He won a majority of the votes in the July 1932 election",
          "He seized power in Munich in 1923 and ruled from then on",
          "He was chosen by the army in a military coup",
          "His speeches and image helped make the Nazis a mass party, but he gained office through a deal with conservative elites",
        ],
        answerIndex: 3,
        explanation:
          "Hitler's leadership turned the Nazis into the largest party, but 37.3% is not a majority — he became Chancellor because Hindenburg and Papen made a deal in January 1933. The Munich Putsch of 1923 failed, and Hitler went to prison.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: ["What was the Nazis' best result in a free election?", "How did the Munich Putsch end?"],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q10",
        question:
          "In 1956–57 Mao invited people to criticise the Communist Party in the Hundred Flowers Campaign. What happened next?",
        options: [
          "The Party introduced multi-party elections",
          "Hundreds of thousands of critics were labelled 'rightists' and punished in the Anti-Rightist Campaign",
          "Mao resigned and handed power to Chiang Kai-shek",
          "The critics were invited to join Mao's government",
        ],
        answerIndex: 1,
        explanation:
          "When the criticism grew sharper than expected, the Party turned on the critics: in the Anti-Rightist Campaign (1957) hundreds of thousands were labelled 'rightists', losing their jobs or being sent to labour camps. It showed that opposition would not be tolerated.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: ["Think about how dictators deal with opposition once it is out in the open.", "The campaign that followed was named after the 'enemies' it targeted."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q11",
        question: "Which evidence best supports the view that **weak government** mattered more than crisis in the Khmer Rouge's rise?",
        options: [
          "Despite large amounts of US aid, Lon Nol's corrupt regime lost control of the countryside and its army collapsed",
          "US bombing devastated large parts of the Cambodian countryside",
          "Pol Pot studied in Paris in the early 1950s",
          "The Khmer Rouge emptied Phnom Penh in April 1975",
        ],
        answerIndex: 0,
        explanation:
          "If a government with plenty of outside help still collapses, its own weakness — corruption, poor leadership — is a strong explanation. The bombing is evidence for *crisis*, not weak government; Pol Pot's studies and the evacuation of Phnom Penh do not explain why the government fell.",
        difficulty: "core",
        guideRef: "judging-causes",
        hints: ["Which option is actually about the government?", "Evidence must match the factor you are arguing for."],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q12",
        question:
          "> “A revolution is not a dinner party… A revolution is an insurrection, an act of violence by which one class overthrows another.” — Mao Zedong, *Report on an Investigation of the Peasant Movement in Hunan*, 1927\n\nWhat does this source suggest about Mao's approach to winning power?",
        options: [
          "He hoped to win power peacefully through elections",
          "He believed revolution should be led by educated people in the cities",
          "He was prepared to use violence and saw revolution as a struggle between classes",
          "He wanted to share power with the landlords",
        ],
        answerIndex: 2,
        explanation:
          "Mao openly calls revolution “an act of violence by which one class overthrows another” — so he expected force and class struggle, not elections. The report was about peasants in the countryside, which also rules out the idea of a city-led revolution.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: ["Pick out the key words in the extract.", "Look at the title of the report: whose movement was Mao studying?"],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q13",
        question: "Why did Hitler order the Night of the Long Knives on 30 June 1934?",
        options: [
          "To destroy the Communist Party after the Reichstag Fire",
          "To remove Ernst Röhm and other SA leaders who threatened him, and win the army's support",
          "To punish the judges who had sentenced him after the Munich Putsch",
          "To force the Reichstag to pass the Enabling Act",
        ],
        answerIndex: 1,
        explanation:
          "Röhm's huge SA worried the army, whose support Hitler needed, so Hitler had Röhm and other rivals murdered. The Enabling Act had already passed in March 1933, and the Communists were crushed after the Reichstag Fire in 1933 — over a year earlier.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: ["Which group inside the Nazi movement had become a problem by 1934?", "Who did Hitler need on his side before Hindenburg died — the SA or the army?"],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q14",
        question: "Which conclusion to the essay “Crisis was the main reason dictators came to power” is best substantiated?",
        options: [
          "Crisis was the main reason because it came first in time in Germany, China and Cambodia, and whatever comes first is always the most important.",
          "Leadership was the main reason, because Hitler's speeches won the Nazis 37% of the vote in July 1932, which proves leadership mattered most in all three countries.",
          "All three factors were equally important, so it is impossible to say which mattered most.",
          "Crisis was the most important root cause because it appears in every case and created the desperation dictators exploited — but it was not sufficient, since Britain survived the Depression as a democracy.",
        ],
        answerIndex: 3,
        explanation:
          "The best conclusion uses a clear criterion (present in every case), supports it, and tests it with a counter-example. 'Comes first is always most important' is a flawed criterion; the leadership option generalises from one country (and Pol Pot had no public charisma); 'equally important' dodges the judgement. A conclusion that put weak government or leadership first could be just as strong — what makes this one best is the criterion and the test, not the factor it chose.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Look for a conclusion that gives a reason for its judgement AND tests it.",
          "Check each for a flaw: a bad criterion, evidence from only one case, or no judgement at all.",
          "Which option would still hold up if you thought about Pol Pot?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q15",
        question: "In which way were the Nationalist (GMD) government in China and Lon Nol's government in Cambodia most alike?",
        options: [
          "Both were seen as corrupt, depended heavily on US support, lost the peasants' support and were defeated in civil wars",
          "Both were democracies that used proportional representation",
          "Both appointed the Communist leader to government, believing they could control him",
          "Both were removed in elections won by the Communists",
        ],
        answerIndex: 0,
        explanation:
          "Both regimes received large amounts of American aid but were undermined by corruption, lost the countryside and were beaten on the battlefield (China 1949, Cambodia 1975). Appointing an extremist leader believing he could be controlled describes Germany in 1933, not China or Cambodia.",
        difficulty: "challenge",
        guideRef: "weak-government",
        hints: [
          "How did Mao and Pol Pot actually take power — votes or war?",
          "Which option describes Germany rather than China or Cambodia?",
          "Think about who funded both governments during the Cold War.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q16",
        question: "What did the existence of 'phantom soldiers' in General Lon Nol's army reveal about the Khmer Republic (1970–75)?",
        options: [
          "The Khmer Republic had secretly recruited thousands of well-trained volunteer fighters from Europe",
          "Lon Nol had disguised Prince Sihanouk's royal guard to ambush the Khmer Rouge",
          "Widespread corruption let officers pocket pay for soldiers who existed only on paper, weakening the army despite US aid",
          "The Khmer Rouge had surrendered most of its fighters to Lon Nol's government by 1973",
        ],
        answerIndex: 2,
        explanation:
          "Corrupt officers drew wages for imaginary 'phantom soldiers', draining American aid while real units were undermanned and unable to hold the countryside. Students sometimes mistake 'phantom soldiers' for stealth guerrilla fighters — in fact they were fake names on payroll lists that exposed how corrupt and weak Lon Nol's regime had become.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Why would a corrupt officer put fake names on an army payroll?",
          "Connect this detail to why Lon Nol's regime collapsed even though it received large amounts of US aid.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q17",
        question: "How did the end of Pol Pot's rule in Cambodia (1979) differ from the end of Mao Zedong's rule in China (1976)?",
        options: [
          "Pol Pot was voted out in a free election in 1979, whereas Mao was overthrown by Chiang Kai-shek",
          "Pol Pot ruled peacefully for almost three decades, whereas Mao's regime lasted less than four years",
          "Both leaders were removed in the same year by a joint army from Britain and the USA",
          "Pol Pot's regime collapsed in under four years when Vietnam invaded after internal purges weakened it, whereas Mao ruled for 27 years until his death",
        ],
        answerIndex: 3,
        explanation:
          "Democratic Kampuchea lasted from April 1975 until Vietnamese forces captured Phnom Penh on 7 January 1979, after repeated Khmer Rouge purges weakened the regime from within. By contrast, Mao ruled China for 27 years (1949–76) until he died. A common mistake is mixing up the lifespans of the regimes or assuming every dictatorship ended in the same way.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Compare the dates: Mao 1949–76 vs Pol Pot 1975–79.",
          "Which neighbouring country's army entered Phnom Penh in January 1979?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q18",
        question:
          "The heroic reputation of Mao's Long March (1934–35) grew partly because the Communists retold the story afterwards and the American journalist Edgar Snow spread it in *Red Star Over China* (1937). What does this suggest about charismatic leadership?",
        options: [
          "Charismatic authority can exist only when a leader wins a majority in national elections",
          "A leader's heroic image can be shaped and magnified *after* events through storytelling and publicity, not only through live speeches",
          "The Long March never actually happened and was completely invented by foreign journalists",
          "Mao had no strategy of his own and depended entirely on American journalists for military orders",
        ],
        answerIndex: 1,
        explanation:
          "Charisma is built on followers' *belief* in a leader's extraordinary qualities — and as the Long March legend shows, storytelling, books and propaganda can amplify that image after the event itself. A tempting error is assuming that because a legend was promoted afterwards, the march was imaginary; in reality around 10,000 km were marched with terrible losses, and the legend turned survival into political strength.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Think about Max Weber's definition: charismatic authority comes from *followers' belief*.",
          "Does promoting a heroic story afterwards mean the event was fake, or does it show how reputations are built?",
        ],
        strategy: "Ask “useful for what?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q19",
        question:
          "Singapore suffered a severe crisis under Japanese occupation (1942–45) — part of the same war that weakened China's Nationalists — yet afterwards Singapore moved step by step towards elections and self-government rather than revolution. How does this comparison help historians test explanations of dictatorship?",
        options: [
          "It provides another counter-example showing that war and crisis do not automatically produce a dictatorship without other political factors",
          "It proves that the Japanese invasion of China had no effect on Mao's victory in 1949",
          "It shows that Asian countries could never experience communist revolutions after 1945",
          "It proves that charismatic leaders are completely powerless during wartime",
        ],
        answerIndex: 0,
        explanation:
          "Just as Britain and the USA test the Great Depression argument in Europe, Singapore tests the wartime crisis argument in Asia: severe crisis appeared in both China and Singapore, yet only China turned to communist revolution and dictatorship, proving crisis was not sufficient on its own. Students sometimes overreact to a counter-example by claiming war did not matter in China — in fact it weakened the GMD severely while other factors decided what followed.",
        difficulty: "challenge",
        guideRef: "crisis",
        hints: [
          "Compare this with how historians use Britain and the USA during the Great Depression.",
          "If crisis automatically caused revolution everywhere, what should have happened in post-war Singapore?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m3-q20",
        question:
          "A student's essay on *“Why did dictatorships rise in the twentieth century?”* gives thorough, accurate facts about the Great Depression, Weimar coalitions and Hitler's speeches, but never mentions China or Cambodia. What is the essay's main weakness?",
        options: [
          "Hitler is not a valid example of a twentieth-century dictator",
          "The essay includes too much detail about unemployment and elections",
          "It generalises about dictatorships as a whole from only one country, ignoring leaders who won civil wars or lacked public charisma",
          "It focuses on causes instead of telling the story of Hitler's childhood",
        ],
        answerIndex: 2,
        explanation:
          "Writing only about Hitler when asked about dictatorships in general is a classic exam mistake: Germany alone makes electoral charisma and constitutional deals look universal, whereas adding Mao (civil war, peasant strategy) and Pol Pot (civil war, hidden identity behind Angkar) reveals which factors truly appeared in every case. Biographical childhood details would weaken the essay rather than improve it.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Check the list of Exam Mistakes in the guide: what happens when you draw big rules from just one case?",
          "Think about how Pol Pot and Mao change the conclusions you would reach from Hitler alone.",
        ],
        strategy: "Compare case studies",
      },
    ],
  },

  // ======================================================================= M4
  {
    id: "why-dictatorships-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q01",
        question: "Which term means rule by one person with unlimited power — a label that could describe a medieval king?",
        options: ["Democracy", "Autocracy", "Coalition", "Proportional representation"],
        answerIndex: 1,
        explanation:
          "An autocracy is rule by a single person with unlimited power. Students sometimes confuse autocracy with democracy (where power comes from the people) or assume every autocrat is a modern totalitarian dictator — medieval kings could be autocrats without having mass propaganda or a one-party state.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: ["It starts with 'auto-' (self), meaning one ruler answering only to themselves."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q02",
        question: "In what month and year did the Wall Street Crash trigger the Great Depression?",
        options: ["November 1918", "June 1919", "November 1923", "October 1929"],
        answerIndex: 3,
        explanation:
          "The Wall Street Crash happened in October 1929, leading American banks to recall loans and dragging Germany into mass unemployment by 1932. A frequent date mix-up is choosing November 1923 (Germany's hyperinflation and failed Munich Putsch) or June 1919 (the Treaty of Versailles).",
        difficulty: "warmup",
        guideRef: "crisis",
        hints: ["It happened at the end of the 1920s, between the May 1928 and September 1930 German elections."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q03",
        question: "Roughly how many coalition governments came and went during the 14 years of the Weimar Republic (1919–33)?",
        options: ["About 20 governments", "Exactly 2 governments", "About 5 governments", "Over 80 governments"],
        answerIndex: 0,
        explanation:
          "Weimar Germany had about 20 governments in 14 years because proportional representation split seats across many parties, producing fragile coalitions that collapsed repeatedly. Choosing a tiny number such as 2 or 5 misses the chronic instability that eroded trust in democracy.",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: ["On average, each Weimar government lasted less than a year."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q04",
        question: "Which writer of the 1840s made the **'great man' view** of history famous — the claim that powerful individuals shape events?",
        options: ["Max Weber", "Karl Marx", "Thomas Carlyle", "Abraham Lincoln"],
        answerIndex: 2,
        explanation:
          "Thomas Carlyle popularised the 'great man' view in the 1840s, placing remarkable individuals at the centre of historical change. Students often mix him up with Max Weber (who defined charismatic authority) or Karl Marx (who argued people make history within circumstances they do not choose).",
        difficulty: "warmup",
        guideRef: "charismatic-leadership",
        hints: ["Do not confuse him with Max Weber (charismatic authority) or Karl Marx (structure and circumstances)."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q05",
        question: "Which law of 23 March 1933 allowed Hitler's government to pass laws without the approval of the Reichstag?",
        options: ["The Enabling Act", "The Nuremberg Laws", "The Treaty of Versailles", "The Basic Law"],
        answerIndex: 0,
        explanation:
          "The Enabling Act (23 March 1933) effectively ended parliamentary democracy in Germany by letting Hitler's cabinet legislate without the Reichstag. A common error is picking the Nuremberg Laws — those came later, in September 1935, and stripped Jewish Germans of citizenship.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["Its name literally describes what it did: it 'enabled' Hitler to rule without parliament."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q06",
        question: "How did **Nazism** differ from general **Fascism**?",
        options: [
          "Nazism aimed to abolish private property and class differences, whereas Fascism protected private farms",
          "Fascism promoted free elections and multiple parties, whereas Nazism allowed only one party",
          "Fascism was the ideology of Mao Zedong and Pol Pot, whereas Nazism was followed only in Italy",
          "Both put the nation above the individual and glorified a strong leader, while Nazism added extreme racism and antisemitism",
        ],
        answerIndex: 3,
        explanation:
          "Fascism placed extreme nationalism and loyalty to a strong leader above individual freedom, and Hitler's Nazism added virulent racism and antisemitism at its core. Students often mistakenly lump Nazism with communism (abolishing private property) — in fact Nazism kept private business and treated communism as its bitter enemy.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Both Fascism and Nazism sat on the extreme nationalist right — what extra obsession defined Hitler's Nazism?",
          "Watch out for options that accidentally describe communism instead.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q07",
        question: "How did the years of war against Japan (1937–45) change the size of the Chinese Communist Party?",
        options: [
          "Its membership collapsed from over a million to roughly 40,000",
          "Its membership surged from about 40,000 in 1937 to over a million by 1945",
          "Its membership stayed frozen at a few thousand because the Party was dissolved until 1949",
          "Its membership grew only in big coastal cities controlled by Chiang Kai-shek",
        ],
        answerIndex: 1,
        explanation:
          "While Japan battered the Nationalists' best troops and richest cities, the Communists fought guerrilla warfare behind Japanese lines and carried out land reform, growing from about 40,000 members in 1937 to over a million by 1945. A common trap is reversing the figures — the Communists entered 1937 tiny after the Long March and emerged in 1945 huge.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Remember how small the Communists were right after the Long March in 1935.",
          "Think about which side gained rural recruits while fighting a guerrilla war behind Japanese lines.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q08",
        question: "Why did Weimar Germany's courts treat right-wing extremists like Hitler so leniently after the failed 1923 Munich Putsch?",
        options: [
          "Hitler had already passed the Enabling Act giving himself control over the courts",
          "The Treaty of Versailles forbade Weimar judges from sending politicians to prison",
          "The Republic had kept many old imperial judges in their posts, and many preferred the Kaiser's Germany to democracy",
          "The Weimar Constitution abolished prisons for anyone who belonged to a political party",
        ],
        answerIndex: 2,
        explanation:
          "The young Weimar Republic left traditional conservative elites — judges, army officers and civil servants — in place, and many openly sympathised with nationalist enemies of democracy rather than defending the Republic. Choosing the Enabling Act is a chronology trap: that law was passed ten years later, in March 1933.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Check the dates first: when did the Munich Putsch happen compared with the Enabling Act?",
          "Think about who ran the courts and civil service before 1918 — and whether they were replaced.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q09",
        question: "What was distinctive about Hitler's 1932 **'Hitler over Germany'** election campaigns?",
        options: [
          "Hitler broadcast secret radio messages from exile in Austria while staying hidden from crowds",
          "Hitler marched the SA from Munich to Berlin to overthrow President Hindenburg by force",
          "Hitler refused to hold rallies and relied solely on door-to-door leaflets distributed by civil servants",
          "Hitler flew by aircraft from city to city to speak at mass rallies, presenting himself as a dynamic modern saviour",
        ],
        answerIndex: 3,
        explanation:
          "Working with Joseph Goebbels, Hitler used aircraft to address huge crowds across Germany in a single campaign, projecting energy and a saviour image far wider than older politicians could match. Students sometimes confuse the 1932 election flights with the 1923 Munich Putsch — by 1932 Hitler was campaigning aggressively for votes rather than launching an armed street coup.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: [
          "Look closely at the word 'over' in 'Hitler over Germany' — what modern transport did he use?",
          "Remember how Hitler changed tactics after the failed Putsch of 1923.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q10",
        question: "What happened to the people living in Phnom Penh within days of the Khmer Rouge capturing the city on 17 April 1975?",
        options: [
          "The entire urban population was forced out into the countryside as part of 'Year Zero'",
          "They were asked to vote in a nationwide referendum to restore Prince Sihanouk as king",
          "Factories were expanded so Phnom Penh could become a Soviet-style industrial capital",
          "Refugees from rural areas were invited to settle permanently in the city's schools and temples",
        ],
        answerIndex: 0,
        explanation:
          "Within days of taking Phnom Penh, the Khmer Rouge drove its population — swollen to around 2 million by wartime refugees — out into the countryside to create an extreme rural communist society from scratch ('Year Zero'). A common misconception is assuming communist regimes all pursued urban factory industrialisation; Pol Pot's regime rejected city life altogether.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Recall what the Khmer Rouge meant by 'Year Zero'.",
          "Did the Khmer Rouge prize city life and factories, or a purely rural society?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q11",
        question: "Democratic Kampuchea had a written constitution in 1976. Why does this NOT make Democratic Kampuchea a democracy?",
        options: [
          "True democracies never write down their constitutions on paper",
          "Written constitutions only work in European countries with parliaments",
          "Democracy requires real political choice, protected rights and accountable leaders who can be voted out — not merely words on paper",
          "The 1976 constitution was never translated into English for foreign observers",
        ],
        answerIndex: 2,
        explanation:
          "A constitution on paper means nothing if citizens have no free speech, no legal opposition, no rule of law and no way to remove their rulers — under Angkar, terror and one-party control ruled every part of life. Students sometimes assume that having a constitution or holding a ballot paper automatically proves a country is democratic.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Check the four essentials of democracy in the guide: free elections with real choice, rights, rule of law, peaceful removal.",
          "Did ordinary Cambodians in 1976 have any of those protections in practice?",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q12",
        question: "Why did Germany's defeat in November 1918 and the 'stab-in-the-back' myth poison politics for the new Weimar Republic?",
        options: [
          "They forced Germany to adopt communism immediately after the Kaiser abdicated",
          "Nationalists blamed democratic politicians ('November Criminals') for surrendering, undermining trust in the Republic from its birth",
          "They prevented any German political party from competing in Reichstag elections until 1933",
          "They triggered the Wall Street Crash in New York in November 1918",
        ],
        answerIndex: 1,
        explanation:
          "Right-wing nationalists spread the false myth that Germany's army had been 'stabbed in the back' by the democratic politicians who signed the 11 November 1918 armistice, labelling them 'November Criminals' and discrediting Weimar from day one. Picking the Wall Street Crash mixes up 1918 with October 1929, eleven years later.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Look at the scapegoat phrase 'November Criminals' — who were nationalists blaming for the 1918 armistice?",
          "Check the dates to rule out events from the late 1920s.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q13",
        question: "What happened to Prince Norodom Sihanouk *after* the Khmer Rouge defeated Lon Nol in April 1975?",
        options: [
          "Instead of restoring him to real power, the Khmer Rouge kept him a virtual prisoner",
          "He became the all-powerful ruler of Democratic Kampuchea and dissolved Angkar",
          "He formed a coalition government with General Lon Nol in Phnom Penh",
          "He led the Vietnamese invasion that toppled Pol Pot in 1975",
        ],
        answerIndex: 0,
        explanation:
          "Sihanouk had backed the Khmer Rouge from exile in Beijing hoping to regain his position after Lon Nol's 1970 coup, but once they captured Phnom Penh they had no more use for his popularity and kept him a virtual prisoner. Students often assume that because Sihanouk allied with the Khmer Rouge in 1970, he shared power with Pol Pot after 1975.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Remember the pattern of elites who gambled on extremists — Papen, Hindenburg, Sihanouk.",
          "Did the Khmer Rouge reward Sihanouk with power once they no longer needed his name?",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q14",
        question: "How did Mao's Cultural Revolution (from 1966) disrupt the lives of China's young people?",
        options: [
          "Young people were required to study privately at home and stay out of politics altogether",
          "Universities were expanded to train young people to run private businesses",
          "Young people were sent to Germany and Cambodia to copy foreign school curricula",
          "Schools were closed, Red Guards attacked teachers and rivals, and millions of young people were later sent to the countryside",
        ],
        answerIndex: 3,
        explanation:
          "Mao mobilised young people as Red Guards to attack the 'Four Olds', teachers, officials and top Party rivals; schools closed in 1966, and millions of urban youths were sent to the countryside. A common misconception is assuming Mao's youth policy worked just like the orderly, state-drilled Hitler Youth — in China Mao unleashed young people to attack established institutions.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Check the 'Young people' row of the keeping-control table in the guide.",
          "Remember what happened to China's schools in 1966 and where millions of youths were sent.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q15",
        question: "In the causal chain explaining why dictatorships rise, which sequence correctly shows how the main factors depended on one another?",
        options: [
          "A charismatic leader causes an economic crash → democracy grows stronger → crisis ends",
          "Weak government prevents a crisis → elites ban extremists → free elections expand",
          "Crisis exposes a weak government → the government's failure creates an opening → a disciplined leader and party exploit it",
          "Terror begins first → propaganda invents a crisis → a weak government is elected later",
        ],
        answerIndex: 2,
        explanation:
          "The causal chain links all three factors in order: crisis strikes first and tests the government; a weak government fails to cope and loses trust, leaving an opening; a ruthless leader and disciplined movement seize that opening and make their power permanent. Reversing the sequence — such as putting terror or leadership before the crisis — breaks how the three case studies actually unfolded.",
        difficulty: "core",
        guideRef: "judging-causes",
        hints: [
          "Recall the mnemonic 'Cracks Widen, Leaders Enter' (Crisis → Weak government → Leadership → Entry).",
          "Trace what each link creates for the next link in the chain.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q16",
        question:
          "In April 1932, President Hindenburg beat Adolf Hitler in Germany's presidential election — yet less than ten months later he appointed Hitler Chancellor. What does this reversal best show?",
        options: [
          "Hitler won an outright majority of more than 50% of Reichstag seats in November 1932",
          "Weimar's political deadlock and Papen's deal persuaded Hindenburg to gamble on appointing an opponent he had recently defeated",
          "The Weimar Constitution required the President to appoint whoever came second in a presidential election",
          "Hindenburg had secretly joined the Nazi Party during the 1932 presidential campaign",
        ],
        answerIndex: 1,
        explanation:
          "Hindenburg disliked Hitler and defeated him in April 1932, but after Brüning, Papen and Schleicher all failed to command a Reichstag majority, Papen convinced Hindenburg to appoint Hitler on 30 January 1933 believing conservatives could control him. A widespread misconception is thinking Hitler forced Hindenburg's hand by winning a majority of votes — in fact the Nazi vote had *dropped* to 33.1% in November 1932.",
        difficulty: "challenge",
        guideRef: "weak-government",
        hints: [
          "Did Hitler win a majority in November 1932, or did the Nazi vote actually fall?",
          "Why did an 85-year-old conservative president change his mind in less than ten months?",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q17",
        question: "Which comparison accurately describes how Nazi Germany, Mao's China and Democratic Kampuchea treated private property and the economy?",
        options: [
          "All three regimes immediately abolished money, markets and private factories upon taking power",
          "Nazi Germany collectivised farms into communes, while Mao's China and Democratic Kampuchea kept private businesses",
          "Only Nazi Germany banned private ownership, whereas communist China and Cambodia kept free markets",
          "Nazi Germany kept private business, Mao's China collectivised land into communes from 1958, and Democratic Kampuchea abolished money and markets altogether",
        ],
        answerIndex: 3,
        explanation:
          "Ideology shaped each regime's economy differently: the Nazis kept private business under state direction; Mao abolished landlord ownership and grouped peasants into communes during the Great Leap Forward (1958); and the Khmer Rouge went furthest of all by abolishing money and markets entirely in 'Year Zero'. Students frequently confuse Nazi and communist economic policies by assuming all totalitarian regimes abolished private business.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Test each regime separately: which one kept private business, which created communes in 1958, and which abolished money?",
          "Remember how communism and Nazism differed on private property.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q18",
        question:
          "Pol Pot stayed hidden behind 'Angkar', proving that public charisma was not essential to every dictator's rise. What leadership quality DID Hitler, Mao and Pol Pot all share?",
        options: [
          "The ability to build a disciplined movement and the ruthlessness to use force",
          "Winning over a third of the vote in free multi-party elections before taking power",
          "Leading a rural guerrilla army out of mountain bases to capture the capital",
          "Publishing a bestselling pocket book of quotations carried by youth groups",
        ],
        answerIndex: 0,
        explanation:
          "Across all three very different careers, the common leadership thread was building a disciplined organisation (the Nazi Party, the Chinese Communist Party, the secret Khmer Rouge Party) paired with total ruthlessness in using force. Choosing elections fits only Hitler, guerrilla war fits Mao and Pol Pot rather than Hitler, and the pocket book of quotations (*Little Red Book*) was specific to Mao.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Test every option against ALL THREE men: Hitler, Mao and Pol Pot.",
          "Which trait appears even when you take away Hitler's rallies and Mao's guerrilla war?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q19",
        question:
          "Historians estimate that around 1.5–2 million people — roughly a quarter of Cambodia's population — died during Democratic Kampuchea (1975–79). What were the main causes of these deaths?",
        options: [
          "Continued US carpet-bombing of Phnom Penh throughout 1975–79",
          "Execution, starvation, overwork and disease caused by Khmer Rouge policies and purges",
          "A natural tsunami that struck Cambodia's coast just before April 1975",
          "Street battles between rival political parties during democratic elections",
        ],
        answerIndex: 1,
        explanation:
          "Between 1975 and 1979, Khmer Rouge forced labour, emptied cities, ruined agriculture, lack of medicine and brutal purges at sites like S-21 and the killing fields caused roughly 1.5–2 million deaths from execution, starvation, overwork and disease. A common chronology trap is blaming US bombing for deaths in 1975–79 — US bombing ended in August 1973, before the Khmer Rouge took power.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Check when the US bombing of Cambodia ended: 1973, not 1979.",
          "Think about both deliberate killings (S-21, killing fields) and the conditions of forced labour after cities were emptied.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m4-q20",
        question:
          "A student asks a counterfactual question: *“What if the Wall Street Crash of October 1929 had never happened?”* Which response uses counterfactual reasoning in the most defensible historical way?",
        options: [
          "Germany would definitely have remained a peaceful, thriving democracy for the rest of the century.",
          "Hitler would certainly have won over 50% of the vote in 1932 anyway because Germans hated Versailles.",
          "Without the Depression, the Nazis would probably have remained a small fringe party as in 1928 (2.6%), though Weimar's underlying weaknesses might still have caused serious political trouble.",
          "Counterfactual questions should never be asked because historians can only memorise dates.",
        ],
        answerIndex: 2,
        explanation:
          "Good counterfactual reasoning tests a cause using real evidence (the Nazis' tiny 2.6% vote in May 1928) and uses cautious words like 'probably' and 'might' while recognising other factors (Weimar's shaky coalitions and disloyal elites). The main student trap is claiming absolute certainty ('definitely', 'certainly') about an imagined past that can never be proved.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Watch out for absolute words like 'definitely' and 'certainly' — historians cannot prove what did not happen.",
          "Look for evidence from BEFORE October 1929 (such as May 1928) combined with cautious judgement.",
        ],
        strategy: "Consider the counterfactual",
      },
    ],
  },

  // ======================================================================= M5
  {
    id: "why-dictatorships-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q01",
        question: "What does the term **ideology** mean when studying dictatorships?",
        options: [
          "An emergency clause letting a president pass laws without parliament",
          "A secret police unit that runs concentration camps and prisons",
          "A set of big ideas about how society should be organised, used to justify a regime's actions",
          "A sudden military coup carried out by army generals",
        ],
        answerIndex: 2,
        explanation:
          "An ideology — such as Nazism or communism — is a system of big ideas about how society ought to work, which regimes use both to attract followers and to justify persecution. Students sometimes confuse ideology with an emergency law (such as Article 48) or a secret police force (such as the Gestapo), which are tools of power rather than belief systems.",
        difficulty: "warmup",
        guideRef: "democracy-vs-dictatorship",
        hints: ["Look at the root word 'idea' — Nazism and communism are examples of it."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q02",
        question: "On 1 October 1949, what state did Mao Zedong proclaim in Beijing after the Communists won the Chinese Civil War?",
        options: [
          "The People's Republic of China",
          "The Khmer Republic",
          "The Weimar Republic",
          "The Qing Dynasty",
        ],
        answerIndex: 0,
        explanation:
          "After defeating Chiang Kai-shek's Nationalists in the civil war (1946–49), Mao proclaimed the People's Republic of China on 1 October 1949. Mixing up the country labels is a common exam slip: the Weimar Republic was Germany (1919–33), the Khmer Republic was Lon Nol's Cambodia (1970–75), and the Qing dynasty had fallen in 1911–12.",
        difficulty: "warmup",
        guideRef: "crisis",
        hints: ["Its name starts with 'People's Republic' and is still China's official name today."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q03",
        question: "Which Nazi concentration camp opened in 1933 to imprison political opponents arrested by the regime?",
        options: ["Tuol Sleng", "Yan'an", "Zunyi", "Dachau"],
        answerIndex: 3,
        explanation:
          "Dachau opened in 1933 as an early Nazi concentration camp for political opponents run by the SS. A common slip is mixing places across case studies: Tuol Sleng (S-21) was the Khmer Rouge prison in Phnom Penh, while Yan'an and Zunyi were Chinese Communist bases and meeting sites.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["It was in Germany — rule out the places in China and Cambodia."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q04",
        question: "Roughly how far did the Chinese Communists march during the Long March (1934–35), and about what fraction of those who set out reached the end?",
        options: [
          "Around 1,000 km, with almost every soldier surviving",
          "Around 10,000 km, with only about one in ten completing the retreat",
          "Around 500 km, with roughly half reaching Manchuria",
          "Around 25,000 km, crossing into Cambodia with two-thirds surviving",
        ],
        answerIndex: 1,
        explanation:
          "Driven out of Jiangxi by the Nationalists, the Communists retreated roughly 10,000 km to China's north-west, and only about one in ten who set out survived to finish — yet turning survival into a heroic legend strengthened Mao's leadership. Students often forget how devastating the losses were and imagine the Long March as an easy victory march.",
        difficulty: "warmup",
        guideRef: "charismatic-leadership",
        hints: ["The losses were enormous — only a tiny fraction made it all the way to the north-west."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q05",
        question: "In what year did Cambodia win independence from France, leaving Prince Sihanouk to dominate Cambodian politics?",
        options: ["1911", "1937", "1949", "1953"],
        answerIndex: 3,
        explanation:
          "Cambodia became independent from France in 1953, with Prince Sihanouk dominating politics until General Lon Nol overthrew him in March 1970. Mixing dates across case studies is a common trap: 1911 (fall of China's Qing dynasty), 1937 (Japan invades China) and 1949 (Mao proclaims the People's Republic) are all Chinese milestones.",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: ["It happened in the early 1950s — after Mao's victory in China (1949) and well before Lon Nol's coup (1970)."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q06",
        question: "Why do historians describe democracy and dictatorship as two ends of a **spectrum** rather than two completely separate boxes?",
        options: [
          "Because countries can slide gradually from democracy towards authoritarianism and totalitarianism, as Germany did between 1930 and 1934",
          "Because every democracy automatically turns into a totalitarian dictatorship after four years",
          "Because dictatorships always allow more free speech than democracies do",
          "Because authoritarian governments and full democracies share identical protections for voters",
        ],
        answerIndex: 0,
        explanation:
          "Viewing government as a spectrum captures gradual erosion: Germany moved from working Weimar democracy (1919–30), to drifting authoritarian rule by Article 48 decree (1930–32), to totalitarian Nazi dictatorship (1933–34). A common misconception is assuming democracies either stay completely healthy or switch into full dictatorship overnight.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Think about Germany in 1930–32 under Brüning: was it a healthy democracy, or already totalitarian?",
          "A spectrum has a middle ground between its two ends.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q07",
        question: "How did the failure of the Munich Putsch (November 1923) change Adolf Hitler's approach to winning power?",
        options: [
          "He abandoned the Nazi Party and joined President Hindenburg's conservative cabinet",
          "He moved to the German countryside to wage a Mao-style peasant guerrilla war",
          "He shifted from trying to seize power by armed force to seeking power legally through elections and mass propaganda",
          "He formed a permanent alliance with the German Communist Party",
        ],
        answerIndex: 2,
        explanation:
          "After the Munich Putsch failed and landed him in prison, Hitler realised an armed street takeover could be crushed by the army and police, so he rebuilt the Nazi Party to seek power through elections and political deals — while never abandoning violence against opponents. Students sometimes think Hitler seized Berlin by force in 1923, confusing the failed Putsch with his legal appointment in January 1933.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Did Hitler try another armed coup after 1923, or did the Nazis contest Reichstag elections in 1928, 1930 and 1932?",
          "Remember that Mao and Pol Pot fought rural guerrilla wars — Hitler did not.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q08",
        question: "Chiang Kai-shek's Nationalists (GMD) reunited most of China by 1928. Why did China STILL suffer from weak government afterwards?",
        options: [
          "The last Qing emperor returned to Beijing in 1929 and abolished the Nationalist Party",
          "The GMD was seen as corrupt, neglected land reform for peasants, lost major areas to Japan after 1937 and later faced runaway inflation",
          "Chiang Kai-shek introduced proportional representation, causing 20 coalition governments to collapse",
          "The Nationalists immediately handed control of China's cities to Mao Zedong in 1928",
        ],
        answerIndex: 1,
        explanation:
          "Reunifying most of China on paper did not solve the GMD's deeper failures: corruption, close ties to landlords, minimal land reform, devastating defeats by Japan after 1937 and late-1940s inflation eroded trust in the countryside and cities alike. Confusing Weimar's proportional representation with Nationalist China is a classic cross-case mix-up.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Check what a strong government must do: fix the economy, defend the country and command loyalty.",
          "Spot the option that belongs to Weimar Germany instead of China.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q09",
        question: "Under Mao Zedong, historians estimate that tens of millions of Chinese people died. What caused the majority of these deaths?",
        options: [
          "A catastrophic famine caused by the Great Leap Forward (1958–62) and the rapid push into communes",
          "The Japanese invasion of Manchuria in 1931 before Mao took power",
          "Street fighting during the founding of the Chinese Communist Party in 1921",
          "Forced evacuations of Beijing modelled on Phnom Penh's 'Year Zero'",
        ],
        answerIndex: 0,
        explanation:
          "Most deaths under Mao occurred during the devastating famine triggered by the Great Leap Forward (1958–62), when land was collectivised into communes and disastrous policies wrecked harvests. Students frequently confuse the Great Leap Forward (1958–62, economic catastrophe and famine) with the Cultural Revolution (1966–76, Red Guards and political purges).",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Check the dates: 1958–62 was a radical economic campaign involving communes.",
          "Distinguish China's 1958–62 famine from Cambodia's 1975 evacuation of Phnom Penh.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q10",
        question: "Why does the study guide warn students not to confuse **Angkar** with **Angkor**?",
        options: [
          "Angkar was the German secret police, whereas Angkor was Mao's southern base",
          "Angkor was the leader of Cambodia's coup in 1970, whereas Angkar was Prince Sihanouk's royal title",
          "Angkar was a democratic parliament, whereas Angkor was the name of S-21 prison",
          "Angkar (“the Organisation”) was the faceless Khmer Rouge leadership, whereas Angkor was the ancient temple city of the Khmer kings",
        ],
        answerIndex: 3,
        explanation:
          "Spelling matters in Cambodian history: Angkar (with an 'a') meant “the Organisation” — the shadowy Khmer Rouge leadership behind which Pol Pot hid — whereas Angkor (with an 'o', as in Angkor Wat) was the ancient temple city of medieval Khmer kings. Confusing the two turns a twentieth-century totalitarian leadership into a historic monument.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: [
          "Think of the famous Cambodian temple complex Angkor Wat — which spelling matches the ancient city?",
          "Recall what the Khmer Rouge called their hidden leadership ('the Organisation').",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q11",
        question: "How did the Khmer Rouge treat children and family life in Democratic Kampuchea (1975–79)?",
        options: [
          "They left family life untouched as long as parents voted for the Communist Party",
          "They abolished schools, separated children from their parents and trained many young people as soldiers and guards loyal to Angkar",
          "They expanded Buddhist monastery schools across the countryside to teach traditional religion",
          "They sent Cambodian teenagers to university in Phnom Penh to train as doctors and lawyers",
        ],
        answerIndex: 1,
        explanation:
          "Democratic Kampuchea aimed at extreme totalitarian control: it abolished schools and religion, broke up families by separating children from parents, and trained many youths as soldiers and prison guards loyal only to Angkar. Assuming private family life remained untouched describes an authoritarian regime, not Pol Pot's totalitarian 'Year Zero'.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Recall how 'Year Zero' treated schools, religion and family ties.",
          "Who did the Khmer Rouge want children to obey instead of their parents?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q12",
        question: "According to the study guide, how does prolonged war help prepare the ground for dictatorship by **normalising violence**?",
        options: [
          "War always ends inflation quickly and strengthens peaceful parliaments",
          "War convinces ordinary citizens to reject all political leaders and abolish armies",
          "War floods society with weapons and armed men, creating the habit of solving political disputes by force",
          "War automatically forces neighbouring democracies to appoint dictators",
        ],
        answerIndex: 2,
        explanation:
          "War leaves behind weapons, battle-hardened fighters and a habit of settling arguments with guns rather than debate — seen in Weimar street battles, China's decades of warlord and civil conflict, and Cambodia's 1970–75 civil war. Students sometimes assume war helps dictators *only* by causing poverty, overlooking how armed conflict normalises political violence.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Think of the four ways crisis helps dictators: desperation, blame, scapegoats — and violence becoming normal.",
          "What practical things does a war leave behind in streets and villages?",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q13",
        question: "What did Chancellors Brüning, Papen and Schleicher have in common between 1930 and January 1933?",
        options: [
          "All three were senior members of the Nazi Party appointed after the Enabling Act",
          "All three won outright majorities in Reichstag elections and restored full parliamentary democracy",
          "All three served as military generals in China before returning to Germany",
          "All three failed to build working Reichstag majorities and depended on President Hindenburg's Article 48 decrees",
        ],
        answerIndex: 3,
        explanation:
          "After the Weimar grand coalition collapsed in 1930, Brüning, Papen and Schleicher all failed to command a Reichstag majority and ruled through Hindenburg's Article 48 emergency powers — proving how badly parliamentary government had broken down before Hitler arrived. A common trap is thinking Papen or Brüning were Nazis; they were conservative/centre politicians trying to govern without parliamentary support.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Recall the discovery scenario in 'Weak government': why was 85-year-old President Hindenburg desperate by January 1933?",
          "Were Brüning, Papen and Schleicher Nazis, or non-Nazi chancellors ruling by decree?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q14",
        question: "When President Hindenburg died on 2 August 1934, which two steps sealed Hitler's supreme control over Germany?",
        options: [
          "Hitler merged the posts of Chancellor and President to become Führer, and the army swore an oath of personal loyalty to him",
          "Hitler repealed the Enabling Act and held a free presidential election with opposition candidates",
          "Hitler abolished the SS and placed concentration camps under independent Weimar judges",
          "Hitler appointed Ernst Röhm as Vice-Chancellor to share power with the SA",
        ],
        answerIndex: 0,
        explanation:
          "With Hindenburg's death on 2 August 1934, Hitler removed the last constitutional check on his authority by combining the offices of Chancellor and President as Führer, and soldiers swore personal loyalty to Hitler rather than to the constitution. Choosing Ernst Röhm is a chronology error: Hitler had already had Röhm murdered a month earlier in the Night of the Long Knives (30 June 1934).",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Think about the two offices Hitler combined in August 1934 — and whose personal oath sealed his grip.",
          "Check when Ernst Röhm died: 30 June 1934, BEFORE Hindenburg.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q15",
        question:
          "Compare two sentences written for an essay on the rise of dictatorships:\n\n> Sentence X: “By 1932 German unemployment reached about 6 million, and the Nazi vote surged from 2.6% in 1928 to 37.3% in July 1932.”\n> Sentence Y: “Germany had a really big economic problem and lots of angry people started supporting Hitler.”\n\nWhy does Sentence X score far higher in history exams than Sentence Y?",
        options: [
          "Sentence X proves that the Nazis won an absolute majority of German votes in 1932",
          "Sentence X backs up its point with precise dates and statistics linked directly to rising Nazi support, rather than vague wording",
          "Sentence X avoids naming any political party so it stays neutral",
          "Sentence X explains China and Cambodia at the same time as Germany",
        ],
        answerIndex: 1,
        explanation:
          "Examiners reward precise, well-chosen evidence (dates, unemployment of about 6 million, exact vote shares of 2.6% and 37.3%) instead of vague phrases like 'a really big economic problem'. Watch out for the classic trap of claiming that Sentence X proves an absolute majority: 37.3% made the Nazis the largest party, NOT a majority (which requires more than 50%).",
        difficulty: "core",
        guideRef: "judging-causes",
        hints: [
          "Check the Exam Mistakes list in the guide: what separates strong evidence from weak evidence?",
          "Be careful not to confuse 37.3% with an absolute majority!",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q16",
        question: "Which development in Mao's China is the closest parallel to Hitler's **Night of the Long Knives** (1934) in eliminating rivals inside the ruling movement?",
        options: [
          "The founding of the Chinese Communist Party in Shanghai in July 1921",
          "The Japanese attack at the Marco Polo Bridge in July 1937",
          "Mao's purges of top Communist Party leaders such as Liu Shaoqi during the Cultural Revolution",
          "The abdication of the last Qing emperor Puyi in February 1912",
        ],
        answerIndex: 2,
        explanation:
          "Just as Hitler eliminated internal Nazi rivals like SA leader Ernst Röhm in June 1934 to secure total authority, Mao purged senior Communist Party leaders such as Liu Shaoqi during the Cultural Revolution (from 1966) to crush anyone seen as challenging his line. Confusing internal party purges with external invasions (Japan 1937) or earlier dynastic events (Puyi 1912) misses what the Night of the Long Knives actually targeted.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Who did Hitler target in the Night of the Long Knives — foreign armies, or rivals inside his own movement?",
          "Look at the 'Removing rivals' row of the keeping-control table for Mao's China.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q17",
        question:
          "Suppose a country's constitution allows the president to issue temporary emergency orders during a sudden crisis, but parliament can cancel those orders and opposition parties can still win free elections. Where does this country sit on the political spectrum?",
        options: [
          "It remains a democracy, because emergency powers are temporary and checked, and leaders can still be voted out",
          "It is already a totalitarian state, because democracies never allow emergency powers of any kind",
          "It is an autocracy identical to medieval kingship with unlimited personal power",
          "It is a one-party state identical to Nazi Germany after July 1933",
        ],
        answerIndex: 0,
        explanation:
          "As the guide explains in 'Democracy vs dictatorship', democracies can include emergency powers — what decides whether democracy survives is whether those powers stay temporary and checked, and whether citizens retain rights and real electoral choice. A common misconception is treating the mere existence of an emergency clause as automatic dictatorship; in Weimar Germany it was *permanent*, unchecked reliance on Article 48 from 1930 onwards that hollowed out democracy.",
        difficulty: "challenge",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Re-read the tricky statement 4 in the first section's discovery problem about emergency powers.",
          "Check the key tests: are the powers temporary and checked, and can opposition parties still win free elections?",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q18",
        question: "Why did Adolf Hitler's route into power in 1933 differ fundamentally from both Mao Zedong's (1949) and Pol Pot's (1975)?",
        options: [
          "Hitler defeated the Weimar army in a five-year civil war, whereas Mao and Pol Pot won free national elections",
          "Only Hitler rose to power after a serious national crisis, whereas China and Cambodia were peaceful and prosperous",
          "Mao and Pol Pot were appointed peacefully by presidents hoping to control them, whereas Hitler marched into Berlin by force",
          "Hitler was appointed Chancellor within a democratic constitution and dismantled it from inside, whereas Mao and Pol Pot won civil wars by force",
        ],
        answerIndex: 3,
        explanation:
          "Although all three dictators rose out of crisis and weak government, their actual entry to power differed sharply: Hindenburg legally appointed Hitler Chancellor on 30 January 1933 inside Weimar's system before Hitler destroyed democracy via the Reichstag Fire Decree and Enabling Act, whereas Mao (1949) and Pol Pot (1975) defeated rival governments on the battlefield. A classic misconception is lumping all three together as coming to power the exact same way.",
        difficulty: "challenge",
        guideRef: "weak-government",
        hints: [
          "Separate the *causes* (which were similar) from the *route to power* (how each man actually took control).",
          "Who was appointed inside an existing system, and who won armed civil wars?",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q19",
        question:
          "Read a student's conclusion to the essay *“Leadership was the main reason dictators came to power. How far do you agree?”*:\n\n> “In conclusion, I strongly agree that leadership was the main reason dictators came to power, just as I stated in my introduction.”\n\nWhat key exam mistake has this student made?",
        options: [
          "Including too many statistics about Germany, China and Cambodia",
          "Failing to take any clear side in the essay question",
          "Repeating the introduction instead of weighing rival factors with a clear criterion and explaining how they linked",
          "Mentioning Pol Pot even though he was not a charismatic public speaker",
        ],
        answerIndex: 2,
        explanation:
          "Simply restating your opening opinion adds zero new reasoning; a top-band conclusion must weigh crisis, weak government and leadership against a clear criterion (such as 'necessary?', 'in every case?' or 'explains the outcome?') and show how the factors interacted. Notice the student *did* take a side — the flaw is asserting it without justifying or weighing it.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Check the Exam Mistakes list in the guide for what goes wrong in weak essay conclusions.",
          "Did the student avoid taking a side, or did they take a side without giving a criterion and weighing the factors?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m5-q20",
        question: "Why did Democratic Kampuchea survive for less than four years (1975–79), far shorter than Mao's rule in China (27 years)?",
        options: [
          "Pol Pot voluntarily restored multi-party democracy and stepped down in January 1979",
          "The regime relied far more on terror than persuasion and purged its own followers, leaving it weakened when Vietnam invaded in December 1978",
          "The United States launched a full-scale ground invasion of Phnom Penh in January 1979",
          "Prince Sihanouk escaped Phnom Penh in 1978 and defeated the Khmer Rouge in free elections",
        ],
        answerIndex: 1,
        explanation:
          "Unlike Mao, who built a long-lasting cult of personality and ruled until his death in 1976, Pol Pot's hidden Angkar relied overwhelmingly on terror and turned repeated purges on its own party and army — weakening the regime just before Vietnam invaded in December 1978 and captured Phnom Penh on 7 January 1979. Attributing the 1979 overthrow to the USA confuses the earlier US bombing (1969–73) with Vietnam's invasion.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Think about both internal weakness (purges, heavy reliance on terror) and the outside event of December 1978–January 1979.",
          "Which neighbouring country — not the USA — captured Phnom Penh on 7 January 1979?",
        ],
        strategy: "Look for change AND continuity",
      },
    ],
  },

  // ======================================================================= M6
  {
    id: "why-dictatorships-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q01",
        question: "In what month and year was the Chinese Communist Party founded in Shanghai?",
        options: ["October 1911", "January 1935", "October 1949", "July 1921"],
        answerIndex: 3,
        explanation:
          "A tiny group founded the Chinese Communist Party in Shanghai in July 1921 — almost three decades before it won power across China. Common date mix-ups include October 1911 (the revolution that began the fall of the Qing), January 1935 (the Zunyi Conference) and October 1949 (Mao proclaiming the People's Republic).",
        difficulty: "warmup",
        guideRef: "crisis",
        hints: ["It happened ten years after the 1911 revolution began, and long before the Long March."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q02",
        question: "Which pocket book of Chairman Mao's quotations was carried and waved by millions of Red Guards during China's Cultural Revolution?",
        options: ["*Red Star Over China*", "The *Little Red Book*", "The Basic Law", "The Nuremberg Laws"],
        answerIndex: 1,
        explanation:
          "The *Little Red Book* collected quotations from Chairman Mao and became a centerpiece of his cult of personality, waved by Red Guards from 1966 onwards. A tempting distractor is *Red Star Over China* — that was a 1937 book about the Communists by American journalist Edgar Snow, not Mao's own book of quotations.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["It is known by its size and the colour of communism."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q03",
        question: "Roughly how many Jewish people were murdered by Nazi Germany in the Holocaust, alongside Roma, disabled people and many others?",
        options: ["About 600,000", "About 1.5 million", "About 6 million", "About 20 million"],
        answerIndex: 2,
        explanation:
          "In the Holocaust the Nazis murdered about 6 million Jewish people, along with Roma, disabled people and many other victims. Students sometimes mix this figure with Cambodia's death toll of around 1.5–2 million under the Khmer Rouge (1975–79).",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["Remember not to mix up the Holocaust figure with Cambodia's 1.5–2 million victims."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q04",
        question: "After China's Qing dynasty fell in 1911–12, which president ruled like a dictator until his death in 1916, after which rival warlords carved up the country?",
        options: ["Yuan Shikai", "Sun Yat-sen", "Chiang Kai-shek", "Mao Zedong"],
        answerIndex: 0,
        explanation:
          "Yuan Shikai took the presidency of the young Chinese Republic and ruled dictatorially until he died in 1916, triggering the warlord era. Students often pick Sun Yat-sen (who founded the Nationalist Party and died in 1925) or Chiang Kai-shek (who reunited most of China later, by 1928).",
        difficulty: "warmup",
        guideRef: "weak-government",
        hints: ["His death in 1916 marked the start of the warlord era — Sun Yat-sen died later, in 1925."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q05",
        question: "Which international agreement of 1948 made genocide a crime under international law — a legal standard later used by UN-backed courts in 2018 to convict two Khmer Rouge leaders?",
        options: [
          "The Treaty of Versailles",
          "The UN Genocide Convention",
          "The Locarno Treaties",
          "The Enabling Act",
        ],
        answerIndex: 1,
        explanation:
          "Passed in 1948 in the wake of the Holocaust, the UN Genocide Convention established genocide as an international crime, and UN-backed courts in Cambodia convicted two Khmer Rouge leaders of genocide in 2018. The Treaty of Versailles (1919) and Locarno Treaties (1925) were interwar European agreements, not post-1945 human-rights law.",
        difficulty: "warmup",
        guideRef: "keeping-control",
        hints: ["It was passed by the United Nations three years after the end of the Second World War."],
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q06",
        question: "How do **propaganda** and **censorship** work together as twin tools of a dictatorship?",
        options: [
          "Propaganda burns forbidden books, while censorship organises mass rallies and parades",
          "Propaganda is used only in democracies, while censorship is used only in authoritarian monarchies",
          "Propaganda floods society with the regime's one-sided message, while censorship silences every competing view so people hear only one story",
          "Censorship guarantees free speech in newspapers, while propaganda ensures fair elections",
        ],
        answerIndex: 2,
        explanation:
          "Propaganda and censorship are two halves of information control: propaganda pushes out the regime's version (Goebbels' radio and rallies, Mao posters), while censorship blocks every alternative voice (Nazi book burnings in 1933, strict state control of the press). Reversing their meanings — saying propaganda burns books and censorship holds rallies — is a classic vocabulary mix-up.",
        difficulty: "core",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Propaganda = *spreading* the regime's message; censorship = *stopping* every other message.",
          "Think about why propaganda works far more powerfully when rival newspapers and books are banned.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q07",
        question: "What happened to the Nazi Party's share of the Reichstag vote between July 1932 and November 1932?",
        options: [
          "It fell from 37.3% (230 seats) to 33.1% (196 seats), showing the Nazi electoral surge was not unstoppable",
          "It climbed past 50%, giving Adolf Hitler an outright majority in the Reichstag",
          "It collapsed back to 2.6%, leaving the Nazis a tiny fringe party once again",
          "No vote took place in November 1932 because Hitler had already banned all other parties",
        ],
        answerIndex: 0,
        explanation:
          "In November 1932 the Nazis lost 34 seats (dropping from 37.3% to 33.1%) and were short of money, which is strong evidence that votes alone did not put Hitler in power — Hindenburg and Papen's January 1933 deal did. Claiming the Nazis crossed 50% repeats the most famous misconception in this topic.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Remember that July 1932 (37.3%) was the Nazis' *peak* in a free election.",
          "Check when other parties were banned: July 1933, AFTER Hitler became Chancellor.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q08",
        question: "Why did Chiang Kai-shek and the Chinese Nationalists (GMD) retreat to Taiwan in 1949?",
        options: [
          "Japanese armies captured Taiwan in 1949 and handed it to Chiang Kai-shek",
          "Rival warlords overthrew the Qing emperor in 1949 and forced Chiang into exile",
          "Mao Zedong appointed Chiang governor of Taiwan after a peaceful coalition agreement",
          "Mao's Communist forces defeated the weakened, inflation-hit Nationalist government in the civil war (1946–49)",
        ],
        answerIndex: 3,
        explanation:
          "After the Second World War ended, China's civil war resumed (1946–49); weakened by years of fighting Japan, corruption and runaway inflation, the GMD lost to Mao's much larger peasant-backed Communist army and retreated to Taiwan as Mao proclaimed the People's Republic on 1 October 1949. Japan had already been defeated in 1945, ruling out a 1949 Japanese capture.",
        difficulty: "core",
        guideRef: "weak-government",
        hints: [
          "Check the chronology: when did the war with Japan end (1945), and what resumed in 1946–49?",
          "Did Mao share power peacefully with Chiang, or defeat him in a civil war?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q09",
        question: "Why was the Chinese Communists' northern base at **Yan'an** so important after the Long March?",
        options: [
          "It was the industrial port city where the Chinese Communist Party was originally founded in 1921",
          "It was the town in Guizhou province where Mao gained a leading role at the 1935 conference",
          "From rural bases like Yan'an, Mao rebuilt Communist strength through land reform and guerrilla warfare against Japan",
          "It was Chiang Kai-shek's main fortress during the 1946–49 civil war",
        ],
        answerIndex: 2,
        explanation:
          "After surviving the Long March, the Communists rebuilt from rural bases such as Yan'an, fighting a patriotic guerrilla war behind Japanese lines and winning peasant support through land reform. A frequent place-name trap is mixing up Yan'an (the northern base *after* the march) with Zunyi (the conference in Guizhou *during* the march) or Shanghai (where the Party was founded in 1921).",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: [
          "Keep three Chinese place names distinct: Shanghai (1921 founding), Zunyi (Jan 1935 conference) and Yan'an (post-march base).",
          "Think about how the Communists grew from about 40,000 in 1937 to over a million by 1945.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q10",
        question: "What emergency event on 27 February 1933 did Hitler immediately exploit using Article 48 to suspend basic rights and crush the Communists?",
        options: [
          "The death of President Paul von Hindenburg",
          "The Reichstag Fire, which burned down Germany's parliament building",
          "The signing of the Treaty of Versailles near Paris",
          "The failure of the Munich Putsch in Bavaria",
        ],
        answerIndex: 1,
        explanation:
          "When the Reichstag burned on 27 February 1933 — less than a month after Hitler became Chancellor — he used Article 48 to push through the Reichstag Fire Decree, suspending civil liberties and crushing Communist opponents ahead of the Enabling Act vote. Students sometimes mix up February 1933 (the fire) with August 1934 (Hindenburg's death) or November 1923 (Munich Putsch).",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Think of the 'New emergencies justify more power' box in the guide's causal-chain diagram.",
          "It happened just weeks after 30 January 1933 and just weeks before the Enabling Act of 23 March 1933.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q11",
        question: "In Max Weber's study of political power, what makes **charismatic authority** distinct from traditional or legal authority?",
        options: [
          "It rests on followers' belief that a leader possesses extraordinary, heroic qualities rather than inherited rank or constitutional office",
          "It applies only to leaders who hide their names behind a faceless secret committee",
          "It belongs automatically to every hereditary monarch regardless of how people view them",
          "It requires a leader to win more than 50% of votes in free parliamentary elections",
        ],
        answerIndex: 0,
        explanation:
          "Max Weber distinguished three types of authority: traditional (inherited custom/rank), legal (constitutional rules and office) and charismatic (followers' personal devotion to a leader seen as extraordinary or heroic). Attributing charismatic authority to a hidden committee gets Pol Pot's case backwards — Pol Pot's secrecy behind Angkar is the exact counter-example to public charismatic authority.",
        difficulty: "core",
        guideRef: "charismatic-leadership",
        hints: [
          "Compare Weber's three kinds of authority: traditional (kingship), legal (laws/office) and charismatic.",
          "Think about what makes followers treat a leader like Hitler or Mao as an almost superhuman saviour.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q12",
        question: "Why is the Tuol Sleng Genocide Museum in Phnom Penh (the former S-21 prison) important to historians and society today?",
        options: [
          "It displays the original text of the Weimar Constitution and the Enabling Act",
          "It celebrates the Khmer Rouge's 'Year Zero' policies as a successful farming plan",
          "It proves that Lon Nol's government never suffered from corruption or phantom soldiers",
          "It preserves prison records alongside the names and faces of victims, providing evidence of Khmer Rouge crimes and remembering individual people",
        ],
        answerIndex: 3,
        explanation:
          "S-21 was a former Phnom Penh high school turned into a secret Khmer Rouge interrogation prison where thousands were held and almost all were killed; today, as the Tuol Sleng Genocide Museum, its records allow historians to cross-reference survivor testimonies and honour the individual victims behind the 1.5–2 million death toll. Treating atrocities casually or ignoring the documentary evidence kept at S-21 misses why the site matters.",
        difficulty: "core",
        guideRef: "keeping-control",
        hints: [
          "Recall how the guide closes 'How dictators kept control': behind every number were individual people.",
          "Think about how historians cross-reference survivors' memories against written prison records.",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q13",
        question:
          "When the Great Depression wiped out businesses and left about 6 million Germans unemployed by 1932, which TWO effects from the crisis framework hit Weimar democracy most directly?",
        options: [
          "It immediately abolished private property and sparked a rural peasant guerrilla war",
          "Mass desperation drove voters to listen to extreme promises, while blame made the Weimar government look helpless",
          "It ended all street violence and united army officers behind democratic coalitions",
          "It persuaded Japan to invade Germany and forced President Hindenburg to resign",
        ],
        answerIndex: 1,
        explanation:
          "Among the four crisis effects (desperation, blame, normalising violence, scapegoats), the Depression directly created desperation among millions of unemployed Germans — making radical Nazi promises attractive — and heaped blame onto Weimar's divided politicians, who looked powerless. Suggesting the Depression ended street violence gets the history backwards: street clashes between Nazis and Communists intensified.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Check the four crisis effects listed in section 2: desperation, blame, violence becoming normal, scapegoats.",
          "How did unemployed voters react to the existing Weimar government — and to extreme promises?",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q14",
        question: "Which timeline places four key turning points in Cambodia's path from independence to Khmer Rouge rule in the right chronological order?",
        options: [
          "Lon Nol overthrows Sihanouk → US secret bombing begins → Independence from France → Khmer Rouge capture Phnom Penh",
          "Independence from France → Lon Nol overthrows Sihanouk → US secret bombing begins → Khmer Rouge capture Phnom Penh",
          "Independence from France → US secret bombing begins → Lon Nol overthrows Sihanouk → Khmer Rouge capture Phnom Penh",
          "US secret bombing begins → Independence from France → Khmer Rouge capture Phnom Penh → Lon Nol overthrows Sihanouk",
        ],
        answerIndex: 2,
        explanation:
          "Cambodia won independence from France in 1953 → the secret US bombing began in March 1969 → General Lon Nol overthrew Prince Sihanouk in March 1970 → the Khmer Rouge captured Phnom Penh on 17 April 1975. The classic date trap is putting Lon Nol's coup *before* the US bombing — in fact the secret bombing started a year earlier, in 1969.",
        difficulty: "core",
        guideRef: "crisis",
        hints: [
          "Put a year beside each milestone: 1953, 1969, 1970, 1975.",
          "Watch out for the tricky pair: did the secret US bombing start BEFORE or AFTER Lon Nol's March 1970 coup?",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q15",
        question: "When planning a “How far do you agree?” essay about why dictatorships rise, what is the purpose of the **Link** paragraph before the conclusion?",
        options: [
          "To list the birth dates and childhood stories of Hitler, Mao and Pol Pot",
          "To repeat the introduction word for word so the reader remembers your opinion",
          "To leave out China and Cambodia so the essay stays focused only on Germany",
          "To show how crisis, weak government and leadership depended on each other rather than treating them as separate items on a list",
        ],
        answerIndex: 3,
        explanation:
          "Explaining how factors interacted — crisis exposed weak government, whose failure opened a gap that disciplined leaders exploited — is what lifts an essay from a descriptive list into a top-band historical argument. Telling childhood stories or copying out the introduction are classic exam mistakes listed in the guide.",
        difficulty: "core",
        guideRef: "judging-causes",
        hints: [
          "Check the essay-plan diagram in 'Making a judgement about causes': what sits right between Disagree and Conclusion?",
          "Why does a chain of causes persuade a historian more than a bullet-point list?",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q16",
        question:
          "Read two summaries of a historical debate:\n\n> View X: “Deep forces — war, economic collapse and weak institutions — created the conditions for dictatorship in Germany, China and Cambodia.”\n> View Y: “Without Hitler's racial obsession, Mao's peasant strategy and Pol Pot's radicalism, these regimes would have looked completely different — or never formed.”\n\nHow do most modern historians resolve the debate between View X and View Y?",
        options: [
          "They combine both: deep circumstances created the opening, while individual leaders and parties chose how — and how brutally — to exploit it",
          "They accept View Y alone and follow Thomas Carlyle's 'great man' theory that circumstances barely matter",
          "They accept View X alone and conclude that individual dictators had zero effect on what their regimes did in power",
          "They argue that View X applies only to European countries while View Y applies only to Asian countries",
        ],
        answerIndex: 0,
        explanation:
          "Most historians reject an either/or choice between structure (View X) and individual agency (View Y): crises and weak governments created the openings in all three countries, but leaders and disciplined movements decided whether, how and how brutally those openings were used. Choosing only Carlyle's 'great man' view or only pure structure misses half the causal story.",
        difficulty: "challenge",
        guideRef: "charismatic-leadership",
        hints: [
          "Recall the balance diagram in 'Leadership and individuals': circumstances (structure) on one pan, individuals (agency) on the other.",
          "Notice what View X explains (the opening) versus what View Y explains (how it was used and what kind of regime followed).",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q17",
        question: "Why would it be misleading to claim that Nazi Germany, Mao's China and Democratic Kampuchea kept control in *identical* ways?",
        options: [
          "Nazi Germany never used secret police or youth organisations to maintain obedience",
          "Mao's China allowed competing opposition parties to run freely after 1949",
          "Although all three used terror and removed rivals, Hitler and Mao built huge public leader cults while Pol Pot hid behind Angkar, and only the Khmer Rouge abolished money and emptied cities",
          "Democratic Kampuchea kept private business and Buddhist schools open throughout 1975–79",
        ],
        answerIndex: 2,
        explanation:
          "The three regimes were similar in basic tools (terror, censorship, removing rivals, targeting young people) but sharply different in scale and style — especially in leader visibility (Führer cult and Mao cult vs faceless Angkar) and economic restructuring (private business kept in Germany vs communes in China vs abolishing money and cities in Cambodia). Saying any of the three lacked terror or allowed free opposition is factually false.",
        difficulty: "challenge",
        guideRef: "keeping-control",
        hints: [
          "Look for the answer that recognises BOTH real similarities and accurate differences across all three regimes.",
          "Check every distractor for a direct factual error about Germany, China or Cambodia.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q18",
        question:
          "A student argues: *“Weak government mattered more than crisis in explaining why dictatorships rose.”* Which combination of evidence from the study guide best supports this judgement?",
        options: [
          "Hitler's Nazi Party won only 2.6% in May 1928, before the Wall Street Crash happened",
          "Britain and the USA stayed democratic despite the Great Depression, whereas Weimar's Article 48 deadlock, the corrupt GMD and Lon Nol's collapsing regime left openings that dictators exploited",
          "In September 1935 the Nazis passed the Nuremberg Laws stripping Jewish people of German citizenship",
          "The Khmer Rouge leadership only announced the Communist Party's existence publicly in 1977",
        ],
        answerIndex: 1,
        explanation:
          "Comparing democracies that survived crisis (Britain and the USA) against weak governments that crumbled under it (Weimar's Article 48 decrees and elite deals, the corrupt GMD, Lon Nol's 'phantom soldiers') directly tests and backs the 'weak government' argument across all three case studies. The 1928 Nazi vote (2.6%) actually supports *crisis* rather than weak government, while the Nuremberg Laws and 1977 Party announcement happened *after* power was already won.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Evidence must match the exact factor you are defending — rule out facts that happened AFTER the dictator took power.",
          "Which option uses a counter-example AND names weak governments across all three countries?",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q19",
        question: "Which statement accurately contrasts how **Nazi Germany** and **Mao's China** defined the 'enemies' targeted in their ideology and terror?",
        options: [
          "Nazism targeted groups defined by extreme racism and antisemitism, whereas Mao's communism targeted groups defined by class struggle such as 'landlords' and 'counter-revolutionaries'",
          "Both regimes shared the exact same racial ideology and targeted the exact same minority groups",
          "Nazi Germany targeted only wealthy factory owners, whereas Mao's China protected private landlords",
          "Neither regime used ideology to label opponents as enemies — both jailed only violent street criminals",
        ],
        answerIndex: 0,
        explanation:
          "Although both regimes used totalitarian methods of terror and propaganda, their ideologies were bitter opposites: Nazism was built around race, nation and antisemitism (leading to the Nuremberg Laws and the Holocaust), whereas Mao's communism was built around class struggle against landlords, 'rightists' and 'counter-revolutionaries'. Assuming communism and Nazism were the same ideology is a major misconception listed in the guide.",
        difficulty: "challenge",
        guideRef: "democracy-vs-dictatorship",
        hints: [
          "Recall the core ideological divide: race and nation (Nazism) versus class struggle (communism).",
          "Check the 'Terror' row of the keeping-control table to see whom each regime labelled as enemies.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "mcq",
        id: "why-dictatorships-m6-q20",
        question:
          "Historians use criteria such as *Necessary?*, *In every case?*, *Root or trigger?* and *Explains the outcome?* when ranking causes. Why might two well-informed historians using the same facts reach *different* verdicts on which factor mattered most?",
        options: [
          "Because there are no reliable dates or figures for Germany, China or Cambodia",
          "Because historians are forbidden from linking crisis, weak government and leadership together",
          "Because one historian must have forgotten to include evidence from all three countries",
          "Because choosing a different criterion highlights a different factor — e.g. 'root / in every case' points to crisis, whereas 'explains the outcome' points to leadership and ideology",
        ],
        answerIndex: 3,
        explanation:
          "In causal history there is no single mechanical 'right' answer — only well-supported and poorly supported arguments. Selecting 'root cause / in every case' makes a strong case for crisis (or weak government), whereas selecting 'explains the outcome' puts leadership and ideology first because they explain why each dictatorship looked so different. Disagreement comes from weighing criteria differently, not from a lack of facts.",
        difficulty: "challenge",
        guideRef: "judging-causes",
        hints: [
          "Re-read 'A defensible judgement' and 'Why it works' in section 6 of the guide.",
          "Think about which factor wins under 'in every case' versus which factor wins under 'explains why it became *this* kind of dictatorship'.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
];
