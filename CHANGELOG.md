# CHANGELOG — NEXORA by AXIRON

All notable changes to project documentation, specifications, and (future) application code are recorded in this file.  
Format follows semantic versioning principles (`MAJOR.MINOR.PATCH`).  
**Current Phase:** `G3.2 — SUPABASE CLOUD FREE-TIER SANDBOX PACKAGE READY (Zero-Local-Toolchain)`. All prior specs (`v0.1`–`v0.4_remediation`, `08_GATE_1_CONSOLIDATION_AND_G3_1`) preserved untouched.

---

## [1.6.6-pdf-align] — 2026-12-25 (PDF Shell, POS 4-Col/F2/F12 & Tabbed Ctrl+K Alignment)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — protected files & `localStorage["NEXORA_UI_MOCK_ONLY"]` untouched)
- **PDF Global Shell:** Added `NEXORA Retail` bottom sidebar badge, pill-style `Ctrl+K` search trigger, mock store chip (`Toko Utama`), and Owner/role profile avatar chip synced to active role (`#topProfileRole`).
- **POS Desktop (`Gambar 04`):** Added green `POS MODE` pill, `F2: Barcode` shortcut hint, 4-column desktop catalog grid (`>= 1280px`), `F12` shortcut badge on `#btnCheckout`, and live keyboard handlers (`F2` focuses `#posSearch`, `F12` triggers checkout when cart non-empty).
- **Global Search (`Gambar 31`):** Added category tabs (`Semua`, `Modul`, `Produk`, `Transaksi`, `Pelanggan`) inside `#cmdLauncher`.
- Updated build identity label to `1.6.6-pdf-align`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.6.5-ui-polish] — 2026-12-25 (Dynamic `aria-pressed` Sync & Button Hygiene)
### Improved (`index.html`, `app.js`, `CHANGELOG.md` — `styles.css`, protected files, and `localStorage["NEXORA_UI_MOCK_ONLY"]` untouched)
- Synced dynamic `aria-pressed` attributes on `#langId`, `#langEn`, `#wsBtnMgmt`, and `#wsBtnPos` whenever language or workspace changes in `app.js`.
- Added explicit `type="button"` to all 24 remaining `<button>` elements in `index.html`.
- Updated build identity label to `1.6.5-ui-polish`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.6.4-ui-polish] — 2026-12-25 (A11y `alt`/`aria-pressed` & Drawer Label Localization)
### Fixed (`index.html`, `app.js`, `CHANGELOG.md` — `styles.css`, protected files, and `localStorage["NEXORA_UI_MOCK_ONLY"]` untouched)
- Added `alt="Product preview"` on `#pmPreview` dynamic `<img>` and explicit `type="button"` + `aria-pressed` on topbar workspace/language toggles (`#wsBtnMgmt`, `#wsBtnPos`, `#langId`, `#langEn`).
- Localized remaining hardcoded drawer notes (`lblDueShort`, `noteResDecRules`, `noteLoyPending`) across `I18N.id` and `I18N.en` with zero duplicate keys.
- Updated build identity label to `1.6.4-ui-polish`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.6.3-ui-sprint] — 2026-12-25 (Contrast, A11y Focus, Reduced Motion, I18N & POS Sync Polish)
### Improved (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — protected files & `localStorage["NEXORA_UI_MOCK_ONLY"]` untouched)
- **Contrast (WCAG AA):** Upgraded `--muted` from `#64748B` (`4.08:1` on `#E9EEF5`) to `#475569` (`6.50:1` on `#E9EEF5`, `7.58:1` on `#FFFFFF`).
- **Accessibility & Motion:** Added explicit `outline` on `:focus-visible` and added `@media (prefers-reduced-motion: reduce)` rule in `styles.css`.
- **Responsive Mobile Clearance:** Added `padding-bottom: 120px` on `#tab-pos-checkout.active` (`<= 768px`) so `#mobilePosCartBar` never covers the bottom catalog card.
- **I18N Consistency:** Localized remaining hardcoded strings in `app.js` (`purRetQueueBadge`, `Dokumen RCV`, stock card balance summary, and quarantine invariant note) with zero duplicate keys.
- **POS Sync Polish:** Refreshed `checkPosSoftLease()` after successful `saveState()` in popup mode (`?mode=pos`, still explicitly best-effort client-side coordination).
- Updated build identity label to `1.6.3-ui-sprint`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.6.2-ux-polish] — 2026-12-25 (I18N Duplicate Cleanup & Full Verification)
### Fixed (`index.html`, `app.js`, `CHANGELOG.md` — `styles.css`, `seed.js`, `*.sql`, `webhook-payment-ingress.ts`, `_ARCHIVE_OLD_DRAFTS/`, PDF/PNG untouched)
- Removed duplicate `btnDetail` key in `I18N.id` and `I18N.en` (fixed `I18N.en.btnDetail` previously overwritten from `"Details"` to `"Detail"`).
- Verified zero remaining duplicate keys across all `I18N.id`/`I18N.en` entries with 100% key parity (`onlyInId=[]`, `onlyInEn=[]`) and zero duplicate HTML IDs.
- Updated build identity label to `1.6.2-ux-polish`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.6.1-placeholder-cleanup] — 2026-12-25 (Label Cleanup & Full Browser Verification)
### Fixed (`index.html`, `app.js`, `CHANGELOG.md` — `styles.css`, `seed.js`, `*.sql`, `webhook-payment-ingress.ts`, `_ARCHIVE_OLD_DRAFTS/`, PDF/PNG untouched)
- Removed remaining hardcoded `"≤ 3"` labels from `I18N.id` / `I18N.en` (`repLowTitle`, `lowStockPlaceholderBadge`) and matching fallback text in `index.html`, explicitly marking low-stock threshold as demo default placeholder (`Pending Owner`).
- Replaced hardcoded `x.pos <= 3` in `#repLowBody` with configurable `lowStockThreshold` variable (`DEFAULT_LOW_STOCK_THRESHOLD = 3`, demo default only).
- Updated build identity label to `1.6.1-placeholder-cleanup`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.6.0-final-32visual-alignment] — 2026-12-25 (Phase 3–5 Final 32-Visual UI Alignment)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — zero changes to `seed.js`, `*.sql`, `webhook-payment-ingress.ts`, `_ARCHIVE_OLD_DRAFTS/`, or PDF/PNG references)
- **Phase 3 — Operational Depth (Visuals `02`, `17`, `08`, `13`, `21`, `32`, `28`, `06`, `23`):**
  - `#tab-purchasing`: Added PO/Receiving workflow stepper, read-only Supplier Directory cards (`[data-detail-supplier]` drawer), and separated return queue summary badge (`Sales Return` vs `Purchase Ref.`).
  - `#tab-finance`: Added simulated `Kas Laci Kasir`, `Bank / QRIS / Non-Tunai`, and `TAX-01` (`Pending Owner`) account cards.
  - `#tab-inventory`: Added SKU Stock Card drawer (`[data-stock-card]`) reusing `escapeHtml()`, `renderSummaryBox()`, and `renderTimeline()` with `QRN-A1` `availBal = 0` invariant note.
  - `#tab-reports`: Added offline SVG payment-method analytics chart (`#repSalesChart`) and audit log text search (`#auditSearch`) with XSS escaping.
