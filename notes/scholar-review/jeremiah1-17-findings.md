# Jeremiah introduction and 1–17: scholar-lens review (J. A. Thompson / Derek Kidner / Philip G. Ryken / F. B. Huey, with Holladay, Carroll and Brueggemann for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/jer1.py: 26 edit operations, BOOK='jeremiah'. The introduction (chapter 0 overview, one `intro_replace`) and chapters 1–17 (verseByVerse) only; nothing outside that range is touched.
- No raw file was needed: every change sits in a field apply.py reaches.

Test results:
- `apply.py --dry`: ok 26 edits for jeremiah.
- `quotecheck.py`: 9 cited quotes checked, 0 suspect.
- The file was applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/jer1/sim). The JSON loads, and only these fields differ: the chapter 0 overview and the verseByVerse of chapters 1, 2, 3, 4, 6, 7, 8, 9, 11, 13, 15 and 17. No straight quotes were added. I read the changed paragraphs back for flow.
- ESV wording checked with verse.py: Jeremiah 1:5; 2:16; 3:6, 12, 22; 4:2, 23; 6:16, 22; 8:8; 9:24; 11:3; 13:22; 15:2, 13, 19; 17:13; 20:4; 25:3, 9; 31:6, 15; 36:2, 4; 43:11; Genesis 1:10; 37:2; Exodus 2:6; 2 Kings 17:24; 23:15, 19; 2 Chronicles 34:6; Psalm 139:13; Isaiah 49:1; Amos 3:2; Matthew 11:29; 1 Corinthians 1:31; 2 Corinthians 10:17; Revelation 13:10.
- Note: other agents are editing other Jeremiah ranges in the same file. Every anchor here is in chapters 0–17, so the file should still apply after theirs. Run `--dry` again on the live file before publishing.

The repo was not touched. No lens scholar is quoted or cited for the commentary’s own view. Two scholars are named, each only as the holder of a view the commentary does not take, and only where the view is certainly theirs: William L. Holladay (Josiah’s thirteenth year as Jeremiah’s birth year) and Sigmund Mowinckel (the prose sermons as a separate, later source). Herodotus is named for a fact.

## The New Testament’s use of Jeremiah 1–17, stated in both settings
- **7:11 (Mark 11:17).** Added that “a den of robbers” is word for word the Greek of Jeremiah (*spēlaion lēstōn*), and that Jeremiah’s sense carries over: the temple had become a refuge where wrongdoers felt safe, not merely a place where trade went on. The existing note already joined Isaiah 56:7 and gave Luke 19:46.
- **9:24 (1 Corinthians 1:31; 2 Corinthians 10:17).** “Paul quotes this verse twice” overstated it. Now: Paul sums up verses 23–24 in one line rather than quoting them word for word; the Greek of Hannah’s song (1 Samuel 2:10) had already drawn on them; and in Paul’s sentence “the Lord” is Christ (1 Corinthians 1:30–31).
- **6:16 (Matthew 11:29).** Added that Jesus’ words follow the Hebrew (“rest”), where the Greek had “purification for your souls”.
- **15:2 (Revelation 13:10).** Not mentioned before. Added that John takes up the same pattern of words (compare 43:11), and how it changes: in Jeremiah a sentence on the faithless, in Revelation a call for the saints to endure.
- Checked and kept: 4:4 and 9:25–26 with Romans 2:29 and Colossians 2:11; 5:21 with Mark 8:18; 10:7 with Revelation 15:3–4; 10:25 with Psalm 79:6–7; 11:19 with Isaiah 53:7 and Acts 8; 11:16 with Romans 11:17–24 (kept as it stands); 17:10 with Revelation 2:23; 7:34 and 16:9 with Revelation 18:23; 1:5 with Galatians 1:15 and Isaiah 49:1.
- The other NT texts in the brief (31:15, 31:31–34, the potter and Romans 9, Matthew 27:9–10) fall in chapters 18 and after.

