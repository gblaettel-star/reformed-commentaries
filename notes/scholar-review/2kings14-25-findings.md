# 2 Kings 14–25: scholar-lens review (Provan / House / Wiseman / Davis as lens)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/2ki2.py: 29 edit operations (25 changes; the 14:25, 18:13 and 20:20–21 fixes take more than one operation), BOOK='2kings'. Only chapters 14–25 are touched; the introduction (chapter '0') and chapters 1–13 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/2ki2.raw.py: 3 asserted exact replacements in fields apply.py cannot reach (chapter 14 `theology`, chapter 20 `overview`, chapter 20 `theology`). Same style as the earlier raw files (`data/2kings.json`, relative to the repo). The new raw text has no apostrophes, so it does not mix quote styles in the theology fields, which use straight ones. Nothing is deleted.

Test results:
- `apply.py --dry`: ok 29 edits for 2kings.
- `quotecheck.py`: 7 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sim2ki2). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 14–23 and 25, the chapter 14 and 20 theology, and the chapter 20 overview. Chapter 24 has no edits. Chapter '0' and chapters 1–13 are unchanged. No straight quotes in the new verse-note text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Numbers 23:19; Deuteronomy 12:5; 31:9; 2 Samuel 24:15; 2 Kings 15:19; 16:2; 17:6; 18:1, 2, 4, 10, 13, 22; 19:9, 35–37; 20:6, 11, 18, 20; 21:1; 22:11, 13; 23:3, 21; 25:8; 1 Chronicles 5:26; 2 Chronicles 32:24, 30, 31; 33:11, 13, 19; Isaiah 37:9; 38:8; Jeremiah 3:10; 18:8; 52:12, 20, 29; Jonah 1:1; 3:3, 4; Matthew 1:11.

The repo was not touched. No lens scholar (Provan, House, Wiseman, Davis) is quoted, cited or named. Named holders of other views: Edwin Thiele (chronology; already named in the 15:8–31 note), Gregory Boyd (open theism; positions.json names him as a holder of the view) and W. M. L. de Wette (the Josiah-lawbook view; the same words as the Deuteronomy 31:9–13 box).

## Chronology of the kings: co-regencies without overstating (14, 16, 18, 20, 21)
- **16:2 and 18:2, Ahaz a father at eleven? (logic fix, two notes).** Both notes said Ahaz’s sixteen years “count from an earlier start” because he reigned with Jotham. That does not solve the sum (20 + 16, and Hezekiah 25 at his accession). Now: many solve it by different starting points: Ahaz was twenty when he began to share the throne, and his sixteen years count from his sole reign, so he was older than the bare sums suggest. A copying slip is also possible; “the figures are difficult” is kept.
- **18:1, 9–10, 13, Hezekiah’s dates (overstatement).** “Hezekiah most likely reigned with Ahaz from about 729 BC” was stated as the settled answer. Now it is “one widely held answer”, with the honest note that Edwin Thiele, whose scheme the notes mostly follow, did not accept it: he thought the synchronisms in vv. 1 and 9–10 were reckoned later by someone who misjudged the overlapping reigns. The commentary lands on the co-regency because it takes the verses as they stand (positions.json, “Text and canon: smaller verdicts”).
- **14:23, Jeroboam II’s co-regency.** “Only so do 15:1 and 15:8… fit together” → “that is how most chronologists, following Edwin Thiele, fit together…”.
- **Manasseh’s birth (internal clash, 20 and 21).** The 21:1 note says Manasseh’s fifty-five years most likely include about ten as co-regent. But chapter 20 said four times, as fact, that he was born within the fifteen added years and that Hezekiah “has no sons yet”. On the co-regency his age of twelve counts from about 697 BC, so he was born before the illness. Now:
  - 20:2–3: no son is named at this point; if Manasseh’s age counts from his father’s death, he was not yet born, and the line “might” end in that room;
  - 20:16–18: “the wording insists, because he has no sons yet” → the wording presses it home: descendants of his own body, though the sentence fell generations later (Daniel 1:3);
  - 20:20–21: the summary line and the arithmetic are now conditional (“If that is counted from his father’s death… if, as many chronologists think, he first reigned some years beside his father…”); “fathered the worst king” → “raised”;
  - 21:1–9: the co-regency note now states its consequence for Manasseh’s age, and says the figures allow either reckoning;
  - chapter 20 overview and theology (raw): “born within/inside the added years” → “grew up within the added years”, with the condition.
  The point the notes draw (a good king’s added years, Babylon, the worst king) is kept, and “Scripture does not say those years were a mistake” stays.

