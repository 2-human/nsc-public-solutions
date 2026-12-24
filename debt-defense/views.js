/* Layout only: every word lives in data/ (HUB_DATA). A page or a showcase shows one thing at a time; what explains it opens in the
 * chassis drawer (the library's detail-drawer): info:<key> a text, more:<showcase> how it works, who:<journey> the person,
 * link:<id> and platform:<id> the map of the connections (data.js), step:<journey>-<n> the screen, stage:<n> a status, guide:<role> a way through the proposal. The drawer stays when a link opens
 * another page; the icon at the top right puts it away and brings it back. */
(function () {
  var H = Hub, esc = H.esc;
  function D() { return window.HUB_DATA; }
  function L() { return D().words; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? '' : o[k]; }); }
  function paras(list) { return list.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''); }
  /* pictures arrive as data addresses inside data/shots.js; one object address each keeps the pages light */
  var blobs = {};
  function blob(data) {
    if (!data) return '';
    if (!blobs[data]) {
      var p = data.split(','), raw = atob(p[1]), a = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) a[i] = raw.charCodeAt(i);
      blobs[data] = URL.createObjectURL(new Blob([a], { type: p[0].slice(5).split(';')[0] }));
    }
    return blobs[data];
  }
  function shot(name, alt) {
    return '<button type="button" class="xl-shot" data-shot="' + esc(name) + '" title="' + esc(L().enlarge) + '"><img src="' + blob(D().shots[name]) + '" alt="' + esc(alt || '') + '"></button>';
  }
  function next(list) {
    if (!list || !list.length) return '';
    return '<div class="xl-next">' + list.map(function (n, i) { return '<a class="' + (i ? '' : 'xl-primary') + '" href="#' + esc(n[0]) + '">' + esc(n[1]) + ' →</a>'; }).join('') + '</div>';
  }
  function opener(ref, label) { return '<button type="button" class="xl-open" data-d="' + esc(ref) + '">' + esc(label) + '</button>'; }
  /* the title, one line under it, and at the right what opens the drawer */
  function head(title, lede, side) { return '<header class="xl-head"><div><h1>' + title + '</h1>' + (lede ? '<p class="lead">' + lede + '</p>' : '') + '</div>' + (side || '') + '</header>'; }

  /* ---- the order of the showcases is the order of the menu ---- */
  function around(route) {
    var list = [], at;
    D().nav.filter(function (s) { return s.id === 'demos'; })[0].items.forEach(function (n) { list.push(n); (n.children || []).forEach(function (k) { list.push(k); }); });
    list.push({ label: D().nav[0].items[3].label, route: D().nav[0].items[3].route });
    at = list.map(function (n) { return n.route; }).indexOf(route);
    return { prev: list[at - 1], next: list[at + 1] };
  }
  function foot(route) {
    var a = around(route);
    return '<nav class="xl-next xl-around">' + (a.prev ? '<a href="#' + esc(a.prev.route) + '">← ' + esc(a.prev.label) + '</a>' : '') + (a.next ? '<a class="xl-primary" href="#' + esc(a.next.route) + '">' + esc(L().next) + ': ' + esc(a.next.label) + ' →</a>' : '') + '</nav>';
  }

  /* ---- pages: a title, a line and a list to choose from. Their copy is trusted HTML from data/ ---- */
  function page(p) {
    var top = (p.top ? '<p class="xl-eyebrow">' + esc(p.top) + '</p>' : '') + head(p.title, p.lede) +
      (p.link ? '<div class="xl-go"><a href="' + esc(p.link.url) + '" target="_blank" rel="noopener" aria-label="' + esc(p.link.label + ' ' + p.link.note) + '" title="' + esc(p.link.note) + '">' + esc(p.link.label) + ' ↗</a></div>' : '');
    return '<div class="xl-page">' + (p.photo ? '<div class="xl-bio"><img src="' + blob(D().shots[p.photo.name]) + '" alt="' + esc(p.photo.alt) + '" width="150" height="150"><div>' + top + '</div></div>' : top) +
      (p.start ? '<a class="xl-start" href="#' + esc(p.start[0]) + '"><b>' + esc(p.start[1]) + ' →</b><span>' + esc(p.start[2]) + '</span></a>' : '') + (p.body || '') + next(p.next) + '</div>';
  }

  /* ---- journeys: one step on the screen, the rest one press away. The step is in the address ---- */
  function key(route) { return route.split('/').pop(); }
  function ad(a) { return '<div class="xl-ad"><div class="xl-ad__sp"><b>' + esc(a.label) + '</b></div><div class="xl-ad__url">' + esc(a.url) + '</div><div class="xl-ad__h">' + esc(a.headline) + '</div><div class="xl-ad__d">' + esc(a.desc) + '</div></div>'; }
  function journey(route, query) {
    var j = D().journeys[route], n = j.steps.length, at = Math.min(n, Math.max(1, parseInt(query.step, 10) || 1)), s = j.steps[at - 1], p = j.persona, onward = around(route).next;
    function url(i) { return '#' + route + (i > 1 ? '?step=' + i : ''); }
    return '<div class="xl-page xl-jr">' + head(esc(j.name), '', '<button type="button" class="xl-who" data-d="who:' + key(route) + '"><i aria-hidden="true">' + esc(p.initials) + '</i>' + esc(p.name) + '</button>') +
      '<nav aria-label="' + esc(L().steps) + '"><ol class="xl-dots">' + j.steps.map(function (x, i) { return '<li' + (i + 1 < at ? ' class="done"' : '') + '><a href="' + url(i + 1) + '" title="' + esc(x.title) + '" aria-label="' + esc(fill(L().step, { n: i + 1, title: x.title })) + '"' + (i + 1 === at ? ' aria-current="step"' : '') + '></a></li>'; }).join('') + '</ol></nav>' +
      '<div class="xl-now"><div class="xl-now__t"><h2>' + esc(s.title) + '</h2><p>' + esc(s.text) + '</p></div><div class="xl-now__go"><span>' + esc(fill(L().of, { n: at, t: n })) + '</span>' +
        (at > 1 ? '<a class="xl-back" data-jr="-1" href="' + url(at - 1) + '">← ' + esc(L().back) + '</a>' : '') +
        (at < n ? '<a class="xl-primary" data-jr="1" href="' + url(at + 1) + '">' + esc(L().next) + ' →</a>' : onward ? '<a class="xl-primary" href="#' + esc(onward.route) + '">' + esc(L().next) + ': ' + esc(onward.label) + ' →</a>' : '') + '</div></div>' +
      (s.ad ? ad(s.ad) : '') + (s.shot ? shot(s.shot, s.title) : '') +
      '<div class="xl-under">' + (s.more ? opener('step:' + key(route) + '-' + at, s.shot ? L().more : L().notes) : '') + (s.go ? '<div class="xl-go"><a href="#' + esc(s.go[0]) + '">' + esc(s.go[1]) + ' →</a></div>' : '') + '</div></div>';
  }
  document.addEventListener('keydown', function (e) {
    var by = { ArrowLeft: -1, ArrowRight: 1 }[e.key], a;
    if (!by || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.target.closest && e.target.closest('input,textarea,select,dialog,[role="tab"],[role="menu"],.app-drawer,.app-nav'))) return;
    a = document.querySelector('.xl-jr [data-jr="' + by + '"]'); if (a) { e.preventDefault(); a.click(); }
  });

  /* ---- every status on one map; a stage opens in the drawer ---- */
  function stages(t) { var out = []; t.bands.forEach(function (b) { b.stages.forEach(function (s) { out.push({ s: s, b: b }); }); }); return out; }
  function tour(t) {
    var n = 0;
    return '<div class="xl-page xl-page--wide">' + head(t.title, t.lede) + '<div class="xl-st"><div class="xl-st__bar" data-track-component="tabs:pipeline_stages" role="group" aria-label="' + esc(t.labels.bar) + '">' +
      t.bands.map(function (b) {
        return '<div class="xl-st__band"><div class="xl-st__bandlabel"><b>' + esc(b.label) + '</b> <span>' + esc(b.object) + '</span></div><div class="xl-st__segs">' + b.stages.map(function (s) {
          n++; return '<button type="button" class="xl-st__seg' + (s.end === 1 ? ' xl-st__seg--end' : '') + '" data-d="stage:' + n + '"><i>' + n + '</i><span>' + esc(s.name) + '</span><em>' + esc(s.count) + '</em></button>';
        }).join('') + '</div></div>';
      }).join('') + '</div><p class="xl-st__key">' + esc(t.labels.key) + '</p></div>' + foot('/statuses') + '</div>';
  }
  document.addEventListener('click', function (e) {   /* a stage chosen on the map or in the drawer: announced to nsc.agency/events.js */
    var b = e.target.closest && e.target.closest('[data-d^="stage:"]'), k = b && b.getAttribute('data-d'), seg = b && document.querySelector('.xl-st__bar [data-d="' + k + '"]');
    if (seg && window.nscTrack) nscTrack('change', seg, { element_type: 'tab', element_name: seg.querySelector('span').textContent.toLowerCase().replace(/[^a-z0-9]+/g, '_'), element_position: +k.slice(6) });
  });

  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('[data-shot]'); if (!im) return;
    var box = document.createElement('dialog'); box.className = 'xl-zoom'; box.innerHTML = '<button type="button" aria-label="' + esc(L().close) + '">&times;</button>' + im.innerHTML;
    document.body.appendChild(box); box.addEventListener('click', function () { box.close(); }); box.addEventListener('close', function () { box.remove(); }); box.showModal();
  });

  /* ---- what the drawer shows ---- */
  function one(title, html, sub) { return { title: title, sub: sub, tabs: [['text', '', '<div class="xl-read">' + html + '</div>']] }; }
  function sides(rows) {   /* a comparison, one subject after the other, so it reads in a narrow drawer */
    return rows.slice(1).map(function (r) { return '<h3>' + esc(r[0]) + '</h3><dl class="xl-sides">' + r.slice(1).map(function (c, i) { return '<div><dt>' + esc(rows[0][i + 1]) + '</dt><dd>' + esc(c) + '</dd></div>'; }).join('') + '</dl>'; }).join('');
  }
  var extra = {};   /* more tabs for one showcase, added by proto.js and media.js */
  H.xl = { shot: shot, blob: blob, head: head, foot: foot, opener: opener, tabs: extra };
  /* on the page its button leads to, a text offers the way back to the list it came from instead */
  function wayBack(id, html) {
    var from = Object.keys(D().pages).filter(function (r) { return (D().pages[r].body || '').indexOf('"info:' + id + '"') >= 0; })[0], path = here().path, label;
    D().nav.forEach(function (s) { s.items.forEach(function (n) { if (n.route === from) label = n.label; }); });
    return label && from !== path ? html.replace('<p class="xl-go"><a href="#' + path + '">', '<p class="xl-go"><a href="#' + from + '">← ' + esc(label) + '</a></p><p hidden><a>') : html;
  }
  H.drawer('info', function (id) { var i = D().info[id]; return i && one(i[0], wayBack(id, i[1])); });
  H.drawer('more', function (id) {
    var t = D().tryit, w = t[id] && t[id].about ? t[id] : D().media[id], l = L(), tabs; if (!w || !w.about) return null;
    function tab(k, label, html) { return [k + '-' + id, label, '<div class="xl-read">' + html + '</div>']; }   /* a key of its own, so a tab picked here is not reopened on another showcase */
    tabs = [tab('how', l.about, paras(w.about) + (w.note ? '<p class="xl-st__note">' + esc(w.note) + '</p>' : '') + (w.labels && w.url ? '<h3>' + esc(l.labels) + '</h3><dl class="xl-sides">' + w.labels.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + (w.shot ? shot(w.shot, w.shotText) + '<p class="xl-st__key">' + esc(w.shotText) + '</p>' : '') +
      (w.live ? '<p class="xl-go"><a href="' + esc(D().site.host + w.live) + '" target="_blank" rel="noopener">' + esc(t.ui.live) + ' ↗</a></p><p class="xl-st__key">' + esc(t.ui.liveNote) + '</p>' : ''))];
    if (extra[id]) tabs.push(tab.apply(null, ['extra'].concat(extra[id](w))));
    if (w.compare) tabs.push(tab('compare', l.compare, sides(w.compare)));
    if (w.needs) tabs.push(tab('needs', l.needs, '<ul>' + w.needs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + (w.rules ? '<h3>' + esc(l.rules) + '</h3>' + paras([w.rules]) : '')));
    if (w.proof) tabs.push(tab('proof', l.proof, paras([w.proof])));
    return { title: w.title, tabs: tabs };
  });
  H.drawer('who', function (id) { var j = D().journeys['/journey/' + id]; return j && one(j.persona.name, paras([j.persona.about]), esc(j.persona.from)); });
  H.drawer('step', function (id) {
    var i = id.lastIndexOf('-'), j = D().journeys['/journey/' + id.slice(0, i)], s = j && j.steps[id.slice(i + 1) - 1];
    return s && one(s.title, paras([s.more || s.text]) + (s.where ? '<p class="xl-where"><b>' + esc(L().where) + '</b> ' + esc(s.where) + '</p>' : ''), esc(j.name));
  });
  H.drawer('stage', function (id) {
    var t = D().tours['/statuses'], all = stages(t), x = all[id - 1], l = t.labels; if (!x) return null;
    return one(x.s.name, paras([x.s.means]) + '<p><b>' + esc(l.next) + ':</b> ' + esc(x.s.next) + '</p><p class="xl-where">' + esc(l.count) + ' ' + esc(x.s.count) + ' ' + esc(x.s.count === 1 ? x.b.unit : x.b.units) + '</p>' + shot(x.b.shot, x.b.where) +
      '<p class="xl-where"><b>' + esc(L().where) + '</b> ' + esc(x.b.where) + '</p><div class="xl-st__nav"><button type="button" data-d="stage:' + (id - 1) + '"' + (+id === 1 ? ' disabled' : '') + '>' + esc(l.prev) + '</button><button type="button" class="xl-primary" data-d="stage:' + (+id + 1) + '"' + (+id === all.length ? ' disabled' : '') + '>' + esc(l.nextStage) + '</button></div>', esc(x.b.label) + ', ' + esc(fill(L().of, { n: id, t: all.length })));
  });

  /* ---- the guide: what the drawer shows when nobody has asked for anything in particular ---- */
  var seen = {};
  H.drawer('guide', function (id) {
    var g = D().guide, r = g.roles.filter(function (x) { return x.id === id; })[0], path = here().path;
    if (id === 'start') return one(g.title, '<p>' + esc(g.lede) + '</p><ul class="xl-rows">' + g.roles.map(function (x) { return '<li><button type="button" class="xl-row xl-row--go" data-d="guide:' + x.id + '"><b>' + esc(x.name) + '</b><span>' + esc(x.text) + '</span></button></li>'; }).join('') + '</ul>');
    return r && one(r.name, '<ol class="xl-num">' + r.stops.map(function (x) {
      return '<li><a class="xl-row xl-row--go' + (seen[x[0]] ? ' is-seen' : '') + '" href="#' + esc(x[0]) + '"' + (x[0] === path ? ' aria-current="page"' : '') + '><b>' + esc(x[1]) + '</b></a></li>';
    }).join('') + '</ol><p class="xl-under">' + opener('guide:start', g.other) + '</p>', esc(g.sub));
  });

  /* ---- announced to nsc.agency/events.js; names and rules: content/web/TRACKING.md in the nsc repo ---- */
  var by = 'click', steps = {};
  ['keydown', 'pointerdown'].forEach(function (t) { document.addEventListener(t, function () { by = t === 'keydown' ? 'keyboard' : 'click'; }, true); });
  function name(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }
  function tell(action, details) { if (window.nscTrack) nscTrack(action, document.getElementById('app-main'), Object.assign({ interaction_method: by }, details)); }
  /* a walkthrough reached step n of t. Each step counts once per visit; the one it opens on is the page view itself */
  function reached(n, t, version) {
    var path = here().path, k = path + ' ' + (version || ''), was = steps[k]; if (was == null || n > was) steps[k] = n;
    if (was != null && n > was) tell(n === t ? 'complete' : 'progress', { component_type: 'walkthrough', component_name: name(path), element_type: 'step', element_position: n, element_value: version });
  }
  /* the simulations show their steps in a strip */
  H.xl.arrived = function (el) {
    var strip = el.querySelector('.pt-strip'), li = strip ? [].slice.call(strip.children) : [], pick = el.querySelector('.pt-pick [aria-pressed="true"][data-md]');
    if (li.length) reached(li.findIndex(function (x) { return x.classList.contains('on'); }) + 1, li.length, pick ? pick.getAttribute('data-md').split(':')[1] : undefined);
  };
  H.xl.reached = reached;
  /* another choice in a row of buttons: a job on the AI map, a platform, one of its views, a version of a simulation */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pt-opt'), group = b && b.closest('.pt-pick'), outer, ref; if (!group || b.disabled || b.getAttribute('aria-pressed') === 'true') return;
    ref = function (x) { return (x.getAttribute('data-md') || x.getAttribute('data-pt') || '').split(':'); };
    outer = document.querySelector('#app-main .pt-pick [aria-pressed="true"]');   /* the platform, when a view of it was chosen */
    tell('change', { component_type: 'tabs', component_name: name(here().path), element_type: 'option', element_name: name(/^\d+$/.test(ref(b)[1]) ? ref(b)[0] : ref(b).pop()),
      element_position: [].indexOf.call(group.querySelectorAll('button'), b) + 1, element_value: outer && !group.contains(outer) ? name(ref(outer).pop()) : undefined });
  }, true);
  /* a text somebody asked for. A stage is left out: choosing it is announced above */
  var KINDS = { info: 'details', more: 'how_this_works', who: 'person', step: 'screen', guide: 'guide', campaign: 'details', link: 'details', platform: 'details' };
  function opened(ref) {
    var i = ref.indexOf(':'), kind = KINDS[ref.slice(0, i)], id = ref.slice(i + 1), n = /^step:.*-(\d+)$/.exec(ref); if (!kind) return;
    tell('open', { page_zone: 'overlay', component_type: 'drawer', component_name: kind, element_type: 'panel', element_name: name(n ? id.replace(/-\d+$/, '') : id), element_position: n ? +n[1] : undefined });
  }

  /* ---- the drawer stays when a link opens another page ---- */
  var now = null, away = null, moved = false;   /* what it shows and on which page; what it showed when it was put away */
  function here() { var h = location.hash.replace(/^#/, '').split('?'); return { path: h[0] || H.config.home, query: new URLSearchParams(h[1] || '') }; }
  function isOpen() { return !!document.querySelector('.app-drawer.open'); }
  function docked() { return window.matchMedia('(min-width:1200px)').matches; }
  /* the drawer text that belongs to a page; pages that only list things have none, so they get the guide */
  function own(path, step) {
    var t = D().tryit, m = D().media, k;
    if (D().journeys[path]) return 'step:' + key(path) + '-' + (step || 1);
    k = Object.keys(t).filter(function (x) { return t[x] && t[x].route === path; })[0] || Object.keys(m).filter(function (x) { return m[x] && m[x].route === path; })[0];
    return k ? 'more:' + k : 'guide:start';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#/"]'), inside, to, q, ref;
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !now || !isOpen()) return;
    inside = !!a.closest('.app-drawer'); to = a.getAttribute('href').slice(1).split('?'); q = new URLSearchParams(to[1] || '');
    if (!docked()) { if (inside) now.path = to[0]; return; }   /* on a small screen it covers the page: it closes, and the icon brings the same text back */
    ref = inside || /^guide:/.test(now.ref) || (/^who:/.test(now.ref) && to[0] === here().path) ? now.ref : own(to[0], q.get('step'));
    q.set('d', ref); q = '#' + to[0] + '?' + q; e.preventDefault(); moved = q !== location.hash; location.hash = q;
  });
  H.onDrawer(function (ref) {
    if (ref && !moved && !(now && now.ref === ref)) opened(ref);   /* not when it only follows the page */
    if (ref) now = { ref: ref, path: here().path }; else { away = now; now = null; }
    var b = document.querySelector('.xl-guide'); if (b) b.setAttribute('aria-expanded', String(!!ref));
  });
  H.onRender(function () {
    var h = here(), j = D().journeys[h.path];
    seen[h.path] = true;
    if (j) reached(Math.min(j.steps.length, Math.max(1, parseInt(h.query.get('step'), 10) || 1)), j.steps.length);
    setTimeout(function () {   /* after the chassis has settled the drawer: links in it know the page they are on, and the keys belong to the page */
      if (now && isOpen() && now.path !== here().path && /^(info|guide):/.test(now.ref)) H.open(now.ref);
      if (now) now.path = here().path;
      if (moved) { moved = false; document.getElementById('app-main').focus({ preventScroll: true }); }
    }, 0);
  });
  function toggle() {
    var h = here(), a = away; if (isOpen()) return H.close();
    H.open(!a || (a.path !== h.path && !/^guide:/.test(a.ref)) ? 'guide:start' : /^(more|step):/.test(a.ref) ? own(h.path, h.query.get('step')) : a.ref);
  }

  H.ready(function (data) {
    var g = document.createElement('button'); g.type = 'button'; g.classList.add('topbtn', 'xl-guide'); g.title = data.guide.icon;
    g.setAttribute('aria-label', data.guide.icon); g.setAttribute('aria-controls', 'app-drawer'); g.setAttribute('aria-expanded', String(isOpen()));
    g.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="3" width="16" height="14" rx="2.5"/><path d="M12.500 3v14"/><path class="xl-guide__in" d="M12.500 3H15.500A2.500 2.500 0 0 1 18 5.500v9a2.500 2.500 0 0 1-2.500 2.500h-3z" fill="currentColor" stroke="none"/></svg>';
    g.addEventListener('click', toggle); document.getElementById('app-right').appendChild(g);
    var b = data.book; H.foot('<a class="xl-book" href="' + esc(b.url) + '" target="_blank" rel="noopener" title="' + esc(b.note) + '">' + esc(b.label) + '</a>' +
      '<p class="xl-legal"><a href="' + esc(b.privacy.url) + '" target="_blank" rel="noopener">' + esc(b.privacy.label) + '</a> <a href="' + esc(b.cookies.url) + '" data-cookie-settings>' + esc(b.cookies.label) + '</a></p>');
    Object.keys(data.pages).forEach(function (route) { H.route(route, function () { return page(data.pages[route]); }); });
    H.route('/journey', function () { return page(data.pages['/showcase']); });   /* the middle step of a journey's trail */
    Object.keys(data.journeys).forEach(function (route) { H.route(route, function (rest, query) { return journey(route, query); }); });
    Object.keys(data.tours).forEach(function (route) { H.route(route, function () { return tour(data.tours[route]); }); });
  });
})();
