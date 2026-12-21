// Pre-show for the room screen: the slides rotate, the bar follows the agenda
// by the clock. Nothing is stored and nothing is sent. Without JavaScript the
// first slide and the name of the event stay on screen.
(function () {
  var box = document.querySelector('[data-preshow]');
  if (!box) return;
  var slides = box.querySelectorAll('.preshow-track li');
  var rows = box.querySelectorAll('[data-preshow-agenda] li');
  var kicker = box.querySelector('[data-preshow-kicker]');
  var line = box.querySelector('[data-preshow-line]');
  var next = box.querySelector('[data-preshow-next]');
  var clock = box.querySelector('[data-preshow-clock]');
  var t = box.dataset;
  var title = line.textContent;

  // 1. Slides: one at a time, every data-interval seconds. Space pauses, the arrow keys move.
  var at = 0, paused = false;
  var show = function (i) {
    at = (i + slides.length) % slides.length;
    slides.forEach(function (li, n) { li.classList.toggle('is-on', n === at); });
  };
  setInterval(function () { if (!paused) show(at + 1); }, (parseInt(t.interval, 10) || 12) * 1000);
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight') { show(at + 1); }
    else if (e.key === 'ArrowLeft') { show(at - 1); }
    else if (e.key === ' ' && document.fullscreenElement === box) { e.preventDefault(); paused = !paused; }
  });

  // 2. The bar: the clock, the running part, and the part after it.
  var minutes = function (ms) { return Math.max(1, Math.ceil(ms / 60000)); };
  var tick = function () {
    var now = Date.now();
    clock.textContent = new Date(now).toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Vienna' });
    var first = Date.parse(rows[0].getAttribute('data-start'));
    var last = Date.parse(rows[rows.length - 1].getAttribute('data-end'));
    if (now < first) {
      kicker.textContent = t.before;
      line.textContent = title;
      // More than a day ahead there is nothing to count down.
      next.textContent = first - now < 12 * 3600000 ? rows[0].getAttribute('data-time') + '  ' + rows[0].textContent + '  ·  ' + t.in + ' ' + minutes(first - now) + ' ' + t.min : '';
      return;
    }
    if (now >= last) { kicker.textContent = t.after; line.textContent = title; next.textContent = ''; return; }
    for (var i = 0; i < rows.length; i++) {
      var start = Date.parse(rows[i].getAttribute('data-start')), end = Date.parse(rows[i].getAttribute('data-end'));
      if (now >= start && now < end) {
        kicker.textContent = t.now;
        line.textContent = rows[i].textContent;
        var after = rows[i + 1];
        next.textContent = after ? t.next + ': ' + after.getAttribute('data-time') + '  ' + after.textContent + '  ·  ' + t.in + ' ' + minutes(end - now) + ' ' + t.min : '';
        return;
      }
    }
  };
  tick();
  setInterval(tick, 5000);

  // 3. Full screen for the room screen.
  var full = document.querySelector('.preshow-full');
  if (full && box.requestFullscreen) {
    full.hidden = false;
    full.addEventListener('click', function () {
      if (document.fullscreenElement) { document.exitFullscreen(); } else { box.requestFullscreen(); }
    });
  }
})();
