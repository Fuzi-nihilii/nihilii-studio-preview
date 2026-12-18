(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Hand-tuned: bowls/plates of different sizes on one blank field.
     Positions leave ≥2.5% gaps so ±8px drift never collides. */
  var DATA = {
    retail: {
      label: { en: "Retail & FB Project", zh: "零售及餐饮项目" },
      items: [
        { name: "Harmay Aranya", img: "images/projects/harmay-aranya/01.jpg", slug: "harmay-aranya",
          type: "Retail interior", city: "Aranya", year: "2025",
          x: "1%", y: "10%", w: "15%", drift: "7.2s", delay: "-1.2s" },
        { name: "Harmay Hopson One", cn: "合生汇", img: "images/projects/harmay-hopson-one/01.jpg", slug: "harmay-hopson-one",
          type: "Retail interior", year: "2024",
          x: "22%", y: "0%", w: "34%", drift: "8.4s", delay: "-0.4s" },
        { name: "Harmay LNTD", cn: "佛山岭南天地", img: "images/projects/harmay-lntd/01.jpg", slug: "harmay-lntd",
          type: "Retail interior", city: "Foshan", year: "2025",
          x: "68%", y: "14%", w: "14%", drift: "6.8s", delay: "-2.1s" },
        { name: "introlemons Aranya", img: "images/projects/introlemons-aranya/01.jpg", slug: "introlemons-aranya",
          type: "F&B kiosk", city: "Aranya", year: "2025",
          x: "4%", y: "58%", w: "25%", drift: "9.1s", delay: "-3.3s" },
        { name: "Harmay TX Huaihai", img: "images/projects/harmay-tx-huaihai/01.jpg", slug: "harmay-tx-huaihai",
          type: "Retail interior", city: "TX Huaihai", year: "2022",
          x: "36%", y: "46%", w: "28%", drift: "7.6s", delay: "-1.8s" },
        { name: "The Bunisher", cn: "尚牛丰汇", img: "images/projects/the-bunisher/01.jpg", slug: "the-bunisher",
          type: "F&B / retail", year: "2021",
          x: "70%", y: "64%", w: "24%", drift: "8.0s", delay: "-4.0s" }
      ]
    },
    cultural: {
      label: { en: "Cultural & Public Building", zh: "文化及公共建筑" },
      items: [
        { name: "徐汇区口腔医院", img: "images/study-cats/cultural-xuhui-hospital.jpg",
          year: "2020",
          x: "2%", y: "2%", w: "36%", drift: "8.2s", delay: "-0.6s" },
        { name: "互联网之光博览中心", img: "images/study-cats/cultural-internet-light.jpg",
          year: "2019",
          x: "48%", y: "0%", w: "20%", drift: "7.0s", delay: "-2.4s" },
        { name: "SGA 外滩三号沪申画廊", img: "images/study-cats/cultural-sga.jpg",
          year: "2019",
          x: "72%", y: "18%", w: "24%", drift: "9.0s", delay: "-1.1s" },
        { name: "AN REN 安仁林盘", img: "images/study-cats/cultural-anren.jpg",
          year: "2018",
          x: "6%", y: "50%", w: "18%", drift: "6.6s", delay: "-3.5s" },
        { name: "横沔会所改造项目", img: "images/study-cats/cultural-hengmian.jpg",
          year: "2018",
          x: "32%", y: "54%", w: "28%", drift: "8.8s", delay: "-0.9s" },
        { name: "NIO 未来客户中心", img: "images/study-cats/cultural-nio.jpg",
          year: "2017",
          x: "66%", y: "58%", w: "28%", drift: "7.4s", delay: "-2.8s" }
      ]
    },
    installation: {
      label: { en: "Installation & Brand Event", zh: "装置及品牌活动" },
      items: [
        { name: "Sound of Things", cn: "物之声", img: "images/projects/sound-of-things/01.jpg", slug: "sound-of-things",
          type: "Exhibition", year: "2025",
          x: "3%", y: "2%", w: "38%", drift: "8.5s", delay: "-1.0s" },
        { name: "Harmay x Maison Margiela", img: "images/projects/harmay-maison-margiela/01.jpg", slug: "harmay-maison-margiela",
          type: "Installation / collaboration", year: "2021",
          x: "52%", y: "6%", w: "30%", drift: "7.1s", delay: "-2.6s" },
        { name: "Harmay x Ralph Lauren", img: "images/projects/harmay-ralph-lauren/01.jpg", slug: "harmay-ralph-lauren",
          type: "Installation / collaboration", year: "2021",
          x: "6%", y: "52%", w: "16%", drift: "9.2s", delay: "-0.3s" },
        { name: "Harmay May exhibition", cn: "话梅美博会", img: "images/projects/harmay-may-exhibition/01.jpg", slug: "harmay-may-exhibition",
          type: "Installation", year: "2017",
          x: "38%", y: "54%", w: "36%", drift: "7.8s", delay: "-3.8s" }
      ]
    }
  };

  var ORDER = ["retail", "cultural", "installation"];

  var field = document.getElementById("fl-field");
  var empty = document.getElementById("fl-empty");
  var catBtns = Array.prototype.slice.call(document.querySelectorAll(".fl-cat"));
  var active = null;
  var switching = false;
  var cards = [];
  var parallaxYs = [];

  function metaLine(it, cat) {
    var bits = [];
    if (it.type) bits.push(it.type);
    else bits.push(DATA[cat].label.en);
    if (it.city) bits.push(it.city);
    if (it.year) bits.push(it.year);
    return bits.join(" · ");
  }

  function buildCard(it, i, cat) {
    var el = document.createElement(it.slug ? "a" : "div");
    el.className = "fl-card";
    el.style.setProperty("--x", it.x);
    el.style.setProperty("--y", it.y);
    el.style.setProperty("--w", it.w);
    el.style.setProperty("--i", i);
    el.style.setProperty("--drift-dur", it.drift || "7.5s");
    el.style.setProperty("--drift-delay", it.delay || "0s");
    el.style.setProperty("--dx", "0px");
    el.style.setProperty("--dy", "0px");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", it.name);
    if (it.slug) el.href = "projects/" + it.slug + ".html";

    var inner = document.createElement("div");
    inner.className = "fl-card-inner";

    var img = document.createElement("img");
    img.src = it.img;
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    inner.appendChild(img);

    var info = document.createElement("div");
    info.className = "fl-info";
    var name = document.createElement("p");
    name.className = "fl-info-name";
    name.appendChild(document.createTextNode(it.name));
    if (it.cn) {
      var cn = document.createElement("span");
      cn.className = "fl-info-name-cn";
      cn.textContent = it.cn;
      name.appendChild(cn);
    }
    info.appendChild(name);
    var meta = document.createElement("p");
    meta.className = "fl-info-meta";
    meta.textContent = metaLine(it, cat);
    info.appendChild(meta);
    if (it.slug) {
      var go = document.createElement("p");
      go.className = "fl-info-go";
      go.textContent = "View project →";
      info.appendChild(go);
    }
    inner.appendChild(info);
    el.appendChild(inner);

    el.addEventListener("mouseenter", function () { el.classList.add("is-hover"); });
    el.addEventListener("mouseleave", function () { el.classList.remove("is-hover"); });
    el.addEventListener("focus", function () { el.classList.add("is-hover"); });
    el.addEventListener("blur", function () { el.classList.remove("is-hover"); });

    return { el: el, img: img, it: it };
  }

  function clearField() {
    while (field.firstChild) field.removeChild(field.firstChild);
    cards = [];
    parallaxYs = [];
  }

  function measureAndFit() {
    /* After images load, grow field so the lowest card fits with float room. */
    var max = 0;
    cards.forEach(function (c) {
      var r = c.el.getBoundingClientRect();
      var fr = field.getBoundingClientRect();
      var bottom = r.bottom - fr.top + 28; /* room for drift */
      if (bottom > max) max = bottom;
    });
    if (max < 640) max = 640;
    field.style.setProperty("--field-h", Math.ceil(max) + "px");
  }

  function waitImages(list) {
    return Promise.all(list.map(function (c) {
      if (c.img.complete && c.img.naturalWidth) return null;
      return new Promise(function (res) {
        c.img.onload = c.img.onerror = function () { res(null); };
      });
    }));
  }

  function show(cat, animate) {
    clearField();
    active = cat;
    catBtns.forEach(function (b) {
      var on = b.getAttribute("data-cat") === cat;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    DATA[cat].items.forEach(function (it, i) {
      var c = buildCard(it, i, cat);
      cards.push(c);
      parallaxYs.push((i % 3) * 0.012 + 0.006); /* different rates */
      field.appendChild(c.el);
    });
    field.classList.remove("is-in", "is-leaving");
    if (!animate) {
      field.classList.add("is-in");
      waitImages(cards).then(function () {
        measureAndFit();
        switching = false;
      });
      return;
    }
    /* start slightly below, then float in */
    void field.offsetWidth;
    requestAnimationFrame(function () {
      field.classList.add("is-in");
      waitImages(cards).then(function () {
        measureAndFit();
        setTimeout(function () { switching = false; }, 750);
      });
    });
  }

  function switchTo(cat) {
    if (cat === active || switching) return;
    switching = true;
    field.classList.remove("is-in");
    field.classList.add("is-leaving");
    var leaveMs = reduced ? 40 : 420;
    setTimeout(function () {
      field.classList.remove("is-leaving");
      show(cat, !reduced);
    }, leaveMs);
  }

  catBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      switchTo(b.getAttribute("data-cat"));
    });
  });

  /* 项目 / 策划 — 策划 empty */
  document.querySelectorAll(".fl-mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".fl-mode-btn").forEach(function (x) {
        x.setAttribute("aria-pressed", x === btn ? "true" : "false");
      });
      var emptyMode = btn.getAttribute("data-mode") === "programming";
      field.classList.toggle("is-empty-mode", emptyMode);
      empty.hidden = !emptyMode;
      if (!emptyMode && !active) show("retail", false);
    });
  });

  /* light scroll parallax — different rates, only --dy so drift keyframes on inner stay independent */
  var ticking = false;
  function onScroll() {
    if (reduced || ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var fieldTop = field.getBoundingClientRect().top + window.scrollY;
      var mid = window.scrollY + window.innerHeight * 0.45;
      var delta = (mid - fieldTop) * 0.04;
      cards.forEach(function (c, i) {
        var y = delta * (parallaxYs[i] || 0.01) * 40;
        c.el.style.setProperty("--dy", y.toFixed(2) + "px");
      });
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  show("retail", false);
})();
