// Mobile menu and current-section highlight for the one-page site.
// Served as a static file so the CSP can stay at script-src 'self'.
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');
  if (!toggle || !nav) return;

  function setOpen(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    nav.classList.toggle('is-open', isOpen);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close the menu once a section link is chosen.
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 48rem)').addEventListener('change', function (event) {
    if (event.matches) setOpen(false);
  });

  // Highlight the link of the section in view.
  if (!('IntersectionObserver' in window)) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('[data-nav-link]'));
  var byId = {};
  links.forEach(function (link) {
    var id = link.hash.slice(1);
    var section = document.getElementById(id);
    if (section) byId[id] = { link: link, section: section };
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var item = byId[entry.target.id];
        if (item) item.link.classList.toggle('is-active', entry.isIntersecting);
      });
    },
    // A section counts as current while it crosses the middle of the viewport.
    { rootMargin: '-50% 0px -50% 0px' },
  );
  Object.keys(byId).forEach(function (id) {
    observer.observe(byId[id].section);
  });
})();
