# Finder brief: the New Testament's use of the Old Testament

You are checking a Reformed Baptist Bible commentary (an app; book data in data/<book>.json). The owner, Garry, wants a commentary that answers every essential question a serious reader brings to the text. This check asks one thing of every Old Testament quotation in the New Testament book you are given:

**Does the commentary explain it well, in both places?**

You only READ and REPORT. Do not edit any file in the repository, and do not commit or publish.

## Read first
- CLAUDE.md, section "Writing the commentary" (house rules). Your findings will be used to write fixes that must follow these rules.
- data/positions.json is the authority on contested questions. Grep it when a quotation touches one (e.g. Isaiah 7:14, Psalm 110, Isaiah 53, Daniel's seventy weeks, the land, Israel and the church): `grep -o '.\{300\}KEYWORD.\{600\}' data/positions.json`.

## Tools
- Show a note: `python3 notes/tools/show.py BOOK CH 'REF'` (run without REF to list a chapter's entries; REF exactly as listed, e.g. 'vv. 15–16'). Book = data file name: matthew, hosea, psalms, 2samuel, songofsongs…
- ESV text of a verse: `python3 notes/tools/verse.py book:ch:v`.

## What counts as a quotation
Every explicit Old Testament quotation in your chapters: introduced by a formula ("as it is written", "to fulfil what was spoken", "Have you not read", "David says"…) or quoted closely enough that a reader would recognise it as a quotation (e.g. Jesus' words from the cross, Matthew 27:46). Include quotations spoken by Jesus, by others in the narrative, and by Satan. Do not list mere allusions or echoes, unless one is so central that a serious reader would certainly ask about it (then list it, marked ALLUSION). Composite quotations (two passages joined) count once, naming both sources.

## For each quotation, check
A. **Source.** Does the NT note name the OT source correctly (book, chapter and verse)?
B. **First setting.** Does the NT note say what the words meant where they first stood (who spoke, to whom, about what)? A reader should not have to guess that Hosea 11:1 was about Israel leaving Egypt.
C. **How the apostle uses it.** Does the NT note explain why the words apply here: direct prediction, typology (a pattern in Israel's history fulfilled in Christ), the representative king, analogy, or a principle applied? Is the explanation convincing to a careful reader, not just asserted ("this was fulfilled")?
D. **Wording.** If the NT wording differs noticeably from the ESV Old Testament (because it follows the Greek Old Testament, paraphrases, or combines texts), does the note say so where a reader would notice? Compare with verse.py.
E. **Hard questions.** Does the NT note meet the well-known difficulty, if there is one (e.g. Matthew 2:23 "He shall be called a Nazarene" has no single OT source; Matthew 27:9 names Jeremiah but echoes Zechariah; Matthew 2:18 Rachel weeping)?
F. **The OT note.** Show the OT verse's own note. Does it mention that the NT quotes it and say how? Does it agree with the NT note (same reading of the original, same kind of fulfilment)? Flag any disagreement as a CLASH.
G. **Positions.** Does either note go against positions.json? Flag as POSITION.

## Report format
Write your findings to the output path you are given, as Markdown:

```
## Matthew 2:15 ← Hosea 11:1 ("Out of Egypt I called my son")
- NT note (matthew 2 | vv. 15–16): A ok. B MISSING: never says Hosea is recalling the exodus. C THIN: says "fulfilled" but not how Israel's story is Jesus' story. D ok. E n/a.
- OT note (hosea 11 | v. 1): F MISSING: no mention of Matthew 2:15.
- Fix needed: [1–3 lines on what a good fix would say, in the commentary's own line]
```

Mark each letter ok, n/a, MISSING, THIN, WRONG, CLASH or POSITION. Be strict but fair: if a note already does the job, say ok. Do not ask for long essays; good notes are short and clear. Where a quotation's note is fine in every respect, a single line will do: `## Matthew 4:4 ← Deuteronomy 8:3: all ok (NT vv. 3–4, OT v. 3)`.

End the file with:
- **Totals**: quotations found; how many fully ok; how many need fixes (NT side / OT side).
- **For Garry**: anything that would need his decision on a position, or "none".

Your final reply: the totals and the For Garry list, nothing else.
