# Isaiah 36–51: scholar-lens review (Motyer / Oswalt / Young / Smith, with Childs, Blenkinsopp and Williamson for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa3.py: 29 edit operations (27 changes; the Shebna note at 36:1–3 and the authorship box at 44:24–28 take two operations each), BOOK='isaiah'. Covers chapters 36, 37, 39, 40, 41, 42, 43, 44, 45, 47, 48, 49 and 50. Nothing outside 36–51 is touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/isa3.raw.py: 1 asserted exact replacement in a field apply.py cannot reach: the chapter 37 section overview (vv. 21–38), the same correction as the 37:21–22 note. Same style as the earlier raw files (`data/isaiah.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 29 edits for isaiah.
- `quotecheck.py`: 5 cited quotes checked, 0 suspect. (One false alarm on the first draft, where a Septuagint rendering sat next to a Matthew reference, was reworded.)
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/isa3/sim). Every assert passes and the JSON loads. Only these fields differ: the commentary of the 24 entries edited, and the chapter 37 section overview. No straight quotes were added. The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 1:1; 14:14–15; Psalm 2:7; Isaiah 1:11–13; 9:6; 14:4; 22:15, 18; 29:16; 40:3, 8, 9; 41:2, 25; 43:22; 45:7; 49:6, 18; Malachi 3:1; Matthew 3:3, 17; 12:18, 21; 26:67; Mark 1:2–3; 14:65; Luke 2:32; 3:4; John 19:3; Acts 13:47; Romans 9:20; 14:10–12; 2 Corinthians 6:1–2; 1 Peter 1:24–25; Revelation 18:4; 1 Chronicles 24:5; 2 Kings 18:5.

The repo was not touched. No lens scholar (Motyer, Oswalt, Young, Smith, Childs, Blenkinsopp, Williamson) is quoted, cited or named in the notes.

## Setting and dating, made consistent with Kings
- **36:1–3, the date puzzle.** The note left it “unsettled” and offered a copying slip as an equal answer. Now it gives the answer the 2 Kings 18 note prefers: Hezekiah reigned with Ahaz from about 729 BC and alone from 715 BC, so the sixth year (Samaria, 722) counts from the shared reign and the fourteenth (Sennacherib, 701) from the sole reign. The other view (later reckoning or a miscopied figure) is still named.
- **36:1–3, Shebna.** “Two of the officials are from chapter 22” and “the prophecy of 22:15–22 has already come true” overclaimed: a few take the secretary for a different Shebna, and 22:18 (hurled into a wide land) had not yet happened. Now: “almost certainly the men of chapter 22”, and the prophecy “has begun to come true”, which matches the chapter 22 note (“already half fallen… came true in stages”).
- **39:1–4, Merodach-baladan.** “Held Babylon briefly around 703 BC” left out his first, longer reign. Now: a Chaldean chief who held Babylon in defiance of Assyria from about 721 to 710 BC and again briefly about 703, which agrees with the 2 Kings 20 note. The conclusion (the visit probably came before the siege) is kept.
- **37:21–22 and the section overview (raw).** The taunt-song was called “the victor’s mocking song that Assyria sang over everyone it conquered” and “Assyria’s own form turned back on her”, a claim about Assyrian practice I cannot support. Now: the mocking song sung over a fallen enemy (compare the “taunt against the king of Babylon”, 14:4), sung over the emperor whose servants mocked the living God.
- Checked and kept: 701 BC; 46 towns; Lachish reliefs; the “bird in a cage” boast; Tirhakah’s title; Sennacherib’s murder in 681 BC (Babylonian Chronicle); Herodotus’s story; the 185,000; Hezekiah about thirty-nine; Manasseh not yet born; 597 BC for 39:6–7; Cyrus’s decree in 538 BC; Babylon taken in 539 BC; Herodotus on the Euphrates; Xerxes and the statue of Marduk; “nearly nine hundred miles”.

