/* "Member area and app": the screens clients use, run in a frame, with what the firm sees; an invitation followed to a credit; a map; and
 * the reports. Layout and logic only: every word is in data/member.js. The frames are made by tools/proposal/build.py from src/app, the
 * same files as the demo's member area. What a visitor does stays in the memory of this page. */
(function () {
  var H = Hub, esc = H.esc;
  function U() { return window.HUB_DATA.media.ui; }
  function btn(act, label, main) { return '<button type="button" class="pt-btn' + (main ? ' pt-btn--main' : '') + '" data-md="' + act + '">' + esc(label) + '</button>'; }
  function usd(n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function tell(action, details) { if (window.nscTrack) nscTrack(action, document.querySelector('.ma-frame') || document.getElementById('app-main'), details); }

  /* one frame. s: the memory of this page. o: file, title, who, key, go, play */
  function frame(box, s, o) {
    var f = document.createElement('iframe'), name = 'client_app';
    window.MF_APP = { key: o.key, who: o.who || 'client', go: o.go, play: o.play, store: s.store, ui: s.ui,
      tall: o.file === 'phone' ? function (h) { if (h > 300) f.style.height = h + 'px'; } : null,
      said: function (kind, what) {
        var once = kind + ':' + what;
        if (kind !== 'moment' && s.said[once]) return; s.said[once] = 1;   /* the first touch and each screen count once per visit to the page */
        if (kind === 'start') tell('start', { component_type: 'prototype', component_name: name, element_value: o.file });
        if (kind === 'screen') tell('open', { component_type: 'prototype', component_name: name, element_type: 'panel', element_name: what, element_value: o.file });
        if (kind === 'moment') tell('click', { component_type: 'prototype', component_name: name, element_type: 'button', element_name: 'moment_' + what });
      } };
    f.classList.add('ma-frame', 'ma-frame--' + o.file); f.title = o.title; f.src = 'app/' + o.file + '.html';
    if (o.guided) f.addEventListener('load', function () { f.contentDocument.documentElement.classList.add('guided'); });
    box.appendChild(f); return f;
  }
  function browser(url) { return '<div class="pt-dev"><div class="pt-bar"><i></i><i></i><i></i><span class="pt-url">' + esc(url) + '</span></div><div class="ma-web"></div></div>'; }

  /* ---- use it as a client ---- */
  var client = {
    start: function (s, w) { var q = new URLSearchParams(location.hash.split('?')[1] || '').get('as'); s.of = w.people[q] ? q : 'court'; s.place = 'phone'; s.store = {}; s.ui = {}; s.said = {}; },
    draw: function (el, s, w) {
      var p = w.people[s.of], file = s.place === 'phone' ? 'phone' : p.who ? 'invitation' : 'website', st = el.querySelector('.md-stage');
      el.querySelectorAll('.pt-pick [data-md^="pick:"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === 'pick:' + s.of); });
      st.innerHTML = '<div class="pt-pick" role="group" aria-label="' + esc(w.placeTitle) + '"><span>' + esc(w.placeTitle) + '</span>' + w.places.map(function (x) { return '<button type="button" class="pt-opt" data-md="place:' + x[0] + '" aria-pressed="' + (x[0] === s.place) + '">' + esc(x[1]) + '</button>'; }).join('') +
        '<button type="button" class="pt-reset" data-md="again">' + esc(U().restart) + '</button></div><p class="fl-say" aria-live="polite">' + esc(p.text) + ' ' + esc(w.say[file]) + '</p>' + (file === 'phone' ? '<div class="ma-phone"></div>' : browser(w.urls[file]));
      frame(st.querySelector('.ma-phone,.ma-web'), s, { file: file, key: p.key, who: p.who, title: p.title + ', ' + w.places.filter(function (x) { return x[0] === s.place; })[0][1].toLowerCase() });
    },
    act: function (el, s, w, a, arg) {
      if (a === 'pick') { s.of = arg; s.ui = {}; } else if (a === 'place') { s.place = arg; s.ui = {}; } else { s.store = {}; s.ui = {}; }
      this.draw(el, s, w);
    }
  };

  /* ---- one case, seen from both sides: the same phone, one step at a time ---- */
  var both = {
    start: function (s) { s.at = 0; s.store = {}; s.ui = {}; s.said = {}; },
    draw: function (el, s, w, on) {
      var st = w.steps[s.at], end = s.at === w.steps.length - 1, stage = el.querySelector('.md-stage'), f = stage.querySelector('iframe');
      if (!on || !f) stage.innerHTML = '<div class="ma-guide"></div><div class="ma-phone"></div>';
      stage.querySelector('.ma-guide').innerHTML = '<div class="md-guide pt-card pt-card--on" aria-live="polite"><div>' + H.xl.strip(w.steps, s.at) + '<h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p></div><div>' + (end ? btn('restart', U().restart) : btn('next', st.go, 1)) + (s.at ? btn('back', U().back) : '') + '</div></div>';
      if (on && f && f.contentWindow.MF_PLAY) f.contentWindow.MF_PLAY(st.play);
      else { s.store = {}; s.ui = {}; f = frame(stage.querySelector('.ma-phone'), s, { file: 'phone', guided: true, key: 'p014', title: w.frame, go: '/home', play: w.steps.slice(1, s.at + 1).map(function (x) { return x.play; }) }); }
      if (on) [0, 80].forEach(function (t) { setTimeout(function () { var b = el.querySelector('.md-guide .pt-btn'); if (b && document.activeElement === f) b.focus({ preventScroll: true }); }, t); });   /* the phone moves the keyboard to its new screen: bring it back */
    },
    act: function (el, s, w, a) { if (a === 'next') { s.at++; this.draw(el, s, w, true); } else { s.at = a === 'back' ? s.at - 1 : 0; this.draw(el, s, w); } }
  };

  /* ---- an invitation, followed to the credit ---- */
  var invite = {
    start: function (s, w) { s.of = s.of || w.pick[0][0]; s.at = 0; },
    draw: function (el, s, w) {
      var pc = w.percent[s.of], credit = w.payment * pc / 100, v = { percent: pc, payment: usd(w.payment), credit: usd(credit), pays: usd(w.payment - credit) }, st = w.steps[s.at], end = s.at === w.steps.length - 1;
      function say(t) { return esc(String(Array.isArray(t) ? t[pc ? 0 : 1] : t).replace(/\{(\w+)\}/g, function (m, k) { return v[k]; })); }
      el.querySelectorAll('.pt-pick [data-md^="pick:"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === 'pick:' + s.of); });
      el.querySelector('.md-stage').innerHTML = '<div class="md-guide pt-card pt-card--on" aria-live="polite"><div>' + H.xl.strip(w.steps, s.at) + '<h3>' + say(st.title) + '</h3><p>' + say(st.text) + '</p></div><div>' + (end ? btn('restart', U().restart) : btn('next', st.go, 1)) + (s.at ? btn('back', U().back) : '') + '</div></div>' +
        '<div class="fl-cards ma-cards">' + w.cards.map(function (c) {
          var list = [], now = false;
          w.steps.slice(0, s.at + 1).forEach(function (q, i) { q.adds.forEach(function (a) { if (a[0] !== c[0] || a[3] && !pc) return; list.unshift('<li' + (i === s.at ? ' class="new"' : '') + '><b>' + say(a[1]) + (i === s.at ? ' <em>' + esc(w.fresh) + '</em>' : '') + '</b><span>' + say(a[2]) + '</span></li>'); now = now || i === s.at; }); });
          return '<section class="pt-card' + (now ? ' pt-card--on' : '') + '"><h3>' + (c[2] ? H.xl.logo(c[2]) : '') + esc(c[1]) + '</h3>' + (list.length ? '<ul>' + list.join('') + '</ul>' : '<p>' + esc(w.none) + '</p>') + '</section>';
        }).join('') + '</div>';
    },
    act: function (el, s, w, a, arg) { if (a === 'pick') s.of = arg; else if (a === 'next') s.at++; else if (a === 'back') s.at--; else s.at = 0; this.draw(el, s, w); }
  };

  /* ---- the map. Boxes and lines as in data.js ---- */
  var BOX = { member: [510, 60, 250], phoneapp: [130, 60, 200], invited: [890, 60, 210], hub: [510, 290, 250], team: [130, 290, 200], ga: [890, 290, 210], reports: [510, 510, 250], payer: [130, 510, 230] };
  var LINE = {
    mSee: ['M430 246V104', 430, 176], mAsk: ['M590 104V246', 590, 176], mSame: ['M165 104C165 175 385 175 400 246', 210, 164], mShare: ['M635 60H773', 704, 60],
    mForm: ['M850 104C850 185 625 180 620 246', 795, 172], mVisit: ['M930 104V234', 930, 172], mTasks: ['M385 290H242', 312, 290], mUse: ['M635 290H773', 704, 290], mCount: ['M510 334V454', 510, 396], mPaid: ['M130 466C130 390 420 400 420 346', 168, 402]
  };
  var map = {
    start: function () {},
    draw: function (el, s, w) { el.querySelector('.md-stage').innerHTML = H.xl.map(BOX, LINE, 562, w.map) + H.xl.keys() + '<ul class="xl-rows fl-list">' + Object.keys(w.links).map(H.xl.row).join('') + '</ul><p class="xl-go"><a href="#' + esc(w.also[0]) + '">' + esc(w.also[1]) + '</a></p>'; },
    act: function () {}
  };

  /* ---- the reports: a bar for each number, and the field it is counted from ---- */
  var reports = {
    start: function (s, w) { s.of = w.pick[0][0]; },
    draw: function (el, s, w) {
      var v = w.views[s.of], top = Math.max.apply(null, v.rows.map(function (r) { return r[1]; }));
      el.querySelectorAll('.pt-pick [data-md^="pick:"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === 'pick:' + s.of); });
      el.querySelector('.md-stage').innerHTML = '<p class="fl-say" aria-live="polite">' + esc(v.text) + '</p><div class="md-hub"><div class="md-hub__bar"><b>' + esc(v.name) + '</b><span>' + esc(w.invented) + '</span></div><div class="md-col"><table class="ma-t"><thead><tr>' + w.head.map(function (h, i) { return '<th scope="col">' + esc(i === 1 && v.head || h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        v.rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td><i style="width:' + Math.max(1, Math.round(r[1] / top * 100)) + '%"></i><b>' + r[1].toLocaleString('en-US') + '</b></td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' + (v.go ? '<p class="xl-go"><a href="#' + esc(v.go[0]) + '">' + esc(v.go[1]) + '</a></p>' : '');
    },
    act: function (el, s, w, a, arg) { s.of = arg; this.draw(el, s, w); }
  };
  H.xl.screen('client', client); H.xl.screen('both', both); H.xl.screen('invite', invite); H.xl.screen('membermap', map); H.xl.screen('memberreports', reports);
})();
