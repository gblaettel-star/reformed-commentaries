# 1–2 Thessalonians: scholar-lens review (Weima / Green / Fee as lens)

Reviewers (lens): Jeffrey A. D. Weima (BECNT); Gene L. Green (Pillar); Gordon D. Fee (NICNT), especially for other views.

45 edit operations (about 30 changes):
- /tmp/claude-0/s/678602637162/scratchpad/lens/th1.py: 31 operations. `apply.py --dry`: ok 31 edits. `quotecheck.py`: 7 cited quotes, 0 suspect.
- /tmp/claude-0/s/678602637162/scratchpad/lens/th1.raw.py: 1 `note` edit (4:17). Tested on a scratch copy: the assert passes and the JSON is valid.
- /tmp/claude-0/s/678602637162/scratchpad/lens/th2.py: 14 operations, including 2 to the introduction. `apply.py --dry`: ok 14 edits. `quotecheck.py`: 5 cited quotes, 0 suspect.
- No raw file was needed for 2 Thessalonians.

ESV wording was checked with verse.py for: Luke 21:19, 34, 36; 1 Corinthians 13:7, 10; 16:17; Philippians 3:17; Romans 15:22; 16:5; Acts 18:5; 21:21; Exodus 23:19; Ephesians 1:4; Mark 13:14, 32; Matthew 24:10–12; 25:10; Acts 28:15–16; 1 Thessalonians 3:1, 3; 4:13; 5:3; 2 Thessalonians 2:2, 10, 14, 15; 3:17.

The lens scholars are never quoted or cited for the commentary's own view. Weima is named once, as a defender of the "infants" reading at 2:7, which the commentary does not adopt. Fee is named once, as a continuationist at 5:19–22. The other new names are also holders of views the commentary does not take:
- Abraham Malherbe (2:1–12 not a defence against real charges);
- William Wrede (2 Thessalonians not by Paul);
- Charles Wanamaker (2 Thessalonians written first).

## The most important fixes
1. **1 Thess 5:20 (chronology error).** The note explained the Thessalonians' scorn of prophecy by the false "day of the Lord" message of 2 Thessalonians 2:2. That message came after this letter. It now says Paul gives no reason, offers a possible one, and cites 2 Thess 2:2 only as showing how easily such claims could unsettle a church.
2. **1 Thess 4:9 (factual error).** The note said *peri de* ("now concerning") appears at 4:13. It appears at 4:9 and 5:1 only; 4:13 has a plain *peri*.
3. **1 Thess 4:17, the meeting (apantēsis).** The note, the box and the `note` field all presented the escort-back custom as the meaning of the word. They now state it as the lexicons do: the ordinary word for a meeting, often used of a formal welcome of a dignitary. The word alone does not settle the direction of travel, though in its other New Testament uses those who go out to meet someone come back with him (Matthew 25:10; Acts 28:16). The box still lands where positions.json does, and the position's own sentence ("used of citizens going out…") stays accurate. The parallel claim about *parousia* (1 Thess 2:19; 2 Thess 2:1) is fixed the same way: its ordinary sense is presence or arrival (1 Corinthians 16:17), and it was also used of a ruler's visit.
4. **1 Thess 3:3, *sainō*.** The whole note ("coaxed, not crushed… a wagging tail, not a battering ram") was built on the word's history. The lexicons give "shaken, disturbed" here, "by these afflictions". The fawning sense is kept as a minority reading, and the application on erosion is kept.
5. **2 Thessalonians, authorship (introduction).** The pseudonymity case lacked its strongest points: the signature "in every letter" as a sign of a later collection, and the reply that a forger would naturally warn against forgeries. Wrede (1903) is named as the classic holder. The answer is now stronger. Jesus' own teaching already joins signs that come first with a day no one knows (Mark 13:14, 32). And a letter to a real church about its own troubles is hard to picture as an invention that church accepted. Wanamaker's view that 2 Thessalonians came first is noted in one clause.

