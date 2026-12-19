# Changelog

## 1.0.0 (2026-12-19)

Inaugural independent release of **KlipKit** (derivative work under the Apache-2.0 License; full upstream attribution is preserved in [NOTICE](./NOTICE)).

### ✨ Features

- **Independent Brand & Redesigned Desktop UI**: Introduce the `KlipKit` identity (`com.cspyz.klipkit`), `410×600` clipboard window layout with a left icon rail, 4 selectable theme accent colors (`Indigo`, `Teal`, `Vermilion`, `Graphite`), and a cohesive desktop/tray/in-app icon suite.
- **Multi-Select & Batch Operations**: Support checkboxes, `CmdOrCtrl+Click`, `Shift+Click` range selection, and Select All for batch group moves, favorites, deletion, merged copy/paste, and Paste Stack enqueuing.
- **Local Export & Group Workflows**: Export groups or selections to a chosen local directory (with remembered path and quick Open Folder action), export non-sensitive texts to Markdown (`.md`) or plain text (`.txt`), compare any two selected text records with a line-level diff viewer, and stitch 2+ images vertically or horizontally (copy, save as new item, or export PNG).
- **Smart Auto-Group, Views & Drag-and-Drop**: Add priority-ordered Smart Auto-Group rules with retroactive history backfill, list/grid view switching with per-group counts, in-window drag-to-group archiving (including Ungrouped), and batch drag-out of multiple files or merged text to external apps.
- **Standalone Image Viewer**: Support pointer-centered wheel zoom, panning, rotation (`R` / `Shift+R`), lossless flipping (`H` / `V`), cropping (`C`), previous/next navigation, inline note/group/favorite/pin management, Base64 Data URL copy, open in default app, lightweight annotations & irreversible block mosaic (`M` toggle with 5 colors, 3 stroke sizes, undo/redo), PNG/JPG/WebP quality export, Snipaste-style borderless Pin Mode (`T` toggle with drag, zoom, `Shift+Wheel` opacity, hover toolbar, double-click restore), Windows offline OCR, and offline QR code scanning/generation.
- **Text Processing & Regex Search**: Add 17 text transforms (including line deduplication, A–Z/Z–A sorting, URL/IP/Email extraction, HTML & Markdown stripping) via context submenu and previewable Edit Text modal with undo stack, plus `.*` regex search with syntax validation and live match highlighting.
- **Recycle Bin, Paste Stack & Quick Controls**: Add a 7-day soft-delete Recycle Bin and 5-second inline Undo Delete toast, expandable FIFO/LIFO Paste Stack queue preview, Footer quick Plain-Text Paste toggle, 3 customizable global shortcuts (plain-text paste, toggle capture, paste next from stack), and tray left-click toggle plus 5/15-minute pause menu items.
- **Privacy, Backups & Maintenance**: Add custom sensitive-content patterns (`/regex/` or keyword) with 5-second temporary reveal, capture-time large image compression, background OCR auto-indexing, scheduled encrypted `.klipkitbak` auto-backups with retention rotation, and storage maintenance scanning/compression tools.

### 🐛 Bug Fixes

- **Image Viewer & Preview Reliability**: Fixed large images failing to open or requiring an app restart via serialized window creation (`IMAGE_VIEWER_BUILD_LOCK`), resetting hidden pin-mode state on reopen, `read_clipboard_image_data_url` IPC data-URL fallback on webview image load failure, Windows Z-order foreground bring-to-front handling, and preview window measurement guards.
- **Pinned Enter Auto-Paste & Loop Prevention**: Synchronized the Windows `WH_KEYBOARD_LL` navigation hook across pinned, editing, and secondary-window states to stop unintended Enter auto-paste loops, and suppressed internal copy/paste re-recording with a `Record Internal Copy` preference (default OFF).
- **Window State & Focus Ergonomics**: Guarded `window-state.json` persistence against zero-size, minimized, invisible, and transient pin-mode geometries with `0×0` auto-healing on restore; released held modifier keys (`Shift`/`Alt`/`Win`) before simulated `Ctrl+V`; suspended edge auto-hide while editing; and fixed modal focus handoff.
- **Filters, Autostart & Defaults**: Cleared date range, has-note, sort override, and regex flags on `Esc` / empty-state filter reset; fixed Windows admin autostart scheduled tasks being interrupted on battery or multi-instance launches via XML import + validation; set default UI language to `zh-CN`; and skipped update checks when no endpoint is configured.

### ⚡️ Performance

- Replace `VirtuosoGrid` with paired 2-column rows in `<Virtuoso>` to eliminate measurement stack overflows and scroll stutter.
- Pre-lock image card placeholder dimensions, enable async image decoding with capture-time thumbnail pre-generation, switch quick actions to zero-reflow transitions, and disable `WS_EX_LAYERED` at `100%` opacity on Windows to reduce DirectComposition compositing flicker.

### ⚙️ Compatibility & Architecture

- Store KlipKit data and encrypted backups independently (`com.cspyz.klipkit`, `KlipKitData`, `.klipkitbak`) so KlipKit can run side-by-side without overwriting existing installations, while preserving read-only compatibility for legacy `.ecopastebak` backups and first-run legacy database migration.
- Include SQLite migration `0002_soft_delete.sql` (nullable `clipboard_items.deleted_at` column and index) for in-place database upgrades.
