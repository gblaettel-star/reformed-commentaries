# Group b: report

Entries written (all placed in CATEGORY_MAP 'Christian Life', beside Wealth and Poverty):
- Governing Authorities (`governing-authorities`)
- Slavery in the Bible (`slavery-in-the-bible`)
- Contentment (`contentment`)
- Generosity and Giving (`generosity-and-giving`)
- Singleness (`singleness`)

Each has 6 body paragraphs (about 980–1,250 words; Governing Authorities is the longest because it covers five positions), 3 verses, 3 wtl and a wtm.

## Agreement with positions.json
- Governing Authorities follows 'Obeying the state' (and its full case), 'Resistance' (Calvin, Institutes 4.20.31), 'The church and politics', 'War and force' and 'Capital punishment'. It also follows section 9 on the beast and on the restrainer ("most likely" God’s providence through government). It refers to Theonomy and to the Wrestle Against Rulers entry.
- Slavery follows 'Slavery' and its full case: Dabney, the critic’s case, Mark 10:5, Wilberforce, trafficking. It refers to Slaves, Obey Your Masters.
- Generosity follows 'Giving and tithing' (R. T. Kendall named as in positions) and 'Property, sharing and debt'. It refers to Fellowship, Wealth and Poverty and Prosperity gospel.
- Singleness follows 'Singleness' and the singleness study’s view of 1 Corinthians 7:7 (the state God gives now is his gift for now). It also follows 'Marriage' and 'Same-sex relationships', and the Revelation 14:4 note.
- Contentment refers to Covetousness, Anxiety, Lament and Prosperity gospel.

## Judgement calls for Garry to look at
- Historical facts I am confident of but which he may want to check:
  - Hammurabi’s laws put to death anyone who hid a runaway slave (laws 15–16);
  - Gregory of Nyssa preached against owning slaves (Homily 4 on Ecclesiastes);
  - Newton, Equiano and Wilberforce;
  - the abolition dates, 1807 and the Act of 1833.
- Quotations from writers outside the Bible:
  - The only one in quotation marks is Westminster Shorter Catechism Q. 80, “full contentment with our own condition”.
  - Burroughs is named and paraphrased, with no quotation marks.
- Match words:
  - "singleness" also catches 6 of its 142 uses that mean "singleness of purpose/heart". Drop it if that matters; "unmarried", "single people" and "single christians" remain.
  - "slavery" was deliberately left out, because it often means slavery to sin or Egypt. Also left out: "the state", "generous", "giving", "tithe" (already in GL_LONG) and "rulers and authorities" (mostly the spiritual powers of Ephesians).
- In passing: the existing Covetousness entry says *pleonexia* "means literally 'the desire to have more'". That is a meaning read off the word’s parts, which the house rules forbid. Worth a later fix.

## Checker
- b_check.py found 166 quotations matching the app’s ESV text.
- An Acts 25:11 misquotation ("if I am" for "If then I am") was found and fixed.
- The 9 remaining "mismatches" were checked by hand and are false positives: glosses such as “governing” and “gift”, the phrase “seed faith”, and quotations whose reference sits inside the same parenthesis.
- All 15 verse-card texts match exactly.

## Test
The entries were inserted into scratch copies of dictionary.html and glossary.json.
- The TERMS array evals in node: 397 terms, no duplicate anchors.
- CATEGORY_MAP parses.
- glossary.json loads (389 entries).
- No match word clashes with glossary.json or with the inline maps in index.html.
