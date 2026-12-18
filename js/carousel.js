/* Horizontal parallax project strip */
(function () {
  const root = document.getElementById("parallax-carousel");
  const track = document.getElementById("pc-track");
  if (!root || !track) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const planes = Array.from(track.querySelectorAll(".pc-plane"));
  if (!planes.length) return;

  let index = 0;
  let currentX = 0;
  let targetX = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragOrigin = 0;
  let moved = false;
  let raf = 0;
  let planeW = 0;
  let gap = 0;
  let viewportW = 0;

  function metrics() {
    const style = getComputedStyle(track);
    gap = parseFloat(style.columnGap || style.gap || "0") || 0;
    planeW = planes[0].getBoundingClientRect().width;
    viewportW = root.querySelector(".pc-viewport").clientWidth;
  }

  function maxIndex() {
    return planes.length - 1;
  }

  function xForIndex(i) {
    const step = planeW + gap;
    const centerPad = (viewportW - planeW) / 2;
    return centerPad - i * step;
  }

  function clampIndex(i) {
    return Math.max(0, Math.min(maxIndex(), i));
  }

  function setActive(i) {
    index = clampIndex(i);
    planes.forEach(function (el, n) {
      el.classList.toggle("is-active", n === index);
      el.setAttribute("aria-current", n === index ? "true" : "false");
    });
  }

  function applyParallax() {
    const step = planeW + gap;
    const center = viewportW / 2;
    planes.forEach(function (el) {
      const img = el.querySelector("img");
      if (!img) return;
      const rectLeft = currentX + el.offsetLeft;
      const planeCenter = rectLeft + planeW / 2;
      const delta = (planeCenter - center) / (step || 1);
      const shift = prefersReduced ? 0 : Math.max(-1.15, Math.min(1.15, delta)) * -42;
      img.style.transform = "translate3d(" + shift + "px,0,0)";
    });
  }

  function render() {
    track.style.transform = "translate3d(" + currentX + "px,0,0)";
    applyParallax();
  }

  function tick() {
    if (window.__pcFreeze) {
      raf = requestAnimationFrame(tick);
      return;
    }
    const ease = prefersReduced ? 1 : 0.12;
    currentX += (targetX - currentX) * ease;
    if (Math.abs(targetX - currentX) < 0.05) currentX = targetX;
    render();

    // snap active to nearest
    const step = planeW + gap;
    const centerPad = (viewportW - planeW) / 2;
    const nearest = step ? Math.round((centerPad - currentX) / step) : 0;
    if (!dragging) setActive(nearest);

    raf = requestAnimationFrame(tick);
  }

  window.__pcGoTo = function (i, hard) { goTo(i, !!hard); };
  window.__pcNudge = function (px) {
    window.__pcFreeze = true;
    currentX = targetX + px;
    targetX = currentX;
    render();
    const step = planeW + gap;
    const centerPad = (viewportW - planeW) / 2;
    const nearest = step ? Math.round((centerPad - currentX) / step) : 0;
    setActive(nearest);
  };

  function goTo(i, hard) {
    setActive(i);
    targetX = xForIndex(index);
    if (hard || prefersReduced) {
      currentX = targetX;
      render();
    }
  }

  function onResize() {
    metrics();
    goTo(index, true);
  }

  root.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) && Math.abs(e.deltaY) < 4) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!delta) return;
    e.preventDefault();
    const step = planeW + gap;
    targetX -= delta;
    const minX = xForIndex(maxIndex());
    const maxX = xForIndex(0);
    targetX = Math.max(minX, Math.min(maxX, targetX));
  }, { passive: false });

  function pointerDown(clientX) {
    dragging = true;
    moved = false;
    dragStartX = clientX;
    dragOrigin = targetX;
    root.classList.add("is-dragging");
  }

  function pointerMove(clientX) {
    if (!dragging) return;
    const dx = clientX - dragStartX;
    if (Math.abs(dx) > 4) moved = true;
    const minX = xForIndex(maxIndex());
    const maxX = xForIndex(0);
    targetX = Math.max(minX, Math.min(maxX, dragOrigin + dx));
  }

  function pointerUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove("is-dragging");
    const step = planeW + gap;
    const centerPad = (viewportW - planeW) / 2;
    const nearest = step ? Math.round((centerPad - targetX) / step) : 0;
    goTo(nearest, false);
  }

  root.addEventListener("pointerdown", function (e) {
    if (e.button != null && e.button !== 0) return;
    pointerDown(e.clientX);
    root.setPointerCapture(e.pointerId);
  });
  root.addEventListener("pointermove", function (e) {
    pointerMove(e.clientX);
  });
  root.addEventListener("pointerup", pointerUp);
  root.addEventListener("pointercancel", pointerUp);

  planes.forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  });

  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      goTo(index + 1, false);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      goTo(index - 1, false);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0, false);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(maxIndex(), false);
    } else if (e.key === "Enter") {
      const active = planes[index];
      if (active) active.click();
    }
  });

  window.addEventListener("resize", onResize);
  metrics();
  goTo(0, true);
  raf = requestAnimationFrame(tick);
})();
