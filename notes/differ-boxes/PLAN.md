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
- Started 9 December 2026: pilot on Romans and Revelation.
