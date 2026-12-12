/* ==========================================================================
   芯跳 ChipBeat · Graphite 重设计 · 第 2 轮动效
   1. 开场遮罩（点击 / Esc / 空格 / 回车可跳过，reduced-motion 直接隐藏）
   2. Hero 标语 Weight wave
      弹簧：字重 spring(260, 22) · 焦点 spring(150, 22)
      取值：LIGHT 300 / BOLD 820 / SPREAD .13（与源组件一致）
   3. 卡片光斑与局部描边提亮：全站卡片类元素统一应用，CSS 变量 --spot-x / --spot-y，rAF 批处理，不引发重排
   4. 3D 倾斜：全站卡片类元素统一应用（上限 ≤ 3°），精细指针 + 非 reduced-motion，移出平滑复原
   5. 全页环境光斑：固定定位柔和径向光层跟随光标遍及全页空白区，弱于卡片光斑一档，transform 驱动不重排
   6. Hero 视差倾斜：左右标语区与心跳图形随光标轻微视差倾斜（≤ 3°），整页不倾斜，移出平滑复原
   ========================================================================== */

(function () {
  "use strict";

  var docEl = document.documentElement;
  var reduceQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var hoverQuery = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)")
    : null;

  function prefersReduced() {
    return !!(reduceQuery && reduceQuery.matches);
  }

  function finePointer() {
    return !hoverQuery || hoverQuery.matches;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  /* ------------------------------------------------------------------
     Opening intro
     ------------------------------------------------------------------ */
  (function initIntro() {
    var intro = document.getElementById("intro");
    if (!intro) return;

    var removed = false;
    var removeTimer = 0;

    function removeIntro() {
      if (removed) return;
      removed = true;
      if (removeTimer) window.clearTimeout(removeTimer);
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }

    function skip() {
      if (removed) return;
      docEl.classList.add("intro-skip");
      intro.classList.add("is-skipped");
      removeTimer = window.setTimeout(removeIntro, 280);
    }

    if (prefersReduced()) {
      removeIntro();
      return;
    }

    intro.addEventListener("animationend", function (e) {
      if (e.animationName === "intro-exit") removeIntro();
    });

    document.addEventListener("pointerdown", skip, true);
    document.addEventListener(
      "keydown",
      function (e) {
        if (e.key === "Escape" || e.key === " " || e.key === "Enter") skip();
      },
      true
    );

    // Safety net: never leave the page covered if animations are throttled.
    window.setTimeout(removeIntro, 3200);
  })();

  /* ------------------------------------------------------------------
     Weight wave
     ------------------------------------------------------------------ */
  var heroTitle = document.querySelector(".hero-title");
  var waveLines = heroTitle
    ? Array.prototype.slice.call(heroTitle.querySelectorAll(".hero-line"))
    : [];

  var LIGHT = 300;
  var BOLD = 820;
  var SPREAD = 0.13;

  var waveChars = [];
  var waveFocus = { x: -0.2, v: 0, t: -0.2, k: 150, c: 22 };
  var waveSweep = 0;
  var waveHover = false;
  var wavePointer = 0.5;
  var waveRaf = 0;
  var waveLast = 0;
  var waveVisible = true;

  function springStep(spring, dt) {
    var accel = -spring.k * (spring.x - spring.t) - spring.c * spring.v;
    spring.v += accel * dt;
    spring.x += spring.v * dt;
  }

  function stopWave() {
    if (waveRaf) {
      window.cancelAnimationFrame(waveRaf);
      waveRaf = 0;
    }
    waveLast = 0;
  }

  function waveTick(now) {
    waveRaf = 0;

    if (!waveChars.length || prefersReduced()) return;
    if (!waveVisible || document.hidden) {
      waveLast = 0;
      return;
    }

    var dt = waveLast ? Math.min((now - waveLast) / 1000, 1 / 30) : 1 / 60;
    waveLast = now;

    if (waveHover) {
      waveFocus.t = wavePointer;
    } else {
      waveSweep += dt;
      waveFocus.t = -0.06 + 1.12 * (0.5 - 0.5 * Math.cos((waveSweep * Math.PI * 2) / 4.6));
    }

    var sub = 4;
    var h = dt / sub;
    var i;

    for (i = 0; i < sub; i++) springStep(waveFocus, h);

    waveChars.forEach(function (c) {
      var d = (c.pos - waveFocus.x) / SPREAD;
      c.w.t = LIGHT + (BOLD - LIGHT) * Math.exp(-d * d);
    });

    for (i = 0; i < sub; i++) {
      waveChars.forEach(function (c) {
        springStep(c.w, h);
      });
    }

    waveChars.forEach(function (c) {
      var t = clamp((c.w.x - LIGHT) / (BOLD - LIGHT), 0, 1);
      var w = clamp(c.w.x, 100, 900).toFixed(1);
      c.el.style.opacity = (0.42 + 0.58 * t).toFixed(3);
      c.el.style.fontWeight = w;
      if (c.cjk) {
        // Windows CJK fallbacks have no wght axis; thicken the glyph instead.
        c.el.style.webkitTextStrokeWidth = (t * 0.45).toFixed(2) + "px";
      } else {
        c.el.style.fontVariationSettings = '"wght" ' + w;
      }
    });

    waveRaf = window.requestAnimationFrame(waveTick);
  }

  function startWave() {
    if (waveRaf || !waveChars.length || prefersReduced()) return;
    if (!waveVisible || document.hidden) return;
    waveLast = 0;
    waveRaf = window.requestAnimationFrame(waveTick);
  }

  function buildWave() {
    if (!heroTitle || !waveLines.length) return;

    stopWave();

    var texts = waveLines.map(function (line) {
      return line.textContent;
    });

    // Collapse any previous per-character spans back to plain text.
    waveLines.forEach(function (line) {
      line.textContent = line.textContent;
    });
    heroTitle.removeAttribute("aria-label");
    waveChars = [];

    if (prefersReduced()) return;

    function isCjk(ch) {
      var code = ch.codePointAt(0);
      return (
        (code >= 0x2e80 && code <= 0x9fff) ||
        (code >= 0x3000 && code <= 0x303f) ||
        (code >= 0xff00 && code <= 0xffef)
      );
    }

    texts.forEach(function (text, lineIndex) {
      var line = waveLines[lineIndex];
      var chars = Array.from(text);
      var denom = Math.max(chars.length - 1, 1);
      var frag = document.createDocumentFragment();

      chars.forEach(function (ch, index) {
        var span = document.createElement("span");
        var cjk = isCjk(ch);
        span.className = "wave-ch" + (cjk ? " is-cjk" : "");
        span.textContent = ch;
        span.setAttribute("aria-hidden", "true");
        span.style.opacity = "0.42";
        span.style.fontWeight = String(LIGHT);
        if (cjk) span.style.webkitTextStrokeWidth = "0px";

        frag.appendChild(span);
        waveChars.push({
          el: span,
          pos: chars.length > 1 ? index / denom : 0.5,
          cjk: cjk,
          w: { x: LIGHT, v: 0, t: LIGHT, k: 260, c: 22 }
        });
      });

      line.textContent = "";
      line.appendChild(frag);
    });

    var ariaText = texts.reduce(function (acc, part) {
      if (!acc) return part;
      var lastCh = acc.charAt(acc.length - 1);
      var firstCh = part.charAt(0);
      var sep = isCjk(lastCh) && isCjk(firstCh) ? "" : " ";
      return acc + sep + part;
    }, "");
    heroTitle.setAttribute("aria-label", ariaText);

    startWave();
  }

  if (heroTitle) {
    heroTitle.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var rect = heroTitle.getBoundingClientRect();
      if (!rect.width) return;
      waveHover = true;
      wavePointer = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    });

    heroTitle.addEventListener("pointerleave", function () {
      if (waveHover) waveSweep = 0;
      waveHover = false;
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        waveVisible = entries[0].isIntersecting;
        if (waveVisible) startWave();
      }).observe(heroTitle);
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) startWave();
  });

  document.addEventListener("chipbeat:lang", buildWave);

  if (reduceQuery && reduceQuery.addEventListener) {
    reduceQuery.addEventListener("change", buildWave);
  }

  buildWave();

  /* ------------------------------------------------------------------
     Cursor spotlight
     ------------------------------------------------------------------ */
  (function initSpotlight() {
    if (!finePointer()) return;

    var items = Array.prototype.slice.call(document.querySelectorAll("[data-spotlight]"));
    var resets = [];

    items.forEach(function (el) {
      var rect = null;
      var raf = 0;
      var px = 50;
      var py = 50;

      function write() {
        raf = 0;
        el.style.setProperty("--spot-x", px.toFixed(2) + "%");
        el.style.setProperty("--spot-y", py.toFixed(2) + "%");
      }

      function place(e) {
        if (prefersReduced()) return;
        if (!rect) rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        px = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
        py = clamp(((e.clientY - rect.top) / rect.height) * 100, 0, 100);
        if (!raf) raf = window.requestAnimationFrame(write);
      }

      el.addEventListener("pointerenter", function (e) {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        rect = el.getBoundingClientRect();
        place(e);
      });

      el.addEventListener("pointermove", function (e) {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        place(e);
      });

      el.addEventListener("pointerleave", function () {
        rect = null;
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      });

      if (el.tagName === "DETAILS") {
        el.addEventListener("toggle", function () {
          rect = null;
        });
      }

      resets.push(function () {
        rect = null;
      });
    });

    function resetAll() {
      resets.forEach(function (reset) {
        reset();
      });
    }

    window.addEventListener("scroll", resetAll, { passive: true });
    window.addEventListener("resize", resetAll, { passive: true });
  })();

  /* ------------------------------------------------------------------
     3D tilt (global cards, <= 3 deg)
     ------------------------------------------------------------------ */
  (function initTilt() {
    if (!finePointer()) return;

    var items = Array.prototype.slice.call(document.querySelectorAll("[data-tilt]"));
    var resets = [];
    var clears = [];

    items.forEach(function (el) {
      var parsed = parseFloat(el.getAttribute("data-tilt"));
      var max = clamp(isNaN(parsed) ? 2.2 : parsed, 0.5, 3);
      var rect = null;
      var raf = 0;
      var px = 0.5;
      var py = 0.5;
      var active = false;

      function write() {
        raf = 0;
        el.style.setProperty("--tilt-x", ((py - 0.5) * -2 * max).toFixed(2) + "deg");
        el.style.setProperty("--tilt-y", ((px - 0.5) * 2 * max).toFixed(2) + "deg");
      }

      function update(e) {
        if (!active || prefersReduced()) return;
        if (!rect) rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
        py = clamp((e.clientY - rect.top) / rect.height, 0, 1);
        if (!raf) raf = window.requestAnimationFrame(write);
      }

      function clearTilt() {
        active = false;
        el.classList.remove("is-tilting");
        el.style.removeProperty("--tilt-x");
        el.style.removeProperty("--tilt-y");
        rect = null;
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      }

      el.addEventListener("pointerenter", function (e) {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        if (prefersReduced()) return;
        active = true;
        rect = el.getBoundingClientRect();
        el.classList.add("is-tilting");
        update(e);
      });

      el.addEventListener("pointermove", function (e) {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        update(e);
      });

      el.addEventListener("pointerleave", clearTilt);

      if (el.tagName === "DETAILS") {
        el.addEventListener("toggle", function () {
          rect = null;
        });
      }

      resets.push(function () {
        rect = null;
      });
      clears.push(clearTilt);
    });

    function resetAll() {
      resets.forEach(function (reset) {
        reset();
      });
    }

    window.addEventListener("scroll", resetAll, { passive: true });
    window.addEventListener("resize", resetAll, { passive: true });

    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", function () {
        if (prefersReduced()) {
          clears.forEach(function (clear) {
            clear();
          });
        }
      });
    }
  })();

  /* ------------------------------------------------------------------
     Ambient full-page cursor glow (card-edge feather mask + entry fade)
     ------------------------------------------------------------------ */
  (function initAmbientGlow() {
    if (!finePointer()) return;
    var glow = document.getElementById("ambientGlow");
    if (!glow) return;

    var SVG_NS = "http://www.w3.org/2000/svg";
    var maskEl = document.getElementById("ambientCardMask");
    var maskBg = document.getElementById("ambientMaskBg");
    var maskBlur = document.getElementById("ambientMaskBlur");
    var maskHoles = document.getElementById("ambientMaskHoles");
    var dlDialog = document.getElementById("downloadDialog");

    // Page-level spotlight cards only (exclude modal options inside <dialog>; Hero slogan & visual are exempt).
    var pageCards = Array.prototype.slice
      .call(document.querySelectorAll("[data-spotlight]"))
      .filter(function (el) {
        return !(dlDialog && dlDialog.contains(el));
      });

    var cardRects = [];
    var rectsDirty = true;
    var maskRaf = 0;
    var MASK_PAD = 8; // Outward feather offset (paired with stdDeviation=6 so glow reaches ~0 at border)

    function syncCardMask() {
      maskRaf = 0;
      rectsDirty = false;
      var vw = window.innerWidth || 1440;
      var vh = window.innerHeight || 900;

      if (maskEl) {
        maskEl.setAttribute("width", String(vw));
        maskEl.setAttribute("height", String(vh));
      }
      if (maskBg) {
        maskBg.setAttribute("width", String(vw));
        maskBg.setAttribute("height", String(vh));
      }
      if (maskBlur) {
        maskBlur.setAttribute("x", "-40");
        maskBlur.setAttribute("y", "-40");
        maskBlur.setAttribute("width", String(vw + 80));
        maskBlur.setAttribute("height", String(vh + 80));
      }

      cardRects = [];
      var frag = maskHoles ? document.createDocumentFragment() : null;

      pageCards.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        // Keep cards intersecting or close to viewport (within 160px margin)
        if (r.bottom < -160 || r.top > vh + 160 || r.right < -160 || r.left > vw + 160) return;
        cardRects.push(r);

        if (frag) {
          var hole = document.createElementNS(SVG_NS, "rect");
          hole.setAttribute("x", (r.left - MASK_PAD).toFixed(1));
          hole.setAttribute("y", (r.top - MASK_PAD).toFixed(1));
          hole.setAttribute("width", (r.width + MASK_PAD * 2).toFixed(1));
          hole.setAttribute("height", (r.height + MASK_PAD * 2).toFixed(1));
          hole.setAttribute("rx", "12");
          hole.setAttribute("ry", "12");
          hole.setAttribute("fill", "#000000");
          frag.appendChild(hole);
        }
      });

      if (maskHoles && frag) {
        maskHoles.textContent = "";
        maskHoles.appendChild(frag);
      }
    }

    function scheduleMaskSync() {
      rectsDirty = true;
      if (!maskRaf) maskRaf = window.requestAnimationFrame(syncCardMask);
    }

    function computeAmbientFactor(x, y) {
      if (dlDialog && dlDialog.open) return 0;
      for (var i = 0; i < cardRects.length; i++) {
        var r = cardRects[i];
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
          var depth = Math.min(x - r.left, r.right - x, y - r.top, r.bottom - y);
          var fadeDepth = Math.min(48, Math.max(14, Math.min(r.width, r.height) * 0.36));
          var t = clamp(depth / fadeDepth, 0, 1);
          // Smoothstep 1 -> 0 as cursor penetrates deeper into the card
          return 1 - t * t * (3 - 2 * t);
        }
      }
      return 1;
    }

    var raf = 0;
    var gx = window.innerWidth * 0.5;
    var gy = window.innerHeight * 0.35;

    function write() {
      raf = 0;
      if (rectsDirty) syncCardMask();
      var factor = computeAmbientFactor(gx, gy);
      glow.style.setProperty("--amb-x", gx.toFixed(1) + "px");
      glow.style.setProperty("--amb-y", gy.toFixed(1) + "px");
      glow.style.setProperty("--amb-factor", factor.toFixed(3));
    }

    function hide() {
      glow.classList.remove("is-active");
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function onMove(e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (prefersReduced()) return;
      gx = e.clientX;
      gy = e.clientY;
      if (!glow.classList.contains("is-active")) {
        glow.classList.add("is-active");
      }
      if (!raf) raf = window.requestAnimationFrame(write);
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", scheduleMaskSync, { passive: true });
    window.addEventListener("resize", scheduleMaskSync, { passive: true });

    pageCards.forEach(function (el) {
      if (el.tagName === "DETAILS") {
        el.addEventListener("toggle", scheduleMaskSync);
      }
    });
    document.addEventListener("chipbeat:lang", scheduleMaskSync);
    document.addEventListener("chipbeat:layout", scheduleMaskSync);

    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", function () {
        if (prefersReduced()) {
          hide();
          glow.style.removeProperty("--amb-x");
          glow.style.removeProperty("--amb-y");
          glow.style.removeProperty("--amb-factor");
        } else {
          scheduleMaskSync();
        }
      });
    }

    if (!prefersReduced()) {
      syncCardMask();
    }
  })();

  /* ------------------------------------------------------------------
     Hero parallax tilt (copy + heartbeat visual <= 3 deg; page stays flat)
     ------------------------------------------------------------------ */
  (function initHeroParallax() {
    if (!finePointer()) return;

    var hero = document.getElementById("top");
    var grid = hero ? hero.querySelector(".hero-grid") : null;
    var copy = hero ? hero.querySelector(".hero-copy") : null;
    var visual = hero ? hero.querySelector(".hero-visual") : null;
    var demo = document.getElementById("demo");
    if (!hero || !grid || !copy || !visual) return;

    var COPY_MAX = 1.8;
    var VISUAL_MAX = 2.8;
    var rect = null;
    var raf = 0;
    var nx = 0;
    var ny = 0;
    var active = false;

    function write() {
      raf = 0;
      copy.style.setProperty("--hero-tilt-x", (-ny * COPY_MAX).toFixed(2) + "deg");
      copy.style.setProperty("--hero-tilt-y", (nx * COPY_MAX).toFixed(2) + "deg");
      copy.style.setProperty("--hero-shift-x", (nx * -4).toFixed(2) + "px");
      copy.style.setProperty("--hero-shift-y", (ny * -3).toFixed(2) + "px");

      visual.style.setProperty("--hero-tilt-x", (-ny * VISUAL_MAX).toFixed(2) + "deg");
      visual.style.setProperty("--hero-tilt-y", (nx * VISUAL_MAX).toFixed(2) + "deg");
      visual.style.setProperty("--hero-shift-x", (nx * 7).toFixed(2) + "px");
      visual.style.setProperty("--hero-shift-y", (ny * 5).toFixed(2) + "px");
    }

    function clearHero() {
      if (!active && !raf) return;
      active = false;
      copy.classList.remove("is-hero-tilting");
      visual.classList.remove("is-hero-tilting");
      ["--hero-tilt-x", "--hero-tilt-y", "--hero-shift-x", "--hero-shift-y"].forEach(function (prop) {
        copy.style.removeProperty(prop);
        visual.style.removeProperty(prop);
      });
      rect = null;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function onHeroMove(e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (prefersReduced()) return;
      if (window.getComputedStyle(copy).display === "contents") {
        clearHero();
        return;
      }
      if (demo && demo.contains(e.target)) {
        clearHero();
        return;
      }
      if (!rect) rect = grid.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // Only activate while cursor is in the hero-grid vertical band (plus generous top/side margin)
      if (e.clientY > rect.bottom + 24) {
        clearHero();
        return;
      }
      nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      ny = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      if (!active) {
        active = true;
        copy.classList.add("is-hero-tilting");
        visual.classList.add("is-hero-tilting");
      }
      if (!raf) raf = window.requestAnimationFrame(write);
    }

    hero.addEventListener("pointermove", onHeroMove, { passive: true });
    hero.addEventListener("pointerleave", clearHero);
    window.addEventListener("blur", clearHero);

    function resetRect() {
      rect = null;
    }

    window.addEventListener("scroll", resetRect, { passive: true });
    window.addEventListener("resize", resetRect, { passive: true });
    document.addEventListener("chipbeat:layout", resetRect);

    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", function () {
        if (prefersReduced()) clearHero();
      });
    }
  })();
})();
