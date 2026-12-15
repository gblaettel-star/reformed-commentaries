# Jonah, Micah and Nahum: scholar-lens review (T. Desmond Alexander / Leslie C. Allen / Bruce K. Waltke / O. Palmer Robertson, with Wolff, Sasson and Hillers for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp3_jonah.py: 8 edit operations, BOOK='jonah' (1 in the introduction via `intro_replace`, 7 in chapters 1–4).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp3_micah.py: 6 edit operations, BOOK='micah' (chapters 4–7).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp3_nahum.py: 8 edit operations, BOOK='nahum' (2 in the introduction via `intro_replace`, 6 in chapters 1–3).
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp3.raw.py: 2 asserted exact replacements in fields apply.py cannot reach: the Micah 7:5–7 entry note, and the Nahum chapter 1 overview (same correction as Nahum edits 2–4). Same style as the earlier raw files (paths `data/micah.json`, `data/nahum.json`, relative to the repo). Nothing is deleted.

In all: 22 apply.py edits and 2 raw replacements (24).

Test results:
- `apply.py --dry`: ok 8 edits for jonah; ok 6 edits for micah; ok 8 edits for nahum.
- `quotecheck.py`: Jonah 3 cited quotes, Micah 7, Nahum 3; 0 suspect.
- All files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/mp3/sim). Every assert passes and the JSON loads. Only these fields differ: Jonah introduction overview and verseByVerse of chapters 1–4; Micah verseByVerse of chapters 4–7; Nahum introduction overview, chapter 1 overview, and verseByVerse of chapters 1–3. No straight quotes or double spaces added.
- ESV wording checked with verse.py: Jonah 3:4; Micah 7:14, 20; Amos 9:11; 1 Samuel 10:6; 1 Kings 21:1; Proverbs 11:2; Isaiah 9:6; 39:1; 52:7; Romans 10:15; Matthew 12:40; Luke 11:30; 12:53; 2 Samuel 5:2; Genesis 19:25; Jeremiah 51:20.

The repo was not touched. No lens scholar is quoted, cited or named in the notes.

## Jonah

### Date and setting
- **Introduction, date.** The late-date case now includes its third common argument, the title “king of Nineveh” (3:6), where Assyrian records say “king of Assyria”. Answer added: Hebrew writers could name a king by his royal city (“Ahab king of Samaria”, 1 Kings 21:1). The commentary’s date (events about 760 BC) is unchanged.
- **3:5–6, the king.** Added that in Jonah’s day the chief royal city was Calah (Nimrud), not Nineveh. The narrator may name the king by the city where he was, or the ruler may have been its governor. Points back to the introduction.
- **4:11, 120,000.** Added a fixed comparison for the size: Ashurnasirpal II’s banquet stela (about 879 BC) records 69,574 guests at the opening of his palace at Calah. This supports the introduction’s “size of the city” line without overclaiming.

### The New Testament’s use of Jonah, in both settings
- **1:17 and Matthew 12:40.** “A fish, not a whale” now explains where the “whale” comes from: the KJV of Matthew 12:40. Jesus’ words there follow the Greek translation of Jonah 1:17 (2:1 in the Hebrew) almost word for word, and its word *kētos* means a huge sea creature without naming a species.
- Checked and sound: 1:17 [3], [7] (three days and three nights, inclusive reckoning, 1 Samuel 30:12–13 and Esther 4:16 with 5:1); 2:10 [4]–[5] (Matthew 12:39–40; Luke 11:30, the sign is the preacher back from death); 3:5–6 [2], [5] and the introduction (Matthew 12:41–42, Nineveh and the queen of the South). Both settings are explained, and the history line agrees with positions.json “History in the Old Testament”.

### Exegesis
- **2:1–2, does the psalm belong?** New paragraph. It gives the critical case at its strongest: thanks rather than a plea, sung inside the fish, no mention of the flight or Nineveh, and the prose reads on from 1:17 to 2:10. It then answers: the fish is the rescue from drowning; the psalm carries the story’s own words (“called”, 2:2 and 1:6; “went down”, 2:6 and 1:3, 5; sacrifice and vows, 2:9 and 1:16); Hebrew stories pause for songs (Exodus 15; 1 Samuel 2); and its silence about Nineveh is the book’s point (the existing note on vv. 7–9).
- **3:4, “overthrown”.** Added that the verb (*hafak*) can also mean “turned, changed” (1 Samuel 10:6, “be turned into another man”), so readers hear an irony: Nineveh was turned, though not as Jonah meant. This follows the lexicons (the niphal “be turned, changed”). It is not read off the word’s parts.
- **4:5.** Added the reading that steps back in time (“Jonah had gone out”), with no change to the lesson.

