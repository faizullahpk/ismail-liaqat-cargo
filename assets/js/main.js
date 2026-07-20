/* =========================================================================
   Main interactions — ISMAIL LIAQAT CARGO TRANSPORT
   ========================================================================= */
(function () {
  "use strict";
  var PHONE = "+971547593023";
  var WA = "971547593023";
  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero truck image toggle (3-ton <-> 10-ton) — global for inline onclick
  window.switchHeroTruck = function (type, btn) {
    document.querySelectorAll("[data-truck-img]").forEach(function (img) {
      img.classList.toggle("is-active", img.getAttribute("data-truck-img") === type);
    });
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var chip = document.getElementById("payloadChip");
    if (chip) chip.innerHTML = (type === "10ton") ? "<b>10T</b>&nbsp;payload" : "<b>3T</b>&nbsp;payload";
  };

  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- sticky header ---------- */
    var header = document.querySelector(".site-header");
    function onScroll() { if (window.scrollY > 24) header.classList.add("scrolled"); else header.classList.remove("scrolled"); }
    if (header) { onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); }

    /* ---------- mobile menu ---------- */
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.querySelector(".mobile-menu");
    var overlay = document.querySelector(".overlay");
    function closeMenu() { if (menu) menu.classList.remove("open"); if (overlay) overlay.classList.remove("show"); if (toggle) toggle.classList.remove("open"); document.body.style.overflow = ""; }
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        toggle.classList.toggle("open", open);
        if (overlay) overlay.classList.toggle("show", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
    }
    if (overlay) overlay.addEventListener("click", closeMenu);
    var mmClose = document.querySelector(".mm-close");
    if (mmClose) mmClose.addEventListener("click", closeMenu);
    if (menu) menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    /* ---------- scroll reveal ---------- */
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !REDUCE) {
      var ro = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (el) { ro.observe(el); });
    } else { reveals.forEach(function (el) { el.classList.add("in"); }); }

    /* ---------- animated counters ---------- */
    function animateCount(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dec = (el.getAttribute("data-dec") || "0") | 0;
      var dur = 1500, start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = dec ? val.toFixed(dec) : Math.round(val).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = dec ? target.toFixed(dec) : Math.round(target).toLocaleString();
      }
      requestAnimationFrame(tick);
    }
    var counters = document.querySelectorAll("[data-count]");
    if ("IntersectionObserver" in window && !REDUCE) {
      var co = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); } });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { co.observe(el); });
    } else {
      counters.forEach(function (el) {
        var t = parseFloat(el.getAttribute("data-count")); var d = (el.getAttribute("data-dec") || "0") | 0;
        el.textContent = d ? t.toFixed(d) : Math.round(t).toLocaleString();
      });
    }

    /* ---------- 3D tilt on cards (pointer, desktop) ---------- */
    if (!REDUCE && window.matchMedia("(pointer:fine)").matches) {
      document.querySelectorAll(".tilt").forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = "perspective(800px) rotateY(" + (px * 7).toFixed(2) + "deg) rotateX(" + (-py * 7).toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () { card.style.transform = ""; });
      });
    }

    /* ---------- FAQ accordion ---------- */
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var q = item.querySelector(".faq-q");
      var a = item.querySelector(".faq-a");
      if (!q || !a) return;
      q.setAttribute("aria-expanded", "false");
      q.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", open ? "true" : "false");
        a.style.maxHeight = open ? a.scrollHeight + "px" : "0px";
      });
    });

    /* ---------- QUOTE ESTIMATOR ---------- */
    var est = document.getElementById("estimator");
    if (est) {
      // indicative base rates (AED) — final quote confirmed on call
      var TRUCK = { "3ton": { base: 280, perKm: 4.2, label: "3-Ton Pickup" }, "10ton": { base: 750, perKm: 7.5, label: "10-Ton Truck" } };
      var DEST = { within: { km: 18, name: "Within same city" }, dxbshj: { km: 35, name: "Dubai \u2194 Sharjah" }, dxbajm: { km: 45, name: "Dubai \u2194 Ajman" }, dxbauh: { km: 140, name: "Dubai \u2194 Abu Dhabi" }, dxbaln: { km: 130, name: "Dubai \u2194 Al Ain" }, dxbrak: { km: 115, name: "Dubai \u2194 Ras Al Khaimah" }, dxbfuj: { km: 130, name: "Dubai \u2194 Fujairah" } };
      var SERVICE = { cargo: { mult: 1.0, name: "Cargo / goods" }, move: { mult: 1.25, name: "Home / office move (with loaders)" }, material: { mult: 1.1, name: "Raw materials / construction" }, fodder: { mult: 1.05, name: "Fodder / animal feed" } };

      function calc() {
        var t = (est.querySelector('input[name="truck"]:checked') || {}).value;
        var d = (est.querySelector('input[name="dest"]:checked') || {}).value || (est.querySelector('#destSelect') ? est.querySelector('#destSelect').value : null);
        var s = est.querySelector('#serviceSelect') ? est.querySelector('#serviceSelect').value : "cargo";
        var out = document.getElementById("estimateAmount");
        var sub = document.getElementById("estimateSub");
        if (!t || !d || !out) { return; }
        var truck = TRUCK[t], dest = DEST[d], svc = SERVICE[s] || SERVICE.cargo;
        var low = truck.base + dest.km * truck.perKm * 0.85;
        low = low * svc.mult;
        var high = low * 1.32;
        // round to nearest 10
        low = Math.round(low / 10) * 10; high = Math.round(high / 10) * 10;
        out.textContent = low.toLocaleString() + " \u2013 " + high.toLocaleString();
        if (sub) sub.textContent = truck.label + " \u00b7 " + dest.name + " \u00b7 " + svc.name;
        // build whatsapp link
        var waBtn = document.getElementById("estimateWA");
        if (waBtn) {
          var msg = "Hello, I'd like a quote.%0aTruck: " + encodeURIComponent(truck.label) +
            "%0aRoute: " + encodeURIComponent(dest.name) +
            "%0aService: " + encodeURIComponent(svc.name) +
            "%0aEstimated range shown: AED " + low + " - " + high;
          waBtn.href = "https://wa.me/" + WA + "?text=" + msg;
        }
      }
      est.addEventListener("change", calc);
      est.addEventListener("input", calc);
      calc();
    }

    /* ---------- contact / quote form (mailto + whatsapp fallback) ---------- */
    document.querySelectorAll("form[data-leadform]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var data = {};
        new FormData(form).forEach(function (v, k) { data[k] = v; });
        var lines = [];
        Object.keys(data).forEach(function (k) { if (data[k]) lines.push(k.replace(/_/g, " ") + ": " + data[k]); });
        var body = lines.join("%0a");
        var status = form.querySelector(".form-status");
        // open whatsapp with the lead details (primary CTA for UAE)
        var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent("New enquiry:%0a").replace(/%2520/g, "%20") + body;
        url = "https://wa.me/" + WA + "?text=New%20enquiry%3A%0a" + body;
        window.open(url, "_blank");
        if (status) { status.textContent = "Opening WhatsApp with your details \u2014 just press send. Or call " + PHONE + "."; status.style.display = "block"; }
        form.reset();
      });
    });

    /* ---------- footer year ---------- */
    var yr = document.getElementById("year");
    if (yr) yr.textContent = new Date().getFullYear();

  });
})();
