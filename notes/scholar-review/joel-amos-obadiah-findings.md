# Joel, Amos and Obadiah: scholar-lens review (Hubbard / Stuart / Allen / Motyer and G. V. Smith / T. D. Alexander, with Wolff and Shalom Paul for other views)

Edit files (one per book):
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp2_joel.py: 10 edit operations, BOOK='joel' (2 in the introduction via `intro_replace`, 8 in verseByVerse of chapters 2–3).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp2.raw.py: 1 asserted exact replacement in the chapter 3 overview (same correction as Joel edits 2 and 10). Same style as earlier raw files (`data/joel.json`, relative to the repo). Nothing is deleted.
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp2_amos.py: 12 edit operations, BOOK='amos' (2 in the introduction, 10 in verseByVerse of chapters 1, 2, 3, 5, 9).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp2_obadiah.py: 5 edit operations, BOOK='obadiah' (2 in the introduction, 3 in verseByVerse).

28 operations in all (27 apply.py edits and 1 raw).

Test results:
- `apply.py --dry`: ok 10 edits for joel; ok 12 for amos; ok 5 for obadiah.
- `quotecheck.py`: joel 8 cited quotes, amos 2, obadiah 2; 0 suspect.
- All files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/mp2/sim). The raw assert passes and every JSON loads. Only these fields differ: Joel introduction overview, chapter 3 overview, verseByVerse of 2–3; Amos introduction overview and verseByVerse of 1, 2, 3, 5, 9; Obadiah introduction overview and verseByVerse. No straight quotes, hyphen-dashes or double spaces added.
- ESV wording checked with verse.py: Joel 1:6; 2:7, 9, 17; 3:13; Obadiah 11, 17, 20; Amos 8:6; Acts 2:16–22; 7:42–43; 15:15–18; Romans 10:13; Mark 4:29; Revelation 3:21; 10:7; 14:15–16, 18–19; 19:15; Malachi 1:3–4; Ruth 4:7; Jeremiah 12:15; Isaiah 45:21; Lamentations 4:21–22; Ezekiel 25:12–13.

The repo was not touched by me. No lens scholar is quoted, cited or named in the notes.

