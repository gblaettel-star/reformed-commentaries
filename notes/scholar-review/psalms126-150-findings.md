# Psalms 126–150: scholar-lens review (Kidner / Ross / VanGemeren / Leslie C. Allen (WBC) as lens; Waltke–Houston where they cover a psalm; Kraus and Zenger for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps6.py: 33 edit operations (30 changes; the Psalm 137 box, the Psalm 149 dance box and the Psalm 150 instruments box take two operations each), BOOK='psalms'. Only Psalms 126–150 are touched; the introduction (chapter '0') is not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps6.raw.py: 1 field edit apply.py cannot reach: the Psalm 127 overview (Hebrews 2:13 / Isaiah 8:18).

Test results:
- `apply.py --dry`: ok 33 edits for psalms.
- `quotecheck.py`: 29 cited quotes checked, 0 suspect.
- Applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/ps6/sim), then the raw file. The JSON loads, and the key set is unchanged. Only these fields differ: chapter 127 overview; commentary in 126, 127, 128, 129, 130, 132, 133, 135, 137, 138, 139, 140, 143, 144, 146, 147, 149 and 150. Chapters 0–125 are unchanged. I read the changed paragraphs back to check they flow.
- ESV wording checked with verse.py: Isaiah 8:18; 13:16–17; 38:16; 47:6; Hebrews 2:13; 10:29–30; Deuteronomy 24:16; 32:35–36; Acts 2:29–31; 4:24, 27; 14:15; Romans 3:13–14, 19–21; Galatians 2:16; 1 Samuel 13:14; Matthew 1:21; Titus 2:14; Mark 10:16; Luke 1:41; 2:12; 9:54; 12:24; Revelation 18:20; 2 Kings 8:12; Hosea 13:16; Nahum 3:10; Lamentations 2:11; 4:4; Genesis 2:7; Jeremiah 23:5; Zechariah 3:8; 6:12; 1 Chronicles 9:33; Psalms 126:1, 3; 132:11; 139:13, 15; 144:10; 150:6.

The repo was not touched. No lens scholar is quoted, cited or named. People named in new text: Luther and John Owen (Psalm 130, as historical readers), Thomas Müntzer (149, misuse), C. S. Lewis (already named at 137; his own view now stated fairly).

## Songs of Ascents (126–134)
- **126:1, “like those who dream”.** Added the other readings honestly: the Greek “like those comforted”, and “like those restored to health” from the verb’s rarer sense (Isaiah 38:16). Also the reading of vv. 1–3 as future; the past of v. 3 and the prayer of v. 4 favour the ESV.
- **127:3–5 and the overview (raw), Hebrews 2:13.** Both implied that Hebrews quotes this psalm. It quotes Isaiah 8:18. Now stated, and the link to the psalm is kept as a theme, not a quotation.
- **128:5–6, “the Israel of God”.** A short second box with a thin other view; the full box is at Galatians 6:15–16. Turned into a pointer that still gives this commentary’s reading (agrees with positions.json).
- **129:4, “Harmed from your youth”.** Abuse rule: added “report it to the police” and a pastor or biblical counsellor.
- **129:5–8.** “May a Christian pray this?” now points to the full discussion at 69:22–28.
- **130:3–4, forgiveness.** Added that *sālaḥ* in the Old Testament is used only of God forgiving (a lexicon claim, not read off the word’s parts). New paragraph: Luther’s “Pauline psalms” (32, 51, 130, 143) and his hymn, and Owen’s exposition (1668), mostly on v. 4.
- **130:7–8 and Matthew 1:21, Titus 2:14.** The emphatic “he” (God himself) in the Hebrew and the Greek, matched by Matthew’s emphatic “he” of Jesus; Titus 2:14 echoes the Greek wording, “from all lawlessness”.
- **132:11 and Acts 2:30.** The note quoted Acts 2:30 but did not explain it. Added: Peter’s wording comes from this verse (2 Samuel 7 has no oath), “fruit of his loins” / “fruit of your womb”, and his argument (David died and was buried, so the oath needs a risen son; Acts 2:29–36). It agrees with the 2 Samuel 7:12–17 notes, which already cite Psalm 132:11–12 and make Christ’s present reign the keeping of the oath; the conditional v. 12 was already handled as there (“Both are true”).
- **132:17, “sprout”.** *ṣāmaḥ* is the root of the Branch title (Jeremiah 23:5; Zechariah 3:8).
- **133:2–3.** The verb “come down” is used three times (oil twice, dew once).
- Checked and sound: the Negeb streams; the “restore the fortunes” note (Job 42:10); Jedidiah (hedged); *naḥalâ* and *śākār*; the contraception box; *geber*; *bĕyarkĕtê*; the ploughing image and Isaiah 50:6; grass on the roofs and Ruth 2:4; the penitential psalms list; 131 and its counselling line (pastor or counsellor, then doctor); the weaned child; Ephrathah and Jaar (hedged); 2 Chronicles 6:41; Numbers 10:35–36; the rebuilt-temple box (amillennial, agrees with positions.json); the 133 abuse line; Hermon’s distance; 1 Chronicles 9:33 at 134.

## Psalms 135–136
- **135:14 and Hebrews 10:30.** The same words (Deuteronomy 32:36) are quoted in Hebrews as a warning. Added both settings: here judging *for* his people (vindicate), in Hebrews judging *among* them.
- Checked and sound: Jeremiah 10:13, Exodus 3:15, the conquest notes (agree with the positions decision), Psalm 115 echoes, *hesed*, the Great Hallel, “into pieces” and Genesis 15:17, *yam sûph*, the 26 refrains.