- **Phase 4 — Policy-Gated Read-Only Shells (Visuals `01`, `03`, `19`, `22`, `25`, `29`):** Added non-destructive Governance & Policy Shells grid in `#tab-settings` (`TAX-01`, `DEC-05`, UI RBAC disclaimer, `LOY-01`, `DEC-04` Deferred, `PRM-01`).
- **Phase 5 — Future Scope Blueprints (Visuals `05`, `09`, `10`, `14`, `31`):** Added read-only Future Scope reference cards in `#tab-settings` (`Multi-Branch`, `Hardware`, `Inter-Branch Transfer`, `System Health / DEC-06`, `HR`).
- **Governance:** Updated build identity badge in both `#tab-dashboard` and `#tab-settings` to `1.6.0-final-32visual-alignment`. `CP-04` remains `NOT AUTHORIZED (LOCKED)`.

## [1.5.0-phase2-nav-ux] — 2026-12-25 (Phase 2 — Navigation, Search, Drawers & Mobile UX)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — zero changes to `seed.js`, `*.sql`, `webhook-payment-ingress.ts`, `_ARCHIVE_OLD_DRAFTS/`, or PDF/PNG references)
- **Visual `07` (`#cmdLauncher`, alias `07/31`):** Grouped command launcher results into `Modul`, `Produk`, `Pelanggan`, and `Transaksi`, with XSS-escaped session-local *recent search* chips (`#cmdRecent`).
- **Visual `12` (`#dashE2eFlow`, alias `12/32`):** Added clickable offline end-to-end operational flow diagram (`Master & SKU → Pembelian → Persediaan → Reservasi → Kasir (POS) → Keuangan → Laporan`).
- **Visual `24` (`#notifPanel`):** Added unread counter badge (`#notifBadge`), category filter chips (`Semua`/`Stok`/`Pesanan`/`Sistem`), and session-only `Tandai Dibaca` action.
- **Visual `11` (`#tab-customers`) & Visual `26` (`#tab-pos-history`):** Added detail drawer buttons (`[data-detail-cust]`, `[data-detail-sale]`) using `#contextDrawer` + `escapeHtml()` + `renderSummaryBox()`, plus search/method filter controls on `#tab-pos-history`.
- **Visual `30` (`#tab-pos-checkout` mobile):** Added sticky mobile cart summary bar (`#mobilePosCartBar`) with item count, running total, and jump-to-cart action at `<= 768px`.

