/* ==========================================================================
   Hardware Monitor 官网轻量交互逻辑（无第三方依赖）
   1. 移动端顶部导航展开/收起
   2. 真实界面截图无障碍 Tab 切换（支持点击与左右方向键）
   3. 截图原图放大预览弹窗（Lightbox）
   4. SHA-256 哈希值一键复制
   ========================================================================== */

(function () {
  "use strict";

  // 1. 移动端导航菜单切换
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  function closeMobileNav() {
    if (!navToggle || !siteNav) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMobileNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMobileNav();
    });
  }

  // 2. 真实界面截图 Tab 切换
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".shot-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".shot-panel"));

  function activateShotTab(targetTab, moveFocus) {
    var targetKey = targetTab.getAttribute("data-shot-target");
    tabs.forEach(function (tab) {
      var active = tab === targetTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });

    panels.forEach(function (panel) {
      var match = panel.id === "panel-" + targetKey;
      panel.classList.toggle("is-active", match);
      if (match) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });

    if (moveFocus) {
      targetTab.focus();
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateShotTab(tab, false);
    });

    tab.addEventListener("keydown", function (e) {
      var nextIdx = null;
      if (e.key === "ArrowRight") {
        nextIdx = (index + 1) % tabs.length;
      } else if (e.key === "ArrowLeft") {
        nextIdx = (index - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = tabs.length - 1;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        activateShotTab(tabs[nextIdx], true);
      }
    });
  });

  // 3. 原图放大预览弹窗
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg || typeof lightbox.showModal !== "function") {
      window.open(src, "_blank", "noopener");
      return;
    }
    lightboxImg.src = src;
    lightboxImg.alt = alt || "软件截图预览";
    if (lightboxCaption) {
      lightboxCaption.textContent = alt || "软件截图预览";
    }
    lightbox.showModal();
  }

  document.querySelectorAll("[data-lightbox-src]").forEach(function (img) {
    img.addEventListener("click", function () {
      openLightbox(
        img.getAttribute("data-lightbox-src"),
        img.getAttribute("data-lightbox-alt")
      );
    });
  });

  document.querySelectorAll("[data-zoom-trigger]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(
        btn.getAttribute("data-zoom-trigger"),
        btn.getAttribute("data-zoom-alt")
      );
    });
  });

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener("click", function () {
      lightbox.close();
    });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        lightbox.close();
      }
    });
  }

  // 4. SHA-256 校验值一键复制
  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-copy-target");
      var codeEl = document.getElementById(id);
      if (!codeEl) return;
      var text = (codeEl.textContent || "").trim();

      function markCopied() {
        var orig = btn.getAttribute("data-orig-label") || btn.textContent;
        btn.setAttribute("data-orig-label", orig);
        btn.textContent = "已复制 ✓";
        btn.classList.add("is-copied");
        window.setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove("is-copied");
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          fallbackCopy(text, markCopied);
        });
      } else {
        fallbackCopy(text, markCopied);
      }
    });
  });

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } finally {
      document.body.removeChild(ta);
    }
  }
})();
