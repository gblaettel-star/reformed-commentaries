# Deuteronomy 17–34: scholar-lens review (Craigie / Block / Merrill as lens, McConville for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/deu2.py: 32 edit operations (30 changes; two of them take two operations), BOOK='deuteronomy'. Only chapters 17–34 are touched; the book introduction (chapter '0') and chapters 1–16 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/deu2.raw.py: 1 asserted exact replacement in a field apply.py cannot reach (the chapter 18 `overview`). Same style as the earlier raw files (`data/deuteronomy.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 32 edits for deuteronomy.
- `quotecheck.py`: 37 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simdeu2). Every assert passes, the JSON loads; chapter '0' and chapters 1–16 are unchanged; only the verseByVerse of chapters 17, 18, 20, 21, 23–27 and 29–34 differ, plus the chapter 18 overview. No straight quotes in the new text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 2:11–12; 14:14, 22; 17:6; 35:11; 49:10; Leviticus 18:20; 23:29; Deuteronomy 9:4; 10:16; 18:15; 20:16; 21:23; 27:26; 29:4; 30:6; 32:4, 9, 39, 43; 33:2; Joshua 10:40; 15:63; Judges 2:2; 18:29; 1 Samuel 8:5, 20; 15:3, 8; 27:8; 30:1; 2 Kings 3:26–27; Nehemiah 13:1, 23; Psalm 97:7; Isaiah 29:10; Jeremiah 31:32; Daniel 10:13; Matthew 17:5; 18:17; John 1:21; 6:14; 7:40–41; Acts 3:22–23; 5:30; 7:35, 37, 51–52; 10:39; 13:29; Romans 2:29; 10:4–6, 19; 11:7–8, 14, 23; 15:7, 9–10; 1 Corinthians 1:23; 7:15; 10:4, 20, 22; Galatians 3:10, 13; Colossians 2:11; Hebrews 1:6; 10:4; 1 Peter 2:24.

The repo was not touched. No lens scholar (Craigie, Block, Merrill, McConville) is quoted, cited or named. Newly named, only as facts of reception history or as holders of views not taken: W. M. L. de Wette (1805, the Josiah theory, 31:9–13); the Temple Scroll and the Qumran commentary on Nahum (21:22–23); the Mishnah (Makkot 3:10, 25:3; Yevamot 8:3, 23:3); the Babylonian Talmud (Sanhedrin 71a, 21:18–21); the Targum and the Passover Haggadah (26:5); Baruch 3:29–30 (30:11–14, already used at Romans 10:5–6).

