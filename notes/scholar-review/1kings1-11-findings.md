# 1 Kings introduction and 1–11: scholar-lens review (Provan / House / Wiseman / Davis as lens)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/1ki1.py: 36 edit operations (31 changes; a few take two or three operations), BOOK='1kings'. Only the introduction (chapter '0', by `intro_replace`) and chapters 1–11 are touched; chapters 12–22 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/1ki1.raw.py: 5 asserted exact replacements in fields apply.py cannot reach (chapter 7 and chapter 8 `theology`, and the `theology`/`sectionOverview` of the section-break entries 7:1–12 and 8:14–27). Same style as the earlier raw files (`data/1kings.json`, relative to the repo). No apostrophes in the raw text.

Test results:
- `apply.py --dry`: ok 36 edits for 1kings.
- `quotecheck.py`: 11 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sim1ki1). Every assert passes and the JSON loads. Only these fields differ: chapter '0' overview; verseByVerse in chapters 1–11; chapter 7 and 8 theology. Chapters 12–22 are unchanged. The changed paragraphs were read back for flow.
- ESV wording checked with verse.py: Exodus 13:13; 15:17; 22:11, 28; Deuteronomy 21:15; Judges 1:27; Joshua 11:13; 1 Samuel 16:12; 2 Samuel 12:8; 1 Kings 2:9; 4:18; 8:13, 29, 65; 10:16–17, 26; 11:1–2, 42; 14:21; 1 Chronicles 24:3, 6; 2 Chronicles 6:6; Jeremiah 52:21; Matthew 12:6, 42; 19:8; Luke 11:31; Acts 6:13; 7:41, 47–49; James 5:17.

The repo was not touched. No lens scholar (Provan, House, Wiseman, Davis) is quoted, cited or named. New names, all as holders of views on the archaeology, not as support for the commentary: Israel Finkelstein (low chronology), Amihai Mazar (tenth-century kingdom), Yigael Yadin (the gates). Kitchen (exodus box) and the Keller line at 1:29 were already there and conform.

## Introduction
- **“Can its history be trusted?”** It named Shishak, Omri and Ahab but said nothing about the most disputed reign, Solomon’s. Added: Finkelstein’s redating of the “Solomonic” buildings and his picture of a small tenth-century Jerusalem; the other view (Mazar) that the evidence still fits a real kingdom in the tenth century; Jerusalem can be dug only in patches; the Tel Dan inscription (ninth century BC) already says “the house of David”. Points to the new note at 9:10–19.

## The succession and the killings (1–2)
- **1:1–10 and 2:13–25, Adonijah’s claim.** “By the country’s reckoning” and “by every ordinary rule the throne was his” overstated. Israel had no fixed law of succession: Saul’s throne went to David, and God had chosen Jesse’s youngest (1 Samuel 16:11–12). Now: by birth the strongest claim, never a decisive one. (The chapter 1 theology’s “by every ordinary rule of inheritance” was left; it reads as Adonijah’s case.)
- **1:8, Shimei and Rei.** Added the usual suggestion, Shimei son of Ela (4:18), still saying nothing more is known.
- **1:5–6 (David’s pattern of silence over Tamar).** Police line added: where a family hides abuse, report it to the police, and let the church stand with the one harmed.
- **1:29, “redeemed”.** “To redeem is to buy someone back, paying what it takes” read the ransom sense into every use. Now: *padah* is used of ransoming at a price (Exodus 13:13), but with God as subject it often means simply to rescue. The Keller line is kept as it was (in the approved form).
- **2:8–9, the Shimei instruction (justice or politics?).** “No reading makes this instruction admirable, and none should be attempted” shut the door on the other view. Now the defence is given at its strongest: the oath was personal; a king owes justice; Shimei was a Benjaminite with a thousand men behind him; and the law itself says “You shall not revile God, nor curse a ruler of your people” (Exodus 22:28). The landing is stated as the commentary’s view: the defence explains the instruction but does not clear it, since it keeps the letter of an oath and arranges for its substance to be broken. The Adonijah box (2:13–25) and the summary at 2:46 (each man dealt with on stated grounds) were already fair and are unchanged.
- **2:27, factual slip.** “Abiathar’s father Ahimelech is listed among ‘the sons of Ithamar’ (1 Chronicles 24:3)”. The Ahimelech of 24:3 is Abiathar’s *son* (24:6). Corrected.