## [1.4.0-phase1-p1-1-to-p1-5] — 2026-12-25 (Owner Gate GO — Phase 1 Implementation P1.1–P1.5)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — zero changes to `seed.js`, `*.sql`, `webhook-payment-ingress.ts`, `_ARCHIVE_OLD_DRAFTS/`, or PDF/PNG references)
- **P1.1 Shared Components & Security Hardening:** Added `escapeHtml()` XSS sanitization across `#contextDrawer` (`[data-detail-res]`, `#btnRecInspect`), `renderSummaryBox()` (`RT-CMP-13` 7-attribute Summary Box contract), `renderTimeline()`, dialog `Tab`/`Shift+Tab` focus trap + `Escape` focus restore, and configurable `lowStockThreshold = 3` placeholder (`PENDING OWNER`).
- **P1.2 Visual 20 & 16 (Single Read-Only ViewModel):** Added pure zero-mutation `computeDashboardViewModel(state, periodKey)` using local date keys (`YYYY-MM-DD`, fixing UTC vs WIB `trend7d[]` bucketing) with `margin`/`cogs`/`tax = null` (`DEC-04`/`TAX-01` pending Owner) and `totalQuarantineAvail = 0` invariant. Added session-only in-tab switcher `#dashViewOps` ↔ `#dashViewExec` (zero `localStorage` write) with `#dashExecView` executive KPIs, period selector, SVG trend + category donut chart, Top 5, and stock risk table.
- **P1.3 Visual 04 & 18 (Shared POS Engine & Best-Effort Sync):** Added session-only in-tab switcher `#posViewStd` ↔ `#posViewCompact` sharing the single POS engine without cart loss. Added `Pajak / PPN 11% (Placeholder — Pending Owner)` row (`#cartTaxPlaceholder`). Added client-side best-effort cross-window write coordination (`_rev` + `_updatedAt`, Web Locks API `ifAvailable` ping, `focus`/`visibilitychange` re-read, and `?mode=pos` soft-lease duplicate popup warning banner `#posLeaseBanner`; explicitly NOT claimed DB-atomic).
- **P1.4 Visual 15 (DEC-01/02/03 Detail Drawer):** Upgraded `[data-detail-res]` drawer to use `escapeHtml()`, `renderSummaryBox()`, and `renderTimeline()` with explicit mock location ID disclaimer (`POS-A1`/`GUD-A1`/`QRN-A1`).
- **Mobile Overflow Fix:** Added `min-width: 0; max-width: 100%;` on `.main`, `.content`, `.tab-panel`, `.card`, and flexible `.filters` wrapping on `<= 768px` to resolve `#tab-inventory` horizontal overflow at `390×844`.
- **Governance:** `GOV-04`/`GOV-05`/`DEC-01`..`DEC-03` preserved; `DEC-04`..`DEC-07` & `TAX-01` remain `PENDING OWNER`; `CP-04` remains `NOT AUTHORIZED`.

## [1.3.1-pdf-sidebar-accordion] — 2026-12-25 (PDF Accordion Dropdown Sidebar)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — zero changes to `seed.js`, `_ARCHIVE_OLD_DRAFTS/`, or SQL files)
- Upgraded left Management sidebar (`#navMgmt`) to collapsible **accordion dropdown groups** with local offline SVG line icons, rotating chevrons, soft-blue expanded parent state, bullet sub-items, and direct `POS (Kasir)` popup launcher (`#sideBtnPos`).
- Kept all 10 existing `.nav-btn[data-tab]` elements unique with zero duplicate IDs; preserved role-gating and `nav[hidden]` isolation.
- Added subtle `Planned`/`Pending`/`Future` indicators for `Loyalitas`, `Pajak & Kepatuhan`, `Perangkat & Hardware`, and `Manajemen Cabang` (zero fake business logic).
- Updated build identity badge to `1.3.1-pdf-sidebar-accordion`.

## [1.3.0-pdf-ui-phase1-pos-popup] — 2026-12-25 (Owner-Locked PDF Design Phase 1 + POS Popup Window)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — zero changes to `seed.js`, `_ARCHIVE_OLD_DRAFTS/`, or SQL files)
- **Dashboard (`Gambar 20`):** Added offline SVG 7-Day Sales Trend Chart (`#dashTrendChart`), structured Quick Actions pastel grid (`Aksi Cepat`), and live Low Stock Alerts panel (`Peringatan Stok Menipis`, Rak Kasir `≤ 3`).
- **POS 3-Column (`Gambar 04`/`18`):** Upgraded checkout to 3-column layout (`Kategori Produk` sidebar with live counts | `Daftar Produk` | `Keranjang Belanja` with payment method pills synced to `#posMethod`).
- **Detached POS Popup Window (`?mode=pos`):** Clicking POS buttons opens `index.html?mode=pos` in a dedicated popup register window (`body.pos-popup-mode` with `#posPopupBar`), falls back smoothly in-tab if blocked, and syncs live across windows via `storage` events (respecting `RECOVERY_REQUIRED`).
- **Reservations (`Gambar 15`):** Added 4-KPI summary strip and order detail drawer trigger (`[data-detail-res]`) using `#contextDrawer`.

