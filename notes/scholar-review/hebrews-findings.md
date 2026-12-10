# Hebrews: scholar-lens review (O’Brien / Lane / Bruce as lens)

Edit file:
- /tmp/claude-0/s/678602637162/scratchpad/lens/heb.py: 39 edit operations (36 changes), BOOK='hebrews'.
- No `note` field needed changing and no paragraph or entry is deleted, so there is no heb.raw.py. (One sentence inside the 8:10–11 Sabbath paragraph is cut by an ordinary `replace`.)

Test results:
- `apply.py --dry`: ok 39 edits for hebrews.
- `quotecheck.py`: 10 cited quotes checked, 0 suspect.
- The file was also applied to a scratch copy of the data, and the introduction was read back in full.
- ESV wording checked with verse.py: Proverbs 3:21; 1 Samuel 2:35; Isaiah 26:11; Isaiah 50:5; Exodus 34:6; Acts 3:15; 4:36; 13:33; 18:24, 26; Romans 15:26; Colossians 2:16–17; 1 Timothy 3:3; Hebrews 1:11; 2:16–17; 3:14; 4:3, 9; 8:9; 10:27; 11:32; 13:22.

The repo was not touched. The Pastoral Epistles were not touched (1 Timothy 3:3 is only cited).

No lens scholar (O’Brien, Lane, Bruce) is quoted, cited or named. Newly named, each only as the holder of a view or proposal the commentary does not take, or as a historical source:
- Introduction: Martin Luther (Apollos), Tertullian (Barnabas), Clement of Alexandria (Luke as translator of Paul), Adolf von Harnack (Priscilla).
- 1:5 box: Augustine (“today” as eternity’s present, i.e. eternal generation read from Psalm 2:7).
- 4:9–10 box: John Owen (already named in that note for reading v. 10 of Christ), now as a holder of the confessional Sabbath argument from this text.

## Overconfident claims (date, destination)
- **Introduction, date**: the present tenses (8:4; 10:1–3, 11) were offered as evidence for a pre-70 date. Now: not decisive, since the writer describes the tabernacle of the books of Moses, and Josephus and Clement of Rome still wrote of the temple’s sacrifices in the present tense after AD 70. The silence about the temple’s fall (8:13) is kept as “the stronger argument”. 12:4 may mean only that this congregation had lost no members, not that Nero’s persecution had not begun.
- **8:4 and 9:6** said the same thing more strongly (“the temple was still standing”; “most likely means the temple services were still running”). 9:6 was also at odds with the commentary’s own note at 9:2 (the writer speaks of the wilderness tent, never Herod’s temple). Both now match the introduction.
- **Introduction, destination**: “points to Rome” is now “would point to Rome, though the phrase alone cannot settle it” (matching the note at 13:24). The Jerusalem/Judea view is now given at its strongest (the pull of the temple), with the answer: the writer argues from the tabernacle, and readers known for giving (6:10; 10:34) sit uneasily with “the poor among the saints at Jerusalem” (Romans 15:26).

## Authorship: each candidate fairly (no position in positions.json)
- Apollos (Luther; Acts 18:24; 1 Corinthians 3:6), Barnabas (Tertullian; a Levite, Acts 4:36; “son of encouragement” uses the same word, *paraklēsis*, as “word of exhortation”, 13:22), Luke (Greek like Luke–Acts; Clement of Alexandria’s view that Luke put Paul’s letter into Greek), Priscilla (Harnack; she taught Apollos, Acts 18:26; anonymity), with the masculine participle at 11:32 as the standard objection.
- The case for Paul now has its strongest evidence: the oldest collection of his letters (the papyrus of about AD 200) puts Hebrews after Romans, and the letter closes as his do (13:23–25). The commentary’s view (probably not Paul, best left unnamed) is unchanged.

## Word claims read off a word’s parts (or beyond the lexicons)
- **2:1 *pararyōmen***: “a word used of a ring slipping off a finger” is not something I can verify. Replaced with the Septuagint use the commentators cite: Proverbs 3:21, “My son, do not lose sight of these”.
- **2:2 *parakoē***: “literally mis-hearing” → refusing to heed what has been said.
- **2:10 *archēgos***: “a pioneer who goes first … a champion” → the lexical senses, leader and originator, meeting here; Acts 3:15 “the Author of life”; “champion” kept as a rendering some give. (12:2’s “the pioneer of 2:10” still fits.)
- **3:18 and 4:6 *apeitheō***: “built on the verb to persuade: those who would not be persuaded” → refusing to obey, shading into refusing to believe; 3:19 calls it “unbelief”.
- **4:12 *distomos***: “literally two-mouthed, apt for a word that speaks” read a meaning off the parts. The literal gloss is kept, but the word is now the ordinary word for a double-edged blade (Judges 3:16, Ehud’s sword).
- **5:9 *hypakouō*** and **5:11 *hypakoē***: “literally those who listen and respond” and “built on the verb to hear” are gone, as at Ephesians 6:1 and Colossians 3:20. The 5:11 point (the Son’s perfect hearing, Isaiah 50:4–6) stands without the etymology.
- **6:6 *anastauroō***: “to crucify up, on a cross” → in ordinary Greek simply “crucify”; the Greek fathers and the ESV take it as “crucify again”, and the “again” in the verse favours that.
- **6:11 *plērophoria***: “a mind filled to the brim” → full conviction, settled certainty.
- **6:12 *makrothymia***: “being long-tempered” → the Septuagint’s “slow to anger” (Exodus 34:6), as at Ephesians 4:2 and Colossians 3:12.
- **6:17 *mesiteuō***: “standing in the middle” → to guarantee, stand surety (related to *mesitēs*, 8:6).
- **7:24 *aparabatos***: the usual sense is “permanent”; “non-transferable” is now offered as what many hear in it, harder to show from other uses.
- **9:28 *anapherō***: “to carry up sins” gloss removed (the Isaiah 53:12 link stays).
- **11:1 *hypostasis***: “from ‘under’ and ‘stand’” removed; added that at 3:14 the same word is the readers’ “original confidence”.
- **12:2 *aphoraō***: “looking away from everything else” → fixing the eyes on someone.
- **13:5 *aphilargyros***: “literally not silver-loving” → the word used of the overseer, “not a lover of money” (1 Timothy 3:3).
- **13:6 *boēthos***: “one who runs to another’s aid” (from *boē* + *theō*) → the noun of the verb at 2:18, and a common Septuagint word for God as his people’s help.
- **1:3 *apaugasma***: the note gave only “light streaming from a source”. The lexicons give “radiance” or “reflection”. Both are now named, with the reason most take the first. Added the background all three lens commentators discuss: Wisdom of Solomon 7:26 uses the word of God’s Wisdom (marked as outside the canon); Hebrews says of a person what was said of a personified attribute.

