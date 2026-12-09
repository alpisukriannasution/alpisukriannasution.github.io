/* nav.js — menu mobile: buka/tutup, kunci fokus, Esc */
(function () {
  var header = document.querySelector('.asn-header');
  var btn = document.querySelector('.asn-menu-btn');
  var nav = document.getElementById('menu-utama');
  var scrim = document.querySelector('.asn-scrim');
  var wide = window.matchMedia('(min-width: 840px)');

  function onScroll() {
    if (header) header.classList.toggle('asn-header--scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!btn || !nav || !scrim) return;

  function items() {
    return nav.querySelectorAll('a[href], button:not([disabled])');
  }
  function setOpen(open) {
    nav.classList.toggle('asn-nav--open', open);
    scrim.classList.toggle('asn-scrim--open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('asn-lock', open);
    if (open) { var f = items(); if (f.length) f[0].focus(); }
    else { btn.focus(); }
  }
  function isOpen() { return nav.classList.contains('asn-nav--open'); }

  btn.addEventListener('click', function () { setOpen(!isOpen()); });
  scrim.addEventListener('click', function () { if (isOpen()) setOpen(false); });
  var close = nav.querySelector('.asn-nav__close');
  if (close) close.addEventListener('click', function () { setOpen(false); });

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key !== 'Tab') return;
    var f = items();
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  wide.addEventListener('change', function (e) {
    if (e.matches && isOpen()) {
      nav.classList.remove('asn-nav--open');
      scrim.classList.remove('asn-scrim--open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('asn-lock');
    }
  });
})();