## [1.2.1-cp03-audit-remediation] — 2026-12-25 (CP-03 Audit Remediation Patch)
### Fixed (`app.js`, `CHANGELOG.md` only — zero changes to `index.html`, `styles.css`, `seed.js`, `_ARCHIVE_OLD_DRAFTS/`, or SQL files)
- **Finding 01 (CRITICAL — Recovery Guard):** Added `guardRecovery()` early-return across all state/memory mutation handlers (POS/checkout, cart, receiving, Purchase Return, Sales Return, product create/edit, transfer, reservation/reconciliation, customer, expense, asset, shift, role change, `logAudit`, and `migrateState()` when invoked outside explicit validated recovery). Explicit recovery (`attemptStorageRecovery()`, `#btnRecReset`, `doReset()`) remains functional and verified.
- **Finding 02 (MAJOR — Deterministic Receiving ID):** Added `nextReceivingId(list)` and upgraded `migrateState()` / `#btnRcvSave` to scan all existing IDs (`max sequence` + deduplication `Set`) so valid IDs stay untouched, missing/duplicate IDs resolve deterministically with zero collisions across reloads.
- **Finding 03 (MAJOR — Strict Purchase Return Validation):** Enforced `sku === rcv.sku` (dropdown synced to source receiving SKU) and `0 < qty <= remainingQty` on `#btnPrSave` while preserving zero automatic impact on stock, COGS, Finance, or Inventory Valuation (`decisionStatus: "PENDING_OWNER_DECISION"`).

## [1.2.0-cp03-mgmt-workspace] — 2026-12-25 (CP-03 Management Workspace — UI Mock Only)
### Added / Updated (`index.html`, `styles.css`, `app.js`, `CHANGELOG.md` — zero changes to `seed.js`, `_ARCHIVE_OLD_DRAFTS/`, or SQL files)
- **9-Module Ownership & Zero Duplicate IDs (R7):** Preserved all 10 Management tab IDs (`#tab-dashboard`, `#tab-inventory`, `#tab-reservations`, `#tab-reconcile`, `#tab-purchasing`, `#tab-customers`, `#tab-finance`, `#tab-assets`, `#tab-reports`, `#tab-settings`) and all 3 POS tab IDs (`#tab-pos-checkout`, `#tab-pos-shift`, `#tab-pos-history`). Added direct cross-navigation hub/pills to primary owner tabs without duplicating panels or IDs.
- **Sales Return vs Purchase Return Separation (R8, R9, R10):** Preserved `returns[]` & `#returnModal` strictly for POS Sales Returns. Added separate `#purchaseReturnModal` and `purchaseReturns[]` (backward-compatible in `migrateState(s)`) in `#tab-purchasing` with fields `id`, `sourceReceivingId`, `status` (`DRAFT`/`RECORDED`), `decisionStatus` (`PENDING_OWNER_DECISION`), `items[]`, `note`, `actor`, `timestamp` (ISO-8601), and `auditRef`. Zero automatic impact on stock, Finance, COGS, or Inventory Valuation (`DEC-04` remains `PENDING`).
- **Governance & Recovery Guard:** Preserved `RECOVERY_REQUIRED` write-blocking from CP-02, `GOV-04`/`GOV-05`/`DEC-01`..`DEC-04`, `Loyalty & Membership` (`Planned`), `Tax/PPN` (`Pending Owner`), `Reports` (`Read-Only`), and Visual `07`, `12`, `27` (`PENDING`). Build status: `UI MOCK ONLY` — pending independent ChatGPT audit.

## [1.1.1-cp02-nav-hidden-fix] — 2026-12-25 (CP-02 Corrective Patch)
### Fixed (`styles.css` only — zero changes to `index.html`, `app.js`, `seed.js`, `_ARCHIVE_OLD_DRAFTS/`, or SQL files)
- Added `nav[hidden] { display: none; }` so the `hidden` attribute on `#navPos` / `#navMgmt` is not overridden by `nav { display: grid; gap: 3px; }`. Ensures POS navigation items stay hidden when Management workspace is active and Management items stay hidden when POS workspace is active.

## [1.0.0-dual-workspace-i18n] — 2026-12-25 (Dual Workspace: Management & POS + ID/EN Switcher)
### Updated (`index.html`, `styles.css`, `app.js` — zero changes to `_ARCHIVE_OLD_DRAFTS/`, `seed.js`, or SQL files)
- **Two Workspaces:** Quick toggle in topbar between **Management Workspace** (Overview, Inventory & Transfers, Held Orders, Reconciliation, Suppliers & Receiving, Customers, Finance & Bookkeeping, Store Assets, Reports & Audit, Users & Settings) and **POS Workspace** (Checkout & Barcode Scan + Customer + `%`/`Rp` Discount + Full Payment + Receipt, Shift Close & Cash, Transaction History & Returns).
- **Instant `ID` | `EN` Language Switcher:** Centralized `I18N` dictionary with `data-i18n` & `data-i18n-placeholder` persisted in `NEXORA_UI_MOCK_ONLY`, zero reload.
- **3-Tier Role Access:** `Pemilik / Pengelola` (`OWNER`), `Admin / Gudang` (`ADMIN`), `Kasir Harian` (`CASHIER`).
- Zero network calls, zero external project mentions, strict `NEXORA_UI_MOCK_ONLY` isolation. Status: `UI MOCK ONLY` (NOT `VERIFIED`).

