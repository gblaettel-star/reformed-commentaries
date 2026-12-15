# Ezekiel 17–32: scholar-lens review (Block / Duguid / C. J. H. Wright / Taylor, with Zimmerli and Greenberg for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/eze2.py: 26 edit operations, BOOK='ezekiel'. Chapters 17–30 and 32 only (verseByVerse); nothing outside 17–32 is touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/eze2.raw.py: 2 asserted exact replacements in fields apply.py cannot reach: the chapter 22 and chapter 32 overviews. Same style as the earlier raw files (`data/ezekiel.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 26 edits for ezekiel.
- `quotecheck.py`: 12 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/eze2/sim). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 17–30 and 32, and the overviews of chapters 22 and 32. No straight quotes or double spaces added.
- ESV wording checked with verse.py: Ezekiel 1:3; 16:14; 18:9; 20:32; 21:26–27; 23:14, 24–25, 29; 24:26–27; 25:3; 26:11–12, 21; 28:12–13; 29:3; 31:6; 32:2, 27; 33:21–22; 44:23; Genesis 6:4; Exodus 28:37; Leviticus 16:4; Psalms 15:1–2; 24:3–4; 50:2; Jeremiah 22:14; Lamentations 5:7; Daniel 4:12; 10:13; Luke 10:18; Revelation 12:3, 9; 17:16–18; 18:21.
- Other agents are editing other Ezekiel ranges in the same file. Anchors are all inside chapters 17–32, so the file should still apply after theirs; run `--dry` again on the live file before publishing.

The repo was not touched. No lens scholar is quoted, cited or named in the notes.

## Dating and history
- **Ezekiel’s dated headings checked** against the Babylonian calendar and the Kings/Jeremiah notes: 20:1 (August 591), 24:1 (January 588, = 2 Kings 25:1), 26:1 (eleventh year, month missing), 29:1 (January 587), 29:17 (April 571, the latest date), 30:20 (April 587), 31:1 (June 587), 32:1 and 32:17 (March 585). All correct and consistent with the siege dating fixed in 2 Kings 25 and Jeremiah 39; the introduction’s “587 or 586” is respected.
- **Chapter 32 overview.** “A few weeks after the news … (33:21)”: 33:21 is the tenth month, 32:1 the twelfth, so some eight weeks. Corrected (raw file).
- **Chapter 22 overview.** “A few years before the siege began”: the chapter is undated, between 20:1 (August 591) and 24:1 (January 588). Now “undated but set in the last years before the siege” (raw file).
- **25:1–7.** The note set the Ammon oracle “with the siege begun”, but v. 3 has the sanctuary already profaned and Judah already in exile. Added: the oracle looks at the fall as done (given after the news, or the certain future spoken of as past), and the book places these oracles between the siege and the news so the reader waits with the silent prophet.
- **24:25–27.** “On that day a fugitive will come” beside 33:21, months later. Added that “on that day” means the time of the fall, not the calendar day, and that the mouth was opened the evening before the fugitive came (33:22).
- **26:8.** “For many years” now “for thirteen years according to Phoenician records quoted by Josephus”, matching 28:1–2 and 29:17–21.
- **30:13.** “Foreigners ruled Egypt for most of the following centuries” made exact and honest: from 525 BC, Persians, Greeks and Romans, with a brief return of native kings in the fourth century BC (“no longer a prince from the land of Egypt” is not quite absolute in history, and the note now says so).
- **17:15.** Added the Lachish letter reporting that Judah’s army commander, Coniah son of Elnathan, had gone down to Egypt (paraphrased, not quoted).

## The New Testament’s use of Ezekiel 17–32, in both settings
Already well handled: 17:22–24 and Mark 4:32; 18:23, 32 with 1 Timothy 2:4 and 2 Peter 3:9; 18:31 and John 3:5; 20:11 and Galatians 3:12; 20:34 (Greek “I will welcome you”) and 2 Corinthians 6:17; 21:27 and Luke 1:32; 26:13 and Revelation 18:22; 27 and Revelation 18:11–19, including the “human souls” of 27:13 and 18:13; 28:2 with Acts 12:22 and 2 Thessalonians 2:4; 28:13 and Revelation 21:19; 32:7 and Matthew 24:29. Gaps filled:
- **23:25–29 and Revelation 17:16–18.** The prostitute made “desolate and naked” and burned by the powers that courted her. Ezekiel: Jerusalem judged by her lovers; John: the great city ruling the kings of the earth; in both, God is at work (17:17).
- **26:21 and Revelation 18:21.** “Never be found again” / “will be found no more”: one trading city on its rock, then the whole world system set against God.
- **29:3 (and 32:2) and Revelation 12:3, 9.** Pharaoh the river dragon; in John the dragon is “that ancient serpent … the devil and Satan” behind persecuting empires. Kept within bounds: Ezekiel’s dragon is a real king.
- **17:23.** Added that the tree with nesting birds is the prophets’ picture of an empire (31:6; Daniel 4:12), which Jesus takes up but begins with the smallest seed.

