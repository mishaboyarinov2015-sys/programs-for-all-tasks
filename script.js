(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var settingsBtn = document.getElementById("settingsBtn");
  var settingsModal = document.getElementById("settingsModal");
  var themeGroup = document.getElementById("themeGroup");
  var styleRadios = document.querySelectorAll('input[name="uiStyle"]');
  var themeRadios = document.querySelectorAll('input[name="uiTheme"]');
  var STORAGE_KEY = "nushnieprogrammi-theme";
  var STYLE_KEY = "pfa_style";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      toggle.setAttribute("aria-label", theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
      toggle.setAttribute("title", theme === "dark" ? "Светлая тема" : "Тёмная тема");
    }
    Array.prototype.forEach.call(themeRadios, function (radio) {
      radio.checked = radio.value === theme;
    });
  }

  function applyStyle(style) {
    root.setAttribute("data-style", style);
    Array.prototype.forEach.call(styleRadios, function (radio) {
      radio.checked = radio.value === style;
    });
    if (themeGroup) themeGroup.hidden = style === "old";
    if (style === "old") applyTheme("light");
  }

  var savedStyle = "old";
  var savedTheme = "light";
  try {
    savedStyle = localStorage.getItem(STYLE_KEY) || "old";
    savedTheme = localStorage.getItem(STORAGE_KEY) || "light";
  } catch (e) {}

  applyStyle(savedStyle === "new" ? "new" : "old");
  applyTheme(savedTheme === "dark" && savedStyle !== "old" ? "dark" : "light");

  if (settingsBtn && settingsModal) {
    settingsBtn.addEventListener("click", function () {
      settingsModal.hidden = false;
      document.body.classList.add("modal-open");
    });
  }

  Array.prototype.forEach.call(styleRadios, function (radio) {
    radio.addEventListener("change", function () {
      var style = radio.value;
      applyStyle(style);
      try { localStorage.setItem(STYLE_KEY, style); } catch (e) {}
    });
  });

  Array.prototype.forEach.call(themeRadios, function (radio) {
    radio.addEventListener("change", function () {
      applyTheme(radio.value);
      try { localStorage.setItem(STORAGE_KEY, radio.value); } catch (e) {}
    });
  });

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
  }

  var search = document.getElementById("search");
  var searchClear = document.getElementById("searchClear");
  var empty = document.getElementById("empty");

  function normalize(value) {
    return (value || "").toLowerCase().replace(/ё/g, "е").trim();
  }

  function filterCards() {
    if (!search) return;
    var query = normalize(search.value);
    var visible = 0;
    var all = document.querySelectorAll("#grid .card");

    Array.prototype.forEach.call(all, function (card) {
      var title = card.querySelector("h3");
      var haystack = normalize(card.getAttribute("data-search") + " " + (title ? title.textContent : ""));
      var match = query === "" || haystack.indexOf(query) !== -1;
      card.hidden = !match;
      if (match) visible++;
    });

    if (searchClear) searchClear.hidden = query === "";
    if (empty) empty.hidden = visible !== 0;
  }

  if (search) {
    search.addEventListener("input", filterCards);
    search.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        search.value = "";
        filterCards();
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", function () {
      search.value = "";
      filterCards();
      search.focus();
    });
  }

  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 4200);
  }

  var heavyLink = document.querySelector("[data-heavy]");
  var modal = document.getElementById("heavyModal");
  var heavyConfirm = document.getElementById("heavyConfirm");
  var lastFocus = null;

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (heavyConfirm) heavyConfirm.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (heavyLink && modal) {
    heavyLink.addEventListener("click", function (event) {
      event.preventDefault();
      openModal();
    });

    Array.prototype.forEach.call(modal.querySelectorAll("[data-close]"), function (el) {
      el.addEventListener("click", closeModal);
    });

    if (heavyConfirm) {
      heavyConfirm.addEventListener("click", function (event) {
        var href = heavyConfirm.getAttribute("href");
        closeModal();

        if (location.protocol === "file:") {
          showToast("Загрузка началась — не закрывай вкладку до конца.");
          return;
        }

        event.preventDefault();
        fetch(href, { method: "HEAD" })
          .then(function (response) {
            if (response.ok) {
              window.location.href = href;
              showToast("Загрузка началась — не закрывай вкладку до конца.");
            } else {
              showToast("Архив на 2,85 ГБ пока не загружен на сайт — добавим ссылку позже.");
            }
          })
          .catch(function () {
            showToast("Не удалось начать загрузку. Попробуй позже.");
          });
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeModal();
    });
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var revealItems = document.querySelectorAll(".hero > *, .catalog-head, .card, .how h2, .step");

  function settle(el) {
    el.classList.remove("reveal");
    el.classList.remove("in");
    el.style.removeProperty("--d");
  }

  if (!reduceMotion) {
    Array.prototype.forEach.call(revealItems, function (el, index) {
      el.classList.add("reveal");
      el.style.setProperty("--d", Math.min(index, 8) * 55 + "ms");
    });

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
          setTimeout(function () { settle(entry.target); }, 1500);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

      Array.prototype.forEach.call(revealItems, function (el) { observer.observe(el); });

      setTimeout(function () {
        Array.prototype.forEach.call(revealItems, function (el) { el.classList.add("in"); });
      }, 2500);
    } else {
      Array.prototype.forEach.call(revealItems, function (el) { el.classList.add("in"); });
    }
  }

  if (!reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (card) {
      card.addEventListener("mousemove", function (event) {
        if (card._raf) return;
        card._raf = requestAnimationFrame(function () {
          card._raf = 0;
          var rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
          card.style.setProperty("--my", (event.clientY - rect.top) + "px");
        });
      });
    });
  }

  var topbar = document.getElementById("topbar");
  var progress = document.getElementById("progress");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;

    if (topbar) topbar.classList.toggle("scrolled", y > 12);

    if (progress) {
      var total = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (total > 0 ? (y / total) * 100 : 0) + "%";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  var todayEl = document.getElementById("visitsToday");
  var totalEl = document.getElementById("visitsTotal");
  var api = "https://pfa-counter.mishaboyarinov2015.workers.dev";
  var now = new Date();
  var dayKey = now.getFullYear() + "-" +
    ("0" + (now.getMonth() + 1)).slice(-2) + "-" +
    ("0" + now.getDate()).slice(-2);

  try {
    if (new URLSearchParams(location.search).get("owner") === "1") {
      localStorage.setItem("pfa_owner", "1");
    }
  } catch (e) {}

  var owner = false;
  try { owner = localStorage.getItem("pfa_owner") === "1"; } catch (e) {}

  var alreadyCounted = false;
  try { alreadyCounted = sessionStorage.getItem("np_counted") === "1"; } catch (e) {}

  var CACHE_KEY = "pfa_counts";

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") || {}; } catch (e) { return {}; }
  }

  function saveCache(key, value) {
    try {
      var data = readCache();
      data[key] = value;
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  var countsCache = readCache();

  function paintCount(el, key, value) {
    if (!el) return;
    var num = typeof value === "number" && !isNaN(value) ? value : countsCache[key];
    if (typeof num !== "number" || isNaN(num)) {
      el.textContent = "0";
      return;
    }
    el.textContent = new Intl.NumberFormat("ru-RU").format(num);
  }

  var COUNTER_SOURCES = [
    { base: "https://abacus.jasoncameron.dev", mode: "abacus" },
    { base: "https://pfa-counter.mishaboyarinov2015.workers.dev", mode: "worker" }
  ];
  var COUNTER_NS = "nushnieprogrammi-site";

  function counterUrl(source, action, key) {
    if (source.mode === "abacus") {
      return source.base + "/" + action + "/" + COUNTER_NS + "/" + encodeURIComponent(key);
    }
    return source.base + "/" + action + "?k=" + encodeURIComponent(key);
  }

  function fetchCounter(source, action, key, attempt) {
    attempt = attempt || 1;
    var options = { cache: "no-store" };
    var timer = null;

    if (typeof AbortController !== "undefined") {
      var controller = new AbortController();
      options.signal = controller.signal;
      timer = setTimeout(function () { controller.abort(); }, 5000);
    }

    return fetch(counterUrl(source, action, key), options)
      .then(function (response) {
        if (timer) clearTimeout(timer);
        if (!response.ok) throw new Error("counter");
        return response.json();
      })
      .catch(function (error) {
        if (timer) clearTimeout(timer);
        if (attempt >= 2) throw error;
        return new Promise(function (resolve) { setTimeout(resolve, 600); })
          .then(function () { return fetchCounter(source, action, key, attempt + 1); });
      });
  }

  function counterRequest(action, key, index) {
    index = index || 0;
    if (index >= COUNTER_SOURCES.length) return Promise.reject(new Error("counter"));
    return fetchCounter(COUNTER_SOURCES[index], action, key).catch(function () {
      return counterRequest(action, key, index + 1);
    });
  }

  function loadCounters() {
    var hit = !owner && !alreadyCounted;
    var action = hit ? "/hit?k=" : "/get?k=";
    var todayKey = "day-" + dayKey;
    var patch;

    paintCount(todayEl, todayKey);
    paintCount(totalEl, "total");

    counterRequest(hit ? "hit" : "get", todayKey)
      .then(function (data) {
        var v = data && typeof data.value === "number" ? data.value : undefined;
        if (v !== undefined) {
          countsCache[todayKey] = v;
          saveCache(todayKey, v);
        }
        paintCount(todayEl, todayKey, v);
      })
      .catch(function () { paintCount(todayEl, todayKey); });

    counterRequest(hit ? "hit" : "get", "total")
      .then(function (data) {
        var v = data && typeof data.value === "number" ? data.value : undefined;
        if (v !== undefined) {
          countsCache.total = v;
          saveCache("total", v);
        }
        paintCount(totalEl, "total", v);
      })
      .catch(function () { paintCount(totalEl, "total"); });

    if (hit) {
      try { sessionStorage.setItem("np_counted", "1"); } catch (e) {}
    }
  }

  var CLOUD_KEY = "https://disk.yandex.ru/d/OtRUyqVAQEPKBw";

  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest ? event.target.closest("[data-dl]") : null;
    if (!link || !window.fetch) return;
    event.preventDefault();
    var href = link.getAttribute("href");
    var label = link.querySelector(".btn-text") || link;
    var original = label.textContent;
    label.textContent = "Готовим ссылку…";
    var api = "https://cloud-api.yandex.net/v1/disk/public/resources/download?public_key=" +
      encodeURIComponent(CLOUD_KEY) + "&path=" + encodeURIComponent(link.getAttribute("data-dl"));
    fetch(api, { cache: "no-store" })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data && data.href) {
          window.location.href = data.href;
        } else {
          window.open(href, "_blank");
        }
        label.textContent = original;
      })
      .catch(function () {
        window.open(href, "_blank");
        label.textContent = original;
      });
  });

  if (todayEl || totalEl) loadCounters();
})();


