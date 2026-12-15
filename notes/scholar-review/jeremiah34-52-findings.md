# Jeremiah 34–52: scholar-lens review (Thompson / Kidner / Ryken / Huey, with Holladay, Carroll and Brueggemann for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/jer3.py: 29 edit operations, BOOK='jeremiah'. Chapters 34–52 only (verseByVerse); nothing outside that range is touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/jer3.raw.py: 2 asserted exact replacements in a field apply.py cannot reach: the chapter 39 overview (“a siege of a year and a half”, twice; same correction as edits 9 and 29). Same style as the earlier raw files (`data/jeremiah.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 29 edits for jeremiah.
- `quotecheck.py`: 12 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/jer3/sim). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 34–36, 38–42, 44–46 and 48–52, and the chapter 39 overview. No straight quotes or double spaces added.
- ESV wording checked with verse.py: Jeremiah 25:12–13; 27:7; 29:7; 32:2–5, 40; 34:2–3, 18; 37:4; 42:2–6, 20; 44:19, 26; 45:3; 46:15; 48:30–31, 35–36; 50:5; 51:8, 11, 13, 28, 45, 60, 63–64; 52:4–5, 24; Numbers 30:6–14; 1 Samuel 12:19; Isaiah 16:9, 11; Lamentations 3:53–55; Obadiah 5; 2 Corinthians 6:17; Revelation 17:1, 15; 18:4, 10.
- Note: other agents are editing other Jeremiah ranges in the same file. The edit file uses anchors only in chapters 34–52, so it should still apply after theirs; run `--dry` again on the live file before publishing.

The repo was not touched. No lens scholar is quoted, cited or named in the notes. Augustine is not named (the new 38:24–28 sentence points to the Exodus 1:18–19 box instead).

## Dating and history
- **34:1–3, Zedekiah “had already imprisoned him” (32:3).** Backwards. 34:1–7 is set while Lachish and Azekah still stood, before the siege lifted, when Jeremiah “was still going in and out among the people” (37:4); chapter 32 is later, with Jeremiah shut up in the court of the guard for these very words (32:2–5). Both paragraphs corrected (“later shut him up”, “the phrase returns when the king later holds it against him”).
- **34:3 and 39:6–7.** 34:3 said meeting Nebuchadnezzar “was the last thing he ever saw”; 39:6 (rightly) says the last thing was his sons’ death. 34:3 now: “soon after that meeting he saw nothing ever again.”
- **Length of the siege (39:1; 52:4; 39 overview).** “Roughly January 588 BC and July 586 BC … a siege of about eighteen months” is self-contradictory (that span is thirty months). Now matches the 2 Kings 25 note: about thirty months on most reckonings, about eighteen on another count. The overview’s two “a year and a half” become “a long siege” and “many months later” (raw file).
- **41:1, the date of the murder.** Added the other view (582 BC, the year of the third deportation, 52:30), and why the text suggests weeks rather than years (the story runs straight from the summer fruit of 40:10–12 to the seventh month). Agrees with the 2 Kings note (“about two months”) and with 52:28–30’s reprisal reading.
- **44:1, Elephantine.** “A century or so later” → “In the fifth century BC” (the papyri are from the 400s, some 170 years on).
- **41:5.** “Walked thirty miles or more”: Shiloh is barely half that from Mizpah. Now “for a day or two”.
- **35:4, Maaseiah.** “One of the three senior temple offices” misread 52:24, which has three keepers of the threshold. Corrected.

## The Hebrew and Greek forms of the book
The notes already flagged the Greek order of the oracles (46:1–2), its lack of 48:45–47 and 52:28–30, and Seraiah going “from” Zedekiah (51:59). Added where it matters:
- **39:4–13.** The Greek lacks these verses entirely, passing from the officers in the gate to Jeremiah’s release (v. 14). New textual note, with the reassurance that chapter 52 and 2 Kings 25 tell the events in full.
- **46:15.** “Why has Apis fled?” was credited to the RSV; it is the Septuagint’s reading first.
- **49:34.** In the Greek order the Elam oracle comes first of all the oracles against the nations.
- **36:32.** New paragraph on what the first scroll held: much shorter than the book (read three times, apparently in a day); many scholars of different schools find its core in chapters 1–25, since 25:1–13 is dated to the same year and speaks of “everything written in this book”; a reasonable guess and no more.

## The New Testament’s use of Jeremiah 34–52, in both settings
Matthew 2:17–18 (31:15) is touched only in passing at 40:1, and is handled in chapter 31. Revelation 17–18 takes up chapters 50–51 more than any other NT book; most uses were already noted (50:8 and 51:45 with 18:4; 50:29 with 18:6; 51:7 with 17:4; 51:9 with 18:5; 51:63–64 with 18:21). Gaps filled:
- **51:13 (Revelation 17:1, 15).** “Many waters” was not linked. Now: in Jeremiah the Euphrates and its canals, Babylon’s wealth and defence; in John “peoples and multitudes and nations and languages”, as the angel explains.
- **51:45 (Revelation 18:4).** The note simply said John “hears the same summons”. Now both settings: in Jeremiah a literal departure home to Zion; in John a call to Christians who still live in the world city, with the added reason “lest you take part in her sins”, a separation of heart and life (2 Corinthians 6:17, in Isaiah’s words).

