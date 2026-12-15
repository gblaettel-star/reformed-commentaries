# Proverbs 16–31: scholar-lens review (Waltke (NICOT) / Kidner (TOTC) / Longman (Baker) / Garrett (NAC) as lens; Fox (Anchor Yale) for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/pro2.py: 28 edit operations, BOOK='proverbs'. Only chapters 16–31 are touched; the introduction (chapter '0') and chapters 1–15 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/pro2.raw.py: asserted house-style changes in fields apply.py cannot reach, the `theology` and `examples` fields of 16–31 only (27 fields): en dashes in verse ranges (“1 Cor 4:4-5” → “1 Cor 4:4–5”, “vv. 10-11” → “vv. 10–11”), curly apostrophes and quotation marks for straight ones (“God's” → “God’s”; "Bad, bad" → “Bad, bad”), and “…” for “...”. Text inside HTML tags is not touched; the script asserts that no straight quote is left and that curly quotes balance. Path is relative to the repo (`data/proverbs.json`), as in earlier raw files.

Test results:
- `apply.py --dry`: ok 28 edits for proverbs.
- `quotecheck.py`: 10 cited quotes checked, 0 suspect.
- Both files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/pro2/sim). Every assert passes and the JSON loads. Only chapters 16–31 differ (checked by script); chapter '0' and 1–15 are unchanged. Every changed paragraph was read back for flow (fixes made in 22:6, 26:11 and 30:4).
- ESV wording checked with verse.py: Deuteronomy 20:5; 21:18, 20–21; 30:12; Exodus 2:6; Genesis 9:21; 37:2; 1 Kings 8:63; Numbers 24:3; 2 Samuel 23:1; Job 38:5; Psalms 11:6; 140:10; Proverbs 3:1; 19:18; 21:2; 23:30–31; 24:12; 30:4; Matthew 11:19; Acts 2:39; Romans 2:6, 9, 11; 10:6; 12:14, 20; 2 Peter 2:20, 22.

The repo was not touched. No lens scholar is quoted, cited or named (“careful readers”, “some”, “many”). The Talmud (Shabbat 30b, not cited by tractate), the Instruction of Amenemope and Egyptian funeral texts are described, not quoted. Nothing new is said of Keller or N. T. Wright.

## The house rules: abuse, counselling, suicide
- **17:9** “What covering does not mean”: “tell those who can help” → “report it to the police”.
- **20:30** “What it does not mean”: the abuse line ended “seek safety at once”; now adds “and report it to the police”.
- **26:16** “What it does not mean”: depression and exhaustion now call for “the care of a pastor or biblical counsellor, and often a doctor’s help” (the house order), not a doctor only.
- **24:11** someone about to take his own life: “get help the same day” → “call the emergency services”, as positions.json (“Suicide”) has it.
- Checked and kept: 18:17 (police), 19:11 (police), 20:20 (police), 22:15 and 23:13–14 boxes (police, already fixed in the differ-box round), 27:4 (police), 29:15 (police), 31:16–18 (police); 17:22, 18:14, 20:1, 23:35, 31:6–7 (pastor or counsellor first, then doctor).

## Discipline of children (19:18; 22:15; 23:13–14; 29:15)
- **19:18** “Uncertain wording”: the note said “This commentary follows the ESV and takes it as the first” (discipline so harsh it destroys), as if the ESV settled it. The ESV’s wording allows either. Now both readings are given at their strongest: a warning against cruelty, or against neglect, which in effect consents to the death folly brings (23:13–14), with the law’s rebellious son behind it (Deuteronomy 21:18–21). The note lands on the second as the line’s main point (the first line’s “for there is hope”; the KJV reads it so), keeping the first as the needed guard the paragraph above draws out. Paragraph [2] (“Discipline must never become destruction”) still stands as application.
- 22:15, 23:13–14 and 29:15 agree with positions.json (“Discipline of children”: loving, consistent discipline required; measured physical discipline left to wise parents; never in anger; abuse is never the rod; police). The full box is at 13:24–25 (outside this range); 22:15 and 23:13 point to it. No change.

## “Train up a child” (22:6)
- **Lexical:** added that *ḥanak* is the verb of dedicating a new house or the temple (Deuteronomy 20:5; 1 Kings 8:63), setting something going in its intended use, and that *naʿar* covers the baby Moses (Exodus 2:6) and Joseph at seventeen (Genesis 37:2). These are lexical uses, not a meaning read off the root (the “palate” etymology is not used).
- **Other view at its strongest:** the promise reading now has its reasons (God’s word, not a guess; “when he is old” allows wandering then return; God speaks of promises to believers’ children, Acts 2:39), and the answer: the promise in Acts is for “everyone whom the Lord our God calls to himself”, so a child is saved by God’s call, not his parents’ method; and proverbs state the usual without listing exceptions (26:4–5). This agrees with the introduction’s “How to read a proverb” and with positions.json “Children of believers”. The pastoral paragraphs for grieving parents ([5], [6]) were already good and are kept.