## The New Testament’s use of Isaiah, both settings stated exactly
- **40:3–5.** The Septuagint point is now exact: the Greek leaves out the second “in the desert”, so “in the wilderness” is most naturally heard with the voice; the Hebrew joins it to the road. Added: Qumran read it the Hebrew way and went into the desert to prepare the way by studying the law (the Community Rule); the Gospels change “the paths of our God” to “make his paths straight” (Mark 1:3), so that the God whose road it is becomes the Lord John announced; and Mark sets a line from Malachi 3:1 in front of the verse and gives both under Isaiah’s name (Mark 1:2–3).
- **40:8, Peter.** “Quotes these verses in full” is now “in their Greek form (‘all its glory’)”, and Peter’s change from “the word of our God” to “the word of the Lord remains forever” is noted before his “this word is the good news”.
- **42:1, the baptism.** “The Father speaks the sentence Isaiah wrote down” overclaimed. Now: the voice joins Psalm 2:7 to this verse, and Matthew’s own rendering of 42:1 (“my beloved with whom my soul is well pleased”, 12:18) is in the language of the baptism. The Father owns Jesus as both the Son of the psalm and the Servant of the song.
- **42:3–4, Matthew 12:21.** Now exact: Matthew’s wording in the earlier lines is largely his own and nearer the Hebrew; only the last line follows the Greek (“in his name the Gentiles will hope”).
- **42:5–6, Acts 13:47 (an error).** The note said Paul and Barnabas quote 42:6. They quote 49:6 (“I have made you a light for the Gentiles, that you may bring salvation to the ends of the earth”). Now Simeon echoes 42:6 (Luke 2:32), the title returns in 49:6, and those are the words of Acts 13:47.
- **45:23 in Romans 14:11.** The Romans setting is added: Paul follows the Greek (“every tongue shall confess to God”), prefaces it with the oath of 49:18 (“As I live, says the Lord”), and uses it of the judgment seat of God, where “each of us will give an account of himself to God” (Romans 14:10–12). The Philippians paragraph is kept. **49:17–18** now notes that Paul borrows “As I live” there.
- **45:9–13, Romans 9:20.** Added that Paul’s wording is closest to 29:16, the other place Isaiah uses the potter.
- **48:20.** Added Revelation 18:4, “Come out of her, my people”, at the fall of the last Babylon (the parallel was listed but not explained).
- **49:8, 2 Corinthians 6:2.** Paul quotes the Greek word for word, as the ground of his appeal “not to receive the grace of God in vain” (6:1).
- **50:6.** Added that Matthew and Mark do not quote the verse but tell the story in the Greek translation’s own words for “blows” (*rhapismata*) and “spitting” (*emptysmata*) (Matthew 26:67; Mark 14:65).
- Checked and kept: 40:6–7 (*hesed*, the Greek “glory”); 40:9 (*euangelizomai*); 40:13 (Romans 11:34; 1 Corinthians 2:16, “Spirit”/“mind”); 41:4 and 43:10 (*egō eimi*; John 8:24, 28; 13:19); 41:8 (James 2:23); 42:1–4 (Matthew 12:17–21); 43:20–21 (1 Peter 2:9); 44:6 and 48:12 (Revelation 1:17; 22:13); 45:22–25 and Philippians 2:10–11; 49:6 (Luke 2:32; Acts 13:47); 49:10 (Revelation 7:16–17); 50:8–9 (Romans 8:33–34); 51:9 and 53:1 (John 12:38); 51:17–23 (Matthew 26:39; John 18:11).

## Other views at their strongest
- **44:24–28, the full authorship box.** The critical case is given its best argument: these chapters speak of Cyrus as already on the march (41:2–3, 25), so the prediction the LORD stakes his name on is the fall of Babylon still to come, which a prophet of the exile could announce and see fulfilled. The answer is added: prophets regularly speak of what God has decided as though it were already happening (9:6, “to us a child is born”), so a conqueror on the march does not date the writer. The view stays as positions.json “Isaiah’s authorship” has it.
- **40:1–2** (“Who wrote these chapters?”) now points to that box (one full box per debate).
- **42:1, who is the servant?** The Israel reading is strengthened: the Septuagint already read it of the nation and wrote the names in (“Jacob my servant… Israel my chosen”); Matthew 12:18 has neither name. The box still points to 53:1–2 and agrees with positions.json “Isaiah 53”.
- **41:2, who is the one from the east?** Added the old reading behind the King James Version’s “the righteous man from the east”: the Targum and some older Christian commentators took it of Abraham (Genesis 14:14–15). The answer: the same conqueror returns in verse 25 and is named in 44:28–45:1.
- **40:9, the herald.** The footnote reading (“herald of good news to Zion”) now has its evidence: the Septuagint took it so. The note’s view (Zion herself the herald) is kept.
- Checked and kept: 45:14–17 (who speaks v. 15: already relabelled, not framed as a debate); 49:22–23 (short, points to 60:1–3, Romans 11 line in the agreed wording); 48:16 (the sent one and the Spirit, stated within bounds); 50:4 (who speaks).

