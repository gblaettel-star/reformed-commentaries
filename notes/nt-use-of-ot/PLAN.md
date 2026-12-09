# The New Testament’s use of the Old: plan and handover

**Goal (Garry’s):** a commentary that answers every essential question a serious reader brings to the text. This check takes every Old Testament quotation in the New Testament and makes sure the commentary explains it well **in both places**.

## Status
- **Matthew: done** (trial, December 2026, v4651). 66 quotations and central allusions; 45 already fine; 24 edits across Matthew and eight Old Testament books. Findings: `matthew-findings.md`.
- **Romans: done** (December 2026, v4653). 64 quotations and central allusions; 40 already fine; 30 edits across Romans and seven Old Testament books. Findings: `romans-findings.md`.
- **Hebrews: done** (December 2026, v4655). 50 quotations and central allusions; 33 already fine; 22 edits across Hebrews and five Old Testament books. Findings: `hebrews-findings.md`.
- **Acts: done** (December 2026, v4657). 44 quotations and central allusions; 37 already fine or nearly; 28 edits across Acts and seven Old Testament books. Findings: `acts-findings.md`.
- **Mark: done** (December 2026, v4659). 31 quotations and central allusions; 24 already fine; 9 edits in Mark, Deuteronomy and Isaiah. Findings: `mark-findings.md`.
- **Luke: done** (December 2026, v4661). 39 quotations and central allusions; 29 already fine; 17 edits in Luke, Isaiah and Genesis. Findings: `luke-findings.md`.
- **John: done** (December 2026, v4664). 25 quotations and central allusions; 18 already fine; 16 edits in John and four Old Testament books. The protected Romans 11 line at John 19:37–38 [7] was left untouched (a finder asked to adjust its emphasis; declined, as it already says the prophecy begins at the cross). Findings: `john-findings.md`.
- **1 and 2 Corinthians: done** (December 2026, v4666). 41 quotations and central allusions; 29 already fine; 16 edits in both letters and five Old Testament books. Findings: `corinthians-findings.md`.
- **Galatians and Ephesians: done** (December 2026, v4668). 25 quotations and central allusions; 16 already fine; 13 edits in both letters, Genesis and Isaiah. Findings: `galatians-ephesians-findings.md`.
- **1 Peter, James and 2 Peter: done** (December 2026, v4670). 31 quotations; 19 already fine; 16 edits in the three letters, Isaiah and Proverbs. Findings: `peter-james-findings.md`.
- **Philippians to Jude: done** (December 2026, v4672). 42 quotations and central allusions; 32 already fine; 15 edits. Findings: `letters-findings.md`.
- **Revelation: done** (December 2026, v4672). 30 central allusions; 19 already fine; 24 edits. “Root of David” (*rhiza*) now follows the lexicon (shoot, descendant), with “David’s Lord” resting on Matthew 22:41–45. Findings: `revelation-findings.md`.
- **The whole New Testament is done.** About 490 quotations and central allusions checked; 250 edits across the New Testament and the Old Testament notes they quote. Garry added one position on the way: “Psalm 22” (positions.json).
- **CLAUDE.md:** the “Checks already done” line was added with Garry’s agreement.

## The method (it worked; keep it)
1. **Find.** For each book, finder agents follow `finder.md`. They only read and write a findings file (in the session’s scratchpad). About 30 quotations per finder.
2. **Check the findings yourself** before writing. Finders sometimes overstate (see lessons).
3. **Write.** One writer agent per book (or per findings file) follows `writer.md` and writes one edit file per data file. Each must pass `python3 notes/tools/apply.py FILE --dry`, and `python3 notes/tools/quotecheck.py FILE`.
4. **Review every edit** with `python3 notes/tools/dump.py FILE`, fix anything weak, then publish:
   `TRAILER="<the session’s attribution lines>" notes/tools/pubq.sh "Title" "Description" FILE...`
   (pubq.sh pulls, applies, and runs publish.sh; if an edit fails it restores data/ and publishes nothing).
