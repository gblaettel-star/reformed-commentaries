# Isaiah 52–66: scholar-lens review (Motyer / Oswalt / Young / Gary V. Smith, with Childs, Blenkinsopp and Williamson for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa4.py: 30 edit operations, BOOK='isaiah'. Chapters 52–66 only (verseByVerse); nothing outside that range is touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa4.raw.py: 1 asserted exact replacement in a field apply.py cannot reach: the chapter 57 keyVerse note (same correction as edit 19). Same style as the earlier raw files (`data/isaiah.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 30 edits for isaiah.
- `quotecheck.py`: 8 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/isa4/sim). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 52–57 and 59–66, and the chapter 57 keyVerse. No straight quotes added. The changed paragraphs were read back for flow.
- ESV wording checked with verse.py: Isaiah 27:9; 49:6; 53:4, 11; 56:6; 63:17; 65:8; 66:7, 14, 24; 2 Samuel 18:18; Job 33:28; Psalm 16:10; 36:9; Jeremiah 7:11; Ezekiel 20:34; Daniel 12:2; Zechariah 9:9; Matthew 5:3; 8:17; 21:5; Mark 11:17; Luke 4:18; Acts 8:32–33; 13:34–35, 47; Romans 2:24; 3:15–17; 10:20–21; 11:26–27; 15:21; 2 Corinthians 6:17; 1 Peter 2:24; Revelation 12:5.
- Note: other agents are editing other Isaiah ranges in the same file. The edit file uses anchors only in chapters 52–66, so it should still apply after theirs; run `--dry` again on the live file before publishing.

The repo was not touched. No lens scholar is quoted, cited or named. Origen and Rashi are named only as holders of the collective reading of the Servant, which is certain (Origen, Contra Celsum 1.55).

## The New Testament’s use of Isaiah, stated in both settings
The brief asked for every NT quotation explained first in its own setting and then in its NT use, with Septuagint differences stated exactly. Most were already well done (53:1 in John 12 and Romans 10; 53:12 and Luke 22:37; 54:1 and Galatians 4; 54:13 and John 6:45; 57:19 and Ephesians 2:17; 58:6 and Luke 4:18; 59:20 and Romans 11:26; 61:1–2 at Nazareth; 66:1–2 and Acts 7; 66:24 and Mark 9:48). Gaps filled:
- **53:7–8 (Acts 8:32–33).** The note had only “differs in places”. Now the two Greek differences are given: “In his humiliation justice was denied him” for “By oppression and judgment he was taken away”, and “his life is taken away from the earth” for “cut off out of the land of the living”.
- **53:4 (Matthew 8:17).** Matthew follows the Hebrew (sickness and pain), not the Greek, which had already made the words “our sins”. This matters for the note’s point that the bearing began in Jesus’ healings.
- **52:5 (Romans 2:24).** Paul’s Greek adds *among the Gentiles* and *because of you*, which the Hebrew lacks; the note’s two-settings explanation now rests on that.
- **52:15 (Romans 15:21).** Paul quotes the Greek word for word, which adds “of him”.
- **52:7 (Romans 10:15).** The Greek renders the herald’s verb with *euangelizomai*; Paul’s wording stands nearer the Hebrew and makes the runner plural.
- **52:11 (2 Corinthians 6:17).** Paul joins the verse to Ezekiel 20:34, whose Greek gives “I will welcome you”.
- **55:3 (Acts 13:34–35).** Added how Paul links Isaiah to Psalm 16:10: the shared Greek word *hosios* (“holy” blessings / “Holy One”).
- **55:5 (Acts 13:47).** The note said Paul and Barnabas “took up this promise”; the text they quoted is 49:6. Corrected, keeping the link.
- **56:7 (Mark 11:17).** Added the second half of Jesus’ sentence, Jeremiah 7:11, “a den of robbers”.
- **59:7–8 (Romans 3:15–17).** “Almost word for word” overstated it; Paul shortens the passage and follows the Greek.
- **59:20–21 (Romans 11:26–27).** Added that Romans 11:27 joins 59:21 to 27:9.
- **61:1 (Luke 4:18).** Added that Luke’s text leaves out “to bind up the brokenhearted” (KJV, from later manuscripts, “to heal the brokenhearted”) and adds 58:6, with a pointer to 58:4–7.
- **62:11 (Matthew 21:5).** Added that Matthew joins Isaiah’s “Say to the daughter of Zion” to Zechariah 9:9.
- **65:1–2 (Romans 10:20–21).** Paul’s “disobedient and contrary” is the Greek (Hebrew “rebellious”). Added the first setting honestly: many read both verses of Israel, since verse 2 runs straight on; Paul hears the Gentiles in verse 1, and the book bears him out (55:5). The existing uncertain-wording paragraph on the vowels is kept and pointed to.
- **66:7 (Revelation 12:5).** Added the single “son” of verse 7 beside the “children” of verse 8, and John’s echo (“seems to”), the one Son and his many children (53:10).
- **57:15 and Matthew 5:3.** “Jesus opened the Sermon on the Mount with this verse” claimed a quotation that is not there. Now “by saying the same thing”; the keyVerse (“is this verse in the New Testament”) is corrected to match (raw file). The 66:2 keyVerse (“in Old Testament form”) is an analogy, not a quotation claim, and was kept.