## [0.10.0-pos-complete-mvp] — 2026-12-25 (Receiving, Returns, Shift Close & Role Access)
### Updated (`index.html`, `styles.css`, `app.js` — zero changes to `_ARCHIVE_OLD_DRAFTS/` or SQL files)
- **Penerimaan Barang Masuk (`+ Terima Barang Masuk`):** Pemasok, No. Surat Jalan/Faktur, Area Tujuan (default Gudang Utama), Jumlah, Harga Beli/Modal Satuan, pintasan Buat Barang Baru, update stok & harga modal otomatis.
- **Retur & Pembatalan Penjualan (`Retur / Batalkan`):** Retur sebagian/penuh per nota, Kondisi Baik → Rak Kasir vs Kondisi Rusak → Area Barang Rusak (`0` tersedia dijual), pengurangan omzet bersih, log otomatis.
- **Tutup Kasir & Laporan Ringkas (`#tab-shift`):** Modal awal laci, penjualan tunai/non-tunai, retur tunai, perkiraan uang laci, hitung fisik & selisih kas (Lebih/Kurang/Sesuai), kunci rekap shift (riwayat), Omzet Bersih, Jumlah Nota, 5 Barang Terlaris, Stok Menipis (`≤ 3` di Rak Kasir).
- **Simulasi Hak Akses Peran (`Pemilik / Pengelola` vs `Kasir Harian`):** Membatasi Atur Ulang Data Simulasi, Ubah Harga/Detail Barang, Pulihkan Barang Rusak, dan Kunci Rekap Shift untuk Kasir Harian; pergantian peran tercatat di Catatan Aktivitas.
- Seluruh data tersimpan di `NEXORA_UI_MOCK_ONLY`, zero network calls, zero technical codes. Status: `UI MOCK ONLY` (NOT `VERIFIED`).

## [0.9.0-pos-operational-ui] — 2026-12-25 (Full SaaS Retail & Split-Screen POS Upgrade)
### Updated (`index.html`, `styles.css`, `app.js` — zero changes to `_ARCHIVE_OLD_DRAFTS/` or SQL files)
- 6 formal Bahasa Indonesia menus: Ringkasan Toko, Kasir Penjualan (split-screen catalog + cart + payment + printable receipt modal), Persediaan & Area Penyimpanan (Tambah Stok Masuk, Pindah ke Barang Rusak, Pulihkan ke Siap Jual), Pesanan Ditahan, Pemeriksaan Pembayaran Terlambat (Refund / Verifikasi & Catat Manual), Catatan Aktivitas & Pengaturan.
- Zero technical codes/English jargon on screen, zero external project mentions, zero network calls, strict `NEXORA_UI_MOCK_ONLY` namespace. Status: `UI MOCK ONLY` (NOT `VERIFIED`).

## [0.8.0-flat-workspace] — 2026-12-25 (Workspace Flattened — Zero Loss)
### Reorganized
- Pulled active assets flat to workspace root: `index.html`, `styles.css`, `seed.js`, `app.js`, `01_schema.sql`..`05_verification_tests.sql`, `webhook-payment-ingress.ts`.
- Moved all prior draft folders (`00_START_HERE`..`10_UI_MOCK_PREVIEW`), `PACKAGE_MANIFEST.md`, and prior ZIP packs (`v0.2`–`v0.4`) into `_ARCHIVE_OLD_DRAFTS/` (nothing permanently deleted; zero functionality or security rule removed).

## [0.7.0-ui-mock-preview] — 2026-12-25 (Offline UI Mock Preview — Zero Network)
### Added (`10_UI_MOCK_PREVIEW/` — zero prior folders or Wolu Kitchen data touched)
- `README.md`, `index.html`, `styles.css`, `seed.js`, `app.js` — Opens directly to full workspace (Stok/Lokasi, Reservasi `DEC-01`, POS `DEC-02`, Rekonsiliasi `DEC-03`, Audit Log, Koneksi Opsional OFF by default).
- Exact 50 Owner seed SKUs (`SKU-001`..`045` `SELLABLE`, `SKU-046`..`047` `BUNDLE`, `SKU-048`..`050` `QUARANTINE` = `0` sellable available).
- Strict isolated localStorage namespace `NEXORA_UI_MOCK_ONLY` with `Reset Mock Data` button and `MOCK / UI PREVIEW ONLY` banner. Status: **`UI MOCK ONLY`** (NOT `VERIFIED`).

## [0.6.0-g3.2-cloud-ready] — 2026-12-25 (Zero-Local-Toolchain Supabase Cloud Package)
### Added (`09_G3_2_SUPABASE_CLOUD_READY/` — zero prior folders modified)
- `00_README_AND_ENV_RECON.md` — Phase 3.2.1 env note + exact Supabase Cloud copy-paste deployment guide.
- `sql/01_schema.sql` — Complete sandbox schema (`auth.users` 1:1 mirror, composite tenant FKs, `v_stock_availability`, `DEC-01..03`, `DEC-04` deferred, immutability triggers).
- `sql/02_rls.sql` — `REVOKE CREATE` on `public`, `FORCE ROW LEVEL SECURITY`, zero client access to `webhook_inbox`/`provider_webhook_configs`/`privileged_execution_audit`.
- `sql/03_rpc.sql` — Atomic RPCs (`rpc_create_reservation`, `rpc_post_sale`, `rpc_update_location_status`, hardened `SECURITY DEFINER` `resolve_payment_webhook_context` with no spoofable actor params).
- `sql/04_seed_sandbox.sql` — Isolated Tenant A & B sandbox seed (zero real secrets).
- `sql/05_verification_tests.sql` — Runnable SQL verification checks (`PASS`/`FAIL`).
- `edge_functions/webhook-payment-ingress/index.ts` — Supabase Edge Function (raw-body HMAC-SHA256, `X-Key-Id`, `X-Timestamp`, `X-Event-Id`, `X-Nonce`, isolated `service_role`).
- `web/index.html`, `web/styles.css`, `web/app.js` — Zero-build static HTML/CSS/JS prototype via Supabase JS v2 CDN (**public `anon` key only**).

