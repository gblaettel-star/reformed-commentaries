# 2 Samuel 13–24: scholar-lens review (Bergen / Davis / Baldwin / Youngblood as lens; Gordon and Anderson for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/2sa2.py: 28 edit operations (26 changes; the 13:15–16 fix and the 21:1–9 box each take two operations), BOOK='2samuel'. Only chapters 13–24 are touched; the introduction (chapter '0') and chapters 1–12 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/2sa2.raw.py: 4 asserted exact replacements in fields apply.py cannot reach (chapter 13 `overview`, chapter 17 `theology`, chapter 21 `theology`, chapter 24 `theology`). Same style as the earlier raw files (`data/2samuel.json`, relative to the repo). The new raw text has no apostrophes, so it does not mix quote styles in fields that use straight ones. Nothing is deleted.

Test results:
- `apply.py --dry`: ok 28 edits for 2samuel.
- `quotecheck.py`: 10 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sim2sa2). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 13–15 and 17–24, the chapter 13 overview, and the chapter 17, 21 and 24 theology. Chapter 16 has no edits. Chapter '0' and chapters 1–12 are unchanged. No straight quotes in the new verse-note text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 4:8, 14–15; 20:12; 22:2, 14; Exodus 22:28; Leviticus 18:9; 20:17; Numbers 24:3, 17; Deuteronomy 17:16; 2 Samuel 12:6; 13:21; 21:1, 9, 10, 14, 19; 22:3, 50; 1 Samuel 17:4, 23; 1 Kings 1:6; 2:9, 25, 36–37, 44, 46; 21:13; 1 Chronicles 20:5; 21:6; 27:24; 2 Chronicles 3:1; Psalm 41:9; Matthew 27:3, 5; John 2:24; 6:64; 13:18; Romans 15:9; Hebrews 2:13.

The repo was not touched. No lens scholar (Bergen, Davis, Baldwin, Youngblood, Gordon, Anderson) is quoted, cited or named. The critical view of 21:19 is given to “many critical scholars”, the same words the 1 Samuel 17 note uses.

## Amnon, Tamar and David’s silence (13)
- **13:13, could Tamar have married Amnon?** “Some suggest royal practice differed” was a straw view. Now its real argument: Abraham married his father’s daughter (Genesis 20:12), and a court that ignored the law on the king’s wives (Deuteronomy 17:17) might have ignored this law too. The commentary’s reading stands (a desperate plea), because the text never suggests David would allow it and Tamar’s first argument was from the law.
- **13:15–16, Deuteronomy 22:28–29 against Leviticus 18:9 (internal clash).** The note said her argument was “legal, and correct” from the law that a violator must marry the woman. But the note before it says that marriage between half-siblings was forbidden. Now: that law could not be kept to the letter here, but its point stands. A man who has wronged a woman may not discard her and leave her to carry the shame alone.
- **13:21, David’s failure to act.** Added Leviticus 20:17: the law named the wrong (“cut off in the sight of the children of their people”). The textual note on the longer Greek and Qumran text (“he would not punish his son Amnon, because he loved him”) now points to the same failure with Adonijah (1 Kings 1:6), tying it to the 15:7–9 note.
- **Abuse and the police (CLAUDE.md).**
  - 13:21 [3]: “see that the crime goes to those God appointed to punish it” → “report the crime to the police, whom God has appointed”.
  - 13:20 [5]: “or to report it” → “or to report it to the police”.
  - 13 overview (raw): “abuse must be reported to the police” added to For us.
  - The counselling order in 13:20 (pastor or biblical counsellor; police first in danger) is kept.

## Absalom’s rebellion and death (14–18)
- **14:4–7, the widow’s case and Cain.** Added: two brothers in the field, one killed the other (Genesis 4:8), and the LORD himself protected the killer from avengers (Genesis 4:14–15). The echo makes her request sound like mercy, not the setting aside of justice. This sharpens the chapter’s existing point about a true word misused.
- **18:33, the fourth son.** “The third son David has lost since that day” now adds that Adonijah will be the fourth (1 Kings 2:25), with the fourfold sentence of 12:6, matching the 12:5–6 note (“four of his sons die”).
- Absalom’s hair and the oak, Joab’s case, the two runners, the lament and “not a picture of the cross” were already well bounded. Kept.

