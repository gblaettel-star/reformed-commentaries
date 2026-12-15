# Judges introduction and 1–12: scholar-lens review (Block / Webb / Davis / Younger as lens)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/jdg1.py: 33 edit operations (29 changes; four of them take two operations), BOOK='judges'. Only the introduction (chapter '0', via `intro_replace`) and chapters 1–11 are touched; chapter 12 needed nothing, and chapters 13–21 are not touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/jdg1.raw.py: 1 asserted exact replacement in a field apply.py cannot reach (the `note` of 1:1–4). Same style as the earlier raw files (`data/judges.json`, relative to the repo). Nothing is deleted.
- In all, 30 changes.

Test results:
- `apply.py --dry`: ok 33 edits for judges.
- `quotecheck.py`: 19 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simjdg1). Every assert passes and the JSON loads. Only chapter '0' `overview`, the `verseByVerse` of chapters 1–11 and the 1:1–4 `note` differ; chapters 12–21 are unchanged. No straight quotes in the new text. The changed entries and the introduction were read back for flow (two sentences were reordered so that “Its” still points to Judges).
- ESV wording checked with verse.py: Genesis 24:12–15; Exodus 14:24; 19:6; Numbers 21:4; 26:34; Deuteronomy 20:1; Joshua 10:10; 17:18; Judges 1:1, 3; 3:19–20, 22, 29–30; 4:15, 18; 5:4, 11; 6:36; 9:15–16; 10:10, 16; 11:15, 31, 39; 16:16; 20:18; 1 Samuel 12:7–12; 2 Samuel 2:8; 11:21; 2 Kings 18:19; 1 Chronicles 8:33; Psalm 106:34, 40–45; Proverbs 16:33; Isaiah 63:5; Micah 6:5; Acts 1:26; 13:19–21; Hebrews 11:32–34, 39–40.

The repo was not touched. No lens scholar (Block, Webb, Davis, Younger) is quoted, cited or named. Newly named, only as holders of views not taken or as facts of reception history: Augustine (every deception a sin, 3:18–22, as positions.json “Truthfulness and oaths” already names him); Martin Buber (Jotham’s fable read as anti-monarchic, 9:14–15); the King James Version and its later manuscripts (Acts 13:20).

## Positions and the boxes
- **3:18–22, Ehud’s deception**: the other view was a weak “others stress that Scripture often records what it does not approve”. Now at its strongest: with Augustine, every deliberate deception is sin; the narrator says the LORD raised Ehud up (v. 15) but never that he told him how. Then the landing in positions.json’s terms (“Truthfulness and oaths”): deceiving an enemy in war is not the lie the ninth commandment forbids (Ai, Joshua 8:2; Rahab, Hebrews 11:31), “as at Joshua 2”. The “not a pattern” and Romans 12:19 lines are kept.
- **4:21–24, Jael**: the treachery view now has its real case: “do not be afraid” (4:18), a sleeping guest, a household at peace with Jabin, and the fact that the blessing is spoken in a victory song while the prose narrator adds no verdict. The landing now says, with positions.json, that deceiving a man bent on destroying God’s people is not the lie the ninth commandment forbids, and points to the Joshua 2:4–7 note. The 5:24–30 paragraph on the same question was left as it is (it agrees).
- **4:4–5, Deborah**: the box (complementarian, agreeing with “Women in ministry”, which names Judges 4) is unchanged. But two notes beside it made her judging a fallback for men who “failed”, which the text does not say. Now: the text never apologises for her or treats her judging as decline; the failure it shows is Barak’s holding back (vv. 6–8). “When the men failed” is now “In a dark time”.
- **6:36–40, the fleece**: the other view gains its best texts, Abraham’s servant at the well (Genesis 24:12–15) and the lot (Proverbs 16:33), beside Ahaz. The view adds one sentence: Scripture records the well and the lot, as it records Gideon, without making them a method. Agrees with positions.json “Guidance” (“Gideon’s fleece was God bearing with weak faith, not a method”). The VAGUE flag from the differ-box findings had already been fixed.
- **9:14–15, Jotham’s fable**: the anti-monarchic reading (Martin Buber) now stated, and answered: the fable targets one king and the city that chose him (“if you acted in good faith”, v. 16), and Deuteronomy 17:14–20 had made room for a king God would choose. Agrees with the Deuteronomy 17 notes as revised.
- **10:16, “his soul was short”**: the exasperation reading was dismissed as “a few”. It is now given its real strength: the same idiom of Samson worn down by Delilah (16:16) and of Israel “impatient” (Numbers 21:4); “misery” can mean trouble; God has just refused them; and no deliverer is raised up, the elders hire one. The compassion reading is kept, from 2:18 and from the Spirit on Jephthah (11:29) and the victory (11:32).
- **11:39–40, Jephthah’s daughter**: the dedication view gains its strongest textual point, that verse 39 sets “She had never known a man” straight after “did with her according to his vow”. The view (she was most likely offered up) is unchanged and agrees with the introduction. positions.json has no Jephthah entry; none is needed.
- **8:22–23, Gideon’s refusal**: “Whatever comes next, Gideon said this, and he meant it” was too sure, given vv. 24–31. Now the tension is left standing: the words are right, and the life did not match them.
- **The angel of the LORD** (2:1–3; 6:11–12): both boxes agree with positions.json; 2:1–3 already carries the differ-box fix (the reason from 2:1 against 6:8). Unchanged.
- **The conquest**: 4:14–16 already uses the war-report idiom in positions.json’s words; 1:5–8 [6] agrees. The 1:1–4 `note`, “roughly three centuries”, assumed the early exodus date; it now gives both dates, as the introduction does.
- **Abuse and the police**: 11:39–40 [6] already sends to the police and emergency services, then a pastor or biblical counsellor. 11:36–38 [3] already says honouring a parent never means submitting to harm. Unchanged.
- **The Spirit in the Old Testament**: 3:9–11, 6:33–35 and 11:29–31 treat the Spirit coming on judges for a task, and on Christ to remain. No position is needed and none is taken.

