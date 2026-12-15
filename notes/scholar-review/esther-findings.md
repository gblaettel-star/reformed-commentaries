# Esther: scholar-lens review (Jobes / Baldwin / Bush / Duguid as lens; Levenson for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/est.py: 32 edit operations (28 changes; the 2:5–7 Kish note, the 2:15–18 box, the 9:5 box and the 10:3 Jeremiah note take two operations each), BOOK='esther'. Covers the introduction (chapter '0' overview) and chapters 1–7, 9 and 10. Chapter 8 was read and left alone.
- /tmp/claude-0/s/678602637162/scratchpad/lens/est.raw.py: house-style fixes in fields apply.py cannot reach. It changes straight apostrophes to curly ones and hyphens in verse ranges to en dashes (e.g. “king's” → “king’s”, “Eph 5:25-27” → “5:25–27”, “vv. 10-12” → “10–12”) in the `theology` and `examples` fields of chapters 1, 2 and 4–9 (11 fields). It also fixes the apostrophe in one verse note (1:1–4, “kings’ winter capital”). The script asserts that no straight apostrophe or hyphen range is left in those fields, and that exactly 11 fields changed. Same style as the earlier raw files (`data/esther.json`, relative to the repo). Nothing is deleted. The ESV `quote` fields and chapter `text` are not touched.

Test results:
- `apply.py --dry`: ok 32 edits for esther.
- `quotecheck.py`: 6 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/est/sim). Every assert passes and the JSON loads. Only these fields differ:
  - the introduction overview;
  - `verseByVerse` of chapters 1–7, 9 and 10;
  - `theology` of chapters 1, 4 and 6–9;
  - `examples` of chapters 1, 2, 4, 5 and 8.
- The new text has no straight quotes. Every changed paragraph was read back for flow. Two fixes came from that read-back: a stray comma in 3:1, and a repeated “enemy’s own” in 6:13.
- ESV wording checked with verse.py: Genesis 43:14; Exodus 17:14; Numbers 24:7; Deuteronomy 25:19; 1 Samuel 15:8; 16:2; Nehemiah 2:2; Esther 1:8; 2:9, 20; 3:11; 4:17; 6:3; 7:3–4; 8:6, 12; 9:2, 5, 6, 11, 13, 15, 16, 18; Isaiah 55:13; Jeremiah 29:7; 2 Corinthians 10:4.

The repo was not touched. No lens scholar (Jobes, Baldwin, Bush, Duguid, Levenson) is quoted, cited or named. None of the other views needed a named holder: “many scholars” and “others, Jewish and Christian” are used. The only names added are ancient sources: Herodotus, Josephus and Jerome.

## The king, the queen and the history question
- **Introduction, “Is Esther history?” (thin; other view at its strongest).** The old paragraph answered a one-line objection (“Greek historians name Xerxes’ queen as Amestris”) and never stated the case. Now the historical-novel view is given fairly:
  - Herodotus names Amestris as Xerxes’ wife, shows her at his side after the Greek war (the very years of Esther 2), and never mentions Vashti or Esther.
  - He also records that the king was to marry only from seven noble families (Histories 3.84).
  - Add the law no king can repeal, a decree published eleven months ahead, the 75,000 dead and the symmetrical plot.
  - The answer:
    - Herodotus himself shows Darius marrying outside those families.
    - Persian kings kept many wives.
    - Vashti may be Amestris, or Vashti and Esther may be wives the Greeks never named. The records cannot settle it.
    - The four-year gap fits the Greek campaign.
    - Much else fits Persia: the post, the seven nobles, the rule of access, and the recording of the king’s benefactors.
    - Skilful telling is no evidence against history.
  - The landing is unchanged and agrees with positions.json, “History in the Old Testament” (“Esther is a true account”).
  - Added to the canon sentence: Esther is the only book of the Hebrew Bible not found among the Dead Sea Scrolls.