## The Instruction of Amenemope and “thirty sayings” (22:17–24:22)
- **22:17–19** “Did the Bible copy an Egyptian book?”: made exact. Most of the likeness lies in 22:17–23:11 (the call to hear and keep words ready on the lips; thirty; the true answer for the sender; not robbing the poor; the hot-tempered man; the boundary stone; the skilled man before kings; the great man’s table; riches flying off like birds), and fades after that. Added the differences: here it is the LORD who pleads the poor man’s cause (v. 23) and the Redeemer who guards the orphan’s field (23:11). Kept: “probably older” (the introduction’s wording), inspiration using sources (Luke 1:1–4), and v. 19’s purpose.
- **22:20** “thirty”: the ketiv/qere note (“formerly”; KJV “excellent things”; modern “thirty” by a change of vowels) was already right. Added the two further likenesses that support “thirty”: Amenemope closes by bidding its reader look to its thirty chapters, and its prologue promises to teach a man how to reply to one who sends him with a message (v. 21).

## New Testament uses
- **24:12, Romans 2:6.** Was “Paul agrees”. Now “Paul takes up these words, which Psalm 62:12 also uses”, matching the Psalm 62:12 and Romans 2:5–6 notes, and adds Paul’s setting: the Judge sees what is real, Jew and Gentile alike, “God shows no partiality” (Romans 2:11). Agrees with positions.json “Believers judged by works”.
- **25:21–22, Romans 12:20.** Paul’s use made exact: he quotes vv. 21–22 almost word for word from the Greek and stops before the line about the LORD’s reward. The coals: the judgment reading now has its real case (coals on the wicked as God’s judgment, Psalm 140:10; 11:6; the reckoning left to God, Romans 12:19); the Egyptian penitent’s ritual is marked as known from a much later text; the commentary’s view (burning shame leading to a change of heart) now gives its reasons (Romans 12:14 and 21 around it; the proverb ends with the LORD’s reward), and points to the note on Romans 12:19–20, which says the same.
- **26:11, 2 Peter 2:22.** Added the second setting: in Proverbs the fool who repeats his folly; in Peter, false teachers outwardly cleaned up “through the knowledge of our Lord and Savior Jesus Christ” (2:20), with the added saying about the washed sow; Peter’s point is the proverb’s own (the dog goes back because it is still a dog), and a pointer to the 2 Peter 2:20–22 note, which agrees (perseverance; Ahiqar for the sow).
- **30:4, Deuteronomy 30:12 and Romans 10:6.** Added Moses’ “Who will ascend to heaven for us…?”, Agur’s turn to the word already given (vv. 5–6), and Paul’s use of Moses’ question for Christ who came down; consistent with the Romans 10:5–8 notes.
- Checked and kept: 16:4 and Romans 9 / Genesis 50:20; 17:15 and Romans 4:5; 3:26; 18:10 and Romans 10:13; 20:22 and Romans 12:19; 21:18 and Mark 10:45 (reversal, not fulfilment); 25:6–7 and Luke 14:10–11; 27:1 and James 4:13–14; 29:23 and James 4:10; 30:4 and John 3:13 (“without quoting Agur”, rightly restrained); 31:30 and 1 Peter 3:4.

## Hard sayings handled
- **26:4–5, the “contradiction”.** The note was sound. Added: the compilers set them side by side on purpose; the repeated phrase shifts its sense (do not answer in his manner; do answer as his folly deserves); and the Talmud’s record that some rabbis once wanted to set Proverbs aside over such sayings until they saw each fits its own case (the entry note already mentions the Talmud).
- **24:16, “falls seven times”.** The note read the falls as “hardship, failure, even sin”. In its setting (the plotter of v. 15; the wicked who “stumble in times of calamity”) the falls are blows of trouble; the note now says so, keeping Peter’s rising after a moral fall as the same pattern applied, not the verse’s first sense. The overview and key verse still fit.
- **30:4, “What is his son’s name?”** Kept the restrained reading (Israel, Exodus 4:22, or David’s heir, Psalm 2:7; the question left open). Added that “Surely you know!” is God’s own phrase to Job (Job 38:5): the questions are meant to stop our mouths.

