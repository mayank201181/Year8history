import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =============================================================== WRITTEN PAPER 3
  {
    id: "power-of-monarchs-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "power-of-monarchs-p3-q01",
        question:
          "Explain the difference between **legitimacy** and **power**, using one example from 1066 to show that a claimant could have one without the other. (2 marks)",
        marks: 2,
        modelAnswer:
          "Legitimacy means being accepted as the rightful ruler, whereas power means having the force and resources to make people obey. In 1066 Edgar Ætheling had royal blood and a strong claim, but no army, while William of Normandy had a superb army yet only a distant family link to Edward the Confessor.",
        markScheme: [
          {
            point: "Accurately distinguishes legitimacy (accepted right to rule) from power (ability/force to enforce obedience)",
            keywords: ["rightful", "right to rule", "accepted", "obey", "enforce", "force"],
          },
          {
            point: "Supports the distinction with a precise 1066 example (Edgar Ætheling or William of Normandy)",
            keywords: ["edgar", "ætheling", "aetheling", "royal blood", "no army", "william", "distant", "superb army"],
          },
        ],
        commonError: "Treating legitimacy and power as synonyms, or defining them without giving a 1066 example.",
        difficulty: "warmup",
        guideRef: "claims-to-the-throne",
        hints: ["Define each word in one clear clause, then name either Edgar Ætheling or William of Normandy."],
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q02",
        question: "Describe two ways William I used **law** or **taxation** to strengthen his control over England. (2 marks)",
        marks: 2,
        modelAnswer:
          "In law, William introduced strict Forest laws to protect royal hunting lands while keeping the traditional English shire courts so local justice stayed under royal oversight. In taxation, he collected the geld and ordered the Domesday survey (1085–86) so he knew exactly who held land and how much tax they could pay.",
        markScheme: [
          {
            point: "Gives one accurate law or taxation measure used by William I (e.g. Forest laws or keeping shire courts)",
            keywords: ["forest laws", "forest law", "shire courts", "shire court", "local justice"],
          },
          {
            point: "Gives a second distinct measure (e.g. collecting the geld or ordering the Domesday survey 1085–86)",
            keywords: ["geld", "domesday", "1085", "1086", "survey", "tax"],
          },
        ],
        commonError: "Writing about castles or patronage instead of focusing specifically on law and taxation.",
        difficulty: "warmup",
        guideRef: "tools-of-control",
        hints: ["Check the Law and Taxation rows for William I: think Forest laws, shire courts, the geld and Domesday."],
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q03",
        question: "Explain what the **Amicable Grant** of 1525 reveals about the limits on Henry VIII's power. (3 marks)",
        marks: 3,
        modelAnswer:
          "The Amicable Grant was a tax that Henry VIII and Cardinal Wolsey tried to collect in 1525 without asking Parliament for approval. People in Suffolk and elsewhere refused to pay, and widespread resistance forced Henry to abandon the tax and pardon the protesters. This reveals that even a wealthy, confident Tudor monarch did not have total power and had to back down when subjects resisted unpopular taxes raised without consent.",
        markScheme: [
          {
            point: "Identifies what the Amicable Grant was (a tax demanded without Parliament's approval, with Wolsey)",
            keywords: ["tax", "without parliament", "wolsey", "unapproved", "consent"],
          },
          {
            point: "Describes the reaction and outcome (widespread refusal, e.g. Suffolk; Henry abandoned it and pardoned protesters)",
            keywords: ["refused", "refusal", "suffolk", "abandoned", "dropped", "pardoned", "protesters"],
          },
          {
            point: "Explains what this shows about royal limits (even a strong king lacked total power and needed consent)",
            keywords: ["total power", "backed down", "strong king", "limits", "subjects", "consent"],
          },
        ],
        commonError: "Confusing the Amicable Grant (1525) with the Pilgrimage of Grace (1536) or claiming Henry crushed the protesters by force.",
        difficulty: "warmup",
        guideRef: "limits-on-power",
        hints: ["Explain how Henry tried to collect the tax, what taxpayers did in response, and what Henry's retreat proves."],
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q04",
        question: "Explain why William I ‘stacked’ several different claims to the English throne in 1066 rather than relying on conquest alone. (3 marks)",
        marks: 3,
        modelAnswer:
          "William had only a weak family link through Edward the Confessor's mother Emma, so he stacked several claims together: he said Edward had promised him the crown, that Harold had sworn an oath to support him in 1064, and that Pope Alexander II backed his invasion, before being crowned and anointed in Westminster Abbey on Christmas Day 1066. Relying on conquest alone was risky because opponents could dismiss him as a foreign usurper and force him to spend years fighting expensive rebellions. Stacking religious, legal and ceremonial claims made obedience feel like a duty rather than a choice, making his throne much safer and cheaper to keep.",
        markScheme: [
          {
            point: "Gives precise examples of at least two claims William stacked (Edward's promise, Harold's 1064 oath, papal backing, Westminster coronation/anointing)",
            keywords: ["promise", "oath", "1064", "pope", "papal", "banner", "westminster", "christmas", "anointed"],
          },
          {
            point: "Explains why conquest alone was risky or insufficient (called a usurper, constant rebellion, costly force)",
            keywords: ["usurper", "expensive", "rebellions", "hostile", "risky", "force alone", "weak"],
          },
          {
            point: "Explains how stacking claims strengthened his rule (turned obedience into a duty, harder to challenge)",
            keywords: ["duty", "willingly", "harder to challenge", "safer", "cheaper", "accepted"],
          },
        ],
        commonError: "Listing William's claims without explaining WHY stacking them made him safer than relying on victory at Hastings alone.",
        difficulty: "core",
        guideRef: "claims-to-the-throne",
        hints: [
          "Name at least two claims William added to his victory at Hastings.",
          "Think about what rivals would call him if he relied only on the sword — and why ruling by force alone was expensive.",
        ],
        strategy: "Ask “who benefits?”",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q05",
        question: "Compare how William I and Henry VIII used **land and patronage** to keep powerful subjects loyal. (4 marks)",
        marks: 4,
        modelAnswer:
          "Both kings used patronage — rewarding supporters with land and favours — to tie powerful elites' wealth directly to the crown's survival. After 1066 William granted conquered English estates to Norman barons in return for knight service, so those barons depended on William staying king to keep their new lands and helped him crush English revolts. Similarly, after 1536 Henry VIII granted and sold former monastery lands to English nobles and gentry, giving them a strong financial stake in the break with Rome lasting. The main difference was context: William used English land to establish a new foreign ruling class in a conquered kingdom, whereas Henry used seized Church land to bind existing English landowners to his Reformation.",
        markScheme: [
          {
            point: "Explains the shared purpose of patronage (rewarding elites so their wealth depends on the king's survival)",
            keywords: ["both", "wealth", "survival", "stake", "rewarding", "loyal"],
          },
          {
            point: "Provides precise evidence for William I (English land to Norman barons for knight service)",
            keywords: ["norman barons", "knight service", "1066", "estates", "rebellions", "revolts"],
          },
          {
            point: "Provides precise evidence for Henry VIII (monastery lands granted/sold after 1536 to nobles and gentry)",
            keywords: ["monastery", "monasteries", "1536", "gentry", "reformation", "break with rome"],
          },
          {
            point: "Makes an explicit comparison or contrast (e.g. conquering foreign elite vs winning over existing English landowners)",
            keywords: ["whereas", "difference", "similarly", "foreign", "existing", "church land"],
          },
        ],
        commonError: "Writing two separate paragraphs about William and Henry without explicitly explaining what was similar or different.",
        difficulty: "core",
        guideRef: "tools-of-control",
        hints: [
          "Start by stating what BOTH kings achieved through patronage.",
          "Give a precise example for William (after 1066) and for Henry VIII (after 1536), then highlight one contrast in who received the land.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q06",
        question: "Explain how **Parliament** both strengthened and limited Henry VIII's power during the 1530s. (4 marks)",
        marks: 4,
        modelAnswer:
          "Parliament strengthened Henry VIII in the short term by turning his break with Rome into statute law: the Act of Supremacy (1534) made him Supreme Head of the Church of England, and the Treason Act (1534) allowed opponents such as Sir Thomas More to be executed in 1535 for breaking the law of the land. Passing these changes through Parliament also brought nobles, gentry and towns on board because their representatives had voted for them, making the Reformation hard to undo. However, this also created an important long-term limit: Henry defied the Pope through Parliament, not around it, which meant that the biggest decisions about Church and state now required Parliament's approval. Overall, Parliament boosted Henry's immediate authority while establishing that major national changes belonged to king and Parliament together.",
        markScheme: [
          {
            point: "Explains how Parliament strengthened Henry legally (Act of Supremacy 1534, Treason Act 1534, statute law, Thomas More)",
            keywords: ["act of supremacy", "1534", "treason act", "statute", "supreme head", "thomas more"],
          },
          {
            point: "Explains how Parliament broadened support (brought nobles, gentry and towns on board, hard to undo)",
            keywords: ["representatives", "gentry", "towns", "on board", "voted", "hard to undo"],
          },
          {
            point: "Explains how this limited royal power in the long run (biggest decisions now needed Parliament's approval; worked through Parliament)",
            keywords: ["long term", "approval", "through parliament", "needed", "church and state", "together"],
          },
          {
            point: "Balances short-term strength against long-term limit clearly",
            keywords: ["however", "short term", "overall", "whereas", "both"],
          },
        ],
        commonError: "Explaining only how Parliament helped Henry VIII and forgetting the long-term limit it created.",
        difficulty: "core",
        guideRef: "limits-on-power",
        hints: [
          "Split your answer into two halves: short-term gains (1534 statutes and consent) and long-term limits.",
          "Think about the phrase ‘through Parliament, not around it’ — what precedent did that set?",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q07",
        question: "Explain why **Henry VIII's** rise to power in 1509 was much smoother than **John's** in 1199. (4 marks)",
        marks: 4,
        modelAnswer:
          "Henry VIII inherited an undisputed claim because his father, Henry VII, had already won the throne at Bosworth in 1485, defeated pretenders and married Elizabeth of York. As a result, Henry VIII inherited both Lancastrian and Yorkist blood, a full treasury and a kingdom at peace, facing no serious rival when he became king aged 17. By contrast, when Richard I died in April 1199 without a legitimate son, John's claim was disputed by his 12-year-old nephew Arthur of Brittany — son of John's dead older brother Geoffrey — who had a strong claim by strict primogeniture and was backed by Philip II of France. Therefore Henry VIII's rise was smoother because there was no rival claimant with credible blood right or foreign backing to rally against him.",
        markScheme: [
          {
            point: "Explains Henry VIII's advantages in 1509 (undisputed blood uniting Lancaster and York, full treasury, kingdom at peace)",
            keywords: ["lancastrian", "yorkist", "elizabeth of york", "treasury", "peace", "no serious rival", "undisputed"],
          },
          {
            point: "Credits Henry VII's preparation (Bosworth 1485, defeating pretenders)",
            keywords: ["henry vii", "bosworth", "1485", "pretenders", "father"],
          },
          {
            point: "Explains why John's 1199 succession was contested (Arthur of Brittany, son of older brother Geoffrey, primogeniture, Philip II of France)",
            keywords: ["arthur", "brittany", "geoffrey", "primogeniture", "philip", "france", "disputed"],
          },
          {
            point: "Directly compares the two situations to explain why 1509 was smoother",
            keywords: ["by contrast", "whereas", "therefore", "smoother", "no rival", "foreign"],
          },
        ],
        commonError: "Confusing Prince Arthur (Henry VIII's dead brother, 1502) with Arthur of Brittany (John's living rival in 1199).",
        difficulty: "core",
        guideRef: "comparing-three-kings",
        hints: [
          "Explain what Henry VII had already done before 1509 to leave Henry VIII secure.",
          "Contrast that with John's living rival in 1199 — and who backed that rival.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q08",
        question: "Explain how the rulers of the **Malacca Sultanate** built and maintained their authority between around 1400 and 1511. (4 marks)",
        marks: 4,
        modelAnswer:
          "Founded around 1400 by Parameswara, a prince from Palembang who had ruled in Singapura (and called Iskandar Shah in the *Sejarah Melayu*), Malacca grew powerful by combining four supports. First, its sultans claimed *daulat* — sacred sovereignty — so disloyalty (*derhaka*) was treated as a terrible offence. Second, adopting Islam linked the sultanate into wider religious and commercial networks, while maritime trade wealth funded the court and state. Finally, Malacca's early rulers sought diplomatic recognition from China's Ming emperor, which provided prestige and protection against powerful neighbours such as Siam until Portugal captured the city in 1511.",
        markScheme: [
          {
            point: "Notes Malacca's origins and trade wealth (founded c. 1400 by Parameswara/Iskandar Shah; built on trade prosperity)",
            keywords: ["parameswara", "iskandar shah", "palembang", "trade", "wealth", "port"],
          },
          {
            point: "Explains sacred sovereignty (*daulat* / disloyalty *derhaka*)",
            keywords: ["daulat", "sacred", "sovereignty", "derhaka", "disloyalty"],
          },
          {
            point: "Explains the role of Islam / ruling as a Muslim sultanate",
            keywords: ["islam", "muslim", "sultan", "religion"],
          },
          {
            point: "Explains outside recognition from China's Ming emperor (prestige and protection against rivals like Siam)",
            keywords: ["ming", "china", "chinese", "recognition", "siam", "protection", "prestige"],
          },
        ],
        commonError: "Retelling the Sang Nila Utama lion legend about Singapura instead of explaining how the Malacca Sultanate kept power.",
        difficulty: "core",
        guideRef: "monarchy-beyond-england",
        hints: [
          "Recall the four pillars of Malacca's authority: sacred status, religion, wealth and a powerful foreign ally.",
          "Make sure you use key terms such as *daulat*, Islam and the Ming emperor.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q09",
        question: "Write a **PEEL paragraph** explaining how **force** helped kings rise to power, linking it to another factor. (4 marks)",
        marks: 4,
        modelAnswer:
          "**Point:** Military force was often decisive in deciding who won the throne whenever inheritance was weak or broken. **Evidence:** William of Normandy defeated and killed Harold Godwinson at the Battle of Hastings on 14 October 1066, while Henry VII won the crown from Richard III at Bosworth in 1485; even John relied on military strength in the background during his war against Philip II of France and Arthur's supporters. **Explain:** Winning in battle destroyed rivals and, in the Middle Ages, was widely interpreted as God's judgement, making it far harder for opponents to resist the victor. **Link:** However, force linked closely to inheritance and crisis — the succession crisis of 1066 created the opening for William's invasion, and Henry VII's victory at Bosworth created the stable Tudor line of inheritance that later allowed Henry VIII to rise peacefully in 1509.",
        markScheme: [
          {
            point: "Point: makes a clear, arguable claim about force as a factor in kings' rise to power",
            keywords: ["decisive", "weak", "broken", "battle", "conquest", "force"],
          },
          {
            point: "Evidence: gives precise examples from at least two kings/cases (Hastings 1066, Bosworth 1485, John/Philip II)",
            keywords: ["hastings", "1066", "bosworth", "1485", "henry vii", "philip", "william"],
          },
          {
            point: "Explain: shows *how* force helped a king gain power (eliminated rivals, seen as God's judgement, deterred resistance)",
            keywords: ["god's judgement", "destroyed", "rivals", "resist", "victor", "because"],
          },
          {
            point: "Link: connects force explicitly to another factor (inheritance or crisis)",
            keywords: ["inheritance", "crisis", "opening", "henry viii", "1509", "linked", "peacefully"],
          },
        ],
        commonError: "Writing only about William at Hastings without linking force to inheritance or crisis across the other kings.",
        difficulty: "challenge",
        guideRef: "writing-a-causation-essay",
        hints: [
          "Structure four distinct parts: Point, Evidence, Explain, Link.",
          "Bring in both William I (1066) and Henry VII (1485) so your evidence compares across reigns.",
          "In your Link, show how force connected to inheritance or a succession crisis.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p3-q10",
        question:
          "‘Medieval and Tudor kingship was really a bargain, not total control.’ How far do you agree? Use evidence from at least two kings. (6 marks)",
        marks: 6,
        modelAnswer:
          "I largely agree that English kingship worked as a bargain rather than total control. Because kings had no police force or permanent standing army, they depended on barons to lead troops, churchmen to preach loyalty and subjects to pay taxes; in return, subjects expected protection, justice and respect for custom. When King John broke his side of the bargain — losing Normandy in 1204, losing at Bouvines in 1214, pushing scutage and fines to record levels, selling justice and seizing hostages from families like the de Braoses — his barons united, captured London and forced him to accept written limits in Magna Carta (1215). Even Henry VIII could not rule by whim: widespread refusal forced him to abandon the Amicable Grant in 1525, and he made the break with Rome *through* Parliament via the Act of Supremacy (1534), not around it. However, kings could still exercise terrifying control when they were strong and victorious. William I crushed northern resistance in the Harrying of the North (1069–70), built castles across England and recorded wealth in Domesday Book, while Henry VIII executed opponents under the Treason Act (1534) and crushed the Pilgrimage of Grace (1536–37). This shows that limits were not fixed: they shrank when a king was rich and victorious and grew when he was weak or poor. Overall, I largely agree because the test of total control is whether a king could ignore his powerful subjects — and even the strongest kings relied on patronage, Parliament or baronial loyalty to stay secure.",
        markScheme: [
          {
            point: "Explains what historians mean by kingship as a ‘bargain’ (mutual duties: loyalty in return for protection, justice, custom; reliance on others)",
            keywords: ["protection", "justice", "custom", "no police", "standing army", "veto", "mutual"],
          },
          {
            point: "Supports the bargain view with precise evidence from King John (Normandy/Bouvines, heavy taxes, harsh treatment → Magna Carta 1215)",
            keywords: ["1204", "bouvines", "scutage", "de braose", "magna carta", "1215", "london"],
          },
          {
            point: "Supports the bargain view with precise evidence from Henry VIII (abandoned Amicable Grant 1525; worked through Parliament in 1534)",
            keywords: ["amicable grant", "1525", "parliament", "act of supremacy", "1534", "refusal"],
          },
          {
            point: "Provides counter-evidence showing intense royal control/force (William's Harrying of the North/castles/Domesday OR Henry's Treason Act/Pilgrimage of Grace)",
            keywords: ["harrying", "1069", "castles", "domesday", "treason act", "pilgrimage of grace", "crushed"],
          },
          {
            point: "Explains that limits were not fixed — shifting with a king's wealth, popularity and military success",
            keywords: ["not fixed", "shrank", "grew", "victorious", "weak", "poor"],
          },
          {
            point: "Reaches a substantiated judgement using a clear criterion weighing bargain against total control",
            keywords: ["overall", "largely agree", "test", "criterion", "because", "even the strongest"],
          },
        ],
        commonError: "Arguing only one side (all bargain or all total control) without explaining how limits grew or shrank depending on a king's strength.",
        difficulty: "challenge",
        guideRef: "limits-on-power",
        hints: [
          "Define what the ‘bargain’ meant: what did subjects owe the king, and what did the king owe them?",
          "Use John (1215) and Henry VIII (1525 and 1534) to show limits, then balance with William I (1069–70) or Henry VIII (1536–37) to show force.",
          "Explain why limits were not fixed, then give a reasoned judgement using a clear criterion.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },

  // =============================================================== WRITTEN PAPER 4
  {
    id: "power-of-monarchs-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "power-of-monarchs-p4-q01",
        question: "Describe two reasons why **coronation and anointing** mattered to a new English king. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, being anointed with holy oil by an archbishop marked the new king as sacred and chosen by God in people's eyes. Second, that sacred status made obeying the king feel like a religious duty and treating rebellion as a sin, which helped even conquerors like William I on Christmas Day 1066 win acceptance.",
        markScheme: [
          {
            point: "Explains the religious meaning (holy oil marked the king as sacred / chosen by God)",
            keywords: ["holy oil", "sacred", "chosen by god", "archbishop", "god's"],
          },
          {
            point: "Explains the practical political effect (obedience became a duty / rebellion seen as a sin / won acceptance)",
            keywords: ["duty", "sin", "obey", "acceptance", "1066", "rebellion"],
          },
        ],
        commonError: "Simply repeating that coronation gave the king a crown without mentioning anointing with holy oil or its effect on obedience.",
        difficulty: "warmup",
        guideRef: "claims-to-the-throne",
        hints: ["Mention the holy oil ritual AND how it changed how subjects viewed obeying or rebelling against the king."],
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q02",
        question: "State two policies **Akbar** used to win the loyalty of non-Muslim subjects in Mughal India. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, Akbar abolished the *jizya*, a tax on non-Muslims, in 1564 and promoted *sulh-i kul* (‘peace with all’). Second, he formed alliances and marriages with Hindu Rajput rulers and appointed them to high posts in his empire.",
        markScheme: [
          {
            point: "Identifies one valid policy (abolishing the jizya in 1564 OR promoting sulh-i kul / religious tolerance)",
            keywords: ["jizya", "1564", "abolished", "sulh-i kul", "peace with all", "tolerance"],
          },
          {
            point: "Identifies a second distinct policy (alliances, marriages and high posts for Hindu Rajput rulers)",
            keywords: ["rajput", "hindu", "alliances", "marriages", "high posts"],
          },
        ],
        commonError: "Naming only Akbar's military victory at Panipat instead of his policies toward non-Muslim subjects.",
        difficulty: "warmup",
        guideRef: "monarchy-beyond-england",
        hints: ["Think of a tax Akbar ended in 1564, a motto meaning ‘peace with all’, and his alliances with Hindu rulers."],
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q03",
        question: "Explain why William I relied on **castles** immediately after 1066, referring to both motte-and-bailey castles and stone keeps. (3 marks)",
        marks: 3,
        modelAnswer:
          "Immediately after 1066 William faced a hostile conquered population and revolts across England, so the Normans built motte-and-bailey castles — an earth mound, wooden tower and fenced yard — which could be thrown up in days or weeks using local labour to control key towns fast. Once Norman rule became more settled, William replaced key wooden forts with massive stone keeps such as the White Tower of the Tower of London (begun in the 1070s) to project permanent authority. Castles worked alongside other tools by protecting Norman barons and garrisons, intimidating would-be rebels and providing safe bases for collecting royal taxes.",
        markScheme: [
          {
            point: "Explains the role of motte-and-bailey castles (earth mound, timber tower, fenced yard; built quickly to hold a hostile country)",
            keywords: ["earth mound", "wooden", "quickly", "days", "weeks", "hostile", "fenced yard"],
          },
          {
            point: "Explains the shift to stone keeps with an example (e.g. Tower of London / White Tower in the 1070s for permanent control)",
            keywords: ["tower of london", "white tower", "1070s", "permanent", "stronger", "settled"],
          },
          {
            point: "Explains how castles supported wider royal control (protected barons, deterred rebellion, helped tax collection)",
            keywords: ["protected", "barons", "rebellion", "taxes", "garrisons", "intimidat"],
          },
        ],
        commonError: "Describing what a castle looked like without explaining WHY quick wooden castles came first and permanent stone keeps came later.",
        difficulty: "warmup",
        guideRef: "tools-of-control",
        hints: ["Contrast *speed* (motte-and-bailey) with *permanence* (Tower of London), then link castles to controlling rebels and collecting taxes."],
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q04",
        question:
          "Explain why the **Pope** was able to put serious pressure on King John between 1208 and 1213, yet could not stop Henry VIII in 1534. (3 marks)",
        marks: 3,
        modelAnswer:
          "Between 1208 and 1213 Pope Innocent III clashed with John over appointing Stephen Langton as Archbishop of Canterbury and used powerful spiritual weapons: he placed England under an interdict in 1208 (banning most church services) and excommunicated John in 1209. Although John stayed king for several years, papal pressure combined with French threats eventually led him to submit in 1213 and make England a papal fief. By contrast, when Pope Clement VII refused Henry VIII's annulment, Henry escaped papal limits completely by breaking with Rome and using Parliament to pass the Act of Supremacy (1534), making himself Supreme Head of the Church of England so the Pope's authority no longer applied there.",
        markScheme: [
          {
            point: "Explains the weapons Pope Innocent III used against John (interdict 1208, excommunication 1209, Stephen Langton dispute)",
            keywords: ["innocent iii", "interdict", "1208", "excommunicated", "1209", "stephen langton"],
          },
          {
            point: "Notes John's outcome (submitted in 1213, making England a papal fief)",
            keywords: ["submitted", "1213", "papal fief", "gave in"],
          },
          {
            point: "Contrasts with Henry VIII escaping papal control through Parliament and the Act of Supremacy (1534)",
            keywords: ["broke with rome", "breaking with rome", "parliament", "act of supremacy", "supreme head", "clement vii"],
          },
        ],
        commonError: "Claiming that excommunication removed King John from the throne, or forgetting Henry VIII's use of Parliament to break with Rome.",
        difficulty: "core",
        guideRef: "limits-on-power",
        hints: [
          "Name the two punishments Innocent III used on John (1208 and 1209) and what John did in 1213.",
          "Explain what Henry VIII did differently in 1534 — and which English institution helped him make it stick.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q05",
        question: "Explain why a medieval or Tudor king could not rely on **force alone** to keep power. Use examples from at least two reigns. (4 marks)",
        marks: 4,
        modelAnswer:
          "Medieval kings had no police force and no permanent standing army, so relying purely on force was exhausting, expensive and fragile whenever opponents found a rival to rally behind. To turn control into a routine, kings needed other tools working alongside force: patronage gave elites a stake in the king's survival, law and taxation built daily authority, and the Church and propaganda made obedience feel right. Even William I, who crushed the north in the Harrying of the North (1069–70) and built castles, backed force with Norman land grants, Domesday Book, Archbishop Lanfranc and royal seals. Conversely, King John hired paid mercenary armies yet still provoked the barons' rebellion of 1215 because he alienated supporters through heavy scutage, lost wars and seizing hostages — proving that armies alone could not save a king who lost loyalty and consent.",
        markScheme: [
          {
            point: "Explains the structural limit of force alone (no police force/standing army; expensive and exhausting)",
            keywords: ["no police", "standing army", "expensive", "exhausting", "fragile"],
          },
          {
            point: "Explains how non-military tools worked alongside force (patronage, law/taxation, Church, propaganda)",
            keywords: ["patronage", "propaganda", "church", "routine", "minds", "obedience"],
          },
          {
            point: "Gives precise evidence from one king (e.g. William combining force with Domesday/patronage/Lanfranc/seals, OR Henry VIII combining troops with monastery lands/Parliament/Holbein)",
            keywords: ["william", "domesday", "lanfranc", "seal", "henry viii", "monastery", "holbein", "parliament"],
          },
          {
            point: "Gives precise evidence from a second king (e.g. John's mercenary armies failing to stop the 1215 barons' revolt)",
            keywords: ["john", "mercenary", "mercenaries", "1215", "barons", "scutage", "hostages"],
          },
        ],
        commonError: "Listing examples of royal armies instead of explaining why force had to be backed by patronage, law and belief.",
        difficulty: "core",
        guideRef: "tools-of-control",
        hints: [
          "Start with why fighting constantly was so hard for a medieval king (think money and armies).",
          "Use two kings — for example William I (combining force with patronage and propaganda) and John (showing mercenaries alone did not prevent 1215).",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q06",
        question:
          "Explain the pattern historians see when comparing the **strength of a king's claim** with how William I, John and Henry VIII gained and kept the throne. (4 marks)",
        marks: 4,
        modelAnswer:
          "Comparing the three reigns reveals a clear pattern: the weaker a king's claim to the throne, the more he depended on force, luck and outside support — and the less secure he was afterwards. William I had only a distant blood link through Edward's mother Emma, so he needed careful preparation, luck with the wind and Hardrada's invasion, papal backing and conquest at Hastings, and then faced English rebellions until 1075. John's inherited claim in 1199 was stronger than William's but disputed by Arthur of Brittany, so he relied on speed and powerful backers such as Eleanor of Aquitaine and William Marshal and remained shaky until Arthur disappeared in 1203. Henry VIII had the strongest, undisputed claim in 1509 — inheriting both Lancastrian and Yorkist blood — so he needed no battle of his own and began his reign rich and unchallenged.",
        markScheme: [
          {
            point: "States the overall pattern clearly (weaker claim → greater need for force, luck and outside support, and lower security afterwards)",
            keywords: ["weaker", "more", "force", "outside support", "less secure", "pattern"],
          },
          {
            point: "Supports with William I (weak blood claim → Hastings/papal banner/luck; years of rebellion until 1075)",
            keywords: ["william", "emma", "hastings", "papal", "rebellions", "1075"],
          },
          {
            point: "Supports with John (disputed claim against Arthur → needed speed/Eleanor/William Marshal; shaky until 1203)",
            keywords: ["john", "arthur", "eleanor", "marshal", "shaky", "1203", "disputed"],
          },
          {
            point: "Supports with Henry VIII (strong undisputed claim in 1509 → no battle needed and high security at the start)",
            keywords: ["henry viii", "1509", "undisputed", "unchallenged", "peaceful", "lancastrian"],
          },
        ],
        commonError: "Describing the three kings without explicitly stating the general pattern linking claim strength to force and security.",
        difficulty: "core",
        guideRef: "comparing-three-kings",
        hints: [
          "Open with the one-sentence rule: ‘The weaker the claim, the more a king needed…’",
          "Then prove that pattern step by step from weakest claim (William) to disputed claim (John) to strongest claim (Henry VIII).",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q07",
        question:
          "Explain how **China's Mandate of Heaven** worked in the dynastic cycle, and why it gave rebels a justification that English rebels usually lacked. (4 marks)",
        marks: 4,
        modelAnswer:
          "First used by the Zhou dynasty when overthrowing the Shang around 1046 BC, the Mandate of Heaven held that Heaven (*Tian*) granted the right to rule to a virtuous ‘Son of Heaven’, bringing peace, order and good harvests. However, the Mandate was conditional: if a dynasty grew cruel, lazy or corrupt, disasters such as floods, famine and rebellion were read as signs that Heaven had withdrawn its favour. As a result, a successful rebel could claim that Heaven had transferred the Mandate to him to begin a new legitimate dynasty. English rebels usually lacked this justification because an anointed English king was regarded as sacred for life and the Church taught that rebelling against him was both a sin and treason.",
        markScheme: [
          {
            point: "Explains how the Mandate was granted (Zhou c. 1046 BC; Heaven/Tian grants right to a virtuous ruler / Son of Heaven)",
            keywords: ["zhou", "1046", "tian", "virtuous", "son of heaven", "shang"],
          },
          {
            point: "Explains how the Mandate was seen to be lost (cruel/corrupt rule; floods, famine and revolt as warning signs)",
            keywords: ["cruel", "corrupt", "floods", "famine", "revolt", "withdrawn", "conditional"],
          },
          {
            point: "Explains how this justified successful rebels (a victorious rebel could claim the Mandate had passed to a new dynasty)",
            keywords: ["successful rebel", "new dynasty", "transferred", "passed", "legitimate"],
          },
          {
            point: "Contrasts with English kingship (anointed king sacred for life; rebellion treated as sin and treason)",
            keywords: ["anointed", "sacred", "for life", "sin", "treason", "whereas", "england"],
          },
        ],
        commonError: "Forgetting to explain the English contrast, or thinking the Mandate meant Chinese emperors could never be replaced.",
        difficulty: "core",
        guideRef: "monarchy-beyond-england",
        hints: [
          "Trace the four stages of the dynastic cycle: virtue → peace → corruption → disasters and a new dynasty.",
          "Finish by contrasting that conditional Mandate with how the English Church viewed rebellion against an anointed king.",
        ],
        strategy: "Compare case studies",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q08",
        question:
          "Read this student's essay extract and explain **two** ways to improve it for the enquiry ‘Under what circumstances did kings rise to power?’\n\n> “William was a strong leader who won at Hastings in 1066. John became king in 1199 after Richard died. Henry VIII became king in 1509 when he was 17. All three kings used different ways to get the throne, so all the factors were equally important.” (4 marks)",
        marks: 4,
        modelAnswer:
          "First, the extract simply lists three separate mini-stories in chronological order without explaining *how* any factor helped the kings gain power. To improve this, the student should organise by factors — such as inheritance, force, crisis and the Church — using PEEL paragraphs that compare multiple kings inside each paragraph and link factors together (for instance showing how Henry VII's victory at Bosworth enabled Henry VIII's smooth inheritance). Second, ending with ‘all the factors were equally important’ avoids reaching a substantiated judgement. To improve the conclusion, the student must commit to which factor mattered most, justify that choice with a clear criterion (such as which factor shaped how secure each king was afterwards), and answer the strongest counter-argument.",
        markScheme: [
          {
            point: "Identifies the structural/analytical weakness (mini-stories/narrative by king instead of factor-based explanation)",
            keywords: ["mini-stories", "narrative", "story", "chronological", "without explaining", "lists"],
          },
          {
            point: "Explains how to fix the paragraph structure (organise by factors, use PEEL across kings, link factors together)",
            keywords: ["factors", "peel", "compare", "link", "inheritance", "bosworth", "how"],
          },
          {
            point: "Identifies the judgement weakness (vague conclusion saying all factors were equally important)",
            keywords: ["vague", "substantiated judgement", "commit", "avoids", "conclusion"],
          },
          {
            point: "Explains how to fix the judgement (pick the most important factor, use a criterion like security, address a counter-argument)",
            keywords: ["criterion", "secure", "counter-argument", "most important", "prove"],
          },
        ],
        commonError: "Rewriting facts about William, John and Henry instead of diagnosing the two essay-writing weaknesses and explaining how to fix them.",
        difficulty: "core",
        guideRef: "writing-a-causation-essay",
        hints: [
          "Diagnose two different problems: (1) how the body sentences are organised and explained; (2) how the final sentence concludes.",
          "For each problem, give concrete advice using essay vocabulary: factors, PEEL, linking, criterion, counter-argument.",
        ],
        strategy: "Sort causes into categories",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q09",
        question:
          "‘Rulers in England, China, the Malay world and Mughal India gained and kept power in fundamentally similar ways.’ How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "I largely agree, because across all four regions rulers combined the same three core building blocks: sacred approval, lineage and force. First, every tradition linked royal authority to a higher power: English kings were anointed with holy oil, Zhou kings and later Chinese emperors claimed the Mandate of Heaven (*Tian*), Malacca's sultans claimed *daulat* and Islam, and Akbar's historian Abu'l-Fazl described royalty as a light emanating from God. Second, rulers stressed prestigious ancestry — English blood claims, the *Sejarah Melayu* tracing Malay kings to Alexander the Great, and Akbar's claimed descent from Timur and Genghis Khan. Third, military victory and alliances mattered everywhere, from Hastings (1066) and Bosworth (1485) to the Zhou conquest (c. 1046 BC), Akbar's victory at the Second Battle of Panipat (1556) and Malacca's Ming recognition. However, there were important local differences: China's Mandate of Heaven openly justified overthrowing a bad dynasty whereas anointed English kings were meant to be sacred for life, and Akbar won over Hindu Rajput elites through marriages and abolishing the *jizya* tax (1564), whereas William I replaced English earls with Normans. Overall, the underlying foundations were fundamentally similar — proving English monarchy was not unique — even though each culture adapted those building blocks to its own religious and political traditions.",
        markScheme: [
          {
            point: "Shows shared use of sacred approval with specific examples from at least two regions",
            keywords: ["anointed", "mandate", "tian", "daulat", "islam", "light", "abu'l-fazl", "sacred"],
          },
          {
            point: "Shows shared use of royal/prestigious lineage across regions",
            keywords: ["lineage", "alexander", "timur", "genghis", "blood", "sejarah melayu"],
          },
          {
            point: "Shows shared use of force, alliances or outside backing across regions",
            keywords: ["hastings", "panipat", "zhou", "ming", "bosworth", "force", "conquest"],
          },
          {
            point: "Identifies genuine regional differences (conditional Mandate vs sacred English kingship; Akbar's Rajput inclusion/jizya vs William replacing earls)",
            keywords: ["conditional", "rajput", "jizya", "replaced", "difference", "whereas", "however"],
          },
          {
            point: "Reaches a substantiated judgement weighing similarity against difference",
            keywords: ["overall", "largely agree", "unique", "building blocks", "foundations", "judgement"],
          },
        ],
        commonError: "Describing each region in turn without comparing shared building blocks (sacred approval, lineage, force) and key differences.",
        difficulty: "challenge",
        guideRef: "monarchy-beyond-england",
        hints: [
          "Organise your similarities by the three universal building blocks: sacred approval, lineage and force.",
          "Include at least two sharp differences (e.g. Mandate of Heaven vs English anointing; Akbar vs William on local elites).",
          "Finish with a clear judgement on whether the similarities were more fundamental than the differences.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "power-of-monarchs-p4-q10",
        question:
          "‘The Divine Right of Kings and royal propaganda explain why subjects obeyed their monarchs.’ How far do you agree? Use evidence from medieval and Tudor England. (6 marks)",
        marks: 6,
        modelAnswer:
          "I only partly agree. Sacred imagery and propaganda certainly helped make obedience feel natural, especially because most subjects never saw the king in person: William I's great seal showed him as both lawful king and warrior, Domesday Book ignored Harold's reign by referring to ‘the time of King Edward’, the Bayeux Tapestry told the Norman version of 1066, and Henry VIII projected authority through Holbein's portraits, coins and palaces. However, attributing medieval obedience to the ‘Divine Right of Kings’ is partly anachronistic: Divine Right was an idea set out most fully around 1600 by James VI and I (King of England from 1603), not a medieval law — medieval kings claimed God's favour through anointing, yet were still expected to keep their coronation oath and respect custom. Even more importantly, image and belief alone could not guarantee obedience when kings alienated powerful groups: John had royal seals and coronation anointing yet still faced baronial revolt in 1215, and Henry VIII faced tax refusal over the Amicable Grant (1525) and 30,000 marchers in the Pilgrimage of Grace (1536). In practice, obedience also depended heavily on patronage — giving Norman barons English estates and Tudor landowners monastery lands so their wealth depended on the crown — and on force, law and Parliament, from castles and the Harrying of the North to the Treason Act (1534). Overall, propaganda and sacred belief were essential for making obedience feel right, but they worked only when backed by patronage, lawful consent and power; once a king broke the royal bargain, image alone could not keep subjects loyal.",
        markScheme: [
          {
            point: "Supports the view with precise propaganda/sacred examples (seals, Bayeux Tapestry, Domesday wording, Holbein portraits, anointing)",
            keywords: ["seal", "bayeux", "time of king edward", "holbein", "portraits", "coins", "anointing"],
          },
          {
            point: "Corrects the chronology/nature of Divine Right (an idea set out fully by James VI and I around 1600, not a medieval law; medieval kings bound by coronation oath and custom)",
            keywords: ["james", "1603", "1600", "idea", "not a medieval law", "coronation oath", "custom"],
          },
          {
            point: "Weighs patronage/self-interest as another major reason subjects obeyed (Norman barons' estates, monastery lands after 1536)",
            keywords: ["patronage", "estates", "monastery", "wealth", "norman barons", "landowners"],
          },
          {
            point: "Weighs force, law and Parliament as other reasons for obedience (castles, Harrying of the North, Treason Act 1534, Parliament)",
            keywords: ["castles", "harrying", "treason act", "1534", "parliament", "force"],
          },
          {
            point: "Tests the claim with counter-examples where image/anointing failed to prevent defiance (John 1215, Amicable Grant 1525, Pilgrimage of Grace 1536)",
            keywords: ["1215", "amicable grant", "1525", "pilgrimage of grace", "1536", "30,000"],
          },
          {
            point: "Reaches a substantiated judgement weighing belief/propaganda against patronage, force and the royal bargain",
            keywords: ["overall", "partly agree", "only when", "royal bargain", "because", "image alone"],
          },
        ],
        commonError: "Accepting the prompt uncritically by treating the Divine Right of Kings as a medieval law, or forgetting patronage and force.",
        difficulty: "challenge",
        guideRef: "writing-a-causation-essay",
        hints: [
          "Spot the built-in chronological trap in the statement: when was the Divine Right of Kings set out most fully, and was it a medieval law?",
          "Give strong evidence FOR propaganda (William I and Henry VIII), then bring in other tools that secured obedience (patronage, law, force, Parliament).",
          "Test the statement against moments when subjects STILL defied an anointed king (1215, 1525, 1536), then reach a substantiated judgement.",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
];
