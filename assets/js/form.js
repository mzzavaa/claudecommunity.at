// Opens a form (layouts/form.html) on click, or on the first sign of a person
// (data-auto), and only then gives it its address.
(function () {
  document.querySelectorAll('[data-form]').forEach(function (box) {
    var open = box.querySelector('.form-open'), t = box.querySelector('template');
    open.hidden = false;
    var show = function (focus) {
      if (box.querySelector('form')) return;
      box.appendChild(t.content.cloneNode(true));
      var f = box.querySelector('form');
      f.action = ['https://www.lindamohamed.com', 'forms', box.dataset.form, 'form_submissions'].join('/');
      open.remove();
      if (focus) f.querySelector('input:not([type=hidden]), select').focus();
    };
    open.addEventListener('click', function () { show(true); });
    // data-auto: the fields appear as soon as a person moves, touches, scrolls
    // or presses a key, so nobody has to click first. A program that only reads
    // the page still finds no form.
    if (box.hasAttribute('data-auto')) {
      ['pointermove', 'touchstart', 'keydown', 'scroll'].forEach(function (ev) {
        window.addEventListener(ev, function () { show(false); }, { once: true, passive: true });
      });
    }
  });
})();
