/* "Ads, social and messages" and "AI apps and agents": simulated ads, native forms, posts, message threads, results and AI
 * conversations. Layout and logic only: every word is in data/media.js and data/ai.js. The website that opens after a click is the real demo website, run by proto.js. Nothing is sent. */
(function () {
  var H = Hub, esc = H.esc, kinds = {};
  function W() { return window.HUB_DATA.media; }
  function U() { return W().ui; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? '' : o[k]; }); }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function pic(name) { return H.xl.blob(window.HUB_DATA.site.images[name]); }
  function b(act, label, main) { return '<button type="button" class="pt-btn' + (main ? ' pt-btn--main' : '') + '" data-md="' + esc(act) + '">' + esc(label) + '</button>'; }
  function card(title, body) { return '<div class="pt-card pt-lead"><h3>' + esc(title) + '</h3>' + body + '</div>'; }
  function p(t) { return '<p>' + esc(t) + '</p>'; }
  function av(t) { return '<span class="md-av" aria-hidden="true">' + esc(t.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2)) + '</span>'; }
  function logo() { return '<span class="md-av md-av--logo"><img src="' + pic('merrowfield-icon.png') + '" alt=""></span>'; }
  function radios(key, list, val) { return '<div class="md-opts">' + list.map(function (o) { return '<button type="button" aria-pressed="' + (o === val) + '" data-md="set:' + key + ':' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>'; }
  function strip(steps, at) { return '<ol class="pt-strip">' + steps.map(function (s, i) { return '<li class="' + (i < at ? 'done' : i === at ? 'on' : '') + '"' + (i === at ? ' aria-current="step"' : '') + '>' + esc(s.name) + '</li>'; }).join('') + '</ol>'; }
  function hub(html, cls) { return '<div class="md-hub ' + (cls || '') + '"><div class="md-hub__bar"><b>HubSpot</b><span>' + esc(U().simHub) + '</span></div>' + html + '</div>'; }
  function phone(html, cls) { return '<div class="md-phone ' + (cls || '') + '"><div class="md-phone__in">' + html + '</div></div>'; }

  /* ---- ads: a row of steps, each with one screen ---- */
  var SCREENS = {
    search: function (s, w) {
      var a = w.ad;
      return '<div class="md-web"><div class="md-q"><span>' + esc(w.query) + '</span></div><div class="md-serp"><button type="button" class="md-ad" data-md="next"><span class="md-ad__top">' + logo() + '<span><b>' + esc(a.firm) + '</b><small>' + esc(a.url) + '</small></span></span><em>' + esc(U().sponsored) + '</em><strong>' + esc(a.title) + '</strong><span class="md-ad__d">' + esc(a.text) + '</span>' +
        (s.path === 'form' ? '<span class="md-ad__form">' + esc(a.formCta) + '</span>' : '') + '</button>' +
        w.organic.map(function (o) { return '<div class="md-org"><small>' + esc(o[1]) + '</small><strong>' + esc(o[0]) + '</strong><span>' + esc(o[2]) + '</span></div>'; }).join('') + '</div></div>';
    },
    gform: function (s, w) {
      var f = w.form, d = W().person;
      return '<div class="md-web md-web--dim">' + (s.sent ? '<div class="md-form"><div class="md-form__h">' + esc(f.head) + '</div><h4>' + esc(f.done) + '</h4>' + p(f.doneText) + '</div>'
        : '<div class="md-form"><div class="md-form__h">' + esc(f.head) + '</div><h4>' + esc(f.title) + '</h4>' + p(f.text) + '<p class="md-ask">' + esc(f.ask) + '</p>' + radios('answer', f.options, s.answer) + fields(who(d)) + '<p class="md-fine">' + esc(f.consent) + '</p>' + b('next', U().submit, 1) + '</div>') + '</div>';
    },
    feed: function (s, w) {
      var a = w.ad;
      return phone('<div class="md-app md-app--fb">Facebook</div><div class="md-post md-post--ghost"><i></i><i></i><i></i></div><div class="md-post"><div class="md-post__h">' + logo() + '<span><b>' + esc(a.firm) + '</b><small>' + esc(a.meta) + '</small></span></div><p>' + esc(a.text) + '</p><button type="button" class="md-post__ad" data-md="next"><img src="' + pic('what-writing.jpg') + '" alt=""><span class="md-post__f"><span><small>' + esc(a.url) + '</small><b>' + esc(a.title) + '</b><small>' + esc(a.sub) + '</small></span><em>' + esc(s.path === 'form' ? a.ctaForm : a.ctaSite) + '</em></span></button></div><div class="md-post md-post--ghost"><i></i><i></i></div>');
    },
    mform: function (s, w) {
      var g = w.form.pages[s.pg], d = W().person, h = '';
      if (g.kind === 'intro') h = p(g.text) + '<ul class="md-list">' + g.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + b('page', g.go, 1);
      if (g.kind === 'ask') h = '<p class="md-ask">' + esc(g.ask) + '</p>' + radios(g.key, g.options, s[g.key]);
      if (g.kind === 'contact') h = p(g.text) + fields(who(d)) + b('page', g.go, 1);
      if (g.kind === 'review') h = p(g.text) + '<label class="md-tick"><input type="checkbox" data-md-tick' + (s.tick ? ' checked' : '') + '> <span>' + esc(g.tick) + '</span></label><button type="button" class="pt-btn pt-btn--main" data-md="page"' + (s.tick ? '' : ' disabled') + '>' + esc(g.go) + '</button>';
      if (g.kind === 'done') h = p(g.text) + b('next', g.go, 1);
      return phone('<div class="md-app md-app--fb">Facebook</div><div class="md-sheet"><div class="md-sheet__bar"><i style="width:' + Math.round((s.pg + 1) / w.form.pages.length * 100) + '%"></i></div><div class="md-post__h">' + logo() + '<span><b>' + esc(w.ad.firm) + '</b></span></div><h4>' + esc(g.title) + '</h4>' + h + '</div>');
    },
    lifeed: function (s, w) {
      var a = w.ad;
      return '<div class="md-web md-web--li"><div class="md-post"><div class="md-post__h">' + logo() + '<span><b>' + esc(a.firm) + '</b><small>' + esc(a.meta) + '</small></span></div><p>' + esc(a.text) + '</p><button type="button" class="md-post__ad" data-md="next"><img src="' + pic('why-desk.jpg') + '" alt=""><span class="md-post__f"><span><b>' + esc(a.title) + '</b></span><em>' + esc(a.cta) + '</em></span></button></div></div>';
    },
    liform: function (s, w) {
      var f = w.form;
      return '<div class="md-web md-web--dim">' + (s.sent ? '<div class="md-form"><h4>' + esc(f.done) + '</h4>' + p(f.doneText) + '</div>' : '<div class="md-form"><h4>' + esc(f.title) + '</h4>' + p(f.text) + fields(f.fields) + '<p class="md-fine">' + esc(f.consent) + '</p>' + b('next', f.go, 1) + '</div>') + '</div>';
    },
    record: function (s, w) {
      var r = w.record[s.path], d = s.crm || W()[r.who || 'person'], v = { answer: s.answer, time: s.time }, n = U().names, props = r.props.map(function (x) { return [x[0], x[0] === n.phone && d.phone || x[0] === n.email && d.email || x[0] === n.debt && d.debt || fill(x[1], v)]; });
      return hub('<div class="md-rec"><div class="md-rec__l"><div class="md-rec__who">' + av(d.name) + '<b>' + esc(d.name) + '</b></div><p class="md-src">' + esc(r.source) + '</p><h5>' + esc(U().about) + '</h5><dl class="pt-dl">' + props.filter(function (x) { return x[1]; }).map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl></div><div class="md-rec__r"><h5>' + esc(U().task) + '</h5><div class="md-task">' + esc(r.task.replace(W().person.name, d.name)) + '</div><h5>' + esc(U().activity) + '</h5><ol class="md-tl">' + r.activity.slice().reverse().map(function (x) { return '<li><small>' + esc(x[0]) + '</small><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></li>'; }).join('') + '</ol></div></div>');
    },
    back: function (s, w) {
      var k = w.back[s.path], log = k.stages.slice(0, s.moved);
      return '<div class="md-back">' + hub('<div class="md-col"><ol class="md-stages">' + k.stages.map(function (g, i) { return '<li class="' + (i < s.moved ? 'on' : '') + '"><b>' + esc(g.name) + '</b>' + (i < s.moved ? '<span>' + esc(g.team) + '</span>' : '') + '</li>'; }).join('') + '</ol>' + (s.moved < k.stages.length ? b('move', k.start, 1) : b('unmove', k.done)) + '</div>') +
        '<div class="md-net" aria-live="polite"><h5>' + esc(k.net) + '</h5>' + (log.length ? log.map(function (g) { return g.event ? '<div class="md-ev"><small>' + esc(k.sent) + '</small><b>' + esc(g.event) + '</b><span>' + esc(k.matched) + ': ' + esc(k.keys.join('. ').toLowerCase()) + '</span></div>' : '<div class="md-ev md-ev--no"><small>' + esc(k.notSent) + '</small><b>' + esc(g.name) + '</b><span>' + esc(g.none) + '</span></div>'; }).join('') : p(k.idle)) + '<p class="md-fine">' + esc(k.never) + '</p></div></div>';
    },
    refer: function (s, w) {
      var r = w.refer;
      return hub('<div class="md-col"><h5>' + esc(r.title) + '</h5><table class="md-t">' + r.list.map(function (x) { return '<tr><td><b>' + esc(x[0]) + '</b><small>' + esc(r.from) + ' ' + esc(W().partner.name) + '</small></td><td>' + esc(x[1]) + '</td><td>' + esc(x[2]) + '</td></tr>'; }).join('') + '</table><p class="md-fine">' + esc(r.note) + '</p></div>');
    }
  };
  function who(d) { var n = U().names; return [[n.name, d.name], [n.phone, d.phone], [n.email, d.email]]; }
  function fields(list) { return '<div class="md-fields">' + list.map(function (f) { return '<label><span>' + esc(f[0]) + '</span><input value="' + esc(f[1]) + '" readonly></label>'; }).join('') + '</div>'; }

  kinds.ads = {
    start: function (s, w) { s.path = s.path || Object.keys(w.paths)[0]; s.at = 0; s.pg = 0; s.moved = 0; s.crm = null; s.answer = W().first.answer; s.time = W().first.time; s.tick = false; s.fresh = true; },
    draw: function (el, s, w) {
      var steps = w.paths[s.path], st = steps[s.at], stage = el.querySelector('.md-stage');
      var side = function () { return strip(steps, s.at) + card(st.title, p(st.text) + (st.screen === 'site' ? '' : (st.go ? b(st.screen === 'mform' ? 'play' : 'next', st.go, 1) : '')) + (s.at ? b('back', U().back) : '')) ; };
      el.__visit = null;
      if (st.screen !== 'site') { stage.classList.remove('md-stage--visit'); stage.innerHTML = '<div class="md-screen">' + SCREENS[st.screen](s, w) + '</div><aside class="pt-side">' + side() + '</aside>'; return; }
      stage.innerHTML = '';
      var P = H.xl.visit, box = document.createElement('div'); box.classList.add('md-visit', 'pt-stage'); stage.appendChild(box); stage.classList.add('md-stage--visit');
      var v = el.__visit = new P.Visit(box, 'media'); v.device = w.route === '/media/meta' ? 'phone' : null; v.start = w.url;
      v.side = function () {
        var f = v.crm && v.crm.fields;
        if (f) s.crm = { name: [f.firstname, f.lastname].filter(Boolean).join(' ') || W().person.name, phone: f.phone, email: f.email, debt: f.total_debt ? money(f.total_debt) : f.chat_debt_range };
        return strip(steps, s.at) + (v.crm ? card(steps[s.at + 1].title, p(steps[s.at + 1].text) + b('next', st.go, 1) + b('back', U().back))
          : card(st.title, p(st.text) + (v.busy ? '<p class="pt-say">' + esc(window.HUB_DATA.tryit.visit.playing) + '</p>' : P.btn('fill', window.HUB_DATA.tryit.visit.steps[1].buttons[0][1], 1)) + b('back', U().back)));
      };
      v.mount(); v.go(v.start);
    },
    act: function (el, s, w, a, arg) {
      var steps = w.paths[s.path];
      if (a === 'pick') { s.path = arg; this.start(s, w); }
      else if (a === 'next' && s.at < steps.length - 1) { s.at++; s.pg = 0; s.moved = 0; }
      else if (a === 'back' && s.at) { s.at--; s.pg = 0; s.moved = 0; }
      else if (a === 'page') s.pg++;
      else if (a === 'set') { var i = arg.indexOf(':'); s[arg.slice(0, i)] = arg.slice(i + 1); if (steps[s.at].screen === 'mform') { this.draw(el, s, w); setTimeout(function () { if (steps[s.at] && steps[s.at].screen === 'mform' && w.form.pages[s.pg].kind === 'ask') { s.pg++; kinds.ads.draw(el, s, w); } }, 350); return; } }
      else if (a === 'play') { s.tick = true; var n = s.run = (s.run || 0) + 1; (function go() { if (n !== s.run || !document.contains(el) || steps !== w.paths[s.path] || steps[s.at].screen !== 'mform') return; if (s.pg < w.form.pages.length - 1) { s.pg++; kinds.ads.draw(el, s, w); setTimeout(go, 1300); } })(); return; }
      else if (a === 'move') s.moved++;
      else if (a === 'unmove') s.moved = 0;
      this.draw(el, s, w);
    }
  };

  /* ---- organic posts ---- */
  kinds.social = {
    start: function (s) { s.at = 0; s.on = { fb: true, ig: true, li: true }; s.post = 0; s.net = 'fb'; s.reply = -1; s.linked = false; },
    draw: function (el, s, w) {
      var x = w.words, st = w.steps[s.at], post = w.posts[s.post], on = w.nets.filter(function (n) { return s.on[n[0]]; }), html;
      if (!s.on[s.net] && on.length) s.net = on[0][0];
      if (s.at === 0) {
        var n = w.nets.filter(function (y) { return y[0] === s.net; })[0], ig = s.net === 'ig';
        html = hub('<div class="md-compose"><div><h5>' + esc(x.choose) + '</h5><div class="md-opts">' + w.posts.map(function (q, i) { return '<button type="button" aria-pressed="' + (i === s.post) + '" data-md="post:' + i + '">' + esc(q.name) + '</button>'; }).join('') + '</div><h5>' + esc(x.where) + '</h5><div class="md-opts">' + w.nets.map(function (q) { return '<button type="button" aria-pressed="' + !!s.on[q[0]] + '" data-md="toggle:' + q[0] + '">' + esc(q[1]) + '</button>'; }).join('') + '</div></div><div><h5>' + esc(x.preview) + '</h5>' +
          (on.length ? '<div class="md-tabs">' + on.map(function (q) { return '<button type="button" aria-pressed="' + (q[0] === s.net) + '" data-md="net:' + q[0] + '">' + esc(q[1]) + '</button>'; }).join('') + '</div><div class="md-post"><div class="md-post__h">' + logo() + '<span><b>' + esc(n[2]) + '</b></span></div>' + (ig ? '<img class="md-post__sq" src="' + pic(post.img) + '" alt="">' : '') + '<p>' + esc(post.text) + '</p>' + (ig ? '<p><b>' + esc(x.igLink) + '</b></p>' : '<div class="md-link"><img src="' + pic(post.img) + '" alt=""><span><small>' + esc(x.link) + '</small><b>' + esc(post.link) + '</b></span></div>') + '<p class="md-fine">' + esc(w.foot) + '</p></div>' + (ig ? '<p class="md-fine">' + esc(x.igNote) + '</p>' : '') : p(x.none)) + '</div></div>');
      } else if (s.at === 1) {
        var c = [[1, 0], [6, 1], [8, 2], [13, 3]];
        html = hub('<div class="md-col"><h5>' + esc(x.cal) + '</h5><div class="md-cal">' + x.days.map(function (d) { return '<b>' + esc(d) + '</b>'; }).join('') + Array.apply(null, Array(15)).map(function (_, i) { var o = c.filter(function (q) { return q[0] === i; })[0]; return '<div><small>' + (4 + i + 2 * Math.floor(i / 5)) + '</small>' + (o ? '<span>' + esc(x.others[o[1]]) + '</span>' : '') + (i === 3 ? '<span class="on">' + esc(post.name) + '</span>' : '') + '</div>'; }).join('') + '</div><p>' + esc(x.at + '. ' + on.map(function (q) { return q[1]; }).join(', ')) + '</p></div>');
      } else if (s.at === 2) {
        html = hub('<div class="md-col"><h5>' + esc(x.inbox) + '</h5><div class="md-cm">' + av(x.commenter) + '<div><b>' + esc(x.commenter) + '</b> <small>' + esc(on[0][1] + ' · ' + post.name) + '</small><p>' + esc(x.comment) + '</p></div></div>' +
          (s.reply < 0 ? '<h5>' + esc(x.replyTitle) + '</h5>' + x.replies.map(function (r, i) { return '<button type="button" class="md-reply" data-md="reply:' + i + '">' + esc(r) + '</button>'; }).join('') : '<div class="md-cm md-cm--us">' + logo() + '<div><b>' + esc(w.nets[0][2]) + '</b> <small>' + esc(fill(x.replied, { net: on[0][1] })) + '</small><p>' + esc(x.replies[s.reply]) + '</p></div></div>' + (s.linked ? '<div class="md-task">' + esc(x.assigned) + '</div>' : b('assign', x.assign))) + '</div>');
      } else html = hub('<div class="md-col"><h5>' + esc(post.name) + '</h5><div class="md-tiles">' + x.results.map(function (r) { return '<div><small>' + esc(r[0]) + '</small><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div><p class="md-fine">' + esc(x.resultNote) + '</p><div class="md-task">' + esc(fill(x.record, { net: on[0][1] })) + '</div></div>');
      var go = s.at === 2 && s.reply >= 0 ? b('next', U().next, 1) : st.go ? '<button type="button" class="pt-btn pt-btn--main" data-md="' + (s.at === 2 ? 'reply:0' : 'next') + '"' + (on.length ? '' : ' disabled') + '>' + esc(st.go) + '</button>' : b('restart', U().restart);
      el.querySelector('.md-stage').innerHTML = '<div class="md-screen">' + html + '</div><aside class="pt-side">' + strip(w.steps, s.at) + card(st.title, p(st.text) + go + (s.at ? b('back', U().back) : '')) + '</aside>';
    },
    act: function (el, s, w, a, arg) {
      if (a === 'next') s.at++; else if (a === 'back') s.at--; else if (a === 'restart') this.start(s);
      else if (a === 'post') s.post = +arg; else if (a === 'net') s.net = arg; else if (a === 'toggle') { s.on[arg] = !s.on[arg]; if (s.on[arg]) s.net = arg; }
      else if (a === 'reply') s.reply = +arg; else if (a === 'assign') s.linked = true;
      this.draw(el, s, w);
    }
  };

  /* ---- WhatsApp and Messenger ---- */
  kinds.inbox = {
    start: function (s) { s.path = s.path || 'wa'; s.at = 0; s.log = []; s.contact = null; s.task = ''; s.tell = null; s.left = 0; s.age = 0; s.draft = {}; },
    draw: function (el, s, w) {
      var c = w[s.path], L = w.labels, next = c.script[s.at], wa = s.path === 'wa', max = wa ? 24 : 168, open = s.log.length && s.age < max, human = !wa && s.age >= 24, k = s.contact, who = k && (k.name || (wa ? W().person.name : '')) || L.unknown;
      function bubbles(side) {
        return s.log.map(function (m) {
          if (m.by === 'time') return '<div class="md-day">' + esc(L.later[m.key]) + '</div>';
          var them = m.by === 'them', mine = side === 'them' ? them : !them;
          return '<div class="md-b' + (mine ? ' me' : '') + '">' + (side === 'us' && !them ? '<small>' + esc(m.by === 'auto' ? L.auto : m.by === 'tpl' ? L.template : L.you) + '</small>' : '') + esc(m.text) + '</div>';
        }).join('') || '<p class="md-fine">' + esc(L.empty) + '</p>';
      }
      function bar(side, label, off) { return '<form class="md-say" data-md-say="' + side + '"><input aria-label="' + esc(label) + '" placeholder="' + esc(label) + '" value="' + esc(s.draft[side] || '') + '" maxlength="300"' + (off ? ' disabled' : '') + '><button' + (off ? ' disabled' : '') + '>' + esc(L.send) + '</button></form>'; }
      var clock = !s.log.length ? '' : open ? '<div class="md-win' + (human ? ' md-win--late' : '') + '"><i style="width:' + Math.max(4, 100 - s.age / max * 100) + '%"></i><span>' + esc(fill(human ? L.human : L.open, { h: human ? Math.round((max - s.age) / 24) + ' days' : 24 - s.age + ' hours' })) + '</span></div>' : '<div class="md-win md-win--shut"><span><b>' + esc(L.closed) + '.</b> ' + esc(L.closedHint[s.path]) + '</span></div>';
      var tell = s.tell || [c.app, c.name + ': ' + (wa ? w.pick[0][2] : w.pick[1][2])];
      el.querySelector('.md-stage').innerHTML = '<div class="md-guide pt-card pt-card--on" aria-live="polite"><div><h3>' + esc(tell[0]) + '</h3><p>' + esc(s.tell ? tell[1] : tell[1] + '.') + '</p></div><div>' + (next ? b('step', next.go, 1) : '<p>' + esc(L.done) + '</p>' + b('restart', L.again)) + '</div></div>' +
        '<div class="md-pair"><div><p class="md-cap">' + esc(L.person) + '</p>' + phone('<div class="md-app md-app--' + s.path + '">' + logo() + '<span><b>' + esc(c.head) + '</b><small>' + esc(c.app + ' · ' + c.sub) + '</small></span></div><div class="md-chat md-chat--' + s.path + '">' + bubbles('them') + '</div>' + bar('them', fill(L.typeThem, { n: c.name })), 'md-phone--chat') + '</div>' +
        '<div><p class="md-cap">' + esc(L.team) + '</p>' + hub('<div class="md-inbox"><div class="md-inbox__l"><h5>' + esc(L.box) + '</h5>' + (s.log.length ? '<div class="on"><small>' + esc(c.app) + '</small><b>' + esc(who) + '</b><span>' + esc(lastText(s)) + '</span></div>' : '') + w.others.map(function (o) { return '<div><small>' + esc(o[0]) + '</small><b>' + esc(o[1]) + '</b><span>' + esc(o[2]) + '</span></div>'; }).join('') + '</div><div class="md-inbox__m"><div class="md-chat">' + bubbles('us') + '</div>' + clock + bar('us', L.typeUs, !open) + '</div><div class="md-inbox__r"><h5>' + esc(L.contact) + '</h5>' + (k ? '<b>' + esc(who) + '</b><small>' + esc(k.how) + '</small>' + k.rows.map(function (r) { return '<p><small>' + esc(r[0]) + '</small>' + esc(r[1]) + '</p>'; }).join('') + (s.task ? '<h5>' + esc(U().task) + '</h5><div class="md-task">' + esc(s.task) + '</div>' : '') : p(L.none)) + '</div></div>') + '</div></div>';
      el.querySelectorAll('.md-chat').forEach(function (x) { x.scrollTop = x.scrollHeight; });
    },
    add: function (s, m) { s.log.push(m); if (m.by === 'them') s.age = 0; if (m.by === 'time') s.age = m.key === 'wk' ? 168 : 24; },
    act: function (el, s, w, a, arg) {
      if (a === 'pick') { s.path = arg; this.start(s); } else if (a === 'restart') this.start(s);
      else if (a === 'step') { var m = w[s.path].script[s.at++]; this.add(s, m); s.tell = m.tell; if (m.contact) s.contact = m.contact; if (m.task) s.task = m.task; }
      else if (a === 'say') { this.add(s, { by: arg.side, text: arg.text }); if (!s.contact) s.contact = w[s.path].script[0].contact; }
      this.draw(el, s, w);
    }
  };
  function lastText(s) { for (var i = s.log.length - 1; i >= 0; i--) if (s.log[i].text) return s.log[i].text; return ''; }

  /* ---- results ---- */
  kinds.results = {
    start: function (s) { s.by = s.by || 'cpc'; },
    draw: function (el, s, w) {
      var div = { cpc: 2, cpi: 3, cpa: 4 }[s.by], rows = w.rows.map(function (r) { return { r: r, v: r[1] / r[div] }; }).sort(function (a, z) { return a.v - z.v; }), top = rows[rows.length - 1].v;
      function val(v) { return s.by === 'cpc' ? '$' + v.toFixed(2) : money(v); }
      el.querySelector('.md-stage').innerHTML = '<div class="md-res"><p class="md-res__say" aria-live="polite">' + esc(w.say[s.by]) + '</p><h5>' + esc(w.chart) + '</h5><div class="md-bars">' + rows.map(function (x, i) { return '<div class="md-bar" tabindex="0"><span>' + esc(x.r[0]) + '</span><div><i style="width:' + (x.v / top * 100).toFixed(1) + '%"></i><b>' + val(x.v) + (i ? '' : ' <em>' + esc(w.low) + '</em>') + '</b></div><div class="md-tip" role="tooltip">' + w.head.slice(1, 5).map(function (h, j) { return '<span>' + esc(h) + '</span><b>' + (j ? x.r[j + 1].toLocaleString('en-US') : money(x.r[1])) + '</b>'; }).join('') + '</div></div>'; }).join('') + '</div>' +
        '<p class="md-fine">' + esc(w.sample) + '</p></div>';
    },
    act: function (el, s, w, a, arg) { if (a === 'pick') s.by = arg; this.draw(el, s, w); }
  };

  /* ---- one campaign, or all of them, step by step (numbers in data/results.js) ---- */
  function results() { return window.HUB_DATA.adResults; }
  function campaign(id) { return results().campaigns.filter(function (c) { return c.id === id; })[0]; }
  function n0(v) { return v.toLocaleString('en-US'); }
  kinds.clients = {
    start: function (s) { s.of = s.of || 'all'; },
    draw: function (el, s, w) {
      var r = s.of === 'all' ? results().all : campaign(s.of), c = r.steps;
      el.querySelector('.md-stage').innerHTML = '<div class="md-res"><p class="md-res__say" aria-live="polite">' + esc(fill(w.say, { inquiries: n0(c[0]), clients: n0(c[4]) })) + '</p><h5>' + esc(fill(w.spent, { spend: money(r.spend), clicks: n0(r.clicks), each: money(r.spend / r.clicks) })) + '</h5><div class="md-bars">' +
        c.map(function (v, i) { return '<div class="md-bar" tabindex="0"><span>' + esc(w.steps[i]) + '</span><div><i style="width:' + (v / c[0] * 100).toFixed(1) + '%"></i><b>' + n0(v) + ' <small>' + esc(fill(w.each, { v: money(r.spend / v) })) + '</small></b></div><div class="md-tip" role="tooltip"><span>' + esc(w.tip[0]) + '</span><b>' + money(r.spend / v) + '</b>' + (i ? '<span>' + esc(w.tip[1]) + '</span><b>' + Math.round(v / c[i - 1] * 100) + '%</b>' : '') + '</div></div>'; }).join('') + '</div>' +
        '<p class="md-fine">' + esc(w.sample) + '</p>' + (s.of === 'all' ? '' : '<p class="md-more">' + H.xl.opener('campaign:' + s.of, w.more) + '</p>') + '</div>';
    },
    act: function (el, s, w, a, arg) { if (a === 'pick') s.of = arg; this.draw(el, s, w); }
  };
  function numbers(list, head) {   /* [name, number, number ...] one under the other, so it reads in a narrow drawer */
    return list.map(function (r) { return '<h3>' + esc(r[0]) + '</h3><dl class="xl-sides xl-sides--n">' + head.map(function (h, i) { return '<div><dt>' + esc(h) + '</dt><dd>' + esc(r[i + 1]) + '</dd></div>'; }).join('') + '</dl>'; }).join('');
  }
  H.drawer('campaign', function (id) {
    var c = campaign(id), w = W().clients; if (!c) return null;
    function tab(k, i, html) { return [k, w.tabs[i], '<div class="xl-read">' + html + '<p class="md-fine">' + esc(w.sample) + '</p></div>']; }
    return { title: c.name, sub: w.title, tabs: [
      tab('groups', 0, numbers(c.groups.map(function (g) { return [g[0], money(g[1]), g[2], g[3]]; }), w.groupHead)),
      tab('words', 1, '<table class="md-t md-t--n"><tr><th></th>' + w.wordHead.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr>' + c.words.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</table>'),
      tab('lost', 2, '<dl class="xl-sides xl-sides--n">' + c.lost.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl><p>' + esc(w.lostNote) + '</p>')] };
  });
  H.xl.tabs.clients = function (w) {
    return [w.stepsTab, w.record.map(function (r) { return '<h3>' + esc(r[0]) + '</h3><dl class="xl-sides"><div><dt>' + esc(w.when) + '</dt><dd>' + esc(r[1]) + '</dd></div><div><dt>' + esc(w.event) + '</dt><dd><code>' + esc(r[2]) + '</code></dd></div></dl>'; }).join('')];
  };

  /* ---- a conversation with an AI assistant beside a HubSpot screen (words in data/ai.js) ---- */
  kinds.ai = {
    run: function (s, w) { return w.paths ? w.paths[s.path] : w; },
    start: function (s, w) { s.path = w.paths ? s.path || w.pick[0][0] : ''; s.at = 0; s.sel = {}; },
    /* the list a step refers to: its own, or the latest one before it */
    asked: function (s, steps, at) { for (; at >= 0; at--) if (steps[at].ask) return at; return -1; },
    items: function (s, steps, at) { var st = steps[at], self = this; return st.ask.filter(function (q) { return st.from == null || self.chosen(s, steps, st.from, q[0]); }); },
    chosen: function (s, steps, at, id) { var m = s.sel[at]; if (m && id in m) return m[id]; return !!steps[at].ask.filter(function (q) { return q[0] === id; })[0][3]; },
    count: function (s, steps, at) { var self = this, all = at < 0 ? [] : this.items(s, steps, at), n = all.filter(function (q) { return self.chosen(s, steps, at, q[0]); }).length; return { n: n, m: all.length - n }; },
    blocks: function (s, steps, at) {
      var self = this, last = this.asked(s, steps, at - 1);
      return steps[at].view.map(function (v) {
        if (v.h) return '<h5>' + esc(v.h) + '</h5>';
        if (v.note) return '<p class="md-fine">' + esc(v.note) + '</p>';
        if (v.task) return '<div class="md-task">' + esc(v.task) + '</div>';
        if (v.tiles) return '<div class="md-tiles">' + v.tiles.map(function (x) { return '<div><small>' + esc(x[0]) + '</small><b>' + esc(x[1]) + '</b></div>'; }).join('') + '</div>';
        if (v.doc) return '<div class="ai-doc"><em>' + esc(v.doc[0]) + '</em><h4>' + esc(v.doc[1]) + '</h4>' + v.doc.slice(2).map(function (x) { return x.indexOf(W().ai.mark) === 0 ? '<p class="ai-mark">' + esc(x) + '</p>' : p(x); }).join('') + '</div>';
        return '<table class="md-t ai-t">' + v.table.filter(function (r) { return !r.id || v.from == null || self.chosen(s, steps, v.from, r.id); }).map(function (r, i) {
          var on = !r.id || self.chosen(s, steps, last, r.id), cells = r.id ? r.c.concat(on ? r.on : v.off) : r, tag = v.head && !i ? 'th' : 'td';
          return '<tr' + (on ? '' : ' class="off"') + '>' + cells.map(function (c) { return '<' + tag + '>' + esc(c) + '</' + tag + '>'; }).join('') + '</tr>';
        }).join('') + '</table>';
      }).join('');
    },
    draw: function (el, s, w) {
      var self = this, L = W().ai, run = this.run(s, w), steps = run.steps, st = steps[s.at], win = run.win || L.app, end = s.at === steps.length - 1, log = '';
      steps.slice(0, s.at + 1).forEach(function (q, i) {
        var last = self.asked(s, steps, i - 1), n = self.count(s, steps, last);
        (q.say || []).forEach(function (m) {
          if (m[2] && !self.chosen(s, steps, last, m[2])) return;
          log += m[0] === 'tool' ? '<div class="ai-tool">' + esc(L.tool + ': ' + m[1]) + '</div>' : '<div class="md-b' + (m[0] === 'you' ? ' me' : '') + '"><small>' + esc(m[0] === 'you' ? run.who || L.you : win[0]) + '</small>' + esc(fill(m[1], n)) + '</div>';
        });
      });
      var c = st.ask && this.count(s, steps, s.at), main = st.ask ? '<button type="button" class="pt-btn pt-btn--main" data-md="next"' + (st.min && !c.n ? ' disabled' : '') + '>' + esc(c.n ? fill(L.approve, c) : L.none) + '</button>' : end ? b('restart', U().restart) : b('next', st.go, 1);
      el.querySelector('.md-stage').innerHTML = '<div class="md-guide pt-card pt-card--on" aria-live="polite"><div>' + strip(steps, s.at) + '<h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p></div><div>' + (end ? '<p>' + esc(L.end) + '</p>' : '') + main + (s.at ? b('back', U().back) : '') + '</div></div>' +
        '<div class="ai-pair"><div class="md-hub ai-win"><div class="md-hub__bar"><b>' + esc(win[0]) + '</b><span>' + esc(win[1]) + '</span></div><div class="md-chat">' + (log || '<p class="md-fine">' + esc(L.empty) + '</p>') + '</div></div>' +
        (st.ask ? '<div class="md-hub ai-ask"><div class="md-hub__bar"><b>' + esc(L.choice) + '</b><span>' + esc(L.choiceHint) + '</span></div><div class="md-col">' + this.items(s, steps, s.at).map(function (q) { return '<label class="ai-item"><input type="checkbox" data-md-pick="' + q[0] + '"' + (self.chosen(s, steps, s.at, q[0]) ? ' checked' : '') + '><span><b>' + esc(q[1]) + '</b><small>' + esc(q[2]) + '</small></span></label>'; }).join('') + '</div></div>'
          : '<div class="md-hub"><div class="md-hub__bar"><b>' + esc((st.bar || L.hub)[0]) + '</b><span>' + esc((st.bar || L.hub)[1]) + '</span></div><div class="md-col">' + this.blocks(s, steps, s.at) + '</div></div>') + '</div>';
      var chat = el.querySelector('.md-chat'); chat.scrollTop = chat.scrollHeight;
    },
    act: function (el, s, w, a, arg) {
      if (a === 'pick') { s.path = arg; this.start(s, w); } else if (a === 'restart') this.start(s, w);
      else if (a === 'next') s.at++; else if (a === 'back') s.at--;
      this.draw(el, s, w);
    }
  };

  /* ---- pages ---- */
  var KIND = { google: 'ads', meta: 'ads', linkedin: 'ads', social: 'social', inbox: 'inbox', results: 'results', clients: 'clients', review: 'ai', move: 'ai', morning: 'ai', content: 'ai', cleanup: 'ai', agents: 'ai' };
  /* a screen of its own, drawn in another file: data.js */
  H.xl.screen = function (key, kind) { kinds[key] = kind; KIND[key] = key; };
  H.xl.strip = strip;
  function page(key) {
    var w = W()[key];
    return '<div class="xl-page xl-page--wide">' + H.xl.head(esc(w.title) + (w.badge === '' ? '' : ' <span class="xl-badge md-sim">' + esc(U().sim) + '</span>'), esc(w.lede), H.xl.opener('more:' + key, window.HUB_DATA.words.about)) + '<div class="pt md" data-media="' + key + '">' +
      (w.pick ? H.xl.pick('data-md', w.pickTitle, w.pick.map(function (x) { return ['pick:' + x[0], x[1]]; })) : '') +
      '<div class="' + (KIND[key] === 'ads' || key === 'social' ? 'pt-stage ' : '') + 'md-stage"></div><p class="xl-st__key">' + esc((w.ui || U()).safe) + '</p></div>' + H.xl.foot(w.route) + '</div>';
  }
  /* one more tab in the drawer: all numbers behind the results */
  H.xl.tabs.results = function (w) {
    return [window.HUB_DATA.words.numbers, w.rows.map(function (r) { return '<h3>' + esc(r[0]) + '</h3><dl class="xl-sides xl-sides--n">' + [money(r[1]), r[2].toLocaleString('en-US'), r[3], r[4], money(r[1] / r[4])].map(function (v, i) { return '<div><dt>' + esc(w.head[i + 1]) + '</dt><dd>' + esc(v) + '</dd></div>'; }).join('') + '</dl>'; }).join('') + '<p class="md-fine">' + esc(w.sample) + '</p>'];
  };
  function on(el) { var key = el.getAttribute('data-media'); return { k: kinds[KIND[key]], s: el.__md, w: W()[key] }; }
  function arrived(el) {   /* announces the step; a chat has no strip, so it counts from its first message to its last */
    var o = on(el), n = o.s.at, t = el.getAttribute('data-media') === 'inbox' && o.w[o.s.path].script.length;
    if (!t) H.xl.arrived(el); else if (!n || n === t) H.xl.reached(n, t, o.s.path);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-md]'), el = t && t.closest('.md'); if (!el || t.disabled) return;
    var m = t.getAttribute('data-md'), i = m.indexOf(':'), a = i < 0 ? m : m.slice(0, i), o = on(el);
    if (a !== 'play' && a !== 'set') o.s.run = (o.s.run || 0) + 1;
    if (a === 'pick') el.querySelectorAll('.pt-pick [data-md]').forEach(function (x) { x.setAttribute('aria-pressed', x === t); });
    o.k.act(el, o.s, o.w, a, i < 0 ? '' : m.slice(i + 1)); arrived(el);
    /* the button that was pressed is redrawn: keep the keyboard where it was */
    if (!document.contains(t)) { var f = [].filter.call(el.querySelectorAll('[data-md]'), function (x) { return x.getAttribute('data-md') === m; })[0] || el.querySelector('.md-stage .pt-btn--main') || el.querySelector('.md-stage .pt-btn'); if (f) f.focus({ preventScroll: true }); }
    var stage = el.querySelector('.md-stage'), top = stage.getBoundingClientRect().top; if (top < 0 && a !== 'set' && a !== 'page' && a !== 'move') stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.addEventListener('change', function (e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-md-pick'); if (!id) return;
    var el = e.target.closest('.md'), o = on(el); (o.s.sel[o.s.at] = o.s.sel[o.s.at] || {})[id] = e.target.checked; o.k.draw(el, o.s, o.w);
    var f = el.querySelector('[data-md-pick="' + id + '"]'); if (f) f.focus({ preventScroll: true });
  });
  document.addEventListener('change', function (e) { if (!e.target.hasAttribute || !e.target.hasAttribute('data-md-tick')) return; var el = e.target.closest('.md'), o = on(el); o.s.tick = e.target.checked; o.k.draw(el, o.s, o.w); });
  document.addEventListener('input', function (e) { var f = e.target.closest && e.target.closest('[data-md-say]'); if (f) on(f.closest('.md')).s.draft[f.getAttribute('data-md-say')] = e.target.value; });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest && e.target.closest('[data-md-say]'); if (!f) return; e.preventDefault();
    var text = f.querySelector('input').value.trim(), side = f.getAttribute('data-md-say'), el = f.closest('.md'), o = on(el); if (!text) return;
    o.s.draft[side] = ''; o.k.act(el, o.s, o.w, 'say', { side: side, text: text });
    var i = el.querySelector('[data-md-say="' + side + '"] input'); if (i) i.focus({ preventScroll: true });
  });
  H.ready(function () { Object.keys(KIND).forEach(function (k) { H.route(W()[k].route, function () { return page(k); }); }); });
  H.onRender(function () { document.querySelectorAll('.md[data-media]').forEach(function (el) { if (el.__md) return; el.__md = {}; var o = on(el); o.k.start(o.s, o.w); o.k.draw(el, o.s, o.w); arrived(el); }); });
})();
