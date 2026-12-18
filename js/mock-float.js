(function () {
  var mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mqMobile = window.matchMedia("(max-width: 760px)");

  /* ar = natural width / height (from the actual files). Unknown city/year/type are simply omitted. */
  var DATA = {
    retail: { fill: 0.22, items: [
      { name: "Harmay Aranya", img: "images/projects/harmay-aranya/01.jpg", slug: "harmay-aranya", ar: 1200/1800, type: "Retail interior", city: "Aranya", year: "2025" },
      { name: "Harmay LNTD", cn: "佛山岭南天地", img: "images/projects/harmay-lntd/01.jpg", slug: "harmay-lntd", ar: 1200/1800, type: "Retail interior", city: "Foshan", year: "2025" },
      { name: "Harmay Hopson One", cn: "合生汇", img: "images/projects/harmay-hopson-one/01.jpg", slug: "harmay-hopson-one", ar: 1600/1065, type: "Retail interior", year: "2024" },
      { name: "Harmay TX Huaihai", img: "images/projects/harmay-tx-huaihai/01.jpg", slug: "harmay-tx-huaihai", ar: 1600/900, type: "Retail interior", city: "TX Huaihai", year: "2022" },
      { name: "Harmay Guangzhou", img: "images/projects/harmay-guangzhou/01.jpg", slug: "harmay-guangzhou", ar: 1600/1062, type: "Retail interior", city: "Guangzhou", year: "2022" },
      { name: "Harmay Guangzhou POP-UP", img: "images/projects/harmay-guangzhou-popup/01.jpg", slug: "harmay-guangzhou-popup", ar: 1800/1200, type: "Pop-up", city: "Guangzhou", year: "2022" },
      { name: "Harmay Xi\u2019an", img: "images/projects/harmay-xian/01.jpg", slug: "harmay-xian", ar: 1600/1067, type: "Retail interior", city: "Xi\u2019an", year: "2021" },
      { name: "Harmay Beijing eye care room", img: "images/projects/harmay-beijing-eye-care/01.jpg", slug: "harmay-beijing-eye-care", ar: 1198/1800, type: "Retail interior", city: "Beijing" },
      { name: "Harmay Xintiandi", img: "images/projects/harmay-xintiandi/01.jpg", slug: "harmay-xintiandi", ar: 1067/1600, type: "Retail interior", city: "Xintiandi" },
      { name: "introlemons Nanjing", img: "images/projects/introlemons-nanjing/01.jpg", slug: "introlemons-nanjing", ar: 1800/1198, type: "F&B kiosk", city: "Nanjing", year: "2025" },
      { name: "introlemons Aranya", img: "images/projects/introlemons-aranya/01.jpg", slug: "introlemons-aranya", ar: 1600/1065, type: "F&B kiosk", city: "Aranya", year: "2025" },
      { name: "introlemons Xintiandi x POPMART", img: "images/projects/introlemons-xtd-popmart/01.jpg", slug: "introlemons-xtd-popmart", ar: 1800/1350, type: "F&B kiosk / collaboration", city: "Xintiandi" },
      { name: "The Bunisher", cn: "尚牛丰汇", img: "images/projects/the-bunisher/01.jpg", slug: "the-bunisher", ar: 1800/1150, type: "F&B / retail", year: "2021" }
    ] },
    cultural: { fill: 0.18, items: [
      { name: "徐汇区口腔医院", img: "images/study-cats/cultural-xuhui-hospital.jpg", ar: 1170/690, year: "2020" },
      { name: "互联网之光博览中心", img: "images/study-cats/cultural-internet-light.jpg", ar: 794/750, year: "2019" },
      { name: "SGA 外滩三号沪申画廊", img: "images/study-cats/cultural-sga.jpg", ar: 1170/690, year: "2019" },
      { name: "AN REN 安仁林盘", img: "images/study-cats/cultural-anren.jpg", ar: 586/516, year: "2018" },
      { name: "横沔会所改造项目", img: "images/study-cats/cultural-hengmian.jpg", ar: 818/515, year: "2018" },
      { name: "NIO 未来客户中心", img: "images/study-cats/cultural-nio.jpg", ar: 1169/537, year: "2017" }
    ] },
    installation: { fill: 0.17, items: [
      { name: "Sound of Things", cn: "物之声", img: "images/projects/sound-of-things/01.jpg", slug: "sound-of-things", ar: 1600/1065, type: "Exhibition", year: "2025" },
      { name: "Harmay x Maison Margiela", img: "images/projects/harmay-maison-margiela/01.jpg", slug: "harmay-maison-margiela", ar: 1800/1201, type: "Installation / collaboration", year: "2021" },
      { name: "Harmay x Ralph Lauren", img: "images/projects/harmay-ralph-lauren/01.jpg", slug: "harmay-ralph-lauren", ar: 1201/1800, type: "Installation / collaboration", year: "2021" },
      { name: "Harmay May exhibition", cn: "话梅美博会", img: "images/projects/harmay-may-exhibition/01.jpg", slug: "harmay-may-exhibition", ar: 1800/1200, type: "Installation", year: "2017" }
    ] }
  };
  var SEEDS = { retail: 11, cultural: 29, installation: 47 };

  var PAD = 14;          /* min gap between photos */
  var WALL = 10;         /* keep-in margin */
  var MAXV = 16;         /* px/s */
  var FLOW = 12;         /* px/s flow strength */

  var field = document.getElementById("fl-field");
  var empty = document.getElementById("fl-empty");
  var catBtns = Array.prototype.slice.call(document.querySelectorAll(".fl-cat"));
  var active = null, switching = false, items = [], simT = 0;
  var fw = 0, fh = 0, visible = true, lastTs = 0, rafId = 0;
  var dbg = { manual: false }, pendingGo = null;

  function rng(seed) { /* mulberry32 */
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function staticMode() { return mqReduced.matches || mqMobile.matches; }

  function fitFieldHeight() {
    var top = field.getBoundingClientRect().top + window.pageYOffset;
    var h = Math.max(560, Math.floor(window.innerHeight - top - 20));
    if (mqMobile.matches) { field.style.height = ""; fw = field.clientWidth; fh = 0; return; }
    field.style.height = h + "px";
    fw = field.clientWidth; fh = h;
  }

  function metaLine(it, cat) {
    var bits = [];
    bits.push(it.type ? it.type : (cat === "cultural" ? "Cultural & Public Building" : ""));
    if (it.city) bits.push(it.city);
    if (it.year) bits.push(it.year);
    return bits.filter(Boolean).join(" \u00b7 ");
  }

  /* ---------- sizing + seeded start layout ---------- */
  function sizeItems(cat, rand) {
    var d = DATA[cat];
    var n = d.items.length;
    var area = fw * fh * d.fill;
    /* wide contrast: skewed toward small, a couple of tiny ones, one or two accents */
    var sc = d.items.map(function () { var r = rand(); return 0.55 + Math.pow(r, 1.6) * 0.95; });
    var order = d.items.map(function (_, i) { return i; }).sort(function () { return rand() - 0.5; });
    var tiny = n >= 10 ? 3 : (n >= 5 ? 1 : 0);
    for (var t = 0; t < tiny; t++) sc[order[t]] = 0.3 + rand() * 0.12;
    sc[order[tiny]] = 1.5;
    if (n >= 10) sc[order[tiny + 1]] = 1.35;
    var sum = sc.reduce(function (a, b) { return a + b; }, 0);
    var longCap = Math.min(fw * 0.2, fh * 0.46, n <= 6 ? 280 : 230);
    d.items.forEach(function (it, i) {
      var a = area * sc[i] / sum;
      var w = Math.sqrt(a * it.ar), h = w / it.ar;
      var k = Math.min(1, longCap / Math.max(w, h));
      it._w = Math.round(w * k); it._h = Math.round(h * k);
      it._area = it._w * it._h;
    });
    var mean = d.items.reduce(function (a, it) { return a + it._area; }, 0) / n;
    d.items.forEach(function (it) { it._sf = Math.max(0.6, Math.min(1.55, Math.pow(mean / it._area, 0.35))); });
  }

  function relax(list, iters, hardWalls) {
    for (var n = 0; n < iters; n++) separate(list, null);
  }

  function separate(list, hovered) {
    for (var pass = 0; pass < 3; pass++) {
      for (var i = 0; i < list.length; i++) {
        for (var j = i + 1; j < list.length; j++) {
          var a = list[i], b = list[j];
          var ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) + PAD;
          var oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) + PAD;
          if (ox <= 0 || oy <= 0) continue;
          var wa = a === hovered ? 0 : (b === hovered ? 1 : 0.5);
          var wb = 1 - wa;
          if (ox < oy) {
            var s = (a.x + a.w / 2) < (b.x + b.w / 2) ? -1 : 1;
            a.x += s * ox * wa; b.x -= s * ox * wb;
            if (a.vx * s < 0) a.vx *= -0.4; if (b.vx * s > 0) b.vx *= -0.4;
          } else {
            var t = (a.y + a.h / 2) < (b.y + b.h / 2) ? -1 : 1;
            a.y += t * oy * wa; b.y -= t * oy * wb;
            if (a.vy * t < 0) a.vy *= -0.4; if (b.vy * t > 0) b.vy *= -0.4;
          }
        }
      }
      for (var k = 0; k < list.length; k++) clampWalls(list[k]);
    }
  }
  function clampWalls(it) {
    var maxX = fw - it.w - WALL, maxY = fh - it.h - WALL;
    if (it.x < WALL) { it.x = WALL; if (it.vx < 0) it.vx = 0; }
    if (it.y < WALL) { it.y = WALL; if (it.vy < 0) it.vy = 0; }
    if (it.x > maxX) { it.x = maxX; if (it.vx > 0) it.vx = 0; }
    if (it.y > maxY) { it.y = maxY; if (it.vy > 0) it.vy = 0; }
  }

  function seedLayout(list, rand) {
    /* relaxed scatter: uneven density (loose clusters + empty pockets), no rows/columns */
    var hubs = [];
    var nh = 3 + Math.floor(rand() * 2);
    for (var h = 0; h < nh; h++) hubs.push({ x: fw * (0.1 + rand() * 0.8), y: fh * (0.15 + rand() * 0.7), s: 150 + rand() * 170 });
    function dens(cx, cy) {
      var v = 0.12;
      for (var h = 0; h < hubs.length; h++) {
        var dx = cx - hubs[h].x, dy = cy - hubs[h].y;
        v += Math.exp(-(dx * dx + dy * dy) / (2 * hubs[h].s * hubs[h].s));
      }
      return v;
    }
    var order = list.slice().sort(function (a, b) { return b._area - a._area; });
    var placed = [];
    order.forEach(function (it) {
      var best = null, bestScore = -1;
      for (var k = 0; k < 90; k++) {
        var x = WALL + rand() * (fw - it.w - 2 * WALL);
        var y = WALL + rand() * (fh - it.h - 2 * WALL);
        var cx = x + it.w / 2, cy = y + it.h / 2;
        var ok = true, penalty = 1, nearest = 1e9;
        for (var j = 0; j < placed.length; j++) {
          var p = placed[j];
          var gx = Math.max(p.x - (x + it.w), x - (p.x + p.w));
          var gy = Math.max(p.y - (y + it.h), y - (p.y + p.h));
          var gap = Math.max(gx, gy);
          if (gap < PAD + 10) { ok = false; break; }
          if (gap < nearest) nearest = gap;
          /* avoid aligned tops / lefts / centres (row & column feel) */
          if (Math.abs(y - p.y) < 16 || Math.abs(cy - (p.y + p.h / 2)) < 16 || Math.abs(x - p.x) < 16 || Math.abs(cx - (p.x + p.w / 2)) < 16) penalty *= 0.25;
        }
        if (!ok) continue;
        var score = dens(cx, cy) * penalty * (0.4 + rand());
        if (score > bestScore) { bestScore = score; best = { x: x, y: y }; }
      }
      if (!best) { best = { x: WALL + rand() * (fw - it.w - 2 * WALL), y: WALL + rand() * (fh - it.h - 2 * WALL) }; }
      it.x = best.x; it.y = best.y; it.vx = 0; it.vy = 0;
      placed.push(it);
    });
    relax(list, 80);
    list.forEach(function (it) { it.vx = 0; it.vy = 0; });
  }

  /* ---------- flow field ---------- */
  function flowAt(x, y, t) {
    var th = 2.2 * (Math.sin(x / 430 + t * 0.07) + Math.sin(y / 330 - t * 0.055) + 0.8 * Math.sin((x + y) / 610 + t * 0.045 + 1.3));
    var s = 0.75 + 0.25 * Math.sin(x / 700 - y / 500 + t * 0.03);
    return [Math.cos(th) * FLOW * s, Math.sin(th) * FLOW * s];
  }

  function step(dt) {
    simT += dt;
    var hovered = null;
    items.forEach(function (it) {
      if (it.hover) hovered = it;
      it.hold += ((it.hover ? 0 : 1) - it.hold) * Math.min(1, 4.5 * dt);
      var f = flowAt(it.x + it.w / 2 + it.ox, it.y + it.h / 2 + it.oy, simT * it.tk);
      f[0] *= it._sf; f[1] *= it._sf;
      var wob = 3.6 * it._sf;
      var tx = f[0] + Math.sin(simT * it.w1 + it.p1) * wob;
      var ty = f[1] + Math.cos(simT * it.w2 + it.p2) * wob;
      it.vx += (tx - it.vx) * Math.min(1, it.resp * dt);
      it.vy += (ty - it.vy) * Math.min(1, it.resp * dt);
      /* soft walls */
      var m = 70, g = 26;
      if (it.x < m) it.vx += (m - it.x) / m * g * dt;
      if (it.y < m) it.vy += (m - it.y) / m * g * dt;
      var rx = fw - (it.x + it.w), ry = fh - (it.y + it.h);
      if (rx < m) it.vx -= (m - rx) / m * g * dt;
      if (ry < m) it.vy -= (m - ry) / m * g * dt;
      var sp = Math.sqrt(it.vx * it.vx + it.vy * it.vy);
      var mv = Math.min(21, MAXV * it._sf);
      if (sp > mv) { it.vx *= mv / sp; it.vy *= mv / sp; }
      it.x += it.vx * dt * it.hold;
      it.y += it.vy * dt * it.hold;
    });
    separate(items, hovered);
    paint();
  }

  function paint() {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      it.el.style.transform = "translate3d(" + it.x.toFixed(2) + "px," + it.y.toFixed(2) + "px,0)";
    }
  }

  function loop(ts) {
    rafId = 0;
    if (!active || staticMode() || !visible || document.hidden || dbg.manual) { lastTs = 0; schedule(); return; }
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (dt > 0) step(dt);
    schedule();
  }
  function schedule() { if (!rafId) rafId = requestAnimationFrame(loop); }

  /* ---------- DOM ---------- */
  function buildCard(it, i, cat) {
    var el = document.createElement(it.slug ? "a" : "div");
    el.className = "fl-card";
    el.style.setProperty("--i", i);
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", it.name);
    if (it.slug) el.href = "projects/" + it.slug + ".html";
    var inner = document.createElement("div");
    inner.className = "fl-card-inner";
    var img = document.createElement("img");
    img.src = it.img; img.alt = ""; img.decoding = "async"; img.draggable = false;
    inner.appendChild(img);
    var info = document.createElement("div");
    info.className = "fl-info";
    var name = document.createElement("p");
    name.className = "fl-info-name";
    name.appendChild(document.createTextNode(it.name));
    if (it.cn) { var cn = document.createElement("span"); cn.className = "fl-info-name-cn"; cn.textContent = it.cn; name.appendChild(cn); }
    info.appendChild(name);
    var ml = metaLine(it, cat);
    if (ml) { var meta = document.createElement("p"); meta.className = "fl-info-meta"; meta.textContent = ml; info.appendChild(meta); }
    if (it.slug) { var go = document.createElement("p"); go.className = "fl-info-go"; go.textContent = "View project \u2192"; info.appendChild(go); }
    inner.appendChild(info);
    el.appendChild(inner);
    return el;
  }

  function show(cat, animate) {
    active = cat;
    catBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === cat ? "true" : "false"); });
    while (field.firstChild) field.removeChild(field.firstChild);
    items = [];
    fitFieldHeight();
    var rand = rng(SEEDS[cat]);
    sizeItems(cat, rand);
    var d = DATA[cat];
    d.items.forEach(function (src, i) {
      var el = buildCard(src, i, cat);
      var it = { el: el, x: 0, y: 0, w: src._w, h: src._h, vx: 0, vy: 0, hold: 1, hover: false,
                 w1: 0.14 + rand() * 0.4, w2: 0.12 + rand() * 0.4, p1: rand() * 6.28, p2: rand() * 6.28,
                 ox: (rand() - 0.5) * 420, oy: (rand() - 0.5) * 320, tk: 0.7 + rand() * 0.7, resp: 0.4 + rand() * 0.8, _sf: src._sf, _area: src._area };
      if (!mqMobile.matches) { el.style.width = it.w + "px"; el.style.height = it.h + "px"; }
      el.addEventListener("mouseenter", function () { it.hover = true; el.classList.add("is-hover"); });
      el.addEventListener("mouseleave", function () { it.hover = false; el.classList.remove("is-hover"); });
      el.addEventListener("focus", function () { it.hover = true; el.classList.add("is-hover"); });
      el.addEventListener("blur", function () { it.hover = false; el.classList.remove("is-hover"); });
      items.push(it);
      field.appendChild(el);
    });
    if (!mqMobile.matches) { seedLayout(items, rand); paint(); }
    simT = 0; lastTs = 0;
    field.classList.remove("is-in", "is-leaving");
    if (!animate) { field.classList.add("is-in"); return; }
    void field.offsetWidth;
    requestAnimationFrame(function () { field.classList.add("is-in"); setTimeout(function () { switching = false; }, 450); });
  }

  function switchTo(cat) {
    if (cat === active || switching) return;
    switching = true;
    field.classList.remove("is-in");
    field.classList.add("is-leaving");
    var done = false;
    function go() {
      if (done) return; done = true;
      field.classList.remove("is-leaving");
      show(cat, true);
    }
    pendingGo = go;
    var leaveMs = (mqReduced.matches ? 30 : 700 + items.length * 25 + 40);
    setTimeout(go, leaveMs);
  }

  catBtns.forEach(function (b) { b.addEventListener("click", function () { switchTo(b.getAttribute("data-cat")); }); });

  document.querySelectorAll(".fl-mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".fl-mode-btn").forEach(function (x) { x.setAttribute("aria-pressed", x === btn ? "true" : "false"); });
      var em = btn.getAttribute("data-mode") === "programming";
      field.classList.toggle("is-empty-mode", em);
      empty.hidden = !em;
    });
  });

  /* pause when off-screen / tab hidden */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; lastTs = 0; }).observe(field);
  }
  document.addEventListener("visibilitychange", function () { lastTs = 0; });

  var rt = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (active) show(active, false); }, 200);
  });
  if (mqReduced.addEventListener) mqReduced.addEventListener("change", function () { if (active) show(active, false); });

  /* debug hook for deterministic captures */
  window.__flow = {
    manual: function (on) { dbg.manual = !!on; lastTs = 0; },
    advance: function (sec) { var n = Math.round(sec * 60); for (var i = 0; i < n; i++) step(1 / 60); },
    finishLeave: function () { if (pendingGo) pendingGo(); },
    count: function () { return items.length; },
    state: function () { return items.map(function (it) { return { n: it.el.getAttribute("aria-label"), x: it.x, y: it.y, w: it.w, h: it.h }; }); },
    size: function () { return [fw, fh]; }
  };

  show("retail", false);
  schedule();
})();
