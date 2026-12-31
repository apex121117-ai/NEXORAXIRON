# NEXORA by AXIRON — Project Roadmap & Status

> **Last updated:** 2027-01-01  
> **Repository:** https://github.com/apex121117-ai/NEXORAXIRON  
> **Mode:** `UI MOCK ONLY` (offline, `localStorage["NEXORA_UI_MOCK_ONLY"]`, zero backend/network calls)  
> **Note:** This file is documentation only and does not affect the application runtime.

---

## Completed

### Foundation & Security (`CP-02`, `CP-03`, `1.2.1`)
- [x] Porcelain Aurora design system (`styles.css`), WCAG AA contrast (`--muted: #475569`), `:focus-visible`, `prefers-reduced-motion`
- [x] Safe storage recovery guard (`RECOVERY_REQUIRED` blocks all automatic writes/mutations)
- [x] Deterministic anti-collision receiving ID generator (`RCV-XXXX`)
- [x] Separated Sales Return (`returns[]` / `#returnModal`) vs Purchase Return Reference (`purchaseReturns[]` / `#purchaseReturnModal`)
- [x] `I18N` ID/EN dictionary (`441` keys, `0` duplicates, 100% key parity)
- [x] XSS escaping (`escapeHtml()`), focus trap (`Tab`/`Shift+Tab`), `Escape` focus restore
- [x] Responsive verification (`1440×900`, `900×768`, `390×844` — `22/22` overflow checks PASS, `0` console errors)

### Phase 1 — Core Experience (`20, 16, 04, 18, 15`)
- [x] Operational & Executive Dashboard sharing pure read-only `computeDashboardViewModel()` (local WIB dates)
- [x] POS Desktop 3-column / 4-column (`>= 1280px`) + detached popup window (`index.html?mode=pos`)
- [x] POS Standard vs Compact view toggle (preserves cart) + `F2` (barcode search) / `F12` (checkout)
- [x] Reservations / Hold Orders with 4 KPI cards, thumbnail picker, and `DEC-01`–`DEC-03` timeline drawer

### Phase 2 — Navigation, Search, Drawers & Mobile UX (`07, 12, 24, 11, 26, 27, 30`)
- [x] Tabbed `Ctrl+K` Global Search with grouped results & local recent searches
- [x] Clickable End-to-End operational flow diagram on Dashboard
- [x] Notification bell unread badge, category filter chips, and Mark Read
- [x] Customer & Sale detail drawers (`#contextDrawer`) + History search/payment filters
- [x] Mobile bottom nav (`20×20` SVG icons + labels) & sticky POS mobile cart summary bar

### Phase 3 — Operational Depth (`02, 17, 08, 13, 21, 32, 28, 06, 23`) + UX Upgrades
- [x] **Laporan & Analitik:** 1-window layout, 6 in-place sub-tabs, 4 KPI cards, combo bar+line SVG, payment donut SVG, `Ekspor CSV`, `Cetak Laporan`
- [x] **Inventory (Stok):** Split into 2 dedicated views (`Persediaan & Area` + `Pindah Stok Antar Area`), 4 KPI + status donut, live stock preview, auto-reset `Jumlah = 0`, and transfer history table
- [x] **Master Data:** Dedicated hub (`#tab-master-data`), Grid/List toggle, 5 sub-tabs, **full local CRUD** for **Kategori**, **Satuan (Unit)**, and **Area Penyimpanan** (`QRN-A1` stays locked non-sellable)
- [x] **Pembelian & Retur:** Single clean sidebar menu, 4 KPI cards, PO stepper, supplier cards, separated return queue badge
- [x] **Modal Tambah/Ubah Barang:** Native `<select>` dropdowns for `Kategori` & `Satuan`, clarified `Harga Jual Satuan (Rp) *`

### GitHub Upload
- [x] `.gitignore` & updated `README.md` (`0` secrets scanned)
- [x] Pushed active prototype (`14` files) to `origin/main`

---

## Remaining / Pending

### A. Visual Alignment (PDF Reference)
- [x] **Phase 4 — Policy-Gated Screens (`01, 03, 19, 22, 25, 29`):** Interactive read-only preview drawers inside `Pengaturan Sistem` (Tax, Backup & Restore, RBAC Matrix, Loyalty, Costing & Valuation, Promotions/Campaign) — formulas/policies remain pending Owner
- [x] **Phase 5 — Future Scope Blueprints (`05, 09, 10, 14, 31`):** Interactive read-only preview drawers inside `Pengaturan Sistem` (Multi-Branch, Hardware/Peripherals, Inter-Branch Transfer, System Health, HR/Workforce) — remains Out of MVP
- [x] Added Cash Flow Donut chart to **Keuangan & Kas** (`#tab-finance`)

### B. Owner Business Decisions (`PENDING / DEFERRED`)
- [ ] `DEC-04` — Detailed MWA / HPP costing & margin formula
- [ ] `DEC-05` — Backup & Restore policy
- [ ] `DEC-06` — System Health Monitoring strategy
- [ ] `DEC-07` — Pending governance decision
- [ ] `TAX-01` — Tax / VAT rate & calculation rules (currently placeholder)
- [ ] `LOY-01` — Loyalty earn / redeem / expiry rules (currently `Planned`)
- [ ] `PRM-01` — Promotion quota & stacking rules (currently `Planned`)
- [ ] `lowStockThreshold` — Final operational threshold (currently demo default `3`)

### C. Practical Multi-PC Tooling (Optional)
- [x] Add **Export / Import Mock Data (JSON)** button inside `Pengaturan Sistem` so test data can move easily between PCs while still offline

### D. Backend / Database Integration (`CP-04` — `LOCKED / NOT AUTHORIZED`)
- [ ] Connect `01_schema.sql`–`05_verification_tests.sql` and `webhook-payment-ingress.ts` to **Supabase Cloud Free Tier** (requires explicit Owner go & `CP-04` unlock)
- [ ] Replace UI-only role simulation with real **Supabase Auth + PostgreSQL RLS + RPC**

---

## How to Switch PCs
1. First time on new PC: `git clone https://github.com/apex121117-ai/NEXORAXIRON.git`
2. Before starting work: `git pull`
3. After finishing work: `git add . && git commit -m "update" && git push`
4. Keep `_ARCHIVE_OLD_DRAFTS/` and the 9 MB draft PDF backed up separately on Google Drive / flash drive.
