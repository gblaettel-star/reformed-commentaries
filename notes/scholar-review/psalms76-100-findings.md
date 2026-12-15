# Psalms 76–100: scholar-lens review (Kidner / Ross / VanGemeren / Tate (WBC) as lens; Waltke–Houston where they cover a psalm; Kraus and Zenger for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps4.py: 25 edit operations, BOOK='psalms'. Only Psalms 76–100 are touched. The introduction (chapter '0') is not touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/ps4.raw.py: 6 field edits that apply.py cannot reach: the `note` fields of 88:1–2, 89:1–4 and 91:11–13, and the overviews of Psalms 93, 96 and 97. It asserts that only chapters 76–100 are touched.

In all there are 31 operations making 27 changes. Three changes take two operations each: 89:49–52, and Psalms 93 and 97, where both the overview and the note are corrected.

Test results:
- `apply.py --dry`: ok 25 edits for psalms.
- `quotecheck.py`: 20 cited quotes checked, 0 suspect.
- Applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/ps4/sim), then the raw file. The JSON loads, and the key set is unchanged. Only these fields differ: the overviews of 93, 96 and 97; the notes of 88:1–2, 89:1–4 and 91:11–13; and commentary in 77, 78, 79, 80, 82, 83, 85, 87, 89, 90, 91, 92, 93, 94, 95 and 97. All other psalms are unchanged. I read the changed paragraphs back to check they flow.
- ESV wording was checked with verse.py for these verses:
  - Gospels: Matthew 4:6; 13:11, 13, 35; Luke 4:10; John 6:31, 32, 35, 49.
  - Acts and Paul: Acts 13:22; Romans 15:3; 1 Corinthians 3:20.
  - Hebrews: 1:6, 8; 3:8–10, 17; 4:4, 8; 11:26.
  - Old Testament: Genesis 2:2; 35:18; Exodus 32:12; Leviticus 23:3; Deuteronomy 33:27; Joshua 21:44; 1 Samuel 13:14; 1 Kings 2:4; Job 1:6; Psalms 45:6; 69:9; 132:12; Isaiah 24:21; Daniel 7:13.
  - Psalm 92: the count of “LORD” (seven) was checked in the app’s text.

The repo was not touched. No lens scholar is quoted, cited or named. The only people named who were not named before are Michael Heiser and the Mishnah (Tamid 7:4). Heiser is named as a holder of the heavenly-council reading of Psalm 82, which the John 10 note already credits to him.

## Psalms 76–81 (Asaph)
- **77:7–9, the crisis line.** “Get help that same day” is brought into line with positions.json “Suicide” and the 13:5–6 note: tell someone that same day, “and call the emergency services if you might act on it.”
- **77:16–20, Pascal.** The note made Pascal argue that “a God who overwhelmed us would have our surrender but never our love”. That clause is not his. His point (light enough for those who want to see, shadow enough for those who would rather not) now stands alone, and the surrender/love sentence is in the commentary’s own voice.
- **78:2 and Matthew 13:35 (both settings).** The note said only that Jesus’ parables “did what this verse promised”. It now gives the first setting: the “parable” is Israel’s history, told so that its lesson is learned, and the “dark sayings” are the meaning hidden in what God did. It also states Matthew’s wording exactly. His first line is the Greek word for word; his second is closer to the Hebrew and widens “from of old” to “since the foundation of the world”. The link is fulfilment of a pattern: Asaph opened Israel’s past, and Jesus opens “the secrets of the kingdom” (13:11), while the same parables leave the hard-hearted “seeing” but not seeing (13:13). It is not a claim that Asaph predicted Jesus’ method.
- **78:24 and John 6:31.** “Jesus took up this very verse” was wrong. The crowd quoted it, most likely from this verse: the Greek has “bread of heaven” for the Hebrew’s “grain of heaven”, with Exodus 16:4 and 15 behind it. Jesus answered it (John 6:32, 49, 35).
- **79:10–13.** “How can a Christian pray this?” now points to the one full box at 69:22–28 (positions.json “The cursing psalms”).
- **80:17.** “The man of your right hand” may play on Benjamin, named in verse 2. “Son of man” here is ordinary Hebrew for a human being (8:4). Jesus’ title comes chiefly from Daniel 7:13, but his claim to God’s right hand (Mark 14:62) stands where this psalm’s hope rests. This keeps the typology within bounds without flattening it. The existing box and view (the king first, fulfilled in Christ) are sound.
- Checked and sound:
  - Psalm 76: Salem and Melchizedek, the lion’s-lair reading, Sennacherib (2 Kings 19:35; 2 Chronicles 32:23; hedged as “very likely” and “many link”), the 76:10 text note, and Revelation 6:17 and 7:9–14.
  - Psalm 77: Jeduthun, the verse 10 alternative, Exodus 15 and 9:16, Psalm 114:3 and Habakkuk 3, “unseen” (literally “unknown”), Luke 9:31 (“exodus”), and Hebrews 3:1.
  - Psalm 78:
    - the second-longest psalm; Asaph as a seer (2 Chronicles 29:30); the four generations and Deuteronomy 6;
    - the Coleridge anecdote and the Wilde line (both accurate as given);
    - “rocks” (Exodus 17 and Numbers 20) and Genesis 7:11; Kibroth-hattaavah;
    - the KJV “limited” in verse 41; *reshaphim*; “destroying angels”; Ham;
    - Shiloh and Ichabod; Jeremiah 7:12; the wine simile;
    - the nursing ewes, and David to the Good Shepherd.
  - Psalm 79: 586 BC, Lamentations 1:10, Jeremiah 10:25, “former iniquities” or “of former generations”, “sons of death”, and Romans 3:25–26.
  - Psalm 80: the camp order (Numbers 2 and 10), the refrain growing, the “smoke” verb, the Targum’s “King Messiah”, “son” as “branch”, the verse 16 alternative, and the box.
  - Psalm 81: Booths or Passover (both given), Gittith, the basket, Meribah testing both ways, Romans 1:24 and Acts 7:42, Deuteronomy 32:13, and the 81:15 alternative.

