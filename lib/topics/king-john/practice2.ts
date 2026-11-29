import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================== Written Paper 3
  {
    id: "king-john-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "king-john-p3-q01",
        question: "Describe two features of the Angevin Empire that King John inherited in 1199. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, the empire was vast, stretching from the Scottish border to the Pyrenees and covering England plus roughly half of France — including Normandy, Anjou, Maine, Touraine and the huge duchy of Aquitaine brought by Eleanor of Aquitaine. Second, for all his French provinces the English monarch was legally a vassal of the King of France, who served as his feudal overlord.",
        markScheme: [
          {
            point: "Describes the vast geographical scale or constituent lands (England plus roughly half of France: Normandy, Anjou, Maine, Touraine, Aquitaine; Scottish border to Pyrenees)",
            keywords: ["normandy", "anjou", "aquitaine", "pyrenees", "scottish", "half of france", "maine", "touraine"],
          },
          {
            point: "Describes the feudal position or dynastic origin (vassal of the King of France for French lands; built by Henry II and Eleanor of Aquitaine)",
            keywords: ["vassal", "overlord", "eleanor", "henry ii", "feudal", "king of france"],
          },
        ],
        commonError: "Describing only England and forgetting that the Angevin rulers held vast lands in France as vassals of the French king.",
        difficulty: "warmup",
        guideRef: "angevin-inheritance",
        hints: [
          "Think about *geography* first: which lands on both sides of the Channel made up the empire?",
          "Think about *feudal law*: what was the English king's official relationship to the King of France over those French lands?",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "king-john-p3-q02",
        question: "Explain why powerful nobles in England and Normandy chose to back John over Arthur of Brittany in 1199. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, medieval nobles wanted a grown-up ruler who could defend their cross-Channel estates: John was an experienced adult aged 32, whereas Arthur was only a 12-year-old child widely viewed as a puppet of Philip II of France. Second, John had legitimacy from the dead king and local custom: Richard I named John as his heir on his deathbed, and custom in England and Normandy favoured a surviving brother. Third, influential figures — John's mother Eleanor of Aquitaine, William Marshal and Archbishop Hubert Walter — rallied behind him, making his succession secure.",
        markScheme: [
          {
            point: "Explains the importance of age and defence (John was an adult of 32 vs 12-year-old Arthur seen as Philip II's puppet)",
            keywords: ["adult", "32", "12", "child", "puppet", "defend"],
          },
          {
            point: "Explains Richard's deathbed nomination or Anglo-Norman custom favouring a surviving brother",
            keywords: ["deathbed", "named", "richard", "custom", "brother", "heir"],
          },
          {
            point: "Identifies key backers (Eleanor of Aquitaine, William Marshal, Archbishop Hubert Walter) and explains how their backing decided the succession",
            keywords: ["eleanor", "marshal", "hubert walter", "backed", "rallied", "powerful"],
          },
        ],
        commonError: "Claiming John became king automatically by strict blood order — in fact, strict blood order pointed to Arthur, so noble choice and leadership needs were decisive.",
        difficulty: "core",
        guideRef: "angevin-inheritance",
        hints: [
          "Compare John's age (32) with Arthur's age (12) and ask who could better defend a baron's estates.",
          "Include what Richard I said as he was dying, and name the powerful figures who threw their weight behind John.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "king-john-p3-q03",
        question: "Explain why critics mocked King John as “Softsword” between 1200 and 1204, and why a poor military reputation was so dangerous for a medieval king. (3 marks)",
        marks: 3,
        modelAnswer:
          "Critics first used the mocking nickname “Softsword” (Latin *mollegladium*) after John gave ground to Philip II in a peace treaty in 1200. The label stuck firmly in 1204 when John lost Normandy — including Richard's great fortress Château Gaillard and Rouen — which looked humiliating for the son of Henry II and brother of Richard the Lionheart. For a medieval king, appearing weak in war was dangerous because feudal loyalty depended on a lord's ability to protect his vassals' estates; once John seemed unable to defend them, Norman lords switched to Philip II and English barons resented paying taxes for failing campaigns.",
        markScheme: [
          {
            point: "Explains the origin of the nickname in 1200 (giving ground to Philip II in a peace treaty / Latin *mollegladium*)",
            keywords: ["1200", "treaty", "gave ground", "philip", "mollegladium", "peace"],
          },
          {
            point: "Explains why the nickname stuck in 1204 (loss of Normandy, Château Gaillard and Rouen — humiliating contrast with Henry II and Richard the Lionheart)",
            keywords: ["normandy", "gaillard", "rouen", "lionheart", "henry ii", "heartland", "stuck"],
          },
          {
            point: "Explains why military weakness endangered a medieval king (vassals expected protection; Norman lords switched sides and English barons resisted funding failed wars)",
            keywords: ["protect", "vassals", "switched", "loyal", "trust", "failing", "estates"],
          },
        ],
        commonError: "Simply defining “Softsword” as “weak warrior” without explaining when it appeared (1200 and 1204) or why losing military respect weakened medieval kingship.",
        difficulty: "core",
        guideRef: "losing-normandy",
        hints: [
          "Explain both when the nickname first appeared (1200) and what made it stick (1204).",
          "Compare John with his father and brother, then link military reputation to feudal loyalty.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "king-john-p3-q04",
        question: "Explain two consequences of the loss of Normandy in 1204 for King John's reign. (4 marks)",
        marks: 4,
        modelAnswer:
          "One major consequence was financial pressure and harsher rule inside England. Because John was determined to recover his rich ancestral duchy, he now lived permanently in England and squeezed barons through frequent scutage, enormous reliefs and fines — causing resentment that eventually exploded after his allies lost at Bouvines in 1214. A second consequence was the collapse of John's reputation and baronial loyalty. Critics mocked him as “Softsword” for losing the family heartland joined to England since 1066, while many cross-Channel barons lost their Norman estates and stopped trusting him to protect them.",
        markScheme: [
          {
            point: "Identifies a first clear consequence (e.g. heavy taxation / living closely in England to fund reconquest)",
            keywords: ["tax", "scutage", "relief", "money", "stayed in england", "squeeze", "win back", "recover"],
          },
          {
            point: "Develops the first consequence with precise detail or forward link (e.g. Bouvines 1214, resentment, rebellion)",
            keywords: ["bouvines", "1214", "resent", "rebel", "magna carta", "fines", "hands-on"],
          },
          {
            point: "Identifies a second distinct consequence (e.g. shattered reputation as “Softsword” OR cross-Channel barons losing Norman estates)",
            keywords: ["softsword", "reputation", "estates", "norman", "choose", "1066", "heartland"],
          },
          {
            point: "Develops the second consequence explaining why it weakened John's reign",
            keywords: ["trust", "loyal", "protect", "weak", "barons", "lost their"],
          },
        ],
        commonError: "Explaining *why* Normandy fell (e.g. Château Gaillard, Mirebeau) instead of explaining the *consequences* of losing it for the rest of John's reign.",
        difficulty: "core",
        guideRef: "losing-normandy",
        hints: [
          "Focus on what happened *after* June 1204, not how Philip captured Normandy.",
          "Pick two areas from the guide: money and government, reputation (“Softsword”), or barons losing Norman estates — and explain each fully.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "king-john-p3-q05",
        question: "Describe the effects of Pope Innocent III's Interdict (1208–1214) and excommunication (1209) on England and on King John. (3 marks)",
        marks: 3,
        modelAnswer:
          "For ordinary English people, the Interdict was frightening because normal church services such as Mass and burial in consecrated churchyards were banned, with only baptism of babies and confession for the dying still permitted. For the clergy, most bishops obeyed Rome and fled abroad, while John personally was cut off from the Church and its sacraments by excommunication in 1209. Yet in money terms John actually profited at first, seizing the lands and income of churchmen who obeyed the Pope to build up huge war funds.",
        markScheme: [
          {
            point: "Describes the effect on ordinary people under the Interdict (normal services like Mass and churchyard burial banned; only baptism and dying confession allowed)",
            keywords: ["mass", "burial", "churchyard", "baptism", "confession", "services", "frightening"],
          },
          {
            point: "Explains the meaning/impact of excommunication or the bishops' flight (John cut off from Church/sacraments; most bishops fled abroad)",
            keywords: ["cut off", "sacrament", "bishops", "fled", "exile", "abroad"],
          },
          {
            point: "Explains John's unexpected financial response (seized Church lands and income to fund his wars)",
            keywords: ["seized", "income", "profit", "lands", "money", "wars", "wealth"],
          },
        ],
        commonError: "Mixing up Interdict (a punishment on the whole country) with excommunication (cutting off John personally), or assuming the Church quarrel made John poor.",
        difficulty: "core",
        guideRef: "john-and-the-church",
        hints: [
          "Separate the effects on ordinary villagers from the effect on King John himself.",
          "Ask “who benefits?” in financial terms between 1208 and 1213.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "king-john-p3-q06",
        question: "Explain why John's decision to make England a papal fief in May 1213 can be seen as a clever political move rather than simply a defeat. (4 marks)",
        marks: 4,
        modelAnswer:
          "By 1212–13 John faced two deadly threats simultaneously: Philip II of France was preparing an invasion, and angry barons had already plotted against him. While John remained excommunicated, both rivals could present an attack on him as a holy cause. Although accepting Stephen Langton and paying 1,000 marks a year as the Pope's vassal looked humiliating, it instantly neutralised the French threat by turning Pope Innocent III from an enemy into John's feudal protector. The payoff was unmistakable in August 1215, when Innocent III defended his vassal by annulling Magna Carta.",
        markScheme: [
          {
            point: "Identifies the immediate dangers forcing action in 1212–13 (Philip II's invasion threat and the 1212 barons' plot)",
            keywords: ["philip", "invasion", "invade", "1212", "plot", "barons"],
          },
          {
            point: "Explains why excommunication made those dangers worse (gave enemies a holy excuse)",
            keywords: ["holy", "excuse", "excommunicat", "blessing", "legitimacy"],
          },
          {
            point: "Explains what John gave and what he gained (accepted Langton / 1,000 marks a year / became vassal → Pope became his protector and ally)",
            keywords: ["langton", "1,000", "1000", "vassal", "protector", "ally", "neutralis"],
          },
          {
            point: "Proves the strategy worked using later evidence (Innocent III backed John and annulled Magna Carta in August 1215)",
            keywords: ["annul", "magna carta", "august", "1215", "cancel", "supported"],
          },
        ],
        commonError: "Treating the 1213 submission purely as a humiliating surrender without linking it to Philip II's invasion plan or the Pope's later annulment of Magna Carta.",
        difficulty: "core",
        guideRef: "john-and-the-church",
        hints: [
          "Start with the two threats closing in on John in 1212–13.",
          "Explain how turning Innocent III from enemy into feudal overlord paid off two years later in August 1215.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "king-john-p3-q07",
        question: "Explain how baronial opposition escalated from the plot of 1212 to the capture of London in May 1215. (3 marks)",
        marks: 3,
        modelAnswer:
          "Organised resistance was already underway in 1212, when a baronial plot against John was uncovered and two leaders, Robert fitz Walter and Eustace de Vesci, fled abroad. Opposition erupted after John's allies were crushed at Bouvines in July 1214: angry barons refused to pay another scutage for a lost war, and on 5 May 1215 rebels formally renounced their feudal loyalty. Although many barons remained loyal or waited, the rebels captured England's richest city, London, on 17 May 1215 — leaving John unable to crush them quickly by force and forcing him to negotiate at Runnymede.",
        markScheme: [
          {
            point: "Explains early opposition in 1212 (plot uncovered; leaders Robert fitz Walter and Eustace de Vesci fled abroad)",
            keywords: ["fitz walter", "vesci", "fled", "abroad", "uncovered", "early"],
          },
          {
            point: "Explains the post-Bouvines escalation (allies defeated July 1214; barons refused another scutage; rebels formally renounced loyalty on 5 May 1215)",
            keywords: ["bouvines", "1214", "scutage", "refused", "5 may", "renounced"],
          },
          {
            point: "Explains the decisive climax (capture of England's richest city on 17 May 1215 forced John to negotiate at Runnymede even though not all barons rebelled)",
            keywords: ["17 may", "richest", "negotiate", "runnymede", "force", "not all", "loyal"],
          },
        ],
        commonError: "Jumping straight from 1212 to Runnymede while skipping Bouvines (1214), the formal renunciation of loyalty (5 May) and why holding England's richest city forced John to bargain.",
        difficulty: "core",
        guideRef: "john-and-the-barons",
        hints: [
          "Trace the steps in order: 1212 plot → July 1214 trigger → 5 May 1215 → 17 May 1215.",
          "Explain *why* losing London forced John to negotiate even though not every baron rebelled.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "king-john-p3-q08",
        question: "Explain why Magna Carta failed to bring peace to England in 1215. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, deep distrust remained on both sides after years of broken promises, hostages and cruelty, so neither John nor the rebels truly believed the other would keep the settlement. Second, the rebels wrote in clause 61, letting a council of 25 barons seize royal castles and lands if John broke the charter — an attack on royal power that John refused to tolerate. Third, because John had made England a papal fief in 1213, he appealed to Pope Innocent III, who annulled the forced charter on 24 August 1215. With the charter cancelled within ten weeks, fighting erupted into the First Barons' War and the rebels invited Prince Louis of France to invade.",
        markScheme: [
          {
            point: "Explains the mutual lack of trust between John and the barons",
            keywords: ["trust", "distrust", "break his word", "neither side", "promises"],
          },
          {
            point: "Explains why clause 61 (25 barons seizing castles/lands) made the charter unacceptable to John",
            keywords: ["clause 61", "61", "25 barons", "castles", "seize", "royal power"],
          },
          {
            point: "Explains Pope Innocent III's annulment on 24 August 1215 linked to the 1213 papal fief",
            keywords: ["pope", "innocent", "annul", "august", "24 august", "1213", "fief"],
          },
          {
            point: "Explains the immediate breakdown into the First Barons' War / invitation to Prince Louis",
            keywords: ["barons' war", "barons war", "civil war", "louis", "fighting", "war began"],
          },
        ],
        commonError: "Assuming Magna Carta ended the conflict in June 1215, or forgetting to link the Pope's August annulment back to John's 1213 submission.",
        difficulty: "core",
        guideRef: "magna-carta",
        hints: [
          "Focus on three linked factors: lack of trust, clause 61, and Pope Innocent III.",
          "Remember how John's move in May 1213 gave him a way out in August 1215.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "king-john-p3-q09",
        question: "Compare the usefulness of monastic chronicles (such as Roger of Wendover and Matthew Paris) with royal government parchment rolls for a historian studying King John. (4 marks)",
        marks: 4,
        modelAnswer:
          "Monastic chronicles from St Albans Abbey are useful because they reveal what people said, feared and believed — especially how bitterly the Church remembered John, as in Paris's famous line that Hell was made fouler by John. However, their provenance limits their reliability: both monks wrote decades after John died (1220s–1250s), used rumour, and had strong motives to hate a king who had seized Church wealth during the Interdict. By contrast, thousands of surviving government rolls show directly what John's administration actually did — revealing an energetic ruler who travelled constantly and managed justice and finance efficiently, while also confirming harsh debts and hostages. Yet official rolls are limited too because letters and accounts do not record people's feelings or terror, so historians must cross-reference both types of evidence rather than relying on either alone.",
        markScheme: [
          {
            point: "Explains both a strength and a provenance limitation of monastic chronicles (show opinions/Church hatred, e.g. St Albans monks, but written decades later after Interdict using rumour)",
            keywords: ["st albans", "decades", "interdict", "rumour", "believed", "hatred", "hostile"],
          },
          {
            point: "Explains what royal parchment rolls are useful for (show what government actually did — energetic, travelled constantly, finance/justice, plus debts and hostages)",
            keywords: ["travelled", "efficient", "actually did", "finance", "justice", "hostages", "energetic"],
          },
          {
            point: "Identifies a key limitation of government rolls (official letters/accounts do not show people's feelings, anger or fear)",
            keywords: ["feelings", "emotions", "fear", "terror", "do not record", "do not show", "limited"],
          },
          {
            point: "Reaches a balanced methodological conclusion (neither is complete alone; historians must cross-reference both)",
            keywords: ["cross-referenc", "neither", "both", "alone", "together", "balanced"],
          },
        ],
        commonError: "Calling monastic chronicles “completely useless because of bias” or treating government rolls as having no limitations — both sources have distinct strengths and blind spots.",
        difficulty: "challenge",
        guideRef: "johns-reputation",
        hints: [
          "Ask “useful for what?” for *each* source type: what people *said/believed* versus what government *did*.",
          "Include a provenance limit for the St Albans monks AND a blind spot of official royal records.",
          "Finish by explaining why historians cross-reference the two.",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "written",
        id: "king-john-p3-q10",
        question: "“King John was simply a wicked and incompetent ruler.” How far do you agree with this judgement? (5 marks)",
        marks: 5,
        modelAnswer:
          "There is strong evidence supporting the harsh view of John's character. Rumours over his nephew Arthur's disappearance in 1203, taking barons' sons as hostages, using debts to destroy William de Braose and allowing Matilda de Braose and her son to die in prison in 1210 all point to real cruelty and suspicion. Losing Normandy in 1204 and failing to recover it in 1214 also damaged his military standing. However, calling him “simply incompetent” ignores vital evidence from thousands of surviving government parchment rolls, which 20th-century historians like W. L. Warren used to reveal an energetic, hard-working administrator who travelled constantly and ran royal finance and justice closely. John also showed sharp political skill when he profited from Church lands during the Interdict and then made England a papal fief in 1213 to win Innocent III's protection against invasion and Magna Carta, while facing a brilliant opponent in Philip II. Overall, I only partly agree: John was genuinely cruel and untrustworthy, which fatally cost him medieval baronial loyalty, yet he was an able and energetic king rather than a mere incompetent.",
        markScheme: [
          {
            point: "Gives evidence of cruelty/flaws supporting the statement (Arthur, de Braose family, hostages, debts, losing Normandy)",
            keywords: ["arthur", "braose", "hostage", "cruel", "normandy", "suspicion", "debts"],
          },
          {
            point: "Challenges “incompetent” using government parchment rolls / W. L. Warren (energetic, efficient administrator)",
            keywords: ["records", "rolls", "warren", "efficient", "hard-working", "energetic", "administrator"],
          },
          {
            point: "Adds political/contextual nuance (shrewd 1213 papal move OR formidable opponent in Philip II / Richard's debts)",
            keywords: ["1213", "papal fief", "philip", "brilliant", "ransom", "shrewd", "skill"],
          },
          {
            point: "Explains why monastic chroniclers (Wendover/Paris) exaggerated the purely wicked image OR links faults to losing medieval loyalty",
            keywords: ["loyal", "loyalty", "chronicler", "wendover", "paris", "trust", "monk"],
          },
          {
            point: "Reaches a clear, substantiated mixed verdict answering “how far”",
            keywords: ["partly", "mixed", "overall", "disagree", "able", "both", "rather than"],
          },
        ],
        commonError: "Agreeing 100% by repeating monastic stories without testing the claim against government records and John's real administrative energy.",
        difficulty: "challenge",
        guideRef: "johns-reputation",
        hints: [
          "Split the quotation in two: test “wicked” separately from “incompetent”.",
          "Use government parchment rolls (and W. L. Warren) alongside John's 1213 papal manoeuvre as counter-evidence.",
          "Finish with a clear “mixed verdict” stating how far you agree.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
  // =========================================================== Written Paper 4
  {
    id: "king-john-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "king-john-p4-q01",
        question: "Describe how Henry II's family line shaped John's unexpected path to the throne between 1166 and 1199. (2 marks)",
        marks: 2,
        modelAnswer:
          "Born in 1166 as the youngest of four sons who reached adulthood (after Henry the Young King, Richard I and Geoffrey), John was nicknamed “Lackland” because no major inheritance seemed left for him. However, his older brothers died one by one — Henry the Young King in 1183, Geoffrey in 1186, and Richard I without a legitimate son on 6 April 1199 — leaving John and Geoffrey's son Arthur of Brittany as the rival claimants.",
        markScheme: [
          {
            point: "Identifies John's starting position as the youngest of four grown sons, nicknamed “Lackland” with little expected inheritance",
            keywords: ["youngest", "four sons", "lackland", "no major", "little", "expected"],
          },
          {
            point: "Traces the deaths of his older brothers (Henry the Young King 1183, Geoffrey 1186, Richard I 1199 with no legitimate son) creating the 1199 contest with Arthur",
            keywords: ["young king", "1183", "geoffrey", "1186", "richard", "no legitimate son", "arthur"],
          },
        ],
        commonError: "Forgetting Geoffrey's son Arthur or claiming Richard I had a son — Richard died childless, and Geoffrey's death in 1186 left Arthur as John's rival.",
        difficulty: "warmup",
        guideRef: "angevin-inheritance",
        hints: [
          "List Henry II's four sons who grew up in birth order.",
          "Note when each older brother died and who was left to rival John in April 1199.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "king-john-p4-q02",
        question: "Explain why the defeat of John's allies at the Battle of Bouvines (27 July 1214) triggered rebellion in England even though John was not at the battle. (3 marks)",
        marks: 3,
        modelAnswer:
          "Although John himself was campaigning in Poitou — where he retreated at La Roche-aux-Moines — his entire reconquest strategy depended on his allies, Emperor Otto IV and the Count of Flanders, crushing Philip II at Bouvines. For ten years since 1204, John had squeezed English barons through repeated scutage, huge reliefs and fines to finance this grand coalition, so Bouvines meant all that money had been wasted for nothing. Returning home broke and humiliated, John looked weak in front of furious barons who refused to pay another scutage and formally renounced their loyalty in May 1215.",
        markScheme: [
          {
            point: "Clarifies John's role and his allies (John was in Poitou / La Roche-aux-Moines; allies Otto IV and Count of Flanders were beaten)",
            keywords: ["poitou", "otto", "flanders", "roche-aux-moines", "allies", "strategy", "plan"],
          },
          {
            point: "Links defeat to ten years of heavy taxation now completely wasted",
            keywords: ["scutage", "tax", "money", "wasted", "ten years", "1204", "broke"],
          },
          {
            point: "Explains how humiliation and weakness triggered open baronial defiance in May 1215",
            keywords: ["weak", "humiliat", "refused", "may 1215", "renounced", "rebel", "trigger"],
          },
        ],
        commonError: "Writing that John personally fought and lost at Bouvines, instead of explaining how his allies' defeat ruined his finances and authority at home.",
        difficulty: "core",
        guideRef: "losing-normandy",
        hints: [
          "State accurately where John actually was and who fought at Bouvines.",
          "Connect what barons had been *paying* for since 1204 to how weak John looked when he returned empty-handed.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "king-john-p4-q03",
        question: "Explain how the quarrel between King John and Pope Innocent III escalated step by step between 1205 and 1209. (3 marks)",
        marks: 3,
        modelAnswer:
          "The dispute began when Archbishop Hubert Walter died in 1205: Canterbury monks secretly elected one of their own, John backed his own loyal man John de Gray, and Pope Innocent III rejected both by having Stephen Langton elected in Rome and consecrated in 1207. John escalated the clash by refusing to accept Langton and expelling the Canterbury monks, prompting the Pope to place England under an Interdict in March 1208 banning normal church services. When John still refused to yield and instead seized the lands and income of obedient churchmen, Innocent III went further and personally excommunicated John in 1209.",
        markScheme: [
          {
            point: "Explains the 1205–1207 trigger (death of Hubert Walter; rival candidates John de Gray and monks' choice rejected; Innocent III consecrated Stephen Langton in 1207)",
            keywords: ["hubert walter", "de gray", "monks", "langton", "1207", "consecrat"],
          },
          {
            point: "Explains the 1207–1208 escalation (John refused Langton and threw out Canterbury monks → Interdict imposed March 1208)",
            keywords: ["expell", "threw", "refus", "interdict", "1208", "services"],
          },
          {
            point: "Explains the 1209 climax (John defied the Interdict and seized Church lands/income → Pope excommunicated John personally)",
            keywords: ["seized", "income", "excommunicat", "personally", "churchmen", "cut off"],
          },
        ],
        commonError: "Mixing up the order of events — especially thinking John was excommunicated *before* the Interdict, or forgetting the three-way election dispute in 1205.",
        difficulty: "core",
        guideRef: "john-and-the-church",
        hints: [
          "Anchor each step to a year: 1205 (death & three candidates), 1207 (consecration), 1208 (Interdict), 1209 (excommunication).",
          "Show how John's reaction at each stage provoked a tougher punishment from Rome.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "king-john-p4-q04",
        question: "Explain how the “feudal bargain” was supposed to work in medieval England, and why barons felt King John had broken it. (3 marks)",
        marks: 3,
        modelAnswer:
          "Under the feudal bargain, barons held their estates from the king and owed him loyal military service and customary payments, while in return the king owed them protection, fair justice and good lordship. Barons believed John broke his side because he kept taking far more — charging scutage 11 times, demanding enormous reliefs and selling justice — while failing to deliver his duties, losing their Norman estates and treating loyal nobles as enemies through debts and hostages. Once they saw the king himself as a danger, they sought written rules in Magna Carta to restrain him.",
        markScheme: [
          {
            point: "Explains both halves of the feudal bargain (barons owed service/payments; king owed protection, fair justice and good lordship)",
            keywords: ["military service", "protection", "fair justice", "good lordship", "held", "return"],
          },
          {
            point: "Gives concrete evidence of how John broke his side (heavy scutage/reliefs, selling justice, losing Norman lands, debts/hostages)",
            keywords: ["scutage", "relief", "selling justice", "norman", "hostage", "debts", "taking"],
          },
          {
            point: "Explains the political result (barons saw the king as a threat and demanded written rules to bind him)",
            keywords: ["danger", "threat", "bind", "rules", "charter", "magna carta", "trust"],
          },
        ],
        commonError: "Describing only what the barons owed the king, forgetting that medieval kingship was a two-way bargain carrying duties for the monarch too.",
        difficulty: "core",
        guideRef: "john-and-the-barons",
        hints: [
          "A bargain has two sides: list what barons owed the king, then what the king owed barons in return.",
          "Show how John “kept taking but stopped giving” using two specific examples from his reign.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "king-john-p4-q05",
        question: "Explain why the fate of the de Braose family in 1208–1210 was so damaging to King John's relationship with his barons. (3 marks)",
        marks: 3,
        modelAnswer:
          "William de Braose was not an old rebel — he had been one of John's closest royal favourites until they fell out over huge debts in 1208. According to Roger of Wendover, William's wife Matilda refused to hand over her sons as hostages to a king who had murdered his own nephew, and in 1210 Matilda and her eldest son were captured and died in John's prison, probably of starvation. Because even a trusted favourite could be ruined and his family destroyed without lawful trial, other barons drew the chilling lesson that nobody was safe under John.",
        markScheme: [
          {
            point: "Identifies that William de Braose was a former royal favourite ruined over huge debts in 1208",
            keywords: ["favourite", "close", "debt", "1208", "fell out"],
          },
          {
            point: "Describes what happened to Matilda and her eldest son (refused hostages / captured and died in prison in 1210, probably starved)",
            keywords: ["matilda", "hostage", "1210", "prison", "starv", "eldest son", "died"],
          },
          {
            point: "Explains the wider impact on other barons (if a loyal favourite was ruined without trial, nobody was safe)",
            keywords: ["nobody", "safe", "fear", "trial", "lesson", "loyal", "trust"],
          },
        ],
        commonError: "Telling the story of Matilda's death without pointing out *why* it frightened other nobles — William de Braose had been one of John's own favourites.",
        difficulty: "core",
        guideRef: "john-and-the-barons",
        hints: [
          "Highlight who William de Braose had been *before* 1208.",
          "Finish by explaining what lesson loyal barons drew about their own safety.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "king-john-p4-q06",
        question: "Describe two limits of Magna Carta in 1215 that show it did not create modern democracy. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, its main protections such as clause 39 applied only to “free men” — a minority made up mainly of barons, churchmen and townspeople — doing very little for the majority of English people, who were unfree peasants (villeins). Second, it created no elected Parliament or votes for ordinary people and did not even last in 1215, because Pope Innocent III annulled it on 24 August 1215 within ten weeks.",
        markScheme: [
          {
            point: "Identifies the social limit (protected only “free men” — barons, churchmen, townspeople — leaving out the unfree villein/peasant majority)",
            keywords: ["free men", "minority", "villein", "unfree", "peasant", "barons"],
          },
          {
            point: "Identifies a second political or immediate limit (no votes/elected Parliament in 1215, OR annulled by Pope Innocent III within ten weeks / war followed)",
            keywords: ["vote", "parliament", "annul", "pope", "ten weeks", "august", "war"],
          },
        ],
        commonError: "Claiming Magna Carta immediately gave equal rights or the vote to everyone in England — that reads modern democracy back into 1215.",
        difficulty: "warmup",
        guideRef: "magna-carta",
        hints: [
          "Think about *who* was actually protected by the phrase “free man” in clause 39.",
          "Think about what happened to the charter only ten weeks after 15 June 1215, and whether elections existed.",
        ],
        strategy: "Spot the anachronism",
      },
      {
        kind: "written",
        id: "king-john-p4-q07",
        question: "Explain how and why Magna Carta changed between June 1215 and its reissues of 1216, 1217 and 1225. (4 marks)",
        marks: 4,
        modelAnswer:
          "After John died in October 1216 during the First Barons' War, regent William Marshal reissued Magna Carta in 1216 and 1217 in the name of 9-year-old Henry III to persuade rebel barons to abandon Prince Louis of France. To make the charter workable for a royal government, Marshal kept the core legal protections (such as clauses 39 and 40) but dropped the two most restrictive clauses: clause 12 (no scutage without common counsel) and clause 61 (the council of 25 barons). By doing so, Henry III's government showed it accepted being bound by law without tying the king's hands completely. Finally, in 1225 Henry III reissued this modified version freely in return for an agreed tax, making Magna Carta a permanent part of English law.",
        markScheme: [
          {
            point: "Explains the context and aim of the 1216–17 reissues (William Marshal ruling for 9-year-old Henry III to win rebels away from Prince Louis)",
            keywords: ["marshal", "henry iii", "9-year-old", "nine", "louis", "win rebels", "abandon"],
          },
          {
            point: "Identifies what changed AND what stayed (dropped clauses 12 and 61 while keeping core protections like clauses 39 and 40)",
            keywords: ["clause 12", "clause 61", "12 and 61", "dropped", "removed", "39", "40"],
          },
          {
            point: "Explains why those clauses were dropped (to keep the charter acceptable to a king while still binding him to law)",
            keywords: ["workable", "acceptable", "bound by law", "tying", "restrictive", "25 barons"],
          },
          {
            point: "Explains the 1225 turning point (Henry III reissued it in return for a tax and it entered English law)",
            keywords: ["1225", "tax", "english law", "permanent", "return for", "statute"],
          },
        ],
        commonError: "Saying Magna Carta stayed completely identical after 1215, or forgetting to explain *why* William Marshal dropped clauses 12 and 61.",
        difficulty: "core",
        guideRef: "magna-carta",
        hints: [
          "Cover both *how* it changed (which exact clauses were removed vs kept) and *why* William Marshal acted in 1216.",
          "Finish with why the 1225 reissue mattered differently from 1215.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "king-john-p4-q08",
        question:
          "Read this extract:\n\n> “To no one will we sell, to no one deny or delay right or justice.” — Clause 40, Magna Carta, 1215 (modern English translation)\n\nExplain what this clause reveals about King John's rule, and explain why historians still need other evidence to test it. (4 marks)",
        marks: 4,
        modelAnswer:
          "Because charters are written to stop abuses that have been happening, clause 40 reveals a strong baronial grievance: people had been offering John money to have lawsuits heard, decided quickly, or delayed against rivals — making royal justice feel up for sale. Its provenance confirms this reflects direct complaints forced on John at Runnymede in June 1215. However, historians cannot rely on clause 40 alone because it gives no specific named cases and represents the rebel barons' side of a bitter dispute. Cross-referencing with royal parchment rolls is essential, since those government records show both that John took payments for legal favours and that he travelled constantly taking a keen, hard-working interest in royal courts.",
        markScheme: [
          {
            point: "Infers what the clause reveals about John's rule (selling justice: people paid to have cases heard, sped up, or delayed for rivals)",
            keywords: ["pay", "paid", "selling justice", "cases", "lawsuit", "speed", "quickly", "rivals"],
          },
          {
            point: "Uses provenance to explain its value (drawn from rebel barons' demands at Runnymede in 1215)",
            keywords: ["barons", "runnymede", "demands", "grievance", "rebel", "forced"],
          },
          {
            point: "Identifies limitations (one-sided / names no specific cases or frequency)",
            keywords: ["one-sided", "specific", "cases", "alone", "barons' side", "dispute"],
          },
          {
            point: "Explains the need to cross-reference with government parchment rolls (which show both payments and energetic administration of justice)",
            keywords: ["cross-referenc", "rolls", "records", "government", "travelled", "hard-working", "both"],
          },
        ],
        commonError: "Simply repeating the words of clause 40 in modern English without inferring the real complaint behind it or explaining why cross-referencing is needed.",
        difficulty: "challenge",
        guideRef: "magna-carta",
        hints: [
          "Ask: why would barons demand a written promise not to *sell* or *delay* justice?",
          "Remember that Magna Carta shows the rebels' complaints — what other records from John's own reign can test how royal justice actually worked?",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "written",
        id: "king-john-p4-q09",
        question: "Explain how Magna Carta's ideas were reused in later centuries to limit the power of rulers. Give at least two specific examples from different periods. (4 marks)",
        marks: 4,
        modelAnswer:
          "Because the 1225 reissue became permanent English law (with three clauses still in force today), later generations could appeal to Magna Carta whenever rulers threatened to act above the law. In medieval England, the principle of consent to taxation from clause 12 helped Parliament grow as kings had to ask councils for taxes. In the 1600s, English lawyers cited Magna Carta — for example in the 1628 Petition of Right — to challenge Charles I over unlawful taxation and imprisonment. Beyond Britain, the 1791 US Bill of Rights echoed clause 39's guarantee against losing liberty without lawful judgement, while in 1948 Eleanor Roosevelt hoped the UN Universal Declaration of Human Rights would become “the international Magna Carta for all men everywhere”.",
        markScheme: [
          {
            point: "Explains the foundation enabling reuse (1225 version became English law, embedding the principle that rulers are under the law)",
            keywords: ["1225", "law", "under the law", "three clauses", "appeal", "principle"],
          },
          {
            point: "Gives a first specific later example with accurate detail (e.g. Parliament growing from tax consent OR 1600s lawyers challenging Charles I / 1628 Petition of Right)",
            keywords: ["parliament", "charles i", "1600", "1628", "petition of right", "consent"],
          },
          {
            point: "Gives a second specific example from a different period (e.g. 1791 US Bill of Rights echoing clause 39, OR 1948 UN Universal Declaration / Eleanor Roosevelt, OR Singapore Constitution Article 9)",
            keywords: ["bill of rights", "1791", "1948", "human rights", "roosevelt", "singapore", "article 9"],
          },
          {
            point: "Links the examples clearly to limiting rulers' power (fair trial / rule of law / consent to taxes)",
            keywords: ["limit", "rule of law", "liberty", "imprisonment", "clause 39", "clause 12", "unlawful"],
          },
        ],
        commonError: "Mentioning only vague phrases like “it gave people rights later” without naming concrete historical documents, monarchs, or dates from different periods.",
        difficulty: "challenge",
        guideRef: "johns-reputation",
        hints: [
          "Start by noting why people after 1225 could legally quote Magna Carta at all.",
          "Pick examples from at least two different eras — e.g. medieval Parliament, 1600s England (Charles I), 1791 (US Bill of Rights), or 1948 (UN Human Rights).",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "king-john-p4-q10",
        question: "Term 1 enquiry: “King John lost power mainly because of his own character rather than bad luck or strong enemies.” How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "There is a strong case that John's own character drove his loss of power. His distrust of his own nobles, harsh treatment of prisoners after Mirebeau, suspected involvement in Arthur's disappearance in 1203 and leaving Normandy in December 1203 made Norman lords abandon him to Philip II in 1204. In England, taking barons' sons as hostages, weaponising debts and allowing Matilda de Braose and her son to die in prison in 1210 shattered the feudal trust a medieval king needed. However, strong enemies and inherited problems also mattered hugely. Richard I's Third Crusade and 150,000-mark ransom left the Crown short of money and created a disputed succession in 1199; John then faced a rich, brilliant opponent in Philip II and one of the most powerful medieval Popes, Innocent III. Nor was John simply inept: surviving parchment rolls show an able, hard-working ruler, and making England a papal fief in May 1213 was a shrewd political move that turned Innocent III into his ally. These factors linked closely: inherited debts and Philip's strength forced John to raise heavy taxes such as scutage 11 times, yet earlier kings had taxed hard without losing their realm. Overall, I largely agree with the statement: tough circumstances and Philip II's skill created the crisis, especially at Bouvines in July 1214, but John's own cruelty, suspicion and broken trust were decisive because they turned heavy taxation into rebellion and Magna Carta in June 1215.",
        markScheme: [
          {
            point: "Explains how John's character/mistakes cost him power in France or England (distrust, Arthur, leaving Normandy 1203, hostages, debts, de Braose)",
            keywords: ["distrust", "arthur", "braose", "hostage", "cruel", "mirebeau", "1203"],
          },
          {
            point: "Explains the role of inherited problems and bad luck (Richard I's crusade, 150,000-mark ransom, empty treasury, disputed succession)",
            keywords: ["richard", "ransom", "150,000", "150000", "crusade", "disputed", "inherited"],
          },
          {
            point: "Explains the role of strong enemies (Philip II's wealth/skill and Pope Innocent III)",
            keywords: ["philip", "innocent", "pope", "brilliant", "rich", "wealth"],
          },
          {
            point: "Acknowledges John's political/administrative ability as nuance (parchment rolls, efficient administration, or shrewd 1213 papal fief move)",
            keywords: ["rolls", "records", "able", "hard-working", "1213", "papal fief", "shrewd"],
          },
          {
            point: "Links factors together (e.g. inherited debt + Philip's strength drove heavy scutage, while distrust/cruelty turned pressure into rebellion)",
            keywords: ["linked", "because", "turned", "scutage", "bouvines", "earlier kings", "combined"],
          },
          {
            point: "Reaches a clear, substantiated judgement on “how far” with accurate chronology across the reign",
            keywords: ["largely agree", "partly agree", "overall", "decisive", "disagree", "1204", "1215"],
          },
        ],
        commonError: "Writing a one-sided essay that blames only John's personality without weighing Richard I's debts, Philip II's strength, or linking how external pressure interacted with John's character.",
        difficulty: "challenge",
        guideRef: "johns-reputation",
        hints: [
          "Weigh at least three strands: John's character/mistakes, inherited problems/strong enemies (Richard's ransom, Philip II, Innocent III), and John's real abilities.",
          "Show how the factors *linked* — why did heavy taxes lead to rebellion under John when Henry II and Richard I avoided it?",
          "End with a clear judgement answering “how far do you agree?”.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
];
