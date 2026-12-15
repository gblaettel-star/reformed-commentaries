# Psalms 26–50: scholar-lens review (Kidner / Ross / VanGemeren / Craigie (WBC) / Waltke–Houston as lens; Kraus and Zenger for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps2.py: 30 edit operations, BOOK='psalms'. Only psalms 26–50 are touched; the introduction (chapter '0') and all other psalms are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps2.raw.py: one asserted raw change in fields apply.py cannot reach: en dashes for hyphens in 40 verse ranges in the `theology` fields of psalms 26–50 and the `examples` fields of 31 and 48 (e.g. “vv. 1-2” → “vv. 1–2”, “Rom 4:7-8” → “Rom 4:7–8”). Exact asserted replacements, same style as earlier raw files (`data/psalms.json`, relative to the repo). Straight apostrophes in those fields are left, as in earlier stretches.

Test results:
- `apply.py --dry`: ok 30 edits for psalms.
- `quotecheck.py`: 11 cited quotes checked, 0 suspect.
- Both files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/ps2/sim). Every assert passes and the JSON loads. Only chapters 26–50 differ (`verseByVerse`, `theology`, and `examples` of 31 and 48); chapter '0' is unchanged (checked by script). No straight quotes in any changed verse-note text. Every changed paragraph was read back for flow (one double colon split, at 50:16–21).
- ESV wording checked with verse.py: Judges 20:16; Genesis 4:13; 23:4; Exodus 12:46; 14:9; Numbers 9:12; 2 Samuel 7:13–14; 1 Kings 1:31; 1 Chronicles 6:33–38; 9:19; 26:1; 2 Chronicles 20:19; Isaiah 14:13; Psalms 25:22; 32:2; 34:19–20; 40:6; John 13:18; 19:36; Romans 3:9–10, 18; 4:7–10; 8:36; 10:13; 2 Corinthians 4:17; Hebrews 1:10; 2:10, 13; 10:5–9; 1 Peter 2:3, 11; Matthew 5:5.

The repo was not touched. No lens scholar is quoted, cited or named (“many scholars” throughout). Nothing new is said of Keller or N. T. Wright.

## New Testament quotations: both settings, Greek stated exactly
- **32:1–2, Romans 4:7–8.** The first setting was already full. Added: Paul quotes the Greek, which renders the Hebrew faithfully; he stops before “in whose spirit there is no deceit”, so honesty before God is the fruit of pardon, not its price; and he goes on to use the psalm for his point that the blessing came to Abraham before circumcision (Romans 4:9–10).
- **34:20, John 19:36.** “Echoes both… probably meant both” made exact: John’s wording is nearest the psalm (a person; the verb “is broken”), while the Passover rule is a command about the lamb (Exodus 12:46; Numbers 9:12). The “both” landing is kept.
- **34:8, 1 Peter 2:3.** Added that “the LORD” of the psalm is the covenant name, and Peter gives it to Jesus without comment, as Paul does with Joel 2:32 (Romans 10:13).
- **40:6–8, Hebrews 10:5–10.** The textual note already explained “body” for “open ear”. Added: Hebrews makes small changes of its own, and its argument does not hang on the Greek word alone; the contrast it draws (offerings God did not desire set against “I have come to do your will”, 10:8–9) stands in the Hebrew too, and the will was done in the body offered (10:10). “Hebrews lists all four for that reason” softened to “when it draws out the meaning”. At 40:9–12, added that Hebrews quotes only verses 6–8 and never puts verse 12 on Christ’s lips.
- **41:9, John 13:18.** Added the Hebrew picture (“made great his heel”: a kick or trampling foot, contempt from one who owed loyalty) and that John’s Greek keeps closer to the Hebrew than the Septuagint does. The first-setting note (Ahithophel suggested, not asserted) and the “Jesus stopped at verse 9” note were already strong.
- **44:22, Romans 8:36.** Added that Paul quotes the Greek word for word, and that his “As it is written” shows suffering for God’s sake is nothing strange for his people. The note’s landing (“grants all of it and denies the conclusion”) is kept.
- **45:6–7, Hebrews 1:8–9.** Added Hebrews 1:10 (“You, Lord…”), which confirms the vocative, a pointer to the fuller wording note at Hebrews 1:7–9, and the first setting: the line was sung to a son of David under the promise of 2 Samuel 7:13–14, words larger than he was. 45:2 (“blessed you forever”): the claim that this could be said of no ordinary king now admits court idiom (“May my lord King David live forever!”, 1 Kings 1:31) and the dynastic promise, and says it could be strictly true of no single king.
- **45:16–17, Hebrews 2:10 (error).** “Christ’s ‘sons’ are the people he is ‘bringing many sons to glory’” misread Hebrews 2:10, where God brings the sons to glory. Now: Christ’s children are those God has given him (Hebrews 2:13), the many sons God brings to glory through him (2:10).
- **36:1, Romans 3:18.** Added Paul’s change of “his eyes” to “their eyes”, what the psalm says of the wicked man shown true of all, Jew and Gentile (Romans 3:9).
- **37:11, Matthew 5:5.** Added that Jesus’ words are almost exactly the verse in Greek, whose word for “land” also means “earth”. That grounds the note’s “widening the land to the whole earth”.
- **39:12, 1 Peter 2:11.** Added that Peter’s “sojourners and exiles” are the two words the Greek uses in this verse.
- Checked and kept: 31:5 (Luke 23:46; Acts 7:59); 35:19 (John 15:25, with 69:4); 40 overview and key verse; 47 (no NT quotation, Ascension use called a pattern); 49:7, 15 (Mark 8:37; 10:45; 1 Peter 1:18–19).