## Wisdom at Gibeon and the two mothers (3–4)
- **3:1, the Egyptian marriage.** It was read only as a sign of Israel’s size. Added the other half: Egypt was divided and weak in Solomon’s day, and the text does not name the pharaoh.
- **3:3, “Solomon loved the LORD”.** Added the verbal link the writer plants: the same verb opens chapter 11, “Now King Solomon loved many foreign women” (11:1).
- **3:7, Solomon’s age.** “Many estimates put him nearer twenty” now gives the reason in the text: Rehoboam was forty-one at his accession after Solomon’s forty years (14:21; 11:42), so Solomon already had a son, by Naamah the Ammonite, when he took the throne. That also shows a foreign marriage before the reign began.
- **4:7–19, the districts.** The note read the whole map as wearing away the tribal inheritances. In fairness, several districts take in Canaanite cities never captured (Taanach, Megiddo, Beth-shean, Dor; Judges 1:27), so part of the map simply brings them in. The covenant point is kept.
- **4:26, 40,000 stalls.** Added that 4,000 fits the 1,400 chariots of 10:26 (in line with positions.json “Text and canon: smaller verdicts”).
- 3:9 (*lev shomea*), 3:12–14 (given outright / given with an *if*), the two mothers (3:16–28, *rahamim* “grew warm”, Genesis 43:30), the Gibeon box (3:3–4) and 4:29–34 (Heman, Ethan, the cedar and hyssop) were sound. Unchanged.

## The temple (5–7)
- **5:13, *mas*.** “The word for those taskmasters is built on this one” was loose. Now: the Hebrew behind “taskmasters” in Exodus 1:11 is *sare missim*, officers of forced labour, using this very word.
- **6:1, the 480 years.** The box agrees with positions.json “The exodus” (left open). The early-date side lacked its best answer on archaeology: Joshua records only three cities burned (Jericho, Ai, Hazor; Joshua 6:24; 8:28; 11:13), so the conquest need not leave widespread destruction layers. Added. The LXX 440 note is kept.
- **6:2, the plan.** Added that the three-room plan matches temples excavated in northern Syria (‘Ain Dara, Tell Tayinat), and that what set Israel’s apart was its God and the absence of any image.
- **7:1, factual slip.** “Describes the palace more fully … than the temple” was wrong: twelve verses against thirty-eight. Now “admiringly, though in twelve verses to the temple’s thirty-eight”. The same slip is fixed in the chapter 7 theology and in the section entry’s overview and theology (raw). The fair “seven and thirteen” reading, which neither condemns nor clears, is kept.
- **7:15, the pillars.** “Hollow, with walls four fingers thick” comes from Jeremiah 52:21, not Kings. The citation is added.
- **7:23, “the sea”.** “Nobody had seen so much standing water in a vessel; hence ‘the sea’” was a guess. Now: the Hebrew is simply *yam*; size earned the name, and many think it also recalled the waters God set in bounds at creation (Genesis 1:9–10; Psalm 104:6–9).
- Jachin (“he will establish”), the uncertain Boaz, the cube and Revelation 21:16, the cherubim and Genesis 3:24, the *debir*/“oracle” note, Hebrews 9–10 and the torn curtain were all sound. Unchanged.

