# 1 Corinthians 9–16: scholar-lens review (Ciampa and Rosner / Garland / Fee as lens)

The edit file /tmp/claude-0/s/678602637162/scratchpad/lens/cor2.py has 26 edit operations, making 24 changes. /tmp/claude-0/s/678602637162/scratchpad/lens/cor2.raw.py makes 2 more changes, to `note` fields. That is 26 changes in all. `apply.py --dry` gives: ok 26 edits. `quotecheck.py` gives: 9 cited quotes, 0 suspect. The raw file was tested on a scratch copy of the data file: both assertions pass and the JSON still loads.

ESV wording was checked by hand with verse.py for:
- Deuteronomy 6:16; 25:3; 32:17;
- Exodus 17:7; 34:6;
- Romans 12:20; 1 John 2:1; 1 Thessalonians 2:18;
- Mark 14:44; 15:16;
- Acts 18:18, 26; 20:7; Romans 16:3; 2 Timothy 4:19;
- 1 Corinthians 9:12, 25; 10:5; 13:7; 15:49; 2 Corinthians 13:5;
- Hosea 13:14; Numbers 12:8.

The repo was not touched.

The lens scholars are not quoted or cited for the commentary's own view. Fee is named twice, both times only as a holder of a view the commentary does not take.

## Word claims (meanings read off a word's parts)
- **14:3, *paraklēsis* and *Paraklētos***: "from a verb for calling someone to your side" and "the one called alongside" are the very errors CLAUDE.md names.
  - *Paraklēsis* now reads: exhortation and comfort.
  - *Paraklētos* now reads: a helper who stands by someone and speaks for him.
  - It is linked to 1 John 2:1, "advocate", which is the same word.
- **9:12, *stegō* and *enkopē***: two pictures came from the words' roots: a roof under rain, and a road cut up.
  - *Stegō* now reads: to bear up under. This agrees with the 13:7 note, which already treats the roof sense as uncertain.
  - *Enkopē* now reads: a hindrance. It is linked to Paul's use of the related verb (1 Thessalonians 2:18). This is the same fix as at Romans 15:22.
- **9:21, *ennomos Christou***: "in-lawed to Christ" became: subject to Christ's law, answerable to it.
- **13:3, *psōmizō***: "dole out in morsels" came from *psōmos*. It now reads: to feed, as in Romans 12:20.
- **13:4, *makrothymeō***: "joins long and anger" became the word's Old Testament use. The Greek Old Testament uses the family of the LORD, "slow to anger" (Exodus 34:6).
- **10:9, *ekpeirazō***: "test to the limit" pressed the prefix. It now gives the verb's home in Deuteronomy 6:16, "as you tested him at Massah". Massah is the place of the water from the rock (Exodus 17:7), which ties v. 9 to "the Rock was Christ" (v. 4).
- **12:2, *agō* and *apagō***: "carried off, swept along" was loose. Paul uses two verbs. The second, *apagō*, is the word for leading a prisoner away (Mark 14:44; 15:16).

## Exegesis, accuracy and internal consistency
- **12:8–9**: the healing answer said the apostles could "heal at will". That contradicted the same entry twice:
  - "gifts of healings… given occasion by occasion";
  - Paul leaving Trophimus ill.
  It now reads: gifts of healing given to the apostles, "though even then not always". The note still holds that the sign gifts ceased, so it agrees with "Healing" and "Cessationism".
- **9:8–10**: Deuteronomy 25:3 was quoted as "so that 'your brother be degraded'", which inverted the law. It now reads "lest … your brother be degraded in your sight".
- **10:20**: Deuteronomy 32:17 was paraphrased as "demons that were no gods". It is now the exact ESV: "They sacrificed to demons that were not God".
- **11:31**: "shares its root with 'discerning'" is now "the same verb" (*diakrinō*). Paul's wordplay is drawn out: those who failed to discern the body are to discern themselves.
- **11:23**: "some twenty-five years after the event" is now "a little over twenty years". This agrees with 15:3 (AD 54).
- **16:19**: "Prisca is usually named first" sat on the one verse where Aquila comes first. It is now exact: she is first in four of the six places the couple appear.

