// Search and filters for the facts list. The full list is in the HTML and works without this.
(function () {
  'use strict';
  var get = function (id) { return document.getElementById(id); };
  var q = get('q'), e = get('e'), k = get('k'), rows = Array.prototype.slice.call(get('facts').children);
  var fold = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'"); };
  var text = rows.map(function (r) { return fold(r.textContent); });
  function apply() {
    var words = fold(q.value).split(/\s+/).filter(Boolean), shown = 0;
    rows.forEach(function (r, i) {
      var ok = (!e.value || r.dataset.e === e.value) && (!k.value || r.dataset.k === k.value) &&
        words.every(function (w) { return text[i].indexOf(w) >= 0; });
      r.hidden = !ok;
      if (ok) shown += 1;
    });
    var on = Boolean(words.length || e.value || k.value);
    get('n').textContent = on ? shown + ' of ' + rows.length + ' facts' : rows.length + ' facts';
    get('clear').hidden = !on;
    get('none').hidden = shown > 0;
  }
  function fromHash() {
    var m = /^#essay-([1-5])$/.exec(location.hash);
    if (m && e.querySelector('option[value="' + m[1] + '"]')) { e.value = m[1]; }
    apply();
  }
  [q, e, k].forEach(function (x) { x.addEventListener('input', apply); });
  get('clear').addEventListener('click', function () { q.value = e.value = k.value = ''; apply(); q.focus(); });
  window.addEventListener('hashchange', fromHash);
  get('tools').hidden = false;
  fromHash();
})();
