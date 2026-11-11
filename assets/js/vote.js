// Community voting. No request to the vote API and no cookie before the
// visitor accepts. The cookie holds only a random id, so each talk gets one
// vote from this browser. Declining leaves the page readable, without voting.
(function () {
  var root = document.getElementById('vote');
  if (!root) return;
  var api = root.dataset.api.replace(/\/$/, '');
  var round = root.dataset.round;
  var open = root.dataset.open === 'true';
  var t = JSON.parse(document.getElementById('vote-strings').textContent);
  var NAME = 'cc_voter';
  var MAX_AGE = 60 * 60 * 24 * 180;
  var secure = location.protocol === 'https:' ? '; Secure' : '';

  var consent = document.getElementById('vote-consent');
  var declined = document.getElementById('vote-declined');
  var errorBox = document.getElementById('vote-error');
  var list = document.getElementById('vote-list');
  var forgetRow = document.getElementById('vote-forget-row');

  function readVoter() {
    var m = document.cookie.match(/(?:^|;\s*)cc_voter=([0-9a-f-]{36})/);
    return m ? m[1] : null;
  }
  function writeVoter(id) {
    document.cookie = NAME + '=' + id + '; Max-Age=' + MAX_AGE + '; Path=/; SameSite=Lax' + secure;
  }
  function forgetVoter() {
    document.cookie = NAME + '=; Max-Age=0; Path=/; SameSite=Lax' + secure;
  }

  function post(path, body) {
    return fetch(api + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'omit'
    }).then(function (res) {
      return res.json().then(function (data) { return { status: res.status, data: data }; });
    });
  }

  function countText(n) {
    return (n === 1 ? t.one : t.many).replace('%d', n);
  }

  // Show the talks in a random order for each visit, so the first one in the
  // export does not collect votes just for being first.
  var items = Array.prototype.slice.call(list.children);
  for (var i = items.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
  }
  items.forEach(function (li) { list.appendChild(li); });

  function markVoted(li) {
    var b = li.querySelector('[data-vote]');
    b.disabled = true;
    b.textContent = t.voted;
  }

  function render(state, voter) {
    errorBox.hidden = true;
    items.forEach(function (li) {
      var id = li.dataset.id;
      var actions = li.querySelector('.vote-actions');
      actions.hidden = false;
      li.querySelector('.vote-count').textContent = countText(state.counts[id] || 0);
      var b = li.querySelector('[data-vote]');
      if (state.mine.indexOf(id) !== -1) markVoted(li);
      else if (!open) b.hidden = true;
      else b.onclick = function () {
        b.disabled = true;
        post('/vote', { round: round, session: id, voter: voter }).then(function (r) {
          if (r.status === 200 || (r.data && r.data.error === 'already_voted')) {
            state.counts[id] = (state.counts[id] || 0) + (r.status === 200 ? 1 : 0);
            li.querySelector('.vote-count').textContent = countText(state.counts[id]);
            markVoted(li);
          } else {
            b.disabled = false;
            errorBox.hidden = false;
          }
        }, function () { b.disabled = false; errorBox.hidden = false; });
      };
    });
    forgetRow.hidden = false;
  }

  function start(voter) {
    consent.hidden = true;
    declined.hidden = true;
    post('/results', { round: round, voter: voter }).then(function (r) {
      if (r.status !== 200) { errorBox.hidden = false; return; }
      render(r.data, voter);
    }, function () { errorBox.hidden = false; });
  }

  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  root.querySelector('[data-vote-accept]').addEventListener('click', function () {
    var id = newId();
    writeVoter(id);
    start(id);
  });
  root.querySelector('[data-vote-decline]').addEventListener('click', function () {
    consent.hidden = true;
    declined.hidden = false;
  });
  root.querySelector('[data-vote-forget]').addEventListener('click', function () {
    forgetVoter();
    items.forEach(function (li) { li.querySelector('.vote-actions').hidden = true; });
    forgetRow.hidden = true;
    consent.hidden = false;
  });

  var voter = readVoter();
  if (voter) start(voter);
  else consent.hidden = false;
})();