## Jonah (14:25)
- **Nineveh was not yet Assyria’s capital.** In Jonah’s day the royal seat was Calah; Nineveh became the capital under Sennacherib. “Nineveh, capital of the empire” → “Nineveh, ‘an exceedingly great city’ (Jonah 3:3) of the empire”; the chapter 14 theology (raw) likewise → “the great city of the empire”.
- **Jonah as history (positions.json, “History in the Old Testament”).** Added: this verse is one reason to read the book of Jonah as history: its prophet is a real man with a father, a home town and a ministry dated to Jeroboam II (see Jonah 1:1–3).

## Assyria and the fall of Samaria (15, 17)
- **15:19, Pul.** Added the evidence that Pul is Tiglath-pileser III: Babylonian lists call him Pulu, and 1 Chronicles 5:26 sets both names side by side with a single verb (“and he took them into exile”).
- **17:6, who took Samaria.** Added: the Babylonian Chronicle credits Shalmaneser with ravaging a city most identify as Samaria; Sargon, who crushed a revolt there in 720 BC, boasts of the deportations; verse 6 says only “the king of Assyria”, which fits both.
- The sermon of 17:7–23 and the Samaritans of 17:24–41 (with John 4) are well judged, already balanced on the Samaritans’ own account (the differ-box fix of 2026 made it a plain paragraph). Kept.

## Sennacherib and the deliverance (18–19)
- **18:13, the Taylor Prism and Lachish.** “Sennacherib’s own account” now names it: clay prisms such as the Taylor Prism in the British Museum. The prism figures were already exact (forty-six cities, 200,150 people rounded to “two hundred thousand”, “like a bird in a cage”, thirty talents of gold and eight hundred of silver). Added: at Lachish excavators have uncovered the Assyrian siege ramp.
- **19:9, Tirhakah (other view).** The note stated as fact that he led the army as a prince in 701. Now “most likely”, with the older two-campaign theory given fairly (he seemed too young in 701, so a second campaign years later was proposed) and why most now set it aside (later study put him at about twenty in 701; the surviving Assyrian records mention no second campaign).
- **19:35, the 185,000.** Added: if the means was a sudden plague (compare 2 Samuel 24:15–16), it is no less the LORD’s act: the night, the place and the scale were his. The note on *elef* as a military unit is kept.
- **19:37, Adrammelech.** Added: an Assyrian letter names the plotter as Arda-Mulissu, a son of Sennacherib, and many take Adrammelech as a Hebrew form of that name. The Babylonian Chronicle sentence (681 BC) is kept.

## Hezekiah’s illness, the sign and the tunnel (20)
- **20:1–6, did God change his mind? (strongest case, positions.json).** The note gave the commentary’s answer with a weak proof text (James 5:16) and no other view. Now the open theist reading (Gregory Boyd) is given at its strongest: the order of the verses, and prayer as a real conversation. Then the commentary’s view in the terms of positions.json (“Love and wrath”; “Sovereignty and providence”): God is not “a son of man, that he should change his mind” (Numbers 23:19); he had said in advance that he relents (Jeremiah 18:8); the unconditioned verdict is like Jonah’s “forty days”; his purpose included the prayer as the means, so the prayer was real and mattered. Not labelled as a box: the full box on God’s relenting belongs elsewhere.
- **20:11, the shadow.** Added Isaiah’s wording (“the sun turned back on the dial”, Isaiah 38:8) and Chronicles’ “the sign that had been done in the land”, which the Babylonian envoys came to ask about (2 Chronicles 32:31): news of it travelled, but the words point to something done in Judah. This supports the note’s own cautious reading.
- **20:11, “dial”.** The textual note said only older versions such as the KJV have “the dial of Ahaz”. The ESV itself has it in Isaiah 38:8; now said.
- **20:20, Hezekiah’s tunnel and the Siloam inscription, stated exactly.** Added: cut into the rock near the Siloam end; the two crews heard each other’s voices and cut towards each other; the length given as 1,200 cubits (the tunnel winds about a third of a mile); it names no king, so the link with Hezekiah rests on these verses, 2 Chronicles 32:30 and the script. The inscription’s words are paraphrased, not quoted.

