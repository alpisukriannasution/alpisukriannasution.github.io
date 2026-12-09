/* copy.js — tombol salin untuk blok kode. Dipakai nanti di halaman detail aplikasi.
   Markup: <button class="asn-copy" data-copy-target="#id">Salin</button> */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy-target]');
    if (!b) return;
    var t = document.querySelector(b.getAttribute('data-copy-target'));
    if (!t || !navigator.clipboard) return;
    navigator.clipboard.writeText(t.textContent).then(function () {
      var old = b.textContent;
      b.textContent = 'Tersalin';
      setTimeout(function () { b.textContent = old; }, 1500);
    });
  });
})();
