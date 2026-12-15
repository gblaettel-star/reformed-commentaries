# Hosea: scholar-lens review (Kidner / Hubbard / Stuart / Garrett, with Wolff and Andersen–Freedman for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp1.py: 26 edit operations, BOOK='hosea' (1 in the introduction via `intro_replace`, 25 in verseByVerse of chapters 1–6 and 8–14).
- No raw file was needed. No overview, theology, keyVerse, examples or reflection field needed a change.

Test results:
- `apply.py --dry`: ok 26 edits for hosea.
- `quotecheck.py`: 13 cited quotes checked, 0 suspect.
- Applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/mp1/sim). The JSON loads. Only the introduction overview and verseByVerse of chapters 1–6 and 8–14 differ. No double spaces, straight quotes or hyphen-dashes added.
- ESV wording checked with verse.py: Exodus 3:14–15; 4:22; 21:32; Numbers 6:2; Deuteronomy 29:23; Joshua 7:2; 2 Samuel 3:14; 1 Kings 11:29–31; 2 Kings 9:6, 27; 10:13–14; 15:29; Psalm 103:13; Isaiah 2:2; 49:15; Genesis 19:25; Matthew 12:7; Mark 12:33–34; Luke 23:30; Romans 9:24–25; 2 Corinthians 9:10; Colossians 2:16–17; Revelation 6:16.

The repo was not touched. No lens scholar is quoted, cited or named in the notes.

## The New Testament’s use of Hosea, in both settings
- **1:10 and 2:23 in Romans 9:25–26 and 1 Peter 2:10.** Both settings were already well given (1:10–11 [5]–[6]). Added at 2:21–23 what a reader comparing will notice: Paul puts 2:23 before 1:10, writes “I will call” (picking up “whom he has called”, Romans 9:24), and has “beloved” for “mercy”, a reading found in some copies of the Greek.
- **6:6 in Matthew 9:13 and 12:7.** The note said Matthew’s “mercy” follows the Greek “as the ESV notes”; the ESV has no such note. Now: the Greek renders *hesed* with its word for mercy. Matthew 12:7 was quoted but never explained in its setting; now the hungry disciples and the Sabbath grain, with the same fault (ritual above loyal love) as in Matthew 9. Added Mark 12:33–34, already in the parallels but not used.
- **6:2 and the third day.** Kept the careful “Neither names Hosea”. Added that the Targum reads the third day as the day of the resurrection of the dead, with the honest caveat that it was written down after the New Testament and is not Paul’s source.
- **10:8 in Luke 23:30 and Revelation 6:16.** Added that Jesus gives Hosea’s two cries the other way round, that Revelation joins them into one (“the mountains and rocks… Fall on us and hide us”), and the three settings: Samaria before Assyria, Jerusalem and AD 70 (as the Luke 23 note), the last day.
- **11:1 in Matthew 2:15.** Added that Matthew translates the Hebrew; the Greek has ‘his children’, which would not serve his point. The typology paragraph was already sound.
- **13:14 in 1 Corinthians 15:55.** The earlier clash with the 1 Corinthians note is fixed on the NT side (it now takes the promise reading, as the Hosea note does). Brought the Hosea note level with it: Paul says “death” twice where Hosea has Death and Sheol; the Greek has ‘penalty’ for ‘plagues’ and ‘Hades’ for ‘Sheol’.
- **10:12 and 2 Corinthians 9:10.** The parallel was listed but not explained: Paul’s “harvest of your righteousness” echoes the Greek of this verse (the ‘fruits’ of righteousness).
- **2:11 and Colossians 2:16–17.** Hosea’s “feasts, new moons, Sabbaths” is the triad Paul calls a shadow whose substance is Christ. Added in a sentence; agrees with positions.json “The Lord’s Day”.
- Checked and sound: 2:19–20 with Ephesians 5:25 and 2 Corinthians 11:2; 3:2 with 1 Peter 1:18–19; 11:8 with Romans 8:32; 12:4 and 12:13 with John 1:51 and Acts 3:22; 14:2 with Hebrews 13:15 (fruit of lips); 14:9 with 1 Peter 2:8.

