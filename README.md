<div align="center">
  <img src="./public/logo.png" alt="EcoPaste" width="96" height="96" />

  # EcoPaste (Enhanced v1.2.0)

  **A local-first clipboard manager for Windows and macOS — enhanced derivative with rich productivity tools and stability fixes.**

  English | [简体中文](./README.zh-CN.md)

  <br />

  <img alt="Version 1.2.0" src="https://img.shields.io/badge/Version-1.2.0-blue?style=flat-square" />
  <img alt="Tauri v2" src="https://img.shields.io/badge/Tauri-v2-24c8db?style=flat-square" />
  <img alt="Rust first" src="https://img.shields.io/badge/Rust-first-b7410e?style=flat-square" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?style=flat-square" />
  <img alt="Windows" src="https://img.shields.io/badge/Windows-supported-0078d4?style=flat-square&logo=windows&logoColor=white" />
  <img alt="macOS" src="https://img.shields.io/badge/macOS-supported-000000?style=flat-square&logo=apple&logoColor=white" />
  <img alt="License Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-green?style=flat-square" />
</div>

> **Unofficial Community Edition**
> This build is independently maintained by cspyz and is **not affiliated with, sponsored by, or endorsed by** the original author ayangweb or the EcoPasteHub organization. The project name and logo are used solely for attribution; the Apache-2.0 license grants no trademark rights. For the official release, please use [ayangweb/EcoPaste](https://github.com/ayangweb/EcoPaste).
>
> Because the app identifier (`com.cspyz.ecopaste`) differs from the official one (`com.ayangweb.eco-paste`), both builds can coexist on the same machine without overwriting each other, and each keeps its own data directory. To migrate from the official build, export a backup and import it here.

## About & Upstream Attribution

This repository is an enhanced derivative based on the open-source project **[ayangweb/EcoPaste](https://github.com/ayangweb/EcoPaste)** (`v1.1.0`), distributed under the [Apache License 2.0](./LICENSE) with full upstream copyright and notice preserved in [NOTICE](./NOTICE).

EcoPaste uses a **Rust-first Tauri v2 + React 19** architecture: clipboard monitoring, SQLite FTS5 indexing, deduplication, secret redaction, image processing, global shortcuts, and native OS integration run in Rust, while the React frontend focuses on virtualized rendering, keyboard/pointer ergonomics, and secondary tool windows.

---

## What's New in v1.2.0 (Over Upstream v1.1.0)

### 1. Multi-Select, Group Organization & Local Export
- **Save Group / Selected Items to Local Folder**: Right-click any group or use batch selection to export images and files directly to a chosen local directory (remembers your last export path and offers a one-click "Open Folder" shortcut).
- **Batch Text Export**: Export all non-sensitive text items from a group or current selection into a single Markdown (`.md`) or plain-text (`.txt`) file.
- **Full Multi-Select Workflow**: Supports checkboxes, `CmdOrCtrl+Click` toggle, `Shift+Click` cross-page range selection, and Select All with batch group move, favorite, delete, merge-copy/merge-paste, and enqueue to Paste Stack.
- **Two-Item Text Diff Viewer**: Select two non-sensitive text items to open a line-by-line diff modal with addition/deletion counts and quick copy buttons for either side.
- **Lossless Image Stitching**: Select 2 or more images (including single-image file records) to stitch them vertically or horizontally—copy to clipboard, save as a new history entry, or export PNG.
- **Smart Auto-Group Rules**: Automatically route captured items to custom groups by kind, source app, or keyword/regex; reorder rule priorities up/down and apply rules retroactively to existing history.
- **Drag-to-Group & Batch Drag-Out**: Drag items onto any group (including "Ungrouped") to archive them in place, or drag a multi-selection out to external apps as multiple files or merged text.
- **List / Grid View & Group Counts**: Toggle between list and grid views from the group menu, with live item counts shown on each group.

### 2. Standalone Image Viewer, Annotator & Pin Mode
- **Dedicated Image Viewer**: Pointer-centered wheel zoom, click-and-drag panning, `1:1` actual size vs. fit-to-window, prev/next item navigation, inline note/group/favorite/pin/delete controls, Copy Base64 Data URL, and open in system default app.
- **Transforms, Lightweight Annotations & Irreversible Mosaic**: Rotate (`R` / `Shift+R`), lossless flip (`H` / `V`), drag-to-crop (`C`), and **Annotate Mode (`M`)** with rectangles, arrows, highlighter, and irreversible block mosaic (5 preset colors, 3 stroke/block sizes, undo/redo/clear, and copy / save as new / export PNG).
- **Multi-Format Export with Quality Slider**: Export lossless original **PNG**, or encode **JPG / WebP** directly with an adjustable quality slider (`10%–100%`).
- **Snipaste-Style Borderless Pin Mode (`T`)**: Hides toolbars into a floating always-on-top frame with drag-to-move window positioning, wheel zoom, `Shift+Wheel` window opacity (`20%–100%`), subtle hover controls, and double-click or `Esc` to restore.
- **Offline OCR & QR Tools**: Extract text from images using Windows local OCR and copy automatically; generate QR codes from text records and offline-decode QR codes from images with one-click copy or URL open.

### 3. Search, Text Transforms, Recycle Bin & Workflows
- **Regex Search & Highlighting**: Added a `.*` regex toggle with inline syntax validation in the search bar and live keyword/regex highlighting across text summaries, notes, and file names, plus recent search history for quick reuse.
- **Unified Filter Popover & One-Click Reset**: Consolidated source-app filtering into the advanced filter popover (time range, has-note, temporary sort, source app) to give the search input more room; `Esc` and the empty-state reset button clear all active filters cleanly.
- **17 Text Cleaning & Format Transforms**: Context submenu for instant in-place transforms plus a previewable **Edit Text** modal with local undo stack (`Ctrl+Z`), covering trim, collapse blank lines, dedupe lines, sort lines A–Z / Z–A, upper/lower case, JSON pretty/minify, URL & Base64 encode/decode, extract URLs / IPs / Emails, and strip HTML / Markdown.
- **7-Day Soft-Delete Recycle Bin & 5s Undo Toast**: Deleted items move to a soft-delete bin with a 5-second inline Undo toast; the Recycle Bin modal supports paginated browsing, single/page restore, permanent delete, and auto-purge after 7 days with reference-checked image cleanup.
- **Paste Stack & Quick Toggles**: Expandable FIFO/LIFO Paste Stack queue preview with per-item removal, timed/indefinite capture pause, and Footer toggles for **Plain-Text Paste** and Recycle Bin badge.
- **Scheduled Auto-Backups & Storage Maintenance**: Scheduled local ZIP snapshot backups to a configurable folder (defaulting to the `auto-backups` subfolder), "Back Up Now" + "Open Folder" controls, missing-file scan, orphan image cleanup, and large-image compression.
- **Custom Sensitive Rules & Temporary Reveal**: Extend the built-in private key / token / AWS key / JWT detection with custom rules (`/regex/` or keyword), and temporarily reveal the original text of a sensitive item for 5 seconds.
- **OCR Auto-Index & Large Image Compression**: Recognize image text in the background at capture time and index it for search (off by default), and compress oversized images by threshold and max dimension before storing (off by default).
- **3 Customizable Global Shortcuts**: Paste as plain text, toggle clipboard capture, and paste next from the Paste Stack (unbound by default, configurable in Preferences).

### 4. Windows Reliability & Smoothness Fixes
- **Pinned Window `Enter` Auto-Paste Fix**: Syncs the Windows `WH_KEYBOARD_LL` navigation hook so pinning the clipboard window, editing inputs, or opening secondary windows disables global nav interception and prevents accidental repeated pasting on `Enter`.
- **Anti-Loop & Internal Copy Suppression (`recordInternalCopy`)**: Uses clipboard sequence numbers (`GetClipboardSequenceNumber`), clipboard/foreground owner PID matching, and `isReplay` tracking to stop in-app copy/paste operations from duplicating history items. A dedicated **Record Internal Copy** preference switch (default **OFF**) lets you choose whether derived in-app outputs enter history.
- **Preferences Window `0×0` Capsule Recovery**: Validates saved window geometry against zero/minimized/invisible/transient/pin-mode states and auto-heals corrupted `window-state.json` bounds on restore.
- **Scroll Smoothness & DirectComposition Stability**: Replaced recursive-measurement `VirtuosoGrid` with paired 2-column rows in `<Virtuoso>`, disabled `WS_EX_LAYERED` at 100% opacity to avoid flicker, released held modifier keys (`Shift`/`Alt`/`Win`) before simulated `Ctrl+V`, fixed editable modal focus handoff & edge-hide guards, and removed duplicate copy toasts.
- **Hardened Admin Autostart Scheduled Task**: Scheduled tasks are now created via XML import with read-back validation, fixing battery-power interruption and multi-instance serialization; update checks are skipped entirely when no update endpoint is configured.

### 5. New Preferences & Compatibility

| Preference | Default | Notes |
| --- | --- | --- |
| Appearance › Compact mode | Off | Denser list cards |
| Appearance › Window opacity | `100%` | Opacity for the clipboard and Image Viewer windows |
| Clipboard › Record internal copy | Off | In-app copy/paste is not recorded while off |
| Clipboard › OCR auto-index | Off | Recognize image text at capture time and index it for search |
| Clipboard › Compress large images | Off | `2 MB` threshold, `2560` max dimension |
| Sensitive content › Custom patterns | Empty | `/regex/` or keyword |
| Content › Use note as export filename | On | Prefer the note when naming exported images |
| Window › Edge auto-hide | Off | Windows only, tucks the pinned window against a screen edge |
| Auto-group rules | Empty | By kind / source app / keyword or regex |
| Scheduled auto-backup | Off | Every `7` days, keep `5` snapshots |
| Global shortcuts (3) | Unbound | Paste as plain text, toggle capture, paste next from stack |

- **Database Migration**: Adds `0002_soft_delete.sql` (nullable `clipboard_items.deleted_at` column and index); existing databases upgrade in place.
- **Dependencies & Platform Capabilities**: Adds `rqrr` and `base64`; offline OCR uses the system `Windows.Media.Ocr` engine and requires the matching language pack.
- **Cross-Layer Contracts**: Adds ~50 Tauri commands and 4 events (`clipboard://item-mutated`, `clipboard://listen-status`, `image-viewer://show`, `paste-stack://updated`).

---

## Core Foundation Features

- **Local-First Storage**: Keeps history text, thumbnails, SQLite FTS5 database, icons, and settings locally, with configurable storage directory migration.
- **Rich Format Support**: Captures plain text, HTML, RTF, images, file paths, and CSS colors (with HEX/RGB/HSL quick copy), plus dedicated preview and native drag-out to external apps.
- **Privacy & Encrypted Backups**: Automatically filters or redacts high-confidence secrets (private keys, service tokens, AWS keys, JWTs) and supports encrypted `.ecopastebak` full history export/import with merge or overwrite restore.

---

## Shortcuts Quick Reference

### Clipboard Window
| Shortcut | Action |
| --- | --- |
| `Enter` / `CmdOrCtrl+Enter` | Paste selected / Paste as plain text |
| `CmdOrCtrl+1..0` | Quick paste first 10 items |
| `Space` | Hold to preview selected item |
| `CmdOrCtrl+C` | Copy selected item |
| `CmdOrCtrl+O` | Open link / Send email / Reveal in explorer |
| `CmdOrCtrl+M` | Add / edit note |
| `CmdOrCtrl+D` / `CmdOrCtrl+T` | Favorite / Pin item |
| `CmdOrCtrl+Backspace` | Delete selected / batch items |
| `CmdOrCtrl+Click` / `Shift+Click` | Toggle multi-select / select range |
| `CmdOrCtrl+F` | Focus search box |
| `CmdOrCtrl+P` | Pin / unpin clipboard window |
| `Escape` | Step back: preview → selection → filters → hide window |

### Image Viewer
| Shortcut | Action |
| --- | --- |
| `Wheel` / `+` / `-` / `0` / `1` | Zoom, fit window, 1:1 actual size |
| `Shift + Wheel` | Adjust window opacity (`20%–100%`) |
| `R` / `Shift+R` | Rotate 90° clockwise / counter-clockwise |
| `H` / `V` | Flip horizontal / vertical |
| `C` / `M` | Toggle crop / annotate & mosaic mode |
| `CmdOrCtrl+Z` / `CmdOrCtrl+Shift+Z` | Undo / redo in annotate mode |
| `T` | Toggle borderless pin mode (double-click or `Esc` to exit) |

### Global Shortcuts

The following three are customizable in Preferences and unbound by default: paste as plain text, toggle clipboard capture, paste next from the Paste Stack.

---

## Installation & Building from Source

### Option 1: Prebuilt Installer
Download the installer from **GitHub Releases** (Windows NSIS setup: `EcoPaste_1.2.0_x64-setup.exe`).

### Option 2: Build from Source
#### Prerequisites
- **Node.js** `>= 20`
- **pnpm** `>= 10`
- **Rust** (stable toolchain with `clippy` and `rustfmt`)
- Windows: MSVC build tools & WebView2 runtime; macOS: Xcode Command Line Tools

#### Commands
```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Build frontend bundle only
pnpm build

# Run Biome checks and TypeScript typechecking
pnpm lint
pnpm tsc

# Run Rust formatting, Clippy, and unit tests
cd src-tauri
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
cd ..

# Build Windows NSIS installer
pnpm tauri build --bundles nsis
```

---

## Changelog & Links

- Changelog: [English](./CHANGELOG.md) | [简体中文](./CHANGELOG.zh-CN.md)
- Contributing: [Contributing Guide](./CONTRIBUTING.md) | [贡献指南](./CONTRIBUTING.zh-CN.md)
- Upstream Attribution: [NOTICE](./NOTICE)

## License

EcoPaste is licensed under the [Apache License 2.0](./LICENSE). See [NOTICE](./NOTICE) for attribution and modification details.
