# Hardware Monitor / 硬件监控

> 一款 Windows 桌面硬件监控工具：实时查看 CPU / GPU 温度与占用、内存、磁盘、显示器与传感器状态，管理进程与启动项，分析磁盘空间，支持告警规则、电源计划管理与在线自动更新。
>
> A Windows desktop hardware monitor: watch CPU / GPU temperature and usage, memory, disk, display and sensor status in real time, manage processes and startup items, analyze disk space, set alert rules, manage power plans, and update itself online.

## 功能 / Features

- 传感器监控 / Sensor monitoring：CPU / GPU 温度、占用率、显卡板卡厂商识别（PCI Subvendor）、内存、磁盘、风扇等实时数据
- 显示器设置与屏幕工具 / Display Settings & Screen Tools：「参数信息 | 显示设置 | 屏幕工具」三子页，支持多屏拓扑预览与拖动排布、主显示器/多显模式切换与扩展配置保存恢复、分辨率/方向/缩放/文字大小调节、15 秒自动回滚保护、ICC/EDID 信息、三套全屏检测工具与 DDC/CI 亮度对比度调节
- 浮窗与托盘体验 / Overlays & Tray：OSD 与迷你浮窗支持跨屏负坐标拖动、四角停靠、防重叠避让、迷你点击穿透（Alt+Shift+M）与自定义指标，系统托盘支持实时数字温度图标
- 历史趋势与诊断工具 / Trends & Diagnostics：概览图表支持 15m 档位、使用率/温度/功耗切换及峰值标注；内置网络延迟/丢包监控（Ping）、一键导出硬件配置长图（PNG）及带温度熔断的多核 CPU 压力自检
- 进程与启动 / Processes & Startup：查看进程树、结束进程、管理开机启动项
- 存储空间分析 / Storage analysis：磁盘占用一览与目录空间分析
- 电源与系统信息 / Power & System：切换电源方案、一键解锁 Windows 卓越性能模式、会话能耗估算与配置摘要/诊断报告导出
- 告警规则 / Alert rules：温度、占用率、磁盘空间阈值告警，可设持续时间与冷却时间
- 在线自动更新 / Online auto-update：启动静默检查新版，设置页可手动检查、稍后提醒、跳过此版本，下载 SHA-256 校验，失败自动回滚
- 中英双语 / Bilingual：中文 / English 一键切换
- 深色 / 浅色主题 / Dark & light themes

## 下载 / Download

请下载 `Hardware Monitor v1.3.4.zip`，解压后直接运行 `Hardware Monitor.exe` 即可（三个文件需放在同一文件夹）。
Download `Hardware Monitor v1.3.4.zip`, extract it, and run `Hardware Monitor.exe` (keep the three files in the same folder).

- 系统要求 / Requirements：Windows 10 / 11，64 位 / 64-bit
- 首次运行需管理员权限以加载驱动 / Administrator rights are required on first run to load the driver

## 更新说明 / Changelog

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