## Hebrew word claims
- **43:1, *bara*.** “*Created* and *formed* are potter’s words” was wrong for *bara*. Now: *formed* is the potter’s word (29:16; 45:9); *created* is the verb the Old Testament uses, in this form, only of God’s own making (Genesis 1:1).
- **43:22.** Added that the Hebrew puts “me” first (“not me have you called upon”). This also mends the note’s inner tension (“not done at all” beside “whatever was happening in the temple”): in Isaiah’s day the courts were trampled with sacrifices (1:11–13), but none of it was truly offered to God; in exile even the forms had stopped.
- **45:7.** Added the King James Version’s “create evil” and why *calamity* is right: the word is the ordinary word for bad or evil, used broadly of harm, and here it stands opposite *shalom* as darkness opposite light.
- **47:11, *kipper*.** Now handled as the Leviticus notes handle it: the derivation is debated (covering or wiping clean), and the meaning comes from use. The mercy seat link is kept, stated as the same root.
- **40:25–26.** “Its gods were largely the lights themselves” is now “many of its gods were identified with the sun, the moon and the planets”.
- No Greek or Hebrew explanation was removed. Checked and kept: Rabshakeh; *naʿar* (37:6); *saris* (39:7); *mebaśśeret*; *tikken* (40:12–13); *tohu* (40:17; 45:18); the 40:20 puzzle; *ḥalaph* (40:31); *ʾănî hûʾ*; *go’el*; *meshullam*; *natsar*/*yatsar* (42:6); *ḥerem* (43:28); Jeshurun; *mashiach*; the *ra*-words of 42:3–4; *chaqaq* (49:16); *limmudim* (50:4); the hapaxes in 46:8 and 50:11; the gnats of 51:6. The keyVerse note on *qavah* (40:31) mentions a possible link to “cord” but explicitly takes the meaning from use; left as is.
- Textual notes checked and kept: 38:13, 15–16; 40:6; 44:7; 45:2, 11; 47:11; 48:1, 10; 49:5, 12, 17, 24; 51:19.

## Pastoral handling and house rules
- **42:3–4, counselling order.** “If you feel like a burden” said only “tell someone you trust… call the emergency services”. Now: tell someone today, such as your pastor or a mature Christian friend, and see your doctor as well; if in danger, call the emergency services now.
- **50:5–6, abuse.** “Not a pattern for staying under blows” now adds: anyone being hurt by another person should get to safety and report it to the police. (41:11–13 already named the police.)
- Keller and N. T. Wright are not named anywhere in 36–51. Romans 11 wording at 49:22–23 is unchanged.

## Checked and left alone
- **36–39:** the conduit of 7:3 and 36:2; the speech’s half-truths; the one-god-further paragraph; the prayer’s shape; the sign of 37:30; “for the sake of my servant David” and the fall to Babylon; the angel and the plague; the fifteen years and James 5:16; the dial and the steps; the song’s honesty; the fig poultice; the envoys and 2 Chronicles 32:31; the kinder reading of 39:8.
- **40–48:** comfort and the settled account; the road and John; grass and Larkin; the scale passage; the idol satire; Cyrus as shepherd and anointed (the Cyrus Cylinder); the potter; the hidden God and Pascal; Spurgeon’s conversion; Bel and Nebo; Babylon’s boast and Revelation 18; Gyges; 48:16; the three movements of 40–66.
- **49–51:** the servant named Israel and sent to Israel; “I have labored in vain”; Sinim/Syene; the engraved palms and John 20:27 (rightly “the New Testament does not quote this verse there”); the divorce certificate and Jeremiah 3:8; the flint face and Luke 9:51; walking in the dark; Rahab; the cup taken and drunk by Christ.

## For Garry
- **No position change is needed.** Every change agrees with positions.json “Isaiah’s authorship”, “Isaiah 53”, “Penal substitution”, “Old Testament kingdom prophecies”, “One people of God” and “Inerrancy”.
- **Dating.** 36:1–3 now states the co-regency answer the 2 Kings 18 note prefers. If you would rather keep Isaiah neutral there, drop the words “which the notes on 2 Kings 18 prefer”.
- **One fact to watch:** 40:3–5 now says the Qumran community went into the desert to prepare the way “by studying the law”. That is the Community Rule’s own explanation of the verse; I am sure of it, but you may prefer a shorter line.
