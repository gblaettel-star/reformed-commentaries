# The “Where Christians differ” boxes: plan and handover

**Goal (Garry’s, December 2026):** every box gives the other view at its strongest, lands clearly on what the commentary holds and why, agrees with positions.json, and is consistent across the books. Contested questions the notes take a view on but positions.json does not cover go to Garry.

About 1,110 boxes (`<strong>Where Christians differ`), in 66 books and a few studies.

## Method (from the New Testament’s use of the Old check)
1. **Find.** Finders follow `finder.md` (about 60–80 boxes each), writing findings to the session scratchpad. `python3 notes/tools/boxes.py BOOK` lists a book’s boxes with context.
2. **Check the findings** before writing; finders overstate sometimes.
3. **Write.** Writers follow `writer.md`, one edit file per data file, passing `apply.py --dry` and `quotecheck.py`. Give parallel writers separate folders and separate books.
4. **Review** every edit with `dump.py`, then publish with `notes/tools/pubq.sh` (TRAILER set to the session’s attribution lines). Save the findings here as `<group>-findings.md`.
5. Ask Garry only where a position is involved or you are unsure what he would want.

## Groups (boxes)
1. Pilot: Romans (62), Revelation (70).
2. Matthew, Mark (about 110).
3. Luke, John (about 110).
4. Acts (85).
5. 1 Corinthians, 2 Corinthians, Galatians (about 115).
6. Ephesians, Philippians, Colossians, 1–2 Thessalonians (about 95).
7. Pastorals, Philemon, Hebrews, James, 1–2 Peter, 1–3 John, Jude (about 115).
8. Genesis, Exodus, Leviticus, Numbers, Deuteronomy (about 125).
9. Joshua to Esther (about 75).
10. Job, Psalms, Proverbs, Ecclesiastes, Song (about 60).
11. Isaiah, Jeremiah, Lamentations, Ezekiel, Daniel (about 95).
12. The Twelve, and the studies (about 60).

## Status
- **Pilot done** (v4677): Romans (62 boxes; 42 fine; 25 edits) and Revelation (70; 50 fine; 35 edits). Findings: `romans-findings.md`, `revelation-findings.md`.
- **Lessons from the pilot:** the commonest faults are STRAW (“some say” where a named tradition holds the view, with its best text missing) and CROWDED (a box carrying two or three debates). Revelation repeated the same debate in several boxes: keep the fuller box once and point to it. Exegetical questions with no position need none; don’t send them to Garry unless they touch doctrine.
- **Decided by Garry (v4680):** “hyper-Calvinist” means only the denial of the free offer. The view that God works unbelief in the lost as he works faith in the elect is called “equal ultimacy” (positions.json “Those not chosen”; Romans 9:20–21).
- **Gospels done:** Matthew (37 edits), Mark (16), Luke (37), John (36). Findings: `matthew-mark-findings.md`, `luke-john-findings.md`. Repeat policy: each Gospel keeps one full box per debate, at its first place; later boxes give the view in two or three sentences and point to it. Police named at every divorce and abuse box. Next: group 4, Acts.
- **1–2 Corinthians and Galatians done:** 30, 17 and 6 edits. Findings: `cor-gal-findings.md`. Where the fullest box sits on the key text (2 Cor 12:11–12; Acts 13:38–39, 16:14–15), it stays the full box and earlier boxes point forward.
- **Acts done:** 78 edits, two non-debate boxes removed (16:13, 27:24–25). Findings: `acts-findings.md`. Full boxes: cessation 2:3–4, prophecy 2:17–18, justification 13:38–39, household baptism 16:14–15. Next: group 6 (findings in `eph-thess-findings.md`).
- **Ephesians to 2 Thessalonians done:** 53 edits (Eph 23, Phil 11, Col 4, 1 Thess 11, 2 Thess 4). Full rapture box: 1 Thess 4:17. Instruments decided by Garry (A): they may accompany the singing as an aid, and churches without them are not wrong (positions.json “Singing”; Eph 5:19–20).
- **1 Timothy to Jude, with Hebrews, done:** 67 edits. Full perseverance box: Hebrews 6:4–5. positions.json “Man of lawlessness”: “as first written” now applies to Westminster only (the 1689 was never revised). Next: group 8, Pentateuch.
- **Pentateuch done:** 93 edits (Gen 33, Ex 20, Lev 7, Num 8, Deut 25). Hub boxes: angel Gen 16:7–9; conquest Deut 7:1–2 (Garry’s war-report reading owned); Sabbath Ex 20:9–11; land Gen 17:4–8; regathering Lev 26:40–46; worship Deut 12:29–32; theonomy Lev 20:9–16. Pictures: no position on teaching pictures stated at Deut 5:8–10.
- **Joshua to Esther done:** 53 edits and one box removed (2 Kings 17:24–41). Hubs: land Joshua 1:4–5; lying to murderers Joshua 2:4–7; David’s throne 2 Samuel 7:16–17; exodus date 1 Kings 6:1–10; new revelation 1 Samuel 3:4–7. Dance (2 Samuel 6:14–15): not a pattern for gathered worship, not sin.
- **Job to Song done:** 65 edits (Job 9 and one paragraph removed, Psalms 44, Proverbs 10, Ecclesiastes 1, 2 Samuel 1). Song of Songs has no box. Hubs: cursing psalms Ps 69:22–28; instruments Ps 150 (and Eph 5:19–20); dance Ps 149:1–3; the rod Prov 13:24–25; Elihu Job 32:15–20.
- **The Twelve done:** 34 edits (46 boxes, 12 flagged). The studies have no boxes, so the scripture audit is complete apart from Isaiah to Daniel (edits in hand).
- **Isaiah to Daniel done:** 56 edits and two paragraphs removed. Hubs: land Jer 30:1–3 and Ezek 11:17–20; Zion Isa 60:1–3; Romans 11 Isa 59:19–21. Daniel 3 and 10 read the figure as the Son (“best read”), as positions.json does; Daniel 7 states the 1689 departure.
- **AUDIT COMPLETE (v4691):** every “Where Christians differ” box in the 66 books checked. Open with Garry: the tyrant “Others” wording in positions.json; (cursing psalms: entry added at Garry’s request, v4692).
