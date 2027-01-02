# Reformed Commentaries app

Garry works on this app from two places: the MacBook Air, in
~/Documents/commentaries/unified, and the iPhone, through Claude Code sessions in the cloud.
Both sides publish straight to `main` on GitHub (gblaettel-star/reformed-commentaries), and GitHub Pages serves it.
These rules keep the two sides from mixing each other's work up.

## Working together from the Mac and the iPhone

1. **Start from the latest.** Run `git pull` before the first edit of a session.
   - Run it again before starting a new piece of work if the session has been open a while.
   - The SessionStart hook does this when a session opens in this folder.
2. **Publish each finished change promptly** with `./publish.sh <message-file>`.
   - Don't leave edits unpublished for hours: the other side can't see them, and they become the ones that clash.
3. **Always publish with publish.sh, never by hand.** It:
   - pulls what the other side published;
   - rebuilds the search index;
   - bumps the `sw.js` version and stamps the scripts from that latest state;
   - pushes, and retries if the other side published in the meantime.
   A hand-made commit skips this and causes duplicate version numbers.
4. **If publish.sh says the edits clash, stop and tell Garry.**
   - Nothing was published, and the edits are still in the working folder, unchanged.
   - Pull, look at what the other side changed in the same place, and redo the edit on top of it.
   - Never force-push, and never overwrite the other side's change to make the clash go away.
5. **Work on `main`.** Don't leave work on a side branch, because GitHub Pages only serves `main`.
6. **Generated files** (`search/`, the version in `sw.js`, and the `?v=` stamps in the pages) are made by publish.sh.
   Don't edit them by hand.

## Mac only: iCloud

The real folder is `~/Documents/commentaries/unified.nosync`, and `unified` is a shortcut to it.
- The `.nosync` ending keeps iCloud from syncing it or offloading its files. GitHub is the sync.
- The git store inside it is `.git.nosync`. `.git` is a one-line pointer to it.
- If a command ever hangs on an offloaded file, list them with `find . -flags +dataless`.
  - Replace each one with `git show HEAD:<file> > <file>.tmp`, then `mv` it over the original.

## Writing the commentary

**The writing guide is `notes/content-check.md`** (brought up to date 30 Dec 2026 with everything learned from ChatGPT’s reviews): read “The short version” before writing or checking a note. For German, `notes/de/STYLE.md` as well.

Garry's aim: the best commentary there is, explaining every verse clearly and in a way that can be defended.
Every note should draw its reading from the text, give the strongest other view fairly, and land clearly on what it holds and why.

**Scripture first (Garry, 2 January 2027).** What he wants above all is to understand the Bible in the way God intended it.
- The highest authority is Scripture alone. No confession, tradition or teacher stands beside it, Westminster and the 1689 included.
- In every note and study, first ask what the text most assuredly says: its words, its setting, the rest of the Old and New Testament, and then the background. Only then compare the confession.
- This is not a wooden, purely grammatical reading of single verses (Garry, 2 January 2027). Compare text with text: what Paul says in Galatians with what he says in Romans, and so on. The aim is to see how Paul thinks, how Jesus thinks, how God himself thinks, from the whole Bible. Let each text speak for itself first, and don't smooth over real differences.
- Reformed theology is his present understanding, not a limit. Challenge our own view as hard as the others. Never settle a question by "the Confession says so"; quote a confession as a witness, and give the Bible's reasons.
- Where the text leads elsewhere, follow the text, say so openly in the note ("here we differ from the 1689…"), and record it in positions.json. Bring such a case to Garry first, with the reasons on both sides.
- Every brief for ChatGPT opens with the same priority: use the section in `notes/de/CHATGPT-AUFTRAG.md`.

**Positions.** `data/positions.json` (Positions at a Glance, with "The full case" sections) is the authority on every contested question.
- Notes must agree with it. Only Garry changes a position: if a note seems to need one, ask him.
- Keep only this one positions page.
- The commentary is Reformed Baptist (1689 Confession). It openly differs from the 1689 in five places, and says so in the notes:
  - the covenant of Sinai, with its law (the Ten Commandments included), has given way as a whole to the new covenant; God's moral will has not changed and still binds us, as the law of Christ (1689 chapter 19; Garry, 2 January 2027). “Moral, civil and ceremonial” stays as a helpful summary that Scripture does not itself set out; nine of the ten are confirmed in substance in the New Testament;
  - the Sabbath is fulfilled in Christ, and the Lord's Day is a glad gift (1689 22.7–8);
  - the man of lawlessness is a final individual, not the Pope (1689 26.4);
  - immersion is “the norm”, not “necessary” (1689 29.4);
  - temptation is not sin, even when the pull comes from our own desire; sin is born when the heart welcomes it (James 1:14–15), so the "first motions" of 1689 6.5 are not called sin. The fallen nature itself is sin dwelling in us.