## New Testament use, and the judges in later Scripture
- **2:16–17 (new paragraph), the cycle retold**: Psalm 106:43–44; Samuel’s farewell, “the righteous deeds of the LORD” (1 Samuel 12:7), the list “Jerubbaal and Barak and Jephthah and Samuel” (12:11, with the Hebrew “Bedan” noted) and his point that they asked for a king “when the LORD your God was your king” (12:12); and Paul’s “he gave them judges until Samuel the prophet” (Acts 13:20).
- **Introduction, Acts 13:20**: Paul’s setting (Pisidian Antioch, a chain of God’s gifts running to David and Jesus), and the 450 years: the KJV gives them to the judges, following later manuscripts; the earliest manuscripts and the ESV put them before.
- **Introduction, Hebrews 11:39–40**: the judges “did not receive what was promised … apart from us they should not be made perfect”; their faith reached past their own rescues to Christ.
- **5:11, “righteous triumphs”**: the same phrase introduces Samuel’s recital of the judges (1 Samuel 12:7) and Micah’s (Micah 6:5).
- **6:32, Jerubbaal**: the name in 1 Samuel 12:11, and “Jerubbesheth” in 2 Samuel 11:21, most likely a scribal change of Baal to “shame” (Ish-bosheth / Eshbaal).
- **10:10**: Samuel’s near-quotation of this confession (1 Samuel 12:10).
- **7:19–22, 2 Corinthians 4:7 (over-typology)**: “Christians have long heard this night in Paul’s words … The supreme case is Christ himself, whose body was broken so that the light of life might shine out” read Gideon’s jars into Paul and then into the cross. Now: Paul does not mention Gideon and his picture is different; the likeness is in the principle only.
- Checked and kept: Hebrews 11:32–34 at 4:8–10, 8:13–17, 11:39–40 [8]; Ephesians 4:8 and Psalm 68:18 (5:12–18); Luke 1:42 (5:24–30); Isaiah 9:1–6 and Matthew 4:15–16 (7:23–25); Isaiah 10:26 and Psalm 83:11 (7); Hebrews 7:23–25 (2:18–19); Hebrews 4:8 (3:9–11; 12); Hebrews 12:24 (9); Romans 10:12–13 (12:4–6); John 6:15 (8:22–23); Matthew 12:18–21 and John 20 (6:36–40); Luke 4:18 (3:9–11; 6:33–35).

## Exegesis and facts
- **4:15, “the LORD routed Sisera”**: the verb is the one of the Red Sea, “threw the Egyptian forces into a panic” (Exodus 14:24), and of Gibeon (Joshua 10:10): chariots, water, the same God. The mud is now “most likely”, from the song’s rain and flood (5:4, 21).
- **3:19–20, Ehud’s “message”**: *dabar* is also “thing”: “a secret thing” and “a thing from God”, and the thing is the blade.
- **3:29–30**: the fallen Moabites are “all strong”, *shamen*, also “fat”, as their king was; Moab “subdued … under the hand of Israel” by a man restricted in his right hand.
- **11:15, “Thus says Jephthah”**: called “a prophet’s formula, a border chieftain’s swagger”. It is the ordinary messenger formula of royal diplomacy (“Thus says the great king”, 2 Kings 18:19), which the prophets took up.
- **2:20, *goy***: “normally kept for the other nations” was overstated (Exodus 19:6, “a holy nation”). Now: usually used of the nations, and “this nation” said in anger sets Israel alongside them.
- **1:19 and Joshua 17:18**: the chariot promise was Joshua’s word to the house of Joseph; Deuteronomy 20:1 added, the promise to all Israel, with “the LORD your God is with you”, the very words verse 19 uses of Judah.
- **1:1–4**: “with the priest and the Urim and Thummim in the camp” was stated as fact; now “most likely”. “It will not happen like this again” dropped (the same question returns in 20:18, as the next paragraph already says).
- **Introduction, the cycle**: 2:11–19 has groaning, not crying out; the intro now says so, and that only 10:10–16 is confession. Agrees with 2:16–19 and 3:9–11.
- **Introduction, “six are told at length”**: Othniel has five verses. Now: six full cycles, Othniel’s a five-verse model; the other six one to three verses each.
- **Invented or unsure details**: the oxgoad’s “about eight feet” with “an iron spike … and a flat blade” (3:31) hedged; the bramble “a foot or two high” (9:14–15) replaced with “low, thorny scrub, probably a kind of buckthorn”, agreeing with the entry’s own note; “A century or so later” at Hazor (4:2) assumed an exodus date the book leaves open, now “Generations later”; Manasseh as “a middling tribe” (6:15) was wrong (Numbers 26:34: 52,700), now “a large tribe”.
- **7:1–3**: “Gideon, now sure of his call after the fleece” contradicted 7:10; now “given his two signs … and still afraid (v. 10)”.

