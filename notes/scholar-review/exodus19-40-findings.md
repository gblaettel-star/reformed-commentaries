# Exodus 19–40: scholar-lens review (Stuart / Alexander / Mackay as lens, Childs for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/exo2.py: 35 edit operations (35 changes), BOOK='exodus'. Only chapters 19–40 are touched; the book introduction (chapter '0') and chapters 1–18 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/exo2.raw.py: 2 asserted exact replacements in fields apply.py cannot reach (the chapter 19 `overview` and the 19:1–4 `note`). Same style as the earlier raw files (`data/exodus.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 35 edits for exodus.
- `quotecheck.py`: 40 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simexo2). Every assert passes, the JSON loads, chapter '0' is unchanged, only chapters 19–21, 23–26 and 28–34 differ, and the changed entries were read back.
- ESV wording checked with verse.py: Exodus 19:1, 5, 13; 20:2; 21:17, 26, 30; 23:20; 24:7; 26:19; 32:4; 33:2, 14, 15, 20; 34:34; 38:27; Leviticus 14:4; 16:21, 27; 18:5; 24:22; Numbers 19:6, 18; Deuteronomy 5:4, 5, 22; 9:19; 33:2; 1 Kings 12:28, 32; Psalm 68:17; 106:19–20; Isaiah 53:2; 63:9; Jeremiah 31:32–33; Ezekiel 20:12–13; 36:26; Mark 7:10; John 1:14, 17, 18; 14:2; Acts 7:38, 41, 44, 48, 53; Romans 1:23; 9:4; 1 Corinthians 8:10; 10:2–4, 7, 14; 2 Corinthians 3:3, 14–17; Galatians 3:12, 17, 19, 21; Hebrews 2:2; 8:13; 9:5, 18, 19; 12:20, 21; 13:11–12; James 2:10–11; 1 Peter 1:2; 2:9, 10; Revelation 1:6; 21:12, 14.

The repo was not touched. No lens scholar (Stuart, Alexander, Mackay, Childs) is quoted, cited or named. Newly named, only as holders of views: the Westminster Confession (7.5–6), Calvin and the Presbyterian tradition (Sinai as an administration of the covenant of grace, as positions.json names them); Meredith Kline (each tablet a full duplicate copy, as in treaties of the time). The ancient law collections are cited by section: Hammurabi §§196–199, 250–252; the Laws of Eshnunna §§53–55.

## Positions and the boxes
- **19:5–6, the covenant at Sinai (the biggest gap)**: positions.json lists Exodus 19–24 as where this question is treated, but no box in Exodus discussed it. New box: the Westminster view at its strongest (one covenant of grace in another administration; Sinai opens with redemption, provides sacrifice, and Paul counts “the covenants” and “the giving of the law” among Israel’s privileges, Romans 9:4; Paul attacks the law misused), the covenant-of-works view in a clause, then the commentary’s view in positions.json’s terms: given in grace to the redeemed, not itself the covenant of grace, a national covenant under Leviticus 18:5 whose “if” is real, serving the promise it did not annul (Galatians 3:17), Jeremiah 31:32, 1689 7.3.
- **23:20–22, the angel with God’s name**: the view said flatly “He is not a created angel but…”, while positions.json (“The angel of the LORD”) and the Genesis fixes say “best read”. Now “best read”. The other view’s own argument from 33:2–3 was left unanswered; now answered: in 33:2–3 the terms have changed (an angel instead of God going up among them), Moses refuses that offer (33:15), God promises “My presence will go with you” (33:14), and Isaiah calls Israel’s guide “the angel of his presence” (Isaiah 63:9). Pointer to 3:2–3 added, as the differ-box audit suggested.
- **32:15–18, two tablets**: the note drew “nothing for anyone to add” (Deuteronomy 4:2) from the writing on both sides, which the text does not say. Now: the usual view (the commandments divided between the tablets) and the duplicate-copy view (Meredith Kline), with both copies laid in the ark. Neither is pressed.
- Checked and agreeing with positions.json: the numbering box (20:3–6), images of Christ (20:3–6, “no image of Christ in worship or as an aid to prayer”, no position on teaching pictures), the days of creation and the Sabbath (20:9–11, the full box; 31:12–18 and 35:1–3 point to it and name the departure from 1689 22.7–8), “he shall be avenged” (21:18–27), Exodus 21:22–25 as premature birth (“Abortion”), the conquest (23:23–26), the book of life (32:30–35, “Perseverance”), the threefold division of the law (20:1–2, “The law”), slavery (21:1–11, “Slavery”, with 21:16), capital punishment (21:12–17), and the large numbers (38:21–31, “The exodus”).

