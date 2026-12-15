# Daniel introduction and 1–6: scholar-lens review (Joyce G. Baldwin / Iain M. Duguid / Ernest C. Lucas / Edward J. Young, with Collins and Goldingay for the second-century date and Walvoord or Miller for the dispensational reading)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/dan1.py: 34 edit operations (30 distinct fixes), BOOK='daniel'. The introduction (chapter 0 overview, five `intro_replace`) and chapters 1–6 (verseByVerse) only; nothing in chapters 7–12 is touched.
- No raw file: nothing needed changing in a field apply.py cannot reach.

Test results:
- `apply.py --dry`: ok 34 edits for daniel (run again on the live file after the review; still ok).
- `quotecheck.py`: 23 cited quotes checked, 0 suspect.
- Applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/dan1/sim). The JSON loads, and only these fields differ: the chapter 0 overview, and verseByVerse entries 1:1–2, 3–5; 2:4–6, 17–19, 27–30, 34–35, 39–40; 3:4–7, 16–18, 19–23, 24–25; 4:1–3, 10–12, 28–30, 31–33; 5:1–4, 5–6, 29–31; 6:6–9, 10, 21–23. No straight quotes or double spaces added. Changed paragraphs read back for flow.
- ESV wording checked with verse.py: Daniel 2:28–29, 45; 3:25, 28; 4:1; 6:8; 9:1; 2 Kings 24:1; 2 Chronicles 36:6; Psalm 118:22; Isaiah 8:14–15; 13:17; 21:9; Jeremiah 46:2; 51:11, 28; Ezekiel 14:14; 17:23; 28:3; Ezra 4:7; Matthew 13:32; 24:15; Luke 20:17–18; John 9:3; Hebrews 11:33–34; 1 Peter 1:2; Revelation 1:1, 19; 4:1; 12:11; 13:7, 15; 14:8; 18:2, 10.
- Another agent is editing chapters 7–12 in the same file. Every anchor here is in chapters 0–6, so both sets should apply in either order; run `--dry` on the live file again before publishing.

The repo was not touched. No lens scholar is quoted, or cited for the commentary’s own view. One is named, only as the holder of a view the commentary does not take, because it is certainly his published view: John Goldingay (the visions read as history retold as prophecy, a recognised form, not deceit). Porphyry, Jerome, Josephus, Berossus, Herodotus, Xenophon, Abydenus and Eusebius, and the Talmud (Baba Bathra 15a), are named for facts of history and reception.

## Historical questions, each with the other view at its strongest
- **1:1, “the third year of Jehoiakim” and the siege.** The note had the counting answer (Babylonian accession-year) but not the harder question: the Babylonian Chronicle records no siege of Jerusalem in 605. Added the critics’ case (the writer built a siege from 2 Kings 24:1 and 2 Chronicles 36:6–7) and the answer: the Chronicle’s conquest of all “Hatti” after Carchemish; Berossus (in Josephus) on Nebuchadnezzar hurrying home on his father’s death and leaving Jewish captives to follow; Jeremiah 46:2 dates Carchemish to the “fourth year”; “besieged” need mean only pressure until Jehoiakim submitted. Agrees with the 2 Kings 24, 2 Chronicles 36 and Jeremiah 25 notes (605 BC; Babylonian count).
- **Belshazzar and Nabonidus (5:1–4).** Already sound (“third ruler”, entrusted with the kingship). Named the sources for the fall: Herodotus and Xenophon (the festival) and the Nabonidus Chronicle (Cyrus’s army entered without a battle).
- **Darius the Mede (5:29–31).** Each view now at its strongest: for Darius = Cyrus, Cyrus’s age by one ancient report and his Median mother in Herodotus, and against it 9:1 “the son of Ahasuerus” (Cyrus’s father was Cambyses); the critical case stated exactly (the Medes expected from Isaiah 13:17 and Jeremiah 51:11; Darius I, who organised satrapies, and was father, not son, of Xerxes). The commentary’s view (a real ruler, identity uncertain) unchanged, in line with positions.json “History in the Old Testament”.
- **The Prayer of Nabonidus (4:31–33).** Now stated exactly (Nabonidus, Teima, seven years, a Jewish exile, glory to God Most High) and the differences listed; added Abydenus (in Eusebius), Nebuchadnezzar on his palace roof seized as by a god before he vanished. The commentary still reads chapter 4 as history, granting the outside evidence is thin.
- **The decree of 6:7.** Added the objection (Persian tolerance of religions) and the answer: the law made Darius not a god but for a month the only channel of petition.
- **The Greek instrument names (3:5).** The note mentioned the point; now the critics’ case and the answer: Greeks in the Near East before Alexander (Alcaeus’s brother in Babylon’s army), instruments travel with their names, and only three Greek words beside many Persian ones.
- **The Aramaic and Hebrew (2:4).** Added that “in Aramaic” may be a reader’s marker (as Ezra 4:7), that the switch does not fall at the seams, that some propose translation, and the commentary’s reading: chapter 7 deliberately belongs to both halves.
- **1:4, the Chaldeans.** The note made them only “Babylon’s learned class”. In 1:4 the word is first the people of southern Babylonia (Nebuchadnezzar’s dynasty); Daniel also uses it of diviners (2:2, 10). Added cuneiform, Akkadian and Sumerian.

