/* nihilii studio — shared behaviour */
(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Language toggle — EN/CN, persisted */
  (function () {
    var KEY = "nihilii-lang";
    var root = document.documentElement;

    function current() {
      return root.getAttribute("data-lang") === "zh" ? "zh" : "en";
    }

    function apply(lang) {
      if (lang !== "zh" && lang !== "en") lang = "en";
      root.setAttribute("data-lang", lang);
      root.lang = lang === "zh" ? "zh-Hans" : "en";
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
        var on = btn.getAttribute("data-lang-set") === lang;
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.dispatchEvent(new CustomEvent("nihilii:lang", { detail: { lang: lang } }));
    }

    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-lang-set"));
      });
    });

    apply(current());
    window.nihiliiLang = { get: current, set: apply };
  })();

  /* Theme toggle — light/dark, persisted */
  (function () {
    var KEY = "nihilii-theme";
    var root = document.documentElement;

    function current() {
      return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function apply(theme) {
      if (theme !== "dark" && theme !== "light") theme = "light";
      root.setAttribute("data-theme", theme);
      try { localStorage.setItem(KEY, theme); } catch (e) {}
      document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
        var on = btn.getAttribute("data-theme-set") === theme;
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-theme-set"));
      });
    });

    apply(current());
    window.nihiliiTheme = { get: current, set: apply };
  })();

  function contentWidth(el) {
    const s = getComputedStyle(el);
    return el.clientWidth - parseFloat(s.paddingLeft || 0) - parseFloat(s.paddingRight || 0);
  }

  function fitToWidth(el, container, samplePx) {
    if (!el || !container) return;
    const available = contentWidth(container);
    if (available <= 0) return;
    const sample = samplePx || 100;
    el.style.fontSize = sample + "px";
    const w = el.scrollWidth || el.getBoundingClientRect().width;
    if (w <= 0) return;
    el.style.fontSize = (sample * ((available - 2) / w)) + "px";
  }

  function syncHeader() {
    const header = document.querySelector(".header");
    if (!header) return;
    const h = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-h", h + "px");
  }

  function fitAll() {
    const wordmark = document.querySelector(".wordmark");
    const wrap = document.querySelector(".wordmark-wrap");
    const studioTitle = document.querySelector(".studio-title");
    const contactEmail = document.querySelector(".contact-email");
    fitToWidth(wordmark, wrap, 100);
    if (studioTitle) {
      if (document.documentElement.getAttribute("data-lang") === "zh") {
        studioTitle.style.fontSize = "";
      } else {
        fitToWidth(studioTitle, studioTitle.parentElement, 100);
      }
    }
    if (contactEmail && window.innerWidth > 560) {
      fitToWidth(contactEmail, contactEmail.parentElement, 80);
    }
  }

  function runFit() {
    syncHeader();
    fitAll();
    requestAnimationFrame(function () {
      syncHeader();
      fitAll();
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(runFit);
  }
  window.addEventListener("load", runFit);
  window.addEventListener("resize", runFit);
  document.addEventListener("nihilii:lang", runFit);
  runFit();

  /* i-dots follow the cursor, subtly and independently */
  const wordmark = document.querySelector(".wordmark");
  const dots = Array.from(document.querySelectorAll(".idot-wrap"));
  let mx = 0, my = 0, tx = 0, ty = 0, raf = 0;

  function tick() {
    tx += (mx - tx) * 0.08;
    ty += (my - ty) * 0.08;
    dots.forEach(function (el, i) {
      const amp = 5 + i * 2.2;
      const rot = tx * (6 + i * 2);
      el.style.transform =
        "translate(" + (tx * amp) + "px," + (ty * amp * 0.85) + "px) rotate(" + rot + "deg)";
    });
    raf = requestAnimationFrame(tick);
  }

  if (!prefersReduced && dots.length && wordmark) {
    window.addEventListener("mousemove", function (e) {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx = (e.clientX - cx) / cx;
      my = (e.clientY - cy) / cy;
    });
    wordmark.addEventListener("mouseenter", function () {
      dots.forEach(function (el, i) {
        const dot = el.querySelector(".idot");
        if (!dot) return;
        dot.style.animation = "none";
        void dot.offsetWidth;
        dot.style.animation = "hop 0.85s cubic-bezier(0.16,1,0.3,1) both";
        dot.style.animationDelay = (i * 0.06) + "s";
      });
    });
    raf = requestAnimationFrame(tick);
  }

  /* Featured + cascade guide */
  (function () {
    const items = Array.from(document.querySelectorAll(".cascade-item"));
    const featuredImgs = Array.from(document.querySelectorAll(".featured-stack img"));
    const cap = document.getElementById("featured-cap");
    const featuredLink = document.getElementById("featured-link");
    if (!items.length) return;

    let current = 0;

    function setProject(index) {
      if (index === current && featuredImgs[index] && featuredImgs[index].classList.contains("is-active")) {
        items.forEach(function (el, i) {
          el.classList.toggle("is-current", i === index);
        });
        return;
      }
      current = index;
      featuredImgs.forEach(function (img, i) {
        img.classList.toggle("is-active", i === index);
      });
      const item = items[index];
      if (cap && item) {
        cap.textContent = item.getAttribute("data-title") || "";
      }
      if (featuredLink && item) {
        featuredLink.setAttribute("href", item.getAttribute("href") || "");
        const title = item.getAttribute("data-title") || "project";
        featuredLink.setAttribute("aria-label", "Open " + title);
      }
      items.forEach(function (el, i) {
        el.classList.toggle("is-current", i === index);
      });
    }

    items.forEach(function (el) {
      const idx = Number(el.getAttribute("data-index"));
      el.addEventListener("mouseenter", function () { setProject(idx); });
      el.addEventListener("focus", function () { setProject(idx); });
    });

    setProject(0);
  })();

  /* Index filters — Time / Type / Material */
  (function () {
    const list = document.getElementById("index-list");
    const buttons = Array.from(document.querySelectorAll(".filter-btn"));
    const empty = document.getElementById("index-empty");
    if (!list || !buttons.length) return;

    const rows = Array.from(list.querySelectorAll(".index-row"));

    function params() {
      const u = new URL(window.location.href);
      return {
        by: u.searchParams.get("by") || "time",
        tag: u.searchParams.get("tag") || ""
      };
    }

    function writeParams(by, tag, push) {
      const u = new URL(window.location.href);
      u.searchParams.set("by", by);
      if (tag) u.searchParams.set("tag", tag);
      else u.searchParams.delete("tag");
      const url = u.pathname + u.search + (u.hash || "#projects");
      if (push) history.pushState({ by: by, tag: tag }, "", url);
      else history.replaceState({ by: by, tag: tag }, "", url);
    }

    function isZh() {
      return document.documentElement.getAttribute("data-lang") === "zh";
    }

    function labelFor(by, value) {
      if (by === "time") {
        if (value === "unlisted") return isZh() ? "年份未标注" : "Year unlisted";
        return value;
      }
      if (by === "type") {
        const mapEn = {
          "retail-interior": "Retail interior",
          "fb-kiosk": "F&B kiosk",
          "fb-retail": "F&B / retail",
          exhibition: "Exhibition",
          installation: "Installation",
          "pop-up": "Pop-up"
        };
        const mapZh = {
          "retail-interior": "零售空间",
          "fb-kiosk": "餐饮档口",
          "fb-retail": "餐饮 / 零售",
          exhibition: "展览",
          installation: "装置",
          "pop-up": "快闪"
        };
        const map = isZh() ? mapZh : mapEn;
        return map[value] || value;
      }
      return value;
    }

    function emptyMessage(kind, tag) {
      if (kind === "material") {
        if (tag) {
          return isZh()
            ? "暂无项目标注此材料。"
            : "No projects are annotated with this material yet.";
        }
        return isZh()
          ? "项目标注材料后，将按材料汇总显示在此。项目页上的材料可链回本索引。"
          : "Material tags will appear here once projects are annotated. Each material on a project page will link back to this index.";
      }
      return isZh() ? "没有符合此筛选条件的项目。" : "No projects match this filter.";
    }

    function typeOrder(value) {
      const order = { "retail-interior": 0, "fb-kiosk": 1, "fb-retail": 2, exhibition: 3, installation: 4, "pop-up": 5 };
      return order[value] != null ? order[value] : 9;
    }

    function apply(by, tag) {
      if (by !== "time" && by !== "type" && by !== "material") by = "time";

      buttons.forEach(function (btn) {
        const on = btn.getAttribute("data-filter") === by;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });

      list.innerHTML = "";
      if (empty) empty.hidden = true;

      if (by === "material") {
        const matches = tag
          ? rows.filter(function (row) {
              const tags = (row.getAttribute("data-materials") || "").split(/\s+/).filter(Boolean);
              return tags.indexOf(tag) !== -1;
            })
          : [];
        if (!matches.length) {
          if (empty) {
            empty.hidden = false;
            empty.textContent = emptyMessage("material", tag);
          }
          return;
        }
        const group = document.createElement("li");
        group.className = "index-group";
        const h = document.createElement("p");
        h.className = "index-group-title";
        h.textContent = tag;
        group.appendChild(h);
        matches.forEach(function (row) { group.appendChild(row); });
        list.appendChild(group);
        return;
      }

      const buckets = {};
      const keys = [];
      rows.forEach(function (row, i) {
        let key;
        if (by === "time") {
          key = row.getAttribute("data-year") || "unlisted";
        } else {
          key = row.getAttribute("data-type") || "other";
        }
        if (!buckets[key]) {
          buckets[key] = [];
          keys.push(key);
        }
        buckets[key].push({ row: row, i: i });
      });

      keys.sort(function (a, b) {
        if (by === "time") {
          if (a === "unlisted") return 1;
          if (b === "unlisted") return -1;
          return Number(b) - Number(a);
        }
        return typeOrder(a) - typeOrder(b);
      });

      if (tag) {
        const filteredKeys = keys.filter(function (k) { return k === tag; });
        if (!filteredKeys.length) {
          if (empty) {
            empty.hidden = false;
            empty.textContent = emptyMessage("filter");
          }
          return;
        }
        keys.length = 0;
        filteredKeys.forEach(function (k) { keys.push(k); });
      }

      keys.forEach(function (key) {
        const group = document.createElement("li");
        group.className = "index-group";
        const h = document.createElement("p");
        h.className = "index-group-title";
        h.textContent = labelFor(by, key);
        group.appendChild(h);
        buckets[key].forEach(function (item) { group.appendChild(item.row); });
        list.appendChild(group);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const by = btn.getAttribute("data-filter") || "time";
        writeParams(by, "", true);
        apply(by, "");
      });
    });

    window.addEventListener("popstate", function () {
      const p = params();
      apply(p.by, p.tag);
    });

    document.addEventListener("nihilii:lang", function () {
      const p = params();
      apply(p.by, p.tag);
    });

    const initial = params();
    apply(initial.by, initial.tag);
  })();

  /* WeChat reveal */
  (function () {
    const btn = document.querySelector("[data-wechat-toggle]");
    const pop = document.getElementById("wechat-id");
    if (!btn || !pop) return;

    function close() {
      pop.hidden = true;
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
    function open() {
      pop.hidden = false;
      btn.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (pop.hidden) open();
      else close();
    });
    document.addEventListener("click", function (e) {
      if (pop.hidden) return;
      if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  })();

  /* Reveal on scroll */
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".cascade-item").forEach(function (el) { io.observe(el); });
  const strip = document.getElementById("studio-strip");
  if (strip) io.observe(strip);
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  if (prefersReduced) {
    document.querySelectorAll(".cascade-item, .reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
    if (strip) strip.classList.add("is-in");
  }
})();


/* mobile5-1218: on phones, when the copyright footer reaches the bottom nav, lift the nav so it sits just above the copyright. */
(function () {
  var nav = document.querySelector('.nav');
  var bar = document.querySelector('.footer-bar');
  if (!nav || !bar) return;
  var mq = window.matchMedia('(max-width: 640px)');
  var GAP = 12;
  var ticking = false;
  function update() {
    ticking = false;
    if (!mq.matches) { nav.style.transform = ''; return; }
    var lift = Math.max(0, window.innerHeight - bar.getBoundingClientRect().top + GAP);
    nav.style.transform = lift > 0 ? 'translateY(' + (-lift) + 'px)' : '';
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  window.addEventListener('load', req);
  if (mq.addEventListener) mq.addEventListener('change', req); else mq.addListener(req);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(req);
  req();
})();

/* mobile8-1218: expose the actually visible viewport height on phones (iOS in-app browsers shrink it with toolbars). */
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia('(max-width: 640px)');
  function upd() {
    if (!mq.matches) { root.style.removeProperty('--m-vvh'); return; }
    var h = window.innerHeight;
    var vv = window.visualViewport;
    if (vv && vv.height && vv.scale === 1) h = Math.min(h, vv.height);
    if (document.documentElement.clientHeight) h = Math.min(h, Math.max(document.documentElement.clientHeight, 0) || h);
    root.style.setProperty('--m-vvh', Math.round(h) + 'px');
  }
  window.addEventListener('resize', upd);
  window.addEventListener('orientationchange', upd);
  window.addEventListener('load', upd);
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', upd); window.visualViewport.addEventListener('scroll', upd); }
  if (mq.addEventListener) mq.addEventListener('change', upd); else mq.addListener(upd);
  upd();
})();

/* mobile10-1218: mark the page as scrolled so the mobile top bar regains its translucent background below the hero. */
(function () {
  var root = document.documentElement;
  function upd() { root.classList.toggle('m-scrolled', (window.scrollY || window.pageYOffset || 0) > 8); }
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('load', upd);
  upd();
})();
