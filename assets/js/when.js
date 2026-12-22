// How far away each event is (layouts/_partials/when.html). A static page
// cannot know the time, so the browser fills the chips and refreshes them
// every minute. Nothing is stored and nothing is sent. Without JavaScript the
// chips stay hidden.
(function () {
  var chips = document.querySelectorAll('[data-when]');
  if (!chips.length || !window.Intl || !Intl.RelativeTimeFormat) return;
  var lang = document.documentElement.lang || 'en';
  var auto = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  var always = new Intl.RelativeTimeFormat(lang, { numeric: 'always' });
  var HOUR = 3600000, DAY = 24 * HOUR;

  // The calendar day in the time zone of the events, as a day number.
  var dayOf = function (ms, zone) {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms)).split('-');
    return { n: Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / DAY), months: +p[0] * 12 + (+p[1] - 1) };
  };
  var monthStart = function (month) { var p = month.split('-'); return Date.UTC(+p[0], +p[1] - 1, 1); };
  // When an event starts and ends, in milliseconds. Month only: the whole month.
  var span = function (start, end, month) {
    if (start) { var s = Date.parse(start); return { start: s, end: end ? Date.parse(end) : s + 3 * HOUR }; }
    var p = month.split('-');
    return { start: monthStart(month), end: Date.UTC(+p[0], +p[1], 1), month: +p[0] * 12 + (+p[1] - 1) };
  };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  var update = function () {
    var now = Date.now();
    chips.forEach(function (chip) {
      var d = chip.dataset, zone = d.zone;
      var me = span(d.start, d.end, d.month);
      // The nearest event that has not ended yet, among all events.
      var next = null;
      d.all.split(';').forEach(function (row) {
        var f = row.split(','), e = span(f[0], f[1], f[2]);
        if (e.end > now && (next === null || e.start < next)) next = e.start;
      });
      var today = dayOf(now, zone), text, tier, state = 'future';
      if (now >= me.end) {
        state = 'past'; tier = 0;
        if (me.month !== undefined) { text = auto.format(me.month - today.months, 'month'); }
        else {
          var ago = today.n - dayOf(me.end, zone).n;
          text = ago === 0 ? d.tOver : ago < 14 ? auto.format(-ago, 'day') : ago < 60 ? always.format(-Math.floor(ago / 7), 'week') : always.format(-Math.round(ago / 30), 'month');
        }
      } else if (me.month !== undefined) {
        var m = me.month - today.months;
        text = auto.format(Math.max(m, 0), 'month');
        tier = m <= 0 ? 3 : m === 1 ? 2 : 1;
      } else if (now >= me.start) {
        state = 'now'; tier = 4; text = d.tNow;
      } else {
        var left = me.start - now, days = dayOf(me.start, zone).n - today.n;
        if (left < HOUR) { text = always.format(Math.max(1, Math.ceil(left / 60000)), 'minute'); }
        else if (left < DAY) { text = always.format(Math.min(23, Math.round(left / HOUR)), 'hour'); }
        else if (days < 14) { text = auto.format(days, 'day'); }
        else if (days < 60) { text = always.format(Math.floor(days / 7), 'week'); }
        else { text = always.format(Math.round(days / 30), 'month'); }
        tier = left < 2 * DAY ? 4 : days <= 7 ? 3 : days <= 31 ? 2 : 1;
      }
      var isNext = state !== 'past' && me.start === next;
      chip.querySelector('.when-label').textContent = cap(isNext && state !== 'now' ? d.tNext + ' \u00b7 ' + text : text);
      chip.className = 'when when-' + state + (isNext ? ' when-next' : '') + ' when-tier-' + tier;
      chip.hidden = false;
    });
    document.querySelectorAll('.when-legend').forEach(function (p) { p.hidden = false; });
  };
  update();
  setInterval(update, 60000);
})();

// Start page: show the first event that is not over yet (layouts/home.html).
(function () {
  var box = document.querySelector('[data-next-event]');
  if (!box) return;
  var cards = [].slice.call(box.children);
  function pick() {
    var now = Date.now();
    var next = cards.filter(function (c) {
      var end = c.getAttribute('data-event-end');
      return !end || new Date(end).getTime() > now;
    })[0] || cards[cards.length - 1];
    cards.forEach(function (c) { c.hidden = c !== next; });
  }
  pick();
  setInterval(pick, 60000);
})();
