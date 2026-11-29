import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================== WRITTEN PAPER 3
  {
    id: "womens-suffrage-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "womens-suffrage-p3-q01",
        question: "Describe two ways in which Victorian laws on marriage and property changed between 1870 and 1882. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, the Married Women's Property Act of 1870 allowed wives to keep their own earnings instead of seeing their wages automatically belong to their husbands. Second, the Married Women's Property Act of 1882 went further by allowing married women to own and control property in their own right.",
        markScheme: [
          {
            point: "Married Women's Property Act of 1870 allowed wives to keep their own earnings / wages",
            keywords: ["earnings", "wages", "keep", "1870"],
          },
          {
            point: "Married Women's Property Act of 1882 allowed wives to own property in their own right",
            keywords: ["own right", "own property", "control property", "1882"],
          },
        ],
        commonError: "Mixing up the two Acts or claiming they gave married women equal divorce grounds (which came in 1923) or the parliamentary vote (1918).",
        difficulty: "warmup",
        guideRef: "women-in-victorian-britain",
        hints: [
          "Recall the two Married Women's Property Acts: one in 1870 and one in 1882.",
          "Think about the difference between keeping wages you earn and owning property in your own right.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q02",
        question: "Describe three peaceful methods used by the NUWSS to campaign for votes for women between 1897 and 1914. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, the NUWSS used petitions, public meetings, pamphlets and its own newspaper, The Common Cause (from 1909), alongside lobbying MPs of every party. Second, it organised peaceful mass marches such as the February 1907 Mud March of more than 3,000 women in London and the 1913 Great Pilgrimage to Hyde Park. Third, from 1912 it ran the Election Fighting Fund to support Labour election candidates because Labour backed votes for women.",
        markScheme: [
          {
            point: "Petitions, public meetings, pamphlets, lobbying MPs, or publishing The Common Cause (1909)",
            keywords: ["petitions", "lobbying", "common cause", "pamphlets", "public meetings"],
          },
          {
            point: "Peaceful mass marches, e.g. the 1907 Mud March or the 1913 Great Pilgrimage to Hyde Park",
            keywords: ["mud march", "pilgrimage", "marches", "hyde park", "3,000"],
          },
          {
            point: "Supporting Labour candidates through the Election Fighting Fund from 1912",
            keywords: ["election fighting fund", "labour", "1912", "candidates"],
          },
        ],
        commonError: "Including suffragette (WSPU) tactics such as heckling, window smashing or hunger strikes — the NUWSS stayed strictly legal and peaceful.",
        difficulty: "warmup",
        guideRef: "suffragists",
        hints: [
          "Stick strictly to the peaceful, constitutional suffragists led by Millicent Fawcett.",
          "Name specific examples such as a march, a newspaper or the 1912 election fund.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q03",
        question: "Describe how WSPU militancy escalated across its three phases between 1905 and 1914. (3 marks)",
        marks: 3,
        modelAnswer:
          "In the first phase (1905–08), suffragettes heckled politicians at meetings, held marches and organised huge rallies such as Women's Sunday in Hyde Park in 1908. In the second phase (1908–12), they moved to chaining themselves to railings and smashing windows, including a mass window-smashing campaign in London in March 1912. In the final phase (1912–14), militancy reached its peak with arson attacks on empty buildings, bombs, attacks on post boxes, and damage to golf courses and paintings.",
        markScheme: [
          {
            point: "Phase 1 (1905–08): heckling politicians, marches and large rallies (e.g. Women's Sunday 1908)",
            keywords: ["heckled", "heckling", "women's sunday", "rallies", "1908"],
          },
          {
            point: "Phase 2 (1908–12): chaining to railings and smashing windows (e.g. March 1912 London campaign)",
            keywords: ["railings", "window", "smashing", "march 1912"],
          },
          {
            point: "Phase 3 (1912–14): arson on empty buildings, bombs, attacking post boxes, golf courses or paintings",
            keywords: ["arson", "empty buildings", "bombs", "post boxes", "golf", "paintings"],
          },
        ],
        commonError: "Mixing up the chronology by claiming the WSPU used arson and bombs from 1903 or 1905 — property destruction grew step by step.",
        difficulty: "core",
        guideRef: "suffragettes",
        hints: [
          "Split the timeline into three clear stages: 1905–08, 1908–12 and 1912–14.",
          "Show how tactics grew from verbal disruption to broken glass to serious property attacks.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q04",
        question: "Explain why many Victorian women's rights campaigners concluded that winning the parliamentary vote was essential to improving women's lives in other areas. (4 marks)",
        marks: 4,
        modelAnswer:
          "Victorian women faced major legal inequalities: before 1870 and 1882 a married woman's wages and property belonged to her husband, under the 1857 divorce law wives had to prove adultery plus cruelty or desertion while husbands needed only adultery, and universities like Cambridge would not award women full degrees. Because only Parliament could change these laws — and only men could elect MPs — women had to rely on male politicians to act for them. Furthermore, the Reform Acts of 1832, 1867 and 1884 proved Parliament could widen the vote, making women's exclusion look like a deliberate political choice rather than nature. Campaigners therefore saw the vote as the key that could unlock every other right.",
        markScheme: [
          {
            point: "Identifies specific Victorian legal inequalities (property before 1870/1882, 1857 divorce law, education or lower pay)",
            keywords: ["property", "1870", "1882", "divorce", "1857", "adultery", "degrees", "lower pay"],
          },
          {
            point: "Explains that only an all-male Parliament could pass or change these laws",
            keywords: ["only parliament", "male", "mps", "rely on", "change these laws", "elected"],
          },
          {
            point: "Explains how the 1832, 1867 and 1884 Reform Acts showed voting rules could change (choice, not nature)",
            keywords: ["reform acts", "1832", "1867", "1884", "choice", "widen"],
          },
          {
            point: "Links back to the conclusion that the vote was the key to winning all other rights",
            keywords: ["key", "unlock", "every other right", "therefore", "other rights"],
          },
        ],
        commonError: "Simply listing Victorian disadvantages without explaining the political connection — that only Parliament could change those laws.",
        difficulty: "core",
        guideRef: "women-in-victorian-britain",
        hints: [
          "Start by naming specific legal limits women faced in property, divorce or education.",
          "Ask: who had the power to change those laws, and who elected them?",
          "Mention what the Reform Acts of 1832, 1867 and 1884 showed about widening the vote.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q05",
        question:
          "Read the source.\n\n> “The Queen is most anxious to enlist every one who can speak or write to join in checking this mad, wicked folly of ‘Woman's Rights’…” — Queen Victoria, private letter, 1870\n\nHow useful is this source to a historian studying Victorian opposition to women's rights? (4 marks)",
        marks: 4,
        modelAnswer:
          "The source is very useful for showing the strength of anti-suffrage feeling at the top of Victorian society. Victoria calls ‘Woman's Rights’ a ‘mad, wicked folly’ and wants speakers and writers to campaign against it, reflecting the widespread belief in ‘separate spheres’. Its provenance adds value: because it is a private letter written in 1870 — the same period as the 1866 petition and 1870 Married Women's Property Act — it gives Victoria's honest personal view and proves that even Britain's most powerful woman opposed women's rights. However, it is limited because it gives only one monarch's private opinion, so it cannot tell us how ordinary Victorian men and women felt or how organised public opposition worked. Overall, it is highly useful for elite female opposition in 1870, though historians must cross-reference it with other sources.",
        markScheme: [
          {
            point: "Uses source content (strong condemnation, wanting speakers/writers to stop ‘Woman's Rights’, reflecting separate spheres)",
            keywords: ["separate spheres", "speakers", "writers", "strength", "top of", "campaign against"],
          },
          {
            point: "Uses provenance (private letter = honest personal view; 1870 context; Britain's most powerful woman opposing women's rights)",
            keywords: ["honest", "personal", "most powerful", "top of victorian", "petition", "property act"],
          },
          {
            point: "Identifies a clear limitation (only one monarch's private opinion; cannot show wider or ordinary attitudes)",
            keywords: ["limited", "one monarch", "ordinary", "cannot tell", "only one", "cross-reference"],
          },
          {
            point: "Reaches a clear judgement on what the source is useful FOR",
            keywords: ["overall", "useful for", "elite", "female opposition", "highly useful"],
          },
        ],
        commonError: "Calling the letter ‘useless because it is biased’ — or claiming Queen Victoria publicly led the 1908 Anti-Suffrage League (she died in 1901).",
        difficulty: "core",
        guideRef: "the-opposition",
        hints: [
          "Apply NOP: Nature (private letter), Origin (Queen Victoria, 1870), Purpose (urging resistance to women's rights).",
          "Why is the fact that a female monarch wrote this in private especially revealing?",
          "State one thing this letter CANNOT prove on its own, then give a clear judgement on what it IS useful for.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q06",
        question: "Explain why historians still debate Emily Wilding Davison's intentions at the Epsom Derby on 4 June 1913. (4 marks)",
        marks: 4,
        modelAnswer:
          "On 4 June 1913, the WSPU militant Emily Wilding Davison stepped onto the Epsom Derby course, was struck by the King's horse and died four days later. Some historians doubt she planned to die because evidence — including a return train ticket and close studies of the newsreel film — suggests she was reaching for the horse to attach suffragette colours rather than intending suicide. On the other hand, stepping onto a live racecourse in front of galloping horses was hugely dangerous, she was a committed militant who had been imprisoned and force-fed many times, and she left no clear note proving her exact plan. Because the surviving sources record what she did but cannot prove what was in her mind, historians continue to debate her intentions even though they agree her death and huge funeral drew massive attention to the cause.",
        markScheme: [
          {
            point: "States accurately what happened (hit by King's horse, died four days later)",
            keywords: ["king's horse", "four days", "struck", "died", "wspu"],
          },
          {
            point: "Gives evidence against planned suicide (return train ticket and/or newsreel film suggesting attaching suffragette colours)",
            keywords: ["return", "ticket", "newsreel", "film", "colours", "attach"],
          },
          {
            point: "Explains the alternative view / reason for uncertainty (extreme danger, committed militant, no farewell note proving her thoughts)",
            keywords: ["dangerous", "note", "cannot prove", "mind", "militant", "martyr", "suicide"],
          },
          {
            point: "Links to the wider impact or historical conclusion (intentions uncertain, yet funeral/death drew massive attention)",
            keywords: ["funeral", "attention", "debate", "surviving sources", "agree"],
          },
        ],
        commonError: "Stating as a fact that Davison definitely meant to kill herself — or claiming she left a suicide letter explaining her plan.",
        difficulty: "core",
        guideRef: "suffragettes",
        hints: [
          "Mention two concrete pieces of evidence that suggest she expected to go home that day.",
          "Explain why silent newsreel film cannot completely settle the question of her motive.",
          "Separate what historians disagree about (her intentions) from what they agree about (the impact of her death).",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q07",
        question: "Explain why the Representation of the People Act of 1918 set stricter voting rules for women than for men. (4 marks)",
        marks: 4,
        modelAnswer:
          "The February 1918 Act gave the vote to all men over 21 (and soldiers aged 19 or 20 who had served) with no property test, whereas women had to be over 30 and meet a property qualification (or be married to a man who did). MPs imposed these stricter limits mainly because they feared women would become a majority of voters if enfranchised at 21, especially after hundreds of thousands of British men had been killed in the First World War. The compromise gave the vote to about 8.4 million women — roughly 40% of the 21 million electorate — keeping women a minority and reassuring nervous MPs that older, property-linked female voters would be cautious. Equal voting at 21 came only ten years later in the 1928 Equal Franchise Act.",
        markScheme: [
          {
            point: "States the contrasting rules accurately (men 21+/19 if served without property test vs women 30+ with property qualification)",
            keywords: ["21", "30", "property", "19", "served", "married"],
          },
          {
            point: "Explains MPs' fear of women outnumbering men / becoming a majority after wartime male deaths",
            keywords: ["majority", "outnumber", "killed", "deaths", "feared", "nervous"],
          },
          {
            point: "Supports with precise statistics (~8.4 million women, ~40% of voters, keeping women a minority)",
            keywords: ["8.4", "40%", "minority", "21 million", "compromise"],
          },
          {
            point: "Links to political reassurance or the later 1928 Equal Franchise Act",
            keywords: ["reassur", "cautious", "1928", "equal franchise", "ten years"],
          },
        ],
        commonError: "Claiming women under 30 were left out because they had not done any war work — in fact most young munitions workers were under 30.",
        difficulty: "core",
        guideRef: "the-vote-is-won",
        hints: [
          "Compare the exact 1918 rules for men and for women first.",
          "Think about the population balance in Britain after four years of heavy wartime casualties.",
          "Include the share of voters women made up in 1918 (about 40%) and note when the gap finally closed.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q08",
        question:
          "Explain how suffrage campaigners answered the main arguments used by opponents of votes for women before 1914. Give at least two anti-suffrage arguments and the campaigners' replies, then judge which side had the stronger case. (5 marks)",
        marks: 5,
        modelAnswer:
          "Opponents — including the Women's National Anti-Suffrage League (1908) — first argued from ‘separate spheres’ that women belonged in the home, not politics. Campaigners replied that Parliament's laws directly affected homes, schools and wages, so women needed a voice in shaping them. Second, opponents claimed women were too emotional for politics and did not fight in wars, so should not vote on war and Empire. Campaigners answered that women already ran homes, schools, charities and local councils responsibly, and pointed out that many male voters had never fought as soldiers either. Third, when opponents claimed most women did not want the vote or that militancy proved women unfit, campaigners cited the NUWSS's 50,000 members and noted that men had used violence in earlier reform campaigns. Overall, suffrage campaigners had the stronger case because their replies exposed clear double standards and used practical evidence of women's abilities rather than stereotypes.",
        markScheme: [
          {
            point: "Accurately states a first anti-suffrage argument (e.g. separate spheres, too emotional, don't fight, don't want vote, violence)",
            keywords: ["separate spheres", "emotional", "soldiers", "fight", "don't want", "anti-suffrage"],
          },
          {
            point: "Accurately explains the suffrage campaigners' reply to the first argument",
            keywords: ["laws", "schools", "wages", "charities", "local councils", "never fought"],
          },
          {
            point: "Accurately states a second, different anti-suffrage argument",
            keywords: ["empire", "war", "50,000", "unfit", "militancy", "emotional"],
          },
          {
            point: "Accurately explains the suffrage campaigners' reply to the second argument",
            keywords: ["50,000", "earlier reform", "responsibly", "never fought", "double standard"],
          },
          {
            point: "Reaches a clear, supported judgement on which side had the stronger case",
            keywords: ["overall", "stronger case", "because", "double standard", "practical evidence", "stereotypes"],
          },
        ],
        commonError: "Describing only anti-suffrage arguments without pairing each one with the campaigners' counter-argument and reaching a final judgement.",
        difficulty: "challenge",
        guideRef: "the-opposition",
        hints: [
          "Pick at least two clearly different anti-suffrage arguments (for example, ‘separate spheres’ and ‘women do not fight in wars’).",
          "For every anti-suffrage claim you give, immediately pair it with the campaigners' direct reply.",
          "Finish with a clear judgement explaining WHY one side's reasoning stood up better to evidence.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q09",
        question: "‘The 1918 vote was simply Parliament's reward to women for their war work.’ How far do you agree with this statement? (5 marks)",
        marks: 5,
        modelAnswer:
          "There is some support for this view because women's war work clearly changed political attitudes. Nearly a million women worked in munitions factories by 1918, alongside women driving buses and trams, farming in the Women's Land Army, nursing and patrolling as police; this shattered the claim that women were too weak for public life and even persuaded long-time opponent Asquith to change his mind in 1917. However, the reward explanation breaks down when we look at who actually got the vote: most munitions workers were young working-class women under 30, and they were excluded by the 1918 Act's age-30 and property rules. Instead, the war acted more as a political opportunity than a reward: millions of soldiers had lost the vote under the one-year residence rule, forcing Lloyd George's government and the 1917 Speaker's Conference to rewrite the voting system anyway, at a moment when fifty years of NUWSS lobbying and WSPU publicity had made leaving women out indefensible. Overall, I largely disagree: war work helped silence old prejudices, but the 1918 Act was a pragmatic wartime compromise built on decades of campaigning rather than a simple reward.",
        markScheme: [
          {
            point: "Explains the case FOR war work changing attitudes, with concrete examples (munitions, Land Army, buses, Asquith 1917)",
            keywords: ["munitions", "land army", "buses", "asquith", "1917", "attitudes"],
          },
          {
            point: "Gives the key counter-evidence against ‘reward’: most young munitions workers were under 30 and excluded in 1918",
            keywords: ["under 30", "young", "excluded", "property", "breaks down", "could not vote"],
          },
          {
            point: "Explains the war as a political opportunity/trigger (soldiers' residence rule, Lloyd George, 1917 Speaker's Conference)",
            keywords: ["soldiers", "residence", "opportunity", "lloyd george", "speaker's conference", "rewrite"],
          },
          {
            point: "Links in the essential role of pre-war campaigning (NUWSS/WSPU making votes for women unavoidable)",
            keywords: ["nuwss", "wspu", "decades", "campaigning", "fifty years", "publicity"],
          },
          {
            point: "Reaches a clear, supported judgement on ‘how far’",
            keywords: ["overall", "disagree", "partly", "compromise", "rather than"],
          },
        ],
        commonError: "Agreeing uncritically that women were ‘rewarded’ for making shells without noticing that most young munitions workers could not vote in 1918.",
        difficulty: "challenge",
        guideRef: "why-women-won-the-vote",
        hints: [
          "Test the word ‘reward’: if the 1918 Act were a reward for munitions work, who should have received the vote — and did they?",
          "Distinguish between war work changing attitudes and the war forcing a rewrite of voting rules for soldiers.",
          "Bring in pre-war campaigning before giving your overall judgement.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "womens-suffrage-p3-q10",
        question:
          "‘Political changes during 1916–17 were more important than pre-war campaigning in winning women the vote in 1918.’ How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "Political changes in 1916–17 were crucial for breaking the deadlock. Millions of soldiers serving abroad had dropped off the electoral register because of the residence rule, so Parliament had to pass a new voting law anyway. In December 1916 David Lloyd George, who was far more sympathetic than Asquith, became Prime Minister, and in January 1917 a cross-party Speaker's Conference recommended giving the vote to some women — opening the door to the February 1918 Act. However, political change mainly explains the *timing* of reform, not why women were included in it. Without fifty years of pre-war campaigning, Parliament could simply have fixed the rules for soldiers alone. The peaceful suffragists of the NUWSS had grown to around 50,000 members, lobbied MPs of every party and used the 1912 Election Fighting Fund to build cross-party support, while the militant suffragettes of the WSPU had used protests, hunger strikes and force-feeding publicity to make the issue impossible to ignore (even though post-1912 violence may have hardened some opposition). Combined with women's wartime work shattering old stereotypes, those decades of long-term pressure ensured MPs were ready to say yes when the wartime trigger arrived. Overall, I disagree that 1916–17 political changes were more important on their own: they provided the essential short-term trigger, while pre-war campaigning was the deeper foundation that made women's inclusion possible.",
        markScheme: [
          {
            point: "Explains the soldiers' voting problem / residence rule forcing electoral reform",
            keywords: ["soldiers", "register", "residence", "new voting law", "deadlock"],
          },
          {
            point: "Explains the leadership and parliamentary shift: Lloyd George replacing Asquith (Dec 1916) and the Speaker's Conference (Jan 1917)",
            keywords: ["lloyd george", "asquith", "december 1916", "speaker's conference", "january 1917"],
          },
          {
            point: "Identifies the limitation of political change: explains timing, not why women were included",
            keywords: ["timing", "soldiers alone", "why women", "included"],
          },
          {
            point: "Explains the suffragists' (NUWSS) long-term contribution with evidence (50 years, 50,000 members, lobbying, Election Fighting Fund)",
            keywords: ["nuwss", "50,000", "lobby", "election fighting fund", "cross-party", "fifty years"],
          },
          {
            point: "Explains the suffragettes' (WSPU) contribution and/or limits (publicity, hunger strikes/force-feeding vs 1912–14 violence)",
            keywords: ["wspu", "publicity", "hunger strikes", "force-feeding", "impossible to ignore", "hardened"],
          },
          {
            point: "Links factors (long-term pressure + short-term trigger) and reaches a clear supported judgement",
            keywords: ["long-term", "trigger", "foundation", "overall", "disagree", "partly agree"],
          },
        ],
        commonError: "Listing political events and suffrage groups in separate paragraphs without linking ‘timing’ (short-term trigger) to ‘long-term pressure’.",
        difficulty: "challenge",
        guideRef: "why-women-won-the-vote",
        hints: [
          "First make the strongest case for 1916–17 political changes: soldiers' votes, Lloyd George, and the Speaker's Conference.",
          "Then ask: why did Parliament include WOMEN instead of fixing voting only for soldiers?",
          "Link long-term pressure (NUWSS and WSPU) with the short-term trigger (1916–17) in a clear conclusion.",
        ],
        strategy: "Link the factors",
      },
    ],
  },
  // =========================================================== WRITTEN PAPER 4
  {
    id: "womens-suffrage-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "womens-suffrage-p4-q01",
        question: "Describe two small gains women made in local government or education in Victorian Britain before 1880. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, in local government, from 1869 some single women ratepayers gained the right to vote in town council elections, and from 1870 women could vote for and sit on local school boards. Second, in higher education, new colleges for women opened such as Girton College at Cambridge in 1869, even though Cambridge did not grant women full degrees until 1948.",
        markScheme: [
          {
            point: "Local government gain: single women ratepayers voting in town council elections (1869) or voting for/sitting on school boards (1870)",
            keywords: ["1869", "town council", "ratepayers", "1870", "school boards"],
          },
          {
            point: "Second distinct gain: Girton College, Cambridge (1869) for higher education, or the second local government gain with detail",
            keywords: ["girton", "cambridge", "colleges", "school boards", "1948"],
          },
        ],
        commonError: "Claiming women gained the national parliamentary vote or full Cambridge degrees in Victorian times — parliamentary voting waited until 1918 and Cambridge degrees until 1948.",
        difficulty: "warmup",
        guideRef: "women-in-victorian-britain",
        hints: [
          "Think of small steps in 1869 and 1870 — local councils, school boards, and a new Cambridge college.",
          "Include at least one exact year or name for each gain.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q02",
        question: "Describe three steps taken between 1918 and 1928 that increased women's political representation in Britain. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, the Representation of the People Act of February 1918 gave the parliamentary vote for the first time to about 8.4 million women over 30 who met a property qualification (or whose husbands did). Second, the Parliament (Qualification of Women) Act of November 1918 allowed women over 21 to stand as MPs, leading to Constance Markievicz being elected in December 1918 and Nancy Astor becoming the first woman to take her seat in 1919. Third, the Equal Franchise Act of 1928 gave women the vote at 21 on equal terms with men.",
        markScheme: [
          {
            point: "Representation of the People Act (Feb 1918): women over 30 with property qualification (~8.4 million) gain parliamentary vote",
            keywords: ["representation of the people", "30", "property", "8.4", "february"],
          },
          {
            point: "Parliament (Qualification of Women) Act (Nov 1918): women over 21 can stand as MPs (Markievicz 1918 / Astor 1919)",
            keywords: ["qualification of women", "stand as mps", "markievicz", "astor", "november"],
          },
          {
            point: "Equal Franchise Act (1928): women gain the vote at 21 on equal terms with men",
            keywords: ["equal franchise", "21", "equal terms", "same terms"],
          },
        ],
        commonError: "Forgetting the November 1918 law allowing women to stand as MPs, or merging 1918 and 1928 into a single Act.",
        difficulty: "warmup",
        guideRef: "the-vote-is-won",
        hints: [
          "Notice there were TWO separate Acts in 1918 (February and November) plus a third Act ten years later.",
          "Include the exact ages and names of the Acts.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q03",
        question: "Explain why the NUWSS launched the Election Fighting Fund in 1912 and what this shows about how suffragist strategy was changing. (3 marks)",
        marks: 3,
        modelAnswer:
          "The NUWSS launched the Election Fighting Fund in 1912 out of frustration with the Liberal government, after Prime Minister Asquith repeatedly blocked the Conciliation Bills of 1910–12. Through the fund, the NUWSS actively campaigned and raised money for Labour candidates because Labour was the political party committed to votes for women, putting real pressure on Liberal MPs who risked losing seats. This shows that suffragist strategy was becoming more politically assertive and targeted, moving beyond polite cross-party persuasion while remaining strictly peaceful and constitutional.",
        markScheme: [
          {
            point: "Explains the cause: frustration after Asquith's Liberal government blocked / stalled the Conciliation Bills (1910–12)",
            keywords: ["asquith", "liberal", "conciliation", "blocked", "frustration"],
          },
          {
            point: "Explains how it worked: backed Labour candidates because Labour supported votes for women, pressuring Liberal seats",
            keywords: ["labour", "candidates", "pressure", "seats", "supported votes"],
          },
          {
            point: "Explains what this shows about changing strategy: more assertive electoral pressure while still staying peaceful and legal",
            keywords: ["peaceful", "legal", "constitutional", "assertive", "targeted", "beyond"],
          },
        ],
        commonError: "Assuming the Election Fighting Fund meant the NUWSS had turned violent or joined the WSPU — ‘fighting’ meant contesting elections legally.",
        difficulty: "core",
        guideRef: "suffragists",
        hints: [
          "Which political party backed votes for women, and which party's Prime Minister had been blocking them?",
          "Ask: did backing Labour mean abandoning peaceful methods, or using elections more cleverly?",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q04",
        question:
          "Read the source.\n\n> “We are here, not because we are law-breakers; we are here in our efforts to become law-makers.” — Emmeline Pankhurst, speaking at her trial, 1908\n\nExplain what Emmeline Pankhurst is arguing in this source and how useful it is for studying suffragette motives in 1908. (4 marks)",
        marks: 4,
        modelAnswer:
          "Pankhurst is arguing that suffragettes are not ordinary criminals; they only break the law because women are shut out of Parliament and have no peaceful share in making the laws they must obey. The source is very useful for studying WSPU motives because it comes directly from the organisation's founder and leader speaking in 1908, during the shift from early heckling and rallies to chaining to railings and window smashing. However, as a public courtroom speech it has limits: Pankhurst was trying to justify militancy and win newspaper sympathy, so it presents suffragette motives in the noblest light and does not show critics' views or the more destructive arson of 1912–14. Overall, it is highly useful for understanding how WSPU leaders justified militancy in 1908, though less useful for judging how ordinary people reacted.",
        markScheme: [
          {
            point: "Explains her argument clearly (not ordinary criminals; law-breaking justified by women's exclusion from making laws)",
            keywords: ["ordinary criminals", "criminals", "shut out", "excluded", "parliament", "obey"],
          },
          {
            point: "Uses provenance and date (WSPU founder/leader; 1908 early-to-middle escalation phase)",
            keywords: ["founder", "leader", "wspu", "heckling", "window", "railings"],
          },
          {
            point: "Identifies a limitation from purpose/nature (public courtroom speech aiming to justify actions and win sympathy; does not show critics or later arson)",
            keywords: ["courtroom", "sympathy", "justify", "speech", "one-sided", "arson", "critics"],
          },
          {
            point: "Reaches a clear judgement on usefulness for studying motives",
            keywords: ["overall", "useful for", "highly useful", "understanding", "less useful"],
          },
        ],
        commonError: "Simply repeating the quotation in different words without explaining NOP (public trial speech, WSPU leader, 1908 context) or its limits.",
        difficulty: "core",
        guideRef: "suffragettes",
        hints: [
          "Explain the contrast she draws between being an ordinary criminal and trying to win political representation.",
          "Use NOP: who is speaking, where, in what year, and who is she trying to persuade?",
          "State one clear limitation of a public trial speech, then judge what it is useful for.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q05",
        question:
          "Read the source.\n\n> “Let us show ourselves worthy of citizenship, whether our claim to it be recognised or not.” — Millicent Fawcett, NUWSS, August 1914\n\nExplain why Millicent Fawcett gave this advice in August 1914 and how the NUWSS's wartime approach differed from that of the WSPU. (4 marks)",
        marks: 4,
        modelAnswer:
          "Fawcett gave this advice as the First World War broke out in August 1914 because she believed women should serve the country patriotically and prove themselves sensible, responsible citizens — which would answer opponents' old stereotypes and strengthen the case for votes for women later. Following her lead, the NUWSS supported the nation and organised wartime relief work while still keeping its suffrage campaign alive. By contrast, the WSPU led by Emmeline and Christabel Pankhurst halted militancy altogether, saw its prisoners released by the government, and threw itself enthusiastically into supporting the war effort while suspending its suffrage campaigning. Both groups helped shift public and parliamentary opinion during the war, though the NUWSS stayed ready to press the political case when voting reform returned in 1917.",
        markScheme: [
          {
            point: "Explains the wartime context and Fawcett's motive (outbreak of WWI; proving women were responsible citizens to undermine stereotypes)",
            keywords: ["first world war", "outbreak", "patriot", "responsible", "stereotypes", "prove"],
          },
          {
            point: "Describes the NUWSS wartime approach (supported nation and relief work while keeping the suffrage campaign alive)",
            keywords: ["relief work", "campaign alive", "kept", "alive", "supported the nation"],
          },
          {
            point: "Contrasts clearly with the WSPU (halted militancy, prisoners released, Pankhursts backed war effort and stopped campaigning)",
            keywords: ["halted", "suspended", "prisoners released", "pankhurst", "stopped", "militancy"],
          },
          {
            point: "Links to the wider effect on attitudes or readiness for 1917–18 reform",
            keywords: ["opinion", "attitudes", "1917", "press", "shift"],
          },
        ],
        commonError: "Claiming the NUWSS opposed the war or disbanded in 1914, or claiming the WSPU carried on smashing windows during the war.",
        difficulty: "core",
        guideRef: "the-vote-is-won",
        hints: [
          "What huge event started in August 1914?",
          "Look for ONE similarity (both backed the nation) and ONE key difference (what each group did with its suffrage campaign).",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q06",
        question: "Explain how the Victorian idea of ‘separate spheres’ shaped women's legal position in property, divorce and politics during the nineteenth century. (4 marks)",
        marks: 4,
        modelAnswer:
          "The belief in ‘separate spheres’ held that men naturally belonged in the public sphere of work and politics while women belonged in the private sphere of home and family. In property law, this meant a married woman had no independent financial identity: her wages and property belonged to her husband until the Married Women's Property Acts of 1870 and 1882 gradually changed the rule. In divorce law, the 1857 Act created a double standard reflecting male authority — a husband could divorce for adultery alone, whereas a wife had to prove adultery plus cruelty or desertion (equal grounds came only in 1923). In politics, separate spheres justified shutting women out of Parliament completely: none of the Reform Acts of 1832, 1867 or 1884 gave women the vote, and the 1832 Act explicitly limited voting to ‘male persons’.",
        markScheme: [
          {
            point: "Defines ‘separate spheres’ accurately (men in public sphere of work/politics; women in private sphere of home/family)",
            keywords: ["public sphere", "private sphere", "home", "family", "natural"],
          },
          {
            point: "Links to property law (married woman's earnings/property belonged to husband until 1870 and 1882 Acts)",
            keywords: ["1870", "1882", "earnings", "wages", "husband"],
          },
          {
            point: "Links to divorce law (1857 double standard: adultery alone for men vs adultery plus cruelty/desertion for wives; equal 1923)",
            keywords: ["1857", "adultery", "cruelty", "desertion", "1923", "double standard"],
          },
          {
            point: "Links to politics (excluded from 1832, 1867 and 1884 Reform Acts; 1832 stated ‘male persons’)",
            keywords: ["1832", "1867", "1884", "male persons", "reform acts", "parliament"],
          },
        ],
        commonError: "Defining ‘separate spheres’ vaguely without connecting it with exact legal evidence to ALL THREE areas asked for in the question.",
        difficulty: "core",
        guideRef: "women-in-victorian-britain",
        hints: [
          "Begin with a crisp one-sentence definition of ‘separate spheres’.",
          "Make sure you give a concrete Victorian law or date for EACH of the three areas: property, divorce and politics.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q07",
        question: "Explain why opposition to women's suffrage inside Parliament was so difficult for campaigners to overcome before 1914. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, every Member of Parliament was a man, and many genuinely believed the traditional order of ‘separate spheres’ was natural and safe. Second, the Liberal Prime Minister H. H. Asquith (1908–16) firmly opposed women's suffrage and used government control of parliamentary time to stall the 1910 and 1911 Conciliation Bills even after they passed their second readings. Third, party-political calculations divided potential supporters: many Liberals feared that giving the vote to property-owning women would mainly benefit the Conservative Party. Finally, when the third Conciliation Bill came to a vote in March 1912 just after mass suffragette window smashing, it was defeated by 14 votes, with some MPs saying they would not ‘reward violence’.",
        markScheme: [
          {
            point: "Explains the role of Prime Minister Asquith (1908–16) firmly opposing suffrage and stalling the 1910–11 Conciliation Bills",
            keywords: ["asquith", "1908", "stall", "parliamentary time", "1910", "1911"],
          },
          {
            point: "Explains party-political fears (Liberals fearing property-owning women would vote Conservative)",
            keywords: ["conservative", "liberal", "property", "party"],
          },
          {
            point: "Explains traditional attitudes among all-male MPs (separate spheres / reluctance to overturn existing order)",
            keywords: ["separate spheres", "all-male", "every member", "traditional", "existing order"],
          },
          {
            point: "Explains the 1912 defeat (by 14 votes after window smashing; MPs claiming they would not reward violence)",
            keywords: ["14 votes", "march 1912", "window smashing", "reward violence", "defeated"],
          },
        ],
        commonError: "Writing only about anti-suffrage postcards or Mary Ward outside Parliament instead of focusing on obstacles INSIDE Parliament.",
        difficulty: "core",
        guideRef: "the-opposition",
        hints: [
          "Focus specifically on Parliament: who was Prime Minister from 1908 to 1916?",
          "Think about party advantage — which party did Liberals fear property-owning women would support?",
          "Include what happened to the Conciliation Bills of 1910–12.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q08",
        question:
          "Historians Martin Pugh and June Purvis disagree about the impact of the suffragettes. Explain BOTH historians' views using evidence from 1905–14, and decide which interpretation you find more convincing. (5 marks)",
        marks: 5,
        modelAnswer:
          "Martin Pugh argues that suffragette militancy after 1912 damaged the cause, and that the peaceful suffragists and wartime political change mattered much more. Evidence supporting Pugh includes the March 1912 defeat of the third Conciliation Bill by 14 votes immediately after mass window smashing, followed by arson attacks on empty buildings, bombs and attacks on post boxes in 1912–14 that gave opponents an excuse to call women unfit to vote. By contrast, June Purvis argues that the suffragettes' courage was essential in keeping votes for women alive on the public agenda. Evidence supporting Purvis includes Christabel Pankhurst and Annie Kenney choosing prison in 1905 to win front-page headlines, hunger strikes from 1909 exposing the cruelty of force-feeding and the 1913 Cat and Mouse Act, and the huge crowds mourning Emily Wilding Davison in 1913. Overall, I find Pugh's view slightly more convincing for the years 1912–14 because extreme violence alienated MPs who actually had to vote for reform, even though Purvis is right that earlier militancy made the issue impossible to ignore.",
        markScheme: [
          {
            point: "Explains Martin Pugh's interpretation accurately (militancy after 1912 damaged the cause; suffragists/political change mattered more)",
            keywords: ["damaged", "after 1912", "suffragists", "political change", "mattered"],
          },
          {
            point: "Supports Pugh's view with 1912–14 evidence (March 1912 Conciliation Bill lost by 14 votes, window smashing, arson, excuse for opponents)",
            keywords: ["14 votes", "conciliation", "window smashing", "arson", "post boxes", "excuse"],
          },
          {
            point: "Explains June Purvis's interpretation accurately (suffragettes' courage essential in keeping the issue alive)",
            keywords: ["courage", "essential", "keeping", "alive", "agenda"],
          },
          {
            point: "Supports Purvis's view with 1905–13 evidence (1905 arrest/headlines, 1909 hunger strikes/force-feeding, Cat and Mouse Act, Davison 1913)",
            keywords: ["1905", "headlines", "hunger strikes", "force-feeding", "cat and mouse", "davison"],
          },
          {
            point: "Reaches a clear, justified judgement comparing both interpretations",
            keywords: ["overall", "more convincing", "because", "earlier", "alienated", "impossible to ignore"],
          },
        ],
        commonError: "Describing suffragette events without naming or clearly contrasting what Martin Pugh and June Purvis each argue.",
        difficulty: "challenge",
        guideRef: "suffragettes",
        hints: [
          "Check which historian is critical of post-1912 militancy (Pugh) and which stresses suffragette courage (Purvis).",
          "Back up EACH historian's argument with specific dated evidence from 1905–14.",
          "End with a balanced judgement — you can even note that one fits early militancy better and the other fits 1912–14.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q09",
        question: "‘Winning equal voting rights in 1928 ended inequality for women in Britain.’ How far do you agree? Use evidence of both change and continuity. (5 marks)",
        marks: 5,
        modelAnswer:
          "There was undeniably huge political change by 1928. The Equal Franchise Act removed the 1918 age-30 and property barriers so women could vote at 21 on the same terms as men, expanding the electorate to about 29 million (around 97% of adults) with roughly 15 million women — just over half of all voters. Alongside the November 1918 Act letting women stand as MPs (with Nancy Astor taking her seat in 1919) and equal divorce grounds in 1923, women's legal and political status had been transformed since Victorian times. Yet strong continuities in inequality remained for decades. Very few women were actually elected as MPs, Cambridge University did not award women full degrees until 1948, and women continued to face lower wages than men until the Equal Pay Act was finally passed in 1970. Overall, I mostly disagree with the statement: 1928 ended inequality in the *franchise*, making it a landmark change in representation, but social, educational and economic inequality lasted much longer.",
        markScheme: [
          {
            point: "Explains the major change of the 1928 Equal Franchise Act (voting at 21 on equal terms; ~15m women / just over half of ~29m voters / ~97% of adults)",
            keywords: ["equal franchise", "21", "29 million", "15 million", "97%", "over half"],
          },
          {
            point: "Adds related legal/political progress (women standing as MPs / Nancy Astor 1919 / equal divorce grounds 1923)",
            keywords: ["astor", "1919", "divorce", "1923", "stand as mps"],
          },
          {
            point: "Gives specific evidence of political or educational continuity (few women MPs for decades; Cambridge full degrees only in 1948)",
            keywords: ["few women", "decades", "cambridge", "1948", "degrees"],
          },
          {
            point: "Gives specific evidence of economic continuity (lower pay / Equal Pay Act only in 1970)",
            keywords: ["equal pay", "1970", "lower wages", "lower pay", "economic"],
          },
          {
            point: "Reaches a clear judgement distinguishing political equality from wider social and economic equality",
            keywords: ["overall", "disagree", "partly", "franchise", "representation", "longer"],
          },
        ],
        commonError: "Treating the 1928 Equal Franchise Act as the end of the story — ignoring long-running gaps in MPs, university degrees (1948) and equal pay (1970).",
        difficulty: "challenge",
        guideRef: "why-women-won-the-vote",
        hints: [
          "Paragraph 1 (Change): what huge equality did 1928 actually achieve, with numbers?",
          "Paragraph 2 (Continuity): what remained unequal in Parliament, universities and wages after 1928?",
          "Conclude by distinguishing between political rights and wider economic or social equality.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "womens-suffrage-p4-q10",
        question:
          "Explain what comparing Britain (1918–28), New Zealand (1893), the United States (1920) and Singapore (1948 and 1961) reveals about how women's rights and democracy have developed over time. (6 marks)",
        marks: 6,
        modelAnswer:
          "Comparing these four places shows first that democracy developed at very different speeds across the world. New Zealand led the way in 1893 as the first self-governing country to grant women the national vote — twenty-five years before Britain's partial reform (while European countries like Switzerland waited until 1971). Second, Britain's path shows how gradual and hard-fought reform could be: after sixty years of campaigning from 1866, women gained a restricted vote over 30 in 1918 and equal voting at 21 only in 1928. Third, the United States granting national women's suffrage in 1920 — just two years after Britain's 1918 Act — reflects wider international momentum after the First World War. Fourth, Singapore highlights how later democracies benefited from principles already won elsewhere: women voted alongside men from the very first Legislative Council election in 1948 without needing a separate decades-long suffrage struggle. Fifth, comparing Singapore's Women's Charter of 1961 — which strengthened rights in marriage and the family, such as making monogamy the law for non-Muslim marriages — with Britain's 1970 Equal Pay Act proves that winning the vote is never the end of equality. Overall, democracy develops unevenly and in stages: political representation often comes first, while deeper legal, family and economic rights require continuing reform.",
        markScheme: [
          {
            point: "Uses New Zealand (1893, first self-governing country) to show democracy developed at different speeds globally",
            keywords: ["first self-governing", "speeds", "twenty-five years", "ahead", "switzerland", "1971"],
          },
          {
            point: "Uses Britain (long campaign from 1866, partial 1918 over 30, equal 1928 at 21) to show gradual, contested progress",
            keywords: ["gradual", "1866", "30", "21", "partial", "sixty years"],
          },
          {
            point: "Uses the United States (1920, two years after Britain's partial reform) to show international post-war momentum",
            keywords: ["two years", "momentum", "international", "first world war", "19th"],
          },
          {
            point: "Uses Singapore (1948, first Legislative Council election alongside men) to show later democracies adopting equal voting from the start",
            keywords: ["legislative council", "alongside men", "first", "from the start", "later democracies"],
          },
          {
            point: "Uses Singapore's Women's Charter (1961, marriage/family rights e.g. monogamy for non-Muslim marriages) and/or Britain's Equal Pay Act (1970) to show voting alone did not bring full equality",
            keywords: ["women's charter", "monogamy", "non-muslim", "marriage", "equal pay", "1970"],
          },
          {
            point: "Draws a clear overarching conclusion about how democracy and rights develop in stages",
            keywords: ["overall", "stages", "unevenly", "political representation", "continuing reform"],
          },
        ],
        commonError: "Simply listing the four countries and dates without drawing wider conclusions about pace, timing and the gap between voting and full equality.",
        difficulty: "challenge",
        guideRef: "why-women-won-the-vote",
        hints: [
          "Do not just list dates — after each country, explain WHAT that country reveals about how democracy develops.",
          "Contrast Britain's sixty-year struggle with Singapore starting with equal voting in 1948.",
          "Connect Singapore's 1961 Women's Charter with Britain's 1970 Equal Pay Act to show why winning the vote is only one stage.",
        ],
        strategy: "Compare case studies",
      },
    ],
  },
];