## Other views at their strongest
- **1 Thess 2:1–2**: "His denials show the charge" is now "most likely". Malherbe's reading is given: Paul presents himself as a model, in the philosophers' style, with no real charges behind it. The answer is the defence of his absence (2:17–3:5) and the appeals to witnesses.
- **1 Thess 2:7, *nēpioi*/*ēpioi***: the "infants" reading now gets its real case:
  - the stronger and earlier manuscript support;
  - it is the harder reading;
  - Paul piles up family pictures here: infant, mother, father, orphan.
  - Weima is named as its leading defender.
  - The case for "gentle" is also given: the preceding word ends in the same letter, so a copyist could have doubled it or dropped it.
- **1 Thess 4:4, *skeuos***: the "wife" reading's real strength is now stated. *Ktaomai* normally means to acquire, and Jewish writers could call a wife a man's vessel (compare 1 Corinthians 7:2). The answer for "body": the verb can mean to gain mastery over what is one's own (Luke 21:19), and the command is to each one, single and married.
- **1 Thess 4:11–12**: the patronage explanation of the idleness is now beside the eschatological one: clients expecting richer believers to support them. This matches the 2 Thessalonians introduction and 3:6.
- **1 Thess 5:19–22 box**: Fee is named with Grudem as a continuationist holder. Grudem's distinct "lesser prophecy" point stays attributed to him alone. The landing, from the audit's fix, is unchanged.
- **2 Thess 2:3, *apostasia***: the "revolt of humanity at large" reading now has its case: the deceived are "those who are perishing" (v. 10), while the believers stand. The answer: the word describes defection by those who belonged (Acts 21:21, "to forsake Moses"), and Matthew 24:10–12. The landing is unchanged.
- **2 Thess 2:13, firstfruits**: the textual note now weighs both readings:
  - for firstfruits: Paul's use of *aparchē* (Romans 16:5; 1 Corinthians 16:15), and that he nowhere else uses "from the beginning" of election;
  - for from the beginning: Philippi's converts came before Thessalonica's.
  - The main note now explains firstfruits as belonging to God (Exodus 23:19), and no longer as simply "among the first converts".
- **1 Thess 3:13 box**: adds that if the "holy ones" are angels (Zechariah 14:5; 2 Thess 1:7), as is quite possible, the "for/with his saints" two-stage reading loses its starting point.

## Order of the end, and consistency with positions.json
- **1 Thess 4:16, "rise first"**: "first" is set against the "then" of v. 17, the living being caught up. It is not a first resurrection a thousand years before the rest. The premillennial appeal to Revelation 20:4–6 is named. All are raised, the just and the unjust, at the one coming. This agrees with "Resurrection and judgment" and "The millennium".
- **1 Thess 4:13 box and 4:14**: "God will bring them with Jesus: they are with him now" is now hedged as the most natural reading. The other reading, that God brings the raised dead to be with Jesus, is given at 4:14. The intermediate-state landing rests, as positions.json does, on Philippians 1:23, 2 Corinthians 5:8 and Luke 23:43.
- **2 Thess 2:1**: the one article over "coming" and "gathering" was pressed as proof. The note now admits the grammar alone cannot prove it, and says nothing in the passage pulls the two apart.
- **2 Thess 2:11–12 box**: adds the "left to act in their sin" wording, with the 1689 Confession 3.3, as CLAUDE.md and positions.json ("Those not chosen") require. The sending of the delusion is judicial. It is not God working unbelief as he works faith, which is the equal-ultimacy view.
- **1 Thess 1:10**: the present participle *rhyomenon* was pressed ("the deliverance is a fact now"). It now names him by what he does, Jesus our Rescuer. The rescue is from the coming wrath, and it is already secured. The heading becomes "The Rescuer is the comfort."

## Connections added
- **1 Thess 5:3**: Paul passes on Jesus' teaching in Luke 21:34–36. *Aiphnidios* ("sudden") appears only in Luke 21:34 and 1 Thess 5:3. The same word for escape is used in both, and the drunkenness and the call to stay awake are common to both. This is a new paragraph.
- **1 Thess 2:13**: *paralambanō* is Paul's word for receiving handed-on teaching (1 Corinthians 15:1–3; 2 Thess 3:6). It was described as "the ordinary term for taking delivery".
- **1 Thess 5:9**: *peripoiēsis* is linked to 2 Thess 2:14 ("so that you may obtain the glory"). The invented "heir coming into an estate" picture is dropped.
- **1 Thess 2:15**: the Greek has no punctuation, so the comma before "who killed" is an editor's choice. Read without it, the clause says which Jews Paul means.
- **1 Thess 3:1–2**: Paul no longer gives up "his only companion". Silas may also have been sent out, and later came "from Macedonia" with Timothy (Acts 18:5).

## Word claims read off parts or origins (house rule)
- *typos* (1 Thess 1:7; 2 Thess 3:9) is no longer "the impression a stamp leaves". It is a pattern or model. 1 Thess 1:7 also notes the singular: the church as a whole.
- *dolos* (2:3) is no longer "the angler's art". *Dokimazō* (2:4; 5:21) is no longer "the metalworker's word". It means to test and approve, used of assaying metal and of examining men for public office.
- *enkoptō* (2:18) is no longer "breaking up a road". It means to hinder, as in Romans 15:22, the same fix as the 1 Corinthians and Romans reviews. 3:11 is adjusted to match.
- *stegō* (3:1) is no longer "as a roof holds out rain". It means to bear or endure (1 Corinthians 13:7).
- *ataktos/atakteō* (1 Thess 5:14; 2 Thess 3:6, 7) is no longer "first described soldiers…", and no longer "in everyday Greek meant shirking work". It means disorderly, out of line. The soldier use is given as one use, and the papyrus apprenticeship contract as showing that the verb *could* mean failing to turn up for work.
- *hyperauxanō*, *pleonazō* and *hypomonē* (2 Thess 1:3–4) are no longer "a vine outruns its trellis", "running past the brim" (that is *perisseuō*'s picture) or "stays under a load". They now follow the lexicons.

## Checked and left alone (sound)
- The man of lawlessness box (2 Thess 2:3) and its open departure from 1689 26.4. Also the restrainer (2:6–7), the temple (2:4), the 2:8 Armageddon note and the 2:15 tradition box. All agree with positions.json and the differ-box audit.
- The audit's fixes are all kept. These are 1 Thess 1:4 (election box), 1:10 (shortened box), 2:13, 4:17 (millennium cut) and 5:19–22, and 2 Thess 1:9, 2:11–12 and 3:6. No box was cut or retitled, and the 2 Thess 1:8 pointer still finds "eternal punishment or annihilation?".
- Hell and *olethros* (1 Thess 5:3; 2 Thess 1:9), "away from the presence" with the Isaiah 2:10 LXX echo, and the source/separation uncertain wording.
- Church discipline (2 Thess 3:6, 14–15): a stage short of excommunication, aimed at restoration.
- The pseudo-Demosthenes quotation, the Adam Smith quotation and the "non fui…" epitaph.
- Caligula AD 40, Antiochus 167 BC, Gallio and Delphi, and the politarchs.
- 4:6 (sexual, not business), *theodidaktoi*, *keleusma*, *harpazō*/*rapiemur*, and the 5:10 awake/asleep discussion.
- Every abuse note already names the police (1 Thess 3:3; 4:6; 2 Thess 1:6–7).