## Solomon’s prayer (8)
- **8:13, not “proud”.** “I have indeed built you an exalted house, a place for you to dwell in forever” was called proud and “corrected” by verse 27. The phrase echoes the Song of the Sea: “the place, O LORD, which you have made for your abode” (Exodus 15:17). Now: bold words that fulfil that old hope, which verse 27 limits.
- **8:27, what the house was for.** The note said the house “cannot do what it was built for” and “could not do the one thing it was for”. That clashes with 8:29 and with the commentary’s own next note (the house bears the name; it never held God). Now: “cannot contain the God it was built for … The house was never meant to hold God, only to bear his name (v. 29)”. The same is fixed in the chapter 8 theology and in the section entry’s theology (raw).
- **8:27, Stephen (Acts 7:47–50).** “About to be stoned for speaking against the temple” took the false witnesses’ charge as fact. Now: accused of speaking against the temple (Acts 6:13–14), he quotes “But it was Solomon who built a house for him. Yet the Most High does not dwell in houses made by hands” (Acts 7:47–48). Both readings of Stephen are given: as a judgment on the temple itself (the echo of “the works of their hands”, Acts 7:41), or, more likely, as a rebuke of those who thought God could be confined to it, which Solomon himself had denied.
- **8:27, Matthew 12.** Added that Jesus says both “something greater than the temple is here” (Matthew 12:6) and “something greater than Solomon is here” (12:42). John 2:19–21, John 1:14 and John 4:23 were already there.
- **8:35–36, Elijah.** “Three and a half years” is not in Kings (18:1 says “in the third year”). It is now quoted from James 5:17, with Luke 4:25.
- The petitions (the oath, *shuv*, the drought with its Luke 13 caution, *nega‘* plague/affliction, the foreigner without conditions, war, exile), *hesed*, *shalem*, the new-covenant link (8:58) and the numbers note (8:63) were sound and agree with positions.json. Unchanged.

## The second appearing, the gates and Gezer (9)
- **9:15–19, archaeology.** The note had one line on Megiddo’s “stabling”. It now states the debate exactly and fairly:
  - Yadin’s six-chambered gates at Hazor, Megiddo and Gezer, the three cities 9:15 names together;
  - the Megiddo “stables”, now generally dated to the ninth century or later, and perhaps storehouses;
  - Finkelstein’s low chronology, which moves the gates into the ninth century;
  - Mazar’s answer that the pottery and radiocarbon evidence still allow the tenth.
  The debate is not settled, and the text’s own claim is modest and specific.
- **9:16, Gezer.** Added that the pharaoh is unnamed; Siamun is a common suggestion, but a guess.
- The Davidic covenant box (9:4–5: unconditional promise, conditional enjoyment) agrees with “Christ’s present reign” and “Old Testament kingdom prophecies”. 9:8 (the textual note on “exalted”), Cabul, Tamar/Tadmor and the Canaanite labour box were sound. Unchanged.

## The queen of Sheba (10)
- **10:1.** Added that Assyrian records of the eighth century name queens of the Arabs, so a queen ruling an Arabian people is not out of place.
- **10:13.** The note said only that there is no record of her worshipping the LORD. Now it adds Jesus’ verdict on her journey: she “will rise up at the judgment” (Luke 11:31). It leaves her later faith with God.
- **10:16–17, the shields.** “Five hundred shields … hung in the great pillared hall” merged two kinds. It now says two hundred large and three hundred smaller, and that the smaller hung in the hall (v. 17). (The section overview’s one-line summary is left.)
- Matthew 12:42 / Luke 11:31, Psalm 72:10, 15, Isaiah 60:6, the *‘olah*/“ascent” note, the 666 box, the Musri case and Deuteronomy 17:16–17 were sound. Unchanged.

