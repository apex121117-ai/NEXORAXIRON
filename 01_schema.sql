-- ============================================================================
-- NEXORA by AXIRON — G3.2 Sandbox Schema (Supabase Cloud Free Tier)
-- File: 01_schema.sql
-- Run Order: 1 of 5 in Supabase Dashboard -> SQL Editor
-- Enforces: GOV-04 (Supabase), DEC-01 (1 location all-or-nothing),
--           DEC-02 (full payment before Sale Posted), DEC-03 (reconciliation flag)
-- Deferred: DEC-04 (detailed MWA costing formula NOT locked)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- A. PLATFORM, AUTH MAPPING & RBAC
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  default_currency CHAR(3) NOT NULL DEFAULT 'IDR',
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','SUSPENDED','CLOSED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'Asia/Jakarta',
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INACTIVE')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, code)
);

-- 1:1 mirror of auth.users.id (eliminates unlinked dual user identities)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE RESTRICT,
  auth_provider_sub TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INVITED','LOCKED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  is_owner BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','SUSPENDED','REVOKED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  is_system BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, code)
);

CREATE TABLE IF NOT EXISTS public.permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  domain TEXT NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS public.role_permissions (
  tenant_id UUID NOT NULL,
  role_id UUID NOT NULL,
  permission_id UUID NOT NULL REFERENCES public.permissions(id) ON DELETE RESTRICT,
  data_scope TEXT NOT NULL DEFAULT 'STORE'
    CHECK (data_scope IN ('OWN','REGISTER','LOCATION','STORE','MULTI_STORE','ORGANIZATION')),
  PRIMARY KEY (tenant_id, role_id, permission_id),
  FOREIGN KEY (tenant_id, role_id) REFERENCES public.roles(tenant_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.membership_roles (
  tenant_id UUID NOT NULL,
  membership_id UUID NOT NULL,
  role_id UUID NOT NULL,
  PRIMARY KEY (tenant_id, membership_id, role_id),
  FOREIGN KEY (tenant_id, membership_id) REFERENCES public.memberships(tenant_id, id) ON DELETE CASCADE,
  FOREIGN KEY (tenant_id, role_id) REFERENCES public.roles(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.store_access (
  tenant_id UUID NOT NULL,
  membership_id UUID NOT NULL,
  store_id UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','REVOKED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, membership_id, store_id),
  FOREIGN KEY (tenant_id, membership_id) REFERENCES public.memberships(tenant_id, id) ON DELETE CASCADE,
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- B. MASTER DATA (Core Subset for G3.2 Sandbox)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.uoms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  decimal_scale SMALLINT NOT NULL DEFAULT 0 CHECK (decimal_scale BETWEEN 0 AND 6),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, code)
);

CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  product_type TEXT NOT NULL DEFAULT 'STANDARD'
    CHECK (product_type IN ('STANDARD','VARIANT_PARENT','WEIGHED','DYNAMIC_BUNDLE','ASSEMBLED_BUNDLE','PACKAGING')),
  base_uom_id UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INACTIVE')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  FOREIGN KEY (tenant_id, base_uom_id) REFERENCES public.uoms(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  product_id UUID NOT NULL,
  sku TEXT NOT NULL,
  name TEXT NOT NULL,
  uom_id UUID NOT NULL,
  unit_price NUMERIC(18,4) NOT NULL CHECK (unit_price >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, sku),
  FOREIGN KEY (tenant_id, product_id) REFERENCES public.products(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, uom_id) REFERENCES public.uoms(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.product_barcodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  variant_id UUID NOT NULL,
  barcode TEXT NOT NULL,
  format TEXT NOT NULL DEFAULT 'CODE128' CHECK (format IN ('CODE128','EAN13','CUSTOM')),
  is_primary BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_id, variant_id) REFERENCES public.product_variants(tenant_id, id) ON DELETE RESTRICT
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_active_barcode_per_tenant
  ON public.product_barcodes (tenant_id, barcode) WHERE is_active = TRUE;

-- ----------------------------------------------------------------------------
-- C. INVENTORY, LOCATIONS, QUARANTINE & RESERVATIONS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  parent_id UUID,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  location_type TEXT NOT NULL
    CHECK (location_type IN ('WAREHOUSE','AREA','RACK','BIN','POS','QUARANTINE','IN_TRANSIT')),
  is_sellable BOOLEAN NOT NULL DEFAULT TRUE,
  is_quarantine BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_location_not_both_sellable_quarantine CHECK (NOT (is_sellable AND is_quarantine)),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, store_id, code),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, parent_id) REFERENCES public.locations(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.stock_balances (
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  location_id UUID NOT NULL,
  variant_id UUID NOT NULL,
  physical_qty NUMERIC(18,6) NOT NULL DEFAULT 0 CHECK (physical_qty >= 0),
  reserved_qty NUMERIC(18,6) NOT NULL DEFAULT 0 CHECK (reserved_qty >= 0),
  -- DEC-04 DEFERRED: placeholder snapshot column; formula NOT locked
  avg_unit_cost NUMERIC(18,6) NOT NULL DEFAULT 0 CHECK (avg_unit_cost >= 0),
  version BIGINT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_physical_gte_reserved CHECK (physical_qty >= reserved_qty),
  PRIMARY KEY (tenant_id, store_id, location_id, variant_id),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, location_id) REFERENCES public.locations(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, variant_id) REFERENCES public.product_variants(tenant_id, id) ON DELETE RESTRICT
);

