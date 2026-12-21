// Prompt cards: the copy button. Nothing is stored and nothing is sent.
// Without JavaScript the button stays hidden and the prompt can be selected by hand.
(function () {
  var buttons = document.querySelectorAll('.prompt-copy');
  if (!navigator.clipboard || !buttons.length) return;
  // One status line for screen readers: a changed button label is not announced.
  var status = document.createElement('p');
  status.className = 'visually-hidden';
  status.setAttribute('role', 'status');
  document.body.appendChild(status);
  buttons.forEach(function (button) {
    var label = button.textContent;
    button.hidden = false;
    function say(text) {
      button.textContent = text;
      status.textContent = text;
      setTimeout(function () { button.textContent = label; status.textContent = ''; }, 4000);
    }
    button.addEventListener('click', function () {
      var prompt = document.getElementById(button.getAttribute('data-copy'));
      navigator.clipboard.writeText(prompt.textContent).then(function () {
        say(button.getAttribute('data-copied'));
      }, function () {
        // Copying was refused: select the prompt, so it can be copied by hand.
        var range = document.createRange();
        range.selectNodeContents(prompt);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        say(button.getAttribute('data-failed'));
      });
    });
  });
  // Opened from a QR code (#ask): show that card.
  var card = location.hash && document.getElementById(location.hash.slice(1));
  if (card && card.classList.contains('prompt-card')) card.classList.add('prompt-card-target');
})();
