# Colossians and Philemon: scholar-lens review (Moo / O’Brien / Pao as lens)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/col.py: 29 edit operations (25 changes), BOOK='colossians'.
- /tmp/claude-0/s/678602637162/scratchpad/lens/phm.py: 11 edit operations (8 changes), BOOK='philemon'.
- No `note` field needed changing and nothing is deleted, so there is no col.raw.py or phm.raw.py.

Test results:
- `apply.py --dry`: ok 29 edits for colossians; ok 11 edits for philemon.
- `quotecheck.py`: 10 and 3 cited quotes checked, 0 suspect.
- Both files were also applied to a scratch copy of the data, and every changed paragraph was read back in full.
- ESV wording checked with verse.py: Genesis 49:3; Deuteronomy 18:13; Exodus 34:6; Psalm 68:16; Daniel 2:28; Romans 6:5, 11; 1 Corinthians 7:20; 12:21; Galatians 2:3; Ephesians 3:2; 4:21; Colossians 1:6, 9–10, 17; 2:18; 3:15, 22; 4:10; Philemon 9, 13, 21, 23; Luke 23:7; Acts 25:21.

The repo was not touched. Thessalonians was not touched.

No lens scholar (Moo, O’Brien, Pao) is quoted, cited or named. Newly named, each only as the holder of a view the commentary does not take, or does not wholly take:
- Fred O. Francis (introduction): the Colossian error as Jewish mysticism, joining the angels’ worship in heaven.
- Clinton Arnold (introduction): the error as a local folk religion, calling on angels for protection. The commentary’s own view (a local mixture with strong Jewish elements) is close to this, but is argued on its own grounds and not credited to him.
- James Dunn (introduction): Timothy wrote Colossians with Paul’s approval in Paul’s lifetime.
- J. B. Lightfoot and the RSV (Philemon 9): “ambassador” for “old man”.

