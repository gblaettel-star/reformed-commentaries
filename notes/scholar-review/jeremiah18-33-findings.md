# Jeremiah 18–33: scholar-lens review (J. A. Thompson / Derek Kidner / Philip Graham Ryken / F. B. Huey, with Holladay, Carroll and Brueggemann for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/jer2.py: 24 edit operations, BOOK='jeremiah'. Chapters 18–33 only (verseByVerse commentary); nothing outside that range is touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/jer2.raw.py: adds `{'type': 'nt', 'ref': 'Matt 27:9–10'}` to the `parallels` of 19:10–12 and 32:9–11 (a field apply.py cannot reach). It loads and re-dumps the JSON in the same format apply.py uses (checked: the live file round-trips byte for byte), asserts each entry is found once and the parallel is not already there. Run from the repo root, after apply.py.

Test results:
- `apply.py --dry`: ok 24 edits for jeremiah.
- `quotecheck.py`: 11 cited quotes checked, 0 suspect.
- Both files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/jer2/sim). The JSON loads; only these fields differ: the commentary of 18:5–6, 20:10–13, 22:11–12, 22:30, 23:5–6, 23:7–8, 25:1–3, 25:12–13, 25:19–26, 26:1–3, 27:6–7, 29:1–3, 30:10–11, 31:15–17, 31:33–34, 31:35–37, 32:9–11, 33:9–11, 33:14–15, and the parallels of 19:10–12 and 32:9–11. No straight quotes added. Every changed paragraph was read back for flow.
- ESV wording checked with verse.py: Psalm 31:11, 13, 14; Isaiah 11:1; 29:16; 45:9; Zechariah 3:8; 6:12; 11:12–13; 2 Kings 24:17; 25:27; 1 Chronicles 3:15; Ezra 3:11; Jeremiah 30:10–11; 46:27–28; 51:41; Matthew 1:22; 2:15, 17–18; 27:9–10; Romans 1:3; 9:20–21; Luke 3:27, 31; Hebrews 8:8–12; 10:14, 16–17.
- Other agents are editing other Jeremiah ranges in the same file. Anchors are only in chapters 18–33, so the file should still apply after theirs; run `--dry` again on the live file before publishing. The repo was not touched.

No lens scholar is quoted, cited or named in the notes. “Many critical scholars” is used for the view that 33:14–26 is a later addition (it is the published view of Carroll and Holladay, among others, but I did not name them).

## The New Testament’s use of Jeremiah, stated in both settings
Already well done and kept: 31:15 in Matthew 2:18 (the pattern, the tomb, the hope of vv. 16–17); 31:31–32 and Hebrews 8:9 (the Greek “I showed no concern for them” beside *baalti*); 31:31–34 and Luke 22:20; 19:10–12 and Matthew 27:9–10 (Zechariah’s words, Jeremiah named); 25:15 and the cup of Gethsemane; 25:10 and Revelation 18:22–23; 30:21 and Hebrews 10:19–22. Gaps filled:
- **18:6 and Romans 9:20–21.** The box quoted Romans 9:20 as Paul taking up Jeremiah’s potter. In fact 9:20 echoes Isaiah 29:16 and 45:9; it is 9:21, “the same lump”, that stands closest to Jeremiah’s workshop. Now stated.
- **31:33–34 and Hebrews 8 and 10.** Added that Hebrews quotes the Greek, which reads “my laws into their minds” and “I will be merciful toward their iniquities” (Hebrews 8:10, 12), and that the second quotation says “with them” (Hebrews 10:16), applied to those perfected by Christ’s single offering (10:14).
- **31:15 and Matthew 2:17.** Added Matthew’s “Then was fulfilled”, not his usual words of purpose (1:22; 2:15), used again only of Judas’s silver (27:9): where the event is an evil deed, he does not say it happened in order to fulfil Scripture.
- **32:9 and Matthew 27:9–10.** The chapter of the field never mentioned Matthew. Added a short paragraph (both settings), pointing to the full note at 19:10–12; parallels added to both entries (raw file).
- **33:11 and Ezra 3:11.** The song of thanksgiving promised here was sung, in these words, when the second temple’s foundation was laid.