## [0.5.0-g1-closure-g3.1] — 2026-12-24 (Gate 1 Consolidation & `G3.1` Toolchain Execution)
### Added (`08_GATE_1_CONSOLIDATION_AND_G3_1/` — all `v0.1`–`v0.4`, `v0.4_remediation`, source PDFs & prior ZIPs preserved)
- `10_DECISION_REGISTER_v0.5.md` — Synced authoritative Owner decisions (`GOV-04`, `GOV-05`, `DEC-01`, `DEC-02`, `DEC-03` = `OWNER APPROVED`; `DEC-04` = `DEFERRED`; `GOV-04b`/`GOV-01`/`DEC-05..07` unchanged).
- `DECISION_PROPAGATION_REPORT_v0.5.md` — Decision overlay across all 15 active specification areas.
- `11_TRACEABILITY_MATRIX_v0.5.md` — Consolidated `15/15` `MR`, `7/7` `INV-B`, **75** tests (`66` v0.4 + `9` `TST-REM-01..09`, all `NOT RUN` for application runtime).
- `13_OPENAPI_V1_DRAFT_v0.5.yaml` — Companion OpenAPI 3.1.0 spec fixing all 6 `nullable: true` errors found by `@redocly/cli 2.99.0` on immutable `v0.4` (`type: [string, "null"]`), aligned with `DEC-01..03`.
- `G3_1_TOOLCHAIN_INSTALLATION_REPORT.md` — Installed & verified Git `2.56.1.windows.2`, Node.js LTS `v26.15.1`, npm `11.21.3`, npx `11.21.3`, Supabase CLI `3.8.0`, Redocly CLI `2.99.0`.
- `G3_1_OPENAPI_CLI_VALIDATION_EVIDENCE.md` — Raw `@redocly/cli 2.99.0` output on `v0.4` (`6` errors, `2` warnings, `exit=1`) and `v0.5` (`exit=0`).
- `G3_1_ENVIRONMENT_VERIFICATION_REPORT.md`, `SHA256_MANIFEST_v0.5.md`.
### Updated (Active Governance Docs Only)
- `07_GATE_1_SPECIFICATIONS/GATE_1_CONDITIONAL_CLOSURE_RECORD.md` — Synced authoritative Owner decisions.

## [0.4.2-closure-prep] — 2026-12-24 (Gate 1 Conditional Closure Preparation)
### Added
- `07_GATE_1_SPECIFICATIONS/GATE_1_CONDITIONAL_CLOSURE_RECORD.md` — Preserves `v0.4` and `v0.4_remediation` as immutable review artifacts, records `GOV-04` as `OWNER APPROVED`, keeps `GOV-04b`/`GOV-05`/`DEC-01..07` `PENDING`, moves `TST-REM-01..09` into mandatory verification backlog (`NOT RUN`), documents execution identity/correlation limitations, adds Supabase/RLS/RPC/webhook/concurrency acceptance criteria, OpenAPI CLI procedure, and Gate 3 blockers.

## [0.4.1-remediation] — 2026-12-24 (Gate 1 v0.4 Final Remediation)
### Added (`07_GATE_1_SPECIFICATIONS/v0.4_remediation/` — all `v0.1`–`v0.4` files & ZIPs preserved)
- `GATE_1_v0.4_FINAL_REMEDIATION_REPORT.md` — Eliminated caller-spoofable `p_execution_channel`/`p_caller_context` trust assumption, defined DB-derived execution identity, post-ingress `webhook_inbox` immutability, atomic `FOR UPDATE` resolver validation, complete actor/credential/`service_role` containment matrix, and `DEC-01..04` impact analysis.
- `GATE_1_v0.4_SECURITY_THREAT_MODEL.md` — 10 threats (`THR-WHK-01..08`, `THR-DB-01..02`).
- `GATE_1_v0.4_REMEDIATION_TEST_MATRIX.md` — 9 negative remediation tests (`TST-REM-01..09`, status `NOT RUN`).
- `GATE_1_v0.4_REMEDIATION_CHANGELOG.md`.

