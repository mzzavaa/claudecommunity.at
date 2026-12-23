// Event lists (layouts/_partials/event-list.html): menus for city and format, and
// events move to "Past events" once they are over. Without JavaScript every event
// is visible and the menus stay hidden.
(function () {
  document.querySelectorAll('[data-event-list]').forEach(function (list) {
    var tiles = [].slice.call(list.querySelectorAll('.event-tile'));
    var bar = list.querySelector('.event-filters'), none = list.querySelector('.event-none');
    var groups = [].slice.call(list.querySelectorAll('[data-group]'));
    var menus = [].slice.call(list.querySelectorAll('select[data-filter]'));
    if (!tiles.length) return;
    var past = list.querySelector('[data-group="past"] .event-tiles');
    tiles.forEach(function (t) {
      if (t.dataset.end && t.dataset.state !== 'past' && Date.parse(t.dataset.end) < Date.now()) {
        t.dataset.state = 'past';
        past.insertBefore(t, past.firstChild);
      }
    });
    var show = function () {
      tiles.forEach(function (t) {
        t.hidden = menus.some(function (m) { return m.value && t.dataset[m.dataset.filter] !== m.value; });
      });
      groups.forEach(function (g) {
        var n = g.querySelectorAll('.event-tile:not([hidden])').length;
        g.hidden = !n; g.querySelector('.lane-count').textContent = n;
      });
      none.hidden = tiles.some(function (t) { return !t.hidden; });
    };
    if (bar) {
      // The choice is part of the address: /events/?city=vienna can be shared.
      var from = new URLSearchParams(location.search);
      menus.forEach(function (m) {
        var v = from.get(m.dataset.filter);
        if ([].some.call(m.options, function (o) { return o.value === v; })) m.value = v;
        m.addEventListener('change', function () {
          var q = new URLSearchParams();
          menus.forEach(function (x) { if (x.value) q.set(x.dataset.filter, x.value); });
          history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
          show();
        });
      });
      bar.hidden = false;
    }
    show();
  });
})();
