# Ephesians 1–6: scholar-lens review (O’Brien / Hoehner / Arnold as lens)

The edit file /tmp/claude-0/s/678602637162/scratchpad/lens/eph.py has 31 edit operations, making 27 changes (the 2:10 fix takes four operations, and the *ektrephō* fix takes two, at 5:29 and 6:4).

No `note` field needed changing and nothing is deleted, so there is no eph.raw.py.

Test results:
- `apply.py --dry`: ok 31 edits for ephesians.
- `quotecheck.py`: 8 cited quotes checked, 0 suspect.
- The file was also applied to a scratch copy of the data, and every changed paragraph was read back in full.

ESV wording was checked with verse.py for:
- Ephesians 1:6, 22; 4:9, 10, 24; 5:9, 27;
- Exodus 4:22; 34:6; Romans 9:4; 10:17; 13:9; Colossians 1:22; Acts 2:33; Revelation 21:5.

The repo was not touched. Galatians was not touched.

The lens scholars are not quoted or cited for the commentary’s own view. Two scholars are newly named, each only as the holder of a view the commentary does not take:
- Harold Hoehner (1:1): “in Ephesus” is original;
- W. Hall Harris (4:9–10): the descent is Christ coming down in the Spirit at Pentecost.

## Word claims (meanings read off a word’s parts, or folk etymology)
- **1:7, *aphesis*, *paraptōma***: “sending away” and “false steps” came from the parts. Now: release, the cancelling of a debt; wrongdoings.
- **1:10, *anakephalaioō***: “or to gather under one head (v. 22)” tied the verb to *kephalē*. But the verb is built on *kephalaion* (sum, main point).
  - Now: to sum up, to bring together into one, with Romans 13:9 (“summed up”), the only other New Testament use.
  - It says plainly that the verb is not built on “head”, and keeps the link with v. 22 as what the summing up means in practice.
- **2:1, “trespasses and sins”**: “a sin misses the mark” is the *hamartia* folklore that was removed at Romans 3:23. Now: two ordinary words for wrongdoing, set side by side; no sharp line divides them.
- **2:10, *poiēma***: “(hence poem)” and “You are not your own poem; you are his” is the very homiletic the brief names.
  - Now: a thing made, a work; English “poem” descends from it by a long road, but Paul means workmanship, not verse.
  - “Masterpieces” becomes “A craftsman’s work”, and the heading “Not a masterpiece?” becomes “God’s work, in me?”.
  - The paragraph also repeated, almost word for word, the Alain Ehrenberg paragraph at 4:24. It is cut to three sentences that point to 4:24.
- **3:3, *synesis***: “the ability to put things together” came from the parts. Now: understanding.
- **4:1, *axiōs***: “The picture behind the word is a trader’s scales” claimed an etymology. Now: “Picture a trader’s scales.” The illustration is kept.
- **4:2, *makrothymia***: “Long temper” came from the parts.
  - Now tied to the Septuagint’s “slow to anger” (Exodus 34:6), the same fix as at 2 Corinthians 6:6 and 1 Corinthians 13:4.
- **4:27, *diabolos***: “the one who divides” came from *dia-ballō*. Now: the slanderer, the accuser (Revelation 12:10).
- **5:21 and 5:22, *hypotassō***: “was first a military word: to arrange under” is the common sermon claim.
  - Now: placing oneself under another, deferring to rightful leadership.
  - The middle-voice point, the Son’s submission (in line with positions.json “The Son’s submission”) and every limit are kept.
- **6:1, *hypakouō***: “A compound of the verb ‘to listen’” is dropped. Now: the ordinary word for doing what one is told, used of slaves too (v. 5). “To arrange themselves under” becomes “to submit”.
- **5:29 and 6:4, *ektrephō***: “to feed up to full growth” pressed the prefix. Now: to nourish and rear.
- **6:4, *nouthesia***: “literally putting in mind” is dropped. Now: admonition, warning and counsel given in words.
- **6:8, *komizō***: “To collect what was deposited” was more than the lexicons give. Now: to receive back, to get what is due (still linked to 2 Corinthians 5:10).
- **6:17, *rhēma***: “often a particular saying: Scripture applied to a particular attack” is the popular *rhēma*/*logos* distinction.
  - Now: a spoken word, as in 5:26 and Romans 10:17 (“the word of Christ”): God’s word, the gospel above all, brought to bear on the attack.
  - The wilderness application is kept.

## Exegesis and overconfident claims
- **1:4, “holy and blameless”**:
  - The note cited Colossians 1:22 for “you are already counted holy and blameless” now. But Colossians 1:22 is about the future presentation (“in order to present you”), and the lens commentators all read 1:4 as the goal of election: real holiness, completed at the presentation (5:27).
  - Now: the stress falls on the goal, now and at the end (5:27; Colossians 1:22; Jude 24). That goal rests on a standing already given in the Beloved (vv. 6–7; 2 Corinthians 5:21).
  - “A smaller holiness” becomes “a smaller standing”.
- **1:5, adoption**: “old debts cancelled” and “it could not be undone” are popular claims about Roman adoption. They are doubtful, and the second is wrong, since an adopted son could be emancipated like a natural one.
  - Now: the Roman act in plain terms, plus the Old Testament root the lens commentators stress: Israel the LORD’s “firstborn son” (Exodus 4:22), and to Israel belonged “the adoption” (Romans 9:4).
- **3:6, *syssōmos***: “Paul coins a word” is now “Paul may well have coined it”.
- **4:8, the Targum**: “probably preserving an older synagogue reading” overstated a late text.
  - Now: written down long after Paul, perhaps preserving an older reading.
  - Added: the Targum reads the verse of Moses going up Sinai to receive the law and give it. If Paul knew it, a greater than Moses has ascended, and he gives the Spirit and the servants of his word.
- **4:11, “shepherds and teachers”**: now “probably one group, or at least overlapping ones (every pastor teaches, though not every teacher is a pastor)”, since the single-article construction with plurals does not settle identity.
- **4:31, *thymos*/*orgē***: the hot/cold distinction was stated as fact. Now: the words overlap and Paul pairs them (Colossians 3:8); the distinction is offered only “if a difference is pressed”.
- **5:27, “spot or wrinkle”**: the note made the two words two different defects, guilt and exhaustion. That was invented detail.
  - Now: one picture of flawless beauty, not a list of two kinds of sin.
  - The pastoral word for the weary is kept, tied to Revelation 21:5.