## Psalm 82
- **The box on the “gods” (positions.json “Psalm 82’s gods”: human judges).** The heavenly view was given only through Deuteronomy 32:8 and Ephesians 6:12. Its strongest arguments are now stated:
  - the council language elsewhere (89:5–7; 1 Kings 22:19);
  - “sons of the Most High” beside Job 1:6;
  - above all, that “like men you shall die” only shocks if those addressed are not men;
  - Isaiah 24:21.
  
  The commentary’s view now answers that last point directly. The parallel “fall like any prince” shows the sense: for all their title, they die like ordinary mortals. It adds that the charge is the prophets’ charge against Israel’s courts (Isaiah 1:23), and that “the word of God came to them” (John 10:35). It points to the John 10 note.
- Checked and sound:
  - Exodus 21:6 and 22:8–9 (the KJV “judges”), the Deuteronomy 32:8 textual note, Jehoshaphat, and Leviticus 19:15.
  - The abuse line (report the crime) and Thrasymachus (Republic, book 1).
  - John 10:34–36, explained from the lesser to the greater; and the warning against Mormon and Word of Faith readings, which points to the John note.
  - The keyVerse and overview agree with the position.

## Psalms 83–88
- **83:13–15.** “(see the introduction)” now points to the full box at 69:22–28.
- **85:10.** The note went straight from “righteousness and peace” to the atonement (“Righteousness demands that sin be judged…”). It now gives the psalm’s own sense first: God’s gifts arrive together when he comes to save, the right order he sets up and the *shalom* that grows from it, in a restored land. Only then does it raise the question the psalm cannot answer, which the cross answers.
- **87:4, the other view.** The strongest other reading takes “This one was born there” of diaspora Jews born in Egypt or Babylon. It is now given, and answered from “among those who know me” and from verse 5’s “born in her”.
- **88:1–2, the note field (raw).** “Heman the Ezrahite was a famous wise man and musician” merged two Hemans that the commentary itself calls possibly distinct. It now reads: a Heman famed for wisdom (1 Kings 4:31) and a Heman who led the singers (1 Chronicles 15:19); they may be the same man.
- Checked and sound:
  - Psalm 83: the ten peoples, Jehoshaphat (2 Chronicles 20), Gebal and the Hagrites, En-dor, the tumbleweed, the Israel box (it agrees with “Israel today”, Romans 11:28), and the name LORD (Exodus 3:14).
  - Psalm 84: the Korahite psalms, the doorkeepers (Numbers 26:11; 1 Chronicles 9:19), Baca, “to Zion” not in the Hebrew, “pools” or “blessings”, “sun” (only here in the Psalms), *chen* and *kabod*, and de Botton.
  - Psalm 85: Ezra 1:1, Haggai 1:6, the Keller line (in the allowed form), and the 85:13 alternatives.
  - Psalm 86: the only Davidic psalm in Book Three, the “for” count, Exodus 34:6, *ʾemet* (Psalm 26:3), Jeremiah 32:39, “son of your maidservant”, and Revelation 15:4.
  - Psalm 87: Rahab as Egypt, Cush, Deuteronomy 32:8, and the Ethiopian of Acts 8.
  - Psalm 88:
    - *rephaim* and Isaiah 26:14, 19; Abaddon; Leviticus 13:46; the abrupt ending;
    - the counselling line (a pastor or counsellor first, then a doctor) and the crisis line, which already names an emergency line.