## Overconfident claims and Corinthian background
- **11:20–22, the supper setting**: the villa reconstruction was stated as fact. That is the dining room for nine or a dozen, with everyone else in the courtyard.
  - It is now marked as a likely reconstruction.
  - The note rests on what Paul does say, "those who have nothing" (v. 22).
  - The `note` field is softened to match (raw).
- **12:1–2**: "their pagan past had taught them to judge the divine by how overwhelming it felt", and "the Corinthians came into the church thinking…", were both asserted. They are now "probably" and "if". The verb may mean only that they were led to mute idols.
- **10:25, the meat market**: "Much of the meat came from temples, whose sacrifices produced more carcasses than could be eaten" is now "some… how much is uncertain".
- **16:2**: "this is among the earliest evidence…" moved too fast. Paul does not say the money was given at a meeting, and "by himself" may mean at home. The note now says that tying the giving to the first day suggests the day already had a special place. Acts 20:7 and Revelation 1:10 carry the rest. This agrees with "The Lord's Day" and "Giving and tithing".
- **9:24–25 `note` field** (raw): "second only to the Olympics" is not certain, since the Pythian games have as good a claim. It now reads "one of the four great games of the Greek world", which agrees with the commentary.

## Other views (boxes)
- **9:26–27 box**: the loss-of-reward reading was given but never answered. It is now answered: the danger is final, not a lost bonus. The prize is the imperishable wreath itself (v. 25), and the examples were "overthrown in the wilderness" (10:5). The commentary's view is unchanged: real warnings are God's means of keeping his people. This agrees with "Warning passages" and "Perseverance".
- **11:3 headship box**: Gordon Fee is named as the scholarly holder of the "source" reading. This is his well-known published view. The box now answers the argument itself:
  - where Paul explains the word, the body submits to its head (Ephesians 5:23–24);
  - even if "source" were meant, verses 8–9 draw from origin a duty of honour.
  This agrees with "Headship and submission" and "Women in ministry", which already names Fee among egalitarian scholars.
- **13:9–10 box**: Fee is named among continuationists who read "the perfect" as Christ's return and conclude that the gifts continue. This is his published view. The commentary's view is unchanged and agrees exactly with "Cessationism". The 1:6–7 box keeps Grudem and Carson.
- **10:11 Q&A**: a long secret-rapture paragraph had drifted into a note on "the end of the ages". It is cut to one clause pointing to the full box at 15:52. The audit made the same kind of fix at 15:23–24.
- **15:49 textual note**: the better-attested "let us bear" now has its fair case, as a call to live now as those who will bear his image. The future is still preferred.
- Considered and not named:
  - Fee on 15:49. I believe he reads "let us bear", but I am not certain enough to name him.
  - Fee on 12:13. As a Pentecostal scholar he rejected subsequence, so naming him there would mislead.
  - Garland and Ciampa and Rosner largely agree with the commentary on 11:2–16 and 14:34–35. Naming them would cite lens scholars for the commentary's view.

## Checked and left alone (sound)
- **Ch. 9**:
  - *sphragis*; *apologia* and *anakrinō*;
  - Peter's wife and the Lord's brothers (the box is already trimmed as the audit asked);
  - Deuteronomy 25:4 in its setting;
  - Luke 10:7 and 1 Timothy 5:18;
  - the "Uncertain wording" notes at vv. 15 and 17;
  - *kerdainō* five times; Timothy and Titus;
  - the ten-month oath at Olympia; the celery and pine crowns;
  - *hypōpiazō* and *adokimos*.
- **Ch. 10**:
  - "all" five times;
  - the travelling-rock tradition, which is not endorsed;
  - *katestrōthēsan* (Numbers 14:16 in the Greek);
  - 23,000 and 24,000;
  - the Christ textual note at v. 9;
  - *olothreutēs* and the Passover destroyer;
  - the 10:13 Wesleyan box (the audit fix is in place);
  - *koinōnia* and *koinōnoi* (Luke 5:10); the Supper box (1689 30.7);
  - Psalm 24:1 and the Jewish blessing before meals;
  - *hierothyton*; the voice of vv. 29–30.
