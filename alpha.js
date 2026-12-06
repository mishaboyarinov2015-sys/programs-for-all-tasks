(function () {
  "use strict";

  var grid = document.getElementById("grid");
  var bar = document.getElementById("alpha");
  var search = document.getElementById("search");
  var empty = document.getElementById("empty");
  if (!grid || !bar) return;

  var ORDER = "#0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var cards = [];
  var letter = "";

  function letterOf(card) {
    var h = card.querySelector("h3");
    var c = ((h ? h.textContent : "").trim().charAt(0) || "#").toUpperCase();
    if (/[A-Z]/.test(c)) return c;
    if (/[0-9]/.test(c)) return "#";
    return "#";
  }

  function collect() {
    cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    cards.forEach(function (card) { card.dataset.letter = letterOf(card); });
  }

  function buildBar() {
    var counts = {};
    cards.forEach(function (c) { counts[c.dataset.letter] = (counts[c.dataset.letter] || 0) + 1; });
    var letters = Object.keys(counts).sort(function (a, b) {
      return ORDER.indexOf(a) - ORDER.indexOf(b);
    });
    bar.innerHTML = '<button type="button" class="alpha-all is-on" data-letter=""><b>Все</b><i>' + cards.length + "</i></button>" +
      letters.map(function (l) {
        return '<button type="button" data-letter="' + l + '"><b>' + (l === "#" ? "0–9" : l) + "</b><i>" + counts[l] + "</i></button>";
      }).join("");
  }

  function applyFilter() {
    var q = (search ? search.value : "").toLowerCase().replace(/ё/g, "е").trim();
    var visible = 0;
    cards.forEach(function (card) {
      var h = card.querySelector("h3");
      var hay = ((card.getAttribute("data-search") || "") + " " + (h ? h.textContent : "")).toLowerCase().replace(/ё/g, "е");
      var ok = (q === "" || hay.indexOf(q) !== -1) && (letter === "" || card.dataset.letter === letter);
      card.hidden = !ok;
      if (ok) visible++;
    });
    var groups = grid.querySelectorAll(".alpha-sep");
    Array.prototype.forEach.call(groups, function (sep) {
      var next = sep.nextElementSibling, show = false;
      while (next && !next.classList.contains("alpha-sep")) {
        if (!next.hidden) { show = true; break; }
        next = next.nextElementSibling;
      }
      sep.hidden = !show;
    });
    if (empty) empty.hidden = visible !== 0;
  }

  function pickLetter(l) {
    letter = l;
    Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-letter") === l);
    });
    if (l !== "" && search && search.value) {
      search.value = "";
      if (typeof window.__filterCards === "function") window.__filterCards();
    }
    applyFilter();
    if (l === "") {
      var cat = document.getElementById("catalog");
      if (cat) window.scrollTo({ top: cat.offsetTop - 8, behavior: "smooth" });
    } else {
      var first = null;
      cards.forEach(function (c) { if (!first && !c.hidden && c.dataset.letter === l) first = c; });
      if (first) {
        var y = first.getBoundingClientRect().top + window.pageYOffset - 120;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }

  bar.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-letter]");
    if (!btn) return;
    var l = btn.getAttribute("data-letter");
    pickLetter(l === letter ? "" : l);
  });

  if (search) search.addEventListener("input", applyFilter);
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#searchClear")) setTimeout(applyFilter, 0);
  });

  function relayout() {
    collect();
    var sorted = cards.slice().sort(function (a, b) {
      var ta = (a.querySelector("h3") || {}).textContent || "";
      var tb = (b.querySelector("h3") || {}).textContent || "";
      return ta.localeCompare(tb, "ru", { sensitivity: "base", numeric: true }) || (ta < tb ? -1 : ta > tb ? 1 : 0);
    });
    grid.innerHTML = "";
    var prev = null;
    sorted.forEach(function (card) {
      var l = card.dataset.letter;
      if (l !== prev) {
        var head = document.createElement("div");
        head.className = "alpha-sep";
        head.innerHTML = '<span>' + (l === "#" ? "0–9" : l) + "</span>";
        grid.appendChild(head);
        prev = l;
      }
      grid.appendChild(card);
    });
    cards = sorted;
    buildBar();
    applyFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", relayout);
  } else {
    relayout();
  }
})();
