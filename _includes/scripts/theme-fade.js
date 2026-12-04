(function () {
  var root = document.documentElement;
  var frame;
  var timer;
  var duration;

  function readDuration() {
    return parseFloat(window.getComputedStyle(root).getPropertyValue('--theme-fade-duration')) || 0;
  }

  document.addEventListener('DOMContentLoaded', function () {
    duration = readDuration();
  }, { once: true });

  document.addEventListener('hydejack-dark-mode-toggle', function () {
    root.classList.add('theme-fading');
    window.cancelAnimationFrame(frame);
    window.clearTimeout(timer);

    /* Wait for the shared fade to start before scheduling cleanup. */
    frame = window.requestAnimationFrame(function () {
      timer = window.setTimeout(function () {
        root.classList.remove('theme-fading');
      }, (duration || readDuration()) + 50);
    });
  });
})();
