import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ======================================================================
  {
    id: "william-i-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "william-i-p3-q01",
        question: "Describe two different rules or customs that could help decide who became King of England in 1066. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, being elected by the Witan — England's council of leading nobles and churchmen — was an established way of choosing a king, which was how Harold Godwinson gained the throne on 6 January 1066.\n\nSecond, royal blood mattered: being the dead king's closest male relative gave a strong claim, as with Edward the Confessor's teenage great-nephew Edgar Ætheling. A dying king's wishes, a sworn oath on holy relics, or having an army could also be appealed to.",
        markScheme: [
          {
            point: "Describes a first custom/criterion (e.g. election by the Witan, royal blood, dying king's wishes, sworn oath)",
            keywords: ["witan", "chosen", "elected", "council", "blood", "relative", "deathbed", "wishes", "oath", "promise"],
          },
          {
            point: "Describes a second distinct custom/criterion with supporting detail or claimant example",
            keywords: ["edgar", "harold", "william", "great-nephew", "holy relics", "army", "second", "another"],
          },
        ],
        commonError: "Writing that England had a single fixed law giving the crown automatically to the eldest son — there was no fixed rule in 1066.",
        difficulty: "warmup",
        guideRef: "succession-crisis-1066",
        hints: ["Think of why four different men could all argue they had a right to the crown: blood, the Witan, a dying king's grant, or an oath."],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "william-i-p3-q02",
        question: "Explain why historians find it difficult to be certain about William of Normandy's claim to the English throne. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, our main evidence for William's claim — Edward the Confessor's alleged promise in 1051 and Harold's oath on holy relics in 1064 — comes almost entirely from Norman sources, such as William of Poitiers and the Bayeux Tapestry.\n\nSecond, those Norman sources were produced after William had already won the Conquest, by writers and patrons who had a strong motive to make Harold look like an oath-breaker and justify William's invasion.\n\nThird, English sources tell a very different story: the Anglo-Saxon Chronicle stresses that the dying Edward granted the kingdom to Harold and that the Witan chose him, without backing William's account. Although English sources do not deny Harold visited Normandy, we cannot verify what words were actually spoken.\n\nFinally, because England had no fixed law of succession, even if Edward had made an earlier promise in 1051, historians cannot be sure it outweighed a deathbed grant or election by the Witan.",
        markScheme: [
          {
            point: "Identifies the key pieces of William's claim (1051 promise, 1064 oath) and that they rely on Norman sources",
            keywords: ["1051", "promise", "1064", "oath", "norman sources", "poitiers", "tapestry"],
          },
          {
            point: "Explains the provenance problem (written after 1066 by William's supporters to justify the invasion)",
            keywords: ["after", "supporters", "justify", "motive", "winners", "oath-breaker", "biased"],
          },
          {
            point: "Contrasts with English sources (Anglo-Saxon Chronicle stresses Edward's deathbed grant and the Witan)",
            keywords: ["english sources", "chronicle", "witan", "deathbed", "granted", "different"],
          },
          {
            point: "Notes the wider uncertainty (cannot verify exact terms, or no fixed rule on whether a promise beat the Witan)",
            keywords: ["no fixed", "cannot", "uncertain", "disputed", "outweighed", "verify"],
          },
        ],
        commonError: "Simply dismissing William's claim as a complete lie instead of explaining *why* the competing evidence makes it uncertain.",
        difficulty: "core",
        guideRef: "succession-crisis-1066",
        hints: [
          "Name the two key events William pointed to: what happened in 1051 and 1064?",
          "Use NOP: *who* wrote about those events, *when*, and *why*?",
          "Contrast that with what English sources such as the Anglo-Saxon Chronicle emphasise.",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "william-i-p3-q03",
        question: "Explain how the battles in the north in September 1066 affected Harold's position before the Battle of Hastings. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, at the Battle of Gate Fulford on 20 September, Harald Hardrada and Tostig defeated the northern earls Edwin and Morcar near York. That badly weakened the northern forces, so Edwin and Morcar's men did not join Harold later at Hastings.\n\nSecond, Harold had to march rapidly about 200 miles north to surprise and kill Hardrada and Tostig at Stamford Bridge on 25 September. Although this was a brilliant victory, it cost him experienced fighters and left his remaining army exhausted.\n\nThird, being drawn roughly 250 miles away into Yorkshire meant the south coast stood completely empty (his southern army having gone home on 8 September) when the wind let William cross and land unopposed at Pevensey on 28 September, forcing Harold to race back south in under three weeks.",
        markScheme: [
          {
            point: "Gate Fulford (20 Sept) battered Edwin and Morcar's forces so northern troops were missing at Hastings",
            keywords: ["fulford", "20 september", "edwin", "morcar", "weakened", "northern"],
          },
          {
            point: "Stamford Bridge (25 Sept) and the rapid march north drained Harold's troops and energy",
            keywords: ["stamford", "25 september", "marched", "200 miles", "exhausted", "tired", "cost"],
          },
          {
            point: "Being in Yorkshire left the south coast undefended when William landed at Pevensey (28 Sept), forcing a rushed march south",
            keywords: ["pevensey", "28 september", "unopposed", "south coast", "250 miles", "rushed", "empty"],
          },
        ],
        commonError: "Confusing Gate Fulford with Stamford Bridge, or claiming Harold lost in the north — he won at Stamford Bridge, which is why its strategic cost is so striking.",
        difficulty: "core",
        guideRef: "battles-of-1066",
        hints: [
          "Cover both northern battles with their dates: 20 September and 25 September.",
          "Think about *manpower* (what happened to Edwin and Morcar's troops?) and *fatigue* (how far did Harold march?).",
          "Connect Stamford Bridge to what happened on the south coast three days later.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "william-i-p3-q04",
        question: "Explain how the English shield wall worked at Hastings and why it eventually broke. (4 marks)",
        marks: 4,
        modelAnswer:
          "Harold positioned his army on foot in a tight shield wall along the top of Senlac ridge, about seven miles from Hastings, with overlapping shields and professional housecarls wielding two-handed axes alongside part-time soldiers of the fyrd. Because William's infantry and mounted knights had to attack uphill, the wall held firm for hours.\n\nHowever, the wall slowly weakened because William's mixed army attacked it in several ways, and the English had very few archers to shoot back against the Norman arrows.\n\nThe crucial breakdown came when some English troops broke ranks to chase retreating Normans down the slope and were cut down by cavalry. Norman writers say William then used feigned retreats — pretending to flee — to lure even more men off the ridge, thinning the line until it could not be rebuilt.\n\nFinally, late in the day Harold's brothers Gyrth and Leofwine were killed, followed by Harold himself. With no royal leader left on the hill, the remaining wall collapsed.",
        markScheme: [
          {
            point: "Explains how the shield wall worked (overlapping shields on foot along Senlac ridge; housecarls and fyrd forcing uphill attacks)",
            keywords: ["overlapping", "senlac", "ridge", "uphill", "housecarls", "axes", "fyrd", "on foot"],
          },
          {
            point: "Explains pressure from Norman mixed forces (archers, cavalry, infantry; English had few archers to reply)",
            keywords: ["archers", "arrows", "few archers", "cavalry", "mixed", "knights"],
          },
          {
            point: "Explains breaking ranks and feigned retreats luring English soldiers downhill to be surrounded",
            keywords: ["broke ranks", "chased", "downhill", "feigned", "retreat", "pretending", "thinned"],
          },
          {
            point: "Explains the final collapse (deaths of Gyrth, Leofwine and Harold leaving no leader to rally round)",
            keywords: ["gyrth", "leofwine", "harold", "killed", "died", "leader", "collapsed"],
          },
        ],
        commonError: "Describing the shield wall only as a weak formation — it actually held for hours until discipline broke and key leaders fell.",
        difficulty: "core",
        guideRef: "battles-of-1066",
        hints: [
          "Split your answer in two: first how the wall was built and why the hill helped it hold; then why it broke.",
          "Include specific troop types: housecarls, fyrd, Norman archers and mounted knights.",
          "Explain both tactical breakdown (chasing downhill / feigned retreats) and leadership loss late in the day.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "william-i-p3-q05",
        question: "“Luck was the main reason William won the Battle of Hastings.” How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "There is a strong argument that luck played a huge role. Nobody controlled the weather: contrary winds kept William in port through August and September, while Harold's southern army had to go home on 8 September when supplies ran out. Just as William finally crossed on 27–28 September, Harald Hardrada's invasion had drawn Harold about 250 miles away to Yorkshire, letting William land unopposed at Pevensey. Harold's death late in the afternoon was another decisive stroke of fortune.\n\nHowever, luck alone could not have conquered England without William's preparation and leadership. He built and gathered a fleet of perhaps 700 ships capable of transporting horses, won Pope Alexander II's papal banner to recruit knights from beyond Normandy, and brought a balanced force of archers, infantry and cavalry. During the battle he kept his nerve by lifting his helmet to halt a panic and used feigned retreats to break the ridge.\n\nHarold's own choices also mattered: he decided to fight on 14 October with a tired army rather than waiting for reinforcements, and his men broke ranks downhill.\n\nThese factors worked together: luck opened a rare window of opportunity while Harold was in the north, yet only William's preparation and command allowed him to keep his army fed during the delay and defeat a stubborn shield wall on a hill.\n\nOverall, I only partly agree. Luck created the crucial opportunity that made victory possible, so it was indispensable — but William's preparation and leadership were just as vital in turning good fortune into conquest.",
        markScheme: [
          {
            point: "Argues for luck with specific evidence (wind, 8 September disbanding, Hardrada's timing, unopposed landing, Harold's death)",
            keywords: ["wind", "8 september", "hardrada", "unopposed", "pevensey", "harold's death", "250 miles"],
          },
          {
            point: "Argues against / examines William's preparation and leadership (fleet, horses, Pope/banner, mixed army, helmet, feigned retreats)",
            keywords: ["fleet", "700", "horses", "pope", "banner", "archers", "cavalry", "helmet", "feigned"],
          },
          {
            point: "Considers Harold's decisions/problems (exhausted march, fought without waiting, few archers, broke ranks)",
            keywords: ["tired", "exhausted", "waiting", "reinforcements", "broke ranks", "14 october"],
          },
          {
            point: "Links the factors (luck gave the opening, preparation and leadership exploited it)",
            keywords: ["linked", "together", "opportunity", "exploit", "without", "turned"],
          },
          {
            point: "Reaches a clear, supported judgement on 'how far'",
            keywords: ["overall", "partly agree", "disagree", "mostly", "therefore", "judgement"],
          },
        ],
        commonError: "Agreeing 100% or disagreeing 100% without showing how luck and William's skill depended on each other.",
        difficulty: "challenge",
        guideRef: "why-william-won",
        hints: [
          "Paragraph 1: build the strongest possible case for *luck* using exact dates and events.",
          "Paragraph 2: build the counter-case — what did *William* do before and during the battle, and what choices did *Harold* make?",
          "Paragraph 3: show how luck and preparation *linked* (could luck alone have won if William had no fleet or cavalry?).",
          "Finish with a clear “Overall, I partly / mostly agree because…” judgement.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "william-i-p3-q06",
        question: "Describe the two main parts of a motte-and-bailey castle and what each was used for. (2 marks)",
        marks: 2,
        modelAnswer:
          "The motte was a tall, steep earth mound topped by a wooden tower (keep); it gave Norman soldiers a high lookout over the town and roads and served as a strong final refuge if attackers broke in.\n\nThe bailey was a large yard beside the mound, enclosed by a wooden palisade fence and ditch; it housed the hall, stables, soldiers, horses and supplies for the garrison.",
        markScheme: [
          {
            point: "Describes the motte (earth mound with wooden tower/keep on top) and its defensive/lookout role",
            keywords: ["motte", "mound", "earth", "tower", "keep", "lookout", "refuge", "high"],
          },
          {
            point: "Describes the bailey (fenced yard/palisade beside the mound) and its practical role (soldiers, horses, stables, hall, stores)",
            keywords: ["bailey", "yard", "palisade", "fence", "horses", "stables", "stores", "supplies", "hall"],
          },
        ],
        commonError: "Mixing up the motte (mound) and the bailey (yard), or naming the parts without saying what each was used for.",
        difficulty: "warmup",
        guideRef: "securing-control",
        hints: ["Remember both parts from the castle diagram: mound + wooden tower on one side, fenced yard on the other."],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "william-i-p3-q07",
        question: "Explain why the northern rebellion of 1069 was a particularly serious threat to William's rule. (4 marks)",
        marks: 4,
        modelAnswer:
          "First, the uprising was widespread and militarily effective: rebels rose in both Durham and York, killed Norman garrisons and even captured York's castles, showing that castles alone could not stop a determined revolt.\n\nSecond, the rebels were joined by Edgar Ætheling, Edward the Confessor's great-nephew. Having an English prince with the closest royal blood claim gave the rising a credible alternative king to rally around.\n\nThird, a Danish fleet arrived to back the rebels. Foreign military support from Scandinavia turned a regional rising into a potential invasion that could undo William's conquest from the north.\n\nTogether, local fury, an English royal claimant and foreign naval power posed a far greater danger than earlier isolated revolts such as Exeter in 1068 — which explains why William responded with the extreme violence of the Harrying of the North in 1069–70.",
        markScheme: [
          {
            point: "Scale and military success: Durham and York rose, killed Norman garrisons and captured York's castles",
            keywords: ["durham", "york", "garrisons", "killed", "castles", "captured"],
          },
          {
            point: "Political threat: Edgar Ætheling joined, giving rebels a legitimate English blood claimant",
            keywords: ["edgar", "blood", "claimant", "prince", "alternative", "heir"],
          },
          {
            point: "Foreign intervention: arrival of a Danish fleet turned the revolt into an invasion threat",
            keywords: ["danish", "danes", "fleet", "denmark", "foreign", "invasion"],
          },
          {
            point: "Explains combined danger / comparison with earlier revolts or link to the Harrying",
            keywords: ["combined", "together", "exeter", "greater", "harrying", "because", "so"],
          },
        ],
        commonError: "Describing the Harrying of the North in detail instead of explaining *why* the 1069 rebellion itself was so dangerous.",
        difficulty: "core",
        guideRef: "securing-control",
        hints: [
          "What happened to the Norman soldiers and castles in Durham and York in 1069?",
          "Which English royal claimant joined the rebels — and why did his presence matter?",
          "Which foreign power sent a fleet to help, and how did all three elements combine?",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "william-i-p3-q08",
        question: "Explain why the Oath of Salisbury (1086) strengthened William's hold over England. (3 marks)",
        marks: 3,
        modelAnswer:
          "Under the feudal pyramid, knights normally received their manors from a baron (tenant-in-chief) and swore an oath of fealty to him. That created a dangerous weak spot for the king: if a great baron chose to rebel, his knights might feel bound to follow their immediate lord rather than the crown.\n\nAt Salisbury in 1086, William solved this problem by gathering major landholders from across England and making them swear loyalty directly to him personally.\n\nThis meant every major landholder's first duty was to the king above any baron, making baronial rebellion far harder and tying the entire hierarchy directly to William — the same year that the Domesday survey put all landholding on official written record.",
        markScheme: [
          {
            point: "Explains the weakness in the feudal chain (knights/sub-tenants owed loyalty to their baron, who might rebel)",
            keywords: ["baron", "lord", "chain", "pyramid", "rebel", "fealty", "weak"],
          },
          {
            point: "Explains what happened at Salisbury (major landholders swore loyalty directly to William himself)",
            keywords: ["directly", "major landholders", "landholders", "swore", "loyalty", "himself"],
          },
          {
            point: "Explains the impact (first duty was to the king, deterring rebellion; reinforced Domesday in the same year)",
            keywords: ["first", "harder", "rebellion", "domesday", "control", "above", "so"],
          },
        ],
        commonError: "Confusing the Oath of Salisbury (1086) with Harold's alleged oath to William in Normandy (1064).",
        difficulty: "core",
        guideRef: "feudal-system-domesday",
        hints: [
          "Think about the built-in danger of a feudal pyramid: who did knights normally swear fealty to?",
          "What changed when major landholders swore loyalty *directly* to William in 1086?",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "william-i-p3-q09",
        question: "Explain how the Norman Conquest changed the languages used in England, and what stayed the same. (4 marks)",
        marks: 4,
        modelAnswer:
          "At the top of society, the Conquest brought dramatic linguistic change. Norman French became the spoken language of the king, the royal court and the new Norman barons.\n\nOfficial writing changed too: within a few years of 1066, Latin replaced Old English as the language of government documents and royal records.\n\nHowever, there was strong continuity among ordinary people. The vast majority of England's population remained English peasants and townspeople, so English continued to be spoken every day across the country.\n\nOver time, the two worlds blended: English absorbed thousands of Norman French words — especially for food served to lords (such as *beef*, *pork* and *mutton*) and law or rule (*court*, *justice*, *prison*) — while keeping Old English words for farm animals (*cow*, *pig*, *sheep*).",
        markScheme: [
          {
            point: "Change at court: Norman French became the spoken language of the king and nobility",
            keywords: ["norman french", "french", "court", "nobles", "lords", "spoken"],
          },
          {
            point: "Change in official writing: Latin replaced English in government documents",
            keywords: ["latin", "replaced", "documents", "government", "writing", "records"],
          },
          {
            point: "Continuity: most ordinary people continued speaking English every day",
            keywords: ["most people", "ordinary", "peasants", "continued", "still spoke", "everyday"],
          },
          {
            point: "Explains how English absorbed French words alongside Old English pairs (e.g. beef/cow, pork/pig, mutton/sheep, court/justice)",
            keywords: ["beef", "pork", "mutton", "cow", "pig", "sheep", "court", "justice", "prison", "absorbed"],
          },
        ],
        commonError: "Claiming that William banned the English language or forced peasants to speak French.",
        difficulty: "core",
        guideRef: "impact-of-the-conquest",
        hints: [
          "Think about *three* levels: what was spoken at court, what was written in government documents, and what ordinary villagers spoke.",
          "Include specific examples of French words that entered English alongside Old English animal names.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "william-i-p3-q10",
        question: "“For ordinary English people, the Norman Conquest changed very little.” How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "There is much evidence supporting this view for the majority of peasants in southern and central England. Most people were villeins whose daily routine of farming strips of land, ploughing, harvesting and owing labour to a manor lord carried on much as before — simply under a new, French-speaking lord.\n\nWider everyday structures stayed familiar too. Ordinary villagers still spoke English, worshipped in the same Catholic parish churches with the same festivals, used silver pennies, and lived within the Anglo-Saxon system of shires, sheriffs, local courts and the geld tax.\n\nHowever, the Conquest still brought real and painful changes for ordinary people. Many were forced to provide labour to build hundreds of motte-and-bailey castles that towered over their towns, and some Norman lords imposed heavier demands.\n\nWilliam's new Forest law — such as in the New Forest around 1079 — reserved huge areas for royal hunting and imposed harsh punishments on villagers for hunting deer or even gathering wood. One gradual social shift was that slavery slowly declined in the decades after 1066.\n\nMost dramatically, the statement completely fails to fit northern England: during the Harrying of the North (1069–70), William's soldiers destroyed villages, crops, animals and ploughs across Yorkshire, causing devastating famine and leaving many villages recorded as “waste” in Domesday Book in 1086.\n\nOverall, I partly agree. Compared with the English nobility — who lost almost everything — most peasants saw strong continuity in how they farmed, spoke and worshipped. Yet “very little” goes too far: castles, Forest law, heavier demands and above all the catastrophe of the Harrying show that ordinary people could still feel Norman power harshly, depending on where they lived.",
        markScheme: [
          {
            point: "Continuity in peasant life: farming strips, village cycle, working for a lord much as before",
            keywords: ["villeins", "farming", "strips", "villages", "harvest", "carried on", "as before"],
          },
          {
            point: "Continuity in language, faith or local government (English speech, Catholic parishes, shires, sheriffs, coins, geld)",
            keywords: ["spoke english", "catholic", "parish", "shires", "sheriffs", "pennies", "geld", "courts"],
          },
          {
            point: "Change for ordinary people: forced castle labour, new French-speaking lords, heavier demands or slow decline of slavery",
            keywords: ["forced", "labour", "castles", "new lords", "heavier", "slavery", "declined"],
          },
          {
            point: "Change via Forest law (New Forest c. 1079, harsh punishments for hunting or taking wood)",
            keywords: ["forest law", "new forest", "hunting", "poaching", "wood", "harsh punishments"],
          },
          {
            point: "Regional exception: Harrying of the North (1069–70) caused famine in Yorkshire, still 'waste' in 1086",
            keywords: ["harrying", "yorkshire", "famine", "starved", "waste", "1069", "crops"],
          },
          {
            point: "Reaches a nuanced judgement distinguishing extent and region (e.g. much continuity in south vs disaster in north)",
            keywords: ["overall", "partly agree", "depends", "where", "however", "too far", "judgement"],
          },
        ],
        commonError: "Arguing that nothing changed for peasants at all — forgetting Forest law, forced castle labour and the Harrying of the North in Yorkshire.",
        difficulty: "challenge",
        guideRef: "impact-of-the-conquest",
        hints: [
          "Start by listing what stayed the same for most villeins: farming, speech, faith and local government.",
          "Now test the statement against counter-evidence: castles, Forest law and the gradual decline of slavery.",
          "Don't forget regional differences — would a peasant in Yorkshire in 1070 agree that “very little” changed?",
          "Finish with a balanced judgement explaining *how far* you agree and *why*.",
        ],
        strategy: "Look for change AND continuity",
      },
    ],
  },
  // ======================================================================
  {
    id: "william-i-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "william-i-p4-q01",
        question: "Explain how Harold Godwinson's quarrel with his brother Tostig helped weaken Harold in 1066. (3 marks)",
        marks: 3,
        modelAnswer:
          "In 1065, a Northumbrian rebellion drove Tostig out of his earldom of Northumbria, and Harold chose not to back his brother, leaving Tostig exiled and bitter.\n\nDetermined to win back his power, Tostig sought foreign allies and joined Harald Hardrada, King of Norway, in invading northern England in September 1066.\n\nTheir combined army defeated the northern earls Edwin and Morcar at Gate Fulford (20 September), forcing Harold to march roughly 200 miles north to defeat and kill Hardrada and Tostig at Stamford Bridge (25 September). That northern campaign drained Harold's army and left the south coast undefended when William landed at Pevensey three days later.",
        markScheme: [
          {
            point: "Explains the origin of the quarrel (1065 Northumbrian rebellion; Tostig exiled; Harold did not back him)",
            keywords: ["1065", "northumbria", "rebellion", "exiled", "did not back", "driven out"],
          },
          {
            point: "Explains Tostig's alliance with Harald Hardrada in invading the north in September 1066",
            keywords: ["hardrada", "norway", "allies", "foreign", "invaded", "september"],
          },
          {
            point: "Explains how this weakened Harold (Fulford/Stamford Bridge drew him north, tired his army and left the south open for William)",
            keywords: ["fulford", "stamford", "200 miles", "tired", "exhausted", "pevensey", "undefended", "south"],
          },
        ],
        commonError: "Confusing Tostig with Gyrth and Leofwine — Tostig fought *against* Harold at Stamford Bridge, whereas Gyrth and Leofwine fought *for* Harold at Hastings.",
        difficulty: "core",
        guideRef: "succession-crisis-1066",
        hints: [
          "Go back one year before Hastings: what happened to Tostig in Northumbria in 1065?",
          "Trace the chain from Tostig's exile → his Viking ally → what Harold had to do in September 1066.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "william-i-p4-q02",
        question: "Describe two differences between the housecarls and the fyrd in Harold's army in 1066. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, housecarls were full-time, professional warriors who served in the household of the king or an earl, whereas the fyrd were part-time soldiers called up temporarily from the shires when needed.\n\nSecond, housecarls were heavily armed, elite fighters famous for their two-handed axes and discipline at the core of the shield wall, whereas the fyrd were less trained and more likely to run out of supplies (as on 8 September) or break ranks to chase retreating Normans downhill.",
        markScheme: [
          {
            point: "Contrasts professional full-time status of housecarls with part-time shire service of the fyrd",
            keywords: ["professional", "full-time", "household", "part-time", "shires", "called up"],
          },
          {
            point: "Contrasts equipment, training or discipline (two-handed axes / core of wall vs less trained / broke ranks / sent home for supplies)",
            keywords: ["axes", "two-handed", "well-armed", "elite", "discipline", "broke ranks", "supplies"],
          },
        ],
        commonError: "Swapping the two terms round, or describing housecarls as Norman knights on horseback.",
        difficulty: "warmup",
        guideRef: "battles-of-1066",
        hints: ["Compare how full-time each group was, and compare their weapons or battlefield discipline."],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "william-i-p4-q03",
        question:
          "Read this extract from the *Anglo-Saxon Chronicle* (1066):\n\n> “Earl Harold succeeded to the kingdom of England, as the king had granted it to him, and as he had been chosen for it.”\n\nCompare how this English chronicle and the Bayeux Tapestry present Harold's kingship, and explain why they differ. (4 marks)",
        marks: 4,
        modelAnswer:
          "The *Anglo-Saxon Chronicle* presents Harold as a completely lawful English king, stressing two traditional bases of legitimacy: Edward the Confessor's deathbed grant and being chosen by the Witan.\n\nBy contrast, the Bayeux Tapestry presents Harold as a guilty oath-breaker. It carefully puts three scenes in sequence — Harold swearing on holy relics in Normandy, taking the English crown, and then being killed at Hastings — so his defeat looks like God's just punishment.\n\nThey differ because of their origin and purpose. The Chronicle was written by English monks who accepted English customs of succession and viewed Harold as their legitimate ruler.\n\nThe Tapestry, on the other hand, was probably made in the 1070s for Bishop Odo of Bayeux, William's half-brother, so its purpose was to tell the Norman winners' story and justify William's invasion.",
        markScheme: [
          {
            point: "Explains the Chronicle's presentation of Harold (lawful king via Edward's deathbed grant and Witan's choice)",
            keywords: ["lawful", "rightful", "legitimate", "deathbed", "witan", "edward"],
          },
          {
            point: "Explains the Bayeux Tapestry's presentation of Harold (oath on holy relics, broken oath, death as God's punishment)",
            keywords: ["oath", "relics", "oath-breaker", "god", "punishment", "sequence", "killed"],
          },
          {
            point: "Explains the provenance of the Chronicle (written by English monks reflecting the English viewpoint)",
            keywords: ["monks", "english", "customs", "origin", "perspective", "viewpoint"],
          },
          {
            point: "Explains the provenance and purpose of the Tapestry (1070s, Bishop Odo, William's half-brother, justifying Norman victory)",
            keywords: ["odo", "1070s", "half-brother", "norman", "winners", "justify", "purpose"],
          },
        ],
        commonError: "Copying out the Chronicle quote without explaining what it implies, or forgetting to explain *why* the two sources differ using provenance (NOP).",
        difficulty: "challenge",
        guideRef: "battles-of-1066",
        hints: [
          "First explain the Chronicle's view: what two reasons does it give to make Harold look rightful?",
          "Next explain the Bayeux Tapestry's story arc: oath → crown → death.",
          "Finally use NOP (Origin and Purpose): who created each source, when, and what did they want people to believe?",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "william-i-p4-q04",
        question: "Explain how William's leadership during the Battle of Hastings helped turn a close battle into victory. (3 marks)",
        marks: 3,
        modelAnswer:
          "First, William prevented disaster at a critical moment when a rumour spread that he had been killed and part of his army started to flee. He pushed back his helmet to show his face, restoring order and stopping a rout.\n\nSecond, after seeing English soldiers cut down when they chased retreating Normans downhill, William adapted his tactics: Norman writers say he used feigned retreats — ordering knights to pretend to flee — to lure more English troops out of the shield wall.\n\nThird, he showed persistence and tactical control all day, coordinating archers, foot soldiers and mounted cavalry against the ridge until the shield wall gradually thinned and Harold fell.",
        markScheme: [
          {
            point: "Stopped panic by lifting/pushing back his helmet when a rumour spread that he was dead",
            keywords: ["rumour", "dead", "helmet", "face", "panic", "flee", "alive"],
          },
          {
            point: "Used feigned retreats to draw English troops off the ridge and break up the shield wall",
            keywords: ["feigned", "retreat", "pretend", "lure", "downhill", "shield wall", "draw"],
          },
          {
            point: "Coordinated his mixed army (archers, infantry, cavalry) persistently across a long day of fighting",
            keywords: ["archers", "cavalry", "infantry", "mixed", "all day", "thinned", "control", "coordinated"],
          },
        ],
        commonError: "Writing about building ships or winning the Pope's banner — those were pre-battle *preparations*, not leadership *during* the battle.",
        difficulty: "core",
        guideRef: "why-william-won",
        hints: [
          "Focus strictly on 14 October itself — leave out summer preparations like the fleet and papal banner.",
          "Think of three leadership actions on the battlefield: stopping a rumour, adapting tactics, and coordinating mixed troops all day.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "william-i-p4-q05",
        question: "Explain why Harold's decision to march straight to Hastings in October 1066 is debated by historians. (4 marks)",
        marks: 4,
        modelAnswer:
          "On one side, many historians criticise Harold's rush as a costly mistake. His men had just marched roughly 200 miles to Yorkshire, fought hard at Stamford Bridge on 25 September and hurried about 250 miles back south, leaving them worn out.\n\nBy fighting on 14 October instead of waiting in London, Harold went into battle short of troops: the northern earls' battered armies did not arrive, and additional southern levies had not yet gathered.\n\nOn the other side, historians point out understandable reasons for his gamble. William's army was raiding and burning the Sussex countryside — part of Harold's own earldom of Wessex — which humiliated Harold as a king unable to protect his people.\n\nFurthermore, a rapid surprise march had just worked brilliantly at Stamford Bridge less than three weeks earlier, so Harold may reasonably have hoped to catch William off guard or bottle him up on the coast before he could grow stronger.",
        markScheme: [
          {
            point: "Criticism 1: his army was exhausted after the northern marches and Stamford Bridge",
            keywords: ["exhausted", "tired", "worn out", "200 miles", "250 miles", "stamford", "marched"],
          },
          {
            point: "Criticism 2: he fought without waiting for more men / northern forces battered at Fulford",
            keywords: ["wait", "reinforcements", "more men", "short", "fulford", "edwin", "morcar", "14 october"],
          },
          {
            point: "Defence 1: William was raiding Harold's own Sussex / Wessex lands around Hastings",
            keywords: ["plundering", "raiding", "ravaging", "sussex", "own lands", "wessex", "protect"],
          },
          {
            point: "Defence 2: a fast surprise attack had just succeeded at Stamford Bridge, so he hoped to surprise William too",
            keywords: ["surprise", "worked", "off guard", "gamble", "understandable", "bottle"],
          },
        ],
        commonError: "Giving only one side — saying Harold was simply foolish without considering why a rapid march looked sensible to him in October 1066.",
        difficulty: "core",
        guideRef: "why-william-won",
        hints: [
          "A “debated by historians” question always has two sides.",
          "Side 1: what problems did marching straight away cause for Harold's tired, incomplete army?",
          "Side 2: whose lands was William plundering around Hastings, and what tactic had just worked for Harold three weeks earlier?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "william-i-p4-q06",
        question: "Explain how William's approach to governing England changed between December 1066 and 1071. (4 marks)",
        marks: 4,
        modelAnswer:
          "Immediately after his coronation on Christmas Day 1066, William first tried a policy of conciliation and cooperation: he kept surviving English earls such as Edwin, Morcar and Waltheof in their offices and worked with English churchmen to govern the kingdom.\n\nHowever, repeated rebellions broke out — especially when William returned to Normandy — including Exeter and Edwin and Morcar in 1068, the major northern rising with Edgar Ætheling and the Danes in 1069, and Hereward the Wake at Ely in 1070–71.\n\nEach rising convinced William that cooperation with the old English elite had failed, pushing him towards harsh military control: he planted hundreds of motte-and-bailey castles over towns like Exeter and York and launched the ruthless Harrying of the North (1069–70) to crush resistance through famine.\n\nAt the same time, he systematically confiscated land from rebellious or dead English earls and thegns and handed it to loyal Normans — and from 1070 appointed Lanfranc to replace English bishops too — transforming England's ruling class completely.",
        markScheme: [
          {
            point: "Initial policy (1066–67): tried working with surviving English earls (Edwin, Morcar, Waltheof) and bishops",
            keywords: ["edwin", "morcar", "waltheof", "kept", "worked with", "conciliation", "cooperation", "at first"],
          },
          {
            point: "Trigger for change: repeated rebellions 1068–71 (Exeter, the North with Edgar/Danes, Hereward at Ely)",
            keywords: ["exeter", "1068", "1069", "hereward", "ely", "rebellions", "normandy"],
          },
          {
            point: "Shift to force: widespread motte-and-bailey castles and the terror/famine of the Harrying of the North (1069–70)",
            keywords: ["castles", "motte-and-bailey", "harrying", "famine", "force", "york", "terror"],
          },
          {
            point: "Shift in leadership/land: English nobles and bishops (under Lanfranc, 1070) replaced by Normans",
            keywords: ["replaced", "land", "confiscated", "normans", "lanfranc", "bishops", "1070"],
          },
        ],
        commonError: "Assuming William used the exact same policy from Day 1 — in fact he began by keeping key English earls and only shifted to total replacement and terror after repeated revolts.",
        difficulty: "core",
        guideRef: "securing-control",
        hints: [
          "Start at Christmas 1066: did William immediately replace every English earl, or did he try working with some first?",
          "Name the rebellions of 1068–71 that made him change course.",
          "Describe the harsher methods he switched to: castles, the Harrying, and replacing English landowners and bishops.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "william-i-p4-q07",
        question: "Compare the usefulness of Orderic Vitalis's chronicle and the Domesday Book for a historian studying the Harrying of the North. (5 marks)",
        marks: 5,
        modelAnswer:
          "Orderic Vitalis's chronicle is very useful for showing the human horror and moral impact of the Harrying: he describes widespread famine and refuses to praise William for such cruelty. Because Orderic had an English mother and a French father and lived as a monk in Normandy who admired much about William, his condemnation is strong evidence that people at the time saw the campaign as appalling.\n\nHowever, Orderic has clear limitations: he wrote about 50–60 years after 1069–70, and his claim that over 100,000 people died cannot be verified and may well be exaggerated.\n\nThe Domesday Book (1086) is useful in a very different way. It is an official royal record compiled around 16 years after the Harrying that labels many Yorkshire villages as “waste”, giving independent evidence that the destruction was severe and long-lasting.\n\nYet Domesday also has limitations: it was designed to assess land values and taxes rather than to record deaths, and “waste” could sometimes reflect factors other than the Harrying alone.\n\nOverall, neither source is complete on its own, so cross-referencing both is essential: Domesday confirms the real, lasting physical damage across Yorkshire, while Orderic supplies the human suffering and contemporary moral reaction that a tax record leaves out.",
        markScheme: [
          {
            point: "Usefulness of Orderic Vitalis (human suffering/famine; contemporary moral condemnation made stronger by his Norman monastic background)",
            keywords: ["cruelty", "famine", "suffering", "condemned", "normandy", "monk", "moral"],
          },
          {
            point: "Limitations of Orderic Vitalis (wrote 50–60 years later; figure of >100,000 cannot be checked / may be too high)",
            keywords: ["50", "60", "later", "100,000", "checked", "exaggerated", "too high"],
          },
          {
            point: "Usefulness of Domesday Book (official 1086 record showing many Yorkshire villages still 'waste' ~16 years later)",
            keywords: ["1086", "waste", "yorkshire", "16 years", "official", "long-lasting", "independent"],
          },
          {
            point: "Limitations of Domesday Book (tax/land record, does not count deaths; 'waste' could have other causes)",
            keywords: ["tax", "deaths", "other causes", "values", "not count", "purpose"],
          },
          {
            point: "Supported comparison/judgement explaining why cross-referencing both together is strongest",
            keywords: ["overall", "cross-referencing", "both", "together", "neither", "combine", "confirms"],
          },
        ],
        commonError: "Declaring one source completely reliable and the other useless, or treating Orderic's 100,000 as a proven exact figure.",
        difficulty: "challenge",
        guideRef: "securing-control",
        hints: [
          "For Orderic: give one strength (what he shows + why his Anglo-Norman background matters) and one limit (date + 100,000 figure).",
          "For Domesday: give one strength (“waste” entries in Yorkshire in 1086) and one limit (made for tax, not counting deaths).",
          "Finish by explaining what you gain by *cross-referencing* the two sources together.",
        ],
        strategy: "Cross-reference sources",
      },
      {
        kind: "written",
        id: "william-i-p4-q08",
        question: "Describe two ways in which William stopped great barons from becoming too powerful under the feudal system. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, William often granted tenants-in-chief estates that were scattered across many different counties rather than in one solid block, so no single baron could build an independent regional kingdom.\n\nSecond, William claimed ownership of all English land and made barons swear an oath of fealty (followed by the 1086 Oath of Salisbury binding major landholders directly to the king), meaning any rebellious baron risked losing his estates.",
        markScheme: [
          {
            point: "Scattered estates across many counties to prevent a baron building a single regional power base",
            keywords: ["scattered", "counties", "different", "block", "regional", "power base"],
          },
          {
            point: "King owned all land / kept large royal share / required oaths of fealty and the 1086 Oath of Salisbury / could confiscate rebel land",
            keywords: ["owned all", "fealty", "salisbury", "1086", "directly", "lose", "confiscate", "kept"],
          },
        ],
        commonError: "Describing villeins' duties instead of the safeguards William used specifically to control his powerful barons.",
        difficulty: "warmup",
        guideRef: "feudal-system-domesday",
        hints: ["Think about *where* barons' estates were placed on the map, and *to whom* landholders swore loyalty."],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "william-i-p4-q09",
        question: "Explain two strengths and two limitations of the Domesday Book as a source for historians studying England in 1086. (4 marks)",
        marks: 4,
        modelAnswer:
          "One major strength is its extraordinary scale and detail: royal commissioners surveyed about 13,000 places across almost every county, recording land values, ploughs, mills, woods, villeins and slaves.\n\nA second strength is its before-and-after comparison: because it lists who held land in 1066 as well as in 1086, historians can prove that almost all English landowners were replaced by Normans and see long-term damage such as “waste” villages in Yorkshire.\n\nOne limitation is its geographical gaps: it left out major cities — London and Winchester — as well as the far north, so it does not cover the entire kingdom.\n\nA second limitation is its purpose and perspective: it was a royal tax and land-control record, not a full census of every person, so it mostly counts heads of households and lists peasants as numbers attached to an estate's value rather than telling us about their names, families or daily experiences.",
        markScheme: [
          {
            point: "Strength 1: huge nationwide scale (~13,000 places) and rich economic detail (ploughs, mills, woods, values, peasants)",
            keywords: ["13,000", "ploughs", "mills", "woods", "values", "scale", "detail", "commissioners"],
          },
          {
            point: "Strength 2: compares 1066 and 1086 landholding, showing Norman land takeover and Yorkshire 'waste'",
            keywords: ["1066", "compare", "comparison", "replaced", "waste", "yorkshire", "before"],
          },
          {
            point: "Limitation 1: omits London, Winchester and the far north",
            keywords: ["london", "winchester", "far north", "missed", "left out", "omitted"],
          },
          {
            point: "Limitation 2: royal tax/control purpose — counts mostly heads of households/categories, not every person or how ordinary people lived",
            keywords: ["tax", "census", "heads of households", "every person", "ordinary", "experiences", "numbers"],
          },
        ],
        commonError: "Calling Domesday a complete census of every person in England — it missed London, Winchester and the far north, and mostly counted heads of households.",
        difficulty: "core",
        guideRef: "feudal-system-domesday",
        hints: [
          "Strengths: think about how many places it covered and why comparing 1066 with 1086 is gold dust for historians.",
          "Limitations: which important cities and region were missed out, and what does a tax survey leave out about ordinary people's lives?",
        ],
        strategy: "Ask “useful for what?”",
      },
      {
        kind: "written",
        id: "william-i-p4-q10",
        question: "Using William I as your case study, answer the enquiry question: under what circumstances did kings rise to power? (6 marks)",
        marks: 6,
        modelAnswer:
          "First, William's rise began with a **succession crisis**. When Edward the Confessor died childless on 5 January 1066, England had no single fixed rule for choosing a king, creating a power gap in which four rivals competed by different rules.\n\nSecond, William built **claimed legitimacy** before he ever fought. Pointing to his family link through Edward's mother Emma, Edward's alleged 1051 promise and Harold's 1064 oath on holy relics, he secured Pope Alexander II's support and a papal banner — helping him recruit knights and present Harold as an oath-breaker.\n\nThird, kings rose through **military conquest combined with preparation and luck**. William assembled a huge fleet, warhorses and a mixed army of archers, infantry and cavalry, while luck — contrary winds, the 8 September disbanding of Harold's southern force and Hardrada's northern invasion — let him land unopposed at Pevensey and defeat an exhausted English army at Hastings on 14 October.\n\nFourth, winning one battle was never enough: William had to **make his rule stick**. He gained traditional religious legitimacy by being crowned and anointed in Westminster Abbey on Christmas Day 1066, then crushed five years of rebellions (1067–71) with motte-and-bailey castles, the brutal Harrying of the North (1069–70), feudal land grants to loyal Normans, the Oath of Salisbury and the Domesday Book (1086).\n\nFifth, he secured smooth government by keeping **working institutions** — shires, sheriffs, local courts, silver pennies and the geld tax — while putting Norman nobles and Archbishop Lanfranc's reformed bishops at the top.\n\nOverall, William's career shows that medieval kings rarely rose by raw force or legal right alone: a succession crisis created the opening, claimed legitimacy justified action and attracted support, military strength and timely luck won the crown, and ruthless control plus working government turned conquest into a lasting dynasty passed to William II in 1087.",
        markScheme: [
          {
            point: "Circumstance 1: a succession crisis (Edward died childless 5 Jan 1066; no fixed rule; competing claimants)",
            keywords: ["crisis", "childless", "no fixed rule", "5 january", "gap", "rivals"],
          },
          {
            point: "Circumstance 2: claimed legitimacy (1051 promise, 1064 oath, Emma, Pope Alexander II / papal banner)",
            keywords: ["legitimacy", "1051", "promise", "1064", "oath", "pope", "banner", "emma"],
          },
          {
            point: "Circumstance 3: military conquest combining preparation and luck (fleet, mixed army, wind, Hardrada, Hastings)",
            keywords: ["conquest", "fleet", "cavalry", "luck", "wind", "hardrada", "hastings", "pevensey"],
          },
          {
            point: "Circumstance 4: making power stick through ceremony and force (Christmas coronation, castles, Harrying, feudal system, Domesday, Salisbury)",
            keywords: ["coronation", "westminster", "castles", "harrying", "feudal", "domesday", "salisbury", "stick"],
          },
          {
            point: "Circumstance 5: keeping effective existing systems (shires, sheriffs, geld tax, coins) under new elite/Church leaders (Lanfranc)",
            keywords: ["shires", "sheriffs", "geld", "continuity", "lanfranc", "working", "institutions"],
          },
          {
            point: "Overall synthesis judgement showing how claim, crisis, force and control worked together (lasting dynasty to 1087)",
            keywords: ["overall", "together", "force", "dynasty", "1087", "william ii", "alone"],
          },
        ],
        commonError: "Simply retelling the Battle of Hastings instead of addressing all four stages of how William gained *and kept* royal power.",
        difficulty: "challenge",
        guideRef: "impact-of-the-conquest",
        hints: [
          "Structure your answer around the four stages from the guide: crisis → claimed legitimacy → military conquest (+ luck) → making it stick.",
          "Include specific evidence and dates for each stage (5 Jan 1066, 1051/1064, papal banner, Hastings, Christmas Day 1066, castles/Harrying, 1086 Domesday).",
          "Add why keeping working Anglo-Saxon systems (shires, sheriffs, geld) helped a conqueror govern.",
          "End with a big-picture conclusion tying claim, circumstance and force together.",
        ],
        strategy: "Zoom out to the big picture",
      },
    ],
  },
];