- **Introduction, the dates.** “To about 474 BC (3:7)” stopped at the casting of the lot. Chapter 9 falls in Adar of the twelfth year, which is early 473 BC. Now: “to early 473 BC, the end of his twelfth year (3:7; 9:1)”.
- **1:1–4, Ahasuerus = Xerxes I, stated exactly.** “The Hebrew form of Xerxes” is now “the Hebrew spelling of the king’s Persian name, which the Greeks wrote as Xerxes”. Added that the Greek translation and Josephus call him Artaxerxes, but the Hebrew name matches Xerxes’ own, and most scholars now agree that Xerxes I is meant.
- **3:8–9.** Herodotus’ tribute figure (about 14,500 talents) belongs to Darius’ reign. The note now says so.
- **6:2–3, “Persian kings prided themselves on rewarding service” (supported).** Added Herodotus’ account of Xerxes’ scribes writing down the names of those who served well in battle, and the king’s recorded “benefactors”.

## Mordecai, Haman and the old war
- **2:5–7, Kish and Shimei (overclaim).** The note said that Shimei *was* the man who cursed David and that Mordecai “comes from the family of Israel’s first king”. But the same entry says this Kish went into exile in 597 BC. Now: these are not the same men. The family names mark Mordecai as a Benjaminite of Saul’s clan. The pointer to Haman now reads “whose name recalls the king Saul failed to destroy”.
- **3:1, Haman the Agagite (overclaim; evidence both ways).**
  - “Almost certainly of the line of Agag” is replaced by the evidence. In Scripture the name Agag belongs only to Amalek’s kings (Numbers 24:7; 1 Samuel 15:8), and Josephus calls Haman an Amalekite.
  - The other side is given too. The Greek calls him something else, and some read “Agagite” as a byword for an enemy of Israel.
  - The landing: the narrator sets Saul’s family names beside it on purpose, so “whether by blood or by type, Haman stands in Agag’s line”.
  - Made consistent elsewhere:
    - the introduction (“a name that recalls Agag”);
    - 9:6–10 (“whose name recalls Agag”, replacing “heir of Agag”);
    - the 9:5 box (“since Haman is called the Agagite”, replacing “was of the royal line of Amalek”);
    - 6:13 (the speculation that Zeresh and the advisers knew “the old war… the people of Haman’s ancestor Agag” is removed; the narrator lets them say what he never says outright).
  - Left as they were, because they were already hedged: 1:16–20 (“probably of Agag’s line”) and the 3:1 verse note (“probably a descendant”).
- **Mordecai and “Marduka”**: checked and kept. 2:5–7 already says that the name appears in Persepolis tablets “though whether any of them is our Mordecai cannot be shown”, and 10:2 says the same more briefly. Both are stated with care.
- **1:16–20.** The echo of 1 Samuel 15:28 is the narrator’s wording, not something the Persian lawyer chose. Now: he “is reported in the same words, as close in Hebrew as in English”.

## Esther: compromise or courage?
- **2:15–18 box, “How should we judge Esther?” (strongest case; landing strengthened).**
  - The critical view gains its oldest witness: the Greek additions give Esther a prayer of loathing for the pagan king’s bed, which shows how early readers felt the difficulty.
  - The commentary’s view now has a reason from the text itself: the book shows her changing. The girl who obeyed and hid (2:20) gives Mordecai his orders by 4:17, and before the king she names herself with her people (7:3–4).
  - The landing is unchanged: no heroic verdict and no harsh one, “a record, not a pattern”.
- **Introduction, “Heroes or warnings?”** “Esther hides her people and becomes a pagan king’s wife” read as if she chose it. Now: she “is taken into a pagan king’s harem and becomes his wife, keeping her people secret”. The same two points as the box are added, briefly.
- **2:8–11, hiding her identity (positions.json “Truthfulness and oaths”).** Added that her silence was not a lie: no one is said to have asked, and keeping something back is not saying what is false. The parallel is 1 Samuel 16:2, where the LORD gives Samuel one true reason for his journey and leaves the other unsaid. This agrees with the position, which treats lying as sin, and needs no appeal to its exception.
- **4:15–16, “If I perish, I perish.”** Added the shape of Jacob’s words: “If I am bereaved of my children, I am bereaved” (Genesis 43:14). It is the same Hebrew construction.

