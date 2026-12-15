# Genesis 26–50: scholar-lens review (Wenham / Mathews / Hamilton as lens, Waltke for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/gen3.py: 28 edit operations (28 changes), BOOK='genesis'. Only chapters 26–50 are touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/gen3.raw.py: 2 asserted exact replacements in fields apply.py cannot reach (41 `examples`, 47 `examples`). It uses the same style as the other raw files (`data/genesis.json`, relative to the repo, HTML entities kept). No `note` field is changed and nothing is deleted.

Test results:
- `apply.py --dry`: ok 28 edits for genesis.
- `quotecheck.py`: 5 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sim3). Every assert passes, the JSON loads, and the changed entries (27:34–38, 33:5–11, 34:30–31, 36:40–43, 37:26–28, 48:13–16, 49:16–18, and the two examples fields) were read back in full.
- ESV wording checked with verse.py: Genesis 31:48; 33:4; 35:21; 38:14; 48:16; 49:10; Hosea 12:3, 4, 12; Jeremiah 9:4; Luke 15:20; Acts 7:12–16; Romans 9:11–13; Malachi 1:2–3; Hebrews 10:14; Leviticus 27:5; Joshua 18:1; Ezekiel 21:27; 1 Samuel 9:23–24.

The repo was not touched. Chapters 1–25 were not touched; 16:1–3, 21:30–31, 25:22–23 and 28:10–12 are only cited. Note for whoever publishes: gen1.raw.py and gen2.raw.py are already published (v4744, v4745); gen3.raw.py touches only the 41 and 47 `examples` fields.

No lens scholar (Wenham, Mathews, Hamilton, Waltke) is quoted, cited or named. Newly named, each only as the holder of a view the commentary does not take:
- 34:30–31 box: the book of Judith (9:2–4) and Jubilees (30), as the ancient Jewish writings that praised Simeon and Levi; Meir Sternberg, as a modern reader who thinks the narrator leans the brothers’ way.

## Positions and the boxes
- **36:40–43, Romans 9 (the biggest find)**: the note said Malachi’s and Paul’s “Jacob I loved, but Esau I hated” “speaks of God’s free choice of the line through which the Saviour would come”. That is the corporate reading positions.json answers (“Unconditional election”: Paul uses Jacob and Esau to answer a question about individuals), and it clashed with the 25:22–23 box and the chapter’s own theology section. Now: God’s free choice before birth, “not because of works but because of him who calls” (Romans 9:11), applied by Paul to individuals as well as nations (see 25:22–23). The point that it is not contempt for every Edomite is kept.
- **48:13–16, the angel who redeemed**: the note said flatly “He is not a created angel but God himself appearing”, while the box below it and positions.json (“The angel of the LORD”) say “best read”. Now “best read”, pointing to the box.
- **32:22–25, who is the man?**: the view now gives the text that answers the box’s own question. Hosea uses both words, one after the other: “in his manhood he strove with God. He strove with the angel and prevailed” (Hosea 12:3–4). So Hosea’s “angel” is no argument against the man being God.
- **34:30–31, were the brothers right?**: the other view is now named exactly. Judith prays to the God of her father Simeon, who gave him a sword against the strangers who defiled a virgin (Judith 9:2–4), and Jubilees makes Levi’s zeal at Shechem the reason for his priesthood (Jubilees 30). Meir Sternberg is named for the modern reading. The landing is unchanged.
- **49:8–10, Shiloh**: the town reading (“until he comes to Shiloh”) was dismissed as making “poor sense of the promise”, which is close to a straw man. It now has its strongest case: it keeps the letters as they stand and points to Israel gathering there to set up the tent of meeting (Joshua 18:1). The answer is that Judah’s leadership neither began nor ended at Shiloh, and the line goes straight on to a ruler whom the peoples obey. The messianic reading and the Jewish witnesses (Onkelos, Rashi, Sanhedrin 98b) are unchanged.
- **27:34–38, Hebrews 12:17**: the note took “no chance to repent” in one sense only. The Hebrews note gives both (Esau could not undo what was done, or could not find true repentance). Genesis now says the same, and keeps its point that the tears were for the loss, not the sin.

