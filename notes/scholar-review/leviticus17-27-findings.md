# Leviticus 17–27: scholar-lens review (Wenham / Sklar / Ross as lens, Milgrom for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/lev2.py: 35 edit operations, BOOK='leviticus'. Only chapters 17–27 are touched; the book introduction (chapter '0') and chapters 1–16 are not.
- /tmp/claude-0/s/678602637162/scratchpad/lens/lev2.raw.py: 2 asserted exact replacements in fields apply.py cannot reach (the chapter 19 and chapter 23 `overview`). Same style as the earlier raw files (`data/leviticus.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 35 edits for leviticus.
- `quotecheck.py`: 43 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simlev2). Every assert passes, the JSON loads, chapter '0' and chapters 1–16 are unchanged; only chapters 17–19, 21 and 23–27 differ (verseByVerse, plus the overviews of 19 and 23). The changed entries were read back for flow.
- ESV wording checked with verse.py: Leviticus 11:44; 16:16, 21–22; 17:4, 8, 11, 13, 14; 18:5, 8, 22, 24, 26–27, 29–30; 19:2, 15, 18; 20:13, 26; 21:9, 10, 23; 23:11, 29–30; 24:16; 25:10, 46; 26:12, 41; Genesis 4:23–24; Exodus 12:44; 20:10; 21:20–21, 26–27; 30:12, 15–16; Deuteronomy 5:14; 6:5; 10:16; 14:1–2; 15:4; 18:15, 19; 22:9; 30:6, 14; 2 Samuel 5:8; Isaiah 58:6; 61:1–2; Jeremiah 9:26; 16:6; 47:5; Ezekiel 37:27; Habakkuk 2:4; Matthew 5:43; 21:14; 22:36, 39–40; 26:65; Mark 7:11–13; 14:62–64; Luke 4:18–19; 6:24; 19:8; 24:47; John 10:33; 18:28; 19:14; Acts 3:22–23; 4:34; 7:51; 15:20–21, 29; Romans 2:29; 10:5–6, 8; 1 Corinthians 5:1–2, 5, 13; 6:9; 15:12, 20, 23; 2 Corinthians 6:16–17; 7:1; Galatians 3:10–12; Hebrews 9:22; James 2:3, 8–9; 1 Peter 1:14–16, 18–19.

The repo was not touched. No lens scholar (Wenham, Sklar, Ross) is quoted, cited or named. Newly named, only as holders of views the commentary does not take: Jacob Milgrom (17:11 read narrowly of the peace offering; 18:22 binding only Israel in its land), Walter Kaiser (18:5 as the life of the redeemed, not a condition; already named in positions.json, “Interpretation”), John Howard Yoder, *The Politics of Jesus* (Nazareth as a social Jubilee).

## Positions and the boxes
- **17:11, “the life is in the blood” (new box)**: Milgrom’s reading at its strongest (the chapter is about the peace offering; v. 4 has just spoken of bloodguilt; so the altar blood ransoms the worshipper for taking the animal’s life), then the commentary’s view: the ransom is there, but the verse gives a general reason (“the life of the flesh”, “every creature”, v. 14), names no single offering, and Hebrews 9:22 reads it as a principle.
- **18:5 (new box)**: does the verse offer life for obedience? The view of Walter Kaiser and others (the life of the redeemed, Paul opposing only misuse), then the commentary’s view in positions.json’s terms (“The covenant at Sinai”): in its setting the way of life in the land for a redeemed people; but Paul quotes the verse itself as the law’s rule as a covenant (Galatians 3:12), the exile showed no sinful people could live by it, and only Christ kept its condition. Points to Exodus 19:5–6, where the Sinai box now stands.
- **18:22 box, strengthened**: the affirming case now includes its honour-and-status argument (“as with a woman” as shaming a man), and Milgrom’s limit (the law bound only Israel in its land). The commentary’s answer now adds that 20:13 holds both partners responsible, which a domination reading would not expect, and that the Canaanites were judged for these acts without Israel’s law (vv. 24–25). The Greek claim is made exact: “male” and “bed” both appear in the Greek of 18:22 and stand side by side in 20:13 (see “For Garry”).
- **18:22, *toʿevah***: the note now answers the “abomination is only a boundary of custom” argument from the chapter itself: the word covers the whole list (vv. 26–27, 29–30) and the nations, outside Israel’s purity laws, were vomited out for these acts. It also says honestly that the word covers v. 19 too, so which laws still bind is settled by the rest of Scripture, keeping the note in line with the v. 19 box.
- **25:47–55 (new box)**: did Jesus proclaim a Jubilee for society? Yoder and the Anabaptist tradition at their strongest from Luke–Acts (Luke 6:24; 19:8; Acts 4:34 with Deuteronomy 15:4); the commentary’s view: release from sin first (Luke 24:47), not a programme for governments, but bearing real fruit in a sharing church. No positions entry covers this; it agrees with the existing 25:1–7 note (“Their principles remain”).
- Checked and agreeing with positions.json: the Sabbath boxes at 19:1–4 and 23:1–3 (fulfilled in Christ, the Lord’s Day a glad gift, the departure from 1689 22.7–8 named, pointing to Exodus 20:9–11); the theonomy box at 20:9–16 (“The law”, “Capital punishment”); the dispensational feasts box at 23:26–32 (“The millennium”); the land box at 26:40–46 (“Israel today”, Romans 11 “with humility”); slavery at 25:44–46 (“Slavery”); abuse and the police at 18:6–18 and 19:17–18 (“Abuse”); the tithe at 27:26–34 (“Giving and tithing”).

## New Testament use, explained in both settings
- **17:10–16, Acts 15:20–21**: the four requests of the council match the Leviticus 17–18 laws that bound the sojourner as well as Israel (17:8, 10, 13; 18:26); James’s “Moses has had in every city those who proclaim him”.
- **18:5, Romans 10:5 and Galatians 3:12**: each in its setting: against Habakkuk 2:4 and under the curse of 3:10 in Galatians; answered by the righteousness of faith in Deuteronomy 30’s words in Romans (10:8).
- **18:8, 1 Corinthians 5:1**: “his father’s wife” in this chapter’s words; “not tolerated even among pagans”; the remedy removal, not death, in hope of the man’s rescue (5:2, 5, 13).
- **19:2, 1 Peter 1:15–16 (new paragraph)**: Peter’s quotation to believers once pagans, grounded in God’s holiness and a redemption by Christ’s blood (1:18–19), with “all your conduct” matching the chapter’s reach.
- **19:18, Matthew 22:39–40**: the setting (asked for the great commandment, joined to Deuteronomy 6:5, “On these two commandments depend…”).
- **19:18, James 2:8–9**: James uses the royal law against partiality, which Leviticus forbids three verses earlier (v. 15).
- **19:18, Matthew 5:43**: “and hate your enemy” is not in Leviticus, which forbids hatred and vengeance (vv. 17–18) and commands love for the foreigner (v. 34).
- **21:10, Matthew 26:65 (new paragraph)**: Caiaphas tearing his robes: Leviticus 21:10 concerns mourning; later Jewish law had judges tear their clothes at blasphemy; Matthew does not call it a breach.
- **21:16–24, Matthew 21:14**: the blind and the lame healed in the temple, reversing 2 Samuel 5:8.
- **23:9–14, 1 Corinthians 15:20–23**: Paul’s setting (some denied the resurrection of the dead, 15:12) and “each in his own order”.
- **23:29–30, Acts 3:22–23**: Peter ends Moses’ prophet promise with this chapter’s words instead of Deuteronomy 18:19.
- **24:10–16, the blasphemer**: “accused of blaspheming the Name (Mark 14:64)” was loose; now the charge stated exactly (the seat “at the right hand of Power”, Mark 14:62–64) and John 10:33 added.
- **25:10, Luke 4:18–19**: the Greek *aphesis* for the Jubilee’s liberty, twice in Luke’s reading because Isaiah 58:6 is joined to Isaiah 61; Luke’s word for forgiveness (24:47); Jesus stops before “the day of vengeance” (Isaiah 61:2).
- **26:12, 2 Corinthians 6:16**: joined to Ezekiel 37:27, and used as Leviticus uses it, as a call to holiness (2 Corinthians 7:1).
- **26:41, the uncircumcised heart**: Deuteronomy 10:16; 30:6; Jeremiah 9:26; Acts 7:51; Romans 2:29.
- **27, vows, Mark 7:11–13**: Corban, a vow used to escape a duty God had laid down.
- Checked and kept: Hebrews 9:12, 22 and 1 Peter 1:18–19 (17); John 6:54 (17); Ephesians 5:25, 1 Corinthians 6:9–11 (18); Romans 13:9–10 and Galatians 5:14 (19); 1 Corinthians 5:13 and John 8:11 (20); Hebrews 7:26 and 4:15 (21); John 1:29 and 1 Peter 1:19 (22); 1 Corinthians 5:7–8, John 19:36, Acts 2:1–2, John 7:37, Revelation 21:3 (23); Hebrews 13:12, Matthew 5:38–39, Mark 2:25–26 (24); Philemon 16, Luke 15:20–24 (25); Galatians 3:13–14, Romans 11:29 (26); Acts 5:4 (27).

## Typology (positions.json, “Interpretation”: firm where the New Testament draws the line, inference offered as such)
- **23 overview**: “rose on the day of firstfruits” stated as certain; now “perhaps on the very day the first sheaf was waved” (raw file).
- **23:11, uncertain wording**: “Either way, Christ rose on the first day of the week” dodged the question. Now: on the Sadducean reading the sheaf was always waved on a Sunday; on the Pharisaic, on the 16th, which was the resurrection day if Jesus died on the 14th as John suggests (John 18:28; 19:14). The days may well have coincided, but Paul builds nothing on the date.
- **23:15–22**: the leavened loaves as the Pentecost converts are now “a fitting picture, though the New Testament does not draw it”.
- **23:23–25**: the Feast of Trumpets and the last trumpet: now said to be an echo, not a stated fulfilment.
- **19:19, mixtures**: kept the hedged “mixtures reserved for the holy place” suggestion and added its best support, Deuteronomy 22:9 (a mixed vineyard would “become holy”, ESV “forfeited”).
- Kept as hedged or grounded: the one door and 1 Timothy 2:5 (17); the kinsman-redeemer (25); the bread and light (24); Booths and John 1:14 / Revelation 21:3 (23).

## Word claims and facts
- **17:11, *kipper***: “the covering of sin” rested on a disputed etymology; now “by a ransom given and a cleansing made”, shown from the verb’s use (Exodus 30:12, 15; Leviticus 16:16), with “for your souls”. 23:26–32 “with blood to cover the year’s sins” likewise now “to make atonement for”.
- **19:2**: “At root it means set apart” claimed a root meaning; now “The word describes what is set apart, in a class of its own.”
- **19:28**: the purpose of the mourning gashes (“to appease or attract the gods of the dead”) was stated as fact; now the text’s own “for the dead”, possible purposes offered as such, with Jeremiah 16:6; 47:5 and Deuteronomy 14:1–2.
- **21:9**: “probably includes the cult prostitution of Canaan’s shrines” is now uncertain, as it is (the practice itself is debated).
- **24:19–20**: the invented “injury to a chief’s son could cost a village” is replaced with Lamech’s boast (Genesis 4:23).
- **25:9**: “in the hours after the scapegoat is led away” invented a timing; now “on the day the scapegoat carries the people’s sins away (16:21–22)”.
- **25:44–46, slavery**: added the protections that covered foreign slaves too (Exodus 21:20, 26–27; 20:10; 12:44), alongside the existing honest statement that the law permitted permanent foreign slavery.
- **19 overview**: stray comma before the full stop, “(v. 2),.”, removed (raw file).
- **19:17–18**: a pronoun made ambiguous by the James addition fixed (“just before the command itself”).
- Checked and kept: *tebel* (18:23; 20:12), *zimmah* (18:17), *hesed* II “disgrace” (20:17, lexicons list it separately), *niddah* (20:21), *tamim* (22:21), *moʿadim* (23:2), *deror* (25:10, the andurārum-type decree hedged as “known in the wider ancient world”), *go’el*, *neshek*/*tarbit*, *naqab* (24:11), *qeri* (26:21), *ratsah* (26:41), *herem* (27:28), “your Nazirite” (25:5), *yare’* (19:3), *’elilim* “nothings” (19:4), the Molech/*boshet* note (18:21, hedged).

## House rules
- Keller at 26:40–46 is in the required form. N. T. Wright is not named in 17–27.
- Abuse (18:6–18; 19:17–18) sends to safety and the police. Kept.
- British spelling, curly quotes and en dashes throughout the new text.

## Checked and left alone
- 18:19 box (purity law, not binding) agrees with the new *toʿevah* sentence, which now points to it.
- 20:9–16 theonomy box and the ransom-for-lesser-crimes note (hedged “debated”).
- 25:39–46 seventh-year release and Jubilee reconciliation; 25:8–12 on whether the Jubilee was ever kept.
- 26:40–46 land box (Romans 11 “with humility”, as positions.json).
- 27:26–34 two tithes, as on Deuteronomy 14.

## For Garry
- No position change is needed.
- positions.json, “Same-sex relationships”, says “male” and “bed” are “found side by side in the Greek of Leviticus 18:22 and 20:13”. Strictly, they stand side by side only in 20:13 (*meta arsenos koitēn*); in 18:22 they are separated by the verb (*meta arsenos ou koimēthēsē koitēn*). The Leviticus note now says this exactly; you may wish to adjust the positions sentence (not changed).
- Named for the first time in Leviticus: Jacob Milgrom (twice, as holder of other views), Walter Kaiser, John Howard Yoder. If you would rather not name Kaiser at 18:5, “Some Reformed and evangelical scholars” stands without him.
- Optional, not done: the 25:8–12 note takes the fiftieth year as a second fallow year “on the plain reading”; some take it as the forty-ninth counted inclusively. The note’s wording already allows for that.
- Another agent is editing Leviticus 1–16 and the introduction in the same data file. My edits are anchored to paragraphs in 17–27 and the raw file touches only the overviews of chapters 19 and 23, so the two should apply in either order. If that agent also adds 1 Peter 1:16 at 11:44–45, the 19:2 paragraph stands on its own.
