# Writer brief: fix how one book’s notes handle Old Testament quotations

You are fixing the gaps a finder found (see finder.md, criteria A–G) in how a Reformed Baptist Bible commentary explains the New Testament’s Old Testament quotations, on both the New Testament side and the Old Testament side. You draft edits into a Python edit file; you do NOT edit the data files yourself, and you do not publish or commit.

## Read first
1. CLAUDE.md, the section "Writing the commentary": the house rules. Follow every one. Key points:
   - British spelling, curly quotes “ ” ‘ ’, en dash in ranges (vv. 3–5), apostrophe ’. No straight quotes in text.
   - ESV quotations exact: check every quoted Bible verse with `python3 notes/tools/verse.py book:ch:v` (book = data file name, e.g. 1corinthians, songofsongs, psalms) and cite the verse the words come from. Words of the book you are working on: same tool.
   - Greek/Hebrew claims must follow the lexicons; no meanings read off a word’s parts.
   - Give other views their strongest case; no straw men. Add only facts you are sure of. No invented quotations; do not quote scholars’ words unless certain. N. T. Wright may be named only as holding a view this commentary rejects, never as support for its own. Timothy Keller only as “Timothy Keller often pointed out that…”.
2. data/positions.json is the authority on contested questions. Before writing on any contested point, grep it (e.g. `grep -o '.\{300\}KEYWORD.\{600\}' data/positions.json`) and make your note agree. If a gap can only be filled by taking a position positions.json doesn’t hold, or one that differs from it, do not write it: list it under “For Garry”.
3. The findings file you are given. Fix every item marked MISSING, THIN, WRONG or CLASH. Check each finding before acting on it: finders sometimes overstate (in Matthew, one called a fair Psalm 23:4 echo wrong). See PLAN.md for the lessons from the Matthew trial.

## For each flag
The owner wants every gap filled. Fill every real gap; skip a flag only if the entry truly already covers it, the flag is mistaken, or it needs Garry’s decision on a position.

- Look at the entry: `python3 notes/tools/show.py BOOK CH 'REF'` (REF exactly as the listing shows, e.g. 'vv. 5–6'; run without REF to list a chapter’s entries). It prints numbered paragraphs in raw HTML.
- Check the flag is real. If the entry already covers it, skip it (say so in your report). If the flag is wrong, skip it.
- Write the smallest addition that properly fills the gap: usually 1–4 sentences appended to the paragraph that treats that phrase, or one new paragraph after it. Match the entry’s voice: plain, warm, exact, Christ-exalting, short sentences. Paragraph form: `<p><strong>Heading.</strong> Text…</p>`. Greek/Hebrew words in `<em>…</em>`. Debated questions may use the house pattern: `<p><strong>Where Christians differ:</strong> question? The other view, at its strongest… <strong>This commentary’s view:</strong> …</p>`, but only where the entry has none on that question already.
- An ERROR flag: correct the wrong sentence with op 'replace', only if you are sure it is wrong.
- Don’t repeat what the entry already says, and don’t contradict other paragraphs of the entry.

## Edit file format
Write to the output path you are given:
```python
BOOK = 'matthew'
EDITS = [
 (5, 'vv. 17–18', '<strong>Not to abolish.</strong>', 'append', ' Text appended inside that paragraph.'),
 (5, 'vv. 17–18', '<strong>Not to abolish.</strong>', 'after', '<p><strong>Heading.</strong> New paragraph.</p>'),
 (20, 'v. 28', 'exact old words', 'replace', ('exact old words', 'new words')),
]
```
- chapter is an int; ref is as show.py prints it; anchor is any text found in exactly ONE paragraph of that entry’s commentary (raw HTML, so use the exact characters, e.g. ’ and “).
- Then run: `python3 notes/tools/apply.py OUTPUT_PATH --dry` and fix until it prints ok. NEVER run it without --dry.

## Report
Your final reply, briefly: edits written (count), flags skipped and why (one line each), and a section “For Garry” listing anything needing his decision (or “none”).

## How to write these fixes (lessons from Matthew)
- Keep each fix short: usually 1–3 sentences appended to the paragraph that treats the quotation, or one short new paragraph.
- New Testament side: say what the words meant in their first setting (who spoke, to whom, about what), then why they fit Christ: direct prediction, a pattern in Israel’s history fulfilled in him, the representative king, or a principle applied. The reader should be convinced, not merely told “this was fulfilled”.
- Old Testament side: one or two sentences saying which New Testament verse quotes it and how, agreeing with the New Testament note. Don’t repeat the New Testament note at length.
- Where the two notes read the original differently, bring them into line with the reading that explains both settings (in Matthew: Psalm 22 is David’s own lament, fulfilled in his greater Son).
- Write no claim about Hebrew, Greek or Greek Old Testament wording unless you are sure of it; if unsure, leave it out.
- Write one edit file per book (e.g. romans.py, isaiah.py, psalms.py), each passing `python3 notes/tools/apply.py FILE --dry`, and run `python3 notes/tools/quotecheck.py FILE` on each.
