# Joshua 13–24: scholar-lens review (Howard / Woudstra / Hess / Davis as lens, Younger for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/jos2.py: 26 edit operations, BOOK='joshua'. Only chapters 13–24 are touched; the book introduction (chapter '0') and chapters 1–12 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/jos2.raw.py: 7 string replacements in data/joshua.json, for fields apply.py cannot reach (13 theology; 18 overview, reflection, section heading, section overview and section theology; 20 overview). Each asserts its old text occurs exactly once. Run it from the repo root after apply.py.

Test results:
- `apply.py --dry`: ok 26 edits for joshua.
- `quotecheck.py`: 38 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simjos2). The JSON loads; chapter '0' and chapters 1–12 are unchanged; only chapters 13–24 differ (verseByVerse in all twelve; also 13 theology, 18 overview and reflection, 20 overview). No straight quotes in the new text. Changed entries were read back for flow (21:43–45, 24:29–33, 18:11–28 and 19:49–51 adjusted after reading).
- ESV wording checked with verse.py: Joshua 7:1; 11:23; 13:13, 22; 14:15; 15:13; 17:3, 12–13; 18:28; 19:50; 21:11–12, 44–45; 22:16, 20; 23:5, 14; 24:1–3, 11, 20, 22, 25–26, 32; Genesis 33:19; 35:2, 4; 48:22; 50:13, 25; Exodus 23:29–30; Numbers 26:7, 14, 18, 34, 37, 41, 50; 36:6, 10–12; Deuteronomy 7:1, 6, 22; 18:10; 30:6, 19; Judges 1:28–29; 2:20–22; 3:3; 9:6; 11:13, 15; 1 Samuel 9:21; 1 Kings 2:2; Psalm 68:27; 95:7–8, 11; John 4:5, 12; 15:16; Acts 7:15–16; 13:17, 19, 23, 38; Hebrews 4:3, 7–9, 11; 6:18; 11:13, 22.

The repo was not touched. No lens scholar (Howard, Woudstra, Hess, Davis) or Younger is quoted, cited or named. The treaty-form paragraph speaks of “some scholars” without names. Newly named, as facts only: Rebecca Pippert, as the source of the Keller point already in the note.

## The big tension: “not one word had failed” (21:45) beside “much land remains” (13:1) and 15:63
- **21:43–45 [3] (strengthened)**: the note said God kept his side and Israel failed to possess, which is true but thin. It now gives three reasons from Scripture: (1) God said from the start he would drive the nations out “little by little” (Exodus 23:30; Deuteronomy 7:22), so ground still untaken was part of the plan; (2) verses 43–44 are ancient war-report summary (“Not one of all their enemies had withstood them”, v. 44, true of every army in the field), and the writer who recorded 13:1 and 15:63 did not mean every Canaanite was gone. This is Garry’s conquest decision and positions.json (“The conquest and Amalek”) applied to the land; (3) the promise to drive out the rest was conditioned on clinging to the LORD (23:12–13), and Judges 2:21 records God stopping. “What was left after Joshua was Israel’s test, not God’s failure.”
- **15:63 (new)**: points forward to 21:45 and its note.
- 13:1–7 [4]–[5] (“Was this promise kept?”, “Did Joshua take the whole land?”) already agree with the decision; left as they are.

