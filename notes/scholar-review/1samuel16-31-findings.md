# 1 Samuel 16–31: scholar-lens review (Bergen / Tsumura / Davis / Baldwin as lens; Gordon for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/1sa2.py: 36 edit operations (31 changes; several take two or three operations), BOOK='1samuel'. Only chapters 16–31 are touched; the introduction (chapter '0') and chapters 1–15 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/1sa2.raw.py: 2 asserted exact replacements in fields apply.py cannot reach (chapter 18 `examples`, chapter 28 `overview`). Same style as the earlier raw files (`data/1samuel.json`, relative to the repo). No apostrophes in the raw text, matching the straight-quote style of that field.

Test results:
- `apply.py --dry`: ok 36 edits for 1samuel.
- `quotecheck.py`: 19 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sim1sa2). Every assert passes and the JSON loads. Only these fields differ: verseByVerse entries in chapters 16–21 and 23–28 and 31, the chapter 18 examples and the chapter 28 overview. Chapter '0' and chapters 1–15 are unchanged. No straight quotes in the new commentary text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 22:8, 14; Judges 9:54; 1 Samuel 13:19, 22; 17:34–35 (and Goliath named in ch. 17 only at vv. 4, 23); 18:1, 3, 16, 22; 19:1; 20:30–31, 41–42; 21:2, 9, 13; 24:6; 28:6, 19; 31:4; 2 Samuel 1:9, 16, 26; 4:4; 8:17; 9:12; 15:5; 19:39; 1 Kings 5:1; 1 Chronicles 10:13–14; 24:6; Psalm 54:2; 105:15; Numbers 31:27; Matthew 12:4; Mark 2:26; 12:26; Luke 6:4; 9:30–31; 16:26; Hebrews 11:32–34.

The repo was not touched. No lens scholar (Bergen, Tsumura, Davis, Baldwin, Gordon) is quoted, cited or named. No new names added; Calvin and Origen (already in the En-dor box) kept.

## David's anointing and the early court (16)
- **16:1–3, “I have provided for myself a king”.** The note already explained that the verb is “see”. Added: the same verb stands in Genesis 22:8 (“God will provide for himself the lamb”), so God sees to a substitute at Moriah and a king at Bethlehem, and in Christ the Lamb and the King are one.
- **16:17–19, “a man of war”.** Added a second explanation beside the thematic-order one: the servant may be passing on what was known at home of a shepherd who had killed lions and bears (17:34–36).
- **16:20–23 (invented detail).** An armour-bearer “slept near him” is not in the text; cut, with 14:1–14 cited for Jonathan’s armour-bearer. “Endor” → ESV “En-dor”.
- 16:7 (“the LORD looks on the heart”, *la‘enayim* “to the eyes”), the harmful spirit (16:14, personal spirit or state of mind, under God’s rule, not the author of evil, no licence to read depression as demonic) and the Spirit coming on David “from that day forward” were already sound and agree with “Sovereignty and providence” and “Evil and suffering”. Unchanged.

## Goliath (17)
- **17:4–7, who killed Goliath? (2 Samuel 21:19; 1 Chronicles 20:5).** The critical view now gets its strongest case: 2 Samuel 21:19 is the harder reading, and chapter 17 names Goliath only twice (vv. 4, 23), calling him “the Philistine” elsewhere. The Elhanan = David idea is now answered (different fathers), in line with the 2 Samuel 21 note. Added the book’s own later witness, “the sword of Goliath the Philistine, whom you struck down” (21:9), and a pointer to the full box at 2 Samuel 21:15–22.
- **17:4–7, Goliath’s height (MT against LXX, 4QSam^a, Josephus).** The four-cubit case was given fairly; the six-cubit case was one clause. Now: the Greek and the Qumran scroll belong to one family of the text, so their agreement counts for less than it seems; Goliath came from the giants of Gath (2 Samuel 21:22); and 126 lb of mail suits the larger man. The ESV’s six and “nothing depends on it” are kept.
- **17:4–7, average height.** “Around five feet three” was an unsure figure; now “well short of six feet”.
- **17:4–7 and 17:38–40, “two swords in the whole army” (overstatement).** 13:22 describes the day of Michmash, years earlier. Both notes now say “at Michmash”. Same fix in the chapter 18 examples (raw).
- **17:17–22, the ephah.** “About twenty pounds” was too low; Bible World gives about 30 lb. Now “perhaps thirty pounds”.
- **17:34–37 (embellishment).** “He put his hand into a lion’s mouth” → “went after a lion or a bear and took a lamb out of its mouth”.
- **17:55–58, “We are not David”.** “Exactly backwards” overstated. The Christ-first reading is kept, and then David as a model of faith is given its place from Hebrews 11:32–34 (“through faith conquered kingdoms… became mighty in war”).
- **17:55–58, the Septuagint’s shorter text of 17–18.** The two-source view now gets its best argument: the Greek of Samuel usually follows its Hebrew closely, so cutting whole paragraphs would be out of character. The landing: even if the writer used more than one source, he set them side by side to be read together, and the Hebrew is the received text. (18:10–12 keeps its short textual note.)