## Positions and the boxes
- **24:1–4, divorce and remarriage (box view rewritten in positions.json’s words)**: now states the positions exactly: only adultery or desertion (Westminster 24.5–6); persistent, serious abuse can amount to desertion, and the elders help judge each case; the innocent party may remarry; those already remarried should not leave their present marriage but repent of any wrong in how it began; abuse never tolerated, safety at once, report to the police, leaving to escape it is not the separation Paul forbids (1 Corinthians 7:10–11). The Matthew 19:9 / 1 Corinthians 7:15 / Matthew 18:17 reasoning and the honour paid to the stricter view are kept. The “other view” half (Rome, John Piper) was already right and is unchanged.
- **24:4, “defiled”**: the note gave one guess as “probably”. Now the three main readings fairly: forbidden to the first as an adulteress was (the same verb, Leviticus 18:20); an analogy with the incest laws; a guard against the first husband reclaiming her once she has means. All end in the law protecting her.
- **20:16–18, “Was it carried out literally?”**: said the idiom was “partly” at work and put the survivors down to “partial obedience”, so a reader would think the commentary half-rejects Garry’s decision. Now in positions.json’s terms (“The conquest and Amalek”): the commands and judgments real, Jericho as told, the war-report idiom (Joshua 10:40 beside 15:63; Judges 1), the killing often less complete than the wording; real disobedience still named as such (Judges 2:1–3); points to 7:1–2.
- **25:17–19, Amalek**: “it included everyone” now keeps the command (1 Samuel 15:3) apart from the report (“devoted to destruction all the people”, 15:8), and notes Amalekites raiding again in David’s day (1 Samuel 27:8; 30:1), as positions.json does.
- **17:14–15, the king’s law**: “Provision for failure… what they wrongly insist on” made kingship itself a sin. Now: kings were promised (Genesis 17:6; 35:11; 49:10); the fault was the motive, a king “like all the nations” who would “fight our battles” (1 Samuel 8:20); so the law permits a king and makes him unlike the nations’ kings (vv. 15–20). Agrees with the chapter overview and with 33:5.
- **18:15–17, one prophet or the line?**: the line-of-prophets reading now has its real strength (the contrast with the diviners of vv. 9–14, the test for prophets in vv. 20–22, “a prophet” as an office like “a king”), granted as true in part; then 34:10, John 1:21, 6:14 and 7:40–41 (some told the Prophet and the Christ apart), and Acts 3:22–23: the promise kept in part by the prophets, in full by Christ.
- **30:6, the circumcised heart (new paragraph)**: placed beside the Exodus 19:5–6 box and positions.json (“The covenant at Sinai”): Westminster rightly cites this verse; the commentary reads it as the promise shining through Sinai, not Sinai’s own terms (10:16 commands, 30:6 promises; Jeremiah 31:32); fulfilled in Romans 2:29 and Colossians 2:11.
- **32:8, “sons of God” and “the Most High”**: the textual note was fair and is kept. Added: Daniel 10:13 for the reading that heavenly powers stand over nations, and the critical reading (Elyon a higher god allotting Israel to the LORD) answered from the song itself: “Most High” is the LORD’s title (Genesis 14:22), v. 9 makes the portion the LORD’s, and “there is no god beside me” (v. 39).
- **34:1, 9–12, who completed the book**: the note argued from “Dan” (Judges 18:29) for a late hand, while the view said “perhaps Joshua’s”, which the Dan argument rules out unless the name was updated. Now the note says so (Genesis 14:14 shows old names updated), and the view says “whether Joshua’s, as Jewish tradition held, or a later one”, agreeing with positions.json (“a later inspired hand”). The introduction (not touched) already says “Jewish tradition named Joshua”, so the two now agree.
- **31:9–13, the Josiah theory**: de Wette (1805) named as its source, as the differ-boxes findings suggested.
- Checked and agreeing with positions.json: capital punishment and the general equity of the civil law (17:2–5 [4]; 19:11–13; 21:18–21 [7]; 22:20–21 [6]); slavery and man-stealing (23:15–16; 24:7); the captive woman (21:10–14: limits, not approval; Matthew 19:8); abuse and the police (17:6–7 [5]; 19:15 [2]; 22:23–29 [2] and [7]; 27:15–25 [8]); the prophets box (18:20–22: Grudem at his strongest); war and force (20:19–20); the land and regathering (30:1–5, Romans 11 “with humility”); perseverance (29:19–21); free will (30:15–20); tithing (26:12–15); the counselling order (28:67 [7]: pastor, then medical check); Moses’ death (34) and authorship (28:36–37; 31:9–13).

