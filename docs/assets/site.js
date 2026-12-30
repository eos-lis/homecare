'use strict';
document.addEventListener('DOMContentLoaded', function () {
  var url = location.href;
  var title = document.title;
  document.querySelectorAll('[data-share]').forEach(function (el) {
    var type = el.getAttribute('data-share');
    if (type === 'wa') {
      el.href = 'https://wa.me/?text=' + encodeURIComponent(title + ' — ' + url);
      el.target = '_blank';
    } else if (type === 'fb') {
      el.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
      el.target = '_blank';
    } else if (type === 'x') {
      el.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url);
      el.target = '_blank';
    } else if (type === 'copy') {
      el.addEventListener('click', function () {
        var old = el.textContent;
        function done(msg) {
          el.textContent = msg;
          setTimeout(function () {
            el.textContent = old;
          }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            done('Tautan Tersalin!');
          }).catch(function () {
            window.prompt('Salin tautan berikut:', url);
          });
        } else {
          window.prompt('Salin tautan berikut:', url);
        }
      });
    }
  });
});
