# Proverbs introduction and 1–15: scholar-lens review (Bruce K. Waltke (NICOT) / Derek Kidner (TOTC) / Tremper Longman III (Baker) / Duane A. Garrett (NAC) as lens; Michael V. Fox (Anchor Yale) for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/pro1.py: 28 edit operations (26 changes; the 3:9–10 tithe box and the 13:24 rod box take two operations each), BOOK='proverbs'. Only the introduction (chapter '0', two `intro_replace` operations) and chapters 1–15 are touched; 16–31 are left to the other reviewer.
- /tmp/claude-0/s/678602637162/scratchpad/lens/pro1.raw.py: asserted raw changes in fields apply.py cannot reach, chapters 1–15 only: (1) the 6:16–19 entry note, where “three transgressions, and for four” was not the ESV’s wording (Amos 1:3 has “of Damascus” between) and had straight quotes: now “For three transgressions … and for four”, with en dashes; (2) house style: en dashes for hyphens in verse ranges in the `theology` fields and entry `note` fields (1:20 note “8:1-36 and 9:1-6”, 6:1 note “22:26-27”, etc.), and curly apostrophes for straight ones in the `theology` and `examples` fields (23 fields in all). Paths are relative to the repo (`data/proverbs.json`), as in earlier raw files.

Test results:
- `apply.py --dry`: ok 28 edits for proverbs.
- `quotecheck.py`: 24 cited quotes checked, 0 suspect.
- Both files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/pro1/sim). Every assert passes and the JSON loads. Only chapters '0'–15 differ; 16–31 are unchanged (checked by script). The changed paragraphs were read back for flow (two small fixes made: a repeated clause in 7:16–20 and a repeated sentence in the 8:22–23 view).
- ESV wording checked with verse.py: Genesis 4:1; 14:19–20, 22; 25:14; 28:22; Deuteronomy 8:5; 28:37; 32:6; Psalms 2:6; 23:4; 45:6; 49:4; 78:2; 81:3; 139:13; Proverbs 2:5; 3:12, 18, 34; 7:9, 20; 8:13, 22–25; 9:10; 10:13; 11:30–31; 13:12, 24; 15:4; 19:2; 21:24; 22:15, 20; 23:13–14; 26:3; 29:15; 30:3; Isaiah 14:4; 65:2, 12; Jeremiah 7:13; Malachi 3:10; Matthew 23:23; Romans 10:21; 1 Corinthians 1:23–24, 30; Colossians 1:15–18; 2:3–4, 8; Hebrews 12:5, 7, 11; James 4:6–7; 1 Peter 4:12, 17–18; 5:5–6; Revelation 9:11. “Tree of life” confirmed by search to occur in the OT only in Genesis 2–3 and Proverbs 3:18; 11:30; 13:12; 15:4.

The repo was not touched. No lens scholar is quoted, cited or named in the notes (“many”, “some”, “most scholars”). Athanasius is named in the 8:22 box for a reading he certainly held; the NRSV and NIV are referred to for their renderings. Keller is now only “Timothy Keller often pointed out that…”.

## House-rule fix
- **10:2–3 (Keller).** “Timothy Keller often pointed out, drawing on Bruce Waltke, that…” broke the Keller rule and cited a lens scholar for the commentary’s point. Now simply “Timothy Keller often pointed out that…”.

## Christ and Wisdom: Proverbs 8:22–31 (*qanah*), kept to the Trinity position
- **8:22–23, uncertain wording.** The *qanah* question is now given fairly. It usually means to get or acquire (Genesis 4:1, “I have gotten a man”); in a few places it seems to mean to create or to father (Deuteronomy 32:6, “who created you”; Psalm 139:13, “you formed my inward parts”; Genesis 14:19, “Possessor of heaven and earth”, which many take as Maker). Hence the spread of translations: KJV and ESV “possessed”, others “brought me forth” or “created”; the ESV’s “fathered” and the Septuagint’s “created” kept. The old note cited Genesis 14:19 as God “making”, which the ESV text there does not say; now stated as a reading many take.
- **8:22–23, the box.** The other view is now at its strongest and more exact: most of the early church read the passage of the Son, and Athanasius did not answer Arius by denying that; he read the Greek “created” of the Son’s taking flesh and “brought forth” (v. 25) of his eternal begetting. The landing agrees with positions.json (“Wisdom in Proverbs 8”: poetic personification, fully embodied in Christ, not a statement about the Son’s origin), and now gives the reason: whatever the verb means, the line cannot mean that God was once without wisdom and later gained or made it; it is a poet’s way of saying that wisdom came before everything else God did.
- **8:23, “set up”.** The note built on Psalm 2:6 (“I have set my King”) without saying the verb is uncertain. Added: many derive it from a root meaning to weave or form (“you knitted me together”, Psalm 139:13), which suits the birth language of vv. 24–25.
- **8:22–23, New Testament settings (new paragraph, “What Paul meant”).** 1 Corinthians 1:24, 30 and Colossians 2:3 were used only as labels. Now each in its own setting: in 1 Corinthians the wisdom of God is “Christ crucified”, what the world calls folly, and Christ “became to us wisdom from God, righteousness and sanctification and redemption” (wisdom that saves, not only orders); in Colossians, against teachers offering a deeper wisdom (2:4, 8), all its treasures are in Christ (2:3), and many hear Proverbs 8 behind “firstborn”, “before all things” and “the beginning” (1:15–18).
- **Introduction, “Who is Wisdom in chapter 8?”.** Added that most of the early church read it of the Son, and a sentence on *qanah* pointing to the note.
- Checked and kept: 8:24–26 (birth language; “begotten, not made” as the right direction when the language is applied to Christ); 8:30 *ʾāmôn* (master workman or little child); 1:20–21 and 9:5 (Wisdom a figure, the wisdom she voices took flesh in Christ); the Six days box at 8:27–29 (agrees with positions.json and points to Genesis 1:5).

