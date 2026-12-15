# Isaiah 17–35: scholar-lens review (Motyer / Oswalt / Young / Smith, with Childs, Blenkinsopp and Williamson for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa2.py: 23 edit operations, BOOK='isaiah', chapters 17–35 only.
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa2.raw.py: 11 asserted exact replacements in fields apply.py cannot reach: the chapter 30, 31 and 32 intros (the woe count), the chapter 33 keyVerse note, six en dashes in chapter `theology` fields (22, 24, 25, 26, 32, 35) and one apostrophe in the 17:1–6 `note`. Nothing is deleted.

Test results:
- `apply.py --dry`: ok 23 edits for isaiah.
- `quotecheck.py`: 12 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/isa2/sim). Every assert passes and the JSON loads. Only chapters 17–35 differ (verseByVerse of 17–22, 24–30, 33, 34; intros of 30–32; keyVerse of 33; theology of 22, 24, 25, 26, 32, 35). No straight quotes added. The changed paragraphs were read back for flow.
- ESV wording checked with verse.py: Psalm 106:9; Judges 3:9; Deuteronomy 29:4; Isaiah 2:19; 10:22–23; 13:10; 20:2–3; 22:15; 28:11–12, 22; 33:18; 36:3; Jeremiah 48:43–44; Habakkuk 2:3; Matthew 24:29; Mark 4:39; Romans 9:28, 33; 10:11–12; 11:8, 11, 27; 1 Corinthians 1:20; 14:21; 15:54; Galatians 6:2; 1 Timothy 6:15; Hebrews 10:27, 37–38; James 4:12; Revelation 19:16.

The repo was not touched. No lens scholar is quoted, cited or named in the notes.

## The New Testament's use of Isaiah 17–35, made exact
- **25:8 in 1 Corinthians 15:54.** The textual note said Paul “follows a Greek rendering” of *forever*. Now exact: Paul’s “swallowed up in victory” is not the usual Greek (which reads quite differently) but matches the version under Theodotion’s name, which took *lanetsach* in the sense its root has in Aramaic, “victory”; and Paul turns God’s active “will swallow up” into the passive.
- **28:11 in 1 Corinthians 14:21.** Added how Paul quotes it: he calls it “the Law” (the Scriptures as a whole), reverses the two phrases, and folds in verse 12’s “yet they would not hear” as “even then they will not listen to me”.
- **28:16 in Romans 9:33; 10:11; 1 Peter 2:6.** The note already had “put to shame” for “in haste”. Added: the Greek also reads “believes *in him*”, making the stone a person to be trusted; and Romans 10:11 adds “everyone” because “there is no distinction between Jew and Greek” (10:12).
- **29:10 in Romans 11:8.** Now: Paul joins it to Deuteronomy 29:4; “stupor” is the Greek’s word for Isaiah’s “deep sleep”; and Paul goes straight on to “By no means!” (Romans 11:11), which keeps the line in step with the Romans 11 position.
- **27:9 in Romans 11:27.** Now says Paul quotes the Greek form, in which God himself speaks: “when I take away their sins”, joined to 59:20–21. The box’s pointer to 59:19–21 is unchanged.
- **26:20 in Hebrews 10:37.** “(compare Hebrews 10:37)” is now explained: Hebrews takes the Greek “yet a little while” and joins it to Habakkuk 2:3–4.
- **26:11 in Hebrews 10:27.** Now marked as borrowed “close to its Greek wording”.
- **34:4 in Matthew 24:29.** Now: Jesus joins the darkened sun and moon of 13:10 to the falling host of 34:4, which the Greek calls “the powers of the heavens”. Kept: this is fulfilled at Christ’s visible return (agrees with positions.json on Matthew 24:29–31).
- **33:18 in 1 Corinthians 1:20.** Added that the Greek of 33:18 already asks “Where are the scribes?”
- **17:13 and Mark 4:39.** “The same verb returns in the Gospels” overclaimed (Hebrew *ga‘ar*, Greek *epitimaō*). Now “the same rebuke”, with the true link: Mark’s verb is the one the Greek Old Testament uses when God “rebuked the Red Sea” (Psalm 106:9).
- Checked and kept: 22:13 in 1 Corinthians 15:32; 22:22 in Revelation 3:7; 29:13 in Mark 7:6–7 (Septuagint note already there); 29:14 in 1 Corinthians 1:19 (already exact); 29:16 in Romans 9:20; 35:3 in Hebrews 12:12; 35:5–6 in Matthew 11:4–5; 21:9 in Revelation 14:8 and 18:2; 24:23 and 30:26 with Revelation 21:23.

