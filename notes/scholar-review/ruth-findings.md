# Ruth: scholar-lens review (Hubbard / Block / Duguid, with Bush for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/rut.py: 18 edit operations (17 changes; the introduction’s Moabite paragraph takes two `intro_replace` operations), BOOK='ruth'. Covers the introduction (chapter '0' overview) and chapters 1–4.
- /tmp/claude-0/s/678602637162/scratchpad/lens/rut.raw.py: 8 asserted exact replacements in fields apply.py cannot reach: the theology of chapters 1, 3 and 4 and the examples of chapters 1, 2 and 3. Same style as the earlier raw files (`data/ruth.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 18 edits for ruth.
- `quotecheck.py`: 8 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simrut). Every assert passes and the JSON loads. Only these fields differ: the introduction overview; verseByVerse of chapters 1–4; the theology of chapters 1, 3 and 4; and the examples of chapters 1, 2 and 3. No straight quotes in the new text. The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 16:1; 21:10; 38:8; 46:12; Exodus 12:40; Leviticus 18:6; Numbers 1:7; Deuteronomy 7:3–4; 16:9; 23:3–4; 25:5, 7; Joshua 6:25; Ruth 1:13, 20; 2:8, 21; 3:4, 7, 14; 4:5, 13, 20–21; 1 Samuel 16:1; 17:12; 1 Kings 11:1–2; 1 Chronicles 2:11; Ezra 9:1; Nehemiah 13:1, 3, 23; Isaiah 56:3, 6–7; Matthew 1:5, 8; Luke 3:32; Romans 7:12; 8:3.

The repo was not touched. No lens scholar (Hubbard, Block, Duguid, Bush) is quoted, cited or named.

## The Moabite question
- **Introduction, “A Moabite in Israel?”** The paragraph said Moab was shut out “for its hostility” without giving the law’s own reason, and it ended its question with a full stop. Now:
  - Deuteronomy 23:4 gives the reason: Moab did not meet Israel “with bread and with water” and hired Balaam.
  - The book itself never mentions the law.
  - Two other answers are given fairly: later Jewish teachers read it as barring Moabite men, not women; and others take “the assembly” narrowly, as Israel gathered for worship and council, so that the law limited public standing without forbidding faith or marriage.
  - The commentary’s view is kept and now has Scripture behind it: “the foreigner who has joined himself to the LORD” (Isaiah 56:3).
- **1:4–5, the Moabite marriages (overstatement).** The note said the law forbade marriage with Canaanites, “not expressly with Moabites”, and cited 1 Kings 11:1–2 as the law’s warning. But 1 Kings 11:1–2 actually counts Solomon’s Moabite wives under that ban. Now: Deuteronomy 7:1–3 names Canaan; its reason (7:4, quoted) fits any people who served other gods; and later Scripture applies it to Moabites (1 Kings 11:1–2; Ezra 9:1; Nehemiah 13:23). “The real issue was faith” is kept.

## Hesed (lexicons)
- **Chapter 1 theology (raw), 1:8–9, 2:18, 3:10.** Four places defined *hesed* as love “beyond duty”, and the theology called it “the word for God’s own covenant faithfulness”. The lexicons give loyalty, faithfulness and kindness, shown within a relationship. The word is used of people as well as God, and this book uses it of Ruth and Orpah (1:8) and of Ruth (3:10). Now the word is defined by the lexicons. That Ruth’s kindness went beyond anything she owed is kept, but as what the context shows, not as the meaning of the word. The theology now notes that people show *hesed* too (1:8).

## Naomi and Mara
- **1:20–21.** Added the wordplay: Mara shares a root with “dealt very bitterly” (v. 20), and Naomi has already said her lot is “exceedingly bitter” (v. 13). Also added: no one in the book calls her Mara, and the narrator goes on calling her Naomi.
- **Chapter 1 examples (raw).** “Without legal standing” overstated a widow’s position: Naomi is selling land in 4:3. Now: little to live on, no husband or son to speak for her at the gate, no heir.

## The field
- **2:21.** “Ruth reports it loosely” assumed a mistake. Now: her word is masculine and may simply mean “my workers”, since Hebrew masculine plurals often include women; Naomi still steers her back to the women.
- **2:22–23.** “The span later marked by the Feast of Weeks” implied the feast came later than Ruth, but it is in Deuteronomy 16:9–10. Now: the seven weeks the law counted from the first sickle to the Feast of Weeks.

## The threshing floor
- **3:2–4, “Was ‘uncover his feet’ sexual?”** Both sides are now stated more fully, and modestly.
  - The other view at its strongest: “feet” as a euphemism (Isaiah 7:20); “uncover” as the verb of the nakedness laws (Leviticus 18:6); threshing floors and loose living (Hosea 9:1); “lie down” eight times and the play on “know”; and the Tamar link in 4:12. Added that many careful readers grant the narrator deliberately lets the words carry that charge, so that we feel the danger.
  - The commentary’s reasons are now textual. The narrator uses *margelot*, “the place of the feet”, not the ordinary word that serves as the euphemism. Boaz will not take her before the nearer redeemer is asked. And the book keeps its consummation language until after the wedding: “she became his wife. And he went in to her” (4:13).
  - The landing, a bold, unusual request for marriage, is unchanged.
- **3:9, *’amah* and *shiphchah* (overstatement).** “It is the word for a maidservant who could become a wife” went beyond the lexicons. Now: many think the change of word is deliberate, but the two words overlap widely (Hagar is called by both, Genesis 16:1; 21:10), so the point is not pressed.
- **3:11–13 (invented reason).** “Rather than send her through the dark streets alone”: but she does leave in the dark, before anyone could be recognised (v. 14). Now: rather than send her home at midnight, he has her stay until the grey before dawn.
- **Chapter 3 theology (raw).** “An unconditional pledge” was wrong: the pledge waited on the nearer redeemer (“if he will redeem you, good”). Now: a pledge sealed by oath, held back only by the nearer redeemer’s prior right. Also “honor” → “honour” and “Savior” → “Saviour”.

## Go’el and levirate
- **4:5, the differences honestly noted.** The note said the law “named a brother” and that its purpose “passes to the nearest kinsman, who must marry Ruth”. Now:
  - Neither law covers the case as written. Leviticus 25 says nothing of marriage, and Deuteronomy 25 binds a brother “where brothers dwell together” (25:5).
  - Genesis 38 shows the duty was felt more widely than a brother’s.
  - Boaz is not enforcing a statute. He presents field and widow as one obligation, joining the redeemer’s right to the levirate’s purpose.
  - This fits the existing 4:7–8 note (no shaming here, unlike Deuteronomy 25:9).
- **4:5, textual note.** Added the second puzzle: the written consonants read “I acquire Ruth”, as if Boaz announces his own marriage. The scribes’ marginal reading, which most translations follow, is “you acquire”.

## Boaz and Christ (within bounds)
- **4:6, “A picture of the law?”** The application was asserted at length after a one-line caveat. Now it is held lightly, and the note shows where the likeness limps. The kinsman holds back to protect himself, but the law is “holy and righteous and good” (Romans 7:12), and it was “weakened by the flesh” (Romans 8:3), that is, by us. The narrator’s own contrast is put first: two kinsmen with the same right, one who kept his inheritance and one who paid the cost. This agrees with positions.json “Interpretation” (fair inferences offered as such, details never doctrine) and with the chapter 4 theology, which already says “fair only if held lightly”. The 3:11–13 cross-reference to this note is unchanged.
- The other Christ-links were checked and kept. They stay within the introduction’s own rule: “The likeness lies in the redeemer’s right, cost and willing heart; the barley and the sandal… are not hidden symbols.” The links checked are 2:1, 2:8–9, 2:12, 2:14, 3:9, 3:18, 4:9–10 and the overviews.

## The genealogy, its gaps, and the date
- **4:18–22, “A selective list”: the gaps.** The note said the list “probably skips generations” and, in the next sentence, that Rahab was Boaz’s mother, without saying how the two fit. Now:
  - The list must skip generations, as Matthew’s does (Joram to Uzziah, Matthew 1:8).
  - There are only two names between Hezron, who went into Egypt (Genesis 46:12), and Nahshon, who led Judah out (Numbers 1:7), and only four links from Salmon to David.
  - The Salmon–Boaz question is set out both ways. If Rahab was Boaz’s mother, as Matthew most naturally reads, the gaps fall after Boaz and the story is early in the age of the judges. If she was his ancestress, the gap is Salmon–Boaz, which fits the introduction’s “about 1100 BC”.
  - The date of the exodus, which positions.json leaves open, bears on it.
  - This agrees with the Joshua 2 note (“taken as written… there may be more links”), Matthew 1:5 and 1 Chronicles 2 (“a shortened line”).
- **4:18–22, the names.** Salmon’s spellings: Salmah (v. 20), Salmon (v. 21), Salma (1 Chronicles 2:11) and Sala (Luke 3:32, with Salmon in some manuscripts). This agrees with the Luke 3:32 note.
- **4:18–22, the date box.** It now has the standard form (“Where Christians differ: question?”, bold view), as the josh-esth differ-box findings asked.
  - The late date is given at its strongest: the late words, verse 7’s explanation of a forgotten custom, and the fit with Nehemiah 13:1, 3.
  - The commentary’s view now has its reasons. The genealogy stops at David. The Hebrew is largely classical, with old forms beside the few words claimed as late. A book written against Ezra and Nehemiah would hardly leave unmentioned the law it opposed, mixed marriages and the exiles.
  - The Jewish men-not-women line stays in parentheses, as the earlier finding suggested.

## House rules
- British spelling in the raw fields: modelling (2 examples), honour and recognised (3 examples), honour and Saviour (3 theology), labelled (4 theology). ESV wording in quotations (“favor”, “labor”) is untouched.
- No Greek or Hebrew explanation was removed. Checked and kept: *paqad*, *shuv*, *hesed* (now defined by the lexicons), *dabaq*, *Shaddai* (with its uncertain origin), *gibbor hayil* and *eshet hayil*, *hen*, *nakar*/*nokriyah*, *kanaf*, *go’el*, *margelot* (Daniel 10:6), *peloni almoni*, *qanah*, *’omenet*, *hayil*, Obed. Added: *’amah*/*shiphchah* (3:9), Mara’s root, and the “I acquire” reading (4:5). None reads a meaning off a word’s parts.
- Keller appears once, at 1:20–21, in the required form, and is unchanged. N. T. Wright is not named.

## Checked and left alone
- Introduction: message, background, the Talmud on Samuel, the Proverbs 31 / “worthy woman” link, the order of the books (Writings / Greek order), the Feast of Weeks, the customs, “Where it leads” (its typology rule is the right one).
- Chapter 1: the setting and the famine, whether the move to Moab was a sin, the names (hedged “sound like”), Ephrathah, the mother’s house, the levirate appeal (1:11–13) and its textual note, *dabaq*, the vow, Barry Schwartz (fair cultural illustration), the weddings note, Naomi’s silence, *Shaddai*, and the barley harvest.
- Chapter 2: the narrator’s hints, gleaning law and its use today, “her chance chanced”, Monod, the 2:7 textual note, protection, *nakar*/*nokriyah*, Abraham and Galatians 3:7, the wings (2:12) and their link to 3:9, the meal, “handfuls of purpose” (KJV), the ephah (hedged), *go’el* duties, and the 2:20 “whose kindness” note.
- Chapter 3: Naomi’s plan, the oil and mourning, the threshing floor, “his heart was merry”, *margelot*, the Ezekiel 16:8 idiom, the reading of 3:10 (the first kindness and the last), the 3:15 “she/he went” note, and “Who are you, my daughter?”
- Chapter 4: the gate, *peloni almoni*, the ten elders, the land sale (hedged), the sandal (Joshua 1:3; Psalm 60:8; the LXX), Deuteronomy 25:9, *qanah* (not property), Rachel and Leah, “build up the house”, Tamar and Perez, the LORD giving conception, the “restorer of life”, the adoption box (finding said all ok), the naming of Obed, and David’s parents in Moab.

## For Garry
- **No position change is needed.** positions.json has no entry on Ruth’s date, the go’el, or Deuteronomy 23:3. The notes follow the introduction (“under the monarchy, leaving the exact date open”; “the law was never a wall…”) and “Interpretation” (typology). The genealogy note leans on “The exodus” (date left open).
- **Mechanical, not done (beyond Ruth):** the `theology` and `examples` fields still use straight quotes and apostrophes (e.g. “Ruth's”, ‘you are a redeemer’ in straight marks). I found this in all 8 such fields of Ruth and in 40 of 46 books. Only the sentences I rewrote are now curly. A one-off scripted fix across the data would settle it, if you want it.
- **Optional, not done:** the introduction says “If Obed was David’s grandfather, the events fall about 1100 BC.” The 4:18–22 note now explains that this assumes the gap lies between Salmon and Boaz. You may want the introduction to say so in half a clause.
- **Optional, not done:** 2:12 pictures God’s “wings” only as a mother bird. Some read them as the cherubim’s wings over the ark (Psalm 61:4, “your tent… your wings”). I left it, because the bird picture fits Psalm 91:4 and Matthew 23:37, which the note quotes.