## Exegesis and word claims
- **1:6, *racham* and the womb.** The note drew “I will no longer feel for you as a mother does” from the root’s link with “womb”, which reads a meaning off the word’s root. Kept the Hebrew and Isaiah 49:15; added that the same verb is used of a father (Psalm 103:13), so the sense is a parent’s tender pity.
- **1:9, *lo ehyeh*.** Added the echo of “I AM WHO I AM” (Exodus 3:14), the covenant name withdrawn, as “many hear”.
- **2:19, the bride-price.** “Many see here the bride-price” is now supported from the grammar: the same verb and preposition of price as 2 Samuel 3:14 (Michal).
- **4:17, “leave him alone”.** Added the reading that the words are spoken to Judah, continuing v. 15; the note’s own reading kept, landing “either way”.
- **4:15, Beth-aven.** Added that a village of that name lay near Bethel (Joshua 7:2), which makes Hosea’s pun sharper.
- **5:13, King Jareb.** Added that the letters redivided read *malki rab*, “great king”, an Assyrian royal title; hence the ESV text.
- **8:4, “not through me”.** Added that God himself gave Jeroboam I the ten tribes (Ahijah) and had Jehu anointed, so Hosea means the coups of his own day; the reading that he rejects the whole northern throne is given.
- **9:10, “consecrated themselves”.** The Nazirite verb (Numbers 6:2): set apart, but to Baal.
- **11:8, “my heart recoils”.** Added that the verb is the one used of the cities God “overthrew” (Deuteronomy 29:23; Genesis 19:25): instead of overthrowing Ephraim, God lets his own heart be overthrown.
- **12:5, the memorial name.** The note said “the LORD, the God of hosts” was the name given at the bush; only “the LORD” was. Corrected, and “memorial name” tied to “remembered” in Exodus 3:15.
- **3:2.** “The law valued a slave at thirty shekels” now says exactly what Exodus 21:32 does (payment for a slave gored by an ox).
- **3:5.** “The latter days” tied to Isaiah 2:2.
- **14:2.** “See the box below” pointed to a box that does not exist; now “see Uncertain wording below”.

## Dating and history
- **1:5.** The broken bow in the Valley of Jezreel: added Tiglath-pileser III’s campaign about 733 BC (2 Kings 15:29) and the Assyrian province governed from Megiddo.
- Checked and consistent with the Kings, Isaiah and Micah notes: Hosea about 755–715 BC; Jeroboam II’s death about 753; six kings after him, four murdered (2 Kings 15:10, 14, 25, 30); the Syro-Ephraimite war 734–732; Samaria’s fall in 722 after a three-year siege; 701 BC for 1:7; Hezekiah co-regent from about 729 and sole king from 715, which fits the heading. Jehu “nearly a century earlier” (841 BC) and Jeroboam II as his great-grandson are right. Menahem at Tiphsah (13:16) and Hazael (2 Kings 8:12) right. Shalman/Beth-arbel left uncertain, rightly.

## Other views
- **Threat or promise (13:14 box).** The threat reading now has its strongest textual argument (the last line, “Compassion is hidden from my eyes”). The commentary’s view (promise) is unchanged, with a sentence that Paul’s use stands on either reading.
- Checked and left alone (one full box each, agreeing with positions.json): 1:2 (Hosea’s marriage; real, Gomer most likely fell later); 1:10–11 (the full Israel box, in positions.json’s words, with Calvin named); 3:1 (“another man”); 3:5 and 14:5–7 (point to 1:10–11 and 2 Samuel 7:16–17); 6:1 (who speaks). The 6:7 “like Adam” note gives “at Adam” fairly and agrees with positions.json on the covenant of works.

## Pastoral rules
- **Introduction.** The abuse line said “seek safety at once” but not “report it to the police”; added.
- Checked and sound: 2:2–5 [8], 2:6–8 [5], 2:9–13 [3], 3:1 [7] (divorce in line with positions.json “Grounds for divorce”; reconciliation weighed with the elders; abuse to the police), 3:2–3 [7], 4:14 [5] (abuse reported); 5:15 [3] (pastor or biblical counsellor, then a doctor; crisis help the same day); 9:14 [7] (miscarriage and loss handled tenderly); 13:16 (atrocity not approved).
- Keller appears once (introduction), in the permitted form. N. T. Wright not named.

## Checked and left alone
- Word claims: *ammi*/*ruhama* (2:1), *baal* as “master/husband” (2:16), *hesed*, *rachamim*, *emunah* (2:19–20), *parats* (4:2), *qedeshot* (4:14), “sure” and amen (5:9), *pere*/Ephraim (8:9), the rhyme of 8:7, *kemarim* (10:5), “rain”/“teach” (10:12), cords of a man (11:4), “yoke”/“infant” (11:4), Jacob and “heel” (12:3), *kena‘an* “merchant” (12:7), Gilead/Gilgal/*gallim* (12:11), Ephraim and “fruitful” (9:16; 13:15), *qotev* (13:14), “bulls, our lips” (14:2): accurate; none reads a meaning off a word’s parts.
- 4:3 (creatures listed in reverse of Genesis 1), 6:9 (Shechem a city of refuge), 7:7 (the four murdered kings), 11:10 (“from the sea”), 14:8 (God as a tree, only here): sound.

## For Garry
- No position change is needed. Hosea’s marriage still has no positions.json entry (already raised in the differ-box round); the notes keep the stated view.
- Optional: the chapter 1 theology field uses hyphens in ranges (“2 Kgs 10:30-31”, “vv. 4-9”), as do other theology fields in the book; it is the field’s existing style, so left alone.
