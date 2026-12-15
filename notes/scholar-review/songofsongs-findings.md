# Song of Songs: scholar-lens review (Carr / Longman / Duguid / Garrett, with Bernard, Durham and Spurgeon for the allegorical tradition)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/sng.py: 22 edit operations (21 changes; 6:13 takes two operations), BOOK='songofsongs'. Covers the introduction (chapter '0' overview, three `intro_replace` operations) and chapters 2–8.
- /tmp/claude-0/s/678602637162/scratchpad/lens/sng.raw.py: 4 asserted exact replacements in fields apply.py cannot reach: chapter 7 overview and keyVerse note (one correction), and two verse `note` fields (1:12–14, 6:4; mechanical). Same style as the earlier raw files (`data/songofsongs.json`, relative to the repo). Nothing is deleted.

Test results:
- `apply.py --dry`: ok 22 edits for songofsongs.
- `quotecheck.py`: 9 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/sng/sim). Every assert passes and the JSON loads. Only these fields differ: the introduction overview; verseByVerse of chapters 2–8 (and the 1:12–14 note); the chapter 7 overview and keyVerse. No straight quotes added (two removed in the 6:4 note). The changed entries were read back for flow.
- ESV wording checked with verse.py: Genesis 3:16; 4:7; 24:28; 30:14; 38:18; 1 Kings 11:3; Psalm 80:10; Isaiah 7:23; 54:5; Jeremiah 2:31; 22:24; Hosea 2:16, 19; Song 1:4, 12, 14; 3:7, 11; 4:10; 5:2; 6:8, 13; 7:10, 12; 8:1, 4, 5, 6, 12; Ephesians 5:31–32; Hebrews 1:8.

The repo was not touched. No lens scholar (Carr, Longman, Duguid, Garrett) is quoted, cited or named. Bernard, Durham and Spurgeon are named only as holders of the allegorical reading, which is certain.

## How to read the Song (the interpretive box)
- **Introduction, “Love poetry or allegory?”** now has the box form (“Where Christians differ: love poetry or allegory?”), in three paragraphs.
  - **The allegorical reading at its strongest.** Isaiah 54:5 (“your Maker is your husband”), Hosea 2:16–20 and Ezekiel 16, Psalm 45 read of Christ (Hebrews 1:8–9), and above all Ephesians 5:31–32: Paul quotes “the two shall become one flesh” and says the mystery “refers to Christ and the church”. Then their question: how could the Spirit set among the holy books a song “above all songs” that spoke only of a man and a woman, and why have so many met Christ in it?
  - **The tradition, made exact.** Origen read it of Christ and the church *and* of Christ and the soul (the old text had only the soul). The Targum’s reading of Israel’s history is added. Spurgeon is added beside Bernard, Sibbes and Durham.
  - **Two lovers or one?** The shepherd hypothesis is now given its best case: the beloved pastures a flock (1:7) while the king lies on his couch (1:12); a king with “sixty queens and eighty concubines” (6:8) is an unlikely hero; and she leaves Solomon his thousand (8:11–12). The answer: the Hebrew marks speakers only as male or female, with no stage directions, so the third man must be supplied; and she rejoices in the king (1:4) as gladly as she seeks the shepherd.
  - **This commentary’s view** is in positions.json’s words (“The Song of Songs”): the plain meaning first, physical delight included, heard with the echo of Christ and his church that all marriage carries. The reasons are kept. One is added: Ephesians 5 is the old reading’s strongest support, but it also shows why the plain reading is enough, because a true song of marriage already leads to Christ without a code.
  - The rest of the book’s Christ-links were checked against this landing. They are kept as “pattern”, “echo” or “Christians have often…”, never as a code (1:2–4, 2:4, 2:8–9, 3:11, 4:7, 4:16, 5:2, 5:16, 6:9, 8:6, 8:14).

## The refrain (2:7; 3:5; 8:4)
- **2:6–7, new paragraph, “What does the charge mean?”** The other readings are now stated. The KJV has “awake my love, till he please”, as a plea not to wake the beloved, and some modern readers take it as a plea not to disturb the lovers. The answer: the Hebrew has “love”, not “my love”, the same word that is “strong as death” (8:6). The charge returns like a lesson after each scene of longing, the last just before the brothers’ question (8:8–9). So it is a charge about timing, and love is “awakened” in its season in 8:5.
- **8:3–4, new paragraph, “A shorter refrain.”** The note had not marked the change. Here the oath by the gazelles is dropped, and each verb is introduced by a word that usually means “why”.
- 3:5 and the gazelle/“LORD of hosts”/“God Almighty” sound-play at 2:7 were checked and kept.

