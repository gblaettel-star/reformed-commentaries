# Ezekiel introduction and 1–16: scholar-lens review (Daniel I. Block / Iain M. Duguid / Christopher J. H. Wright / John B. Taylor, with Zimmerli and Greenberg for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/eze1.py: 28 edit operations, BOOK='ezekiel'. The introduction (chapter 0 overview, four `intro_replace`) and chapters 1–16 (verseByVerse) only; nothing outside that range is touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/eze1.raw.py: 1 edit, the chapter 11 overview (a field apply.py cannot reach).

Test results:
- `apply.py --dry`: ok 28 edits for ezekiel.
- `quotecheck.py`: 17 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/eze1/sim). The JSON loads, and only these fields differ: the chapter 0 overview, the chapter 11 overview, and the verseByVerse of chapters 1, 2, 3, 4, 9, 10, 11, 12, 13, 14, 15 and 16. No straight quotes were added. I read the changed paragraphs back for flow.
- ESV wording checked with verse.py: Ezekiel 3:1; 8:1; 22:11; 24:1; 28:3; 29:17; 33:21–22; 40:1; Leviticus 18:22; 20:13; 2 Kings 25:1; Isaiah 6:2; Daniel 1:20; 2:48; 7:13; 8:17; 2 Corinthians 3:3; Revelation 1:13; 4:6–8; 5:6; 6:9; 7:3, 14; 8:5; 9:4; 10:11; 14:1.
- Note: other agents are editing other Ezekiel ranges in the same file. Every anchor here is in chapters 0–16, and the raw edit's text occurs once in the file, so both should still apply after theirs. Run `--dry` again on the live file before publishing.

The repo was not touched. No lens scholar is quoted or cited for the commentary’s own view. One scholar is named, only as the holder of a view the commentary does not take, and only because it is certainly his: Walther Zimmerli (the book expanded and updated by a circle of Ezekiel’s followers). Josephus, the Mishnah (Hagigah 2:1) and the Talmud (Shabbat 13b; Megillah 29a) are named for facts of reception history, not for the commentary’s views.

## The New Testament’s use of Ezekiel 1–16, stated in both settings
- **Chapter 1 and Revelation 4 (1:10–12).** The note quoted Revelation 4:7–8 as “the same four”. Now it says what John keeps and what he changes: one face each, not four; six wings like Isaiah’s seraphim, whose “Holy, holy, holy” they sing; “full of eyes all around and within”, like Ezekiel’s wheels; and no throne on the move through a storm, but the settled worship of heaven, with the slain Lamb at its centre.
- **1:22 and Revelation 4:6.** Added the “sea of glass, like crystal” beside Ezekiel’s crystal expanse.
- **3:1–3 and Revelation 10:9–11.** The note had sweet and bitter. Added that in both books eating the scroll is a commissioning (“go, speak to the house of Israel”; “You must again prophesy about many peoples…”), and the difference in reach: one rebellious house, the nations.
- **9:4 and Revelation 7:3; 9:4.** The note ran the two together as “the last judgment”. Now each is stated in its setting: in Ezekiel the mark kept the faithful alive through the fall of one city; in Revelation the sealed still suffer and some die (6:9–11; 7:14), but are kept as God’s own through his judgments, and the seal is the Lamb’s name and his Father’s (14:1).
- **10:2 and Revelation 8:5.** Not mentioned before. Added John’s angel filling the censer with fire from the altar and throwing it on the earth, after the prayers of the saints.
- **11:19 and 2 Corinthians 3:3.** Added that Paul’s Greek for “human hearts” is literally “hearts of flesh”, the words of this verse in the Greek Old Testament, joined to Jeremiah 31:33: Sinai’s law in stone, the new covenant on the heart of flesh God gives.
- Checked and kept: 2:9–10 with Revelation 5:1; 3:17–21 with Acts 20:26–27 and Hebrews 13:17; 7:2–7 with Amos 8:2 and 2 Peter 3; 9:6 with 1 Peter 4:17; 12:2 with Mark 8:18; 13:10–16 with Matthew 7:27, Matthew 23:27 and Acts 23:3; 14:21 with Revelation 6:8; 15 with John 15:1–6; 16 with Ephesians 5:25–27, Luke 22:20 and Revelation 21:2; 11:23 with Acts 1:11–12; 10:18 with Matthew 23:38–24:1.
- The other NT texts in the brief (34, 36:25–27, 37, 38–39, 40–48, 47) fall in chapters 17 and after.