## The New Testament's use of these books, in both settings
- **Joel 2:28–29 and Acts 2:17–18.** The Joel note gave “afterward” → “in the last days” but not Peter's other changes. Now: “God declares”, the young men's visions before the old men's dreams, “my male servants and female servants”, and the added “and they shall prophesy”; some from the Greek he quotes, some his own. In Joel the servants are the lowest of the household; in Acts they are the Lord's own servants, and the repeated promise makes sure no one misses them.
- **Joel 2:30–31 and Acts 2:19–20 (new paragraph).** Peter's “above”, “below” and “signs”, which prepare for the “wonders and signs” of Acts 2:22; and “the great and magnificent day” for Joel's “great and awesome day”, following the Greek, which perhaps read “awesome” as a form of “to see” (hedged).
- **Joel 3:13 in Revelation 14 and Mark 4:29 (CLASH fixed).** The Joel note read both of Revelation's harvests as judgment and said Joel's reapers were “why” Revelation has an angel and the son of man reaping. The Revelation 14:14–16 note (its own box) takes the grain harvest as most likely the gathering of God's people. Now both settings: in Joel both harvests are judgment; Revelation parts them, the son of man reaping the grain (most likely salvation) and the angel the grapes for the winepress of wrath. Mark 4:29, listed as a parallel but never explained, is now given: Jesus used Joel's words for the harvest of the kingdom. The Joel introduction and the chapter 3 overview (raw file) adjusted to match.
- **Joel 2:32 in Acts 2:21 and Romans 10:13.** Checked and sound (Romans 10, Acts 2:21 and 2:36 already explained). Obadiah 17 now also names Acts 2:21 and Romans 10:13 where it cites Joel 2:32.
- **Amos 9:11–12 in Acts 15:16–18.** The textual note (Edom/*adam*, possess/seek) was already sound. Added James's frame from other prophets (“After this I will return”, compare Jeremiah 12:15; “known from of old”, compare Isaiah 45:21), which explains “the words of the prophets” (Acts 15:15), and the two settings stated side by side.
- **Amos 5:25–27 in Acts 7:42–43.** OT note already sound (past/future verb, “beyond Babylon”). Added that the Greek read “your king” as the god Moloch (same consonants), which, with “tent”, gives Stephen's “tent of Moloch”.
- **Amos 3:7 and Revelation 10:7.** Listed as a parallel, not explained. Now: the same faithfulness that warned Israel reaches to the end of history.
- Checked and sound: Amos 8:9–10 and the darkness at the cross (an echo, not claimed as prediction); Amos 9:9 and Luke 22:31–32; Joel 2:10 and Matthew 24:29; Joel 3:16 and Amos 1:2; Obadiah 16 and the cup (Matthew 26:39); Obadiah 21 and Revelation 11:15.

## Dating and history
- **Amos introduction (WRONG).** “Within about forty years Assyria returned in strength” misdated Assyria's revival. Now: within about fifteen years, under Tiglath-pileser III (from 745 BC); Samaria 722 BC unchanged.
- **Amos 9:11.** “931 BC” for the division; every other note (1 Kings, 2 Chronicles, Proverbs and others) says “about 930 BC”. Aligned.
- **Amos 1:5.** Damascus' fall dated (about 732 BC), as in the 2 Kings notes.
- **Amos 1:1.** Added the earthquake evidence at Hazor “at about this time”, which many link with Amos's earthquake.
- **Joel introduction, date.** The post-exilic case now has its two further arguments (Joel 2:32 “as the LORD has said” introducing Obadiah 17's words; the walls of 2:7, 9, which some take as Nehemiah's of 445 BC), and the early-date answer (walls before the exile; Greeks in Assyrian records of the eighth century; shared words do not prove direction). The commentary still does not press a date.
- **Joel 3:10 (CLASH fixed).** The paragraph said Joel “turns a famous prophecy upside down”, while the entry note says “Isaiah and Micah reverse this”, and the introduction leaves the date open. Now: the mirror image of Isaiah 2:4 and Micah 4:3; which came first depends on the date.
- **Joel 3:4–8.** “In later centuries Tyre and Sidon were conquered and many of their people sold as slaves” was vague and implied an exact fulfilment. Now honest: the exact repayment is not recorded, but Sidon was crushed by the Persians in the fourth century BC, and at Tyre's fall to Alexander (332 BC, as in the Amos 1:10 note) ancient historians report about thirty thousand sold as slaves.
- **Obadiah introduction, date.** Each view now has its further arguments: early (its place among the early prophets in the Hebrew order; Joel 2:32 seeming to quote v. 17); late (the lots cast for Jerusalem and its exiles far away, vv. 11, 20; Lamentations 4:21–22 and Ezekiel 25:12–14). Still not pressed.
- **Obadiah introduction, Edom's end.** Added Scripture's own witness: by Malachi's day, “I have laid waste his hill country” (Malachi 1:3).
- Checked and consistent: Uzziah and Jeroboam II (about 760 BC), Hosea from about 755 BC, Menahem's atrocity (2 Kings 15:16), Calneh and Hamath (738 BC), the eclipse of 763 BC, Josiah at Bethel, 586 BC, Edom's rebellion about 845 BC, the Nabataeans and Idumea, Herod, Nehemiah 445 BC.

## Authorship and other views
- **Amos 2:4–5 (new paragraph).** The case that the Tyre, Edom and Judah oracles were added later is given at its strongest (all three shorter, all three without the closing “says the LORD”, Judah's charge in Deuteronomy's language), and answered: a Judean prophet would hardly pass over Judah; the circle needs it; Amos holds Israel to the law of Moses too (2:8; Exodus 22:26–27). Not framed as a church debate. The introduction now points to it.
- **Joel 2:1–2 box.** The reading of the locusts themselves as a picture of invaders now has its strongest arguments (“a nation”, 1:6; “the northerner”, 2:20; the nations ruling over them, 2:17 ESV note). View unchanged.
- **Amos 3:7–8.** The prophecy question now lands as positions.json “Prophecy today” does (prophecy as new revelation belonged to the foundation, Ephesians 2:20) and points to the full boxes (Joel 2:28–29; Acts 2:17–18). No new box.
- **Amos 2:6.** The sandal as a legal transfer of land (Ruth 4:7) given as a minority reading; the trivial-price reading kept, with 8:6.
- **Obadiah 21.** Honest textual note: the Greek reads “men who have been saved”; the Hebrew (ESV) “saviours”. Both landed in Christ (Revelation 3:21).
- Checked and left alone (one full box each, agreeing with positions.json): Joel introduction; Joel 2:28–29 (prophecy today; already reworked in the differ-box round); Joel 2:30–31 (signs and Pentecost); Joel 3:17 (Zion); Joel 3:19–21 (modern state, points to Joshua 1:4–5); Amos introduction (closing promises; Israel today); Amos 7:1–3 (relenting, points to Genesis 6:5–6); Amos 9:11–12 (points to Acts 15:15–16); Amos 9:13–15 (land; Romans 11 in positions.json's words); Obadiah introduction and vv. 19–21 (land). Amos 8:4–6 Sabbath paragraph agrees with the Lord's Day decision and names the 1689 departure.

## Pastoral and house rules
- **Amos 2:7.** The paragraph to anyone used by men in their household had no police line. Added: report it to the police.
- **Obadiah 11.** “Reports the crime” now “reports the crime to the police”.
- Checked and sound: Joel 3:3 (trafficking, police), Joel 3:19–21 (danger: seek help that day), Amos 1:13 (the unborn; forgiveness), Amos 1:11–12 (forgiving is not returning to someone dangerous), Amos 7:17.
- Keller: one line (Amos 5:21–24), in the required form. C. S. Lewis's “megaphone” sentence (Amos 4:9–11) is quoted accurately. N. T. Wright not named.
- Word claims checked: *shod*/*Shaddai* (Joel 1:15), *hannun*, *rahum*, *hesed* (Joel 2:13), *moreh* (Joel 2:23), *haruts* (Joel 3:14), *qayits*/*qets* (Amos 8:2), *anak* (7:7), *malkam*/Milcom (1:15), *mizraq*, *marzeah* (6:4–7), *tsalmavet* (5:8), *ʾawen* (5:5), Edom/*adam* and *yrš*/*drš* (9:12), *sela* (Obadiah 3). None reads a meaning off a word's parts.

## For Garry
- No position change is needed. Every edit agrees with positions.json (Prophecy today, Cessationism, The last days and the tribulation, The land and the kingdom, Israel today, Old Testament kingdom prophecies, Love and wrath, The Lord's Day).
- Two places where the notes had drifted from other notes, now aligned rather than changed in substance: Joel 3:13 now reads Revelation 14 as the Revelation note does (grain harvest most likely salvation); Joel 3:10 now matches its own entry note and the open date.
- Optional, not done: the Joel chapter 3 theology field still says the final judgment is “carried out by Christ (vv. 13-14; Rev 14:15-20…)”. It is true and was left alone, but it could cite Rev 14:17–20 for the winepress to match edit 10 exactly.
- Note: `git status` shows data/positions.json modified in the working folder. I did not touch it (read only); probably another agent's work.