- Decisions Garry has made (also in positions.json):
  - Those not chosen are "left to act in their sin to their just condemnation" (1689 3.3), not Westminster 3.7's wording.
  - Immersion is "the norm", not "necessary".
  - Matthew 24:29–31 is Christ's visible return.
  - No position on teaching pictures of Christ.
  - Divorced elders: a past divorce does not by itself disqualify. A divorce on biblical grounds, or one before conversion, need not bar a man long proven faithful; a sinful divorce as a believer would.
  - Conquest: the judgments were real and Jericho happened as told; phrases like "left none remaining" are summaries in the style of ancient war reports.
  - Keep the Romans 11 lines in John 12, John 19 and Luke 20.

**House rules.**
- Quality first. Christ-exalting, plain, warm British English (honour, recognise), curly quotes, en dash in ranges.
- Bible quotations are ESV and exact: check them against the chapter `text` in the app's own data files. Cite the verse the words actually come from.
- Give other views their strongest case, as their best defenders would put it. Never a straw man.
- Never remove the Greek and Hebrew explanations. Word claims must follow the lexicons, with no meanings read off a word's parts (e.g. not *parakaleō* "coming alongside", not *ekklēsia* "called-out ones").
- Timothy Keller: name him where a thought is clearly his, as "Timothy Keller often pointed out that…" or a close variant ("as Timothy Keller often pointed out"). No quotations and no book titles; never credit him with a point he did not make. Don’t name him twice in one note.
- N. T. Wright may be named only as a holder of a view this commentary does not take (e.g. the New Perspective, AD 70 readings).
  Never quote or cite him in support of the commentary’s own position.
- Counselling: a pastor or biblical counsellor first, then a medical check.
- Abuse: tell people to report it to the police. Only one clear warning per chapter, at the verse where it belongs, and none in other chapters (rule 57 in `notes/content-check.md`; cut back in the whole Bible at Garry’s word, 30 Dec 2026).
- Meaning first: a note begins with what the words mean and look like when lived; only then, if needed, what they do not mean (rule 56).
- Meaning and application carry the note (rule 58). What it does not mean, other views and manuscript questions stay, but considerably shorter: together about a quarter of the note at most.
- Links must be discreet and work in every colour scheme.
- Add only facts you are sure of. No invented quotations.
- Give Garry honest opinions, and push back where warranted.

**Checks already done (December 2026):**
- every quotation checked against the verse it cites;
- dates, distances and recurring facts made consistent;
- an adversarial review of about 70 of the hardest passages;
- every Greek and Hebrew word claim checked against the lexicons.
- a coverage check of all 66 books: every chapter read verse by verse beside its notes, and every skipped or thinly explained verse filled.
- the New Testament’s use of the Old: every quotation explained in its first setting and in its New Testament use, in both notes.
- every “Where Christians differ” box checked against the positions, with the strongest other view and one full box per debate.
- a full review of the New Testament’s chapters: each one read afresh and corrected, and each German New Testament chapter and book introduction given two independent language passes.
- a content check of the whole New Testament (24 Dec 2026): every chapter read again only for statements that contradict the Bible text, our own notes or the positions; about 540 corrected in both languages. The typical slips, and how to look for them, are in `notes/content-check.md`; read it before writing or checking notes.

- a strict review of the whole Old Testament in English (finished 30 Dec 2026): every book read chapter by chapter, corrected by the rules in `notes/content-check.md` and made plainer. The German Old Testament still waits for Garry’s word.

**Review under way (from 25 Dec 2026):** each book is reviewed for its reasoning, checked by ChatGPT through Garry, and its German rewritten where weak by the ten rules in `notes/de/STYLE.md`. **`notes/review-progress.md` is the to-do list**: read it at the start of a session, and update it in the same publish as the work.

## The shelves of studies

Garry asked for the studies to be filed by what they are really about (24 Dec 2026). There are 14 shelves: `TOPIC_GROUPS` in index.html sets their order, and the order of the lines in `BOOKS` sets the order within a shelf.
God himself is on Knowing God; creation, man and sin have their own shelf, and so has Jesus Christ. A new study goes where its main subject belongs, beside its nearest neighbours.

## Kept for later