## New Testament use, explained in both settings
- **21:44, Hebrews 4:7–9 (expanded)**: the argument in its setting: Psalm 95’s “Today” spoken through David long after Joshua (4:7), “shall not enter my rest” (Psalm 95:11), then 4:8–9 quoted whole; Joshua’s rest real but losable (23:13), pointing to God’s rest entered by faith now (4:3) and striven for (4:11). Agrees with positions.json (“The Lord’s Day”: rest found in Jesus, Hebrews 4:9). The overview’s and 24:29–33’s shorter mentions now rest on this.
- **24:9–13, Acts 13:17–19 (new paragraph)**: Paul at Pisidian Antioch retells the history with God as subject; his “seven nations” are the seven of 24:11 (Deuteronomy 7:1); Joshua’s recital ends in a call to serve, Paul’s in “a Savior, Jesus” and forgiveness (13:23, 38).
- **24:32, Acts 7:16 (rewritten)**: Stephen’s words quoted; the two Genesis purchases (Genesis 23; 33:19) and burials (50:13) set out; the compression view (most) and the unrecorded-purchase view (possible, unprovable) both stated fairly; Luke reports Stephen truly. Agrees with the Acts 7:15–16 note, to which it points.
- **24:32, Hebrews 11:22 (expanded)**: quoted whole, in its setting (Hebrews passes over Joseph’s rule and names only the bones; “died in faith, not having received the things promised”, 11:13).
- **24:32, John 4:5 (new paragraph)**: the field “an inheritance of the descendants of Joseph”; Genesis 48:22 (*shekem*, “mountain slope”, spelled as Shechem; link hedged); Jesus at Sychar beside Joseph’s field, “Are you greater than our father Jacob?” (4:12), living water, and the Messiah made known to a Samaritan.
- **20:4–6 [6] and 20 overview (graded)**: “Hebrews reaches for this picture” and “the letter to the Hebrews draws the line itself” overstated. Now: Hebrews 6:18 echoes the law’s language but does not name the cities, so the link is a fair inference following the letter’s grain. This matches the Numbers 35 and Deuteronomy 19 notes and positions.json (“Interpretation” levels), and the chapter’s own theology paragraph.
- Checked and kept: Hebrews 11:31 and Matthew 1:5 (Rahab, 23); Galatians 3:13 (19, 23); Matthew 4:13–16 and Isaiah 9:1–2 (19); Mark 10:45, John 14:2 (19); Romans 8:1, Hebrews 7:25, 9:26 (20); 2 Corinthians 1:20 (21); Matthew 22:37, Ephesians 2:13, 19, 4:4–5, Hebrews 10:12 (22); Hebrews 7:24, Matthew 28:20, Jeremiah 31:33 (23); Hebrews 3:6, John 6:37–39, Luke 14:28–30, Ezekiel 36:26–27 (24); Revelation 2:14 (13); Hebrews 6:12 (14); Luke 11:13, Matthew 7:11 (15); Romans 11:1, Philippians 3:5 (18).

## Choose this day (24:15), election and the treaty
- **24:14–15 [7], free will box (strengthened)**: the Arminian case now at its strongest (God does not mock with commands that cannot be obeyed; Deuteronomy 30:19, “Therefore choose life”). The commentary’s view stays in plain Bible words and agrees with positions.json (“Free will”: nobody forced, yet unable; “Unconditional election”): the choice is real and free; “You are not able” (v. 19); God circumcises the heart (Deuteronomy 30:6); Israel’s “you have chosen the LORD” (v. 22) answers God’s “I took your father Abraham” (v. 3), with the same verb Moses used of God’s choice (Deuteronomy 7:6); and Joshua is calling the covenant people to declare allegiance, not describing first conversion. No free-will language that clashes with positions.json; the father’s resolve sentence kept.
- **24:1–4 [5], treaty form (stated exactly)**: the Hittite treaties of the fourteenth and thirteenth centuries BC; Joshua 24’s parts mapped (preamble v. 2, history 2–13, stipulations 14–15, 23, sanction 20, witnesses 22, 27, document 26); the other view (a narrative of a ceremony, not a treaty text; the same elements at Sinai and in Deuteronomy) given without names.
- **24:1 (textual note)**: the Greek reads Shiloh in vv. 1 and 25; Shechem kept.
- **24:26–28 [5]**: the terebinth by the sanctuary linked, as “perhaps”, to Jacob’s burying of foreign gods at Shechem (Genesis 35:2, 4), the same demand as v. 23; the pillar “probably” the one of Judges 9:6 (Abimelech).

