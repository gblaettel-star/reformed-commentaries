# Ezekiel 33–48: scholar-lens review (Block / Duguid / C. J. H. Wright / Taylor, with Zimmerli and Greenberg for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/eze3.py: 27 edit operations, BOOK='ezekiel'. Only chapters 33–48 (verseByVerse) are touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/eze3.raw.py: 1 asserted exact replacement in a field apply.py cannot reach: the chapter 41 overview, “given in 573 BC, fourteen years after” → “given about 573 BC, in the fourteenth year after” (matches the 40:1 note’s “about 573 BC” and the text’s own wording). Same style as the earlier raw files (`data/ezekiel.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 27 edits for ezekiel.
- `quotecheck.py`: 17 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/eze3/sim). Every assert passes and the JSON loads. Only these fields differ: verseByVerse of chapters 33, 34, 36–40 and 43–47, and the chapter 41 overview. No straight quotes or double spaces added.
- ESV wording checked with verse.py: Ezekiel 33:21–22; 34:13; 36:20; 37:5, 10–12; 38:2; 43:2, 4–5; 44:2, 10–11, 13; 47:1, 12; Leviticus 26:11–12; Numbers 3:9–10; 18:3, 23; Deuteronomy 18:7; Joshua 9:27; 2 Kings 23:8–9; Ezra 8:20; Isaiah 26:19; 51:1–2; 52:5; Daniel 12:2; John 3:5; 9:34; 10:11, 15–16; Romans 2:24; 2 Corinthians 3:3, 6; 6:16; 7:1; 1 Thessalonians 4:8; Revelation 11:1–2, 11; 18:1; 20:8–9; 21:15, 23; 22:1–2.
- Note: other agents are editing other Ezekiel ranges in the same file. Anchors are only in chapters 33–48, so the file should still apply after theirs; run `--dry` again on the live file before publishing.

The repo was not touched. No lens scholar is quoted, cited or named in the notes. Named holders of views: Julius Wellhausen (44:10–14, the priests and Levites), Maimonides (40:1–4, the temple to be built), Hananiah son of Hezekiah in the Talmud, Shabbat 13b (45:13–17).

## Dating and history
- **33:21–22.** “A survivor, worn out from the long journey” was an invented detail; the text says “a fugitive from Jerusalem”. Corrected. The 585 BC date and the “eleventh year” variant are already in the entry’s Note.
- **33:22, the muteness.** The note said God opened his mouth “the night before”; the text says the hand of the LORD came in the evening and his mouth was opened by morning. Also added that the muteness was never total (3:27): wording now agrees with the 3:25–27 and 24:25–27 notes.
- **41 overview (raw).** “Given in 573 BC, fourteen years after” → “about 573 BC, in the fourteenth year after”, matching the 40:1 Note and Ezekiel’s own count.
- **37:1–2.** “The same plain where Ezekiel first saw the glory” is wrong: he first saw it by the Chebar canal (1:1, 28). Now “saw the glory a second time” (3:22–23).

## The New Testament’s use of Ezekiel 33–48, in both settings
Already well handled: 36:25–27 and John 3:5 (with the box); 37:9–10 and John 20:22; 39:17–20 and Revelation 19:17–18; 38:22 and Revelation 20:9; 43:2 and Revelation 1:15; 47:1–12 and John 7:37–39; 48:31–34 and Revelation 21:12–14; 37:27 and Revelation 21:3. Gaps filled:
- **34 and John 10.** New paragraph at 34:23–24: in Ezekiel the shepherds are Judah’s rulers and the flock Israel gathered to “the mountains of Israel”; in John the false shepherds are the leaders who have just thrown out the healed man (John 9:34), and the one Shepherd gathers “other sheep” too (John 10:16), by laying down his life.
- **36:20 and Romans 2:24.** Paul’s wording follows the Greek of Isaiah 52:5, with Ezekiel’s thought behind it; the two settings distinguished (dishonour through exile; dishonour through breaking the law one boasts in).
- **36:26 and 2 Corinthians 3:3.** “Tablets of human hearts” is literally “fleshly hearts”, the Greek of Ezekiel’s “heart of flesh”, set against Sinai’s stone, in a passage on the new covenant (3:6).
- **36:27 and John 3:5.** Added that Jesus applies the national promise to each person.
- **37:10 and Revelation 11:11.** “A breath of life from God entered them, and they stood up on their feet”: the witnessing church raised, as the Revelation 11 notes read it.
- **37:14 and 1 Thessalonians 4:8.** “God, who gives his Holy Spirit to you” echoes the Greek of this verse; given to Gentiles as the ground of holy living.
- **37:27 and 2 Corinthians 6:16.** Paul joins Leviticus 26:11–12 to this verse; in Paul the dwelling is the church, so the promise becomes a call to holiness (7:1).
- **38:2 and Revelation 20:8.** In Ezekiel Gog is a ruler and Magog his land; in Revelation both names are the nations “at the four corners of the earth”.
- **40:3 and Revelation 11:1–2; 21:15.** The measured temple in Revelation is God’s worshipping people, kept safe while the outer court is trampled; and the angel’s golden rod measures the new Jerusalem.
- **43:2 and Revelation 21:23.** The earth shining with his glory, and the city lit by the glory of God and the Lamb.
- **47:12 and Revelation 22:1–2.** The differences now drawn out: temple → throne (no temple), many trees → the tree of life, a healed sea → healing “for the nations”.

