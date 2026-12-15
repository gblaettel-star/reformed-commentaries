# Zechariah and Malachi: scholar-lens review (Baldwin / Boda / Webb / Verhoef, with Meyers and Meyers or Petersen for other views, including a separate author of Zechariah 9–14)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp5_zechariah.py: 25 edit operations (23 changes; two are pairs, a box and its view), BOOK='zechariah'. Introduction (chapter key '0', 2 intro_replace) and verseByVerse of chapters 1–4, 6, 8, 9, 11–14.
- /tmp/claude-0/s/678602637162/scratchpad/lens/mp5_malachi.py: 6 edit operations, BOOK='malachi'. Introduction (1 intro_replace) and verseByVerse of chapters 1, 3 and 4.
- No raw file was needed: no chapter overview, theology, keyVerse or entry note needed a change.

Test results:
- `apply.py --dry`: ok 25 edits for zechariah; ok 6 edits for malachi (run again on the current data just before handing in).
- `quotecheck.py`: zechariah 16 cited quotes, 0 suspect; malachi 2 cited quotes, 0 suspect (two citations were reordered so the checker reads the verse the words come from: Romans 9:12 before Genesis 25:23, 1 Kings 19:8–12 before Exodus 3:1).
- Every other quotation in the new text was checked by hand with verse.py: Exodus 3:1; 23:20; 25:8; Leviticus 23:40; 1 Kings 19:8, 12; Ezra 6:15; Esther 6:1–3; Isaiah 15:1; 17:1; 40:3; 62:11; Haggai 2:23; Zephaniah 3:16; Zechariah 9:1; 12:1, 12; Malachi 1:1; Matthew 1:12; 3:10, 12; 21:5; 24:30; 26:31; 27:9–10; Mark 1:2; 14:27; Luke 1:78; John 12:15, 21; 19:37; Romans 9:12–13; Revelation 1:7; 5:6; 6:2–8; 7:9, 15; 12:9–10; 21:25; 22:5.
- Applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/mp5/sim). The JSON loads. Only the introductions' overview and verseByVerse differ. No double spaces, straight quotes or hyphen-dashes added.

The repo was not touched. No lens scholar is named, quoted or cited.