## Consistency with Ephesians, Galatians and Philippians (same word, same verdict)
- **3:18, *hypotassō***: “to arrange oneself under” read the word’s parts. Now Ephesians 5:21’s wording: placing oneself under another, deferring to rightful leadership.
- **3:20, *hypakouō***: “built on the verb to hear” is dropped. Now Ephesians 6:1’s wording: the ordinary word for doing what one is told, used of slaves too (v. 22).
- **3:8, *orgē*/*thymos***: the smouldering/flare-up distinction was stated as fact. Now, as at Ephesians 4:31: the words overlap; the distinction is given only “if a difference is pressed”.
- **3:12, *makrothymia***: “literally long-tempered” came from the parts. Now tied to the Septuagint’s “slow to anger” (Exodus 34:6), as at Ephesians 4:2.
- **3:12, *prautēs***: “the Greeks used the word of a tamed horse” was more specific than I could confirm. Now “Greek writers could use the word of a tamed animal”, the wording already used at 1 Peter 3:4.
- **2:8, *stoicheia***: “literally things set in a row” was removed at Galatians 4:3. Now: the basic elements of something (Hebrews 5:12; 2 Peter 3:10). It adds the physical-elements reading, as Galatians now does: with “of the world” the phrase most often meant earth, water, air and fire, which many linked with the stars, the calendar and the powers.
- **1:6, *epiginōskō*** and **Philemon 6, *epignōsis***: “a strong word: knowing fully” and “knowledge that takes hold of a man and changes him” leaned on the prefix, as Philippians 1:9 did before its fix.
  - Now 1:6 links the verb to the “knowledge” Paul prays for in vv. 9–10, which is the letter’s own thread.
  - Philemon 6 points to Colossians 1:9–10: knowledge of God and his gifts.
- **1:22**: the “standing” paragraph now says first that Paul speaks of the last day, when God presents his people. What God will say then he already says of believers in Christ. This matches the Ephesians 1:4 fix, which reads Colossians 1:22 as the future presentation.

## Word claims (read off a word’s parts, or more than the lexicons give)
- **2:18, *katabrabeuō*** and **3:15, *brabeuō***: the umpire picture was given as the words’ meaning.
  - Now 2:18: to decide against someone, to rob him of a prize, “as an umpire might”.
  - Now 3:15: first used of an umpire awarding the prize, but by Paul’s day commonly “to direct, to decide”; his peace has the deciding voice. A possible echo of 2:18 is allowed but “cannot be pressed”.
  - The application paragraphs, which use the umpire picture, are kept.
- **4:10, *synaichmalōtos***: “taken at spear-point” came from *aichmē*, spear. Now: fellow captive, a word used of prisoners of war.

## Exegesis and missed connections
- **1:15, firstborn**: the note had rank only. Now it adds priority from v. 17 (“he is before all things”): before creation and over it, so “firstborn of all creation” means firstborn over all creation. This agrees with positions.json, “The deity of Christ”.
- **1:18, “the beginning”**: now linked with “firstborn” through Genesis 49:3. There Reuben is “my firstborn” and “the firstfruits of my strength”, and the Greek Old Testament has *archē*: the first of a line, who heads it.
- **1:19, “pleased … to dwell”**: added the temple background.
  - The same two Greek words stand together in Psalm 68:16 (LXX 67:17), of the mount “God desired for his abode”.
  - What God did on Zion he now does in a person (John 2:19–21).
  - The old wording, “unlike God’s dwelling in the tabernacle”, cut against this and has been replaced.
- **1:23, *ei ge***: the note said only “the condition is real”. Now it adds that Paul uses the same words for confident assumption in Ephesians 3:2 and 4:21 (ESV “assuming that you have heard”). The condition stays real, and so does his confidence. This agrees with “Perseverance” and “Warning passages”.
- **1:25–26, mystery**: the note traced the word to the mystery cults (“Paul takes their favourite word”). The lens commentators all stress the Jewish background. Now: Daniel 2:28 (“a God in heaven who reveals mysteries”). The cults are kept as a contrast, and “very likely the false teachers” becomes “perhaps”.
- **1:28, *teleios***: “a word some mystery cults used” is now a “may”. Added the Old Testament use: “You shall be blameless before the LORD your God” (Deuteronomy 18:13), where the LXX has *teleios*.
- **2:20; 3:1; Philemon 17, “if” = “since”**: Greek conditions of this kind assume the case for argument’s sake. They do not mean “since”. Each now says Paul voices no doubt and assumes it is true of them.
- **Philemon 12, *anapempō***: added that Luke uses the verb for Pilate sending Jesus over to Herod and Festus sending Paul to Caesar (Luke 23:7; Acts 25:21). Paul is referring Onesimus’s case to Philemon for decision.
- **Philemon 23**: “These five names are the circle that closes Colossians” missed Jesus called Justus. Also added: in Colossians the “fellow prisoner” is Aristarchus (4:10), which matches the note at Colossians 4:10.

## Overconfident or invented details
- **2:11**: “Circumcision … was being pressed by the false teachers” is not stated in the letter. Now: it may have been urged, or at least prized; the letter does not say plainly.
- **4:9**: Onesimus “had almost certainly run away” clashed with the commentary’s own Philemon 10–11 box, which gives the Lampe view fairly and calls the runaway reading “the more likely”. Now “most likely”, with a pointer to that box.
- **3:22–25**: “Under Roman law a slave … could inherit nothing” was too absolute, because a master could make his slave his heir by freeing him in his will. Now: “could inherit only if his master’s will set him free”. The point of the paragraph stands.
- **Philemon 1–2**: two details were trimmed. Apphia “would have managed the slaves day to day” is invented. For Archippus, “stood with Paul where the fighting was” is more than we know.
- **Philemon 9**: “Paul was probably around sixty” is now “probably in his fifties or older”, and the paragraph now says we do not know his exact age.

## House rule: abuse and the police
- **3:19**, the harsh husband: the paragraph sent the wife to the pastor and a counsellor but did not name the police. It now adds: “abuse must be reported to the police”.
- **3:20**, children harmed by parents: it now adds that the adult who hears it must report it to the police.

## Other views (Garry’s refinement)
- **Introduction, the Colossian “philosophy”**: the three views were listed in one line. Each now has its case:
  - Francis’s Jewish mysticism: fasting and visions to join the angels’ worship, which explains 2:16–18 in one picture.
  - Arnold’s local folk religion: angels called on for protection, which explains the stress on 2:15.
  - Gnosticism, with the caution that its full systems are known only from the next century.
  - The commentary’s view (a local mixture with strong Jewish elements) is unchanged, with its reason stated.
- **Introduction, authorship**: the other side had only style and vocabulary. Now it also has its theological case:
  - realised resurrection (2:12; 3:1) against Romans 6:5;
  - the cosmic head and body against 1 Corinthians 12;
  - the close relation to Ephesians.
  - Dunn’s middle view (Timothy as writer, in Paul’s lifetime) is named.
  - The answer is added: Romans 6:11 already has believers “alive to God”, and Colossians 3:4 keeps the glory future.
- **2:11–12 baptism box**: the commentary’s answer gains the strongest historical point for the Reformed Baptist reading. When circumcision of Gentiles was debated (Acts 15; Galatians 2:3–5), no apostle answered that baptism had replaced it. This agrees with “Who should be baptised”. The box keeps the paedobaptist case as it was, and the closing charity.
- **Philemon 15–16 freedom box**: the “content to remain a slave” view now has its two strongest points:
  - 1 Corinthians 7:20 (“remain in the condition in which he was called”);
  - “even more” (v. 21) read as sending Onesimus back to Paul (v. 13).
  - The commentary’s view answers from 7:21 and notes that the two may have gone together. This agrees with positions.json, “Slavery”.
- **Philemon 9**: “some scholars read ‘ambassador’” now names J. B. Lightfoot and the RSV.

## Checked and left alone (sound)
- **Boxes, all consistent with the December differ-box audit** (none undone):
  - 1:15 Arians and the Jehovah’s Witnesses;
  - 1:20 universalism, with the hostile powers pacified, not saved;
  - 1:23 perseverance;
  - 1:24 treasury of merit;
  - 2:8 philosophy;
  - 2:11–12 “does baptism itself save?” (already carries the audit’s sharper wording);
  - 2:16 Sabbath (departs openly from 1689 22.7–8);
  - 2:18 angels and saints (already carries the audit’s added answer);
  - 2:20–23 rules;
  - 3:9–10 lying;
  - 3:16 psalmody;
  - 3:18 headship (police named);
  - 4:16 canon (merged as the audit asked).
- **1:24, “filling up”**: it combines the messianic-woes and union readings, never an addition to the cross. This agrees with “Once for all”.
- **2:14–15**:
  - *cheirographon* and *exaleiphō*;
  - penal substitution;
  - God as subject of v. 15, and *apekdyomai* as stripping the powers;
  - the triumph picture.
  - All agree with “Penal substitution” and “Spiritual warfare”.
- **2:16**: Josephus, *Antiquities* 12.147–153 (Antiochus III’s two thousand families) and Cicero, *Pro Flacco* 28.68 (the Laodicea gold) are both accurate.
- **2:18**: the *embateuō* and Claros note.
- **2:23**: *ethelothrēskia* (“may have coined it”).
- **1:22**: the textual note on 𝔓46 and B.
- **2:9**: *theotēs*.
- **2:7**: the tenses of “rooted” and “built up”.
- **3:5**: the Owen quotation.
- **3:22**: *ophthalmodoulia*, consistent with Ephesians.
- **4:14**: Demas and the two loves (*agapaō* at 2 Timothy 4:8, 10).
- **4:10**: *parēgoria*.
- **4:5, “making the best use of the time”**: consistent with Ephesians 5:16.
- **Philemon**:
  - the Onesimus/*onaimēn* wordplay, stated correctly from the shared root, with *achrēstos*/*euchrēstos* and the Christos pun hedged;
  - Ignatius, *Ephesians* 1–2;
  - Luther’s “we are all Onesimus”;
  - Marcion;
  - the Proculus point on slaves seeking an advocate;
  - the Deuteronomy 23:15–16 and abuse paragraph (vv. 12–14);
  - the police in v. 17.
