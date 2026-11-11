// Light/dark switch in the header. Before any click the page follows the
// system setting. A choice is kept in localStorage ("cc-theme") only while it
// differs from the system setting; choosing the system's own mode removes it.
// Nothing is sent anywhere. The inline script in head.html applies it early.
(function () {
  var button = document.querySelector('.theme-toggle');
  if (!button) return;
  var root = document.documentElement;
  var KEY = 'cc-theme';
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function system() { return mq.matches ? 'dark' : 'light'; }
  function current() { return root.getAttribute('data-theme') || system(); }
  function update() { button.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false'); }

  button.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    try {
      if (next === system()) {
        root.removeAttribute('data-theme');
        localStorage.removeItem(KEY);
      } else {
        root.setAttribute('data-theme', next);
        localStorage.setItem(KEY, next);
      }
    } catch (e) {
      // Storage blocked: the switch still works for this page view.
      if (next === system()) root.removeAttribute('data-theme');
      else root.setAttribute('data-theme', next);
    }
    update();
  });
  if (mq.addEventListener) mq.addEventListener('change', update);
  button.hidden = false;
  update();
})();