## Setting and dating
- **The date of the call (1:1–3).** Added a short paragraph, “When did he begin?”. It gives the other views fairly: few oracles can be tied to Josiah’s reign; Holladay took 627 BC as the year of Jeremiah’s birth; others start his public ministry under Jehoiakim. It then gives the book’s own answer, 25:3 (“from the thirteenth year of Josiah”) and 36:2 (“from the days of Josiah until today”), and keeps the commentary’s dating: 627 BC.
- **2:16 and Megiddo.** The overview places chapter 2 in Josiah’s reign, but the note said hearers “would probably think of 609 BC”, after Josiah’s death. Now: if the sermon was first preached under Josiah, the line looked ahead; once the early sermons were gathered into the scroll of 605 BC (36:2), hearers would think of Megiddo.
- **3:11–13, the call to the north.** Added the living setting: Josiah carried his reform into the old northern territory (2 Kings 23:15–19; 2 Chronicles 34:6–7), where Israelites still lived among Assyria’s settlers (2 Kings 17:24). The sermon’s reach goes beyond those years (31:6–9).
- **1:13–16, the foe from the north.** Added the old Scythian theory and why it fails: no evidence that the Scythians ever threatened Jerusalem, and the book names Nebuchadnezzar and “all the tribes of the north” (25:9).
- **1:1, Anathoth.** “Within sight of Jerusalem” was more than we know. Now “about three miles north-east”, as the note field already says.
- Checked and consistent with Kings, Chronicles, Ezra and Isaiah: Josiah’s purge begun in his twelfth year and the reform in his eighteenth (622 BC); Megiddo 609; Carchemish 605; Jehoiachin and Nehushta in 597 (13:18); the fall in 586 BC, “587 on some reckonings”; the temple sermon in 609 (7:1–2, from 26:1); Manasseh’s repentance in Chronicles but not in Kings (15:4); the raiders of 2 Kings 24:2 (12:14).

## The shorter Greek text and composition
- **Introduction.** The note said only that the Greek is about an eighth shorter and puts the oracles against the nations mid-book. Now it says where (after 25:13, in a different order), what most of the difference is (titles, repeated phrases, many a “declares the LORD”), and which larger passages are missing: 10:6–8 and 10, 17:1–4, and 33:14–26, the Branch and the Levites. It notes that the Branch promise itself stands in both forms at 23:5–6. This keeps the commentary’s view (the Hebrew as the fuller edition completed by Jeremiah and Baruch) and states the facts honestly.
- **17:1–4.** Added a textual note: the Greek lacks these verses. Verses 3–4 almost repeat 15:13–14, which the Greek has.
- **11:1–5, “Whose sermon?”.** Added the strongest form of the view that the prose sermons (chapters 7, 11) come from editors in the exile, since Mowinckel. The answer: a preacher of Deuteronomy’s covenant would speak its language, and 36:4 has Baruch writing at Jeremiah’s dictation. The paragraph points to the introduction, which carries the full discussion, and to 17:19–23, which keeps its own short version for the Sabbath passage.
- **8:8.** Added the reading of the “lying pen” as an attack on Deuteronomy itself, and the answer: Jeremiah preaches that covenant (11:1–8), and the scribes have “made it into a lie”, so the fault is in the handling.
- Checked and kept: 10:6–8 (the Greek and 4QJerb), 9:10 (the Greek command), 12:9 (hyena from the Greek), 2:20 (Ketiv and Qere, serve and transgress).

## Hebrew and wordplay
- **3:22.** Added the *shuv* wordplay: *shuvu*, *shovavim*, *meshuvotekhem*, all one root, turning away healed by turning back.
- **15:19.** Added that *shuv* sounds four times in the verse.
- **17:13.** Added *miqweh*, “hope”, the same in form as the word for a gathering of water (Genesis 1:10), set beside “the fountain of living water”, with “many hear a play” as a hedge. Two words of the same form, not a meaning read off a word’s parts.
- **4:23.** Added that *tohu wabohu* stands side by side only here and in Genesis 1:2.
- **4:2.** “Nations shall bless themselves” is closest in wording to Genesis 22:18 and 26:4. The Genesis 12:3 reference is kept.
- **1:5.** Added Amos 3:2 for *yadaʿ* as God’s choosing love.
- **1:6.** Added *naʿar*: from the baby Moses (Exodus 2:6) to Joseph at seventeen (Genesis 37:2). It marks inexperience and standing, not a fixed age.
- Checked and kept (none reads a meaning off a word’s parts): *shaqed*/*shoqed* (1:11–12, rightly a sound-play), *hebel* (2:5; 10:3), *baʿal*, master and husband (3:14), *bosheth* (3:24; 11:13), *tiqʿu*/Tekoa (6:1), “consecrate war” (6:4), *nēzer* (7:29), *ʿaqob*/Jacob (9:4), the Aramaic pun of 10:11, *dabaq* (13:11), *marzeaḥ* (16:5), *mishneh* (16:18; 17:18), *ʿanush* (17:9), *ruach* (5:13), “my bowels” (4:19). No Greek or Hebrew explanation was removed.

