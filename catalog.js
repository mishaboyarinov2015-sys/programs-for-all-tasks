(function () {
  "use strict";

  var ITEMS = [
    { n: "aria2", d: "Консольный загрузчик с докачкой и многопоточностью.", s: "2,4 МБ", f: "aria2.zip" },
    { n: "AutoHotkey", d: "Автоматизация Windows: горячие клавиши и макросы.", s: "3,7 МБ", f: "autohotkey.exe" },
    { n: "BCUninstaller", d: "Удаляет программы и остатки после них.", s: "9 МБ", f: "bcuninstaller.exe" },
    { n: "BleachBit", d: "Чистит диск от мусора и следов программ.", s: "14,4 МБ", f: "bleachbit.exe" },
    { n: "CopyQ", d: "Буфер обмена с историей и поиском.", s: "18,3 МБ", f: "copyq.exe" },
    { n: "CPU-Z", d: "Подробная информация о процессоре и железе.", s: "4,6 МБ", f: "cpuid-cpu-z.exe" },
    { n: "CrystalDiskInfo", d: "Здоровье дисков по данным S.M.A.R.T.", s: "5,9 МБ", f: "crystaldiskinfo.exe" },
    { n: "CrystalDiskMark", d: "Тест скорости чтения и записи диска.", s: "4,3 МБ", f: "crystaldiskmark.exe" },
    { n: "cURL", d: "Командная загрузка файлов и HTTP-запросы.", s: "8,3 МБ", f: "curl.zip" },
    { n: "Defraggler", d: "Дефрагментация диска.", s: "7,1 МБ", f: "defraggler.exe" },
    { n: "Display Driver Uninstaller", d: "Полное удаление драйверов видеокарты.", s: "1,7 МБ", f: "display-driver-uninstaller.exe" },
    { n: "Ditto", d: "История буфера обмена.", s: "5,5 МБ", f: "ditto.exe" },
    { n: "Double Commander", d: "Двухпанельный файловый менеджер.", s: "15,8 МБ", f: "double-commander.zip" },
    { n: "EarTrumpet", d: "Громкость для каждого приложения отдельно.", s: "2,1 МБ", f: "eartrumpet.msix" },
    { n: "FreeCommander XE", d: "Файловый менеджер с двумя панелями.", s: "17,7 МБ", f: "freecommander-xe.zip" },
    { n: "Launchy", d: "Быстрый запуск программ с клавиатуры.", s: "4,3 МБ", f: "launchy.exe" },
    { n: "LibreHardwareMonitor", d: "Датчики температур и вентиляторов.", s: "6,3 МБ", f: "librehardwaremonitor.zip" },
    { n: "Listary", d: "Мгновенный поиск файлов и папок.", s: "12,3 МБ", f: "listary.exe" },
    { n: "NanaZip", d: "Архиватор для Windows 11 в стиле 7-Zip.", s: "10,9 МБ", f: "nanazip.zip" },
    { n: "Notepad3", d: "Лёгкий блокнот с подсветкой синтаксиса.", s: "4,7 МБ", f: "notepad3.exe" },
    { n: "Open-Shell", d: "Классическое меню Пуск для Windows.", s: "9,5 МБ", f: "open-shell.exe" },
    { n: "PeaZip", d: "Архиватор с десятками форматов.", s: "10,9 МБ", f: "peazip.exe" },
    { n: "Prime95", d: "Стресс-тест процессора и памяти.", s: "8,4 МБ", f: "prime95.zip" },
    { n: "Fiddler Classic", d: "Отладка HTTP-трафика.", s: "4,6 МБ", f: "progress-telerik-fiddler-classic.exe" },
    { n: "PuTTY", d: "SSH и Telnet клиент.", s: "3,7 МБ", f: "putty.msi" },
    { n: "Rainmeter", d: "Виджеты и мониторинг на рабочем столе.", s: "2,5 МБ", f: "rainmeter.exe" },
    { n: "restic", d: "Резервные копии с шифрованием.", s: "13,3 МБ", f: "restic.zip" },
    { n: "Revo Uninstaller", d: "Удаление программ с чисткой хвостов.", s: "11,3 МБ", f: "revo-uninstaller.exe" },
    { n: "Rufus", d: "Запись загрузочных USB-флешек.", s: "1,9 МБ", f: "rufus.exe" },
    { n: "SharpKeys", d: "Переназначение клавиш Windows.", s: "0,2 МБ", f: "sharpkeys.zip" },
    { n: "smartmontools", d: "Диагностика дисков через smartctl.", s: "1,4 МБ", f: "smartmontools.exe" },
    { n: "SpaceSniffer", d: "Карта занятого места на диске.", s: "2,9 МБ", f: "spacesniffer.zip" },
    { n: "Syncthing", d: "Синхронизация файлов между устройствами.", s: "13,6 МБ", f: "syncthing.zip" },
    { n: "GPU-Z", d: "Информация о видеокарте.", s: "12,4 МБ", f: "techpowerup-gpu-z.exe" },
    { n: "TranslucentTB", d: "Прозрачная панель задач.", s: "4,1 МБ", f: "translucenttb.msix" },
    { n: "Ventoy", d: "Мультизагрузочная флешка без перезаписи.", s: "15,9 МБ", f: "ventoy.zip" },
    { n: "Wget", d: "Скачивание файлов и сайтов из консоли.", s: "8,2 МБ", f: "wget.exe" },
    { n: "WhoCrashed", d: "Разбор синих экранов и дампов.", s: "10,9 МБ", f: "whocrashed-home-edition.exe" },
    { n: "WinDirStat", d: "Карта диска по папкам и файлам.", s: "1,2 МБ", f: "windirstat.zip" },
    { n: "WinMerge", d: "Сравнение файлов и папок.", s: "17,9 МБ", f: "winmerge.exe" },
    { n: "WinRAR", d: "Архиватор RAR и ZIP.", s: "3,8 МБ", f: "winrar.exe" },
    { n: "WinSCP", d: "SFTP и FTP клиент с редактором.", s: "12,6 МБ", f: "winscp.exe" },
    { n: "Wise Disk Cleaner", d: "Очистка диска от мусора.", s: "8,6 МБ", f: "wise-disk-cleaner.exe" },
    { n: "Wise Registry Cleaner", d: "Чистка реестра Windows.", s: "10,7 МБ", f: "wise-registry-cleaner.exe" },
    { n: "Advanced IP Scanner", d: "Сканер устройств в локальной сети.", s: "20,1 МБ", u: "https://www.advanced-ip-scanner.com/" },
    { n: "Advanced SystemCare", d: "Оптимизация и ускорение Windows.", s: "58,3 МБ", u: "https://www.iobit.com/en/advancedsystemcarefree.php" },
    { n: "Angry IP Scanner", d: "Быстрый сканер IP-адресов и портов.", s: "24 МБ", u: "https://angryip.org/download/" },
    { n: "balenaEtcher", d: "Запись образов на SD-карты и USB.", s: "261,5 МБ", u: "https://etcher.balena.io/" },
    { n: "Czkawka", d: "Поиск дубликатов и больших файлов.", s: "84,7 МБ", u: "https://github.com/qarmin/czkawka/releases" },
    { n: "dupeGuru", d: "Поиск одинаковых файлов по содержимому.", s: "30,9 МБ", u: "https://dupeguru.voltaicideas.net/" },
    { n: "Duplicati", d: "Резервное копирование в облако.", s: "103 МБ", u: "https://github.com/duplicati/duplicati/releases" },
    { n: "Flow Launcher", d: "Лаунчер с поиском и плагинами.", s: "97,1 МБ", u: "https://github.com/Flow-Launcher/Flow.Launcher/releases" },
    { n: "HWiNFO", d: "Мониторинг всех датчиков ПК.", s: "20,3 МБ", u: "https://www.hwinfo.com/download/" },
    { n: "VLC media player", d: "Медиаплеер для любых форматов.", s: "56,9 МБ", u: "https://www.videolan.org/vlc/" },
    { n: "Meld", d: "Визуальное сравнение файлов и папок.", s: "29,9 МБ", u: "https://meldmerge.org/" },
    { n: "MiniTool Partition Wizard", d: "Работа с разделами диска.", s: "85,7 МБ", u: "https://www.minitool.com/partition-manager/" },
    { n: "MobaXterm", d: "Терминал SSH, X11 и туннели.", s: "43,6 МБ", u: "https://mobaxterm.mobatek.net/download.html" },
    { n: "mRemoteNG", d: "Менеджер удалённых подключений.", s: "41,6 МБ", u: "https://mremoteng.org/" },
    { n: "PowerToys", d: "Набор утилит Microsoft для Windows.", s: "308,9 МБ", u: "https://github.com/microsoft/PowerToys/releases" },
    { n: "Rclone", d: "Синхронизация с облачными хранилищами.", s: "30,7 МБ", u: "https://rclone.org/downloads/" },
    { n: "Recuva", d: "Восстановление удалённых файлов.", s: "24,5 МБ", u: "https://www.ccleaner.com/recuva" },
    { n: "Speccy", d: "Подробная информация о системе.", s: "20,5 МБ", u: "https://www.ccleaner.com/speccy" },
    { n: "TestDisk", d: "Восстановление разделов и файлов.", s: "28,9 МБ", u: "https://www.cgsecurity.org/wiki/TestDisk_Download" },
    { n: "Visual C++ Runtime", d: "Библиотеки Visual C++ для программ.", s: "47,9 МБ", u: "https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist" },
    { n: "Windows App Runtime", d: "Рантайм для современных приложений.", s: "119,7 МБ", u: "https://learn.microsoft.com/windows/apps/windows-app-sdk/downloads" },
    { n: "Wox", d: "Лаунчер в стиле Alfred.", s: "62,8 МБ", u: "https://github.com/Wox-launcher/Wox/releases" }
  ];

  var COLORS = ["blue", "amber", "violet", "teal", "cyan", "pink"];
  var ICON = '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="10" y="14" width="44" height="36" rx="5" stroke="currentColor" stroke-width="2.4"/><path d="M10 24h44" stroke="currentColor" stroke-width="2.4"/><path d="M20 36h10M20 42h6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="39" r="5" stroke="currentColor" stroke-width="2.4"/></svg>';

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var grid = document.getElementById("grid");
  if (!grid) return;

  var html = ITEMS.map(function (c, i) {
    var art = COLORS[i % COLORS.length];
    var slug = c.f ? c.f.replace(/\.[^.]+$/, "") : c.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    var link = c.f
      ? '<a class="btn" href="' + esc(c.f === "multitool-desktop.exe" ? "https://programs-for-all-tasks.netlify.app/downloads/multitool-desktop.exe" : "downloads/" + c.f) + '" download>' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Скачать</a>'
      : '<a class="btn" href="' + esc(c.u) + '" target="_blank" rel="noopener">' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4 11 13M8 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Официальный сайт</a>';
    return '<article class="card" data-slug="' + esc(slug) + '" data-search="' + esc((c.n + " " + c.d).toLowerCase()) + '">' +
      '<div class="card-art art-' + art + '">' + ICON + '</div>' +
      '<div class="card-body">' +
        '<div class="card-head"><h3>' + esc(c.n) + '</h3><span class="badge">Windows</span></div>' +
        '<p class="desc">' + esc(c.d) + '</p>' +
        '<div class="meta"><span>' + (c.f ? c.f.split(".").pop() : "сайт") + '</span><span>' + esc(c.s) + '</span><span>05.12.2026</span></div>' +
        link +
      '</div></article>';
  }).join("");

  grid.insertAdjacentHTML("beforeend", html);

  var STUBS = ["bypassing-roblox-window-size", "cs-mod", "cs2-window-size", "cs16-window-sizer", "roblox-fps-unlocker", "vozduhan-prank", "counter-strike-1-6", "multitool-desktop"];

  function slugOf(card) {
    if (card.dataset.slug) return card.dataset.slug;
    var a = card.querySelector('a[href^="downloads/"]');
    if (a) return a.getAttribute("href").split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
    var h = card.querySelector("h3");
    return (h ? h.textContent : "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function makeStub(art) {
    art.innerHTML = '<div class="fnf"><span>FILE NOT FOUND</span></div>';
    art.classList.add("art-stub");
  }

  Array.prototype.forEach.call(document.querySelectorAll("#grid .card"), function (card) {
    var slug = slugOf(card);
    card.dataset.slug = slug;
    var art = card.querySelector(".card-art");
    if (!art) return;
    if (STUBS.indexOf(slug) !== -1) {
      makeStub(art);
      return;
    }
    var old = art.querySelector("svg");
    if (old) old.style.display = "none";
    var src = "images/shots/" + slug + ".jpg";
    var bg = document.createElement("img");
    bg.className = "card-shot-bg";
    bg.alt = "";
    bg.loading = "lazy";
    bg.src = src;
    art.appendChild(bg);
    var shot = document.createElement("img");
    shot.className = "card-shot";
    shot.alt = "";
    shot.loading = "lazy";
    shot.src = src;
    shot.onerror = function () { makeStub(art); };
    art.appendChild(shot);
  });
})();

