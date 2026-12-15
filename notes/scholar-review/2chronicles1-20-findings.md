# 2 Chronicles introduction and 1–20: scholar-lens review (Dillard / Selman / Hill as lens; Williamson and Japhet for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/2ch1.py: 29 edit operations (28 changes; 9:13–16 takes two), BOOK='2chronicles'. Only the introduction (chapter '0', by `intro_replace`) and chapters 1–20 are touched; chapters 21–36 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/2ch1.raw.py: 2 asserted exact replacements in fields apply.py cannot reach (the chapter 9 `overview`, and the `sectionOverview` of the section entry 9:13–21). Same style as the earlier raw files (`data/2chronicles.json`, relative to the repo). No apostrophes in the raw text.

Test results:
- `apply.py --dry`: ok 29 edits for 2chronicles.
- `quotecheck.py`: 9 cited quotes checked, 0 suspect. (A first draft tripped on “lest his heart turn away” cited to Deuteronomy 7:3–4; the citation now goes to 17:17.)
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/2ch1/sim). Every assert passes and the JSON loads. Only these fields differ: chapter '0' overview; verseByVerse commentary in chapters 1, 3, 4, 5, 7, 8, 9, 12, 13, 14, 16, 19, 20; chapter 9 overview and the 9:13–21 section overview. Chapters 21–36 are unchanged. The changed paragraphs were read back for flow.
- ESV wording checked with verse.py: Genesis 22:2, 14; Exodus 14:31; Joshua 21:43; 1 Kings 4:21; 8:10–11; 9:3; 10:14, 23, 26–29; 11:1–2; 15:7; 2 Chronicles 1:12; 5:13; 6:21–39; 9:22–23, 26; 11:17; 13:3, 17; 16:1, 12; 20:20; 24:21; 30:18–20; Ecclesiastes 7:15; Ezekiel 18:20.

The repo was not touched. No lens scholar (Dillard, Selman, Hill) is quoted, cited or named. Sara Japhet and H. G. M. Williamson are named once, in the introduction, only as holders of the view that Chronicles and Ezra–Nehemiah come from different hands (their well-known published position; the commentary takes no side on authorship).

## Introduction
- **Authorship.** Added the separate-hands view (Japhet, Williamson): Chronicles and Ezra–Nehemiah differ in emphasis, not least over the northern tribes. “Nothing depends on the answer” is kept.
- **“Immediate retribution”.** “Blessing or judgment often comes within the same reign” stood alone. Now it is set beside Ezekiel 18:20 (each generation answers for itself), called a preacher’s emphasis rather than a rule, with the book’s own counter-cases (Hanani in the stocks, Zechariah stoned: 16:10; 24:21) and Job and Ecclesiastes (“There is a righteous man who perishes in his righteousness”, Ecclesiastes 7:15). Agrees with positions.json “Evil and suffering” (hard providences never a verdict on the sufferer).
- **Large numbers.** The numbers paragraph covered only figures that differ from Kings. Added the very large figures (1,200,000 at 13:3) and the “thousand = unit” option, pointing to the notes.
- The 7:14 paragraph and the rest were sound. Unchanged.