- **6:5, slaves in Ephesus**: “Perhaps a third” is contested. Now: estimates vary widely, but slaves were a large part of the city.

## Other views (Garry’s refinement)
- **1:1, textual note**: Hoehner’s case for “in Ephesus” as original is now given at its strongest:
  - nearly every manuscript and the early translations have the words;
  - the Greek is awkward without them;
  - Paul names no one in the greetings of 2 Corinthians or Galatians either, letters to churches he knew well.
  - “Sinaiticus and Vaticanus” now reads “as first written”, since correctors added the words in both.
  - The commentary’s view (probably a circular letter, with Ephesus as chief destination) is unchanged, and it agrees with positions.json “Other authorship”.
- **3:18, the four dimensions**: added the reading that takes them as God’s power. Its case: ancient magical texts list these dimensions when invoking divine power, in a city famous for magic, and Paul has just prayed for power. It is answered: the power is prayed for in order to grasp something, and the sentence names love next.
  - Clinton Arnold is associated with this reading from his earlier work, but I was not certain it is still his view in the ZECNT commentary, so he is not named.
- **4:9–10, the descent**: the Pentecost view was dismissed because “Paul’s reasoning puts the descent first”. That leaned on the word “first”, which the same entry’s textual note treats as a later addition.
  - Now: W. Hall Harris’s case (Psalm 68 read of Moses going up and coming down with gifts; its later link with Pentecost; Acts 2:33).
  - It is answered from v. 9 (a descent implied by the ascent) and from the lowest/highest contrast of v. 10 (Philippians 2:6–11).
  - The commentary’s view (the incarnation, through death and the grave) is unchanged and agrees with positions.json on the descent into hell.
- **6:14b box**: the ethical reading of the breastplate gets its strongest point: in its other two uses in Ephesians, “righteousness” is the uprightness of a renewed life (4:24; 5:9). The commentary’s “both” is unchanged.
  - O’Brien probably holds the ethical reading, but I was not certain enough to name him.

## Checked and left alone (sound)
- The election boxes at 1:4, both the foreseen-faith box and the corporate box. They agree with “Unconditional election” and “Those not chosen” (the 1689 3.3 wording at 1:5).
- The 1:7 atonement box (Aulén and Abelard are named).
- The universalism box at 1:10.
- The 1:13–14 sealing boxes, the 5:18 Acts 8 and 19 answer, and the 5:5 short box. All match the differ-box audit; none was undone.
- 1:22 headship box, which keeps the clause on the Pope and the man of lawlessness.
- 1:23 *plērōma* box (Calvin is rightly attributed).
- 2:1–2 *pneuma* grammar.
- 2:8–9 *touto* note.
- 2:14 wall box: the commentary holds the law reading, as the audit fixed it.
- 2:15 Israel and the church: the one new man, with Romans 11.
- 2:19–20 cessation box, Grudem named. It agrees with “Cessationism” and “Prophecy today”.
- 2:20 cornerstone note.
- 3:12 *pistis Christou*.
- 4:4–5 baptism (credobaptist, charitable).
- 4:11 box on living apostles.
- 4:12 commas.
- 6:13 *katergasamenoi* note.
- 5:21–24 boxes: Fee for the egalitarian view; Stott, Grudem and Fitzmyer named. None is a lens scholar.
- Every abuse paragraph names the police (2:16; 4:32; 5:11–12; 5:22; 5:31; 6:4; and 6:2–3 in substance).
- 5:31 divorce note.
- 6:5 slavery box.
- 6:11–12 spiritual warfare box: Wagner is named, and it agrees with “Spiritual warfare”.
- The Septuagint *thalpō* at 5:29 (Deuteronomy 22:6).
- *eutrapelia* in Aristotle (5:4).
- *ophthalmodoulia* first in Paul (6:6).
- Tychicus named five times (6:21).
- *aphtharsia* as the letter’s last word.

Minor items I left alone:
- 1:17 and 3:21: the *kabod* “weight” note. Lexicons give “heavy” for the root, so it was left.
- 3:8: *anexichniaston*, “tracks simply stop”. The lexicons themselves gloss it “not to be tracked out”, so it was left.
- 5:19: *psallō* “first meant to pluck a string”. This is historical, not a claim about its meaning here, so it was left.
- 5:31: *proskollaō* “literally to be glued”. This is borderline. A later pass could make it “to cling, be joined fast”.

## For Garry
- No position change needed. Every edit agrees with positions.json, including:
  - “Other authorship” (Paul wrote Ephesians);
  - “The Son’s submission”;
  - the descent into hell (Calvin and the Westminster Larger Catechism Q. 50);
  - “Spiritual warfare”;
  - “Cessationism”;
  - “Headship and submission”.
- A small house-style question: 5:31 cites Westminster 24.5–6 for divorce and remarriage. The 1689 Confession omits those paragraphs (its chapter 25). The citation is accurate as it stands, but Garry may want a word noting that the 1689 is silent there. I have not changed it.