- **Ch. 11**:
  - *kephalē*;
  - the Grudem and Ware box (agrees with "The Son's submission");
  - the toga drawn over the head;
  - "because of the angels" (four readings, fairly given);
  - the head-covering box (agrees with "Head coverings");
  - the abuse note at vv. 8–9, which names the police;
  - *anamnēsis* and Exodus 13:8; the four cups;
  - *krima* against *katakrinō*;
  - the who-may-come box (1689 30.8), with the dementia line kept as positions.json requires;
  - *ekdechomai*.
- **Ch. 12**:
  - *pneumatika* and *charismata*;
  - the Shema-like pattern of Spirit, Lord and God;
  - Menenius Agrippa (Livy);
  - *en pneumati* as John the Baptist's phrase;
  - the Spirit-baptism box (the audit fix on Acts 8 and 19 is in place);
  - *peritithēmi* (Matthew 27:28);
  - the ranked list in 12:28;
  - the indicative and imperative reading at 12:31.
- **Ch. 13**:
  - the gong; Judas; "tongues of angels";
  - *logizomai* and the ledger;
  - the guard on v. 7, which names the police;
  - *pausontai*, not pressed;
  - Warfield and Lloyd-Jones;
  - *ainigma* and Numbers 12:8; *nyni de*.
- **Ch. 14**:
  - Isaiah 28:11–12 in its setting, and Paul's free rendering of it;
  - "sign for unbelievers";
  - *idiōtēs*;
  - the regulative-principle box (the audit fix is in place);
  - weighing by "the others";
  - the 14:34–35 box (Fee is already named for the interpolation view; agrees with "Women in ministry");
  - the textual note on vv. 34–35;
  - the "do not forbid" box (the audit fix is in place).
- **Ch. 15**:
  - the creed and its date;
  - the penal substitution box (Abelard and Aulén; the audit fix is in place);
  - Cephas and the Twelve; the 500; James (Josephus);
  - *ektrōma*;
  - the firstfruits on resurrection morning, which agrees with the Leviticus 23 note;
  - the millennium box (amillennial; the secret-rapture sentence is already cut);
  - who subdues the enemies (v. 25);
  - Psalm 8 and the last Adam;
  - the Son's subjection as Mediator (agrees with "The Son's submission");
  - baptism for the dead (Chrysostom; Paul's "people", not "we");
  - Menander; *psychikos* and *pneumatikos*;
  - the physical-resurrection box;
  - Paul's additions to Genesis 2:7; Philo, hedged;
  - Isaiah 25:8 and the Theodotion reading; Hosea 13:14 in the ESV;
  - the Keller line, which is in the required form.
- **Ch. 16**:
  - the Sabbath box, which states the departure from 1689 22.7–8;
  - the tithing box; *ean* at v. 10;
  - *andrizomai* (Joshua 1:6 in the Greek);
  - the Athens "firstfruits" problem; the Stephanas box (trimmed by the audit);
  - Marana tha.

## For Garry
- No position change is needed. Every edit agrees with positions.json, including:
  - "Warning passages" and "Perseverance";
  - "Cessationism", "Healing" and "Tongues";
  - "Headship and submission" and "Women in ministry";
  - "The Lord's Day" and "Giving and tithing";
  - "The Lord's Supper";
  - "One return, no secret rapture".
- Fee is now named in two boxes (11:3, 13:9–10) as a holder of views the commentary does not take. "Women in ministry" already names him among egalitarian scholars. If you would rather the lens scholars stay unnamed in this book's boxes, drop those two clauses. The 14:34–35 box already named him before this review.
- Possible follow-up, not done: the 16:1 and 16:12 notes take "now concerning" as always marking a topic from the Corinthians' letter. Some scholars think the phrase only introduces a topic known to both sides. The notes are hedged enough ("probably") to stand.
