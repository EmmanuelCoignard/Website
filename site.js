// Picks the page language (saved choice, then browser language, then Spanish)
// and wires up the ES / FR / EN buttons. Loaded in <head> so the right
// language is shown on first paint.
(function () {
  var langs = ["es", "fr", "en"];
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }

  function initial() {
    var s = saved();
    if (langs.indexOf(s) !== -1) return s;
    // Walk the visitor's preferred languages in order ("fr-CA" counts as "fr")
    var prefs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ""];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (langs.indexOf(code) !== -1) return code;
    }
    return "es";
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang);
    }
  }

  apply(initial());

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-lang"));
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-set-lang]");
      if (!btn) return;
      var lang = btn.getAttribute("data-set-lang");
      try { localStorage.setItem("lang", lang); } catch (err) {}
      apply(lang);
    });
  });
})();
