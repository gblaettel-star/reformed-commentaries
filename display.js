/* Display settings for easier reading: typeface, heavier text and colours.
   Loaded in the <head> of every page, before anything is drawn, so a chosen
   colour scheme never flashes the default first. Choices are kept in
   localStorage and shared by all pages; the controls live in the
   Text & Display panel on the home screen (index.html). */
(function () {
  var root = document.documentElement;

  // Every page stays still sideways: no left-right "wobble" when a finger drifts
  // across the screen (iPhone and iPad). clip, not hidden, keeps sticky headers
  // working; rows and tables that scroll sideways on purpose still do.
  var steady = document.createElement('style');
  steady.id = 'steady-x';
  steady.textContent = 'html,body{overflow-x:clip;overscroll-behavior-x:none}body{touch-action:pan-y pinch-zoom}';
  document.head.appendChild(steady);

  // The top-left link on a reference page: if the reader came from a chapter,
  // it reads "← Hebrews 10" and takes them back to the same place; if they came
  // from the home screen it stays "← Home" and goes to the home screen.
  document.addEventListener('DOMContentLoaded', function () {
    var a = document.querySelector('a.home-link'), from = null;
    try { from = sessionStorage.getItem('rc-from'); } catch (e) {}
    if (a && from === 'home') a.href = 'index.html?home';
    else if (a && from) {
      a.textContent = '\u2190 ' + from;
      a.title = 'Back to ' + from;
      a.setAttribute('aria-label', 'Back to ' + from);
    }
    if (a) addRefNav(from);
  });

  // Two small buttons that stay in the bottom corner of every reference page,
  // however far down the reader has scrolled or jumped: Back goes one step back
  // (to the previous entry or page, and so on back to the chapter), Home goes to
  // the home screen.
  function addRefNav(from) {
    var st = document.createElement('style');
    st.textContent = '#refnav{position:fixed;left:calc(.6rem + env(safe-area-inset-left,0px));bottom:calc(.7rem + env(safe-area-inset-bottom,0px));z-index:120;display:flex;gap:.4rem}'
      + '#refnav a{background:var(--ink-2,#13243a);color:var(--gold,#c9a84c);border:1px solid var(--hair,rgba(200,169,90,.3));border-radius:999px;padding:.32rem .7rem;font-family:var(--display,Georgia,serif);font-style:italic;font-size:.82rem;line-height:1.2;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.25);opacity:.88;-webkit-tap-highlight-color:transparent}'
      + '@media print{#refnav{display:none}}';
    document.head.appendChild(st);
    var nav = document.createElement('nav');
    nav.id = 'refnav'; nav.setAttribute('aria-label', 'Back and home');
    var back = document.createElement('a'), home = document.createElement('a');
    back.href = 'index.html'; back.textContent = '\u2039 Back'; back.setAttribute('aria-label', 'Back');
    home.href = 'index.html?home'; home.textContent = '\u2302 Home'; home.setAttribute('aria-label', 'Home');
    back.addEventListener('click', function (e) {
      var same = false;
      try { same = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (x) {}
      if ((same || location.hash) && history.length > 1) { e.preventDefault(); history.back(); }
      else if (!from || from === 'home') back.href = 'index.html?home';
    });
    nav.appendChild(back); nav.appendChild(home);
    document.body.appendChild(nav);
  }
  var THEMES = { slate: '#1d2937', night: '#0b1524', light: '#fbf7ef', sepia: '#ecdcbc', contrast: '#000000' };
  var FONT_URL = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap';

  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }

  // Atkinson Hyperlegible was designed by the Braille Institute for readers
  // with low vision; it is only fetched once someone chooses it.
  function loadFont() {
    if (document.getElementById('display-font')) return;
    var l = document.createElement('link');
    l.id = 'display-font'; l.rel = 'stylesheet'; l.href = FONT_URL;
    document.head.appendChild(l);
  }

  function themeColor(t) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', THEMES[t] || THEMES.slate);
  }

  function apply(theme, font, bold) {
    if (!THEMES[theme]) theme = 'slate';
    // Slate only changes the shared colours; Light, Sepia and High contrast force every element's.
    if (theme === 'slate') root.setAttribute('data-base', 'slate'); else root.removeAttribute('data-base');
    if (theme !== 'slate' && theme !== 'night') root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
    if (font === 'clear') loadFont();
    if (font === 'classic') root.removeAttribute('data-font');
    else root.setAttribute('data-font', font === 'clear' ? 'clear' : 'georgia');
    if (bold) root.setAttribute('data-bold', ''); else root.removeAttribute('data-bold');
    themeColor(theme);
  }

  // Every element is forced to the scheme's colours, because many older rules
  // in the pages use fixed colours rather than the shared variables. The dim
  // overlays behind panels (ids ending in "backdrop", and #rc-bd) are left
  // see-through.
  function scheme(t, bg, fg, accent, line, soft, hl, hlfg, panel) {
    var h = 'html[data-theme=' + t + ']';
    var all = h + ' body *:not([id$=backdrop]):not([id=rc-bd]):not(mark):not(.sx-mark)';
    return h + '{--ink:' + bg + ';--ink-2:' + bg + ';--ink-3:' + bg + ';--parch:' + fg + ';--parch-2:' + fg
      + ';--muted:' + fg + ';--faint:' + fg + ';--gold:' + accent + ';--gold-soft:' + accent
      + ';--hair:' + line + ';--hair-soft:' + soft + ';background:' + bg + '!important}'
      + h + ' body{background:' + bg + '!important;color:' + fg + '!important}'
      + all + '{background-color:' + bg + '!important;background-image:none!important;color:' + fg + '!important;'
      + 'border-color:' + soft + '!important;box-shadow:none!important;text-shadow:none!important;'
      + '-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'
      + h + ' body :is(a,button,h1,h2,h3,h4,strong,b,summary,label,.vbv-ref,.section-hd-ref,.study-lbl,.gl-name,.pk-title,.vjump-title,.hc-arrow,.section-chevron,.row-name,.term-name,.fig-name)'
      + ':not([id$=backdrop]){color:' + accent + '!important}'
      + h + ' body :is(button,input,select,.verse-chip,.section-chip,.gl-chip,.pk-n,.pk-b,.pk-rc,.vjump-num,.home-card):not([id$=backdrop]):not([id=rc-bd]){border-color:' + line + '!important}'
      + h + ' body :is(.active,.on,[aria-pressed=true],[aria-selected=true],[aria-current]){outline:2px solid ' + accent + '!important;outline-offset:1px}'
      + h + ' #dl-bar>div{background-color:' + accent + '!important}'
      // Search highlights (the matching words) keep a visible marker colour.
      + h + ' body :is(mark,.sx-mark){background-color:' + hl + ';color:' + hlfg + '!important;border-radius:3px}'
      + h + ' input[type=range]{accent-color:' + accent + '}'
      + h + ' ::placeholder{color:' + fg + '!important;opacity:.75}'
      + h + ' body *:focus-visible{outline:3px solid ' + accent + '!important;outline-offset:2px}'
      + h + ' [id$=backdrop],' + h + ' #rc-bd{background:rgba(0,0,0,.55)!important}'
      // Things that float over the text (the "Back to" chips, toasts, the
      // verse-jump pill) are filled with the accent colour so they stand out
      // from the page, with the page colour as their text.
      + h + ' body :is(#back-chip,#sx-back,#bm-toast,.refbm-toast),'
      + h + ' body :is(#back-chip,#sx-back,#bm-toast,.refbm-toast) *'
      + '{background-color:' + accent + '!important;color:' + bg + '!important;border-color:' + accent + '!important}'
      + h + ' body :is(#back-chip,#sx-back,#bm-toast,.refbm-toast)'
      + '{box-shadow:0 3px 12px rgba(0,0,0,.35)!important;overflow:hidden}'
      // The bars at top and bottom and the panels that slide up are a shade
      // deeper than the page, with a clear edge, so they read as separate.
      + h + ' body :is([id$=-sheet],#rc),' + h + ' body :is([id$=-sheet],#rc) *:not(input):not(select):not(.ds-sw):not(.current):not(.cur):not(mark):not(.sx-mark)'
      + '{background-color:' + panel + '!important}'
      + h + ' body header{border-bottom:1px solid ' + line + '!important}'
      // The verse you are on, in the verse and chapter pickers, is filled in.
      + h + ' body :is(#vjump-sheet,#pk-sheet) :is(.vjump-num.current,.pk-n.cur){background-color:' + accent + '!important;color:' + bg + '!important;border-color:' + accent + '!important;font-weight:700!important}'
      + h + ' body #bar{border-top:1px solid ' + line + '!important}'
      + h + ' body #bar,' + h + ' body #bar *{background-color:' + panel + '!important}'
      + h + ' body :is(#ch-btn,.pk-chip,.pk-n){border-color:' + line + '!important}'
      + h + ' body #pk-sheet #pk-whole{background-color:' + accent + '!important;color:' + bg + '!important}'
      + h + ' body :is(.pk-sheet,.mo-sheet) .grab:before{background-color:' + line + '!important}'
      + h + ' body :is([id$=-sheet],#rc){border-top:2px solid ' + accent + '!important}';
  }

  var css =
    'html[data-base=slate]{--ink:#1d2937;--ink-2:#273547;--ink-3:#33435a;--parch:#e8e6e1;--parch-2:#dad8d2;--muted:#b3bdca;--faint:#9aa7b8;--gold:#dcbf78;--gold-soft:rgba(220,191,120,.6);--hair:rgba(220,191,120,.3);--hair-soft:rgba(232,230,225,.13);background:#1d2937}'
    + 'html[data-base=slate] body{background:#1d2937}'
    + 'html[data-base=slate] :is(header,.sx-head){background:#1d2937}'
    // Georgia: one sturdy book face for reading and titles.
    + 'html[data-font=georgia]{--text:Georgia,"Times New Roman",serif;--display:Georgia,"Times New Roman",serif}'
    +
    // Clear typeface: one sans-serif face everywhere, no long italic passages,
    // ordinary (lining) figures, a little more space between lines.
    'html[data-font=clear]{--text:"Atkinson Hyperlegible",Verdana,"Segoe UI",system-ui,sans-serif;--display:"Atkinson Hyperlegible",Verdana,"Segoe UI",system-ui,sans-serif}'
    + 'html[data-font=clear] body,html[data-font=clear] body *{font-family:"Atkinson Hyperlegible",Verdana,"Segoe UI",system-ui,sans-serif!important;font-feature-settings:normal!important;letter-spacing:normal!important}'
    + 'html[data-font=clear] body *:not(em):not(i):not(cite){font-style:normal!important}'
    + 'html[data-font=clear] main p,html[data-font=clear] main li{line-height:1.75!important}'
    // Heavier text: thin strokes thickened throughout.
    + 'html[data-bold] body,html[data-bold] body *{font-weight:600!important;-webkit-font-smoothing:auto!important}'
    + 'html[data-bold] body :is(strong,b,h1,h2,h3,h4){font-weight:800!important}'
    // Light: near-black on warm white, dark amber accents (7:1 contrast).
    + scheme('light', '#fbf7ef', '#161616', '#6b3f00', '#8a7350', '#c9bda6', '#f2d27a', '#161616', '#efe6d4')
    // Sepia: dark brown on warm paper (10:1), brown accents (7.3:1), amber highlights.
    + scheme('sepia', '#ecdcbc', '#3b2f22', '#6e4214', '#8f7550', '#d3c09a', '#e8c77a', '#3b2f22', '#e2cfa6')
    // High contrast: white on black, yellow accents.
    + scheme('contrast', '#000', '#fff', '#ffe14d', '#ffe14d', '#9a9a9a', '#ffe14d', '#000', '#111');

  var st = document.createElement('style');
  st.id = 'display-css';
  st.textContent = css;
  document.head.appendChild(st);

  apply(load('display-theme'), load('display-font'), load('display-bold') === '1');

  window.Display = {
    get: function () {
      return {
        theme: root.getAttribute('data-theme') || root.getAttribute('data-base') || 'night',
        font: root.getAttribute('data-font') || 'classic',
        bold: root.hasAttribute('data-bold')
      };
    },
    set: function (o) {
      var c = this.get();
      if (o.theme !== undefined) c.theme = o.theme;
      if (o.font !== undefined) c.font = o.font;
      if (o.bold !== undefined) c.bold = !!o.bold;
      save('display-theme', c.theme === 'slate' ? null : c.theme);
      save('display-font', c.font === 'georgia' ? null : c.font);
      save('display-bold', c.bold ? '1' : null);
      apply(c.theme, c.font, c.bold);
    }
  };

  // Another open page changed the settings: follow along.
  window.addEventListener('storage', function (e) {
    if (/^display-/.test(e.key || '')) apply(load('display-theme'), load('display-font'), load('display-bold') === '1');
  });
})();
