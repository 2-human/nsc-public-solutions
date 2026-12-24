/* The working prototypes. The demo website's own pages and its own script run inside a frame; only the outside world is
 * replaced: address, cookies, clock, the form's destination and the chat window. Nothing leaves the browser.
 * Layout and logic only: every word lives in data/try.js, the pages in data/site.js. */
(function () {
  var H = Hub, esc = H.esc, live = window.__mf = {}, seq = 0;
  function S() { return window.HUB_DATA.site; }
  function W() { return window.HUB_DATA.tryit; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? '' : o[k]; }); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function img(name) { return H.xl.blob(S().images[name]); }
  /* a Tuesday at 10:30 in the morning, or at 10:30 at night, New York time */
  var CLOCK = { open: Date.UTC(2027, 0, 12, 15, 30), closed: Date.UTC(2027, 0, 13, 3, 30) };

  function Visit(root, mode) {
    this.id = 'v' + (++seq); this.root = root; this.mode = mode; this.officeOpen = true; this.device = null;
    live[this.id] = this; this.reset();
  }
  var V = Visit.prototype;
  V.reset = function () { this.cookies = {}; this.store = {}; this.chats = {}; this.crm = null; this.called = ''; this.asleep = false; this.sending = false; };
  V.q = function (s) { return this.root.querySelector(s); };
  V.doc = function () { return this.win && this.win.document; };
  V.page = function () { return S().pages[this.path] || {}; };
  V.isThanks = function () { return /thank-you$/.test(this.path); };

  /* ---- the frame ---- */
  V.mount = function () {
    var w = W().ui, me = this;
    this.root.innerHTML = '<div class="pt-dev"><div class="pt-bar"><i></i><i></i><i></i><span class="pt-url"></span>' +
      '<span class="pt-seg" role="group" aria-label="' + esc(w.screen) + '"><button type="button" data-pt="desktop">' + esc(w.desktop) + '</button><button type="button" data-pt="phone">' + esc(w.phone) + '</button></span>' +
      (this.mode !== 'thanks' && this.mode !== 'formchat' ? '' : '<span class="pt-seg" role="group" aria-label="' + esc(w.office) + '"><button type="button" data-pt="open">' + esc(w.open) + '</button><button type="button" data-pt="closed">' + esc(w.closed) + '</button></span>') +
      '<button type="button" class="pt-reset" data-pt="reset">' + esc(w.reset) + '</button></div>' +
      '<div class="pt-view"><iframe title="' + esc(w.frame) + '"></iframe></div></div><aside class="pt-side" aria-live="polite"></aside>';
    this.frame = this.q('iframe');
    if (!this.device) this.device = this.root.clientWidth < 620 ? 'phone' : 'desktop';
    new ResizeObserver(function () { me.fit(); }).observe(this.q('.pt-view'));
    this.fit();
    this.timer = setInterval(function () {
      if (!document.contains(me.root)) { clearInterval(me.timer); delete live[me.id]; return; }
      me.panel();
    }, 400);
  };
  V.fit = function () {
    var view = this.q('.pt-view'), phone = this.device === 'phone', w = phone ? 390 : 1240, box = view.clientWidth, H0 = Math.max(480, Math.min(660, innerHeight - 200));
    var k = phone ? Math.min(1, (box - 24) / w) : box / w, h = phone ? 740 : H0;
    view.classList.toggle('is-phone', phone);
    if (phone) k = Math.min(k, (H0 + 40) / h);
    this.frame.style.cssText = 'width:' + w + 'px;height:' + Math.round(phone ? h : h / k) + 'px;transform:scale(' + k + ')';
    view.style.height = Math.round(phone ? h * k + 24 : h) + 'px';
    if (phone) this.frame.style.left = Math.max(12, (box - w * k) / 2) + 'px';
    this.mark();
  };
  V.mark = function () {
    var me = this, on = { desktop: me.device === 'desktop', phone: me.device === 'phone', open: me.officeOpen, closed: !me.officeOpen };
    this.root.querySelectorAll('.pt-seg [data-pt]').forEach(function (b) { b.setAttribute('aria-pressed', !!on[b.getAttribute('data-pt')]); });
  };
  V.go = function (url) {
    var u = new URL(url, S().host), p = u.pathname.replace(/\/+$/, '') || '/', me = this;
    if (!S().pages[p]) return;
    this.path = p; this.url = u; this.win = null; this.called = ''; this.born = Date.now(); this.panelHtml = null;
    this.q('.pt-url').textContent = 'merrowfield.demo' + (p === '/' ? '' : p) + u.search;
    var pg = this.page(), body = pg.body.replace(/mfimg:([\w.-]+)/g, function (m, n) { return img(n); });
    var clock = function () { return CLOCK[me.officeOpen ? 'open' : 'closed'] + Date.now() - me.born; };
    function When() { var a = arguments; return a.length ? new (Function.prototype.bind.apply(Date, [null].concat([].slice.call(a))))() : new Date(clock()); }
    When.now = clock; When.UTC = Date.UTC; When.prototype = Date.prototype;
    this.env = {
      Date: When,
      location: { hostname: u.hostname, origin: u.origin, pathname: u.pathname, search: u.search, hash: u.hash, get href() { return u.href; }, set href(v) { setTimeout(function () { me.go(v); }, 0); } },
      storage: { getItem: function (k) { return k in me.store ? me.store[k] : null; }, setItem: function (k, v) { me.store[k] = String(v); }, removeItem: function (k) { delete me.store[k]; }, clear: function () { me.store = {}; } },
      fetch: function (to, o) { me.sending = true; return wait(700).then(function () { me.sending = false; me.received(JSON.parse(o.body)); return { ok: true }; }); },
      cookie: {
        get: function () { return Object.keys(me.cookies).map(function (k) { return k + '=' + me.cookies[k]; }).join('; '); },
        set: function (v) { var m = String(v).match(/^([^=]+)=([^;]*)(.*)$/); if (!m) return; if (/max-age=0(?!\d)/.test(m[3]) || m[2] === '') delete me.cookies[m[1]]; else me.cookies[m[1]] = m[2]; }
      }
    };
    var end = '<' + '/script>', open = '<' + 'script>';
    this.frame.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + pg.title + '</title>' +
      '<link rel="stylesheet" href="' + esc(S().fonts) + '"><style>' + S().css + S().style + S().chatCss + '</style></head>' +
      pg.body.match(/^<body[^>]*>/)[0] + body.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '') +
      open + S().inline + '\nvar E=parent.__mf.' + this.id + '.env;Object.defineProperty(document,"cookie",Object.assign({configurable:true},E.cookie));' + end +
      open + '(function(location,sessionStorage,fetch,Date){' + S().js + '\n})(E.location,E.storage,E.fetch,E.Date);parent.__mf.' + this.id + '.ready(window);' + end + '</body></html>';
  };
  /* runs inside the frame once the site's own script has run */
  V.ready = function (win) {
    var me = this, d = win.document; this.win = win;
    this.place();
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
      var h = a.getAttribute('href'); e.preventDefault();
      if (/^tel:/.test(h)) { me.called = a.textContent.match(/\(\d{3}\) \d{3}-\d{4}/) ? a.textContent.match(/\(\d{3}\) \d{3}-\d{4}/)[0] : win.MF.test.phone(); me.panel(); return; }
      if (/^mailto:/.test(h)) return;
      var hash = h.indexOf('#') >= 0 ? h.slice(h.indexOf('#') + 1) : '', to = h.split('#')[0];
      if (hash && (!to || to === me.path)) { var t = d.getElementById(hash); if (t) t.scrollIntoView({ behavior: 'smooth' }); return; }
      if (/^\//.test(h)) me.go(h);
    });
    d.addEventListener('input', function (e) { if (e.target.closest('.mf-form,.mf-card')) me.typing = true; });
    this.chatWindow();
    if (this.onpage) { var f = this.onpage; this.onpage = null; f(); }
    this.panel();
  };

  /* marks the page on the screen, in the choices above it and in the drawer's list of all pages */
  V.place = function () {
    var me = this, top = this.mode === 'originals' ? this.page().canonical || this.path : homeOf(this.path);
    this.root.closest('.pt').querySelectorAll('.pt-pick [data-pt^="go:"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pt') === 'go:' + top); });
    document.querySelectorAll('.pt-map [data-pt]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-pt') === 'go:' + me.path); });
  };

  /* ---- the chat window: plays the two chat scripts of the HubSpot account ---- */
  V.kind = function () { return this.isThanks() ? 'thanks' : 'landing'; };
  V.chatWindow = function () {
    var me = this, win = this.win, d = win.document, kind = this.kind(), c = W().chat, script = c[kind];
    if (!this.cookies.messagesUtk) delete this.chats[kind];
    var st = this.chat = this.chats[kind] = this.chats[kind] || { log: [], at: null, ans: {}, open: false, by: '' };
    var box = d.createElement('div'); box.className = 'pc';
    box.innerHTML = '<section class="pc-w" role="dialog" aria-label="' + esc(c.title) + '" hidden><div class="pc-h"><span>' + esc(c.title) + '</span><button type="button" aria-label="' + esc(c.close) + '">&times;</button></div><div class="pc-l"></div><form class="pc-f" hidden><input aria-label="' + esc(c.answer) + '"><button>' + esc(c.send) + '</button></form></section>' +
      '<button type="button" class="pc-ic" aria-label="' + esc(c.openIt) + '"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></svg></button>';
    d.body.appendChild(box);
    var pane = box.querySelector('.pc-w'), list = box.querySelector('.pc-l'), form = box.querySelector('form'), inp = form.querySelector('input');
    function draw() {
      list.innerHTML = st.log.map(function (m) { return '<div class="pc-m' + (m[0] ? ' me' : '') + '">' + esc(m[1]) + '</div>'; }).join('');
      var s = script.steps[st.at] || {};
      if (s.options) list.insertAdjacentHTML('beforeend', '<div class="pc-o">' + s.options.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>');
      if (s.several) list.insertAdjacentHTML('beforeend', '<div class="pc-o">' + s.several.map(function (o) { return '<button type="button" data-many aria-pressed="false">' + esc(o) + '</button>'; }).join('') + '<button type="button" class="pc-ok" data-many-ok disabled>' + esc(c.done) + '</button></div>');
      form.hidden = !s.input; if (s.input) { inp.type = s.input === 'text' ? 'text' : s.input; inp.placeholder = s.hint || ''; }
      list.scrollTop = list.scrollHeight; me.panel();
    }
    function vars() {
      var f = (me.crm && me.crm.fields) || {};
      return { first: f.firstname || st.ans.firstname || '', phone: f.phone || '', recap: f.form_recap || '' };
    }
    function step(id) {
      var s = script.steps[id]; st.at = id;
      var say = s.say || (me.officeOpen ? s.whenOpen : s.whenClosed);
      st.log.push([0, fill(say, vars())]);
      if (s.end) { st.at = null; st.done = true; }
      draw();
    }
    function answer(text, to) {
      var id = st.at, s = script.steps[id];
      if (s.input === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) { st.log.push([1, text], [0, c.badEmail]); draw(); return; }
      st.log.push([1, text]); st.ans[id] = text; me.chatSaved(kind, id, text, s); st.at = null; draw();
      setTimeout(function () { step(to || s.next); }, 550);
    }
    this.answer = function (text) { var s = script.steps[st.at]; if (!s) return; var o = (s.options || []).filter(function (x) { return x[0] === text; })[0]; answer(text, o && o[1]); };
    this.chatOpen = function (by) {
      if (!pane.hidden) return; pane.hidden = false; st.open = true; st.by = st.by || by; me.cookies.messagesUtk = '1';
      if (!st.log.length) step(script.first); else draw();
    };
    this.chatClose = function () { pane.hidden = true; st.open = false; me.panel(); };
    list.addEventListener('click', function (e) {
      var m = e.target.closest('[data-many],[data-many-ok]'), on; if (!m) return; e.stopPropagation();
      if (m.hasAttribute('data-many')) m.setAttribute('aria-pressed', m.getAttribute('aria-pressed') !== 'true');
      on = [].map.call(list.querySelectorAll('[data-many][aria-pressed=true]'), function (x) { return x.textContent; });
      if (m.hasAttribute('data-many-ok')) answer(on.join(', ')); else list.querySelector('[data-many-ok]').disabled = !on.length;
    });
    list.addEventListener('click', function (e) { var b = e.target.closest('[data-o]'); if (!b) return; e.stopPropagation(); var o = script.steps[st.at].options[+b.getAttribute('data-o')]; answer(o[0], o[1]); });
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; inp.value = ''; answer(v); });
    box.querySelector('.pc-h button').addEventListener('click', function () { me.chatClose(); });
    box.querySelector('.pc-ic').addEventListener('click', function () { if (pane.hidden) me.chatOpen('visitor'); else me.chatClose(); });
    win.HubSpotConversations = { widget: { status: function () { return { loaded: true }; }, open: function () { me.chatOpen('page'); }, load: function () { me.chatOpen('page'); } } };
    (win.hsConversationsOnReady || []).forEach(function (f) { f(); });
    if (st.open) { pane.hidden = false; draw(); }
  };

  /* ---- what HubSpot has ---- */
  V.received = function (body) {
    var f = {}; body.fields.forEach(function (x) { f[x.name] = x.value; });
    this.crm = { by: 'form', fields: f, changes: {}, notes: '' };
    this.panelHtml = null; this.panel();
  };
  V.chatSaved = function (kind, id, text, s) {
    if (kind === 'landing') {
      if (id !== 'email') return;   /* HubSpot keeps chat answers once the email is in */
      var a = this.chat.ans, t = this.win.MF.test;
      this.crm = { by: 'chat', changes: {}, notes: a.tell || '', fields: Object.assign({ firstname: a.firstname, phone: a.phone, email: text, debt_stage_label: a.stage, chat_debt_range: a.range, source_phone_number: t.phone(), landing_page_path: this.path }, t.camp) };
    } else if (this.crm && s.saves) {
      if (s.saves === 'chat_notes') this.crm.notes = text; else this.crm.changes[s.saves] = text;
    }
  };
  V.recap = function () { var o = {}; ((this.crm && this.crm.fields.form_recap) || '').split('\n').forEach(function (l) { var m = l.match(/^• (.*?[:?]) (.*)$/); if (m) o[m[1].replace(/:$/, '')] = m[2]; }); return o; };

  /* ---- things the prototype does for the viewer ---- */
  function press(win, el) { ['pointerdown', 'pointerup'].forEach(function (t) { el.dispatchEvent(new win.PointerEvent(t, { bubbles: true })); }); el.click(); }
  V.scrollTo = async function (share) {
    var w = this.win, d = w.document.documentElement, to = (d.scrollHeight - w.innerHeight) * share, from = w.scrollY;
    for (var i = 1; i <= 20 && this.win === w; i++) { w.scrollTo({ top: from + (to - from) * i / 20, behavior: 'instant' }); await wait(28); }
  };
  V.fillForm = async function (send) {
    var me = this, p = W().person, w = this.win, d = this.doc(), f = d.querySelector('[data-mf-form]'); if (!f || this.busy) return; this.busy = true;
    var set = function (n, v) { var e = f.elements[n]; e.value = v; e.dispatchEvent(new w.Event('input', { bubbles: true })); e.dispatchEvent(new w.Event('change', { bubbles: true })); };
    try {
      this.chatClose();
      w.scrollTo(0, 0); await wait(300);
      var r = d.querySelector('[data-mf-range]'); for (var x = +r.value; x <= p.debt; x += 1000) { r.value = x; r.dispatchEvent(new w.Event('input', { bubbles: true })); await wait(45); }
      await wait(400); press(w, d.querySelector('[data-mf-open]')); await wait(700);
      set('debt_count', p.debt_count); await wait(220);
      p.debt_types.forEach(function (t) { var c = d.querySelector('[name="debt_types"][value="' + t + '"]'); if (!c.checked) { c.checked = true; c.dispatchEvent(new w.Event('change', { bubbles: true })); } }); await wait(220);
      for (var n of ['debt_stage', 'debt_security', 'situation_notes']) { set(n, p[n]); await wait(220); }
      await wait(700); press(w, d.querySelector('[data-mf-next]')); await wait(600);
      for (n of ['firstname', 'lastname', 'phone', 'email', 'zip', 'residence_state']) { set(n, p[n]); await wait(200); }
      f.elements.sms_consent.checked = true; await wait(900);
      if (send && me.win === w) press(w, d.querySelector('[data-mf-submit]'));
    } finally { this.busy = false; this.panel(); }
  };
  V.playChat = async function () {
    if (this.busy) return; this.busy = true;
    try {
      var w = this.win, kind = this.kind(), a = W().person.chat[kind], n = 0; if (!this.chat.open) this.chatOpen('visitor');
      while (this.win === w && !this.chat.done && n++ < 40) { await wait(900); if (this.chat.at && a[this.chat.at]) this.answer(a[this.chat.at]); }
    } finally { this.busy = false; this.panel(); }
  };
  /* a visitor who has just sent the form, for the thank-you page */
  V.asSent = function () {
    var p = W().person, q = W().questions;
    var recap = [[q.total_debt, '$' + p.debt.toLocaleString('en-US')], [q.debt_count, p.words.debt_count], [q.debt_types, p.words.debt_types], [q.debt_stage, p.words.debt_stage], [q.debt_security, p.words.debt_security], [q.state, p.words.residence_state]];
    this.reset(); this.store.mf_lead = JSON.stringify({ recap: recap, id: 'demo' }); this.cookies.mf_phone = encodeURIComponent('(212) 555-0112'); this.cookies.mf_utm_source = 'google';
    this.crm = { by: 'form', changes: {}, notes: '', fields: { firstname: p.firstname, lastname: p.lastname, phone: p.phone, email: p.email, total_debt: String(p.debt), utm_source: 'google', source_phone_number: '(212) 555-0112', landing_page_path: W().sample, form_recap: recap.map(function (r) { return '• ' + r[0] + (/\?$/.test(r[0]) ? ' ' : ': ') + r[1]; }).join('\n') } };
    this.go('/thank-you');
  };

  /* ---- the panel beside the frame ---- */
  V.panel = function () {
    if (!this.win || !this.win.MF || !this.win.MF.test) return;
    var html = PANELS[this.mode](this), side = this.q('.pt-side');
    if (html !== this.panelHtml) { this.panelHtml = html; side.innerHTML = html; if (this.mode === 'visit') H.xl.arrived(side); }
  };
  function rows(list) { return '<dl class="pt-dl">' + list.filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + (r[2] ? '<s>' + esc(r[2]) + '</s> ' : '') + esc(r[1]) + '</dd>'; }).join('') + '</dl>'; }
  function btn(act, label, main) { return '<button type="button" class="pt-btn' + (main ? ' pt-btn--main' : '') + '" data-pt="' + act + '">' + esc(label) + '</button>'; }
  function source(v) { var s = v.win.MF.test.camp.utm_source; return W().sources[s] || W().sources.none; }
  function record(v) {
    var w = W(), r = w.record, c = v.crm;
    if (!c) return '';
    var f = c.fields, k = v.recap(), g = c.changes, L = w.labels, list = [[L.name, [f.firstname, f.lastname].filter(Boolean).join(' ')], [L.phone, f.phone], [L.email, f.email]];
    if (c.by === 'form') {
      list.push([L.total, '$' + Number(f.total_debt).toLocaleString('en-US')], [L.range, g.chat_debt_range]);
      [['debt_count', w.questions.debt_count, L.count], ['debt_types', w.questions.debt_types, L.types], ['debt_stage', w.questions.debt_stage, L.stage], ['debt_security', w.questions.debt_security, L.security]].forEach(function (x) { list.push([x[2], g[x[0]] || k[x[1]], g[x[0]] && g[x[0]] !== k[x[1]] ? k[x[1]] : '']); });
      list.push([L.state, k[w.questions.state]]);
    } else list.push([L.stage, f.debt_stage_label], [L.range, f.chat_debt_range]);
    list.push([L.note, c.notes], [L.source, (w.sources[f.utm_source] || w.sources.none).name], [L.page, f.landing_page_path], [L.dialed, f.source_phone_number]);
    return '<div class="pt-card pt-card--on"><h3>' + esc(r.saved) + '</h3>' + rows(list) + '<ul class="pt-ticks">' + (c.by === 'form' ? r.afterForm : r.afterChat).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }
  function lights(v) {
    var w = W().rules, t = v.win.MF.test.chat(), small = v.device === 'phone', bySelf = v.chat.by === 'page', s;
    var list = [[t.asked, w.asked], [t.touched, w.touched], [small, w.small]];
    s = v.chat.by === 'visitor' ? w.byVisitor : bySelf ? w.opened : t.touched ? w.stayTouched : small ? w.staySmall : t.asked ? w.opened : w.waiting;
    return '<div class="pt-card pt-lead"><h3>' + esc(w.title) + '</h3><ul class="pt-lights">' + list.map(function (x) { return '<li class="' + (x[0] ? 'on' : '') + '">' + esc(x[1]) + '</li>'; }).join('') + '</ul><p class="pt-say">' + esc(s) + '</p></div>';
  }
  function called(v) { return v.called ? '<div class="pt-card pt-card--on"><p>' + esc(fill(W().ui.called, { n: v.called, s: v.win.MF.test.camp.utm_source || v.mode === 'thanks' ? source(v).name : W().sources.none.name })) + '</p></div>' : ''; }
  /* the card with the buttons (pt-lead) comes first on a small screen, the rest follows the website */
  var PANELS = {
    visit: function (v) {
      var w = W().visit, at = v.isThanks() ? (v.chat.done ? 4 : 3) : v.crm && v.crm.by === 'chat' && v.chat.done ? 4 : v.busy || v.typing || v.chat.log.length ? 2 : 1, s = w.steps[at];
      return '<ol class="pt-strip">' + w.steps.map(function (x, i) { return '<li class="' + (i < at ? 'done' : i === at ? 'on' : '') + '">' + esc(x.name) + '</li>'; }).join('') + '</ol><div class="pt-card pt-lead"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
        (v.busy ? '<p class="pt-say">' + esc(w.playing) + '</p>' : (s.buttons || []).map(function (b, i) { return btn(b[0], b[1], !i); }).join('')) + '</div>' + called(v) + record(v);
    },
    phone: function (v) {
      var w = W().phone, s = source(v), th = v.isThanks();
      return '<div class="pt-card pt-lead"><h3>' + esc(th ? w.kept : fill(w.came, { s: s.name })) + '</h3><p class="pt-big">' + esc(v.win.MF.test.phone()) + '</p><p>' + esc(th ? w.keptText : s.why) + '</p>' + btn(th ? 'back' : 'thanks', th ? w.back : w.toThanks) + '</div>' + called(v);
    },
    formchat: function (v) { return (v.isThanks() ? '<div class="pt-card pt-lead"><p>' + esc(W().formchat.sent) + '</p></div>' : lights(v)) + called(v) + (v.busy ? '<p class="pt-say">' + esc(W().visit.playing) + '</p>' : v.isThanks() ? '' : '<div class="pt-card"><p>' + esc(W().formchat.doit) + '</p>' + btn('fill', W().formchat.fill) + btn('chat', W().formchat.chat) + '</div>') + record(v); },
    thanks: function (v) {
      var w = W().thanks, st = v.chat, t = st.done ? w.done : st.log.length ? w.talking : w.waiting;
      return '<div class="pt-card pt-lead"><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p>' + (v.busy ? '' : st.done ? btn('again', w.again) : btn('chat', w.play, 1)) + '</div>' + called(v) + record(v);
    },
    campaigns: function (v) {
      var w = W().campaigns, home = homeOf(v.path), menu = S().menus[home] || {};
      return '<div class="pt-card pt-lead"><h3>' + esc(w.menu) + '</h3>' + pages([[home, w.home]].concat(Object.keys(menu).map(function (k) { return [menu[k], k]; })), v.path) + '</div>';
    },
    originals: function (v) {
      var w = W().originals, pg = v.page(), o = pg.canonical, all = S().pages, top = o || v.path;
      return '<div class="pt-card pt-lead"><h3>' + esc(w.google) + '</h3><p>' + esc(fill(o ? w.googleVariant : w.googleOriginal, { o: o === '/' ? w.homeName : (all[o] || {}).heading })) + '</p><code class="pt-code">' + esc('<link rel="canonical" href="' + S().host + top + '">') + '</code></div>' +
        '<div class="pt-card"><h3>' + esc(w.versions) + '</h3>' + pages([[top, w.original]].concat(Object.keys(all).filter(function (u) { return all[u].canonical === top; }).map(function (u) { return [u, W().campaigns.names[homeOf(u)]]; })), v.path) + '</div>';
    }
  };
  function pages(list, on) { return '<ul class="pt-menu">' + list.map(function (x) { return '<li class="' + (x[0] === on ? 'on' : '') + '">' + btn('go:' + x[0], x[1]) + '</li>'; }).join('') + '</ul>'; }
  /* the website inside another simulation (media.js): that page supplies the panel */
  PANELS.media = function (v) { return v.side(v); };
  H.xl.visit = { Visit: Visit, record: record, btn: btn };
  function homeOf(path) {
    var m = S().menus, h = '/'; if (m[path]) return path;
    if ((S().pages[path] || {}).canonical) Object.keys(m).forEach(function (k) { if (k !== '/' && Object.keys(m[k]).some(function (s) { return m[k][s] === path; })) h = k; });
    return h;
  }

  /* ---- buttons ---- */
  function run(v, act) {
    var w = W(), p, m = act.split(':');
    if (act === 'desktop' || act === 'phone') { v.device = act; v.fit(); v.go(v.url.href); }
    else if (act === 'open' || act === 'closed') { v.officeOpen = act === 'open'; v.mark(); if (v.mode === 'thanks') v.asSent(); else if (v.isThanks()) { delete v.cookies.messagesUtk; v.store.mf_ty_auto && delete v.store.mf_ty_auto; v.go('/thank-you'); } else { delete v.cookies.messagesUtk; delete v.store.mf_lp_auto; v.go(v.url.href); } }
    else if (act === 'reset' || act === 'again') { v.typing = false; if (v.mode === 'thanks') v.asSent(); else { v.reset(); v.go(v.start); } }
    else if (act === 'fill') v.fillForm(true);
    else if (act === 'chat') v.playChat();
    else if (act === 'thanks') { v.lastPage = v.url.href; v.go('/thank-you'); }
    else if (act === 'back') v.go(v.lastPage || v.start);
    else if (m[0] === 'go') v.go(m[1]);
    else if (m[0] === 'src') { v.reset(); v.typing = false; v.start = w.sample + (m[1] === 'none' ? '' : '?utm_source=' + (m[1] === 'meta' ? 'facebook' : m[1]) + '&utm_medium=cpc&utm_campaign=sued'); v.go(v.start); }
    else if (m[0] === 'scene') {
      v.reset(); v.typing = false; v.device = m[1] === 'small' ? 'phone' : 'desktop'; v.fit();
      v.onpage = async function () {
        var win = v.win; await wait(1400); if (v.win !== win) return;
        if (m[1] === 'read' || m[1] === 'small') v.scrollTo(0.16);
        if (m[1] === 'form') press(win, win.document.querySelector('[data-mf-open]'));
        if (m[1] === 'call') press(win, [].filter.call(win.document.querySelectorAll('a[href^="tel:"]'), function (a) { return a.offsetParent; })[0]);
      };
      v.go(v.start);
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-pt]'); if (!b) return;
    var far = b.closest('.pt-map'), page = far ? document.querySelector('.pt[data-proto]') : b.closest('.pt'), v = page && page.__visit; if (!v) return;
    run(v, b.getAttribute('data-pt'));
    if (far) { if (innerWidth < 1200) H.close(); return; }   /* chosen in the drawer, which covers the page on a small screen */
    if (b.closest('.pt-pick')) page.querySelectorAll('.pt-pick [data-pt]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!b.closest('.pt-stage') && v.root.getBoundingClientRect().top > innerHeight * 0.45) v.root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---- the pages ---- */
  /* the drawer's list of all campaign pages; a dashed one opens the ordinary page */
  H.xl.tabs.campaigns = function (w) {
    var m = S().menus;
    return [w.map, '<p>' + esc(w.key) + '</p><div class="pt-map">' + w.order.map(function (h) {
      return '<h3>' + esc(w.names[h]) + '</h3><div><button type="button" data-pt="go:' + h + '">' + esc(w.home) + '</button>' + Object.keys(m[h]).map(function (c) {
        var u = m[h][c], own = h === '/' || S().pages[u].canonical; return '<button type="button" data-pt="go:' + u + '"' + (own ? '' : ' class="is-shared" title="' + esc(w.shared) + '"') + '>' + esc(c) + '</button>';
      }).join('') + '</div>';
    }).join('') + '</div>'];
  };
  H.onDrawer(function (ref) { var el = ref && document.querySelector('.pt[data-proto]'); if (el && el.__visit && el.__visit.path) el.__visit.place(); });
  function choices(key, w) {
    var m = S().menus['/'];
    if (key === 'campaigns') return w.order.map(function (h) { return ['go:' + h, w.names[h]]; });
    if (key === 'originals') return [['go:/', w.homePick]].concat(Object.keys(m).map(function (k) { return ['go:' + m[k], k]; }));
    return w.pick;
  }
  /* one row of choices above a showcase; media.js uses it too */
  H.xl.pick = function (attr, title, list) {
    return '<div class="pt-pick" role="group" aria-label="' + esc(title) + '"><span>' + esc(title) + '</span>' + list.map(function (x, i) { return '<button type="button" class="pt-opt" ' + attr + '="' + esc(x[0]) + '" aria-pressed="' + !i + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
  };
  function page(key) {
    var w = W()[key], list = choices(key, w);
    return '<div class="xl-page xl-page--wide">' + H.xl.head(esc(w.title), esc(w.lede), H.xl.opener('more:' + key, window.HUB_DATA.words.about)) + '<div class="pt" data-proto="' + key + '">' + (list ? H.xl.pick('data-pt', w.pickTitle, list) : '') +
      '<div class="pt-stage"></div><p class="xl-st__key">' + esc(W().ui.safe) + '</p></div>' + H.xl.foot(w.route) + '</div>';
  }
  function start() {
    document.querySelectorAll('.pt[data-proto]').forEach(function (el) {
      if (el.__visit) return;
      var key = el.getAttribute('data-proto'), w = W()[key], v = el.__visit = new Visit(el.querySelector('.pt-stage'), key);
      v.mount(); v.start = w.start || W().sample;
      if (key === 'thanks') v.asSent(); else if (key === 'formchat') run(v, 'scene:read'); else v.go(v.start);
    });
  }
  H.ready(function () { ['visit', 'phone', 'formchat', 'thanks', 'campaigns', 'originals'].forEach(function (k) { H.route(W()[k].route, function () { return page(k); }); }); });
  H.onRender(start);
})();
