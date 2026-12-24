/* M19 guide: a box that shows the way and never acts (.claude/concepts/guide-never-acts.md). A person types "where is the
 * budget", "take me to campaigns", "the second row", "next tab" or "back"; the guide moves the view and points at what it
 * found. It never clicks, types, submits, approves, shares, signs in or out, or sends anything: nothing leaves the browser,
 * and there is no model. A Guide button in the top bar, "\" outside a field and Ctrl/Cmd+K open the box. Since 1.7.0.
 * Three parts, in this order:
 *   instant commands, a fixed grammar matched first: scroll up|down [N | a little | a lot], again | a little more (within 15 s
 *     of a scroll), top | bottom, next | previous tab, open | go to | take me to X, back | forward, close;
 *   "where is X": what is on screen in the main column and an open drawer, by role and accessible name, with role words
 *     ("button", "row", "tab", "result") and ordinals ("second", "last"). Not on screen: the search index (M15), when it is
 *     listed, as links to go to; Enter again goes to the first;
 *   the overlay: a ring, a circle, an arrow or a highlight on what was found, kept on it through scrolls and resizes and gone
 *     after 6 s; Esc clears it while it shows. Each move and each find is said with its kind and place ("Budget, column, in
 *     the details"): in the box's own line (role=status) while the box is open, else through Hub.say. Enter again on the same
 *     words, or "go there", moves the focus to what was found (the reach verb), so a keyboard or a screen reader gets there
 *     too; moving the focus is showing (guide-never-acts), and a control a person works themselves is never focused.
 * One frozen allowlist of verbs, Hub.guide.verbs. The planner, the dispatcher (Hub.guide.run(step)) and every handler check
 * it; anything else is refused with a reason the caller reads ({ ok: false, refused: true, why }). A command that asks the
 * guide to act ("click approve", "publish") is refused, and what it names is pointed at, labelled "you do this". So is any
 * match that is, or sits inside, a control a person works themselves: an approval bar (M11), a share control (M14), a comment
 * list (M12), a task's status buttons (M16), the account line (M13), a form field, or anything marked data-gd-never. Nothing
 * of those is ever focused or pressed for the person. "Open" follows only #/ routes the hub serves and data-d references of a
 * registered drawer type. An embedded page (M9) is pointed at as a whole: what is inside a frame is not read.
 * Back and forward take the page trail's steps (M18), and refuse a step to a route in skip; without page-trail they say so
 * rather than leave the hub. On a narrow screen an open drawer is a dialog: only what it holds is looked at.
 * A command waits for a move the guide started to be drawn; an answer overtaken by a newer command is dropped.
 * Under Hub.quiet() it does nothing and draws nothing, also when a walk starts while a search is read. Its box and overlay carry
 * data-pv-skip, data-review-skip, data-hs-skip and data-pick-pass. What it stores, all in sessionStorage under the hub's prefix
 * for the visit: the last 20 commands typed into the box (<prefix>:gd-history, for up-arrow recall) and the "\" key turned off
 * (<prefix>:gd-key). A move it makes writes the chassis's own view memory as a click would (the drawer's tab, a page's tab,
 * the page trail). Nothing else.
 *   HUB_DATA.guide: { key?: a second key instead of "\" (false: none; Ctrl/Cmd+K always works; a person can turn it off in
 *     the box, WCAG 2.1.4), skip?: [routes it never
 *     opens], words?: { <grammar key>: [phrases], ordinals?: { word: n }, roles?: { word: [roles] }, stop?: [words] } }
 *     The words are the grammar's, per language: a hub in another language sets them (FEATURE.md, "Guide").
 * List it after search (it reads the index) and after page-trail.
 *
 * The command grammar and the on-screen matcher are translated from freefall (https://github.com/walidboulanouar/freefall,
 * commit e0b2f1be2f5f8684e308940f31b69a8c8b5a5550, src/freefall/instant.py and src/freefall/live/resolve.py), under its
 * licence:
 *   MIT License
 *   Copyright (c) 2026 Freefall contributors
 *   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
 *   documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
 *   rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
 *   persons to whom the Software is furnished to do so, subject to the following conditions:
 *   The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
 *   Software.
 *   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
 *   WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
 *   COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
 *   OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 * The overlay, the allowlist and its checks, and the mapping onto the hub are this chassis's own. NOTICE-freefall.txt in the
 * feature folder holds the same notice. */