## Christ in Ezekiel 1–16
- **1:26–27.** The human likeness on the throne is now set beside Daniel 7:13 and Revelation 1:13 (“one like a son of man”), with a guard: Ezekiel does not name the figure, and the verse should not be made to say more than it does. The existing lines (John 1:14, 18; 12:41; “We know the name”) stand.
- Checked and kept: the man in linen (9:11, “many Christians have seen”; 10:7, “Christians may well think”), both rightly hedged; 4:4–6 (Ezekiel shows the iniquity, Christ bears it); the glory leaving and the Mount of Olives (11:23).

## Setting and dating
- **Introduction, the dated headings.** Added that Ezekiel counts from Jehoiachin’s exile in 597 BC (“our exile”, 33:21; 40:1), so his headings run alongside Kings: the siege began on the same day in 24:1 and 2 Kings 25:1, and the news came in “the twelfth year of our exile” (33:21).
- **4:4–6.** Stated honestly that Ezekiel’s next dated vision (8:1) came about fourteen lunar months after his call, which is less than the 430 days of the sign. Unless a month was added that year, the sign was still running when the elders sat before him, which supports the note’s reading that he lay on his side for part of each day.
- **3:25–27.** “A long time” is now “some seven years”, from 593 BC to “the twelfth year of our exile” (33:21).
- **Introduction, composition.** Added the old theory that Ezekiel really preached in Jerusalem (answered from the book itself, 11:24–25), and the strongest form of the remaining doubt, Zimmerli’s circle of followers updating his words, answered: a prophet could enlarge his own oracles over twenty years, and the style, first-person voice, dates and design point to one mind.
- Checked and consistent with Kings, Chronicles and Jeremiah: 597 deportation with 10,000 captives; the call in 593; 8:1 in 592; Daniel taken in 605 (14:14 note); the fall in 586 (“587 on some reckonings”, 15:6–8; intro “587 or 586”); Zedekiah at Riblah (12:13, with Jeremiah 39 and 52); the leaders executed at Riblah (11:10); Sennacherib’s gift of Judah’s towns to Philistine kings in 701 (16:27).

