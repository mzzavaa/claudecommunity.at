// Mobile navigation toggle. Without JavaScript the menu stays open and usable.
(function () {
  var button = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;
  document.documentElement.classList.add('js-nav');
  button.hidden = false;
  function setOpen(open) {
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }
  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();

// The map of Austria: hovering or focusing a dot or a city name shows what is
// known about that city (layouts/_partials/austria-map.html).
(function () {
  [].forEach.call(document.querySelectorAll('[data-city-map]'), function (map) {
    var show = function (slug) {
      [].forEach.call(map.querySelectorAll('[data-city-tip]'), function (t) { t.hidden = t.dataset.cityTip !== slug; });
    };
    var over = function (e) { var a = e.target.closest('[data-city]'); if (a && a.dataset.city) show(a.dataset.city); };
    var out = function (e) { if (e.target.closest('[data-city]')) show(''); };
    map.addEventListener('mouseover', over); map.addEventListener('focusin', over);
    map.addEventListener('mouseout', out); map.addEventListener('focusout', out);
  });
})();
