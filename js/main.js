/* =========================================================
   MILLION DESPACHANTE — Interações
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.MILLION_CONFIG || {};
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  /* ---------- WhatsApp: todos os CTAs ---------- */
  $$("[data-wa]").forEach(function (el) {
    var msg = el.getAttribute("data-wa");
    el.href = "https://wa.me/" + cfg.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
    el.target = "_blank";
    el.rel = "noopener";
  });

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Menu mobile ---------- */
  var toggle = $(".header__toggle");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }
  toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  $$(".nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  /* ---------- Link ativo no menu ---------- */
  var links = $$(".nav__link");
  var sectionObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (l) {
        var active = l.getAttribute("href") === "#" + entry.target.id;
        l.classList.toggle("is-active", active);
        if (active) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(function (s) { sectionObs.observe(s); });

  /* ---------- Animações de entrada em cascata ---------- */
  $$(".trust, .columns, .services__grid, .bento, .steps__list").forEach(function (group) {
    $$(".reveal", group).forEach(function (el, i) { el.style.setProperty("--d", (i % 4) * 0.08 + "s"); });
  });

  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(function (el) { revealObs.observe(el); });
})();