## Exegesis and missed connections
- **1:5, “today I have begotten you”**: a new box. Augustine’s reading (“today” as the eternal present, so eternal generation), at its strongest, then the commentary’s view: the Son is eternally begotten (positions.json, “Eternal generation”), but that rests on John 1:14, 18 and 1:3, not on this “today”. Here the day is the coronation (Psalm 2), the resurrection (Acts 13:33) and the exaltation (vv. 3–4). This matches the notes at 1:5 [2] and 5:5–6 [7].
- **2:14**: “the devil … brought sin into the world (Romans 5:12)” misattributed Romans 5:12, which names the one man. Now: he led humanity into sin (Genesis 3:1–6; John 8:44), and sin brings death (Romans 5:12).
- **2:16**: the verb *epilambanomai* is the verb of 8:9 (God took Israel “by the hand” at the exodus). Added.
- **3:2**: “faithful” + “house” recall 1 Samuel 2:35 (“a faithful priest … a sure house”), linking 2:17 and 3:2–6. Added as a “may”.
- **4:4**: “Many see in that silence the writer’s point” credited Hebrews with an argument it does not make (the seventh day without evening). Now offered as a picture of what the writer argues.
- **8:13**: *palaioō* is the verb of 1:11 (“wear out like a garment”). Added.
- **9:16–17**: the covenant reading (kept as “Uncertain wording”) now has its real arguments: *diathēkē* means covenant everywhere else in Hebrews, vv. 15 and 18 included, and v. 17 says literally “over the dead” (plural), which suits sacrificial victims. The ESV’s “will” is still preferred, for the reason the note gave.
- **10:27**: “consume the adversaries” is the Septuagint of Isaiah 26:11, not only the “zeal of fire”. And Hebrews returns to Isaiah 26 at 10:37 (26:20). Both added.
- **10:26 and 12:25**: the warning passage “5:11–6:12” now reads “5:11–6:20”, as in the introduction and at 5:11.

## Other views (boxes)
- **4:9–10 Sabbath box**: the confessional view had no argument from this text. Now it does. Owen read v. 10 of Christ resting at his resurrection and so marking a new day, and the rest still “remains” (v. 9), so its weekly sign has not passed. The answer, from the same passage: believers already enter the rest by faith (v. 3), and the letter ties it to Christ, not to a day. The stated departure from 1689 22.7–8 is unchanged.
- **8:10–11, “The Sabbath” paragraph**: cut “Others hold that the Sabbath rest is fulfilled…”. It restated the commentary’s own view as an “other” view, the fault the box audit fixed at 4:9–10.

## Checked and left alone
- The six Hebrews boxes the differ-box audit fixed (3:5–6, 4:9–10, 9:27–28, 10:11–14, 10:28–31, 13:4, 13:10–12) were left as fixed. 4:9–10 only gains the confessional argument. The perseverance boxes still point to 6:4–5 as the full box.
- Every Old Testament quotation is explained in its first setting and in its use in Hebrews: Psalms 2, 8, 22, 40, 45, 95, 102, 104, 110, 118; 2 Samuel 7; Deuteronomy 32; Isaiah 8, 26, 35; Jeremiah 31; Habakkuk 2; Haggai 2; Proverbs 3 and 4; Genesis 14, 22, 47. This was not undone.
- Rahab box, Melchizedek box, the Mass boxes and the “could he have sinned” box all agree with positions.json.
- Keller appears only in the permitted form (2:9; 4:2; 11:17). N. T. Wright does not appear.

## For Garry
- **Authorship has no entry in positions.json.** The introduction holds “probably not Paul, best left unnamed”, and 13:22–25 agrees. You may want a one-line position (perhaps under “Other authorship”) so that future boxes and notes have an authority to check against.
- **Date**: the commentary still says “probably in the 60s, before AD 70”. I think that is right, but it now rests on the silence about the temple’s fall rather than on the present tenses. Whether it falls just before or just after Nero’s persecution of 64 is left open, as it should be.
- Not changed, but worth a look: 13:20 says *katartizō* “is used of setting a broken bone”. The fishermen’s nets (Mark 1:19) are certain; the medical use is often repeated, but I could not confirm it here, so I left it.
