// Event page. Two small things, both optional: without JavaScript the agenda
// is a list whose parts still open on a click (plain <details>) and the slides
// scroll sideways.
(function () {
  // 1. Agenda: mark the part that is running, on the day of the event.
  var agenda = document.querySelector('.event-agenda');
  if (agenda) {
    var rows = agenda.querySelectorAll('[data-start]');
    var label = agenda.getAttribute('data-now-label');
    var mark = function () {
      var now = Date.now();
      rows.forEach(function (row) {
        var on = now >= Date.parse(row.getAttribute('data-start')) && now < Date.parse(row.getAttribute('data-end'));
        row.classList.toggle('agenda-now', on);
        var tag = row.querySelector('.agenda-now-tag');
        if (on && !tag) {
          tag = document.createElement('span');
          tag.className = 'agenda-now-tag';
          tag.textContent = label;
          (row.querySelector('summary') || row.querySelector('.agenda-label')).appendChild(tag);
          // The running part opens by itself, once.
          var more = row.querySelector('details');
          if (more && !more.hasAttribute('data-opened')) { more.open = true; more.setAttribute('data-opened', ''); }
        } else if (!on && tag) {
          tag.remove();
        }
      });
    };
    mark();
    setInterval(mark, 30000);
  }

  // 2. Slides: previous, next, a counter, arrow keys and full screen.
  var box = document.querySelector('[data-slides]');
  if (!box) return;
  var track = box.querySelector('.slides-track');
  var bar = box.querySelector('.slides-bar');
  var current = box.querySelector('[data-slides-current]');
  var total = track.children.length;
  var index = function () { return Math.round(track.scrollLeft / track.clientWidth); };
  var go = function (i) {
    i = Math.max(0, Math.min(total - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: 'auto' });
  };
  bar.hidden = false;
  box.querySelector('.slides-prev').addEventListener('click', function () { go(index() - 1); });
  box.querySelector('.slides-next').addEventListener('click', function () { go(index() + 1); });
  track.addEventListener('scroll', function () { current.textContent = index() + 1; }, { passive: true });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(total - 1); }
  });
  var full = box.querySelector('.slides-full');
  if (box.requestFullscreen) {
    full.hidden = false;
    full.addEventListener('click', function () {
      if (document.fullscreenElement) { document.exitFullscreen(); } else { box.requestFullscreen(); track.focus(); }
    });
    // The slide width changes with full screen: stay on the same slide.
    document.addEventListener('fullscreenchange', function () {
      var i = parseInt(current.textContent, 10) - 1;
      setTimeout(function () { go(i); }, 50);
    });
  }
  // A link to one slide (#slide-12) opens the deck on that slide.
  var target = location.hash.indexOf('#slide-') === 0 && document.getElementById(location.hash.slice(1));
  if (target) go(Array.prototype.indexOf.call(track.children, target));
})();

// 3. A carousel of square slides (a LinkedIn post): previous, next, a counter,
// arrow keys and swiping. Works as a plain scrolling row without JavaScript.
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), function (box) {
    var track = box.querySelector('.carousel-track');
    var bar = box.querySelector('.carousel-bar');
    var current = box.querySelector('[data-carousel-current]');
    var prev = box.querySelector('.carousel-prev');
    var next = box.querySelector('.carousel-next');
    var total = track.children.length;
    var index = function () { return Math.round(track.scrollLeft / track.clientWidth); };
    var show = function () { var i = index(); current.textContent = i + 1; prev.disabled = i === 0; next.disabled = i === total - 1; };
    var go = function (i) {
      i = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    };
    bar.hidden = false;
    show();
    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    track.addEventListener('scroll', show, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
    });
  });
})();