## Solomon’s wives and apostasy (11)
- **11:3, the 700 princesses.** “Each is a treaty” overstated. Now “many will have sealed alliances”, and the text’s own words are added: “Solomon clung to these in love” (vv. 1–2).
- **11:1–8, the polygamy box.** The other view now gets its strongest form. God “gave” David his master’s wives (2 Samuel 12:8), and the law regulates a two-wife household (Deuteronomy 21:15–17), so some conclude that polygamy was permitted. The answer: to regulate is not to approve, as with divorce: “from the beginning it was not so” (Matthew 19:8). This agrees with positions.json “Marriage”.
- Deuteronomy 17:16–17 against chapters 10–11, *dabaq* (11:2), *shalem* (11:4, with 8:61), David’s heart (whole-hearted, not sinless), Molech/Milcom, the Mount of Olives shrines (2 Kings 23:13), *satan* (5:4; 11:14, 23, 25), the timing of Hadad and Rezon, Ahijah’s torn cloak, the lamp (2 Samuel 21:17; 2 Kings 8:19), the textual note at 11:33, and Shishak = Sheshonq I were all sound. Unchanged. The “Was Solomon saved?” box gives no verdict and claims no more than the text.

## Greek and Hebrew
- No explanation was removed. Checked and kept: *mashiach*, *hesed*, *lev shomea*, *rahamim*, *mas*, *debir*, *kabod*, *shuv*, *nega‘*, *shalem*, *tom*, *satan*, *dabaq*, *yakin*, Millo, Cabul, *berith*, *berosh*.
- Two word claims tightened: *padah* (1:29) and *mas*/*sare missim* (5:13). One added: *yam* (7:23). None reads a meaning off a word’s parts. (“Pitched his tent” for John 1:14 is the house reading across many books, so it was left alone.)

## House rules
- British spelling, curly quotes and en dashes in all new text; ESV quotations checked.
- Keller appears only in the existing approved form (1:29). N. T. Wright is not named.
- The abuse line uses the police (1:5–6). No other passage in 1–11 deals with abuse.
- No invented details added. The archaeology is stated as debate, with each name attached only to its well-known published position.

## Checked and left alone
- 1:11–53 apart from the noted lines.
- 2:1–7, 10–12, 13–25 (the Adonijah box), 28–46.
- 3:4–28 apart from the age note.
- 4:1–6, 20–34.
- 5:1–12.
- 6:11–38.
- 7:2–14, 24–51.
- 8:1–12, 14–26, 28–66 apart from the noted lines.
- 9:1–14, 20–28.
- 10:2–12, 18–29.
- 11:9–43.

## For Garry
- **No position change is needed.**
  - The exodus box stays open, with “The exodus”.
  - The polygamy box agrees with “Marriage”.
  - The Davidic covenant box agrees with “Christ’s present reign”.
  - The temple notes agree with “A rebuilt temple” (fulfilled in Christ).
  - The numbers notes agree with “Text and canon: smaller verdicts”.
  - The Canaanite labour and Hadad notes agree with “The conquest and Amalek” and “War and force”.
- **Names added:** Israel Finkelstein, Amihai Mazar and Yigael Yadin, each only as the holder of an archaeological view. If you would rather keep names out, the notes read just as well with “some archaeologists” and “others”.
- **For the chapters 12–22 reviewer:**
  - 3:7 now relies on 14:21 (Rehoboam forty-one, Naamah the Ammonite).
  - The intro and 9:10–19 now carry the Solomon archaeology debate, so 12–22 need not repeat it.
  - Shishak’s Karnak list is named in the intro and at 11:40.
- **Optional, not done:**
  - 10:14–25 section overview still says “Five hundred shields … hang in the House of the Forest” (the verse note is now exact).
  - The chapter 1 theology still says “by every ordinary rule of inheritance the throne is his” (it reads as Adonijah’s case, but could match the verse note).
  - The two-mothers story has folk-tale parallels elsewhere. Some critics use them to call it a wandering tale. It was not added.
  - 3:3–4: the Gibeon box says the fault was not Gibeon itself. Some read the “only” of v. 3 as covering Gibeon too. It was left as it is, since Chronicles supports the box.