## Manasseh: the silence of Kings handled fairly (21)
- **21:17–18.** The note said the two books “do different jobs”, which is right but did not meet the critical case. Added the doubters’ case (Kings is silent; Chronicles likes to show sin punished and repentance rewarded) and the answer: silence is not denial; Assyrian records list Manasseh among the vassals of Esarhaddon and Ashurbanipal, and tell of Necho of Egypt taken to Nineveh in chains and sent back to rule. Also: the “Prayer of Manasseh” in the Apocrypha is a later composition, not Scripture.
- Kept: the 21:16 note on the Isaiah tradition (“not Scripture and should not be preached as if it were”), forgiveness and consequences (23:26; 24:4).

## Josiah and the lawbook (22–23)
- **22:8–13, was Deuteronomy written in Josiah’s day? (consistency and strongest case).** Brought into line with the Deuteronomy introduction and the 31:9–13 box: “Many scholars, following W. M. L. de Wette (1805)”; their case “is not weak”, now with 23:21 (“as it is written in this Book of the Covenant”). The answer is sharpened:
  - priest, secretary, king and prophetess recognised the book at once;
  - Josiah grieved “because our fathers have not obeyed the words of this book” (v. 13), which assumes a book older than his fathers;
  - the demand for one altar was not new: Hezekiah had already said, “You shall worship before this altar in Jerusalem” (18:22).
  The landing matches positions.json (“Other authorship”: the substance is Moses’ own), with Deuteronomy 31:9 and a pointer to the Deuteronomy introduction and the 31:9–13 box. It stays a plain question paragraph, not a second full box (one full box per debate).
- **23:26, Jeremiah 3:10.** “For them it was outward show” → “for most of them”: the text says “all the people joined in the covenant” (23:3), and the note should not claim more than Jeremiah does.
- Kept: Huldah (agrees with “Women in ministry”), the Bethel prophecy and the critical view of 1 Kings 13:2, the treatment of *kemarim* and the priests of v. 9, Gehenna.

## The fall of Jerusalem and Jehoiachin (24–25)
- **25:1–8, 586 or 587.** Added why the year is debated: the Babylonian Chronicle, which fixes the first capture to the day (24:12, March 597 BC), survives only to 594 BC, so the date of the fall has to be worked out from the biblical dates, and the answer turns on how Judah’s and Babylon’s years are matched. Agrees with the introduction (“586 BC (587 on some reckonings)”).
- **25:29–30, the ration tablets, stated exactly.** “They come from earlier in his captivity, but show the arrangement was real” overstated what the tablets show. Now: one is dated to Nebuchadnezzar’s thirteenth year, 592 BC, more than thirty years before the release, so they do not record this scene; they show a captive king of Judah and his sons fed from the Babylonian king’s stores, the kind of arrangement the ending assumes.
- **25:27–30 and Matthew 1:11–12.** Added that Matthew passes over Jehoiakim between Josiah and Jechoniah, as genealogies often do (“father” can mean forefather), and that his three fourteens are arranged to be remembered and to make a point, not to list every generation.
- Kept: the Babylonian Chronicle on 597 BC (24:12), 601 BC and the rebellion (24:1), Jehoiakim’s end, Jeremiah 22:30 and the signet ring, Zedekiah’s two prophecies, the Noth / von Rad box on the ending (agrees with positions.json on David’s throne and Christ’s present reign).

## Checked and kept
- Word claims: *dabaq* (18:6), *hevel* (17:15), Nehushtan as a wordplay (18:4), *naʿar* “lads” (19:6), *herem* (19:11), *kemarim* (23:5), “holy ones” (23:7), “chief of the slaughterers” (25:8), name meanings (Eliakim / Jehoiakim, Hephzibah, Jedidah, Amel-Marduk) all follow the lexicons; none is read off a word’s parts.
- Dates and figures checked: Samaria 722 BC; Hoshea and Tiglath-pileser’s annals; Ahaz’s tribute (“Jehoahaz of Judah”); 701 BC; Sennacherib’s murder 681 BC; Josiah at Megiddo 609 BC; 597 BC (2 Adar); Jehoiachin’s release 561 BC; Menahem’s arithmetic (60,000 men at fifty shekels).
- Application stays with the text (Nehushtan, the Rabshakeh’s offer, “peace in my days”, Jehoiachin’s daily allowance). Abuse and counselling do not arise in these chapters.

## For Garry
- No position change needed. One possible addition, not made: positions.json has no entry on the chronology of the kings (Thiele and the co-regencies). The notes now treat it consistently (co-regencies as the usual solution, stated as such, with the Hezekiah synchronisms honestly marked as disputed); an entry is only needed if you want a single place to point to.
