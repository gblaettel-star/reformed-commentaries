# Numbers 20–36: scholar-lens review (Wenham / Ashley / Cole / Duguid as lens, Milgrom for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/num2.py: 35 edit operations, BOOK='numbers'. Only chapters 20–36 are touched; the book introduction (chapter '0') and chapters 1–19 are not.
- No raw file was needed: every change sits in a verseByVerse paragraph that apply.py reaches. Overviews, theology and key-verse fields in 20–36 were read and left as they are.

Test results:
- `apply.py --dry`: ok 35 edits for numbers.
- `quotecheck.py`: 26 cited quotes checked, 0 suspect. (Short citations such as “(10:11)” were first read as Numbers references; they are now written with the book name, e.g. “(1 Corinthians 10:11)”.)
- The file was applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simnum2). The JSON loads; chapter '0' and chapters 1–19 are unchanged; only the verseByVerse of chapters 20, 21, 22, 24, 25, 26, 27, 28, 29, 30, 31, 33 and 35 differ. No straight quotes in the new text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Numbers 16:27, 32, 46; 21:5, 6, 8; 25:13; 27:18; 33:10, 30, 37; Exodus 15:27; Leviticus 23:15–16; Deuteronomy 10:6; 16:8; 23:4–5; 24:16; 34:9; Joshua 13:22; 24:9–10; 1 Samuel 15:2–3; 1 Kings 2:27, 35; 2 Kings 10:20; 1 Chronicles 24:3; Psalm 106:15; Joel 1:14; Micah 6:5; Matthew 5:33, 37; 12:5–6; John 3:9, 14–16; 8:28; 12:32–33; Romans 8:3; 1 Corinthians 10:4–5, 9–11, 21–22; 2 Corinthians 5:21; Hebrews 4:7–9; 6:18; 2 Peter 2:3, 14–16; Jude 4, 11; Revelation 2:14.

The repo was not touched. No lens scholar (Wenham, Ashley, Cole, Duguid) is quoted, cited or named, and Milgrom is not named either (his views were checked against the notes, but no box needed his name). Newly named, only as facts of reception history: Rabbi Akiva and Bar Kokhba (Jerusalem Talmud, Taanit 4:8), Origen (on Balaam and the magi), the Wisdom of Solomon (16:6–7, on the bronze serpent), and the 1689 Confession beside Westminster (23; 10.3).

