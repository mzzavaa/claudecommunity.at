// Pictures of an event (layouts/event.html). Without JavaScript all pictures are
// visible and each one is a link to the large file. With it, the highlights show
// first, and a click opens a viewer with previous, next, arrow keys and swipe.
(function () {
  var list = document.querySelector('[data-gallery]');
  if (!list) return;
  var t = list.dataset;
  var row = document.querySelector('.gallery-button');
  var more = document.querySelector('[data-gallery-more]');
  if (more) {
    list.classList.add('gallery-short');
    row.hidden = false;
    more.addEventListener('click', function () {
      var first = list.querySelector('.gallery-more a');
      list.classList.remove('gallery-short');
      row.hidden = true;
      if (first) first.focus({ preventScroll: true });
    });
  }
  if (!window.HTMLDialogElement) return;

  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var box = el('dialog', 'viewer');
  var stage = el('div', 'viewer-stage'), img = el('img'), text = el('div', 'viewer-text');
  var alt = el('p'), credit = el('p'), link = el('a', '', t.credit), open = el('a', '', t.tOpen);
  link.href = t.creditUrl; link.target = '_blank'; open.target = '_blank';
  credit.append(link, ' \u00b7 ', open);
  text.append(alt, credit); text.setAttribute('aria-live', 'polite');
  var bar = el('div', 'viewer-bar'), prev = el('button', 'button', t.tPrev), count = el('span', 'viewer-count'), next = el('button', 'button', t.tNext), close = el('button', 'button', t.tClose);
  [prev, next, close].forEach(function (b) { b.type = 'button'; });
  bar.append(prev, count, next, close); stage.append(img); box.append(stage, text, bar);
  document.body.append(box);

  // The viewer goes through the pictures that are visible in the gallery.
  var links = [], at = 0;
  var show = function (i) {
    at = (i + links.length) % links.length;
    var thumb = links[at].querySelector('img');
    img.src = links[at].href; img.alt = thumb.alt;
    alt.textContent = thumb.alt; open.href = links[at].href;
    box.setAttribute('aria-label', thumb.alt);
    count.textContent = (at + 1) + ' / ' + links.length;
    new Image().src = links[(at + 1) % links.length].href;
  };
  list.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    links = [].filter.call(list.querySelectorAll('a'), function (x) { return x.offsetParent; });
    show(links.indexOf(a));
    box.showModal(); next.focus();
  });
  prev.addEventListener('click', function () { show(at - 1); });
  next.addEventListener('click', function () { show(at + 1); });
  close.addEventListener('click', function () { box.close(); });
  stage.addEventListener('click', function (e) { if (e.target === stage) box.close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
  });
  box.addEventListener('close', function () { img.removeAttribute('src'); if (links[at]) links[at].focus(); });
  var x0 = null;
  stage.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var d = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(d) > 45) show(at + (d < 0 ? 1 : -1));
  });
})();
