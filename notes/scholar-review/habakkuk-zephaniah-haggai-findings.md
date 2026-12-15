# Habakkuk, Zephaniah and Haggai: scholar-lens review (O. Palmer Robertson / David W. Baker / Joyce G. Baldwin / Pieter A. Verhoef, with J. J. M. Roberts and Carol and Eric Meyers for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp4_habakkuk.py: 11 edit operations, BOOK='habakkuk' (2 in the introduction via `intro_replace`, 9 in chapters 1–3 verseByVerse).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp4_zephaniah.py: 10 edit operations, BOOK='zephaniah' (2 introduction, 8 verseByVerse).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp4_haggai.py: 9 edit operations, BOOK='haggai' (2 introduction, both on one point; 7 verseByVerse).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp4.raw.py: 1 asserted exact replacement in a field apply.py cannot reach (Habakkuk chapter 3 `examples`: a sentence began with a lower-case “even”). Same style as the earlier raw files (`data/habakkuk.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 11 edits for habakkuk; ok 10 for zephaniah; ok 9 for haggai.
- `quotecheck.py`: Habakkuk 5 cited quotes, Zephaniah 8, Haggai 3; 0 suspect.
- All files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/mp4/sim). Every assert passes and the JSON loads. Only these fields differ: the three introductions, verseByVerse of Habakkuk 1–3, Zephaniah 1–3 and Haggai 2, and Habakkuk 3 `examples`. No straight quotes or double spaces added.
- ESV wording checked with verse.py: Habakkuk 1:5, 12; 2:3–4, 14; 3:17–18; Zephaniah 2:7, 9, 11; 3:8, 19–20; Haggai 2:3, 22–23; Genesis 2:7; Psalm 11:4; 28:8; 105:15; Isaiah 8:17; 26:20; 42:4; 47:8, 10; Ezekiel 7:19; 30:4, 9; Ezra 6:8; Acts 2:6, 11, 16; 13:38, 40–41; Romans 1:17; Hebrews 10:37–38; 12:27. “LORD of hosts” counted in Haggai’s text: 14, as the note says.

The repo was not touched. No lens scholar is quoted, cited or named in the notes.

## Habakkuk

### The New Testament’s use, in both settings
- **1:5 and Acts 13:41.** The note said the unbelievable work “was greater than Babylon”, losing Habakkuk’s own sense. Now: in Habakkuk the work was judgment (a pagan army against an unheeding people); Paul’s warning is of the same kind: the greater work is the raising of Jesus, and those who scorn it will meet God at work in judgment.
- **1:5 textual note.** Added why the Greek has “you scoffers”: the translators most likely read *bogedim*, “traitors” (the word of 1:13), for *baggoyim*; the Qumran commentary also speaks of “the traitors” here.
- **2:3 and Hebrews 10:37.** The OT note did not say that Hebrews follows the Greek. Now: in Hebrew the vision “will surely come”; the Greek can be read of a person (“wait for him, for he will surely come”); Hebrews prefaces “a little while” from Isaiah 26:20 and makes it “the coming one”. Drawn out as what the vision held (God coming to judge and save), not a new meaning.
- **2:4 in Romans, Galatians and Hebrews.** Added Habakkuk’s first setting beside Paul’s (life through the Babylonian judgment; life at the last judgment through being counted righteous), and that Hebrews 10:38 follows the Greek of 2:4a (“if he shrinks back, my soul has no pleasure in him”), with the two halves reversed.
- **2:4, “the righteous one” as Christ.** One sentence in the textual note gives the reading (helped by Hebrews’ “the coming one”) and lands as positions.json “The New Perspective” does: in Paul it is the believer’s trust (“from faith for faith”, Romans 1:17). No new box; the 2:4 faith/faithfulness box is unchanged (checked “all ok” in the differ-box review).

### Exegesis and setting
- **1:2–4, whose wickedness?** New paragraph giving the external-oppressor reading at its strongest (“the wicked” of v. 13 is the conqueror), and landing on Judah: it is Israel’s *torah* that is paralysed, and the Chaldeans are ordained “as a judgment” (v. 12).
- **2:20.** “His holy temple” most likely heaven (Psalm 11:4): Jerusalem’s temple would burn; his throne would not.
- **3:3–15, past or future?** Added that the Hebrew verbs move between forms, that some render parts as a future coming in exodus colours, and that the ESV reads remembrance; the two held together with “revive it” (v. 2).
- **3:13, “your anointed”.** Now grounded in Psalm 28:8 (“the saving refuge of his anointed”), with the other reading (the people as anointed, Psalm 105:15) and the reason for preferring the king. The Christological line is kept.