## History and setting
- **The woes of chapters 28–33 counted consistently.** The chapter 29 intro says there are six woes and the chapter 33 intro calls 33:1 the sixth after “the first five”. That count is 28:1; 29:1, 15; 30:1; 31:1; 33:1. But the 30:1–7 note called 30:1 “a second woe”, the chapter 30 intro “the third”, the chapter 31 intro “the fourth”, and the chapter 32 intro spoke of “four woes”. All now follow the six-woe count (30:1 fourth, 31:1 fifth, five before chapter 32), and the chapter 30 intro lists the six.
- **18:1–3, Tirhakah.** “A Cushite king, Tirhakah, did march against Sennacherib in 701” now agrees with the 37:9 and 2 Kings 19:9 notes: a prince in 701, king about 690, given the title in 37:9.
- **20:1–2, when the sign began.** The note now says that “at that time” (v. 2) is best read as “had spoken”: the command came at the revolt, about 713 BC, and the date of verse 1 marks when its meaning was plain.
- **21:1–5, the date of the Babylon oracle.** Added the strongest reason many prefer 539 BC: in Isaiah’s day Elam fought beside Babylon against Assyria (Der, 720 BC; Halule, 691 BC), not against her. Both datings are still given.
- **22:15–19, Shebna.** “Most naturally mean that Shebna is not even a native” overclaimed. Now “suggest”, with the evidence: his father is never named, though Eliakim and Joah are named with theirs (36:3).
- Checked and kept: Damascus 732 and Samaria 722 (17); Piye about 728, Memphis 671, Thebes 663 (19, 20); Sargon and Ashdod about 711 (20); Babylon 710 and 689 (21); Hezekiah’s water works and 701 (22); Luli of Tyre in 701, Nebuchadnezzar’s thirteen-year siege, Alexander in 332 (23); Sennacherib’s tribute and his murder (33); Edom in 2 Chronicles 28:17 and 586 BC (34). All agree with the Kings and Chronicles notes.

## Other views (boxes)
- **24:1–6, the date of chapters 24–27.** The critics’ case now includes their attempt to date the chapters by naming the unnamed city. The view adds two reasons: worldwide judgment in cosmic language is already in chapters few deny to Isaiah (2:12–21; 13:10), and the city is never named. It still points to the full box at 44:24–28 and agrees with positions.json “Isaiah’s authorship”.
- Checked and kept: 19:16–22 (altar in Egypt), 22:20–25 (the steward and the papacy), 24:21–23 (the pit and the many days), 25:6–7 (the feast), 27:7–11 (pointer to 59:19–21), 28:9–13 (tongues; agrees with “Cessationism”), 35:1–4 (millennial desert). Each lands as positions.json does and none repeats a full box held elsewhere.

## Exegesis
- **19:16–22.** The cry-and-saviour of verse 20 now also recalls the judges: “when the people of Israel cried out to the LORD, the LORD raised up a deliverer” (Judges 3:9).
- **24:17–20.** The sound-play is now named (*pachad*, *pachat*, *pach*), with Jeremiah’s reuse against Moab (48:43–44).
- **33:21–24.** “The New Testament gives all three to Jesus” listed only judge and king. Lawgiver added: “the law of Christ” (Galatians 6:2).
- **33 keyVerse.** “1 Timothy 6:15 picks up the king language for Christ” was wrong: that verse speaks of God, who will display Christ’s appearing. Now Revelation 19:16 for Christ, and James 4:12 quoted (“one lawgiver and judge, he who is able to save and to destroy”), which matches “he will save us”.
- **33:14–16.** A garbled sentence (“comes to those made clean as the Spirit, who grows…”) made plain.
- No Greek or Hebrew explanation was removed. Checked and kept, none read off a word’s parts: *Asherim* (17), *ga‘ar* (17), *tohu* in 24:10 and *tohu wabohu* in 34:11, *razi-li* (24:16), *bgd* five times (24:16), *’emunah ’omen* (25:1), *madmenah*/Madmen (25:10), *shalom shalom* and *samuk* (26:3), *lachash* (26:16), *nebelati* and *’orot* (26:19), *kipper* (27:9), *tsav*/*qav* (28:10), Ariel (29:1–2), *nasak massekah* (30:1), *saraph* (30:6), Rahab (30:7), *mishpat* (30:18), Topheth and Molech (30:33), *pasach* (31:5), *olam* (32:14), *herem* (34:2, 5), *lilith* (34:14), *sharab* (35:7), *kena‘an* as “trader” (23:11; Hosea 12:7), *paqad* (23:17).

## Pastoral rules
- **26:1–4, counselling order.** “A biblical counsellor and a doctor’s check-up” now reads: your pastor or a biblical counsellor, and then a check-up with your doctor.
- **34:5–8, abuse.** “Report it” now says “report it to the police”.
- 28:7–8 (drinking: a pastor first, then a doctor) already follows the rule. Keller and N. T. Wright are not named in these chapters.

## Mechanical (raw)
- En dashes in ranges in the theology of chapters 22, 24, 25, 26, 32 and 35; a curly apostrophe in the 17:1–6 note.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“Isaiah’s authorship”, “Old Testament kingdom prophecies”, “The millennium”, “Cessationism”, the Romans 11 view at 59:19–21, Matthew 24:29–31 as the visible return).
- **Please check one fact:** 33:18. I am confident that the Septuagint’s first question is “Where are the scribes?” (*grammatikoi*), but if you want only what can be checked in the app’s own data, that sentence can be dropped without loss.
- **Left alone, outside my brief or minor:** the chapter subtitles of 19 and 20 (“Egypt's”, “Isaiah's”) use straight apostrophes, as do Isaiah 3, 6 and 16. Subtitles elsewhere in the app have none to compare with, so I have not changed them; a one-line raw fix would do it if you want curly ones.