## Considered and not done
- 1 Thess 1:1 and 2:7–12 say "a few weeks" or "a month or so" for Paul's stay, while the introduction says "some weeks longer" (Philippians 4:16, more than one gift). This is minor and not worth an edit.
- 1 Thess 5:17, *adialeiptōs* "could describe a persistent cough": I am not certain of the source. Garry may want it checked, or the image dropped.
- 1 Thess 5:23, *holoteleis* "right to the finish" leans on *telos*. This is minor and not changed.
- 2 Thess 2:9–10: Keller is introduced as "Timothy Keller often pointed out, drawing on … Cranmer, that…", which is close to the house form but not exact. Left alone.

## For Garry
- No position change is needed. Every edit agrees with positions.json: "One return, no secret rapture", "Resurrection and judgment", "The millennium", "The intermediate state", "Hell", "The man of lawlessness", "Those not chosen", "Prophecy today", "Church discipline".
- positions.json has no entry on the *apostasia* of 2 Thess 2:3 (a falling away in the church, or a wider revolt). The notes hold "within the professing church, joined to the world's revolt" and now give the other reading fairly. Add an entry only if you want one.
- positions.json's 1 Thessalonians 4 sentence, "The word for meeting was used of citizens going out to welcome a coming king and escort him back", is accurate as it stands. If you want it to match the notes exactly, "was often used" would do it.
- "Other authorship" in positions.json does not mention 2 Thessalonians. The introduction defends Paul's authorship and now gives the critical case fairly.
