(function () {
  var root = document.documentElement;
  var frame;
  var timer;

  document.addEventListener('hydejack-dark-mode-toggle', function () {
    root.classList.add('theme-fading');
    window.cancelAnimationFrame(frame);
    window.clearTimeout(timer);

    /* Wait for the shared fade to start before scheduling cleanup. */
    frame = window.requestAnimationFrame(function () {
      var duration = parseFloat(window.getComputedStyle(root).getPropertyValue('--theme-fade-duration')) || 0;
      timer = window.setTimeout(function () {
        root.classList.remove('theme-fading');
      }, duration + 50);
    });
  });
})();