## Exegesis
- **42:2–3, “the LORD your God”.** The note read the phrase as a “warning light” of distance from God. It is the ordinary way to ask a prophet to pray (Israel to Samuel in true repentance, 1 Samuel 12:19), Jeremiah answers with the same words (v. 4), and they say “the LORD our God” in v. 6 (and as Jeremiah quotes them, v. 20). Rewritten: the fault lies not in the wording but in what they do with the answer. 42:6’s “their wording has improved” adjusted to match.
- **44:19, Numbers 30.** The wife’s vow confirmed by her husband’s silence is Numbers 30:10–14; 30:6–8 is a woman who marries while under a vow. Reference corrected.
- **50:5, “an everlasting covenant”.** The note said this covenant was “promised in chapter 31”; the phrase is 32:40’s. Now: the everlasting covenant of 32:40, the new covenant of 31:31–34 (as the chapter 50 overview already says).
- **48:31, who weeps for Moab?** The note simply made it God. Added that in Isaiah’s form the weeper is usually taken to be the prophet, and some hear Jeremiah here, but the voice runs straight on from “declares the LORD” (vv. 30, 35–36), so God’s grief voiced through his prophet is the natural reading.
- **49:9–16 and Obadiah.** The parallels were noted but not the question of who borrowed. Added, honestly: Obadiah’s date is uncertain; Jeremiah’s way with Isaiah on Moab suggests he takes up Obadiah’s older word; some think both use an earlier oracle.
- **38:6, the cistern.** Added Lamentations 3:53–55 (“they flung me alive into the pit”), with the honest caveat that there the waters close over his head, where Jeremiah’s cistern held only mud.

## Other views
- **50–51, who wrote the Babylon oracles?** No note faced the commonest critical claim about these chapters. New paragraph: many critical scholars assign them to an exilic prophet near 539 BC; their strongest case is the change of tone from 29:7 and the naming of the Medes, then Babylon’s allies. This commentary’s view: 51:59–60 dates them to 594/593 BC; Jeremiah had always set a limit to Babylon’s rule (25:12; 27:7), so praying for the city and announcing its end belong together; naming the Medes is prophecy, as in Isaiah 13:17. Consistent with the introduction’s view of the book and with positions.json “Inerrancy”.
- **38:24–28, was Jeremiah lying?** Pointed to the one full box (Exodus 1:18–19) and noted that his case is easier: he said nothing untrue. No second box.
- **40:14.** Added the Tell el-Umeiri seal impression naming a servant of Baalyasha, “likely, though not certain” to be Baalis.
- **35:19.** Added that the Mishnah lists the family of Jonadab son of Rechab among those who brought wood for the altar (Taanit 4:5): later memory of the clan, without claiming it proves the promise’s fulfilment.

## Pastoral rules
- **45:1–3 (Baruch’s weariness).** Added the counselling order: a pastor or biblical counsellor first, then a doctor, where weariness has become a darkness that will not lift.
- **51:34–35 (“Honest complaint”).** The note tells anyone badly wronged to name the harm before God. Added that where the wrong is abuse or another crime it should also be reported to the police.

## Checked and left alone
- 34:4–5 “Did this promise fail?” (relabelled earlier) and 39:6 and 52:11 agree: he died in prison, not by the sword.
- 34:15–16 (ILO 2022 figure, about fifty million) is accurate.
- 36:9 (Ashkelon, winter 604 BC) and 47:5 agree with the Babylonian Chronicle.
- 39:3 (Nebo-sarsekim tablet, Neriglissar), 43:10 and 46:13–19 (the 568/567 BC campaign against Amasis), 44:30 (Hophra and Amasis, about 570 BC), 49:28 (Arab raid, about 599 BC), 49:34 (Elam, about 596 BC), 51:32 (Herodotus), 52:31 (Jehoiachin’s ration tablets) are sound and suitably hedged.
- The wordplays checked: 48:2 (Heshbon/planned, Madmen/silence), 48:43–44 (*paḥad*, *paḥat*, *paḥ*), 50:34 (*hirgîaʿ*/*hirgîz*), 51:1, 41 (atbash), 51:44 (*nāhar*), 43:3 (*zēdîm*), 44:27 (the watching of 1:12). All accurate; none reads a meaning off a word’s parts.
- The boxes at 35:18–19 (alcohol) and 50:34–46 (a rebuilt Babylon) agree with positions.json (“Alcohol”, “Babylon and Armageddon”). 51:20–23 is already “Uncertain wording”.
- The Keller line at 50:11–20 keeps the required form.

## For Garry
- No position change is needed. The new 50–51 authorship paragraph rests on the introduction’s stated view of the book; if you would rather not add a further “This commentary’s view” on composition inside chapter 50, edit 25 can be dropped without affecting the rest.
