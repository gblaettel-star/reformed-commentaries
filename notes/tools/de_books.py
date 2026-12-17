"""German Bible book names for the German commentary (Elberfelder 1905, Swiss spelling).
Each app book id: (full name used in prose, short form used in lists of parallels)."""
DE = {
 'genesis':('1. Mose','1Mo'),'exodus':('2. Mose','2Mo'),'leviticus':('3. Mose','3Mo'),'numbers':('4. Mose','4Mo'),
 'deuteronomy':('5. Mose','5Mo'),'joshua':('Josua','Jos'),'judges':('Richter','Ri'),'ruth':('Ruth','Rt'),
 '1samuel':('1. Samuel','1Sam'),'2samuel':('2. Samuel','2Sam'),'1kings':('1. Könige','1Kön'),'2kings':('2. Könige','2Kön'),
 '1chronicles':('1. Chronika','1Chr'),'2chronicles':('2. Chronika','2Chr'),'ezra':('Esra','Esr'),'nehemiah':('Nehemia','Neh'),
 'esther':('Esther','Est'),'job':('Hiob','Hi'),'psalms':('Psalm','Ps'),'proverbs':('Sprüche','Spr'),'ecclesiastes':('Prediger','Pred'),
 'songofsongs':('Hohelied','Hld'),'isaiah':('Jesaja','Jes'),'jeremiah':('Jeremia','Jer'),'lamentations':('Klagelieder','Klgl'),
 'ezekiel':('Hesekiel','Hes'),'daniel':('Daniel','Dan'),'hosea':('Hosea','Hos'),'joel':('Joel','Joel'),'amos':('Amos','Am'),
 'obadiah':('Obadja','Obd'),'jonah':('Jona','Jona'),'micah':('Micha','Mi'),'nahum':('Nahum','Nah'),'habakkuk':('Habakuk','Hab'),
 'zephaniah':('Zephanja','Zeph'),'haggai':('Haggai','Hag'),'zechariah':('Sacharja','Sach'),'malachi':('Maleachi','Mal'),
 'matthew':('Matthäus','Mt'),'mark':('Markus','Mk'),'luke':('Lukas','Lk'),'john':('Johannes','Joh'),'acts':('Apostelgeschichte','Apg'),
 'romans':('Römer','Röm'),'1corinthians':('1. Korinther','1Kor'),'2corinthians':('2. Korinther','2Kor'),'galatians':('Galater','Gal'),
 'ephesians':('Epheser','Eph'),'philippians':('Philipper','Phil'),'colossians':('Kolosser','Kol'),
 '1thessalonians':('1. Thessalonicher','1Thess'),'2thessalonians':('2. Thessalonicher','2Thess'),'1timothy':('1. Timotheus','1Tim'),
 '2timothy':('2. Timotheus','2Tim'),'titus':('Titus','Tit'),'philemon':('Philemon','Phlm'),'hebrews':('Hebräer','Hebr'),
 'james':('Jakobus','Jak'),'1peter':('1. Petrus','1Petr'),'2peter':('2. Petrus','2Petr'),'1john':('1. Johannes','1Joh'),
 '2john':('2. Johannes','2Joh'),'3john':('3. Johannes','3Joh'),'jude':('Judas','Jud'),'revelation':('Offenbarung','Offb'),
}
# Every way of writing a book name → id (full names, "Psalmen", the short forms, with or without the space after "1.")
ALIAS = {}
for bid, (full, short) in DE.items():
    for a in {full, full.replace('. ', '.'), full.replace('. ', ''), short, short.replace('1', '1. ').replace('2', '2. ').replace('3', '3. ')}:
        ALIAS[a.lower()] = bid
ALIAS['psalmen'] = 'psalms'