## New Testament use, explained in both settings
- **18:18–19, Acts 3:23 (appended)**: Peter’s wording of “I myself will require it”, “shall be destroyed from the people”, echoes the Day of Atonement warning (Leviticus 23:29).
- **18:18–19, Acts 7:37**: Stephen’s argument now given: the Moses “whom they rejected” (7:35) promised the Prophet, so the nation repeats its fathers’ refusal (7:51).
- **21:22–23, Galatians 3:13 (new paragraph) and the Qumran evidence**: “Every Jew watching a crucifixion knew this text” was unprovable. Now the evidence: the Temple Scroll and the Nahum commentary applied the verse to execution on a tree. Paul’s persecution motive hedged (“very likely”, 1 Corinthians 1:23). Paul’s wording: he leaves out “by God” and uses the same word for “cursed” as in his quotation of 27:26 (Galatians 3:10), joining the two curses; Acts 5:30, 10:39, 13:29 and 1 Peter 2:24 use the phrase of the cross.
- **27:26, Galatians 3:10**: “the law makes no provision for partial obedience” was false (it provided sacrifices). Now: the sacrifices could not take away sin (Hebrews 10:4) and pointed to the one that could; points to the Galatians 3:10 box (Dunn, Wright, and the commentary’s view) rather than repeating it.
- **29:4, Romans 11:7–8**: Paul’s setting (“the elect obtained it, but the rest were hardened”), his joining of this verse to Isaiah 29:10, and “to this day” carried into his own day; Romans 11:23 cited without new claims beyond positions.json.
- **30:11–14, Romans 10:6–8 (new paragraph)**: the charge that Paul misuses Moses, answered at its strongest: the setting after 30:6 (restoration by God’s work), Paul’s “Do not say in your heart” from 9:4 (against self-made righteousness), Jewish precedent (Baruch 3:29–30; 4:1), Christ “the end of the law for righteousness” (Romans 10:4), and Paul’s open “that is”. Agrees with the Romans 10:5–8 notes.
- **32:4, 1 Corinthians 10:4**: “the name this song gives God, the New Testament gives the Son” overclaimed; Paul speaks of the water-giving rock. Now: many think the song’s title (used of the LORD five times: vv. 4, 15, 18, 30, 31) stands behind his words.
- **32:17, 21, 1 Corinthians 10:20–22**: the Corinthian setting (idol feasts beside the Lord’s Supper) and 10:22, “Shall we provoke the Lord to jealousy?”, as verse 21 turned into a question for the church.
- **32:21, Romans 10:19**: Romans 11:14 added: the jealousy is meant to win Israel back.
- **32:43, Romans 15:10 and Hebrews 1:6**: Romans 15:9–12 as a chain for Jew and Gentile praising together, aimed at “welcome one another” (15:7); Hebrews gives the Son the worship due in the song to the LORD; Psalm 97:7 noted as the other possible source. The textual note on 32:43 was accurate and is kept.
- **33:2**: the Greek’s added “angels” at God’s right hand noted as one root of the angels-at-Sinai tradition (Acts 7:53; Galatians 3:19; Hebrews 2:2).
- Checked and kept: 1 Peter 1:19, Mark 14:56, John 8:7 (with the manuscript note), Matthew 18:16, 2 Corinthians 13:1, 1 Timothy 5:19, Hebrews 10:28–29 (17); 1 Corinthians 9:13–14, James 2:3–4, Acts 19:19, Isaiah 8:19, Hebrews 1:1–2, Hebrews 2:17, John 12:49, Matthew 17:5 (18); Hebrews 6:18, Matthew 5:38–39, 26:59, 63, Romans 13:4 (19); Judges 7:2, Luke 14:18–20, 2 Corinthians 5:20 (20); Matthew 27:24, Hebrews 9:13–14, 26, Matthew 11:19, Galatians 4:4–5, John 19:31 (21); Luke 10:29–32, Matthew 9:20, 2 Corinthians 6:14, 1 Corinthians 5:1, 13 (22); Isaiah 56:3–7, Acts 8, Hebrews 13:12, 1 Corinthians 6:19, Philemon 16, Luke 6:1 (23); Matthew 19:7–8, Jeremiah 3:1, 12, James 5:4, 2 Kings 14:6, Ezekiel 18:20 (24); 1 Corinthians 9:9–10, 1 Timothy 5:18, 2 Corinthians 11:24, Matthew 22:23–32, Ruth 4:6 (25); 1 Corinthians 15:20, Jeremiah 13:11, Titus 2:14, 1 Peter 2:9 (26); Joshua 8:30–35, 1 Peter 2:9–11, Luke 12:3, 2 Corinthians 1:20 (27); Haggai 1:6, Job 2:7, 1 Corinthians 14:21, Luke 21:24, Josephus on AD 70 (28); Hebrews 12:15, Hosea 11:8, 1 Kings 9:8–9, Jeremiah 22:8–9, Romans 16:25–26 (29); Nehemiah 1:9, John 11:52, Jeremiah 31:33, Ezekiel 36:26, John 3:10 (30); Hebrews 4:8, 13:5, Nehemiah 8 (31); Philippians 2:15, Hebrews 10:30–31, Romans 12:19, John 8:24, John 10:28–29, Revelation 15:3, Luke 9:30–31 (32); Hebrews 7:14, Revelation 5:5, Matthew 4:13–16, Psalm 68:33 (33); Hebrews 11:13, Jude 9, Matthew 17:3–8, Hebrews 3:3 (34).