## Ahithophel and Judas: typology kept within bounds (15, 17)
- **15:24–31 [7].** Two limits added. First, Jesus quotes Psalm 41:9 without “in whom I trusted”, since he had not trusted Judas (John 2:24–25; 6:64). Second, Scripture never names Ahithophel as a pattern of Judas. The firm link is the one Jesus made: the psalm of betrayal was to be fulfilled in him. The rest is a likeness, not a prophecy to press.
- **17:23–26 [3].** Added the verbal link: the Greek Old Testament’s *apēnxato* (“hanged himself”) is Matthew’s verb for Judas, its only New Testament use. Also the limits: Matthew does not name Ahithophel. Ahithophel died by calculation after going over to a rival king; Judas “changed his mind” too late (Matthew 27:3).
- **17 theology (raw).** “Betrayal by a trusted counsellor, over the Kidron, on the Mount of Olives” ran David’s journey and Ahithophel’s together. Now the sentence is a king betrayed by a counsellor and a betrayer ending in a rope, and it adds that Scripture never names Ahithophel as a pattern of Judas.

## Shimei (16, 19)
- **19:21, Abishai’s appeal (overstatement).** “Cursing the LORD’s anointed was a capital matter (Exodus 22:28)” claimed a penalty that verse does not give. Now it quotes the law exactly, “nor curse a ruler of your people”, and says that cursing the king was later treated as a crime worthy of death (compare 1 Kings 21:10–13).
- **19:23 and 1 Kings 2:8–9, the broken oath (strongest case).** The defence was waved away (“keeping the letter… arranging for somebody else to break its substance”) without its key fact. Now it is given at its strongest:
  - the oath was a pardon, not a verdict of innocence;
  - David left the means to Solomon’s wisdom (1 Kings 2:9);
  - Solomon put Shimei under a new oath, and he died only after breaking it (1 Kings 2:36–46).
  The verdict stays: the deathbed instruction is not admirable, and the book does not reconcile the two scenes.
- 16:5–14 (false charge, true word, “it may be”, did God send Shimei?) agrees with “Sovereignty and providence”. Kept.

## Hushai and deception (16–17)
- The boxes at 16:15–23 and 17:15–22 already carry the differ-box fixes (2 Samuel’s own box points to Joshua 2:4–7; the woman at Bahurim points back to it) and agree with “Truthfulness and oaths”. Kept.

## The Gibeonites and Saul’s sons (21:1–14)
- **21:10–14, when did God answer? (exegesis).** The note and the theology argued that God’s answer “follows a burial, not an execution”: “if the hangings had settled the matter, the rain should have come then.” But verse 10 says the rain fell on the bodies while Rizpah watched, before the burial. Now:
  - the rain is noted as perhaps the first sign that the drought was ending;
  - verse 14’s “after that” is read as closing the whole account, the bloodguilt answered and the dead honoured.
  The same correction is made in 21:1–9 [6] (“once the whole matter, burial included, was closed”), the 21 theology (raw) and 24:18–25 [6] (which had said the phrase “follows an act of costly obedience, not of violence”).
- **21:1–9 box, the other view at its strongest.** Added the view that the remedy was just as well as permitted:
  - the LORD laid the guilt “on Saul and on his house” (v. 1);
  - the law says the land is cleansed only by the blood of the one who shed it;
  - the sentence was carried out “before the LORD” (v. 9);
  - God then answered (v. 14).
  The box now lands with a labelled view: the bloodguilt was real and God named it, but the text never says he prescribed the remedy, and Scripture does not make it a pattern. This is the theology’s own line. positions.json has no Gibeonite entry.

