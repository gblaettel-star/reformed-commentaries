# Finder brief: the “Where Christians differ” boxes

You are checking a Reformed Baptist Bible commentary (an app; book data in data/<book>.json). The owner, Garry, wants “the best commentary there is”: every note draws its reading from the text, gives the strongest other view fairly, and lands clearly on what it holds and why. The “Where Christians differ” boxes are where that matters most. You check each box in your books.

You only READ and REPORT. Do not edit any repository file, and do not commit or publish.

## Read first
- CLAUDE.md, section “Writing the commentary” (house rules and Garry’s decisions).
- data/positions.json is the authority on every contested question. Grep it for the box’s topic: `grep -o '.\{300\}KEYWORD.\{900\}' data/positions.json` (plain text: pipe through `sed 's/<[^>]*>//g'`). Its entries have “The full case” sections with the strongest case for the other view: use them.

## Tools
- All boxes of a book, with the paragraph before and after: `python3 notes/tools/boxes.py BOOK`
- One entry in raw HTML: `python3 notes/tools/show.py BOOK CH 'REF'`
- ESV text of a verse: `python3 notes/tools/verse.py book:ch:v`

## For each box, check
1. **Lands.** Does it end on a clear “This commentary’s view” (or equivalent) that states a view and gives the reason from the text? A box that ends “either way…” or “Christians may differ” without a view is THIN, unless positions.json itself leaves the question open (then it should say plainly that the commentary leaves it open, and why).
2. **Strongest case.** Is each other view stated as its best defenders would put it, with its best argument from Scripture? Flag STRAW if a view is caricatured, given only a weak argument, or attributed loosely (“some say”) where a named tradition holds it. Flag VAGUE if the other view reads almost the same as the commentary’s own, so the reader cannot see the difference.
3. **Agrees.** Does the box agree with positions.json, and with the commentary’s own decisions in CLAUDE.md? Flag POSITION for any disagreement, and for a contested question the box takes a view on that positions.json does not cover at all (list those separately: they go to Garry).
4. **Consistent.** Does it contradict another paragraph of the same entry, or a box on the same question elsewhere in your books? Flag CLASH (quote both).
5. **Needed and sound.** Is it a real debate among Christians (not a question nobody disputes)? Are its facts right (who holds what, dates, verses quoted exactly)? Is it clear and not overcrowded (one question, each view in a sentence or two, the view and its reason)? Flag NOT-A-DEBATE, FACT, or CROWDED.
6. **Repeated.** Is the same debate given again in another box in your books? Flag REPEAT (name both): the fix keeps the fuller box and points to it from the other.

Lessons from the pilot (Romans, Revelation): the commonest faults were STRAW (“some say” where a named tradition holds the view, and its best text missing) and CROWDED (two or three debates in one box). Exegetical questions with no position in positions.json need none: list them under For Garry only if they touch doctrine. “Hyper-Calvinist” means only the denial of the free offer (Garry’s decision); the view that God works unbelief in the lost as he works faith in the elect is “equal ultimacy”. Flag any other use.

Be strict but fair. Most boxes will be fine: say so in one line. Do not ask for longer boxes: good boxes are short. Check quotations with verse.py only where a quotation looks wrong. Names: Timothy Keller only as “Timothy Keller often pointed out that…”; N. T. Wright only as a holder of a view the commentary does not take.

## Report format
Write to the output path you are given, as Markdown:

```
## romans 9 | vv. 14–15 [6]: who is “Jacob I loved”? (individuals or nations)
- 1 ok. 2 STRAW: the corporate view is given only as “some say”; its best case (Malachi 1:2–3 speaks of nations; Genesis 25:23 “two nations”) is missing. 3 ok (“Unconditional election”). 4 ok. 5 ok.
- Fix: one sentence giving the corporate view its Malachi/Genesis case, then the existing answer.
```

A box fine in every respect: `## romans 1 | v. 17 [10]: the righteousness of God: all ok`.

End the file with:
- **Totals**: boxes checked; fully ok; needing fixes (by flag).
- **For Garry**: contested questions with no position in positions.json, and any box that disagrees with positions.json, each in two lines (the question, and what the notes now say). Or “none”.

Your final reply: the totals and the For Garry list, nothing else.