## New Testament and Old Testament connections
- **27:36**: the Jacob pun as the prophets heard it. “Every brother is a deceiver” (Jeremiah 9:4) uses Esau’s verb, in words that sound like “every brother is a Jacob”, and Hosea 12:3 recalls the heel.
- **42:1–5**: Stephen’s “first visit” and “second visit” (Acts 7:12–13). The second was already at 45:1–3; the first was missing.
- **32:20–21**: “accepted” was put in quotation marks and cited to Hebrews 10:14, which does not contain it. Now the verse’s own words: “by a single offering he has perfected for all time those who are being sanctified”.
- **33:4**: “The same four verbs reappear” in Luke 15:20. The ESV of Luke has three, and the Greek has three of Genesis’s four. Now “Much the same actions reappear”.
- **46:8–27, seventy-five**: the textual note gave only the Greek. It now adds that a Hebrew copy of Exodus 1:5 among the Dead Sea Scrolls also reads seventy-five, so Stephen follows a reading attested in Hebrew too.
- Checked and kept: Hebrews 11:20 (27:1–5; 28:1–5), 11:21 (47:29–31; 48:13–16), 11:22 (50:24–26); Acts 7:9–16 (30:22–24; 37; 39:1–3; 41:37–40; 45:1–3; 33:18–20 and 50:10–14 on the Shechem tomb); John 1:47, 51 (28:10–12; 35:13–15); John 4:5, 12 (29:1–3; 33:18–20; 48:21–22); Romans 9:10–13 (28:13–15; 48:17–20); Hosea 12:4, 12 (28:18–19; 29:18–20; 32:26–28); Luke 15:20 (33:4); Galatians 3:16 (26:3–5); Matthew 2:18 (35:16–20; 48:5–7).

## Word meanings and names (wordplay stated as the text’s wordplay)
- **26:30–33, Beersheba**: “means ‘well of the oath’ or ‘well of seven’” is now in line with the 21:31 fix: as at 21:30–31, the text hears both in the name.
- **30:17–21, Dinah**: “Her name shares its root with Dan … a name of justice” read a meaning off the name, which the text never explains. Now: Leah gives no reason; it sounds like Dan, “judged”, and the echo is hard to miss.
- **31:48–50, Galeed and Gilead**: “the narrator is telling Israel where the name of the whole region came from” claimed an etymology. Now: the names sound alike, and Israel would hear in the region’s name a reminder of this heap.
- **33:5–11, *kipper***: “‘appease him’ is literally ‘cover his face’, from the root … for the atoning covering of sin” read a meaning off the root (whose origin the lexicons treat as uncertain). Now “appease his face”, with the verb later used for atonement, as the note at 32:20–21 already says. The application at [12] is changed to match.
- **37:36, captain of the guard**: “literally ‘chief of the slaughterers’” is now: the word for “guard” elsewhere means a cook (1 Samuel 9:23), so the title’s first sense is uncertain; here it probably means the commander of the royal bodyguard.
- **38:12–14, Enaim**: “whose name means ‘two springs’ or ‘eyes’” is now: probably “two springs”, and it sounds like “eyes”; “the entrance to Enaim” can be heard as “the opening of the eyes”.
- **48:13–16, *wayyidgu***: “a rare verb related to the word for fish: let them teem like fish” is now: a verb found only here that sounds like the word for fish; many hear in it “let them teem like fish”.
- **49:16–18, Dan**: “Dan means ‘judged’ or ‘vindicated’” is now the text’s wordplay, “Dan shall judge” (*dan yadin*), as the note on the verse and 30:6 already put it.
- Checked and kept: Esek, Sitnah, Rehoboth (ESV notes), Shibah, Reuben, Simeon, Levi, Judah, Dan, Naphtali, Gad, Asher, Issachar, Zebulun, Joseph, Benjamin and Ben-oni (all “sounds like”, the text’s own explanations), Bethel, El-bethel, Allon-bacuth, Mahanaim, Peniel and Penuel, Succoth, Mizpah, Abel-mizraim, Perez and Zerah (hedged), Israel (32:28, the Uncertain wording paragraph already hedged and correct), the *sullam* (28:12), Abrek (41:43), Zaphenath-paneah (41:45, “uncertain”), Potiphar (39:1, “probably”), El Shaddai (35:9–12), Shiloh, the *ketonet passim* (37:3).

