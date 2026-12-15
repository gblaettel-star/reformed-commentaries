# Psalms 51–75: scholar-lens review (Kidner / Ross / VanGemeren / Tate as lens; Waltke and Houston where they cover a psalm; Kraus and Zenger for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps3.py: 31 edit operations (30 changes; the 51:4 paragraph and the 51:18–19 box take two operations each), BOOK='psalms'. Only Psalms 51–75 are touched. The introduction (chapter '0') and every other psalm are left alone.
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps3.raw.py: asserted raw changes in fields apply.py cannot reach (`data/psalms.json`, relative to the repo):
  - four overview sentences: Psalm 51’s occasion, and the *Do Not Destroy* count in 57, 58 and 59;
  - en dashes for hyphens in 31 verse ranges in the `theology` and `examples` fields of Psalms 51–75 (e.g. “vv. 16-17” → “vv. 16–17”, “Jas 3:5-6” → “Jas 3:5–6”).
  - Straight apostrophes in those fields are left, as in earlier stretches.

Test results:
- `apply.py --dry`: ok 31 edits for psalms.
- `quotecheck.py`: 7 cited quotes checked, 0 suspect.
- Both files applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/ps3/sim). Every assert passes and the JSON loads.
  - Only fields of Psalms 51–75 differ (checked by script).
  - No hyphenated ranges are left in their theology or examples fields.
  - The changed paragraphs were read back for flow. The 51:4 paragraph’s earlier “in the right when he judges” was trimmed so that it does not clash with the new Hebrew/Greek sentence.
- ESV wording checked with verse.py:
  - Psalms 30:3; 35:19; 40:16–17; 51:4, 7, 18; 58:1; 61:6–7; 62:12; 69:25; 70:4–5; 71:20; 72:1, 8; 73:4, 17, 19; 109:8.
  - Numbers 19:19; Deuteronomy 9:26; 1 Samuel 22:18; 26:9; 2 Samuel 5:9; 12:13; Proverbs 24:12; Zechariah 9:9–10.
  - Matthew 21:5; Luke 12:20; 16:25; John 15:25; 19:28; Acts 1:20; Romans 2:6; 3:3–4; Ephesians 4:8.

The repo was not touched. No lens scholar is quoted, cited or named. One other scholar is named as the holder of a view the commentary does not take: C. S. Lewis, *Reflections on the Psalms*, in the cursing-psalms box (the differ-box finder suggested him). Nothing is said of Keller or N. T. Wright.

## Psalm 51 and 2 Samuel 11–12
- **The heading (vv. 1–4) and the overview (raw).** “many rightly see an abuse of power in it as well as adultery” now reads “It was adultery and an abuse of a king’s power, and Scripture nowhere blames Bathsheba (see 2 Samuel 11:1–5)”. The overview’s “after his adultery with Bathsheba and the murder of her husband” now reads “after he took Bathsheba, another man’s wife, and had her husband Uriah killed”. Both now say what the 2 Samuel 11:1–5 box lands on: an abuse of power, with the guilt on David.
- **51:4, “Against you, you only”.** The note already forbade abusers from using the verse to settle things privately with God. It now adds the house-rule police line: where the wrong was abuse or another crime, report it; confession to God does not replace that.
- **51:4 in Romans 3:4, stated exactly.** The Hebrew has “blameless in your judgment” (God passing sentence). Paul’s Greek has “prevail when you are judged” (God on trial). The two meet: God is in the right either way. Paul’s use is tied to his argument in Romans 3:3, that human unfaithfulness cannot cancel “the faithfulness of God”.
- **51:7, “Purge”.** Added that the verb is a form of the ordinary verb for sin meaning to cleanse from it, the verb used for purifying one defiled by a corpse (Numbers 19:19). This is a lexicon sense of the form, not a meaning read off its parts.
- **51:18–19 box (strongest case).** The later-addition view gains its best points: the plea to build the walls, and verse 19’s welcome of sacrifices, which sits most easily when the altar was silent. The view answers both: David “built the city all around” (2 Samuel 5:9); and verse 19 does not undo verse 16, because God welcomes the sacrifices of forgiven people. This agrees with positions.json “Other authorship” (the titles are trustworthy).
- **Checked and sound:**
  - the three words and Exodus 34:6–7;
  - *kabas* and *taher*;
  - Psalm 32;
  - the original-sin box. It agrees with “Original sin”: guilt counted in Adam, Romans 5:19. The Jewish and Orthodox readings are fairly put.
  - the infants line (2 Samuel 12:23; agrees with “Infants who die”);
  - Job 38:36;
  - *bara* (used only with God as subject);
  - *nakon*/57:7;
  - the three “spirits”;
  - the 51:11 perseverance box (agrees with “Perseverance”; the pointers are in place);
  - Numbers 15:30 and the high-handed sin;
  - Romans 3:25–26.

