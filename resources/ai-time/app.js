// AI Time: sliders, the scorecard filter and the clip pause button. Everything else is in the HTML.
(function () {
  'use strict';
  var cards = Array.prototype.slice.call(document.querySelectorAll('.guess'));
  var played = 0, closer = 0;
  cards.forEach(function (card) {
    var play = card.querySelector('.play'), answer = card.querySelector('.answer');
    var range = play.querySelector('input'), val = play.querySelector('.val');
    var forecast = Number(card.dataset.forecast), actual = Number(card.dataset.actual);
    play.hidden = false;
    answer.hidden = true;
    range.addEventListener('input', function () { val.textContent = range.value + '%'; });
    play.querySelector('button').addEventListener('click', function () {
      var mine = Math.abs(Number(range.value) - actual), theirs = Math.abs(forecast - actual);
      card.querySelector('.yours').textContent = '. You: ' + range.value + '%';
      play.hidden = true;
      answer.hidden = false;
      answer.tabIndex = -1;
      answer.focus({ preventScroll: true });
      played += 1;
      if (mine < theirs) closer += 1;
      document.getElementById('score').textContent =
        'You were closer than the forecast on ' + closer + ' of ' + played + '.';
    });
  });

  var chips = document.getElementById('chips');
  chips.hidden = false;
  chips.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    chips.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    document.querySelectorAll('#rows .row').forEach(function (r) { r.hidden = Boolean(b.dataset.f) && r.dataset.v !== b.dataset.f; });
  });

  var clips = document.getElementById('clips'), motion = document.getElementById('motion');
  var playing = false;
  function show() {
    clips.classList.toggle('paused', !playing);
    motion.textContent = playing ? 'Pause' : 'Play both clips';
  }
  motion.hidden = false;
  motion.addEventListener('click', function () { playing = !playing; show(); });
  show();
})();