### Introduction
- **The name.** Luther’s “one who embraces” kept, now as the usual derivation, with the Akkadian plant-name alternative and “the meaning is not certain”.
- **Chapter 3 and Qumran.** The answer to the later-addition view now includes that the Greek and the other ancient copies have chapter 3, and that the Qumran commentator’s line-by-line method may simply have had less use for a psalm.

### Checked and left alone
- *massa’* (1:1), the tiqqun “We shall not die” (1:12), *bogedim* (1:13; 2:5), Herodotus and the Scythian sword and the Kittim standards (1:16), “wine”/“wealth” (2:5), *melitsah*, *ḥidah* and “biters/debtors” (2:6–7), Jeremiah 51:58 (2:13), *hemah* as venom and “stagger” (2:15–16), Lebanon (2:17), Resheph and *deber* (3:5), “measured/shook” (3:6), *qeren* and Exodus 34:29 (3:4), Yam and Nahar (3:8), Shigionoth and Selah: all accurate; none reads a meaning off a word’s parts.
- Dates (609–598 Jehoiakim; 612 Nineveh; 605 Carchemish; 597; 586; 539) agree with the Kings and Jeremiah notes.
- Pastoral rules: 1:2–4 (abuse: seek safety, report to the police) and 2:15–17 (drugging and abuse: not your fault; report to the police) sound.

## Zephaniah

### Accuracy
- **The name and 2:3.** The introduction and the 1:1 note tied the name (“the LORD hides”, from *ṣapan*) to 2:3 “hidden” as though the same word; 2:3 uses a different verb. Both now say the link is in the sense, not the word, and give “has hidden / has treasured”.
- **2:15 and Isaiah 47:8.** “Babylon would later say the same … (Isaiah 47:8)” sat badly with positions.json “Isaiah’s authorship” (Isaiah wrote 40–66 ahead of time, so the words predate Zephaniah). Now: Isaiah had already put the boast in Babylon’s mouth (47:8, 10); Zephaniah hears it from Nineveh; Revelation from the last Babylon.