## Hebrew word claims
- **32:1–2 (read off the root).** “Iniquity is the crookedness in a man, the bend in the timber” read *ʿawon* off its supposed root. Now its lexical sense: wrongdoing with the guilt it leaves, and also its punishment (Genesis 4:13). “Missing the mark” for *ḥaṭaʾ* is kept but anchored in usage (the slingers of Judges 20:16).
- **29:1–2, *kabod*.** “Carries the idea of weight” became “is related to the verb for being heavy, and is used for honour, splendour and worth”; the weight picture that follows is kept as a picture, with 2 Corinthians 4:17.
- **34:14, “pursue”.** “A hunter’s word” became the word for giving chase, as an army does (Exodus 14:9).
- Checked and kept: *tom* (26:1); “kidneys” (26:2); *teruʿah* (27:6); *qavah* (27:14, no etymology claimed); *nephesh* (27:12; 41:2); *mabbul* (29:10, only of Noah’s flood elsewhere); *dalah* (30:1); *hable-shav* (31:6, with Jonah 2:8); *raʿah* (34:21, 19); *neʾum* (36:1); *ḥesed* (36:5, about half its uses in the Psalms); *ʿeden*/delights (36:8, a shared root noted, no meaning drawn from it); *ḥarah* “fret” (37:1); *nega‘* (38:11); *ḥayyim*/*ḥinnam* (38:19); *tselem* and *tigrah* (39:6, 10); *karah* (40:6); *dal* (41:1); *lo-ḥasid* (43:1); *nagaḥ* (44:5); *mashal* (44:14); *Elyon* (47:2); *maskil* (32, 42, 45, 47:7); Zaphon; *kopher*, *ʾaḥ*/*ʾak*, *yalin*/*yabin*, *laqaḥ* (49); *todah* (50:14). No Greek or Hebrew explanation was removed.

## Korahite psalms (42–49)
- **42:1–4, the sons of Korah.** “Centuries later they are the temple singers” now rests on Chronicles: Korahite gatekeepers and singers (1 Chronicles 9:19; 2 Chronicles 20:19) and Heman of Korah’s line (1 Chronicles 6:33–37).
- **42:5 (slip).** The note said “my salvation” in verse 5 is literally “the salvation of my face”, while its own textual note says the Hebrew of verse 5 reads “his face”. Now tied to verse 11 and 43:5, with a pointer to the textual note.
- **42:7.** “Probably standing where the streams crash off Hermon” → “Perhaps” (the setting is inferred, not stated).
- **48:2, Zaphon.** “Where the gods held court” made exact: Zaphon is the Hebrew word for “north”, and in the Ugarit poems the mountain of Baal’s palace; Isaiah 14:13 added for the “mount of assembly in the far reaches of the north”.
- Checked and kept: 43 (one poem with 42); 44 (date left open; “not punishment” with its limit, 143:2); 45 (Targum on v. 2, Jewish readings); 46 (Luther; 701 BC hedged; *rapha* “let go”); 47 (Ascension as pattern; *ʿam*/*ʿim* in v. 9); 48 (Jehoshaphat’s ships; “over death” in v. 14); 49 (hope beyond death box agrees with “The intermediate state”).