### House rules
- **4:1–3, Keller.** “Timothy Keller often pointed out, most fully in *The Prodigal Prophet*, that…” becomes the exact form CLAUDE.md requires, “Timothy Keller often pointed out that…”. The introduction’s Keller line was already in that form. N. T. Wright is not named.
- Checked and sound: 4:1–3 [8] (suicide: emergency services, then pastor, church and biblical counsellor with a medical check); 4:1–3 [7] (abuse: police, no going back within reach). The 1:1–3 box (parable or history?) and the 3:10 box (open theism, with a pointer to Genesis 6:5–6) agree with positions.json “History in the Old Testament” and “Love and wrath”. Both left alone.

### Checked and left alone
- 1:1–3 (Jeroboam II, about 793–753 BC, agrees with 2 Kings 14); Tarshish “probably in Spain”; 763 BC eclipse; 2:3–6 [8] (“yet” or “how”, NRSV); 2:7–9 [9] (*hesed* in 2:8); 3:3 [6] (“great city to God”, three days’ journey, walls of about 12 km after Sennacherib); 4:2 note (Joel 2:13); 4:6–8 [5] (*qiqayon*, Jerome and Augustine). All accurate.

## Micah

### Christ in Micah, and Micah 5:2 in Matthew 2:6
- **5:2, “from of old, from ancient days”.** The other reading (an ancient line from David) was given in one sentence. It now has its strongest case: Micah uses the same two words for Israel’s own past (7:14, “as in the days of old”; 7:20, “from the days of old”), and Amos does the same for David’s booth (Amos 9:11). The note now says honestly that the words alone do not settle it and that Matthew does not quote this line. It keeps the commentary’s reading (the eternal Son) on wider grounds: the “coming forth” from of old set beside the coming forth from Bethlehem; Isaiah’s “Mighty God” (9:6) in the same years; and John 1:1.
- **5:2 and Matthew 2:6.** The note gave only “by no means least”. It now gives every difference, as the revised Matthew 2:5–6 note does: “in the land of Judah” for Ephrathah; “by no means least” (small in size, great in what comes from it); “rulers” for “clans” (the same consonants); and the closing line from 2 Samuel 5:2, the shepherd-king (compare 5:4). The two notes now agree. The John 7:42 clause from the John findings was already in.
- **7:6 in the Gospels.** Added Luke 12:53. Also added that the Mishnah (Sotah 9:15) applied this verse to the troubles before the Messiah, which shows why Jesus’ use was apt. The entry note now cites both Gospels (raw file). The two settings (a family rotting through sin, a family divided over Christ) were already explained.

### Setting and date
- **4:10, Babylon.** Added that Babylon was no mere name in Hezekiah’s day. Its king Merodach-baladan led revolts against Assyria and sent envoys to Hezekiah (Isaiah 39:1). This strengthens the existing answer to the claim that the line is a later addition.
- Checked and sound: introduction and 1:1 (about 740–700 BC; Samaria 722; Sennacherib 701; Ahaz’s son, 2 Kings 16:3); 3:12 note and introduction (Jeremiah’s trial about 609 BC, Jeremiah 26:18–19; 586 BC); 7:14 (Gilead lost to Tiglath-pileser, 2 Kings 15:29). These agree with the Kings, Isaiah and Jeremiah notes.

