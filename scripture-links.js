// scripture-links.js — shared Scripture -> ESV.org linkifier.
// Extracted verbatim from the commentary (index.html) so the study pages
// (dictionary, creeds, councils, figures, heresies, philosophers, prayer,
// solas) link references exactly the way the commentary does.
//
// Usage:  linkifyScripture(rootElement, curBook, curChapter)
//   curBook/curChapter may be null on non-Bible pages; full refs such as
//   "Eph 1:8-9" resolve on their own.
// Reading text size (set from the app's "Aa" panel; stored per device).
// Scales the page's <main> only, so headers and buttons keep their size.
(function(){
  var v = 1.2;   // the normal size
  try { v = parseFloat(localStorage.getItem('text-scale')) || 1.2; } catch (e) {}
  document.documentElement.style.setProperty('--ts', v);
  var st = document.createElement('style');
  // iPhone Safari otherwise "autosizes" text on its own, which fights the zoom below:
  // the reading text then barely grows while pop-ups (sized directly) grow in full.
  st.textContent = 'main,.intro-banner,.page-scope{zoom:var(--ts,1)}html{touch-action:manipulation;-webkit-text-size-adjust:100%;text-size-adjust:100%}';
  // On phones the side margins of the zoomed areas stay the same width at every text size
  // (the zoom would otherwise widen them too), so large text keeps more words to a line.
  st.textContent += '@media(max-width:640px){[data-tsm]{padding-left:calc(var(--tsl) / max(var(--ts,1),1))!important;padding-right:calc(var(--tsr) / max(var(--ts,1),1))!important}}';
  // Easier tapping: small controls get a larger invisible touch area (their look is unchanged),
  // and the filter chips on the study pages grow with the text size, up to 150%.
  // Long words break with a hyphen (British rules, from lang="en-GB") rather than
  // leaving big gaps at the ends of lines on a phone. Greek, Hebrew and other
  // italic words, and links, are never split.
  st.textContent += 'main p,main li,main dd{-webkit-hyphens:auto;hyphens:auto;hyphenate-limit-chars:7 3 3;-webkit-hyphenate-limit-before:3;-webkit-hyphenate-limit-after:3;-webkit-hyphenate-limit-lines:2}'
    + 'main p *,main li *,main dd *{-webkit-hyphens:manual;hyphens:manual}';
  st.textContent += '.home-link,.vjump-close,.gl-close{position:relative}'
    + '.home-link::after,.vjump-close::after,.gl-close::after{content:"";position:absolute;inset:-8px}'
    + '.filter-btn,.theme-btn,.month-chip{zoom:min(var(--ts,1),1.5);min-height:1.9rem}'
    + '.index-toggle,.term-index-toggle{min-height:44px}'
    + '.copy-btn::after,.refbm-btn::after{content:"";position:absolute;inset:-9px}'
    + '#ts-range{height:2.75rem}';
  (document.head || document.documentElement).appendChild(st);
  function keepMargins() {
    document.querySelectorAll('main,.intro-banner,.page-scope').forEach(function (e) {
      if (e.hasAttribute('data-tsm')) return;
      var s = getComputedStyle(e);   // the page's own padding, before the rule above applies
      e.style.setProperty('--tsl', s.paddingLeft);
      e.style.setProperty('--tsr', s.paddingRight);
      e.setAttribute('data-tsm', '');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', keepMargins);
  else keepMargins();
})();

var ESV_BOOKS = (function(){
  var defs = [
    ['Genesis','genesis gen ge gn'],['Exodus','exodus exod exo ex'],
    ['Leviticus','leviticus lev lv'],['Numbers','numbers num nm nu'],
    ['Deuteronomy','deuteronomy deut deu dt'],['Joshua','joshua josh jos'],
    ['Judges','judges judg jdg jgs'],['Ruth','ruth rth ru'],
    ['1 Samuel','1samuel 1sam 1sa 1sm'],['2 Samuel','2samuel 2sam 2sa 2sm'],
    ['1 Kings','1kings 1kgs 1kin 1ki'],['2 Kings','2kings 2kgs 2kin 2ki'],
    ['1 Chronicles','1chronicles 1chron 1chr 1ch'],['2 Chronicles','2chronicles 2chron 2chr 2ch'],
    ['Ezra','ezra ezr'],['Nehemiah','nehemiah neh'],['Esther','esther esth est'],
    ['Job','job jb'],['Psalms','psalms psalm psa pss ps'],
    ['Proverbs','proverbs prov prv pro pr'],['Ecclesiastes','ecclesiastes eccles eccl ecc'],
    ['Song of Solomon','songofsolomon songofsongs song sos ss'],['Isaiah','isaiah isa is'],
    ['Jeremiah','jeremiah jer'],['Lamentations','lamentations lam'],
    ['Ezekiel','ezekiel ezek eze ezk'],['Daniel','daniel dan dn'],
    ['Hosea','hosea hos'],['Joel','joel joe jl'],['Amos','amos amo'],
    ['Obadiah','obadiah obad oba ob'],['Jonah','jonah jon jnh'],['Micah','micah mic'],
    ['Nahum','nahum nah'],['Habakkuk','habakkuk hab'],['Zephaniah','zephaniah zeph zep'],
    ['Haggai','haggai hag'],['Zechariah','zechariah zech zec'],['Malachi','malachi mal'],
    ['Matthew','matthew matt mat mt'],['Mark','mark mrk mar mk'],['Luke','luke luk lk'],
    ['John','john jhn joh jn'],['Acts','acts act'],['Romans','romans rom rm ro'],
    ['1 Corinthians','1corinthians 1cor 1co'],['2 Corinthians','2corinthians 2cor 2co'],
    ['Galatians','galatians gal'],['Ephesians','ephesians eph'],
    ['Philippians','philippians phil php pp'],['Colossians','colossians col'],
    ['1 Thessalonians','1thessalonians 1thess 1thes 1th'],['2 Thessalonians','2thessalonians 2thess 2thes 2th'],
    ['1 Timothy','1timothy 1tim 1ti 1tm'],['2 Timothy','2timothy 2tim 2ti 2tm'],
    ['Titus','titus tit'],['Philemon','philemon philem phlm phm'],
    ['Hebrews','hebrews heb'],['James','james jas jm'],
    ['1 Peter','1peter 1pet 1pe 1pt'],['2 Peter','2peter 2pet 2pe 2pt'],
    ['1 John','1john 1jn 1jhn 1jo'],['2 John','2john 2jn 2jhn 2jo'],['3 John','3john 3jn 3jhn 3jo'],
    ['Jude','jude jud jde'],['Revelation','revelation rev rv re']
  ];
  var map = {};
  defs.forEach(function(d){ d[1].split(' ').forEach(function(a){ map[a] = d[0]; }); });
  return map;
})();

// Scan rendered text and wrap Scripture references as links to the full chapter
// on ESV.org (new tab). Handles four forms:
//   1) Full:         "Isa 43:25", "Rom. 8:23-25", "1 Cor. 15:3"
//   2) Series/cont.: "Acts 6:7; 12:24; 19:20"  (later refs inherit the book)
//   3) Bare ch:v:    "1:15"                     (resolved to the book in view)
//   4) Verse words:  "v. 15", "vv. 15-17"       (resolved to book + current chapter)
// Verse-word form is matched BEFORE the book form so "v. 3" (with a space) is not
// mistaken for a book named "v".  curBook = canonical ESV name of the book in view
// (or null on non-Bible entries); curChapter = current chapter as a string (or null).
// Typewriter quotes in text become book quotes: "word" -> “word”, don't -> don’t.
// Decided from the characters either side, carried across inline tags (<em> etc.)
// and reset at each block, so “<em>Mimētai</em>” pairs up correctly.
function smartQuotes(root){
  if (!root || !document.createTreeWalker) return;
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE)$/, BLOCK = /^(P|DIV|LI|H[1-6]|TD|TH|SUMMARY|BLOCKQUOTE|SECTION|ARTICLE|MAIN|BODY|DETAILS|DD|DT|FIGCAPTION)$/;
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function(n){
      for (var p = n.parentNode; p && p !== root; p = p.parentNode) if (SKIP.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  if (!nodes.some(function(n){ return /["']/.test(n.nodeValue); })) return;
  function block(n){ for (var p = n.parentNode; p; p = p.parentNode) if (BLOCK.test(p.nodeName)) return p; return null; }
  var word = /[\p{L}\p{N}]/u, opener = /[\s(\[{\u2014\u2013\/\u201C\u2018-]/, prev = ' ', prevBlock = null;
  for (var i = 0; i < nodes.length; i++){
    var n = nodes[i], s = n.nodeValue, b = block(n);
    if (b !== prevBlock) { prev = ' '; prevBlock = b; }
    if (/["']/.test(s)) {
      var nextText = '';
      for (var j = i + 1; j < nodes.length && !nextText; j++) if (block(nodes[j]) === b) nextText = nodes[j].nodeValue; else break;
      var out = '';
      for (var k = 0; k < s.length; k++){
        var c = s[k], before = k ? out[out.length - 1] : prev, after = k + 1 < s.length ? s[k + 1] : (nextText[0] || ' ');
        if (c === '"') c = (opener.test(before) && !/\s/.test(after)) ? '\u201C' : '\u201D';
        else if (c === "'") c = (word.test(before) && word.test(after)) ? '\u2019' : (opener.test(before) && word.test(after)) ? '\u2018' : '\u2019';
        out += c;
      }
      if (out !== s) n.nodeValue = out;
      s = out;
    }
    if (s.length) prev = s[s.length - 1];
  }
}

// "Westminster 24.5", "Westminster Confession 21.7–8", "WCF 1.6, 1.10", "(Confession 24.5–6)",
// "the Westminster Confession, chapter 18" -> links to that place in westminster.html.
// A series runs on: "Westminster 1.4–5, 8" links 1.4 and 1.8; "Westminster 9.3; 10.2" both.
function linkifyWestminster(root){
  if (!root || !document.createTreeWalker) return;
  var head = /\b(1689(?:[\s ]+London[\s ]+Baptist)?(?:[\s ]+Confession(?:[\s ]+of[\s ]+Faith)?)?|Westminster(?:[\s ]+Confession(?:[\s ]+of[\s ]+Faith)?|[\s ]+position)?|WCF|Confession)(,?[\s ]+[Cc]hapter[\s ]+|[\s ]+Ch\.[\s ]*|[\s ]+\(?)(\d{1,2}|[IVX]{1,6}(?=\.\d|[^A-Za-z]|$))(?:\.(\d{1,2}))?(?:[–-]\d{1,2})?(?![\d:.]\d)/g;
  var more = /^((?:[\s ]*[,;]|[\s ]+and)[\s ]*)(\d{1,2})(?:\.(\d{1,2}))?(?:[–-]\d{1,2})?(?![\d:]|\.\d|[\s ]*[A-Za-z])/;
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function(n){
      if (!/(Westminster|WCF|Confession|1689)[\s\S]*\d/.test(n.nodeValue || '')) return NodeFilter.FILTER_REJECT;
      for (var p = n.parentNode; p && p !== root; p = p.parentNode){
        if (p.nodeName === 'A') return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  if (!nodes.length) return;
  if (!document.getElementById('wcf-link-style')){
    var st = document.createElement('style'); st.id = 'wcf-link-style';
    st.textContent = 'a.wcf-link{color:inherit;text-decoration:underline solid;text-decoration-thickness:1px;text-underline-offset:.28em;text-decoration-color:rgba(128,128,128,.2);text-decoration-color:color-mix(in srgb,currentColor 15%,transparent);border-bottom:none}a.wcf-link:hover{text-decoration-color:color-mix(in srgb,currentColor 60%,transparent)}';
    (document.head || document.documentElement).appendChild(st);
  }
  function roman(r){
    var v = {I:1, V:5, X:10}, n = 0;
    for (var i = 0; i < r.length; i++) n += v[r[i]] < (v[r[i + 1]] || 0) ? -v[r[i]] : v[r[i]];
    return n;
  }
  var lbc = false;   // the place being linked is in the 1689 Confession, not Westminster
  function mk(label, ch, sec){
    var a = document.createElement('a');
    a.href = (lbc ? 'confession1689.html#lbc-' : 'westminster.html#wcf-') + ch + (sec ? '-' + sec : '');
    a.className = 'wcf-link';
    a.textContent = label;
    return a;
  }
  nodes.forEach(function(node){
    var text = node.nodeValue, m, last = 0, frag = null;
    head.lastIndex = 0;
    while ((m = head.exec(text))){
      lbc = /^1689/.test(m[1]);
      // a bare "1689 22" is a place only after "; " or "(" ("Westminster 32.1; 1689 31"); elsewhere it may be a year running on
      if (lbc && m[1] === '1689' && !m[4] && !/[;(][\s\u00a0]*$/.test(text.slice(0, m.index))) continue;
      var ch = /^\d/.test(m[3]) ? +m[3] : roman(m[3]);
      if (/\($/.test(m[2]) && !m[4]) continue;   // "Westminster (1646)" is a date, not a place
      if (ch < 1 || ch > (lbc ? 32 : 33)) continue;
      if (m[1] === 'Confession'){
        // bare "Confession 24.5" only where no other name comes before it ("Belgic Confession 29")
        if (!m[4] || /[A-Za-z][\s ]*$/.test(text.slice(0, m.index))) continue;
      }
      if (!frag) frag = document.createDocumentFragment();
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      if (/\($/.test(m[2])){                     // "Westminster Confession (18.2)": link the number
        frag.appendChild(document.createTextNode(m[1] + m[2]));
        frag.appendChild(mk(m[0].slice(m[1].length + m[2].length), ch, m[4]));
      } else frag.appendChild(mk(m[0], ch, m[4]));
      var pos = m.index + m[0].length, hasSec = !!m[4], r;
      while ((r = more.exec(text.slice(pos)))){
        var c2 = r[3] ? +r[2] : (hasSec ? ch : +r[2]);
        var s2 = r[3] ? r[3] : (hasSec ? r[2] : null);
        if (c2 < 1 || c2 > (lbc ? 32 : 33)) break;
        frag.appendChild(document.createTextNode(r[1]));
        frag.appendChild(mk(r[0].slice(r[1].length), c2, s2));
        ch = c2; hasSec = !!s2;
        pos += r[0].length;
      }
      last = pos; head.lastIndex = pos;
    }
    if (frag){
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    }
  });
}

// Books that are not in our Bible ("Sirach 48:1", "Mishnah, Sotah 9:15"): their numbers are not links.
var NOT_BIBLE = /(?:Krieg|War|Antiquities|Altertümer|Salomos|Sirach|Maccabees|Makkabäer|Baruch|Tobit|Judith|Wisdom|Wisdom of Solomon|Weisheit|Esdras|4 Ezra|4\. Esra|Enoch|Henoch|Jubilees|Jubiläen|Didache|Clement|Clemens|Barnabas|Barnabasbrief|Rabbah|Sanhedrin|Pesa[ck]?him|Avot|S[ck]?habbat|Berak?c?hot|Yoma|Joma|Gittin|Middot|Sotah?|Shekalim|Schekalim|Sukkah?|Makkot|Taanit|Kelim|Shebiith|Yevamot|Yadayim|Eduyot|Tamid|Hagigah|Batra|Nedarim|Ketubot|Qur[’'ʾ]?an|Koran|Sure|Surah?)[\s\u00A0](?:[\d:,–-]+;[\s\u00A0])*$/;
// "<a>Isaiah</a> 8:12": the prophet's name is itself a link, so the number stands alone in its own piece of text.
function bookInLinkBefore(node, before, look){
  if (!/^[\s\u00A0]$/.test(before)) return null;
  var p = node.previousSibling;
  return p && p.nodeName === 'A' && !/scripture-link/.test(p.className) ? look((p.textContent || '').trim()) || null : null;
}
function linkifyScripture(root, curBook, curChapter){
  if (!root || !document.createTreeWalker) return;
  try { smartQuotes(root); } catch (e) {}
  try { linkifyWestminster(root); } catch (e) {}
  var SP = '[\\s\\u00A0]';
  // After "3:6": "–8", ", 14", or a range into another chapter ("20:5–21:18"). Not the start of the next
  // reference: in "12:3, 18:18" and "7:15, 1 Timothy 4:4" the number after the comma belongs to that.
  var MORE = '(?:[-–]' + SP + '?\\d+(?!\\d|:\\d)|,' + SP + '?(?![1-3]' + SP + '[A-Z])\\d+(?!\\d|:\\d))*';
  var re = new RegExp(
    '\\b(vv?\\.|verses?)' + SP + '*(\\d+' + MORE + ')' +                                     // 1,2: verse words
    '|\\b((?:[1-3]|(?:First|Second|Third)(?=' + SP + '(?:Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy|Peter|John)\\b))?' + SP + '?[A-Za-z][A-Za-z.]{1,})' + SP + '+(\\d+(?:[:.]\\d+(?:[-–]\\d+:\\d+|' + MORE + ')|[-–]\\d+(?!\\d|:\\d))?)' + // 3,4: Book ch(:v)
    '|(\\d{1,3}:\\d{1,3}(?:[-–]\\d+:\\d+|' + MORE + '))',                                                       // 5: bare ch:v
    'g');
  var sepOnly = /^(?:[\s\u00A0;,–—-]*|[\s\u00A0]*(?:and|or|to|with)[\s\u00A0]*)$/;   // "Isaiah 42:6 and 49:6": both Isaiah
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function(n){
      if (!/\d/.test(n.nodeValue || '')) return NodeFilter.FILTER_REJECT;
      for (var p = n.parentNode; p && p !== root; p = p.parentNode){
        if (p.nodeName === 'A') return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);

  function mkLink(label, canon, cv){
    cv = cv.replace(/\./g, ':').replace(/–/g, '-').replace(/[\s ]/g, '');
    cv = cv.replace(/^(\d+:\d+)-\d+:\d+$/, '$1');   // "20:5–21:18" opens at 20:5
    var a = document.createElement('a');
    a.href = 'https://www.esv.org/' + canon.replace(/ /g, '+') + '+' + cv + '/';
    a.target = '_blank'; a.rel = 'noopener'; a.className = 'scripture-link';
    a.textContent = label;
    return a;
  }

  nodes.forEach(function(node){
    var text = node.nodeValue, m, last = 0, frag = null;
    var activeBook = null, prevEnd = -1;   // per-node citation-series state
    re.lastIndex = 0;
    while ((m = re.exec(text))){
      var start = m.index, end = start + m[0].length;
      var canon = null, cv = null;
      if (m[1]){                                   // "v./vv./verse(s) N" -> book + chapter
        if (!curBook || !curChapter) continue;
        canon = curBook; cv = curChapter + ':' + m[2];
        activeBook = curBook;
      } else if (m[3]){                            // Full "Book ch:v"
        // Book names are capitalised; a lower-case word is ordinary prose ("that is 6:19"
        // means this book's 6:19, not Isaiah), so it is skipped and "6:19" read as bare.
        canon = /^[\s\u00A0]*[a-z]/.test(m[3]) ? null : ESV_BOOKS[m[3].toLowerCase().replace(/[.\s\u00A0]/g, '').replace(/^first/, '1').replace(/^second/, '2').replace(/^third/, '3')];
        if (!canon){ re.lastIndex = start + m[3].length; continue; } // unknown word ("cf.", "see"): rewind so a trailing "1 Cor" isn't eaten
        cv = m[4];
        activeBook = canon;
      } else if (m[5]){                            // bare "ch:v"
        var before = start > 0 ? text.charAt(start - 1) : '';
        if (/[\d:]/.test(before)) continue;        // part of a larger number
        if (NOT_BIBLE.test(text.slice(0, start))) continue;
        if (/^[\s ]?[ap]\.?m\b/i.test(text.slice(end, end + 5))) continue; // clock time
        var inSeries = prevEnd >= 0 && activeBook && sepOnly.test(text.slice(prevEnd, start));
        var named = bookInLinkBefore(node, text.slice(0, start), function(s){ return ESV_BOOKS[s.toLowerCase().replace(/[.\s\u00A0]/g, '')]; });
        canon = named || (inSeries ? activeBook : curBook);
        if (!canon) continue;
        cv = m[5];
        if (named) activeBook = named; else if (!inSeries) activeBook = curBook;
      } else continue;

      if (!frag) frag = document.createDocumentFragment();
      if (start > last) frag.appendChild(document.createTextNode(text.slice(last, start)));
      // "3:6, 14" or "vv. 5, 7": link each verse in the list on its own, so that
      // "14" opens 3:14 rather than the whole list opening at 3:6.
      var segs = m[0].split(/(,[\s\u00A0]?)/);
      if (segs.length > 1 && /[:.]/.test(cv)){
        var ch = cv.split(/[:.]/)[0];
        frag.appendChild(mkLink(segs[0], canon, cv.split(',')[0]));
        for (var si = 1; si + 1 < segs.length; si += 2){
          frag.appendChild(document.createTextNode(segs[si]));
          frag.appendChild(mkLink(segs[si + 1], canon, ch + ':' + segs[si + 1]));
        }
      } else frag.appendChild(mkLink(m[0], canon, cv));
      last = end; prevEnd = end;
    }
    if (frag){
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    }
  });
}

// ── German (the German commentary: Elberfelder 1905, Swiss spelling) ─────
// "Römer 8,28", "Hebr 2,3–4", "1. Mose 15,6", "V. 3", "VV. 5–7", and a series
// "Röm 8,28; 9,1". Links carry the English book name in an esv.org-style address,
// so the reference card can read them, and the class "de", so the card shows
// the verse from the Elberfelder.
var DE_BOOK_IDS = {"1mo":"genesis","1mose":"genesis","2mo":"exodus","2mose":"exodus","3mose":"leviticus","3mo":"leviticus","4mo":"numbers","4mose":"numbers","5mose":"deuteronomy","5mo":"deuteronomy","josua":"joshua","jos":"joshua","ri":"judges","richter":"judges","rt":"ruth","ruth":"ruth","1samuel":"1samuel","1sam":"1samuel","2samuel":"2samuel","2sam":"2samuel","1könige":"1kings","1kön":"1kings","2könige":"2kings","2kön":"2kings","1chronika":"1chronicles","1chr":"1chronicles","2chronika":"2chronicles","2chr":"2chronicles","esr":"ezra","esra":"ezra","nehemia":"nehemiah","neh":"nehemiah","est":"esther","esther":"esther","hi":"job","hiob":"job","psalm":"psalms","ps":"psalms","spr":"proverbs","sprüche":"proverbs","pred":"ecclesiastes","prediger":"ecclesiastes","hohelied":"songofsongs","hld":"songofsongs","jes":"isaiah","jesaja":"isaiah","jeremia":"jeremiah","jer":"jeremiah","klgl":"lamentations","klagelieder":"lamentations","hes":"ezekiel","hesekiel":"ezekiel","dan":"daniel","daniel":"daniel","hos":"hosea","hosea":"hosea","joel":"joel","am":"amos","amos":"amos","obd":"obadiah","obadja":"obadiah","jona":"jonah","micha":"micah","mi":"micah","nahum":"nahum","nah":"nahum","habakuk":"habakkuk","hab":"habakkuk","zephanja":"zephaniah","zeph":"zephaniah","hag":"haggai","haggai":"haggai","sacharja":"zechariah","sach":"zechariah","maleachi":"malachi","mal":"malachi","matthäus":"matthew","mt":"matthew","markus":"mark","mk":"mark","lk":"luke","lukas":"luke","joh":"john","johannes":"john","apostelgeschichte":"acts","apg":"acts","römer":"romans","röm":"romans","1kor":"1corinthians","1korinther":"1corinthians","2kor":"2corinthians","2korinther":"2corinthians","gal":"galatians","galater":"galatians","epheser":"ephesians","eph":"ephesians","phil":"philippians","philipper":"philippians","kolosser":"colossians","kol":"colossians","1thess":"1thessalonians","1thessalonicher":"1thessalonians","2thessalonicher":"2thessalonians","2thess":"2thessalonians","1tim":"1timothy","1timotheus":"1timothy","2timotheus":"2timothy","2tim":"2timothy","titus":"titus","tit":"titus","philemon":"philemon","phlm":"philemon","hebräer":"hebrews","hebr":"hebrews","jakobus":"james","jak":"james","1petrus":"1peter","1petr":"1peter","2petrus":"2peter","2petr":"2peter","1johannes":"1john","1joh":"1john","2joh":"2john","2johannes":"2john","3joh":"3john","3johannes":"3john","judas":"jude","jud":"jude","offenbarung":"revelation","offb":"revelation","psalmen":"psalms","phm":"philemon","offenbarungen":"revelation"};
var DE_BOOK_NAMES = {"genesis":"1. Mose","exodus":"2. Mose","leviticus":"3. Mose","numbers":"4. Mose","deuteronomy":"5. Mose","joshua":"Josua","judges":"Richter","ruth":"Ruth","1samuel":"1. Samuel","2samuel":"2. Samuel","1kings":"1. Könige","2kings":"2. Könige","1chronicles":"1. Chronika","2chronicles":"2. Chronika","ezra":"Esra","nehemiah":"Nehemia","esther":"Esther","job":"Hiob","psalms":"Psalm","proverbs":"Sprüche","ecclesiastes":"Prediger","songofsongs":"Hohelied","isaiah":"Jesaja","jeremiah":"Jeremia","lamentations":"Klagelieder","ezekiel":"Hesekiel","daniel":"Daniel","hosea":"Hosea","joel":"Joel","amos":"Amos","obadiah":"Obadja","jonah":"Jona","micah":"Micha","nahum":"Nahum","habakkuk":"Habakuk","zephaniah":"Zephanja","haggai":"Haggai","zechariah":"Sacharja","malachi":"Maleachi","matthew":"Matthäus","mark":"Markus","luke":"Lukas","john":"Johannes","acts":"Apostelgeschichte","romans":"Römer","1corinthians":"1. Korinther","2corinthians":"2. Korinther","galatians":"Galater","ephesians":"Epheser","philippians":"Philipper","colossians":"Kolosser","1thessalonians":"1. Thessalonicher","2thessalonians":"2. Thessalonicher","1timothy":"1. Timotheus","2timothy":"2. Timotheus","titus":"Titus","philemon":"Philemon","hebrews":"Hebräer","james":"Jakobus","1peter":"1. Petrus","2peter":"2. Petrus","1john":"1. Johannes","2john":"2. Johannes","3john":"3. Johannes","jude":"Judas","revelation":"Offenbarung"}
;
var DE_BOOK_SHORT = {"genesis":"1Mo","exodus":"2Mo","leviticus":"3Mo","numbers":"4Mo","deuteronomy":"5Mo","joshua":"Jos","judges":"Ri","ruth":"Rt","1samuel":"1Sam","2samuel":"2Sam","1kings":"1Kön","2kings":"2Kön","1chronicles":"1Chr","2chronicles":"2Chr","ezra":"Esr","nehemiah":"Neh","esther":"Est","job":"Hi","psalms":"Ps","proverbs":"Spr","ecclesiastes":"Pred","songofsongs":"Hld","isaiah":"Jes","jeremiah":"Jer","lamentations":"Klgl","ezekiel":"Hes","daniel":"Dan","hosea":"Hos","joel":"Joel","amos":"Am","obadiah":"Obd","jonah":"Jona","micah":"Mi","nahum":"Nah","habakkuk":"Hab","zephaniah":"Zeph","haggai":"Hag","zechariah":"Sach","malachi":"Mal","matthew":"Mt","mark":"Mk","luke":"Lk","john":"Joh","acts":"Apg","romans":"Röm","1corinthians":"1Kor","2corinthians":"2Kor","galatians":"Gal","ephesians":"Eph","philippians":"Phil","colossians":"Kol","1thessalonians":"1Thess","2thessalonians":"2Thess","1timothy":"1Tim","2timothy":"2Tim","titus":"Tit","philemon":"Phlm","hebrews":"Hebr","james":"Jak","1peter":"1Petr","2peter":"2Petr","1john":"1Joh","2john":"2Joh","3john":"3Joh","jude":"Jud","revelation":"Offb"};
function linkifyScriptureDe(root, curBook, curChapter){
  if (!root || !document.createTreeWalker) return;
  try { smartQuotes(root); } catch (e) {}
  var SP = '[\\s\\u00A0]', VS = '\\d+(?:' + SP + '?[–-]' + SP + '?\\d+)?(?:\\.\\d+(?:[–-]\\d+)?)*';
  var re = new RegExp(
    '\\b(VV?\\.|Verse?n?)' + SP + '*(' + VS + ')(?![\\d,])' +                                             // 1,2: V. 3
    '|((?:[1-5]\\.?' + SP + '?)?[A-ZÄÖÜ][a-zäöü]+\\.?)' + SP + '+(\\d{1,3})(?:,(' + VS + '))?(?![\\d,])' +   // 3,4,5: Römer 8,28
    '|(\\d{1,3}),(' + VS + ')(?![\\d,])',                                                                // 6,7: 9,1 in a series
    'g');
  var sepOnly = /^(?:[\s\u00A0;,]*|[–-]|[\s\u00A0]*(?:und|oder|bis|mit)[\s\u00A0]*)$/;   // "Jesaja 42,6 und 49,6", "14,10–15,3"
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function(n){
      if (!/\d/.test(n.nodeValue || '')) return NodeFilter.FILTER_REJECT;
      for (var p = n.parentNode; p && p !== root; p = p.parentNode)
        if (p.nodeName === 'A' || (p.classList && p.classList.contains('passage-text'))) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  function first(vs){ return vs.replace(/[\s\u00A0]/g, '').split('.')[0].replace(/–/g, '-'); }
  function mk(label, canon, cv){
    var a = document.createElement('a');
    a.href = 'https://www.esv.org/' + canon.replace(/ /g, '+') + '+' + cv + '/';
    a.target = '_blank'; a.rel = 'noopener'; a.className = 'scripture-link de';
    a.textContent = label;
    return a;
  }
  nodes.forEach(function(node){
    var text = node.nodeValue, m, last = 0, frag = null, active = null, prevEnd = -1;
    re.lastIndex = 0;
    while ((m = re.exec(text))){
      var start = m.index, end = start + m[0].length, canon = null, cv = null;
      if (m[1]){
        if (!curBook || !curChapter) continue;
        canon = curBook; cv = curChapter + ':' + first(m[2]); active = curBook;
      } else if (m[3]){
        var key = m[3].toLowerCase().replace(/[.\s\u00A0]/g, ''), id = DE_BOOK_IDS[key];
        // A short form ("Am", "Ri") stands for a book only with a verse ("Am 5,24")
        if (!id || (!m[5] && key.length <= 3)){ re.lastIndex = start + 1; continue; }   // try again one letter on: "3. Judas 24" is Judas 24
        canon = ESV_BOOKS[id]; if (!canon) continue;
        cv = m[4] + (m[5] ? ':' + first(m[5]) : ''); active = canon;
      } else if (m[6]){
        if (/[\d,.]/.test(text.charAt(start - 1) || '') || NOT_BIBLE.test(text.slice(0, start))) continue;
        var series = prevEnd >= 0 && active && sepOnly.test(text.slice(prevEnd, start));
        // On its own, "10,32" is this book's chapter 10, verse 32, but not a number
        // with a decimal comma: "4,5 Meter", "3,5 Millionen", "2,5 %", "1,5 km". Only a unit marks a decimal:
        // an ordinary word after it ("in 1,3 steht") leaves it a reference.
        if (!series && (!curBook || +m[6] > 150 || /^[\s\u00A0]*(%|(?:mm|cm|km|m|kg|g|l|t|h|ha|Std)\b|Mio|Mrd|Million|Milliard|Prozent|Meter|Kilometer|Zentimeter|Millimeter|Liter|Tonnen|Kilo|Gramm|Stunden|Minuten|Tage|Wochen|Monate|Jahre|Franken|Euro|Dollar|Grad|Talent|Schekel|Denar|Elle|Hektar|Quadrat|Kubik|Mal\b|-mal)/.test(text.slice(end)))) continue;
        var named = bookInLinkBefore(node, text.slice(0, start), function(s){ return ESV_BOOKS[DE_BOOK_IDS[s.toLowerCase().replace(/[.\s\u00A0]/g, '')]]; });
        canon = named || (series ? active : curBook); cv = m[6] + ':' + first(m[7]);
        if (named) active = named; else if (!series) active = curBook;
      } else continue;
      if (!frag) frag = document.createDocumentFragment();
      if (start > last) frag.appendChild(document.createTextNode(text.slice(last, start)));
      frag.appendChild(mk(m[0], canon, cv));
      last = end; prevEnd = end;
    }
    if (frag){
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    }
  });
}

// Auto mode for the study pages (formerly esv-links.js): links the whole page,
// and re-links whenever the page re-renders (filters, search). Also injects the
// link style so it wins over each page's own rule, as before.
function autoLinkifyScripture(){
  var st = document.createElement('style');
  st.textContent = '.scripture-link{color:inherit;text-decoration:underline solid;text-decoration-thickness:1px;text-underline-offset:.28em;text-decoration-color:rgba(128,128,128,.2);text-decoration-color:color-mix(in srgb,currentColor 15%,transparent);border-bottom:none}.scripture-link:hover{text-decoration-color:color-mix(in srgb,currentColor 60%,transparent)}';
  (document.head || document.documentElement).appendChild(st);
  var obs = null, t = null;
  function run(){
    if (obs) obs.disconnect();
    try { linkifyScripture(document.body); } catch (e) {}
    if (obs) obs.observe(document.body, { childList: true, subtree: true });
  }
  function schedule(){ clearTimeout(t); t = setTimeout(run, 150); }
  function init(){
    if (window.MutationObserver) obs = new MutationObserver(schedule);
    run();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', run);
}

// ── Reference card ─────────────────────────────────────────────────────────
// Tapping any Scripture link opens a small card with the verse's ESV text (taken
// from the commentary's own quotations) and two choices: read our commentary on
// it, or open ESV.org. Tap outside the card to close it. Pages that host the
// commentary define window.sdgGoto(bookId, chapter, verse); other pages open
// index.html?go=book.chapter.verse.
var RefCard = (function(){
  var data = {}, el = null, cur = null, openedAt = 0, startOutside = false;
  function bookId(canon){ var c = canon.toLowerCase().replace(/\s+/g, ''); return c === 'songofsolomon' ? 'songofsongs' : c; }
  function parse(href){
    var m = /esv\.org\/(.+?)\/?$/.exec(href || ''); if (!m) return null;
    var s = decodeURIComponent(m[1]), i = s.lastIndexOf('+'); if (i < 0) return null;
    var canon = ESV_BOOKS[s.slice(0, i).toLowerCase().replace(/[\s+.]/g, '')];
    var cm = /^(\d+)(?::(\d+)(?:-(\d+))?)?/.exec(s.slice(i + 1));
    if (!canon || !cm) return null;
    var id = bookId(canon);
    // "Jude 24": a one-chapter book's lone number is the verse
    if (ONE[id] && !cm[2]) return { canon: canon, id: id, ch: 1, v: +cm[1], href: href };
    return { canon: canon, id: id, ch: +cm[1], v: cm[2] ? +cm[2] : 0, v2: cm[3] ? +cm[3] : 0, href: href };
  }
  // Quick first: the book already open on this page, else the copy the phone has
  // saved, else the network. The card only shows Bible text, which never changes,
  // so a saved copy is good enough and saves a second or two.
  function load(id, de){
    if (de) {
      // The German Bible text (Elberfelder 1905), one file a book
      var dk = 'de/bible/' + id;
      if (!data[dk]) {
        var u = 'data/de/bible/' + id + '.json', dnet = function(){ return fetch(u).then(function(r){ if (!r.ok) throw 0; return r.json(); }); };
        data[dk] = window.caches ? caches.match(u).then(function(r){ return r ? r.json() : dnet(); }).catch(dnet) : dnet();
        data[dk].catch(function(){ delete data[dk]; });
      }
      return data[dk];
    }
    if (!data[id]) {
      var net = function(){ return fetch('data/' + id + '.json').then(function(r){ if (!r.ok) throw 0; return r.json(); }); };
      if (window.currentBook && window.currentData && currentBook.id === id) data[id] = Promise.resolve(currentData);
      else if (window.caches) data[id] = caches.match('data/' + id + '.json').then(function(r){ return r ? r.json() : net(); }).catch(net);
      else data[id] = net();
      data[id].catch(function(){ delete data[id]; });
    }
    return data[id];
  }
  var ONE = { obadiah: 1, philemon: 1, '2john': 1, '3john': 1, jude: 1 };
  function lbl(r, a, b){
    if (r.de) {
      var dn = (window.DE_BOOK_NAMES && DE_BOOK_NAMES[r.id]) || r.canon;
      if (!a) return ONE[r.id] ? dn : dn + ' ' + r.ch;
      var dv = a === b ? a : a + '–' + b;
      return dn + ' ' + (ONE[r.id] ? dv : r.ch + ',' + dv);
    }
    var name = r.canon === 'Psalms' ? 'Psalm' : r.canon;
    if (!a) return ONE[r.id] ? name : name + ' ' + r.ch;
    var vs = a === b ? a : a + '–' + b;
    return name + ' ' + (ONE[r.id] ? vs : r.ch + ':' + vs);
  }
  function plain(h){ var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function esc(t){ return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function find(ch, v){
    var best = null;
    ((ch && ch.verseByVerse) || []).forEach(function(e){
      if (best || e.sectionBreak) return;
      var m = /^v{1,2}\.\s*(\d+)(?:\s*(?:[–—-]|&ndash;|&mdash;)\s*(\d+))?/.exec(String(e.ref || ''));
      if (!m) return;
      var a = +m[1], b = m[2] ? +m[2] : a;
      if (!v || (v >= a && v <= b)) best = { a: a, b: b, q: e.quote };
    });
    return best;
  }
  function build(){
    var st = document.createElement('style');
    st.textContent = '#rc-bd{position:fixed;inset:0;background:rgba(5,14,24,.55);z-index:130;opacity:0;pointer-events:none;transition:opacity .18s}'
      + '#rc-bd.open{opacity:1}'
      + '#rc{position:fixed;left:0;right:0;bottom:0;z-index:140;max-width:720px;margin:0 auto;background:var(--ink-2,#0f1c2f);border-top:1px solid rgba(200,169,90,.26);border-radius:18px 18px 0 0;padding:.8rem 1.2rem calc(.9rem + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .22s ease;font-family:var(--text,Georgia),serif;display:flex;flex-direction:column;max-height:80vh;max-height:80dvh}'
      + '#rc.open{transform:translateY(0);box-shadow:0 -20px 40px rgba(0,0,0,.45)}'
      + '#rc.chapter{height:82vh;height:82dvh;max-height:none}'
      + '#rc:before{content:"";display:block;width:2.4rem;height:4px;border-radius:2px;background:rgba(200,169,90,.26);margin:-.2rem auto .7rem;flex-shrink:0}'
      + '#rc .rc-head{display:flex;align-items:center;gap:.6rem;margin-bottom:.55rem;flex-shrink:0}'
      + '#rc .rc-ref{color:var(--gold,#c8a95a);font-family:var(--display,Georgia),serif;font-weight:500;font-size:1.45rem;flex:1;font-variant-numeric:lining-nums}'
      + '#rc .rc-x,#rc .rc-back{background:none;border:none;color:var(--gold,#c8a95a);font-family:var(--text,Georgia),serif;font-size:1.05rem;line-height:1;padding:.45rem .3rem;cursor:pointer;touch-action:manipulation}'
      + '#rc .rc-x{font-size:1.15rem;color:#8fa6bd}'
      + '#rc .rc-back{display:none}#rc.chapter .rc-back{display:inline-block}'
      + '#rc .rc-text{color:var(--parch,#ece3cf);font-style:italic;font-size:calc(1.06rem * var(--ts,1));line-height:1.7;flex:1 1 auto;min-height:2.5em;overflow-y:auto;overscroll-behavior:contain;margin-bottom:.9rem}'
      + '#rc.chapter .rc-text{font-style:normal;line-height:1.75}'
      + '#rc .rc-text p{margin:0 0 .7rem}'
      + '#rc .rc-text sup{color:rgba(200,169,90,.75);font-size:.68em;font-style:normal;font-weight:bold;margin:0 .2em 0 .35em;vertical-align:super}'
      + '#rc .rc-text .hl{background:rgba(201,168,76,.18);border-radius:3px;box-shadow:0 0 0 2px rgba(201,168,76,.18)}'
      + '#rc .rc-text sup.hl{background:#c9a84c;color:#0d2137;border-radius:8px;padding:0 .3em;box-shadow:none}'
      + '#rc .rc-wait{color:#7090b0;font-style:normal}'
      + '#rc .rc-acts{flex-shrink:0;border-top:1px solid rgba(200,169,90,.26);border-bottom:1px solid rgba(200,169,90,.26)}'
      + '#rc .rc-btn{display:flex;align-items:center;width:100%;background:none;border:none;border-top:1px solid rgba(236,227,207,.085);color:var(--parch,#ece3cf);text-decoration:none;text-align:left;font-family:var(--text,Georgia),serif;font-size:1.08rem;padding:.85rem .1rem;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
      + '#rc .rc-btn:first-child{border-top:none}'
      + '#rc .rc-btn:active{background:rgba(200,169,90,.06)}'
      + '#rc .rc-btn span{flex:1}'
      + '#rc .rc-btn i{font-style:normal;color:rgba(200,169,90,.7);font-size:1.15rem}'
      + '#rc.chapter .rc-ch{display:none}'
      + '#rc .rc-btn[disabled]{opacity:.4;cursor:default}';
    document.head.appendChild(st);
    // The dark backdrop is purely visual (pointer-events:none). iPhone Safari can
    // leave the page unresponsive when a touch lands on a full-screen overlay that
    // then disappears, so outside taps are detected on the document instead.
    var bd = document.createElement('div'); bd.id = 'rc-bd';
    el = document.createElement('div'); el.id = 'rc'; el.setAttribute('role', 'dialog');
    el.innerHTML = '<div class="rc-head"><button class="rc-back" type="button">&#8249; Back</button><div class="rc-ref"></div>'
      + '<button class="rc-x" type="button" aria-label="Close">&#10005;</button></div><div class="rc-text"></div><div class="rc-acts">'
      + '<button class="rc-btn rc-go" type="button"><span>Commentary</span><i>&#8250;</i></button>'
      + '<button class="rc-btn rc-ch" type="button"><span>Whole chapter</span><i>&#8250;</i></button>'
      + '<a class="rc-btn rc-esv" target="_blank" rel="noopener"><span>ESV.org</span><i>&#8599;</i></a></div>';
    document.body.appendChild(bd); document.body.appendChild(el);
    el.querySelector('.rc-go').onclick = go;
    el.querySelector('.rc-ch').onclick = showChapter;
    el.querySelector('.rc-back').onclick = showVerse;
    el.querySelector('.rc-x').onclick = function(){ close('x button'); };
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close('escape'); });
    // Installed on an iPhone home screen, a normal link opens ESV.org in a browser
    // layer over the app, and returning from it leaves Safari's touch handling
    // stuck. There, hand the page to the Safari app itself instead.
    el.querySelector('.rc-esv').onclick = function(ev){
      var href = this.href;
      close('esv button');
      if (window.navigator.standalone === true && /^https:/.test(href)) {
        ev.preventDefault();
        window.location.href = 'x-safari-' + href;
      }
    };
  }
  // Verse view: the commentary's quotation of the tapped verse(s).
  function deVerses(text, a, b){
    var parts = String(text || '').split(/<sup>(\d+)<\/sup>/), out = [];
    for (var i = 1; i < parts.length; i += 2) { var n = +parts[i]; if (n >= a && n <= b) out.push((a === b ? '' : n + ' ') + plain(parts[i + 1])); }
    return out.join(' ');
  }
  function showVerse(){
    if (!cur || !cur.ch_) return;
    var r = cur, ch = r.ch_, e = r.e_;
    el.classList.remove('chapter');
    if (r.de) {
      if (!r.v) { showChapter(); el.querySelector('.rc-back').style.display = 'none'; return; }
      var b2 = r.v2 && r.v2 > r.v ? Math.min(r.v2, r.v + 12) : r.v;
      el.querySelector('.rc-back').style.display = '';
      el.querySelector('.rc-ref').textContent = lbl(r, r.v, b2);
      el.querySelector('.rc-text').innerHTML = esc(deVerses(ch.text, r.v, b2)) || '<span class="rc-wait">Vers nicht gefunden.</span>';
      el.querySelector('.rc-text').scrollTop = 0;
      cur.mode_ = 'verse';
      return;
    }
    var refEl = el.querySelector('.rc-ref'), txt = el.querySelector('.rc-text');
    if (r.v && e) {
      refEl.textContent = lbl(r, e.a, e.b);
      txt.innerHTML = esc(plain(e.q));
    } else {
      var t = plain(ch.title || ''), q = e ? plain(e.q) : '';
      refEl.textContent = lbl(r, 0, 0);
      if (q.length > 320) q = q.slice(0, 317).replace(/\s+\S*$/, '') + '…';
      txt.innerHTML = (t ? '<div style="font-style:normal;color:#c9a84c;margin-bottom:.4rem">' + esc(t) + '</div>' : '') + esc(q);
    }
    txt.scrollTop = 0;
    cur.mode_ = 'verse';
  }
  // Chapter view: the whole chapter's ESV text, scrolled to the tapped verse(s).
  function showChapter(){
    if (!cur || !cur.ch_ || !cur.ch_.text) return;
    var r = cur, e = r.e_, a = r.v ? (e ? e.a : r.v) : 0, b = r.v ? (e ? e.b : (r.de && r.v2 > r.v ? r.v2 : r.v)) : 0;
    var parts = String(r.ch_.text).split(/<sup>(\d+)<\/sup>/), h = parts[0];
    for (var i = 1; i < parts.length; i += 2) {
      var n = +parts[i], body = parts[i + 1] || '', on = a && n >= a && n <= b;
      var clean = !/<\/?(p|div|blockquote|br)\b/i.test(body);
      h += '<sup' + (on ? ' class="hl"' : '') + ' data-v="' + n + '">' + n + '</sup>'
        + (on && clean ? '<span class="hl">' + body + '</span>' : body);
    }
    el.classList.add('chapter');
    el.querySelector('.rc-ref').textContent = lbl(r, 0, 0);
    var txt = el.querySelector('.rc-text');
    txt.innerHTML = h;
    var target = a ? txt.querySelector('sup[data-v="' + a + '"]') : null;
    txt.scrollTop = 0;
    if (target) txt.scrollTop = Math.max(0, target.offsetTop - txt.offsetTop - 60);
    cur.mode_ = 'chapter';
  }
  function open(r, label){
    if (!el) build();
    cur = r; openedAt = Date.now();
    el.classList.remove('chapter');
    var refEl = el.querySelector('.rc-ref'), txt = el.querySelector('.rc-text'),
        btn = el.querySelector('.rc-go'), chb = el.querySelector('.rc-ch');
    refEl.textContent = lbl(r, r.v, r.v);
    var de = !!r.de;
    el.setAttribute('lang', de ? 'de' : 'en');
    el.querySelector('.rc-back').innerHTML = '&#8249; ' + (de ? 'Zurück' : 'Back');
    el.querySelector('.rc-go span').textContent = de ? 'Kommentar' : 'Commentary';
    el.querySelector('.rc-ch span').textContent = de ? 'Ganzes Kapitel' : 'Whole chapter';
    el.querySelector('.rc-esv span').textContent = de ? 'ESV.org (englisch)' : 'ESV.org';
    el.querySelector('.rc-back').style.display = '';
    txt.innerHTML = '<span class="rc-wait">' + (de ? 'Wird geladen' : 'Loading') + '&hellip;</span>';
    btn.disabled = true; chb.disabled = true;
    el.querySelector('.rc-esv').href = r.href;
    document.getElementById('rc-bd').classList.add('open'); el.classList.add('open');
    load(r.id, de).then(function(d){
      if (cur !== r) return;
      var ch = d[r.ch];
      if (!ch) throw 0;
      r.ch_ = ch; r.e_ = de ? null : find(ch, r.v);
      btn.disabled = false; chb.disabled = !ch.text;
      showVerse();
    }).catch(function(){
      if (cur !== r) return;
      txt.innerHTML = '<span class="rc-wait">' + (de ? 'Dieser Text ist nicht verfügbar.' : 'This passage isn’t in the commentary yet.') + '</span>';
    });
  }
  function close(why){
    if (!el) return;
    el.classList.remove('open', 'chapter'); document.getElementById('rc-bd').classList.remove('open'); cur = null;
  }
  function go(){
    if (!cur) return;
    var r = cur; close('commentary button');
    if (typeof window.sdgGoto === 'function') window.sdgGoto(r.id, r.ch, r.v);
    else location.href = 'index.html?go=' + r.id + '.' + r.ch + '.' + r.v;
  }
  // Outside taps: a touch/press that STARTS outside the open card, then a click
  // outside it, closes the card and is swallowed (so nothing underneath fires).
  function isOpen(){ return !!(el && el.classList.contains('open')); }
  function startHandler(ev){
    startOutside = isOpen() && !el.contains(ev.target);
  }
  document.addEventListener('touchstart', startHandler, { capture: true, passive: true });
  document.addEventListener('mousedown', startHandler, true);
  document.addEventListener('click', function(ev){
    if (!isOpen() || el.contains(ev.target)) return;
    ev.preventDefault(); ev.stopPropagation();
    var ok = startOutside && Date.now() - openedAt > 400;
    if (ok) close('outside tap');
    startOutside = false;
  }, true);
  // Coming back to the app (from Safari, another app or the lock screen):
  // close any open card and nudge the page so iOS hands touches back to it.
  function wake(){
    if (isOpen()) close('back in view');
    startOutside = false;
    var y = window.scrollY; window.scrollTo(0, y + 1); window.scrollTo(0, y);
  }
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible') wake();
  });
  window.addEventListener('pageshow', function(e){ if (e.persisted) wake(); });

  document.addEventListener('click', function(ev){
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target.closest && ev.target.closest('a.scripture-link');
    if (!a) return;
    var r = parse(a.href);
    if (!r) return;           // unparseable: let the ESV link work as before
    if (a.classList.contains('de')) r.de = true;
    ev.preventDefault();
    open(r);
  }, true);
  return { open: open, close: close, isOpen: isOpen };
})();

// Reference pages: keep the "Browse" bar pinned under the title while reading, show where
// the reader is ("you are here"), let the open list scroll, and close it after a jump.
(function () {
  function setup() {
    var wrap = document.querySelector('.index-wrap,.term-index-wrap,.fig-index-wrap,.name-index-wrap');
    if (!wrap || wrap.dataset.pinned) return;
    var toggle = wrap.querySelector('button');
    var chips = wrap.querySelector('.index-chips,.term-index-chips,.fig-index-chips,.name-index-chips');
    if (!toggle || !chips) return;
    wrap.dataset.pinned = '1';
    var header = document.querySelector('header');
    var st = document.createElement('style');
    st.textContent =
      '.pin-wrap{position:sticky;z-index:95;background:var(--ink,#0b1524)!important}' +
      '.pin-wrap .pin-chips.open{max-height:calc(100vh - var(--pin-top,0px) - 3.5rem);overflow-y:auto;overscroll-behavior:contain}' +
      '.pin-wrap button[data-here]::after{content:" \\00b7  " attr(data-here);color:var(--parch-2,#d4c4a8);letter-spacing:0;text-transform:none;font-style:italic}' +
      '.pin-cur{color:var(--gold,#c9a84c)!important;font-weight:600!important;border-color:var(--gold,#c9a84c)!important}' +
      'main [id]{scroll-margin-top:calc(var(--pin-bottom,7rem) + .6rem)}';
    document.head.appendChild(st);
    wrap.classList.add('pin-wrap'); chips.classList.add('pin-chips');
    function measure() {
      var h = header && getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().height : 0;
      wrap.style.top = h + 'px';
      document.documentElement.style.setProperty('--pin-top', h + 'px');
      document.documentElement.style.setProperty('--pin-bottom', (h + toggle.getBoundingClientRect().height) + 'px');
    }
    measure(); window.addEventListener('resize', measure);
    // After a jump from the list, close it (using the page's own toggle, so its state stays right).
    chips.addEventListener('click', function (e) {
      if (!e.target.closest('[onclick],a,button')) return;
      setTimeout(function () { if (chips.classList.contains('open')) toggle.click(); }, 80);
    });
    // "You are here": the entry whose card is at the top of the reading area.
    var targets = null;
    function findTargets() {
      targets = [];
      chips.querySelectorAll('[onclick],a[href^="#"]').forEach(function (c) {
        var m = (c.getAttribute('onclick') || '').match(/\(\s*'([^']+)'/) || (c.getAttribute('href') || '').match(/^#(.+)/);
        if (!m) return;
        var id = m[1], el = document.getElementById(id) || document.getElementById('term-' + id);
        if (!el && window.CSS && CSS.escape) el = document.querySelector('[id$="-' + CSS.escape(id) + '"]');
        var label = Array.prototype.map.call(c.childNodes, function (n) { return n.textContent.trim(); }).filter(Boolean).join(' ');
        if (el) targets.push([el, label.replace(/\s+/g, ' '), c]);
      });
      targets.sort(function (a, b) { return a[0].compareDocumentPosition(b[0]) & 4 ? -1 : 1; });
    }
    var ticking = false;
    function here() {
      ticking = false;
      if (!targets || !targets.length) findTargets();
      if (!targets.length) return;
      var line = wrap.getBoundingClientRect().bottom + 24, cur = '', curChip = null;
      for (var i = 0; i < targets.length; i++) {
        var r = targets[i][0].getBoundingClientRect();
        if (!r.height) continue;
        if (r.top <= line) { cur = targets[i][1]; curChip = targets[i][2]; } else break;
      }
      if (cur.length > 46) cur = cur.slice(0, 44).replace(/\s+\S*$/, '') + '…';
      if (cur) toggle.setAttribute('data-here', cur); else toggle.removeAttribute('data-here');
      if (curChip !== here.chip) { if (here.chip) here.chip.classList.remove('pin-cur'); if (curChip) curChip.classList.add('pin-cur'); here.chip = curChip; }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(here); } }, { passive: true });
    new MutationObserver(function () { targets = null; here.chip = null; }).observe(chips, { childList: true });
    // Opening the list: start it at the entry being read.
    toggle.addEventListener('click', function () {
      setTimeout(function () {
        if (!chips.classList.contains('open') || !here.chip) return;
        chips.scrollTop = Math.max(0, here.chip.offsetTop - chips.offsetTop - chips.clientHeight / 3);
      }, 30);
    });
    here();
  }
  if (document.readyState === 'complete') setTimeout(setup, 50);
  else window.addEventListener('load', function () { setTimeout(setup, 50); });
})();

/* Getting help safely. Wherever a note says to go to the police about abuse, one short
   paragraph follows on how to do that safely, unless the note already says it itself.
   One wording, kept here, in English and German. */
(function () {
  var TXT = {
    en: '<strong>Getting help safely.</strong> In immediate danger, call the emergency services. If a child may be at risk, report it without delay. An adult who is being abused can plan each step with a specialist abuse service. Don’t report it without their agreement unless someone is in immediate danger or the law requires it.',
    de: '<strong>Sicher Hilfe holen.</strong> Bei unmittelbarer Gefahr ruf sofort den Notruf an. Wenn ein Kind gefährdet sein könnte, melde es ohne Zögern. Wer als Erwachsener misshandelt oder missbraucht wird, kann jeden Schritt mit einer Beratungsstelle für Opfer von Gewalt planen. Melde es nicht ohne Einverständnis der betroffenen Person, ausser jemand ist unmittelbar in Gefahr oder das Gesetz verlangt es.'
  };
  var R = {
    en: {
      word: /\bpolice\b/, topic: /abus|harass|violen|assault|harm|hurt|danger|threat|crime|exploit|traffick|cruel|safe|used in this way|happening now/i,
      act: /\b(?:report|tell|told|call|go|goes|going|take|taking|taken|talk|bring|brought|come|help|let|includ|face|facing|involv|seen? to|light|from|matter for|for)\w*\b[^.?!]{0,150}\bpolice\b|(?:step is|belongs with) the police|\bpolice\b[^.?!]{0,60}\b(?:told|included|come|first|help|should|must|be)\b/i,
      not: /temple police|no police|the police reported|sent the police|police (?:officers?|work|force)\b/i,
      doer: /\bif (?:what you did|you (?:have|are) (?:harm|abus|wrong|hurt|commit)|you have (?:harmed|abused|wronged|hurt|committed)|your sin|the sin is yours)|police yourself|but one who has abused|if it harmed someone/i,
      safe: /\bsafest\b|safe for you|emergency (?:services|number)|(?:abuse|specialist|support|assault|confidential) (?:service|charity|helpline)|report it safely|helpline/i
    },
    de: {
      word: /Polizei/, topic: /miss(?:brauch|handl)|gewalt|gefahr|gefähr|verbrech|straftat|bedroh|verletz|schad|schade|grausam|sicherheit|übergriff|angetan|ausgebeutet|menschenhandel|belästig|wehtu|quält|antut|anzutun|zwingt|leid zugefügt|unrecht geschehen|reichweite|droht|täter/i,
      act: /Polizei(?![a-zä])/,
      not: /Tempelpolizei|keine Polizei|Polizist|seine Polizei|für Polizei/i,
      doer: /was du getan hast|(?:wenn|hast) du (?:aber )?(?![^.?!]*\b(?:dich|dir) )(?:jemande[nm]|einen Menschen|einem Menschen|andere[nm]?|gegen jemanden)[^.?!]*(?:missbrauch|misshandel|verletz|schade|Unrecht|begangen)|vor dir sicher|verheimliche der Polizei|der Polizei stellst|bei der Polizei meldest|denen du wehtust|dem du schadest|(?:geschadet|begangen|angetan|missbraucht|misshandelt) hast|Folgen auf dich nimmst|sag dort die Wahrheit|die Wahrheit sagst|Verbrechen begangen, dann geh|geh selbst zur Polizei|sag der Polizei die Wahrheit/i,
      safe: /am sichersten|sicher (?:zu )?(?:planen|tun|gehen|anzeigen|melden)|Notruf|Beratungsstelle|Opferhilfe/i
    }
  };
  function need(t, r) {
    if (!r.word.test(t) || !r.topic.test(t) || (r.not.test(t) && !/abus|missbrauch|misshandl|hurting you/i.test(t))) return false;
    // sentence by sentence: words to someone who has done the harm do not call for it
    var s = t.match(/[^.?!:]+[.?!:]*/g) || [];
    return s.some(function (x, i) { return r.word.test(x) && r.act.test((/:$/.test(s[i - 1] || '') ? s[i - 1] + ' ' : '') + x) && !r.doer.test((s[i - 1] || '') + ' ' + x); });
  }
  function text(h) { return h.replace(/<[^>]+>/g, '').replace(/&nbsp;|\s+/g, ' '); }
  // html of one note -> the same with the paragraph added where it belongs
  window.safeHtml = function (html, de) {
    var r = R[de ? 'de' : 'en'], P = '<p class="safe-note">' + TXT[de ? 'de' : 'en'] + '</p>';
    if (!html || !r.word.test(html) || r.safe.test(text(html))) return html;
    if (!/<p[\s>]/i.test(html)) return need(text(html), r) ? '<p>' + html + '</p>' + P : html;
    var a = html.split('</p>'), at = -1;
    for (var i = 0; i < a.length; i++) if (need(text(a[i]), r)) at = i;
    if (at < 0) return html;
    if (at === a.length - 1) return html + P;
    a[at + 1] = P.slice(0, -4) + '</p>' + a[at + 1];
    return a.join('</p>');
  };
  // a page with several: the full wording once, a shorter one after that
  window.safeRepeat = function (root, de) {
    [].slice.call(root.querySelectorAll('.safe-note'), 1).forEach(function (n) {
      n.innerHTML = de ? '<strong>Sicher Hilfe holen.</strong> Bei unmittelbarer Gefahr ruf sofort den Notruf an. Ist ein Kind gefährdet, melde es ohne Zögern. Sonst kann eine Beratungsstelle für Opfer von Gewalt helfen, jeden Schritt sicher zu planen.'
        : '<strong>Getting help safely.</strong> In immediate danger, call the emergency services. If a child may be at risk, report it without delay. Otherwise a specialist abuse service can help plan each step safely.';
    });
  };
  // an article: once in each section that needs it
  window.safeEssay = function (html, de) {
    return html ? html.split(/(?=<h3[\s>])/i).map(function (s) { return safeHtml(s, de); }).join('') : html;
  };
})();

/* ── Quotation marks round a Bible verse ─────────────────────────────
   One rule for every page: “…” outside and ‘…’ for speech inside it
   (German «…» and ‹…›). The verse texts carry their own marks, straight or
   curly, sometimes opened or closed outside the excerpt; this drops the
   ones that would double the outer pair and completes the ones left open. */
window.quoteVerse = function (t, de) {
  var O = de ? '«' : '“', C = de ? '»' : '”', o = de ? '‹' : '‘', c = de ? '›' : '’';
  t = String(t == null ? '' : t).trim()
    .replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”').replace(/&quot;/g, '"')
    .replace(/&lsquo;/g, '‘').replace(/&rsquo;|&#39;/g, '’');
  // split into visible characters and whole tags/entities
  var k = t.match(/<[^>]*>|&[#\w]+;|[\s\S]/g) || [], vis = [], i, j;
  for (i = 0; i < k.length; i++) if (k[i].charAt(0) !== '<' || k[i].length === 1) vis.push(i);
  var inSup = false, sup = {};
  for (i = 0; i < k.length; i++) { if (/^<sup/i.test(k[i])) inSup = true; if (inSup) sup[i] = 1; if (/^<\/sup/i.test(k[i])) inSup = false; }
  vis = vis.filter(function (n) { return !sup[n]; });
  var L = /[A-Za-zÀ-ÿ0-9]/, m = {};           // m: index → 'D(' 'D)' 'S(' 'S)'
  for (j = 0; j < vis.length; j++) {
    i = vis[j]; var ch = k[i], a = j ? k[vis[j - 1]] : ' ', b = j + 1 < vis.length ? k[vis[j + 1]] : ' ';
    var before = /[\s(\[—–“‘"'«‹]/.test(a) || a === '&mdash;' || a === '&nbsp;';
    if (ch === '“') m[i] = 'D('; else if (ch === '”') m[i] = 'D)';
    else if (ch === '"') m[i] = before && !/\s/.test(b) ? 'D(' : 'D)';
    else if (ch === '‘') m[i] = 'S(';
    else if (ch === "'" || ch === '’') {
      if (before && L.test(b)) m[i] = 'S(';
      else { k[i] = '’'; if (!L.test(b)) m[i] = 's?'; }
    }
  }
  var pos = Object.keys(m).map(Number).sort(function (x, y) { return x - y; });
  // follow the nesting; start inside a speech if its opening mark is outside the excerpt
  function walk(virt) {
    var st = virt ? [{ t: 'D', at: -1 }] : [], pairs = [], bad = false;
    function top() { return st.length ? st[st.length - 1].t : ''; }
    function shut(at) { var e = st.pop(); pairs.push({ a: e.at, z: at, d: st.length }); }
    for (var q = 0; q < pos.length; q++) {
      var n = pos[q], w = m[n];
      if (w === 'D(' || w === 'S(') {
        var ty = w.charAt(0), nx = pos[q + 1], re = top() === ty;
        // a new paragraph of the same speech repeats its opening marks: drop them
        if (!re && ty === 'D' && st.length > 1 && m[nx] === 'S(' && vis.indexOf(nx) === vis.indexOf(n) + 1) re = true;
        if (re) pairs.push({ drop: n }); else st.push({ t: ty, at: n });
      } else if (w === 'D)') {
        if (!st.some(function (e) { return e.t === 'D'; })) { bad = true; pairs.push({ drop: n }); continue; }
        while (top() === 'S') shut(n - 0.5);
        shut(n);
      } else if (top() === 'S') {               // ’ — a closing mark, or the ’ of “the disciples’ feet”
        var v = vis.indexOf(n), later = false;
        if (k[vis[v - 1]] === 's' && k[vis[v + 1]] === ' ' && /[a-z]/.test(k[vis[v + 2]] || ''))
          for (var r = q + 1; r < pos.length && m[pos[r]] !== 'S('; r++) if (m[pos[r]] === 's?') later = true;
        if (!later) shut(n);
      }
    }
    while (st.length) shut(1e9);
    return { pairs: pairs, bad: bad };
  }
  var res = walk(false); if (res.bad) res = walk(true);
  var P = res.pairs.filter(function (x) { return x.drop === undefined; });
  var first = vis[0], last = vis[vis.length - 1], base = P.filter(function (x) { return x.d === 0; });
  var whole = base.length === 1 && base[0].a <= first && base[0].z >= last;
  res.pairs.forEach(function (x) { if (x.drop !== undefined) k[x.drop] = ''; });
  var pre = '', post = [], ins = {};
  P.forEach(function (x) {
    var d = whole ? x.d - 1 : x.d, a = d < 0 ? '' : d % 2 ? O : o, z = d < 0 ? '' : d % 2 ? C : c;
    if (x.a < 0) pre += a; else k[x.a] = a;
    if (x.z === 1e9) post.push([d, z]); else if (x.z % 1) ins[x.z + 0.5] = (ins[x.z + 0.5] || '') + z; else k[x.z] = z;
  });
  Object.keys(ins).forEach(function (n) { k[n] = ins[n] + k[n]; });
  post = post.sort(function (x, y) { return y[0] - x[0]; }).map(function (x) { return x[1]; }).join('');
  return O + pre + k.join('') + post + C;
};
