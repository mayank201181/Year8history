import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "weimar-germany-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "weimar-germany-p3-q01",
        question: "Describe two reasons why Germany was exhausted and close to defeat in the First World War by autumn 1918. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, a British naval blockade had cut off supplies and caused severe food shortages across Germany. Second, the German army's great spring offensive of 1918 had failed while fresh American troops were arriving every month, convincing Hindenburg and Ludendorff on 29 September 1918 that the war was lost.",
        markScheme: [
          {
            point: "British naval blockade causing severe food shortages on the home front",
            keywords: ["blockade", "food shortages", "starving", "hunger", "naval"],
          },
          {
            point: "Failed 1918 spring offensive and/or fresh American troops arriving every month",
            keywords: ["spring offensive", "failed", "american troops", "usa", "exhausted", "hindenburg"],
          },
        ],
        commonError: "Claiming Allied armies had already invaded Germany or blaming the November revolution — the generals admitted defeat on 29 September 1918 before the Kiel mutiny.",
        difficulty: "warmup",
        guideRef: "germany-after-ww1",
        hints: [
          "Think about one problem on the German home front and one problem on the battlefield.",
          "What was the British navy doing, and which new Allied country was sending fresh soldiers?",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q02",
        question: "Describe three territorial losses Germany suffered under the Treaty of Versailles in 1919. (3 marks)",
        marks: 3,
        modelAnswer:
          "In total Germany lost about 13% of its European territory and all of its overseas colonies. In the west, Alsace-Lorraine was returned to France, while the Saar was placed under League of Nations rule for 15 years. In the east, West Prussia and Posen went to Poland to create the Polish Corridor, cutting East Prussia off from the rest of Germany; Germany was also forbidden to unite with Austria.",
        markScheme: [
          {
            point: "Western territorial loss: Alsace-Lorraine to France (or Eupen-Malmedy to Belgium / Saar under League for 15 years)",
            keywords: ["alsace", "lorraine", "saar", "eupen", "france", "belgium"],
          },
          {
            point: "Eastern territorial loss: West Prussia and Posen / Polish Corridor to Poland (cutting off East Prussia) or North Schleswig to Denmark",
            keywords: ["polish corridor", "west prussia", "posen", "east prussia", "poland", "schleswig", "denmark"],
          },
          {
            point: "Wider losses/restrictions: all overseas colonies lost, about 13% of European land lost, or union with Austria banned",
            keywords: ["colonies", "13%", "austria", "union", "danzig", "tenth"],
          },
        ],
        commonError: "Saying Germany lost the Rhineland permanently to France — the Rhineland stayed German territory, though it was demilitarised.",
        difficulty: "warmup",
        guideRef: "treaty-of-versailles",
        hints: [
          "Focus on the ‘L’ (Land) part of LAMB — pick losses in the west, in the east, and overseas.",
          "Do not mix up Alsace-Lorraine with the Rhineland.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q03",
        question:
          "> “As an English general has very truly said, the German army was ‘stabbed in the back’.” — Field Marshal Hindenburg, evidence to a committee of inquiry, November 1919\n\nExplain why this source is unreliable as evidence of why Germany lost the First World War, yet still useful to a historian studying the Weimar Republic. (3 marks)",
        marks: 3,
        modelAnswer:
          "The source is unreliable about why Germany lost because Hindenburg himself had told the Kaiser on 29 September 1918 that the war was lost after the failed spring offensive and blockade. As the army's wartime leader, he had a strong motive to protect his reputation by shifting blame onto civilian politicians. However, it is very useful for studying the Weimar Republic because it shows a respected national hero publicly spreading the stab-in-the-back myth in 1919, helping turn Germans against the ‘November Criminals’ and weakening democracy's legitimacy.",
        markScheme: [
          {
            point: "Explains unreliability using factual knowledge (Hindenburg himself admitted defeat on 29 September 1918)",
            keywords: ["september 1918", "29 september", "admitted", "generals asked", "false", "blockade", "offensive"],
          },
          {
            point: "Explains Hindenburg's motive/provenance (wartime army leader shifting blame onto civilians to protect the military)",
            keywords: ["motive", "shift blame", "reputation", "protect", "politicians", "army leader", "excuse"],
          },
          {
            point: "Explains why it is still useful (shows how prestigious figures spread the myth and undermined Weimar's legitimacy)",
            keywords: ["useful", "spread", "attitude", "november criminals", "legitimacy", "unpopular", "believed"],
          },
        ],
        commonError: "Dismissing the source as ‘biased so useless’ instead of explaining what a biased source reveals about contemporary attitudes and propaganda.",
        difficulty: "core",
        guideRef: "germany-after-ww1",
        hints: [
          "Check the provenance (NOP): what had Hindenburg himself told the Kaiser in September 1918?",
          "Ask “who benefits?” if civilians take the blame for losing the war.",
          "Remember: even a dishonest source is valuable evidence of what people wanted Germans to believe.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q04",
        question: "Describe two democratic strengths of the Weimar Constitution of 1919 and explain why they made Germany one of the most democratic states in the world. (4 marks)",
        marks: 4,
        modelAnswer:
          "One major strength was universal voting rights: all men and women aged 20 and over could vote with no property qualification, which was even more democratic than Britain at the time. A second strength was the bill of rights, which guaranteed free speech, a free press, freedom of religion and the right to meet. In addition, proportional representation ensured even small parties had a voice in the Reichstag while the elected President provided a check on parliament. Together these rules meant power flowed directly from ordinary citizens and protected individual freedoms.",
        markScheme: [
          {
            point: "Strength 1: universal suffrage for all men and women aged 20 and over (ahead of Britain / no property test)",
            keywords: ["men and women", "women", "20", "vote", "property"],
          },
          {
            point: "Strength 2: bill of rights protecting free speech, free press, freedom of religion and assembly",
            keywords: ["bill of rights", "free speech", "free press", "religion", "meet", "assembly"],
          },
          {
            point: "Additional democratic mechanism: proportional representation giving every vote / small groups a voice, or elected President/Reichstag checks",
            keywords: ["proportional", "small groups", "voice", "check", "elected", "reichstag", "president"],
          },
          {
            point: "Explains overall significance: power came from the people and protected citizens' liberties",
            keywords: ["citizens", "freedoms", "liberties", "power flowed", "ordinary", "ahead of britain", "democratic"],
          },
        ],
        commonError: "Focusing only on weaknesses like Article 48 or unstable coalitions when the question specifically asks for democratic strengths.",
        difficulty: "core",
        guideRef: "weimar-constitution",
        hints: [
          "Check the ‘Strengths’ list in the constitution section: voting age, rights, fairness and checks.",
          "Give precise details — for instance, the exact voting age and specific freedoms in the bill of rights.",
          "Finish by explaining what these features meant for ordinary German citizens.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q05",
        question: "Explain the chain of events linking missed reparations deliveries in late 1922 to the hyperinflation of November 1923. (4 marks)",
        marks: 4,
        modelAnswer:
          "When Germany fell behind with reparations deliveries in late 1922, French and Belgian troops marched into the Ruhr on 11 January 1923 to seize coal and goods directly. Because Germany's army was too small to fight, the government ordered passive resistance, so Ruhr workers went on strike. With Germany's industrial heartland idle, the government lost goods and tax income yet still had to pay the striking workers, so it printed huge amounts of paper money. With vast sums of paper money chasing very few goods, trust collapsed and prices exploded — by November 1923 a loaf of bread cost about 200 billion marks and one US dollar cost about 4.2 trillion marks.",
        markScheme: [
          {
            point: "Ruhr occupation: French and Belgian troops entered the Ruhr in January 1923 to take coal/goods",
            keywords: ["french", "belgian", "ruhr", "january 1923", "coal"],
          },
          {
            point: "Passive resistance: German government told Ruhr workers to go on strike",
            keywords: ["passive resistance", "strike", "strikers", "refused to work"],
          },
          {
            point: "Printing money: industrial output and taxes fell while strikers still needed paying, so the government printed paper marks",
            keywords: ["printed", "printing", "tax", "pay the strikers", "factories idle", "less to tax"],
          },
          {
            point: "Outcome with precise scale: trust vanished and prices spiralled (bread ~200 billion marks / dollar ~4.2 trillion marks)",
            keywords: ["200 billion", "4.2 trillion", "trust", "worthless", "fewer goods", "prices"],
          },
        ],
        commonError: "Describing wheelbarrows of worthless money without explaining the step-by-step causal chain (Ruhr → passive resistance → printing money → prices).",
        difficulty: "core",
        guideRef: "crises-of-1923",
        hints: [
          "Follow the four-link chain: Ruhr → Resist → Print → Prices.",
          "Explain why the government felt forced to print money once the Ruhr stopped producing.",
          "Include at least one precise November 1923 price to show the scale.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q06",
        question: "Explain why the Munich Putsch of November 1923 failed in the short term, yet benefited Adolf Hitler in the long term. (4 marks)",
        marks: 4,
        modelAnswer:
          "In the short term the Putsch collapsed on 8–9 November 1923 because Bavarian leaders refused to back Hitler, the Nazi Party was still too small to win wider support, and Munich police fired on the march with Ludendorff, killing sixteen Nazis and four policemen. However, in the long term the 1924 trial gave Hitler nationwide newspaper publicity, turning a local agitator into a famous political figure. Sympathetic conservative judges gave him only a five-year sentence in Landsberg prison, of which he served about nine months. While in prison he wrote Mein Kampf and realised the Nazis must win power legally through elections rather than armed force.",
        markScheme: [
          {
            point: "Short-term failure: Bavarian leaders did not back him / police fired (killing 16 Nazis and 4 policemen) / party too small",
            keywords: ["bavarian", "police", "sixteen", "16", "too small", "fired"],
          },
          {
            point: "Long-term benefit 1: 1924 trial gave national publicity and made Hitler famous across Germany",
            keywords: ["trial", "publicity", "national", "famous", "newspapers", "1924"],
          },
          {
            point: "Long-term benefit 2: sympathetic judges gave a lenient five-year sentence, serving only about nine months",
            keywords: ["judges", "five years", "5 years", "nine months", "9 months", "lenient", "landsberg"],
          },
          {
            point: "Long-term benefit 3: wrote Mein Kampf and changed tactics to winning power legally through elections",
            keywords: ["mein kampf", "elections", "legally", "not by force", "tactics", "strategy"],
          },
        ],
        commonError: "Writing that the Munich Putsch brought Hitler to power — it failed completely, and he did not become Chancellor until January 1933.",
        difficulty: "core",
        guideRef: "crises-of-1923",
        hints: [
          "Split your answer cleanly into two halves: short-term failure and long-term gains.",
          "Include exact details from 9 November 1923 and from his 1924 trial and prison sentence.",
          "What crucial decision did Hitler make in Landsberg prison about how to win power?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q07",
        question: "Explain how the ‘circle of money’ worked in the 1920s and why it left Germany dangerously exposed in 1929. (4 marks)",
        marks: 4,
        modelAnswer:
          "Under the Dawes Plan of 1924, American banks lent Germany 800 million marks initially, followed by further investment that helped rebuild German factories and industry. Using this recovery, Germany resumed affordable reparations payments to Britain and France. Britain and France then used those payments to repay their own wartime debts back to the United States, completing the circle. Because the American loans were short-term and could be called back at any time, Germany was ‘dancing on a volcano’: once the Wall Street Crash struck in October 1929, US banks recalled their loans, breaking the circle and causing German businesses and banks to collapse.",
        markScheme: [
          {
            point: "Step 1: Dawes Plan (1924) brought American loans (800 million marks + investment) into Germany",
            keywords: ["dawes", "1924", "800 million", "american", "loans", "usa"],
          },
          {
            point: "Step 2: Germany used recovery to pay reparations to Britain and France",
            keywords: ["reparations", "britain", "france", "affordable"],
          },
          {
            point: "Step 3: Britain and France repaid wartime debts back to the USA",
            keywords: ["war debts", "wartime debts", "repaid", "back to the", "circle"],
          },
          {
            point: "Danger exposed in 1929: short-term loans were recalled after the Wall Street Crash, breaking the system and collapsing German firms",
            keywords: ["short-term", "recalled", "wall street crash", "october 1929", "volcano", "collapsed"],
          },
        ],
        commonError: "Describing only American loans to Germany without tracing how reparations and Allied war debts completed the circle, or forgetting that the loans were short-term.",
        difficulty: "core",
        guideRef: "golden-twenties",
        hints: [
          "Trace all three arrows of the diagram: USA → Germany → Britain and France → USA.",
          "Name the 1924 agreement that started the flow of loans.",
          "What special feature of those American loans made October 1929 so catastrophic?",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q08",
        question:
          "Study the table.\n\n| Year | Emergency decrees | Laws passed by the Reichstag | Days the Reichstag sat |\n|---|---|---|---|\n| 1930 | 5 | 98 | 94 |\n| 1931 | 44 | 34 | 41 |\n| 1932 | 66 | 5 | 13 |\n\nExplain what these figures reveal about how Germany was governed between 1930 and 1932, and why this shift happened. (4 marks)",
        marks: 4,
        modelAnswer:
          "The figures show a dramatic collapse of parliamentary government: between 1930 and 1932 emergency decrees surged from 5 to 66, while laws passed by the Reichstag plunged from 98 to just 5 and the Reichstag sat for only 13 days in 1932 instead of 94. This shift happened because the Great Depression broke up the coalition government in March 1930 over unemployment benefit, and proportional representation prevented any new working majority. President Hindenburg therefore appointed Heinrich Brüning and backed his harsh cuts using Article 48 decrees. Overall, power passed from parliament to the President and his small circle, meaning democracy had largely stopped working before Hitler became Chancellor in January 1933.",
        markScheme: [
          {
            point: "Uses precise figures from the table to show decrees soaring (5 to 66) while Reichstag laws (98 to 5) and sitting days (94 to 13) collapsed",
            keywords: ["66", "98", "13", "94", "44", "34", "collapsed", "plunged", "surged"],
          },
          {
            point: "Explains the economic/political trigger: Depression caused the coalition to break up in March 1930 over unemployment benefit (and PR blocked a majority)",
            keywords: ["coalition", "march 1930", "unemployment benefit", "depression", "proportional", "majority"],
          },
          {
            point: "Explains the constitutional mechanism: President Hindenburg appointed Brüning to rule via Article 48 decrees",
            keywords: ["hindenburg", "brüning", "bruning", "article 48"],
          },
          {
            point: "Draws the wider conclusion: parliament was bypassed and democracy had stopped working before Hitler took office in January 1933",
            keywords: ["bypassed", "circle", "before hitler", "1933", "stopped working", "power passed"],
          },
        ],
        commonError: "Claiming Hitler was the one issuing the 66 emergency decrees in 1932 — Hitler was not appointed Chancellor until 30 January 1933.",
        difficulty: "challenge",
        guideRef: "great-depression",
        hints: [
          "Quote exact numbers from all three columns to prove the trend.",
          "Explain what broke down in March 1930 and which clause of the constitution replaced Reichstag votes.",
          "Check who was in power in 1930–32 so you do not mistakenly blame Hitler for those decrees.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q09",
        question: "‘The War Guilt Clause (Article 231) damaged the Weimar Republic more than the loss of land or the cuts to the German army.’ How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "There is a strong case that Article 231 caused the deepest damage. Although it cost nothing by itself, forcing Germany to accept responsibility for the war was a public humiliation that nearly all Germans resented, and it gave the Allies the moral justification to charge reparations fixed in 1921 at £6.6 billion — which later helped trigger the 1923 Ruhr crisis. However, the land losses also bit deeply: losing about 13% of European territory, all overseas colonies, Alsace-Lorraine and the Polish Corridor (cutting off East Prussia) stirred lasting nationalist fury. Likewise, cutting the army to 100,000 men with no tanks, air force or submarines and demilitarising the Rhineland humiliated a proud military nation and left Germany unable to stop the 1923 Ruhr occupation. Because Weimar's democratic politicians signed this Diktat, anger at all four LAMB terms fell onto them. Overall I mostly agree: land and military losses hurt pride and security, but Article 231 tied together both moral humiliation and the financial burden of reparations, giving extremists like Hitler their most powerful grievance.",
        markScheme: [
          {
            point: "Argues for Article 231: deep moral humiliation and justification for reparations (£6.6 billion / 132 billion gold marks)",
            keywords: ["humiliat", "reparations", "£6.6", "132 billion", "justification", "basis", "blame"],
          },
          {
            point: "Argues for territorial losses with precise examples (13%, Polish Corridor / East Prussia, Alsace-Lorraine, colonies)",
            keywords: ["13%", "polish corridor", "east prussia", "alsace", "colonies", "saar"],
          },
          {
            point: "Argues for military cuts with precise examples (100,000 men, no tanks/air force/submarines, Rhineland demilitarised)",
            keywords: ["100,000", "tanks", "air force", "submarines", "rhineland", "demilitarised", "defenceless"],
          },
          {
            point: "Links anger at the Diktat to political damage against Weimar politicians and extremist propaganda",
            keywords: ["diktat", "november criminals", "signed", "extremists", "hitler", "grievance"],
          },
          {
            point: "Reaches a clear, reasoned judgement weighing Article 231 against land and army terms",
            keywords: ["overall", "agree", "disagree", "most powerful", "however", "because"],
          },
        ],
        commonError: "Listing the LAMB terms from memory without weighing which term actually damaged the Weimar Republic most and giving a clear judgement.",
        difficulty: "challenge",
        guideRef: "treaty-of-versailles",
        hints: [
          "Remember why Article 231 mattered financially as well as emotionally.",
          "Include exact facts for land losses AND army limits so you weigh all three elements fairly.",
          "Link every term back to how it damaged support for the Weimar Republic, then end with a clear judgement.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "weimar-germany-p3-q10",
        question: "‘The economic and diplomatic recovery of 1924–29 only hid Weimar's deeper problems rather than solving them.’ How far do you agree? Explain both sides and reach a judgement. (6 marks)",
        marks: 6,
        modelAnswer:
          "On one hand, the recovery under Gustav Stresemann achieved genuine successes. At home, the Rentenmark ended hyperinflation in late 1923, the Dawes Plan of 1924 brought an 800-million-mark loan and further US investment to build roads, housing and factories, and the Young Plan of 1929 lowered reparations with 59 years to pay. Abroad, French troops left the Ruhr by 1925, the Locarno Treaties (1925) improved relations over western borders, and Germany joined the League of Nations Council as a great power in 1926; meanwhile extremists faded, with the Nazis winning just 12 seats (2.6%) in 1928. On the other hand, serious economic weaknesses stayed unsolved underneath: prosperity rested on short-term American loans — ‘dancing on a volcano’ — farmers struggled with falling food prices, unemployment was still about 1.4 million in 1928, and the middle classes never recovered the savings lost in 1923. Deep political and cultural cracks remained too: the anti-democratic war hero Hindenburg became President in 1925, nationalists furiously attacked the Young Plan, conservatives despised Berlin's modern cabarets and Bauhaus culture as ‘un-German’, and proportional representation plus Article 48 stayed unchanged. When the Wall Street Crash struck in October 1929 and US loans were recalled, unemployment rocketed to about 6 million, proving how thin the recovery was. Overall I strongly agree: the gains of 1924–29 were real in the short term, but because they depended on borrowed money and left political hostility untouched, they masked rather than cured Weimar's underlying fragility.",
        markScheme: [
          {
            point: "Real economic achievements: Rentenmark (1923), Dawes Plan (1924) loans/growth, Young Plan (1929)",
            keywords: ["rentenmark", "dawes", "800 million", "young plan", "factories", "housing"],
          },
          {
            point: "Real diplomatic and political achievements: Ruhr exit, Locarno (1925), League of Nations (1926), Nazis down to 12 seats (2.6%) in 1928",
            keywords: ["locarno", "league", "1925", "1926", "12 seats", "2.6%", "1928"],
          },
          {
            point: "Hidden economic flaws: short-term US loans (‘dancing on a volcano’), struggling farmers, ~1.4 million unemployed, middle-class 1923 savings gone",
            keywords: ["short-term", "volcano", "farmers", "1.4 million", "savings", "middle class"],
          },
          {
            point: "Hidden political/cultural flaws: Hindenburg elected President (1925), nationalist anger at Young Plan, conservative dislike of Berlin culture, PR/Article 48 unchanged",
            keywords: ["hindenburg", "nationalists", "un-german", "cabarets", "bauhaus", "article 48", "proportional"],
          },
          {
            point: "Uses the 1929 Wall Street Crash and rapid collapse (~6 million unemployed) as proof of fragility",
            keywords: ["wall street crash", "october 1929", "recalled", "6 million", "collapsed"],
          },
          {
            point: "Reaches a clear, supported overall judgement weighing genuine gains against unsolved weaknesses",
            keywords: ["overall", "strongly agree", "agree", "fragility", "masked", "judgement", "however"],
          },
        ],
        commonError: "Describing only Stresemann's achievements OR only the problems without weighing economic, diplomatic and political evidence together into a final judgement.",
        difficulty: "challenge",
        guideRef: "golden-twenties",
        hints: [
          "Sort your evidence into two clear sides: genuine economic/diplomatic progress versus hidden economic and political flaws.",
          "Include political and cultural warning signs from 1925–29 (such as Hindenburg's election and conservative reactions to Berlin culture), not just American loans.",
          "Use what happened straight after October 1929 to test how solid the recovery really was.",
          "Finish with a clear judgement that explains WHY you agree or disagree.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
  {
    id: "weimar-germany-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "weimar-germany-p4-q01",
        question: "Describe two powers held by the President under the Weimar Constitution of 1919. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, under Article 48 the President could rule by emergency decree without the Reichstag if public safety and order were seriously endangered. Second, the President appointed the Chancellor, commanded the armed forces and had the power to dissolve the Reichstag.",
        markScheme: [
          {
            point: "Article 48 emergency powers to rule by decree without parliament",
            keywords: ["article 48", "decree", "emergency", "without the reichstag"],
          },
          {
            point: "Appointed the Chancellor, headed the army, or could dissolve the Reichstag",
            keywords: ["appoint", "chancellor", "dissolve", "army", "armed forces"],
          },
        ],
        commonError: "Mixing up the President's powers with the Reichstag's role — the Reichstag passed ordinary laws and voted on the budget, while the President appointed the Chancellor and held Article 48.",
        difficulty: "warmup",
        guideRef: "weimar-constitution",
        hints: [
          "Picture the President's box in the Weimar Constitution diagram.",
          "Think of both his famous emergency power and his powers over the Chancellor or parliament.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q02",
        question: "Describe two examples of thriving Weimar culture in the 1920s and explain why many conservatives disliked this cultural change. (3 marks)",
        marks: 3,
        modelAnswer:
          "During 1924–29 Germany — especially Berlin — became a world centre of bold modern culture. One famous example was the Bauhaus school of architecture and design, and another was Berlin's lively cabarets alongside groundbreaking films such as Metropolis (1927). However, many traditional conservative Germans disliked these new styles, condemning modern Berlin culture as immoral and ‘un-German’, which deepened resentment towards the republic.",
        markScheme: [
          {
            point: "Names one cultural example (e.g. Bauhaus school of design)",
            keywords: ["bauhaus", "design", "architecture"],
          },
          {
            point: "Names a second cultural example (Berlin cabarets or films such as Metropolis, 1927)",
            keywords: ["cabarets", "cabaret", "metropolis", "1927", "films", "cinema"],
          },
          {
            point: "Explains conservative opposition: viewed modern Berlin culture as immoral and ‘un-German’",
            keywords: ["immoral", "un-german", "traditional", "resentment", "disliked", "hostile"],
          },
        ],
        commonError: "Describing Weimar's cultural boom as if every German celebrated it, forgetting that conservative hostility to Berlin culture fed anti-Weimar feeling.",
        difficulty: "warmup",
        guideRef: "golden-twenties",
        hints: [
          "Name two concrete cultural landmarks from the ‘Golden Twenties’ section (design, nightlife or film).",
          "What two adjectives did conservatives use to attack modern Berlin culture?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q03",
        question: "Explain why the German army's different reactions to the Spartacist Uprising (January 1919) and the Kapp Putsch (March 1920) were so dangerous for the Weimar Republic. (3 marks)",
        marks: 3,
        modelAnswer:
          "In January 1919 the army joined forces with the Freikorps to crush the left-wing communist Spartacist Uprising in Berlin, killing Rosa Luxemburg and Karl Liebknecht. Yet in March 1920, when right-wing Freikorps under Wolfgang Kapp seized Berlin and forced the government to flee, the army refused to fire on fellow ex-soldiers and the putsch was stopped only by a workers' general strike. This double standard was deeply dangerous because it proved the republic could not rely on its own armed forces to defend democracy against right-wing enemies.",
        markScheme: [
          {
            point: "Spartacist Uprising (Jan 1919): army and Freikorps crushed the left-wing communists violently (killing Luxemburg and Liebknecht)",
            keywords: ["spartacist", "communist", "left", "crushed", "luxemburg", "liebknecht", "freikorps"],
          },
          {
            point: "Kapp Putsch (Mar 1920): army refused to fight right-wing Freikorps; government fled and was saved only by a general strike",
            keywords: ["refused", "would not", "right", "fled", "general strike", "workers"],
          },
          {
            point: "Explains why this was dangerous: the republic could not trust its own army against right-wing threats and looked weak/dependent",
            keywords: ["rely", "trust", "double standard", "defend", "weak", "dependent", "enemies"],
          },
        ],
        commonError: "Describing the two uprisings separately without comparing the army's contrasting behaviour and explaining what that meant for Weimar's survival.",
        difficulty: "core",
        guideRef: "germany-after-ww1",
        hints: [
          "Compare how the army acted against the left in 1919 versus against the right in 1920.",
          "Who actually saved the government in March 1920 when the generals stood aside?",
          "Finish by explaining what this double standard revealed to right-wing opponents of democracy.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q04",
        question:
          "> “Vengeance! German nation! Today in the Hall of Mirrors the disgraceful treaty is being signed. Do not forget it!” — *Deutsche Zeitung*, a nationalist newspaper, 28 June 1919\n\nExplain what a historian can learn from this source about reactions to the Treaty of Versailles, and identify two limitations of using it on its own. (4 marks)",
        marks: 4,
        modelAnswer:
          "The source reveals fierce anger, national humiliation and a desire for revenge, shown by emotive words such as ‘Vengeance!’, ‘disgraceful’ and ‘Do not forget it!’. Its provenance makes it valuable because it was published in Germany on the exact day the treaty was signed (28 June 1919), capturing immediate outrage. However, it has two clear limitations if used alone. First, it comes from a nationalist newspaper, so it reflects one loud political viewpoint rather than proving how moderate or left-wing Germans reacted. Second, as a newspaper headline trying to stir public fury, it uses exaggerated, persuasive language, so a historian must cross-reference it with other evidence such as private family letters from summer 1919.",
        markScheme: [
          {
            point: "Uses content to infer anger, humiliation and desire for revenge (‘Vengeance!’, ‘disgraceful’, ‘Do not forget it!’)",
            keywords: ["vengeance", "disgraceful", "revenge", "humiliat", "anger", "outrage"],
          },
          {
            point: "Uses provenance to explain value (published in Germany on the day of signing, 28 June 1919 — immediate contemporary reaction)",
            keywords: ["exact day", "28 june 1919", "contemporary", "immediate", "at the time", "signed"],
          },
          {
            point: "Limitation 1: nationalist newspaper reflects one political group's view, not all Germans",
            keywords: ["nationalist", "one viewpoint", "not all", "moderate", "ordinary"],
          },
          {
            point: "Limitation 2: designed to stir emotion/persuade readers, so needs cross-referencing (e.g. with private letters)",
            keywords: ["stir", "persuade", "exaggerat", "cross-reference", "letters", "other sources"],
          },
        ],
        commonError: "Calling the newspaper ‘fake’ or ‘unreliable’ without recognising its value as genuine contemporary evidence of nationalist outrage on 28 June 1919.",
        difficulty: "core",
        guideRef: "treaty-of-versailles",
        hints: [
          "Quote two strong words from the extract to support your inference.",
          "Look at the date and author: what makes it useful AND what limits it?",
          "Suggest what kind of other source you would compare it against.",
        ],
        strategy: "Ask “useful for what?”",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q05",
        question: "Explain how Article 48 was intended to work in 1919, and explain how its use changed after March 1930. (4 marks)",
        marks: 4,
        modelAnswer:
          "In 1919 Article 48 was written as an emergency safety valve so that if public safety and order were seriously disturbed, the President could take swift measures and pass decrees without waiting for the Reichstag. It was meant for brief crises, not everyday government. After March 1930, however, the coalition collapsed over unemployment benefit and proportional representation prevented a new majority, so President Hindenburg appointed Heinrich Brüning and used Article 48 routinely to force through unpopular tax rises and spending cuts. By 1932, 66 emergency decrees were issued while the Reichstag passed only 5 laws and met for 13 days — turning an emergency clause into normal government that bypassed parliament.",
        markScheme: [
          {
            point: "Intended purpose in 1919: emergency safety valve to restore public safety and order quickly in a crisis",
            keywords: ["public safety", "order", "safety valve", "crisis", "emergency", "intended"],
          },
          {
            point: "Constitutional mechanism: allowed the President to issue decrees without Reichstag approval",
            keywords: ["decree", "president", "without", "reichstag"],
          },
          {
            point: "Change after March 1930: coalition broke up and Hindenburg backed Chancellor Brüning's unpopular cuts routinely by decree",
            keywords: ["coalition", "hindenburg", "brüning", "bruning", "routinely", "cuts", "normal"],
          },
          {
            point: "Evidence of scale and impact: 66 decrees vs 5 Reichstag laws (13 sitting days) in 1932 bypassed parliamentary democracy",
            keywords: ["66", "5 laws", "13 days", "bypassed", "1932"],
          },
        ],
        commonError: "Writing that Article 48 was created in 1930 or that Hitler invented it — it was part of the 1919 constitution and was used heavily by Hindenburg and Brüning from 1930.",
        difficulty: "core",
        guideRef: "weimar-constitution",
        hints: [
          "Recall the exact wording of Article 48: what did it aim to protect in 1919?",
          "Explain what changed in March 1930 and name the President and Chancellor involved.",
          "Use the 1932 numbers (decrees versus laws) to show how completely its role had shifted.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q06",
        question: "Compare the impact of the 1923 hyperinflation on a middle-class saver (such as a retired teacher) and a borrower (such as a factory owner with a large bank loan), and explain the political consequence for the Weimar Republic. (4 marks)",
        marks: 4,
        modelAnswer:
          "For a middle-class saver or pensioner, hyperinflation was devastating: money saved in a bank account or paid as a fixed pension became completely worthless as a loaf of bread surged from 250 marks in January 1923 to about 200 billion marks in November. By contrast, a factory owner with a large bank loan gained enormously, because he could pay off his entire debt with almost worthless paper marks, and some businessmen even bought up struggling rivals cheaply. Thus hyperinflation transferred wealth sharply from thrifty savers to borrowers. Politically, this left a lasting scar: millions of ruined middle-class Germans never got their savings back, blamed the Weimar Republic for their loss, and became far more willing to listen to extremists like Hitler when the Depression hit in 1929.",
        markScheme: [
          {
            point: "Impact on saver/pensioner: bank savings and fixed pensions became worthless (supported by 1923 price scale)",
            keywords: ["worthless", "savings", "pension", "200 billion", "ruined", "devastating"],
          },
          {
            point: "Impact on borrower/businessman: repaid debts/mortgages cheaply with worthless marks (or bought rivals cheaply)",
            keywords: ["debt", "repay", "pay off", "cheaply", "rivals", "gained"],
          },
          {
            point: "Explicit comparison showing the opposite effects (wealth transferred from savers to borrowers)",
            keywords: ["whereas", "contrast", "transferred", "opposite", "better off", "while"],
          },
          {
            point: "Long-term political consequence: middle classes never recovered savings, blamed Weimar, and later turned towards extremists",
            keywords: ["never got", "blamed", "extremists", "hitler", "1929", "trust", "scar"],
          },
        ],
        commonError: "Claiming that everyone in Germany suffered equally from hyperinflation, or stopping at 1923 without explaining the long-term political damage to Weimar.",
        difficulty: "core",
        guideRef: "crises-of-1923",
        hints: [
          "Think of Frau Weber (retired teacher with savings) and Herr Fischer (factory owner with a bank loan).",
          "Use comparison words like ‘by contrast’ or ‘whereas’ to show who lost and who gained.",
          "Finish by explaining how this loss shaped middle-class attitudes towards democracy in 1929–32.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q07",
        question: "Explain why Gustav Stresemann's foreign policy (1924–29) won praise abroad yet still drew fierce anger from German nationalists at home. (4 marks)",
        marks: 4,
        modelAnswer:
          "Abroad, Stresemann restored trust by choosing peaceful diplomacy instead of defiance. Through the Dawes Plan (1924) he resumed affordable reparations and secured the withdrawal of French troops from the Ruhr by 1925; in the Locarno Treaties (1925) Germany voluntarily accepted its western borders with France and Belgium; in 1926 Germany joined the League of Nations as a permanent Council member; and in 1929 the Young Plan lowered reparations with 59 years to pay. However, these very steps infuriated German nationalists because Stresemann worked within the Treaty of Versailles instead of tearing it up — accepting the loss of Alsace-Lorraine at Locarno and agreeing to keep paying reparations for nearly six more decades. As a result, anti-Versailles anger remained alive for right-wing extremists to exploit once prosperity collapsed.",
        markScheme: [
          {
            point: "Foreign achievements building trust: Dawes Plan (1924) / Ruhr exit by 1925, Locarno (1925), League of Nations Council (1926)",
            keywords: ["dawes", "ruhr", "locarno", "league", "1925", "1926", "equal", "trust"],
          },
          {
            point: "Young Plan (1929): lowered reparations burden and gave Germany 59 years to pay",
            keywords: ["young plan", "1929", "59 years", "reduced", "lower"],
          },
          {
            point: "Reason for nationalist anger: worked within Versailles — accepted loss of western borders/Alsace-Lorraine and committed to decades more reparations",
            keywords: ["versailles", "alsace", "western borders", "within", "tear", "accepted", "paying"],
          },
          {
            point: "Political consequence: kept nationalist grievances alive for extremists like the Nazis to exploit later",
            keywords: ["grievance", "extremists", "nazis", "exploit", "resentment", "hatred"],
          },
        ],
        commonError: "Thinking that Locarno gave Alsace-Lorraine back to Germany — Locarno did the opposite, voluntarily accepting the western border drawn at Versailles.",
        difficulty: "core",
        guideRef: "golden-twenties",
        hints: [
          "List Stresemann's key agreements (1924, 1925, 1926, 1929) and explain why Britain and France liked them.",
          "Now look at Locarno and the Young Plan through the eyes of a German nationalist who hated Versailles.",
          "Finish by noting why that anger mattered once the Great Depression arrived.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q08",
        question:
          "Study the figures for registered unemployment and Nazi Reichstag seats.\n\n| Year | Unemployed (yearly average) | Nazi seats |\n|---|---|---|\n| 1928 | about 1.4 million | 12 |\n| 1930 | about 3.1 million | 107 |\n| 1932 | about 5.6 million (peak ~6 million) | 230 (July) |\n\nExplain why these figures suggest a link between unemployment and Nazi growth, yet also why historians warn that unemployment alone does not explain who voted Nazi. (4 marks)",
        marks: 4,
        modelAnswer:
          "The figures strongly suggest a link because both rose sharply together: as yearly average unemployment quadrupled from about 1.4 million in 1928 to 5.6 million in 1932 (peaking at about 6 million in early 1932), Nazi seats jumped from 12 to 107 in 1930 and 230 in July 1932. Mass bankruptcies, hunger and collapsing coalitions made desperate voters look for radical answers. However, historians warn that a shared pattern is not proof of who cast each vote: many unemployed industrial workers actually voted Communist, lifting Communist seats from 54 in 1928 to 100 in November 1932. Meanwhile, many Nazi voters were farmers, shopkeepers and middle-class Germans terrified of losing what they still owned and frightened by the threat of a Communist revolution.",
        markScheme: [
          {
            point: "Uses the table to show parallel rise (unemployment 1.4m to 5.6m/6m peak as Nazi seats jumped 12 to 107 to 230)",
            keywords: ["1.4", "3.1", "5.6", "6 million", "107", "230", "quadrupled", "together"],
          },
          {
            point: "Explains why the Depression created desperation and demand for radical alternatives",
            keywords: ["desperate", "bankrupt", "hungry", "radical", "extremist", "depression"],
          },
          {
            point: "Warns correlation is not proof: many unemployed workers actually voted Communist (reaching 100 seats by November 1932)",
            keywords: ["communist", "100", "pattern", "not proof", "correlation", "workers"],
          },
          {
            point: "Identifies key Nazi voters: farmers, shopkeepers and middle-class Germans fearing ruin and a Communist revolution",
            keywords: ["farmers", "shopkeepers", "middle-class", "middle class", "revolution", "fear", "frightened"],
          },
        ],
        commonError: "Assuming that because unemployment and Nazi seats rose at the same time, almost every unemployed worker must have voted Nazi.",
        difficulty: "challenge",
        guideRef: "great-depression",
        hints: [
          "Start by quoting numbers from both columns to show why the link looks clear.",
          "Remember the key historian's caution: a pattern on a chart is not proof by itself.",
          "Which other extremist party attracted many unemployed workers, and how did fear of that party boost Hitler?",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q09",
        question: "Compare the economic crisis of 1923 with the Great Depression of 1929–32. Why did the Weimar Republic survive the first crisis but break down during the second? (5 marks)",
        marks: 5,
        modelAnswer:
          "Both crises caused severe hardship, but they worked very differently. In 1923 the Ruhr occupation, passive resistance and printing money triggered hyperinflation — pushing bread to about 200 billion marks and destroying middle-class savings — alongside Hitler's Munich Putsch. Yet Weimar survived 1923 because decisive leadership and outside help ended it within months: Stresemann stopped the strike, introduced the Rentenmark in November 1923, and secured American loans through the 1924 Dawes Plan, while the Putsch collapsed in a day. By contrast, after the Wall Street Crash of October 1929, US banks recalled their loans, a 1931 banking crisis hit Germany, and unemployment climbed to about 6 million with no foreign rescue possible because the USA itself was in depression. Politically, the second crisis dragged on for years under a hostile President Hindenburg: coalitions collapsed in 1930, Brüning governed by Article 48 decrees, and extremists soared (Nazis to 230 seats, Communists to 100). Overall, Weimar survived 1923 because recovery came quickly with American help, whereas after 1929 a prolonged worldwide slump exposed every political weakness at once.",
        markScheme: [
          {
            point: "Describes the 1923 crisis with evidence (Ruhr occupation, printing money, hyperinflation — bread ~200 billion marks, Munich Putsch)",
            keywords: ["ruhr", "hyperinflation", "200 billion", "munich", "putsch", "passive resistance"],
          },
          {
            point: "Explains why Weimar survived 1923 (ended quickly via Stresemann, Rentenmark and 1924 Dawes Plan US loans)",
            keywords: ["stresemann", "rentenmark", "dawes", "months", "quickly", "american loans"],
          },
          {
            point: "Describes the 1929–32 crisis with evidence (Wall Street Crash, US loans recalled, 1931 banking crisis, ~6 million unemployed, lasted years with no outside rescue)",
            keywords: ["wall street crash", "recalled", "banking crisis", "1931", "6 million", "no foreign", "years"],
          },
          {
            point: "Contrasts the political breakdown in 1930–32 (Hindenburg, Brüning, Article 48 decrees, Nazis 230 seats / Communists 100)",
            keywords: ["hindenburg", "brüning", "bruning", "article 48", "230", "100", "coalition"],
          },
          {
            point: "Reaches an explicit comparative judgement contrasting speed/outside help in 1923 with prolonged global crisis in 1929–32",
            keywords: ["whereas", "contrast", "overall", "prolonged", "worldwide", "survived"],
          },
        ],
        commonError: "Describing 1923 and 1929–32 as two separate stories without directly comparing their length, availability of American help and political leadership.",
        difficulty: "challenge",
        guideRef: "crises-of-1923",
        hints: [
          "Compare three things across 1923 and 1929–32: how long each lasted, whether America could help, and how German leaders reacted.",
          "Include precise evidence for both crises (bread 200 billion marks, Dawes Plan, 1931 banking crisis, 6 million unemployed, Article 48).",
          "Use comparison words like ‘whereas’ and ‘by contrast’ throughout.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "weimar-germany-p4-q10",
        question:
          "‘By the end of 1932, Weimar democracy had already been destroyed from above by Germany's elites rather than from below by extremist voters.’ How far do you agree? Link your answer to the enquiry question: *Under what circumstances did dictatorships come to power?* (6 marks)",
        marks: 6,
        modelAnswer:
          "There is strong evidence that democracy was hollowed out from above by conservative elites. From March 1930 President Hindenburg kept Chancellor Brüning in office without a Reichstag majority using Article 48 decrees: between 1930 and 1932 emergency decrees jumped from 5 to 66 while Reichstag laws fell from 98 to 5 and parliament sat for just 13 days, shifting real power to the President and his small circle. Earlier too, elites from the Kaiser's era had undermined democracy — the army refused to stop the 1920 Kapp Putsch, and judges treated right-wing violence leniently, leaving most of Emil Gumbel's 354 right-wing murders unpunished and giving Hitler only a five-year sentence, of which he served about nine months. Yet democracy was also rejected from below during the Great Depression: with unemployment peaking at about 6 million, desperate voters abandoned moderate parties, pushing the Nazis from 12 seats in 1928 to 230 in July 1932 (196 in November) and the Communists from 54 to 100, while young men filled rival street armies. Crucially, the two forces fed each other: proportional representation let anti-democratic voters block any stable coalition, which gave Hindenburg and his circle both the excuse and the need to rule by decree. Overall I partly agree: elites destroyed parliamentary rule from above before Hitler took office, but mass extremist voting from below created the deadlock that made their takeover possible. This directly answers our enquiry — dictatorships come to power when a severe crisis meets a weak, bypassed government and mass desperation opens the door for an extremist like Hitler in January 1933.",
        markScheme: [
          {
            point: "Argues ‘from above’ using 1930–32 decree rule (Hindenburg, Brüning, Article 48: 5→66 decrees, 98→5 laws, 13 days sat)",
            keywords: ["hindenburg", "brüning", "bruning", "article 48", "66", "13 days", "circle"],
          },
          {
            point: "Supports ‘from above’ with earlier elite hostility (army in Kapp Putsch; lenient judges — Gumbel's 354 murders or Hitler's light five-year sentence / nine months served)",
            keywords: ["kapp", "judges", "354", "gumbel", "nine months", "army refused", "kaiser"],
          },
          {
            point: "Argues ‘from below’ using Depression voter shift and street armies (6 million unemployed; Nazis 12→230/196; Communists 54→100)",
            keywords: ["6 million", "230", "196", "100", "communists", "street armies", "desperate"],
          },
          {
            point: "Explains how above and below interacted (PR + extremist seats made coalitions impossible, fuelling Article 48 rule)",
            keywords: ["proportional", "coalition", "deadlock", "fed each other", "interacted", "impossible"],
          },
          {
            point: "Reaches a balanced, supported judgement weighing elite action from above against voter rejection from below",
            keywords: ["overall", "partly agree", "agree", "disagree", "both", "however"],
          },
          {
            point: "Links explicitly to the enquiry question (crisis + weak/bypassed government + extremist leader opening the door in January 1933)",
            keywords: ["enquiry", "dictatorship", "circumstances", "january 1933", "crisis", "door"],
          },
        ],
        commonError: "Arguing only one side (either blaming Hindenburg alone or blaming voters alone) and forgetting to connect the final judgement back to the Term 2 enquiry question.",
        difficulty: "challenge",
        guideRef: "great-depression",
        hints: [
          "Gather evidence for ‘from above’ (Article 48 figures, Hindenburg, army, judges) and ‘from below’ (election figures, unemployment, street armies).",
          "Show how the two sides reinforced each other rather than keeping them in separate boxes.",
          "End with a balanced judgement AND tie it explicitly to ‘Under what circumstances did dictatorships come to power?’",
        ],
        strategy: "Zoom out to the big picture",
      },
    ],
  },
];