## Greek and Hebrew
- No Greek or Hebrew explanation was removed. Checked and kept: *shophet* (2:16; 3:10; 4:4; 10:1), the saving verb and the name Jesus (2:16; 3:31), *niḥam* (2:18), Benjamin and “bound as to his right hand” (3:15), *gomed* (3:16), Eglon and “calf” (3:17), *tsanach* (1:14; 4:21), Lappidoth, *halo’* (4:6), *meḥoqeqim* (5:9, 14; Genesis 49:10), *ḥiqqeqe* / *ḥiqre lev* (5:15–16), *gibbor ḥayil* (6:12), *labash* of the Spirit (6:34; 1 Chronicles 12:18; 2 Chronicles 24:20), Harod and “trembling” (7:1, 3), *tsaraph* (7:4), Oreb and Zeeb, “taught”/“threshed” (8:16), Abimelech, Baal-berith / El-berith, *nua‘* (9:9), *sarar* (9:22), *ḥesed* (8:35), the donkeys/towns pun (10:4), *qatsar nephesh* (10:16), *olah* and *tanah* (11:31, 40), Shibboleth (12:6), Elon / Aijalon (12:11–12). None reads a meaning off a word’s parts. New: *dabar* (3:19–20), *shamen* (3:29), *goy* (2:20), *bosheth* (2 Samuel 11:21), all lexical senses.

## House rules
- Keller appears only at 2:1–3 [5], in the approved form, unchanged. N. T. Wright is not named.
- Abuse and counselling (11:36–40) already follow positions.json.
- British spelling, curly quotes and en dashes throughout the new text.

## Checked and left alone
- 1 apart from vv. 1–4 and 16–21 (Adoni-bezek, Achsah and the Greek of v. 14, the man of Luz, Augustine’s use/enjoy line, Owen, Dan).
- 2:1–15, 2:18–23 apart from v. 20 (Bochim, Joshua 24, the Baals, the angel box).
- 3:1–17, 3:23–28 (Cushan-rishathaim, Othniel, the left-handed man).
- 4:6–13, 4:17–20; 5 apart from v. 11 (the song’s textual notes, Reuben, Kierkegaard, Meroz, Sisera’s mother, 5:31).
- 6:1–14, 6:17–27, 6:33–35 (camels, the prophet, the ephah, YHWH Shalom, Gideon’s altar and Deuteronomy 12, *labash*).
- 7 apart from vv. 1–3 and 19–22; 8 apart from vv. 22–23 (Succoth box, the blood feud, the ephod, the name box).
- 9 apart from vv. 14–15 (Orwell, salt, El-berith, Thebez, 2 Samuel 11:21 there).
- 10:1–9, 10:17–18 (Tola, Jair, the seven gods, Max Weber).
- 11 apart from vv. 12–15 and 39–40 (Chemosh, Balak, the date box, the Moriah contrast, Hitchens).
- 12 throughout (the soft answer, Shibboleth, the missing rest, the minor judges, the Amalekite hills).

## For Garry
- No position change is needed.
- positions.json has no entry on Jephthah’s vow or on the Spirit in the Old Testament. The notes take the view that Jephthah most likely offered his daughter (the introduction says so too), with the dedication view given fairly; you may want an entry, but none is needed.
- Ehud and Jael now land, as the boxes at Joshua 2 do, on positions.json’s “Truthfulness and oaths”: deceiving an enemy at war, or one bent on destroying God’s people, is not the lie the ninth commandment forbids. If you would rather leave Ehud’s deception open (the narrator gives no verdict), say so and I will soften “This commentary holds the second view”.
- Optional, not done: 7:23–25 [5] says Isaiah wrote “some four or five centuries later”; that holds on either exodus date, so it was left.
- Another agent is editing chapters 13–21 in the same data file. My edits are anchored in the introduction and chapters 1–11 (and the 1:1–4 note), so the two sets should apply in either order. Points of contact: the introduction’s Samson and Hebrews 11 lines are unchanged except for the new Hebrews 11:39–40 sentence; my 10:16 paragraph cites 16:16 (“his soul was vexed to death”), which they should not reword without checking it.
