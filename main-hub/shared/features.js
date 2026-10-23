/* ==========================================================================
   QURAN ACADEMY — SHARED FEATURES LIBRARY (vanilla JS, zero dependencies)
   Usage:
     <script src="features.js"></script>
     <script>QuranFeatures.init({ mobileCta: true, toTop: true });</script>
   All initializers are idempotent (safe to call twice) and guard against
   missing markup. Honors prefers-reduced-motion where relevant.
   ========================================================================== */
(function (global) {
  "use strict";

  var WA_NUMBER = "923065015322";
  var initialized = false;
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function on(el, evt, fn) { if (el) el.addEventListener(evt, fn); }

  /* ---------- 1. Scroll reveal (IntersectionObserver; CSS handles no-JS) -- */
  function initReveal() {
    document.documentElement.classList.add("js");
    var els = $all(".reveal:not(.in)");
    if (!els.length) return;
    function inViewport(el) {
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    }
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) {
      // Deterministic fast-path: reveal immediately if already in viewport
      // (covers headless/virtual-time environments where IO callbacks lag).
      if (inViewport(el)) { el.classList.add("in"); }
      else { io.observe(el); }
    });
  }

  /* ---------- 2. Sticky header shadow + mobile nav ------------------------ */
  function initHeader() {
    var header = $("#siteHeader");
    if (header && !header.dataset.qf) {
      header.dataset.qf = "1";
      var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 10); };
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
    var toggle = $("#navToggle"), menu = $("#navMobile");
    if (toggle && menu && !toggle.dataset.qf) {
      toggle.dataset.qf = "1";
      on(toggle, "click", function () {
        var open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.textContent = open ? "✕" : "☰";
      });
      $all("a", menu).forEach(function (a) {
        on(a, "click", function () { menu.classList.remove("open"); toggle.textContent = "☰"; });
      });
    }
  }

  /* ---------- 3. Animated counters --------------------------------------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1600, t0 = null;
    function fmt(n) { return Math.round(n).toLocaleString("en-US") + suffix; }
    if (reduceMotion) { el.textContent = fmt(target); return; }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function initCounters() {
    var els = $all("[data-count]").filter(function (el) { return !el.dataset.qf; });
    if (!els.length) return;
    els.forEach(function (el) { el.dataset.qf = "1"; });
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(animateCount); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) { animateCount(el); }
      else { io.observe(el); }
    });
  }

  /* ---------- 4. Countdown to next free-trial batch -----------------------
     Markup: <div class="countdown" data-countdown-batch
                  data-batch-day="1" data-batch-hour="9"> with children
             [data-cd="d"], [data-cd="h"], [data-cd="m"], [data-cd="s"].
     data-batch-day: 0=Sun..6=Sat (default 1 = Monday), hour in 24h (default 9).
     Computes the NEXT occurrence in the visitor's local timezone.          */
  function nextBatch(day, hour) {
    var now = new Date(), d = new Date(now);
    d.setHours(hour, 0, 0, 0);
    var diff = (day - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    if (d <= now) d.setDate(d.getDate() + 7);
    return d.getTime();
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function initCountdowns() {
    var wraps = $all("[data-countdown-batch]").filter(function (w) { return !w.dataset.qf; });
    wraps.forEach(function (w) {
      w.dataset.qf = "1";
      var day = parseInt(w.getAttribute("data-batch-day"), 10);
      var hour = parseInt(w.getAttribute("data-batch-hour"), 10);
      if (isNaN(day)) day = 1; if (isNaN(hour)) hour = 9;
      var target = nextBatch(day, hour);
      var dEl = $("[data-cd='d']", w), hEl = $("[data-cd='h']", w),
          mEl = $("[data-cd='m']", w), sEl = $("[data-cd='s']", w);
      function tick() {
        var ms = target - Date.now();
        if (ms <= 0) { target = nextBatch(day, hour); ms = target - Date.now(); }
        var s = Math.floor(ms / 1000);
        if (dEl) dEl.textContent = pad(Math.floor(s / 86400));
        if (hEl) hEl.textContent = pad(Math.floor(s % 86400 / 3600));
        if (mEl) mEl.textContent = pad(Math.floor(s % 3600 / 60));
        if (sEl) sEl.textContent = pad(s % 60);
      }
      tick();
      setInterval(tick, 1000);
    });
  }

  /* ---------- 5. FAQ accordion ------------------------------------------- */
  function initFaq() {
    $all("[data-faq]").forEach(function (list) {
      if (list.dataset.qf) return; list.dataset.qf = "1";
      var items = $all(".faq-item", list);
      items.forEach(function (item) {
        var q = $(".faq-q", item), a = $(".faq-a", item);
        if (!q || !a) return;
        on(q, "click", function () {
          var isOpen = item.classList.contains("open");
          items.forEach(function (it) {
            it.classList.remove("open");
            $(".faq-a", it).style.maxHeight = null;
            $(".faq-q", it).setAttribute("aria-expanded", "false");
          });
          if (!isOpen) {
            item.classList.add("open");
            a.style.maxHeight = a.scrollHeight + "px";
            q.setAttribute("aria-expanded", "true");
          }
        });
      });
      // Open the first item by default
      if (items.length) { $(".faq-q", items[0]).click(); }
    });
  }

  /* ---------- 6. Testimonial carousel ------------------------------------ */
  function initTestimonials() {
    $all("[data-testi]").forEach(function (wrap) {
      if (wrap.dataset.qf) return; wrap.dataset.qf = "1";
      var slides = $all(".testi-slide", wrap);
      if (!slides.length) return;
      var dotsBox = $("[data-testi-dots]", wrap);
      var idx = 0, timer = null;
      slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.className = "testi-dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", "Show review " + (i + 1));
        dot.addEventListener("click", function () { go(i); restart(); });
        dotsBox.appendChild(dot);
      });
      var dots = $all(".testi-dot", dotsBox);
      function go(i) {
        idx = (i + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle("active", k === idx); });
        dots.forEach(function (d, k) { d.classList.toggle("active", k === idx); });
      }
      function restart() { stop(); timer = setInterval(function () { go(idx + 1); }, 6000); }
      function stop() { if (timer) clearInterval(timer); timer = null; }
      on($("[data-testi-prev]", wrap), "click", function () { go(idx - 1); restart(); });
      on($("[data-testi-next]", wrap), "click", function () { go(idx + 1); restart(); });
      wrap.addEventListener("mouseenter", stop);
      wrap.addEventListener("mouseleave", restart);
      // Touch swipe
      var sx = 0;
      wrap.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; stop(); }, { passive: true });
      wrap.addEventListener("touchend", function (e) {
        var dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
        restart();
      }, { passive: true });
      restart();
    });
  }

  /* ---------- 7. Lead form → WhatsApp ------------------------------------ */
  function initLeadForms() {
    $all("[data-lead-form]").forEach(function (form) {
      if (form.dataset.qf) return; form.dataset.qf = "1";
      on(form, "submit", function (e) {
        e.preventDefault();
        var name = ($("[name='name']", form) || {}).value || "";
        var phone = ($("[name='phone']", form) || {}).value || "";
        var course = ($("[name='course']", form) || {}).value || "";
        var tutor = ($("[name='tutor']", form) || {}).value || "";
        if (!name.trim() || !phone.trim() || !course) {
          var firstBad = !name.trim() ? $("[name='name']", form)
            : !phone.trim() ? $("[name='phone']", form) : $("[name='course']", form);
          if (firstBad) {
            firstBad.style.borderColor = "#e11d48";
            firstBad.focus();
            setTimeout(function () { firstBad.style.borderColor = ""; }, 2500);
          }
          return;
        }
        var msg = "Assalam-o-Alaikum! I want to book a FREE trial class.\n\n" +
          "Name: " + name.trim() + "\n" +
          "My WhatsApp: " + phone.trim() + "\n" +
          "Course: " + course + (tutor ? "\nTutor preference: " + tutor : "");
        window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      });
    });
  }

  /* ---------- 8. Back-to-top --------------------------------------------- */
  function initToTop(enabled) {
    var btn = $("#toTop");
    if (!btn || !enabled) { if (btn && !enabled) btn.style.display = "none"; return; }
    if (btn.dataset.qf) return; btn.dataset.qf = "1";
    var onScroll = function () { btn.classList.toggle("show", window.scrollY > 600); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    on(btn, "click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
  }

  /* ---------- 9. Sticky mobile CTA bar ----------------------------------- */
  function initMobileCta(enabled) {
    var bar = $("#mobileCta");
    if (!bar || !enabled) { if (bar && !enabled) bar.style.display = "none"; return; }
    if (bar.dataset.qf) return; bar.dataset.qf = "1";
    var hero = $(".hero");
    var heroH = hero ? hero.offsetHeight : 500;
    var onScroll = function () {
      var past = window.scrollY > heroH * 0.6;
      var nearForm = false;
      var form = $("[data-lead-form]");
      if (form) {
        var r = form.getBoundingClientRect();
        nearForm = r.top < window.innerHeight && r.bottom > 0;
      }
      bar.classList.toggle("show", past && !nearForm);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---------- Public API -------------------------------------------------- */
  var QuranFeatures = {
    WA_NUMBER: WA_NUMBER,
    init: function (opts) {
      opts = opts || {};
      initReveal();
      initHeader();
      initCounters();
      initCountdowns();
      initFaq();
      initTestimonials();
      initLeadForms();
      initToTop(opts.toTop !== false);
      initMobileCta(opts.mobileCta === true);
      initialized = true;
      return this;
    },
    // Exposed for per-site customization:
    nextBatch: nextBatch,
    waLink: function (text) {
      return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text || "Assalam-o-Alaikum!");
    }
  };

  global.QuranFeatures = QuranFeatures;
})(window);
