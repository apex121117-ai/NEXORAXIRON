-- ============================================================================
-- NEXORA by AXIRON — G3.2 Row Level Security & Privilege Hardening
-- File: 02_rls.sql
-- Run Order: 2 of 5 in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Restrict schema CREATE privilege
REVOKE CREATE ON SCHEMA public FROM PUBLIC, anon, authenticated;

-- 2. Helper: verified ACTIVE membership check for auth.uid()
CREATE OR REPLACE FUNCTION public.fn_has_tenant_access(p_tenant_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY INVOKER
SET search_path = pg_catalog, public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships m
    WHERE m.tenant_id = p_tenant_id
      AND m.user_id = auth.uid()
      AND m.status = 'ACTIVE'
  );
$$;

CREATE OR REPLACE FUNCTION public.fn_has_store_access(p_tenant_id UUID, p_store_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY INVOKER
SET search_path = pg_catalog, public AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.memberships m
    JOIN public.store_access sa
      ON sa.tenant_id = m.tenant_id AND sa.membership_id = m.id
    WHERE m.tenant_id = p_tenant_id
      AND m.user_id = auth.uid()
      AND m.status = 'ACTIVE'
      AND sa.store_id = p_store_id
      AND sa.status = 'ACTIVE'
  );
$$;

-- 3. Enable & FORCE RLS on all tenant-scoped tables + internal sensitive tables
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenants FORCE ROW LEVEL SECURITY;
ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stores FORCE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users FORCE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships FORCE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles FORCE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions FORCE ROW LEVEL SECURITY;
ALTER TABLE public.membership_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_roles FORCE ROW LEVEL SECURITY;
ALTER TABLE public.store_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_access FORCE ROW LEVEL SECURITY;
ALTER TABLE public.uoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.uoms FORCE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products FORCE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants FORCE ROW LEVEL SECURITY;
ALTER TABLE public.product_barcodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_barcodes FORCE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations FORCE ROW LEVEL SECURITY;
ALTER TABLE public.stock_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_balances FORCE ROW LEVEL SECURITY;
ALTER TABLE public.stock_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_ledger FORCE ROW LEVEL SECURITY;
ALTER TABLE public.sales_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales_orders FORCE ROW LEVEL SECURITY;
ALTER TABLE public.sales_order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales_order_items FORCE ROW LEVEL SECURITY;
ALTER TABLE public.stock_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_reservations FORCE ROW LEVEL SECURITY;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales FORCE ROW LEVEL SECURITY;
ALTER TABLE public.sale_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sale_items FORCE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments FORCE ROW LEVEL SECURITY;
ALTER TABLE public.payment_provider_refs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_provider_refs FORCE ROW LEVEL SECURITY;
ALTER TABLE public.idempotency_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.idempotency_keys FORCE ROW LEVEL SECURITY;
ALTER TABLE public.outbox_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outbox_events FORCE ROW LEVEL SECURITY;
ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_events FORCE ROW LEVEL SECURITY;

-- Sensitive server-only tables: ZERO client access
ALTER TABLE public.provider_webhook_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_webhook_configs FORCE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_inbox ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_inbox FORCE ROW LEVEL SECURITY;
ALTER TABLE public.privileged_execution_audit ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.privileged_execution_audit FORCE ROW LEVEL SECURITY;

REVOKE ALL ON public.provider_webhook_configs FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.webhook_inbox FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.privileged_execution_audit FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.stock_ledger FROM anon;
REVOKE UPDATE, DELETE ON public.stock_ledger FROM PUBLIC, anon, authenticated;
REVOKE UPDATE, DELETE ON public.audit_events FROM PUBLIC, anon, authenticated;

-- 4. Deny anon on all business tables explicitly
REVOKE ALL ON public.tenants, public.stores, public.users, public.memberships,
  public.store_access, public.products, public.product_variants, public.product_barcodes,
  public.locations, public.stock_balances, public.sales_orders, public.sales_order_items,
  public.stock_reservations, public.sales, public.sale_items, public.payments,
  public.payment_provider_refs, public.idempotency_keys, public.outbox_events,
  public.audit_events FROM anon;

-- 5. Least-privilege SELECT policies for authenticated users
DROP POLICY IF EXISTS p_users_self ON public.users;
CREATE POLICY p_users_self ON public.users FOR SELECT TO authenticated
  USING (id = auth.uid());

