# Scholar-lens findings: 2 Peter, Jude, 1–3 John

Reviewers used as a lens (not quoted, not cited for the commentary's view):
- 2 Peter and Jude: Douglas J. Moo (NIVAC), Gene L. Green (BECNT), Richard Bauckham (WBC).
- 1–3 John: Colin G. Kruse (Pillar), Robert W. Yarbrough (BECNT), I. Howard Marshall (NICNT).

## Files (scratchpad/lens/)
| File | Ops | apply --dry | quotecheck |
|---|---|---|---|
| pet2.py | 20 | ok 20 | 6 cited, 0 suspect |
| pet2.raw.py | 2 raw replaces (ch2 overview, ch2 reflection) | asserted, run on scratch copy: ok | n/a |
| jude.py | 4 | ok 4 | 1 cited, 0 suspect |
| jn1.py | 14 | ok 14 | 5 cited, 0 suspect |
| jn2.py | 1 | ok 1 | 0 cited |
| jn3.py | 1 | ok 1 | 0 cited |

Total: 42 changes (40 apply operations plus 2 raw replacements). All five edit files plus pet2.raw.py were applied to a scratch copy (scratchpad/lens/simgen/); all JSON parses. The changed paragraphs are in scratchpad/lens/gendiff.txt. The repo was not touched (`git status` clean).

ESV checked with verse.py: Gal 2:4; Acts 3:13; 5:17; 1 Cor 9:25; 11:19; Rom 8:21; 1 Pet 2:12; 3:2; 4:11; Exod 34:6; Deut 32:6; Gen 18:23; Heb 1:1; 13:2; John 3:16–17; 4:42; 6:31; James 4:16; Mark 13:22; Luke 9:32; 2 Pet 1:1, 4, 5, 11, 14, 16, 18; 2:1, 7, 10, 12, 17; 3:1, 3, 4; 1 John 2:1, 19, 22, 23; 3:17; Jude 4, 6, 9, 14; 2 John 10; 3 John 5.

## Five most important fixes
1. **1 John 2:1, *paraklētos*.** The note had “one called alongside”, which reads the meaning off the word's parts. It now matches the John 14:16 fix: “someone who helps another, above all in court, who appears for him and speaks for him; here, an advocate.”
2. **2 Peter, introduction and 3:4.** Bauckham's testament view (a farewell convention, so no one was deceived; the shift from future to present tense) is now given at its strength and answered. The answers: testaments were written long after their heroes; Serapion refused a Gospel of Peter; the letter makes personal claims (1:18; 3:1); and a prophet may move from future to present. “The fathers” (3:4) are taken as most likely the patriarchs (John 6:31; Acts 3:13; Heb 1:1; “the beginning of creation”), which takes away the date argument.
3. **1 John 1:9, *homologeō*.** The “same + say” parts reading is gone. The word now means to acknowledge openly or admit, tied to John's use for confessing the Son (2:23; 4:2–3).
4. **2 Peter 2:1 box, Deuteronomy 32:6.** The box said Israel was “bought”, but the ESV reads “created”. It is now correct: the Hebrew can mean ‘bought’ (KJV); the ESV has ‘created’.
5. **1 John 2:2, propitiation.** C. H. Dodd's expiation view is now stated fairly and answered from the advocate “with the Father” (v. 1), John 3:36 and 4:10. Marshall is named among the holders of universal atonement in the box. The 2:19 box now names Marshall's *Kept by the Power of God* and gives the Arminian answer (the verse describes particular deserters). The commentary's view replies that John's reason is general.

## Other word-claim fixes (lexical, no etymologies)
- 2 Pet 1:2 *epignōsis*: the knowledge that began at conversion (1:3; 2:20), not “full/superior” knowledge.
- 2 Pet 1:5 *pareispherō*: bringing all diligence to bear, not “bringing in alongside”.
- 2 Pet 1:5 *epichorēgeō*: supply or provide (1 Pet 4:11). The chorus-master origin is removed, and 1:11 is adjusted to match.
- 2 Pet 1:6 *enkrateia*: mastery of the appetites (1 Cor 9:25).
- 2 Pet 1:4 *phthora*: decay and death as well as moral rot (2:12; Rom 8:21). Sharing the divine nature now means holiness now and imperishable life at the resurrection.
- 2 Pet 1:16 *epoptai*: also an ordinary word for an onlooker (related verb in 1 Pet 2:12), so the note no longer assumes it was borrowed from the mystery cults.
- 2 Pet 2:1 *pareisagō* / *haireseis*: “bring in secretly” (Gal 2:4); parties or factions (Acts 5:17; 1 Cor 11:19). The “alongside the truth” etymology is also removed from the ch2 overview and reflection (raw.py).
- 2 Pet 3:9 *makrothymeō*: “slow to anger” (Exod 34:6), not “long of temper”. This matches the earlier fix.
- 2 Pet 3:13 *kainos*: the word alone does not settle whether the new creation is a replacement or a renewal. The flood parallel (v. 6) does settle it, so positions.json's renewal view still stands.
- Jude 4 *pareisdyō*: slipped in secretly (Gal 2:4).
- 1 John 2:10 *skandalon*: trap or stumbling block, not the trap-stick origin.
- 1 John 2:16 *alazoneia* / *bios*: boastful pretension (James 4:16); livelihood (3:17).
- 1 John 2:18 and 4:3 *anti*: can mean against or instead of; John's use decides (2:22; “false christs”, Mark 13:22).
- 1 John 5:10 *pisteuō eis*: John's usual phrase for personal trust, not “trusts into”.
- 1 John 5:13 *eidēte*: plain knowing; John uses it alongside *ginōskō*, so the note no longer contrasts the two verbs.
- 2 John 10 *chairein*: the ordinary greeting, weighty when given to a visiting teacher.
- 3 John 5 *philoxenia*: “used of welcoming strangers and guests” (Heb 13:2), not “means love of strangers”.

## Other exegetical fixes
- 2 Pet 1:1 *dikaiosynē*: most likely God's fairness (equal standing in faith); imputed righteousness is placed behind it as Paul's use.
- 2 Pet 1:15: the claim that Peter “had heard them” now notes he was heavy with sleep (Luke 9:32).
- 2 Pet 2:4: the Greek 1 Enoch 20:2 names Tartarus. Peter borrows the word, not the myths.
- 2 Pet 2:7: Lot's “righteous” is now grounded in Genesis 18:23–32 and 19:16, 29 (and Wisdom 10:6), not in “righteous by faith”, which was unsupported.
- 1 John 2:13 *paidia*: used of the whole church in v. 18, so the note no longer assumes it means only new believers.
- 1 John 4:14: “the world” is the lost world (John 3:17), in line with positions.json on the extent of the atonement.
- Jude 5–7: Jude's wording echoes 1 Enoch 10:4–6, 12. What makes his words Scripture is the Spirit. Bauckham is named as a holder of the Genesis 6 angel reading (his published view), and the question is left open as positions.json does.
- Jude 9: the view that Jude uses a known story as an illustration is given fairly. The commentary takes the story as something that happened, and the Assumption of Moses is not Scripture.

## Agreement with positions.json and the box audit
- No position changes. The edits agree with these entries: Other authorship; Inspiration; For whom did Christ die?; Penal substitution; Perseverance; Warning passages; The man of lawlessness (1689 26.4 departure kept at 1 John 2:18); The new creation (renewal, “exposed”); The sons of God (left open).
- The box-audit fixes are all kept: Trent and the Arminian view at 2 Pet 1:10; Rogers and McKim at 1:20–21; Davenant and *agorazō* at 2:1; the 1 John 2:18 departure; the 3:9 pointer; Jude 5–7 on Sodom.

## Checked and left alone
- 2 Pet 1:20–21 (inspiration); 2 Pet 3:10 (“exposed”); 2 Pet 3:15–16 (Paul's letters as Scripture).
- 1 John 3:6–9 (perfectionism); 1 John 5:7–8 (the Comma, which matches positions.json on Text and canon); 1 John 5:16–17 (sin to death).
- 2 John 10–11 and 3 John (hospitality and discipline).
- The 1 John 2:18 note cites Mark 13:22 twice, once for “false christs” and once for the coming opponent. This is minor and was left alone.
- Remaining *kainos*/*neos* “new in quality” remarks (e.g. 1 John 2:8) were not changed.

## For Garry
- **Bauckham cited in support at 2 Pet 1:16–18 [12].** The note already cites *Jesus and the Eyewitnesses* (2006) for the commentary's own view. Bauckham is one of the lens reviewers for this book; you may want that citation to stay or go. I left it unchanged.
- **Jude 9.** The note now states that the commentary takes the Michael story as something that happened, while setting out the illustration view fairly. Please confirm; it is not a position change.
- **2 Pet 1:3–4 (“partakers of the divine nature” / theosis).** There is still no positions.json entry, as the box audit also noted.