## Christ in Jeremiah: the Branch and the name
- **23:5, *tsemach*.** The note said the Branch “is a living green shoot coming up from the stump of a tree”. The stump is Isaiah’s picture (11:1), in other words; *tsemach* is a sprout, new growth. Corrected, keeping Isaiah’s link. Added Zechariah’s use of the word as a title (3:8; 6:12).
- **23:5, “righteous” as “rightful”.** Added that a Phoenician inscription uses the matching phrase “righteous sprout” for a legitimate heir, and set it against Zedekiah, Nebuchadnezzar’s appointee while Jehoiachin lived (2 Kings 24:17; 28:1–4 note).
- **23:6, the name in its first setting.** The note went straight to imputation. Added that *tsedeq* is also God’s putting his people right, their vindication and rescue, as the parallel “In his days Judah will be saved” shows; then the existing New Testament paragraph (imputation, 1 Corinthians 1:30; 2 Corinthians 5:21) follows as how God does it. Nothing removed.
- **33:15.** “A branch is what sprouts from a stump” brought into line with the 23:5 correction.
- Checked and kept: 23:5–6 [8] (the name need not by itself call the Branch divine, with the hint the church has seen), [9] (Targum and Bava Batra 75b), 33:16 (the name given to the city as a picture of justification), 33:17 [5] (“never lack a man” faced plainly), 30:9 and 30:21.

## Hebrew and Greek forms of the book
The introduction states the shorter Greek and its order; local notes point to it. Added where it matters:
- **25:13.** The Greek order of the oracles stated exactly: Elam first, then Egypt and Babylon, Moab last, with the cup vision (25:15–38) after them.
- **25:9; 27:6, “my servant”.** The Greek lacks the title for Nebuchadnezzar in both places; the Hebrew has it, and it says no more than 27:5 already says.
- **23:7–8.** The Greek places these verses after 23:40.
- **33:14–26.** The textual note said only that the Greek lacks them. Added the other view at its strongest (a later reworking of 23:5–6 for the post-exilic community, with its prince and priest side by side, Zechariah 4:14; 6:12–13) and the commentary’s view in the introduction’s words.
- Already present and kept: 23:33 (“You are the burden”), 25:34 (“choice rams”), 25:38, 27:19–22 (the Greek much shorter, without the promise of return), 28:1, 29:16–20 (absent from the Greek), 31:2–3.

## History and setting
- **22:30.** Added the Babylonian ration tablets naming “Yaukin, king of the land of Yahud” and his sons, in the same words as the 2 Kings 25:27–30 note.
- **22:11.** Added that Shallum is listed among Josiah’s sons (1 Chronicles 3:15); Jehoahaz probably his throne name.
- **25:1.** “As Jeremiah preached this sermon, the exile had already begun” claimed more than we know; now “The exile was beginning in the very year of this sermon” (consistent with Daniel taken in 605 BC).
- **26:1.** “At a festival” is not in the text; now “most likely for one of the pilgrim feasts”.
- **29:1–3.** Added the Al-Yahudu (“Judah-town”) tablets: exiles within a generation renting land and doing business, many naming their children with the LORD’s name.
- **22:30 [5].** “Luke traces his descent through Nathan” stated as fact; now “a line through Nathan… which many take to be Mary’s”, with Romans 1:3; the existing “debated” sentence kept.
- Checked and consistent with Kings, Chronicles, Ezra and Daniel: Megiddo 609 BC (22:10; 26:1), Carchemish and Jehoiakim’s fourth year 605 (25:1), 597 (22:24; 24:1; 29:2), about 594 (27:1; 28:1; the Babylonian Chronicle’s revolt), 588/587 (21:1; 32:1), the fall in 586 (25:11; 33:17), Riblah (21:7; 32:4), Cyrus 539/538 and Ezra 1:7 (27:22), the seventy years (25:11–12; 29:10, the same counting in both; agrees with “Daniel’s seventy weeks”), Anathoth about three miles north-east (as in 1 Kings).

