Group a: Theological Dictionary entries

Entries written (a_entries.js, a_glossary.json, a_cats.json)
- Creation (creation) – God & Trinity
- Death (death) – End Times
- Christian Freedom (christian-freedom) – Christian Life
- Prophecy and Fulfilment (prophecy-and-fulfilment) – Church & Word
- Creeds and Confessions (creeds-and-confessions) – Church & Word

Each has 5–6 body paragraphs (about 1,000–1,240 words), 3 verses, 3 wtl and a wtm, in the shape of Fellowship and Anxiety. They point to the existing entries instead of repeating them: Days of creation, Creation ordinances, New Creation, Image of God, Intermediate State, Resurrection, Hell, Dead in Trespasses and Sins, Prophet, Typology, Cessationism and continuationism, Immutability, Hypostatic Union, Sufficiency of Scripture, Lord’s Day, Law and Antinomianism.

Judgement calls for Garry
- Death: the match word "death" has c:1, so it is linked once per note. It is used about 6,900 times in the notes, nearly always in this sense, but it will be linked in a great many notes. Drop it from "m" if that is too much; "physical death", "spiritual death" and "second death" would still be linked.
- Death, "Another view": answers the old-earth view (animal death before the fall, only spiritual death from Adam) and holds with positions.json that there was no death before the fall, without making it a test of fellowship. There is also a short "Facing death" paragraph: no euthanasia; you may decline burdensome treatment; a pastor or counsellor first, then a doctor; emergency services for thoughts of suicide.
- Creation, "Another view": the "When God began to create" reading of Genesis 1:1, answered in line with the Genesis 1 note. It mentions Marduk and the Babylonian story, and says the Babylonian story begins with "when", which matches its title, Enuma Elish ("When on high").
- Creeds: bare "creed" is left out of the match words, because the notes often use it loosely ("the cynic’s creed"). "confession" and "confession of faith" are also left out (the first belongs to the Confession entry, and the second is often a person’s own confession).
- Creeds: two non-Bible quotations, which I am sure of: "begotten, not made" (Nicene Creed) and "God alone is Lord of the conscience" (1689 21.2, worded as on the app’s own 1689 page). 1689 1.10 is paraphrased, not quoted. Dates used: Augsburg 1530, Belgic 1561, Heidelberg 1563, Second Helvetic 1566, Dort 1619, Westminster 1646 (proofs 1647), Savoy 1658, Second London 1677, endorsed in 1689. Each agrees with the app’s confession1689, westminster and creeds pages. The entry names the app’s own pages in plain text, with no links: Creeds & Confessions, 1689, Westminster, Heidelberg, Second Helvetic, Baptist Catechism and the councils page.
- Prophecy: Romans 11 is worded as "read most naturally", to follow the positions entry; the Olivet Discourse is treated as near (AD 70) and far (Matthew 24:29–31 is the visible return).
- Christian Freedom: the Sabbath difference from 1689 22.7–8 is stated openly; on alcohol it follows positions.json.
- Glossary "g" is a short gloss that opens with an ESV verse, as the brief asked. (The latest existing glossary entries use the whole first paragraph instead.) r = 1, like the recent entries.

Checker (a_tools/check.py; it reads verse.py’s data directly)
- 156 quotations matched, 0 real mismatches.
- It flagged 3 items, and none of them is a misquotation: "the heavens and the earth" (a phrase from Genesis 1:1, picked up just after it is cited), "out of nothing" (a term, not a quotation), and the alternative rendering of Genesis 1:1 in the "Another view" paragraph.
- Every verses[] text matches the ESV exactly.

Test (a_test/)
- The entries were inserted before the closing `];` of TERMS, and the anchors were added to CATEGORY_MAP.
- In node, the TERMS array evaluates to 397 terms, each new anchor appears once under its category, no anchor is duplicated, and `node --check` passes on the script.
- glossary.json loads with 389 entries, and no match word clashes with another entry or with the GL_LONG/GL_ONCE maps in index.html.
- Nothing in the repository was changed.
