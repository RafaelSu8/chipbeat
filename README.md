# 芯跳 ChipBeat

官网 / Official website：[https://chipbeat.net](https://chipbeat.net)

赞助支持 / Sponsor：[爱发电](https://ifdian.net/a/chipbeat)

> 原名 **Hardware Monitor / 硬件监控**，现正式更名为 **芯跳 ChipBeat**（版本号自 `v1.0.0` 重新起算）。
>
> 一款 Windows 桌面硬件实时监控与屏幕诊断工具：实时查看 CPU / GPU 温度与功耗、显卡厂商、内存、磁盘、多显示器与传感器状态，管理进程与启动项，分析与安全清理磁盘空间，支持告警规则、电源计划管理与在线自动更新。
>
> Formerly **Hardware Monitor**, now renamed **ChipBeat** (starting fresh at `v1.0.0`). A lightweight, portable Windows desktop hardware telemetry and display diagnostics tool with CPU/GPU temps & power, PCI subvendor detection, memory/storage/network/sensor monitoring, process & startup management, alert rules, power plans, and verified online auto-update.

## 功能 / Features

- 传感器监控 / Sensor monitoring：CPU / GPU 温度、占用率、显卡板卡厂商识别（PCI Subvendor）、内存、磁盘、风扇等实时数据
- 显示器设置与屏幕工具 / Display Settings & Screen Tools：「参数信息 | 显示设置 | 屏幕工具」三子页，支持多屏拓扑预览与拖动排布、主显示器/多显模式切换与扩展配置保存恢复、分辨率/方向/缩放/文字大小调节、15 秒自动回滚保护、ICC/EDID 信息、三套全屏检测工具与 DDC/CI 亮度对比度调节
- 浮窗与托盘体验 / Overlays & Tray：支持托盘左键单击打开并置前主窗（保留最大化状态与 250ms 双击防抖），OSD 与迷你浮窗支持跨屏负坐标拖动、四角停靠、防重叠避让、迷你点击穿透（Alt+Shift+M）与自定义指标，系统托盘支持实时数字温度图标
- 历史趋势与诊断工具 / Trends & Diagnostics：概览图表支持 15m 档位、使用率/温度/功耗切换及峰值标注；内置网络延迟/丢包监控（Ping）、一键导出硬件配置长图（PNG）及带温度熔断的多核 CPU 压力自检
- 进程与启动 / Processes & Startup：查看进程树、结束进程、管理开机启动项
- 存储空间分析 / Storage analysis：磁盘占用一览、目录空间分析与保守安全的磁盘清理
- 电源与系统信息 / Power & System：切换电源方案、一键解锁 Windows 卓越性能模式、会话能耗估算与配置摘要/诊断报告导出
- 告警规则 / Alert rules：温度、占用率、磁盘空间阈值告警，可设持续时间与冷却时间
- 在线自动更新 / Online auto-update：启动静默检查新版，设置页可手动检查、稍后提醒、跳过此版本，下载 SHA-256 校验，失败自动回滚
- 中英双语 / Bilingual：中文 / English 一键切换
- 纯白 / 纯黑 / 跟随系统三态主题 / Pure-white Light, Pure-black Dark & Follow-System real-time themes

## 下载 / Download

请前往 [Releases](https://github.com/RafaelSu8/chipbeat/releases/latest) 下载 `ChipBeat-v1.0.2.zip`，解压后直接运行 `ChipBeat.exe` 即可（`ChipBeat.exe`、`ChipBeat.sys`、`updater.exe` 三个文件需放在同一文件夹）。

Download `ChipBeat-v1.0.2.zip` from [Releases](https://github.com/RafaelSu8/chipbeat/releases/latest), extract it, and run `ChipBeat.exe` (keep `ChipBeat.exe`, `ChipBeat.sys`, and `updater.exe` in the same folder).

- 系统要求 / Requirements：Windows 10 / 11，64 位 / 64-bit
- 首次运行需管理员权限以加载传感器驱动 / Administrator rights are required on first run to load the sensor driver
- 老版本（Hardware Monitor v1.3.0–v1.3.4）用户可通过应用内在线更新直接无缝升级至芯跳 ChipBeat v1.0.0；首次启动会自动更名为 `ChipBeat.exe` / `ChipBeat.sys` 并无损迁移配置至 `%APPDATA%\ChipBeat\`（旧目录 `%APPDATA%\HardwareMonitor\` 保留供回滚）。

> 维护备注：仓库根目录保留旧版升级桥清单 `version.json`（专供历史 Hardware Monitor v1.3.x 客户端平滑升级至芯跳），芯跳 v1.0.0+ 正式清单为 `chipbeat-version.json`。

## 更新说明 / Changelog

### v1.0.2（托盘左键唤起 · 主题跟随系统 · 纯白/纯黑双主题）

- 托盘左键单击打开主界面：点击右下角系统托盘图标左键直接打开、还原并置前主窗口，隐藏前记住最大化（`zoomed`）状态不降级，内置 `250ms` 双击幂等防抖绝不反向隐藏，同时 100% 保持右键菜单顺序与全部功能。
  Left-click the system tray icon to directly open, restore, and raise the main window (preserving maximized state across hide/restore with 250ms double-click debounce while keeping the right-click menu intact).
- 主题新增「跟随系统」三态与 Windows 实时切换：设置页新增「浅色模式 / 深色模式 / 跟随系统」三态胶囊，采用 Win32 注册表事件监听（0% 待机 CPU），无需重启实时同步主窗、DWM 标题栏、迷你浮窗、OSD 与打开中的设置/帮助弹窗；老配置 `light`/`dark` 无损兼容。
  Added 3-state theme selector (Light / Dark / Follow System) with event-driven Windows registry monitoring (0% idle CPU) that syncs the main window, DWM titlebar, Mini/OSD overlays, and open dialogs in real time without restart.
- 浅色改纯白 / 深色改纯黑双主题焕新：浅色主画布升级为纯白（`#ffffff`），深色主画布升级为纯黑（`#000000`），全套 43 项语义色值与硬件配置长图 PNG 同步焕新，通过 WCAG AA 60/60 对比度校验；底层驱动 `ChipBeat.sys` 与更新器 `updater.exe` 保持不变，老用户可一键无损在线升级。
  Upgraded palettes to Pure White (`#ffffff`) and Pure Black (`#000000`) across all 43 semantic tokens and PNG hardware cards (WCAG AA 60/60 pass); `ChipBeat.sys` and `updater.exe` are unchanged for seamless in-app update.

### v1.0.1（全新品牌图标 · 一笔芯跳 C 深蓝黑）

- 全新品牌图标全端焕新：全面替换改名前沿用的旧图标，启用全新「一笔芯跳 C · 深蓝黑」图标（方案 F 深蓝黑），完整内置 9 帧多尺寸（`16/20/24/32/40/48/64/128/256px`）独立小尺寸光学补偿，覆盖 EXE 文件、任务栏、系统托盘、窗口标题栏、侧栏品牌标与官网 Logo / Favicon。
  Brand-new deep blue-black "Monoline Pulse-C" icon across EXE, taskbar, system tray, window titlebar, sidebar, and website, with 9 optical-compensated frames (`16–256px`).
- 纯视觉升级、无功能改动：底层驱动 `ChipBeat.sys` 与更新器 `updater.exe` 保持原样，现有 `v1.0.0` 用户可直接通过应用内一键在线更新无损升级。
  Icon-only visual release with no functional changes; `ChipBeat.sys` and `updater.exe` are unchanged and existing `v1.0.0` users can update in-app seamlessly.

### v1.0.0（更名新起点 · 芯跳 ChipBeat）

- 品牌焕新与新起点：原「硬件监控 Hardware Monitor」正式更名为「芯跳 ChipBeat」，版本号重新起算为 `v1.0.0`；窗口标题、侧栏品牌、托盘提示（随中英文自动切换）、关于页、诊断报告（HTML/PDF/CSV）与硬件配置长图全面同步，发布文件统一为无空格的 `ChipBeat.exe` / `ChipBeat.sys` / `ChipBeat-v1.0.0.zip`。
  Rebranded from Hardware Monitor to ChipBeat (`v1.0.0`) across UI, tray tooltip, About card, diagnostic reports, and hardware spec cards, with clean space-free release assets (`ChipBeat.exe`, `ChipBeat.sys`, `ChipBeat-v1.0.0.zip`).
- 首次启动自改名与配置无损迁移（C1）：老用户在线升级后首次启动自动将本地 `Hardware Monitor.exe` / `.sys` 原子更名为 `ChipBeat.exe` / `ChipBeat.sys`，同步修正桌面快捷方式与开机自启注册表项，并将 `%APPDATA%\HardwareMonitor\` 下的配置、历史库与多屏扩展拓扑无损复制至 `%APPDATA%\ChipBeat\`（旧目录完整保留，失败自动回退）。
  Added first-launch self-rename helper (renaming legacy exe/sys and updating shortcuts & HKCU Run autostart) and non-destructive C1 data migration to `%APPDATA%\ChipBeat\` with automatic fallback.
- 双清单在线更新与动态驱动名：新版独立读取 `chipbeat-version.json`，并按当前运行可执行文件名动态推导驱动 `.sys` 路径。
  Switched ChipBeat v1.0.0+ to `chipbeat-version.json` and dynamic driver filename resolution matching the running executable.

<!-- 以下为曾用名 Hardware Monitor / 硬件监控 时期历史版本记录 -->

### v1.3.4

- 显示器设置与屏幕工具升级：显示器页升级为「参数信息 | 显示设置 | 屏幕工具」三子页，新增主显示器切换、复制/扩展/仅单屏多显模式切换与扩展拓扑配置保存恢复、分辨率/方向/缩放/文字大小调节、交互式多屏排布拖动与 15 秒高危切换自动回滚保护。
  Upgraded Displays page into 3 sub-tabs (Specs | Display Settings | Screen Tools) with primary display switching, multi-display mode & Extend profile save/restore, resolution/orientation/scaling/text-size controls, interactive layout drag, and 15-second auto-rollback.
- GPU 厂商识别与紧凑布局优化：新增显卡 PCI 子系统厂商（Subvendor）映射识别（如影驰、华硕、微星等），并优化 `880×600` 最小窗口下的概览时间切换、CPU 自检熔断档位与存储空间分析 4 列展示。
  Added PCI Subvendor GPU brand detection and refined `880×600` minimum-window layouts across Overview, CPU Stress, and Space Analyzer.
- 稳定性与崩溃根治（B1）及测试锁修复（T1）：彻底消除系统页电源刷新与设置弹窗生命周期中因跨线程 GC 触发的致命 `Tcl_AsyncDelete` 崩溃，统一 LHM 单线程采集与退出期递归 Tk 句柄释放顺序，并修复回归锁句柄统计覆盖。
  Eliminated fatal `Tcl_AsyncDelete` crashes from cross-thread GC by enforcing single-thread LHM access and deterministic recursive Tk handle cleanup on shutdown, and hardened shutdown handle-count regression locks.
- OSD 与迷你浮窗拖拽修复（D1）：移除设置窗模态抓焦对兄弟浮窗鼠标事件的截吞，修复设置窗打开时 OSD / 迷你浮窗拖不动、右键与 `✕` 无响应问题；补齐启动防孤儿窗守卫与多屏边缘柔和钳制（贴顶松手不回弹主屏右上角）。
  Fixed OSD and Mini overlay dragging, right-click menu, and `✕` close while Settings is open by removing settings-dialog `grab_set()`, added startup orphan-window guards, and added soft monitor-edge clamping.

### v1.3.3

- 浮窗全面升级（OSD 与迷你浮窗）：修复首次打开落点 `(0, 0)` 及拖动失效，自动迁移遗留坐标至主屏右上角，支持跨屏负坐标拖动、四角停靠、精确 X/Y 坐标与双浮窗防重叠避让；新增迷你浮窗点击穿透（`Alt+Shift+M`）、OSD 横/纵向布局与自定义指标及迷你浮窗内存 GB / 网速显示。
  Overhauled OSD and Mini overlays: fixed first-run `(0, 0)` placement and drag issues with legacy top-right migration, added cross-monitor negative-coordinate dragging, 4-corner dock, exact X/Y placement, automatic anti-overlap, Mini click-through (`Alt+Shift+M`), horizontal/vertical OSD layout & custom metrics, and Mini RAM GB / network rates.
- 显示器「屏幕工具箱」：显示器页升级为「参数信息 | 屏幕工具」双子页，新增 ICC 色彩配置文件、热插拔自动刷新、三套跨屏全屏检测工具（坏点/漏光、灰阶色带、高刷拖影）、DDC/CI 硬件亮度/对比度调节（含 WMI 笔记本回退）、15 秒自动回滚刷新率切换及一键多屏编号识别。
  Added Display Screen Toolbox sub-tab with ICC profile info, hot-plug refresh, 3 cross-monitor fullscreen tests (dead pixel/bleed, banding, ghosting), DDC/CI brightness/contrast (with WMI fallback), 15-second auto-rollback refresh rate switching, and one-click monitor identification.
- 日常监控体验增强与诊断三件套：新增系统托盘实时数字温度图标（关闭/CPU/GPU）、历史 `15m` 档位、概览三指标切换与窗口峰值标注；新增网络 Ping 延迟/丢包监控、系统页一键保存 PNG 硬件配置长图，以及带温度熔断保护和低优先级防卡顿调度的 CPU 轻量压力自检。
  Added live numeric tray temperature icon, `15m` history range, Overview metric switcher & peak strip, Network Ping latency/loss monitor, one-click PNG hardware spec card export, and low-priority thermal-fuse-protected CPU stress self-test.

### v1.3.2

- 新增独立「显示器」页面，展示多屏拓扑布局、分辨率/精确刷新率、色深与 HDR/WCG、连接接口、DPI 缩放及 EDID 物理尺寸与制造日期，并同步写入系统页、配置摘要及 HTML / PDF / CSV 诊断报告。
  Added a dedicated Displays page with multi-monitor layout preview, resolution & exact refresh rate, bit depth & HDR/WCG, connector interface, DPI scaling, and EDID size/manufacture date; key specs also sync to System, Hardware Summary, and HTML/PDF/CSV reports.
- 系统页电源计划新增「一键解锁卓越性能」按钮，幂等解锁 Windows 隐藏的卓越性能模式并提示手动切换。
  Added a one-click Unlock Ultimate Performance button to the System page Power Plan card (idempotent unlock with manual switch prompt).
- 修复页面切换与内容高度变化后滚动条偶发无法恢复及滚轮失效问题。
  Fixed occasional scrollbar recovery and mouse-wheel issues after switching pages or dynamic height changes.

### v1.3.1

- 进程页面默认折叠子进程，列表更清爽，支持一键全部展开 / 折叠，搜索自动展开匹配项。
  Processes page now collapses child processes by default for a cleaner list, with Expand all / Collapse all and auto-expand on search.
- 修复深色模式下告警规则页表头背景溢出，并排查了同类问题。
  Fixed header background overflow on the alert rules page in dark mode, and checked for similar issues.
- 修复存储空间分析中「选择目录」点击导致程序未响应的问题。
  Fixed the app freezing when clicking "Choose directory" in storage space analysis.

### v1.3.0

- 新增在线自动更新：启动后台静默检查，支持设置页手动检查、稍后提醒、跳过此版本。
  Added online auto-update: silent check on startup, manual check in Settings, remind later, skip this version.
- 下载包强制 HTTPS + SHA-256 + 字节大小校验，支持进度展示与取消下载。
  Downloads are verified with HTTPS + SHA-256 + size checks, with progress display and cancel support.
- 独立更新器 updater.exe 实现安全备份、原子替换、失败自动回滚及驱动占用重启提示。
  The standalone updater (updater.exe) provides safe backup, atomic replacement, automatic rollback on failure, and a restart prompt when the driver is in use.