## David and Jonathan (18; 20)
- **18:1–5, now one full box.** The other view is put at its strongest: “knit to the soul of David”, “as his own soul” (18:1), “delighted much in David” (19:1), Saul’s taunt about “your mother’s nakedness” (20:30), the kiss (20:41), “surpassing the love of women” (2 Samuel 1:26). The commentary’s view answers each from its setting. “Love” in this chapter is the word of loyalty (“all Israel and Judah loved David”, v. 16; “all his servants love you”, v. 22; Hiram “always loved David”, 1 Kings 5:1). There is the covenant (v. 3), and the robe and weapons are marks of succession. Saul explains his own taunt in 20:31, and men kissed in greeting (2 Samuel 15:5; 19:39). “Both men married” was not quite accurate (Jonathan’s wife is never mentioned), so it now reads “David married, and Jonathan had a son (2 Samuel 4:4)”. It lands on positions.json “Same-sex relationships” (creation, not only exploitation), and points to 2 Samuel 1:25–27.
- **20:35–42, the same debate repeated.** It is cut to a short answer (the farewell kiss, the oath “in the name of the LORD”, David’s lament as comparing faithfulness), and points to 18:1–5. The duplicated “both men married” is gone.

## Lying and deception (21; 27)
- **21:1–6, the Sabbath.** “David very probably came on a Sabbath” → “may have come on a Sabbath, though the text does not say so”.
- **21:1–6, Mark 2:26 “in the time of Abiathar the high priest”.** The difficulty is now stated fairly: Matthew and Luke leave the phrase out, and many scholars conclude that Mark or his tradition put the wrong name. Then the answers:
  - his era (Abiathar was probably present and became the famous high priest);
  - the passage by its best-known priest, as in Mark 12:26, with the same Greek construction (*epi* with the genitive);
  - the Old Testament itself links the names in both orders (2 Samuel 8:17; 1 Chronicles 24:6).
  The landing is “no error”, which agrees with positions.json “Text and canon: smaller verdicts” and with the Mark 2:25–26 note.
- **21:10–15.** “Many then thought the mad were under a god’s hand” was unsupported. Now: a calculated performance; a madman is no threat.
- **27:8–12, deceiving Achish.** The note hedged (“deceiving an enemy in war differs from ordinary lying”). It is now brought into line with positions.json “Truthfulness and oaths”. Deceiving those bent on murder is not the lie forbidden (see 19:11–17), but Achish was David’s trusting host and protector, not his hunter, and the lie was kept standing by killing every witness. It was wrong. The Nob lie (21:2), already called sin by the notes and by David (22:22), is unchanged. The *herem* box (27:8–12) agrees with “The conquest and Amalek”; unchanged.