## Elhanan and Goliath (21:19)
- **Fairness and consistency.** The note called the critical view (Samuel keeps the older tradition, and Chronicles smooths it over) “a minority view”. The 1 Samuel 17 note rightly calls it the view of “many critical scholars”. Now it is given fairly and at its strongest: in most of 1 Samuel 17 the champion is simply “the Philistine”. The other options (Elhanan as another name for David; two Goliaths) are stated briefly.
- **The commentary’s view, made specific.** Samuel’s *the Bethlehemite* (*beit hallachmi*) is very like Chronicles’ *Lahmi* (*et lachmi*). The verse shows other damage (“weavers” in the father’s name). And 1 Samuel 17 names the champion (17:4, 23). This agrees with “Text and canon: smaller verdicts” and with the 1 Samuel 17 and 1 Chronicles 20:5 notes.

## David’s song and last words (22–23)
- **22:1–3, Hebrews 2:13.** It was not mentioned. Added: the Greek of verse 3 has “I will put my trust in him”, the very words Hebrews gives Christ. Hebrews most likely quotes Isaiah 8:17, since its next quotation is Isaiah 8:18, but the words are at home in David’s song too. This agrees with the Hebrews 2:13 note, which says the same.
- **22:50–51, Romans 15:9 in both settings.** The first setting was thin. Now: a king’s vow that the peoples coming under him (vv. 44–46) will hear him give the glory to the LORD. Paul hears the Son of David make it his own, as the nations come in, not cringing (v. 45) but glorifying God. This agrees with the Romans 15:9 note.
- **23:1, the oracle formula.** “Used by Balaam” was a bare mention. Now it shows the same double form as David’s (Numbers 24:3), and Balaam’s “a star shall come out of Jacob, and a scepter shall rise out of Israel” (24:17), whose royal hope David’s last words take up as morning light.
- Kept: the 22:21–25 answer to “the cleanness of my hands” (three answers, Psalm 51, Christ); the four titles; the everlasting covenant; *tsamach* and the Branch (Jeremiah 33:15); the cup poured out; Uriah last on the roll.

## The census and the threshing floor (24)
- **24:1, providence and evil (clash with the box).** The chapter theology said God “allowed Satan to work… and turned the outcome into a judgment”. The box’s view (positions.json “Sovereignty and providence”) says Samuel’s “he incited David says more than permission”. Raw fix: God “ruled over the work of Satan… set its limits, and ordained the whole as a judgment on Israel, which is why Samuel can say that he incited David”. James 1:13 and the Job pattern are kept.
- **24:1 box, the other view at its strongest.** The Arminian case now adds its best arguments: Hebrew often speaks of what God permits as his act, and the Chronicler’s wording shows how the verse was understood. The view answers it: the Chronicler does not deny God’s part. He names the near agent, as Job 1–2 does, while Samuel names the One who rules over him.
- **24:9 against 1 Chronicles 21:5, the numbers (fairly).** “The two tallies most plausibly count slightly different things” was vague. Now:
  - Chronicles says the count was begun but never finished, and never entered in David’s chronicles (1 Chronicles 27:24);
  - so the books may report different tallies of an unfinished count;
  - one suggestion is that Chronicles includes the standing army of twelve divisions of 24,000 (1 Chronicles 27:1–15);
  - no explanation is certain.
  This agrees with positions.json, whose full case on inerrancy names this pair as “a total with or without part of the army”. The note that follows (copying and counting) is kept.
- **24:3, the horses.** “Because the law said” turned an inference into a fact. Now: “in keeping with the law that a king ‘must not acquire many horses’ (Deuteronomy 17:16)”.
- **24:18–25, Moriah and the temple site (2 Chronicles 3:1).** Added:
  - Genesis names only “the land of Moriah” and one of its mountains;
  - it is the Chronicler who calls the temple hill Mount Moriah, inviting the two scenes to be read together;
  - Abraham’s saying already looked to a hill (Genesis 22:14).
  This keeps the typology on what the texts say.