## New Testament use, explained in both settings
- **19:5–6, 1 Peter 2:9**: Peter follows the Greek “royal priesthood” and writes to those who “once were not a people” (1 Peter 2:10); Revelation 1:6 added.
- **19:16–20, the law given through angels**: new paragraph on Acts 7:38, 53, Galatians 3:19 and Hebrews 2:2, with the Old Testament background (Deuteronomy 33:2; Psalm 68:17) and each writer’s own use.
- **19:21–25, Hebrews 12:20–21**: the stoning of a beast is the boundary of 19:13; Moses’ “I tremble with fear” is not in Exodus 19 and most likely echoes Deuteronomy 9:19 (the same words in the Greek), after the calf.
- **20:13–14, James 2:11**: the two commandments set side by side to show the law is one, in James’s setting of partiality.
- **21:12–17, Mark 7:10**: Jesus quotes v. 17 with the fifth commandment; the note had only Mark 7:9–13 in general terms.
- **24:1–8, Hebrews 9:19**: the details Hebrews adds (calves and goats, water, scarlet wool, hyssop, the book sprinkled) are explained from the law’s cleansing rites (Leviticus 14; Numbers 19) or tradition. **1 Peter 1:2** added as a likely echo of obedience and sprinkling.
- **25:1–9, Acts 7:44, 48**: Stephen on the pattern and on the God who does not dwell in houses made by hands.
- **25:10–22, Hebrews 9:5**: the same word for the lid, and Hebrews’ own restraint (“Of these things we cannot now speak in detail”) as the guide for tabernacle typology.
- **29:10–18, Hebrews 13:11**: Hebrews speaks of sin offerings whose blood was taken into the holy place (Leviticus 16:27); the ordination bull is the same rule, not the detail Hebrews cites. Now said exactly.
- **31:12–18**: Ezekiel 20:12–13 (the Sabbath as the sign that the LORD sanctifies); 2 Corinthians 3:3 (tablets of stone and tablets of human hearts).
- **32:1–6**: Acts 7:41 (“rejoicing in the works of their hands”) tied to Acts 7:48; 1 Corinthians 10:7 explained in its setting (baptism and the Supper did not make the Corinthians safe at idol feasts; Israel too was baptised into Moses and fell); Jeroboam’s calves with Aaron’s words (1 Kings 12:28, 32), Psalm 106:20 and Romans 1:23.
- **33:7–11, Hebrews 13:13**: “Hebrews turns the tent outside the camp round” claimed an allusion Hebrews does not make; its picture is the sin offering (13:11). Now said so, keeping the fit with this scene.
- **34:1–9, John 1:17–18**: added beside the existing John 1:14 (“grace and truth”), with the note that John does not set grace against law.
- **34:29–35, 2 Corinthians 3:14–17**: Paul’s reading of 34:34 (“he would remove the veil”) in “when one turns to the Lord, the veil is removed”.
- **23:20–22, John 14:2–3**: “the same words” is now “similar words”.
- Checked and kept: Matthew 5:21–22, 27–28 (20:13–14), 5:38–39 (21:18–27); Romans 7:7 (20:15–17), 13:9 (20:1–2), 3:25 (25:10–22; 37:1–9), 9:15–16 (33:18–23); Hebrews 8:5 (25:1–9), 9:18–22 (24:1–8), 10:19–20 (26:31–37), 12:18–24, 29 (19:21–25; 24:12–18); 2 Corinthians 3:7–18 (34:29–35); Mark 14:24 (24:1–8); John 1:14 (29:38–46; 36:8–19; 40:34–38); Acts 7:40 (32:1–6), 23:5 (22:28–31); Matthew 11:10 (23:20–22); Matthew 17:24–27 and 1 Peter 1:18–19 (30:11–16); Romans 9:3 (32:30–35); Luke 19:8 (22:1–8).

## Ancient Near Eastern background, stated exactly
- **20:1–2, the treaty form**: added and stated exactly: the likeness to the Hittite treaties of the fourteenth and thirteenth centuries BC (self-naming, history, terms) is real but partial; the other features (the document laid up, witnesses, blessings and curses) appear elsewhere and most fully in Deuteronomy. The argument does not depend on it.
- **21:18–27, eye for eye**: Hammurabi’s laws applied the talion by class (§§196–199); Israel has one rule for all (Leviticus 24:22), and a slave’s eye wins his freedom (21:26).
- **21:28–32, the goring ox**: the Laws of Eshnunna (§§53–55) and Hammurabi (§§250–252) treat the same case; there the warned owner pays silver and the ox lives; here the ox is stoned and the owner’s life is forfeit unless a ransom is laid on him (21:30).
- **21:33–36**: the rule for two oxen stands almost exactly in the Laws of Eshnunna (§53).
- Kept, because accurate and hedged: Hammurabi §§116, 210, 230 (21:31); the Canaanite reading of the kid in its mother’s milk “now read differently” (23:19); the Hittites of Canaan (23:23); the Apis bull and gods standing on bulls (32:4).