## The fourth Servant Song (52:13–53:12)
- **53:11, “light”.** The note field mentioned the Qumran reading, but the commentary did not. Now: the Great Isaiah Scroll and other Qumran copies, with the Greek, read “he shall see light”; to see light can mean to live (Job 33:28; Psalm 36:9), so that reading states the return to life outright, and many modern translations adopt it; the traditional text the ESV follows says the same more quietly.
- **53:11, *yatsdiq tsaddiq*.** Added that verb and title share one root: the righteous one makes righteous. A same-root wordplay, not a meaning read off parts.
- **53:8, “my people”.** The note made the voice God’s without warrant. Now: the prophet speaking for his nation, or God himself (who says “my servant” in v. 11); either way it marks out those for whom the servant was struck.
- **53:9.** Added that the Greek had already turned “no violence” into “no lawlessness”, before Peter wrote “no sin”.
- **52:13, the Jewish reading.** “The standard Jewish reading since the Middle Ages” implied the collective reading began then. Origen already met a Jewish teacher who read it of the nation; Rashi made it standard. The Targum sentence is kept.
- Checked and kept: the 53:1–2 box (the collective reading at its strongest, with 49:3 and the kings as speakers; the view in positions.json’s words), the 53:10–11 boxes (penal substitution and the “many”, agreeing with “Penal substitution”), *asham*, *paga‘* in vv. 6 and 12 (rightly the same verb), 52:15 “sprinkle”/“startle”, 53:9 “in his deaths”, 53:12 “many/great”, the Greek of 53:12 behind Romans 4:25, and John 12:41.

## Servant and servants (54:17)
- Added the structural point that the singular Servant never appears again after chapter 53: from 54:17 the word is always plural (56:6; 63:17; 65:8–15; 66:14), the Servant’s household. Checked against the ESV text of chapters 40–66.
- Added that “vindication” in 54:17 is *tsedaqah*, the “righteousness” of 54:14: a verdict God gives, which the note’s Romans 8:33 already applies.

## Hebrew and wordplay
- **56:5, *yad* (“monument”).** Added Absalom’s “monument” (2 Samuel 18:18, “I have no son to keep my name in remembrance”), and that Yad Vashem takes its name from this verse.
- **57:8.** The “hand” there is linked to the eunuch’s “hand” in God’s house (56:5).
- **63:9.** The Greek reading is now explained: it reads the word for *affliction* as a similar word for *envoy* and divides the line differently.
- **64:6.** “A cloth of ritual uncleanness” now says what the Hebrew says: a cloth stained by a woman’s monthly flow, unclean under the law (Leviticus 15:19–24). Kept modest.
- **66:24, *dera’on*.** Added that the word occurs only once more, in Daniel 12:2, of some raised from the dead to “shame and everlasting contempt”. This strengthens the view the box already holds (positions.json “Hell”).
- No Greek or Hebrew explanation was removed. Checked and kept: *mebasser*, the triple “high, lifted up, exalted”, *yaskil*, *holi*/*makob*, *chabburah*, *asham*, *chaphets*, *be‘ulah* (54:1; 62:4), *shimshot* (54:12), *gur* (54:15), *hoy* (55:1), *ne’emanim* (55:3), *chalqe*/*chelqekh* (57:6), *melek*/Molech (57:9), *ratson* (58:5), *nogsim* (60:17), *netser* (60:21), *mashach*/*mashiach* (61:1), *pe’er*/*’epher* (61:3), *pe‘ullah* (61:8), Azubah, Hephzibah and Beulah (62:4), *Gad*/*Meni*/*maniti* (65:11), *elohei amen* (65:16), *bara* (65:17), *sheqets* (66:17). None reads a meaning off a word’s parts.