## Greek and Hebrew
- No explanation was removed. Checked and kept:
  - chapters 13–16: *levivot* (13:6, with the lexicons’ hedge), *nebalah*/*nabal* (13:12–13), *shomemah* (13:20), *hoshi‘ah* (14:4), “stole the heart” (15:6; Genesis 31:20), *belial* (16:7; 20:1; 22:5; 23:6);
  - chapters 17–19: *mikhal* (17:20), *shalom* (18:28–29), *satan* as adversary (19:22);
  - chapters 22–23: *mashah* “drew out” (22:17; Exodus 2:10), *kachash* (22:45), *hesed* and *mashiach* (22:51), *‘arukh* and *tsamach* (23:5), ariel (23:20);
  - textual notes: the four/forty years (15:7), the bride (17:3), now/you (18:3), seven/three years (24:13).
- New words added, each as the texts and lexicons give it: *apēnxato* (the Greek of 17:23 and Matthew 27:5), and *beit hallachmi* / *et lachmi* (21:19). None reads a meaning off a word’s parts.

## House rules
- British spelling, curly quotes and en dashes in all new verse-note text. The ESV’s “gray” is kept where the note echoes 1 Kings 2:9.
- Keller appears only in the existing 24:18–25 [11], in the permitted form, and N. T. Wright not at all.
- Counselling (17:23–26: pastor or biblical counsellor, then a medical check; emergency services) and suicide (agrees with “Suicide”) are unchanged.

## Checked and left alone
- 13:1–14, 13:17–19, 13:22–39 (Jonadab, the robe, the two years, the feast, Geshur, the Horonaim road).
- 14 apart from vv. 4–7 (Nathan’s method and Joab’s, “he devises means”, the Niebuhr sentence, the closed door, Maacah/Micaiah, the kiss and Luke 15).
- 15 apart from vv. 24–31 (the gate, the vow, Hebron, Ittai, the ark, Abiathar, Hushai the Archite).
- 16 throughout (Ziba, Shimei, the roof, the concubines named as wronged, “as if one consulted the word of God”).
- 17 apart from vv. 23–26 (the good counsel, Hushai’s speech, 17:14 and Acts 4:28, the well at Bahurim, Mahanaim, Shobi, Machir and Barzillai).
- 18 apart from v. 33. 19 apart from vv. 16–30 (Joab’s rebuke, Gilgal, Amasa, Mephibosheth and the half-justice, Barzillai, Geruth Chimham, the quarrel and 1 Kings 12:16).
- 20 apart from the police line (Sheba’s slogan, Amasa’s murder, the body in the road, the woman of Abel, Adoram).
- 21:15–22 apart from v. 19 (the lamp of Israel, Sibbecai, the Rephaim). 22 apart from vv. 1–3 and 50–51. 23 apart from vv. 1–7 [1]. 24:10–17 (Gad, the hand of the LORD, the shepherd, the angel stopped).

## For Garry
- **No position change is needed.**
  - The 24:1 box and theology now agree with “Sovereignty and providence”.
  - The census numbers agree with the inerrancy full case and “Text and canon”.
  - Elhanan agrees with “Text and canon” and the 1 Samuel and 1 Chronicles notes.
  - Hushai agrees with “Truthfulness and oaths”.
  - The abuse lines now name the police, as “Abuse” and CLAUDE.md require.
- **The Gibeonites (21:1–14) have no entry in positions.json.** The box now lands on the theology’s own line: the guilt was real, the remedy is not said to be prescribed, and it is not a pattern. Add an entry only if you want one.
- **Your judgment: the 21:14 reading.** The notes used to argue that God answered “a burial, not an execution”. Verse 10 has the rain falling on the bodies before the burial, so that argument is now softened in four places. If you preferred the old emphasis, it could be kept as “a reader may notice that the writer saves the sentence for after the burial”, without the claim that the rain should have come in April.
- **Possible overlap with the chapter 1–12 reviewer.**
  - The 18:33 edit leans on the 12:5–6 note’s “four of his sons die”. If that line changes, this should follow.
  - The 13:21 edit points to “the note on 15:7–9”, which is in my range and unchanged.
- **Optional, not done.**
  - 15:10–12 says Giloh was “south of Hebron”. Its site is uncertain (Joshua 15:51 lists it in the hill-country district south-west of Hebron), so “near Hebron” would be safer.
  - 24:1–9 [9] and the 24:10–17 notes assume the census came in David’s old age. The appendix is not in date order, and Chronicles sets it late, so this is likely but not stated in Samuel.
