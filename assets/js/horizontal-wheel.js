(() => {
  const selector = "table:not(.rouge-table):not(.highlight), .katex-display > .katex";
  const wheelScale = 0.25;
  const maxWheelStep = 40;
  const smoothingTime = 30;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let hovered;
  let motion;
  let frame;

  function stopMotion() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    motion = undefined;
  }

  function advance(now) {
    frame = undefined;
    const { scroller, position, target, time } = motion;
    if (!scroller.isConnected || Math.abs(scroller.scrollLeft - position) > 1) {
      stopMotion();
      return;
    }

    const elapsed = Math.max(0, now - time);
    const next = target + (position - target) * Math.exp(-elapsed / smoothingTime);
    const finished = reducedMotion.matches || Math.abs(target - next) < 0.5;
    scroller.scrollTo({ left: finished ? target : next, behavior: "instant" });

    if (finished) {
      stopMotion();
    } else {
      motion.position = next;
      motion.time = now;
      frame = requestAnimationFrame(advance);
    }
  }

  function move(scroller, left, step, end, rtl) {
    // Queue same-direction ticks. A reversal starts from the current position.
    const active = motion?.scroller === scroller && Math.abs(motion.position - left) <= 1;
    const adding = active && (motion.target - left) * step >= 0;
    const target = (adding ? motion.target : left) + step;
    const clamped = rtl ? Math.max(-end, Math.min(0, target)) : Math.max(0, Math.min(end, target));

    if (reducedMotion.matches) {
      stopMotion();
      scroller.scrollTo({ left: clamped, behavior: "instant" });
    } else if (adding) {
      motion.target = clamped;
    } else {
      stopMotion();
      motion = { scroller, position: left, target: clamped, time: performance.now() };
      frame = requestAnimationFrame(advance);
    }
  }

  function scrollHorizontally(event) {
    if (!event.cancelable || event.defaultPrevented) return;
    if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY) {
      stopMotion();
      return;
    }

    for (let scroller = event.currentTarget; scroller; scroller = scroller.parentElement?.closest(selector)) {
      const width = scroller.clientWidth;
      const end = scroller.scrollWidth - width;
      if (end <= 1) continue;

      event.preventDefault();
      const left = scroller.scrollLeft;
      const rtl = left < 0 || (left === 0 && getComputedStyle(scroller).direction === "rtl");
      const offset = Math.abs(left);
      if ((event.deltaY > 0 && offset >= end - 1) || (event.deltaY < 0 && offset <= 0)) {
        if (motion?.scroller === scroller) stopMotion();
        return;
      }

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1;
      const step = Math.min(maxWheelStep, Math.max(1, Math.abs(event.deltaY) * unit * wheelScale));
      move(scroller, left, step * Math.sign(event.deltaY) * (rtl ? -1 : 1), end, rtl);
      return;
    }
  }

  function watch(scroller) {
    if (hovered === scroller) return;
    hovered?.removeEventListener("wheel", scrollHorizontally);
    hovered = scroller;
    hovered?.addEventListener("wheel", scrollHorizontally, { passive: false });
  }

  document.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse") return;
    const target = event.target instanceof Element ? event.target.closest(selector) : null;
    watch(target?.closest("#_main") ? target : null);
  }, { passive: true });
  document.addEventListener("pointerout", event => {
    if (event.pointerType === "mouse" && !event.relatedTarget) watch(null);
  }, { passive: true });
  document.getElementById("_pushState").addEventListener("hy-push-state-start", () => {
    stopMotion();
    watch(null);
  });
})();
