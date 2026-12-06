(function () {
  "use strict";

  var WORKER = "https://pfa-counter.mishaboyarinov2015.workers.dev";
  var TOKEN_KEY = "pfa_token";
  var LOGIN_KEY = "pfa_login";
  var LANG_KEY = "pfa_lang";
  var state = { login: localStorage.getItem(LOGIN_KEY) || "", token: localStorage.getItem(TOKEN_KEY) || "" };

  var I18N = {
    ru: { search: "Найти программу", catalog: "Каталог", how: "Как это работает", step1t: "Скачай файл", step1d: "Кнопка «Скачать» отдаёт установщик или готовую программу — без тулбаров и подписок.", step2t: "Запусти", step2d: "Windows может показать предупреждение SmartScreen: «Подробнее» → «Выполнить в любом случае».", step3t: "Пользуйся", step3d: "Игра ставится, окно меняет размер, вентиляторы крутятся тише. Всё.", download: "Скачать", cloud: "Скачать с Яндекс.Диска", official: "Официальный сайт", more: "Подробнее", comments: "Комментарии", note: "бесплатно · без регистрации", footer: "© 2026 · программы предоставляются как есть", kicker: "Windows · 200 программ", langTitle: "Выберите язык", langSub: "Выберите язык интерфейса", skip: "Остаться на русском" },
    en: { search: "Search programs", catalog: "Catalog", how: "How it works", step1t: "Download the file", step1d: "The button gives you an installer or a ready-to-run app — no toolbars, no subscriptions.", step2t: "Run it", step2d: "Windows may show a SmartScreen warning: More info → Run anyway.", step3t: "Use it", step3d: "The game installs, the window resizes, the fans spin quieter.", download: "Download", cloud: "Download from Yandex Disk", official: "Official site", more: "Details", comments: "Comments", note: "free · no sign-up", footer: "© 2026 · provided as is", kicker: "Windows · 200 programs", langTitle: "Choose your language", langSub: "Select the interface language", skip: "Stay in Russian" },
    fr: { search: "Rechercher un programme", catalog: "Catalogue", how: "Comment ça marche", step1t: "Téléchargez le fichier", step1d: "Le bouton donne un installateur ou un programme prêt à l'emploi — sans barres d'outils ni abonnements.", step2t: "Lancez-le", step2d: "Windows peut afficher SmartScreen : Informations complémentaires → Exécuter quand même.", step3t: "Utilisez-le", step3d: "Le jeu s'installe, la fenêtre se redimensionne, les ventilateurs tournent plus doucement.", download: "Télécharger", cloud: "Télécharger depuis Yandex Disk", official: "Site officiel", more: "Détails", comments: "Commentaires", note: "gratuit · sans inscription", footer: "© 2026 · fourni tel quel", kicker: "Windows · 200 programmes", langTitle: "Choisissez votre langue", langSub: "Sélectionnez la langue de l'interface", skip: "Rester en russe" },
    de: { search: "Programm suchen", catalog: "Katalog", how: "So funktioniert es", step1t: "Datei herunterladen", step1d: "Der Button liefert einen Installer oder ein fertiges Programm — ohne Toolbars und Abos.", step2t: "Starten", step2d: "Windows zeigt eventuell SmartScreen: Weitere Informationen → Trotzdem ausführen.", step3t: "Nutzen", step3d: "Das Spiel installiert sich, das Fenster ändert die Größe, die Lüfter drehen leiser.", download: "Herunterladen", cloud: "Von Yandex Disk herunterladen", official: "Offizielle Website", more: "Details", comments: "Kommentare", note: "kostenlos · ohne Anmeldung", footer: "© 2026 · wie besehen", kicker: "Windows · 200 Programme", langTitle: "Sprache wählen", langSub: "Wählen Sie die Sprache der Oberfläche", skip: "Auf Russisch bleiben" },
    es: { search: "Buscar programa", catalog: "Catálogo", how: "Cómo funciona", step1t: "Descarga el archivo", step1d: "El botón entrega un instalador o un programa listo — sin barras y sin suscripciones.", step2t: "Ejecútalo", step2d: "Windows puede mostrar SmartScreen: Más información → Ejecutar de todos modos.", step3t: "Úsalo", step3d: "El juego se instala, la ventana cambia de tamaño, los ventiladores giran más silenciosos.", download: "Descargar", cloud: "Descargar de Yandex Disk", official: "Sitio oficial", more: "Detalles", comments: "Comentarios", note: "gratis · sin registro", footer: "© 2026 · tal cual", kicker: "Windows · 200 programas", langTitle: "Elige tu idioma", langSub: "Selecciona el idioma de la interfaz", skip: "Quedarse en ruso" }
  };

  var langModal = document.getElementById("langModal");
  var langGrid = document.getElementById("langGrid");
  var langSkip = document.getElementById("langSkip");

  function applyLang(code) {
    var d = I18N[code] || I18N.ru;
    document.documentElement.lang = code;
    var search = document.getElementById("search");
    if (search) search.placeholder = d.search;
    var cat = document.querySelector(".catalog-head h2");
    if (cat) cat.textContent = d.catalog;
    var how = document.querySelector(".how h2");
    if (how) how.textContent = d.how;
    var steps = document.querySelectorAll(".how .step");
    if (steps[0]) { steps[0].querySelector("h3").textContent = d.step1t; steps[0].querySelector("p").textContent = d.step1d; }
    if (steps[1]) { steps[1].querySelector("h3").textContent = d.step2t; steps[1].querySelector("p").textContent = d.step2d; }
    if (steps[2]) { steps[2].querySelector("h3").textContent = d.step3t; steps[2].querySelector("p").textContent = d.step3d; }
    var note = document.querySelector(".topbar-note");
    if (note) note.textContent = d.note;
    var foot = document.querySelector(".footer-note");
    if (foot) foot.textContent = d.footer;
    var kicker = document.querySelector(".kicker");
    if (kicker) kicker.textContent = d.kicker;

    var descs = window["DESC_" + code.toUpperCase()];
    document.querySelectorAll("#grid .card").forEach(function (card) {
      var el = card.querySelector(".desc");
      if (!el) return;
      if (!el.dataset.ru) el.dataset.ru = el.textContent;
      el.textContent = (descs && descs[card.dataset.slug]) || el.dataset.ru;
      var more = card.querySelector("[data-more]");
      if (more) more.textContent = d.more;
      var comm = card.querySelector("[data-comments]");
      if (comm) {
        var cnt = comm.querySelector("[data-count]");
        comm.textContent = d.comments + " ";
        if (cnt) comm.appendChild(cnt);
      }
      var btn = card.querySelector(".card-body > .btn");
      if (btn) {
        var label = btn.querySelector(".btn-text");
        if (!label) {
          var node = Array.prototype.find.call(btn.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
          if (node) {
            label = document.createElement("span");
            label.className = "btn-text";
            label.textContent = node.textContent.trim();
            btn.replaceChild(label, node);
          }
        }
        if (label) label.textContent = btn.hasAttribute("data-cloud") ? (d.cloud || "Скачать с Яндекс.Диска") : ((btn.getAttribute("href") || "").indexOf("downloads/") === 0 ? d.download : d.official);
      }
    });
    if (langModal) {
      var lt = document.getElementById("langTitle");
      var ls = document.querySelector(".lang-sub");
      if (lt) lt.textContent = d.langTitle;
      if (ls) ls.textContent = d.langSub;
      if (langSkip) langSkip.textContent = d.skip;
    }
  }

  function setLang(code) {
    localStorage.setItem(LANG_KEY, code);
    applyLang(code);
    if (langModal) closeModal(langModal);
  }

  if (langGrid) {
    langGrid.addEventListener("click", function (e) {
      var btn = e.target.closest(".lang-option");
      if (btn) setLang(btn.dataset.lang);
    });
  }
  if (langSkip) langSkip.addEventListener("click", function () { setLang("ru"); });

  var savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang) {
    applyLang(savedLang);
  } else if (langModal) {
    openModal(langModal);
  }
  var currentSlug = null;

  var authBtn = document.getElementById("authBtn");
  var authModal = document.getElementById("authModal");
  var authForm = document.getElementById("authForm");
  var authLogin = document.getElementById("authLogin");
  var authPass = document.getElementById("authPass");
  var authError = document.getElementById("authError");
  var authSubmit = document.getElementById("authSubmit");
  var authTitle = document.getElementById("authTitle");
  var authMode = "login";
  var authTabs = authModal.querySelectorAll(".auth-tab");

  var detailsModal = document.getElementById("detailsModal");
  var dTitle = document.getElementById("dTitle");
  var dBadge = document.getElementById("dBadge");
  var dMeta = document.getElementById("dMeta");
  var dDesc = document.getElementById("dDesc");
  var dDownload = document.getElementById("dDownload");
  var dAlt = document.getElementById("dAlt");
  var dAltLink = document.getElementById("dAltLink");
  var dHashBlock = document.getElementById("dHashBlock");
  var dHash = document.getElementById("dHash");
  var dVT = document.getElementById("dVT");
  var vtStatus = document.getElementById("vtStatus");
  var vtProgress = document.getElementById("vtProgress");
  var vtBar = document.getElementById("vtBar");
  var hashMap = null;

  fetch("hashes.json")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (map) { hashMap = map || null; })
    .catch(function () {});
  var commentsList = document.getElementById("commentsList");
  var commentsCount = document.getElementById("commentsCount");
  var commentForm = document.getElementById("commentForm");
  var commentText = document.getElementById("commentText");
  var commentHint = document.getElementById("commentHint");
  var commentSubmit = document.getElementById("commentSubmit");

  function api(path, options) {
    options = options || {};
    options.headers = Object.assign({ "content-type": "application/json" }, options.headers || {});
    if (state.token) options.headers.authorization = "Bearer " + state.token;
    return fetch("/api/" + path, options).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, status: res.status, data: data };
      });
    });
  }

  function setUser(login, token) {
    state.login = login || "";
    state.token = token || "";
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(LOGIN_KEY, login);
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(LOGIN_KEY);
    }
    renderUser();
  }

  function renderUser() {
    if (state.login) {
      authBtn.textContent = state.login;
      authBtn.classList.add("is-in");
      authBtn.title = "Выйти";
    } else {
      authBtn.textContent = "Войти";
      authBtn.classList.remove("is-in");
      authBtn.title = "Вход и регистрация";
    }
    commentHint.textContent = state.login ? "Вы вошли как " + state.login : "Войдите, чтобы комментировать";
    commentForm.classList.toggle("is-locked", !state.login);
  }

  function openModal(el) {
    el.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal(el) {
    el.hidden = true;
    if (authModal.hidden && detailsModal.hidden) document.body.classList.remove("modal-open");
  }

  document.querySelectorAll(".modal [data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      closeModal(btn.closest(".modal"));
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal").forEach(function (m) {
        if (!m.hidden) closeModal(m);
      });
    }
  });

  authBtn.addEventListener("click", function () {
    if (state.login) {
      if (confirm("Выйти из аккаунта " + state.login + "?")) {
        api("logout", { method: "POST" }).catch(function () {});
        setUser("", "");
      }
      return;
    }
    openAuth("login");
  });

  function openAuth(mode) {
    authMode = mode;
    authTitle.textContent = mode === "register" ? "Регистрация" : "Вход";
    authSubmit.textContent = mode === "register" ? "Зарегистрироваться" : "Войти";
    authError.textContent = "";
    authPass.value = "";
    authPass.autocomplete = mode === "register" ? "new-password" : "current-password";
    authTabs.forEach(function (tab) {
      tab.classList.toggle("is-active", tab.dataset.mode === mode);
    });
    openModal(authModal);
    setTimeout(function () { authLogin.focus(); }, 30);
  }

  authTabs.forEach(function (tab) {
    tab.addEventListener("click", function () { openAuth(tab.dataset.mode); });
  });

  authForm.addEventListener("submit", function (e) {
    e.preventDefault();
    authError.textContent = "";
    authSubmit.disabled = true;
    var payload = { login: authLogin.value.trim(), password: authPass.value };
    api(authMode, { method: "POST", body: JSON.stringify(payload) })
      .then(function (r) {
        if (!r.ok) {
          authError.textContent = r.data.error || "Не получилось. Попробуйте ещё раз.";
          return;
        }
        setUser(r.data.login, r.data.token);
        closeModal(authModal);
        if (currentSlug) loadComments(currentSlug);
      })
      .catch(function () {
        authError.textContent = "Сеть недоступна. Попробуйте позже.";
      })
      .then(function () { authSubmit.disabled = false; });
  });

  function slugFor(card) {
    if (card.dataset.slug) return card.dataset.slug;
    var link = card.querySelector('a[href^="downloads/"]');
    if (link) {
      return link.getAttribute("href").split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
    }
    var h = card.querySelector("h3");
    return (h ? h.textContent : "program").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll("#grid .card"));
  var counts = {};

  cards.forEach(function (card, index) {
    var slug = slugFor(card);
    card.dataset.slug = slug;
    var actions = document.createElement("div");
    actions.className = "card-actions";
    actions.innerHTML =
      '<button class="mini-btn" type="button" data-more>Подробнее</button>' +
      '<button class="mini-btn" type="button" data-comments>Комментарии <span class="mini-count" data-count>' +
      (counts[slug] || 0) + "</span></button>";
    card.querySelector(".card-body").appendChild(actions);

    actions.querySelector("[data-more]").addEventListener("click", function () {
      openDetails(card, false);
    });
    actions.querySelector("[data-comments]").addEventListener("click", function () {
      openDetails(card, true);
    });
  });

  var activeLang = localStorage.getItem(LANG_KEY);
  if (activeLang) applyLang(activeLang);

  api("counts?slugs=" + encodeURIComponent(cards.map(function (c) { return c.dataset.slug; }).join(",")))
    .then(function (r) {
      if (!r.ok || !r.data.counts) return;
      Object.keys(r.data.counts).forEach(function (slug) {
        var el = document.querySelector('[data-slug="' + slug + '"] [data-count]');
        if (el) el.textContent = r.data.counts[slug];
      });
    })
    .catch(function () {});

  function loadVt(slug) {
    vtStatus.textContent = "Проверяем файл…";
    vtStatus.className = "vt-status";
    vtProgress.hidden = false;
    var pct = 6;
    vtBar.style.width = pct + "%";
    var timer = setInterval(function () {
      if (pct < 90) {
        pct = Math.min(90, pct + Math.random() * 14);
        vtBar.style.width = pct + "%";
      }
    }, 200);
    function finish() {
      clearInterval(timer);
      vtProgress.hidden = false;
      vtBar.style.width = "100%";
    }
    var hash = hashMap ? hashMap[currentSlug] : null;
    if (!hash) {
      finish();
      vtStatus.textContent = "Для этого файла нет хеша — проверьте по кнопке ниже.";
      return;
    }
    fetch(WORKER + "/vt?hash=" + hash, { cache: "no-store" })
      .then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, data: data }; });
      })
      .then(function (r) {
        finish();
        if (!r.ok) {
          vtStatus.textContent = "Статус сейчас недоступен — проверьте по кнопке ниже.";
          return;
        }
        var d = r.data;
        if (!d.known) {
          vtStatus.textContent = "Файл ещё не проверялся на VirusTotal — отправьте его на проверку по кнопке ниже.";
          return;
        }
        var s = d.stats || {};
        var total = 0;
        Object.keys(s).forEach(function (k) { total += s[k] || 0; });
        var bad = (s.malicious || 0) + (s.suspicious || 0);
        if (bad === 0) {
          vtStatus.textContent = "Чисто: 0 из " + total + " антивирусов нашли угрозы.";
          vtStatus.classList.add("is-clean");
        } else {
          vtStatus.textContent = bad + " из " + total + " антивирусов нашли угрозы — будьте осторожны.";
          vtStatus.classList.add("is-bad");
        }
      })
      .catch(function () {
        finish();
        vtStatus.textContent = "Статус сейчас недоступен — проверьте по кнопке ниже.";
      });
  }

  function openDetails(card, focusComments) {
    currentSlug = card.dataset.slug;
    var h = card.querySelector("h3");
    var badge = card.querySelector(".badge");
    var desc = card.querySelector(".desc");
    var meta = card.querySelector(".meta");
    var link = card.querySelector("a.btn");
    dTitle.textContent = h ? h.textContent.trim() : "";
    dBadge.textContent = badge ? badge.textContent.trim() : "Windows";
    dBadge.className = badge ? badge.className : "badge";
    dDesc.textContent = desc ? desc.textContent.trim() : "";
    dMeta.innerHTML = "";
    if (meta) {
      Array.prototype.forEach.call(meta.children, function (span) {
        var s = document.createElement("span");
        s.textContent = span.textContent;
        dMeta.appendChild(s);
      });
    }
    if (link) {
      dDownload.href = link.getAttribute("href");
      if (link.hasAttribute("download")) dDownload.setAttribute("download", "");
      else dDownload.removeAttribute("download");
      dDownload.textContent = link.textContent.trim() || "Скачать";
    }
    if (card.dataset.alt) {
      dAltLink.href = card.dataset.alt;
      dAltLink.textContent = card.dataset.altLabel || "Запасная ссылка";
      dAlt.hidden = false;
    } else {
      dAlt.hidden = true;
      dAltLink.removeAttribute("href");
    }
    var fileHash = hashMap ? hashMap[currentSlug] : null;
    if (fileHash) {
      dHash.textContent = fileHash;
      dVT.href = "https://www.virustotal.com/gui/file/" + fileHash;
      dHashBlock.hidden = false;
      loadVt(currentSlug);
    } else {
      dHashBlock.hidden = true;
    }
    commentsList.innerHTML = '<p class="comments-empty">Загрузка…</p>';
    openModal(detailsModal);
    loadComments(currentSlug);
    if (focusComments) {
      setTimeout(function () {
        document.getElementById("commentsBlock").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  function loadComments(slug) {
    api("comments?slug=" + encodeURIComponent(slug))
      .then(function (r) {
        commentsList.innerHTML = "";
        if (!r.ok) {
          commentsList.innerHTML = '<p class="comments-empty">Не удалось загрузить комментарии</p>';
          return;
        }
        var list = r.data.comments || [];
        commentsCount.textContent = list.length ? "(" + list.length + ")" : "";
        if (!list.length) {
          commentsList.innerHTML = '<p class="comments-empty">Пока никто не оставил комментарий. Будьте первым.</p>';
          return;
        }
        list.forEach(function (c) {
          var item = document.createElement("div");
          item.className = "comment";
          var head = document.createElement("div");
          head.className = "comment-head";
          var name = document.createElement("strong");
          name.textContent = c.login;
          var time = document.createElement("time");
          time.textContent = new Date(c.ts).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
          var text = document.createElement("p");
          text.className = "comment-text";
          text.textContent = c.text;
          head.appendChild(name);
          head.appendChild(time);
          item.appendChild(head);
          item.appendChild(text);
          commentsList.appendChild(item);
        });
      })
      .catch(function () {
        commentsList.innerHTML = '<p class="comments-empty">Сеть недоступна</p>';
      });
  }

  commentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!state.login) {
      openAuth("login");
      return;
    }
    var text = commentText.value.trim();
    if (!text) return;
    commentSubmit.disabled = true;
    api("comments", { method: "POST", body: JSON.stringify({ slug: currentSlug, text: text }) })
      .then(function (r) {
        if (!r.ok) {
          commentHint.textContent = r.data.error || "Не получилось отправить";
          return;
        }
        commentText.value = "";
        commentHint.textContent = "Вы вошли как " + state.login;
        loadComments(currentSlug);
        var el = document.querySelector('[data-slug="' + currentSlug + '"] [data-count]');
        if (el) el.textContent = (parseInt(el.textContent, 10) || 0) + 1;
      })
      .catch(function () {
        commentHint.textContent = "Сеть недоступна";
      })
      .then(function () { commentSubmit.disabled = false; });
  });

  if (state.token) {
    api("me").then(function (r) {
      if (r.ok) setUser(r.data.login, state.token);
      else setUser("", "");
    }).catch(function () { renderUser(); });
  } else {
    renderUser();
  }
})();