## Abuse and the king’s power over women
- **1:10–12 (house rule).** The note told a wife in an abusive marriage to “tell a pastor or another trusted believer… calling the police or emergency services if need be”. Now, as CLAUDE.md and positions.json (“Abuse”) require: abuse is never to be tolerated or hidden; seek safety at once; report the abuse to the police; tell a pastor or biblical counsellor.
- 2:1–4 (“Call it what it is”) and 2:12–14 (“For anyone who was used”, which already says to report to the police) were checked and kept. They handle the harem honestly and pastorally, and they do not blame Esther or the other girls.

## “For such a time as this” and “another place” (4:14)
- **4:14 “Uncertain wording” (other view at its strongest).** The note gave both readings of “another place” (a veiled name for God, or another human source) but argued for neither. Now it gives the case for the second:
  - “another” sets the source beside Esther, one means of rescue beside another, which sits oddly if God himself is meant;
  - the use of “the Place” for God is first found in writings later than Esther.
  - Both readings are still allowed.
  - Added the point both share: Mordecai’s certainty, that the people will be delivered and that a silent queen will not escape, can only rest on a God who keeps his promises and judges unfaithfulness.
- The rest of 4:14 was checked and kept: the prophets’ “who knows” (Joel 2:14; Jonah 3:9), Jeremiah 31:35–36, the Romans 11:1 line, the application, and 1 John 1:9.
- **4:1–2 (invented reason).** “No mourning inside, so that the king would not be troubled” gave a reason the text does not give. Now: the rule is stated as the text states it, and Nehemiah 2:2 (“Then I was very much afraid”) shows how a sad face at court was felt.

## The absence of God’s name, acrostics, and the Greek additions
- **5:3–4, new paragraph, “Is God’s name hidden here?”**
  - The claim is stated: the four Hebrew words of “let the king and Haman come today” begin with the letters YHWH, and similar patterns have been claimed elsewhere in the book.
  - It is not overclaimed: such patterns turn up by chance in any long Hebrew text, and nothing in the passage points to this one.
  - The silence is deliberate and is answered by the shape of the story.
  - The introduction’s “That silence is deliberate” gains a one-sentence parenthesis to the same effect.
- **Introduction, “The kind of writing”, the Greek additions (thin).**
  - Now described: six passages, about a hundred verses: Mordecai’s dream and its meaning, the texts of the two decrees, and prayers that name God.
  - Their strongest case is given: they stood in the Greek Bible most early Christians read.
  - Then the reasons the Hebrew is followed:
    - they are not in the Hebrew;
    - Jerome marked them as later and set them apart;
    - in them Mordecai is rewarded at once, against the Hebrew’s “nothing” (6:3), and Haman becomes a Macedonian.
  - The landing is unchanged and agrees with positions.json, “Closed canon” (the Apocrypha is not Scripture; its full case already names the additions to Esther).
- **10:3, “The Greek additions” (inaccurate).** “Continue the book after this verse with Mordecai’s dream” was loose: the dream comes at the Greek book’s opening, and its interpretation at the end. Now stated correctly, with the in-story prayers and decrees mentioned and a pointer to the introduction.
- **10:3, Jeremiah 29:7 (overclaim).** “This is the language of… gives us Jeremiah’s words” became “close to the language… echoes”. Added the difference: Jeremiah told the exiles to seek the good of the city, and Mordecai, raised high in it, seeks the good of his people. “Leaves out the prayer and the name of the LORD” is kept.

## Chapter 9: self-defence and the second day
- **9:5 box (strongest case for the critical view).** The “excess” view was given in one clause. Now it is given as its best defenders would put it:
  - no word of God commands any of it;
  - “did as they pleased to those who hated them” (v. 5) uses the phrase of the king’s feast (1:8), the language of unchecked power;
  - the second day went beyond the first day’s danger;
  - God saves his people in spite of their faults, as in Judges.
  - The commentary’s view (self-defence, restraint over the plunder, records not patterns) is unchanged. It agrees with positions.json “War and force”, “The conquest and Amalek” and “The sanctity of life” (self-defence permitted).
