import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================== WRITTEN PAPER 3
  {
    id: "henry-viii-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "henry-viii-p3-q01",
        question: "Describe how Henry VII dealt with the pretenders Lambert Simnel and Perkin Warbeck. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, Henry VII defeated Lambert Simnel's Yorkist supporters at the Battle of Stoke in 1487; because Simnel was only a boy used by plotters, Henry pardoned him and put him to work in the royal kitchens. Second, Henry captured Perkin Warbeck — who claimed to be one of the 'Princes in the Tower' — in 1497 and had him executed in 1499.",
        markScheme: [
          {
            point: "Describes Henry VII defeating Simnel's supporters at Stoke (1487) and pardoning him / putting him in the royal kitchens",
            keywords: ["stoke", "1487", "pardoned", "kitchens", "boy"],
          },
          {
            point: "Describes Henry VII capturing Warbeck (1497) and executing him (1499)",
            keywords: ["captured", "1497", "executed", "1499", "princes"],
          },
        ],
        commonError: "Swapping the two pretenders' fates — Simnel was pardoned and sent to the kitchens, while Warbeck was executed.",
        difficulty: "warmup",
        guideRef: "wars-of-the-roses",
        hints: [
          "Write one sentence on each pretender, adding a date and what happened to him.",
          "Remember: one boy was pardoned, while the older claimant was executed.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q02",
        question: "Explain how Henry VII controlled the English nobles and built up royal wealth between 1485 and 1509. (3 marks)",
        marks: 3,
        modelAnswer:
          "Henry VII restricted nobles from keeping private armies, removing the military force that had fuelled the Wars of the Roses. He also forced powerful lords to sign bonds promising to pay huge sums if they proved disloyal, tying their loyalty directly to their money. Alongside this, he collected taxes and fines carefully so the Crown became rich, meaning he no longer depended on nobles for cash and could afford to crush rebellions.",
        markScheme: [
          {
            point: "Explains limiting private armies to remove nobles' military power to rebel",
            keywords: ["private armies", "armies", "military", "force", "rebel"],
          },
          {
            point: "Explains using bonds so disloyalty cost nobles large sums of money",
            keywords: ["bonds", "disloyal", "sums", "loyalty", "pay"],
          },
          {
            point: "Explains collecting taxes and fines carefully to make the Crown rich and independent",
            keywords: ["taxes", "fines", "rich", "depended", "treasury", "crown"],
          },
        ],
        commonError: "Listing methods like 'bonds' or 'taxes' without explaining how they actually weakened nobles or strengthened the king.",
        difficulty: "core",
        guideRef: "wars-of-the-roses",
        hints: [
          "Think of two ways Henry restrained the nobles directly (armies and money promises).",
          "Then explain why a full royal treasury mattered when dealing with ambitious lords.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q03",
        question: "Explain how Henry VIII's peaceful inheritance in 1509 shaped the way he ruled up to 1529. (3 marks)",
        marks: 3,
        modelAnswer:
          "Because his father had left him no rival claimants and a full treasury, Henry did not have to spend his early reign fighting to keep his crown. Instead, he could win quick popularity by arresting his father's hated tax collectors, Empson and Dudley, and focus on pleasure, court display and war — invading France in 1513 and staging the dazzling Field of the Cloth of Gold in 1520. That security also meant he felt comfortable leaving most daily government work to Cardinal Thomas Wolsey from 1515 to 1529.",
        markScheme: [
          {
            point: "Links the secure accession (no rivals / full treasury) to not needing to fight for survival",
            keywords: ["no rival", "treasury", "secure", "fighting", "father"],
          },
          {
            point: "Explains how he spent energy and money on popularity, display or war (Empson and Dudley, France 1513, Field of the Cloth of Gold 1520)",
            keywords: ["empson", "dudley", "1513", "france", "cloth of gold", "1520", "display", "jousting"],
          },
          {
            point: "Explains that he left routine daily government to Cardinal Wolsey (1515–1529)",
            keywords: ["wolsey", "daily", "government", "1515", "cardinal", "chancellor"],
          },
        ],
        commonError: "Describing young Henry's appearance and hobbies without linking them back to his secure inheritance in 1509.",
        difficulty: "core",
        guideRef: "young-henry",
        hints: [
          "Start from what Henry inherited in 1509: peace, no rival claimants and a full treasury.",
          "Ask: what did that freedom allow him to spend time on, and who did the paperwork instead?",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q04",
        question: "Describe what happened at the Blackfriars court in 1529 and explain its effect on Cardinal Wolsey. (3 marks)",
        marks: 3,
        modelAnswer:
          "In 1529 a special court met at Blackfriars in London, chaired by Wolsey and the Pope's representative, Cardinal Campeggio, to decide Henry's annulment request. Catherine of Aragon knelt publicly before Henry to appeal to him, insisting her earlier marriage to Arthur had never been consummated. In July Campeggio adjourned the hearing and the case was called back to Rome, leaving Henry empty-handed; blamed for failing, Wolsey lost his office as Lord Chancellor in October 1529, was arrested for treason in 1530 and died at Leicester on the road to London.",
        markScheme: [
          {
            point: "Describes the court's leadership (Wolsey and Cardinal Campeggio) and Catherine's public appeal / claim about Arthur",
            keywords: ["campeggio", "catherine", "knelt", "consummated", "arthur", "appealed"],
          },
          {
            point: "Describes the July 1529 outcome: court adjourned and case recalled to Rome",
            keywords: ["july", "adjourned", "rome", "called back", "no annulment"],
          },
          {
            point: "Explains the effect on Wolsey: dismissed as Lord Chancellor (Oct 1529), arrested for treason (1530) and died at Leicester",
            keywords: ["october", "chancellor", "1530", "treason", "leicester", "died"],
          },
        ],
        commonError: "Writing that Wolsey was beheaded at the Tower of London — he fell ill and died at Leicester before reaching London.",
        difficulty: "core",
        guideRef: "the-great-matter",
        hints: [
          "Name the Italian cardinal who sat alongside Wolsey and describe what Catherine did in court.",
          "Explain both what happened in July 1529 and what happened to Wolsey in October 1529 and 1530.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q05",
        question: "Explain the roles of Thomas Cromwell and Thomas Cranmer in carrying out the Break with Rome between 1532 and 1534. (4 marks)",
        marks: 4,
        modelAnswer:
          "Thomas Cromwell, a self-made lawyer who became chief minister around 1532, saw that Parliament could pass Acts cutting England legally away from papal control. He steered key statutes through Parliament, including the Act in Restraint of Appeals (1533), the Act of Succession (1534) and the Act of Supremacy (November 1534). Meanwhile, Thomas Cranmer, a reform-minded scholar made Archbishop of Canterbury in 1533, used England's newly independent Church courts to declare Henry's marriage to Catherine invalid in May 1533. Working together, Cromwell built the legal framework in Parliament while Cranmer provided the Church ruling that allowed Henry to bypass Pope Clement VII.",
        markScheme: [
          {
            point: "Explains Cromwell's role as chief minister using Parliament to break with Rome legally",
            keywords: ["lawyer", "chief minister", "parliament", "acts", "laws", "1532"],
          },
          {
            point: "Gives specific Acts Cromwell steered through Parliament (Appeals 1533, Succession 1534, Supremacy 1534)",
            keywords: ["appeals", "succession", "supremacy", "treason", "november"],
          },
          {
            point: "Explains Cranmer's role as Archbishop of Canterbury (1533) annulling the marriage to Catherine (May 1533)",
            keywords: ["archbishop", "canterbury", "may 1533", "invalid", "annulled", "catherine"],
          },
          {
            point: "Links both men's work (or notes both favoured Church reform) to show how they bypassed the Pope together",
            keywords: ["together", "reform", "bypass", "pope", "legal", "framework"],
          },
        ],
        commonError: "Swapping Cromwell and Cranmer — Cromwell was the lawyer in Parliament, whereas Cranmer was the Archbishop of Canterbury.",
        difficulty: "core",
        guideRef: "break-with-rome",
        hints: [
          "Keep the 'four Thomases' straight: Cromwell fixed the laws in Parliament; Cranmer freed Henry from his first marriage.",
          "Include specific dates and Acts (1533 Appeals, May 1533 ruling, 1534 Supremacy).",
          "Finish by showing how their two jobs fitted together.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q06",
        question: "Explain why England did not become a fully Protestant country immediately after the Act of Supremacy in 1534. (4 marks)",
        marks: 4,
        modelAnswer:
          "The Act of Supremacy changed who sat at the top of the English Church — putting the king in place of the Pope — rather than overturning traditional Catholic doctrine. Henry VIII himself remained conservative in belief: he kept the Catholic Mass and most Catholic teachings, having earlier attacked Martin Luther in 1521 to earn the title Defender of the Faith. Although reformers around him such as Cranmer, Cromwell and Anne Boleyn pushed for religious change, Henry kept control of how far reform went. England only moved much further towards Protestantism later in the century, during the reigns of Edward VI and Elizabeth I.",
        markScheme: [
          {
            point: "Explains that 1534 changed leadership (king instead of Pope) rather than core beliefs",
            keywords: ["top", "pope", "authority", "leadership", "head", "control"],
          },
          {
            point: "Explains that Henry kept most Catholic beliefs, such as the Mass",
            keywords: ["catholic", "mass", "beliefs", "teachings", "kept"],
          },
          {
            point: "Supports Henry's Catholic outlook with evidence (attacked Luther 1521 / Defender of the Faith) or contrasts Henry with reformers (Cranmer, Cromwell, Anne)",
            keywords: ["luther", "1521", "defender", "cranmer", "cromwell", "anne", "reformers"],
          },
          {
            point: "Notes that deeper Protestant change came later under Edward VI and Elizabeth I",
            keywords: ["edward", "elizabeth", "later", "reigns"],
          },
        ],
        commonError: "Assuming that breaking with the Pope automatically turned Henry VIII and England Protestant.",
        difficulty: "core",
        guideRef: "break-with-rome",
        hints: [
          "Separate *authority* (who was in charge) from *beliefs* (how people worshipped).",
          "Recall what Henry kept (the Mass) and what he had written in 1521.",
          "Name the later Tudor monarchs under whom England became more Protestant.",
        ],
        strategy: "Look for change AND continuity",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q07",
        question: "Explain the stages by which Henry VIII and Thomas Cromwell closed England's monasteries between 1535 and 1540. (4 marks)",
        marks: 4,
        modelAnswer:
          "The Dissolution moved in careful stages rather than closing all roughly 800 religious houses at once. In 1535 the Valor Ecclesiasticus surveyed the entire Church's wealth, while Cromwell's commissioners visited monasteries and wrote critical reports on the monks. In 1536 an Act of Parliament closed the smaller houses worth under £200 a year. Finally, between 1538 and 1540 the larger houses were pressured into 'surrendering' to the Crown — resisting heads such as the Abbot of Glastonbury were executed in 1539 — until the very last monastery, Waltham Abbey, closed in March 1540.",
        markScheme: [
          {
            point: "Explains stage 1 (1535): Valor Ecclesiasticus wealth survey and commissioners' inspection reports",
            keywords: ["valor", "survey", "commissioners", "reports", "wealth"],
          },
          {
            point: "Explains stage 2 (1536): Act of Parliament closing smaller houses worth less than £200 a year",
            keywords: ["1536", "smaller", "£200", "200", "parliament"],
          },
          {
            point: "Explains stage 3 (1538–1540): larger houses pressured to surrender, with resisting abbots like Glastonbury executed (1539)",
            keywords: ["1538", "larger", "surrender", "glastonbury", "1539", "executed"],
          },
          {
            point: "Gives the final completion detail (Waltham Abbey in March 1540 / roughly 800 houses in total)",
            keywords: ["waltham", "march 1540", "last", "800"],
          },
        ],
        commonError: "Claiming all 800 monasteries were closed in a single Act in 1536 instead of explaining the three stages from 1535 to 1540.",
        difficulty: "core",
        guideRef: "dissolution-of-the-monasteries",
        hints: [
          "Structure your answer chronologically: 1535, 1536, and 1538–1540.",
          "Include the £200 threshold for smaller houses and name Glastonbury or Waltham Abbey.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q08",
        question: "Explain why the Pilgrimage of Grace broke out in October 1536 and how Henry VIII brought it to an end. (4 marks)",
        marks: 4,
        modelAnswer:
          "The rising began in northern England in October 1536 because around 30,000 people, led in Yorkshire by the lawyer Robert Aske, were angry at the closing of the smaller monasteries and threats to traditional Catholic religion. Calling themselves pilgrims, they insisted they were loyal to the king and demanded the removal of 'evil counsellors' such as Thomas Cromwell. Heavily outnumbered, the royal commander — the Duke of Norfolk — promised the rebels a pardon and a parliament, persuading them to go home peacefully. When a fresh rising broke out in early 1537, Henry broke his promises and crushed resistance, executing about 200 people including Aske, who was hanged in chains at York.",
        markScheme: [
          {
            point: "Explains religious causes (closing monasteries, protecting old religion) and/or anger at 'evil counsellors' like Cromwell",
            keywords: ["monasteries", "religion", "catholic", "cromwell", "counsellors"],
          },
          {
            point: "Identifies scale and leadership (~30,000 northern rebels, lawyer Robert Aske, claiming loyalty to Henry)",
            keywords: ["30,000", "30000", "aske", "lawyer", "loyal", "north"],
          },
          {
            point: "Explains Norfolk's negotiation: outnumbered, promised a pardon and a parliament so rebels dispersed",
            keywords: ["norfolk", "outnumbered", "pardon", "parliament", "home"],
          },
          {
            point: "Explains the ruthless ending in 1537: fresh rising gave Henry excuse to break promises, executing ~200 including Aske at York",
            keywords: ["1537", "broke", "200", "executed", "chains", "york"],
          },
        ],
        commonError: "Saying the rebels tried to overthrow Henry VIII or that Norfolk defeated them in a great battle — they claimed loyalty and went home after false promises.",
        difficulty: "core",
        guideRef: "dissolution-of-the-monasteries",
        hints: [
          "Cover both parts of the question: WHY people joined in 1536, and HOW Henry ended it in 1536–37.",
          "Explain why the Duke of Norfolk did not simply attack 30,000 rebels straight away.",
          "Include what happened in early 1537 and the fate of Robert Aske.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q09",
        question: "Explain how the marriage to Anne of Cleves in 1540 led to the fall of Thomas Cromwell. (4 marks)",
        marks: 4,
        modelAnswer:
          "Thomas Cromwell arranged Henry's fourth marriage, to Anne of Cleves in January 1540, to win a German ally at a time when Catholic France and Spain looked ready to unite against England. However, when Anne arrived Henry strongly disliked her, and the foreign threat faded, so the marriage was annulled within six months in July 1540. This failure gave Cromwell's court enemies, led by the Duke of Norfolk's conservative faction, their chance to turn the furious king against his chief minister. Cromwell was arrested and executed on 28 July 1540 — the very same day Henry married Norfolk's niece, Catherine Howard.",
        markScheme: [
          {
            point: "Explains why Cromwell arranged the Cleves marriage (winning a German ally against Catholic France/Spain)",
            keywords: ["german", "ally", "alliance", "france", "spain", "arranged"],
          },
          {
            point: "Explains the quick breakdown (Henry disliked Anne; annulled after six months in July 1540)",
            keywords: ["disliked", "annulled", "six months", "july"],
          },
          {
            point: "Explains how court rivals / Norfolk's faction exploited the failure to turn Henry against Cromwell",
            keywords: ["enemies", "faction", "norfolk", "rivals", "turned"],
          },
          {
            point: "Gives the outcome with precise timing (executed 28 July 1540, same day Henry married Catherine Howard)",
            keywords: ["28 july", "executed", "catherine howard", "same day"],
          },
        ],
        commonError: "Blaming Anne of Cleves's appearance alone without explaining Cromwell's diplomatic purpose and the role of rival court factions.",
        difficulty: "challenge",
        guideRef: "henrys-power-and-image",
        hints: [
          "First explain *why* Cromwell wanted a German marriage in 1540.",
          "Then show how Henry's dislike opened the door for Cromwell's enemies at court.",
          "Include the exact date of Cromwell's execution and who Henry married that same day.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "henry-viii-p3-q10",
        question: "'Using Parliament to carry out the Break with Rome strengthened Parliament just as much as it strengthened the king.' How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "I partly agree, though in the short term the king gained far more power than Parliament. Henry became Supreme Head of the Church through the Act of Supremacy (1534), taking control of bishops, Church courts and Church taxes that had once gone to Rome. He reinforced this with the Treason Act (1534), seized around 800 monasteries' wealth between 1536 and 1540, brought Wales under English law and was declared King of Ireland in 1541. However, because Cromwell used Acts of Parliament — Appeals (1533), Succession (1534) and Supremacy (1534) — to make these huge changes, Parliament's authority quietly grew too. Using statute law made the Break harder to undo, and showed that Parliament now had a recognised role in deciding religion and the royal succession. Overall, Henry VIII was clearly the main winner by 1547, since he still directed policy and summoned Parliament, yet by relying on it so heavily he made Parliament a much more important partner in English government.",
        markScheme: [
          {
            point: "Explains how Henry's power grew over the Church (Supreme Head 1534, courts, taxes, bishops, Treason Act)",
            keywords: ["supreme head", "supremacy", "1534", "courts", "taxes", "treason"],
          },
          {
            point: "Gives further evidence of royal power (Dissolution wealth, Wales Acts, King of Ireland 1541)",
            keywords: ["monasteries", "dissolution", "wealth", "wales", "ireland", "1541"],
          },
          {
            point: "Explains how Cromwell used specific Acts of Parliament (Appeals, Succession, Supremacy)",
            keywords: ["cromwell", "appeals", "succession", "acts", "statute"],
          },
          {
            point: "Explains why this quietly increased Parliament's importance (force of law, deciding religion/succession, harder to undo)",
            keywords: ["important", "authority", "undo", "religion", "partner", "grew"],
          },
          {
            point: "Weighs king versus Parliament directly (e.g. Henry still directed policy in the short term vs long-term precedent)",
            keywords: ["short term", "directed", "summoned", "however", "relied", "heavily"],
          },
          {
            point: "Reaches a clear, supported judgement answering 'how far'",
            keywords: ["overall", "partly", "agree", "main winner", "judgement", "because"],
          },
        ],
        commonError: "Arguing that either Henry had total absolute power OR Parliament took control from Henry — both grew stronger, but in different ways.",
        difficulty: "challenge",
        guideRef: "henrys-power-and-image",
        hints: [
          "Plan two sides: how did the Break make Henry far stronger, and how did using Acts of Parliament raise Parliament's status?",
          "Include named Acts (1533 Appeals, 1534 Succession and Supremacy) and wider gains (Dissolution, Wales, Ireland).",
          "Judge 'how far': did they gain *equally* by 1547, or did Henry gain more in the short term while leaving Parliament stronger too?",
        ],
        strategy: "Weigh both sides, then judge",
      },
    ],
  },
  // =========================================================== WRITTEN PAPER 4
  {
    id: "henry-viii-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "henry-viii-p4-q01",
        question: "Describe two early actions Henry VII took after Bosworth to weaken opponents and advertise unity. (2 marks)",
        marks: 2,
        modelAnswer:
          "First, Henry VII dated the start of his reign from 21 August 1485 — the day before the Battle of Bosworth — so that anyone who had fought for Richard III could be branded a traitor and stripped of land. Second, in January 1486 he married Elizabeth of York and promoted the Tudor rose, combining the red rose of Lancaster and white rose of York to show the rival houses were united.",
        markScheme: [
          {
            point: "Describes dating his reign from 21 August 1485 so Bosworth opponents could be treated as traitors",
            keywords: ["21 august", "day before", "traitor", "traitors", "lands"],
          },
          {
            point: "Describes marrying Elizabeth of York (Jan 1486) and/or creating the Tudor rose to unite Lancaster and York",
            keywords: ["elizabeth of york", "1486", "tudor rose", "red", "white", "lancaster"],
          },
        ],
        commonError: "Writing only vague points like 'he was clever' without naming the 21 August backdating or the marriage/Tudor rose.",
        difficulty: "warmup",
        guideRef: "wars-of-the-roses",
        hints: [
          "One action used a clever choice of date in August 1485; the other used a royal wedding and a symbol.",
          "Include specific details: 21 August, Elizabeth of York, red and white roses.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q02",
        question: "Describe what happened at the Field of the Cloth of Gold in June 1520 and explain why Henry VIII staged it. (2 marks)",
        marks: 2,
        modelAnswer:
          "Organised by Cardinal Wolsey near Calais, the Field of the Cloth of Gold was a two-week meeting between Henry VIII and King Francis I of France filled with tents of golden cloth, lavish feasting and jousting tournaments. Henry staged it to dazzle Francis I with England's wealth and power and to celebrate a grand peace between the two kingdoms, even though that peace did not last.",
        markScheme: [
          {
            point: "Describes key features (near Calais, meeting Francis I, organised by Wolsey, golden tents, feasts, jousting)",
            keywords: ["calais", "francis", "wolsey", "tents", "jousting", "feasting"],
          },
          {
            point: "Explains the purpose (display wealth and power / celebrate peace with France, though it did not last)",
            keywords: ["wealth", "power", "peace", "impress", "dazzle", "last"],
          },
        ],
        commonError: "Confusing Francis I of France with Emperor Charles V, or claiming the meeting was about Henry's annulment.",
        difficulty: "warmup",
        guideRef: "young-henry",
        hints: [
          "State who Henry met, where it happened and who organised it.",
          "Explain both the display of wealth and the short-lived peace.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q03",
        question: "Explain why young Henry VIII was admired as a 'Renaissance prince', and give one reason historians treat flattering court reports from 1509–1520 carefully. (3 marks)",
        marks: 3,
        modelAnswer:
          "As a young king Henry fitted the Renaissance ideal physically and culturally: he was tall, athletic and a champion at jousting, hunting, archery and tennis, while also well educated — speaking French and Latin, writing music and debating theology. He also displayed royal generosity and splendour, arresting his father's unpopular tax collectors Empson and Dudley and hosting magnificent court events. However, historians treat admiring accounts such as the 1515 Venetian diplomat's report carefully because of their provenance: courtiers and foreign diplomats often flattered kings or judged by impressive appearances rather than proving how well Henry governed.",
        markScheme: [
          {
            point: "Explains Henry's athletic/physical qualities (tall, jousting, hunting, archery, tennis)",
            keywords: ["athletic", "tall", "jousting", "hunting", "archery", "tennis"],
          },
          {
            point: "Explains his educated/cultured or magnificent side (French, Latin, music, theology, splendid court)",
            keywords: ["french", "latin", "music", "theology", "educated", "splendour", "generosity"],
          },
          {
            point: "Explains a provenance caution for flattering reports (courtiers/diplomats flattered kings or judged appearance, not actual government)",
            keywords: ["provenance", "diplomat", "flattered", "appearances", "governed", "1515", "courtiers"],
          },
        ],
        commonError: "Describing Henry only as fat and unhealthy — that was late in his reign after his 1536 jousting injury — or forgetting to evaluate why contemporary reports might flatter him.",
        difficulty: "core",
        guideRef: "young-henry",
        hints: [
          "Cover BOTH halves of the Renaissance ideal: physical sports AND education/culture.",
          "For the second part, use provenance (NOP): why might a courtier or foreign diplomat praise a young king?",
        ],
        strategy: "Check the provenance (NOP)",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q04",
        question: "Explain how events in Europe trapped Pope Clement VII and blocked Henry VIII's annulment between 1527 and 1529. (3 marks)",
        marks: 3,
        modelAnswer:
          "In May 1527 troops belonging to Emperor Charles V sacked Rome, leaving Pope Clement VII effectively under the Emperor's control. Crucially, Charles V was Catherine of Aragon's nephew and the most powerful ruler in Europe, ruling Spain and the Empire, so he fiercely opposed any ruling that would humiliate his aunt. Because Clement VII dared not anger Charles, he stalled for time, sending Cardinal Campeggio to London in 1529 only to adjourn the Blackfriars court in July and recall the case to Rome.",
        markScheme: [
          {
            point: "Identifies the May 1527 sack of Rome by Emperor Charles V's troops leaving the Pope under his control",
            keywords: ["may 1527", "charles", "sacked", "rome", "control", "troops"],
          },
          {
            point: "Explains Charles V's relationship to Catherine (her nephew) and his political power in Europe",
            keywords: ["nephew", "catherine", "spain", "powerful", "aunt", "offend"],
          },
          {
            point: "Links this pressure to the Pope's delaying tactics (Blackfriars adjourned in July 1529 and recalled to Rome)",
            keywords: ["delayed", "stalled", "campeggio", "blackfriars", "adjourned", "recalled"],
          },
        ],
        commonError: "Calling Charles V Catherine's brother or father — he was her nephew — or explaining why Henry wanted an annulment instead of why the Pope refused.",
        difficulty: "core",
        guideRef: "the-great-matter",
        hints: [
          "Focus on European politics, especially what happened in May 1527.",
          "State the exact family link between Charles V and Catherine of Aragon, then link it to July 1529.",
        ],
        strategy: "Zoom out to the big picture",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q05",
        question: "Explain how religious arguments and Catherine of Aragon's own determination made the 'Great Matter' harder to resolve. (4 marks)",
        marks: 4,
        modelAnswer:
          "Henry VIII turned the dispute into a clash of conscience and Bible law by citing the book of Leviticus, which warns that a man who marries his brother's wife will be childless, claiming the earlier Pope's dispensation had been wrong. However, Catherine fought back with her own strong case: she swore that her brief marriage to Prince Arthur had never been consummated, meaning the Leviticus ban did not apply and her marriage to Henry was completely valid (while her supporters cited Deuteronomy). Rather than quietly stepping aside into a nunnery, Catherine knelt before Henry at the Blackfriars court in 1529 and formally appealed to Rome. Because both sides claimed God's law was on their side and Catherine refused to yield, Pope Clement VII had even stronger grounds to delay and call the case back to Rome.",
        markScheme: [
          {
            point: "Explains Henry's Bible argument from Leviticus (brother's wife / childless / dispensation invalid)",
            keywords: ["leviticus", "brother", "childless", "dispensation", "invalid", "conscience"],
          },
          {
            point: "Explains Catherine's counter-argument (marriage to Arthur never consummated, so marriage to Henry valid)",
            keywords: ["arthur", "consummated", "valid", "deuteronomy", "swore"],
          },
          {
            point: "Explains Catherine's active resistance (appealing publicly at Blackfriars 1529 and appealing to Rome)",
            keywords: ["blackfriars", "1529", "knelt", "appealed", "rome", "refused"],
          },
          {
            point: "Links both factors to show why the case could not be settled quickly in England",
            keywords: ["delay", "recalled", "settled", "clash", "because", "grounds"],
          },
        ],
        commonError: "Mentioning only Henry's Leviticus argument while forgetting Catherine's claim that her marriage to Arthur was never consummated.",
        difficulty: "core",
        guideRef: "the-great-matter",
        hints: [
          "Explain Henry's case from Leviticus first, then Catherine's reply about Prince Arthur.",
          "Describe what Catherine actually did in 1529 instead of giving in.",
          "Link their clash to why the case dragged on and went back to Rome.",
        ],
        strategy: "Link the factors",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q06",
        question: "How useful are the reports of Thomas Cromwell's commissioners (1535–1536) to a historian studying why Henry VIII closed the monasteries? (4 marks)",
        marks: 4,
        modelAnswer:
          "The commissioners' reports are useful for showing the official justification Henry VIII's government put forward: they described lazy monks, broken rules and bad behaviour, helping explain how Cromwell persuaded Parliament to pass the 1536 Act closing smaller houses. However, their provenance makes them unreliable as a true picture of monastic life or of Henry's main motives. The commissioners were chosen and paid by Cromwell, often spent only a day or two at each house, and knew he wanted excuses to close them — so they almost certainly exaggerated, even if a few small houses were poorly run. From other evidence, such as the Valor Ecclesiasticus (1535), historians know the chief motives were really money and removing loyalty to the Pope. Overall, the reports are limited for judging how corrupt monks really were, but very useful as evidence of the propaganda case used to justify the Dissolution.",
        markScheme: [
          {
            point: "Explains usefulness: shows the official excuses/claims (lazy monks, broken rules) used to justify closing houses",
            keywords: ["official", "justification", "lazy", "broken rules", "excuses", "1536"],
          },
          {
            point: "Evaluates provenance as a limitation (paid/chosen by Cromwell, quick one- or two-day visits, wrote what he wanted to hear)",
            keywords: ["provenance", "paid", "day or two", "quickly", "wanted", "exaggerated", "biased"],
          },
          {
            point: "Cross-checks with own knowledge of the real motives (money / Valor Ecclesiasticus 1535 / papal loyalty)",
            keywords: ["valor", "money", "wealth", "pope", "loyalty", "1535"],
          },
          {
            point: "Reaches a balanced 'useful for what?' judgement",
            keywords: ["overall", "useful", "limited", "propaganda", "judgement"],
          },
        ],
        commonError: "Dismissing the reports as completely useless just because they are biased — biased sources are still valuable for showing government propaganda and excuses.",
        difficulty: "challenge",
        guideRef: "dissolution-of-the-monasteries",
        hints: [
          "Ask 'useful for what?' — what can biased official reports STILL show a historian?",
          "Apply NOP: who paid the commissioners, how long did they stay and what result was expected?",
          "Contrast their claims with the Valor Ecclesiasticus (1535) and finish with a balanced judgement.",
        ],
        strategy: "Ask \"useful for what?\"",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q07",
        question: "Explain why the Act in Restraint of Appeals (1533) and the Act of Supremacy (1534) were both turning points in royal power. (4 marks)",
        marks: 4,
        modelAnswer:
          "The Act in Restraint of Appeals (1533) was a turning point because it banned English legal cases from being appealed to Rome. Without it, Catherine of Aragon could have appealed to the Pope to overturn Archbishop Cranmer's May 1533 ruling annulling her marriage; with it, English courts became final inside Henry's realm. The Act of Supremacy (November 1534) went even further by declaring Henry, his heirs and successors the only 'supreme head in earth of the Church of England'. Together, these two Acts removed the one independent authority in England that had answered to a foreign power, putting Church courts, bishops and Church taxes directly under the Crown.",
        markScheme: [
          {
            point: "Explains the Act in Restraint of Appeals (1533) stopping appeals from English courts to Rome",
            keywords: ["appeals", "1533", "banned", "courts", "rome"],
          },
          {
            point: "Links Appeals to Cranmer's May 1533 ruling so Catherine could not overturn it via the Pope",
            keywords: ["cranmer", "may 1533", "catherine", "overturn", "annulling", "final"],
          },
          {
            point: "Explains the Act of Supremacy (Nov 1534) making Henry and his successors Supreme Head of the Church of England",
            keywords: ["november 1534", "supreme head", "heirs", "successors", "church of england"],
          },
          {
            point: "Explains the combined shift in royal power (removing Rome's authority over Church courts, bishops and taxes)",
            keywords: ["together", "bishops", "taxes", "foreign", "crown", "independent"],
          },
        ],
        commonError: "Treating both Acts as if they did the same thing — Appeals (1533) blocked legal appeals to Rome, while Supremacy (1534) made Henry head of the Church.",
        difficulty: "core",
        guideRef: "break-with-rome",
        hints: [
          "Keep the two Acts separate: what exact legal block did 1533 create, and what title did November 1534 grant?",
          "Explain why Cranmer needed the 1533 Act before his May ruling.",
          "Finish by summing up what authority shifted from Rome to the English king.",
        ],
        strategy: "Use the chronology",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q08",
        question: "Explain how the Great Bible title page (1539) and Tudor coins worked as royal propaganda, and describe one problem with Henry VIII's coinage late in his reign. (4 marks)",
        marks: 4,
        modelAnswer:
          "The title page of the Great Bible (1539) was powerful religious propaganda because it showed Henry VIII handing God's word down to his bishops and subjects, placing the king — not the Pope — directly between God and the English people as Supreme Head of the Church. Coins worked just as effectively on an everyday level: stamped with the king's portrait and royal titles, they passed through ordinary people's hands across the whole country, constantly reminding everyone who ruled. However, late in his reign Henry needed cash for expensive wars, so he reduced the amount of silver in his coins. As the thin silver coating wore away, the copper underneath showed through on the highest part of his portrait — his nose — earning him the mocking nickname 'Old Coppernose' and undermining his magnificent image.",
        markScheme: [
          {
            point: "Explains the Great Bible title page (1539): Henry handing God's word to bishops/people as Supreme Head instead of the Pope",
            keywords: ["bible", "1539", "god", "bishops", "supreme head", "pope"],
          },
          {
            point: "Explains how coins worked as propaganda (king's portrait/titles seen daily by ordinary people nationwide)",
            keywords: ["portrait", "ordinary", "hands", "country", "daily", "titles"],
          },
          {
            point: "Describes debasement late in the reign (lowering silver content to pay for wars)",
            keywords: ["silver", "wars", "reduced", "lowered", "money", "cash"],
          },
          {
            point: "Describes the copper showing through on his portrait's nose and the nickname 'Old Coppernose'",
            keywords: ["copper", "nose", "coppernose", "wore", "nickname"],
          },
        ],
        commonError: "Forgetting the second half of the question about 'Old Coppernose', or blaming the nickname on Henry's 1536 jousting injury.",
        difficulty: "core",
        guideRef: "henrys-power-and-image",
        hints: [
          "Explain the message of the 1539 Bible picture first, then why coins reached far more people than palace paintings.",
          "For the late-reign problem, think about silver, copper and a mocking nickname.",
        ],
        strategy: "Use precise evidence",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q09",
        question: "'The Pilgrimage of Grace was a serious threat to Henry VIII, yet he defeated it easily.' How far do you agree? (5 marks)",
        marks: 5,
        modelAnswer:
          "I agree that the Pilgrimage of Grace was a serious threat, but I disagree that Henry defeated it easily. In October 1536 around 30,000 northern rebels, led in Yorkshire by Robert Aske, rose to defend the monasteries and the old religion and to remove 'evil counsellors' like Cromwell. The Duke of Norfolk's royal army was heavily outnumbered, which proves Henry could not crush them easily by force. Instead, Norfolk had to buy time by promising a pardon and a parliament so the rebels would disperse. Henry was only able to destroy the movement because the pilgrims genuinely declared loyalty to him and trusted his word — and when a fresh rising broke out in early 1537, Henry broke his promises and executed about 200 people, hanging Aske in chains at York. Overall, the rising posed a major military and political danger, and Henry overcame it through deception and delayed ruthlessness rather than an easy battlefield victory.",
        markScheme: [
          {
            point: "Supports 'serious threat' with evidence (~30,000 rebels in Oct 1536, Robert Aske, broad anger over monasteries/religion)",
            keywords: ["30,000", "30000", "1536", "aske", "monasteries", "religion"],
          },
          {
            point: "Challenges 'defeated easily' using Norfolk being heavily outnumbered and forced to negotiate (pardon and parliament)",
            keywords: ["norfolk", "outnumbered", "pardon", "parliament", "negotiate", "disperse"],
          },
          {
            point: "Explains how the rebels' own loyalty / trust in royal promises helped Henry regain control",
            keywords: ["loyal", "loyalty", "trusted", "word", "deception"],
          },
          {
            point: "Explains the ruthless 1537 aftermath (fresh rising, broken promises, ~200 executed including Aske at York)",
            keywords: ["1537", "broke", "200", "executed", "chains", "york"],
          },
          {
            point: "Reaches a clear judgement distinguishing the first half of the statement from the second",
            keywords: ["overall", "disagree", "agree", "deception", "danger", "judgement"],
          },
        ],
        commonError: "Agreeing or disagreeing with the whole statement at once instead of testing both halves ('serious threat' AND 'defeated easily').",
        difficulty: "challenge",
        guideRef: "dissolution-of-the-monasteries",
        hints: [
          "Split the statement into two claims: (1) Was it a serious threat? (2) Did Henry defeat it easily?",
          "Use the numbers (30,000 rebels vs an outnumbered Duke of Norfolk) to test both halves.",
          "Explain how false promises in 1536 led to 200 executions in 1537, then state your verdict.",
        ],
        strategy: "Weigh both sides, then judge",
      },
      {
        kind: "written",
        id: "henry-viii-p4-q10",
        question: "'Henry VII had a harder task keeping the throne after 1485 than Henry VIII had keeping it after 1509.' How far do you agree? (6 marks)",
        marks: 6,
        modelAnswer:
          "I largely agree, especially when comparing the start of each king's reign. Henry VII won the crown by force at Bosworth in 1485 with a weak blood claim through Margaret Beaufort, after 30 years of civil war had shown nobles could topple kings. He had to unite Lancaster and York by marrying Elizabeth of York (1486), defeat dangerous pretenders like Lambert Simnel at Stoke (1487) and Perkin Warbeck (captured 1497, executed 1499), and restrain nobles using bonds and limits on private armies. By contrast, Henry VIII inherited peacefully in 1509 aged 17, carrying the blood of both Lancaster and York, with a full treasury and no rival claimants. However, keeping power securely later in his reign was still challenging for Henry VIII: his lack of a surviving son triggered the Great Matter, breaking with Rome provoked principled opposition from men like Sir Thomas More (executed 1535), and the Dissolution sparked the Pilgrimage of Grace of 30,000 rebels in 1536. Overall, Henry VII faced the harder task because his right to rule was challenged from day one, whereas Henry VIII's biggest crises arose mid-reign from his own radical policies and succession fears.",
        markScheme: [
          {
            point: "Explains why Henry VII's task was hard (won by battle 1485, weak claim via Margaret Beaufort, Wars of the Roses precedent)",
            keywords: ["bosworth", "weak", "beaufort", "battle", "wars of the roses"],
          },
          {
            point: "Gives specific evidence of threats Henry VII overcame (Simnel/Stoke 1487, Warbeck 1497/99, noble bonds/private armies, Elizabeth of York)",
            keywords: ["simnel", "stoke", "warbeck", "bonds", "private armies", "elizabeth of york"],
          },
          {
            point: "Contrasts with Henry VIII's much easier inheritance in 1509 (peaceful, blood of both houses, full treasury, no rivals)",
            keywords: ["peaceful", "17", "both", "treasury", "no rival", "inherited"],
          },
          {
            point: "Challenges the statement with serious mid-reign threats Henry VIII faced (succession crisis / Great Matter / Catholic opposition like More and Fisher)",
            keywords: ["great matter", "son", "more", "fisher", "1535", "opposition"],
          },
          {
            point: "Adds the Pilgrimage of Grace (1536, ~30,000 rebels) as major domestic resistance to Henry VIII",
            keywords: ["pilgrimage", "1536", "30,000", "30000", "dissolution", "rebels"],
          },
          {
            point: "Reaches a supported comparative judgement weighing early dynastic insecurity against later self-made crises",
            keywords: ["overall", "largely", "agree", "day one", "judgement", "whereas"],
          },
        ],
        commonError: "Writing only about 1485 and 1509 without considering the major challenges Henry VIII faced in the 1530s, such as the Pilgrimage of Grace.",
        difficulty: "challenge",
        guideRef: "wars-of-the-roses",
        hints: [
          "Compare both kings directly rather than writing two separate mini-essays.",
          "Show why 1485–1509 was full of dynastic threats for Henry VII, while 1509 was smooth for Henry VIII.",
          "Then ask: did Henry VIII stay completely free of danger in the 1530s? Use the Pilgrimage of Grace and opposition to the Break before reaching your judgement.",
        ],
        strategy: "Compare case studies",
      },
    ],
  },
];