## Sanctity of life, pastoral care, house rules
- **1:5.** “God treats unborn children as persons he knows, names and has purposes for” claimed more than the verse says (“names” is Isaiah 49:1). Now the argument is drawn from the text. The verse is first about Jeremiah’s call, but the one formed in the womb and the prophet sent are the same “you”. This agrees with positions.json “The sanctity of life”.
- **15:10–11.** The counselling line said “tell someone you trust and your pastor”. Now it follows the house order: a pastor or biblical counsellor, then a doctor. It adds emergency services or a crisis line for thoughts of suicide.
- **13:20–22 and 3:1–3 (abuse).** Both notes rightly said the shame belongs to the abuser, but neither said to report it. Both now tell readers to report abuse to the police.
- **17:17–18.** Points to the one full box on prayers against enemies, at 18:21–23 (positions.json “The cursing psalms”).
- Checked and kept: 8:1–3 (longing to die: a pastor or biblical counsellor, a doctor, emergency services); 15:17–18 (depression: the right order); 6:13–14 (abuse reported to the police); the prayers against enemies at 10:25, 11:20, 12:3, 15:15 and 17:18 (God’s justice, no personal revenge, Christ’s prayer for his enemies); 1:5 (miscarriage, gently, with the 1689 on infants dying in infancy).
- Keller appears once (14:7–9), in the required form. N. T. Wright is not named. Os Guinness, Barry Schwartz, W. E. Henley, Heschel, Franklin, the Wannsee figure and Washington’s bloodletting are facts or ideas those people are known for. No invented quotations were found.

## Christ in Jeremiah 1–17, and the boxes
- Christ is drawn out by pattern (1:19; 4:19–21; 9:1; 11:19), by promise (3:15–18; 16:14–15) and by the need the text exposes (13:23; 17:9). It stays within bounds: 16:16 (“many think” for fishers of men) and 8:17 (“many Christians have heard an echo”) are rightly hedged.
- Boxes checked, one per debate: 3:14–15 and 16:14–15 (short, pointing to 30:1–3, as the differ-box plan fixed); 13:23–24 (inability; agrees with “Total depravity” and “Free will”); 15:5–9 (open theism, Pinnock and Boyd rightly named; points to Genesis 6:5–6); 17:19–23 (the Sabbath; departs openly from 1689 22.7–8, gives the Sabbatarian and Adventist cases at their strongest, points to Exodus 20:8–11). All agree with positions.json.
- 11:16 (the olive tree and Romans 11) and 7:29 (“the generation of his wrath”, with 31:37 and Romans 11:1) agree with “One people of God” and “All Israel will be saved”.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“The sanctity of life”, “Text and canon: smaller verdicts”, “Inerrancy”, “The cursing psalms”, “Suffering and prosperity”, “The new covenant”, “The land and the kingdom”).
- **Your call on naming Holladay (1:1–3).** His birth-year reading of 627 BC is his well-known published view, so I named him as its holder. If you would rather name no scholars in the notes, change it to “One scholar took…”.
- **Housekeeping, outside the verse notes (not changed).** The `theology` fields of chapters 1–17 use hyphens in ranges (“vv. 4-5”, “Rom 1:21-23”), and several `theology` and `examples` fields use straight apostrophes (“God's”, “Jeremiah's”). This looks book-wide and may be the same elsewhere. A mechanical pass with en dashes and curly apostrophes would bring them into line with the house style.
- **Optional:** 2:11 (“changed its glory”) is listed in the rabbinic tradition among the “corrections of the scribes”, where an original “my glory” was softened. I was not certain enough of that to add it.
