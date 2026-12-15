# Genesis 12–25: scholar-lens review (Wenham / Mathews / Hamilton as lens, Waltke for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/gen2.py: 23 edit operations (21 changes), BOOK='genesis'. Only chapters 12–25 are touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/gen2.raw.py: 3 asserted exact replacements in fields apply.py cannot reach (15 `theology`, 16 `examples`, 23 `examples`). It uses the same style as the other raw files (`data/genesis.json`, relative to the repo). No `note` field is changed and nothing is deleted.

Test results:
- `apply.py --dry`: ok 23 edits for genesis.
- `quotecheck.py`: 6 cited quotes checked, 0 suspect.
- gen2.raw.py was run on a scratch copy of the data file: every assert passes, and the three fields read back correctly.
- ESV wording checked with verse.py: Acts 7:2; Romans 4:3, 4–5, 16, 17, 18; James 2:23; Hebrews 6:13–14; Genesis 16:3, 6; 22:16; 25:6; Jeremiah 9:25–26; 34:18; Judges 14:3; Exodus 4:25; Deuteronomy 3:5.

The repo was not touched, and Genesis 1–11 and the introduction were left alone. Note for whoever publishes: gen1.raw.py (the parallel review) also edits data/genesis.json. The two files touch different places, so they can be applied in either order.

No lens scholar (Wenham, Mathews, Hamilton, Waltke) is quoted, cited or named. Newly named, each only as the holder of a view the commentary does not take:
- 15:6 box: N. T. Wright (Genesis 15 as covenant membership, read through Romans 4).
- 15:6, new “Uncertain wording”: Nachmanides (Abram counting God’s promise as righteousness).

## Genesis 15:6 and its New Testament use (the biggest finds)
- **15:6 box, the New Perspective**: the box gave Arminius and Rome but not the reading the Romans and Galatians reviews answer. It now gives Wright’s view at its strongest: Genesis 15 is where God makes his covenant, and “counted as righteousness” means chiefly that Abraham was reckoned a member of God’s people, so Romans 4 is about who belongs to his one worldwide family. The answer follows “The New Perspective” in positions.json: the covenant setting is real (v. 18), but Paul reads the verse as the answer to how the ungodly are put right with God, in terms of wages, gift and sins forgiven (Romans 4:4–8).
- **15:6, who counted?**: the commentary never said that the Hebrew leaves the subject open. A new “Uncertain wording” paragraph gives Nachmanides’ reading (Abram counted God’s promise as righteousness) and the reasons for the ESV’s: the LORD is the actor throughout, the Greek translation made it passive, and Paul and James quote it so (Romans 4:3; James 2:23).
- **15:6 [1], *he’emin***: “to lean on” is a gloss not found in the lexicons. It now reads: the root of “amen” is a root of firmness, and in this form it means to trust, to rely on someone as firm and dependable.
- **15:6 [3]**: added the point the commentators make from the verb form (waw with the perfect, not the usual narrative form): it can describe a settled, continuing trust. This supports the paragraph’s own reading that v. 6 is a verdict on the faith Abram lived by. It is hedged (“may”).
- **15:17 and the chapter’s theology, Hebrews 6:13**: both cited “he swore by himself” for the covenant between the pieces. Hebrews 6:13–14 quotes the oath after Moriah (22:16–17). The note at 15:17–21 now says Hebrews speaks of the same self-binding after Moriah, and the theology section is changed to match. (22:15–19 already used Hebrews 6:13 correctly.)
- **15:17, the rite**: “In the usual form both parties walked between the halves” is not what the evidence shows. In Jeremiah 34:18 the one who bound himself walked between. It now says so, and the point stands more strongly: here only God walks.

## Other New Testament quotations explained in both settings
- **15:5**: Romans 4:18 quotes “So shall your offspring be”. The note gave only “in hope … believed against hope”. It now quotes the verse and Paul’s “father of many nations”.
- **17:5**: Romans 4:17 quotes “I have made you the father of many nations”. The note used only the second half of that verse. It now gives the quotation and Paul’s use: Abraham is father of all who share his faith, Gentiles included (4:16).
- Checked and not undone: 12:3 (Galatians 3:8; Acts 3:25), 12:7 (Galatians 3:16), 14:18–20 (Hebrews 7), 15:13–14 (Acts 7:6–7), 18:10, 14 (Romans 9:9; Luke 1:37), 18:18 (Galatians 3:8), 21:10, 12 (Galatians 4:29–30; Romans 9:7; Hebrews 11:18), 22:2, 12, 16–18 (Romans 8:32; Hebrews 6:13–14; 11:17–19; James 2:21–23; Acts 3:25), 23:4 (Hebrews 11:13; 1 Peter 2:11), 25:23 (Romans 9:12), 25:33 (Hebrews 12:16–17).

## Overconfident claims about ancient customs (Nuzi and the law codes)
- **15:2**: “Ancient documents show that a childless man could adopt a trusted servant to inherit” turned a parallel into an explanation of Abram’s words. Now: a childless man could make an outsider his heir, sometimes by adoption, and Abram *may* mean something of that kind.
- **16:2**: “Ancient marriage contracts and laws record exactly this arrangement” is now exact: an Old Assyrian marriage contract and one from Nuzi provide for a slave woman to bear children for a childless wife, and Hammurabi’s laws regulate it for one class of priestess. “Would legally count as hers” is now “could be counted as hers”. The chapter’s Then/Now box is changed to match.
- **16:4**: added the closest parallel to the quarrel itself. Hammurabi’s laws foresee a slave woman who bore children making herself equal to her mistress, and allow her to be marked and counted among the slaves again. This lights up both Hagar’s contempt and Sarai’s harshness.
- **16:3, Hagar’s status**: “a secondary wife, a concubine” was flatter than the text. Now: given “as a wife” (v. 3), yet still Sarai’s servant (v. 6), a wife of lower rank, probably among the “concubines” of 25:6.
- **23 (Then/Now box)**: “which some scholars compare to Hittite land law” rests on an old theory that is now largely abandoned, and it sat awkwardly beside the note at 23:3–6, which says these “sons of Heth” were probably not the Anatolian Hittites. Now: like other ancient records of land sales.
- **23:11**: “Polite bargaining … not a real offer” is now “Most likely”, with the evidence (Ephron’s price, v. 15).
- Kept, because they are accurate and hedged: the Sefire treaty (15:10), Nuzi and the three sheep (25:31), “a great sin” for adultery (20:9), camels (12:16; 24:10), the Philistines (21:32).