## [0.4.0-docs] — 2026-12-24 (Gate 1 v0.4 Revision & `GOV-04` Alignment)
### Added (`07_GATE_1_SPECIFICATIONS/v0.4/` — all v0.1, v0.2, v0.3, and prior ZIPs preserved)
- Integrated Owner Decision `GOV-04` (`APPROVED — FREE-TIER R&D / EARLY-MVP ARCHITECTURE DIRECTION`): static frontend + Supabase Auth, PostgreSQL, RLS, RPC, Edge Functions (**NO NestJS / NO VPS**; hosting vendor `GOV-04b` still `PENDING`).
- Added revised `02_SYSTEM_ARCHITECTURE_v0.4.md`, `03_DATABASE_SPECIFICATION_v0.4.md`, `04_API_SPECIFICATION_v0.4.md`, `06`–`14` v0.4, `15_GATE_3_IMPLEMENTATION_ROADMAP_v0.4.md` (`G3.1`–`G3.9`), `16_SECURITY_SUPABASE_ARCHITECTURE_ALIGNMENT_REPORT_v0.4.md`, `GATE_1_v0.4_REVISION_CHANGELOG.md`, `GATE_1_v0.4_VALIDATION_REPORT.md`.
- Fixed OpenAPI v0.3 line 52 col 82 YAML unquoted colon bug, quoted all `description`/`summary` fields, added `15` unique `operationId`s & `X-Key-Id` header. *(External YAML/OpenAPI CLI parser still `NOT RUN` locally.)*
- Defined explicit `auth.users.id` ↔ `public.users.id` / `auth_provider_sub` mapping, `invitations`, Supabase role notes, 10-point Edge Function webhook trust boundary, and hardened `NON-EXECUTABLE DESIGN DRAFT` resolver DDL.
- Expanded QA catalog from 48 to **66** distinct test IDs (`TST-AUTH-01..04`, `TST-RPC-01..04`, `TST-WHK-01..07`, `TST-OAPI-01..02`, `TST-DR-02`); Traceability Matrix maps `15/15` `MR`, `7/7` `INV-B`, `66/66` test IDs.

## [0.3.0-docs] — 2026-12-24 (Gate 1 v0.3 Revision — Hardening & Validation)
### Added (`07_GATE_1_SPECIFICATIONS/v0.3/` — all v0.1, v0.2, and v0.2 ZIP preserved)
- `06_UI_UX_SPECIFICATION_v0.3.md` — `DEC-02` conditional disabled labeling & quarantine warning UX (`AUD-G1-01`, `AUD-G1-08`).
- `07_SECURITY_SPECIFICATION_v0.3.md` — Deterministic lock ordering (`locations → stock_balances → stock_reservations`), Sale Posting re-validation, `FOR UPDATE` location status change guard, reconciliation invariants, hardened `SECURITY DEFINER` webhook resolver (`search_path`, schema qualification, `REVOKE`/`GRANT`, `privileged_execution_audit`) (`AUD-G1-01`, `AUD-G1-05`).
- `08_INTEGRATION_AND_SYNC_SPECIFICATION_v0.3.md` — 3-layer webhook flow, `X-Nonce`, `provider_webhook_configs` (`AUD-G1-05`).
- `09_QA_AND_ACCEPTANCE_CRITERIA_v0.3.md` — Expanded to exactly **48** distinct test IDs (`TST-INV-11..13`, `TST-SEC-09/10`, `TST-PAY-06`, `TST-SAL-04`).
- `10_DECISION_AND_CHANGE_REGISTER_v0.3.md` — Added `CHG-2026-009..012` & exact `DEC-02` conditional disabled marker.
- `11_TRACEABILITY_MATRIX_v0.3.md` — 15/15 `MR`, 7/7 `INV-B`, 48/48 test IDs mapped (`NONE` evidence).
- `12_PHYSICAL_ERD_AND_DATA_DICTIONARY_v0.3.md` — Complete MVP table metadata matrix + `provider_webhook_configs` + `privileged_execution_audit` + hardened `SECURITY DEFINER` reference snippet (`AUD-G1-01`, `AUD-G1-03`, `AUD-G1-05`, `AUD-G1-08`).
- `13_OPENAPI_V1_DRAFT_v0.3.yaml` — Concrete request/response schemas on all 15 paths, `X-Event-Id`/`X-Nonce`, `DEC-02` conditional tags (`AUD-G1-04`, `AUD-G1-05`, `AUD-G1-08`).
- `14_GATE_1_CONSISTENCY_AUDIT_REPORT_v0.3.md` — Regression review (`RESOLVED IN SPEC`: 10, `PARTIALLY RESOLVED`: 1, `DEFERRED WITH JUSTIFICATION`: 1, `OPEN`: 0).
- `GATE_1_v0.3_REVISION_CHANGELOG.md`, `GATE_1_v0.3_INDEPENDENT_REVIEW_HANDOVER.md`, `GATE_1_v0.3_VALIDATION_REPORT.md`.