## The New Testament's use of Zechariah and Malachi, in both settings
- **Zechariah 9:9 (Matthew 21:5; John 12:15).** Both settings were there, but not how each Gospel shapes the words. Now: Matthew opens with Isaiah 62:11 (“Say to the daughter of Zion”) and leaves out “righteous and having salvation”, so “humble” stands out; John's “Fear not” perhaps recalls Zephaniah 3:16. Added that *ʿānî* (“humble”) is the word for the poor and afflicted (agrees with the Matthew 21 note).
- **Zechariah 11:12–13 (Matthew 27:9–10).** The Jeremiah question was well answered. Added how freely Matthew reshapes the wording (the priests buy “the potter’s field, as the Lord directed me”), the field coming from the Jeremiah side (the Matthew findings' optional point, here on the OT side).
- **Zechariah 12:10 (John 19:37; Revelation 1:7; Matthew 24:30).** Two additions: (1) John does not follow the Septuagint, which misread the verb (“because they mocked”); “pierced” follows the Hebrew, as later Greek translators and Revelation 1:7 do. (2) Matthew 24:30 and Revelation 1:7 widen “each family by itself” (v. 12) to all the tribes of the earth. The Romans 11 box at 12:10 [6]–[8] is untouched.
- **Zechariah 13:7 (Matthew 26:31; Mark 14:27).** Zechariah's command “Strike” becomes God's “I will strike” in Jesus' mouth; now said on the OT side, matching the revised Matthew note.
- **The horses and Revelation 6 (6:1–3, with a pointer at 1:7–11).** The note said only that Revelation “draws on this imagery”. Now both settings: in Zechariah God's patrols and chariots go out at his word to judge the oppressor and bring rest; John keeps white, red and black, puts a pale horse for the dappled, gives each rider a task (conquest, war, famine, death), and shows the Lamb releasing them; “they were given authority” (Revelation 6:8).
- **Zechariah 4:10 and Revelation 5:6.** Listed as a parallel but never explained: the seven eyes that range through the earth belong to the Lamb and are the seven spirits, joined to the Spirit of 4:6.
- **Zechariah 3:8; 6:12 and Luke 1:78.** *ṣemaḥ* is rendered *anatolē* in the Septuagint, a word also used of sunrise, which Zechariah the priest's song may recall (as the Luke findings noted).
- **Zechariah 14 and Revelation 21–22.** Already strong (river, no curse, no temple, light). Added Revelation 21:25 at 14:6–7, and at 14:16–21 the Feast of Booths in Revelation 7:9, 15 (palm branches, Leviticus 23:40; “shelter them with his presence”), framed as “many see”.
- **Zechariah 8:23 and John 12:21.** The Greeks' request to Philip, listed as a parallel but not explained.
- **Malachi 1:2–3 (Romans 9:13).** Added that Paul sets Malachi beside Genesis 25:23 (Romans 9:12): one word before the twins' birth, one looking back across the history of the two peoples. The election box was left as it is (agrees with “Unconditional election”).
- **Malachi 3:1 (Mark 1:2; Matthew 11:10; Luke 7:27).** Added where the Gospels' “before your face” comes from (Exodus 23:20, God's angel, *malʾāk*, sent before Israel) and why Mark joins Malachi to Isaiah 40:3: “prepare the way” is the same wording in both.
- **Malachi 4:1 and Matthew 3:10, 12.** John the Baptist, the promised messenger, preached Malachi's day: the axe at the root, the chaff burned. Listed as a parallel, not explained before.
- Checked and sound: Malachi 4:5–6 in Luke 1:17, Matthew 11:14 and 17:10–13 (both settings, the changed line, the box); Malachi 4:2 and Luke 1:78; Zechariah 9:11 and Matthew 26:28; 14:8 and John 7:37–39; 2:10 and John 1:14; 3:2 and Jude 9; 4:14 and Revelation 11:4; 13:7 and the Gethsemane scattering.

## Exegesis, setting and word claims
- **Zechariah 2:1 (error).** “In the Hebrew Bible the chapter begins at 2:5” was wrong: the Hebrew chapter 2 begins at ESV 1:18, so ESV 2:1 is Hebrew 2:5. Corrected.
- **Zechariah 2:10.** “The language of pitching a tent” read John's Greek into the Hebrew verb. Now: the verb is *shakan*, from the same root as *mishkan*, the tabernacle, and it echoes Exodus 25:8, “that I may dwell in their midst”.
- **Zechariah 9:1.** “An oracle (literally ‘a burden’)” claimed one disputed derivation as the literal sense. Now matches the Habakkuk and Malachi notes: *maśśā’*, which older versions rendered “burden”.
- **Zechariah 3:1.** Added that the Hebrew has the article, “the satan”, a title as in Job 1–2, and that the New Testament shows who he is (Revelation 12:9).
- **Zechariah 6:12.** The wordplay is now shown in the Hebrew (*ṣemaḥ* / *yiṣmāḥ*).
- **Zechariah 1:12.** The seventy years: the temple was finished in 515 BC (Ezra 6:15), about seventy years after it burned. Consistent with the introduction.
- Dates checked and consistent with the introduction and the Ezra, Nehemiah and Haggai notes: 538 (Cyrus), 520 (Haggai in the sixth month, Zechariah in the eighth), February 519 (the night visions), December 518 (7:1), 515 (temple), Nehemiah's walls some seventy-five years after the visions, 722 BC Samaria, 612 BC Nineveh, 586 BC, 332 BC Alexander, the Maccabean 160s; Malachi about 450–430 with Nehemiah 13.
- Jewish sources checked and accurate as stated: Sukkah 52a (Messiah son of Joseph, 12:10), Sanhedrin 98a and Rashi (9:9), Yohanan ben Zakkai on 11:1 (Yoma 39b), *tiqqune sopherim* (2:8), Targum and Talmud identifying Malachi with Ezra, the Mishnah Eduyot 8:7, the synagogue repeating Malachi 4:5.
- **Malachi 3:16.** Added the Persian king's “book of memorable deeds” (Esther 6:1–3) to illustrate the book of remembrance.
- **Malachi 4:4–6.** Added that Moses and Elijah both met God at Horeb, the mountain verse 4 names (Exodus 3:1; 1 Kings 19:8–12).

