/* Light / dark theme switch. Runs in <head> so the saved theme applies before first paint. */
(function () {
  var KEY = "jq_theme", root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var asked = (location.search.match(/[?&]theme=(light|dark)/) || [])[1];
  var theme = (asked || saved) === "dark" ? "dark" : "light"; // cream "arcade" look is the default
  if (asked) { try { localStorage.setItem(KEY, asked); } catch (e) {} }
  function apply(t) {
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#fff6e5" : "#16152b");
    var b = document.querySelector(".theme-btn");
    if (b) b.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
  }
  apply(theme);
  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-theme"));
    var b = document.querySelector(".theme-btn");
    if (!b) return;
    b.addEventListener("click", function () {
      var t = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.classList.add("theme-anim");
      apply(t);
      try { localStorage.setItem(KEY, t); } catch (e) {}
      setTimeout(function () { root.classList.remove("theme-anim"); }, 400);
    });
  });
})();