## Exegesis and Hebrew
- **18:5–9.** Added the priestly setting of the list: it echoes the temple-gate questions (Psalm 24:3–4; Psalm 15), and “he is righteous” sounds like a priest’s verdict; Ezekiel was a priest (1:3).
- **18:4.** Added *nephesh* for “soul” (the note already explained it as the whole living person).
- **19:1.** Added *qinah*, the lament and its limping rhythm, which much of the chapter follows.
- **21:26.** The note said “the ESV uses the same word ‘turban’ for the high priest’s headdress”, a point about English. Now the Hebrew point: elsewhere the word is used only of the high priest’s turban (Exodus 28:37; Leviticus 16:4); some see priest and king both stripped, more likely the king’s headdress.
- **21:21.** Added the surviving Babylonian clay liver models used to train diviners.
- **23:14.** The word for “vermilion” appears elsewhere only in Jeremiah 22:14 (Jehoiakim’s palace).
- **27:3.** “Scripture gives that title to one place only, Zion” overlooked 16:14 (Jerusalem’s beauty “perfect through the splendor that I had bestowed”) and 28:12. Now “Elsewhere Scripture gives that title to Zion”, with 16:14 added, which sharpens the point (beauty given, not claimed).
- **28:13.** Added that the Greek lists all twelve breastpiece stones in the Exodus order, with silver and gold; the Hebrew has nine.
- **32:27.** Added the Greek reading “the mighty who fell of old”, which would recall Genesis 6:4.
- **20:1.** Added that v. 32 may hint at what lay beneath the elders’ visit.
- **22:26.** Linked the priests’ failure to the task restored in 44:23.
- **18:2.** Added Lamentations 5:7 for the same mood.

## Other views
- **21:27, “until he comes”.** The Nebuchadnezzar reading was one sentence. Now at its strongest: the chapter is all sword; *mishpat* is the word of 23:24; Ezekiel would be turning Genesis 49:10 upside down. The commentary’s view keeps its reasons and adds that “I will give it to him” reads as the gift of the crown just removed (v. 26). The scholar who holds the Nebuchadnezzar view is not named.
- **28:11–19, Satan or the king of Tyre.** Brought into line with positions.json’s new full case: the other view now has its best texts (Daniel 10:13’s “prince of the kingdom of Persia” for the prince/king distinction; Luke 10:18), and the commentary’s view now says, in positions.json’s terms, that Scripture shows evil powers behind nations, so the devil’s pride is “mirrored rather than described”. Still one full box; Isaiah 14 is not duplicated.
- **29:17–21, did the Tyre oracle fail?** Added the strongest form of the critical reading (the usual critical reading; no one is named in the note): Ezekiel’s own admission that 26:7–11 did not come true as expected, to the book’s credit for keeping both. Answer: the plunder and stones in the sea were promised of “they” (26:12); Tyre submitted to Babylon, and Josephus’ Phoenician sources say later kings of Tyre were fetched from Babylon (Against Apion 1.156–158); and God himself explains and pays the wages. Consistent with positions.json “Inerrancy” and with the 26:13–14 note.

## Checked and left alone
- The free-offer box at 18:23 (Ezekiel’s full box), the perseverance box at 18:24–26 (already pointing to 3:20–21), the Sabbath box at 20:9–12 (names 1689 22.7–8), the land boxes at 20:41–42 and 28:24–26 (point to 11:17–20; the 28 box keeps positions.json “Israel today” wording) all agree with positions.json.
- Original sin at 18:4 [7] agrees with “Original sin”; 18:31 holds command and promise together (“Effectual calling”, “The new covenant”).
- Chapters 16/23 handling: 23:1–4, 25–27, 43–45, 46–49 already carry the abuse rule (report to the police) and frame the imagery as allegory of cities; 22:10 and 17:19–21 likewise. Nothing added beyond the Revelation link.
- Counselling: 20:43–44 (self-loathing: pastor, doctor, trusted friend, the same day) and 18:14–17 are in order.
- Facts checked and sound: Nietzsche on George Eliot (22:9); Josephus Antiquities 10.181 (582 BC campaign on Ammon); Ashkelon 604 BC; John Hyrcanus and Edom; Herodotus 2.44 (Melqart’s pillars) and 2.104 (Phoenician circumcision); Ithobaal and the thirteen-year siege; Sidon and Artaxerxes III (about 345 BC); Hophra and Amasis (570 BC); the 568 BC campaign against Egypt; Elam and Ashurbanipal (about 646 BC); ILO 2022 (about fifty million in modern slavery); Pekod (Puqudu); the wordplays at 20:29 (*bamah*), 25:16 (*hikratti*/Kerethim), 26:14 (Tsor/rock), 30:17 (Aven), 31:3 (*te’ashshur*). None reads a meaning off a word’s parts.
- Textual notes at 19:10, 21:10, 13, 22:25 (prophets/princes), 23:42, 24:5, 10, 28:14, 16, 32:17 are accurate and suitably hedged.

## For Garry
- No position change is needed.
- Edit 24 (29:17–21) adds a fresh “other view” paragraph on whether the Tyre oracle failed. It answers within the inerrancy position, but if you would prefer to leave that debate to the 26:13–14 note alone, it can be dropped without affecting the rest.