## New Testament quotations: both settings
- **3:11–12, Hebrews 12:5–6.** Added Hebrews’ argument from the proverb’s “My son” (“addresses you as sons”, 12:5; God treating them as sons, 12:7–8), and the proverb’s own root in Deuteronomy 8:5 (“as a man disciplines his son…”). Textual note made exact: the Greek translator seems to have read the Hebrew for “as a father” as a verb, “he causes pain”, rendered “chastises”. The abuse and police paragraph at 3:11–12 is kept.
- **3:34, James 4:6; 1 Peter 5:5.** Added that both quote the Greek, which put “the proud” for “scorners” and “opposes” for “is scornful”, a fair rendering because the scoffer in Proverbs is the proud man (21:24); and each apostle’s setting: James to a quarrelsome, worldly church (“Submit yourselves therefore to God”, 4:7); Peter to young and old (“Humble yourselves…”, 5:6).
- **11:31, 1 Peter 4:18 (Septuagint).** The Greek wording was already given. Added Peter’s setting (“judgment to begin at the household of God”, 4:17) and what “scarcely” means: not that believers barely scrape in, but that they are saved through the “fiery trial” (4:12) by which God purifies his household; Hebrew and Greek make the same lesser-to-greater argument.
- **1:24, Romans 10:21.** Now says Paul quotes Isaiah 65:2.
- Checked and kept: 3:4 (Romans 12:17; 2 Corinthians 8:21 from the Greek, accurate); 4:26 (Hebrews 12:13); 10:12 (1 Peter 4:8; James 5:20); 1:23 (Joel/Acts 2 echo marked as a whole-Bible reading, with the first sense “thoughts”); 6:3–5 and 11:15 (Christ the guarantor, Hebrews 7:22); 3:5–6 is not quoted in the New Testament, and its notes already keep “make straight” from promising a map or an inner voice (agrees with positions.json “Guidance”).

## The fear of the LORD, Lady Wisdom and Folly
- **1:7.** Added the book’s own filling-out: the fear of the LORD is where the search starts and where it arrives (2:5), and it shows in what a person hates (8:13).
- **9:10.** Added that the word for “beginning” differs from 1:7 (*techillah*, a starting point; *reshit*, also the first and best part), so the fear of the LORD is both where wisdom starts and what stays first; and that “the Holy One” is plural in Hebrew, as in 30:3, most likely a plural of majesty.
- **1:24–27.** Wisdom speaks like a prophet: her charge is the LORD’s complaint in Isaiah 65:12 and Jeremiah 7:13.
- **1:1, *mashal*.** Added the word’s range from the lexicons and its uses: byword (Deuteronomy 28:37), taunt (Isaiah 14:4), poem or parable (Psalm 49:4; 78:2).
- **3:18.** Added that the phrase “tree of life” occurs in the OT outside Genesis 2–3 only in Proverbs (3:18; 11:30; 13:12; 15:4), each time picturing what renews life.
- **4:23.** Added the Hebrew’s two readings, “with all vigilance” or “more than anything else you guard” (“Above all else”).
- Checked and kept: 1:20 (why Wisdom is a woman); 2:16–17 and 7:5 (“strange”/“foreign” woman, the two readings of “covenant of her God”, landing on the marriage covenant); 9:13–18 (Folly copies Wisdom’s words; “stolen water” hinting at adultery but wider); 7:9 *ʾîšôn* as “pupil” in both 7:2 and 7:9 (correct).

## Introduction: Amenemope stated exactly
- The old text put the whole of 22:17–24:22 beside Amenemope. Now: the likeness is closest in 22:17–23:11; Amenemope has thirty chapters, and 22:20 speaks of “thirty sayings”; most scholars think Israel’s wise men knew the Egyptian work, a few that borrowing ran the other way. The commentary’s landing (God free to take up true observations from beyond Israel and make them his word, 22:19) is kept.
- Checked and kept: Solomon’s dates; Hezekiah’s men (25:1); Massa (Genesis 25:14, verified) as a hedged possibility for Agur and Lemuel; the “general truths, not promises” paragraph with 22:6, 26:4–5 and 13:23.

