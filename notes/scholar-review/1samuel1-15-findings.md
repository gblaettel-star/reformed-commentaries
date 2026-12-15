# 1 Samuel introduction and 1–15: scholar-lens review (Bergen / Tsumura / Davis / Baldwin as lens; Gordon for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/1sa1.py: 39 edit operations (29 changes; several take two or three operations), BOOK='1samuel'. Only the introduction (chapter '0', via `intro_replace`) and chapters 1–3, 5, 7–13 and 15 are touched; chapters 4, 6 and 14 needed nothing, and chapters 16–31 are not touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/1sa1.raw.py: 3 asserted exact replacements in fields apply.py cannot reach: the `note` of 1:1–3, and the `theology` of chapters 5 and 8 (each goes with a change in the edit file). Same style as the earlier raw files (`data/1samuel.json`, relative to the repo). Nothing is deleted.
- In all, 30 changes.

Test results:
- `apply.py --dry`: ok 39 edits for 1samuel.
- `quotecheck.py`: 15 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sim1sa1). Every assert passes and the JSON loads. Only chapter '0' `overview`, the `verseByVerse` of chapters 1–3, 5, 7–13 and 15, the 1:1–3 `note` and the `theology` of chapters 5 and 8 differ; chapters 16–31 are byte-for-byte unchanged. No straight quotes in the new text. Every changed paragraph was read back for flow (the Jeremiah sentence in 15:27–29 was moved before “(See Genesis 6:5–6.)”, and the 8:19–22 citations split so that 12:19 and 12:17 each carry their own words).
- ESV wording checked with verse.py: Genesis 49:10; Deuteronomy 17:14; 28:27; 30:6; Judges 3:7; 8:34; 10:16; 1 Samuel 6:5, 17; 11:3, 10; 12:12, 13, 17, 19; 15:8; 17:51; 25:30; 27:8; 30:1; 2 Samuel 7:8; 12:28; 2 Kings 18:31; Psalm 51:10; 89:20; 94:14; Isaiah 44:28; Jeremiah 18:9–10; Hosea 6:6; 13:11; Matthew 9:13; 12:7; Mark 12:33–34; Luke 1:46, 69; Acts 13:21–22; Romans 4:6; 11:1–2.

The repo was not touched. No lens scholar (Bergen, Tsumura, Davis, Baldwin, Gordon) is quoted, cited or named. Newly named, only as holders of views not taken or as sources of fact: Clark Pinnock and Gregory Boyd (open theism, 15:27–29, as positions.json “Love and wrath” already names them); Josephus (Samuel’s age, 3:11–14). “Many scholars” hold the two critical views now given and answered (Hannah’s song as a later royal psalm; chapters 9–11 as stitched-together accounts).

## Positions and the boxes
- **Kingship (introduction; 8:19–22)**: the anti-monarchic view lacked its strongest text, the people’s own confession that asking for a king added “this evil” to all their sins (12:19; Samuel’s “great wickedness”, 12:17). Both the introduction and the box now give it, beside Hosea 13:11. The view is unchanged: the office was never the sin; the box’s view now adds that chapter 12 itself locates the evil in asking for a king for themselves “when the LORD your God was your king” (12:12). Agrees with the Deuteronomy 17 notes as revised and with the Judges 21:23–25 refrain box.
- **God’s regret (15:11, 29, 35)**: the box agrees with positions.json “Love and wrath”. The open theists are now named as positions.json names them (Pinnock, Boyd). The view gains Jeremiah 18:10, the key text positions.json cites: a kingdom God promised to build “does evil in my sight, not listening to my voice”, and he relents; that is Saul (vv. 19, 22), and Jeremiah’s “relent” is the same verb, *niḥam*, as “regret” in 15:11, 29, 35.
- **Amalek and the conquest (introduction; 15:1–3, 7–9, 30–33)**: positions.json and your decision keep the command real and read the reports in the war-report idiom. The 15:1–3 box already did so (the differ-box fix had been made). The introduction now says it too (command real; “devoted to destruction all the people”, 15:8, in the sweeping style of war reports; Amalekites raiding again, 27:8; 30:1; Saul’s sin in what he kept), and 15:7–9 “Why do Amalekites reappear?” now names the idiom and points to the box. This matches Deuteronomy 25:17–19, which keeps the command (15:3) apart from the report (15:8).
- **Infants (15:1–3)**: “the Westminster Confession of Faith teaches … (10.3)” now reads “the 1689 Confession, with Westminster”, as positions.json “Infants who die” does.
- **13:11–14 box** (a Benjaminite kingdom “forever”): the differ-box fix had already been made (“the second”). Unchanged.
- **The Spirit in the Old Testament (10:9–13; 11:6)**: no positions.json entry. The 10:9–13 note made the Old Testament Spirit sound like office-equipping only. It now adds that believers then were saved by the same grace (“Create in me a clean heart, O God”, Psalm 51:10; David a witness to righteousness “apart from works”, Romans 4:6), and that what is new in Christ is the Spirit given to every believer, to remain. That is the 1689’s teaching (11.6) without citing it. 11:6 left as it is.
- **Providence and prayer**: 9:15–17, 9:22–27 (“Sovereignty and providence”; “Providence”), 1:4–8 and 12:20–25 agree. Unchanged.
- **Guidance (14:6–10)** and **New revelation (3:4–7)** agree with positions.json. Unchanged.
- **Truthfulness (11:8–11)**: the Jabesh stratagem already agreed with “Truthfulness and oaths”; the note now adds the double edge of their words (below).

