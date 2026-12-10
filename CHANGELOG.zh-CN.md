# 更新日志

## 1.2.0 (2026-12-09)

基于原版 [EcoPaste v1.1.0](https://github.com/EcoPasteHub/EcoPaste/releases/tag/v1.1.0) 进行功能增强与体验/稳定性修复的衍生发布版。

### ✨ 新功能

* 新增右击分组与多选条目「保存到本地」导出，记住上次导出路径并支持完成后一键打开目录
* 新增分组及多选非敏感文本汇总导出为 Markdown（`.md`）与纯文本（`.txt`）
* 新增列表多选模式（复选框、`Ctrl/Cmd+Click`、`Shift+Click` 连续选区、全选），支持批量移入分组、收藏、删除、合并文本复制/粘贴与加入粘贴栈
* 新增双条非敏感文本行级差异对比弹窗（Diff 统计、逐行增删高亮与单侧复制）
* 新增多选图片无缝拼接长图（垂直 / 水平方向，支持复制、存为新条目或导出 PNG）
* 新增独立图片查看器，支持鼠标中心滚轮缩放、拖拽平移、旋转（`R`/`Shift+R`）、无损翻转（`H`/`V`）、框选裁剪（`C`）、翻页、备注/分组/收藏/置顶管理、复制 Base64 Data URL 与默认应用打开
* 新增图片查看器轻标注与不可逆像素马赛克（`M` 键切换，支持矩形框、箭头、荧光笔、马赛克、5 色、3 档线宽与撤销重做），以及 PNG / JPG / WebP 多格式压缩质量导出
* 新增图片查看器 Snipaste 风格无边框极简贴图模式（`T` 键切换，支持拖拽移动、滚轮缩放、`Shift+滚轮` 调透明度、悬停工具条与双击还原）
* 新增离线图片 OCR 文字识别（Windows）与文本生成二维码 / 图片离线扫码识别
* 新增 17 种文本清洗与格式转换（含行去重、升/降序排序、提取 URL / IP / 邮箱、去 HTML & Markdown 标签），支持右键子菜单直达与编辑弹窗预览撤销栈
* 新增搜索框 `.*` 正则检索与列表正文字段/备注/文件名高亮匹配
* 新增 7 天软删除回收站（支持分页查看、还原、彻底删除）与删除后 5 秒内联「撤销」恢复提示
* 新增顺序粘贴栈（FIFO / LIFO，支持队列预览展开与单项移除）、暂停/恢复监听菜单，以及底部栏「纯文本粘贴」快捷开关
* 新增智能自动归类规则（支持优先级调整与一键回溯应用到现有历史）、定时自动备份及存储维护扫描/压缩工具
* 新增窗口内拖拽归档（拖到分组或「未分组」）与多选整体拖出到外部应用（多文件或合并文本）
* 新增列表 / 网格视图切换与分组条目数显示
* 新增自定义敏感内容规则（`/正则/` 或关键词）与敏感条目 5 秒临时揭示原文
* 新增采集时大图自动压缩（阈值与最大边可调）与 OCR 自动索引（后台识别图片文字并写入搜索字段）
* 新增最近搜索记录、窗口不透明度与贴边自动隐藏（Windows）偏好设置
* 新增 3 个可自定义全局快捷键：纯文本粘贴、切换剪贴板监听、粘贴栈下一项（默认未绑定）
* 新增托盘左键切换窗口显示 / 隐藏与暂停监听 5 / 15 分钟菜单项

### 🐛 问题修复

* 修复剪贴板窗口钉住后按回车触发连环自动粘贴的问题（编辑态与次级窗口开启时同步停用全局 `WH_KEYBOARD_LL` 导航钩子）
* 修复软件内复制/粘贴经系统格式重编码回流导致顶部重复录入的问题，并在偏好设置新增「记录软件内复制」开关（默认关闭）
* 修复偏好设置窗口因异常 `0×0`/最小化状态落盘导致变成极小胶囊无法展开的问题，并在读取时自动修复损坏状态
* 修复全局模拟粘贴时未先释放 `Shift`/`Alt`/`Win` 修饰键导致的误触发、贴边收起打断编辑输入、编辑/备注弹窗自动聚焦及颜色/二维码重复成功提示问题
* 修复 `Esc` 与空状态筛选未同步清空时间范围/备注/临时排序/正则状态的问题，并修正自动备份目录提示文案与增加快捷打开目录按钮
* 修复管理员自启计划任务在电池供电与多实例场景下被中断或串行执行的问题（改用 XML 导入创建并回读校验）
* 未配置更新服务端点时不再发起更新检查

### ⚡️ 性能优化

* 将双列网格从 `VirtuosoGrid` 重构为成对双列 `<Virtuoso>` 虚拟列表，解决上下滑动卡顿、闪烁与 `Maximum call stack size exceeded` 报错
* Windows 窗口在 100% 不透明度下禁用 `WS_EX_LAYERED`，减少 DirectComposition 合成闪烁

### ⚙️ 设置项与兼容性

* 新增偏好设置及默认值：紧凑模式（关）、窗口不透明度（`100%`）、「记录软件内复制」（关）、OCR 自动索引（关）、大图自动压缩（关，阈值 `2 MB`、最大边 `2560`）、自定义敏感规则（空）、导出使用备注作为文件名（开）、贴边自动隐藏（关，仅 Windows）、自动归类规则（空）、定时自动备份（关，每 `7` 天、保留 `5` 份）
* 新增数据库迁移 `0002_soft_delete.sql`（`clipboard_items.deleted_at` 可空列与索引），已发布数据库可直接升级
* 新增依赖 `rqrr`、`base64`；Windows 离线 OCR 基于系统 `Windows.Media.Ocr`，需安装对应语言包
* 新增约 50 个 Tauri 命令与 4 个事件（`clipboard://item-mutated`、`clipboard://listen-status`、`image-viewer://show`、`paste-stack://updated`）
* `set_clipboard_window_pinned` 命令签名新增 `AppHandle` 参数

## [1.1.0](https://github.com/EcoPasteHub/EcoPaste/compare/v1.0.0...v1.1.0) (2026-07-22)

### ✨ 新功能

* 新增保存图片右键菜单 ([#1353](https://github.com/EcoPasteHub/EcoPaste/issues/1353)) ([746cc05](https://github.com/EcoPasteHub/EcoPaste/commit/746cc0558d656ddb694c47c81a46549b89139c79))
* 新增每日构建更新通道支持 ([#1350](https://github.com/EcoPasteHub/EcoPaste/issues/1350)) ([9544725](https://github.com/EcoPasteHub/EcoPaste/commit/95447258f9e443d5285d46b775c7279d3d14fddc))

### 🐛 问题修复

* 修正旧版数据导入的时区偏移 ([#1338](https://github.com/EcoPasteHub/EcoPaste/issues/1338)) ([d6ea9ed](https://github.com/EcoPasteHub/EcoPaste/commit/d6ea9ed4d1ce6af99673a53a3c1ed78068f83d53))
* 去除重复的 Windows 开机启动项 ([#1355](https://github.com/EcoPasteHub/EcoPaste/issues/1355)) ([0d87458](https://github.com/EcoPasteHub/EcoPaste/commit/0d87458b70323da27456cfaa16b51dcde9ea220e))
* 防止应用卡死导致历史记录丢失 ([#1342](https://github.com/EcoPasteHub/EcoPaste/issues/1342)) ([7a75196](https://github.com/EcoPasteHub/EcoPaste/commit/7a75196e90f4a4abfb49d9f84c591d80c735a468))
* 为 Windows 开机启动路径添加引号 ([#1369](https://github.com/EcoPasteHub/EcoPaste/issues/1369)) ([d9d718e](https://github.com/EcoPasteHub/EcoPaste/commit/d9d718e456173e62f112ebd96609c049a331a1e8))
* 截图采集时重试读取 Windows 剪贴板 ([#1367](https://github.com/EcoPasteHub/EcoPaste/issues/1367)) ([e6f7e80](https://github.com/EcoPasteHub/EcoPaste/commit/e6f7e80e83ae18681a976929d710d99119168866))
* 没有来源应用的剪贴板记录显示 Logo ([#1370](https://github.com/EcoPasteHub/EcoPaste/issues/1370)) ([ad9eee0](https://github.com/EcoPasteHub/EcoPaste/commit/ad9eee0f1b7e3abe6546d4b3ac0fc8d4899bd5cb))
* 跳过旧版数据导入中的无效记录 ([#1326](https://github.com/EcoPasteHub/EcoPaste/issues/1326)) ([c0f2d58](https://github.com/EcoPasteHub/EcoPaste/commit/c0f2d587677ab51f9c707f1e50fda6a83ce78a3e))
* 更新测试版偏好设置文案 ([#1329](https://github.com/EcoPasteHub/EcoPaste/issues/1329)) ([185bb25](https://github.com/EcoPasteHub/EcoPaste/commit/185bb2520e8ce90da8246c0c73b1ce87e54403e5))

## [1.0.0](https://github.com/EcoPasteHub/EcoPaste/compare/v0.6.0-beta.3...v1.0.0) (2026-07-03)

这是 EcoPaste 的全新重构版本，应用整体更轻、更快，也更稳定。

### ✨ 新功能

- Windows 打开 EcoPaste 时支持不抢占其他窗口焦点。
- 新增 Windows Win+V 唤起开关，可用 EcoPaste 替代系统剪贴板面板。
- 新增首次启动引导，帮助完成权限、快捷键、忽略应用和旧版数据导入设置。
- 新增来源应用识别与忽略应用，可按应用控制哪些内容不保存到历史记录。
- 新增采集偏好，可控制保存的内容类型、大小限制和优先顺序。
- 新增敏感内容保护，自动跳过私钥、Token、AWS Key、JWT 等高风险内容。
- 新增完整内容预览，支持预览文本、图片和文件记录。
- 新增拖出能力，可将文本、富文本、图片和文件记录拖到外部应用。
- 新增收藏项与置顶项删除保护。
- 新增偏好设置搜索和重置偏好设置。
- 备份导入导出新增加密备份和合并导入支持。
- 新增 Windows 管理员权限启动设置。
- 软件更新改为独立窗口，可检查、下载并安装新版本。
- 更多新功能，等你下载体验与探索。

### 🐛 问题修复

- 修复 Windows 以管理员权限运行时开机自启动失效的问题。

### ⚡️ 性能优化

- 剪贴板监听、搜索、列表展示和内容预览更快更稳定。
- 应用启动、日常使用和后台资源占用进一步优化。
- 图片缩略图、应用图标和文件图标加载更高效。
- 新增轻量模式，窗口隐藏后减少后台刷新与内存占用。

### ⚠️ 升级说明

- 本重构版仅支持 macOS 和 Windows。
- 本版本支持迁移旧版历史数据，可在首次启动引导中完成导入。
