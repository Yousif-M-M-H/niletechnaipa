// Fades the homepage hero photo in once it has loaded. Served as a static file so the
// CSP can stay at script-src 'self'. If this never runs, the photo shows normally.
(function () {
  'use strict';
  var img = document.querySelector('.hero__img');
  if (!img || img.complete) return;

  img.classList.add('is-loading');
  var reveal = function () {
    img.classList.remove('is-loading');
  };
  img.addEventListener('load', reveal, { once: true });
  // On a failed load, drop the class so the alt text and placeholder stay visible.
  img.addEventListener('error', reveal, { once: true });
})();