## The introduction
- **Authorship.** “Jewish and Christian tradition has always held that he wrote the book” overstated the Jewish side: the Talmud says the men of the Great Assembly wrote it (as Ezekiel and the Twelve), probably meaning its final form. Corrected.
- **The date.** Added that the late date goes back to Porphyry (answered by Jerome); gave the believing late-date view at its strongest (Goldingay: a recognised form, history retold as prophecy, not deceit); added answers: the Writings placement and Daniel as statesman, Josephus counting him among the greatest prophets, Ben Sira also omitting Ezra, Ezekiel 14:14; 28:3 (pointing to the Ezekiel box), Imperial Aramaic and many Persian but three Greek loanwords, with the caveat that language alone cannot fix a date. positions.json “Daniel’s date” unchanged.
- **The Greek additions (new paragraph).** Prayer of Azariah and the Song of the Three (after 3:23), Susanna, Bel and the Dragon (the second lions’ den); the Old Greek (widely different in chapters 4–6) and the version bearing Theodotion’s name, which the church came to read (Jerome); not Scripture (1689 1.3; positions.json “Closed canon”).

## The New Testament’s use of Daniel 1–6, in both settings
- **2:28–29 and Revelation 1:1; 4:1.** Not mentioned before. Now: John takes the Greek Daniel’s phrase (“the things that must take place”), but Daniel’s “in the latter days” becomes “soon”, because the latter days have begun with Christ.
- **2:34–35, 44 and Luke 20:17–18.** The note fused the psalm and the stone. Now stated exactly: Luke 20:17 quotes Psalm 118:22; 20:18a echoes Isaiah 8:15; 20:18b is Daniel’s falling stone, with Luke’s verb for “crush” the one a Greek version of Daniel uses in 2:44. In Daniel the stone is the kingdom; Jesus claims it as the King. Matthew 21:44’s textual question noted.
- **2:18 and Paul’s “mystery”.** The Greek Daniel renders *raz* with *mystērion*.
- **Chapter 3 and Revelation 13.** Both settings now: image, enforced worship and death penalty in both; in Daniel the furnace is defeated, in Revelation the beast is “allowed to make war on the saints and to conquer them” (13:7) and the saints conquer by dying faithful (12:11), the “But if not” of 3:18.
- **4:1; 6:25 and 1 Peter 1:2.** The royal greeting “Peace be multiplied” and Peter’s greeting to the exiles.
- **4:12, 21 and Matthew 13:32.** Jesus’ birds in the branches echo Daniel 4 and Ezekiel 17:23 (the cedar God plants from David’s line).
- **4:30 and “Babylon the great” (Revelation 14:8; 18:2, 10).** Isaiah 21:9 joined to Nebuchadnezzar’s boast; Babylon as the proud world-city; judgment “in a single hour”. A short pointer added at 5:30.
- **6:22–23 and Hebrews 11:33–34.** Now: Daniel credits God’s angel, the narrator adds “because he had trusted in his God”, and Hebrews draws out that line; the same list remembers the friends who “quenched the power of fire”.
- The other NT texts in the brief (7:13, 9:27, 11:31, 12:2, 12:4, 7:9) fall in chapters 7–12.