## Wordplay and word claims
- Checked and kept (none reads a meaning off a word’s parts): *baqbuq*/*baqqoti* (19:7), Magor-missabib (20:3), *patah* (20:7), *ʿārîṣ* (20:11), *qiddaštî* (22:7), the shepherding wind (22:22), *hôy* (22:18), *massa* (23:33–36), *nashah*/*nasa* (23:39), *herem* and *olam* (25:9), Sheshach (25:26; now confirmed from 51:41), “rising early” (25:3–4), *shelahaka*/*meshallehaka* (28:15–16), *qelalah*/*qalah* (29:22), *nebalah* (29:23), *shub shebut* (30:3, cautiously), *armon* (30:18), the “pledge his heart” idiom (30:21), *baalti* (31:32), “hidden” (33:3), *hesed* (33:11).
- 20:10: added that its opening is Psalm 31:13 word for word, and that the psalm turns to trust (31:14) as Jeremiah does in verse 11; the next paragraph now cites Psalm 31:11 rather than 31:13 a second time.
- 30:10–11: added that the verses return almost word for word in 46:27–28.

## Other views and boxes
Checked against the plan in notes/differ-boxes/isa-dan-findings.md; its fixes for this range are already in place (23:7–8 short with “see 30:1–3”; 30:1–3 the full land box; 30:7 ending as proposed).
- **31:35–37.** “On the most natural reading Paul looks for a great turning” replaced with positions.json’s own wording: with humility, a future turning of many Jewish people to Christ, within the one people of God (with a pointer to Isaiah 59:19–21).
- **33:14–26.** New other view (see above).
- Checked and kept (one full box per debate, others pointing): 18:5–6 (election; “Unconditional election”), 18:21–23 (imprecation; agrees with “The cursing psalms”, which links Jeremiah 18), 23:7–8 (points to 30:1–3), 23:25–27 (dreams; cessationist, Grudem named as continuationist), 30:1–3 (land, full box, agrees with “The land and the kingdom” and “Israel today”), 30:7 (tribulation; “The last days and the tribulation”), 31:31–32 (Israel or church; “One people of God”), 31:33–34 (membership; “The new covenant”, 1689), 32:39–41 (perseverance; points to Hebrews 6:4–5), 33:18–19 (temple; points to Ezekiel 40:1–4, agrees with “A rebuilt temple”).

## Pastoral handling and house rules
- 18:21–23 (prayer against enemies): honest, no softening, agrees with “The cursing psalms”. 20:7–18 (the last confession): the counselling paragraph names a pastor or biblical counsellor first, then a doctor, and emergency services. No abuse passages in range.
- Keller appears twice (29:7; 31:33–34), both in the required form. N. T. Wright is not named. Veblen, Muller, Smith and Denton, Lerner, Sapolsky, Augustine and Annie Dillard are cited for ideas they are known for; no invented quotations found.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“The new covenant”, “One people of God”, “All Israel will be saved”, “Israel today”, “The land and the kingdom”, “A rebuilt temple”, “Daniel’s seventy weeks”, “Unconditional election”, “The cursing psalms”, “Text and canon”).
- **Please glance at two facts I am confident of but which rest on scholarly reports rather than the app’s data:** (1) the Phoenician inscription with “righteous sprout” for a legitimate heir (23:5; it is the Lapethos inscription from Cyprus, which I did not name); (2) the Greek placing 23:7–8 after 23:40. If you would rather not carry either, both edits drop out cleanly (edits 8 and 10).
- **Optional, not done:** the 18:21–23 note says three times that Jeremiah’s prayer is not “a pattern for Christians”, while positions.json says such prayers “are Scripture, not lapses” and may be prayed as cries for justice. The box already lands in positions.json’s terms, so I left the rest; you may want “not a script for personal revenge” in place of “not a pattern” in the opening line.