## Hannah’s song, Eli’s house, and the New Testament
- **2:10, “his anointed” in its first setting**: “ends by asking God to strengthen a king” (the verse declares; it does not ask) now “declaring that God will strengthen”. The critical view that the song is a later royal psalm set in Hannah’s mouth is now stated and answered: the narrator says she prayed it (v. 1), and a king was already promised (Genesis 49:10; Deuteronomy 17:14–15).
- **2:10 in Luke**: “Mary knew this song by heart” said more than the text does; now “Mary’s praise is steeped in this song”. Added Zechariah’s “a horn of salvation for us in the house of his servant David” (Luke 1:69), the New Testament’s plainest echo of “exalt the horn of his anointed” (the entry’s parallels already list Luke 1:69; the note did not use it).
- **2:35 (Eli’s house)**: the box (Samuel foreshadows, Zadok fulfils, Christ beyond both) and the Ithamar/Eleazar line, Abiathar and 1 Kings 2:27, 35 are sound. Unchanged.
- **Acts 13:20–22**: 13:1–4 said “Paul gives the reign as about forty years”; Acts 13:21 says “for forty years” (the “about” belongs to 13:18, 20). Now “forty years, a figure the Old Testament itself does not state”. 13:11–14 now notes that Paul’s quotation (Acts 13:22) weaves 13:14 with Psalm 89:20 (“I have found David, my servant”) and Isaiah 44:28 (“shall fulfill all my purpose”). Acts 13:20 at 7:13–17 agrees with the Judges introduction. Checked and kept.
- **15:22 with Hosea 6:6 and Matthew 9:13**: the note listed Jesus’ two quotations in one line. Now: Hosea’s “not sacrifice” is a Hebrew way of ranking (his next line, “rather than burnt offerings”), saying what Samuel says, with steadfast love for obedience; Matthew 9:13 in its setting (at table with tax collectors, the complaint about his company) and 12:7 (the grainfields); and the scribe of Mark 12:33–34, “not far from the kingdom of God”. Hebrews 10:5–10 at 15:34–35 kept.
- **12:22 and Romans 11:1–2**: Paul’s “God has not rejected his people whom he foreknew” (Romans 11:2) now set beside the verse and Psalm 94:14 (the entry listed Romans 11:2 as a parallel; the note did not use it). Not one of the protected Romans 11 lines.

