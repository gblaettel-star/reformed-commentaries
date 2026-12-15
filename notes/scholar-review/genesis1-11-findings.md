# Genesis 1–11 and the introduction: scholar-lens review (Wenham / Mathews / Hamilton as lens; Waltke and Walton for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/gen1.py: 34 edit operations (30 changes), BOOK='genesis'. Three are `intro_replace` on the book introduction (chapter key 0).
- /tmp/claude-0/s/678602637162/scratchpad/lens/gen1.raw.py: 28 asserted replacements, all in the `theology` and `examples` fields of chapters 1–11. They only change straight quotes and apostrophes to curly ones (house style). No `note` field is changed and nothing is deleted.

Test results:
- `apply.py --dry`: ok 34 edits for genesis.
- `quotecheck.py`: 15 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simgen1). The JSON loads, and the 1:5, 6:17–18 and 11:5–9 entries were read back in full.
- ESV wording checked with verse.py: Genesis 1:20, 24; 2:3, 7, 15; 3:15, 17, 21, 24; 4:2, 8–11, 21; 5:29; 6:6, 9; 7:19; 9:6, 11, 15; 11:3–4, 7; Exodus 20:11; 28:40–41; 29:8; Leviticus 8:13; Deuteronomy 2:25; 32:8, 10–11; Psalms 29:10; 33:9; 132:13–14; Isaiah 45:18; 66:1; 1 John 2:16. Counts checked against the chapter text: “God said” 10 times in chapter 1, “and he died” 8 times in chapter 5, “brother” 7 times in 4:2–11 (8 in the chapter).

The repo was not touched. Chapters 12–50 were not touched; 11:27, 14:19, 23, 36:1, 9, 37:2, 41:57 and 46:27 are only cited.

No lens scholar is quoted or cited for the commentary's view. Wenham, Mathews and Hamilton are not named anywhere. Newly named, each only as the holder of a view the commentary does not take:
- **Bruce Waltke** (the framework view, 1:5 box; his published view in his Genesis commentary).
- **John Walton** (the cosmic-temple, functional reading of the week, 1:5 box; *The Lost World of Genesis One*). He was already named in the 2:7 box.

