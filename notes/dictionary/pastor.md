# Group c: report

Entry written: Pastor (`pastor`), CATEGORY_MAP 'Church & Word' (placed first, like the other new entries). 8 body paragraphs (about 1,580 words: longer than the recent entries because the brief covers OT roots, Christ, the words and one office, the work, today's use, pastoral care and accountability, and two other views), 3 verses (Jeremiah 3:15, Acts 20:28, 1 Peter 5:2–4), 3 wtl, wtm.

## Agreement with positions.json (section 7)
- Church government: plurality of elders, elder and overseer one office, deacons serving, congregation in key decisions; true succession in doctrine.
- Episcopal view given its strongest case (Timothy and Titus, James in Acts 21:18, Ignatius), answered as positions.json does.
- Women in ministry: complementarian, grounded in creation (1 Timothy 2:12–13); egalitarian case as in positions.json (Galatians 3:28, Deborah, Phoebe, Junia, Priscilla, Ephesus reading); "held gently" line kept; women deacons affirmed.
- Divorced elders: "a past divorce does not by itself disqualify" with a pointer to Elder.
- Counselling: pastor or biblical counsellor first, then a medical check. Abuse: report to the police (said twice, including for pastors who abuse).
- Single-pastor churches: "not thereby a false church", but should aim at plurality.
- Refers to Elder, Deacon, Shepherd, Shepherds and Teachers and Church Discipline instead of repeating them.

## For Garry to look at
- Historical claims: Ignatius (single bishop per city, early 2nd century); Jerome noting elders and bishops were at first the same (Commentary on Titus 1:5). Both paraphrased, not quoted.
- 1689 quotation: 26.8 "bishops, or elders, and deacons" (the app's own plain text). 26.9 and 26.10 are paraphrased.
- Match words: "pastor", "pastors", "pastoral care", with c: 1 (about 770 + 160 uses; once per note). No clash with glossary.json or index.html. "pastoral" alone is not matched.

## Checker
- b_check.py: 45 quotations OK, and all 3 verse cards exact.
- 4 "mismatches" are false positives: "the shepherds and teachers" in anchorWord, the KJV phrase "pastors and teachers", and the headings.
- Test: TERMS evals in node (403 terms, no duplicate anchors), CATEGORY_MAP parses, glossary.json loads (395).