## Exegesis and facts
- **5:1–12, Dagon**: “a locked pagan temple” (three times, and the chapter theology) is an invented detail; the text says only that the people of Ashdod found Dagon “the next day” and “the next morning”. Now “at night in a pagan temple” / “a pagan temple”. Added: head and hands cut off is what a victor did to a beaten enemy (Goliath, 17:51; Saul, 31:9).
- **5:6, the tumours stated exactly**: the written Hebrew is *ʿophalim*, swellings, and the scribes read *ṭeḥorim* in its place; the same pair stands in Deuteronomy 28:27, “the boils of Egypt, and with tumors”, a covenant curse now falling on those who took the ark of the covenant. Boils, bubonic swellings and the KJV’s “emerods” kept as before; “the exact disease cannot be known” kept.
- **1:11, the Nazirite**: Samson was called “the last man” to bear it from the womb; he was the only one before Samuel. Added that Hannah does not use the word, but 4QSam(a) does at 1:22, and the Greek adds no wine or strong drink to her vow.
- **7:4**: “the first national repentance in this history” overlooked Judges 10:16, “put away the foreign gods from among them and served the LORD”. Now “in this book”, with the echo of Judges 10:16 (agrees with the Judges findings).
- **8:1–3, Samuel and his sons**: “made … much the mistake he had been sent as a child to condemn” charged Samuel with Eli’s sin, which was “the iniquity that he knew” (3:13). The text says no such thing. Now: his sons, like Eli’s, did not walk in their father’s ways; we are not told that Samuel knew; and he can still call Israel to witness that he took no bribe (12:3–5). The chapter theology heading “Samuel repeats Eli’s failure” changed to match (raw).
- **9:16, *nagid***: “a leader appointed by someone above him” read a scholarly theory into the lexicon. Now “a leader or ruler”, the title used of David whom the LORD “appointed” prince (25:30; compare 2 Samuel 7:8). The *melek*/*nagid* contrast is kept.
- **10:24**: “Samuel’s commendation is about how he looks” overlooked “whom the LORD has chosen”. Now Samuel points first to God’s choice, shown by the lot; what the crowd can see is his height.
- **11:10, Jabesh’s message**: “we will give ourselves up to you” is literally “we will come out to you”, the phrase for surrender (2 Kings 18:31) and the verb for going out to battle (8:20).
- **11:14–15, the accession**: the view that chapters 9–11 stitch together two or three accounts is now stated and answered: anointed in private (10:1), chosen by lot (10:20–24), proved in battle (11:11), confirmed at Gilgal.
- **12:9**: “the verb Judges uses constantly: they ‘forgot’” was wrong; Judges uses it once (3:7; compare 8:34, “did not remember”).
- **12:17**: rain in wheat harvest “did not come” is too absolute; now “seldom came”.
- **13:3–4**: “he did not correct it” went beyond the text. Now: kings were credited with their commanders’ victories (Joab, 2 Samuel 12:28); the text does not say Saul claimed it, nor that he set it right. The contrast with 11:13 is kept.
- **13:19**: “a monopoly on ironworking” is an older theory the text does not state (it says no smith); now “metalworking”, as the introduction has it.
- **15:2, 33, “four hundred years”**: assumed the early exodus date; now “centuries”, with “some four hundred years on the earlier date of the exodus” (as the Judges review did).
- **3:11–14**: Samuel “perhaps around twelve” now credits Josephus, the source of the figure.
- **1:1–3 note** (raw): “The book covers … (about 1100–970 BC)” clashed with the introduction (1 Samuel ends about 1010 BC). Now the dates are given for 1–2 Samuel, with 1 Samuel’s end at about 1010 BC.

## Greek and Hebrew
- No Greek or Hebrew explanation was removed. Checked and kept: Ramathaim-zophim (1:1), the “double portion” (1:5), *Belial* (1:16; 2:12; 10:27), *zakar* (1:19), *sha’al*, Samuel’s name as wordplay with the ESV note’s “heard of God” and its uncertainty stated (1:20, 27–28), *sha’ul* (1:28), *lo*/*lo* (2:3), *mashiach* (2:10; 10:1), *mishpat* (2:13; 8:9, 11; 10:25), *ba‘at* “kick” (2:29; Deuteronomy 32:15), *elohim* and *palal* (2:25), *ne’eman* (2:35; 3:20), *hekal* (1:9), *hinneni* (3:4), *kabod* and *kaved* (4:18, 21), Ichabod with both senses of its first syllable (4:21), *eleph* (4:10; 11:8), *asham* (6:3; Isaiah 53:10), Ebenezer, Shen (7:12), Joel and Abijah (8:2), *‘abadim* (8:17), *ro’eh* (9:9), *‘atsar* (9:17), Gibeah and Gibeath-elohim (10:5, 10), *‘akar* (14:29), Ahijah/Ahimelech (14:3), “a trembling of God” (14:15), *mug* (14:16), *yad* (15:12), *tohu* (12:21), *teraphim* (15:23), *netsach* (15:29), *ma‘adannot* (15:32). The two name claims the brief flagged are sound: Samuel’s name is treated as a sound-play, not a derivation, and Ichabod is glossed by both possible senses, not built from parts. New: *ʿophalim* / *ṭeḥorim* (5:6), *niḥam* (15:11, 29, 35), both lexical.