### Hebrew
- **6:8, “humbly”.** Added that the verb is found only here, that a related word is in Proverbs 11:2 (“with the humble is wisdom”), and that some render it “carefully” or “attentively” (as in the lexicons). Nothing removed.
- **5:5, “he shall be their peace”.** Added that the Hebrew is terse, “and this one shall be peace”, and why the ruler is the one in view. This guards the existing contrast (“not ‘he shall bring peace’”) against overreading.
- Checked and sound, none read off a word’s parts: 1:10–15 (the puns, Akko); 1:14 (*shilluḥim*, 1 Kings 9:16); 1:16 (*nesher*); 2:6, 11 (*nāṭaph*, “drip”, used of preaching); 3:5 (“sanctify war”); 4:8 (Migdal-eder); 4:10 (*ga’al*); 5:1 (*shōphēṭ*/*shēbeṭ*; the verb “muster” or “gash”); 6:8 (*’ādām*); 7:2 (*ḥasid*); 7:11 (“boundary” or “decree”).

### Other views and positions
- The boxes at 2:12–13 (judgment or rescue?), 4:1–3 (when is this peace?) and 7:11–13 (who comes?) are as the Twelve differ-box findings left them, and agree with positions.json “Old Testament kingdom prophecies” and “One people of God”. 4:3 [8] and 5:5–6 [5] agree with “War and force”. Left alone.
- The introduction’s authorship paragraph gives the late-addition case fairly and keeps the commentary’s view. Left alone.

### Pastoral rules
- 7:5 [1] (danger at home: police or emergency services the same day) is sound. There are no counselling or Keller lines in Micah.

## Nahum

### Date
- **Introduction.** The book was dated “most likely about 650 BC” with only the post-event view set against it. Now the later-date view is given at its strongest: after Ashurbanipal’s death (about 631 BC), Babylon free (626 BC), the Medes at Ashur (614 BC), and the book’s sense that the end is near. The answer is that “at full strength and many” (1:12) fits a time when the empire still looked unbreakable. The commentary’s date is unchanged.
- **2:6, the flood.** “Ancient writers record” now names the source: the Greek historian Diodorus, drawing on older accounts.
- Checked and sound: Thebes 663 BC and the Cushite pharaohs (3:8–9); 612 BC by Babylonians and Medes; Manasseh in chains (2 Chronicles 33:11).

### Nahum 1:15, Isaiah 52:7 and Romans 10:15: a real inconsistency
- The introduction (“the runner of 1:15, echoed by Isaiah”), the chapter 1 overview (“becomes, in Isaiah and then in Paul”) and the 1:15 note (“Isaiah used the same words of a greater message… and Paul applied them”) all made Isaiah 52:7 later than Nahum. That contradicts positions.json “Isaiah’s authorship” (the whole book from Isaiah, before Nahum’s day). They also blurred whom Paul quotes.
- All three now say:
  - Isaiah had used almost the same words earlier, of the news that Zion’s God reigns.
  - Nahum takes them up for Nineveh’s fall.
  - Paul quotes Isaiah’s form, not Nahum’s, making the one runner many (Romans 10:15), as the Isaiah 52:7–8 note already says.
- The overview fix is in the raw file.

### Hebrew and text
- **2:1, “the scatterer”.** Added that with a small change it reads “the shatterer”, the word Jeremiah uses of God’s “hammer and weapon of war” (Jeremiah 51:20). This is in the existing “Uncertain wording” paragraph.
- Checked and sound: *massā’* (“oracle”, older “burden”, not read off the root); the partial acrostic of 1:2–8; *belial* (1:11); “comforters” and Nahum’s name (3:7, same root); 2:7 (“Huzzab”); 1:8 (“her place”).

### Positions and pastoral rules
- **3:8–10, infants.** The note cited only the Westminster Confession and ended on Spurgeon’s view without landing. It now cites “the 1689 Confession, with Westminster” (10.3) and lands as positions.json “Infants who die” does, in the same words as the Lamentations fix: Scripture does not say plainly that all are elect, so it is not an article of faith; every such child is left with the Judge who does what is just, “and with real hope”.
- **3:19.** Added that Nahum, like Jonah, ends with a question about Nineveh: God’s “should not I pity Nineveh?” and the world’s “upon whom has not come your unceasing evil?”, mercy offered and mercy refused.
- Checked and sound: 1:2–3 [9] (Romans 12:19 forbids revenge, not justice; reporting a crime is not avenging yourself); 3:5–7 [5] (shame belongs to the abuser; seek safety and report it to the police); introduction “Is Nahum a song of hatred?” (agrees with “Love and wrath”). No Keller lines; N. T. Wright not named.

## For Garry
- No position change is needed.
- Micah 5:2 has no positions.json entry. The note keeps the reading “from ancient days” = the eternal Son, but now says the words alone do not settle it and gives the other reading its full case from Micah’s own usage (7:14, 20). If you want the commentary to hold this more firmly, or more loosely, it is your call.
- The Nahum fix rests on positions.json “Isaiah’s authorship”: Isaiah 52 is earlier than Nahum. Many scholars who date Isaiah 40–55 to the exile hold the reverse (Isaiah echoing Nahum). The notes say “on this commentary’s view of his book”, so the dependence is stated as following from that position.
- Jonah 4:1–3: the Keller line lost its book title (*The Prodigal Prophet*) to keep to the exact wording CLAUDE.md requires. If you are content for his book to be named, the old wording can be restored.
- Not mine: `git status` in the repo shows `data/positions.json` modified. I did not touch it; another session's work may be in progress.
