# Changelog

## 1.2.0 (2026-12-09)

Enhanced derivative release built upon [EcoPaste v1.1.0](https://github.com/EcoPasteHub/EcoPaste/releases/tag/v1.1.0).

### ✨ Features

* add save-group and batch selection export to a chosen local folder with remembered path and open-folder prompt
* add batch and per-group Markdown (`.md`) and plain-text (`.txt`) export for non-sensitive text items
* add full multi-select workflow (checkboxes, `CmdOrCtrl+Click`, `Shift+Click` range, select all) with batch move, favorite, delete, merge copy/paste, and Paste Stack enqueue
* add side-by-side line diff comparison modal for any two selected non-sensitive text items
* add lossless vertical/horizontal image stitching across 2+ selected images (copy, save as new item, or export PNG)
* add standalone Image Viewer with pointer-centered wheel zoom, panning, rotate (`R`/`Shift+R`), lossless flip (`H`/`V`), crop (`C`), prev/next navigation, inline metadata management, Base64 Data URL copy, and open in default app
* add Image Viewer lightweight annotator & irreversible mosaic (`M` toggle with rectangle, arrow, highlighter, block mosaic, 5 colors, 3 stroke/block sizes, undo/redo) plus PNG / JPG / WebP export with quality slider
* add Snipaste-style borderless Pin Mode (`T` toggle with window drag, wheel zoom, `Shift+Wheel` opacity adjustment, hover bar, and double-click restore)
* add offline image OCR (Windows) plus offline QR code generation and decoding
* add 17 text transforms (including line dedupe, sort A–Z / Z–A, extract URLs / IPs / Emails, strip HTML & Markdown) via context submenu and previewable Edit Text modal with undo stack
* add `.*` regex search mode with syntax validation and live match highlighting across summaries, notes, and file names
* add 7-day soft-delete Recycle Bin modal and 5-second inline Undo Delete toast with image reference-checked cleanup
* add expandable FIFO/LIFO Paste Stack queue preview, timed/indefinite capture pause, and Footer quick Plain-Text Paste toggle
* add Smart Auto-Group Rules with priority reordering and retroactive backfill, scheduled auto-backups, and storage maintenance cleanup/compression
* add in-window drag-to-group archiving (including "Ungrouped") and batch drag-out to external apps (multiple files or merged text)
* add list / grid view toggle and per-group item counts
* add custom sensitive-content rules (`/regex/` or keyword) and 5-second temporary reveal for sensitive items
* add capture-time large image compression (configurable threshold and max dimension) and OCR auto-indexing into the search field
* add recent search history plus window opacity and edge auto-hide (Windows) preferences
* add 3 customizable global shortcuts: paste as plain text, toggle clipboard capture, paste next from stack (unbound by default)
* add tray left-click window toggle and 5 / 15 minute capture pause menu items

### 🐛 Bug Fixes

* fix repeated auto-paste when pressing `Enter` on a pinned clipboard window by syncing the Windows `WH_KEYBOARD_LL` navigation hook across pinned, editing, and secondary-window states
* prevent in-app copy/paste loops from re-recording duplicate history items and add the `Record Internal Copy` setting switch (default OFF)
* guard `window-state.json` persistence against zero-size, minimized, invisible, transient, and pin-mode states and auto-heal corrupted `0×0` geometry on restore
* release held modifier keys (`Shift`/`Alt`/`Win`) before simulated `Ctrl+V`, suspend edge-hide while editing, fix editable modal focus handoff, and eliminate duplicate copy toasts
* clear date range, has-note, sort override, and regex flags on `Esc` / empty-state filter reset, and fix `auto-backups` folder copy with an Open Folder button
* fix the admin autostart scheduled task being interrupted on battery power or serialized across instances (now created via XML import with read-back validation)
* skip update checks entirely when no update endpoint is configured

### ⚡️ Performance

* replace `VirtuosoGrid` with paired 2-column rows in `<Virtuoso>` to eliminate recursive measurement stack overflows and scroll stutter
* disable `WS_EX_LAYERED` at 100% opacity on Windows to reduce DirectComposition compositing flicker

### ⚙️ Settings & Compatibility

* add new preferences with defaults: compact mode (off), window opacity (`100%`), Record Internal Copy (off), OCR auto-index (off), large image compression (off, `2 MB` threshold, `2560` max dimension), custom sensitive patterns (empty), use note as export filename (on), edge auto-hide (off, Windows only), auto-group rules (empty), scheduled auto-backup (off, every `7` days, keep `5`)
* add database migration `0002_soft_delete.sql` (nullable `clipboard_items.deleted_at` column and index); existing databases upgrade in place
* add `rqrr` and `base64` dependencies; offline OCR uses the system `Windows.Media.Ocr` engine and requires the matching language pack
* add ~50 Tauri commands and 4 events (`clipboard://item-mutated`, `clipboard://listen-status`, `image-viewer://show`, `paste-stack://updated`)
* `set_clipboard_window_pinned` now takes an additional `AppHandle` argument

## [1.1.0](https://github.com/EcoPasteHub/EcoPaste/compare/v1.0.0...v1.1.0) (2026-07-22)

### ✨ Features

* add image save context menu ([#1353](https://github.com/EcoPasteHub/EcoPaste/issues/1353)) ([746cc05](https://github.com/EcoPasteHub/EcoPaste/commit/746cc0558d656ddb694c47c81a46549b89139c79))
* add nightly update channel support ([#1350](https://github.com/EcoPasteHub/EcoPaste/issues/1350)) ([9544725](https://github.com/EcoPasteHub/EcoPaste/commit/95447258f9e443d5285d46b775c7279d3d14fddc))

### 🐛 Bug Fixes

* correct timezone offset for legacy data import ([#1338](https://github.com/EcoPasteHub/EcoPaste/issues/1338)) ([d6ea9ed](https://github.com/EcoPasteHub/EcoPaste/commit/d6ea9ed4d1ce6af99673a53a3c1ed78068f83d53))
* deduplicate Windows autostart entries ([#1355](https://github.com/EcoPasteHub/EcoPaste/issues/1355)) ([0d87458](https://github.com/EcoPasteHub/EcoPaste/commit/0d87458b70323da27456cfaa16b51dcde9ea220e))
* prevent app freezes that may cause history loss ([#1342](https://github.com/EcoPasteHub/EcoPaste/issues/1342)) ([7a75196](https://github.com/EcoPasteHub/EcoPaste/commit/7a75196e90f4a4abfb49d9f84c591d80c735a468))
* quote windows autostart paths ([#1369](https://github.com/EcoPasteHub/EcoPaste/issues/1369)) ([d9d718e](https://github.com/EcoPasteHub/EcoPaste/commit/d9d718e456173e62f112ebd96609c049a331a1e8))
* retry Windows clipboard reads for screenshot capture ([#1367](https://github.com/EcoPasteHub/EcoPaste/issues/1367)) ([e6f7e80](https://github.com/EcoPasteHub/EcoPaste/commit/e6f7e80e83ae18681a976929d710d99119168866))
* show logo for clipboard items without source app ([#1370](https://github.com/EcoPasteHub/EcoPaste/issues/1370)) ([ad9eee0](https://github.com/EcoPasteHub/EcoPaste/commit/ad9eee0f1b7e3abe6546d4b3ac0fc8d4899bd5cb))
* skip invalid legacy import rows ([#1326](https://github.com/EcoPasteHub/EcoPaste/issues/1326)) ([c0f2d58](https://github.com/EcoPasteHub/EcoPaste/commit/c0f2d587677ab51f9c707f1e50fda6a83ce78a3e))
* update beta preference copy ([#1329](https://github.com/EcoPasteHub/EcoPaste/issues/1329)) ([185bb25](https://github.com/EcoPasteHub/EcoPaste/commit/185bb2520e8ce90da8246c0c73b1ce87e54403e5))

## [1.0.0](https://github.com/EcoPasteHub/EcoPaste/compare/v0.6.0-beta.3...v1.0.0) (2026-07-03)

This is a fully refactored version of EcoPaste. The app is lighter, faster, and more stable overall.

### ✨ Features

- EcoPaste can now open on Windows without taking focus from other windows.
- Added a Windows Win+V toggle, so EcoPaste can replace the system clipboard panel.
- Added first-run onboarding for permissions, shortcuts, ignored apps, and legacy data import.
- Added source app detection and ignored apps, so you can control which apps are excluded from clipboard history.
- Added capture preferences for saved content types, size limits, and priority.
- Added sensitive content protection to automatically skip high-risk content such as private keys, tokens, AWS keys, and JWTs.
- Added full content preview for text, image, and file records.
- Added drag-out support for dragging text, rich text, images, and file records into external apps.
- Added deletion protection for favorites and pinned items.
- Added preference search and preference reset.
- Backup import and export now support encrypted backups and merge import.
- Added a Windows administrator launch setting.
- Moved software updates into a dedicated window for checking, downloading, and installing new versions.
- More new features are ready for you to download, try, and explore.

### 🐛 Bug Fixes

- Fixed autostart not working when EcoPaste runs as administrator on Windows.

### ⚡️ Performance

- Clipboard monitoring, search, list rendering, and content preview are faster and more stable.
- App startup, everyday usage, and background resource usage have been further optimized.
- Image thumbnails, app icons, and file icons now load more efficiently.
- Added lightweight mode to reduce background refresh work and memory usage after the window is hidden.

### ⚠️ Upgrade Notice

- This refactored version only supports macOS and Windows.
- This version supports migrating history data from the legacy app during first-run onboarding.