## Other views and boxes
- **60:1–3 (the Zion box).** Its view ended “Faithful Christians differ on Israel’s future”, the vague wording flagged elsewhere. Now in positions.json’s terms: with humility the commentary looks for a future turning of many Jewish people to Christ (see 59:19–21), but into the one people of God, not a separate earthly order.
- **60:6, the magi.** Added that Matthew does not quote Isaiah 60 and never calls the visitors kings; the later “three kings” grew from this passage and Psalm 72:10–11. Keeps typology within bounds.
- Checked and kept (one full box per debate, others pointing): 53:1–2 (servant); 53:10–11 (the many); 56:6–8 (sacrifices; points to Ezekiel 40:1–4); 58:13–14 (Sabbath; names 1689 22.7–8 and departs openly; points to Exodus 20:8–11); 59:19–21 (all Israel, the full box, in positions.json’s words); 61:4–6 (points to 60:1–3); 63:1–6 (whose blood); 65:17–18 (new creation, agrees with positions.json); 65:20 (millennium; amillennial view); 66:7–9 (1948 is not the fulfilment, agrees with “Israel today”); 66:24 (hell; Stott named as holding annihilationism tentatively, as positions.json does).

## Setting and dating
- Checked: Babylon took Jerusalem 586 BC (64:10–11); Cyrus 539 BC (book introduction); Ahaz and Manasseh’s child sacrifice (2 Kings 16:3; 21:6) at 57:5; Josiah’s peaceful burial (2 Kings 22:20) at 57:1; Uzziah (2 Chronicles 26:16–21) at 66:21; “more than a century before the fire” at 63:18; “some seven hundred years” to the magi. All consistent with the Kings and Chronicles notes.
- 56–66 setting: the chapter introductions speak of “the community back from exile” (following the book introduction), while 57 rightly places its sins under Ahaz and Manasseh and says the chapter served either audience. Isaiah is presented throughout as writing ahead of time (63:18; 64:11), consistent with “Isaiah’s authorship”. Left as is (see For Garry).

## Pastoral handling and house rules
- Counselling and abuse checked: 53:7 (speaking up about abuse), 54:4–5 (shame suffered), 54:7–8 (report abuse to the police), 57:1–2 (suicidal thoughts: pastor, biblical counsellor or doctor, and emergency services), 61:1. All agree with the house rules. Nothing changed.
- Keller appears once (64:8) in the required form. N. T. Wright is not named. C. S. Lewis, John Stott, Heschel, Pauline Boss, Cooley and Pascal are cited for facts or ideas they are known for; no invented quotations found.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“Isaiah 53”, “Penal substitution”, “Isaiah’s authorship”, “All Israel will be saved”, “Old Testament kingdom prophecies”, “The new creation”, “The millennium”, “Hell”, “Israel today”, “A rebuilt temple”, “The angel of the LORD” at 63:9).
- **Optional, outside my range:** the book introduction (chapter 0) says chapters 56–66 “speak to the community returning from exile”. Since 56:9–57:13 describe sins of Ahaz’s and Manasseh’s day (and the 57 introduction says so), you might prefer “speak ahead to the community returning from exile, and warn it by the sins that caused the exile”. Not changed, because chapter 0 belongs to another reviewer.
- **Optional:** some readers suggest that Isaiah 66:19 (Tarshish, the far west) shaped Paul’s plan to go to Spain in Romans 15:16–28. It is a suggestion, not a certainty, so I did not add it.