## Word meanings and names (wordplay stated as the text’s wordplay)
- **21:31, Beersheba**: “the verb ‘swear’ comes from the same root as ‘seven’” claimed a derivation the lexicons treat as uncertain. Now: *sheva* can mean “seven”, the Hebrew for “swear” sounds almost the same, and the text hears both the lambs and the oath in the name (vv. 30–31).
- **17:14, “cut off”**: “covenants were ‘cut’, the foreskin was cut” claimed a pun Genesis 17 does not contain, since its verb for circumcision is different. Now the echo is stated as Scripture has it: a covenant is “cut” (15:18), Zipporah “cut off” the foreskin with the same verb (Exodus 4:25), and the one who refused would be “cut off”.
- **17:15, Sarai/Sarah**: “two forms of a word meaning ‘princess’” is now “probably”, with the ESV note credited, and the text does not explain the difference. The weight falls on God giving the name.
- **13:7, Perizzites**: “Their name may mean ‘villagers’” read a meaning off the name and then built on it. Now: the name sounds like a Hebrew word for unwalled villages (Deuteronomy 3:5), though its origin is not known.
- **22:17, “his enemies”**: “is singular” is now precise: the pronoun is singular, which is normal with a collective noun, though some see in it a hint of one offspring. Then comes Paul (Galatians 3:16).
- Checked and kept: Abram/Abraham (“sounds like”, 17:5), Ishmael (16:11, the text’s own explanation), Isaac (17:19; 21:3), Moriah (no etymology given; only 2 Chronicles 3:1), Moab and Ben-ammi (19:37–38), Zoar (19:22), Jacob, Edom and Seir (25:25–30), Machpelah (hedged).

## Setting and accuracy
- **12:14–17, Pharaoh**: added that the title (“great house”, the palace) was used of the king himself only in the later second millennium BC, so the narrator uses the term his readers knew, as he does with Bethel (12:8), Dan (14:14) and the camels (12:16).
- **12:1**: “Stephen says God first appeared to him in Ur” is now Stephen’s own words, “when he was in Mesopotamia, before he lived in Haran” (Acts 7:2), with Ur from 15:7.
- **17:10**: circumcision “was known among Israel’s neighbours” overstated. Now: several neighbours, Egypt included (Jeremiah 9:25–26), but not the Philistines (Judges 14:3) or the Mesopotamia Abraham came from.

## House rules
- **12:2–3**: “Timothy Keller often pointed out, following Kierkegaard, that…” broke the required form. Now “Timothy Keller often pointed out that … , a thought he took from Kierkegaard”.

## Checked and left alone
- The differ-box audit fixes are all in place and kept: 12:7–9 points to 17:4–8; 14:19–20 tithing (R. T. Kendall, Malachi 3:10, the answer on Matthew 23:23); 15:12–16 conquest (Boyd answered, Garry’s decision on war-report summaries, Jericho); 17:4–8 land (modern state moved to 12:2–3, Joshua 21:45); 19:4–5 Sodom (Bailey named, the “Others hold” sentence gone); 24:13–14 signs (the repeated clause gone). No box was cut or retitled.
- Every box agrees with positions.json: Israel today (12:2–3), the land and the kingdom (12:7–9; 17:4–8), Melchizedek and the Mass (14:17–20), giving and tithing (14:19–20), justification (15:6; 22:11–12), the conquest (15:12–16), the angel of the LORD (16:7–9; 21:17; 22:11–12), the Trinity and christophany (18:1–5), same-sex relationships (19:4–5), Abraham and Isaac (22:1–2), guidance (24:13–14), and unconditional election with 1689 3.3 wording (25:22–23). The 22:1–2 box names Kierkegaard and Kant, as positions.json does.
- Consistent with the NT reviews: Galatians 4:30 at 21:10 (persons as well as a principle, which agrees with the Galatians fix); Romans 9 at 25:23 (nations, then individuals, as the Romans 9:12–13 box says); Hebrews 7 at chapter 14; James 2 at 22:11–12.
- Abuse and the police: present where needed. Hagar at 16:7–9, Sarai at 12:14–17, Lot’s offer of his daughters at 19:6–8, the cave at 19:30–35. The 18:12 note on 1 Peter 3:6 says a wife’s respect never requires her to accept cruelty or keep it hidden.
- IVF and surrogacy (16:1–3) agrees with “IVF and embryos”.
- The spelling “Harran” for the city (21:5; 23:19; 24:10; 25:7, 20) matches the introduction’s usage (the person is Haran), so it is left.

## For Garry
- No position change is needed.
- One thing to know: the 15:6 box now names N. T. Wright, as the holder of a view the commentary does not take, in line with CLAUDE.md. If you would rather keep that box to two other views, the Wright sentence and its answer can be dropped together. They are the two replace operations on the 15:6 box.
