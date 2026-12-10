<div align="center">
  <img src="./public/logo.png" alt="EcoPaste" width="96" height="96" />

  # EcoPaste (Enhanced v1.2.0)

  **适用于 Windows 与 macOS 的本地优先剪贴板管理器（基于原版 EcoPaste 深度优化与功能增强）。**

  [English](./README.md) | 简体中文

  <br />

  <img alt="Version 1.2.0" src="https://img.shields.io/badge/Version-1.2.0-blue?style=flat-square" />
  <img alt="Tauri v2" src="https://img.shields.io/badge/Tauri-v2-24c8db?style=flat-square" />
  <img alt="Rust first" src="https://img.shields.io/badge/Rust-first-b7410e?style=flat-square" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?style=flat-square" />
  <img alt="Windows" src="https://img.shields.io/badge/Windows-supported-0078d4?style=flat-square&logo=windows&logoColor=white" />
  <img alt="macOS" src="https://img.shields.io/badge/macOS-supported-000000?style=flat-square&logo=apple&logoColor=white" />
  <img alt="License Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-green?style=flat-square" />
</div>

> **非官方社区维护版（Unofficial Community Edition）**
> 本项目由个人（cspyz）独立维护，与原作者 ayangweb 及 EcoPasteHub 组织**无隶属关系，亦未获其背书**。名称与图标仅用于说明来源，Apache-2.0 许可不包含商标授权。如需官方版本，请前往 [ayangweb/EcoPaste](https://github.com/ayangweb/EcoPaste)。
>
> 由于应用标识（`com.cspyz.ecopaste`）与官方版（`com.ayangweb.eco-paste`）不同，两者可在同一台机器上共存、互不覆盖，数据目录亦相互独立。从官方版迁移请通过「导出备份 → 导入备份」完成。

## 项目说明与上游致谢

本项目基于开源项目 **[ayangweb/EcoPaste](https://github.com/ayangweb/EcoPaste)**（`v1.1.0`）进行二次开发优化，遵循 [Apache License 2.0](./LICENSE) 开源协议，完整保留上游著作权与许可声明（详见 [NOTICE](./NOTICE)）。

**EcoPaste** 采用 **Rust-First + Tauri v2 + React 19** 架构：剪贴板监听、SQLite FTS5 索引、去重/敏感内容识别、图像处理、快捷键与系统集成等核心逻辑全部下沉至 Rust 层；前端专注列表交互、虚拟滚动与独立视窗体验。

---

## v1.2.0 新增与增强功能（对比原版 v1.1.0）

### 1. 批量管理、分组整理与导出
- **右击分组 / 批量「保存到本地」**：支持自选本地文件夹，将分组或选中条目中的图片与文件批量导出（可记住上次导出路径并在完成后一键打开目标目录）。
- **分组与多选文本导出**：支持将当前分组或选中的非敏感纯文本按顺序汇总导出为单个 Markdown（`.md`）或纯文本（`.txt`）文件。
- **高效多选模式**：支持卡片复选框勾选、`Ctrl/Cmd + Click` 多选切换、`Shift + Click` 跨页连续范围选择与全选，提供批量移至分组、批量收藏、批量删除、合并文本复制/粘贴与批量加入粘贴栈。
- **两段文本差异对比（Diff）**：多选两条非敏感文本时可直接调出行级差异对比窗口，查看增删行数并一键复制任意一侧原文。
- **多图无缝拼接长图**：多选两张及以上图片时支持垂直或水平无损拼接为长图，可直接复制到剪贴板、存为新历史条目或导出 PNG。
- **智能自动归类规则**：按内容类型、来源应用、关键词/正则自动归类新捕获记录；支持调整规则优先级顺序，并支持一键回溯应用到现有历史。
- **拖拽归档与批量拖出**：在窗口内把条目拖到任意分组（含「未分组」）即可归档；多选后可整体拖出到外部应用（多文件或合并文本）。
- **列表 / 网格视图与分组计数**：分组菜单可切换列表与网格视图，分组项实时显示当前条目数。

### 2. 独立图片查看器、标注与极简贴图
- **独立图片查看器窗口**：支持以鼠标指针为中心的滚轮缩放、拖拽平移、`1:1` 实际尺寸与适应窗口切换、上一张/下一张连续翻页、备注/分组/收藏/置顶/删除管理、复制 Base64 Data URL 与默认应用打开。
- **图片编辑、轻标注与马赛克**：支持旋转（顺/逆时针 90°）、水平/垂直无损翻转、自由框选裁剪，以及 **轻标注模式（`M` 键）**——内置矩形框、箭头、荧光笔和不可逆像素马赛克（5 色、3 档线宽、撤销/重做/清空，支持直接复制、存为新记录或导出 PNG）。
- **多格式导出与压缩质量滑块**：支持保留原图无损导出 **PNG**，以及前端实时转码导出 **JPG / WebP**（支持 `10%–100%` 压缩质量调节）。
- **Snipaste 风格极简贴图模式（`T` 键）**：一键隐藏顶部/底部工具栏变为无边框置顶浮窗，支持画布直接拖拽移动、滚轮缩放、`Shift + 滚轮` 调节窗口透明度（`20%–100%`）、悬停快捷控制条与双击还原。
- **离线 OCR 与二维码工具**：支持 Windows 本地 OCR 提取图片文字并自动复制；支持针对文本生成离线二维码，以及在列表/图片查看器中离线扫描识别图片内的二维码并直接复制或打开链接。

### 3. 搜索、清洗转换、粘贴栈与安全保护
- **正则搜索与关键词高亮**：搜索框内置 `.*` 正则切换开关与语法校验提示，正文、备注与文件名列表支持普通/正则匹配高亮，并记录最近搜索词便于复用。
- **合并筛选与一键重置**：顶部栏将来源应用筛选并入高级筛选浮层（时间范围、仅看有备注、临时排序、来源应用），拓宽搜索框空间；支持 `Esc` 逐层重置与空状态一键重置全部筛选。
- **文本清洗转换（17 种）**：右键「格式化文本」子菜单直达 12 种高频转换，编辑弹窗支持 17 种预览转换（含去空白、合并空行、行去重、升/降序排序、大小写、JSON 美化/压缩、URL/Base64 编解码、提取 URL / IP / 邮箱、去 HTML & Markdown 标签）及本地撤销栈（`Ctrl+Z`），确认后才写回数据库。
- **7 天软删除回收站与 5 秒撤销**：删除单条或批量条目时先移入回收站，底部弹出 5 秒「撤销」恢复提示；回收站弹窗支持分页查看、单条/整页恢复与彻底清理，超 7 天自动清理且清理前校验图片多引用保护，防止误删共享图片文件。
- **顺序粘贴栈（Paste Stack）与监听暂停**：支持 FIFO / LIFO 顺序粘贴队列、展开查看待粘贴队列预览并移出单项，以及 5 分钟 / 15 分钟 / 持续暂停剪贴板监听；底部栏新增「纯文本粘贴」快捷切换开关与回收站徽标。
- **定时自动备份与存储维护**：支持按天周期自动备份历史快照到可自定义目录（默认位于数据目录 `auto-backups` 子文件夹）、一键立即备份并打开目录，以及失效文件清理、孤立图片清理与历史大图体积优化。
- **敏感内容自定义规则与临时揭示**：除内置私钥 / Token / AWS Key / JWT 识别外，支持自定义敏感规则（`/正则/` 或关键词）；敏感条目可 5 秒临时揭示原文。
- **OCR 自动索引与大图自动压缩**：采集时后台识别图片文字并写入搜索字段（默认关闭）；大图按阈值与最大边自动压缩后入库（默认关闭）。
- **3 个可自定义全局快捷键**：纯文本粘贴、切换剪贴板监听、粘贴栈下一项（默认未绑定，可在设置中配置）。

### 4. Windows 稳定性与流畅度修复
- **修复窗口钉住后按回车连环自动粘贴**：当主窗口处于钉住态、搜索/弹窗编辑态或设置/图片查看器/引导/更新等窗口打开时自动停用 Windows 全局 `WH_KEYBOARD_LL` 导航钩子，并阻止钉住状态下误响应 `Enter` 自动粘贴。
- **防回流重复录入与「记录软件内复制」开关**：结合剪贴板序列号（`GetClipboardSequenceNumber`）与自源进程判定阻断软件内复制/粘贴回流导致的顶部重复记录；偏好设置新增「记录软件内复制」开关（**默认关闭**），关闭时所有软件内操作均不入库，开启后仅派生生成内容可按需入库而历史条目复用仍保持去重。
- **修复设置窗口 `0×0` 状态损坏**：阻止最小化、零尺寸、不可见或贴图态几何写入 `window-state.json`，并在还原时自动校验并自愈异常坐标。
- **列表滚动流畅度与交互细节重构**：双列网格从易引发递归测高栈溢出的组件重构为成对双列 `<Virtuoso>` 虚拟列表；在 100% 不透明度时移除 Windows `WS_EX_LAYERED` 减少 DirectComposition 合成闪烁；全局粘贴前安全释放修饰键（`Shift`/`Alt`/`Win`）；修复编辑器/备注弹窗自动聚焦、贴边自动隐藏误触发及重复成功 toast 提示。
- **管理员自启计划任务加固**：改用 XML 导入创建计划任务并回读校验，修正电池供电与多实例并行策略；未配置更新服务端点时不再发起更新检查。

### 5. 新增偏好设置与兼容性

| 设置项 | 默认值 | 说明 |
| --- | --- | --- |
| 外观 › 紧凑模式 | 关闭 | 列表卡片更紧凑 |
| 外观 › 窗口不透明度 | `100%` | 主窗口与图片查看器窗口透明度 |
| 剪贴板 › 记录软件内复制 | 关闭 | 关闭时软件内复制 / 粘贴不入库 |
| 剪贴板 › OCR 自动索引 | 关闭 | 采集时后台识别图片文字并写入搜索字段 |
| 剪贴板 › 大图自动压缩 | 关闭 | 阈值 `2 MB`、最大边 `2560` |
| 敏感内容 › 自定义规则 | 空 | `/正则/` 或关键词 |
| 内容 › 导出使用备注作为文件名 | 开启 | 导出图片时优先用备注命名 |
| 窗口 › 贴边自动隐藏 | 关闭 | 仅 Windows，窗口钉住时贴边收起 |
| 自动归类规则 | 空 | 按内容类型 / 来源应用 / 关键词或正则 |
| 定时自动备份 | 关闭 | 每 `7` 天、保留 `5` 份 |
| 全局快捷键（3 项） | 未绑定 | 纯文本粘贴、切换监听、粘贴栈下一项 |

- **数据库迁移**：新增 `0002_soft_delete.sql`（`clipboard_items.deleted_at` 可空列与索引），已发布数据库可直接升级。
- **依赖与平台能力**：新增 `rqrr`、`base64` 依赖；Windows 离线 OCR 基于系统 `Windows.Media.Ocr`，需安装对应语言包。
- **跨端契约**：新增约 50 个 Tauri 命令与 4 个事件（`clipboard://item-mutated`、`clipboard://listen-status`、`image-viewer://show`、`paste-stack://updated`）。

---

## 核心基础特性

- **轻量本地优先**：剪贴板文本、图片缩略图、SQLite 数据库（启用 FTS5 全文搜索）及配置完全保存在本地目录，支持一键迁移动态数据目录。
- **富内容捕获与预览**：支持纯文本、HTML、RTF、图片、文件列表与色值识别（支持 HEX / RGB / HSL 一键复制），并带独立内容预览窗口与应用拖出能力。
- **敏感内容保护与备份**：自动识别并过滤或脱敏私钥、Token、AWS Key、JWT 等高置信凭证；支持 `.ecopastebak` 加密/未加密完整历史备份包的导入导出（支持合并与覆盖恢复）。

---

## 常用快捷键速查

### 主窗口
| 快捷键 | 说明 |
| --- | --- |
| `Enter` / `CmdOrCtrl+Enter` | 粘贴选中项 / 纯文本粘贴 |
| `CmdOrCtrl+1..0` | 快速粘贴前 10 项 |
| `Space` | 按住预览选中项 |
| `CmdOrCtrl+C` | 复制选中项 |
| `CmdOrCtrl+O` | 打开链接 / 发送邮件 / 定位文件 |
| `CmdOrCtrl+M` | 添加 / 编辑备注 |
| `CmdOrCtrl+D` / `CmdOrCtrl+T` | 收藏 / 置顶选中项 |
| `CmdOrCtrl+Backspace` | 删除选中 / 多选条目 |
| `CmdOrCtrl+Click` / `Shift+Click` | 多选切换 / 连续范围多选 |
| `CmdOrCtrl+F` | 聚焦搜索框 |
| `CmdOrCtrl+P` | 固定 / 取消固定窗口 |
| `Escape` | 依次关闭预览、退出多选、清空筛选或隐藏窗口 |

### 图片查看器
| 快捷键 | 说明 |
| --- | --- |
| `滚轮` / `+` / `-` / `0` / `1` | 缩放、适应窗口、1:1 实际尺寸 |
| `Shift + 滚轮` | 调节窗口不透明度（`20%–100%`） |
| `R` / `Shift+R` | 顺时针 / 逆时针旋转 90° |
| `H` / `V` | 水平 / 垂直翻转 |
| `C` / `M` | 切换框选裁剪 / 轻标注与马赛克 |
| `CmdOrCtrl+Z` / `CmdOrCtrl+Shift+Z` | 标注模式下撤销 / 重做 |
| `T` | 切换 Snipaste 风格极简贴图模式（双击或 `Esc` 退出） |

### 全局快捷键

以下三项可在设置中自定义，默认未绑定：纯文本粘贴、切换剪贴板监听、粘贴栈下一项。

---

## 安装与从源码构建

### 方式一：直接安装
前往本仓库的 **GitHub Releases** 下载对应平台的安装包（Windows 提供 `EcoPaste_1.2.0_x64-setup.exe` 安装向导）。

### 方式二：本地开发环境构建
#### 环境要求
- **Node.js** `>= 20`
- **pnpm** `>= 10`
- **Rust**（stable 工具链，包含 `clippy` 与 `rustfmt`）
- Windows 下需安装 MSVC 构建工具与 WebView2（Windows 10/11 通常已预装）；macOS 下需 Xcode Command Line Tools

#### 常用命令
```bash
# 安装依赖
pnpm install

# 启动开发环境（前端 + Tauri 桌面端）
pnpm dev

# 仅构建前端资源
pnpm build

# 代码规范、格式化与 TypeScript 检查
pnpm lint
pnpm tsc

# Rust 格式、Clippy 与单元测试
cd src-tauri
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
cd ..

# 打包桌面端安装包（例如 Windows NSIS 安装向导）
pnpm tauri build --bundles nsis
```

---

## 更新日志与相关文档

- 更新日志：[简体中文](./CHANGELOG.zh-CN.md) | [English](./CHANGELOG.md)
- 贡献指南：[贡献指南](./CONTRIBUTING.zh-CN.md) | [Contributing Guide](./CONTRIBUTING.md)
- 上游版权与修改说明：[NOTICE](./NOTICE)

## 开源协议

本项目基于 [Apache License 2.0](./LICENSE) 开源，衍生修改说明见 [NOTICE](./NOTICE)。