DROP POLICY IF EXISTS p_memberships_self ON public.memberships;
CREATE POLICY p_memberships_self ON public.memberships FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS p_tenants_member ON public.tenants;
CREATE POLICY p_tenants_member ON public.tenants FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(id));

DROP POLICY IF EXISTS p_stores_member ON public.stores;
CREATE POLICY p_stores_member ON public.stores FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, id));

DROP POLICY IF EXISTS p_store_access_self ON public.store_access;
CREATE POLICY p_store_access_self ON public.store_access FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_products_select ON public.products;
CREATE POLICY p_products_select ON public.products FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_variants_select ON public.product_variants;
CREATE POLICY p_variants_select ON public.product_variants FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_barcodes_select ON public.product_barcodes;
CREATE POLICY p_barcodes_select ON public.product_barcodes FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_locations_select ON public.locations;
CREATE POLICY p_locations_select ON public.locations FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_stock_balances_select ON public.stock_balances;
CREATE POLICY p_stock_balances_select ON public.stock_balances FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_stock_ledger_select ON public.stock_ledger;
CREATE POLICY p_stock_ledger_select ON public.stock_ledger FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_sales_orders_select ON public.sales_orders;
CREATE POLICY p_sales_orders_select ON public.sales_orders FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_sales_order_items_select ON public.sales_order_items;
CREATE POLICY p_sales_order_items_select ON public.sales_order_items FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_reservations_select ON public.stock_reservations;
CREATE POLICY p_reservations_select ON public.stock_reservations FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_sales_select ON public.sales;
CREATE POLICY p_sales_select ON public.sales FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_sale_items_select ON public.sale_items;
CREATE POLICY p_sale_items_select ON public.sale_items FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_payments_select ON public.payments;
CREATE POLICY p_payments_select ON public.payments FOR SELECT TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_audit_select ON public.audit_events;
CREATE POLICY p_audit_select ON public.audit_events FOR SELECT TO authenticated
  USING (public.fn_has_tenant_access(tenant_id));

-- Write policies strictly scoped for atomic RPCs executed as authenticated user (SECURITY INVOKER)
DROP POLICY IF EXISTS p_orders_insert ON public.sales_orders;
CREATE POLICY p_orders_insert ON public.sales_orders FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_orders_update ON public.sales_orders;
CREATE POLICY p_orders_update ON public.sales_orders FOR UPDATE TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_order_items_insert ON public.sales_order_items;
CREATE POLICY p_order_items_insert ON public.sales_order_items FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_reservations_write ON public.stock_reservations;
CREATE POLICY p_reservations_write ON public.stock_reservations FOR ALL TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id))
  WITH CHECK (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_stock_balances_update ON public.stock_balances;
CREATE POLICY p_stock_balances_update ON public.stock_balances FOR UPDATE TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_stock_ledger_insert ON public.stock_ledger;
CREATE POLICY p_stock_ledger_insert ON public.stock_ledger FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_sales_insert ON public.sales;
CREATE POLICY p_sales_insert ON public.sales FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_sale_items_insert ON public.sale_items;
CREATE POLICY p_sale_items_insert ON public.sale_items FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_payments_insert ON public.payments;
CREATE POLICY p_payments_insert ON public.payments FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_payments_update ON public.payments;
CREATE POLICY p_payments_update ON public.payments FOR UPDATE TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_idempotency_all ON public.idempotency_keys;
CREATE POLICY p_idempotency_all ON public.idempotency_keys FOR ALL TO authenticated
  USING (public.fn_has_tenant_access(tenant_id))
  WITH CHECK (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_outbox_insert ON public.outbox_events;
CREATE POLICY p_outbox_insert ON public.outbox_events FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_store_access(tenant_id, store_id));

DROP POLICY IF EXISTS p_audit_insert ON public.audit_events;
CREATE POLICY p_audit_insert ON public.audit_events FOR INSERT TO authenticated
  WITH CHECK (public.fn_has_tenant_access(tenant_id));

DROP POLICY IF EXISTS p_locations_update ON public.locations;
CREATE POLICY p_locations_update ON public.locations FOR UPDATE TO authenticated
  USING (public.fn_has_store_access(tenant_id, store_id));
