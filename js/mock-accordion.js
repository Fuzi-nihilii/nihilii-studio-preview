(function () {
  function bindGallery(gallery) {
    var panels = Array.prototype.slice.call(gallery.querySelectorAll(".acc-panel"));
    var def = parseInt(gallery.getAttribute("data-default"), 10);
    if (isNaN(def) || def < 0 || def >= panels.length) def = Math.floor(panels.length / 2);

    panels.forEach(function (panel) {
      var src = panel.getAttribute("data-src");
      if (!src) return;
      var img = document.createElement("img");
      img.src = src;
      img.alt = panel.getAttribute("aria-label") || "";
      panel.appendChild(img);
    });

    function open(index) {
      panels.forEach(function (panel, i) {
        var on = i === index;
        panel.classList.toggle("is-open", on);
        panel.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    panels.forEach(function (panel, i) {
      panel.addEventListener("mouseenter", function () { open(i); });
      panel.addEventListener("focus", function () { open(i); });
      panel.addEventListener("click", function () { open(i); });
    });
    gallery.addEventListener("mouseleave", function () { open(def); });
    open(def);
  }

  document.querySelectorAll(".acc-gallery").forEach(bindGallery);
})();