## Solomon (1–9)
- **1:14–17, the horses and silver.** The note read the paragraph only as a warning. In fairness to the Chronicler’s own design: in Kings it comes late, just before the wives (1 Kings 10:26–29; 11:1); he moves it to follow God’s promise of riches (1:12) and repeats it at 9:25–28, so his first point is the promise kept, and many readers see no criticism. The Deuteronomy 17 tension is kept.
- **3:1, Moriah.** Now consistent with the 2 Samuel 24 note: Genesis names only “the land of Moriah” and “one of the mountains” (22:2), though it already speaks of “the mount of the LORD” (22:14); the Chronicler alone calls the temple hill Mount Moriah, and invites the reader to set the scenes side by side. The headline’s “the very ground” is kept, with the tradition and the reason stated.
- **4:2, the sea.** “Nobody had seen so much standing water in a vessel, hence the name” was a guess (the same guess was fixed at 1 Kings 7:23). Now: the Hebrew is simply *yam*; size earned the name, and many think it recalled the waters bounded at creation.
- **5:3.** “The finished house waited about eleven months” is an inference (1 Kings 8:2 gives the month, not the year). Now “if the dedication came the next year, as most think”.
- **5:13, “the house, the house of the LORD”.** “The text stutters … cannot get the words out” read emotion into a plain apposition. Now: the writer stops to say whose house it was.
- **5:14, the glory and the song.** Added that Kings has the cloud without the singers (1 Kings 8:10–11): the Chronicler adds the choir and its line, and so places the glory as they sang. The “record, not a method” caution is kept.
- **7:1–3, the glory twice.** Added the two readings (one event told before and after the prayer, or two moments) and the point either way: the prayer stands between two answers from heaven.
- **7:13–15, not in Kings.** Added that these verses have no parallel (1 Kings 9:3 passes straight from “I have heard your prayer” to the consecrated house): the Chronicler alone records them, and they are the key to his account of the kings.
- **7:14, “heal their land”.** Added the first setting: healing the land ends the drought, locust and pestilence of 7:13; and the book’s own example, “the LORD heard Hezekiah and healed the people” (30:20). The box (nation or church?) was checked against “Israel today”, “The land and the kingdom” and “One people of God” and is unchanged.
- **8:11, Pharaoh’s daughter.** “He has thought it through, and missed the point” was the commentary’s judgment presented as the Chronicler’s. Now the Chronicler’s own presentation (reverence, no word against the marriage) is stated first, then the wider canonical view. Also a law slip: Deuteronomy 7:3 concerns the peoples of Canaan, not “the surrounding nations” as such; the note now adds that Kings names “the daughter of Pharaoh” among the foreign women who turned Solomon’s heart (1 Kings 11:1–4).
- **9:13–16, the law of the king.** The note said the chapter shows Solomon piling up all three things, but the Chronicler leaves out the wives. Corrected (“Read with Kings”). New short paragraph, “Praise or warning?”: the strongest case that the Chronicler means the riches only as praise (no faults recorded; the riches frame the reign; the wisdom “God had put into his mind”; 11:17 pairs Solomon with David as the pattern), then the commentary’s view: riches first as God’s gift, and also a test, as Kings shows.
- **9:21, “ivory, apes, and peacocks”.** “What a court buys when it has nothing left to want” was a sneer the text does not make. Now listed as splendour.
- **9:22, “riches and wisdom”.** The note built on the order of the nouns having “swapped places”. The sentence is copied word for word from 1 Kings 10:23. Corrected.
- **9:26, the land.** “Israel holding, for the only time, the whole land promised to Abraham” clashed with positions.json “The land and the kingdom” (fulfilled in Joshua’s day). Now: the land was given in Joshua’s day (Joshua 21:43); under Solomon its whole span was under Israel’s king, with tributary kings (1 Kings 4:21).
- **9:29–31, “No verdict on Solomon”.** Added that the Chronicler does give one: “walked for three years in the way of David and Solomon” (11:17).
- Chapter 9 overview (raw): “hoards of gold, wives and Egyptian horses” claimed the chapter shows the wives. Now two of the three, the third left to Kings. Section overview 9:13–21 (raw): “Five hundred shields … hang in the House of the Forest” merged two kinds; now exact (9:15–16).
- Sound and unchanged: Gibeon and the divided worship (1:3–6), Bezalel and Huram-abi (2:13–16; the Dan/Naphtali note), the 3,600/3,300 and 250/550 totals (both 3,850), the cherubim and the veil, the cube and Revelation 21, Jachin and Boaz, the altar sixteen times Bezalel’s, the 3,000/2,000 baths, the poles “to this day”, the mercy seat and Romans 3:25, the instruments box (agrees with “Singing”), the bronze platform the size of Bezalel’s altar, the seven petitions, *hesed*, *hasidim*, Psalm 132 and Isaiah 55:3 / Acts 13:34, the dating of the night appearance (agrees with the 1 Kings 9:1–3 note), the Day of Atonement inside the dedication week, Sheerah, Ophir, the queen of Sheba, the 666 talents, the 4,000 stalls (agrees with “Text and canon: smaller verdicts”).

