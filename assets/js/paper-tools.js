// BibTeX toggle and copy buttons on publication cards.
document.addEventListener('click', function (event) {
  var toggle = event.target.closest('.bib-btn');
  if (toggle) {
    var box = toggle.closest('.paper-box-text').querySelector('.bibtex');
    if (!box) return;
    box.hidden = !box.hidden;
    toggle.setAttribute('aria-expanded', String(!box.hidden));
    return;
  }
  var copy = event.target.closest('.bib-copy');
  if (copy) {
    var text = copy.parentElement.querySelector('pre').textContent;
    var done = function () {
      copy.textContent = 'Copied';
      setTimeout(function () { copy.textContent = 'Copy'; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(area);
    }
  }
});
