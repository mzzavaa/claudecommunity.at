// Event lists with filters (layouts/_partials/event-list.html). Without
// JavaScript every event is visible and the filters stay hidden.
(function () {
  document.querySelectorAll('[data-event-list]').forEach(function (list) {
    var tiles = [].slice.call(list.querySelectorAll('.event-tile'));
    var bar = list.querySelector('.event-filters'), none = list.querySelector('.event-none');
    var buttons = [].slice.call(list.querySelectorAll('[data-filter]'));
    var on = { state: '', format: '', city: '' }, link = list.hasAttribute('data-link');
    if (!tiles.length) return;
    // An event that ended after the last build counts as past.
    var past = list.querySelector('[data-value="past"]');
    tiles.forEach(function (t) {
      if (t.dataset.end && Date.parse(t.dataset.end) < Date.now() && t.dataset.state !== 'past') {
        t.dataset.state = 'past';
        t.querySelector('.tag-state').textContent = past.textContent;
      }
    });
    var show = function () {
      var n = 0;
      tiles.forEach(function (t) {
        var hit = (!on.state || t.dataset.state === on.state) && (!on.format || t.dataset.format === on.format) && (!on.city || t.dataset.city === on.city);
        t.hidden = !hit; if (hit) n++;
      });
      none.hidden = n > 0;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(on[b.dataset.filter] === b.dataset.value)); });
    };
    buttons.forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.filter] = b.dataset.value; show(); keep(); }); });
    // The filters are part of the address: /events/?city=vienna can be shared.
    var keep = function () {
      if (!link) return;
      var q = new URLSearchParams();
      Object.keys(on).forEach(function (k) { if (on[k]) q.set(k, on[k]); });
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    };
    if (link) {
      var from = new URLSearchParams(location.search);
      buttons.forEach(function (b) { if (b.dataset.value && from.get(b.dataset.filter) === b.dataset.value) on[b.dataset.filter] = b.dataset.value; });
    }
    bar.hidden = false;
    show();
  });
})();
