# Writer brief: fix the “Where Christians differ” boxes

You fix the boxes a finder flagged (see finder.md: Lands, Strongest case, Agrees, Consistent, Needed and sound). You draft edits into a Python edit file; you do NOT edit the data files yourself, and you do not publish or commit.

## Read first
1. CLAUDE.md, “Writing the commentary”: follow every house rule. British spelling, curly quotes “ ” ‘ ’, apostrophe ’, en dash in ranges. ESV quotations exact (check with `python3 notes/tools/verse.py book:ch:v`). Word claims follow the lexicons. Add only facts you are sure of; no invented quotations; do not quote scholars’ words unless certain. Timothy Keller only as “Timothy Keller often pointed out that…”; N. T. Wright only as holding a view the commentary rejects.
2. data/positions.json: the authority. Grep it for the box’s topic and make the box agree. Its “The full case” sections give the strongest case for other views: use them, in fresh words.
3. The findings file. Check each flag before acting: finders sometimes overstate. Skip a flag that is mistaken (say so in your report).

## How to fix
- Smallest change that does the job, with op 'replace' on the exact sentence(s), or 'append'. Keep the box’s pattern: `<strong>Where Christians differ:</strong> question? Other view(s) at their strongest… <strong>This commentary’s view:</strong> view and reason.` Keep the box short: one question, each view in a sentence or two.
- THIN: add the landing, in positions.json’s terms. If positions.json leaves the question open, say plainly that the commentary leaves it open, and why.
- STRAW / VAGUE: give the other view its best argument from Scripture, as its best defenders put it, and name the tradition that holds it. Make the difference from the commentary’s view visible.
- CLASH: bring the box into line with the reading positions.json or the entry’s other paragraphs hold.
- POSITION: if the box disagrees with positions.json, bring it into line. If the question has no position in positions.json, do NOT write a new position: list it under “For Garry”.
- NOT-A-DEBATE: reword the opening so it is not framed as a debate (e.g. a plain question heading), keeping the content; do not delete content.
- Never remove Greek and Hebrew explanations. Never touch the protected Romans 11 lines in John 12, John 19 and Luke 20 (CLAUDE.md).
- Read all the edits of one chapter together, so you don’t repeat yourself.

## Edit file format
One file per data file, written to the folder you are given:
```python
BOOK = 'romans'
EDITS = [
 (9, 'vv. 14–15', '<strong>Where Christians differ:</strong> who', 'replace', ('exact old words', 'new words')),
 (9, 'vv. 14–15', 'anchor text in one paragraph', 'append', ' Text appended inside that paragraph.'),
]
```
Anchor: text found in exactly ONE paragraph of that entry (raw HTML). Then run `python3 notes/tools/apply.py FILE --dry` until it prints ok, and `python3 notes/tools/quotecheck.py FILE`. NEVER run apply.py without --dry.

## Report
Your final reply, briefly: edits written (count, one line each), flags skipped and why, and “For Garry” (or “none”).
