# 2 Corinthians 1–13: scholar-lens review (Harris / Barnett / Guthrie as lens)

The edit file /tmp/claude-0/s/678602637162/scratchpad/lens/cor3.py has 30 edit operations, making 27 changes (three changes take two operations each, in the same paragraph).

No `note` field needed changing, so there is no cor3.raw.py.

Test results:
- `apply.py --dry`: ok 30 edits for 2corinthians.
- `quotecheck.py`: 16 cited quotes checked, 0 suspect.
- The file was also applied to a scratch copy of the data, and the changed paragraphs were read back in full.

ESV wording was checked by hand with verse.py for:
- 2 Corinthians 1:23; 2:3, 9; 3:7, 14, 17; 4:4; 5:1, 3–4, 21; 6:13, 16; 7:1, 2, 6, 16; 8:6; 10:5, 6; 11:3; 12:12, 18, 20; 13:2, 10;
- Luke 8:45; 19:43; 21:25; 23:51;
- Titus 1:13; Exodus 34:6; Romans 7:14; Philippians 3:9; 1 John 5:13.

The repo was not touched.

The lens scholars are not quoted or cited for the commentary's own view. Three scholars are named, each only as the holder of a view the commentary does not take:
- Murray J. Harris (5:1, a body given at death);
- C. E. B. Cranfield (3:6, "the letter" as the law misused by legalism);
- N. T. Wright (5:21, covenant faithfulness embodied by the apostles).

## Word claims (meanings read off a word's parts, or the wrong word)
- **1:12, *eilikrineia***: "judged by sunlight" is an ancient folk etymology, not the word's meaning.
  - Now: purity of motive, transparency, linked to 2:17 "as men of sincerity" (the same word).
  - "Hold my ministry to the light… it will bear inspection" is kept.
- **2:4, *synochē***: "a pressing together" came from the parts.
  - Now: distress, the word of "distress of nations" (Luke 21:25).
  - "The walls closing in" is kept as the picture.
- **2:11, *noēmata***: the note cited Ephesians 6:11, which uses a different word (*methodeiai*).
  - Now linked to the same word elsewhere in this letter: 4:4 "minds", 11:3 "thoughts", 10:5 "every thought". Satan works on the mind is a real thread of the letter.
- **5:13, *existēmi***: "Literally to stand outside oneself" is dropped. The meaning "to be out of one's mind" stays.
- **5:14, *synechō***: "to press in from both sides" came from the parts.
  - Now: to hold fast, press hard, with Luke 8:45 (crowds pressing in) and Luke 19:43 (a city hemmed in on every side), both the same verb.
  - The river-banks picture is kept.
- **6:6, *makrothymia***: "long-temperedness" came from the parts.
  - Now tied to the LXX "slow to anger" (Exodus 34:6), as in the 1 Corinthians 13:4 fix.
- **6:16, *synkatathesis***: "a joint decision, a vote cast together" came from the parts.
  - Now: assent or consent, with the related verb in Luke 23:51 ("who had not consented to their decision and action").
- **9:15, *anekdiēgētos***: "a gift that cannot be told to the end" pressed the prefixes.
  - Now: beyond telling, found nowhere else in the New Testament.
- **11:9, *katanarkaō***: "like a dead weight" (from *narkē*, numbness) is dropped.
  - Now: to be a burden to someone, used three times in this letter (11:9; 12:13–14) and nowhere else.
- **12:9, *episkēnoō***: "to pitch a tent over… built on the word for the tabernacle" was stated as the meaning.
  - Now: to take up residence, settle on.
  - It is linked to the verb of John 1:14, and the tabernacle echo is given as what "many hear".
  - "He came and lived on it" and the tent image are kept.
- **13:10, *apotomōs***: "from a verb for cutting off" is dropped.
  - Now: the word of Titus 1:13, "rebuke them sharply".

## Exegesis
- **3:17, "the Lord is the Spirit"**: the note said "Some take it here to mean Christ, but…". That set it against the v. 16 note, which says the Lord Moses met is met in Christ (v. 14).
  - Now: the LORD of Exodus 34 is met through Christ, and in the new covenant the Spirit meets the turning heart.
  - It adds that "the Spirit of the Lord" in the same verse shows Paul is not merging the persons.
- **13:14, "unusually for him, he names Christ first"**: this was misleading, because every closing blessing of Paul's names Christ's grace.
  - Now: the blessing begins with his usual grace of Christ, so Christ is named before the Father, not in the order of Matthew 28:19.
- **6:14 "Where Christians differ" box**: "following false teachers" was given as part of Paul's main concern. But in Paul, *apistos* means an unbeliever (4:4; 1 Corinthians 7:12–15).
  - Now: pagan temple worship is the main concern (v. 16; 1 Corinthians 10:14–22).
  - The false-teacher reading is "some think".

## Partition theories (treated fairly)
- **Introduction, "One letter or several?"**: the partition case was summarised only by the change of tone.
  - It now gives the strongest evidence:
    - the shift after 7:16;
    - three echoes where chapters 10–13 sound like plans that chapters 1–9 look back on: 13:10/2:3, 10:6/2:9, 13:2/1:23.
  - It now gives the three main options:
    - 10–13 as part of the tearful letter;
    - 10–13 as a later letter;
    - one letter, with 10–13 written after fresh news.
  - The answer is sharpened: 10–13 never mention the offence, and 12:18 looks back on a Titus visit already made. This is worded as "hard to fit", not "cannot be", since partitionists answer 12:18 by pointing to an earlier Titus visit (8:6).