- `notes/dictionary-gaps.md`: words the commentary uses that the Theological Dictionary lacks or doesn't recognise. Garry wants to return to it.
- **Done: scholar-lens review of the whole Bible.** NT v4715–4730 (10 Dec 2026); OT v4744–4800 (15 Dec 2026). Method and the "Books done" table are in `notes/scholar-review/PLAN.md`, findings beside it.
- **Done: Timothy Keller lens on the New Testament** (v4802–4807, 15 Dec 2026): about 85 short additions, mostly in the commentary’s own voice. Rules, method and the "Books done" table are in `notes/keller-lens/PLAN.md`, findings beside it.
- **Backlog: "The Big Picture" boxes across the Bible.** Garry's idea (15 Dec 2026). The template is Acts 7: the chapter field `bigPicture`, shown as a shaded box under the title, with its own copy button. It holds a main point that builds to Christ, the movements of the chapter, why it is in Scripture, "For preaching" (application kept clearly apart from the text's own argument, in plain Bible words that suit a non-Calvinist congregation), and an "In one line" summary. Keep the existing Overview as well; the box is the short version and the Overview the deeper study (trim the Overview's opening later only if the overlap grows heavy). Settle the template with Garry after he has preached Acts 7, then go one book at a time, starting with what he is preaching or reading next. Draft from the existing overview and notes so the box agrees with them and with positions.json, check every ESV quotation, and let Garry look over each book before it is published.
- **Backlog: new studies to fill the library's gaps** (agreed with Garry, 17 Dec 2026). Each is now only a unit inside other studies, or missing. In this order:
  1. Contemporary False Teaching: Testing the Spirits in the 21st Century (prosperity gospel, progressive Christianity, God as life coach, universalism, hyper-grace, open theism, New Age and private "words") — done, v4839;
  2. Deconstruction (its own, more pastoral study: honest doubt, church hurt, finding the way back) — done, on the Growing in Christ shelf beside Doubt & Faith;
  3. Done (on the Salvation shelf): The New Perspective on Paul (where it came from, what it claims, point-by-point beside the Reformed view, what it gets right and where it falls short; not filed under false teaching, and N. T. Wright named only as a holder of the view);
  4. Done: The Life, Parables and Miracles of Jesus, on the Jesus Christ shelf (link to the parables and miracles units in Reading the New Testament Well, don't repeat them);
  5. Done, on the Jesus Christ shelf: The Resurrection of Jesus (the historical case, its meaning, our resurrection body);
  6. Not needed: world religions and cults are already covered, one unit each, in the Evangelism study (Jehovah’s Witnesses, Mormons, Jewish, Muslim, Hindu, Sikh and Buddhist friends);
  7. Done, on the Growing in Christ shelf (asked for by Garry, 30 Dec 2026): Grace, Effort and Holiness (Galatians 3:3 beside 1 Corinthians 15:10; adoption stays where it is, in From Death to Life unit 5 and God the Father unit 4);
  8. Done, on the Jesus Christ shelf: The Incarnation (an Advent study);
  9. Justice, race and the gospel;
  10. Done, on the Relationships shelf (asked for by Garry, 30 Dec 2026): Full of Grace and Truth (treating people with grace and holding to God’s standard; John 1:14 read from Exodus 34:6);
  smaller: the Christian year; a one-page "Christian doctrine in brief" linking all the studies.
- **Ideas Garry set aside for now** (17 Dec 2026): reading plans; personal highlights and notes. On 30 Dec 2026 he also turned down a short view of the notes (readers would miss the good content) and a welcome line on the home page. Audio stays off until a good voice is affordable (the free ones were too poor).
- **German translation** (agreed 19 Dec 2026: the New Testament book by book in canon order, then the Old Testament, then the studies; quality first). **The whole New Testament is in German** (Revelation finished 24 Dec 2026). The Old Testament is **on hold** at Garry’s word (24 Dec 2026) until he is satisfied with the quality of the New: don’t start it before he says so. Then it goes in canon order from Genesis, translated from the corrected English; translators follow `notes/de/STYLE.md`, Garry's style lessons, and from 1 Timothy on the method in `notes/de/TRANSLATE.md` (translate, German reader, last read), so that no later language rounds are needed. Exodus 12 and Psalm 17 (asked for by Garry, 25 Dec 2026) are single chapters (`DE_BOOKS` in index.html). `notes/tools/de_track.py status` lists German notes whose English has changed since translation; `todo` and `apply` bring them up to date. publish.sh writes `data/de/stale.json`, and the app shows a quiet notice on those German chapters.
- **Search by meaning** (semantic.js, semantic/, scripts/semantic_model.py, scripts/build_semantic.py): a small model (all-MiniLM-L6-v2) on the reader's phone. publish.sh refreshes the fingerprints of new or changed items; this needs numpy (on the Mac: `pip3 install numpy`), and without it the old fingerprints are kept and new items wait.