## Allotments, Caleb, the daughters, the altar, the farewell
- **18:11–28, Benjamin “the smallest tribe” (factual error, 1 apply edit in three places plus 5 raw)**: at the second census Benjamin (45,600) outnumbered Simeon, Reuben, Gad, Ephraim and Naphtali (Numbers 26). It became “the least of the tribes” only after Judges 20 (1 Samuel 9:21). Now “the tribe of Jacob’s youngest son” throughout (overview, reflection, section heading “The Youngest Son’s Tribe”, section overview and theology), and [9] explains. The correct “Simeon was already the smallest tribe” (19:1–9) is kept.
- **16:10**: the imagined deliberation (“Somebody weighed the cost…”) replaced by the text’s own evidence that it was choice, not weakness: 17:13 and Judges 1:28–29.
- **17:1–6**: the daughters’ grant now carries the condition of Numbers 36 (marriage within their father’s clan; they married cousins; the inheritance stayed in Manasseh). The Samaria ostraca note now adds that Noah and Hoglah, two daughters’ names, are district names there.
- **14:15 (new)**: Kiriath-arba named for Arba, the Anakim’s forefather (15:13); “the land had rest from war” repeats 11:23, so Caleb takes up what the war had won; Hebron later a refuge and priests’ town while its fields stay with Caleb (20:7; 21:11–12). Caleb’s notes (Kenizzite hedged, forty-five years, “It may be that the LORD will be with me”) checked and kept.
- **19:49–51**: the note said “No such command is recorded” without having quoted v. 50’s “By command of the LORD”; now explicit. “Apparently not a good one, since he had to rebuild it” was a guess; removed.
- **13:22**: the register calls Balaam “the one who practiced divination”, the forbidden diviner of Deuteronomy 18:10, not a prophet.
- **22:16**: “breach of faith” is *maʿal*, the word used of Achan (7:1); the delegation names Achan in v. 20. Explains why the altar looked like Achan over again. The altar’s location, the copy, the name Witness and the textual note checked and kept.
- **23:1–5**: the farewell placed among Moses’ (Deuteronomy 31–33), Samuel’s (1 Samuel 12) and David’s (1 Kings 2:2, “the way of all the earth”, as in v. 14).

## Positions and the boxes
- **13 theology, “Whose land, and for how long?”** (raw): it described the views and stopped at “Faithful Christians differ”. Now it lands as 1:4–5 and positions.json (“The land and the kingdom”; “Israel today”) do: fulfilled in Joshua’s day (21:43–45), pointing to the new earth; the modern state not its fulfilment; love for the Jewish people and prayer for their salvation; see 1:4–5.
- **21:43–45 box [7]–[8]**: already cut to point to 1:4–5 (josh-esth findings); agrees with positions.json. Kept.
- 16:10 [3] and 23:12–16 [8] (conquest no pattern for violence; marriage ban not racial) agree with “The conquest and Amalek”. Kept.
- The cities of refuge (20) now graded as Numbers 35 is; “Why a high priest’s death?” [5] already matched Numbers (atoning reading and amnesty reading, law silent). Kept.

## Word claims and facts
- Checked and kept: *seren* (13:3, hedged), *go’el* (20), *dabaq* “cling” (22:5; 23), *El, Elohim, YHWH* (22:22), *ḥalilah* “far be it” from the root “profane” (lexicon-based, 22:29), *ʿEd* textual note (22:34), *tsanach* (15:18, with Judges 1:14; 4:21), Kiriath-sepher (hedged), *Naphath* (17:11, hedged), *heres*/*serah* (19:50, hedged), *qesitah* (24:32), *shoterim* (23:2), *kabash* “subdue” (18:1, Genesis 1:28).
- Checked and kept: LXX gaps at 15:59 (Tekoa, Bethlehem) and 20:4–6; 21:36–37 textual note; Gath-rimmon/Bileam; 19:2–6 total and “Sheba”; 15:32 totals; Mesha and Medeba; Gehenna; Samaria ostraca; Dan’s march (about a hundred miles); Megiddo/Armageddon (hedged).
- Not changed but noted: several theology and examples fields in 13–19 still use abbreviated references with hyphens and straight apostrophes (e.g. “2 Sam. 3:3; 13:37-38”, “God's”). That is house-style tidying across the book, not a lens finding; left for a mechanical pass.

## House rules
- Keller at 24:19–22 [4] now in the house form, “Timothy Keller often pointed out that…”, with Rebecca Pippert credited after, not inserted into the formula.
- N. T. Wright not named in 13–24. Counselling and abuse do not arise.
- British spelling, curly quotes and en dashes throughout the new text. ESV quotations kept exact, including US spellings inside them (“Savior”, “labor”).

## For Garry
- No position change is needed.
- The section heading for 18:11–28 changes from “The Smallest Tribe” to “The Youngest Son’s Tribe”. It is only a display title (no link uses it), but say if you would rather a different wording.
- Another agent is editing the Joshua introduction and 1–12 in the same data file. All my apply.py anchors are in 13–24, and every raw string occurs once, in 13, 18 or 20, so the two sets should apply in either order. My new notes point into their range only by verse (7:1; 11:23; 1:4–5 “see” reference to the land box); none depends on wording they might change, though if they rename or remove the 1:4–5 box the two “see 1:4–5” pointers (13 theology; 21:43–45 [7], existing) should follow it.
