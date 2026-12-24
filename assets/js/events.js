// The timeline of events (layouts/_partials/event-list.html): menus for city and
// format, tabs for the state, "past" once an event is over, and the next event
// shown large. Without JavaScript every event is visible.
(function () {
  document.querySelectorAll('[data-event-list]').forEach(function (list) {
    var rows = [].slice.call(list.querySelectorAll('.tl-row'));
    var tl = list.querySelector('.tl'), none = list.querySelector('.event-none');
    var menus = [].slice.call(list.querySelectorAll('select[data-filter]'));
    var tabs = [].slice.call(list.querySelectorAll('.tl-tabs button'));
    var state = '';
    if (!rows.length) return;
    var pastLabel = (tabs.filter(function (t) { return t.dataset.state === 'past'; })[0] || {}).firstChild;
    rows.forEach(function (r) {
      if (r.dataset.end && r.dataset.state !== 'past' && Date.parse(r.dataset.end) < Date.now()) {
        r.dataset.state = 'past';
        var tp = list.querySelector('template[data-prog-past]'), pr = r.querySelector('.tl-prog');
        if (tp && pr) pr.outerHTML = tp.innerHTML;
        if (pastLabel) [].forEach.call(r.querySelectorAll('[data-state-label]'), function (l) { l.textContent = pastLabel.textContent.trim(); });
      }
      r.classList.remove('is-featured', 'is-next');
    });
    var next = rows.filter(function (r) { return r.dataset.state === 'published' || r.dataset.state === 'scheduled'; })[0];
    if (next) next.classList.add(list.hasAttribute('data-plain') ? 'is-next' : 'is-featured');
    tl.classList.add('tl-js');
    // The map above the timeline: a click on a city shows its events and its
    // note. Where there is a city menu, both show the same choice.
    var map = list.querySelector('[data-city-map][data-filter]'), pick = '';
    var cityMenu = menus.filter(function (m) { return m.dataset.filter === 'city'; })[0];
    var paint = function () {
      if (!map) return;
      [].forEach.call(map.querySelectorAll('[data-city]'), function (a) { a.classList.toggle('is-selected', a.dataset.city === pick); });
      var on = map.querySelector('.amap-dot.is-selected');
      [].forEach.call(map.querySelectorAll('.amap-land'), function (l) { l.classList.toggle('is-on', !!on && l.dataset.land === on.dataset.land); });
      [].forEach.call(map.querySelectorAll('[data-city-note]'), function (n) { n.hidden = n.dataset.cityNote !== pick; });
    };
    var fits = function (r) { return (!pick || r.dataset.city === pick) && !menus.some(function (m) { return m.value && r.dataset[m.dataset.filter] !== m.value; }); };
    var show = function () {
      if (cityMenu) pick = cityMenu.value;
      paint();
      var seen = [];
      rows.forEach(function (r) {
        r.hidden = !(fits(r) && (!state || r.dataset.state === state));
        r.classList.remove('is-first', 'is-last');
        if (!r.hidden) seen.push(r);
      });
      if (seen.length) { seen[0].classList.add('is-first'); seen[seen.length - 1].classList.add('is-last'); }
      none.hidden = seen.length > 0;
      tabs.forEach(function (t) {
        t.setAttribute('aria-pressed', String(t.dataset.state === state));
        var n = rows.filter(function (r) { return fits(r) && (!t.dataset.state || r.dataset.state === t.dataset.state); }).length;
        t.querySelector('span').textContent = n;
        // A state nobody is in has no tab.
        if (t.dataset.state) t.hidden = !rows.some(function (r) { return r.dataset.state === t.dataset.state; });
      });
    };
    // The choice is part of the address: /events/?city=vienna can be shared.
    var keep = function () {
      var q = new URLSearchParams();
      menus.forEach(function (m) { if (m.value) q.set(m.dataset.filter, m.value); });
      if (state) q.set('state', state);
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    };
    if (tabs.length) {
      var from = new URLSearchParams(location.search);
      menus.forEach(function (m) {
        var v = from.get(m.dataset.filter);
        if ([].some.call(m.options, function (o) { return o.value === v; })) m.value = v;
        m.addEventListener('change', function () { show(); keep(); });
      });
      tabs.forEach(function (t) {
        if (t.dataset.state && from.get('state') === t.dataset.state) state = t.dataset.state;
        t.addEventListener('click', function () { state = t.dataset.state; show(); keep(); });
      });
      list.querySelector('.tl-menus').hidden = false;
      list.querySelector('.tl-tabs').hidden = false;
    }
    if (map) map.addEventListener('click', function (e) {
      var a = e.target.closest('[data-city]');
      if (!a) return;
      e.preventDefault();
      pick = pick === a.dataset.city ? '' : a.dataset.city;
      if (cityMenu) cityMenu.value = pick;
      show();
      if (tabs.length) keep();
    });
    show();
  });
})();