## Overconfident claims about ancient background
- **37:26–28, twenty shekels**: “about the going price for a young slave at the time” is now exact: it matches the value of a slave in the laws of Hammurabi and other documents of the early second millennium BC, with prices higher later. Leviticus 27:5 and Exodus 21:32 are kept.
- **30:3–5, Bilhah**: “Ancient marriage contracts show … the child would count as hers. It was legal and customary” is brought into line with the 16:1–3 fix: similar arrangements are recorded, the child could be counted as hers, and it was accepted in that world.
- **41 (Then/Now box)**: “a Semitic outsider made vizier” is now “raised to second place in the land (whether his office was that of the vizier is debated)”.
- **47 (Then/Now box)**: “the crown owned most of the land, the temples held theirs exempt” is now “in principle the land belonged to the king, the temples held great estates of their own”.
- **35:1–4, earrings**: “Earrings were often worn as charms” is now hedged and tied to the text: handed over with the foreign gods, these earrings were probably charms linked with them.
- **35:21–22, the tower of Eder**: “near Bethlehem” is now: its site is not known; tradition places it near Bethlehem.
- **39:19–20**: “An accused slave would normally have been executed” is now “might well have expected death”.
- **29:1–3**: “over four hundred miles from Beersheba” disagreed with 24:10 and 28:10 (“some five hundred miles”). Now consistent.
- Kept, because they are accurate and hedged: the Philistines in Gerar (26:1–2), the household gods and the abandoned Nuzi theory (31:19–21), Hammurabi on the shepherd’s losses (31:36–40), the Amarna letters’ sevenfold bow (33:1–3), Egyptian dream books and the *hartummim* (40:5–8; 41:8), shaving (41:14), the gold chain (41:42), Pharaoh unnamed and the Hyksos question (41:1–7), Goshen (45:9–13), the 110-year ideal (47:7–10; 50:22–23), the textual notes on 47:21 and 47:31, embalming and the seventy days (50:1–3), the Shechem tomb in Acts 7:16 (33:18–20; 50:10–14), the chronology of Isaac’s and Jacob’s ages (27:1–4; 35:27–29).

## House rules
- **35:21–22, Bilhah**: the note rightly said the shame was Reuben’s, not hers, but gave no word to anyone so used today. Added: get to safety, tell someone you trust, and report it to the police. Dinah (34:1–4), Joseph (39:10–12, 13–18), the counselling notes (41:50–52; 50:1–3) and the forgiveness notes (33:5–11; 45:4–8, 14–15; 50:18–21) already follow the rules.
- **35:23–26**: “summarizes” is now “summarises”.
- Keller at 29:21–25 is in the required form. N. T. Wright is not named in 26–50.

## Checked and left alone
- The differ-box audit fixes are all in place and kept: 26:3–5 (treasury of merit named, “Others take v. 5…” folded into the question); 28:20–22 (the tithe cut to a pointer to 14:19–20); 31:10–13 (cut to two sentences, pointing to 16:7–9); 32:22–25 (points to 16:7–9); 45:4–8 (cut, pointing to 50:18–21); 48:13–16 (the other view cut to one sentence). No box was cut or retitled.
- Every box agrees with positions.json: merit (26:3–5), Jacob’s vow (28:20–22), the sticks (30:37–40), the angel of the LORD (31:10–13; 32:22–25; 48:13–16), Jacob and Esau (33:12–15), Simeon and Levi (34:30–31), authorship (36:31–39, “Other authorship”), Joseph as a type (37:36, “Interpretation”), contraception (38:6–11, “Family planning”), dreams today (40:9–13, “New revelation”), Joseph’s harshness (42:14–17), divination (44:1–5), God and evil (45:4–8; 50:18–21, “Sovereignty and providence”), Joseph’s policy (47:20–26).
- Marriage: polygamy is recorded, not approved (29:29–30; 30:9–13), in line with “Marriage”. Sexual ethics in 34, 38 and 39 agree with the positions. No conquest-style judgment arises in 26–50.

## For Garry
- No position change is needed.
- The 34:30–31 box now names Judith and Jubilees (as ancient Jewish writings, not Scripture) and Meir Sternberg, each only as holding a view the commentary does not take. If you would rather not cite the Apocrypha and Jubilees by name, the box reads as before with that clause removed.
- 36:40–43 is a real correction: the note had slipped into the corporate reading of Romans 9 that positions.json rejects. It now agrees with the 25:22–23 box.