## Agur and Lemuel
- **30:1** Added the evidence for keeping “The oracle”: “The man declares” is word for word the phrase rendered “the oracle of the man” in Balaam’s words and David’s last words (Numbers 24:3; 2 Samuel 23:1). Massa as a place name stays as the alternative, as the introduction has it.
- Checked and kept: Agur and Lemuel “otherwise unknown”; Massa as an Ishmaelite tribe (Genesis 25:14), hedged; Lemuel “belonging to God”; “son of my vows”; the revocalisation of 30:1 (“I am weary, O God” / Ithiel and Ucal); 31:3 “your loins” emendation, hedged.

## The excellent wife (31:10–31)
- The acrostic was stated correctly and without overclaim. Added: twenty-two verses, one per letter, the portrait from first to last; the form may have helped memory; the poem does not say why, and nothing in its meaning hangs on the letters (the Psalm 119 wording).
- Checked and kept: “woman of valour” (*ʾēšet ḥayil*; Ruth 3:11; 12:4); *šālāl* “gain” as plunder; the box at vv. 10–12 (ideal wife / Wisdom / allegory of the church) landing on a real woman in a real home; the work-outside-the-home paragraph (complementarian, agrees with “Headship and submission”; police for abuse; egalitarian view stated fairly); *hebel* at v. 30; Naomi Wolf, *The Beauty Myth*; the “Not a checklist” and “What if I look nothing like her?” pastoral paragraphs.

## Alcohol (20:1; 23:29–35; 31:4–7)
- **20:1** Added what “strong drink” (*shekar*) is: most likely beer brewed from grain, or any intoxicating drink other than wine; distilled spirits were unknown. The box “Must Christians abstain?” now points to the full boxes at John 2:9–10 and Romans 14:20–21 (one full box per debate).
- **23:31–32** The box now gives the abstainers’ use of v. 31 fairly (their concern is serious), answers it from the setting (v. 30, the man who lingers), and points to 20:1.
- 31:4–7 agrees with positions.json “Alcohol” (God’s gift; drunkenness forbidden; abstinence a free choice); kept.

## Other exegesis and word claims
- **16:2** Added the Egyptian picture of the heart weighed against the feather of truth after death; Proverbs gives the scale to the living God, who weighs now (21:2; 24:12).
- **16:4** Added that *lammaʿănēhû* (“for its purpose / answer”) has the same letters as “the answer of the tongue” in v. 1, so the two verses echo, whichever sense is right.
- **18:1** “Some older English versions… read ‘seeks pretexts’” corrected: it is a modern reading (the RSV, following the Greek), by a change of one Hebrew letter.
- **23:20–21** Added that “drunkard and glutton” is the law’s charge against the rebellious son (Deuteronomy 21:20) and the charge thrown at Jesus (Matthew 11:19).
- **28:4** New short paragraph “Which law?”: *torah* in Proverbs usually means parental teaching (1:8; 3:1); in 28:4, 7, 9 it stands alone as a people’s standard, and many take it as Moses’ law; the difference is small.
- **21:5** Fixed a sentence beginning with a lower-case “everyone”.
- Checked and kept: *kpr* at 16:6 (hedged etymology; the God-ward reading agrees with the overview and theology); *qesem* “oracle” at 16:10; *mattan* at 18:16; *hesed* II “reproach” at 19:22; *nešāmâ* at 20:27; *rephaim* at 21:16; *goʾel* at 23:11; *ʾaḥarit* at 23:18; *tsarah / tsar* wordplay at 24:10; *ʿalmâ* at 30:19; *ʾappayim* at 30:33; *pāraʿ* at 29:18 (Exodus 32:25); C. S. Lewis on pride (16:18); Rousseau and Augustine (22:15); Calvin on interest (28:8); Huxley and “agnostic” (30:4). No Greek or Hebrew explanation was removed.

## Checked against positions.json
- Discipline of children; Abuse; Biblical counselling; Suicide; Alcohol; Sovereignty and providence (16:4 box); Suffering and prosperity (22:4; 28:25; 28:27 boxes: general truths, not formulas); Giving and tithing; Headship and submission and Women in ministry (31:16–18); Children of believers (22:6); Believers judged by works (24:12); Perseverance (26:11); Capital punishment (28:17); Obeying the state (24:21–22). All agree.

## For Garry
- No position change is needed.
- positions.json has no entry on **“Train up a child” (22:6)** or on **the nature of proverbs (general truths, not promises)**. The introduction (“How to read a proverb”) and the 22:6 note agree with each other; an entry is optional.
- **19:18:** the note now lands on the “neglect” reading as the line’s main point (the old note said it “follows the ESV” in taking the “harsh discipline” reading). This is exegesis, not a position, and the harsh-discipline warning is kept as application; flagging it because it touches the discipline topic.
