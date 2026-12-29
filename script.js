/* ==========================================================================
   芯跳 ChipBeat · Graphite 重设计 · 交互脚本
   1. 双语切换（默认中文，localStorage 记忆，html lang 同步）
   2. 演示框 12 张截图 Tab（点击 / 键盘 / 功能卡直达）
   3. 移动端导航
   4. 原图 Lightbox
   5. SHA-256 与 PowerShell 命令复制
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "chipbeat-graphite-lang";
  var docEl = document.documentElement;
  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     English copy
     ------------------------------------------------------------------ */
  var EN = {
    "skip": "Skip to main content",
    "ann.text": "v1.0.8 is out — drag-resizing is smooth now, with no lag and no crashes",
    "hotfix.ann": "On v1.0.3 or earlier and in-app update fails? Please upgrade with the installer",
    "hotfix.annShort": "v1.0.3 or earlier can't update in-app? Use the installer",
    "hotfix.jump": "See how to fix",
    "hotfix.jumpShort": "How to fix",
    "hotfix.closeAria": "Dismiss update notice",
    "hotfix.title": "Using v1.0.3 or earlier? Download to update",
    "hotfix.body": "Older versions (v1.0.3 and earlier, including the v1.0.2 installer) can't complete updates inside the app. Download the v1.0.8 installer and run it directly over your current version — no need to uninstall first, and your settings will be kept. If you don't update right now, your current version will keep working normally. If this site won't open, use the mirror at rafaelsu8.github.io/chipbeat instead.",
    "hotfix.cta": "Download the v1.0.8 installer",
    "hotfix.note": "Direct download, no VPN needed",
    "ann.link": "Read the changelog",
    "ann.closeAria": "Dismiss announcement",

    "brand.name": "ChipBeat",
    "brand.aria": "ChipBeat",

    "nav.primaryAria": "Primary",
    "nav.features": "Features",
    "nav.demo": "Screens",
    "nav.download": "Download",
    "nav.changelog": "Changelog",
    "nav.faq": "FAQ",
    "nav.clipbeat": "ClipBeat",
    "nav.langAria": "Switch language",
    "nav.menuToggleAria": "Toggle navigation menu",
    "nav.menuAria": "Mobile navigation",

    "cta.getWindows": "Get for Windows",
    "hero.line1": "Every heartbeat",
    "hero.line2": "of your hardware.",
    "hero.sub": "A lightweight, quiet hardware monitor for Windows. CPU and GPU temperatures and power, fans and sensors, display details, and storage health—the whole machine in one window. Fully local, zero telemetry.",
    "hero.ctaSecondary": "Explore features",
    "hero.meta": "Installer or portable · No account · Fully local",
    "hero.graphicAria": "A glowing heartbeat waveform passing through the ChipBeat one-stroke C mark",

    "demo.aria": "ChipBeat interface preview viewer",
    "demo.label": "Interface previews",
    "demo.source": "v1.0.8 · Interface preview",
    "demo.zoomAria": "Enlarge the current interface preview",
    "demo.zoomLabel": "View full size",
    "demo.tablistAria": "Switch between 12 interface previews",

    "shot.overview.tab": "Overview",
    "shot.cpu.tab": "CPU",
    "shot.gpu.tab": "GPU",
    "shot.display.tab": "Display",
    "shot.memory.tab": "Memory",
    "shot.storage.tab": "Storage",
    "shot.network.tab": "Network",
    "shot.processes.tab": "Processes",
    "shot.sensors.tab": "Sensors",
    "shot.alerts.tab": "Alerts",
    "shot.system.tab": "System",
    "shot.tray.tab": "Tray & overlays",

    "proof.aria": "Real numbers and recent highlights",
    "proof.eyebrow": "Real numbers · v1.0.8",
    "metric.pages.label": "Functional pages",
    "metric.pages.sub": "Overview to system",
    "metric.themes.label": "Theme modes",
    "metric.themes.sub": "Light · dark · system",
    "metric.alerts.label": "Alert rules",
    "metric.alerts.sub": "Threshold · duration · cooldown",
    "metric.telemetry.label": "Telemetry",
    "metric.telemetry.sub": "Local only · nothing uploaded",

    "new.title": "Recent highlights",
    "new1.title": "Smooth dragging and resizing",
    "new1.text": "Move the window or drag its edges to resize, and it stays smooth with no stutter, catching up the moment you let go. We've also fixed the occasional crash, so ChipBeat feels steadier day to day.",
    "new2.title": "Easier DNS changes and speed tests",
    "new2.text": "Change your DNS right away, with no checkup needed first. If anything gets skipped, ChipBeat tells you why. And in the speed test results table, just click a row to select it.",
    "new3.title": "Safer file migration",
    "new3.text": "If antivirus software blocks a file during migration, ChipBeat pauses and asks what you'd like to do. If a file doesn't check out, the original is never deleted, and anything skipped shows up in a clear list.",

    "features.eyebrow": "Core capabilities · 8 modules",
    "features.title": "Hardware, displays, and storage in one view",
    "features.desc": "From CPU and GPU temperatures to fans, sensors, display details, process management, storage health, and in-app updates—every page shares the same light, dark, or system-following theme, with Chinese/English UI and an 880×600 minimum window.",

    "f1.eyebrow": "Thermals & power",
    "f1.title": "CPU and GPU temperatures and power",
    "f1.desc": "Real-time temperatures, power, and clocks for your CPU and multiple GPUs—find the load bottleneck at a glance.",
    "f1.b1": "Per-core clocks, package power, and a thermal trip self-test",
    "f1.b2": "Multi-GPU support with PCI vendor mapping (GALAX, ASUS, MSI, and more)",
    "f1.b3": "<code>1m</code>–<code>7d</code> trends (including <code>15m</code>) with peak markers for three metrics",
    "f1.link": "View the CPU interface preview",

    "f2.eyebrow": "Displays & diagnostics",
    "f2.title": "Display settings and a multi-screen toolbox",
    "f2.desc": "Info, display settings, and screen tools—every display task in one place.",
    "f2.b1": "Hot-plug handling plus EDID / HDR / ICC reading",
    "f2.b2": "Primary display, display modes, saved topologies, and 15-second rollback",
    "f2.b3": "Full-screen dead-pixel / grayscale / ghosting tests, DDC/CI brightness, and display numbering",
    "f2.link": "View the display interface preview",

    "f3.eyebrow": "Fans & sensors",
    "f3.title": "Fan speeds and the full sensor list",
    "f3.desc": "Every cooling and sensor reading, with category and keyword filters.",
    "f3.b1": "CPU / GPU / motherboard fan RPM with min / max records",
    "f3.b2": "Temperatures, power, voltage, current, and NVMe / SATA SMART health",
    "f3.link": "View the sensors interface preview",

    "f4.eyebrow": "Resources",
    "f4.title": "Memory, disk, and network in real time",
    "f4.desc": "Track memory, disks, and network traffic to find slowdowns fast.",
    "f4.b1": "Memory and swap usage with confirm-before-cleanup",
    "f4.b2": "Disk I/O, partition usage, and adapter throughput graphs",
    "f4.b3": "Gateway and custom-target latency / packet loss (Ping)",
    "f4.link": "View the overview interface preview",

    "f5.eyebrow": "Processes & startup",
    "f5.title": "Process management and startup items",
    "f5.desc": "Manage processes, connections, and startup entries without killing the wrong thing.",
    "f5.b1": "Parent / child process tree with search, plus a flat view",
    "f5.b2": "Linked TCP / UDP and startup entries; confirmation before ending a process",
    "f5.link": "View the processes interface preview",

    "f6.eyebrow": "Overlays & tray",
    "f6.title": "Mini window, tray, and OSD",
    "f6.desc": "Keep an eye on things from the desktop or tray—no need to switch back to the main window.",
    "f6.b1": "Left-click the tray icon to open, restore, and focus the main window",
    "f6.b2": "Cross-display dragging, edge clamping, and overlap avoidance for the mini window and OSD",
    "f6.b3": "Click-through (<code>Alt+Shift+M</code>) and custom layout metrics",
    "f6.link": "See the changelog",

    "f7.eyebrow": "Space & cleanup",
    "f7.title": "Storage analysis and safe cleanup",
    "f7.desc": "Scan large folders and reclaim space within a safe allowlist.",
    "f7.b1": "Browse size and share by folder level",
    "f7.b2": "Clean caches and redundant packages—recycle bin by default, protected folders excluded",
    "f7.link": "View the storage interface preview",

    "f8.eyebrow": "Updates",
    "f8.title": "Verified in-app updates",
    "f8.desc": "Quietly checks for new versions and verifies every byte before upgrading.",
    "f8.b1": "Check manually, remind later, or skip a specific version",
    "f8.b2": "HTTPS, byte-size, and SHA-256 checks with atomic rollback in <code>updater.exe</code>",
    "f8.link": "See how verification works",

    "util.title": "Also built in",
    "util.aria": "More built-in tools",
    "util.meta": "Included · ready out of the box",
    "util.1": "Threshold alert center with durations and cooldowns",
    "util.2": "Unlock Windows Ultimate Performance in one click",
    "util.3": "Export the hardware profile as a PNG",
    "util.4": "Redacted HTML / PDF / CSV diagnostic reports",
    "util.5": "Layout tuned down to an 880×600 window",
    "util.6": "Light, dark, and system themes; Chinese and English UI",

    "download.eyebrow": "Official release · SHA-256 verifiable",
    "download.title": "Download free",
    "download.desc": "The latest stable release is v1.0.8. Downloads here come from the Hong Kong mirror (reachable from mainland China), with GitHub Releases as a backup. All four published assets list SHA-256 checksums you can verify in PowerShell.",

    "dl.latest": "Latest Release · v1.0.8",
    "dl.os": "Windows 10 / 11 64-bit",
    "dl.free": "Free · installer or portable",
    "dl.title": "Get the official package",
    "dl.guide": "For a first install, download the installer <code>ChipBeat-Setup-v1.0.8.exe</code> and click through the setup wizard. Prefer to unzip and run? Take the full portable archive <code>ChipBeat-v1.0.8.zip</code> and extract everything to one folder. Existing users can still download <code>ChipBeat.exe</code> alone to overwrite their current build, or update in-app (dual-source since v1.0.4).",
    "dl.releases": "Open GitHub Releases",
    "dl.exeLink": "Upgrading an older install? Standalone ChipBeat.exe (23.2 MB)",
    "dl.sideAria": "Setup and driver loading",
    "dl.sideTitle": "Setup and driver loading",
    "dl.tip": "The installer walks you through setup—no manual extraction needed. If you choose the portable ZIP, keep all three files in the same folder. For the first launch, right-click and choose “Run as administrator” so the PawnIO temperature and fan driver can load. If SmartScreen warns you, see the <a href=\"#faq\">FAQ</a>.",
    "dl.bundleLabel": "Inside the portable ZIP",
    "dl.fileMain": "Main executable",
    "dl.fileDriver": "Official PawnIO installer",
    "dl.fileUpdater": "Standalone atomic updater",

    "verify.aria": "SHA-256 file integrity verification",
    "verify.title": "v1.0.8 file integrity (SHA-256)",
    "verify.badge": "4 official assets, publicly verifiable",
    "verify.installerSize": "37,326,583 bytes",
    "verify.zipSize": "35,303,417 bytes",
    "verify.exeSize": "24,377,046 bytes",
    "verify.sysSize": "14,544 bytes",
    "verify.updaterSize": "8,431,979 bytes",
    "verify.psLabel": "PowerShell verification command (installer shown):",
    "copy.copy": "Copy",
    "copy.cmd": "Copy command",

    "changelog.eyebrow": "Release history · v1.0.8 → v1.0.0 + pre-rename archive",
    "changelog.title": "Changelog",
    "changelog.desc": "The release history for v1.0.8, v1.0.7, v1.0.6, v1.0.5, v1.0.4, v1.0.3, v1.0.2, v1.0.1, and v1.0.0, plus the pre-rename v1.3.x archive. Full assets and notes live on GitHub Releases.",
    "changelog.latest": "Current stable",
    "changelog.details": "Release notes",
    "changelog.archiveTitle": "Pre-rename archive · v1.3.x",

    "rel.108.1": "<strong>Smoother resizing</strong>: dragging the window edges no longer lags; the view catches up the moment you let go.",

    "rel.108.2": "<strong>Resize crash fixed</strong>: fixed an occasional crash while drag-resizing the window.",

    "rel.107.1": "<strong>Startup list grows with the window</strong>: the bigger the window, the more startup items you can see at once.",

    "rel.107.2": "<strong>Settings button fixed</strong>: fixed the squashed button on the mini float click-through row in Settings.",

    "rel.107.3": "<strong>Change DNS without the checkup</strong>: pick a DNS server on the Network page and apply it directly. If anything could not be applied, the app tells you why instead of silently skipping it.",

    "rel.107.4": "<strong>Network button labels fixed</strong>: fixed clipped button text on the Network page; labels now display in full.",

    "rel.107.5": "<strong>Migration pauses when antivirus blocks files</strong>: ChipBeat now pauses and asks what to do instead of pushing through. Blocked or damaged files are never passed off as migrated, and your originals are never deleted.",

    "rel.107.6": "<strong>Overview buttons unified</strong>: the Customize and Export report buttons now share the same style and size.",

    "rel.106.1": "<strong>Smoother charts</strong>: more responsive performance charts on the overview page.",

    "rel.106.2": "<strong>Floating window fixed</strong>: fixed an extra floating window appearing when double-clicking the app icon again.",

    "rel.106.3": "<strong>Update fallback</strong>: if checking for updates fails, you can jump straight to the official website to download the latest version.",

    "rel.106.4": "<strong>Smaller download</strong>: much smaller installer size.",

    "rel.105.1": "<strong>Stutter fixes</strong>: fixes the lag in space analysis and when switching back to a page; page switches feel smooth again.",

    "rel.105.2": "<strong>Much faster cleanup</strong>: caches are deleted directly and space is freed immediately, instead of moving everything to the Recycle Bin in bulk. Progress uses a fixed total, the result bar stays until dismissed, and the cleanup scope is spelled out.",

    "rel.105.3": "<strong>Tray follows your theme</strong>: the right-click menu follows dark, light, or system theme, hover shows live data, unacknowledged alerts get a red dot, and click-through options appear only while an overlay is shown.",

    "rel.105.4": "<strong>Alert acknowledgement fixed</strong>: once all alerts are acknowledged, the tray red dot, the menu alert entry, and the sidebar red text all clear, while the alert center keeps the acknowledged records.",

    "rel.105.5": "<strong>Overlay menus fixed</strong>: double-click or right-click the mini window / OSD to really open the metric menu, Esc hides it when focused, and click-through no longer shows misleading hints.",

    "rel.105.6": "<strong>Follows the system by default</strong>: new installs follow the system light/dark setting; existing theme preferences are untouched.",

    "rel.104.1": "<strong>Storage, completed</strong>: space analysis (whole-drive dot map showing games / apps / downloads / caches, cross-drive detection of WeChat / QQ on D:), app management (installed-app list, post-uninstall leftover detection with opt-in cleanup, registry backup first, files to Recycle Bin), and a foolproof partition guide (pick one of four plans and get the exact number to type, one-click copy).",

    "rel.104.2": "<strong>Network speed test & diagnostics</strong>: connection quality and broadband speed labeled separately, DNS speed test and switching including custom servers, renew IP, flush DNS cache, automatic restore point before optimization with one-click undo; the speed test honestly labels direct vs proxied routes.",

    "rel.104.3": "<strong>Displays</strong>: inactive secondary screens now show their parameters; display settings apply via one Apply button with 15-second auto-rollback; improved high-refresh ghosting test.",

    "rel.104.4": "<strong>Refreshed UI</strong>: new dark palette, neutral grayscale selection states, card glow and subtle tilt, Jelly sliders everywhere, restyled dropdowns, rearranged overview charts, help & support dialog.",

    "rel.104.5": "<strong>Dual-source updates</strong>: in-app updates pick between GitHub and the Hong Kong mirror by latency with automatic failover; website downloads use the Hong Kong mirror. SHA-256 verification is unchanged.",

    "rel.104.6": "<strong>Real-device feedback fixes</strong>: alert page flicker, startup-item disable doing nothing, contradictory DNS switch hints, white frame on context menus, and more.",

    "rel.103.1": "<strong>Sensor driver migrates to PawnIO</strong>: switches to the Microsoft-signed PawnIO 2.2.0 read-only hardware driver instead of the WinRing0 <code>ChipBeat.sys</code> that security tools and anti-cheat often flag. In-place upgrades stop and delete the legacy <code>R0ChipBeat</code> service and leftover driver files automatically.",
    "rel.103.2": "<strong>Smooth migration with a safe fallback</strong>: after an in-app update, the driver guide offers to install PawnIO. Decline and the app runs in basic mode, falling back to WMI for CPU temperature or showing it as unavailable—never a fake 0°C / 0W. When PawnIO is installed, the full sensor set recovers in-process without a restart.",
    "rel.103.3": "<strong>Updates from Program Files raise a single UAC prompt</strong>: the install folder keeps the standard <code>Users(RX)</code> ACL, and a normal-privilege update elevates only <code>updater.exe</code> through UAC. Standard users never get write access to Program Files.",
    "rel.103.4": "<strong>D-variant pure-black icons everywhere</strong>: the app, taskbar, tray, desktop / Start-menu shortcuts, installer, and uninstaller all use the D-variant one-stroke C mark, with nine PE icon sizes embedded.",
    "rel.103.5": "<strong>Memory cleanup and DIMM card polish</strong>: the one-click memory result disappears after exactly 15 seconds, and physical DIMM card text is no longer truncated.",
    "rel.103.6": "<strong>Uninstall keeps PawnIO</strong>: PawnIO is a system-wide shared driver and stays installed by default when ChipBeat is removed. To remove it completely, uninstall PawnIO separately in Windows Settings › Apps.",

    "rel.102.1": "<strong>Left-click on the tray icon opens the main window</strong>: a left click on the notification-area icon opens, restores, and brings the main window to the front. The maximized (<code>zoomed</code>) state is remembered before hiding, a built-in <code>250ms</code> debounce makes double clicks idempotent, and the right-click menu keeps its original order and full feature set.",
    "rel.102.2": "<strong>New tri-state theme with live system sync</strong>: Settings gains a three-way control—Light / Dark / Follow system. A Win32 registry-based watcher (0% idle CPU) listens for Windows light/dark changes and updates the main window, DWM title bar, mini window, OSD, and settings/help dialogs instantly, with no restart.",
    "rel.102.3": "<strong>Pure-white light and pure-black dark themes</strong>: the light canvas is now pure white (<code>#ffffff</code> + <code>#fafafa</code> cards + <code>#f5f6f8</code> sidebar), and the dark canvas pure black (<code>#000000</code> + <code>#111111</code> cards + <code>#0a0a0a</code> sidebar). All 43 semantic colors and the hardware-profile PNG export were refreshed together, validated against a 60/60 WCAG AA contrast matrix.",
    "rel.102.4": "<strong>Lossless upgrades from older configs</strong>: existing <code>light</code> / <code>dark</code> preferences carry over untouched, and switching to Follow system with the same visual state causes no flash. The <code>ChipBeat.sys</code> driver and <code>updater.exe</code> are unchanged; users on <code>v1.0.0</code> / <code>v1.0.1</code> can upgrade in-app.",

    "rel.101.1": "<strong>New brand icon “One-Stroke ChipBeat C · Deep Navy Black” across every surface</strong>: replaces the pre-rename icon with a deep navy-black rounded square, a continuous white C, and an ice-cyan ECG pulse. Nine hand-tuned sizes (<code>16 / 20 / 24 / 32 / 40 / 48 / 64 / 128 / 256px</code>) cover the EXE resource, taskbar, tray, title bar, sidebar brand, and site logo / favicon.",
    "rel.101.2": "<strong>A visual refresh only—no behavior changes</strong>: the <code>ChipBeat.sys</code> sensor driver, standalone <code>updater.exe</code>, and all monitoring, multi-display, and redacted-export logic are unchanged; <code>v1.0.0</code> users can update in-app to <code>v1.0.1</code>.",

    "rel.100.1": "<strong>The new brand “芯跳 ChipBeat” launches</strong>: new Chinese/English identity and version numbering restarting at <code>v1.0.0</code>. The window title, sidebar brand, tray tooltips (which follow the app language), About page, diagnostic reports (HTML / PDF / CSV), and hardware-profile image all switch over; release files use space-free names <code>ChipBeat.exe</code>, <code>ChipBeat.sys</code>, and <code>ChipBeat-v1.0.0.zip</code>.",
    "rel.100.2": "<strong>Lossless upgrades and automatic migration</strong>: after an in-app update from <code>v1.3.x</code>, the first launch atomically renames the local executable and driver to <code>ChipBeat.exe</code> / <code>ChipBeat.sys</code>, updates shortcuts and the startup registry entry, and copies existing settings, the SQLite history database, and multi-display topology into <code>%APPDATA%\\ChipBeat\\</code> without deleting the old folder (automatic rollback on failure).",
    "rel.100.3": "<strong>Standalone version manifest and dynamic driver matching</strong>: starting with <code>v1.0.0</code>, the official <code>chipbeat-version.json</code> manifest enforces HTTPS + byte-size + SHA-256 checks, matches the <code>.sys</code> driver next to the running executable by name, and pairs with the new <code>updater.exe</code> for safe backups and atomic rollback.",
    "rel.100.4": "<strong>All core capabilities carry over</strong>: the three-tab display toolbox (info / settings / screen tools) with 15-second automatic rollback, PCI vendor mapping for GPU board partners, the <code>880×600</code> minimum-window layout, single-threaded LHM sampling, exit handle cleanup, and OSD / mini-window cross-display dragging with click-through all remain.",

    "rel.134.1": "<strong>Display settings and screen tools get a major upgrade</strong>: the Display page becomes three tabs—info / display settings / screen tools—adding primary-display switching, duplicate / extend / single-screen modes, saved and restorable extension topologies, resolution / custom resolution / orientation / scaling / text-size controls, interactive multi-display arrangement, and 15-second automatic rollback.",
    "rel.134.2": "<strong>GPU vendor detection and minimum-window layout</strong>: PCI subsystem vendor mapping (GALAX, ASUS, MSI, and more) now shows the board partner on the GPU page; the <code>880×600</code> layout now fits the overview time switch, CPU stress-test trip points, and the four-column storage analysis.",
    "rel.134.3": "<strong>Stability and crash fixes</strong>: resolves a fatal <code>Tcl_AsyncDelete</code> crash caused by cross-thread GC after power-plan refresh and settings dialogs; sampling now runs single-threaded on the LHM main thread, dialog and widget teardown is complete, and Tk handles are released recursively on exit, with a regression test for leftover handles.",
    "rel.134.4": "<strong>Real-mouse dragging for OSD and the mini window</strong>: removes the modal focus grab in Settings that swallowed mouse events on sibling overlays, fixing unresponsive dragging, context menus, and the <code>✕</code> close button; adds an orphan-window guard to the startup timer and softer multi-display edge clamping (a top-edge drop now snaps to that display instead of jumping back to the primary screen).",

    "rel.133.1": "<strong>Overlay upgrade (OSD and mini window)</strong>: fixes the first-open position at <code>(0, 0)</code> and broken dragging, migrating old coordinates to the primary display’s top-right; adds cross-display negative-coordinate dragging, corner snapping, precise X/Y positioning, and automatic overlap avoidance when both overlays are open, plus mini-window click-through (<code>Alt+Shift+M</code>), horizontal/vertical OSD layouts, custom metrics, and memory GB / live network speed in the mini window.",
    "rel.133.2": "<strong>Display screen toolbox</strong>: the Display page becomes two tabs—info / screen tools—adding ICC profile reading, hot-plug refresh, three full-screen test tools (dead pixels / backlight bleed, grayscale banding, high-refresh ghosting), DDC/CI hardware brightness and contrast (with a laptop WMI fallback), refresh-rate switching with 15-second automatic rollback, and one-click display numbering.",
    "rel.133.3": "<strong>Everyday monitoring improvements</strong>: a live temperature icon in the system tray (off / CPU / GPU), a new <code>15m</code> history range, and overview charts with usage / temperature / power switching plus peak temperature and power markers for the selected window.",
    "rel.133.4": "<strong>Three diagnostics additions</strong>: network latency / packet-loss (Ping) monitoring for the default gateway and custom targets, one-click dark/light hardware-profile PNG export on the System page, and a lightweight multi-core CPU stress self-test with thermal trip protection and low-priority, non-blocking scheduling.",

    "rel.132.1": "Adds a dedicated Display page with topology preview, resolution and exact refresh rate, color depth and HDR/WCG, connection type, DPI scaling, and EDID physical size and manufacture date—also written into the System page, config summary, and HTML / PDF / CSV diagnostic reports.",
    "rel.132.2": "The power-plan card on the System page gains a one-click Ultimate Performance unlock for Windows’ hidden power mode, applied idempotently.",
    "rel.132.3": "Fixes an occasional scrollbar not restoring after page changes or dynamic height changes, and mouse-wheel input stopping.",

    "rel.131.1": "Child processes are collapsed by default for a cleaner list, with expand/collapse-all and automatic expansion of search matches.",
    "rel.131.2": "Fixes a table-header background overflow on the alert-rules page in dark mode, with a sweep for similar header rendering issues.",
    "rel.131.3": "Fixes an occasional UI freeze when choosing a folder in storage analysis.",

    "rel.130.1": "Adds in-app automatic updates: a silent background check at startup, with manual checks in Settings, remind-later, and per-version skip.",
    "rel.130.2": "Update downloads enforce HTTPS + file byte-size + SHA-256 verification, with progress display and cancel at any time.",
    "rel.130.3": "Adds the standalone <code>updater.exe</code> for safe backups of the previous version, atomic replacement, automatic rollback on failure, and a restart prompt when the driver is in use.",

    "faq.eyebrow": "Troubleshooting",
    "faq.title": "FAQ",
    "faq.desc": "If a sensor shows no reading on first run, start with the notes on the right. For anything else, open an issue on the GitHub repository.",
    "faq.issues": "Report on GitHub Issues",
    "faq.q1": "Why do CPU / motherboard temperatures or fan sensors show <code>N/A</code>?",
    "faq.a1": "<p>Reading low-level temperatures, fan speeds, and motherboard voltages on Windows requires the Microsoft-signed PawnIO driver. From v1.0.3 the installer installs PawnIO 2.2.0 silently. If the app shows <code>N/A</code> or reports no sensors, check these two things:</p><ol><li><strong>Install the driver</strong>: open the in-app driver guide and click “Install driver now”, or run <code>ChipBeat-Setup-v1.0.8.exe</code> again. The full sensor set recovers in-process without a reboot.</li><li><strong>Run as administrator</strong>: with the installer build, make sure <code>ChipBeat.exe</code> and <code>updater.exe</code> are present in the install folder; with the portable build, keep the extracted files in the same folder. Then right-click <code>ChipBeat.exe</code> and choose <strong>“Run as administrator”</strong>.</li></ol>",
    "faq.q2": "What should I do when Windows SmartScreen says “Windows protected your PC” on the installer or app's first run?",
    "faq.a2": "<p>Neither the current installer nor <code>ChipBeat.exe</code> uses a commercial code-signing certificate, so SmartScreen may warn on first launch. Confirm the download comes from chipbeat.net or the official GitHub Releases and that the published <code>SHA-256</code> checksum above matches, then click <strong>“More info” → “Run anyway”</strong>.</p>",
    "faq.q3": "Which operating systems are supported, and what are the requirements?",
    "faq.a3": "<p>Windows 10 / Windows 11 64-bit (x64) only. 32-bit systems, Windows 7 / 8, macOS, and Linux are not supported.</p>",
    "faq.q4": "First install: the installer, the portable ZIP, or the standalone <code>ChipBeat.exe</code>?",
    "faq.a4": "<p>For a first install, download the installer <code>ChipBeat-Setup-v1.0.8.exe</code> and click through the setup wizard—no manual extraction or file placement needed. If you prefer to unzip and run, take the full portable archive <code>ChipBeat-v1.0.8.zip</code> and keep the main executable, the official PawnIO installer <code>PawnIO_setup.exe</code>, and the standalone updater <code>updater.exe</code> in one folder. The standalone <code>ChipBeat.exe</code> is only for overwriting an existing complete install or for the built-in updater to fetch.</p>",
    "faq.q5": "Is the app completely free? Does it upload my hardware information?",
    "faq.a5": "<p>The app is <strong>completely free, ad-free, and bundles no background service</strong>. All monitoring data, the SQLite history database (<code>history.db</code>), and settings (<code>config.json</code>) stay in <code>%APPDATA%\\ChipBeat\\</code> on your PC. Exported diagnostic reports redact hostname, username, MAC address, and remote IPs by default. Apart from checking the official update manifest (<code>chipbeat-version.json</code>, Hong Kong mirror + GitHub) and network Ping tests you start yourself, nothing is sent to any external server.</p>",

    "footer.linksAria": "GitHub links",
    "footer.title": "Light, transparent, fully local.",
    "footer.desc": "Download v1.0.8—run the installer, or grab the portable ZIP and unzip.",
    "footer.cta": "Download v1.0.8 on GitHub",
    "footer.tagline": "A free, lightweight, fully local hardware monitor and diagnostics tool for Windows 10/11 64-bit.",
    "footer.repo": "GitHub repository",
    "footer.releases": "GitHub Releases",
    "footer.issues": "Report an issue",
    "footer.legal": "© 2026 Rafael Su · ChipBeat",

    "lightbox.aria": "Interface preview",
    "lightbox.caption": "Interface preview",
    "lightbox.close": "Close",

    "modal.eyebrow": "Get ChipBeat",
    "modal.title": "Choose a download",
    "modal.desc": "The installer is recommended—keep clicking Next and setup finishes. Prefer to unzip and run? Take the full portable ZIP.",
    "modal.closeAria": "Close download dialog",
    "modal.installer": "Install on Windows — free",
    "modal.installerDesc": "Recommended · setup wizard walks you through it",
    "modal.zip": "Download the full ZIP",
    "modal.zipDesc": "Portable · extract to one folder and run",
    "modal.note": "All files come from the official Hong Kong mirror (identical to the GitHub Releases assets); SHA-256 checksums are listed in the download section.",

    "meta.title": "ChipBeat — Every heartbeat of your hardware | Windows hardware monitor",
    "meta.description": "ChipBeat is a free, lightweight hardware monitor for Windows 10/11 64-bit. It tracks CPU and GPU temperatures and power with board-partner detection, fan speeds, memory, disk and network usage, processes, multi-display details and screen tools, mini window / tray / OSD status, storage analysis, and verified in-app updates—fully local."
  };

  /* ------------------------------------------------------------------
     Screenshot metadata
     ------------------------------------------------------------------ */
  var SHOT_ORDER = [
    "overview", "cpu", "gpu", "display", "memory", "storage",
    "network", "processes", "sensors", "alerts", "system", "tray"
  ];

  var SHOT_META = {
    overview: {
      zh: {
        name: "概览",
        caption: "概览：实时呈现 CPU、GPU、内存、温度、磁盘余量与网络上下行速率，支持自定义卡片与 1m–7d 趋势。",
        alt: "芯跳 ChipBeat 概览页界面示意：CPU、GPU、内存、温度、磁盘与网络速率的总览"
      },
      en: {
        name: "Overview",
        caption: "Overview: live CPU, GPU, memory, temperature, disk, and network readings, with custom cards and 1m–7d trends.",
        alt: "ChipBeat Overview interface preview: a summary of CPU, GPU, memory, temperatures, disks, and network throughput"
      }
    },
    cpu: {
      zh: {
        name: "CPU",
        caption: "CPU：处理器规格、分核频率与功耗，内置带 75°C–95°C 熔断保护的轻量压力自检。",
        alt: "CPU 页界面示意：处理器规格、分核频率、功耗与压力自检"
      },
      en: {
        name: "CPU",
        caption: "CPU: processor specs, per-core clocks and power, plus a lightweight stress self-test with 75°C–95°C trip protection.",
        alt: "CPU interface preview: processor specs, per-core clocks, power, and stress self-test"
      }
    },
    gpu: {
      zh: {
        name: "GPU",
        caption: "GPU：多 GPU 切换、板卡厂商识别、温度功耗、频率、风扇与显存占用。",
        alt: "GPU 页界面示意：显卡型号、温度功耗、风扇与显存占用"
      },
      en: {
        name: "GPU",
        caption: "GPU: multi-GPU switching, board-partner detection, temperatures, power, clocks, fans, and VRAM.",
        alt: "GPU interface preview: card model, temperatures, power, fans, and VRAM usage"
      }
    },
    display: {
      zh: {
        name: "显示器",
        caption: "显示器：参数信息、显示设置与屏幕工具三合一，覆盖 EDID、HDR、ICC 与坏点检测。",
        alt: "显示器页界面示意：参数信息、显示设置与屏幕工具三子页"
      },
      en: {
        name: "Display",
        caption: "Display: info, display settings, and screen tools in one place—EDID, HDR, ICC, and dead-pixel checks.",
        alt: "Display interface preview: info, display settings, and screen tools"
      }
    },
    memory: {
      zh: {
        name: "内存",
        caption: "内存：物理与虚拟内存占用、一键整理，以及每条内存的规格与频率。",
        alt: "内存页界面示意：物理与虚拟内存占用及内存条规格"
      },
      en: {
        name: "Memory",
        caption: "Memory: physical and virtual memory usage, one-click cleanup, and per-module specs and speeds.",
        alt: "Memory interface preview: physical and virtual memory usage and module specs"
      }
    },
    storage: {
      zh: {
        name: "存储",
        caption: "存储：实时读写、NVMe 健康、空间分析与安全清理三个子页。",
        alt: "存储页界面示意：磁盘健康、空间分析与安全清理"
      },
      en: {
        name: "Storage",
        caption: "Storage: live I/O, NVMe health, space analysis, and safe cleanup across three tabs.",
        alt: "Storage interface preview: drive health, space analysis, and safe cleanup"
      }
    },
    network: {
      zh: {
        name: "网络",
        caption: "网络：上下行速率、累计流量与自定义目标的延迟 / 丢包探测。",
        alt: "网络页界面示意：上下行速率、累计流量与延迟监控"
      },
      en: {
        name: "Network",
        caption: "Network: up/down throughput, totals, and latency / packet-loss probes against custom targets.",
        alt: "Network interface preview: throughput, totals, and latency monitoring"
      }
    },
    processes: {
      zh: {
        name: "进程与启动",
        caption: "进程与启动：进程资源树、网络连接与开机启动项，支持搜索与排序。",
        alt: "进程与启动页界面示意：进程树、网络连接与开机启动项"
      },
      en: {
        name: "Processes",
        caption: "Processes: process tree, network connections, and startup items with search and sorting.",
        alt: "Processes interface preview: process tree, connections, and startup items"
      }
    },
    sensors: {
      zh: {
        name: "传感器",
        caption: "传感器：温度、风扇、电压电流与 SMART 读数的完整清单与极值。",
        alt: "传感器页界面示意：温度、风扇、电压与 SMART 读数"
      },
      en: {
        name: "Sensors",
        caption: "Sensors: the full list of temperatures, fans, voltage, current, and SMART readings, with min/max values.",
        alt: "Sensors interface preview: temperatures, fans, voltage, and SMART readings"
      }
    },
    alerts: {
      zh: {
        name: "告警",
        caption: "告警：6 项阈值规则、持续时间与冷却期，托盘通知与异常日志。",
        alt: "告警页界面示意：阈值规则、通知选项与异常日志"
      },
      en: {
        name: "Alerts",
        caption: "Alerts: six threshold rules with durations and cooldowns, tray notifications, and an anomaly log.",
        alt: "Alerts interface preview: threshold rules, notifications, and the anomaly log"
      }
    },
    system: {
      zh: {
        name: "系统",
        caption: "系统：电源计划、CPU + GPU 功耗统计与配置摘要导出。",
        alt: "系统页界面示意：电源计划、功耗统计与配置导出"
      },
      en: {
        name: "System",
        caption: "System: power plans, combined CPU + GPU power stats, and config summary export.",
        alt: "System interface preview: power plans, power stats, and config export"
      }
    },
    tray: {
      zh: {
        name: "托盘与浮窗",
        caption: "托盘与浮窗：右键菜单跟随深浅主题，悬停看 CPU / GPU 实时占用与温度，迷你窗与 OSD 常驻桌面、点击穿透可选。",
        alt: "托盘界面示意：跟随主题的托盘右键菜单、迷你窗与 OSD 浮窗"
      },
      en: {
        name: "Tray & overlays",
        caption: "Tray & overlays: the right-click menu follows your light/dark theme, hover shows live CPU / GPU load and temperatures, and the mini window and OSD stay on your desktop with optional click-through.",
        alt: "Tray interface preview: theme-following tray menu with the mini window and OSD overlays"
      }
    }
  };

  var SHOT_V = "?v=108f";
  function shotSrc(key, forLang) {
    return "./assets/screenshots/" + (forLang === "en" ? "en" : "zh") + "/" + key + ".webp" + SHOT_V;
  }

  function setShotImg(img, key) {
    if (!img) return;
    // Fallback chain: webp (current lang) -> png (current lang)
    // -> webp (zh) -> png (zh). Covers missing captures and old browsers.
    var chain = [
      shotSrc(key, lang),
      shotSrc(key, lang).replace(".webp" + SHOT_V, ".png" + SHOT_V),
      shotSrc(key, "zh"),
      shotSrc(key, "zh").replace(".webp" + SHOT_V, ".png" + SHOT_V)
    ].filter(function (src, i, arr) { return arr.indexOf(src) === i; });
    var step = 0;
    img.onerror = function () {
      step += 1;
      if (step < chain.length) img.setAttribute("src", chain[step]);
      else img.onerror = null;
    };
    if (img.getAttribute("src") !== chain[0]) img.setAttribute("src", chain[0]);
  }

  /* ------------------------------------------------------------------
     i18n
     ------------------------------------------------------------------ */
  var i18nEls = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  i18nEls.forEach(function (el) {
    el.__zhHTML = el.innerHTML;
  });

  var attrNames = ["aria-label", "alt", "title"];
  var attrEls = Array.prototype.slice.call(
    document.querySelectorAll("[data-i18n-aria-label], [data-i18n-alt], [data-i18n-title]")
  );
  attrEls.forEach(function (el) {
    el.__zhAttrs = {};
    attrNames.forEach(function (attr) {
      var key = el.getAttribute("data-i18n-" + attr);
      if (key) {
        el.__zhAttrs[attr] = { key: key, value: el.getAttribute(attr) };
      }
    });
  });

  var titleEl = document.querySelector("title");
  var metaDescEl = document.querySelector('meta[name="description"]');
  var originalTitle = titleEl ? titleEl.textContent : "";
  var originalDesc = metaDescEl ? metaDescEl.getAttribute("content") : "";

  var lang = "zh";
  try {
    if (localStorage.getItem(STORAGE_KEY) === "en") lang = "en";
  } catch (e) {}

  var langZhBtn = document.getElementById("langZh");
  var langEnBtn = document.getElementById("langEn");

  function applyLang(next) {
    lang = next === "en" ? "en" : "zh";
    var isEn = lang === "en";

    i18nEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (isEn && typeof EN[key] === "string") {
        el.innerHTML = EN[key];
      } else {
        el.innerHTML = el.__zhHTML;
      }
    });

    attrEls.forEach(function (el) {
      Object.keys(el.__zhAttrs).forEach(function (attr) {
        var info = el.__zhAttrs[attr];
        if (isEn && typeof EN[info.key] === "string") {
          el.setAttribute(attr, EN[info.key]);
        } else {
          el.setAttribute(attr, info.value);
        }
      });
    });

    if (titleEl) titleEl.textContent = isEn ? EN["meta.title"] : originalTitle;
    if (metaDescEl) metaDescEl.setAttribute("content", isEn ? EN["meta.description"] : originalDesc);

    docEl.lang = isEn ? "en" : "zh-CN";
    docEl.setAttribute("data-lang", lang);
    docEl.classList.remove("i18n-pending");

    if (langZhBtn) langZhBtn.setAttribute("aria-pressed", String(!isEn));
    if (langEnBtn) langEnBtn.setAttribute("aria-pressed", String(isEn));

    renderShot(currentShot);
    resetCopyLabels();
    if (liveRegion) liveRegion.textContent = "";

    if (lightbox && lightbox.open) {
      var lbMeta = SHOT_META[currentShot][lang] || SHOT_META[currentShot].zh;
      lightboxCaption.textContent = lbMeta.name + " · 1142 × 772";
      lightboxImg.alt = lbMeta.alt;
      setShotImg(lightboxImg, currentShot);
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.dispatchEvent(new CustomEvent("chipbeat:lang", { detail: { lang: lang } }));
  }

  /* ------------------------------------------------------------------
     Screenshot tabs
     ------------------------------------------------------------------ */
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll(".demo-tab"));
  var demoImg = document.getElementById("demoShot");
  var demoCaption = document.getElementById("demoCaption");
  var demoModule = document.getElementById("demoModule");
  var demoIndex = document.getElementById("demoIndex");
  var demoPanel = document.getElementById("demoPanel");
  var currentShot = "overview";

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function renderShot(key) {
    if (!SHOT_META[key]) return;
    currentShot = key;
    var meta = SHOT_META[key][lang] || SHOT_META[key].zh;
    var idx = SHOT_ORDER.indexOf(key);
    demoIndex.textContent = pad2(idx + 1) + " / " + SHOT_ORDER.length;
    demoModule.textContent = meta.name;
    demoCaption.textContent = meta.caption;
    demoImg.alt = meta.alt;
    setShotImg(demoImg, key);

    tabButtons.forEach(function (tab) {
      var active = tab.getAttribute("data-tab") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });

    if (demoPanel) {
      demoPanel.setAttribute("aria-labelledby", "shot-tab-" + key);
    }
  }

  tabButtons.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      renderShot(tab.getAttribute("data-tab"));
    });

    tab.addEventListener("keydown", function (e) {
      var nextIdx = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIdx = (index + 1) % tabButtons.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        nextIdx = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = tabButtons.length - 1;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        renderShot(tabButtons[nextIdx].getAttribute("data-tab"));
        tabButtons[nextIdx].focus();
      }
    });
  });

  Array.prototype.slice.call(document.querySelectorAll("[data-goto-tab]")).forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var key = link.getAttribute("data-goto-tab");
      renderShot(key);
      var frame = document.getElementById("demo");
      if (frame) {
        frame.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      }
      var activeTab = tabButtons.filter(function (tab) {
        return tab.getAttribute("data-tab") === key;
      })[0];
      if (activeTab) {
        window.setTimeout(function () {
          activeTab.focus({ preventScroll: true });
        }, prefersReduced ? 0 : 320);
      }
      if (window.history && history.replaceState) {
        try {
          history.replaceState(null, "", "#demo");
        } catch (e) {}
      }
    });
  });

  // Warm the screenshot cache only when truly idle, current language
  // only, staggered at low priority so it never competes with first
  // paint on slow links. The other language loads on switch instead
  // of preloading all 24 captures up front.
  var preloadedLangs = {};
  function preloadShots(forLang) {
    if (preloadedLangs[forLang]) return;
    preloadedLangs[forLang] = true;
    var keys = SHOT_ORDER.filter(function (key) { return key !== currentShot; });
    keys.forEach(function (key, i) {
      window.setTimeout(function () {
        var img = new Image();
        img.decoding = "async";
        if ("fetchPriority" in img) img.fetchPriority = "low";
        img.src = shotSrc(key, forLang);
      }, i * 250);
    });
  }
  function schedulePreload(forLang) {
    var run = function () { preloadShots(forLang); };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(run, { timeout: 4000 });
    } else {
      window.setTimeout(run, 1500);
    }
  }
  window.addEventListener("load", function () {
    schedulePreload(lang);
  });
  document.addEventListener("chipbeat:lang", function (e) {
    if (e.detail && e.detail.lang) schedulePreload(e.detail.lang);
  });

  /* ------------------------------------------------------------------
     Language switch
     ------------------------------------------------------------------ */
  if (langZhBtn) {
    langZhBtn.addEventListener("click", function () {
      applyLang("zh");
    });
  }
  if (langEnBtn) {
    langEnBtn.addEventListener("click", function () {
      applyLang("en");
    });
  }

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  function closeMenu(restoreFocus) {
    if (!navMenu || !navMenu.classList.contains("is-open")) return;
    navMenu.classList.remove("is-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) navToggle.focus();
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    Array.prototype.slice.call(navMenu.querySelectorAll("a")).forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("click", function (e) {
      if (!navMenu.classList.contains("is-open")) return;
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeMenu(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu(true);
    });

    var desktopQuery = window.matchMedia("(min-width: 1081px)");
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", function () {
        if (desktopQuery.matches) closeMenu(false);
      });
    }
  }

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var demoZoom = document.getElementById("demoZoom");
  var lastTrigger = null;

  function openLightbox() {
    var meta = SHOT_META[currentShot][lang] || SHOT_META[currentShot].zh;
    var src = shotSrc(currentShot, lang);
    if (lightbox && typeof lightbox.showModal === "function") {
      setShotImg(lightboxImg, currentShot);
      lightboxImg.alt = meta.alt;
      lightboxCaption.textContent = meta.name + " · 1142 × 772";
      lastTrigger = demoZoom;
      if (!lightbox.open) lightbox.showModal();
    } else {
      window.open(src, "_blank", "noopener");
    }
  }

  if (demoZoom) demoZoom.addEventListener("click", openLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", function () {
      if (lastTrigger) lastTrigger.focus();
      lastTrigger = null;
    });
    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }
  }

  /* ------------------------------------------------------------------
     Download dialog
     ------------------------------------------------------------------ */
  var downloadDialog = document.getElementById("downloadDialog");
  var downloadClose = document.getElementById("downloadClose");
  var downloadTriggers = Array.prototype.slice.call(
    document.querySelectorAll("[data-open-download]")
  );
  var lastDownloadTrigger = null;

  function openDownloadDialog(trigger) {
    if (!downloadDialog || typeof downloadDialog.showModal !== "function") return false;
    lastDownloadTrigger = trigger || document.activeElement;
    if (!downloadDialog.open) downloadDialog.showModal();
    document.body.classList.add("dialog-open");
    var primary = downloadDialog.querySelector(".dl-option-primary");
    if (primary && typeof primary.focus === "function") {
      primary.focus({ preventScroll: true });
    }
    return true;
  }

  if (downloadDialog) {
    downloadTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        var opened = openDownloadDialog(trigger);
        if (opened) e.preventDefault();
      });
    });

    downloadDialog.addEventListener("click", function (e) {
      if (e.target === downloadDialog) downloadDialog.close();
    });

    if (downloadClose) {
      downloadClose.addEventListener("click", function () {
        downloadDialog.close();
      });
    }

    // Choosing an option launches the download in a new tab; close the dialog behind it.
    Array.prototype.slice.call(downloadDialog.querySelectorAll(".dl-option")).forEach(function (option) {
      option.addEventListener("click", function () {
        window.setTimeout(function () {
          if (downloadDialog.open) downloadDialog.close();
        }, 60);
      });
    });

    downloadDialog.addEventListener("close", function () {
      document.body.classList.remove("dialog-open");
      if (lastDownloadTrigger && typeof lastDownloadTrigger.focus === "function") {
        lastDownloadTrigger.focus({ preventScroll: true });
      }
      lastDownloadTrigger = null;
    });
  }

  /* ------------------------------------------------------------------
     Copy SHA-256 / PowerShell
     ------------------------------------------------------------------ */
  var liveRegion = document.getElementById("liveRegion");
  var copyButtons = Array.prototype.slice.call(
    document.querySelectorAll(".copy-btn[data-copy-target], .copy-btn[data-copy-cmd]")
  );

  function copyLabelFor(btn) {
    var key = btn.getAttribute("data-i18n") || "copy.copy";
    if (lang === "en") return EN[key] || EN["copy.copy"];
    return btn.__zhHTML || "复制";
  }

  function resetCopyLabels() {
    copyButtons.forEach(function (btn) {
      if (btn.__timer) {
        window.clearTimeout(btn.__timer);
        btn.__timer = 0;
      }
      btn.classList.remove("is-copied", "is-copy-error");
      btn.textContent = copyLabelFor(btn);
    });
  }

  function announce(message) {
    if (!liveRegion) return;
    liveRegion.textContent = liveRegion.textContent === message ? message + " " : message;
  }

  function markCopy(btn, ok) {
    var isCmd = btn.hasAttribute("data-copy-cmd");
    var copied = lang === "en" ? "Copied ✓" : "已复制 ✓";
    var failed = lang === "en" ? "Copy failed" : "复制失败";
    btn.textContent = ok ? copied : failed;
    btn.classList.toggle("is-copied", ok);
    btn.classList.toggle("is-copy-error", !ok);
    announce(
      ok
        ? (lang === "en"
            ? (isCmd ? "PowerShell command copied" : "SHA-256 checksum copied")
            : (isCmd ? "已复制 PowerShell 校验命令" : "已复制 SHA-256 校验值"))
        : (lang === "en"
            ? "Copy failed—select the text and copy it manually"
            : "自动复制失败，请手动选中并复制内容")
    );
    if (btn.__timer) window.clearTimeout(btn.__timer);
    btn.__timer = window.setTimeout(function () {
      btn.textContent = copyLabelFor(btn);
      btn.classList.remove("is-copied", "is-copy-error");
      btn.__timer = 0;
    }, 1800);
  }

  function fallbackCopy(text, onDone, onFail) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    } finally {
      document.body.removeChild(ta);
    }
    if (ok) onDone();
    else onFail();
  }

  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-copy-target") || btn.getAttribute("data-copy-cmd");
      var codeEl = document.getElementById(targetId);
      if (!codeEl) return;
      var text = codeEl.textContent.trim();
      var done = function () { markCopy(btn, true); };
      var fail = function () { markCopy(btn, false); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          fallbackCopy(text, done, fail);
        });
      } else {
        fallbackCopy(text, done, fail);
      }
    });
  });

  /* ------------------------------------------------------------------
     Announcement bar dismiss (remembered per release version)
     ------------------------------------------------------------------ */
  var ANN_KEY = "chipbeat-graphite-ann-dismissed";
  var annBar = document.getElementById("announcementBar");
  var annClose = document.getElementById("announcementClose");

  if (annBar && annClose) {
    var annVersion = annBar.getAttribute("data-ann-version") || "v1.0.8";
    try {
      if (localStorage.getItem(ANN_KEY) === annVersion) {
        docEl.classList.add("ann-dismissed");
        annBar.hidden = true;
      }
    } catch (e) {}

    annClose.addEventListener("click", function () {
      docEl.classList.add("ann-dismissed");
      annBar.hidden = true;
      try {
        localStorage.setItem(ANN_KEY, annVersion);
      } catch (e) {}
      document.dispatchEvent(new CustomEvent("chipbeat:layout"));
    });
  }

  /* ------------------------------------------------------------------
     Hotfix strip: dismiss (remembered per version) + smooth jump
     ------------------------------------------------------------------ */
  var hotfixBar = document.getElementById("hotfixAnnouncement");
  var hotfixClose = document.getElementById("hotfixClose");

  if (hotfixBar && hotfixClose) {
    var hotfixVersion = hotfixBar.getAttribute("data-ann-version") || "hotfix-v105-rescue";
    var HOTFIX_KEY = "chipbeat-" + hotfixVersion + "-ann-dismissed";

    try {
      if (localStorage.getItem(HOTFIX_KEY) === "1") {
        docEl.classList.add("hotfix-dismissed");
        hotfixBar.hidden = true;
      }
    } catch (e) {}

    hotfixClose.addEventListener("click", function () {
      docEl.classList.add("hotfix-dismissed");
      hotfixBar.hidden = true;
      try {
        localStorage.setItem(HOTFIX_KEY, "1");
      } catch (e) {}
      document.dispatchEvent(new CustomEvent("chipbeat:layout"));
    });

    var hotfixJump = hotfixBar.querySelector(".hotfix-jump");
    var hotfixTarget = document.getElementById("hotfix");
    if (hotfixJump && hotfixTarget) {
      hotfixJump.addEventListener("click", function (ev) {
        ev.preventDefault();
        hotfixTarget.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start"
        });
        hotfixTarget.setAttribute("tabindex", "-1");
        hotfixTarget.focus({ preventScroll: true });
      });
    }
  }

  /* ------------------------------------------------------------------
     Magnetic CTA buttons (nav-cta, hero, hotfix & download primary buttons)
     Springs ported from designbookmark.com/motion-src/magnetic-button:
     body (170, 13), label parallax (220, 15), press/hover scale (400, 18),
     4-substep Euler integrator matching shared/motion.js.
     ------------------------------------------------------------------ */
  (function initMagneticButtons() {
    var targets = Array.prototype.slice.call(document.querySelectorAll("[data-magnetic]"));
    if (!targets.length || !window.matchMedia || !window.requestAnimationFrame) return;

    var mqFineHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    var mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function readSpringToken(name, fallbackK, fallbackC) {
      try {
        var raw = getComputedStyle(docEl).getPropertyValue(name).trim();
        if (raw) {
          var parts = raw.split(/\s+/).map(Number);
          if (parts.length >= 2 && isFinite(parts[0]) && isFinite(parts[1])) {
            return [parts[0], parts[1]];
          }
        }
      } catch (e) {}
      return [fallbackK, fallbackC];
    }

    function makeSpring(x, k, c) {
      return { x: x, v: 0, t: x, k: k, c: c };
    }

    function stepSpring(s, dt) {
      var a = -s.k * (s.x - s.t) - s.c * s.v;
      s.v += a * dt;
      s.x += s.v * dt;
    }

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function isAtRest(s, restVal) {
      return Math.abs(s.x - restVal) < 0.002 && Math.abs(s.t - restVal) < 0.002 && Math.abs(s.v) < 0.01;
    }

    // Ancestor tilt/parallax (hero-copy shift+rotate, download card tilt)
    // displaces hero/download buttons from their resting spot by a few px.
    // Pull must be measured from the resting center and the spring target
    // must cancel that displacement, or it shows up as a constant offset
    // (hero ~+5/-2px, download ~+2px) making the motion asymmetric.
    function hasTransformedAncestor(el) {
      var node = el.parentElement;
      while (node) {
        var t = window.getComputedStyle(node).transform;
        if (t && t !== "none") {
          var nums = t.match(/-?[\d.]+(?:e-?\d+)?/g);
          if (nums) {
            var identity = nums.every(function (n, i) {
              var v = parseFloat(n);
              var isDiag = nums.length === 6
                ? (i === 0 || i === 3)
                : (i === 0 || i === 5 || i === 10 || i === 15);
              return Math.abs(v - (isDiag ? 1 : 0)) < 0.0001;
            });
            if (!identity) return true;
          }
        }
        node = node.parentElement;
      }
      return false;
    }

    // Layout (untransformed) center in viewport coords via the offset chain;
    // offsetLeft/Top ignore transforms, unlike getBoundingClientRect.
    function layoutCenter(el) {
      var x = 0;
      var y = 0;
      var node = el;
      while (node) {
        x += node.offsetLeft || 0;
        y += node.offsetTop || 0;
        var op = node.offsetParent;
        if (op) {
          x += op.clientLeft || 0;
          y += op.clientTop || 0;
        }
        node = op;
      }
      // offsetWidth/Height are pure layout size; rect size is scaled by
      // the ancestor's perspective projection and would skew the center
      return {
        x: x + el.offsetWidth * 0.5 - window.scrollX,
        y: y + el.offsetHeight * 0.5 - window.scrollY
      };
    }

    // Displacement of the button's resting center caused by ancestor
    // transforms, or null when there is nothing sane to cancel.
    function ancestorDisplacement(item, rect) {
      if (!hasTransformedAncestor(item.el)) return null;
      var lc = layoutCenter(item.el);
      var dispX = rect.left + rect.width * 0.5 - item.bx.x - lc.x;
      var dispY = rect.top + rect.height * 0.5 - item.by.x - lc.y;
      if (Math.abs(dispX) > 24 || Math.abs(dispY) > 24) return null;
      return { x: dispX, y: dispY, restCx: lc.x, restCy: lc.y };
    }

    var bodySpring = readSpringToken("--magnetic-spring-body", 170, 13);
    var labelSpring = readSpringToken("--magnetic-spring-label", 220, 15);
    var scaleSpring = readSpringToken("--magnetic-spring-scale", 400, 18);

    // Label-to-body parallax ratios preserved from magnet.js (0.14/0.32 and 0.18/0.38)
    var LABEL_RATIO_X = 0.14 / 0.32;
    var LABEL_RATIO_Y = 0.18 / 0.38;

    // Restrained per-slot amplitude so buttons stay clear of adjacent controls
    // (.lang-switch is 20px left of nav-cta; .btn-secondary is 12px right of hero CTA;
    //  .hotfix-note is 9px below hotfix CTA; .btn-secondary is 10px right of download CTA)
    var PRESETS = {
      nav: { haloX: 24, haloY: 18, maxX: 6.5, maxY: 4.5, scaleBoost: 0.025, pressScale: 0.95 },
      hero: { haloX: 34, haloY: 28, maxX: 7.5, maxY: 5.5, scaleBoost: 0.03, pressScale: 0.95 },
      hotfix: { haloX: 28, haloY: 20, maxX: 7.0, maxY: 4.0, scaleBoost: 0.025, pressScale: 0.95 },
      download: { haloX: 28, haloY: 24, maxX: 5.5, maxY: 5.0, scaleBoost: 0.025, pressScale: 0.95 }
    };

    var items = targets.map(function (el) {
      var slot = el.getAttribute("data-magnetic");
      var cfg = PRESETS[slot] || PRESETS.hero;
      var label = el.querySelector(".magnetic-label");
      return {
        el: el,
        label: label,
        cfg: cfg,
        bx: makeSpring(0, bodySpring[0], bodySpring[1]),
        by: makeSpring(0, bodySpring[0], bodySpring[1]),
        lx: makeSpring(0, labelSpring[0], labelSpring[1]),
        ly: makeSpring(0, labelSpring[0], labelSpring[1]),
        sc: makeSpring(1, scaleSpring[0], scaleSpring[1]),
        inField: false,
        lastPull: 0,
        pullX: 0,
        pullY: 0,
        compensate: false,
        pressed: false,
        active: false
      };
    });

    var enabled = false;
    var rafId = 0;
    var lastTime = 0;

    function resetItemImmediate(item) {
      item.bx.x = item.bx.v = item.bx.t = 0;
      item.by.x = item.by.v = item.by.t = 0;
      item.lx.x = item.lx.v = item.lx.t = 0;
      item.ly.x = item.ly.v = item.ly.t = 0;
      item.sc.x = item.sc.t = 1;
      item.sc.v = 0;
      item.inField = false;
      item.lastPull = 0;
      item.pullX = 0;
      item.pullY = 0;
      item.compensate = false;
      item.pressed = false;
      item.active = false;
      item.el.classList.remove("is-magnetic-active");
      item.el.style.transform = "";
      if (item.label) item.label.style.transform = "";
    }

    function releaseItem(item) {
      item.inField = false;
      item.lastPull = 0;
      item.pullX = 0;
      item.pullY = 0;
      item.compensate = false;
      item.bx.t = 0;
      item.by.t = 0;
      item.lx.t = 0;
      item.ly.t = 0;
      if (!item.pressed) item.sc.t = 1;
    }

    function releaseAll() {
      var anyMoving = false;
      for (var i = 0; i < items.length; i++) {
        releaseItem(items[i]);
        if (items[i].active) anyMoving = true;
      }
      if (anyMoving) ensureLoop();
    }

    function ensureLoop() {
      if (!enabled || rafId) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function tick(now) {
      rafId = 0;
      if (!enabled) return;

      var dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      var sub = 4;
      var subDt = dt / sub;
      var stillActive = false;

      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (!it.active && !it.inField && !it.pressed &&
            isAtRest(it.bx, 0) && isAtRest(it.by, 0) &&
            isAtRest(it.lx, 0) && isAtRest(it.ly, 0) &&
            isAtRest(it.sc, 1)) {
          continue;
        }

        // Ancestor tilt keeps transitioning briefly after the pointer
        // stops; keep cancelling its current displacement while in field.
        if (it.inField && it.compensate) {
          var disp = ancestorDisplacement(it, it.el.getBoundingClientRect());
          if (disp) {
            it.bx.t = it.pullX - disp.x;
            it.by.t = it.pullY - disp.y;
          }
        }

        for (var k = 0; k < sub; k++) {
          stepSpring(it.bx, subDt);
          stepSpring(it.by, subDt);
          stepSpring(it.lx, subDt);
          stepSpring(it.ly, subDt);
          stepSpring(it.sc, subDt);
        }

        if (!it.inField && !it.pressed &&
            isAtRest(it.bx, 0) && isAtRest(it.by, 0) &&
            isAtRest(it.lx, 0) && isAtRest(it.ly, 0) &&
            isAtRest(it.sc, 1)) {
          resetItemImmediate(it);
        } else {
          if (!it.active) {
            it.active = true;
            it.el.classList.add("is-magnetic-active");
          }
          it.el.style.transform =
            "translate3d(" + it.bx.x.toFixed(2) + "px, " + it.by.x.toFixed(2) + "px, 0) " +
            "scale(" + it.sc.x.toFixed(4) + ")";
          if (it.label) {
            it.label.style.transform =
              "translate3d(" + it.lx.x.toFixed(2) + "px, " + it.ly.x.toFixed(2) + "px, 0)";
          }
          stillActive = true;
        }
      }

      if (stillActive) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function onPointerMove(e) {
      if (!enabled) return;
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (document.body.classList.contains("dialog-open")) {
        releaseAll();
        return;
      }

      var hoveredInteractive =
        e.target && typeof e.target.closest === "function"
          ? e.target.closest("a, button, input, select, textarea, summary, [role='tab']")
          : null;

      var px = e.clientX;
      var py = e.clientY;
      var needsTick = false;

      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var rect = it.el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          if (it.active) resetItemImmediate(it);
          continue;
        }

        // Release immediately if pointer is directly over a sibling control
        if (hoveredInteractive && hoveredInteractive !== it.el) {
          if (it.inField || it.active) {
            releaseItem(it);
            needsTick = true;
          }
          continue;
        }

        // Recover untransformed resting center & size to prevent transform feedback jitter
        var scaleNow = it.sc.x || 1;
        var restW = rect.width / scaleNow;
        var restH = rect.height / scaleNow;
        var cx = rect.left + rect.width * 0.5 - it.bx.x;
        var cy = rect.top + rect.height * 0.5 - it.by.x;

        // Measure pull from the true resting center (before ancestor
        // tilt/parallax displacement) so motion stays symmetric around it
        var disp = ancestorDisplacement(it, rect);
        var restCx = disp ? disp.restCx : cx;
        var restCy = disp ? disp.restCy : cy;

        var rx = restW * 0.5 + it.cfg.haloX;
        var ry = restH * 0.5 + it.cfg.haloY;
        var dx = px - restCx;
        var dy = py - restCy;
        var normD = Math.hypot(dx / rx, dy / ry);

        if (normD < 1) {
          // Exact falloff curve from magnet.js: 1 - (d / R) * 0.35
          var pull = 1 - normD * 0.35;
          var nx = clamp(dx / rx, -1, 1);
          var ny = clamp(dy / ry, -1, 1);
          // Scale by 1/0.65 so rim approaches maxX/maxY cleanly, clamped to restrained bounds
          var tx = clamp((nx * pull) / 0.65 * it.cfg.maxX, -it.cfg.maxX, it.cfg.maxX);
          var ty = clamp((ny * pull) / 0.65 * it.cfg.maxY, -it.cfg.maxY, it.cfg.maxY);

          it.inField = true;
          it.lastPull = pull;
          it.pullX = tx;
          it.pullY = ty;
          it.compensate = !!disp;
          // Cancel ancestor displacement so the button visually sits at
          // resting center + pull, symmetric in every direction
          it.bx.t = tx - (disp ? disp.x : 0);
          it.by.t = ty - (disp ? disp.y : 0);
          it.lx.t = tx * LABEL_RATIO_X;
          it.ly.t = ty * LABEL_RATIO_Y;
          if (!it.pressed) {
            it.sc.t = 1 + it.cfg.scaleBoost * pull;
          }
          needsTick = true;
        } else if (it.inField || it.active) {
          releaseItem(it);
          needsTick = true;
        }
      }

      if (needsTick) ensureLoop();
    }

    function onWindowPointerUp() {
      if (!enabled) return;
      var needsTick = false;
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.pressed) {
          it.pressed = false;
          it.sc.t = it.inField ? 1 + it.cfg.scaleBoost * it.lastPull : 1;
          it.sc.v = 3; // release impulse preserved from magnet.js
          needsTick = true;
        }
      }
      if (needsTick) ensureLoop();
    }

    function onWindowPointerCancel() {
      if (!enabled) return;
      var needsTick = false;
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.pressed) {
          it.pressed = false;
          it.sc.t = 1;
          needsTick = true;
        }
      }
      if (needsTick) ensureLoop();
    }

    items.forEach(function (it) {
      it.el.addEventListener("pointerdown", function (e) {
        if (!enabled) return;
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        if (typeof e.button === "number" && e.button !== 0) return;
        it.pressed = true;
        it.sc.t = it.cfg.pressScale;
        ensureLoop();
      });

      it.el.addEventListener("click", function () {
        if (!enabled) return;
        releaseItem(it);
        ensureLoop();
      });
    });

    function syncEnabled() {
      var next = mqFineHover.matches && !mqReduced.matches;
      if (next === enabled) return;
      enabled = next;

      if (enabled) {
        items.forEach(function (it) {
          it.el.classList.add("is-magnetic-ready");
        });
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerup", onWindowPointerUp, { passive: true });
        window.addEventListener("pointercancel", onWindowPointerCancel, { passive: true });
        document.addEventListener("pointerleave", releaseAll, { passive: true });
        window.addEventListener("blur", releaseAll);
        document.addEventListener("chipbeat:layout", releaseAll);
      } else {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onWindowPointerUp);
        window.removeEventListener("pointercancel", onWindowPointerCancel);
        document.removeEventListener("pointerleave", releaseAll);
        window.removeEventListener("blur", releaseAll);
        document.removeEventListener("chipbeat:layout", releaseAll);
        items.forEach(function (it) {
          it.el.classList.remove("is-magnetic-ready");
          resetItemImmediate(it);
        });
      }
    }

    syncEnabled();

    if (typeof mqFineHover.addEventListener === "function") {
      mqFineHover.addEventListener("change", syncEnabled);
      mqReduced.addEventListener("change", syncEnabled);
    } else if (typeof mqFineHover.addListener === "function") {
      mqFineHover.addListener(syncEnabled);
      mqReduced.addListener(syncEnabled);
    }
  })();

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  applyLang(lang);
})();

