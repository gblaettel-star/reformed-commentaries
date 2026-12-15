# Exodus introduction and 1–18: scholar-lens review (Stuart / Alexander / Mackay as lens; Childs for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/exo1.py: 39 edit operations (36 changes), BOOK='exodus'. One is an `intro_replace` on the book introduction (chapter key 0). Only the introduction and chapters 1–18 are touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/exo1.raw.py: 34 asserted replacements, all in the `theology` and `examples` fields of chapters 1–18. They only change straight quotes and apostrophes to curly ones (house style). No `note` field is changed and nothing is deleted.

Test results:
- `apply.py --dry`: ok 39 edits for exodus.
- `quotecheck.py`: 28 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simexo). The JSON loads, no straight quotes are left in those fields of chapters 1–18, and the 3:14 and 17:5–7 entries were read back in full. The parallel review's exo2.raw.py and exo2.py were then run on the same copy and also pass, so the two pairs can be applied in either order.
- ESV wording checked with verse.py: Genesis 1:9, 20; 8:1; 9:7; 19:28; 50:24; Exodus 1:7, 10; 3:2, 6, 12, 14; 6:2–3, 7; 7:15; 8:1, 20; 9:1, 8, 13–14, 16; 10:1; 12:37, 39; 14:7, 16, 22, 25; 16:4, 15, 31, 33–34; 17:6; 19:18; Numbers 3:28, 43; 9:12; 33:10–11; Deuteronomy 4:20; 6:16; 7:7; 32:4, 15; 1 Kings 8:9; 9:26; Psalms 34:20; 78:24; Matthew 4:7; 12:28; Mark 12:26–27; Luke 11:15, 20; 20:37; John 6:31–32; 19:36; Acts 7:25, 27, 35, 52; 17:25; Romans 9:17; 1 Corinthians 5:7; 10:4–6; Hebrews 3:8; 9:4; 11:23, 29; Revelation 1:4, 8; 15:3–4.

The repo was not touched. Chapters 19–40 were not touched (19:18 is only cited).

No lens scholar (Stuart, Alexander, Mackay, Childs) is quoted, cited or named. Newly named, each only as the holder of a view, and each certain from their published work:
- 1:8 box: Eugene Merrill and Bryant Wood (early date); Kenneth Kitchen and James Hoffmeier (thirteenth-century date).
- 7:14–18 box: Greta Hort (the natural chain of plagues).
- 12:37–42 box: John Wenham and Colin Humphreys (*elef* as clan or unit).
- 14:21–25 box: James Hoffmeier (a frontier lake north of the Gulf of Suez).

## New Testament use, explained in both settings
- **3:6, Mark 12:26.** The note cited only Matthew 22:31–32. It now quotes Mark's “in the passage about the bush” (with Luke 20:37), says what the words meant to Moses (the promises to the fathers still stand), and adds that Jesus' argument does not rest on a present tense, since the Hebrew has no verb, but on God naming himself their God after their death.
- **2:13–14, Acts 7.** Stephen's “This Moses, whom they rejected … God sent as both ruler and redeemer” (Acts 7:35) is now set in the thread of his speech: Israel turned on Joseph and Moses, and now on “the Righteous One” (7:9, 27, 52).
- **9:13–17, Romans 9:17.** Paul does not follow the Greek translation's softened “you were preserved” but writes “I have raised you up”, God bringing a man onto the stage of history, and sets Pharaoh beside the mercy shown to Moses (Romans 9:15).
- **8:16–19, Luke 11:20.** The finger of God now quoted, with Matthew's “Spirit of God”, and the sharp point of Jesus' use: Pharaoh's magicians owned God's finger, while some who saw it in Jesus said “Beelzebul” (Luke 11:15).
- **12:14–20, 1 Corinthians 5:7.** In Exodus the reason for unleavened bread is haste (v. 39); leaven as a corrupting influence comes later (Matthew 16:6). Paul's “Cleanse out the old leaven … as you really are unleavened” is now explained: clear out sin because the lamb has been sacrificed; become what you are. The box's single quotation of 5:7–8 is left as it is (the differ-box audit asked for one).
- **12:46, John 19:36.** John's wording is closest to Psalm 34:20 (“He keeps all his bones”). Jesus is both the Passover lamb and the righteous sufferer God kept.
- **14:26–31, 1 Corinthians 10:1–5 and Hebrews 11:29.** Paul's point was missing: it is a warning (“Nevertheless, with most of them God was not pleased”, 10:5) to Corinthians trusting baptism and the Supper while flirting with idols. Hebrews 11:29 was not used anywhere in these chapters. It is added: the same water was a road for faith and a grave for presumption.
- **15:13–18, Revelation 15:3.** The note quoted Revelation 15:3 as if it were the Song of the Sea. It now explains both settings. The victors stand beside a sea of glass as Israel stood by the sea. Their song's words are drawn from the Psalms and prophets, but its heart is Exodus 15:11 (“Who will not fear … For you alone are holy”, Revelation 15:4). Where Exodus 15 ends with the nations trembling, Revelation ends with them coming to worship.
- **16:4–8, John 6:31–35.** The crowd's quotation (“He gave them bread from heaven to eat”) and Jesus' double correction are now explained: the giver was the Father, not Moses, and the true bread is Jesus himself.
- **17:5–7, 1 Corinthians 10:4.** It now gives the background: Jewish tradition of a rock or well that went with Israel; but Paul's Rock is a person, the “Rock” of the Song of Moses (Deuteronomy 32:4, 15). The LORD who stood on the rock and went with Israel was Christ.
- **17:1–4 and 5–7, Deuteronomy 6:16 and Hebrews 3:8.** Moses turned Massah into the command Jesus quoted in his own wilderness test (Matthew 4:7), and Hebrews uses Psalm 95's Meribah warning for Christians.
- Checked and kept: Hebrews 11:23–28 (2:2, 2:11, 2:15, 12:7–11, 12:21–24), Acts 7:20–34 (chapters 2–3), Hosea 11:1 / Matthew 2:15 (4:22), 2 Timothy 3:8 (7:11), Revelation 8–16 (7:19–21; 10:21–23), Revelation 2:17 (16:34), 2 Corinthians 8:15 (16:16–18), John 1:29 and 1 Peter 1:19 (12:3–6), Luke 9:31 (introduction).