## Rehoboam to Abijah (10–13)
- **12:9–11, the bronze shields.** “Five hundred shields of beaten gold had hung in the House of the Forest” merged two kinds. Now: two hundred large and three hundred smaller, the smaller hung in the hall (as fixed at 1 Kings 10:16–17).
- **13:3, the numbers.** The heading asked why the numbers “differ from the parallel account”, but Kings gives no figures for this battle (1 Kings 15:7). Now “Are these numbers too large?”, with the copying and “unit” options and a pointer to 17:14–19. The unsupported claim that numbers were “often written with letters or abbreviations” is dropped.
- Sound and unchanged: the two councils and Machiavelli, verse 15 and the decree (Westminster 3.1 with 1689 3.1 alongside, the house pattern elsewhere), “What portion have we in David?”, the Chronicler’s inclusive “Israel”, Shemaiah, the fortress list facing south and west, the Levites coming south, *se‘irim*, Maacah/Micaiah, Shishak = Shoshenq I and the Karnak list, “The LORD is righteous” as the first test of 7:14, the covenant of salt, the trumpets of Numbers 10:9, Abijah’s sermon against 1 Kings 15:3, *midrash*.

## Asa (14–16)
- **14:9.** “See the box below” pointed to no box. Now “the note below”.
- **16:1.** “The target was the migration of 15:9” is an inference. Now “most likely”.
- **16:12, the physicians.** Added that one Hebrew verb serves both halves (he did not seek the LORD, but sought among the physicians): the verse asks what he sought, not whether he saw a doctor. The existing “What it does not mean” paragraph (no criticism of doctors; Isaiah 38:21; 1 Timothy 5:23; Colossians 4:14; see the doctor, take what is prescribed, and pray) was sound, with no anti-medicine drift. It agrees with “Healing” and “Biblical counselling”.
- Sound and unchanged: the reform as removal, *hammanim*, the “which high places?” answers (14:3–5; 15:17), the million men and the summary-language note (agrees with “The conquest and Amalek”), “we rely on you” traced through 13:18; 14:11; 16:7–8, Azariah and 1 Chronicles 28:9, the third month, the 15:13 penalty and its box (agrees with “The law”), Maacah removed, the thirty-fifth/thirty-sixth year (counted from the division, or a miscopied numeral), Hanani, the eyes of the LORD (*shalem*), the burial fire, and the box on Asa’s standing (agrees with “Perseverance”).

## Jehoshaphat (17–20)
- **19:5, the judges.** Added that the king’s name means “the LORD judges”.
- **19:11.** The abuse line said “take the crime to the authorities”. Now “report the crime to the police” (house rule).
- **20:20, “Believe in the LORD … believe his prophets”.** The note already had the *’aman* wordplay and Isaiah 7:9, and was sound. Added that believing the LORD and believing his messengers belong together, as at the Red Sea, which the chapter keeps recalling (v. 17): “they believed in the LORD and in his servant Moses” (Exodus 14:31).
- Sound and unchanged: the teaching circuit (sixteen men), the heart “lifted up” (26:16; 32:25), the 1,160,000 and *’eleph*, the marriage alliance, the Inner Ring, the four hundred, the lying spirit (judgment, announced in advance; agrees with “Providence” and the 1 Kings 22 note), the random arrow, Jehu’s two-column verdict, the courts and Deuteronomy 16–17, Thrasymachus, the Edom/Aram and Meunite textual notes, Jahaziel of Asaph, the ascent of Ziz, Exodus 14:13, the singers and “Is praise a weapon?”, *ḥāram* among the allies, Beracah, the high places (17:6; 20:33) and the fleet (1 Kings 22:48–49).

