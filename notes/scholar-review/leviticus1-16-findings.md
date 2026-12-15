# Leviticus introduction and 1–16: scholar-lens review (Wenham / Sklar / Ross as lens; Milgrom for other views)

Edit files:
- /tmp/claude-0/s/678602637162/scratchpad/lens/lev1.py: 34 edit operations (32 changes), BOOK='leviticus'. Three are `intro_replace` on the book introduction (chapter key 0). Only the introduction and chapters 1–16 are touched.
- /tmp/claude-0/s/678602637162/scratchpad/lens/lev1.raw.py: 27 asserted replacements in the `title`, `theology`, `examples` and `note` fields of chapters 1–16. They only change straight quotes and apostrophes to curly ones and hyphens to en dashes in ranges (house style). No commentary is changed and nothing is deleted.

Test results:
- `apply.py --dry`: ok 34 edits for leviticus.
- `quotecheck.py`: 30 cited quotes checked, 0 suspect.
- Both files were applied to a scratch copy (/tmp/claude-0/s/678602637162/scratchpad/lens/simlev) in both orders. The JSON loads, and no straight quotes or hyphen ranges are left in the commentary, note, title, theology or examples fields of chapters 1–16. The parallel review's lev2.py was then run on the same copy and also passes (ok 35 edits), so the two can be applied in either order.
- ESV wording checked with verse.py: Leviticus 1:4; 4:6, 20, 26, 35; 5:5, 10; 6:2–3; 8:15; 10:17; 11:42; 12:6; 16:1–2, 16, 18, 21; 17:11; 20:24–26; Exodus 13:2, 12; 30:9; Numbers 5:6–7; 15:30; 18:15–16; Job 1:5; Psalm 40:6; Isaiah 53:6, 12; Ezekiel 9:2; Daniel 10:5; Luke 2:22–24; Acts 10:28; 27:9; Romans 3:25–26; 2 Corinthians 5:21; Hebrews 9:7–8, 13–14, 24, 28; 10:5, 8, 10; 13:11.

The repo was not touched. Chapters 17–27 were not touched (17:11, 20:24–26 and 16 cross-references are only cited).

No lens scholar is quoted or cited for the commentary’s own view. Newly named, each only as the holder of a view, and each certain from their published work:
- Introduction: Yehezkel Kaufmann and Jacob Milgrom (the priestly laws are earlier than the exile).
- 1:3–9 box: Jacob Milgrom (one hand marks ownership; two hands, 16:21, transfer).
- 4:1–12 box (new): Jacob Milgrom (the purification offering cleanses the sanctuary, not the offerer).
- 11:1–8 box: Gordon Wenham (Douglas’s reading extended: unclean, clean and sacrificial animals mirror the nations, Israel and the priests).