## Other views
- **Authorship of Zechariah 9–14 (introduction, the one full box; positions.json “Other authorship”).** The critical case lacked two of its real arguments. Added: the same heading, “The oracle of the word of the LORD”, at 9:1, 12:1 and Malachi 1:1, read by many as three once-separate collections; and that the question began in the seventeenth century from Matthew's naming of Jeremiah. Added to the answer: “oracle” headings mark new sections within one prophet's book, as in Isaiah 15:1; 17:1. View unchanged: one prophet.
- **Malachi's date (introduction).** The earlier date (before Ezra's arrival in 458 BC) is now given at its strongest: no mention of Ezra's or Nehemiah's reforms, and mixed marriages already Ezra's crisis (Ezra 9–10). The view stays at about 450–430, with honesty that the decade cannot be fixed.
- **The Branch as Zerubbabel (3:8–10, Zechariah's full Branch box).** The other view now has its best text: Haggai 2:23 calls Zerubbabel “my servant” and God's “signet ring”. Answer added: Zerubbabel is in Jesus' line (Matthew 1:12–16), so Haggai's promise and the Branch meet in his greater descendant.
- **6:12–13.** The other view now includes the plural “crowns” and the theory that Zerubbabel's name once stood in verse 11; the answer notes that no manuscript has it.
- Checked and left alone (one full box each, agreeing with positions.json): 1:7–11 (angel of the LORD); 2:10–13 (Zion); 4:11–14 (two anointed ones); 8:4–8 (regathering; Romans 11 and the modern state in positions.json's words); 10:6–9; 12:1–5 (siege: positions.json's exact reading); 12:10–11 (Romans 11, untouched); 13:4–6; 13:7–9 (AD 70 as pattern of the end, as “The Olivet Discourse”); 14:1–5 (pointer); 14:16–21 (millennium; amillennial, “A rebuilt temple”); the chapter 14 paragraph in the introduction; Malachi 1:1–5 (election); 1:10–14 (the Mass); 2:13–16 (divorce: adultery or desertion, abuse as desertion, police and elders); 3:8–12 (tithe, Kendall, agrees with “Giving and tithing”); 4:1–3 (annihilation); 4:4–6 (Elijah).

## Pastoral and house rules
- Abuse: 11:15–17, 14:1–5, Malachi 2:13–16 and 4:6 all tell readers to report abuse to the police; no change needed.
- Keller appears once (13:7–9 [12]) in the permitted form. N. T. Wright is not named. John Stott's sentence at 12:10 is a real quotation from *The Cross of Christ*.
- No new box was created for a debate already boxed elsewhere.

## For Garry
- No position change is needed. Every edit agrees with positions.json, including “Other authorship”, “Old Testament kingdom prophecies”, “The millennium”, “A rebuilt temple”, “The angel of the LORD”, “Unconditional election”, “Grounds for divorce” and “Giving and tithing”.
- One real error fixed: the Hebrew chapter numbering at 2:1.
- Optional, not done: the chapter `theology` fields of 10 of Zechariah's 14 chapters and 3 of Malachi's 4 use straight quotes, straight apostrophes and hyphens in verse ranges (“vv. 4-6”, “God's”), against the house style. The same is true of other books (Daniel, Isaiah), so it looks like a separate clean-up across the whole app rather than part of this review.
- Note: `data/positions.json` shows as modified in the working tree. I did not touch it, so another session's work may be pending there.
