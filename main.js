/* ==========================================================================
   芯跳 ChipBeat 备选版官网交互脚本（Version B，无第三方依赖）
   1. 首屏单次入场（data-enter）与 Hero 舞台精细指针光斑（cursor-spotlight）
   2. 移动端顶部导航展开/收起
   3. 11 页仿侧栏控制台无障碍 Tab 切换（支持点击与上/下/左/右/Home/End 键）
   4. 原图放大预览弹窗（Lightbox）
   5. SHA-256 哈希值与 PowerShell 校验命令一键复制
   ========================================================================== */

(function () {
  "use strict";

  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1a. 首屏单次入场（m-enter -> m-enter-run）
  if (!prefersReduced && document.documentElement.classList.contains("m-enter")) {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        document.documentElement.classList.add("m-enter-run");
      });
    });
  }

  // 1b. Hero 展台精细指针环境光斑（cursor-spotlight，仅桌面精细指针且非减弱动效）
  var heroStage = document.getElementById("heroStage");
  if (heroStage && finePointer && !prefersReduced) {
    var rafId = 0;
    var nextX = "50%";
    var nextY = "0%";

    function flushSpot() {
      rafId = 0;
      heroStage.style.setProperty("--spot-x", nextX);
      heroStage.style.setProperty("--spot-y", nextY);
    }

    heroStage.addEventListener(
      "pointermove",
      function (e) {
        if (window.innerWidth <= 1024) return;
        var rect = heroStage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        nextX = Math.round(e.clientX - rect.left) + "px";
        nextY = Math.round(e.clientY - rect.top) + "px";
        if (!rafId) {
          rafId = window.requestAnimationFrame(flushSpot);
        }
      },
      { passive: true }
    );

    heroStage.addEventListener("pointerleave", function () {
      nextX = "50%";
      nextY = "0%";
      if (!rafId) {
        rafId = window.requestAnimationFrame(flushSpot);
      }
    });
  }

  // 2. 移动端导航菜单切换
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  function closeMobileNav(restoreFocus) {
    if (!navToggle || !siteNav || !siteNav.classList.contains("is-open")) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus && typeof navToggle.focus === "function") {
      navToggle.focus();
    }
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMobileNav(false);
      });
    });

    document.addEventListener(
      "click",
      function (e) {
        if (!siteNav.classList.contains("is-open")) return;
        if (!siteNav.contains(e.target) && !navToggle.contains(e.target)) {
          e.preventDefault();
          e.stopPropagation();
          closeMobileNav(false);
        }
      },
      true
    );

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeMobileNav(true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) closeMobileNav(false);
    });
  }

  // 2b. 轻量 IntersectionObserver 顶部导航当前章节高亮
  if (siteNav) {
    var navSectionLinks = Array.prototype.slice.call(
      siteNav.querySelectorAll('a[href^="#"]:not(.btn)')
    );
    var trackedSections = [];
    var linkBySectionId = {};

    navSectionLinks.forEach(function (link) {
      var hash = link.getAttribute("href");
      if (!hash || hash.length < 2) return;
      var secId = hash.slice(1);
      var sec = document.getElementById(secId);
      if (sec) {
        trackedSections.push(sec);
        linkBySectionId[secId] = link;
      }
    });

    var currentSectionId = "";
    function setActiveNavSection(secId) {
      if (secId === currentSectionId) return;
      currentSectionId = secId;
      navSectionLinks.forEach(function (link) {
        if (secId && linkBySectionId[secId] === link) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if (trackedSections.length) {
      var visibleIds = {};

      function pickActiveSection() {
        var firstTop = trackedSections[0].offsetTop;
        if (window.scrollY < Math.max(80, firstTop - 180)) {
          setActiveNavSection("");
          return;
        }
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40
        ) {
          setActiveNavSection(trackedSections[trackedSections.length - 1].id);
          return;
        }
        for (var i = 0; i < trackedSections.length; i++) {
          if (visibleIds[trackedSections[i].id]) {
            setActiveNavSection(trackedSections[i].id);
            return;
          }
        }
        var scrollLine = window.scrollY + 180;
        var fallbackId = "";
        for (var j = 0; j < trackedSections.length; j++) {
          if (trackedSections[j].offsetTop <= scrollLine) {
            fallbackId = trackedSections[j].id;
          }
        }
        setActiveNavSection(fallbackId);
      }

      if (typeof window.IntersectionObserver === "function") {
        var sectionObserver = new window.IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                visibleIds[entry.target.id] = true;
              } else {
                delete visibleIds[entry.target.id];
              }
            });
            pickActiveSection();
          },
          { rootMargin: "-22% 0px -62% 0px", threshold: 0 }
        );

        trackedSections.forEach(function (sec) {
          sectionObserver.observe(sec);
        });
      }

      window.addEventListener("scroll", pickActiveSection, { passive: true });
      pickActiveSection();
    }
  }

  // 3. 11 页实机界面控制台 Tab 切换（同时兼容桌面竖向与移动横向键盘导航）
  var shotsTablist = document.getElementById("shotsTablist");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".shot-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".shot-panel"));

  function syncTablistOrientation() {
    if (!shotsTablist) return;
    shotsTablist.setAttribute(
      "aria-orientation",
      window.innerWidth > 920 ? "vertical" : "horizontal"
    );
  }

  syncTablistOrientation();
  window.addEventListener("resize", syncTablistOrientation);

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
      panel.classList.remove("is-entering");
      if (match) {
        if (!prefersReduced) {
          panel.classList.add("is-entering");
        }
        panel.removeAttribute("hidden");
        if (!prefersReduced) {
          void panel.offsetWidth;
          panel.classList.remove("is-entering");
        }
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
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIdx = (index + 1) % tabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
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

  // 4. 原图放大预览弹窗
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lastLightboxTrigger = null;

  function openLightbox(src, alt, triggerEl) {
    if (!lightbox || !lightboxImg || typeof lightbox.showModal !== "function") {
      window.open(src, "_blank", "noopener");
      return;
    }
    lastLightboxTrigger = triggerEl || null;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "软件截图预览";
    if (lightboxCaption) {
      lightboxCaption.textContent = alt || "软件截图预览";
    }
    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  document.querySelectorAll("[data-lightbox-src]").forEach(function (img) {
    img.addEventListener("click", function () {
      var panel = img.closest ? img.closest(".shot-panel") : null;
      var panelTrigger = panel ? panel.querySelector("[data-zoom-trigger]") : null;
      openLightbox(
        img.getAttribute("data-lightbox-src"),
        img.getAttribute("data-lightbox-alt"),
        panelTrigger
      );
    });
  });

  document.querySelectorAll("[data-zoom-trigger]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(
        btn.getAttribute("data-zoom-trigger"),
        btn.getAttribute("data-zoom-alt"),
        btn
      );
    });
  });

  if (lightbox) {
    lightbox.addEventListener("close", function () {
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        lastLightboxTrigger.focus();
      }
      lastLightboxTrigger = null;
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        lightbox.close();
      }
    });
  }

  // 5. SHA-256 校验值与 PowerShell 校验命令一键复制
  var liveAnnouncer = document.getElementById("liveAnnouncer");

  function announceStatus(message) {
    if (!liveAnnouncer || !message) return;
    liveAnnouncer.textContent =
      liveAnnouncer.textContent === message ? message + " " : message;
  }

  function buildCopyAnnouncement(btn, targetId) {
    if (btn.hasAttribute("data-copy-cmd") || targetId === "ps-cmd") {
      return "已复制 PowerShell SHA-256 校验命令";
    }
    var card = btn.closest ? btn.closest(".hash-card") : null;
    var fileEl = card ? card.querySelector(".hash-file") : null;
    var filename = fileEl ? (fileEl.textContent || "").trim() : targetId;
    return "已复制 " + filename + " 的 SHA-256 校验值";
  }

  function copyTextFromId(btn, targetId) {
    var codeEl = document.getElementById(targetId);
    if (!codeEl) return;
    var text = (codeEl.textContent || "").trim();

    function scheduleReset(orig) {
      if (btn._copyTimer) {
        window.clearTimeout(btn._copyTimer);
      }
      btn._copyTimer = window.setTimeout(function () {
        btn.textContent = orig;
        btn.classList.remove("is-copied", "is-copy-error");
        btn._copyTimer = 0;
      }, 1800);
    }

    function markCopied() {
      var orig = btn.getAttribute("data-orig-label") || btn.textContent;
      btn.setAttribute("data-orig-label", orig);
      btn.textContent = "已复制 ✓";
      btn.classList.remove("is-copy-error");
      btn.classList.add("is-copied");
      announceStatus(buildCopyAnnouncement(btn, targetId));
      scheduleReset(orig);
    }

    function markCopyFailed() {
      var orig = btn.getAttribute("data-orig-label") || btn.textContent;
      btn.setAttribute("data-orig-label", orig);
      btn.textContent = "复制失败";
      btn.classList.remove("is-copied");
      btn.classList.add("is-copy-error");
      announceStatus("自动复制失败，请手动选中并复制内容");
      scheduleReset(orig);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text, markCopied, markCopyFailed);
      });
    } else {
      fallbackCopy(text, markCopied, markCopyFailed);
    }
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyTextFromId(btn, btn.getAttribute("data-copy-target"));
    });
  });

  document.querySelectorAll("[data-copy-cmd]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyTextFromId(btn, btn.getAttribute("data-copy-cmd"));
    });
  });

  function fallbackCopy(text, onDone, onFail) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    } finally {
      document.body.removeChild(ta);
    }
    if (ok) {
      onDone();
    } else if (typeof onFail === "function") {
      onFail();
    }
  }
})();