-- Quarantine-safe availability view (AUD-G1-01)
CREATE OR REPLACE VIEW public.v_stock_availability
WITH (security_invoker = true) AS
SELECT
  sb.tenant_id,
  sb.store_id,
  sb.location_id,
  l.code AS location_code,
  l.name AS location_name,
  l.is_sellable,
  l.is_quarantine,
  sb.variant_id,
  pv.sku,
  pv.name AS variant_name,
  pv.unit_price,
  sb.physical_qty,
  sb.reserved_qty,
  CASE
    WHEN l.is_sellable = TRUE AND l.is_quarantine = FALSE
      THEN (sb.physical_qty - sb.reserved_qty)
    ELSE 0::NUMERIC(18,6)
  END AS sellable_available_qty
FROM public.stock_balances sb
JOIN public.locations l
  ON l.tenant_id = sb.tenant_id AND l.id = sb.location_id
JOIN public.product_variants pv
  ON pv.tenant_id = sb.tenant_id AND pv.id = sb.variant_id;

CREATE TABLE IF NOT EXISTS public.stock_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  location_id UUID NOT NULL,
  variant_id UUID NOT NULL,
  movement_type TEXT NOT NULL,
  qty_delta NUMERIC(18,6) NOT NULL CHECK (qty_delta <> 0),
  unit_cost NUMERIC(18,6) NOT NULL DEFAULT 0, -- DEC-04 DEFERRED snapshot
  source_type TEXT NOT NULL,
  source_id UUID NOT NULL,
  reversal_of_id UUID REFERENCES public.stock_ledger(id) ON DELETE RESTRICT,
  reason TEXT,
  actor_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  posted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, location_id) REFERENCES public.locations(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, variant_id) REFERENCES public.product_variants(tenant_id, id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- D. SALES ORDERS, RESERVATIONS, SALES, PAYMENTS & RECONCILIATION
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sales_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  order_no TEXT NOT NULL,
  -- DEC-01 OWNER APPROVED: single source location per order (all-or-nothing MVP)
  source_location_id UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'RESERVED'
    CHECK (status IN ('DRAFT','RESERVED','POSTED','CANCELLED','EXPIRED')),
  -- DEC-02 OWNER APPROVED: full payment required before Sale Posted (no credit sale)
  settlement_basis TEXT NOT NULL DEFAULT 'PAID_FULL'
    CHECK (settlement_basis IN ('PAID_FULL')),
  grand_total NUMERIC(18,4) NOT NULL DEFAULT 0 CHECK (grand_total >= 0),
  expires_at TIMESTAMPTZ NOT NULL,
  created_by UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, order_no),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, source_location_id) REFERENCES public.locations(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.sales_order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  order_id UUID NOT NULL,
  variant_id UUID NOT NULL,
  qty NUMERIC(18,6) NOT NULL CHECK (qty > 0),
  unit_price NUMERIC(18,4) NOT NULL CHECK (unit_price >= 0),
  line_total NUMERIC(18,4) NOT NULL CHECK (line_total >= 0),
  FOREIGN KEY (tenant_id, order_id) REFERENCES public.sales_orders(tenant_id, id) ON DELETE CASCADE,
  FOREIGN KEY (tenant_id, variant_id) REFERENCES public.product_variants(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.stock_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  order_id UUID NOT NULL,
  location_id UUID NOT NULL,
  variant_id UUID NOT NULL,
  reserved_qty NUMERIC(18,6) NOT NULL CHECK (reserved_qty > 0),
  status TEXT NOT NULL DEFAULT 'ACTIVE'
    CHECK (status IN ('ACTIVE','CONSUMED','RELEASED','EXPIRED')),
  expires_at TIMESTAMPTZ NOT NULL,
  consumed_at TIMESTAMPTZ,
  released_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, order_id) REFERENCES public.sales_orders(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, location_id) REFERENCES public.locations(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, variant_id) REFERENCES public.product_variants(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  sale_no TEXT NOT NULL,
  order_id UUID NOT NULL,
  source_location_id UUID NOT NULL,
  posting_status TEXT NOT NULL DEFAULT 'POSTED'
    CHECK (posting_status IN ('NOT_POSTED','POSTED','REVERSED')),
  grand_total NUMERIC(18,4) NOT NULL CHECK (grand_total >= 0),
  posted_by UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  posted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, sale_no),
  UNIQUE (tenant_id, order_id),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, order_id) REFERENCES public.sales_orders(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, source_location_id) REFERENCES public.locations(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.sale_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  sale_id UUID NOT NULL,
  variant_id UUID NOT NULL,
  qty NUMERIC(18,6) NOT NULL CHECK (qty > 0),
  unit_price NUMERIC(18,4) NOT NULL CHECK (unit_price >= 0),
  unit_cost_snapshot NUMERIC(18,6) NOT NULL DEFAULT 0, -- DEC-04 DEFERRED
  line_total NUMERIC(18,4) NOT NULL CHECK (line_total >= 0),
  FOREIGN KEY (tenant_id, sale_id) REFERENCES public.sales(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, variant_id) REFERENCES public.product_variants(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  payment_ref TEXT NOT NULL,
  order_id UUID,
  method TEXT NOT NULL CHECK (method IN ('CASH','CARD','QRIS','TRANSFER','EWALLET','MANUAL')),
  amount NUMERIC(18,4) NOT NULL CHECK (amount > 0),
  -- Canonical enums aligned with OpenAPI v0.5
  status TEXT NOT NULL
    CHECK (status IN ('INITIATED','PROCESSING','PAID','FAILED','CANCELLED','UNKNOWN_VERIFY_REQUIRED','PARTIALLY_REFUNDED','REFUNDED')),
  -- DEC-03 OWNER APPROVED: separate flag for late payment reconciliation
  reconciliation_flag TEXT NOT NULL DEFAULT 'NONE'
    CHECK (reconciliation_flag IN ('NONE','RECONCILIATION_REQUIRED')),
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, id),
  UNIQUE (tenant_id, payment_ref),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, order_id) REFERENCES public.sales_orders(tenant_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.payment_provider_refs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  payment_id UUID NOT NULL,
  provider TEXT NOT NULL,
  external_ref TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (provider, external_ref),
  FOREIGN KEY (tenant_id, payment_id) REFERENCES public.payments(tenant_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- E. IDEMPOTENCY, OUTBOX, WEBHOOK TRUST BOUNDARY & IMMUTABLE AUDIT
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.idempotency_keys (
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  key TEXT NOT NULL CHECK (char_length(key) BETWEEN 8 AND 128),
  operation TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('IN_PROGRESS','COMPLETED')),
  response_body JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, key)
);

