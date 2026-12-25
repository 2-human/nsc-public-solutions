/* "Data and reporting": the map of the connections, one person across the platforms, and the platforms' screens. Layout and logic
 * only: the words are in data/data.js. The pages use the frame of the simulations (media.js). Two drawers: link:<id>, platform:<id>.
 * "How AI is connected" is a second map with the same code: words in data/ai.js, and the platforms are shared. The map of the member
 * area is the third: member.js and data/member.js. */
(function () {
  var H = Hub, esc = H.esc;
  function W(k) { return window.HUB_DATA.media[k]; }
  function M() { return W('connected'); }
  function A() { return W('aimap'); }
  function maps() { return [M(), A(), W('membermap')]; }
  function plat(id) { return Object.assign.apply(null, [{}].concat(maps().map(function (m) { return m.platforms; })))[id]; }
  function links() { return Object.assign.apply(null, [{}].concat(maps().map(function (m) { return m.links; }))); }
  function link(id) { return links()[id]; }
  function icons(id) { return [].concat(plat(id).by || []).map(function (o) { return M().owners[o].icon; }); }

  /* the company a platform belongs to */
  function logo(id) { return icons(id).map(function (i) { return '<svg class="fl-logo" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + i + '</svg>'; }).join(''); }

  /* ---- the map. Boxes: middle x, middle y, width. Lines: path, middle of the word on it ---- */
  var BOX = { web: [500, 60, 250], ads: [115, 270, 190], gtm: [382, 270, 196], gsc: [618, 270, 196], hub: [885, 270, 190], ga: [500, 480, 250], reports: [885, 480, 190] };
  var LINE = {
    click: ['M115 226C115 110 220 60 367 60', 168, 122], form: ['M625 60C780 60 885 110 885 218', 832, 122],
    events: ['M420 104V218', 420, 163], search: ['M580 104V218', 580, 163], tags: ['M420 314V428', 420, 371], words: ['M580 314V428', 580, 371],
    results: ['M375 480C220 480 115 430 115 322', 168, 418], stages: ['M825 314C825 410 770 480 633 480', 804, 403], records: ['M910 314V428', 910, 371],
    costs: ['M55 314V535Q55 565 85 565H980Q1010 565 1010 535V300Q1010 270 988 270', 500, 565]
  };
  var AI_BOX = { you: [510, 50, 220], app: [510, 230, 330], ok: [900, 230, 200, 1], ads: [105, 520, 190], ga: [310, 520, 190], gsc: [515, 520, 196], hub: [720, 520, 180], web: [915, 520, 180] };
  var AI_LINE = {
    ask: ['M440 94V178', 440, 140], answer: ['M580 186V102', 580, 140], plan: ['M675 230H792', 733, 230],
    readAds: ['M105 476C105 370 375 390 375 282', 163, 408], readGa: ['M310 476C310 380 420 390 420 282', 334, 412], readGsc: ['M515 476C515 400 465 390 465 282', 504, 419], readHub: ['M680 476C680 390 510 390 510 282', 643, 417],
    tasks: ['M850 274C850 380 760 390 760 468', 805, 381], drafts: ['M950 274V468', 950, 381]
  };
  /* on: the lines to show in full, the rest turn pale. Without it, all of them */
  function map(BOX, LINE, height, label, on) {
    var m = M();
    function off(id) { return on && on.indexOf(id) < 0 ? ' fl-off' : ''; }
    function unused(box) { return on && !on.some(function (id) { var l = link(id); return l[0] === box || l[1] === box; }) ? ' fl-off' : ''; }
    function word(id) { var l = link(id), w = l[2].length * 9.600 + 30, x = LINE[id][1], y = LINE[id][2]; return '<rect x="' + (x - w / 2) + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="19"/><text x="' + x + '" y="' + (y + 6) + '">' + esc(l[2]) + '</text>'; }
    return '<svg class="fl-map" viewBox="0 0 1020 ' + height + '" role="group" aria-label="' + esc(label) + '"><defs><marker id="fl-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>' +
      Object.keys(LINE).map(function (id) { var l = link(id); return '<g class="fl-line fl--' + l[3] + off(id) + '" data-d="link:' + id + '" tabindex="0" role="button" aria-label="' + esc(title(id) + ': ' + l[2] + '. ' + m.states[l[3]]) + '"><path class="fl-hit" d="' + LINE[id][0] + '"/><path class="fl-ink" d="' + LINE[id][0] + '" marker-end="url(#fl-tip)"/>' + word(id) + '</g>'; }).join('') +
      Object.keys(BOX).map(function (id) { var b = BOX[id], ic = icons(id), left = b[0] - ic.length * 16 + 4; return '<g class="fl-box' + unused(id) + '" data-d="platform:' + id + '" tabindex="0" role="button" aria-label="' + esc(plat(id).name + '. ' + plat(id).owner) + '"><rect x="' + (b[0] - b[2] / 2) + '" y="' + (b[1] - 44) + '" width="' + b[2] + '" height="88" rx="' + (b[3] ? 44 : 12) + '"/>' + ic.map(function (i, k) { return '<svg x="' + (left + k * 32) + '" y="' + (b[1] - 31) + '" width="24" height="24" viewBox="0 0 24 24">' + i + '</svg>'; }).join('') + '<text x="' + b[0] + '" y="' + (b[1] + (ic.length ? 23 : 8)) + '">' + esc(plat(id).name) + '</text></g>'; }).join('') + '</svg>';
  }
  function title(id) { var l = link(id); return plat(l[0]).name + ' → ' + plat(l[1]).name; }
  function mark(state) { return '<svg class="fl-key fl--' + state + '" viewBox="0 0 34 8" width="34" height="8" aria-hidden="true"><path class="fl-ink" d="M1 4H33"/></svg>'; }
  function row(id) { var l = link(id); return '<li><button type="button" class="xl-row" data-d="link:' + id + '"><b>' + esc(title(id)) + '</b><span>' + mark(l[3]) + esc(l[2]) + '</span></button></li>'; }
  function keys() { var m = M(); return '<ul class="fl-keys">' + Object.keys(m.states).map(function (s) { return '<li>' + mark(s) + esc(m.states[s]) + '</li>'; }).join('') + '</ul>'; }
  H.xl.map = map; H.xl.keys = keys; H.xl.row = row; H.xl.logo = logo;   /* for member.js */
  /* the AI app in the middle: choosing a job leaves only the lines it uses */
  var aimap = {
    start: function (s) { s.of = 'all'; },
    draw: function (el, s, w) {
      var j = w.jobs[s.of];
      el.querySelectorAll('.pt-pick [data-md^="pick:"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === 'pick:' + s.of); });
      el.querySelector('.md-stage').innerHTML = '<p class="fl-say" aria-live="polite">' + esc(j.text) + (j.go ? ' <a href="#' + esc(j.go) + '">' + esc(w.watch) + '</a>' : '') + '</p>' + map(AI_BOX, AI_LINE, 572, w.map, j.on) + keys() + '<ul class="xl-rows fl-list">' + (j.on || Object.keys(w.links)).map(row).join('') + '</ul>';
    },
    act: function (el, s, w, a, arg) { s.of = arg; this.draw(el, s, w); }
  };
  var connected = {
    start: function () {},
    draw: function (el) {
      var m = M();
      el.querySelector('.md-stage').innerHTML = map(BOX, LINE, 592, m.words.map) + keys() + '<ul class="xl-rows fl-list">' + Object.keys(m.links).map(row).join('') + '</ul><p class="xl-go">' + m.also.map(function (a) { return '<a href="#' + esc(a[0]) + '">' + esc(a[1]) + '</a>'; }).join(' ') + '</p>';   /* the list takes the place of the map on a phone */
    },
    act: function () {}
  };
  H.drawer('link', function (id) {
    var m = M(), l = link(id), w = m.words; if (!l) return null;
    function to(p) { return '<button type="button" class="xl-open" data-d="platform:' + p + '">' + logo(p) + esc(plat(p).name) + '</button>'; }
    return { title: title(id), sub: esc(l[2]), tabs: [['text', '', '<div class="xl-read"><p class="fl-state">' + mark(l[3]) + '<b>' + esc(m.states[l[3]]) + '</b></p><h3>' + esc(w.passes) + '</h3><p>' + esc(l[4]) + '</p><h3>' + esc(w.when) + '</h3><p>' + esc(l[5]) + '</p><h3>' + esc(w.state) + '</h3><p>' + esc(l[6]) + '</p><div class="fl-ends">' + to(l[0]) + to(l[1]) + '</div></div>']] };
  });
  H.drawer('platform', function (id) {
    var p = plat(id), w = M().words, all = links(), go; if (!p) return null;
    go = p.go || [['/data/platforms?show=' + p.inside, w.inside]];
    return { title: p.name, tabs: [['text', '', '<div class="xl-read"><p class="fl-by">' + logo(id) + esc(p.owner) + '</p><p>' + esc(p.text) + '</p><p class="xl-go">' + go.map(function (g) { return '<a href="#' + esc(g[0]) + '">' + esc(g[1]) + '</a>'; }).join(' ') + '</p><h3>' + esc(w.lines) + '</h3><ul class="xl-rows">' + Object.keys(all).filter(function (k) { return all[k][0] === id || all[k][1] === id; }).map(row).join('') + '</ul></div>']] };
  });

  /* ---- one person: what every platform has written down so far ---- */
  var track = {
    start: function (s) { s.at = 0; },
    draw: function (el, s, w) {
      var st = w.steps[s.at], u = window.HUB_DATA.media.ui, end = s.at === w.steps.length - 1;
      function btn(act, label, main) { return '<button type="button" class="pt-btn' + (main ? ' pt-btn--main' : '') + '" data-md="' + act + '">' + esc(label) + '</button>'; }
      el.querySelector('.md-stage').innerHTML = '<div class="md-guide pt-card pt-card--on" aria-live="polite"><div>' + H.xl.strip(w.steps, s.at) + '<h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p></div><div>' + (end ? btn('restart', u.restart) : btn('next', st.go, 1)) + (s.at ? btn('back', u.back) : '') + '</div></div>' +
        '<div class="fl-cards">' + w.order.map(function (id) {
          var list = [], now = false;
          w.steps.slice(0, s.at + 1).forEach(function (q, i) { q.adds.forEach(function (a) { if (a[0] === id) { list.unshift('<li' + (i === s.at ? ' class="new"' : '') + '><b>' + esc(a[1]) + (i === s.at ? ' <em>' + esc(w.fresh) + '</em>' : '') + '</b><span>' + esc(a[2]) + '</span></li>'); now = now || i === s.at; } }); });
          return '<section class="pt-card' + (now ? ' pt-card--on' : '') + '"><h3>' + logo(id) + esc(M().platforms[id].name) + '</h3>' + (list.length ? '<ul>' + list.join('') + '</ul>' : '<p>' + esc(w.none) + '</p>') + '</section>';
        }).join('') + '</div>';
    },
    act: function (el, s, w, a) { if (a === 'next') s.at++; else if (a === 'back') s.at--; else s.at = 0; this.draw(el, s, w); }
  };

  /* ---- the platforms' screens: a real picture, or our drawing with invented numbers. ?show=ga opens one of them ---- */
  var inside = {
    start: function (s, w) { var q = new URLSearchParams(location.hash.split('?')[1] || '').get('show'); s.of = w.screens[q] ? q : 'hub'; s.at = 0; },
    draw: function (el, s, w) {
      var list = w.screens[s.of], x = list[s.at];
      el.querySelectorAll('.pt-pick [data-md^="pick:"]').forEach(function (b) { var id = b.getAttribute('data-md').slice(5); b.setAttribute('aria-pressed', id === s.of); if (!b.querySelector('svg')) b.insertAdjacentHTML('afterbegin', logo(id)); });
      function cells(r, tag) { return '<tr>' + r.map(function (c) { return '<' + tag + '>' + esc(c) + '</' + tag + '>'; }).join('') + '</tr>'; }
      el.querySelector('.md-stage').innerHTML = '<div class="pt-pick" role="group" aria-label="' + esc(w.view) + '"><span>' + esc(w.view) + '</span>' + list.map(function (v, i) { return '<button type="button" class="pt-opt" data-md="view:' + i + '" aria-pressed="' + (i === s.at) + '">' + esc(v.name) + '</button>'; }).join('') + '</div><p class="fl-say" aria-live="polite">' + esc(x.text) + '</p>' +
        (x.shot ? '<div class="fl-shot">' + H.xl.shot(x.shot, x.name) + '</div><p class="xl-st__key">' + esc(w.real) + '</p>'
          : '<div class="md-hub"><div class="md-hub__bar"><b>' + esc(M().platforms[s.of].name) + '</b><span>' + esc(w.invented) + '</span></div><div class="md-col fl-table"><table class="md-t md-t--n' + (s.of === 'ga' ? ' fl-t--ga' : '') + '">' + cells(x.head, 'th') + x.rows.map(function (r) { return cells(r, 'td'); }).join('') + (x.total ? cells(x.total, 'th') : '') + '</table></div></div>');
    },
    act: function (el, s, w, a, arg) { if (a === 'pick') { s.of = arg; s.at = 0; } else s.at = +arg; this.draw(el, s, w); }
  };
  H.xl.screen('connected', connected); H.xl.screen('aimap', aimap); H.xl.screen('track', track); H.xl.screen('inside', inside);
  /* the address "What each ad cost" had until this section existed */
  H.route('/media/results', function () { setTimeout(function () { location.replace('#/data/results'); }, 0); return ''; });
})();