## Psalm 137
- **137:9, the strongest objection.** New paragraph, “The hardest objection”: Deuteronomy 24:16 and Mark 10:16 set against the verse, then the answer. Deuteronomy 24:16 governs courts, not God’s judgment on a city; “blessed” calls fortunate the instrument God named (Isaiah 13:16–17); and God judged Babylon itself for showing “no mercy” (Isaiah 47:6). It keeps the horror and calls the verse no pattern for conduct.
- **137:9, “repayment in kind”.** Added the biblical evidence that this was the practice of ancient war (2 Kings 8:12; Nahum 3:10; Lamentations 2:11).
- **C. S. Lewis.** He was cited only for the commentary’s side. Added that he judged the hatred itself wrong (as the 69:22–28 box says).
- **One box.** “Where Christians differ” here duplicated 69:22–28. It is now a pointer (“set out in full… at 69:22–28”) that keeps the two texts specific to this verse (Luke 9:54–55; Revelation 18:20). “This commentary’s view” is renamed “In short.” Agrees with positions.json “The cursing psalms”.

## Psalms 138–145
- **138:1.** The Greek reads “before angels”.
- **139 and the unborn.** New paragraph, “Does the psalm settle the question of the unborn?”, after 139:13. It gives the fair objection (poetry, no moment named), then the answer: David says “me” of himself in the womb (vv. 13, 15), and Luke uses one word for the unborn and the newborn (Luke 1:41; 2:12). It ends in positions.json’s own terms (“The sanctity of life”; “Abortion”: image-bearer from the smallest embryo, worth not dependent on ability, health or being wanted, the sixth commandment, forgiveness in Christ). It points to Exodus 21:18–27 and Luke 1:39–41.
- **139:19–22, 140:9–11.** The cursing questions now point to 69:22–28 as well as the introduction.
- **140:3 and Romans 3:13.** Both settings: in the psalm, enemies of a righteous man; in Paul, part of a chain (throat, tongue, lips, mouth; Psalms 5:9; 140:3; 10:7) applied to all, because the law “speaks to those who are under the law, so that every mouth may be stopped” (Romans 3:19). It notes that Paul quotes the Greek word for word.
- **143:2 and Romans 3:20 / Galatians 2:16.** Stated exactly how Paul quotes it: “no one living” becomes “no flesh”; he adds “by works of the law”, which draws out the psalm’s point; the verb is the law-court word, and the Greek has Paul’s verb for “justified”. And the psalm’s appeal to God’s righteousness (vv. 1, 11) leads to Romans 3:21. Agrees with positions.json “Justification by faith alone”; the debate box stays at Romans 3 and Galatians 2.
- **144:1–2, title.** The Greek title adds “against Goliath”; the Hebrew says only “Of David”.
- Checked and sound: “before the gods”; *hêkal* and the temple not yet built; Psalm 139’s Sartre and Orwell paragraph; *golem*; the Westminster and 1689 Confession 10.3 on elect infants; Spurgeon; M’Cheyne; the crisis and depression lines at 139:12 and 143:3–4 (pastor or counsellor, then a medical check); “a man of tongue”; the 141:5–7 textual note; the 141:5 abuse line; *Maskil* (13 psalms); 142 as the last historical title; the loneliness paragraph; the penitential list; *ḥăsîdîm*/*hesed*; the 145:13 *nun* line (ESV footnote stated exactly); the pacifism box at 144:1–2 (agrees with the just-war line).

## Psalms 146–150 (the Hallelujah psalms)
- **146:6 and Acts 4:24; 14:15.** The parallels were listed but never explained. Added: the church’s first prayer under threat opens with these words and then names the princes (Herod and Pilate, Acts 4:27); Paul used them at Lystra.
- **147:9.** Jesus names the ravens in Luke 12:24; the note had quoted Matthew 6:26, which speaks of birds in general.
- **149:1–3, dance.** The full dance box is at 2 Samuel 6:14–15. The 149 box is now a short pointer giving both views, and “This commentary’s view” is renamed “In short.”, keeping the substance (liturgical dance is an addition; agrees with positions.json “Worship”).
- **149:6.** “Two-edged” is literally a sword “of mouths” (Hebrew calls a sword’s edge its mouth), set in the same line as praise in the throat.
- **149:6–9, misuse.** Named one example: Thomas Müntzer used the psalm to rouse the peasants in 1525.
- **150:3–5, instruments.** The full box (instruments and psalms only) is at Ephesians 5:19–20, with exclusive psalmody at Colossians 3:16; the 150 box duplicated it almost word for word. It is now a pointer that keeps the other view’s case (2 Chronicles 29:27) and the commentary’s line in positions.json “Singing”: instruments may accompany as an aid, and churches without them are not wrong.
- **150:6, “breath”.** *nĕšāmâ* is the word of Genesis 2:7. The note quotes 104:29 and 146:4, which use *rûaḥ*; that is now said.
- Checked and sound: the thirteen “praise”s; the hallelujah frame; “plans” as a hapax; the blind in the Psalms only here; the LXX split of 147; *mispār* in 147:4–5; Nehemiah 3:3; *tannînim*; Chesterton; the “written judgment” note; the instruments’ uncertain identities; the five doxologies.

## For Garry
- No position changes needed. Everything agrees with positions.json (“The cursing psalms”, “The sanctity of life”, “Abortion”, “Singing”, “Worship”, “Justification by faith alone”, “Other authorship”, the conquest decision, and the amillennial reading of David’s throne).
- Three duplicate full boxes were cut back to pointers so that each debate has one full box: cursing psalms (137 → 69:22–28), dance (149 → 2 Samuel 6:14–15), and instruments (150 → Ephesians 5:19–20; psalms only → Colossians 3:16). If you would rather the instruments debate lived in full at Psalm 150 and Ephesians pointed here, that is a simple swap.