## Positions and the boxes
- **22:7–8, what kind of man was Balaam? (strengthened)**: the favourable reading now has its best text, Micah 6:5 (Balaam’s answer counted among “the righteous acts of the LORD”). The commentary’s answer now rests on Scripture rather than assertion: Micah praises God’s acts, not Balaam’s heart, and Deuteronomy 23:5 (with Joshua 24:9–10) says God “would not listen to Balaam” and turned the curse into a blessing, so Balaam wanted the curse.
- **31:17–18, the Midianite boys (strengthened)**: the strongest objection is now stated in the law’s own words, “nor shall children be put to death because of their fathers” (Deuteronomy 24:16), and answered: that law binds Israel’s courts, not God’s own judgments, which in Scripture fall on households and peoples together (the flood, Sodom, Dathan and Abiram “together with their wives, their sons, and their little ones”, 16:27, 32). The unsupported claim that “the same reasoning lies behind the judgment on Amalek” is now only that 1 Samuel 15:2–3 records a like judgment on a people for its deeds. The confession cited for infants dying in infancy is now the 1689 (10.3), “like the Westminster Confession”. The box at [8] already agrees with Garry’s conquest decision and positions.json (“The conquest and Amalek”: real judgments, sweeping war-report idiom, no pattern for today); left as it is.
- **31:17–18 [4]**: Deuteronomy 21:10–14 “unlike anything else in the ancient world” was an unverifiable claim; now “remarkable for its time”.
- **30:1–2, oaths box**: Westminster 22 now stands with the 1689 Confession, chapter 23 (“Of Lawful Oaths and Vows”), the commentary’s own confession. Agrees with positions.json, “Truthfulness and oaths”.
- **30:14–16, abuse and the police**: the note’s cross-reference (“see the introduction to this section, at verse 1”) pointed to nothing; verse 1’s note says no such thing. Replaced with the point itself (household law for Israel; a Christian husband has no power to cancel his wife’s promises to God; each answers to God, Matthew 5:37), and the abuse line now sends to safety and the police, as positions.json (“Abuse”) and CLAUDE.md require.
- **35:25–28, the high priest’s death**: “as the law itself implies, the outstanding blood-guilt died with him” claimed more than the text says. Now: the law does not spell out why; Jewish tradition took the death as atoning, others see an end-of-era amnesty. The Christ link is now graded as positions.json (“Interpretation”) requires: Hebrews 6:18 echoes the chapter’s language, but the New Testament does not itself make the high priest’s death a picture of Christ’s, so it is offered as a fair inference.
- **21:9, why a serpent**: the firm link (Jesus’ own: the lifting up and the look of faith) is now kept apart from the inference (the remedy in the likeness of the killer; Romans 8:3; 2 Corinthians 5:21). The unsupported “to hang it on a pole was to display it defeated” is gone.
- Checked and agreeing with positions.json: the angel of the LORD at 22:21–23 (“best read as the Son”, Augustine’s view at its strongest); open theism at 23:16–19 (points to Genesis 6:5–6); the Sabbath at 28:9–15 (fulfilled in Christ, departure from 1689 22.7–8 named, points to 15:32–36); the land at 34:1–5 (“Israel today”, Romans 11 “with humility”); capital punishment at 35:29–32 (points to Genesis 9:4–7); the herem notes at 21:1–3, 21:31–35 and 33:50–56 (“The conquest and Amalek”); the large numbers at 26:48–51 and 31:32–41 (“The exodus”: plain reading, the other view acknowledged).

## New Testament use, explained in both settings
- **20:12–13, 1 Corinthians 10:4 (new paragraph)**: Paul’s setting (Corinthians trusting the sacraments), 10:4–5 quoted whole, the travelling-well tradition named only as tradition, and Paul’s point (Christ present with Israel; privilege is not protection, 10:10–11).
- **21:6–7, 1 Corinthians 10:9 (new paragraph)**: this chapter’s serpents in Paul’s warning against idol feasts (10:9–10, 22); Paul names Christ as the one tested (variant “the Lord” noted).
- **21:9, John 3:14–15 (new paragraph)**: the Nicodemus setting (3:9); “lifted up” as cross and glory in John (8:28; 12:32–33); looking in Numbers answered by believing in John (3:15); 3:16 as the reason behind both remedies. 2 Kings 18:4 (Nehushtan) checked and kept.
- **31:7–12, 2 Peter 2:15–16, Jude 11, Revelation 2:14**: each now in its own setting: Peter’s greedy false teachers (2:3, 14–15), Jude’s intruders who turn grace into sensuality (4, 11), and the church at Pergamum (Peor taught inside a congregation, most likely as freedom to share idol feasts). 2 Peter 2:16 (the donkey) at 22:28–30 checked and kept.
- **27:18–21, Hebrews 4:8**: “leaves it deliberately unfinished” was wrong: Hebrews finishes the thought (4:9). Now the argument in its setting: David’s “Today” in Psalm 95, said long after Joshua (4:7), shows Joshua’s rest was not the final rest; the Greek name *Iēsous* noted.
- **28:9–15, Matthew 12:5 (new)**: Jesus appeals to this law (the priests’ doubled Sabbath work) when his disciples are accused; “something greater than the temple is here”.
- **30:1–2, Matthew 5:33 (new)**: Jesus sums up this law and widens it, not loosens it (5:37).
- Checked and kept: Hebrews 7:23–25 and John 19:23–24 (20); Galatians 3:13 and 3:14, Colossians 2:15, John 6:32–41, 7:37 (21); Galatians 3:14, Romans 8:33, Luke 4:13, 2 Peter 2:15–16 (22); Romans 8:33–34, 4:7–8, Revelation 5:5, 2 Corinthians 1:20, Hebrews 6:18 (23); Revelation 22:16, Matthew 2:1–2, Matthew 7:23 (24); Psalm 106:30–31 with Genesis 15:6, 1 Corinthians 10:8 (23,000 on the worst day against the plague’s total) and 10:11, John 2:17, Ephesians 2:14 (25); Ephesians 1:11, John 10:3, 14 (26); Matthew 9:36, John 10:11, Luke 9:30–31 (27); Hebrews 10:11–12, 1 Corinthians 5:7, 15:20 (28); Hebrews 9:7, 10:19–20, John 7:37, 1 Corinthians 15:52 (29); Ephesians 5:25, Colossians 2:23 (30); Hebrews 9:13–14 (31); Philippians 2:4 (32); Hebrews 11:13, 6:20, Colossians 3:5 (33); 1 Peter 1:4, Romans 4:13 (34); Mark 10:45, Hebrews 12:24, 1 John 3:15 (35); John 6:39, 2 Timothy 2:13, Hebrews 4:9 (36).

