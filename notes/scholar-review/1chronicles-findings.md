# 1 Chronicles: scholar-lens review (Selman / Hill / Braun as lens; Williamson and Japhet for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/1ch.py: 28 edit operations (27 changes; 22:14–16 takes two operations), BOOK='1chronicles'. The introduction (chapter '0') and chapters 1–29 are in scope.
- /tmp/claude-0/s/678602637162/scratchpad/lens/1ch.raw.py: 4 asserted exact replacements in fields apply.py cannot reach:
  - the ch 1 vv. 1–4 Note field;
  - the overviews of chapters 4, 21 and 27.
  Same style as the earlier raw files (`data/1chronicles.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 28 edits for 1chronicles.
- `quotecheck.py`: 21 cited quotes checked, 0 suspect. An earlier run flagged “in whom I trusted” cited to John 13:18; it is now cited to Psalm 41:9.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/1ch/sim). Every assert passes and the JSON loads.
  - Only these fields differ: the overviews of chapters 0, 4, 21 and 27, and the verse notes listed below.
  - The changed entries were read back for flow.
- ESV wording checked with verse.py:
  - Old Testament: 1 Chronicles 4:9–10; 5:20; 6:31–32, 60; 10:13–14; 13:3; 15:13; 16:7, 36; 17:11; 21:5–6, 14; 22:9–10, 13–14; 27:23–24; 28:5–7. Also Genesis 22:2, 14; Exodus 28:43; Joshua 21:5; Judges 12:5; 1 Samuel 1:1; 2:18; 3:3; 17:12; 28:6–7; 2 Samuel 7:12; 24:9; 1 Kings 11:4; 2 Chronicles 3:1; 15:2; 26:19; 29:25, 27–28; 32:1; 33:12–13; 35:23; Psalms 41:9; 106:48; Isaiah 66:1.
  - New Testament: Matthew 1:1, 7–8, 17; 27:5; Luke 3:22–23, 38; 4:3; 13:2, 4–5; John 2:24; 9:3; 13:18; Acts 6:13–14; 7:46–49; Hebrews 1:5.

The repo was not touched. Selman, Hill and Braun are not quoted, cited or named. Japhet and Williamson are named once, in the introduction, only as the main advocates of separate authorship for Chronicles and Ezra–Nehemiah. That is their well-known published view, and the commentary does not take it.

## Introduction and date (0, 1)
- **Introduction, authorship.** The separate-authorship view now names its main advocates, Sara Japhet and H. G. M. Williamson. The commentary’s own handling of the question is unchanged.
- **1:1–4 Note (raw), date.** “Probably in the 400s BC” becomes “probably about 400 BC”. This fits the genealogy of 3:17–24, which runs several generations past Zerubbabel.

## Genealogies and the New Testament (1–3)
- **1:1–4, Luke 3 in its own setting.** Luke puts the list straight after the baptism voice (Luke 3:22) and ends it at “son of God” (3:38). He then moves at once to the temptation, “If you are the Son of God” (4:3). Matthew begins with Abraham and David instead (Matthew 1:1).
- **2:9–12, clarity.** Rahab is missing here too, though Matthew names her.
- **3:10–14, Matthew’s use of this list.** Matthew follows this very list (Matthew 1:7–11) but leaves out Ahaziah, Joash and Amaziah, to make his three fourteens (1:8, 17).

## Jabez (4)
- **4 overview (raw), a contradiction with Gethsemane.** It said Christ “did not ask to be spared but drank the cup”. Now: he “asked in Gethsemane that the cup might pass, yet yielded to his Father’s will and drank it”. Verse note [5] already said this, so the two now agree.
- **4:9–10 [1], a flourish.** “Called him to dinner” becomes “he carried it every time his name was spoken”.
- **4:9–10 [2], a word link (Hebrew).**
  - The last petition, “so that it might not bring me pain” (v. 10), takes up the mother’s noun ‘otseb from verse 9.
  - The prayer is the first answered prayer in the book; the next is the eastern tribes’ cry (5:20).
- **4:9–10 [4], the prosperity book at its strongest.** At its best it read “enlarge my border” as a plea for wider usefulness to God, not for money. Its admirers are rightly credited with James 4:2. Only then comes the answer: “a technique has no one on the other end”, and Paul’s thorn.

## Levites, Samuel and the singers (6, 15, 16)
- **6:22–28 [3], was Samuel a Levite?** Now states the critical view that the Chronicler made him one, then answers it:
  - the same line of names appears in both books (vv. 34–35; 1 Samuel 1:1);
  - “Ephrathite” is the word used of an Ephraimite (Judges 12:5);
  - Kohathite towns lay in Ephraim (Joshua 21:5);
  - Samuel’s service at the sanctuary fits a Levite (1 Samuel 2:18; 3:3).
- **6:31–32 [1], a word claim corrected.** “The word used of the sacrifices” becomes “ministered with song” (v. 32), the verb used of priestly ministry in Exodus 28:43.
- **15:16–19 [4], instruments in church worship.**
  - The unaccompanied case gets its best text, 2 Chronicles 29:27–28: the song began and ended with the burnt offering.
  - Added a labelled “This commentary’s view” from positions.json (Singing): instruments may accompany as an aid, and churches without them are not wrong.
  - The reasons given: Miriam before the tabernacle (Exodus 15:20), Psalm 150, and “what Christ fulfilled was the sacrifice, not the song” (see Ephesians 5:19–20).
- **16:7 [2], authorship of the psalm.** Verse 7 says David appointed the thanksgiving, not that he wrote it. Verse 36 is the doxology that closes Book IV (Psalm 106:48).

## Saul and “immediate retribution” (10)
- **10:13–14 [2], the verbs (Hebrew).**
  - The Chronicler uses *darash* twice: Saul sought a medium (v. 13) and did not seek the LORD (v. 14).
  - 1 Samuel 28:6 uses *sha’al*, “inquired”.
  - This removes the apparent clash between the two books and is consistent with [7].
- **10:13–14 [5], new “Where Christians differ” box: does Chronicles teach immediate retribution?**
  - The other view at its strongest: Saul, Uzziah’s leprosy, Josiah’s death, and Ezekiel 18.
  - This commentary’s view: the pattern is real, as a call to repentance (28:9; 2 Chronicles 15:2), not a rule to run backwards.
  - The evidence: Hezekiah invaded after his faithfulness (2 Chronicles 32:1); Manasseh restored (33:12–13); seventy thousand dying for a king’s sin (21:14); Jesus on disasters as verdicts (Luke 13:1–5; John 9:3).
  - It ties back to Jabez (see on 4:9–10).
  - Rests on the positions “Suffering and prosperity” and “Evil and suffering”.

## The ark and Uzzah (13)
- **13:12–14 [4], wording.** Uzzah took hold of the ark, not of its lid.
  - The heading “No hand touched that lid and lived” becomes “The ark and its mercy seat”.
  - Now: “The ark Uzzah took hold of carried the mercy seat, its gold lid”.
- The rest of Uzzah agrees with the 2 Samuel 6 notes. Kept.

## The Davidic covenant and the temple (17, 22)
- **17:3–6 [3], the New Testament use.** Added Stephen’s use in both settings: Acts 7:46–49, quoting Isaiah 66:1, against the charge of Acts 6:13.
- **17:11–14 [2], the son.** “One of your own sons” (v. 11) stands against Samuel’s “who shall come from your body” (2 Samuel 7:12). Chronicles later names the son as Solomon (22:9–10; 28:5–6).
- **17:11–14 [6], the missing discipline clause.**
  - The other explanation now appears: an idealised Solomon, with 1 Kings 11 left out.
  - The note adds the conditions the Chronicler does keep (22:13; 28:7).
- **22:6–10 [7], Hebrews 1:5 in both settings.** Solomon is named in verses 9–10.
- **22:14–16 [1], the talent figures.**
  - A talent is about 34 kilograms (75 pounds).
  - The round-sum reading is set beside the text’s own “beyond weighing, for there is so much of it” (v. 14).
  - This follows the Inerrancy entry in positions.json.

## Elhanan (20:5), consistent with 2 Samuel 21
- **20:4–5 [5].** Rewritten to match the 2 Samuel 21:15–22 note.
  - The critical view goes to “many critical scholars”: Samuel keeps the older tradition.
  - The other options: two champions called Goliath, or Elhanan as David (though the fathers differ).
  - The commentary’s view: a copyist’s slip in Samuel. The evidence is *beit hallachmi* against *et lachmi*, and “weavers” copied into the father’s name.
  - Cross-reference: see on 2 Samuel 21:15–22.

## The census and Moriah (21), consistent with 2 Samuel 24
- **21:1–2 [2], Satan and God.** Now says God ordained the census, more than that he allowed it, though he tempts no one (James 1:13). Compares Job 1–2 and refers to the 2 Samuel 24:1–9 note. This matches the Sovereignty position.
- **21:3–6 [5], the numbers.**
  - Chronicles has 1,100,000 and 470,000; Samuel has 800,000 and 500,000.
  - Levi and Benjamin were left out (v. 6), and 27:24 says the count was never finished.
  - The standing-army suggestion (27:1–15) is offered, with “No explanation is certain.”
  - This follows the Inerrancy entry: a total with or without part of the army.
- **21:16–17 [5], Moriah limits.**
  - The Chronicler alone calls the hill Mount Moriah. Genesis names only “the land of Moriah” and “one of the mountains” (Genesis 22:2).
  - The link to Isaac is kept as an invitation to read the two scenes together, not as a stated identification.
- **21 overview (raw).** The same correction: it no longer states flatly “on this same ridge, Moriah”.

## Officials and the betrayer (27–28)
- **27:16–22 [3] and 28:4–7 [1], Elihu/Eliab.** “1 Samuel 16 implies” is corrected to 1 Samuel 17:12, which gives Jesse eight sons.
- **27:32–34 [4], Ahithophel and Judas.**
  - Jesus left out the psalm’s “in whom I trusted” (Psalm 41:9; compare John 2:24).
  - Scripture never names Ahithophel as a pattern of Judas.
  - This matches the 2 Samuel 15 and 17 notes.
- **27 overview (raw).** “Foreshadows the betrayal” becomes “recalls the betrayal the Son of David would suffer at the hand of a friend, when the psalm of betrayal was fulfilled (Psalm 41:9; John 13:18)”.

## David’s prayer (29)
- **29:10–13 [5], the doxology at Matthew 6:13.** Many later manuscripts add it, and the oldest lack it. This follows the Matthew note and Text and canon.

## Greek and Hebrew
- Nothing was removed.
- New:
  - *darash*/*sha’al* (10:13–14);
  - ‘otseb taken up in the prayer (4:9–10);
  - *beit hallachmi*/*et lachmi* (20:5).
- Corrected: 6:31–32, so the verb is no longer called sacrificial.
- The Satan note (21:1 [5]) and the *ma‘al* claim (2:5–8) were checked and kept.

## House rules
- British spelling, curly quotes and en dashes in all new text. No straight quotes in the verse-note text.
- No Keller and no Wright.
- Every ESV quotation was checked with verse.py, and every quote passes quotecheck.

## Checked and left alone
- The differ boxes already fixed by the differ-box review: 16:14–18, 17:7–10, 17:11–14, 21:16–17 and 29:4–5.
- Uzzah apart from the lid wording.
- The quotations from Lewis, Bauman, Mauss, Augustine and Watts, which are accurate.
- The angel box at 21:16–17 [6]–[7].

## For Garry
- **No position change is needed.** The new retribution box (10:13–14) rests on the positions “Suffering and prosperity” and “Evil and suffering”. The instruments box now states the Singing position in plain words.
- **Optional, not done:**
  - recurring “called in for supper” style flourishes at 22:6–10 [4] and 7:22–23;
  - the “(see the ⓘ Note button above)” wording at 22:14–16;
  - the linen-ephod wording at 15:27–28;
  - a date note mentioning the later, fourth-century datings.
