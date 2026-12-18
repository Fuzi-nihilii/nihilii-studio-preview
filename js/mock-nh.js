(function () {
  var DATA = {
    retail: { def: 0, items: [
      { name: "Harmay Aranya", img: "images/projects/harmay-aranya/01.jpg", slug: "harmay-aranya" },
      { name: "Harmay LNTD", img: "images/projects/harmay-lntd/01.jpg", slug: "harmay-lntd" },
      { name: "introlemons Aranya", img: "images/projects/introlemons-aranya/01.jpg", slug: "introlemons-aranya" },
      { name: "Harmay Hopson One", img: "images/projects/harmay-hopson-one/01.jpg", slug: "harmay-hopson-one" },
      { name: "Harmay TX Huaihai", img: "images/projects/harmay-tx-huaihai/01.jpg", slug: "harmay-tx-huaihai" },
      { name: "The Bunisher", img: "images/projects/the-bunisher/01.jpg", slug: "the-bunisher" }
    ] },
    cultural: { def: 0, items: [
      { name: "徐汇区口腔医院", img: "images/study-cats/cultural-xuhui-hospital.jpg" },
      { name: "互联网之光博览中心", img: "images/study-cats/cultural-internet-light.jpg" },
      { name: "SGA 外滩三号沪申画廊", img: "images/study-cats/cultural-sga.jpg" },
      { name: "AN REN 安仁林盘", img: "images/study-cats/cultural-anren.jpg" },
      { name: "横沔会所改造项目", img: "images/study-cats/cultural-hengmian.jpg" },
      { name: "NIO 未来客户中心", img: "images/study-cats/cultural-nio.jpg" }
    ] },
    installation: { def: 0, items: [
      { name: "Sound of Things", img: "images/projects/sound-of-things/01.jpg", slug: "sound-of-things" },
      { name: "Harmay x Maison Margiela", img: "images/projects/harmay-maison-margiela/01.jpg", slug: "harmay-maison-margiela" },
      { name: "Harmay x Ralph Lauren", img: "images/projects/harmay-ralph-lauren/01.jpg", slug: "harmay-ralph-lauren" },
      { name: "Harmay May exhibition", img: "images/projects/harmay-may-exhibition/01.jpg", slug: "harmay-may-exhibition" }
    ] }
  };
  var ORDER = ["retail", "cultural", "installation"];

  var stage = document.getElementById("nh-stage");
  var grid = document.querySelector(".nh-grid");
  var empty = document.getElementById("nh-empty");
  var catItems = {};
  document.querySelectorAll(".nh-cat-item").forEach(function (li) { catItems[li.getAttribute("data-cat")] = li; });

  var state = {};   // per category: { gal, panels, names, open }
  var active = null;
  var switching = false;
  var returnTimer = null;

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function build(cat) {
    var d = DATA[cat];
    var gal = document.createElement("div");
    gal.className = "nh-gal";
    gal.setAttribute("role", "group");
    gal.setAttribute("aria-label", cat);
    var panels = [], names = [];
    var ul = catItems[cat].querySelector(".nh-names");

    d.items.forEach(function (it, i) {
      var panel = document.createElement(it.slug ? "a" : "button");
      panel.className = "nh-panel";
      panel.style.setProperty("--i", i);
      if (it.slug) panel.href = "projects/" + it.slug + ".html"; else panel.type = "button";
      panel.setAttribute("aria-label", it.name);
      var img = document.createElement("img");
      img.src = it.img; img.alt = ""; img.decoding = "async";
      panel.appendChild(img);
      var cap = document.createElement("span");
      cap.className = "nh-cap"; cap.textContent = it.name;
      panel.appendChild(cap);
      gal.appendChild(panel);
      panels.push(panel);

      var li = document.createElement("li");
      li.style.setProperty("--i", i);
      var nm = document.createElement(it.slug ? "a" : "button");
      nm.className = "nh-name";
      if (it.slug) nm.href = "projects/" + it.slug + ".html"; else nm.type = "button";
      nm.innerHTML = '<span class="nh-name-n">' + pad(i + 1) + '</span><span class="nh-name-t"></span>';
      nm.lastChild.textContent = it.name;
      li.appendChild(nm); ul.appendChild(li);
      names.push(nm);

      function go() { clearTimeout(returnTimer); if (active === cat) open(cat, i); }
      panel.addEventListener("mouseenter", go);
      panel.addEventListener("focus", go);
      nm.addEventListener("mouseenter", go);
      nm.addEventListener("focus", go);
      panel.addEventListener("mousemove", function (e) {
        if (!panel.classList.contains("is-open")) return;
        var r = panel.getBoundingClientRect();
        panel.style.setProperty("--px", (((e.clientX - r.left) / r.width - 0.5) * -2).toFixed(3));
        panel.style.setProperty("--py", (((e.clientY - r.top) / r.height - 0.5) * -2).toFixed(3));
      });
      panel.addEventListener("click", function (e) {
        if (!it.slug) { e.preventDefault(); } /* cultural: not linked yet */
      });
      if (!it.slug) nm.addEventListener("click", function () { open(cat, i); });
    });

    function later() {
      clearTimeout(returnTimer);
      returnTimer = setTimeout(function () { if (active === cat) open(cat, d.def); }, 140);
    }
    gal.addEventListener("mouseleave", later);
    ul.addEventListener("mouseleave", later);

    stage.appendChild(gal);
    state[cat] = { gal: gal, panels: panels, names: names, open: -1 };
  }

  function open(cat, index) {
    var s = state[cat];
    if (s.open === index) return;
    s.open = index;
    s.panels.forEach(function (p, i) {
      var on = i === index;
      p.classList.toggle("is-open", on);
      if (!on) { p.style.removeProperty("--px"); p.style.removeProperty("--py"); }
    });
    s.names.forEach(function (n, i) {
      var on = i === index;
      n.classList.toggle("is-on", on);
      if (on) n.setAttribute("aria-current", "true"); else n.removeAttribute("aria-current");
    });
  }

  function markCats(cat) {
    ORDER.forEach(function (c) {
      var on = c === cat;
      catItems[c].classList.toggle("is-active", on);
      catItems[c].querySelector(".nh-cat").setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function show(cat, animate) {
    var s = state[cat];
    s.open = -1;
    open(cat, DATA[cat].def);
    s.gal.classList.add("is-shown");
    if (!animate) { active = cat; markCats(cat); s.gal.classList.add("is-in"); return; }
    s.gal.classList.remove("is-in", "is-leaving");
    s.gal.classList.add("is-pre");
    void s.gal.offsetWidth;
    active = cat; markCats(cat);
    requestAnimationFrame(function () {
      s.gal.classList.remove("is-pre");
      s.gal.classList.add("is-in");
      setTimeout(function () { switching = false; }, 700);
    });
  }

  function switchTo(cat) {
    if (cat === active || switching) return;
    clearTimeout(returnTimer);
    switching = true;
    var old = state[active];
    old.gal.classList.remove("is-in");
    old.gal.classList.add("is-leaving");
    markCats(null);
    setTimeout(function () {
      old.gal.classList.remove("is-shown", "is-leaving");
      show(cat, true);
    }, 380);
  }

  ORDER.forEach(build);
  ORDER.forEach(function (c) {
    catItems[c].querySelector(".nh-cat").addEventListener("click", function () { switchTo(c); });
  });

  /* 项目 / 策划 switch: 策划 is intentionally empty */
  var modeBtns = document.querySelectorAll(".nh-mode-btn");
  modeBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var m = b.getAttribute("data-mode");
      modeBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var isEmpty = m === "programming";
      grid.classList.toggle("is-empty", isEmpty);
      stage.hidden = isEmpty;
      empty.hidden = !isEmpty;
    });
  });

  show("retail", false);
})();
