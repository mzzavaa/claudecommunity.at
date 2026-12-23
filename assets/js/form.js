// Opens a form (layouts/form.html) on click and only then gives it its address.
(function () {
  document.querySelectorAll('[data-form]').forEach(function (box) {
    var open = box.querySelector('.form-open'), t = box.querySelector('template');
    open.hidden = false;
    open.addEventListener('click', function () {
      box.appendChild(t.content.cloneNode(true));
      var f = box.querySelector('form');
      f.action = ['https://www.lindamohamed.com', 'forms', box.dataset.form, 'form_submissions'].join('/');
      open.remove();
      f.querySelector('input:not([type=hidden]), select').focus();
    });
  });
})();