## Moses at the rock, Balaam, Phinehas, the census, the daughters
- Moses’ sin (20:12–13): the note already gathers every verdict (27:14; Deuteronomy 32:51; Psalm 106:33; Deuteronomy 3:26): disobedience, angry words, the claim “shall we bring”, and unbelief beneath them. Kept.
- Balaam (22–24): the donkey treated as event, with the vision reading fairly given; the four oracles; the star and sceptre with David as near fulfilment and Christ beyond, Targum Onkelos and Maimonides correct. Kept; Bar Kokhba stated exactly (see below).
- Phinehas (25): Psalm 106:30–31 and the “counted to him as righteousness” link, and 1 Corinthians 10:8, handled well. Kept.
- Second census (26): totals and tribal changes checked against chapter 1; all correct.
- Daughters of Zelophehad (27; 36): see “Facts” for the custom claims.

## Word claims and facts
- **22:7–8, Deir Alla**: stated exactly: found 1967 at Tell Deir Alla, east of the Jordan near the Jabbok; ink on a plastered wall; usually dated about 800 BC; broken and partly legible; a night vision of Balaam son of Beor, “a seer of the gods”, who weeps at a disaster the gods have decreed. Added that it is not a copy of Numbers and its Balaam serves other gods. (“Plaster inscription … not far from this camp” was loose.)
- **22:5–6, Pethor**: now “probably the Pitru of Assyrian records, near Carchemish”; “most of a month’s travel each way” is now “perhaps three weeks”.
- **24:15–17, Bar Kokhba**: “was named Bar Kokhba” corrected: Simon bar Kosiba was hailed as Bar Kokhba, and Rabbi Akiva is reported to have applied the verse to him (Jerusalem Talmud, Taanit 4:8). Origen named among early readers linking Balaam and the magi.
- **25:10–13, *kipper***: “sin covered” rested on the disputed etymology (the same fix as Leviticus 17:11); now shown from use: Aaron’s censer “to make atonement for them, for wrath has gone out” (16:46).
- **25:10–13, perpetual priesthood**: the line of Phinehas ran to Zadok, but the note skipped Eli’s house (Ithamar, 1 Chronicles 24:3) and Solomon’s restoration (1 Kings 2:27, 35). Added.
- **29:35–38, *ʿatsereth***: “comes from a root meaning to hold back” was a root-meaning claim; now shown from use (Deuteronomy 16:8; Joel 1:14; 2 Kings 10:20), with the two readings left open. The Hebrew word is kept.
- **28:26–31**: Weeks is now counted as Leviticus counts it, from the sheaf (23:15–16); “in the year Jesus died this was the day he rose” is now conditional, matching the Leviticus 23:11 note.
- **27:3–4 and 26:23–34**: “by the custom of every nation around them” and “by ancient custom, cannot inherit” overstated: elsewhere in the ancient world a daughter could sometimes inherit when there was no son. Now said with care.
- **27:8–11**: “every daughter in Israel for a thousand years had a right” overstated; now “every daughter in Israel left without a brother”.
- **27:18**: “Spirit” or “spirit” noted, with Deuteronomy 34:9 (“full of the spirit of wisdom, for Moses had laid his hands on him”).
- **21:6–7**: invented “swelling, burning pain, and hours to live” replaced with the text’s “many people of Israel died” (v. 6).
- **21:8**: the Wisdom of Solomon’s reading (saved not by what he saw but by God) added to the “magic or idol?” paragraph.
- **33, itinerary**: the invented “the man writing the itinerary still remembered the shade at Elim” replaced (Exodus 15:27 has the detail); the Red Sea camp (v. 10) on the Gulf of Suez is now tied to the traditional southern route, which is debated; Moserah is no longer called “a nearby camp” of Mount Hor, since Moseroth stands several stages earlier in the list (vv. 30, 37), and is now a probable district name, location uncertain (agrees with the 20:27–29 note).
- Checked and kept: *satan* “adversary” (22:22), *shephi* (23:3), the disputed “opened/closed” eye (24:3), *El/Shaddai/Elyon* and the Deir Alla *shaddayin* (24:4, 16), *qen* and Kain (24:21), *seraphim* “burning ones” (hedged, 21:6), *qatsar nephesh* (21:4), Nehushtan (ESV note), *tsamad* “yoked” (25:3), *qubbah* (25:8), the rare verb of 25:4, *’eleph* (26), *she’er* and *go’el* kept apart (27:11), *neder*/*’issar* (30), the rare noun of 30:6 shown from its verb’s use, *naqi* (32:22), the “fill after” idiom (32:11–12), *maskit* (33:52), *tamid* (28), *teruah* (29:1).

## House rules
- Counselling at 35:22–24 (pastor or biblical counsellor, then a doctor) kept. Abuse at 30:14–16 now sends to safety and the police.
- Keller and N. T. Wright are not named in 20–36.
- British spelling, curly quotes and en dashes throughout the new text.

## Checked and left alone
- 20:14–21 (Edom and Deuteronomy 2) harmonisation; 20:27–29 Mount Hor.
- 21:1–3 Hormah and Judges 1:17; 21:14–15 the Book of the Wars of the LORD; 21:25–30 the Heshbon ballad.
- 23:21 iniquity/misfortune left open; 23:22 Morse.
- 25:9, 23,000 and 24,000 (most natural: the worst day against the total).
- 26 census totals; 31:32–41 spoil totals and the plain-reading position.
- 32 throughout (Kenizzite note hedged; Tocqueville fairly summarised).
- 34:1–5 land box and borders (Wadi el-Arish, Lebo-hamath hedged).
- 36 throughout.

## For Garry
- No position change is needed.
- positions.json has no entry on women and inheritance, and none is needed: the notes at 27 and 36 present the law as a real protection in its world, not equal inheritance, and say what it does not mean for today.
- Optional, not done: the Balaam box (22:7–8) could name a modern holder of the favourable view; I know of none certainly enough to name.
- Optional, not done: Numbers 24:17 could carry a short box on the purely Davidic reading (many critical and some Jewish readers). The note already handles David as the near fulfilment and Christ beyond, with Jewish readings fairly given, so I judged a box unnecessary.
- Another agent is editing the Numbers introduction and chapters 1–19 in the same data file. My edits are all anchored in chapters 20–36, so the two should apply in either order. Two of my notes point back into their range: “see the note on Leviticus 23:11” (28:26–31) and Numbers 16:27, 32, 46 (quoted at 25 and 31); neither depends on any wording they might change.