(function () {
  var H = Hub, esc = H.esc, t = H.t;
  H.labelDefaults({
    gdButton: 'Guide', gdTitle: 'Guide', gdField: 'Where is…, take me to…, next tab, back',
    gdHint: 'Ask where something is, or where to go. The guide points; you do the clicking.',
    gdFound: 'Here: {name}{about}.', gdFoundOf: 'Here: {name}{about}, {i} of {n}.', gdYouDoThis: 'You do this',
    gdAbout: ' ({role}, {where})', gdInMain: 'on the page', gdInDrawer: 'in the details', gdReach: 'Enter again to go there.',
    gdThere: 'On {name}.', gdNothingThere: 'Ask where something is first.', gdOffLimits: 'The guide does not go there: {what}.',
    gdKeyOn: 'The {key} key opens the guide. Turn it off', gdKeyOff: 'The {key} key is off. Turn it on', gdThatPlace: 'that address',
    gdRLink: 'link', gdRButton: 'button', gdRTab: 'tab', gdRField: 'field', gdRCheck: 'checkbox', gdRRow: 'row', gdRItem: 'item',
    gdRHeading: 'heading', gdRColumn: 'column', gdRCell: 'cell', gdRImage: 'image', gdRFrame: 'embedded page', gdRMenu: 'menu item', gdRText: 'text',
    gdYours: '{name}{about}: this one is yours to do.', gdUnder: 'The details cover the page: close them first.', gdNotHere: 'The guide only goes to what is on the page or in the details.', gdFrame: '{name}: an embedded page. The guide points at it, not inside it.',
    gdNotFound: 'Nothing on this page matches {q}.', gdReading: 'Reading the hub…',
    gdElsewhere: 'Not on this page. {n} in the hub, first {title}. Enter again to go there, or Tab to the list.',
    gdNoOpen: 'No page or item called {q}.', gdMoved: 'Now on {title}', gdOpened: 'Opened {title}', gdHere: 'Already on {title}',
    gdClosed: 'Closed the details', gdNoDrawer: 'No details are open.', gdScrolled: 'Scrolled {dir}', gdUp: 'up', gdDown: 'down',
    gdTop: 'At the top', gdBottom: 'At the bottom', gdNoAgain: 'Nothing to repeat.', gdNoTabs: 'There are no tabs here.',
    gdTab: 'Tab: {title}', gdNoBack: 'Nothing to go back to.', gdNoForward: 'Nothing to go forward to.',
    gdNoTrail: 'Back and forward need the page trail.', gdRefused: 'The guide only shows the way: it does not {verb}.',
    gdClose: 'Close the guide'
  });

  /* ─── the allowlist: one frozen list, deny by default (guide-never-acts §2) ─── */
  var VERBS = Object.freeze(['say', 'point', 'circle', 'arrow', 'highlight', 'reach', 'clear', 'scroll', 'route', 'tab', 'drawerOpen', 'drawerClose', 'trail', 'wait', 'done']);
  var listed = function (v) { return typeof v === 'string' && VERBS.indexOf(v) >= 0; };
  var MARKS = { point: 'gd-ring', circle: 'gd-circle', arrow: 'gd-arrow', highlight: 'gd-hl' };
  /* what a person works themselves: pointed at and labelled, never focused or pressed (guide-never-acts §5) */
  var NEVER = '.appr,[data-appr],[data-appr-set],.pv-share,.pv-do,[data-pv-make],[data-pv-publish],[data-pv-off],[data-pv-refresh],[data-pv-copy],[data-pv-tick],[data-cm-view],.ts-do,[data-ts-set],#hub-account,.hub-account,form,input,select,textarea,[contenteditable]:not([contenteditable="false"]),[data-gd-never]';
  var OWN = '[data-gd-own]';
  var opts = function () { return (window.HUB_DATA || {}).guide || {}; };
  var LOG = [];
  function note(rec) { LOG.push(rec); if (LOG.length > 50) LOG.shift(); return rec; }
  var said = '';
  /* with the box open its own line is the status (role=status), so the chassis's bubble is not drawn over it; else Hub.say */
  function tell(msg) { if (H.quiet()) return said; said = String(msg); if (panel && !panel.hidden) line(said); else { H.say(said); line(said); } return said; }
  /* refused: asked to act, or a step off the list, says it does not act; a place it may not go says so and names it */
  var ACTING = /^(not on the list|acting|no handler|not a step)/;
  function refuse(verb, why, what, silent, own) {
    var v = typeof verb === 'string' ? verb.slice(0, 40) : String(verb);
    var msg = own || (ACTING.test(why) ? t('gdRefused', { verb: v }) : t('gdOffLimits', { what: what || t('gdThatPlace') }));
    if (why !== 'quiet' && !silent) tell(msg);
    return note({ ok: false, refused: true, verb: v, why: why, said: why === 'quiet' ? '' : msg });
  }

  /* ─── the grammar: words per language, data a hub may replace (translated from freefall instant.py) ─── */
  var WORDS = {
    polite: ['please', 'can you', 'could you', 'would you', 'guide', 'hey guide'],
    scroll: ['scroll'], down: ['down'], up: ['up'], by: ['by'], times: ['times', 'notches', 'steps', 'lines'],
    lot: ['a lot', 'lots', 'much'], little: ['a little', 'a bit', 'a little bit', 'a tiny bit'], more: ['more'],
    again: ['again', 'once more', 'one more time', 'keep going', 'keep scrolling', 'scroll more', 'more'],
    littleMore: ['a little more', 'little more', 'a bit more', 'bit more', 'a tiny bit more', 'tiny bit more', 'a wee bit more'],
    next: ['next'], previous: ['previous', 'prev'], tab: ['tab'], switchTo: ['go to', 'switch to'],
    goThere: ['go there', 'take me there', 'go to it', 'focus it', 'focus there', 'get me there'],
    go: ['open', 'go to', 'take me to', 'jump to', 'navigate to', 'switch to', 'bring me to'],
    back: ['back', 'go back'], forward: ['forward', 'go forward'],
    close: ['close', 'close it', 'close this', 'close the details', 'close the drawer', 'close the panel'],
    top: ['top', 'the top', 'to the top', 'go to the top', 'scroll to the top', 'back to the top'],
    bottom: ['bottom', 'the bottom', 'to the bottom', 'go to the bottom', 'scroll to the bottom', 'the end'],
    where: ['where can i find', 'where do i find', 'how do i find', 'where is', 'where are', 'where s', 'wheres', 'find', 'find me', 'show me', 'point to', 'point at', 'which is', 'show', 'locate', 'look for'],
    articles: ['the', 'my', 'a', 'an', 'this', 'that'],
    /* asked to work a control: refused, and what they name is pointed at */
    clickLike: ['click', 'click on', 'double click', 'right click', 'press', 'tap', 'hit', 'select', 'choose', 'tick', 'untick', 'fill', 'fill in', 'toggle', 'expand', 'collapse'],
    /* asked to do something: refused, and a control named like it is pointed at */
    acting: ['type', 'write', 'enter', 'submit', 'send', 'approve', 'reject', 'publish', 'unpublish', 'share', 'delete', 'remove', 'save', 'sign in', 'sign out', 'log in', 'log out', 'login', 'logout', 'pay', 'buy', 'upload', 'download', 'copy', 'paste', 'edit', 'reply', 'comment', 'invite', 'rename', 'archive', 'zoom'],
    /* words that only say where to look, dropped when the search index is asked */
    scope: ['hub', 'site', 'app', 'anywhere', 'somewhere'],
    stop: ['the', 'a', 'an', 'on', 'in', 'of', 'to', 'at', 'for', 'please', 'that', 'this', 'it', 'one', 'element', 'named', 'called', 'labeled', 'labelled', 'with', 'list', 'page', 'screen', 'window', 'me', 'my', 'is', 'are', 's', 'there', 'here'],
    ordinals: { first: 1, '1st': 1, second: 2, '2nd': 2, third: 3, '3rd': 3, fourth: 4, '4th': 4, fifth: 5, '5th': 5, sixth: 6, '6th': 6, seventh: 7, '7th': 7, eighth: 8, '8th': 8, ninth: 9, '9th': 9, tenth: 10, '10th': 10, last: -1 },
    roles: {
      field: ['textbox', 'combobox'], box: ['textbox', 'combobox'], input: ['textbox', 'combobox'], textbox: ['textbox'], searchbox: ['textbox'],
      button: ['button', 'link', 'tab', 'checkbox', 'radio', 'menuitem'], link: ['link'], checkbox: ['checkbox'], tab: ['tab'], menu: ['menuitem'],
      row: ['row', 'item'], item: ['item', 'row', 'listitem'], result: ['listitem', 'row'], card: ['item'], tile: ['item'],
      heading: ['heading'], title: ['heading'], section: ['heading'], column: ['columnheader'],
      frame: ['frame'], preview: ['frame'], image: ['image'], picture: ['image'], photo: ['image']
    }
  };
  /* the words, a hub's over the defaults, in maps with no inherited keys, so "constructor" is only a word */
  function W() {
    var o = opts().words || {}, w = {}; Object.keys(WORDS).forEach(function (k) { w[k] = has(o, k) && o[k] != null ? o[k] : WORDS[k]; });
    var map = function (src) { var m = Object.create(null); Object.keys(src || {}).forEach(function (k) { var x = toks(k).join(' '); if (x) m[x] = src[k]; }); return m; };
    /* stop words as written ("mais" stays "mais", never the stem "mai"); ordinals and role words stemmed ("rows" is "row") */
    w.ord = map(w.ordinals); w.rw = map(w.roles); w.stopSet = Object.create(null); w.scopeSet = Object.create(null);
    (w.stop || []).concat(w.articles || []).forEach(function (x) { raw(x).forEach(function (y) { w.stopSet[y] = 1; }); });
    (w.scope || []).forEach(function (x) { raw(x).forEach(function (y) { w.scopeSet[y] = 1; }); });
    return w;
  }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  var NOTCH = 120, NOTCHES = 3, MAX_NOTCHES = 30, AGAIN_MS = 15000, FADE_MS = 6000, MAX_OPEN = 60;
  var WORD_RE = (function () { try { return new RegExp('[\\p{L}\\p{N}]+', 'gu'); } catch (x) { return /[a-z0-9À-ɏͰ-ϿЀ-ӿ]+/g; } })();
  function raw(s) { return H.norm(String(s == null ? '' : s)).match(WORD_RE) || []; }
  function stem(w) { return w.length > 3 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; }
  function toks(s) { return raw(s).map(stem); }
  /* the content words of a command: not a stop word as written, not an ordinal or a role word */
  function content(q, w, keepNamed) { return raw(q).filter(function (x) { var k = stem(x); return !w.stopSet[x] && (keepNamed || (w.ord[k] === undefined && w.rw[k] === undefined)); }); }
  function clean(text, w) {
    var s = H.norm(String(text || '')).replace(/[’'`]/g, ' ').replace(/[.!?,;:]+$/g, '').replace(/\s+/g, ' ').trim(), m;
    while ((m = lead(s, w.polite)) && m.rest) s = m.rest;
    return s.replace(/\s+please$/, '').trim();
  }
  /* the longest phrase in the list that s starts with, as whole words: { word, rest } or null */
  function lead(s, list) {
    var best = null;
    (list || []).forEach(function (p) { p = H.norm(p).trim(); if (p && (s === p || s.indexOf(p + ' ') === 0) && (!best || p.length > best.length)) best = p; });
    return best == null ? null : { word: best, rest: s.slice(best.length).trim() };
  }
  function is(s, list) { return (list || []).some(function (p) { return H.norm(p).trim() === s; }); }
  function bare(s, w) { var m; while ((m = lead(s, w.articles)) && m.rest) s = m.rest; return s; }

  /* an instant command, or null: the next part decides */
  var lastScroll = null;
  function instant(s, w) {
    var m, n;
    if (is(s, w.top)) return { kind: 'scroll', to: 'top' };
    if (is(s, w.bottom)) return { kind: 'scroll', to: 'bottom' };
    if ((m = lead(s, w.scroll)) && m.rest) {
      var dn = lead(m.rest, w.down), up = dn ? null : lead(m.rest, w.up), d = dn || up;
      if (d) {
        var r = d.rest; n = NOTCHES;
        if (r) {
          var by = lead(r, w.by); if (by && by.rest) r = by.rest;
          var num = /^(\d{1,3})(?: (.+))?$/.exec(r);
          if (num) { if (num[2] && !is(num[2], w.times)) return null; n = +num[1]; if (n < 1 || n > MAX_NOTCHES) return null; }
          else if (is(r, w.lot)) n = 8; else if (is(r, w.more)) n = NOTCHES; else if (is(r, w.little)) n = 1; else return null;
        }
        return { kind: 'scroll', dy: (dn ? 1 : -1) * n * NOTCH };
      }
    }
    var tb = lead(s, w.switchTo), rest = bare(tb && tb.rest ? tb.rest : s, w), nx = lead(rest, w.next), pv = nx ? null : lead(rest, w.previous);
    if ((nx || pv) && is((nx || pv).rest, w.tab)) return { kind: 'tab', dir: nx ? 1 : -1 };
    if (is(s, w.back)) return { kind: 'trail', dir: -1 };
    if (is(s, w.forward)) return { kind: 'trail', dir: 1 };
    if (is(s, w.close)) return { kind: 'close' };
    var little = is(s, w.littleMore);
    if (little || is(s, w.again)) return { kind: 'again', scale: little ? 0.5 : 1 };
    if ((m = lead(s, w.go)) && m.rest) {
      var name = bare(m.rest, w);
      if (name.length <= MAX_OPEN && name.split(' ').length <= 6) return { kind: 'open', q: name };
    }
    return null;
  }

  /* ─── what is on screen: role and accessible name (translated from freefall live/resolve.py match_ax) ─── */
  var CAND = 'a[href],button,input,select,textarea,summary,[role],[data-d],h1,h2,h3,h4,h5,h6,tr,th,td,li,dt,dd,p,label,img[alt],iframe,figcaption,caption,legend';
  var BOXES = /^(tablist|tabpanel|group|region|navigation|main|list|table|grid|rowgroup|status|search|form|dialog|alertdialog|document|application|toolbar|menu|menubar|tree|presentation|none|banner|complementary|contentinfo|log|marquee|timer|note|article|feed|figure)$/;
  function roleOf(el) {
    var r = (el.getAttribute('role') || '').trim().split(/\s+/)[0], tag = el.tagName;
    if (r) return r === 'searchbox' ? 'textbox' : r;
    if (tag === 'A') return el.hasAttribute('href') ? 'link' : 'text';
    if (tag === 'BUTTON' || tag === 'SUMMARY') return 'button';
    if (tag === 'INPUT') { var ty = String(el.type || 'text').toLowerCase(); return ty === 'hidden' ? '' : ty === 'checkbox' ? 'checkbox' : ty === 'radio' ? 'radio' : /^(button|submit|reset|image)$/.test(ty) ? 'button' : 'textbox'; }
    if (tag === 'TEXTAREA') return 'textbox';
    if (tag === 'SELECT') return 'combobox';
    if (/^H[1-6]$/.test(tag)) return 'heading';
    if (tag === 'TR') return 'row';
    if (tag === 'TH') return 'columnheader';
    if (tag === 'TD') return 'cell';
    if (tag === 'IFRAME') return 'frame';
    if (tag === 'IMG') return 'image';
    if (el.hasAttribute('data-d')) return 'item';
    if (tag === 'LI') return 'listitem';
    return 'text';
  }
  function nameOf(el) {
    var tag = el.tagName, n = el.getAttribute('aria-label') || '';
    if (!n && el.getAttribute('aria-labelledby')) n = el.getAttribute('aria-labelledby').split(/\s+/).map(function (id) { var x = document.getElementById(id); return x ? x.textContent : ''; }).join(' ');
    if (!n && el.labels && el.labels.length) n = [].map.call(el.labels, function (l) { return l.textContent; }).join(' ');
    if (!n && tag === 'IMG') n = el.getAttribute('alt') || '';
    if (!n && tag === 'IFRAME') n = el.getAttribute('title') || '';
    if (!n && tag === 'INPUT' && /^(button|submit|reset)$/i.test(el.type || '')) n = el.value || '';
    if (!n && /^(INPUT|TEXTAREA|SELECT)$/.test(tag)) n = el.getAttribute('placeholder') || el.getAttribute('title') || '';
    if (!n && !/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) n = textOf(el);
    if (!String(n).trim()) n = el.getAttribute('title') || '';
    return String(n).replace(/\s+/g, ' ').trim().slice(0, 200);
  }
  /* the text of an element with a space between the text of each child, so "Dovetail" and "Making" stay two words */
  function textOf(el) {
    var out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, len = 0;
    while ((n = w.nextNode()) && len < 400) { var v = n.nodeValue.trim(); if (v && !(n.parentNode && n.parentNode.closest && n.parentNode.closest('script,style,template,[aria-hidden="true"]'))) { out.push(v); len += v.length + 1; } }
    return out.join(' ');
  }
  /* what to call a match out loud: a row or an item by its first words, anything long cut at a word */
  function shortName(c) {
    var n = c.name; if (n.length <= 60) return n;
    var first = /^(row|item|listitem|cell)$/.test(c.role) ? firstText(c.el) : '';
    if (first && first.length <= 60) return first;
    return n.slice(0, 60).replace(/\s+\S*$/, '') + '…';
  }
  function narrow() { return !(window.matchMedia && window.matchMedia('(min-width:1200px)').matches); }
  function drawerOpen() { var d = document.getElementById('app-drawer'); return !!(d && d.classList.contains('open')); }
  /* the main column and an open drawer; on a narrow screen an open drawer is a dialog over main, so only the drawer */
  function roots() {
    var out = [], m = document.getElementById('app-main'), d = document.getElementById('app-drawer'), open = drawerOpen();
    if (m && !(open && narrow())) out.push(m); if (open) out.push(d);
    return out;
  }
  function firstText(el) { var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), x; while ((x = w.nextNode())) { var v = x.nodeValue.trim(); if (v && !(x.parentNode.closest && x.parentNode.closest('script,style,template,[aria-hidden="true"]'))) return v; } return ''; }
  /* what an item is called: its label, else its first words ("Veneer", not the definition that follows) */
  function titleName(el) { return (el.getAttribute('aria-label') || firstText(el) || nameOf(el)).replace(/\s+/g, ' ').trim(); }
  function hidden(el) { return !!el.closest('[hidden],[aria-hidden="true"],[inert],' + OWN + ',' + H.reviewChrome) || !el.getClientRects().length; }
  function candidates() {
    var out = [], seen = 0;
    roots().forEach(function (root) {
      [].some.call(root.querySelectorAll(CAND), function (el) {
        if (++seen > 4000) return true;
        var role = roleOf(el); if (!role || BOXES.test(role)) return false;
        var name = nameOf(el); if (!name && role !== 'frame') return false;
        out.push({ el: el, role: role, name: name, words: toks(name) });
        return false;
      });
    });
    return out;
  }
  function score(tw, roles, c) {
    var cw = c.words, s;
    if (!tw.length) s = roles ? 0.6 : 0;
    else s = tw.filter(function (w) { return cw.indexOf(w) >= 0 || cw.some(function (x) { return x.length > 2 && (x.indexOf(w) === 0 || w.indexOf(x) === 0); }); }).length / tw.length;
    if (roles) s = roles.indexOf(c.role) >= 0 ? s + 0.3 : s * 0.5;
    if (c.role === 'text') s *= 0.8;
    return Math.min(s, 1);
  }
  /* the best match on screen for words, with ordinals ("the second result"); roleHint narrows the roles when the words name none */
  function match(q, roleHint) {
    var w = W(), ord = w.ord, rw = w.rw, all = raw(q).filter(function (x) { return !w.stopSet[x]; }).map(stem), ordinal = null, roles = null;
    all.forEach(function (x) {
      if (ordinal == null && typeof ord[x] === 'number' && (ord[x] === -1 || ord[x] >= 1)) ordinal = Math.floor(ord[x]);
      if (Array.isArray(rw[x])) roles = (roles || []).concat(rw[x].filter(function (y) { return typeof y === 'string'; }));
    });
    if (!roles && roleHint) roles = roleHint;
    var tw = content(q, w).map(stem);
    var scored = [];
    candidates().forEach(function (c) { var s = score(tw, roles, c); if (s > 0 && !hidden(c.el)) { var r = c.el.getBoundingClientRect(); c.x = r.left; c.y = r.top; scored.push([s, c]); } });
    if (!scored.length) return null;
    var best = Math.max.apply(null, scored.map(function (x) { return x[0]; }));
    if (best < 0.5) return null;
    var pick, i = 0, n = 1;
    if (ordinal == null) {
      /* the highest score; then the one whose name holds the fewest other words, so a link beats the row it sits in; then the top */
      scored.sort(function (a, b) { return b[0] - a[0] || a[1].words.length - b[1].words.length || a[1].y - b[1].y; });
      pick = scored[0][1];
    } else {
      /* among good matches keep the most common role (the result rows rather than the heading that also says "results"), then
       * count in reading order */
      var group = scored.filter(function (x) { return x[0] >= best - 0.15; }), counts = Object.create(null);
      /* counted in one column: the one holding more of the good matches, the drawer on a tie */
      var inD = group.filter(function (x) { return !!x[1].el.closest('#app-drawer'); });
      group = inD.length * 2 >= group.length ? (inD.length ? inD : group) : group.filter(function (x) { return !x[1].el.closest('#app-drawer'); });
      group.forEach(function (x) { counts[x[1].role] = (counts[x[1].role] || 0) + 1; });
      var role = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || (a === 'text') - (b === 'text'); })[0];
      var row = group.map(function (x) { return x[1]; }).filter(function (c) { return c.role === role; }).sort(function (a, b) { return Math.round(a.y / 8) - Math.round(b.y / 8) || a.x - b.x; });
      i = ordinal === -1 ? row.length - 1 : ordinal - 1; n = row.length;
      if (!(i >= 0 && i < row.length)) return null;
      pick = row[i];
    }
    return { el: pick.el, name: shortName(pick) || t('gdTitle'), role: pick.role, never: never(pick.el), frame: pick.role === 'frame', i: i + 1, n: n, ordinal: ordinal != null };
  }
  function never(el) { return !!(el && el.closest && el.closest(NEVER)); }
  var ROLE_LABEL = { link: 'gdRLink', button: 'gdRButton', tab: 'gdRTab', textbox: 'gdRField', combobox: 'gdRField', checkbox: 'gdRCheck', radio: 'gdRCheck', row: 'gdRRow', item: 'gdRItem', listitem: 'gdRItem', heading: 'gdRHeading', columnheader: 'gdRColumn', cell: 'gdRCell', image: 'gdRImage', frame: 'gdRFrame', menuitem: 'gdRMenu', text: 'gdRText' };
  /* " (button, in the details)": what a match is and where, for those who cannot see the ring */
  function about(el) {
    var k = ROLE_LABEL[roleOf(el)], where = el.closest('#app-drawer') ? t('gdInDrawer') : t('gdInMain');
    return k ? t('gdAbout', { role: t(k), where: where }) : '';
  }

  /* ─── the overlay: a mark kept on what was found ─── */
  var ov = null, mark = null, fadeTimer = null, raf = 0;
  function overlay() {
    if (ov) return ov;
    ov = document.createElement('div'); ov.className = 'gd-overlay'; ov.setAttribute('aria-hidden', 'true');
    ['data-gd-own', 'data-pv-skip', 'data-review-skip', 'data-hs-skip', 'data-pick-pass'].forEach(function (a) { ov.setAttribute(a, ''); });
    document.body.appendChild(ov); return ov;
  }
  function clearMark() { clearTimeout(fadeTimer); if (mark) { mark.box.remove(); mark = null; } }
  function draw(kind, el, tag) {
    clearMark();
    var box = document.createElement('div'); box.className = 'gd-mark ' + MARKS[kind];
    if (kind === 'arrow') box.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16h22M15 6l10 10-10 10"/></svg>';
    if (tag) { var s = document.createElement('span'); s.className = 'gd-tag'; s.textContent = tag; box.appendChild(s); }
    overlay().appendChild(box); mark = { el: el, box: box, kind: kind };
    place(); follow(mark, 0, null);
    fadeTimer = setTimeout(function () { var m = mark; if (!m) return; m.box.classList.add('gd-fade'); fadeTimer = setTimeout(function () { if (mark === m) clearMark(); }, 700); }, FADE_MS);
  }
  /* kept on its element, and hidden while the element is scrolled out of its column */
  function place() {
    raf = 0; if (!mark) return;
    if (!mark.el.isConnected) { clearMark(); return; }
    var r = mark.el.getBoundingClientRect(), box = mark.box, col = mark.el.closest('#drawer-body,#app-main'), c = col ? col.getBoundingClientRect() : null;
    var out = !r.width && !r.height || (c && (r.bottom < c.top || r.top > c.bottom || r.right < c.left || r.left > c.right));
    box.style.visibility = out ? 'hidden' : '';
    if (mark.kind === 'arrow') {
      var room = r.left > 44, s = 32;
      box.classList.toggle('gd-down', !room);
      box.style.left = (room ? r.left - s - 6 : r.left + Math.min(r.width, 200) / 2 - s / 2) + 'px';
      box.style.top = (room ? r.top + r.height / 2 - s / 2 : r.top - s - 6) + 'px';
      box.style.width = box.style.height = s + 'px';
      return;
    }
    var pad = mark.kind === 'circle' ? 10 : 4;
    box.style.left = r.left - pad + 'px'; box.style.top = r.top - pad + 'px';
    box.style.width = r.width + pad * 2 + 'px'; box.style.height = r.height + pad * 2 + 'px';
  }
  function track() { if (mark && !raf) raf = requestAnimationFrame(place); }
  function markShows() { return !!mark && mark.box.style.visibility !== 'hidden' && !mark.box.classList.contains('gd-fade'); }
  /* a drawer sliding in moves its content with no scroll or resize: follow the element each frame until it has stood still for 10 frames, at most 1.5 s */
  function follow(m, n, last) {
    requestAnimationFrame(function () {
      if (mark !== m || n > 90) return;
      var r = m.el.getBoundingClientRect(), at = r.left + ',' + r.top + ',' + r.width + ',' + r.height;
      if (at !== (last && last.at)) { place(); last = { at: at, still: 0 }; } else last.still++;
      if (last.still < 10) follow(m, n + 1, last);
    });
  }
  document.addEventListener('scroll', track, true);
  window.addEventListener('resize', track);
  var reduced = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  /* in view in its column, above the box when the box is open over it */
  function inView(el) {
    var r = el.getBoundingClientRect(), col = el.closest('#drawer-body,#app-main'), c = col ? col.getBoundingClientRect() : { top: 0, bottom: innerHeight, left: 0, right: innerWidth };
    var bottom = c.bottom, pb = panel && !panel.hidden ? panel.getBoundingClientRect() : null;
    if (pb && pb.left < c.right && pb.right > c.left && pb.top < bottom) bottom = Math.max(c.top + 40, pb.top - 8);
    /* scrollTo an absolute place: called again while a smooth scroll runs, it aims at the same place */
    var behavior = reduced() ? 'auto' : 'smooth';
    /* sideways first, in a wide table's own scroller, whether or not the row is in view */
    for (var x = el.parentElement; x && x !== col; x = x.parentElement) {
      if (x.scrollWidth > x.clientWidth && /auto|scroll/.test(getComputedStyle(x).overflowX)) {
        var xr = x.getBoundingClientRect(), dx = r.left < xr.left ? r.left - xr.left - 8 : r.right > xr.right ? r.right - xr.right + 8 : 0;
        if (dx) x.scrollTo({ left: x.scrollLeft + dx, behavior: behavior }); break;
      }
    }
    if (r.top >= c.top && r.bottom <= bottom) return;
    if (col && col.scrollHeight > col.clientHeight) {
      var room = bottom - c.top, dy = r.height > room ? r.top - c.top - 8 : r.top - c.top - (room - r.height) / 2; col.scrollTo({ top: col.scrollTop + dy, behavior: behavior });
    }
    else el.scrollIntoView({ block: r.height > bottom - c.top ? 'start' : 'center', inline: 'nearest', behavior: behavior });
  }

  /* ─── moving the view: the address (#/ routes the hub serves only), the drawer, a column's scroll ─── */
  function skipped(path) { return (opts().skip || []).some(function (r) { return path === r || path.indexOf(String(r).replace(/\/$/, '') + '/') === 0; }); }
  function checkHref(href) {
    if (typeof href !== 'string' || !/^#\/[^\s"'<>\\]*$/.test(href)) return 'not a #/ route of this hub';
    var path = href.slice(1).split('?')[0];
    if (!H.match(path)) return 'no route serves it';
    if (skipped(path)) return 'skipped';
    return null;
  }
  function checkRef(ref) {
    if (typeof ref !== 'string' || !/^[A-Za-z0-9_-]+:[^\s"'<>]+$/.test(ref)) return 'not a drawer reference';
    if (H.drawers().indexOf(ref.slice(0, ref.indexOf(':'))) < 0) return 'no drawer of that type';
    return null;
  }
  /* resolves once the address change is drawn */
  /* a drawer opens and closes in place (no hashchange): the next command waits one frame for it */
  function frame() { return new Promise(function (ok) { var d = false, fin = function () { if (!d) { d = true; setTimeout(ok, 0); } }; requestAnimationFrame(fin); setTimeout(fin, 100); }); }
  function drawn() {
    return new Promise(function (ok) {
      var over = false, fin = function () { if (over) return; over = true; window.removeEventListener('hashchange', on); setTimeout(ok, 0); };
      var on = function () { requestAnimationFrame(fin); };
      window.addEventListener('hashchange', on); setTimeout(fin, 1500);
    });
  }
  function titleOf(href) {
    var path = href.slice(1).split('?')[0], n = H.navFind(path);
    return (H.titles || {})[path] || (n && n.label) || path;
  }
  /* a move asked from the box keeps the focus in the box: the chassis's redraw focuses main or the drawer's close button a
   * moment later, and a person still typing would lose their keys */
  var holdUntil = 0;
  /* a move the guide started and the page has not drawn yet: the next command waits for it, so it is read on the new page */
  var pending = Promise.resolve();
  function moving(wait) { pending = wait.then(function () {}, function () {}); return wait; }
  function hold() { if (panel && !panel.hidden && ownEl(document.activeElement)) holdUntil = Date.now() + 800; }
  document.addEventListener('focusin', function (e) {
    if (Date.now() < holdUntil && panel && !panel.hidden && e.target && (e.target.id === 'app-main' || e.target.id === 'drawer-close')) focusOwn(field());
  }, true);
  function go(href) {
    if (location.hash === href) { tell(t('gdHere', { title: titleOf(href) })); return Promise.resolve(note({ ok: true, verb: 'route', href: href })); }
    var wait = moving(drawn()); hold(); location.hash = href;
    return wait.then(function () { if (H.quiet()) return note({ ok: false, verb: 'route', href: href, why: 'quiet' }); var h1 = document.querySelector('#app-main h1'); tell(t('gdMoved', { title: (h1 && h1.textContent.trim()) || titleOf(href) })); return note({ ok: true, verb: 'route', href: href }); });
  }
  function scroller() {
    if (drawerOpen() && narrow()) return document.getElementById('drawer-body');
    return document.getElementById('app-main');
  }

  /* ─── the handlers: one per listed verb, each checking the list again (guide-never-acts §3) ─── */
  function handler(verb, fn) {
    return function (step) {
      if (!listed(verb) || !step || step.verb !== verb) return refuse(step && step.verb, 'not on the list (handler)');
      if (H.quiet()) return refuse(verb, 'quiet');
      return fn(step);
    };
  }
  function ownEl(el) { return !!(el && el.closest && el.closest(OWN)); }
  function pointAt(kind) {
    return handler(kind, function (s) {
      var hit = s.el ? null : typeof s.q === 'string' ? match(s.q) : null, el = s.el || (hit && hit.el);
      if (!el || !el.nodeType || el.nodeType !== 1 || !el.isConnected || ownEl(el)) { tell(t('gdNotFound', { q: s.q || '' })); return note({ ok: false, verb: kind, why: 'nothing to point at' }); }
      var name = String(s.name || (hit && hit.name) || shortName({ el: el, role: roleOf(el), name: nameOf(el) })).slice(0, 120), yours = never(el) || s.never === true;
      var ab = about(el), n = Math.floor(+s.n) || 1, i = Math.floor(+s.i) || 1;
      var msg = yours ? t('gdYours', { name: name, about: ab }) : roleOf(el) === 'frame' ? t('gdFrame', { name: name }) : n > 1 ? t('gdFoundOf', { name: name, about: ab, i: i, n: n }) : t('gdFound', { name: name, about: ab });
      found = yours || roleOf(el) === 'frame' ? null : { el: el, name: name };
      if (found && panel && !panel.hidden) msg += ' ' + t('gdReach');
      /* said before it is scrolled to: the box grows with what it says, and what is found must end above it */
      if (!s.silent) tell(msg);
      inView(el); draw(kind, el, yours ? t('gdYouDoThis') : '');
      return note({ ok: true, verb: kind, yours: yours, said: msg });
    });
  }
  var DO = {
    say: handler('say', function (s) { tell(String(s.text == null ? '' : s.text).slice(0, 300)); return note({ ok: true, verb: 'say' }); }),
    point: pointAt('point'), circle: pointAt('circle'), arrow: pointAt('arrow'), highlight: pointAt('highlight'),
    /* the focus to what was found: showing, never on a control a person works themselves nor on the guide's own box */
    reach: handler('reach', function (s) {
      var el = s.el;
      /* only what the guide looks at (the main column, an open drawer), shown, enabled, and not an embedded page */
      if (!el || el.nodeType !== 1 || !el.isConnected || ownEl(el) || hidden(el) || el.disabled || el.getAttribute('aria-disabled') === 'true' || getComputedStyle(el).visibility !== 'visible') { tell(t('gdNothingThere')); return note({ ok: false, verb: 'reach', why: 'nothing to reach' }); }
      if (!roots().some(function (r) { return r.contains(el); })) {
        if (el.closest('#app-main') && drawerOpen() && narrow()) return refuse('reach', 'under the details', '', false, t('gdUnder'));
        return refuse('reach', 'outside the page', '', false, t('gdNotHere'));
      }
      if (roleOf(el) === 'frame') return refuse('reach', 'an embedded page', '', false, t('gdFrame', { name: String(nameOf(el) || '').slice(0, 120) }));
      if (never(el)) return refuse('reach', 'yours', '', false, t('gdYours', { name: String(s.name || nameOf(el)).slice(0, 120), about: about(el) }));
      if (!reachTo(el)) { tell(t('gdNothingThere')); return note({ ok: false, verb: 'reach', why: 'takes no focus' }); }
      found = null; clearMark();
      tell(t('gdThere', { name: String(s.name || shortName({ el: el, role: roleOf(el), name: nameOf(el) })).slice(0, 120) }));
      return note({ ok: true, verb: 'reach' });
    }),
    clear: handler('clear', function () { clearMark(); return note({ ok: true, verb: 'clear' }); }),
    scroll: handler('scroll', function (s) {
      var box = scroller(), smooth = reduced() ? 'auto' : 'smooth'; if (!box) return note({ ok: false, verb: 'scroll', why: 'no column' });
      if (s.to === 'top' || s.to === 'bottom') { box.scrollTo({ top: s.to === 'top' ? 0 : box.scrollHeight, behavior: smooth }); tell(t(s.to === 'top' ? 'gdTop' : 'gdBottom')); return note({ ok: true, verb: 'scroll', to: s.to }); }
      var dy = Math.max(-20000, Math.min(20000, Math.round(+s.dy || 0))); if (!dy) return note({ ok: false, verb: 'scroll', why: 'no distance' });
      box.scrollBy({ top: dy, behavior: smooth }); lastScroll = { at: Date.now(), dy: dy };
      tell(t('gdScrolled', { dir: t(dy > 0 ? 'gdDown' : 'gdUp') }));
      return note({ ok: true, verb: 'scroll', dy: dy });
    }),
    route: handler('route', function (s) { var why = checkHref(s.href); if (why) return refuse('route', why, why === 'skipped' ? titleOf(s.href) : ''); return go(s.href); }),
    tab: handler('tab', function (s) {
      var dtabs = [].slice.call(document.querySelectorAll('#app-drawer.open #drawer-body .dtabs [role="tab"][data-dt]'));
      if (s.key != null) {
        var b = dtabs.filter(function (x) { return x.getAttribute('data-dt') === String(s.key); })[0];
        if (!b) return note({ ok: false, verb: 'tab', why: 'no such tab' });
        H.tab(String(s.key)); tell(t('gdTab', { title: b.textContent.trim() })); return note({ ok: true, verb: 'tab', key: s.key });
      }
      var dir = +s.dir < 0 ? -1 : 1;
      if (dtabs.length > 1) {
        var at = dtabs.map(function (x) { return x.getAttribute('aria-selected'); }).indexOf('true'), to = dtabs[(at + dir + dtabs.length) % dtabs.length];
        H.tab(to.getAttribute('data-dt')); tell(t('gdTab', { title: to.textContent.trim() })); return note({ ok: true, verb: 'tab', key: to.getAttribute('data-dt') });
      }
      var mt = [].slice.call(document.querySelectorAll('#app-main .mtabs[role="tablist"] a[role="tab"][href^="#/"]'));
      if (mt.length > 1) {
        /* the next tab the guide may open, passing over those in skip */
        var i = mt.map(function (x) { return x.getAttribute('aria-selected'); }).indexOf('true'), next = null, why = null;
        for (var k = 1; k < mt.length && !next; k++) { var c = mt[(i + dir * k + mt.length * k) % mt.length]; if (!(why = checkHref(c.getAttribute('href')))) next = c; }
        if (!next) return refuse('tab', why || 'no tab', mt[(i + dir + mt.length) % mt.length].textContent.trim());
        return go(next.getAttribute('href')).then(function (r) { if (r.ok) tell(t('gdTab', { title: next.textContent.trim() })); return r; });
      }
      tell(t('gdNoTabs')); return note({ ok: false, verb: 'tab', why: 'no tabs' });
    }),
    drawerOpen: handler('drawerOpen', function (s) {
      var why = checkRef(s.ref); if (why) return refuse('drawerOpen', why, typeof s.ref === 'string' ? s.ref.slice(0, 60) : '');
      moving(frame()); hold(); if (!H.open(s.ref)) { tell(t('gdNoOpen', { q: s.ref })); return note({ ok: false, verb: 'drawerOpen', why: 'gone' }); }
      tell(t('gdOpened', { title: (document.getElementById('drawer-title') || {}).textContent || s.ref }));
      return note({ ok: true, verb: 'drawerOpen', ref: s.ref });
    }),
    drawerClose: handler('drawerClose', function () {
      var d = document.getElementById('app-drawer');
      if (!d || !d.classList.contains('open')) { tell(t('gdNoDrawer')); return note({ ok: false, verb: 'drawerClose', why: 'none open' }); }
      moving(frame()); hold(); H.close(); tell(t('gdClosed')); return note({ ok: true, verb: 'drawerClose' });
    }),
    trail: handler('trail', function (s) {
      var dir = +s.dir < 0 ? -1 : 1;
      if (!H.pageTrail || !H.pageTrail.step) { tell(t('gdNoTrail')); return note({ ok: false, verb: 'trail', why: 'no page trail' }); }
      var tr = H.pageTrail(), to = tr && tr.list ? tr.list[tr.at + dir] : null;
      if (to == null) { tell(t(dir < 0 ? 'gdNoBack' : 'gdNoForward')); return note({ ok: false, verb: 'trail', why: 'end of the trail' }); }
      /* the step goes through the same check as a route: never to a route in skip */
      var why = checkHref('#' + to); if (why) return refuse('trail', why, why === 'skipped' ? titleOf('#' + to) : '');
      var wait = drawn(); hold();
      if (!H.pageTrail.step(dir)) { tell(t(dir < 0 ? 'gdNoBack' : 'gdNoForward')); return note({ ok: false, verb: 'trail', why: 'end of the trail' }); }
      moving(wait);
      return wait.then(function () { if (H.quiet()) return note({ ok: false, verb: 'trail', why: 'quiet' }); var h1 = document.querySelector('#app-main h1'); tell(t('gdMoved', { title: h1 ? h1.textContent.trim() : location.hash })); return note({ ok: true, verb: 'trail', dir: dir }); });
    }),
    wait: handler('wait', function (s) { var ms = Math.max(0, Math.min(5000, +s.ms || 0)); return new Promise(function (ok) { setTimeout(function () { ok(note({ ok: true, verb: 'wait' })); }, ms); }); }),
    done: handler('done', function (s) { if (s.text) tell(String(s.text).slice(0, 300)); return note({ ok: true, verb: 'done' }); })
  };
  Object.freeze(DO);

  /* the dispatcher: refuses what is not listed, whatever asked (guide-never-acts §3) */
  function run(step) {
    if (!step || typeof step !== 'object') return Promise.resolve(refuse(String(step), 'not a step'));
    if (H.quiet()) return Promise.resolve(refuse(step.verb, 'quiet'));
    if (!listed(step.verb)) return Promise.resolve(refuse(step.verb, 'not on the list'));   /* the dispatcher's check */
    var fn = Object.prototype.hasOwnProperty.call(DO, step.verb) ? DO[step.verb] : null;
    if (!fn) return Promise.resolve(refuse(step.verb, 'no handler'));
    return Promise.resolve().then(function () { return fn(step); }).then(null, function (e) { return note({ ok: false, verb: step.verb, why: String(e && e.message || e) }); });
  }
  /* the planner's check: a plan with any verb off the list runs nothing (guide-never-acts §3) */
  function perform(steps) {
    var bad = steps.filter(function (s) { return !s || !listed(s.verb); })[0];
    if (bad) return Promise.resolve({ ok: false, said: refuse(bad && bad.verb, 'not on the list (planner)').said, steps: [] });
    var out = [];
    return steps.reduce(function (p, s) { return p.then(function (stop) { if (stop) return true; return run(s).then(function (r) { out.push(r); return r.refused === true; }); }); }, Promise.resolve(false))
      .then(function () { return { ok: out.length > 0 && out.every(function (r) { return r.ok; }), said: said, steps: out }; });
  }

  /* ─── where to open: the menu, page titles, tabs, items on screen, then the search index ─── */
  function nameScore(tw, name) {
    var cw = toks(name); if (!tw.length || !cw.length) return 0;
    var hit = tw.filter(function (w) { return cw.indexOf(w) >= 0 || cw.some(function (x) { return x.length > 2 && (x.indexOf(w) === 0 || w.indexOf(x) === 0); }); }).length / tw.length;
    return hit + (hit === 1 && cw.every(function (x) { return tw.indexOf(x) >= 0; }) ? 0.2 : 0);
  }
  /* the words to search the index for: without the articles, stop words, ordinals and role words a command carries */
  function searchWords(q) {
    /* role words and ordinals stay: "box joint" is a name; only stop words and where-to-look words go */
    var brand = raw(((window.HUB_CONFIG || {}).brand || {}).name).join(' ');
    var w = W(), ws = content(q, w, true).filter(function (x) { return !w.scopeSet[x]; }).join(' ');
    /* the hub's own name, as a whole phrase ("in the Rivet & Oak hub"), says where to look; one of its words alone may be a name */
    if (brand && brand.indexOf(' ') > 0) ws = (' ' + ws + ' ').split(' ' + brand + ' ').join(' ').trim();
    return ws || q;
  }
  function searchHits(q) {
    if (!H.search || !H.search.index || !H.search.find) return Promise.resolve([]);
    line(t('gdReading')); q = searchWords(q);
    return Promise.resolve(H.search.index()).then(function () {
      var seen = Object.create(null);
      return H.search.find(q).filter(function (h) { if (checkHref(h.href) || seen[h.href]) return false; seen[h.href] = 1; return true; }).slice(0, 5).map(function (h) { return { title: h.title, where: h.where || '', href: h.href }; });
    }, function () { return []; });
  }
  function whereTo(q) {
    var w = W(), tw = content(q, w, true).map(stem), best = null;
    var take = function (name, step, rank) {
      if (step.verb === 'route' ? checkHref(step.href) : step.verb === 'drawerOpen' ? checkRef(step.ref) : false) return;
      var s = nameScore(tw, name); if (s >= 0.5 && (!best || s > best.s || (s === best.s && rank < best.rank))) best = { s: s, name: name, step: step, rank: rank };
    };
    (function walk(list) { list.forEach(function (n) { if (n.route) take(n.label || '', { verb: 'route', href: '#' + n.route }, 0); if (n.children) walk(n.children); }); })(H.navItems());
    Object.keys(H.titles || {}).forEach(function (r) { if (r.charAt(0) === '/') take(H.titles[r], { verb: 'route', href: '#' + r }, 1); });
    document.querySelectorAll('#app-main .mtabs a[role="tab"][href^="#/"]').forEach(function (a) { take(a.textContent, { verb: 'route', href: a.getAttribute('href') }, 2); });
    document.querySelectorAll('#app-drawer.open #drawer-body .dtabs [data-dt]').forEach(function (b) { take(b.textContent, { verb: 'tab', key: b.getAttribute('data-dt') }, 2); });
    roots().forEach(function (r) { r.querySelectorAll('[data-d]').forEach(function (el) { if (!hidden(el) && !never(el)) take(titleName(el), { verb: 'drawerOpen', ref: el.getAttribute('data-d') }, 3); }); });
    if (best) return Promise.resolve({ steps: [best.step] });
    /* from the index only a page or an item whose title holds the words: "open brand" never lands on a page that mentions it */
    return searchHits(q).then(function (hits) { var h = hits.filter(function (x) { return nameScore(tw, x.title) >= 0.5; })[0]; return h ? { steps: [{ verb: 'route', href: h.href }] } : null; });
  }

  /* ─── the planner: a typed command to steps ─── */
  var lastHits = null, found = null, seq = 0;
  /* an answer that comes after a newer command was typed is dropped: it neither moves nor says anything */
  var boxSeq = 0;   /* bumped when the box closes: drops only the commands typed into it */
  var STALE = function () { return { ok: false, stale: true, said: '', steps: [] }; };
  /* a command counts from when it was given: one overtaken while it waits for a move to be drawn (a newer command, the box
   * closed) never runs */
  function ask(text) { var at = ++seq; return pending.then(function () { return at !== seq ? STALE() : askNow(text); }); }
  /* box: the boxSeq a command typed into the box was given at; a planner's command has none, so closing the box leaves it */
  function askNow(text, box) {
    if (H.quiet()) return Promise.resolve({ ok: false, said: '', steps: [refuse('ask', 'quiet')] });
    var w = W(), s = clean(text, w), it, m, my = ++seq, h0 = location.hash;
    /* overtaken: a newer command, the person moving the page themselves, or the box closed while it waited */
    var gone = function () { return my !== seq || location.hash !== h0 || (box != null && box !== boxSeq); };
    lastHits = null; hits([]);
    if (!s) return Promise.resolve({ ok: false, said: '', steps: [] });
    if (is(s, w.goThere)) {
      var f = found;
      if (!f || !f.el.isConnected) { tell(t('gdNothingThere')); return Promise.resolve({ ok: false, said: said, steps: [] }); }
      return perform([{ verb: 'reach', el: f.el, name: f.name }]);
    }
    found = null;
    if ((it = instant(s, w))) {
      if (it.kind === 'scroll') return perform([it.to ? { verb: 'scroll', to: it.to } : { verb: 'scroll', dy: it.dy }]);
      if (it.kind === 'again') {
        if (!lastScroll || Date.now() - lastScroll.at > AGAIN_MS) { tell(t('gdNoAgain')); return Promise.resolve({ ok: false, said: said, steps: [] }); }
        var dy = Math.round(lastScroll.dy * it.scale); if (Math.abs(dy) < 40) dy = dy < 0 ? -40 : 40;
        return perform([{ verb: 'scroll', dy: dy }]);
      }
      if (it.kind === 'tab') return perform([{ verb: 'tab', dir: it.dir }]);
      if (it.kind === 'trail') return perform([{ verb: 'trail', dir: it.dir }]);
      if (it.kind === 'close') return perform([{ verb: 'drawerClose' }]);
      if (it.kind === 'open') return whereTo(it.q).then(function (p) {
        if (gone()) return STALE();
        if (H.quiet()) return { ok: false, said: '', steps: [refuse('ask', 'quiet')] };
        if (p) return perform(p.steps);
        tell(t('gdNoOpen', { q: it.q })); return { ok: false, said: said, steps: [] };
      });
    }
    /* asked to act: refused, and what it names is pointed at as theirs (guide-never-acts §6) */
    var cl = lead(s, w.clickLike), ac = cl ? null : lead(s, w.acting);
    if (cl || ac) {
      var verb = (cl || ac).word, hit = cl ? (cl.rest ? match(cl.rest) : null) : match(verb, ['button', 'link', 'menuitem', 'tab']);
      /* said once: the refusal and, when it names something, that it is theirs */
      var no = refuse(verb, 'acting (planner)', '', true), steps = hit ? [{ verb: 'point', el: hit.el, name: hit.name, never: true, silent: true, i: hit.i, n: hit.ordinal ? hit.n : 1 }] : [];
      return perform(steps).then(function (r) { var p = r.steps[0]; tell(no.said + (p && p.said ? ' ' + p.said : '')); return { ok: false, refused: verb, said: said, steps: r.steps }; });
    }
    var q = (m = lead(s, w.where)) && m.rest ? m.rest : s, on = match(q);
    if (on) return perform([{ verb: 'point', el: on.el, name: on.name, i: on.i, n: on.ordinal ? on.n : 1 }]);
    return searchHits(q).then(function (list) {
      if (gone()) return STALE();
      if (H.quiet()) return { ok: false, said: '', steps: [refuse('ask', 'quiet')] };
      if (!list.length) { tell(t('gdNotFound', { q: q })); return { ok: false, said: said, steps: [] }; }
      lastHits = { text: String(text).trim(), list: list }; hits(list); tell(t('gdElsewhere', { n: list.length, title: list[0].title }));
      return { ok: true, said: said, steps: [], hits: list };
    });
  }

  /* ─── the box ─── */
  var panel = null, opener = null, recall = -1, draft = null, lastAsked = null;
  function field() { return document.getElementById('gd-field'); }
  function focusOwn(el) { if (el && ownEl(el)) el.focus({ preventScroll: true }); }
  /* back where it was; when a move redrew that place, to the drawer's close button or the main column, as the chassis does */
  function giveBack() {
    var o = opener; opener = null;
    if (!(o && o.isConnected && o !== document.body && o.getClientRects().length && !ownEl(o))) o = drawerOpen() ? document.getElementById('drawer-close') : document.getElementById('app-main');
    if (o) o.focus({ preventScroll: true });
  }
  /* the focus to what was found: one that takes no focus of its own gets tabindex=-1 until it loses it */
  /* the next Enter or Space on what was reached, or one held down, does not press it: the person reached it, they did not choose
   * to press it yet */
  var reached = null;
  function reachTo(el) {
    var added = el.tabIndex < 0 && !el.hasAttribute('tabindex');
    if (added) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
    if (document.activeElement !== el) { if (added) el.removeAttribute('tabindex'); return false; }
    if (added) el.addEventListener('blur', function off() { el.removeAttribute('tabindex'); el.removeEventListener('blur', off); });
    reached = { el: el, until: Date.now() + 700, up: false };
    closeBox(false); return true;
  }
  /* a press on what was reached is swallowed in the first moment, and for as long as the key that reached it is held */
  function swallow(e) {
    if (!reached) return false;
    if (document.activeElement !== reached.el) { reached = null; return false; }
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return false;
    var held = !reached.up && (e.repeat || e.type === 'keyup' || e.type === 'keypress');
    if (e.type === 'keyup') reached.up = true;
    if (!held && Date.now() > reached.until) { reached = null; return false; }
    e.preventDefault(); e.stopPropagation(); return true;
  }
  document.addEventListener('keyup', swallow, true); document.addEventListener('keypress', swallow, true);
  function build() {
    if (panel) return panel;
    panel = document.createElement('section'); panel.id = 'gd-panel'; panel.className = 'gd-panel'; panel.hidden = true;
    panel.setAttribute('aria-label', t('gdTitle'));
    ['data-gd-own', 'data-pv-skip', 'data-review-skip', 'data-hs-skip', 'data-pick-pass'].forEach(function (a) { panel.setAttribute(a, ''); });
    /* the field is described by the hint, not by the status line, so a line is read once, when it changes; the links come
     * before the close button in Tab order */
    panel.innerHTML = '<form class="gd-form" data-gd-form><label class="gd-label" for="gd-field">' + esc(t('gdTitle')) + '</label>' +
      '<input id="gd-field" class="gd-input" type="text" autocomplete="off" spellcheck="false" enterkeyhint="go" placeholder="' + esc(t('gdField')) + '" aria-describedby="gd-help"></form>' +
      '<span class="gd-sr" id="gd-help">' + esc(t('gdHint')) + '</span>' +
      '<p class="gd-line" id="gd-line" role="status">' + esc(t('gdHint')) + '</p><ol class="gd-hits" data-gd-hits hidden></ol>' +
      '<p class="gd-foot"><button type="button" class="gd-keyx" data-gd-key></button></p>' +
      '<button type="button" class="gd-x" data-gd-close aria-label="' + esc(t('gdClose')) + '" title="' + esc(t('gdClose')) + '">&times;</button>';
    document.body.appendChild(panel); keyButton(); return panel;
  }
  /* the single key, on unless the person turned it off this visit (WCAG 2.1.4); the hub's key false hides the switch */
  function theKey() { var k = opts().key === undefined ? '\\' : opts().key; if (!k) return ''; var a = visit(); return a && H.store.get('gd-key', a) === 'off' ? '' : k; }
  function keyButton() {
    var b = panel && panel.querySelector('[data-gd-key]'), k = opts().key === undefined ? '\\' : opts().key; if (!b) return;
    b.parentNode.hidden = !k; var on = !!theKey();
    b.textContent = t(on ? 'gdKeyOn' : 'gdKeyOff', { key: k });
    var g = bar(); if (g) { g.setAttribute('aria-keyshortcuts', (on ? k + ' ' : '') + 'Control+K Meta+K'); g.title = t('gdButton') + (on ? ' (' + k + ')' : ''); }
  }
  function line(msg) { if (H.quiet()) return; var l = panel && panel.querySelector('#gd-line'); if (l) { l.textContent = msg; if (!panel.hidden) room(); } }
  function hits(list) {
    var ol = panel && panel.querySelector('[data-gd-hits]'); if (!ol || (list.length && H.quiet())) return;
    ol.hidden = !list.length;
    ol.innerHTML = list.map(function (h) { return '<li><a href="' + esc(h.href) + '">' + esc(h.title) + '</a>' + (h.where ? ' <span>' + esc(h.where) + '</span>' : '') + '</li>'; }).join('');
  }
  function bar() { return document.querySelector('[data-gd-go]'); }
  function openBox() {
    if (H.quiet()) return;
    build(); var a = document.activeElement;
    if (!ownEl(a)) opener = a;
    panel.hidden = false; var b = bar(); if (b) b.setAttribute('aria-expanded', 'true');
    var f = field(); focusOwn(f); f.select(); room();
  }
  /* room under the columns, so what is found can scroll clear of the box */
  function room() { document.body.style.setProperty('--gd-room', panel && !panel.hidden ? panel.offsetHeight + 24 + 'px' : '0px'); document.body.classList.toggle('gd-open', !!(panel && !panel.hidden)); }
  function closeBox(back) {
    if (!panel || panel.hidden) return;
    panel.hidden = true; boxSeq++; var b = bar(); if (b) b.setAttribute('aria-expanded', 'false'); room();
    if (back) giveBack(); else opener = null;
  }
  /* the commands typed this visit, in sessionStorage only: a blocked store means no recall, never another store */
  var visit = function () { try { return sessionStorage; } catch (x) { return null; } };
  function typed() { var a = visit(); if (!a) return []; try { var h = JSON.parse(H.store.get('gd-history', a) || '[]'); return Array.isArray(h) ? h : []; } catch (x) { return []; } }
  function remember(v) { var a = visit(); if (!a) return; var h = typed().filter(function (x) { return x !== v; }); h.push(v); H.store.set('gd-history', JSON.stringify(h.slice(-20)), a); }

  document.addEventListener('submit', function (e) {
    if (!e.target.closest || !e.target.closest('[data-gd-form]')) return;
    e.preventDefault();
    if (H.quiet()) return;
    var f = field(), v = f.value.trim(); if (!v) return;
    remember(v); recall = -1; draft = null;
    var at = ++seq, box = boxSeq;
    /* when it is done, the text is selected for the next command: only in the same opening of the box and while the field
     * still holds this command, never over what the person has typed since */
    var done = function () { if (panel && !panel.hidden && box === boxSeq && f.value.trim() === v) { focusOwn(f); f.select(); } room(); };
    pending.then(function () {
      if (at !== seq || box !== boxSeq) return STALE();
      if (lastHits && lastHits.text === v && lastHits.list.length) { var first = lastHits.list[0]; seq++; return perform([{ verb: 'route', href: first.href }]); }
      if (found && lastAsked === v && found.el.isConnected) return perform([{ verb: 'reach', el: found.el, name: found.name }]);
      lastAsked = v; return askNow(v, box);
    }).then(done, done);
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('[data-gd-go]')) { if (panel && !panel.hidden) closeBox(false); else openBox(); return; }
    if (e.target.closest('[data-gd-close]')) closeBox(true);
    if (e.target.closest('[data-gd-key]') && ownEl(e.target)) { var a = visit(); if (a) H.store.set('gd-key', theKey() ? 'off' : '', a); keyButton(); }
  });
  /* capture: Esc clears a mark before the drawer hears it; in the box it is the box's */
  document.addEventListener('keydown', function (e) {
    if (swallow(e)) return;
    if (H.quiet()) return;
    var a = document.activeElement, own = ownEl(a), typing = a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
    if (e.key === 'Escape') {
      /* only a mark that shows takes an Esc; one scrolled away or fading goes quietly and the Esc does what it did before */
      if (own) { e.preventDefault(); e.stopPropagation(); if (markShows()) clearMark(); else { clearMark(); closeBox(true); } return; }
      if (markShows() && !typing && !document.querySelector('.bc-menu,[data-hub-esc]')) { e.preventDefault(); e.stopPropagation(); clearMark(); }
      else if (mark && !markShows()) clearMark();
      return;
    }
    /* Tab moves within the box: the drawer, a dialog on a narrow screen, would otherwise pull focus into itself */
    if (e.key === 'Tab' && own) { e.stopPropagation(); return; }
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (!typing || own || e.metaKey)) {
      /* the guide's own shortcut: no other handler (the menu's type-ahead) sees it */
      e.preventDefault(); e.stopPropagation(); if (own) closeBox(true); else openBox(); return;
    }
    /* the key as typed: AltGr (Ctrl+Alt) or Option makes "\" on many layouts, so only Cmd and Ctrl without Alt rule it out */
    var key = theKey();
    if (key && e.key === key && !e.metaKey && !(e.ctrlKey && !e.altKey) && !typing && !document.querySelector('[data-hub-esc]')) { e.preventDefault(); e.stopPropagation(); openBox(); return; }
    if (own && a.id === 'gd-field' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      var h = typed(); if (!h.length) return;
      if (e.key === 'ArrowDown' && recall < 0) return;
      e.preventDefault();
      if (recall < 0) draft = a.value;
      recall = e.key === 'ArrowUp' ? (recall < 0 ? h.length - 1 : Math.max(0, recall - 1)) : recall + 1;
      if (recall >= h.length) recall = -1;
      a.value = recall < 0 ? (draft || '') : h[recall];
      if (recall < 0) draft = null;
    }
  }, true);
  /* a mark on something the screen no longer holds goes; nothing is drawn during a walk */
  H.onRender(function () { if (H.quiet()) { clearMark(); return; } if (mark && !mark.el.isConnected) clearMark(); });
  H.onDrawer(function () { if (mark && !mark.el.isConnected) clearMark(); });
  H.ready(function () {
    H.bar('<button type="button" class="topbtn" data-gd-go aria-controls="gd-panel" aria-expanded="false">' + esc(t('gdButton')) + '</button>');
    build(); keyButton();
  });

  H.guide = Object.freeze({
    verbs: VERBS,
    /* a typed command, as the box runs it: { ok, said, steps, refused?, hits? } */
    /* a planner's command: a typed Enter again then reruns the typed command, never reaches what the planner found */
    ask: function (text) { lastAsked = null; return ask(text); },
    /* one step, as a planner sends it: { verb, ...args } -> { ok, verb, refused?, why? } */
    /* a planner's step: a typed Enter again then reruns the typed command, never reaches what the planner pointed at */
    run: function (step) { lastAsked = null; return run(step); },
    /* what the words would point at on this screen, without pointing: { name, role, never, frame, i, n } or null */
    find: function (q) { var h = match(String(q || '')); return h ? { name: h.name, role: h.role, never: h.never, frame: h.frame, i: h.i, n: h.n } : null; },
    clear: clearMark, open: openBox, close: function () { closeBox(true); },
    log: function () { return LOG.map(function (r) { return Object.assign({}, r); }); },
    never: NEVER
  });
})();