## Text, Hebrew and reception
- **Introduction, the Greek text.** Added that the Greek is somewhat shorter in places, and that Papyrus 967 (about AD 200) lacks 36:23b–38 and puts chapter 37 after 38–39; scholars debate whether that is accidental loss or an earlier form; the Hebrew and the other Greek copies have the passage.
- **Introduction, the canon.** Added the Talmud’s report (Shabbat 13b) that some rabbis would have withdrawn the book because chapters 40–48 seemed to differ from Moses, until Hananiah son of Hezekiah reconciled them.
- **1:28.** Added the Mishnah’s restriction on expounding the chariot vision (Hagigah 2:1).
- **11:16.** Added the Jewish reading of *miqdash meʿat*, “a little sanctuary”, as the synagogues of Babylon (Megillah 29a), with the answer that the verse says more: the sanctuary was the LORD himself.
- **12:10.** Added the sound-play *nasi* / *massa*, both formed from *nasa*, “lift, carry”. A sound-play from a shared verb, not a meaning read off a word’s parts.
- **12:13.** Added that Josephus reports Zedekiah set Ezekiel and Jeremiah against each other and believed neither; both came true.
- **2:1.** Added that God calls Ezekiel “son of man” more than ninety times and never addresses him by name; the only other prophet so addressed is Daniel (8:17).
- Checked and kept: *ḥashmal* (1:4, 27), *Shaddai* (1:24), *ḥazaq* and Ezekiel’s name (3:7–9), *shamir* (3:9), *ḥemah* (3:14), Tel-abib (3:15), *mikshol* (3:20), *ʿawon* as iniquity and punishment (4:4–6), *piggul* (4:14), *qets*/*heqits* (7:6), *niddah* (7:19), *gillulim* (6:4, with its debated origin), *taw* (9:4), *qesem* (13:6), *kesatot* (13:18), *kanaph* (16:8), *taḥash* (16:10), the Hebrew 390 against the Greek 190 (4:5, 9), Riblah/Diblah (6:14), the “branch to the nose” and the scribes’ correction (8:17). No Greek or Hebrew explanation was removed.

## Other views and the boxes
- **14:14, Danel.** The box gave the Danel view thinly and answered it with “Ezekiel would hardly hold up a pagan hero”. Now the case is at its strongest (Noah and Job also ancient non-Israelites; the spelling; the Phoenician king of Tyre in 28:3 would know a Danel), and the answer is exact: Noah and Job worshipped the true God, the legendary Danel served Baal and El, and Daniel of Babylon, thirteen years at court, was known for faithfulness and wisdom (Daniel 1:20).
- **16:48–50, Sodom.** The view said “abomination” is “the word Leviticus uses for sexual sin”, which overstated it, since Ezekiel uses the word for idolatry above all. The other view now has that point, and the answer is stated exactly: a singular act named apart from verse 49’s list; Leviticus 18:22 and 20:13 use it of a man lying with a male; Ezekiel uses it of sexual sin in 22:11. Agrees with positions.json “Same-sex relationships”.
- **13:4–7** now points to the full box at Acts 2:17–18; **15:6–8** to Ezekiel’s full perseverance box at 3:20–21.
- Checked and kept, one per debate: 3:20–21 (perseverance, the full box); 11:17–20 (land, the hub positions.json links); 13:4–7 (cessationism, agrees and is held charitably); 15:6–8 (John 15:6, its own question).

## Pastoral care and house rules
- **Abuse rule (16:1–3, 4–5, 35–38, 39–41; 13:20–23; the introduction).** Each note said abuse “must be reported” without saying to whom. Each now says to report it to the police. The main note (16:39–41) also says to tell a pastor or another trusted person, and that the church stands with the one harmed, “not with the abuser”. The introduction now points to it.
- **Counselling rule.** 13:20–23 said “mature believers or faithful elders”; now “a faithful pastor or biblical counsellor”. 16:4–5 adds a pastor or biblical counsellor for those harmed as children.
- Chapter 16 is otherwise handled truthfully and modestly: the picture is decoded at the start (the wife is the city, the stripping is the siege), the shame is put on the abuser, and the gospel (16:6, 60–63) is drawn from the text. No change needed there.
- Keller and N. T. Wright do not appear in 1–16. Max Weber’s “religiously unmusical” (10:18–19) is his own well-known phrase. No invented quotations were found.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“Abuse”, “Same-sex relationships”, “The new covenant”, “Effectual calling”, “Cessationism”, “Perseverance”, “The land and the kingdom”, “Inerrancy”).
- **Your call on naming Zimmerli (introduction).** His “school of Ezekiel” is his well-known published view, so I named him as its holder. If you would rather name no scholars, change it to “The strongest form of the remaining doubt is that…”.
- **Raw edit.** The chapter 11 overview cited “(Jeremiah 31:33; 36:26–27)”, which reads as Jeremiah 36; now “Ezekiel 36:26–27”.
- **Housekeeping, outside the verse notes (not changed).** As in Jeremiah, the `theology` fields of these chapters use hyphens in ranges (“vv. 15-21”, “Ps 139:7-10”) and some `theology`, `examples` and `note` fields use straight apostrophes and quotes (“God's”, “the word for "mark"”). A mechanical pass would bring them into line.
- **Optional, not added (not certain enough):** that the Greek lacks 10:14; that the Targum dates “the thirtieth year” from Josiah’s finding of the law (1:1). Both are commonly stated, but I did not add them without checking.
