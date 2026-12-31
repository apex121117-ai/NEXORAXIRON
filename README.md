# NEXORA by AXIRON

**Intelligent Retail Management System** — Porcelain Aurora Prototype (`UI MOCK ONLY`, offline-first, zero build step, zero external network calls).

## Quick Start (Local / GitHub Pages)

- **Open directly:** Open `index.html` in any modern browser, **or** deploy directly via **GitHub Pages** (no `npm`, Vite, or bundler required).
- **Local storage isolation:** All mock data is stored under `localStorage["NEXORA_UI_MOCK_ONLY"]` with safe recovery protection (`RECOVERY_REQUIRED`) and a manual **Atur Ulang Data** button.
- **Detached POS Popup:** Clicking **Kasir (POS)** opens `index.html?mode=pos` in a dedicated register window with best-effort client-side cross-window sync (`storage` events + soft-lease warning).

## Active Files

| File | Purpose |
|---|---|
| `index.html` | Main application shell (Management & POS workspaces, modals, drawers) |
| `styles.css` | Porcelain Aurora design system (WCAG AA contrast, responsive, print receipt) |
| `app.js` | Complete client-side UI logic, `I18N` (ID/EN), validation, and safe storage |
| `seed.js` | Initial 50-SKU mock dataset (`SKU-046..047` bundles, `SKU-048..050` quarantine) |
| `CHANGELOG.md` | Version history and revision notes |

### Supabase Cloud Reference Scripts (Not Active in UI Mock)

These files are preserved untouched as Supabase Cloud Free-Tier reference assets (no live connection from the UI):
- `01_schema.sql` — Database schema draft
- `02_rls.sql` — Row Level Security policies draft
- `03_rpc.sql` — Critical business RPC draft (`DEC-01`–`DEC-03`)
- `04_seed_sandbox.sql` — Sandbox seed data
- `05_verification_tests.sql` — Verification queries
- `webhook-payment-ingress.ts` — Edge Function webhook ingress template

## Governance & Status

- **UI Prototype:** `UI MOCK ONLY` — runs completely offline with zero backend/database connection.
- **Approved Directions:** `GOV-04`, `GOV-05`, `DEC-01` (single source location), `DEC-02` (full payment before Sale Posted), `DEC-03` (late payment reconciliation).
- **Pending Owner Decisions:** `DEC-04` (costing/MWA/margin), `DEC-05`, `DEC-06`, `DEC-07`, `TAX-01` (VAT placeholder), `LOY-01` (loyalty), `PRM-01` (promotions), and `lowStockThreshold` (demo default only).
- **Gate Status:** `CP-04` remains **NOT AUTHORIZED / LOCKED**.
- **Security Note:** UI role-gating in `app.js` is a visual simulation only and is not a substitute for server-side authentication, RPC validation, or PostgreSQL RLS.

---

Developed by **AXIRON Software Development House**.