## Other exegesis, invented details, overclaims
- **6:12–15.** “Sowing discord… heads the list of what the LORD hates” contradicted the note at 6:16–19, which rightly says the list builds to the seventh item. Now “builds to it as its climax”, and “the devil’s own work” softened to “the devil’s kind of work” (the *belial*–Satan link is a later development).
- **7:20 (invented detail).** “A moonless night, at the new moon, so the full moon is about two weeks away” was stated as fact. Now conditional: “If that was a moonless night near the new moon, as some think…; the text does not say, but she has counted the nights.”
- **11:30.** “Some suspect a copying slip” made concrete: changing one word, “wise” to “violence”, gives the NRSV’s “but violence takes lives away”. The landing (the wise win people over) is kept.

## Wealth and poverty; prosperity readings
- **3:9–10 tithe box (STRAW / mis-cited).** “As Israel did (see Genesis 14:19–20)” cited Abram as Israel and gave the other view no argument. Now at its strongest, from positions.json (“Giving and tithing”): before the law with Abram (14:20) and Jacob (28:22), and Jesus’ “These you ought to have done” (Matthew 23:23). The landing now answers it as positions.json does: Paul never names a tenth, though it was the obvious figure; Jesus spoke to men under the law; Abram gave once and freely; a tenth a helpful benchmark, many should give more.
- Checked and kept (all agree with positions.json “Suffering and prosperity”): 3:2, 3:9–10 (“Is this the prosperity gospel?”), 3:16–18, 8:18–21, 10:3, 10:22, 11:24–26 (“not a scheme for getting rich by giving”), 13:21, 13:23 (injustice sweeps away the poor man’s harvest), 14:31. No prosperity drift found.

## Discipline of children (13:24), abuse and counselling
- **13:24 box.** Both views strengthened, in positions.json’s terms (“Discipline of children”). Figurative view: the same Hebrew word is a shepherd’s rod and a king’s sceptre (Psalm 23:4; 45:6). Physical view: the rod passages are several and plain (13:24; 22:15; 23:13–14; 29:15); the rod goes with words (“The rod and reproof give wisdom”, 29:15); Hebrews still speaks of discipline that “seems painful” (12:11). The landing is unchanged and agrees with positions.json: loving, consistent discipline required; measured physical correction left to wise parents; never in anger, never to harm or humiliate; abuse is a crime: get the child to safety, tell the elders, report it to the police.
- **13:12 and 15:13–15 (counselling rule).** 13:12 said “talk to a biblical counsellor and see a doctor”; now pastor or biblical counsellor first, then a medical check. 15:13–15 had no counsel at all; the same order added, as at 12:25.
- Checked and kept: abuse paragraphs at 3:11–12, 10:12, 11:12–13, 12:16, 15:1 all say to seek safety or report to the police; 5:12–14 and 5:20–21 for the betrayed, the single and the widowed.

## Sexual ethics (5–7)
- Checked and kept: the notes on 5:15–20 (delight in marriage as the defence), 6:24–35 (Leviticus 20:10 as Israel’s civil penalty, forgiveness in Christ), 7:10–23; agree with positions.json (“Marriage”, “Abuse”). No change needed beyond 7:20.

## Hebrew word claims
- No claims read off a word’s parts were found. Checked and kept: *tahbulot* (1:5); *reʾshit* (1:7); *ruach* (1:23); *tushiyyah* (2:7; 3:21); *hesed* and *emet* (3:3); *shalom* (3:2); the “navel” of 3:8; *yaḥid* (4:3); *belial* (6:12); *ʾîšôn* (7:2, 9); *chata* (8:36, the “miss the mark” sense is attested, e.g. Judges 20:16; 19:2); *baar* (12:1); *rephaim* (2:18; 9:18). No Greek or Hebrew explanation was removed.

## Checked against positions.json
- Wisdom in Proverbs 8 (personification, fully embodied in Christ, not about the Son’s origin): intro, 1:20–21, 8 overview, 8:22–23 and theology agree; the Trinity and deity of Christ entries (the Son no creature; firstborn as supremacy) agree with 8:22–23 [3].
- Discipline of children: 13:24 box agrees.
- Giving and tithing: 3:9–10 box now agrees in full.
- Suffering and prosperity: agrees throughout.
- Guidance: 3:5–6 agrees.
- Six days: 8:27–29 agrees.
- Abuse; biblical counselling: agree (13:12 and 15:13 brought into the house order).

## For Garry
- No position change needed.
- Style, not changed: in chapters 13–15 (and parts of 14–15’s overviews) Scripture is quoted in *italics* rather than in curly quotation marks, unlike chapters 1–12. quotecheck.py does not see italic quotations, so those quotes are unchecked by the tool. A mechanical conversion is possible but touches many paragraphs; worth deciding as a house-style question for the whole book (it may affect 16–31 too).
- To be aware of, not changed: 12:28 (“in its pathway there is no death”) and 14:32 (“refuge in his death”) are read in the notes as reaching beyond the grave, with the textual alternatives fairly given. Many scholars read both in this-life terms or follow the Greek at 14:32 (“in his integrity”). The notes hedge (“reaches toward it”), which I think is right.