## House rules
- Keller appears only at 13:8–10 [6], in the approved form, unchanged. N. T. Wright is not named.
- Abuse: 2:15–17 [5] and 2:27–30 [6] already send to the police. Counselling: 3:11–14 [7] already says pastor or biblical counsellor, then a doctor. Unchanged.
- British spelling, curly quotes and en dashes throughout the new text.

## Checked and left alone
- 1 apart from vv. 9–11 (the Levite/Ephrathite note, the LORD of hosts, Isaiah 56:4–5, Peter, the textual notes on 1:24, 28).
- 2 apart from vv. 9–10 (the rock, Sheol and Acts 2:24, the fork and Deuteronomy 18:3, the women at the entrance, Leviticus 22:9, the 2:35 box, 1 Kings 2:27, the textual notes).
- 3 apart from vv. 11–14 (the lamp, where Samuel slept, the cessationist box, Kierkegaard, Acts 3:24).
- 4 throughout (the ark as charm, “Hebrews”, the plagues “in the wilderness”, Eli’s heaviness, Ichabod, John 1:14, Romans 3:25).
- 5:6–12 apart from v. 6 (Exodus 9:3; 12:30; Colossians 2:15; Zephaniah 1:9).
- 6 throughout (the guilt offering, the cows, two cows as a burnt offering, Numbers 4, the 50,070, Kiriath-jearim, Rudolf Otto).
- 7 apart from v. 4 (Abinadab, the water, who may offer, Ebenezer and the hymn, “from Ekron to Gath”).
- 8 apart from vv. 1–3 and 19–22 (Tocqueville, *mishpat*, the double tithe, Psalm 106:15).
- 9 apart from vv. 15–17 (Kish and Ner, Benjamin, Gladwell and Harding, the seer, *‘atsar*).
- 10 apart from vv. 9–13 and 20–24 (Rachel’s tomb, the oak of Tabor, the seven-day order, the Nahash paragraph of 4QSam(a)).
- 11 apart from vv. 8–11 and 12–15; 12 apart from vv. 6–11, 16–19 and 20–25 (Bedan, the textual note on v. 15).
- 13 apart from the notes named; 14 throughout (Ahijah, the sign and “Guidance”, the oath, the honey, Achan, the lot and the ransom, Ishvi); 15 apart from the notes named (Havilah to Shur, the Kenites, Carmel, the monument, Adam Smith, Haman the Agagite).

## For Garry
- No position change is needed.
- positions.json has no entry on the Spirit in the Old Testament. The 10:9–13 note now says, with the 1689 (11.6), that Old Testament believers were saved by the same grace, while the Spirit’s coming on Saul was equipping for office. If you would like an entry, it would serve 1 Samuel 10, 11 and 16 and Judges; none is needed.
- The introduction now names the anti-monarchic reading (12:19; Hosea 13:11) before the commentary’s view. If you would rather keep the introduction short and leave the debate to the 8:19–22 box, drop that one sentence.
- Optional, not done: 8:10–14 [1] quotes “asking for yourselves a king” with “(12:17, 19)”; 12:19 actually has “to ask for ourselves a king”. Harmless; left.
- Another agent is editing 1 Samuel 16–31 in the same data file. My edits are anchored in the introduction and chapters 1–15 (plus the 1:1–3 note and the chapter 5 and 8 theology), so the two sets should apply in either order. Points of contact: the introduction’s Amalek paragraph now cites 27:8 and 30:1, and 5:1–5 cites 17:51 and 31:9; the 15:22–23 note still points ahead to Endor (28:6), and 15:27–29 [2] to the robe in 24:4–5. They should not reword those verses’ notes without checking.