- **6:14, "The connection"**: the case for 6:14–7:1 as an insertion is now stated:
  - 7:2 follows 6:13 without a seam;
  - six words found nowhere else in the New Testament;
  - Beliar;
  - the Qumran-like contrast of light and darkness.
  It is then answered:
  - no manuscript support;
  - a new subject brings new words;
  - "these promises" in 7:1 reaches back to the promises just quoted.
- **10:1–2**: it now says the sharp change is the partitionists' strongest reason, and mentions the mediating view (written after fresh news). It points to the introduction.

## Overconfident claims
- **4:11, the divine passive**: "means God is the one who hands him over" is now "probably points to God behind the human hands".
- **5:17, *kainē ktisis***: "In Paul's world [it] meant… the prophets' promise for the world" overstated a cosmic-only reading.
  - It now takes up Isaiah 65:17 without claiming a fixed contemporary meaning.
  - It adds "if anyone", keeping the personal side that the ESV's "he is a new creation" carries.
- **11:33, the wall crown**: the Roman *corona muralis* reading is a guess about Paul's intention.
  - It is now hedged ("If, as some think…").
  - A sure point is added: the story he boasts of is an escape.
- **13:14, *koinōnia***: "It means both" (subjective and objective genitive) is now "It can mean… Paul may well mean both".

## Other views added or strengthened
- **3:6 box**: the reading that "the letter" is the law misused by legalism (Cranfield; Romans 7:14) is added.
  - Answer: 3:7 puts the death in "the ministry of death, carved in letters on stone" itself; the law commands without giving power.
- **5:1, Uncertain wording**: Murray J. Harris is named as the holder of the body-at-death view, with his strongest reasons: "we have" is present tense, and Paul now reckons with dying before the Parousia.
  - The note's existing answer stands: the last trumpet, and the "unclothed" interval.
  - This agrees with positions.json: one general resurrection at Christ's return, and the intermediate state.
- **5:14–15 box**: the holders are now named as positions.json names them: Arminians; Amyraldians and hypothetical universalists such as John Davenant. This was optional in the box audit.
- **5:21 box**: N. T. Wright's reading of 21b (the apostles embodying God's covenant faithfulness, given vv. 18–20) is added.
  - Answer: "in him" is every believer's standing, with Philippians 3:9.
- **12:12**: the reading that "the signs of a true apostle" was the rivals' phrase is added, with the note that Paul does not disown the miracles. The cessationist box is unchanged.
- **13:5 box**: "(1 John;" is now "(1 John 5:13;", as the box audit flagged.

## Checked and left alone
These are sound:
- **Chapter 1**:
  - 1:3–7, the ten uses of the "comfort" family and *oiktirmoi*;
  - 1:9, *apokrima*;
  - 1:13, *apo merous*;
  - 1:21–22, *bebaioō* and *arrabōn* (the modern Greek for an engagement ring is correct).
- **Chapter 2**:
  - 2:14, *thriambeuō* and the incense;
  - 2:16, the LXX of Exodus 4:10, *ouch hikanos eimi*;
  - 2:17, *kapēleuō*.
- **Chapter 3**:
  - 3:5, *hikanos* in the LXX of Ruth 1:20;
  - 3:14, "old covenant" (only here).
- **Chapter 4**: the 4:4 box; 4:13 (Psalm 115:1 LXX); 4:17, *kabod*.
- **Chapter 5**: the 5:8 box; 5:10, *bēma* and Gallio.
- **Chapters 6–7**:
  - 6:17 (Ezekiel 20:34 LXX); 6:18 (Isaiah 43:6);
  - 7:1, "beloved" (only 7:1 and 12:19).
- **Chapters 8–9**:
  - 8:2ff, *charis* used ten times; 8:21 (Proverbs 3:4 LXX);
  - 9:7 (Proverbs 22:8 LXX).
- **Chapters 10–13**:
  - 10:10, the *Acts of Paul and Thecla*;
  - 11:14, the *Life of Adam and Eve* and the *Apocalypse of Moses*;
  - 11:24, the Mishnah;
  - 11:32, Aretas IV;
  - 12:7, *kolaphizō*;
  - 13:11, "God of love and peace" (only here).
- **5:9–10 box**: left as it is.
- **5:21 box**: still somewhat crowded (Trent and Wright). Left at one box per debate.

## For Garry
- **No position change is needed.** All the edits agree with positions.json (the intermediate state, the resurrection, for whom Christ died, justification, cessationism).
- **Named scholars**: Harris (5:1), Cranfield (3:6) and Wright (5:21) are named only as holders of views the commentary does not take.
  - If you would rather the lens scholars (Harris) were not named in the notes, edit 7 can say "others" instead.
- **Positions entries**: the 6:14 (unequal yoke) and 6:17 (separation) boxes still have no entry in positions.json. Consider adding one if you want them governed there.
- **12:18**: the introduction now rests part of its case on 12:18, worded carefully ("most naturally"), because partitionists dispute which Titus visit it means.