## Psalm 89 (the Davidic covenant; consistent with the 2 Samuel 7 notes)
- **89:20 and Acts 13:22.** Paul’s words join this verse to 1 Samuel 13:14 (“a man after his own heart”). This is now said.
- **89:30–37, the condition on each king.** The 2 Samuel 7:14–15 note sets Psalm 132:12 beside the unconditional promise (“Both are true … at the exile the line did lose it”). Psalm 89 gave only the unconditional side. It now says the same thing in the same terms. That also explains verses 38–45: the throne fell under the rod, and the oath stood.
- **89:50–51.** Romans 15:3 quotes Psalm 69:9; the note now says so, since a reader would take the quotation for this psalm. Hebrews 11:26 now says “probably”, and gives the reason: in the Greek of these verses, the reproach of God’s servants and the mocking of “your anointed” (*christos*) stand together.
- **89:1–4, the note field (raw).** “Ethan the Ezrahite was another famous wise man of Solomon’s day” identified him outright. The commentary leaves it open, so the note now does too.
- Checked and sound:
  - *ḥesed* and *ʾemûnâ* seven times each; 2 Samuel 7:13–16 and 23:5 (the “covenant” and “oath” language agrees with the 2 Samuel 7 note).
  - Rahab and Isaiah 51:9–10; Zaphon (hedged); “help”/“crown”; the sea and the rivers (Genesis 15:18; 72:8).
  - Hebrews 1:5 and Revelation 1:5; the box on the throne (it agrees with “Old Testament kingdom prophecies”: Acts 2:30–36).
  - The setting (Shishak or Babylon, with “a singer of Ethan’s guild”, as the commentary treats Asaph’s exilic psalms); Jehoiachin, 18 or 8 (a copying slip; agrees with “Text and canon”); Acts 13:34; and the doxology.

## Psalm 90 (Moses)
- **90:1–2, authorship.** The title was defended only by “its themes fit his life”. Now the psalm’s language is shown to echo Moses: “The eternal God is your dwelling place” (Deuteronomy 33:27), and verse 13 uses the words of his prayer after the golden calf. This agrees with positions.json “Other authorship” (the titles are trustworthy).
- **90:13.** “Return” and “have pity” (the same verb as “relent”) are the two verbs of Exodus 32:12, where God heard him (32:14).
- Checked and sound: Genesis 3:19 and “children of Adam”, 2 Peter 3:8, the box on the creation days (it agrees with “Six days”: this verse does not decide the question), the 70 or 80 years against Moses’ 120 (Numbers 14:29–30), the counting of days, and 1 Corinthians 15:58.

## Psalm 91 (91:11–12 in Matthew 4:6)
- **91:11–12.** “He dropped ‘in all your ways’” is now exact. Matthew lacks the whole line “to guard you in all your ways”; Luke 4:10 has “to guard you” and drops “in all your ways”. The devil quoted the Greek wording. Also added: applying the promise to Jesus was not itself the error, since it belongs to everyone who dwells in God, and to the Son above all. The twist lay in the use, a promise for the path of obedience turned into a dare. The first-setting reading (“in all your ways”, the path of obedience) and Jesus’ answer (Deuteronomy 6:16) were already sound.
- **91:11–13, the note field (raw).** “Quoted … to Jesus in the wilderness” is now “on the pinnacle of the temple (Matthew 4:5–6)”.
- Checked and sound: Shaddai and Elyon; Deuteronomy 32:11 and Ruth 2:12; the medicine question (Acts 27:31); the Passover (Exodus 12:23); Exodus 14:30–31; Hebrews 11:37; Galton (1872, monarchs); the snake-handling box (Mark 16:18 is “missing from the earliest manuscripts”, as elsewhere); and the eight promises.

## Psalm 92 (the Sabbath title)
- **92:1–4.** The title was mentioned but not explained. Added:
  - It is the only psalm whose Hebrew heading names a day.
  - The Sabbath was rest and “a holy convocation” (Leviticus 23:3).
  - The Mishnah says the Levites sang it on the Sabbath (Tamid 7:4).
  - It never mentions the day, but it rejoices in “the works of your hands”, as the Sabbath remembered creation, and it names the LORD seven times (counted in the app’s text).
  
  Nothing is overclaimed.
- **The Sabbath box** agrees with positions.json “The Lord’s Day” and with CLAUDE.md:
  - the Sabbath is fulfilled in Christ;
  - the Lord’s Day is a glad gift, not a law with rules about work;
  - no one binds another’s conscience;
  - it openly departs from 1689 chapter 22.
  
  The other view is given at its strongest (Genesis 2:3; the Ten Commandments; Mark 2:27). It is unchanged.
- Checked and sound: the centre line (verse 8 of 15), the palm and the cedar, the Syriac at verse 10, the instruments box (agrees with “Singing”), and Simeon and Anna.

