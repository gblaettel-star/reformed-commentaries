# Judges 13–21: scholar-lens review (Block / Webb / Davis / Younger as lens)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/jdg2.py: 27 edit operations (25 changes; the 17:7–9 Levite fix takes three operations), BOOK='judges'. Only chapters 13–21 are touched; the introduction (chapter '0') and chapters 1–12 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/jdg2.raw.py: 3 asserted exact replacements in fields apply.py cannot reach (chapter 13 `theology`, chapter 19 `overview`, chapter 21 `examples`). Same style as the earlier raw files (`data/judges.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 27 edits for judges.
- `quotecheck.py`: 16 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simjdg2). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 13–21, the chapter 13 theology, the chapter 19 overview and the chapter 21 examples. Chapter '0' and chapters 1–12 are unchanged. No straight quotes in the new text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 15:16; 19:2–3, 9, 24, 28; Exodus 11:5; Leviticus 5:4; 11:27; Numbers 6:6; Deuteronomy 12:8, 12; 13:13–16; 17:15, 20; 18:6–7; 33:10; Joshua 13:6; 19:47; Judges 3:3; 8:23; 13:4, 7, 14; 14:4, 8–10; 15:18; 16:19, 21, 28, 30; 17:6; 18:7, 27–28, 30–31; 19:2, 20, 22; 20:5, 13, 40, 48; 21:23, 25; 1 Samuel 8:7; 25:22, 32–34; 1 Kings 15:11; Isaiah 47:2; Hosea 8:4; 9:9; 10:9; 13:10–11; Hebrews 10:39; 11:6, 32–34, 39–40.

The repo was not touched. No lens scholar (Block, Webb, Davis, Younger) is quoted, cited or named. Newly named, only as a fact of reception history: Augustine, *City of God* 1.21 (Samson excused only by a secret prompting of the Spirit), for the other view at 16:28–30.

## Samson and the Nazirite vow
- **What the vow laid on Samson (13:2–5, 13 theology, 14:7–9, 14:10–14, 15:14–17).** The notes said four times that Samson broke “all three” parts of Numbers 6, starting with the rule about corpses. But the angel’s charge names only the vine, unclean food and the razor (13:4–5, 7, 14), never the dead. That is a striking omission for a man called to kill, and the text never says Samson drank at the feast (the 14:10 note already admitted this). Now: the corpse rule is noted as not laid on him, perhaps because of his calling. The carcass breach rests on what *was* laid on him, “eat nothing unclean” (13:4), together with Leviticus 11:27 (touching the carcass of an animal that walks on its paws makes one unclean). The feast is a drinking feast, “though the text never says he drank”, and the razor comes last. The chapter 13 theology is corrected the same way (raw edit). The jawbone note (15:14–17) now says that he handles death carelessly, not that he broke a rule he was never given.
- **14:4, who was seeking an opportunity?** Added: grammatically the subject could be Samson, but the sentence explains what his parents did not know, so the LORD is the natural subject.

## Samson’s end
- **16:21, the mill (invented detail).** “Walks in a circle in the dark… the work of slaves, women and animals” pictured a rotary animal-mill, which came centuries later. Now: a hand mill, slave girls’ and captives’ work (Exodus 11:5; Isaiah 47:2). The application is kept, reworded (“sets you to the lowest work there is”).
- **16:19 (invented detail).** “Calls in the barber, who shaves him carefully… a steady hand” went beyond “she called a man and had him shave off the seven locks”; trimmed to the text.
- **16:28–30, Hebrews 11:32 in both settings.** The note said only that Samson was “made strong out of weakness”. Now both settings are explained. In Judges, his faith shows plainly only in his two prayers (15:18; 16:28), and the book never pretends his life was faithful. In Hebrews, the preacher is urging the readers not to “shrink back” (10:39). He commends drawing near to God believing “that he rewards those who seek him” (11:6), and says of the whole list that they “did not receive what was promised” (11:39). Samson is listed because at the last he looked away from himself to God. This agrees with the introduction’s “Heroes or warnings?” and with the Hebrews 11:32–34 note.
- **16:28–30, suicide or a warrior’s death? (now a box).** Before, only the commentary’s answer was given. Now the other view gets its strongest case: he asked to die (v. 30), knew the roof would kill him, and gave revenge for his eyes as his motive (v. 28); Augustine (*City of God* 1.21) excused him only by a secret prompting of the Spirit. The commentary’s view comes next: a warrior’s death, death accepted rather than sought, prayed for first and answered, against the assembled rulers celebrating Dagon over the LORD, and named in Hebrews 11:32. It agrees with positions.json “Suicide”: the existing lines (“no warrant for suicide”, the pastoral word and the emergency line) are kept.