## The meaning of *kipper* (follow the lexicons, not the root)
- **Introduction.** “Atonement means the covering and cleansing of sin” read the meaning off a disputed root. It now says that *kipper* is God’s provision for sin and uncleanness: a life given as a ransom for a forfeited life (17:11), and a cleansing of what sin and death have defiled (16:16).
- **1:3–9, “What atonement means”.** The note now says the verb’s origin is debated (covering or wiping), and that its meaning is learned from use. In Leviticus it does two things: with guilt it is tied to *kopher*, a ransom (Exodus 30:12; 17:11); with defilement it means to purge (“purified the altar … to make atonement for it”, 8:15). Many sacrifices do both. This now agrees with 14:48–57, which already said *kipper* means to purge when the object is a house.
- Checked and kept: *kapporet* (16:11–14, “the place of covering or atonement”, both senses given), *olah*, *qorban*/*qarab*, *minchah*, *shelamim*, *azkarah*, *ishsheh* (all hedged or from usage).

## “Sin offering” or “purification offering”
- **4:1–12, a new box: whom does the sin offering cleanse?** Milgrom’s case is given at its strongest. The blood never touches the worshipper, only the altars and the veil’s front; on the Day of Atonement the things atoned for are the sanctuary’s parts (16:16–20); a mother after childbirth, who has done no wrong, must bring one (12:6). The landing: it does cleanse the sanctuary, and “purification offering” is a fair name, but the text says again and again “the priest shall make atonement for him for his sin, and he shall be forgiven” (4:26), and the priests eat it “that you may bear the iniquity of the congregation” (10:17). It deals with guilt as well as defilement, as Christ’s offering both cleanses the heavenly things (Hebrews 9:23) and bears “the sins of many” (Hebrews 9:28). This agrees with “Penal substitution” in positions.json (propitiation including expiation). The note above it now points to the box.
- **4:22–35.** One paragraph switched to “The purification offering”; it now says “sin offering”, as the rest of the commentary does (the ESV’s word), so the reader is not left with two names for one thing.

## The laying on of hands
- **1:3–9 box.** The ownership view was given as a bare clause. It now names Milgrom and gives its best evidence: the same single hand on the peace offering, where no sin is named (3:2), and the contrast with “both his hands” and a spoken confession on the Day of Atonement (16:21). The commentary’s view (identification and substitution) now answers it: a mere sign of ownership would hardly be tied so closely to “it shall be accepted for him to make atonement for him” (1:4), and the animal was plainly his already.
- **16:20–22.** Adds that only here does Leviticus say “both his hands” and say in words that the sins are put “on the head of the goat”, which ties the chapter back to the 1:3–9 box.

## Overconfident claims and word meanings
- **16:20–22, the three words for sin.** “Iniquities (the crookedness of the heart)” and “sins (failures and misses)” read meanings off roots (twisting; missing the mark). They now follow the lexicons: *‘awon* covers both the wrong done and the guilt it leaves; transgressions are rebellions, deliberate breaches of faith; “sins” is the commonest word for wrongdoing of every kind.
- **4:1–12, deliberate sin.** “The sacrifices covered sins of weakness; deliberate sin was cast on God’s mercy alone” was too simple. The guilt offering of 6:1–7 covers deliberate fraud and false oaths once confessed and repaid, and on the Day of Atonement Aaron confesses “all their transgressions” (16:21). What had no sacrifice was the high hand that “reviles the LORD” and will not turn back (Numbers 15:30). **6:1–7** now makes the same point from its side, with Numbers 5:7 (“he shall confess his sin that he has committed”).
- **1:14–17, the bird.** “The detail is almost tender” gave a sentimental reason the text does not give. The likeliest reason is practical: the bird is killed at the altar itself, its blood drained onto the altar’s side, where only a priest could stand. The kindness to the poor man is kept as the effect.
- **10:1–7, why Aaron may not mourn.** “There are two reasons” put the commentary’s inference (a public protest) on a level with the text’s own reason (“the anointing oil of the LORD is upon you”, v. 7). The inference is now marked “may”.
- **4:22–35, “if” and “when”.** The leader’s “when” is now “may be pointed”, with the note that the Hebrew word can mean no more than “in the case that”.
- **Introduction, the second goat.** “Like the second goat he carried his people’s sins away” now says the New Testament never names that goat, and grounds the picture in Isaiah 53:6.
- **15:1–12.** “Uncleanness passed by touch in a way holiness did not” clashed with 6:24–30, where the sin offering makes holy what touches it. Now “far more readily than holiness did”, with a pointer to 6:27.
- **12:6–8.** “A family brings a sin offering for a household that included the sinless Son … a purification law that had nothing in him to purify” blurred whose offering it was. It now says the offering was for Mary’s cleansing, not the child’s, and that the whole household came under the law with him.

## Other views at their strongest (the boxes)
- **11:1–8, why these animals?** Douglas’s view was given as “a symbolism of order”. It now gives the wholeness reading and Wenham’s development of it (the animal classes mirror the nations, Israel and the priests), with its strongest support from the text: separation from the peoples is the ground of separating clean from unclean (20:24–25), and Peter’s vision ends, “I should not call any person common or unclean” (Acts 10:28). The commentary’s landing (the death-and-life thread, with Israel’s separateness) is unchanged, and now grants what the symbolic reading gets right.
- **1:3–9 (hand) and 4:1–12 (purification offering):** above.
- Checked and left: 3:12–17 (blood; already points to Genesis 9:4–7, as the differ-box audit asked), 8:1–5 (priesthood; agrees with “Once for all” and “Priesthood of all believers”), 10:1–7 (regulative principle; already says “the two ordinances” and points to Deuteronomy 12:29–32, as the audit asked), 11:44–47 (food laws; agrees with “Food laws and customs”), 16:6–10 (Azazel; strong on both sides, and the note and box agree). Introduction’s three strands of the law agree with “The law”.

## New Testament use, explained in both settings
- **16:1–2, Hebrews 9:7–8, 24.** Hebrews’ reading of the chapter was missing: only the high priest, once a year, not without blood, and so “the Holy Spirit indicates that the way into the holy places is not yet opened”. Christ has entered “heaven itself”.
- **7:28–38, Hebrews 10:5–10 and Psalm 40.** Hebrews names the offerings of chapters 1–7 (“burnt offerings and sin offerings … offered according to the law”). In the psalm David sets obedience above the altar (“you have given me an open ear”); Hebrews follows the Greek (“a body have you prepared for me”): the obedience the offerings called for, Christ gave in his body, “once for all”.
- **16:11–14, Romans 3:25–26.** The *hilastērion* note now gives Paul’s own setting: God’s righteousness, “because in his divine forbearance he had passed over former sins”. The sacrifices of Leviticus rested on God’s patience; at the cross he dealt with those sins in full. This matches the introduction’s “Did the sacrifices really forgive?” and “Penal substitution”.
- **16:26–28, 2 Corinthians 5:21.** Now quoted, with the “sin offering” reading explained (the Greek of Leviticus 4 uses Paul’s word for the sin offering) and the plain sense preferred, as in the 2 Corinthians note.
- **12:6–8, Luke 2:22–24.** Luke joins two laws: the mother’s purification and the presenting of the firstborn (Luke 2:23; Exodus 13:2, 12). “Their purification” gathers the family into the mother’s rite; no redemption price is mentioned (Numbers 18:15–16), perhaps recalling Hannah and Samuel.
- **15:31–33, Hebrews 9:13–14.** The rites truly did “sanctify for the purification of the flesh”; Christ’s blood purifies the conscience.
- **16:29–31, Acts 27:9.** “The Fast” in Luke’s account of Paul’s voyage.
- **10:1–7, strange fire.** The same word “unauthorized” is used of forbidden incense (Exodus 30:9), and 16:1–2 suggests to some that Nadab and Abihu pressed further in than God allowed.
- **1:3–9, Job 1:5.** The burnt offering atones though no sin is named; Job offered it in case his children had sinned.
- Checked and kept: Hebrews 13:10–13 (4:1–12; 6:24–30; 8:14–21; 9:8–14; 16:26–28), Mark 1:40–44 and Luke 17:14 (13:45–46; 14:1–7), Mark 5:25–34 (6:24–30; 15:25–30), Mark 7:19 and Acts 10:15 (11:44–47), 1 Peter 1:15–16 (11:44–47; introduction), Hebrews 7:26–27 (6:14–23; 8:14–21; 9:1–14; 16:6–10), Hebrews 10:1–4, 11–12, 18 (4:22–35; 7:28–38; 16:32–34), Hebrews 9:12, 22–23, 26, Isaiah 53:10 (5:14–19; 7:1–10; 14:10–20), Ephesians 5:2, 1 Corinthians 5:6–8, 9:13–14.
- 16:3–5 also gains the other reading of the linen garments (the dress of heavenly figures, Ezekiel 9:2; Daniel 10:5), set beside the “servant” reading.
- 11:39–43: “goes on its belly” uses a word found only there and in Genesis 3:14.

## Introduction
- Authorship: the strongest form of the older-date view is now named (Kaufmann and Milgrom argued the priestly laws are pre-exilic). The landing (substance from Moses, debated) is unchanged.
- *Kipper* and the second goat: above.

## House style
- lev1.py fixes three hyphen ranges in the commentary (2:11–13, 3:1–5, 4:1–12).
- lev1.raw.py replaces straight quotes and apostrophes with curly ones, and hyphens in ranges with en dashes, in the title, theology, examples and note fields of chapters 1–16 (27 fields).

## Checked and left alone
- positions.json: penal substitution (1:3–9 box; 16 throughout), once for all and the priesthood (6:24–30; 8:1–5), the law’s three strands (introduction; 11:1–8; 11:44–47), food laws (11:44–47, matching “Food laws and customs”), worship (10:1–7), the covenant at Sinai (introduction: given in grace to a people already redeemed), the Sabbath (16:29–31 speaks only of the Day of Atonement’s rest; no change).
- Keller and Wright are not used in these chapters. Mary Douglas (11:44–47), Vivek Murthy’s 2023 advisory (13:45–46), Mishnah Yoma 8:9 (16:29–31) and Tyndale’s “scapegoat” (16:6–10) are accurate as given.
- Abuse (5:1–6: police first, then the church’s leaders) and counselling (6:1–7; 10:8–11: pastor or biblical counsellor, then a doctor) already follow the house rules.

## For Garry
- No position change is needed.
- The 4:1–12 box is new. The commentary already said the offering cleanses both sanctuary and worshipper, so the box only sets out Milgrom’s view and lands where the notes stand. Milgrom was Jewish, so the box says “many scholars, following … Jacob Milgrom”; many Christian commentators use his “purification offering” and his sanctuary reading in part. Drop the box if you would rather keep it as an “Uncertain wording” note.
- Several places now name Milgrom (three times), Kaufmann and Wenham as holders of views. Each name can be removed without changing the sentence’s sense if you prefer fewer names.
