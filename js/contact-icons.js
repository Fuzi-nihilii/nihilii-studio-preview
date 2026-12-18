/* Contact icon hover animations (confirmed 2026-12-18)
   Instagram / Pinterest / Mail: preview-v3 · 小红书: xhs-write-3lines · 微信: wx-orbit-tail
   Self-contained, no dependencies. Works from file:// */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var links = document.querySelectorAll(".channels .channel-link, .channels .channel-btn");
  if (!links.length) return;

  var reduceMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function reduced() { return !!(reduceMQ && reduceMQ.matches); }

  var clamp = function (v, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.min(b, Math.max(a, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var ease = function (t) { return 0.5 - 0.5 * Math.cos(Math.PI * clamp(t)); };
  var easeInOut = ease;
  var easeOut = function (t) { return 1 - Math.pow(1 - clamp(t), 3); };
  function cruise(t) {
    t = clamp(t); var a = 0.25;
    var ramp = function (u) { return 0.5 * u - (a / (2 * Math.PI)) * Math.sin(Math.PI * u / a); };
    var d;
    if (t < a) d = ramp(t);
    else if (t <= 1 - a) d = a / 2 + (t - a);
    else d = a / 2 + (1 - 2 * a) + (ramp(a) - ramp(1 - t));
    return d / (1 - a);
  }

  var MARK = '<circle class="mark" cx="0" cy="0" r="3.3" fill="#FF4A1C" stroke="none" opacity="0"/>';
  var SVG = {
    ig: '<rect class="frame" x="3.5" y="3.5" width="17" height="17" rx="5"/>'
      + '<circle class="lens" cx="12" cy="12.2" r="3.7"/>'
      + '<circle class="dot" cx="17.15" cy="6.85" r="0.85" fill="currentColor" stroke="none"/>' + MARK,
    xhs: '<path d="M4.5 4.4h11.2c1.4 0 2.5 1.1 2.5 2.5v12.35c0 .7-.55 1.25-1.25 1.25H5.75c-.7 0-1.25-.55-1.25-1.25V4.4z"/>'
      + '<path class="spine" d="M7.6 4.4v16.1"/>'
      + '<path class="l1" d="M10.35 9.2h5.4" pathLength="100"/>'
      + '<path class="l2" d="M10.35 12.45h3.8" pathLength="100"/>'
      + '<path class="l3" d="M10.35 15.7h2.6" pathLength="100"/>'
      + '<circle class="mark" cx="10.35" cy="9.2" r="1.95" fill="#FF4A1C" stroke="none" opacity="0"/>',
    wx: '<path d="M8.4 16.15c-2.85-.15-5.15-2.25-5.15-4.9 0-2.75 2.55-4.95 5.75-4.95 3.2 0 5.75 2.2 5.75 4.95 0 .85-.25 1.65-.7 2.35"/>'
      + '<circle cx="7.15" cy="10.85" r="0.7" fill="currentColor" stroke="none"/>'
      + '<circle cx="11.35" cy="10.85" r="0.7" fill="currentColor" stroke="none"/>'
      + '<path d="M15.35 19.1c2.55-.2 4.55-2.05 4.55-4.35 0-2.4-2.2-4.35-4.95-4.35-2.75 0-4.95 1.95-4.95 4.35 0 2.4 2.2 4.35 4.95 4.35.55 0 1.1-.08 1.6-.22l2.55.95-.75-2.15"/>'
      + '<circle cx="13.85" cy="14.55" r="0.6" fill="currentColor" stroke="none"/>'
      + '<circle cx="17.35" cy="14.55" r="0.6" fill="currentColor" stroke="none"/>'
      + '<circle class="mark" cx="14.05" cy="13.6" r="0" fill="#FF4A1C" stroke="none" opacity="0"/>',
    pin: '<circle class="ring" cx="12" cy="12" r="8.5" pathLength="100"/>'
      + '<g class="p"><path d="M10.85 17.85V8.15h2.35c2.15 0 3.45 1.35 3.45 3.2 0 1.85-1.3 3.2-3.45 3.2h-2.35"/></g>'
      + '<circle class="ptick" cx="12" cy="3.5" r="3.3" fill="#FF4A1C" stroke="none" opacity="0"/>',
    mail: '<g class="letter"><rect x="7.1" y="8.0" width="9.8" height="6.4" rx="0.6"/><path d="M8.5 10.1h7"/><path d="M8.5 12.1h4.8"/></g>'
      + '<rect class="body" x="3.5" y="5.5" width="17" height="13" rx="1.75" style="fill:var(--bg)"/>'
      + '<path class="flap" d="M4.25 7.1 12 12.35 19.75 7.1"/>' + MARK
  };

  function kindOf(el) {
    var label = (el.getAttribute("aria-label") || "").toLowerCase();
    var use = el.querySelector("use");
    var href = use ? (use.getAttribute("href") || use.getAttribute("xlink:href") || "") : "";
    var key = href + " " + label;
    if (key.indexOf("instagram") >= 0) return "ig";
    if (key.indexOf("xiaohongshu") >= 0 || key.indexOf("小红书") >= 0) return "xhs";
    if (key.indexOf("wechat") >= 0 || key.indexOf("微信") >= 0) return "wx";
    if (key.indexOf("pinterest") >= 0) return "pin";
    if (key.indexOf("email") >= 0 || key.indexOf("mail") >= 0) return "mail";
    return null;
  }

  /* ---------- WeChat trajectory (same geometry as wx-orbit-tail) ---------- */
  var wxTraj = null;
  function buildWxTraj() {
    if (wxTraj) return wxTraj;
    var B1 = "M8.4 16.15c-2.85-.15-5.15-2.25-5.15-4.9 0-2.75 2.55-4.95 5.75-4.95 3.2 0 5.75 2.2 5.75 4.95 0 .85-.25 1.65-.7 2.35";
    var B2 = "M15.35 19.1c2.55-.2 4.55-2.05 4.55-4.35 0-2.4-2.2-4.35-4.95-4.35-2.75 0-4.95 1.95-4.95 4.35 0 2.4 2.2 4.35 4.95 4.35.55 0 1.1-.08 1.6-.22l2.55.95-.75-2.15";
    var meas = document.createElementNS(NS, "svg");
    meas.setAttribute("aria-hidden", "true");
    meas.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    meas.innerHTML = '<path id="wxm1" d="' + B1 + '"/><path id="wxm2" d="' + B2 + '"/>';
    document.body.appendChild(meas);
    var m1 = meas.querySelector("#wxm1"), m2 = meas.querySelector("#wxm2");
    var L1 = m1.getTotalLength();
    var pt = function (el, s) { var q = el.getPointAtLength(Math.min(el.getTotalLength(), Math.max(0, s))); return [q.x, q.y]; };
    var tan = function (el, s) { var a = pt(el, s - 0.01), c = pt(el, s + 0.01); var d = Math.hypot(c[0] - a[0], c[1] - a[1]); return [(c[0] - a[0]) / d, (c[1] - a[1]) / d]; };
    var TIP_S = 33.2, bestTurn = -1;
    for (var s = 32.5; s < 33.8; s += 0.002) {
      var a = tan(m2, s - 0.01), c = tan(m2, s + 0.01);
      var turn = Math.acos(Math.max(-1, Math.min(1, a[0] * c[0] + a[1] * c[1])));
      if (turn > bestTurn) { bestTurn = turn; TIP_S = s; }
    }
    var TIP = pt(m2, TIP_S);
    var JOIN_S = 23, bd = 1e9;
    for (s = 20; s < 26; s += 0.002) { var q = pt(m2, s); var dd = Math.hypot(q[0] - 10.2, q[1] - 16.0); if (dd < bd) { bd = dd; JOIN_S = s; } }
    var JOIN = pt(m2, JOIN_S);
    var START = pt(m1, L1), B1END = pt(m1, 0);
    var dIn0 = tan(m1, 0), dIn = [-dIn0[0], -dIn0[1]], dOut = tan(m2, JOIN_S);
    var gap = Math.hypot(JOIN[0] - B1END[0], JOIN[1] - B1END[1]), h = gap * 0.55;
    var C1 = [B1END[0] + dIn[0] * h, B1END[1] + dIn[1] * h];
    var C2 = [JOIN[0] - dOut[0] * h, JOIN[1] - dOut[1] * h];
    var bez = function (k) { var u = 1 - k; return [
      u*u*u*B1END[0] + 3*u*u*k*C1[0] + 3*u*k*k*C2[0] + k*k*k*JOIN[0],
      u*u*u*B1END[1] + 3*u*u*k*C1[1] + 3*u*k*k*C2[1] + k*k*k*JOIN[1]]; };
    var route = [], i;
    for (i = 0; i <= 1500; i++) route.push(pt(m1, L1 * (1 - i / 1500)));
    for (i = 1; i <= 200; i++) route.push(bez(i / 200));
    for (i = 1; i <= 800; i++) route.push(pt(m2, JOIN_S + (TIP_S - JOIN_S) * i / 800));
    var cum = [0];
    for (i = 1; i < route.length; i++) cum.push(cum[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]));
    meas.parentNode.removeChild(meas);
    wxTraj = { START: START, TIP: TIP, route: route, cum: cum, TOTAL: cum[cum.length - 1] };
    return wxTraj;
  }
  function wxAt(s) {
    var T = wxTraj, cum = T.cum, route = T.route;
    s = Math.min(T.TOTAL, Math.max(0, s));
    var lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
    var k = (s - cum[lo]) / ((cum[hi] - cum[lo]) || 1);
    return [route[lo][0] + (route[hi][0] - route[lo][0]) * k, route[lo][1] + (route[hi][1] - route[lo][1]) * k];
  }

  /* ---------- renderers: st = {p, tau, out, rev} ---------- */
  function setMark(svg, x, y, r, o) {
    var m = svg.querySelector(".mark"); if (!m) return;
    m.setAttribute("cx", (+x).toFixed(3)); m.setAttribute("cy", (+y).toFixed(3));
    m.setAttribute("r", Math.max(0, r).toFixed(3)); m.setAttribute("opacity", clamp(o).toFixed(3));
  }
  function clearStyles(svg) {
    var els = svg.querySelectorAll("[style]");
    for (var i = 0; i < els.length; i++) if (!els[i].classList.contains("body")) els[i].removeAttribute("style");
  }

  // Instagram / Pinterest / Mail: preview-v3 timing (enter 1.15s, leave 0.85s), driven by progress p
  function renderV3(svg, id, p, travel) {
    clearStyles(svg);
    var dot = svg.querySelector(".dot"); if (dot) dot.style.opacity = "";
    var ring = svg.querySelector(".ring");
    if (ring) { ring.removeAttribute("stroke-dasharray"); ring.removeAttribute("stroke-dashoffset"); }
    var tick = svg.querySelector(".ptick"); if (tick) tick.setAttribute("opacity", 0);
    if (p <= 0.001) { setMark(svg, 0, 0, 3.3, 0); return; }
    var size = 3.3, fadeIn = Math.min(1, p * 2.2);
    if (id === "ig") {
      var frame = svg.querySelector(".frame"), L = frame.getTotalLength();
      if (frame.__best === undefined) {
        var best = 0, bd = 1e9;
        for (var k = 0; k <= 600; k++) { var q = frame.getPointAtLength(L * k / 600); var dd = Math.pow(q.x - 17.15, 2) + Math.pow(q.y - 6.85, 2); if (dd < bd) { bd = dd; best = k / 600; } }
        frame.__best = best;
      }
      var f = frame.__best - 1 + travel; f = ((f % 1) + 1) % 1;
      var pnt = frame.getPointAtLength(L * f);
      setMark(svg, pnt.x, pnt.y, size, fadeIn);
      dot.style.opacity = seg(travel, 0.9, 1) > 0.35 ? 0 : 1;
    } else if (id === "pin") {
      var gapP = 11 * p;
      ring.setAttribute("stroke-dasharray", (100 - gapP) + " " + gapP);
      ring.setAttribute("stroke-dashoffset", String(gapP / 2));
      ring.style.transformOrigin = "12px 12px";
      ring.style.transform = "rotate(" + (-90 + 360 * ease(travel)) + "deg)";
      tick.setAttribute("opacity", seg(travel, 0.55, 1) * p);
    } else if (id === "mail") {
      svg.querySelector(".letter").style.transform = "translateY(" + (-5.2 * p) + "px)";
      setMark(svg, 12, 8.0 - 5.2 * p, size, seg(p, 0.45, 1));
    }
  }

  // Mail (1218 tweak): letter rises out (same 1.15s linear rise as before), then the dot
  // appears at the LEFT end of the letter's top edge and glides along it to the RIGHT end.
  // Timeline tau in seconds; leaving rewinds tau to 0, so any interruption returns cleanly to rest.
  var MAIL_TOP = 8.0, MAIL_LIFT = 5.2, MAIL_LX = 7.1, MAIL_RX = 16.9, MAIL_R = 3.3;
  var MT = { rise: 1.15, show0: 1.05, show1: 1.28, glide0: 1.20, glide1: 2.10 };
  var MAIL_END = MT.glide1;
  var MAIL_OUT = 0.85;
  function renderMail(svg, st) {
    clearStyles(svg);
    var t = st.tau;
    if (t <= 0.001) { setMark(svg, 0, 0, MAIL_R, 0); return; }
    var rise = clamp(t / MT.rise);
    svg.querySelector(".letter").style.transform = "translateY(" + (-MAIL_LIFT * rise) + "px)";
    var topY = MAIL_TOP - MAIL_LIFT * rise;
    var g = easeInOut(seg(t, MT.glide0, MT.glide1));
    var o = easeOut(seg(t, MT.show0, MT.show1));
    setMark(svg, MAIL_LX + (MAIL_RX - MAIL_LX) * g, topY, MAIL_R, o);
  }

  // 小红书: 3-line writing
  var XL = [{ y: 9.2, len: 5.4 }, { y: 12.45, len: 3.8 }, { y: 15.7, len: 2.6 }];
  var XX0 = 10.35, XR = 1.95;
  var XT = { clear1: 0.18, w1a: 0.18, w1b: 1.00, r1b: 1.35, w2b: 2.07, r2b: 2.42, w3b: 3.04 };
  var XOUT = 0.45;
  function setLine(el, frac, op) {
    el.setAttribute("opacity", op.toFixed(3));
    el.setAttribute("stroke-dasharray", frac <= 0.001 ? "0 100" : (frac * 100).toFixed(2) + " 100");
  }
  function bez2(k, p0x, p0y, cx, cy, p1x, p1y) { var u = 1 - k; return [u*u*p0x + 2*u*k*cx + k*k*p1x, u*u*p0y + 2*u*k*cy + k*k*p1y]; }
  function xhsState(t) {
    // returns {lines:[[frac,opacity]x3], dot:[x,y,r,opacity]}
    var lines, dot;
    var lines, dot;
    if (t < XT.clear1) {
      var k = easeOut(seg(t, 0, XT.clear1));
      lines = [[1, 1 - k], [1, 1 - k], [1, 1 - k]];
      dot = [XX0, XL[0].y, XR * (0.4 + 0.6 * k), k];
      return { lines: lines, dot: dot };
    }
    var writes = [[XT.w1a, XT.w1b, 0], [XT.r1b, XT.w2b, 1], [XT.r2b, XT.w3b, 2]];
    for (var w = 0; w < 3; w++) {
      var a = writes[w][0], b = writes[w][1], i = writes[w][2];
      if (t < b) {
        var kk = easeInOut(seg(t, a, b));
        lines = []; for (var j = 0; j < 3; j++) lines.push([j < i ? 1 : (j === i ? kk : 0), j <= i ? 1 : 0]);
        return { lines: lines, dot: [XX0 + XL[i].len * kk, XL[i].y, XR, 1] };
      }
      if (i < 2) {
        var rb = i === 0 ? XT.r1b : XT.r2b;
        if (t < rb) {
          var kr = easeInOut(seg(t, b, rb)), ex = XX0 + XL[i].len;
          var xy = bez2(kr, ex, XL[i].y, (ex + XX0) / 2 + 0.35, (XL[i].y + XL[i + 1].y) / 2 - 0.6, XX0, XL[i + 1].y);
          lines = []; for (j = 0; j < 3; j++) lines.push([j <= i ? 1 : 0, j <= i ? 1 : 0]);
          return { lines: lines, dot: [xy[0], xy[1], XR * (1 - 0.18 * Math.sin(Math.PI * kr)), 1] };
        }
      }
    }
    return { lines: [[1, 1], [1, 1], [1, 1]], dot: [XX0 + XL[2].len, XL[2].y, XR, 1] };
  }
  function renderXhs(svg, st) {
    var ls = [svg.querySelector(".l1"), svg.querySelector(".l2"), svg.querySelector(".l3")];
    var S = xhsState(st.tau);
    if (st.out > 0) {
      // leaving: blend whatever is drawn back to the resting three full lines, dot fades
      var k = easeInOut(st.out / XOUT);
      for (var j = 0; j < 3; j++) {
        var f = S.lines[j][0] * S.lines[j][1];
        setLine(ls[j], f + (1 - f) * k, 1);
      }
      var dk = easeInOut(st.out / (XOUT * 0.8));
      setMark(svg, S.dot[0], S.dot[1], S.dot[2] * (1 - 0.4 * dk), S.dot[3] * (1 - dk));
      return;
    }
    if (st.tau <= 0) { for (j = 0; j < 3; j++) setLine(ls[j], 1, 1); setMark(svg, XX0, XL[0].y, XR, 0); return; }
    for (j = 0; j < 3; j++) setLine(ls[j], S.lines[j][0], S.lines[j][1]);
    setMark(svg, S.dot[0], S.dot[1], S.dot[2], S.dot[3]);
  }

  // 微信: orbit to tail
  var WR = 2.05;
  var WT = { grow1: 0.25, move0: 0.25, move1: 2.25 };
  var WOUT = 0.5;
  function wxState(t) {
    var T = buildWxTraj();
    if (t <= 0) return [T.START[0], T.START[1], 0, 0];
    if (t < WT.grow1) { var k = easeOut(seg(t, 0, WT.grow1)); return [T.START[0], T.START[1], WR * k, Math.min(1, k * 1.6)]; }
    if (t < WT.move1) { var m = cruise(seg(t, WT.move0, WT.move1)); var xy = wxAt(m * T.TOTAL); return [xy[0], xy[1], WR, 1]; }
    var u = seg(t, WT.move1, WT.move1 + 0.32);
    var pulse = t < WT.move1 + 0.32 ? 0.10 * Math.sin(Math.PI * u) : 0;
    return [T.TIP[0], T.TIP[1], WR * (1 + pulse), 1];
  }
  function renderWx(svg, st) {
    var S = wxState(st.tau);
    if (st.out > 0) {
      var k = easeInOut(st.out / WOUT);
      setMark(svg, S[0], S[1], S[2] * (1 - k), S[3] * (1 - 0.35 * k * k));
      return;
    }
    setMark(svg, S[0], S[1], S[2], S[3]);
  }

  /* ---------- state machine per icon ---------- */
  var items = [];
  var raf = 0, last = 0;

  function isActive(it) {
    if (it.hover) return true;
    if (it.focus) { try { return it.el.matches(":focus-visible"); } catch (e) { return true; } }
    return false;
  }

  function render(it) {
    if (it.kind === "xhs") renderXhs(it.svg, it);
    else if (it.kind === "wx") renderWx(it.svg, it);
    else if (it.kind === "mail") renderMail(it.svg, it);
    else renderV3(it.svg, it.kind, it.p, ease(it.p));
  }

  function resetRest(it) { it.p = 0; it.tau = 0; it.out = 0; it.leaving = false; render(it); }

  function tick(now) {
    raf = 0;
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    var busy = false;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var on = isActive(it) && !reduced();
      if (it.kind === "xhs" || it.kind === "wx" || it.kind === "mail") {
        var OUT = it.kind === "xhs" ? XOUT : it.kind === "wx" ? WOUT : MAIL_OUT;
        if (on) {
          if (it.leaving) { // re-hover during leave: replay cleanly from rest (mail resumes forward from where it is)
            it.leaving = false; it.out = 0; if (it.kind !== "mail") it.tau = 0;
          }
          it.tau += dt;
          var cap = it.kind === "xhs" ? XT.w3b + 0.4 : it.kind === "wx" ? WT.move1 + 0.4 : MAIL_END;
          if (it.tau > cap) it.tau = cap;
          if (it.tau < cap) busy = true;
        } else {
          if (!it.leaving && it.tau > 0) { it.leaving = true; it.out = 0; }
          if (it.leaving) {
            it.out += dt;
            if (it.kind === "mail") it.tau = Math.max(0, it.tau - dt * (MAIL_END / MAIL_OUT));
            if (it.out >= OUT || (it.kind === "mail" && it.tau <= 0)) { it.leaving = false; it.out = 0; it.tau = 0; }
            else busy = true;
          }
        }
      } else {
        var target = on ? 1 : 0;
        if (it.p !== target) {
          var dur = on ? 1.15 : 0.85;
          var step = dt / dur;
          it.p = on ? Math.min(1, it.p + step) : Math.max(0, it.p - step);
          if (it.p !== target) busy = true;
        }
      }
      render(it);
    }
    if (busy) raf = requestAnimationFrame(tick);
  }
  function kick() {
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  Array.prototype.forEach.call(links, function (el) {
    var kind = kindOf(el);
    if (!kind) return;
    var svg = el.querySelector("svg.icon");
    if (!svg) return;
    svg.innerHTML = SVG[kind];
    svg.setAttribute("overflow", "visible");
    var it = { el: el, svg: svg, kind: kind, p: 0, tau: 0, out: 0, leaving: false, hover: false, focus: false };
    items.push(it);
    el.addEventListener("pointerenter", function (e) { if (e.pointerType === "touch") return; it.hover = true; kick(); });
    el.addEventListener("pointerleave", function () { it.hover = false; kick(); });
    el.addEventListener("mouseenter", function () { it.hover = true; kick(); });
    el.addEventListener("mouseleave", function () { it.hover = false; kick(); });
    el.addEventListener("focus", function () { it.focus = true; kick(); });
    el.addEventListener("blur", function () { it.focus = false; kick(); });
    resetRest(it);
  });

  // keep ink strokes on hover so the vermilion dot reads as designed
  var style = document.createElement("style");
  style.textContent =
    ".channels .channel-link:hover,.channels .channel-link:focus-visible," +
    ".channels .channel-btn:hover,.channels .channel-btn:focus-visible{color:var(--ink)}" +
    ".channels .icon{overflow:visible}";
  document.head.appendChild(style);

  if (reduceMQ && reduceMQ.addEventListener) reduceMQ.addEventListener("change", function () { kick(); });
  window.addEventListener("blur", function () { items.forEach(function (it) { it.hover = false; }); kick(); });
})();