## Other views at their strongest (the boxes)
- **1:5, the days.** Added Walton's reading: the week as the inauguration of the cosmos as God's temple, telling of functions, not material making, with God taking up his rest on day seven; so the chapter says nothing about the earth's age. The answer: a world pictured as God's temple is still a world he made in those six days (Exodus 20:11, “made … all that is in them”). Waltke is named beside Kline for the framework view. The landing (six ordinary days, a young creation) is unchanged, as positions.json requires.
- **1:2, the gap theory.** The finder's optional reason is now in. Verse 2 is a descriptive clause (subject first), not the next event that “became” would need. Isaiah 45:18 speaks of purpose (“he formed it to be inhabited”), not a ruin. Exodus 20:11 puts “all that is in them” inside the six days.
- **1:26–27, “Let us”.** The plural of majesty was listed but not answered (the finder's optional point). Now: Hebrew uses that plural with nouns (*Elohim* itself), but not clearly with a speaker's “let us”.
- **6:17–18, the extent of the flood.** Each side now has its strongest text. For worldwide: the promise that the waters will “never again become a flood to destroy all flesh” (9:15), which local floods since would seem to break if this one was local. For regional: “under the whole heaven”, the very phrase of 7:19, is used in Deuteronomy 2:25 for the peoples within the writer's horizon. The landing is unchanged: extent left to conscience (“The flood”).
- **9:6, capital punishment.** Added the other view's exegetical argument: the verb can be read as a forecast (“his blood will be shed”), not a command. The answer is from the verse's own reason clause, “for God made man in his own image”, which says why the life is forfeit. Agrees with “Capital punishment”.

## Exegesis and missed connections
- **2:1–2, God's rest.** God's rest is a king's rest in his house. Exodus 20:11 retells it with *nuach*, the root of the “resting place” of Psalm 132:14. Isaiah 66:1 asks what house could be “the place of my rest”. This is tied to Eden as sanctuary (2:8–9). The whole lens, and Walton above all, presses this. It does not touch the Sabbath box or its departure from 1689 22.7–8.
- **2:4, *toledot*.** The heading names where a story starts, not its subject's birth: Terah's generations are Abraham's story. So 2:4 introduces what came of the heavens and the earth, not a second creation account. This strengthens the “two creation accounts?” answer.
- **2:7, “a living creature”.** The same phrase is used of the animals (1:20, 24). The man is set apart by God's own forming and inbreathing, and by the image, not by being alive.
- **2:7, Paul's quotation.** This is now consistent with the 1 Corinthians 15:45 fix: Paul adds “first” and “Adam”, and “the last Adam” line is his own, not in Genesis.
- **3:1.** The serpent, and then the woman, never use the narrator's “the LORD God”, only “God”.
- **3:21.** “Garments” and “clothed” are the words used when Moses clothes Aaron's sons (Exodus 28:40–41; Leviticus 8:13). This is the Eden-as-sanctuary link the lens commentators draw. It is stated as a shared vocabulary, not a claim about sacrifice.
- **3:24.** “Guard” is the “keep” of 2:15: the task given to the man now passes to the cherubim.
- **5:29 and 6:6.** “Painful toil” (5:29) is the word of Adam's sentence (3:17). “Grieved” (6:6) shares that root, so the pain sin brought on man is felt first in God's heart. “Regretted” is now said to lie behind the *explanation* of Noah's name, not the name itself, which is a different root.
- **6:17, *mabbul*.** The word is kept for this flood, and outside Genesis it comes only at Psalm 29:10: the LORD enthroned over the flood.
- **8:1, the shape of the flood story.** The mirror of 7, 7, 40, 150 / 150, 40, 7, 7 days, with God's remembering at the centre. The overview already called 8:1 the hinge; the note now shows why.
- **10:5, the seventy nations.** Linked with Deuteronomy 32:8 (“divided mankind … fixed the borders of the peoples”), which uses the same verb as 10:5, 32. A brief, accurate note on the textual difference (ESV “sons of God”; the standard Hebrew text “sons of Israel”).
- **1:2, the hovering Spirit.** The verb comes again in the Law only in Deuteronomy 32:11, where the LORD finds Israel in a *tohu* (32:10). This is creation language for the exodus.
- **Introduction.** The *toledot* structure is now explained properly: the prologue, then ten sections under eleven headings, with Esau's twice (36:1, 9), and the heading naming where the story starts. Atrahasis's similar broad order (creation to flood) is noted, with the point that the likenesses show a shared world and the differences show Genesis correcting it.

## Overconfident claims and word claims
- **1:2, *tehom* and Tiamat.** The words are cognate, but *tehom* is not borrowed from the goddess's name. This guards against the common overclaim.
- **3:6.** “The same three John names” overstated 1 John 2:16. Now: much like John's three, though he is not quoting Genesis.
- **4:2, Abel.** “Abel's name means breath” is now: the name is spelled like *hebel*, and the story lets the wordplay speak. It is stated as wordplay, not etymology.
- **4:8.** “Brother seven times in this chapter” was wrong: there are eight, counting v. 21. It is seven in the story, vv. 2–11.
- **9:26, Shem.** “Shem means name” is now: “Shem” is the Hebrew word for “name”.
- **10:15, Heth.** The link between the Hittites of Canaan and the Anatolian Hittite empire is now marked as uncertain.
- **11:7.** “The builders said ‘Come, let us’ three times” was wrong: it is twice (vv. 3, 4), and God's is the third. Added the well-known sound-play *navlah* / *nilbenah*, stated as wordplay.
- **Introduction.** Typo fixed (“ours,, with”).

## House style
- gen1.raw.py replaces straight quotes and apostrophes with curly ones in the theology and examples fields of chapters 1–11 (28 places).

## Checked and left alone (sound)
- *Bara* (1:1), and the “When God began” uncertainty.
- *Tohu wabohu*.
- *Raqia*: the root argument is reported as others' view and answered from v. 20.
- Day two without “good”.
- *Mo'adim* (1:14).
- *Tanninim*.
- Image and likeness, and Irenaeus.
- The royal-image background.
- The Sabbath box (agrees with “The Lord's Day” and openly differs from 1689 22.7–8).
- The covenant-of-works box and Hosea 6:7.
- *Ezer kenegdo* (no part-reading).
- *Tsela* and *tardemah*.
- *Ish*/*ishshah* and *arum*/*arummim* (stated as wordplay).
- The headship box.
- The protoevangelium: the LXX masculine pronoun, and the Targums.
- The Marian box (finder's fix in place).
- The 3:16 box (finder's fix in place; agrees with “Genesis 3:15–16”).
- *Teshuqah* (three uses).
- 3:17 and 8:21, the two different words for “curse”.
- The Abel box (Hebrews 11:4).
- *Rabisu* at 4:7.
- Exodus 6:3.
- The Methuselah arithmetic.
- The 5:6–17 gaps box (Green and Warfield).
- The sons-of-God box (left open, with holders named, as positions.json).
- The open-theism box.
- *Kopher*/*kipper* (hedged).
- *Tevah* (Exodus 2:3, 5).
- The Dumbrell “establish” paragraph.
- The baptism box (finder's fix, points to 1 Peter 3:21).
- Gilgamesh “like flies”.
- The blood box (finder's fix).
- The curse-of-Ham misuse paragraph; the police are named at 9:18–23 and 3:16.
- The table of nations identifications (hedged).
- The Philistines and Caphtor.
- “Gate of god” for Babel.
- Ur of the Chaldeans, and the anachronism note.
- Terah's age and Acts 7:4.
- Cainan in the LXX and Luke 3:36.
- Paraphrases of 3:15 as “crush” (not presented as ESV quotations; consistent with the Romans 16:20 fix, which marks Paul's stronger verb).

## For Garry
- **No position change needed.** Every edit agrees with positions.json: “Six days”, “A young creation”, “Adam and Eve”, “The flood”, “The sons of God”, “Capital punishment”, “The Trinity”, “Genesis 3:15–16”, “The Lord's Day” and “Other authorship”.
- **Your call:** the 1:5 days box is now longer, about 520 words, with Walton added. The differ-box audit wanted it trimmed. If you want it shorter, the Augustine clause and the “cost” paragraph could be tightened. I did not cut anything.
- **Not done:** the chapter 4 title, “Am I My Brother's Keeper?”, has a straight apostrophe. Titles may feed navigation and search, so I left it for publish.sh or you.