## Tabernacle typology (positions.json, “Interpretation”: firm where the New Testament draws the line, fair inference offered as such, detail as speculation)
- **26:1–14**: the drab outside and Isaiah 53:2 is now labelled an illustration, not a stated meaning.
- **26:15–30**: the acacia frames: the old claim that acacia pictures Christ’s humanity is named as going beyond the text; the picture is kept as an illustration, tied to the gold and the ransom silver the text does name (26:19; 38:27).
- **28:15–30**: “The names that Aaron carried … reappear as the foundations” was inexact: the stones reappear; the tribes’ names are on the gates and the apostles’ on the foundations (Revelation 21:12, 14). Corrected.
- **29:10–18**: the laying on of hands was stated as certainly “identification”; its meaning is debated (ownership or identification), and the note now says so, keeping Leviticus 16:21.
- Kept as already hedged or grounded: the mercy seat and Romans 3:25; the veil and Hebrews 10:20; the gate and John 10:9 (with “a fair echo, not a stated meaning” at 27:9–19); the lampstand and Eden (“many have seen”); the almond wordplay; the oil and the Spirit; the metals graded by nearness.

## Word claims and facts
- **34:6–7**: “three words for wrongdoing, crookedness, rebellion and failure” read meanings off roots; now “three of the Old Testament’s main words for wrongdoing, guilt, rebellion and sin”.
- **19:1, the arrival at Sinai**: the commentary said “some six or seven weeks”, but the chapter overview and note said “about two months”. All three now agree (raw file). 19:1 is “the third new moon”.
- **30:11–16**: “as David found (2 Samuel 24)” implied the missing ransom caused David’s plague; that chapter does not say. Now stated honestly.
- **30:34–38**: a double space removed.
- Checked and kept: *segullah* (19:5), *yobel* (19:13), *shav’* and “lift up” (20:7), “before my face” (20:3), *ratsach* (20:13), *naqam* (21:20), *ʿed ḥamas* (23:1), *ha’adon* (23:17), *mal’ak* (23:20), *shakan*/*mishkan* (24:16), *kapporet* and *hilastērion* (25:17, hedged), “bread of the face” (25:30), *shaqed* (wordplay), *tahash* (26:14), “fill the hand” (28:41; 29:9; 32:29), *tenuphah* (29:24; 35:22), *ʿēdût* (31:18), “long of nostrils” and *hesed* (34:6), the horn-verb (34:29), *skēnoō* (40:34). The *kabed*/*kabod* “weight” notes (20:12; 40:34) follow the root’s attested sense and are left; see “For Garry”.

## House rules
- Keller at 33:12–17 is in the required form. N. T. Wright is not named in 19–40.
- Abuse (20:12) tells the harmed to tell someone who can protect, or the police, and to seek safety; suicide and grief (20:13–14) send to a friend, pastor or doctor and emergency services. Both kept.
- British spelling, curly quotes and en dashes throughout the new text.

## Checked and left alone
- The differ-box audit fixes are in place: 20:9–11 is the full Sabbath box with the Colossians 2:16 answer; 31:12–18 is short and answers “a covenant forever”; 32:30–35 names the Arminian view and points to Numbers 14:34–35.
- The 21:22–25 box keeps positions.json’s premature-birth reading; the miscarriage reading is fairly put. The “ritual decalogue” (34:28) is answered from 34:1 and Deuteronomy 10:4.

## For Garry
- No position change is needed. The new 19:5–6 box simply brings positions.json’s “The covenant at Sinai” into Exodus, where positions.json already says it is treated.
- The 32:15–18 note now names Meredith Kline for the duplicate-tablets view. If you would rather keep the section heads “First Table” and “Second Table” in chapter 20 unqualified, nothing there was changed; the note only gives both readings.
- Optional, not done: 20:12 (“the Hebrew verb for honour elsewhere means to be heavy: give your parents weight”) and 40:34 (*kabod* “carries the idea of weight”) lean on the root. The link is real and widely made, so I left them; a word of hedging (“comes from the root for being heavy”) would make them safe beyond doubt.
- Another agent is editing Exodus 1–18 and the introduction in the same data file. My edits are anchored to paragraphs in 19–40 and the raw file touches only the chapter 19 overview and the 19:1–4 note, so the two should apply in either order.