CREATE TABLE IF NOT EXISTS public.outbox_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  store_id UUID NOT NULL,
  aggregate_type TEXT NOT NULL,
  aggregate_id UUID NOT NULL,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING','PROCESSING','COMPLETED','FAILED_RETRYABLE','DEAD_LETTER')),
  attempt_count INT NOT NULL DEFAULT 0,
  next_run_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_id, store_id) REFERENCES public.stores(tenant_id, id) ON DELETE RESTRICT
);

-- Metadata ONLY (zero plaintext secrets in DB!)
CREATE TABLE IF NOT EXISTS public.provider_webhook_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider TEXT NOT NULL,
  key_id TEXT NOT NULL,
  secret_env_name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ACTIVE','GRACE_ROTATION','REVOKED')),
  valid_from TIMESTAMPTZ NOT NULL DEFAULT now(),
  valid_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (provider, key_id)
);

CREATE TABLE IF NOT EXISTS public.webhook_inbox (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider TEXT NOT NULL,
  key_id TEXT NOT NULL,
  external_event_id TEXT NOT NULL,
  external_ref TEXT,
  nonce TEXT,
  signature_valid BOOLEAN NOT NULL,
  payload JSONB NOT NULL,
  processing_status TEXT NOT NULL DEFAULT 'RECEIVED'
    CHECK (processing_status IN ('RECEIVED','PROCESSING','PROCESSED','UNMAPPED_MANUAL_REVIEW','FAILED')),
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ,
  UNIQUE (provider, external_event_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_webhook_inbox_nonce
  ON public.webhook_inbox (provider, nonce) WHERE nonce IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE RESTRICT,
  store_id UUID,
  actor_user_id UUID REFERENCES public.users(id) ON DELETE RESTRICT,
  action TEXT NOT NULL,
  target_entity TEXT NOT NULL,
  target_id UUID,
  detail JSONB,
  reason TEXT,
  result TEXT NOT NULL CHECK (result IN ('SUCCESS','DENIED','FAILED')),
  request_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.privileged_execution_audit (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  function_name TEXT NOT NULL,
  -- Server-derived DB identity vs authenticated actor vs correlation evidence
  db_current_user TEXT NOT NULL,
  db_session_user TEXT NOT NULL,
  jwt_role TEXT,
  tx_id TEXT NOT NULL,
  backend_pid INT NOT NULL,
  untrusted_correlation_id TEXT,
  provider TEXT,
  key_id TEXT,
  external_ref_hash TEXT,
  resolved_tenant_id UUID,
  outcome TEXT NOT NULL,
  inbox_event_id UUID,
  executed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- F. IMMUTABILITY TRIGGERS (Ledger, Audit, Post-Ingress Webhook Inbox)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.tg_forbid_mutation()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
  RAISE EXCEPTION 'Table % is immutable (operation: %)', TG_TABLE_NAME, TG_OP;
END;
$$;

DROP TRIGGER IF EXISTS trg_stock_ledger_immutable ON public.stock_ledger;
CREATE TRIGGER trg_stock_ledger_immutable
  BEFORE UPDATE OR DELETE ON public.stock_ledger
  FOR EACH ROW EXECUTE FUNCTION public.tg_forbid_mutation();

DROP TRIGGER IF EXISTS trg_audit_events_immutable ON public.audit_events;
CREATE TRIGGER trg_audit_events_immutable
  BEFORE UPDATE OR DELETE ON public.audit_events
  FOR EACH ROW EXECUTE FUNCTION public.tg_forbid_mutation();

DROP TRIGGER IF EXISTS trg_priv_audit_immutable ON public.privileged_execution_audit;
CREATE TRIGGER trg_priv_audit_immutable
  BEFORE UPDATE OR DELETE ON public.privileged_execution_audit
  FOR EACH ROW EXECUTE FUNCTION public.tg_forbid_mutation();

-- Prevent tampering with webhook verification columns post-ingress
CREATE OR REPLACE FUNCTION public.tg_webhook_inbox_guard()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    RAISE EXCEPTION 'DELETE denied on webhook_inbox';
  END IF;
  IF NEW.provider IS DISTINCT FROM OLD.provider
     OR NEW.key_id IS DISTINCT FROM OLD.key_id
     OR NEW.external_event_id IS DISTINCT FROM OLD.external_event_id
     OR NEW.external_ref IS DISTINCT FROM OLD.external_ref
     OR NEW.nonce IS DISTINCT FROM OLD.nonce
     OR NEW.signature_valid IS DISTINCT FROM OLD.signature_valid
     OR NEW.payload IS DISTINCT FROM OLD.payload
     OR NEW.received_at IS DISTINCT FROM OLD.received_at THEN
    RAISE EXCEPTION 'Verification columns on webhook_inbox are immutable after ingress';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_webhook_inbox_guard ON public.webhook_inbox;
CREATE TRIGGER trg_webhook_inbox_guard
  BEFORE UPDATE OR DELETE ON public.webhook_inbox
  FOR EACH ROW EXECUTE FUNCTION public.tg_webhook_inbox_guard();