### Exegesis
- **1:3.** Added the *ʾadam*/*ʾadamah* wordplay (Genesis 2:7): a sound-play, not a meaning drawn from parts.
- **1:18.** Ezekiel 7:19 says it “in almost the same words” a generation later (no dependence claimed).
- **2:11.** “Lands” is literally “coastlands” (Isaiah 42:4), the far edges of the world.
- **2:12.** The LORD’s sword wielded through Babylon: Ezekiel 30:4, 9 (Egypt and Cush in the same war). No claim made about a recorded Babylonian campaign in Cush.
- **3:8, who is told to wait?** New sentences give the ironic reading (a grim summons to the unrepentant, after “Therefore”) at its strongest and land on the faithful: the verb is the faith-word of Isaiah 8:17 and Habakkuk 2:3, and the day brings a purified people.

### Zephaniah 3:9 and Pentecost (handled carefully)
- **3:9–10.** The note now says Peter explained Pentecost from Joel (Acts 2:16), not Zephaniah; the link is a Christian reading. And it notes how Pentecost fits: Babel was not undone by one language, but each heard “in his own language” “the mighty works of God” (Acts 2:6, 11); Zephaniah’s pure speech is cleansed worship, not a single tongue (agreeing with the existing [2]).

### Other views
- **Introduction, “Past or still to come?”** The late-addition view of 3:9–20 was only stated. Now at its strongest (3:19–20 seems to assume exile; the change of tone), and answered: a remnant already in chapter 2 (2:7, 9); judgment and restoration joined in earlier prophets (Amos 9:11–15; Micah 4:6–7).
- **3:18–20 box** (how is the return fulfilled?) checked against “Israel today”, “All Israel will be saved”, “One people of God” and “Old Testament kingdom prophecies”: the earlier differ-box fix is in place (modern state not the fulfilment; Romans 11 in positions.json’s words; John 11:52 not doubled in the box). Left alone.

### Checked and left alone
- The four-generation genealogy and Cushi (Jeremiah 36:14); Milcom/“their king”; the threshold (1 Samuel 5:5); “the king’s sons” (Jeremiah 38:6); Fish Gate, Second Quarter, Mortar; “thickening on the dregs”; *Dies Irae* (Vulgate of 1:15); Gaza/*ʿazubah* and Ekron/*teʿaqer*; Cherethites/*kerot*; “meadows/caves”; the owl and hedgehog; “with one shoulder” (3:9); “he will quiet you” and the Greek “renew” (3:17); John 12:15 “seems to join” Zechariah 9:9 to 3:16: all accurate.
- Dates (Josiah 640–609, about 630, 622 reform, 612 Nineveh, 609 Megiddo, 586) agree with the Kings and Nahum notes.
- Pastoral: 3:14–17 [11] keeps the order (pastor or biblical counsellor first, then a medical check). Sound.

## Haggai

### Consistency
- **Message numbering.** The introduction and chapter 2 overview count four messages (1:1; 2:1; 2:10; 2:20), but the notes called 2:1 the “third”, 2:10 the “fourth”, and 2:20 “the last … given the same day as the fourth”. Corrected to second, third, and “the fourth and last, given the same day as the third”.

### The New Testament’s use, in both settings
- **2:6 and Hebrews 12:26–27.** Added Haggai’s own purpose for the shaking (the nations and their treasures moved towards God’s house), and that Hebrews follows the Greek, which lacks “in a little while”, and builds on “yet once more”: one last shaking at Christ’s return. Agrees with the Hebrews note.
- **2:7, “desire of all nations”.** Added that the Greek Old Testament already read “the choice things of all nations”, that Wesley’s hymn keeps the older Christian reading, true of Christ but probably not Haggai’s meaning. Existing grammar point (singular noun, plural verb) kept.

### Exegesis and history
- **2:8.** First instalment of the promise: Darius’s decree that the costs be paid “from the royal revenue” (Ezra 6:8).
- **2:9, “this house”.** Haggai treats the temple as one house through its stages (“this house in its former glory”, v. 3), so Herod’s remodelling does not make it another house: this grounds the note’s claim that Christ in Herod’s temple fulfils the promise.

### Other views
- **Introduction, “Did the promise to Zerubbabel fail?”** The disappointed-hope view was a single sentence. Now at its strongest (the promise names Zerubbabel, ties it to the overthrow of thrones, uses royal words, and he soon disappears), answered with the existing Jeremiah 22:24 reversal and the point that a signet is a seal and pledge, not a crown. Agrees with the Jeremiah 22 and Zechariah notes.
- **2:10–14 box** (who is “this people”?) checked: strongest case given; agrees; left alone.

### Checked and left alone
- “LORD of hosts” fourteen times; new moon (Numbers 28:11); “paneled/covered”; *ḥareb*/*ḥoreb*; the dew; “I am with you” two words in Hebrew; *malʾak*; the Booths date and 1 Kings 8:2; the purity rulings (Leviticus 6:27; Numbers 19:22); Amos 4:6–11 refrain five times; Kislev; “onward/backward”; 536 BC foundation and the 520 refounding; 1 Chronicles 3:17–19 and Pedaiah; Jeremiah 22:30 and Joseph’s legal line; Brickman and Campbell (1971).
- Dates (538, 522 Darius, 520, sixteen and eighteen years, 516/515) agree with the Ezra and Zechariah notes.
- Positions: “Giving and tithing” (1:5–6 [4]: no prosperity formula; priority, not investment) and “A rebuilt temple” (no future temple expected; the church is God’s temple, 1:2–4 [7]) agree. No Keller lines; N. T. Wright not named.

## For Garry
- No position change is needed. None of the three books is cited in positions.json; the notes agree with “Justification by faith alone”, “The New Perspective”, “Isaiah’s authorship”, “Israel today”, “All Israel will be saved”, “Old Testament kingdom prophecies”, “Giving and tithing” and “A rebuilt temple”.
- The chapter 1 theology fields of all three books still use hyphens in verse ranges (“vv. 2-4”) and straight quotes in places (“the time has not yet come”). Left alone as outside this review; a mechanical pass could fix them.