## Other views at their strongest (the boxes)
- **1:8, the date of the exodus.** Each side is now named and given its best evidence. Early date: 1 Kings 6:1 and Judges 11:26. Late date: Raamses, the new hill-country villages from about 1200 BC, and 480 as twelve generations. The early-date answer is now in the box too (an updated place-name; 1 Kings counts years). The landing now says, as positions.json does, that the commentary leaves the date open. This was the differ-box audit's optional point.
- **3:14, a new box: God's being or his presence?** The classical reading (aseity, with the Greek “I am the one who is”) is set against the strongest modern case. The Hebrew verb speaks of active presence; the setting is “I will be with you” (v. 12); reading a philosophy of being into it imports Greek ideas. The landing: the two belong together, for only the God who depends on nothing can promise to be all his people need (Acts 17:25; Revelation 1:4). This agrees with the chapter's theology section, and no position changes. No holder is named, because I could not be certain of any one Christian scholar's exact wording.
- **7:14–18, natural or miraculous?** Hort's chain theory is now named and described. The answer gains its strongest point: no chain of natural causes reaches a midnight death of the firstborn alone (12:29).
- **12:37–42, the numbers.** The other view is named, and its best argument is added: 22,273 firstborn (Numbers 3:43) is very few for two million people. So is the reply: the tribal totals add up only as thousands, and the census silver matches 603,550. This agrees with the Numbers 1:20–46 box and with “The exodus” in positions.json (the plain reading of large numbers).
- **14:21–25, the Red Sea or a Sea of Reeds?** “Some place the crossing at a shallow lake” undersold the view. It now names Hoffmeier's frontier lake north of the Gulf of Suez, explains that the name “Red Sea” comes through the Greek translation, and adds the strongest counter-evidence: *yam suph* also names the Gulf of Aqaba (1 Kings 9:26), and seemingly the Gulf of Suez (Numbers 33:10–11). The landing is unchanged.
- Checked and left: 1:18–19 (truthfulness), 2:11–12, 3:2–3 (angel of the LORD), 4:21–23 (hardening; the audit's fix is in place and agrees with “Sovereignty and providence” and the 1689 3.3 wording at 9:13–17), 6:1–3, 7:11–13, 9:13–17, 12:14–20, 15:25–27 (healing; the audit's fix is in place), 16:13–18 (honeydew; the audit's fix is in place), 16:28–30 (Sabbath; it names the departure from 1689 22.7–8 and points to 20:9–11), 17:14–16 (Amalek), 18:19–23. 13:3–10 is already a plain paragraph, as the audit asked.

## Exegesis and missed connections
- **1:7.** “Increased greatly” is the Hebrew for “swarm”, the verb of Genesis 1:20 and 9:7: the creation blessing coming true.
- **1:10.** “Escape from the land” is literally “go up from the land”, the words of Joseph's dying promise (Genesis 50:24).
- **6:1–3.** The note's view now has its grammatical support. God appeared “as” God Almighty, in that character, and the same small word most likely governs “by my name the LORD”. The speech says how Israel will come to know the name: “you shall know that I am the LORD … who has brought you out” (v. 7).
- **6:14–27.** The note said the genealogy was selective but gave no evidence. It now cites the Amramites among Kohath's 8,600 males (Numbers 3:27–28) and the 430 years. This supports the 12:40 textual note, which points back here.
- **8:16–19.** The structure of the first nine plagues is now shown in full: in each set the first is announced in the morning (7:15; 8:20; 9:13), the second with “go in to Pharaoh” (8:1; 9:1; 10:1), and the third comes unannounced.
- **14:21.** The wind that drives back the sea echoes the flood (Genesis 8:1).
- **14:25.** “Drove heavily” shares the root of Pharaoh's “heavy” heart and of God's “glory”. This completes the wordplay set out at 7:14–18.
- **7:11.** *Ḥarṭummim*, “magicians”, is borrowed from an Egyptian title for a chief lector priest; Joseph met the same men (Genesis 41:8).

## Overconfident or wrong claims
- **9:8, the kiln.** “The furnace where Israel's bricks were fired” was wrong: Egypt's mud bricks were mostly sun-dried. The note now says *kivshan* is a kiln or furnace, and links it to the same word at Sodom (Genesis 19:28) and Sinai (19:18).
- **12:7.** “Not the threshold, so that no one would tread on it (Hebrews 10:29)” was an invented reason, and it sat awkwardly beside the note at 12:22, which says the “basin” may be the threshold. It is now simply the doorposts and lintel.
- **16:34.** “Placed there later, with Aaron's staff (Hebrews 9:4)” blurred the sources. Exodus says “before the testimony”, Hebrews says in the ark, and by Solomon's day only the tablets were inside (1 Kings 8:9).
- **Egyptian gods (8:2; 9:23; 1:22; 4:9).** The lens commentators warn against matching each plague to one god. Heqet is kept, with a note that Exodus does not name her. Nut, Seth and Osiris at the hail are replaced by a general statement. The Nile itself was not the god: “its yearly flood was worshipped as the god Hapi” (1:22; 4:9), which now matches 7:14–18. Ra at the darkness (10:21) is kept, because Pharaoh was “son of Ra”.
- **12:37, Succoth.** It now says the name means “booths” in Hebrew and may be the Hebrew form of the Egyptian Tjeku. It is probably in the Wadi Tumilat.
- **Introduction.** “Its monuments did not record defeats” is now “seldom”, with the further reason that little written material survives from the damp eastern delta.

## Word meanings and names (wordplay stated as the text's wordplay)
- **3:2, *seneh*.** “A worthless thorny shrub” overstated. Now: a thorny desert shrub, whose name sounds like “Sinai”, and the text *may* let it hint at the mountain.
- **3:15, YHWH.** “Formed from the verb ‘to be’” claimed too much. Now: the text ties the name to *ehyeh* in v. 14, and the name, most likely an older form of the same verb, says “he is”.
- **1:15, the midwives.** “Beauty” and “perhaps Splendour” are now: Shiphrah from a root meaning “be beautiful”; the meaning of Puah uncertain.
- Checked and kept: Moses (2:10, an Egyptian name with the Hebrew pun, already hedged), Gershom (2:22, “sounds like”), Zipporah, Eliezer (the ESV note), Massah and Meribah, Marah, manna (16:15, the text's own explanation), *yam suph* (10:19 and 14:21–25), *pesach* (12:11, hedged), *torah*/*yarah* (15:25), *ga'al* and *padah*, *shalish* (14:7), the three hardening verbs (7:14–18; checked against the Hebrew references).

## House style
- exo1.raw.py replaces straight quotes and apostrophes with curly ones in the theology and examples fields of chapters 1–18 (34 places).

## Checked and left alone
- Garry's decisions and positions.json: the hardening (introduction, 4:21–23, 9:8–12, 9:13–17, 11:9–10: God ordains it without being the author of sin; judicial; Pharaoh fully responsible); the angel of the LORD (3:2–3; 14:19, the Son, “best read”); the exodus (date open; large numbers; real miracles); Passover and the Lord's Supper (12:14–20, fulfilled, Supper as its new form); the Sabbath (16:23–30, a gift, fulfilled in Christ, the 1689 departure named); one people of God; the death of the firstborn (11:4–8 [6], honest about the grief, judgment after nine warnings).
- Keller is not used in these chapters. Brueggemann (1:13–14), Pieper (5:3–5), Fromm (16:1–3), Stott (12:12–13) and the Coleridge anecdote (13:14–16, “is reported”) are accurate as given.
- Abuse and counselling: nothing in these chapters calls for new wording.

## For Garry
- No position change is needed.
- The 3:14 box is new. The commentary already held both senses of the name (the chapter's theology section says “aseity”), so the box only sets out the debate and lands where the notes already stand. Drop it if you would rather keep 3:14 without a box.
- Several boxes now name scholars as holders of views (Merrill, Wood, Kitchen, Hoffmeier, Hort, Wenham, Humphreys). All are well-known published positions. If you prefer fewer names, each name can be removed without changing the sentence's sense.
