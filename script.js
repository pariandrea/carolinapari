// Language switch: Italian / English.
// Remembers the choice; first visit follows the browser language.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "it").slice(0, 2) === "it" ? "it" : "en");

  function setLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-set-lang") === l);
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l);
    });
    try { localStorage.setItem("lang", l); } catch (e) {}
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });
  setLang(lang);

  // Photo rows: give each photo a width share equal to its width/height ratio,
  // so every photo in a row ends up the same height without cropping.
  document.querySelectorAll(".photos").forEach(function (row) {
    function layout() {
      var sum = 0;
      row.querySelectorAll("img").forEach(function (img) {
        var w = img.naturalWidth || +img.getAttribute("width") || 2;
        var h = img.naturalHeight || +img.getAttribute("height") || 3;
        img.parentNode.style.setProperty("--r", w / h);
        sum += w / h;
      });
      row.style.setProperty("--sum", sum);
    }
    layout();
    row.querySelectorAll("img").forEach(function (img) { img.addEventListener("load", layout); });
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
