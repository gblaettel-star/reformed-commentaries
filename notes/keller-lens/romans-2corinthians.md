# k6: Keller lens on Romans, 1 Corinthians, 2 Corinthians

These three books are already full of Keller-style thinking in the commentary's own voice: idols as good things made ultimate, the elder brother (Rom 4:5), religious and irreligious self-salvation (1 Cor 13:3; 2 Cor 11:22), "accepted, therefore obey" (Rom 7, Rom 10:3–4, 1 Cor, 2 Cor 5:21), the courtroom of approval with Charles Taylor (1 Cor 4:3–4), Sandel on merit (1 Cor 4:7), comparison (2 Cor 10:12), the fish and water (Rom 6:15–16), and Augustine on love as weight (2 Cor 5:14–15). So I added only 12 short passages, each from an angle not yet in the note it joins, and left out every place where the note already made the point.

## Additions (12)

| Ref | Theme | Gist | Keller named? |
|---|---|---|---|
| Rom 2:1–2 (“The very same things”) | secular moralism | An age that prides itself on not judging is full of fierce verdicts, and they come with no forgiveness. Everyone has a law, and no one keeps even his own. | no |
| Rom 5:8 (“While we were still sinners”) | more sinful / more loved | The gospel says at once that we are more sinful than we dared believe and more loved than we dared hope. Each half needs the other. | **yes** |
| Rom 6:21–22 (“The honest inventory”) | idols disappoint | Good things made into gods: withheld, they torment; granted, they disappoint. | no |
| Rom 11:36 (“From him, through him, to him”) | God as a means | A God who exists to serve our plans is an idol with the right name on it. | no |
| Rom 12:1–2 (“A living sacrifice”) | everyone sacrifices to something | Career, body and reputation all take our lives. Only God's altar gives back what is laid on it, made whole. | no |
| Rom 14:1–2 (“What are the disputable matters today?”) | distinctives as righteousness | When schooling, a Bible translation or wine becomes a badge, it is doing the work only Christ's righteousness should do. Test: can you enjoy a believer who decided the other way? | no |
| 1 Cor 8:3 (“I feel I understand so little”) | fully known and loved | Loved but not known is thin; known but not loved is our dread; known to the bottom and loved anyway is found only in God. | no |
| 1 Cor 13:5 (“It is not irritable”) | anger as an idol detector | When you snap, ask what was being threatened: it often names something you love more than the person in front of you. | no |
| 1 Cor 15:58 (“What counts as the work of the Lord?”) | work and the new creation | Tolkien's *Leaf by Niggle*: the unfinished leaf, and the Tree found whole beyond death. Nothing done in the Lord is lost. | no |
| 2 Cor 4:5 (“For Jesus’ sake”) | humble and bold | Only the gospel makes a person humble and bold at once, because his standing is not at stake. | no |
| 2 Cor 8:9 (“Why Paul does not need to command”) | money dethroned | Christ's poverty dethrones money as the quiet saviour, so a person whose treasure is safe can open his hand. | no |
| 2 Cor 12:9 (“Made perfect in weakness”) | weakness and strength | Nietzsche scorned Christianity for siding with the weak, and he read that much correctly. The age of resilience hides its cracks; Christ's strength rests on them. | no |

## Fixes to existing Keller lines

| Ref | Problem | Fix |
|---|---|---|
| 1 Cor 9:15–23 section, `theology` field | "Keller’s ministry in Manhattan was one long application of it…" is not in the house form | Changed to "Timothy Keller often pointed out that this is what it rightly means in a city such as Manhattan, where he served: learning to speak the language…" (in k6.raw.py) |
| 2 Cor 1:9 (“How do I learn to rely on God…”) | cites a Keller book title, *Walking with God through Pain and Suffering* | Book title removed; the sentence now ends "…by taking it away." |

The other six existing Keller lines (Rom 1:16, 8:12–13, 12:19–20; 1 Cor 7:32–33, 10:7, 15:53–54) meet the rule.
- Rom 12:19–20 credits Miroslav Volf.
- 1 Cor 15:53–54 quotes Tolkien's Sam Gamgee, not Keller.

## Files
- k6_romans.py (6 edits), k6_1corinthians.py (3), k6_2corinthians.py (3 additions and 1 fix), k6.raw.py (the 1 Cor 9 theology fix; run it from the repository root).
- All pass apply.py --dry and quotecheck.py. The additions quote no ESV text.
- Tested on a scratch copy (k6/). The JSON loads, and only the 14 intended fields changed.

## For Garry
- 1 Cor 15:58's Tolkien story sits two entries after 15:53–54, which already uses Tolkien (Sam's “Is everything sad going to come untrue?”) with Keller's name. The two serve different points. If two Tolkien illustrations so close together feel like too much, drop the 15:58 one.
- 1 Cor 8:3 restates Keller's well-known "fully known and truly loved" idea in the commentary's own words, without naming him. Name him there if you would rather credit it.
- Romans and the Corinthian letters were already saturated, so I wrote 12 additions, not 18.