- **Introduction, the earthquake**: only “The valley was known for … earthquakes” appears, and the AD 60 earthquake is not dated or tied to the letter, so there is nothing overconfident to fix.

Minor items I left alone:
- 2:2, *parakaleō* “braced”, linked to the Paraclete. This is a cognate, not a parts-reading.
- 2:5, *taxis*/*stereōma* as a battle line: already hedged (“many hear”).
- 1:13, *methistēmi* used of deporting populations: attested (Josephus).
- 1:20, *apokatallassō* (“many take”): hedged.
- 2:21, “handle” and “touch”: Lightfoot’s distinction, left.
- 4:1, *isotēs* “hinting that in Christ this slave is your equal”: borderline. A later pass could make it “some hear a hint”.
- 1:15 box, “Greek had a word for first created (*prōtoktistos*)”: I am not certain of the word’s attestation before Paul. A later pass might soften it to “Paul could have said ‘first created’ and did not”.

## For Garry
- No position change needed. Every edit agrees with positions.json:
  - “The deity of Christ”;
  - “Universalism”;
  - “Perseverance” and “Warning passages”;
  - “Once for all”;
  - “Who should be baptised”;
  - “Baptism and salvation”;
  - “The Lord’s Day”;
  - “Penal substitution”;
  - “Spiritual warfare”;
  - “Headship and submission”;
  - “Abuse”;
  - “Slavery”.
- positions.json’s “Other authorship” names Paul for Ephesians but not Colossians. The introduction holds Pauline authorship and now gives the other side fairly. Add Colossians to that entry only if you want it there.
- There is no positions entry on the Colossian “philosophy”. The introduction holds a local mixture with strong Jewish elements. I don’t think an entry is needed.