## [0.2.0-docs] — 2026-12-24 (Gate 1 v0.2 Revision — Audit Remediation)
### Added (`07_GATE_1_SPECIFICATIONS/v0.2/` — all v0.1 files preserved)
- `06_UI_UX_SPECIFICATION_v0.2.md` — Canonical enums, barcode/blind-count/repack/tax UX (`AUD-G1-04`, `AUD-G1-09`).
- `07_SECURITY_SPECIFICATION_v0.2.md` — Quarantine reservation block (`AUD-G1-01`), `webhook_inbox` + `SECURITY DEFINER` trust boundary (`AUD-G1-05`), `409`/`422` idempotency (`AUD-G1-04`).
- `08_INTEGRATION_AND_SYNC_SPECIFICATION_v0.2.md` — Canonical `payment_status` + `reconciliation_flag` and webhook ingestion protocol (`AUD-G1-04`, `AUD-G1-05`).
- `09_QA_AND_ACCEPTANCE_CRITERIA_v0.2.md` — Expanded to exactly **40** distinct test IDs (`AUD-G1-07`, `AUD-G1-12`).
- `10_DECISION_AND_CHANGE_REGISTER_v0.2.md` — `DEC-01` migration impact note, `DEC-02` `credit_approval_id`, `CHG-2026-004..008` (`DEC-01..07` remain `PENDING`).
- `11_TRACEABILITY_MATRIX_v0.2.md` — 15/15 `MR`, 7/7 `INV-B`, 40/40 test IDs mapped (`NONE` evidence).
- `12_PHYSICAL_ERD_AND_DATA_DICTIONARY_v0.2.md` — `MVP`/`DEFERRED`/`OUT OF SCOPE` classification, `||--o{` cardinality fix, 11 `*_items` tables, `refunds`/`refund_allocations`, `webhook_inbox`, `v_stock_availability` reference DDL (`AUD-G1-01/02/03/05/10`).
- `13_OPENAPI_V1_DRAFT_v0.2.yaml` — Canonical enums, complete DTOs, auth endpoints, webhook signature/timestamp headers (`AUD-G1-04/05`).
- `14_GATE_1_CONSISTENCY_AUDIT_REPORT_v0.2.md` — Cross-document consistency check & `AUD-G1-01..12` closure matrix (`READY FOR OWNER REVIEW`).
- `GATE_1_v0.2_REVISION_CHANGELOG.md` — Dedicated Gate 1 v0.2 revision summary.
### Audit Corrections
- Note on `[0.1.1-docs]` wording: v0.1 Doc 09 contained exactly **31** distinct test IDs (previously described as `24+`).
- All source PDFs and v0.1 documents remain unmodified.

## [0.1.1-docs] — 2026-12-24 (Gate 1 Specification Completion)
### Added
- `07_GATE_1_SPECIFICATIONS/06_UI_UX_SPECIFICATION_v0.1.md` — Management & POS workspace UI/UX specification, status badges, accessibility target, pending-decision UX guardrails (`PROPOSED`).
- `07_GATE_1_SPECIFICATIONS/07_SECURITY_SPECIFICATION_v0.1.md` — Multi-tenant RLS, trusted tenant context, RBAC/SoD, API security, idempotency, concurrency, audit, secrets, and backup/DR specification (`PROPOSED`).
- `07_GATE_1_SPECIFICATIONS/08_INTEGRATION_AND_SYNC_SPECIFICATION_v0.1.md` — Adapter pattern, Transactional Outbox, payment state machine, webhook verification, and Model A offline policy (`PROPOSED`).
- `07_GATE_1_SPECIFICATIONS/09_QA_AND_ACCEPTANCE_CRITERIA_v0.1.md` — Test layers, 24+ acceptance test scenarios, and Gate 8 release checklist (`PROPOSED`; zero tests executed).
- `07_GATE_1_SPECIFICATIONS/10_DECISION_AND_CHANGE_REGISTER_v0.1.md` — Tracks `INV-B01..07` (`APPROVED`), `DEC-01..07` (`PENDING`), `GOV-01..07` (`OPEN`/`PENDING`), and change control log.
- `07_GATE_1_SPECIFICATIONS/11_TRACEABILITY_MATRIX_v0.1.md` — Requirement → Risk (`MR-01..15`) → Control → Test → Evidence matrix (`NONE` evidence status).
- `07_GATE_1_SPECIFICATIONS/12_PHYSICAL_ERD_AND_DATA_DICTIONARY_v0.1.md` — PostgreSQL physical ERD (Mermaid) & core table data dictionary with composite tenant FK rules and constraints (`PROPOSED`).
- `07_GATE_1_SPECIFICATIONS/13_OPENAPI_V1_DRAFT_v0.1.yaml` — OpenAPI 3.1.0 draft covering critical API spine and security/idempotency headers (`PROPOSED`).
- `07_GATE_1_SPECIFICATIONS/14_GATE_1_CONSISTENCY_AUDIT_REPORT_v0.1.md` — Cross-document consistency audit and Gate 2 readiness verdict.
- `CHANGELOG.md` — Initial project changelog.

### Unchanged
- All original handover files (`README.md`, `PACKAGE_MANIFEST.md`, `00_START_HERE/` through `05_BUILD_GUIDANCE/`) and all four source PDFs in `06_SOURCE_REFERENCES/` were left completely untouched.
- Pending decisions `DEC-01` through `DEC-07` remain strictly `PENDING`.

## [0.1.0-handover] — 2026-12-24 (Baseline Handover & Gate 0 Reconnaissance)
### Added
- Initial NEXORA Antigravity Handover Package v0.1 (`00`–`06` folders).
### Verified (Read-Only)
- Gate 0 Workspace Reconnaissance completed: confirmed documentation-only workspace with zero source code, zero Git repo, and no `node`/`npm`/`pnpm`/`git`/`psql`/`docker`/`supabase` detected on `PATH`.