## Micah, the Levite and the Danites
- **17:5–6, the refrain and Deuteronomy 12:8.** The parallel was listed but never explained. Now: Moses used the same words of worship offered wherever one pleased instead of at the chosen place, which is exactly Micah’s shrine, while the LORD’s house stood at Shiloh in the same hill country (18:31).
- **17:7–9 and 18:3–6, a Levite in Bethlehem (overstatement).** The notes said a Levite living outside the forty-eight cities was “the first thing wrong”, and that “a Levite belongs in one of the forty-eight cities”. Deuteronomy expects Levites in every town (“the Levite that is within your towns”, 12:12) and free to come from any of them to serve at the sanctuary (18:6–7). Now the fault is put where the text puts it: he is not heading for Shiloh, he wants only a place, and he serves a private house when his calling was the law and the LORD’s altar (Deuteronomy 33:10).
- **18:27–29, the Danite conquest.** The note’s flat “No” now first gives the best case for the Danites: Laish was within the land promised to Israel, its people lived “after the manner of the Sidonians”, the Sidonians were among the peoples God said he would drive out (Joshua 13:6; Judges 3:3), and Joshua 19:47 reports the capture without blame. Then it sets out the narrator’s verdict: Dan abandoned its own allotment, consulted a hired priest instead of God, and chose the town because it was weak (“quiet and unsuspecting”, “no deliverer”). Scripture records the conquest without approving it.
- **18:30–31.** The note said the image itself “ended as the northern shrine of a whole kingdom”. But verse 31 dates the image only “as long as the house of God was at Shiloh”, while the priesthood lasted until the captivity. The two are now kept apart.

## The Levite’s concubine and the Benjamin war
- **19:1–4, textual note on “unfaithful”.** A third reading is added: some keep the Hebrew and take it to mean that she broke faith by walking out on him.
- **Genesis 19 parallels (19:16–21, 19:22–24, 20:37–41).**
  - The old host and Lot are both sojourners in the towns that turn on their guests (“This fellow came to sojourn”, Genesis 19:9).
  - The warning about the square reverses Genesis 19:2–3.
  - The deeper difference: in Sodom the guests protected the household, while here the guest pushes the woman out.
  - Sodom was burned by the LORD (Genesis 19:24) and Gibeah is burned by Israel. At 20:40 the city going “up in smoke to heaven” recalls Genesis 19:28.
- **20:48, Deuteronomy 13 stretched.** Gibeah’s “worthless fellows” (20:13) is Deuteronomy 13:13’s phrase. Israel struck “men and beasts” and burned the towns, and *kalil* (“the whole” of the city, 20:40) is Deuteronomy 13:16’s word for the whole burnt offering. Israel applied the law for an idolatrous town, meant for one town, to a different crime and to every town in Benjamin. This strengthens the existing “Did God command this? No”, so the text is not read as approving what it reports.
- **Hosea 10:9 (and 9:9), new paragraph at 20:48.** Hosea 10:9 was only a parallel link. Now it is read in its own setting: the northern kingdom “has continued” in Gibeah’s sin, and the war once waged against Gibeah will come on all Israel, through Assyria. Some also see Saul’s Gibeah in it (Hosea 8:4; 13:10–11), but a war at Gibeah fits Judges 20 best. This agrees with the Hosea 9:5–9 and 10:9–11 notes, which read both verses of Judges 19–21.
- **21:5–7, rash oaths.** “Leviticus 5:4–6 covers exactly this case… and is forgiven” overstated a law about an oath whose import was hidden from the one who swore. Now it says that the law provides confession, a sin offering and atonement. Added: an oath to do wrong binds no one to do it, as when David swore to kill Nabal’s men and then blessed God for being kept “from bloodguilt” (1 Samuel 25:22, 33).
- **21:23–25, the refrain (now a box).** The paragraph “Is this an argument for monarchy?” was thin. Now both readings are given at their strongest:
  - The pro-monarchy, pro-David reading: Bethlehem’s generous host against Saul’s Gibeah turned Sodom, Jabesh-gilead tied to Benjamin, and Deuteronomy 17:14–20.
  - The reading that the missing King is the LORD: 8:23 and 1 Samuel 8:7, with the books of Kings measuring each king by whether he “did what was right in the eyes of the LORD” (1 Kings 15:11), as most did not.
  - The commentary’s view: the refrain makes the reader long for a king and prepared for David, but it diagnoses the heart, so only a King who does what is right in the LORD’s eyes and changes hearts cures it. This is the introduction’s own line (“Judges is not asking for better leaders”).