## Exegesis
- **33:24.** The survivors’ “Abraham was only one man” is Isaiah 51:2’s reasoning, rightly used there to those who “pursue righteousness”, wrongly claimed here by the violent and idolatrous.
- **37:12–14.** The note made the vision “point to the resurrection of the body” without qualification. Added (as Block and Duguid would press) that the vision itself is about the nation (v. 11) and does not yet teach individual resurrection in so many words; Daniel 12:2 soon says it plainly.
- **36:26, Papyrus 967.** The existing note (36:23b–38 missing; the Masada scroll has it) was accurate. Added that the same papyrus puts chapter 37 after 38–39, that whether this is an earlier edition or one copy’s peculiarity is debated, and why the Hebrew order reads well (Spirit promised in 36:27, Spirit raising the bones in 37:14).
- **44:7.** Besides the Carites, added the other common proposal: temple servants descended from the Gibeonites (Joshua 9:27; Ezra 8:20).

## Other views
- **44:10–14, priests and Levites.** No note faced the best-known critical claim on Ezekiel 40–48 (Wellhausen: the priest/Levite distinction begins here, and Numbers 3 and 18 are later). New paragraph with its strongest case (a demotion to what all Levites already did would be no punishment), and this commentary’s view: Ezekiel demotes men who had served as priests (“the priests of the high places”, 2 Kings 23:9), and his wording takes up Numbers 18:23. Consistent with positions.json “Inerrancy” (which already names Wellhausen for the Pentateuch).
- **40:1–4 (the hub box).** Added the Jewish reading: a third temple looked for in the messianic age; Maimonides held that Ezekiel’s house is the one still to be built. The box’s own view is unchanged.
- **44:1–3, Mary.** The other view had no case. Added its reasoning (the Lord entered through Mary, so no one else may; “brothers” as cousins or Joseph’s sons), then the existing answer; agrees with positions.json “Mary” (she bore other children).
- **45:13–17.** “An old tradition says…” made exact: Talmud, Shabbat 13b, Hananiah son of Hezekiah.
- **One full box per debate.** 37:11 (1948), 39:25–29 (ethnic Israel) now point to 11:17–20; 46:1–3 (Sabbath) to 20:9–12.

## Positions and pastoral rules
- **37:11 (1948).** “Many who disagree on the details share the hope…” did not own positions.json. Now: this commentary holds with humility that Romans 11 looks for a future turning of many Jewish people to Christ, within the one people of God, and the modern state is not the fulfilment of this vision (“All Israel will be saved”; “Israel today”).
- **37:11, suicidal thoughts.** “Tell someone you trust and get help today” → your pastor or a mature Christian friend, and your doctor too; emergency services if in immediate danger (the counselling order, with a safety line).
- Abuse rule already met at 34:4 and 34:7–10 (report to the police). Counselling elsewhere not raised.

## Checked and left alone
- Dates: 33:21 Note (January 585 BC, “eleventh year” variant), 32:17 (March 585), 40:1 Note (about 573 BC), 43:3 (“nineteen years”, 592 to 573), 40:3 (Ezekiel about fifty if 1:1 is his age), 33:27–29 (582 BC, Jeremiah 52:30). All agree with the 586 BC (587 on some reckonings) used in Kings and Jeremiah.
- Hebrew: 36:15 (*kāšal*/*šākal*, two letters in different order), 35:6 (*dam*/Edom), 34:24 (*nāśîʾ*), 37:1–14 (*ruach*), 38:2 (Rosh), 40:1 (*rosh hashanah*, only here), 43:15 (*har’el*/*ari’el*, rightly refusing the “mountain of God” etymology), 48:15 (*ḥol*): accurate, none read off a word’s parts.
- Textual notes at 34:16, 37:19, 37:23, 40:30, 40:44, 40:49, 42:20, 45:1, 45:5, 45:20 match the ESV notes and the Greek.
- Boxes at 33:10–11, 33:12–16, 34:13–15, 36:24–25 (two), 38:1–6, 40:38–49, 43:22–27, 44:23–24, 45:21–24, 47:8–9, 47:15–20, 48:1–7 agree with positions.json and the earlier box review.
- The Keller line at 36:26 keeps the required form. No N. T. Wright.
- 44:1–3 note that the prince is a man (45:22; 46:16), 37:24–25, 45:21–24 box: consistent.
- Facts: Eagleton, *Hope Without Optimism*; Berger, Berger and Kellner, *The Homeless Mind* (1973); Eliade; L’Oréal slogan; Herod as Idumean; Megiddo/Hazor/Gezer six-chamber gates (hedged); Dead Sea salinity and the 1,200 m drop: sound.

## For Garry
- No position change is needed.
- Edit 24 (44:10–14, Wellhausen) adds a “This commentary’s view” on a question of composition inside the notes; if you would rather keep such questions in the introduction, it can be dropped without affecting the rest.
- Edit 20 names Maimonides in the 40:1–4 box. I am confident of the substance (Mishneh Torah, Laws of the Temple 1:4, speaks of the future building “written in Ezekiel”), but if you prefer no named Jewish authority there, the sentence can end at “in the days of the Messiah”.