## Sparing Saul; Abigail (23–26)
- **23:19–29.** “No record that anyone prayed” clashed with Psalm 54, which the same entry sets on these days. Now: “only the prayer of Psalm 54… ‘O God, hear my prayer’ (Psalm 54:2)”.
- **24:1–7, “touch not the LORD’s anointed”.** Added: the words people quote are Psalm 105:15, said of the patriarchs protected among foreign kings; David’s phrase is “put out my hand against” (v. 6). The existing police line for abusive leaders is kept.
- **24:16–22 (invented detail).** “Samuel said it at Gilgal with a torn robe in his hand”: Saul held the torn skirt, not Samuel. Now “over a torn robe (15:27–28)”.
- **24:16–22, the oath to spare Saul’s offspring.** “And he kept it” was too tidy. Now: kept, “though not without a shadow”: David handed seven of Saul’s descendants to the Gibeonites (2 Samuel 21:1–9, pointing to that note), yet Saul’s name survived through Mephibosheth and Mica (2 Samuel 9:12).
- 25 (Abigail): the protection-racket box, “sure house” (*bayit ne’eman*, 2 Samuel 7:16), *nagid*, the bundle of the living, the textual note at 25:22 and the polygamy note are sound. Unchanged apart from the police line.
- 26: the “one event or two?” paragraph already states the doublet view fairly and lands well; *tardemah* (Genesis 2:21) is correct. Only the spelling “Endor” → “En-dor” changed.

## En-dor (28)
- **28:11–12, was it really Samuel?** The “not Samuel” view now has its fuller case: none may cross from the dead (Luke 16:26); Chronicles calls it consulting a medium (1 Chronicles 10:13); the true Samuel could hardly tell an apostate “you… shall be with me” (v. 19). The fraud view gets one line. The commentary’s view (leaning to Samuel, sent by God) now answers each point:
  - her scream tells against staging;
  - God may send whom he will, as Moses and Elijah “appeared in glory” (Luke 9:31);
  - “with me” means among the dead (already the 28:15–19 note).
- **28:11–12 [3].** “Probably Samuel himself told her” → “Perhaps… or the sight of him did”.
- **28:1–6, the Urim.** The note said the Urim was silent because Saul had destroyed the priesthood. But verse 6 says Saul inquired “by Urim”, so he had some priest and lot. Now: he must have had some priest and lot, but Eli’s house lay dead at Nob and the ephod was with David, and whatever he consulted stayed silent. (The chapter 28 theology’s shorter line, “he destroyed the priests who kept the Urim”, still reads fairly and is unchanged.)
- Overview (raw): stray space in “( Hebrews 1:2)”.

## Saul’s death (31)
- **31:1–7, new box after the suicide paragraph.** Was Saul’s death self-murder or a soldier’s death? The other view at its strongest: a mortally wounded man hastening certain death to escape torture, like Abimelech (Judges 9:54), with no verdict from the narrator and praise in David’s lament. The commentary’s view, following positions.json “Suicide”: it was still the taking of a life that belonged to God, and David would not count even a requested killing of the dying king innocent (2 Samuel 1:9–16). Yet Scripture’s verdict on Saul rests on his breach of faith: “the LORD put him to death and turned the kingdom over to David” (1 Chronicles 10:13–14). The existing pastoral lines (not the unforgivable sin; emergency services; for the bereaved) are kept.

## Abuse and the police (CLAUDE.md)
- 19:8–10: “seek help from… those whose job is to protect you” → “report any violence to the police”, then church leaders.
- 20:30–34 (violence from a parent): police added.
- 25:14–22 (Abigail and an abusive husband): police added, “the church should stand with her”.
- 24:1–7 already named the police for abusive leaders; kept.

## Psalm titles
- All seven were already linked at the right places: Psalm 59 (19:11–17), Psalms 34 and 56 (21:10–15), Psalm 52 (22:6–10), Psalm 142 (22:1–5; 24:14–15), Psalm 54 (23:19–29), Psalm 57 (24:14–15). Psalm 34’s “Abimelech” is explained (21:10–15 [9]). Only the Psalm 54 clash above needed fixing.