## Greek and Hebrew
- No explanation was removed. Checked and kept: *olam*, *gerim*, *yam*, *mizraqim*, *mekonot*, *hesed*, *hasidim*, *mashiach*, *mesillot*, *hammanim*, *se‘irim*, *midrash*, *ḥāram*, the *’aman* wordplay (20:20), *’eleph*, “covenant of salt”, *gabah lev* (17:6), *shalem* (16:9), *berakah*.
- One added: *yam* (4:2). One verb observation added (*darash* serving both halves, 16:12). The name Jehoshaphat glossed. None reads a meaning off a word’s parts. (“Pitched his tent” for John 1:14 at 5:14 is the house reading across many books, so it was left.)

## House rules
- British spelling, curly quotes and en dashes in all new text; ESV quotations checked.
- Keller appears only in the existing line at 15:1–4 (see For Garry). N. T. Wright is not named.
- The abuse line now names the police (19:11). No other passage in 1–20 deals with abuse.
- No invented details added; two existing guesses were removed (4:2, 5:13) and two inferences hedged (5:3, 16:1).

## Checked and left alone
- 1:1–13; 2:1–18; 3:2–17; 4:1–22 apart from 4:2; 5:1–12; 6:1–42; 7:4–12, 15–22; 8:1–10, 12–18; 9:1–12, 17–20.
- 10:1–19; 11:1–23; 12:1–8, 12–16; 13:5–22.
- 14:1–8, 12–15; 15:1–19; 16:2–11, 13–14.
- 17:1–19; 18:1–34; 19:1–3, 6–10; 20:1–17, 22–37.

## For Garry
- **No position change is needed.**
  - 7:14 (verse note and box) agrees with “Israel today”, “The land and the kingdom” and “One people of God”: the church, not a nation, is the people called by his name; no promise of national revival on a timetable.
  - 9:26 now agrees with “The land and the kingdom” (land given in Joshua’s day).
  - The retribution wording agrees with “Evil and suffering” and “Suffering and prosperity”.
  - 16:12 agrees with “Healing” and “Biblical counselling”.
  - The numbers notes agree with “Text and canon: smaller verdicts”.
  - The instruments box agrees with “Singing”; 15:13 with “The law”; 13:17 and 14:13 with “War and force” and “The conquest and Amalek”.
- **Names added:** Sara Japhet and H. G. M. Williamson, once each, in the introduction, as holders of the separate-authorship view. If you would rather keep names out, “many scholars” reads just as well.
- **Please check the Keller line at 15:1–4** (“Timothy Keller often pointed out that if a medicine you would die without had to be taken every night, you would never forget it, and that prayer belongs in that place”). It is in the approved form, but I cannot confirm the medicine analogy is one of the themes Keller is well known for. If you are not sure of it either, it reads well in the commentary’s own voice without his name.
- **For the chapters 21–36 reviewer:**
  - The introduction now cites 24:21 (Zechariah stoned) and 30:20 (“healed the people”), and 7:14 now points to 30:20 as the book’s example.
  - 13:3 points to 17:14–19 for the “thousand = unit” discussion.
- **Optional, not done:**
  - The 9:13–21 section overview still says “twelve lions”; the verse note says fourteen (twelve on the steps, two by the armrests, vv. 18–19).
  - The chapter 8 theology still reads 8:11 only as “devotion applied at the wrong point”; the verse note now gives the Chronicler’s own presentation first.
  - 16:1 and 15:19: some read the Chronicler’s thirty-fifth/thirty-sixth years as his own structuring of the reign rather than a count from the division. Not added, since I could not be sure who holds it in print.
  - 10:15 quotes Westminster 3.1 by name. That is the house pattern elsewhere (Acts, glossary), but here the 1689 is only “says the same”; you may prefer to quote the 1689 first.
