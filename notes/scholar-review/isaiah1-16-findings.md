# Isaiah introduction and 1–16: scholar-lens review (Motyer / Oswalt / Young / Smith, with Childs, Blenkinsopp and Williamson for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa1.py: 27 edit operations (25 changes; 13:17–22 and 14:12–15 take two operations each), BOOK='isaiah'. Chapters 1–3, 5–11, 13–14 and 16 only.
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa1.raw.py: 2 asserted exact replacements in fields apply.py cannot reach: the chapter 9 keyVerse note and the chapter 13 theology. Same style as the earlier raw files (`data/isaiah.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 27 edits for isaiah.
- `quotecheck.py`: 13 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/isa1/sim). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 13, 14, 16; the chapter 9 keyVerse; the chapter 13 theology. Nothing outside chapters 1–16 changed (other agents are working on the rest of the file). No straight quotes added. The changed entries were read back for flow.
- ESV wording checked with verse.py: Isaiah 2:22; 3:13; 5:2; 7:14, 16; 8:12, 14; 9:2; 10:22; 11:10; 14:29; 19:24–25; 20:1; 23:18; 28:16, 29; 30:6; 34:4; 39:6; Numbers 21:6; Deuteronomy 10:17; 2 Kings 16:2; 18:2–3; Jeremiah 32:18; Ezekiel 32:21; Hosea 1:10; Matthew 1:23; 2:23; 4:15–16; 24:29; Mark 4:12; 12:1, 12; Luke 1:79; John 1:46; 7:52; 12:40–41; Romans 9:27–28, 33; 15:12; 1 Peter 3:14; 4:14.

The repo was not touched. No lens scholar is quoted or cited for the commentary’s view. E. J. Young is named once, as the holder of the “Christ alone” reading of 7:14, which is certainly his published view. Origen, Tertullian and Calvin are named in the Isaiah 14 box as holders of the two readings, which is certain.

## The New Testament’s use of Isaiah 1–16, stated exactly
- **7:14 (Matthew 1:23).** Added: Matthew quotes the Greek translation’s words, with *parthenos*, and changes one word: Isaiah has the mother naming the child, Matthew has “they shall call his name Immanuel”. The note on *almah*/*parthenos* below it was checked and kept.
- **6:9–10.** Added: Mark’s “and be forgiven” agrees with the Targum, which also has “forgiven”; John gives the verse in his own words with God as the one who hardens (John 12:40), closer to the Hebrew’s commands than Matthew’s Greek form, and adds John 12:41 at once. Matthew’s use of the Greek (13:15) was already explained.
- **8:14 (Romans 9:33; 1 Peter 2:8).** Added: Paul sets 8:14 inside 28:16; both apostles follow the Hebrew, not the Greek translation, which turns the verse into a promise that those who trust will not meet him as a stone of stumbling.
- **9:1–2 (Matthew 4:15–16).** Added: Matthew’s shortened form; his “region and shadow of death” is the Greek’s rendering of “deep darkness”; Zechariah’s Luke 1:79 uses the same words.
- **10:22–23 (Romans 9:27–28).** Added: Paul follows the Greek (“will be saved” for “will return”); his opening words come from Hosea 1:10; 9:28 is the Greek’s shorter form of vv. 22–23.
- **11:10 (Romans 15:12).** The verse note now says what the theology already said: the Greek has “arise to rule” and “hope” where the Hebrew has “stand as a signal” and “inquire”.
- **5:1–7 (Mark 12:1–12).** Added: Jesus’ parable opens in the words of the Greek of 5:2 (fence, winepress pit, tower), and the chief priests “perceived that he had told the parable against them”.
- **11:2 (1 Peter 4:14).** Added Peter’s echo: “the Spirit of glory and of God rests upon you”.
- **13:10 (Matthew 24:29).** Added that Jesus joins 13:10 to 34:4. This agrees with positions.json (Matthew 24:29–31 is Christ’s visible return).
- **9 keyVerse (raw).** “Matthew, Luke, and John each draw on Isaiah 9” overclaimed for John. Now “Matthew and Luke both draw on Isaiah 9 (Matthew 4:15–16; Luke 1:32–33, 79)”.
- Checked and kept: 1:9 (Romans 9:29, with the Greek’s “offspring”, already stated), 2:10, 19, 21 (2 Thessalonians 1:9; Revelation 6:16), 6:1 (John 12:41), 8:17–18 (Hebrews 2:13, the Greek already noted), 9:7 (Luke 1:32–33; Acts 2:30–36), 11:4 (2 Thessalonians 2:8), 12:3 (John 7:37–38), 14:13–15 (Matthew 11:23).

## Christ in Isaiah 1–16: claims kept within bounds
- **1:27–28.** “Paul’s sentence and Isaiah’s are the same sentence” flattened the two. Now: Isaiah states the problem and Paul gives the answer; the justice that condemned Zion is the justice by which she is redeemed. The note’s “Isaiah means first the purging justice of vv. 24–26” is kept.
- **9:6, *El Gibbor*.** The other rendering (“divine hero”, “godlike warrior”) was dismissed with “the text does not allow it”. It now has its real argument: the plural of the same words is used of “mighty chiefs” among the dead (Ezekiel 32:21), and kings were given lofty titles. The answer: the singular phrase is everywhere else a name of God (10:21; compare Deuteronomy 10:17; Jeremiah 32:18).
- **9:6, Wonderful Counselor.** Added that Isaiah uses the same two Hebrew words of the LORD of hosts in 28:29 (“wonderful in counsel”), which strengthens the case for the deity of the child without new claims.
- **11:1 (Matthew 2:23).** “Matthew probably hears *netser*” is now “many think”, with the other reading: Matthew says “by the prophets”, plural, and some hear the despised-Messiah theme (John 1:46).
- **16:5.** “Which king of Judah fitted it? None” now gives Hezekiah his due (2 Kings 18:3) and shows where even he fell short (39:1–8) before landing on the promised King.
- **7:14 box.** E. J. Young named as holder of the “Christ alone” reading (as the differ-box finder suggested). The landing is positions.json’s “Isaiah 7:14” wording, unchanged.
- Checked and kept: 4:2 (the Branch, with its box), 6:1 and 6:3 (John 12:41), 8:8 and 8:10 (Immanuel), 9:7, 11:1–10, 12:2–3.

## Historical setting and dating
- **14:28–32.** The note left Ahaz’s death at “727 or 715 BC”. The 2 Kings and 2 Chronicles notes date it 715, with Hezekiah co-regent from about 729. Now stated, with what follows: the heading is not the year Tiglath-pileser died, which tips the balance a little towards the second reading of v. 29, and the oracle falls just before Ashdod’s revolt against Sargon, taken about 711 BC (20:1).
- **13:17–22, authorship of the Babylon oracle.** The critical view now has its strongest point (Babylon here is the great power, while in Isaiah’s day Assyria ruled it). The answer adds 14:24–27 and 39:6 and points to the full authorship box at 44:24–28 (positions.json “Isaiah’s authorship”).
- **13 theology (raw).** “Each oracle also turns toward mercy” is not true of chapters 21–22. Now: “Again and again”, with four examples (14:1–2; 16:4–5; 19:24–25; 23:18).
- Checked and kept, consistent with Kings/Chronicles: 740 BC (Uzziah’s death), 734 (Syro-Ephraimite crisis), 733–732 (Galilee and Gilead, 2 Kings 15:29), 732 (Damascus), 722 (Samaria), 701 (Sennacherib), Esarhaddon and the sixty-five years (7:8), the city list of 10:9 (Arpad 740 … Carchemish 717), 612 (Nineveh), 539 (Babylon), Sargon II’s death in 705 (14:19).

## Exegesis, wording and invented detail
- **3:13.** “A judge sitting is deliberating; a judge standing is about to give his verdict” was invented. Now from the verbs: he stands “to contend” (bringing a lawsuit) and “to judge”, so the accuser is the judge, with no higher court.
- **9:1.** “The part of Israel a Jerusalem man would mention with a hint of scorn” is now anchored in the text: Jerusalem still looked down on Galilee in Jesus’ day (John 7:52).
- **6:2.** Added that *saraph* is also the word for the “fiery serpents” (Numbers 21:6) and the “flying fiery serpent” (14:29; 30:6). It is given as usage, not an etymology.
- **2:22.** Added a textual note: the Greek Old Testament has no v. 22; the Hebrew has it, and English Bibles follow it.
- **9:7 and 11:6–8.** Short pointers to the full kingdom-prophecy box at 2:1–3 (the differ-box plan’s optional pointers).

## Hebrew word claims
- **6:7, *kipper*.** “Atoned for, covered” rested on the disputed “cover” etymology. Now “*atoned for* (*kipper*)”, with the Day of Atonement link kept.
- No Greek or Hebrew explanation was removed. Checked and kept: *ḥāzôn* (1:1), “strangers, backward” (1:4), *mahpēkāh* (1:7), the 1:8 “guarded city”, the eat/be-eaten play (1:19–20), “Mighty One of Israel” and *nacham* (1:24), *bor* “lye” (1:25), the healer/binder root (3:7, 1:6), *noshim*/*nashim* (3:12), *mishpat*/*mispach* and *tsedaqah*/*tse‘aqah* (5:7), *ʾĂdōnāy* (6:1), the *naga‘* link to Uzziah (6:7), the *aman* wordplay (7:9), Tabeel (7:6), *almah*/*betulah*/*parthenos* (7:14), the “man’s stylus” (8:1), *tsalmawet* (9:2, given by usage, not parts), the 9:3 ketiv/qere, *pele’*, *El Gibbor*, “father of eternity” (9:6), Shear-jashub (10:21), *netser* (11:1; 14:19), the “smelling” of 11:3, *charam*/*charav* (11:15), *Yah* (12:2), *yeshuah* (12:3, a sound link only), *shod*/*Shaddai* (13:6), *se‘irim* (13:21), *shabat* (14:4), *rephaim* (14:9), *helel* (14:12), *hêdād* (16:9–10), Dimon/*dam* (15:9). None reads a meaning off a word’s parts.

## Other views (boxes)
- **14:12–15.** Origen and Tertullian named as holders of the Satan reading; Calvin named for the king reading. Landing unchanged and in line with positions.json “Lucifer and the king of Tyre”.
- Checked against positions.json and left: 2:1–3 (the full kingdom-prophecy box; agrees with “Old Testament kingdom prophecies”), 4:2–3 (the Branch), 7:14 (“Isaiah 7:14”), 9:7, 11:6–8 (amillennial, per “The millennium”), 11:11–12 (already uses positions.json’s Romans 11 wording and points to Leviticus 26:40–46), 3:12 (women in leadership, stated without a position).
- No debate has a second full box in these chapters.

## Pastoral handling and house rules
- Keller appears once (2:22), in the required form. N. T. Wright is not named. No counselling or abuse passages needed changes: 3:16–17 already says Scripture never approves stripping or abuse; 13:14–16 is a war prophecy with its own “Does God approve…?” paragraph.
- Introduction (chapter '0') read in full and left: the dating, the “Holy One of Israel” count (12 + 13 in the ESV, checked), the authorship paragraph (agrees with positions.json and points to 44:24–28), and the outline.

## Checked and left alone
- **Chapter 1:** the court scene, Sennacherib’s “forty-six walled towns” and “bird in a cage”, the booth, the remnant, *Wise Blood*, scarlet dye, the uncertain 1:18 and 1:25, the oaks.
- **Chapter 2:** Micah 4, the ploughshares and pacifism paragraph, the 2:6 and 2:9 wording notes, Tarshish, the Keller line.
- **Chapter 3:** the subtraction, Brené Brown, “women rule”, the inventory of 21 items, the 3:17 and 3:24 notes.
- **Chapter 4:** the seven women, Exodus 21:10, *bara’*, the canopy.
- **Chapter 5:** the song, the woes, ten yokes, the refrain count (5:25; 9:12, 17, 21; 10:4).
- **Chapters 6–8:** Uzziah (2 Chronicles 26), the altar, the self-esteem study, the stump and its textual note, the conduit, the 65 years, curds and honey, the razor, the placard and witnesses, Shiloah, the mediums.
- **Chapters 9–12:** the Hezekiah question, Rashi and the Targum, C. S. Lewis, the rod of Assyria and Acts 2:23, the march on Jerusalem, Maimonides, Edward Hicks, the second exodus, the Tabernacles water rite.
- **Chapters 13–16:** the Medes, Ophir, the Sodom comparison, Babylon’s long decline, the taunt and Sheol, Sargon II, Moab’s towns, Jeremiah 48, Ruth, the “three years”.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“Isaiah’s authorship”, “Isaiah 7:14”, “Lucifer and the king of Tyre”, “Old Testament kingdom prophecies”, “The millennium”, “One people of God”).
- **Please check one judgment:** 14:28 now follows the commentary’s own dating of Ahaz’s death (715 BC, from the 2 Kings 18 and 2 Chronicles notes) and says this “tips the balance a little” towards reading the broken rod as Ahaz’s house. If you would rather keep the question entirely open there, drop that clause.
- **Optional:** “Isaiah 7:14” in positions.json has no “The full case” section. The 7:14 box and its wording note (*almah*, *parthenos*, Matthew’s use) could supply one.