## Greek and Hebrew
- No explanation was removed. Checked and kept:
  - in 16–17: *ra’ah* “see/provide” (16:1, 17), *la‘enayim* (16:7), *qatan* “youngest/least” (16:11), *admoni* (16:12), *mashiach*, “an evil spirit” (16:14), *ish habbenayim* “champion” (17:4), *‘arubbah* “token” (17:18);
  - in 18–21: *qashar* “knit” (18:1), *hitnabbe’* “raved” (18:10), *niqleh* “lightly esteemed” (18:23; 2:30), *bishtayim* (18:21), *hesed* (20), *teraphim* (19:13);
  - in 23–31: *Sela-hammahlekoth* (23:28), *shissa‘* “persuaded/tore” (24:7), *pesha‘* “treason” (24:11), *nabal*, *beliyya‘al* (25:17; 30:22), *bayit ne’eman* (25:28), *nagid* (25:30), *tardemah* (26:12), *qore’* “partridge” (26:20), *’ob* (28:7), *elohim* with plural verb (28:13), *nesheph* (30:17).
- One word added: the Greek construction *epi* with the genitive in Mark 2:26 and 12:26, a fact of grammar, not a meaning read off parts. None reads a meaning off a word’s parts.

## House rules
- British spelling, curly quotes and en dashes in all new text; ESV quotations checked.
- Keller and N. T. Wright are not named in 16–31.
- 16:14 and its echoes (18:10–12; 19:8–10) agree with “Sovereignty and providence” and “Evil and suffering”.
- The Spirit in the Old Testament (16:13–14; 19:20–24) distinguishes empowering for office from indwelling, which is consistent; positions.json has no entry; unchanged.
- The Michal box (19:11–17) and the 20:5–11 cover-story note agree with “Truthfulness and oaths”.

## Checked and left alone
- 16 apart from the three fixes; 17:1–3, 8–30, 41–54 (single combat, *defy*, the Ephrathite, the forty days, Eliab, “Was it not but a word?” and the KJV, the living God and Dagon, the sling, Shaaraim, the head at Jerusalem).
- 18:6–30 (the climbing pairs of Hebrew poetry, Augustine’s infant, the spear, Merab and Adriel with the Michal/Merab note at 2 Samuel 21:8, the bride-price, the LXX “a hundred”).
- 19 apart from the police line.
- 20:1–29, 35–42 [0–7].
- 21:7–9.
- 22 (Adullam, Moab and Ruth, Gad, Doeg’s true-but-false report, the guards, the echo of 15:3, the word to Eli, Abiathar).
- 23:1–18 (the Keilah ephah problem is well handled, and the Molinist box agrees with “Sovereignty and providence”).
- 24:8–15.
- 25 and 26 apart from the noted lines.
- 27:1–7.
- 28 apart from the noted lines.
- 29 (Aphek, the lords and commanders, the “Hebrews” of 14:21, the double-edged v. 8).
- 30 (Besor, the Egyptian, *beliyya‘al*, Numbers 31:27, the gifts and the towns).
- 31:8–13 (Ashtaroth and Dagon, Jabesh, the burning).

## For Garry
- **No position change is needed.**
  - The David and Jonathan box agrees with “Same-sex relationships”.
  - The Saul box agrees with “Suicide”.
  - The Achish and Nob notes agree with “Truthfulness and oaths”.
  - The Abiathar note agrees with “Text and canon: smaller verdicts”.
  - The Amalekite notes (27:8; 30:17) agree with “The conquest and Amalek”.
- **Still open (as the differ-box findings noted):** positions.json has no entry on whether Samuel really appeared at En-dor. The note leans to “really Samuel, sent by God” and says certainty is not available. If you want a position, that is the reading the notes already hold.
- **Possible clash with the chapters 1–15 reviewer.** 1:24 says an ephah of flour is “over twenty pounds”, which is fine beside Bible World’s “about 30 lb”. 13:22 (Michmash: only Saul and Jonathan had swords) is now read in 17–18 as a statement about that day. If the 13:19–22 note is changed to call it a permanent state, these three places should follow.
- **Optional, not done:**
  - The 28 chapter title spells “Endor”; the ESV and the notes use “En-dor”.
  - 18:10–12 takes “David evaded him twice” as two throws that day. Some take it as counting ahead to 19:10. The spear count in 20:30–34 and 22:6–10 rests on the first reading, so it was left alone.
  - The Calvin attribution in the En-dor box comes from the earlier writer. I am confident that Calvin denied it was really Samuel, but did not add Luther, because I could not verify him.