## Love strong as death (8:6–7)
- **8:6, *shalhebetyah*, handled honestly.** The word is now named. Added: its ending is the short form of the divine name heard in “Hallelujah”; some Hebrew manuscripts write it as two words. The superlative reading is given its real evidence: “the mighty cedars” of Psalm 80:10 are in Hebrew *cedars of God*, and the “thick darkness” of Jeremiah 2:31 is one word ending in the same *-yah*. Against that: in a poem that nowhere else names God, a name at its summit is hard to hear as a mere intensive. The ESV takes it so. Added a caution that the Song’s teaching does not hang on this one word. The existing “probably for the only time” in the 8:6 note, the theology and the keyVerse now agree with this.
- **8:6, the seal.** Added how seals were carried: on a cord over the chest (Genesis 38:18) or as a ring on the hand (Jeremiah 22:24). This explains “upon your heart… upon your arm”.
- **8:6, Louise Perry.** “Some who do not share the Christian faith now say so” is now anchored in time: “writing as a secular feminist in 2022”. This keeps it true whatever her later convictions (see For Garry).

## Solomon and the thousand (8:11–12)
- **8:11–12.** The note listed the 700 wives and 300 concubines but did not join them to “the thousand”. Now:
  - The figure is a real one: a vineyard of a thousand vines could be worth “a thousand shekels of silver” (Isaiah 7:23).
  - It is also pointed: Solomon’s women were a thousand in all (1 Kings 11:3), and many readers hear an allusion to that household.
  - “It reports polygamy” had lost its subject and is now “Scripture reports polygamy”.

## Speakers, the Shulammite, and other overclaims
- **3:6, who is in the litter?** “The bride is most likely being carried in it” overclaimed. Now both readings: the bride, because 8:5 asks the same question of her; or the king himself, because v. 11 calls the women to “look upon King Solomon” in his crown. The note’s own “Uncertain wording” already said the feminine “this” fits either the bride or the litter.
- **5:1, the voice that blesses.** “The guests’ or the poet’s” now adds the old reading, that the voice is God’s, and says the text does not tell us whose it is.
- **6:13, the Shulammite.** The heading said she is “given a name”, but the Hebrew has the article (*the* Shulammite), so it is a title. “Probably” a feminine of Solomon is now “many take it”, with a pointer to the note’s list of other meanings (Shunem and Abishag; *shalem*, the perfect one).
- **2:16–17, the refrain’s growth.** “Love matures from ‘he is mine’ to ‘I am his’” stated a devotional reading as the text’s claim. Now it is “many readers have heard…”. The reversed order in 6:3 may be the poet’s variation, but 7:10 is plainly new. The devotional application in the following paragraph and at 7:10 is kept.
- **2:1–2, “not boasting”.** The text does not settle whether the rose of Sharon line is modest. Now: most take it as modest, others hear quiet confidence, and either way he lifts her higher.
- **3:3–4, the mother’s house.** “The mother’s house was where a daughter’s marriage was talked over and settled” stated a custom more firmly than the evidence allows. Now: “Elsewhere in Scripture the mother’s house belongs to the talk of marriage”, and the three texts (Genesis 24:28, 67; Ruth 1:8–9) are kept.
- **5:2, invented detail.** “Her husband comes home” is now “comes to the door”. The text does not say he is coming home.
- Checked and kept, since the notes already hedge these: 1:11 (“we”), 2:15, 6:10, 6:11–12, 7:9b (“seems”), 8:5b (feminine to masculine pronouns), 8:12 and 8:13.

## The Egyptian love songs, stated exactly
- **Introduction and 4:9–11.** “The love songs of ancient Egypt” is now dated: some centuries earlier, about 1300–1100 BC (the New Kingdom papyri and ostraca).
- 4:9–11 adds an exact difference. In the Egyptian songs the lovers call each other “sister” and “brother”. In the Song only he uses “sister” (4:9, 10, 12; 5:1, 2). She never calls him “brother”, and only wishes he were “like a brother” (8:1).