## Psalms 93–96
- **93:2 and Hebrews 1:8.** The overview and the note both said “Hebrews gives this eternal throne to Christ: ‘Your throne, O God, is forever and ever’ (Hebrews 1:8)”. Those words are Psalm 45:6. Both now say so.
- **94:11 and 1 Corinthians 3:20.** Paul writes “of the wise” where the psalm has “of man”. This is now said, along with why: he is answering Corinthian boasting in wisdom.
- **94:16–19, the crisis line.** This is aligned as at 77:7–9.
- **95:8–11 and Hebrews 3–4 (both settings, stated exactly).**
  - The Greek turns Meribah and Massah into “the rebellion” and “the day of testing” (Hebrews 3:8).
  - Hebrews adds “therefore”, so that the forty years go with what the fathers saw (3:9–10). At 3:17 it takes them with God’s anger, as the psalm does.
- **95:10–11, consistent with the Joshua 21:44 and Numbers 14 notes.**
  - The land rest was real: “the LORD gave them rest on every side” (Joshua 21:44).
  - It was not the last word (Hebrews 4:8).
  - “My rest” is God’s own rest, which Hebrews traces to the seventh day (Hebrews 4:4).
- **96, overview (raw).** “The first of a run of ‘new song’ psalms (96–99)” was wrong: only 96 and 98 have a new song. Corrected.
- Checked and sound:
  - Psalm 93: Mowinckel and *YHWH malak* (fairly put, and answered from verse 2); the sea as chaos; “befits”.
  - Psalm 94: Darwin’s 1881 letter (quoted accurately); the abuse line (Romans 13:4); Romans 11:2.
  - Psalm 95: the Venite; the condition or wish in verse 7 (Hebrews follows the Greek); Numbers 14:22, 28; and the Sabbath box (a short pointer to 92, which is right).
  - Psalm 96: *ʾelilim*/*ʾelohim*; “from the tree” (stated honestly as not original); Acts 17:31.

## Psalms 97–100
- **97:7 and Hebrews 1:6, consistent with the Deuteronomy 32:43 note.** The note and overview had Hebrews “hear” this verse. Now:
  - The Greek here reads “worship him, all his angels”.
  - The wording of Hebrews 1:6 is closest to the Greek of Deuteronomy 32:43 (as that note says).
  - This verse says the same in its Greek form.
  - Either way, the worship due to the LORD is given to Jesus.
  
  The overview’s “reads this psalm of Christ” is now “reads its language of Christ”.
- Checked and sound:
  - Psalm 97: Sinai (Exodus 19:16, 18), 2 Thessalonians 1:7–8, the *ʾelilim* pun, “remembrance of his holiness” (30:4), and “light is sown” or “dawns”.
  - Psalm 98: Isaiah 52:10 and 59:16, Luke 1:54 and 2:30–31, the coronation trumpets (1 Kings 1:39), “Joy to the World”, and the instruments box.
  - Psalm 99: the mercy seat and *hilastērion* (Hebrews 9:5; Romans 3:25), “holy is it”, Moses as priest, Samuel a Levite, the cloud and Samuel (fairly given), and the box on verse 8.
  - Psalm 100: the seven commands, the thank offering (Leviticus 7:12), 1 Kings 18:39, the *lo*/*lô* ketiv–qere (stated exactly), and the counselling line.

## Greek and Hebrew
- No explanation was removed. Added: the Greek of Matthew 13:35, Psalm 78:24 (“bread of heaven” / “grain of heaven”), Psalm 89:51 (*christos*), Psalm 95:8 (the place-names translated), Hebrews 3:9–10 (“therefore”) and Psalm 97:7 (“all his angels”). In Hebrew: Benjamin as a possible wordplay (hedged), “son of man” as ordinary Hebrew, and *nḥm* (Exodus 32:12; Psalm 90:13).
- No word claim was read off a word’s parts. Existing claims were checked, and all follow the lexicons or are hedged: *naʾor* (76:4), *ʿashan* (80:4), Maskil, *emunah*/amen (89:1, which says only that they share a root), Abaddon, and *ḥesed*/*ḥasid*.

## For Garry
- No position change is needed. Two things to look at:
  1. **Two full boxes on Psalm 82’s “gods”.** There is one at Psalm 82:1–2, now the fuller of the two, and one at John 10:34–35, which also names Heiser. By the one-full-box rule, the John 10 box could become a pointer to Psalm 82, or the other way round. I did not touch John (it is outside this range).
  2. **The perseverance box at 95:10–11** is a fairly full box (Arminian case, Hebrews 6:4–6, the commentary’s view), and Numbers 14:34–35 has another. Hebrews 6 is the natural home of the full box (positions.json “Warning passages”, “Hebrews 6”). I left both, since trimming takes out content. If you want the rule applied strictly, 95’s box could be cut to two sentences pointing to Hebrews 6:4–6.