## Facts and invented details
- **17:16–17**: “the land of Eden had gold” was wrong: the gold is in Havilah (Genesis 2:11–12).
- **18:9–12**: “to secure a harvest or a victory” had no support for the harvest; now the one biblical case, the king of Moab on his wall (2 Kings 3:26–27).
- **18, overview**: “child sacrifice and nine ways of seeking hidden knowledge”: verses 10–11 list eight besides child sacrifice, as the note at 18:9–12 already says (raw edit).
- **23:5**: “while the people below slept through it all” was invented; now the text’s own silence (“as the story is told she seems not even to have known”).
- **23:3–6, Ruth**: the Mishnah’s actual answer (Moabite women not barred, Yevamot 8:3) added, with Nehemiah 13 as its difficulty.
- **25:3**: thirty-nine lashes now sourced (Mishnah, Makkot 3:10), and the miscount reason given as the usual explanation, not a fact.
- **29:10–11**: “which ancient treaty ceremonies did not usually trouble to record” was unverifiable; cut.
- **21:18–21**: “some later rabbis held that this law was never applied” now sourced (Sanhedrin 71a) and stated exactly.
- **26:5**: the Targum and Haggadah reading (Laban the Aramean) added; the ESV’s reading kept as the more natural.

## Greek and Hebrew
- No Greek or Hebrew explanation was removed. Checked and kept: *nega‘* (17:8), *tamim* (18:13), *ʿēd ḥāmās*, *sārâ* (19:16), *šōṭĕrîm*, *ḥānak* (20:5), *kipper* (21:8; 32:43), *ʿinnâ* (21:14), the hiding verb (22:1–4), *nešek*, *nokrî*/*gēr* (23:19–20), *tsedaqah* (24:13, Keller line in the approved form), *’obed* (26:5), the causative of *ʾāmar* (26:17–18, unique), *segullah* (26:18), *hēqîm* (27:26), *rādap* (28; Psalm 23:6), the *ḥōreb*/*ḥereb* pair (28:22), *yēṣer* (31:21), *qānâ* (32:6), *rāḥap* (32:11, Genesis 1:2), *šēdîm* (32:17, only here and Psalm 106:37), *dîn* (32:36), *ʾănî hûʾ*/*egō eimi* (32:39), Jeshurun (four uses). None reads a meaning off a word’s parts.

## House rules
- Abuse: 17:6–7, 19:15, 22:23–29 and 27:15–25 already send to the police; 24:1–4 now states positions.json’s abuse line in full.
- Counselling at 28:67 (pastor, biblical counsellor, medical check) kept.
- Keller appears only in the approved form (17:16–17; 24:13), unchanged. N. T. Wright is not named in 17–34.
- British spelling, curly quotes and en dashes throughout the new text.

## Checked and left alone
- 17:8–13 central court; 17:18 the Greek name Deuteronomy.
- 18:1–8 Levitical priests (answered well against the critical reading); 18:20–22 tests of a prophet.
- 19 throughout (refuge cities, Makkot tradition, eye for eye).
- 20:10–15 (Assyrian practice); 20:19–20 (KJV reading).
- 21:1–9 heifer rite; 21:10–14 captive woman; 21:15–17 firstborn.
- 22 throughout, including 22:5 (agrees with “Sex and gender”) and 22:28–29 with Exodus 22:16–17.
- 25:4 (Paul’s use argued well already), 25:5–10 levirate, 25:11–12.
- 26:12–19; 27:1–25 (Ebal/Gerizim, Samaritan reading, the tribes).
- 28 throughout (treaty parallels, Esarhaddon, Josephus on Egypt and AD 70).
- 29:29 box; 30:1–5 regathering box (already matches Leviticus 26:40–46); 30:15–20.
- 31 apart from de Wette; 32:32–33 box; 32:44–52; 33 apart from v. 2; 34:1–8.

## For Garry
- No position change is needed.
- The Deuteronomy introduction (not in my range) says chapter 34 was “added by a later inspired hand; Jewish tradition named Joshua”. That already agrees with the revised view at 34:9–12, so nothing is needed there.
- positions.json has no entries on the prophet like Moses, the captive woman (21:10–14) or the rebellious son (21:18–21). None is needed: the notes take the mainstream evangelical line and agree with “The law”, “Capital punishment” and “Slavery”.
- Optional, not done: the 32:8 textual note calls “sons of God” “most likely the original”. That is the majority view of textual critics, but you may prefer “widely judged the original”.
- Another agent is editing the introduction and chapters 1–16 in the same data file. My edits are all anchored in chapters 17–34 (and the chapter 18 overview), so the two sets should apply in either order. Several of my notes point back into their range: “see the note on 7:1–2” (20:16–18; 25:17–19), and 9:4 and 10:16 (quoted at 30); none depends on wording they might change, though if they rename or remove the 7:1–2 conquest box the pointers should follow it.
