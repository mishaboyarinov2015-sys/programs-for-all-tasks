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
    { n: "Wox", d: "Лаунчер в стиле Alfred.", s: "62,8 МБ", u: "https://github.com/Wox-launcher/Wox/releases" },
    { n: "Alacritty", d: "Быстрый терминал с аппаратным ускорением.", s: "1,8 МБ", f: "alacritty.zip" },
    { n: "Autoruns", d: "Все точки автозагрузки Windows в одном списке.", s: "3 МБ", f: "autoruns.zip" },
    { n: "AxCrypt", d: "Шифрование файлов одним кликом.", s: "17,1 МБ", f: "axcrypt.exe" },
    { n: "Caddy", d: "Веб-сервер с автоматическим HTTPS.", s: "17,5 МБ", f: "caddy.zip" },
    { n: "Chocolatey", d: "Пакетный менеджер для Windows.", s: "5,7 МБ", f: "chocolatey.zip" },
    { n: "Cygwin", d: "Unix-окружение внутри Windows.", s: "1,5 МБ", f: "cygwin.exe" },
    { n: "DB Browser for SQLite", d: "Просмотр и редактирование баз SQLite.", s: "18 МБ", f: "db-browser-for-sqlite.zip" },
    { n: "Far Manager 3", d: "Файловый менеджер в духе Norton Commander.", s: "13,8 МБ", f: "far-manager-3.zip" },
    { n: "FastCopy", d: "Быстрое копирование файлов с проверкой.", s: "4,9 МБ", f: "fastcopy.exe" },
    { n: "FastStone Image Viewer", d: "Просмотр и обработка изображений.", s: "11,9 МБ", f: "faststone-image-viewer.exe" },
    { n: "Flameshot", d: "Скриншоты с аннотациями.", s: "17,6 МБ", f: "flameshot.zip" },
    { n: "foobar2000", d: "Лёгкий аудиоплеер с гибкими настройками.", s: "7,6 МБ", f: "foobar2000.exe" },
    { n: "Graphviz", d: "Визуализация графов и схем.", s: "7,7 МБ", f: "graphviz.exe" },
    { n: "Greenshot", d: "Скриншоты и быстрая разметка.", s: "3,8 МБ", f: "greenshot.exe" },
    { n: "HeidiSQL", d: "Клиент для MySQL, MariaDB и PostgreSQL.", s: "17,1 МБ", f: "heidisql.exe" },
    { n: "Helm", d: "Менеджер пакетов Kubernetes.", s: "19,9 МБ", f: "helm.zip" },
    { n: "IrfanView", d: "Быстрый просмотрщик изображений.", s: "4,3 МБ", f: "irfanview.exe" },
    { n: "jq", d: "Обработка JSON в командной строке.", s: "1 МБ", f: "jq.exe" },
    { n: "KeePassRDP", d: "Запуск RDP с паролями из KeePass.", s: "1,2 МБ", f: "keepassrdp.zip" },
    { n: "KeePass 1.43", d: "Хранилище паролей, классическая ветка 1.x.", s: "1,5 МБ", f: "keepass-1-43.msi" },
    { n: "KeePass 2.62", d: "Хранилище паролей с шифрованием.", s: "2,9 МБ", f: "keepass-2-62.msi" },
    { n: "LatencyMon", d: "Анализ задержек драйверов и DPC.", s: "3,6 МБ", f: "latencymon.exe" },
    { n: "MediaInfo", d: "Подробная информация о медиафайлах.", s: "15 МБ", f: "mediainfo.exe" },
    { n: "Mp3tag", d: "Редактирование тегов MP3 и других форматов.", s: "5,8 МБ", f: "mp3tag.exe" },
    { n: "MPC-BE", d: "Видеоплеер на базе Media Player Classic.", s: "19,3 МБ", f: "mpc-be.zip" },
    { n: "Neovim", d: "Редактор кода с поддержкой плагинов.", s: "11,2 МБ", f: "neovim.zip" },
    { n: "Notepad++", d: "Текстовый редактор с подсветкой синтаксиса.", s: "7,2 МБ", f: "notepad-plus-plus.zip" },
    { n: "NVCleanstall", d: "Установка драйверов NVIDIA без лишнего.", s: "3,8 МБ", f: "nvcleanstall.exe" },
    { n: "OpenVPN", d: "Клиент OpenVPN для защищённых соединений.", s: "4,6 МБ", f: "openvpn.zip" },
    { n: "Process Explorer", d: "Подробный монитор процессов Windows.", s: "3,7 МБ", f: "process-explorer.zip" },
    { n: "Process Monitor", d: "Мониторинг файлов, реестра и процессов.", s: "3,1 МБ", f: "process-monitor.zip" },
    { n: "Ruby 3.3", d: "Язык программирования Ruby.", s: "17,1 МБ", f: "ruby-3-3.exe" },
    { n: "Rustup", d: "Установщик и менеджер toolchain Rust.", s: "12,2 МБ", f: "rustup.exe" },
    { n: "SumatraPDF", d: "Лёгкий просмотрщик PDF и книг.", s: "10,6 МБ", f: "sumatrapdf.exe" },
    { n: "TCPView", d: "Список сетевых соединений в реальном времени.", s: "1,5 МБ", f: "tcpview.zip" },
    { n: "TeraCopy", d: "Копирование файлов с проверкой целостности.", s: "14,7 МБ", f: "teracopy.exe" },
    { n: "TigerVNC", d: "VNC-клиент и сервер для удалённого доступа.", s: "4,4 МБ", f: "tigervnc.exe" },
    { n: "TightVNC", d: "Лёгкий VNC для удалённого рабочего стола.", s: "1,9 МБ", f: "tightvnc.zip" },
    { n: "WireGuard", d: "Современный VPN-клиент.", s: "2,8 МБ", f: "wireguard.zip" },
    { n: "Wise Program Uninstaller", d: "Удаление программ и остатков.", s: "10,6 МБ", f: "wise-program-uninstaller.exe" },
    { n: "Yarn", d: "Пакетный менеджер для JavaScript.", s: "1,3 МБ", f: "yarn.zip" },
    { n: "Google Cloud CLI", d: "Консольный инструмент Google Cloud: Compute, Storage и Kubernetes.", s: "0,3 МБ", f: "gcloud-sdk.exe" },
    { n: "hyperfine", d: "Замер скорости команд в консоли с прогретым кэшем.", s: "0,6 МБ", f: "hyperfine.zip" },
    { n: "RAMMap", d: "Карта физической памяти Windows от Sysinternals.", s: "0,7 МБ", f: "rammap.zip" },
    { n: "Handle", d: "Показывает, какой процесс держит файл или папку.", s: "0,7 МБ", f: "handle.zip" },
    { n: "Nilesoft Shell", d: "Настройка контекстного меню Проводника Windows.", s: "0,8 МБ", f: "nilesoft-shell.zip" },
    { n: "iPerf3", d: "Измерение пропускной способности сети между устройствами.", s: "1,2 МБ", f: "iperf3.zip" },
    { n: "MilkyTracker", d: "Трекер для создания музыки в форматах MOD и XM.", s: "1,3 МБ", f: "milkytracker.zip" },
    { n: "WinFsp", d: "Файловая система в пользовательском режиме для Windows.", s: "1,4 МБ", f: "winfsp.zip" },
    { n: "fd", d: "Быстрый поиск файлов из консоли с простым синтаксисом.", s: "1,5 МБ", f: "fd.zip" },
    { n: "ripgrep", d: "Молниеносный поиск по тексту в файлах.", s: "1,7 МБ", f: "ripgrep.zip" },
    { n: "fzf", d: "Нечёткий поиск в консоли: файлы, история, команды.", s: "2 МБ", f: "fzf.zip" },
    { n: "MultiPar", d: "Защита файлов от повреждений через контрольные суммы PAR2.", s: "2,3 МБ", f: "multipar.exe" },
    { n: "Sysmon", d: "Мониторинг процессов, сети и изменений системы.", s: "2,8 МБ", f: "sysmon.zip" },
    { n: "bat", d: "Просмотр файлов в консоли с подсветкой синтаксиса.", s: "3,5 МБ", f: "bat.zip" },
    { n: "Windows Firewall Control", d: "Управление брандмауэром Windows в пару кликов.", s: "3,5 МБ", f: "windows-firewall-control.exe" },
    { n: "HWMonitor", d: "Температуры, вольтажи и обороты вентиляторов.", s: "3,5 МБ", f: "hwmonitor.exe" },
    { n: "JPEGView", d: "Быстрый просмотрщик изображений с минимальным интерфейсом.", s: "4,2 МБ", f: "jpegview.zip" },
    { n: "micro", d: "Консольный текстовый редактор с привычными клавишами.", s: "4,9 МБ", f: "micro.zip" },
    { n: "TagScanner", d: "Редактирование тегов и обложек в аудиофайлах.", s: "5 МБ", f: "tagscanner.exe" },
    { n: "delta", d: "Просмотр diff с подсветкой в консоли.", s: "5,2 МБ", f: "delta.zip" },
    { n: "lazygit", d: "Git в консоли: коммиты, ветки и конфликты без заучивания команд.", s: "7,4 МБ", f: "lazygit.zip" },
    { n: "VMMap", d: "Карта виртуальной памяти процесса от Sysinternals.", s: "7,6 МБ", f: "vmmap.zip" },
    { n: "Honeyview", d: "Лёгкий просмотрщик изображений и комиксов.", s: "7,7 МБ", f: "honeyview.exe" },
    { n: "Eraser", d: "Безвозвратное удаление файлов с диска.", s: "8,5 МБ", f: "eraser.exe" },
    { n: "ReNamer", d: "Массовое переименование файлов по правилам.", s: "8,5 МБ", f: "renamer.exe" },
    { n: "SolveSpace", d: "Параметрический CAD для чертежей и 3D-деталей.", s: "9,1 МБ", f: "solvespace.exe" },
    { n: "Vim", d: "Классический консольный редактор текста.", s: "11,8 МБ", f: "vim.exe" },
    { n: "Hamachi", d: "Частная сеть между компьютерами через интернет.", s: "12,2 МБ", f: "hamachi.zip" },
    { n: "GitHub CLI", d: "Управление GitHub из консоли: PR, issues и релизы.", s: "14,5 МБ", f: "github-cli.zip" },
    { n: "Smart Defrag", d: "Дефрагментация и оптимизация диска.", s: "15,9 МБ", f: "smart-defrag.exe" },
    { n: "AWS Command Line Interface", d: "Командная строка для управления сервисами Amazon Web Services из терминала.", s: "51,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "aws-cli", fmt: "zip", pth: "/AWS.Command.Line.Interface_2.43.3_User_X64_wix_en-US.zip" },
    { n: "AnyTXT Searcher", d: "Мгновенный полнотекстовый поиск по содержимому документов на диске.", s: "57,3 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "anytxt-searcher", fmt: "exe", pth: "/AnyTXT.Searcher_1.3.2477_Machine_X64_inno_en-US.exe" },
    { n: "Beekeeper Studio", d: "Клиент для SQL-баз с удобным редактором запросов и таблицами.", s: "269,3 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "beekeeper-studio", fmt: "exe", pth: "/Beekeeper.Studio_6.3.5_User_X64_nullsoft_en-US.exe" },
    { n: "Brave", d: "Браузер с блокировкой рекламы и трекеров по умолчанию.", s: "165,6 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "brave", fmt: "exe", pth: "/Brave_158.1.100.62_User_X64_exe_en-US.exe" },
    { n: "Bun", d: "Быстрая среда выполнения JavaScript со встроенным пакетным менеджером.", s: "51,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "bun", fmt: "zip", pth: "/Bun_1.4.5_X64_portable_en-US.zip" },
    { n: "Charles Proxy", d: "Перехват и разбор HTTP и HTTPS-трафика для отладки.", s: "78,8 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "charles-proxy", fmt: "zip", pth: "/Charles.Proxy_5.2.3.1_X64_msix_en-US.zip" },
    { n: "ClamWin Free Antivirus", d: "Бесплатный антивирус с открытым кодом и проверкой по расписанию.", s: "225,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "clamwin", fmt: "exe", pth: "/ClamWin.Free.Antivirus_0.103.2.1_X86_inno_en-US.exe" },
    { n: "Code::Blocks", d: "Лёгкая среда разработки на C и C++ с поддержкой разных компиляторов.", s: "49,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "code-blocks", fmt: "exe", pth: "/Code__Blocks_25.03_User_X64_nullsoft_en-US.exe" },
    { n: "FocusWriter", d: "Текстовый редактор на весь экран без отвлекающих панелей.", s: "52,7 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "focuswriter", fmt: "exe", pth: "/FocusWriter_1.9.1_Machine_X64_nullsoft_en-US.exe" },
    { n: "Git Extensions", d: "Графический клиент Git для Windows с интеграцией в Проводник.", s: "24,3 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "git-extensions", fmt: "zip", pth: "/Git.Extensions_7.2.1.7_Machine_X64_wix_en-US.zip" },
    { n: "GitKraken", d: "Визуальный клиент Git с графом истории и работой с GitHub.", s: "392,3 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "gitkraken", fmt: "exe", pth: "/GitKraken_12.6.1_User_X64_exe_en-US.exe" },
    { n: "Google Chrome", d: "Браузер Google с синхронизацией и расширениями.", s: "160,5 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "google-chrome", fmt: "zip", pth: "/Google.Chrome_158.0.8127.108_Machine_X64_wix_en-US.zip" },
    { n: "Jellyfin Media Player", d: "Клиент для домашнего медиасервера Jellyfin.", s: "149,1 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "jellyfin-media-player", fmt: "exe", pth: "/Jellyfin.Media.Player_1.12.0_Machine_X64_burn_en-US.exe" },
    { n: "Julia", d: "Язык программирования для научных вычислений и анализа данных.", s: "162,8 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "julia", fmt: "exe", pth: "/Julia_1.13.4_User_X64_inno_en-US.exe" },
    { n: "Minikube (Kubernetes)", d: "Локальный кластер Kubernetes в одну команду.", s: "51,8 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "minikube", fmt: "exe", pth: "/Kubernetes.-.Minikube.-.A.Local.Kubernetes.Development.Environment_1.39.0_Machine_X64_nullsoft_en-US.exe" },
    { n: "Lens", d: "Среда управления кластерами Kubernetes с наглядным интерфейсом.", s: "235,1 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "lens", fmt: "exe", pth: "/Lens_2026.11.261430-latest_User_X64_nullsoft_en-US.exe" },
    { n: "LibreWolf", d: "Приватный браузер на базе Firefox без телеметрии.", s: "168,2 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "librewolf", fmt: "exe", pth: "/LibreWolf_161.0-1_Machine_X64_nullsoft_en-US.exe" },
    { n: "Lively Wallpaper", d: "Живые обои и видео на рабочем столе Windows.", s: "208 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "lively-wallpaper", fmt: "exe", pth: "/Lively.Wallpaper_2.2.1.0_Machine_X64_inno_en-US.exe" },
    { n: "Microsoft Azure CLI", d: "Командная строка для управления ресурсами Microsoft Azure.", s: "65,6 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "azure-cli", fmt: "zip", pth: "/Microsoft.Azure.CLI_2.94.0_Machine_X64_wix_en-US.zip" },
    { n: "Miniconda", d: "Минимальная сборка Python с менеджером пакетов conda.", s: "155 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "miniconda", fmt: "exe", pth: "/Miniconda3_py314_26.9.4-1_User_X64_nullsoft_en-US.exe" },
    { n: "Mozilla Firefox", d: "Браузер Firefox с русским и английским интерфейсом.", s: "92 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "mozilla-firefox", fmt: "exe", pth: "/Mozilla.Firefox.en-US._161.0.1_Machine_X64_nullsoft_ru-RU.exe" },
    { n: "MyPaint", d: "Рисование кистями для набросков и иллюстраций.", s: "37 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "mypaint", fmt: "exe", pth: "/MyPaint_2.0.1.g478280f2-1_Machine_X64_nullsoft_en-US.exe" },
    { n: "Natron", d: "Композитинг и моушн-графика с нодовым редактором.", s: "187,3 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "natron", fmt: "zip", pth: "/Natron_2.5.0_User_X64_inno_en-US.zip" },
    { n: "OpenMPT", d: "Трекер для создания музыки из сэмплов.", s: "21 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "openmpt", fmt: "exe", pth: "/OpenMPT_1.32.12.00_User_X64_inno_en-US.exe" },
    { n: "Opera", d: "Браузер со встроенным VPN и блокировщиком рекламы.", s: "138,7 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "opera", fmt: "exe", pth: "/Opera.Stable_141.0.6089.55_User_X64_exe_en-US.exe" },
    { n: "OrcaSlicer", d: "Слайсер для 3D-печати с профилями популярных принтеров.", s: "152 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "orcaslicer", fmt: "exe", pth: "/OrcaSlicer_2.5.3_Machine_X64_nullsoft_en-US.exe" },
    { n: "Pandoc", d: "Конвертация документов между десятками текстовых форматов.", s: "40,4 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "pandoc", fmt: "zip", pth: "/Pandoc_3.14_User_X64_wix_en-US.zip" },
    { n: "Pidgin", d: "Мультипротокольный мессенджер для XMPP, IRC и других сетей.", s: "30,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "pidgin", fmt: "exe", pth: "/Pidgin_2.14.14_Machine_X86_nullsoft_en-US.exe" },
    { n: "Pinta", d: "Простой редактор изображений для быстрых правок и рисунков.", s: "57,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "pinta", fmt: "exe", pth: "/Pinta_3.1.2_User_X64_inno_en-US.exe" },
    { n: "Podman Desktop", d: "Контейнеры и Kubernetes на рабочем столе без Docker Desktop.", s: "158,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "podman-desktop", fmt: "exe", pth: "/Podman.Desktop_1.31.0_Machine_X64_nullsoft_en-US.exe" },
    { n: "Pulumi", d: "Инфраструктура как код на привычных языках программирования.", s: "97,1 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "pulumi", fmt: "zip", pth: "/Pulumi_3.279.0_X64_wix_en-US.zip" },
    { n: "Simplenote", d: "Простые заметки с синхронизацией между устройствами.", s: "103 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "simplenote", fmt: "exe", pth: "/Simplenote_2.24.0_User_X64_nullsoft_en-US.exe" },
    { n: "Standard Notes", d: "Заметки с шифрованием данных на устройстве.", s: "117,6 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "standard-notes", fmt: "exe", pth: "/Standard.Notes_3.202.0_X64_nullsoft_en-US.exe" },
    { n: "Synfig Studio", d: "2D-анимация с векторной графикой и готовыми шаблонами.", s: "106,2 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "synfig-studio", fmt: "exe", pth: "/Synfig.Studio_1.5.3_Machine_X64_nullsoft_en-US.exe" },
    { n: "Vivaldi", d: "Настраиваемый браузер с боковой панелью и стеком вкладок.", s: "152,8 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "vivaldi", fmt: "exe", pth: "/Vivaldi_8.3.4191.52_User_X64_exe_en-US.exe" },
    { n: "WPS Office", d: "Офисный пакет, совместимый с форматами Microsoft Office.", s: "254,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "wps-office", fmt: "exe", pth: "/WPS.Office_12.2.0.23196_User_X86_exe_en-US.exe" },
    { n: "Wise Care 365", d: "Очистка и ускорение Windows в одном окне.", s: "16,6 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "wise-care-365", fmt: "exe", pth: "/Wise.Care.365_7.2.8_Machine_X86_inno_en-US.exe" },
    { n: "XMedia Recode", d: "Конвертер видео и аудио с пресетами для устройств.", s: "22,6 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "xmedia-recode", fmt: "exe", pth: "/XMedia.Recode_3.6.4.2_Machine_X64_inno_en-US.exe" },
    { n: "Zettlr", d: "Редактор Markdown для научных статей и заметок.", s: "158,5 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "zettlr", fmt: "exe", pth: "/Zettlr_4.11.0_User_X64_nullsoft_en-US.exe" },
    { n: "ZoomIt", d: "Зум и рисование на экране во время презентаций.", s: "242 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "zoomin", fmt: "zip", pth: "/ZoomIt_12.31_X64_portable_en-US.zip" },
    { n: "mitmproxy", d: "Перехват и правка HTTPS-трафика через консоль и веб-интерфейс.", s: "56,2 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "mitmproxy", fmt: "exe", pth: "/mitmproxy_12.3.1_X64_exe_en-US.exe" },
    { n: "nomacs", d: "Быстрый просмотрщик изображений с простыми правками.", s: "44,8 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "nomacs", fmt: "zip", pth: "/nomacs.-.Image.Lounge_3.22.5_Machine_X64_wix_en-US.zip" },
    { n: "qView", d: "Минималистичный просмотрщик фото без лишнего интерфейса.", s: "23,9 МБ", c: "https://disk.yandex.ru/d/OtRUyqVAQEPKBw", sl: "qview", fmt: "exe", pth: "/qView_7.1_User_X64_inno_en-US.exe" },
    { n: "LMMS", d: "Бесплатная студия для создания музыки: пианино-ролл, сэмплер и синтезаторы.", s: "35,1 МБ", f: "lmms.exe" }
  ];

  var RELEASE = "https://github.com/programs-for-all-tasks/programs-for-all-tasks/releases/download/v-cloud/";
  var COLORS = ["blue", "amber", "violet", "teal", "cyan", "pink"];
  var ICON = '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="10" y="14" width="44" height="36" rx="5" stroke="currentColor" stroke-width="2.4"/><path d="M10 24h44" stroke="currentColor" stroke-width="2.4"/><path d="M20 36h10M20 42h6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="39" r="5" stroke="currentColor" stroke-width="2.4"/></svg>';

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var grid = document.getElementById("grid");
  if (!grid) return;

  var html = ITEMS.map(function (c, i) {
    var art = COLORS[i % COLORS.length];
    var slug = c.sl ? c.sl : (c.f ? c.f.replace(/\.[^.]+$/, "") : c.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
    var link = c.c
      ? '<a class="btn" href="' + esc(RELEASE + encodeURIComponent(String(c.pth || "").replace(/^\//, ""))) + '" target="_blank" rel="noopener" data-cloud="file">' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Скачать с Яндекс.Диска</a>'
      : c.f
      ? '<a class="btn" href="' + esc(c.f === "multitool-desktop.exe" ? "https://programs-for-all-tasks.netlify.app/downloads/multitool-desktop.exe" : "downloads/" + c.f) + '" download>' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Скачать</a>'
      : '<a class="btn" href="' + esc(c.u) + '" target="_blank" rel="noopener">' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4 11 13M8 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Официальный сайт</a>';
    return '<article class="card" data-slug="' + esc(slug) + '" data-search="' + esc((c.n + " " + c.d).toLowerCase()) + '">' +
      '<div class="card-art art-' + art + '">' + ICON + '</div>' +
      '<div class="card-body">' +
        '<div class="card-head"><h3>' + esc(c.n) + '</h3><span class="badge">Windows</span></div>' +
        '<p class="desc">' + esc(c.d) + '</p>' +
        '<div class="meta"><span>' + (c.fmt || (c.f ? c.f.split(".").pop() : "сайт")) + '</span><span>' + esc(c.s) + '</span><span>06.12.2026</span></div>' +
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
    if (true) {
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




  