5. Garry has asked to be consulted only where a decision touches his positions or where you are unsure what he would want. Otherwise decide, and report briefly.

## Tools (`notes/tools/`)
- `show.py BOOK CH ['REF']`: a chapter’s entries, or one entry’s paragraphs in raw HTML.
- `verse.py book:ch:v`: the app’s ESV text of a verse.
- `apply.py FILE --dry`: check an edit file (without `--dry` it writes; pubq.sh does that).
- `quotecheck.py FILE`: checks every quotation in an edit file against the cited verse.
- `dump.py FILE`: prints an edit file as plain text for review.
- `pubq.sh`: publish edit files (see above).

## Lessons from the Matthew trial
- **The commonest gap** (about a third of quotations): the New Testament note says “fulfilled” without saying what the words meant first, so a careful reader cannot see why they fit Christ (Micah 5:2 spoken to a besieged Jerusalem; Psalm 118’s stone first the king; Psalm 22 first David’s lament).
- **Old Testament notes** often don’t mention the New Testament verse that quotes them. One or two sentences fix it.
- **Wording differences** readers notice (the Greek Old Testament, free blends, “Strike” becoming “I will strike”) need a sentence.
- **Finders overstate sometimes.** One called the Psalm 23:4 echo at Matthew 4:16 wrong; it is the same Hebrew word, so the echo is fair. Check before fixing.
- **Writers repeat themselves** across neighbouring entries (the same sentence at 27:43 and 27:46). Read the edits of one chapter together.
- **Psalm 22** is read throughout as David’s own lament, fulfilled in his greater Son (Garry’s position, now in positions.json, “Psalm 22”). Keep other psalm quotations in that line (the king’s words first, fulfilled in Christ) unless the psalm itself points beyond David (e.g. Psalm 110, which positions.json covers).
- Cost: two finders and one writer for Matthew, roughly 460,000 tokens in all.
- **Romans** (three finders, two writers, about 780,000 tokens): most gaps were wording (Paul quotes the Greek Old Testament, and the note did not say so) rather than first settings. Where a long chain of quotations (3:10–18) first described the psalmists’ enemies, one sentence on the whole chain did the job. Two writers can run at once if their Romans chapters and Old Testament verses don’t overlap; give each its own edits folder.
- **Hebrews** (two finders, two writers, about 720,000 tokens): one real error (the 1:6 textual note said the line is not in our English Bibles; the ESV has it at Deuteronomy 32:43), one note off the house line on Psalm 22 (2:12), the rest wording. Tell each writer which Old Testament chapters belong to the other, so they never edit the same entry.
- **Acts** (two finders, one writer, about 480,000 tokens): Psalm 16 in Peter’s Greek, Psalm 118’s king at 4:11 and Amos 5 at 7:42–43 were the real gaps. An entry’s short `note` field (above the commentary) is out of apply.py’s reach: fix it with a small `*.raw.py` file that replaces the exact text in the data file, and pubq.sh runs it.
- **Mark** (one finder, one writer, about 290,000 tokens): the gaps were where Mark had not caught up with Matthew’s new lines (Psalm 22 at 15:34, Psalm 118’s king at 11:9 and 12:10). For Luke and John, have the finder compare each shared quotation with the revised Matthew and Mark notes.

## Order for the remaining books (heaviest first; suggested finder splits)
10. **The rest:** Philippians, Colossians, 1–2 Thessalonians, 1–2 Timothy, Titus, Philemon, 1–3 John, Jude: one finder (few quotations; Jude’s Enoch is not Old Testament, but its note should say so).
11. **Revelation:** almost no formal quotations but hundreds of allusions. Use a special brief: only the central allusions (e.g. Daniel 7, Ezekiel 1, Zechariah 12:10, Isaiah 65), and check against positions.json on the millennium and the return.

The counts are rough. The finder counts properly.

## When done
Add a line to CLAUDE.md under “Checks already done”: “the New Testament’s use of the Old: every quotation explained in its first setting and in its New Testament use, in both notes.” Ask Garry first; CLAUDE.md is his file.