## Other corrections
- **32:10 (invented detail).** “Both replaced a year of groaning”: the psalm names no length; the year came from the Bathsheba suggestion, which the note on vv. 3–5 rightly keeps as “if… may”. Now “the groaning of verse 3”.
- **34:22, the acrostic (precision).** Added that one letter (*waw*) is missing and the last verse stands outside the alphabet, beginning with an extra *pe*, as Psalm 25 ends, so the closing promise is set apart.
- **29:3–9 (other view, fairly).** Added the critical view that the psalm reworks a Canaanite hymn to Baal (its language is close to the Ugarit poems), answered gently: nothing requires it, the title gives it to David, and either way the psalm denies Baal everything. This agrees with positions.json “Other authorship” (titles trustworthy).
- **45:6–9 (typology within bounds).** “There is a hint of the price” (myrrh and aloes, John 19:39) became “A Christian reader may also recall the price”, so it is not claimed as the psalm’s own meaning.

## House rules: counselling and abuse
- **Abuse → police:** 27:10 (if it is still going on, to you or any child); 45:11 (“seek safety at once and report it to the police”); 50:16–21 (the respected churchgoer who harms in secret).
- **Counselling order (pastor or biblical counsellor first, then a medical check):** 34:18 and 46:10 now name the pastor. Already right: 30:7, 38:3, 39:13, 41:4–5, 42:5.

## Checked and kept
- Positions: “Psalm 22” line (king’s words first, fulfilled in Christ) followed in 40, 41 and 45; “The cursing psalms” (28:4–5, 35, 40:14–15, all pointing to the introduction’s view; no full box in this stretch, which is right, since 69:22–28 holds it); “The angel of the LORD” (34:7 box, finder’s fix already in place); “Other authorship” (30’s dedication title handled without doubting it; 38 and 70 memorial title; 39 Jeduthun); “The intermediate state” (30:9, 39:13, 49:15); “Justification by faith alone” (32); “Once for all” (40, 50); “Suffering and prosperity” (37:25 handled as testimony, not guarantee); “Anxiety” (31:15; 46:10); “Singing” (33:2–3, instruments described, nothing urged).
- Selah and titles: no overclaims (Maskil, Alamoth, Lilies, Jeduthun, “for the memorial offering” all marked uncertain).
- Settings: no setting is asserted beyond a title; Bathsheba (32), Ahithophel (41), the exile (42), 701 BC (46, 48) and Jehoshaphat (47, 48) are all given as suggestions.
- Facts checked: Norris and Inglehart, *Sacred and Secular* (30); Kierkegaard, *Purity of Heart Is to Will One Thing* (27); Tolstoy, *The Death of Ivan Ilyich* (39); Augustine on 1 John (45); C. S. Lewis, *Reflections on the Psalms* (50); Pascal (42); Luther (46).

## For Garry
- No position change is needed.
- **29:3–9**: the note now mentions the critical view that Psalm 29 adapts a Baal hymn, and answers it without denying that David may have used his neighbours’ idiom. Say if you would rather not raise it.
- **45:6**: the note now states the first setting plainly (sung to a son of David, words larger than he was), on the Psalm 22 line. This is the commentary’s usual line, but Psalm 45 is not named in positions.json; you might add it beside Psalms 16 and 118 there, or say if you would rather read 45 like 110 (spoken directly of the Messiah).