- **21:23–25, “Ruth is the answer”** becomes “begins the answer”, since the next paragraph says David was not the last word.
- The wives taken at Shiloh and Jabesh (21:8–22) were already handled well: the text is shown to report, not approve. Kept.

## Abuse and the police (CLAUDE.md)
- 19:25–26: “report it” → “report it to the police”.
- 19 overview (raw): “seek safety and help at once” → “seek safety at once and report it to the police, and the church should stand with them”.
- 21:16–22: “report the crime to those God appointed” → “to the police, whom God has appointed” (Romans 13:4).
- 21 examples (raw): police added.
- 19 examples already named the police. The counselling order at 19:25–26 (pastor or biblical counsellor, then doctor) is kept.

## Greek and Hebrew
- No explanation was removed. Checked and kept: *nazir*/*nazar* (13), *pa‘am* “stir” (13:25), the name Samson, *mishteh* (14:10), *yashrah b’einay* (14:3), *shu‘al* (15:4), *hamor* pun (15:16), *qatsar nephesh* (16:16; 10:16), *‘anah* “humble/torment” (16:5, 19), *Mikayehu* (17:1, 4), “filled the hand” (17:5, 12), the Moses/Manasseh suspended *nun* (18:30), “speak to her heart” (19:3), *bene beliyya‘al* (19:22), *nebalah* and *zimmah* (20:6), *’eleph* (20:10), “restricted in the right hand” (20:16), *herem* (21:11). One word added: *kalil* (20:40; Deuteronomy 13:16), “whole, entire; whole burnt offering”, as the lexicons give it. None reads a meaning off a word’s parts.

## House rules
- British spelling, curly quotes and en dashes in all new text; the raw edits have no apostrophes.
- Keller and N. T. Wright are not named in 13–21.
- The angel of the LORD box (13:15–18) already matches positions.json and the differ-boxes fix (short other view pointing to 2:1–3); unchanged.
- The Spirit in the Old Testament (13:25; 14:6, 19; 15:14; 16:20–22 [7]): the notes credit every feat to the Spirit, treat the hair as sign not source, and distinguish empowering for office (1 Samuel 16:14) from salvation, with Hebrews 11:32. They are consistent, and positions.json has no entry, so they are unchanged.

## Checked and left alone
- 13 throughout (no cry, barrenness, Manoah’s prayer, the vow on the mother, “wonderful”, the flame, the wife’s reasoning, Mahaneh-dan).
- 14:5–6, 14:15–20 (the seventh/fourth-day textual note is accurate).
- 15 apart from v. 14–17 [3] (jackals, olive groves, Etam, Judah’s 3,000, En-hakkore, the Lehi textual note).
- 16:1–17, 16:23–27 (Dagon and grain, Tell Qasile pillars), 16:31.
- 17:1–4 (Micah’s name, the curse, the 200 shekels), 17:10–13.
- 18:1–26 (Joshua 19 and 1:34, the hired oracle, Laish, Kiriath-jearim, “my gods that I made”).
- 19:5–15, 19:27–30 (the LXX “for she was dead”, the altar language of dividing).
- 20:1–47 (Mizpah, the Levite’s self-serving account, the three enquiries, Phinehas dating, the double telling, the numbers).
- 21:1–4, 21:8–15 (herem on Jabesh, Numbers 31:17–18, Saul and Jabesh), 21:16–22 apart from the police line.

## For Garry
- No position change is needed. The suicide box agrees with “Suicide” (a grave sin; the pastoral line and emergency services kept). The conquest note at 18:27–29 agrees with “The conquest and Amalek” (unique judgments, never a pattern). The abuse lines now name the police as “Abuse” and CLAUDE.md require.
- positions.json has no entry on the refrain or the monarchy, the Spirit in the Old Testament, or Samson’s death as such. None is needed: the 21:25 box takes the introduction’s line, and the suicide box applies “Suicide”.
- Possible clash with the other agent: the introduction (not in my range) says “Judges is not asking for better leaders. It shows that God’s people need a King who can change their hearts”. The 21:25 box now leans on that wording. If the introduction’s line is changed, the box should follow it.
- Note for the chapter 1–12 reviewer: the 21:5–7 note still says of Jephthah that “the law he appealed to provided for her redemption”. If the 11:30–40 notes change their view of the vow (positions or wording), this sentence should follow.
- Optional, not done: 19:29–30 [5] says “The narrator will not tell us what to think”, and the overview says the chapter “lays a command on every reader”. In the ESV the words of verse 30 are spoken by “all who saw it”, so the reading holds, but you may want that made explicit.