## Hebrew word claims
- **7:10, *teshuqah*.** The chapter 7 overview and keyVerse said the word was “last heard in the curse of Genesis 3:16”, but Genesis 4:7 comes after it. Now: “first heard after the fall” (overview: “in God’s words to the woman”). The verse note (“found elsewhere only in Genesis 3:16 and 4:7”) was already right.
- **7:13, mandrakes.** Added the sound-play: *duda’im* sounds like *dodim*, “love” (1:2; 7:12). It is given as a sound-play, not an etymology.
- No Greek or Hebrew explanation was removed. Checked and kept: *dodim* (1:2; 5:1), *heder* (1:4; 3:4), the 1:7 “veils/wanders” reading, *degel* (2:4), *zamir* (2:12), the gazelle sound-play, *appiryon* (3:9), *talpiyyot* (4:4), *pardes* (4:13, a real loanword, not a meaning read off its parts), *shelachayik*, *bedabbero* (5:6), *redid* (5:7), *hek* (5:16), *nidgalot* (6:4, 10), *barah* (6:9–10), 6:12, *shorer* (7:2), *rehatim* (7:5), *dovev* (7:9), *telammedeni* (8:2), *barah* “flee” (8:14), *shalom*/Solomon/Shulammite (8:10, a sound-play). None reads a meaning off a word’s parts. The place-name meanings (Tirzah, Baal-hamon, Bath-rabbim, Mahanaim) are hedged or given by Scripture itself (Genesis 32:2).

## Pastoral handling and house rules
- **Abuse: the police.** Positions.json “Abuse” says abuse must be reported. The police are now named in the introduction (“For us”), at 2:6–7, at 5:7–8 (the watchmen) and at 6:5–7.
- **The imagery.** Checked for coyness and crudeness. 4:5, 7:2 (“veiled restraint”) and 7:7–9 are modest and frank. Nothing was changed.
- **The single reader.** The introduction’s “For us”, 5:1, 7:10 and the 3:1–2 note on the widowed already speak to single and widowed readers. Kept.
- **Mechanical (raw).** The 1:12–14 note had “En-gedi”; the ESV spells it “Engedi” (1:14). The 6:4 note now has curly quotes.
- Keller and N. T. Wright are not named anywhere in the book.

## Checked and left alone
- **Introduction:** the title (“King of kings”), the three senses of “Solomon’s”, 1 Kings 4:32, Tirzah and the date (about 880 BC; 1 Kings 16:23–24), the Persian “orchard”, the outline, “Where it leads” and “For us”.
- **Chapter 1:** *dodim*, Psalm 45, the chambers, Kedar, “dark and lovely”, the race question (Acts 17:26), Tamar (Genesis 38:14–15), the mare among the stallions, the “we” of v. 11, nard and Engedi.
- **Chapter 2:** the banner (Numbers 2), the raisin cakes, the gazelle oath, the lattice and Revelation 3:20, *zamir*, the foxes, the lilies (2:16), and “turn” in 2:17.
- **Chapter 3:** the night search, Mary Magdalene (John 20:15–17), the sixty warriors, the carriage, and the crown.
- **Chapter 4:** the descriptive praise, Gilead, the tower of David, Senir and Hermon (Deuteronomy 3:9; 1 Chronicles 5:23), the five uses of “my bride”, the locked garden (Proverbs 5), living water (John 7:38), and 4:16 as the consummation (consistent with 1:4).
- **Chapter 5:** Sibbes, 1 Corinthians 7:5 (with its guard against pressure), the counselling order (pastor first, then a doctor), the watchmen, Lamentations 4:7, and the statue portrait.
- **Chapter 6:** Tirzah, the repeated praise, the 60 and 80 against 1 Kings 11:3, Deuteronomy 17:17, 6:10, and 6:12.
- **Chapter 7:** the dance, the master hand, the restraint of 7:2, Heshbon, the 7:9 textual note, and 1 Corinthians 7:3.
- **Chapter 8:** the brother wish, 8:5, the jealousy paragraph (Exodus 34:14; 2 Corinthians 11:2), many waters, the wall and the door, *shalom*, and *barah*.

## For Garry
- **No position change is needed.** Every change agrees with positions.json “The Song of Songs” (plain meaning first, with the echo of Christ and the church) and with “Marriage” and “Abuse”. positions.json has no entry on Solomon’s authorship or the two-lover reading. The introduction’s view on both is unchanged: the title taken at its word; king and shepherd one beloved.
- **Optional:** “The Song of Songs” in positions.json has no “The full case” section. The new introduction box (allegory at its strongest, the two-lover reading, the view with reasons) could supply one if you want it.
- **Please check one fact:** Louise Perry (8:6). I have anchored the sentence to her 2022 book, written as a secular feminist. If she has since publicly professed Christian faith, you may prefer to drop “on secular grounds”, or the sentence.
- **Left as is:** 4:12 and 8:10 speak to readers whose purity was taken by abuse (“the shame is not yours”) but do not mention reporting. They look back, and the nearby notes (2:7, 5:7, the introduction) now name the police. Add a line there too if you want every such place to say it.
- **Mechanical, not done:** the `theology` and `examples` fields still use straight quotes and hyphens in ranges (e.g. “Gen 2:24-25”, “spouse's”), as found in Ruth and most books. A one-off scripted fix across the data would settle it.