- **9:13–14, the second day (handled fairly).** Added a detail that may bear on it, without settling it:
  - the first report counts the dead in “Susa the citadel” (vv. 6, 11), but Esther asks for “the Jews who are in Susa”, the city around it;
  - the second decree gave leave for one day only (8:12);
  - some think the danger in the wider city was not over.
  - The note still says the text does not say so, and that the request remains hard.
- **9:29–32.** Added the later Jewish custom of the Fast of Esther on 13 Adar, which bears on “their fasts and their lamenting”.

## Consistency
- **7:9.** “About 75 feet (22 metres)” is now “(some 23 metres)”, as at 5:14.
- **Hadassah (2:5–7), names as names.** The note tied the name to Isaiah 55:13 as if it meant something in the story. Now: it is her Hebrew name, from the word for myrtle. The narrator makes nothing of what either name means, so they are not to be made into symbols; the Isaiah verse is kept only as something readers may remember. Esther (“probably… star”, with the Ishtar view) was checked and kept.

## Checked and left alone
- Word claims: *mĕdînâ* (1:1); the rare fabric words (1:6); *hesed* (2:9) and *hen wahesed* with Genesis 39:21 (2:17); the remission of taxes (2:18); “wood/tree” for the gallows (2:23; 5:14; 7:9); *pur*, an Akkadian loanword, and Purim as its plural (3:7; 9:26); the 3:7 “day after day… month after month” note; “put on royalty” (5:1); “sleep fled” (6:1); the crowned horse (6:8); “falling” (6:13; 7:8); the hard clause in 7:4; the covering of the face (7:8); the royal stud (8:10); “children and women included” (8:11, both readings); *naqam* (8:13); *mityahadim* (8:17); “it was overturned” (9:1); 9:4 and 2 Samuel 5:10; *mas* and *’iyyim* (10:1); “the multitude of his brothers” (10:3). None reads a meaning off a word’s parts. No Greek or Hebrew explanation was removed.
- Facts: 127 provinces and Daniel 6:1; Salamis 480; Plutarch on Persian feasts (1:9); 597 to 479 BC (118 years); about fifty thousand returned (Ezra 2:64–65); Herodotus 3.118 (4:11); the Persian post (Herodotus, 8:10); the LXX’s 15,000 (9:16); the LXX’s “the Lord took sleep from the king” (6:1); the Great Assembly (9:20); the Greek prayer of Mordecai on not bowing (3:2–4 box).
- The reversals (6, 7, 8:16–17, 9:1, 9:22) and Purim (9:17–28, including “Should Christians keep Purim?”, which agrees with positions.json “The Lord’s Day” / Romans 14:5).
- Christ-links: Esther and Hebrews 4:16; Haman’s tree and Galatians 3:13; the second decree and Romans 8:1–3. Each is already held with care (“a link that must not be pressed too hard”; “The likeness needs care”), and none treats Esther as a type beyond the text.
- The boxes at 3:2–4 (Mordecai’s refusal) and 9:5: the differ-box finder had marked them all ok. 9:5 is strengthened above; 3:2–4 is unchanged.
- Application: Keller appears once (4:13) in the required form. Pascal (1:21–22) and de Botton (5:11–13) are fair illustrations. N. T. Wright is not named.

## For Garry
- No position change is needed. One point to look at:
  - **Agagite.** The commentary now says “a name that recalls Agag… whether by blood or by type, Haman stands in Agag’s line”, instead of “almost certainly of the line of Agag”. This is more cautious than before. Say if you would rather keep the firmer wording.
- Two facts to be aware of, both stated carefully:
  - **Dead Sea Scrolls.** The introduction now says Esther is the only book of the Hebrew Bible not found among the Dead Sea Scrolls. This is the standard statement, counting Ezra–Nehemiah as one book.
  - **The Greek additions.** They are described as “about a hundred verses” in six passages.
- Other agents are editing Ezra and Nehemiah. This edit touches only data/esther.json. Its cross-references to Nehemiah (1:1; 2:1–2; 8:10) are citations only.