## The imprecatory psalms (55, 58, 59, 69) and positions.json “The cursing psalms”
- **69:22–28 is the one full box.** The other view now names a holder: C. S. Lewis, *Reflections on the Psalms*, judged the hatred plainly wrong but thought Christians could still learn from it. The view is unchanged and agrees with positions.json.
- **58:6–9** (“May a Christian pray this?”) and **59:9–13** (“Consume them in wrath”) now point to 69:22–28. **55:15** points there as well as to the introduction.
- 58’s “three limits” and its stillborn-child note are pastoral and sound. The 58:1–5 box (“gods” as human judges) agrees with “Psalm 82’s gods” and already points to 82:1–2. Also sound: the textual note on *elem*/*elim* (with the KJV’s “O congregation”), the Exodus 22:8 KJV note, and 59:9’s “his strength”/“O my Strength”.
- **Abuse rule.** Police lines were added where the notes told the abused to seek safety or tell someone but stopped short of reporting:
  - 55:6–8 (“When leaving is wisdom”);
  - 59:1–8 (“In everyday life”);
  - 62:8 (silence never means keeping abuse to yourself);
  - 71:4 (abuse of the elderly).
  - 55:9–15 and 58:10–11 already had it.

## Psalm 68:18 in Ephesians 4:8
- **“How Paul quotes it”, stated exactly.** Paul’s first line follows the old Greek closely, turned from “you” to “he”. Both the Hebrew and the Greek say “received gifts”; Paul says “gave”. The same “gave” is in the Targum, which applies the verse to Moses going up Sinai and giving the law to men. The Targum was written down long after Paul but may keep an older synagogue reading. The note now points to Ephesians 4:8, and it agrees with the Ephesians note, which carries the same Targum point. The brief’s example (“where the NT follows the Septuagint … 68:18 in Ephesians 4:8”) holds only for the first line. The key word follows neither the Hebrew nor the Greek, and the note now says so.
- **Checked and sound:**
  - Numbers 10:35;
  - *Yah*;
  - the cloud-rider/“deserts” wordplay and the KJV;
  - *kosharot* (a word found only here; the KJV reads “chains”);
  - “the One of Sinai”;
  - Judges 5 throughout;
  - the women heralds;
  - Zalmon;
  - the dove (74:19);
  - Bashan and Hermon;
  - Deuteronomy 33:2;
  - *ʿamas* (v. 19);
  - Amos 9:2–3;
  - Benjamin (Joshua 18:28);
  - Cush and Acts 8;
  - Paul Vitz.

## Psalm 69 in the New Testament
- **69:4 in John 15:25.** Now gives the exact cross-reference (35:19) and John’s own framing: “the word that is written in their Law” (Law standing for the whole of the Scriptures), which “must be fulfilled”. It also says what that means: what David suffered from his enemies, the Son of David would suffer from his own people.
- **69:21 in John 19:28.** Added John’s words that Jesus said “I thirst” “to fulfill the Scripture”.
- **69:25 in Acts 1:20, stated exactly.** Peter turns the psalm’s plural (“their camp … their tents”) into the singular, for the one man at the head of those who hunted the sufferer. He joins it to Psalm 109:8, “Let another take his office”. The first line shows the place left empty; the second, that it must be filled.
- **Already full and sound:**
  - 69:9 in John 2:17 (with David’s zeal in 2 Samuel 6–7 and 1 Chronicles 29:3) and in Romans 15:3;
  - 69:22–23 in Romans 11:9–10: the Greek “bend their backs” against the Hebrew “loins tremble”, and Romans 11:11 (“not final”). This agrees with “All Israel will be saved”. The protected Romans 11 lines are in John and Luke and were not touched.
  - the gall/*rosh* and Matthew 27:34;
  - verse 5 never quoted of Christ;
  - the Jewish reading;
  - *ʿet ratson* and Isaiah 49:8 / 2 Corinthians 6:2.

## Psalm 72 as a royal psalm
- **72:8 and Zechariah 9:10 (new).** Zechariah takes up verse 8 almost word for word for the king coming “humble and mounted on a donkey” (Zechariah 9:9–10), and Matthew sees that king ride into Jerusalem (Matthew 21:5). This is the psalm’s nearest New Testament link, and the note had lacked it. (Matthew 2:11 is rightly marked “without quoting the psalm”.)
- **The King to come.** Added that Jewish readers too read the psalm messianically: the Targum calls the king of verse 1 “the King Messiah”. The same Targum point was added at **61:6–7**, where the Targum speaks of the days of “the King Messiah”.
- **72:20.** “The collection that began ‘Blessed is the man’ ends…” is changed: the editor’s note probably closed an earlier collection of David’s prayers before the Psalter took its final shape. (Psalm 1 is not David’s, and the existing “Not the end of the Psalter” note already says that more psalms of David follow.)
- **Checked and sound:**
  - the millennium box. It agrees with “The millennium” and “Old Testament kingdom prophecies” and points to 110:1, as the differ-box plan has it.
  - *gaʾal* and Proverbs 23:11;
  - the LXX at v. 5;
  - the doxologies;
  - Watts.

## Psalm 73 and the prosperity of the wicked
- **73:18–19, “their end”.** “Destroyed in a moment” could be read as a promise that the wicked always fall in this life. Added: Asaph does not claim that; he has already said many die without pangs (v. 4). “Their end” (v. 17) is where their road comes out before God, and set against that a lifetime of ease is gone “in a moment” (compare Luke 12:20; 16:25). This agrees with positions.json “Suffering and prosperity”.
- **Checked and sound:**
  - *ʾak* at vv. 1, 13 and 18;
  - the textual notes at vv. 1 and 4;
  - Asaph the Levite (1 Chronicles 16:4–5);
  - “the bargain beneath the goodness” and the elder brother, written in the commentary’s own voice with Keller unnamed, which is within the rules;
  - not saying the doubt before the young;
  - *tselem* (v. 20);
  - *laqach* with Enoch and 49:15;
  - “rock” (v. 26);
  - *zanah*;
  - the 1 Timothy 6:17 balance.

## Other corrections
- **52:1.** Doeg’s “great exploit was carrying a report” left out the slaughter. It now reads “carrying a report and cutting down eighty-five unarmed priests (1 Samuel 22:18)”.
- **53:1, the divine name.** “the effect widens the verdict” presented the Elohistic editors’ habit as a deliberate argument. It now says the change belongs to the habit of that collection (compare 70:4 with 40:16), though its effect fits the verdict.
- **57:1–3, *Do Not Destroy*.** The tune name was presented as “what David later said over the sleeping Saul”. Now: it is the same phrase David used (1 Samuel 26:9), and Moses too (Deuteronomy 9:26), but whether the heading means to recall either is not known. It also heads 58, 59 and 75. The overviews of 57–59 (raw) no longer imply that only three psalms carry it.
- **60, the heading.** “The likeliest answer is that … Edom struck at the undefended south” now reads “A likely answer” (a setting beyond the title, and the note already says the histories do not record it). *Shushan Eduth* is now glossed “lily of the testimony”, close to the “Lilies” of 45, 69 and 80.
- **62:12.** “Paul quotes it” now reads “Paul takes up its words, which Proverbs 24:12 also uses”.
- **71:20, “from the depths of the earth”.** The note said this “says more than any recovery of health could… means resurrection”. Now: the words picture rescue from the edge of the grave (30:3), and many read them of revival in this life, but for an old man near the end they reach further, and the Old Testament’s hope of resurrection shows through.

## Checked and kept
- **Superscriptions and terms, without overclaiming:**
  - *Maskil* (52, 53: the same form as “any who understand” in 53:2);
  - *Miktam* (“meaning lost”);
  - Mahalath;
  - “The Dove on Far-off Terebinths”;
  - Jeduthun;
  - “for the memorial offering” (70; 38);
  - *Selah* (“seventy-one times”);
  - Lilies;
  - the Asaph guild for 74 (2 Chronicles 35:15; Ezra 2:41), which agrees with “Other authorship”.
- **Historical settings, hedged where the title is silent:**
  - Absalom for 55, 61, 62 and 63;
  - the Assyrian rout for 53:5;
  - Hezekiah for 66;
  - 586 BC for 74 (Antiochus noted and answered).
- **Word claims, none read off a word’s parts:**
  - *ʿalam* (55:1; Deuteronomy 22; Isaiah 58:7);
  - *satam* (55:3; Genesis 27:41);
  - *yehab* (55:22) and the Greek *merimna* (1 Peter 5:7);
  - *nod/nōd* (56:8);
  - *marom* (56:2);
  - *lohatim*;
  - *ʾak* in 62;
  - *kipper* (65:3, with its range given honestly);
  - *hekal* and Shiloh;
  - *paqad*;
  - *dumiyyah*;
  - *nes* and Isaiah 11:10;
  - *mechoqeq*;
  - *yalinu* (59:15);
  - *ʿet ratson*;
  - *sotnai* (71:13);
  - *harim* (75:6).
- No Greek or Hebrew explanation was removed.
- **Counselling:**
  - 55:1–5 and 59:14–17: pastor or biblical counsellor first, then a doctor.
  - 55:6–8: emergency line.
  - These agree with “Biblical counselling”, “Suicide” and “Anxiety”.
- **Positions:**
  - “Psalm 82’s gods” (58);
  - “The cursing psalms” (one full box at 69);
  - “Old Testament kingdom prophecies” and “The millennium” (72);
  - “Perseverance” (51:11);
  - “Original sin” (51:5);
  - “Evil and suffering” (60, 66: “What it does not mean” notes);
  - “Other authorship” (titles).
  - The Sabbath decision (Psalm 92) is outside this range.

## For Garry
- No position change is needed.
- Two small points worth a look:
  1. The Targum “King Messiah” notes at 61:6 and 72:1 are additions of fact. I am confident of both readings (they are standard in the commentaries), but they are new facts you may want to check.
  2. The brief’s phrase “where the NT follows the Septuagint (… 68:18 in Ephesians 4:8)” is only half right. Paul follows the Greek for “ascended … captives” but not for “gave”, where both the Hebrew and the Greek have “received”. The note now says exactly that, in line with the Ephesians 4:8 note.