## Christ in Daniel 1–6
- **The fourth man (3:24–25).** Box already aligned with positions.json “The angel of the LORD” (“best read”). The angel view is a little stronger (the Greek additions also speak of an angel), and the view now answers the king’s word “angel” (v. 28): the angel of the LORD is sent by God and speaks as God.
- **The stone** (2:34–35, 44–45) and the Luke 20 link as above. Checked and kept: 1 (Daniel as faithful Son of Judah, Luke 4:4), 2:11 and John 1:14, 4 (Philippians 2), 5 (the scale and 2 Corinthians 5:21), 6 (the sealed stone, Matthew 27:66; Pilate) — all framed as pattern, not prediction.

## Kingdoms and positions
- **Four kingdoms box (2:39–40, the one full box).** The critical case now at its strongest: Isaiah 13:17 and Jeremiah 51:11, 28 led readers to expect a Median kingdom; and the reading does not depend on the late date (a few early-date scholars read Greece as the fourth, as prophecy). The view adds 6:8 (“the law of the Medes and the Persians”): the prophets’ Medes came as partners in one empire. Babylon, Medo-Persia, Greece, Rome kept, consistent with the introduction and chapters 7–8.
- **Obeying the state (3:16–18; 6:10).** Both notes now say, in positions.json’s terms, that the disobedience was open, peaceful and ready to bear the cost: no hiding, flight or plot, and loyal service in all else.
- Checked and kept: 2:44–45 box (amillennial; the stone struck at the first coming; premillennial view given its strongest point; agrees with “The millennium”); 2:24–30 (Arioch); 2:35 cessationism line (agrees with “Cessationism”, held charitably); 4:36–37 box (Nebuchadnezzar’s conversion); 4:27 (*peraq*, the Vulgate “redeem with alms”, rejected).

## Words and text
- Checked and kept: *mum* (1:4), *saris* (1:3), “set it on his heart” (1:8), the names (1:7, meanings hedged), *ʿazda* (2:5), “ate the pieces of” (3:8), the clothing words (3:21), *bar elahin* and the KJV (3:25), *ʿir* “watcher” (4:13), the plural “gods” (4:8), *peraq* (4:27), MENE/TEKEL/PARSIN as weights (5:25–28), *daḥawan* (6:18), “came by agreement” (6:6). None reads a meaning off a word’s parts. No Greek or Hebrew explanation was removed.

## Pastoral rules
- **4:31–33 (counselling rule).** Added that Nebuchadnezzar’s madness is no warrant for reading mental illness as judgment on pride (John 9:3), and that anyone troubled in mind should go first to a pastor or biblical counsellor, then have a medical check.
- No abuse material in 1–6. 6:24 (the families) recorded, not approved: sound. Keller not named; N. T. Wright not named. Kierkegaard (“dizziness of freedom”), Asch and Chesterton’s *Orthodoxy* line are accurately reported.

## For Garry
- **No position change is needed.** Every change agrees with positions.json (“Daniel’s date”, “History in the Old Testament”, “The angel of the LORD”, “Obeying the state”, “Closed canon”, “The millennium”, “Cessationism”, “Inerrancy”).
- **Your call on naming Goldingay (introduction).** His is the best-known believing case for the late date, and certainly his published view. If you would rather name no scholar, change it to “some believing scholars hold…”.
- **Facts I am confident of but you may wish to check before publishing:** Abydenus’s roof story (Eusebius, *Preparation for the Gospel* 9.41); Alcaeus’s brother Antimenidas in Babylon’s army; “by one ancient report” for Cyrus’s age (Dinon, in Cicero); the Talmud’s Baba Bathra 15a. Each is stated cautiously.
- **Housekeeping, outside the verse notes (not changed).** The `theology` and `examples` fields of chapters 1–6 use hyphens in ranges (“vv. 1-2”, “Isa 39:6-7”) and straight apostrophes (“Babylon's”, “God's”), as in earlier books; and the 1:1–2 parallels list Matthew 24:15 as an NT parallel, which belongs to 9:27 rather than 1:1. A mechanical pass would tidy these.
