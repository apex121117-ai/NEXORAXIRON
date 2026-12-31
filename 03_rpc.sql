-- ============================================================================
-- NEXORA by AXIRON — G3.2 Atomic PostgreSQL RPC Functions
-- File: 03_rpc.sql
-- Run Order: 3 of 5 in Supabase Dashboard -> SQL Editor
-- Enforces: SECURITY INVOKER default, deterministic lock ordering,
--           quarantine guards, idempotency, DEC-01, DEC-02, DEC-03,
--           and hardened SECURITY DEFINER webhook resolver (no spoofed actor!).
-- ============================================================================

-- 1. Create Stock Reservation (DEC-01: single source location, all-or-nothing)
CREATE OR REPLACE FUNCTION public.rpc_create_reservation(
  p_tenant_id UUID,
  p_store_id UUID,
  p_source_location_id UUID,
  p_items JSONB, -- [{"variant_id":"...","qty":"2"}]
  p_idempotency_key TEXT,
  p_expiry_minutes INT DEFAULT 30
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_req_hash TEXT;
  v_existing RECORD;
  v_loc RECORD;
  v_item RECORD;
  v_bal RECORD;
  v_order_id UUID;
  v_order_no TEXT;
  v_total NUMERIC(18,4) := 0;
  v_expires_at TIMESTAMPTZ;
  v_price NUMERIC(18,4);
  v_resp JSONB;
BEGIN
  IF v_user_id IS NULL OR NOT public.fn_has_store_access(p_tenant_id, p_store_id) THEN
    RAISE EXCEPTION 'FORBIDDEN: unauthorized tenant/store access';
  END IF;

  -- Idempotency check
  v_req_hash := encode(digest(p_items::TEXT || '|' || p_source_location_id::TEXT, 'sha256'), 'hex');
  SELECT * INTO v_existing FROM public.idempotency_keys
   WHERE tenant_id = p_tenant_id AND key = p_idempotency_key;
  IF FOUND THEN
    IF v_existing.request_hash <> v_req_hash THEN
      RAISE EXCEPTION 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH (422)';
    ELSIF v_existing.status = 'IN_PROGRESS' THEN
      RAISE EXCEPTION 'IDEMPOTENCY_IN_PROGRESS (409)';
    ELSE
      RETURN v_existing.response_body;
    END IF;
  END IF;

  INSERT INTO public.idempotency_keys (tenant_id, key, operation, request_hash, status)
  VALUES (p_tenant_id, p_idempotency_key, 'CREATE_RESERVATION', v_req_hash, 'IN_PROGRESS');

  -- Lock 1: locations FOR SHARE (serializes against quarantine/flag changes!)
  SELECT * INTO v_loc FROM public.locations
   WHERE tenant_id = p_tenant_id AND store_id = p_store_id AND id = p_source_location_id
   FOR SHARE;
  IF NOT FOUND OR v_loc.is_sellable IS NOT TRUE OR v_loc.is_quarantine IS TRUE THEN
    RAISE EXCEPTION 'LOCATION_NOT_SELLABLE (422)';
  END IF;

  v_expires_at := now() + make_interval(mins => GREATEST(1, p_expiry_minutes));
  v_order_no := 'ORD-' || to_char(now(), 'YYYYMMDDHH24MISS') || '-' || substr(gen_random_uuid()::TEXT, 1, 6);

  INSERT INTO public.sales_orders (tenant_id, store_id, order_no, source_location_id, status, settlement_basis, expires_at, created_by)
  VALUES (p_tenant_id, p_store_id, v_order_no, p_source_location_id, 'RESERVED', 'PAID_FULL', v_expires_at, v_user_id)
  RETURNING id INTO v_order_id;

  -- Lock 2: stock_balances in deterministic variant_id order (prevents deadlocks)
  FOR v_item IN
    SELECT (x->>'variant_id')::UUID AS variant_id, (x->>'qty')::NUMERIC(18,6) AS qty
    FROM jsonb_array_elements(p_items) AS x
    ORDER BY (x->>'variant_id')::UUID
  LOOP
    IF v_item.qty <= 0 THEN
      RAISE EXCEPTION 'INVALID_QTY (422)';
    END IF;

    SELECT * INTO v_bal FROM public.stock_balances
     WHERE tenant_id = p_tenant_id AND store_id = p_store_id
       AND location_id = p_source_location_id AND variant_id = v_item.variant_id
     FOR UPDATE;

    IF NOT FOUND OR (v_bal.physical_qty - v_bal.reserved_qty) < v_item.qty THEN
      RAISE EXCEPTION 'INSUFFICIENT_STOCK (409) for variant %', v_item.variant_id;
    END IF;

    SELECT unit_price INTO v_price FROM public.product_variants
     WHERE tenant_id = p_tenant_id AND id = v_item.variant_id;

    UPDATE public.stock_balances
       SET reserved_qty = reserved_qty + v_item.qty,
           version = version + 1,
           updated_at = now()
     WHERE tenant_id = p_tenant_id AND store_id = p_store_id
       AND location_id = p_source_location_id AND variant_id = v_item.variant_id;

    INSERT INTO public.sales_order_items (tenant_id, order_id, variant_id, qty, unit_price, line_total)
    VALUES (p_tenant_id, v_order_id, v_item.variant_id, v_item.qty, v_price, v_price * v_item.qty);

    INSERT INTO public.stock_reservations (tenant_id, store_id, order_id, location_id, variant_id, reserved_qty, status, expires_at)
    VALUES (p_tenant_id, p_store_id, v_order_id, p_source_location_id, v_item.variant_id, v_item.qty, 'ACTIVE', v_expires_at);

    v_total := v_total + (v_price * v_item.qty);
  END LOOP;

  UPDATE public.sales_orders SET grand_total = v_total WHERE tenant_id = p_tenant_id AND id = v_order_id;

  v_resp := jsonb_build_object(
    'order_id', v_order_id, 'order_no', v_order_no,
    'status', 'RESERVED', 'grand_total', v_total, 'expires_at', v_expires_at
  );

  INSERT INTO public.audit_events (tenant_id, store_id, actor_user_id, action, target_entity, target_id, detail, result)
  VALUES (p_tenant_id, p_store_id, v_user_id, 'RESERVATION_CREATED', 'sales_orders', v_order_id, v_resp, 'SUCCESS');

  INSERT INTO public.outbox_events (tenant_id, store_id, aggregate_type, aggregate_id, event_type, payload)
  VALUES (p_tenant_id, p_store_id, 'sales_orders', v_order_id, 'RESERVATION_CREATED', v_resp);

  UPDATE public.idempotency_keys SET status = 'COMPLETED', response_body = v_resp
   WHERE tenant_id = p_tenant_id AND key = p_idempotency_key;

  RETURN v_resp;
END;
$$;

-- 2. Atomic Sale Posting (DEC-02: full payment required; re-validates quarantine!)
CREATE OR REPLACE FUNCTION public.rpc_post_sale(
  p_tenant_id UUID,
  p_store_id UUID,
  p_order_id UUID,
  p_payment_method TEXT,
  p_paid_amount NUMERIC(18,4),
  p_idempotency_key TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_req_hash TEXT;
  v_existing RECORD;
  v_order RECORD;
  v_loc RECORD;
  v_res RECORD;
  v_sale_id UUID;
  v_sale_no TEXT;
  v_pay_id UUID;
  v_resp JSONB;
BEGIN
  IF v_user_id IS NULL OR NOT public.fn_has_store_access(p_tenant_id, p_store_id) THEN
    RAISE EXCEPTION 'FORBIDDEN: unauthorized tenant/store access';
  END IF;

  -- DEC-02: disallow credit/unpaid methods strictly
  IF p_payment_method NOT IN ('CASH','CARD','QRIS','TRANSFER','EWALLET','MANUAL') THEN
    RAISE EXCEPTION 'CREDIT_SALE_DISABLED (422): DEC-02 requires full payment';
  END IF;

  v_req_hash := encode(digest(p_order_id::TEXT || '|' || p_payment_method || '|' || p_paid_amount::TEXT, 'sha256'), 'hex');
  SELECT * INTO v_existing FROM public.idempotency_keys
   WHERE tenant_id = p_tenant_id AND key = p_idempotency_key;
  IF FOUND THEN
    IF v_existing.request_hash <> v_req_hash THEN
      RAISE EXCEPTION 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH (422)';
    ELSIF v_existing.status = 'IN_PROGRESS' THEN
      RAISE EXCEPTION 'IDEMPOTENCY_IN_PROGRESS (409)';
    ELSE
      RETURN v_existing.response_body;
    END IF;
  END IF;

  INSERT INTO public.idempotency_keys (tenant_id, key, operation, request_hash, status)
  VALUES (p_tenant_id, p_idempotency_key, 'POST_SALE', v_req_hash, 'IN_PROGRESS');

  SELECT * INTO v_order FROM public.sales_orders
   WHERE tenant_id = p_tenant_id AND store_id = p_store_id AND id = p_order_id
   FOR UPDATE;
  IF NOT FOUND OR v_order.status <> 'RESERVED' THEN
    RAISE EXCEPTION 'ORDER_NOT_RESERVED (409)';
  END IF;

  -- DEC-02: Full payment required
  IF p_paid_amount < v_order.grand_total THEN
    RAISE EXCEPTION 'FULL_PAYMENT_REQUIRED (422): DEC-02';
  END IF;

  -- Lock 1: Re-validate location status under FOR SHARE
  SELECT * INTO v_loc FROM public.locations
   WHERE tenant_id = p_tenant_id AND id = v_order.source_location_id
   FOR SHARE;
  IF v_loc.is_sellable IS NOT TRUE OR v_loc.is_quarantine IS TRUE THEN
    RAISE EXCEPTION 'LOCATION_QUARANTINED_AFTER_RESERVATION (409)';
  END IF;

  -- Record payment (distinct status PAID)
  INSERT INTO public.payments (tenant_id, store_id, payment_ref, order_id, method, amount, status, reconciliation_flag, paid_at)
  VALUES (p_tenant_id, p_store_id, 'PAY-' || substr(gen_random_uuid()::TEXT, 1, 12), p_order_id, p_payment_method, v_order.grand_total, 'PAID', 'NONE', now())
  RETURNING id INTO v_pay_id;

  v_sale_no := 'SL-' || to_char(now(), 'YYYYMMDDHH24MISS') || '-' || substr(gen_random_uuid()::TEXT, 1, 6);
  INSERT INTO public.sales (tenant_id, store_id, sale_no, order_id, source_location_id, posting_status, grand_total, posted_by)
  VALUES (p_tenant_id, p_store_id, v_sale_no, p_order_id, v_order.source_location_id, 'POSTED', v_order.grand_total, v_user_id)
  RETURNING id INTO v_sale_id;

  -- Lock 2 & 3: consume reservations & decrement stock in deterministic order
  FOR v_res IN
    SELECT * FROM public.stock_reservations
     WHERE tenant_id = p_tenant_id AND order_id = p_order_id AND status = 'ACTIVE'
     ORDER BY location_id, variant_id, id
     FOR UPDATE
  LOOP
    IF v_res.expires_at < now() THEN
      -- DEC-03: late payment must NOT auto-post sale or auto-deduct stock
      RAISE EXCEPTION 'RESERVATION_EXPIRED_RECONCILIATION_REQUIRED (409)';
    END IF;

    UPDATE public.stock_balances
       SET physical_qty = physical_qty - v_res.reserved_qty,
           reserved_qty = reserved_qty - v_res.reserved_qty,
           version = version + 1,
           updated_at = now()
     WHERE tenant_id = p_tenant_id AND store_id = p_store_id
       AND location_id = v_res.location_id AND variant_id = v_res.variant_id;

    INSERT INTO public.stock_ledger (tenant_id, store_id, location_id, variant_id, movement_type, qty_delta, source_type, source_id, actor_user_id)
    VALUES (p_tenant_id, p_store_id, v_res.location_id, v_res.variant_id, 'SALE_OUT', -v_res.reserved_qty, 'SALE', v_sale_id, v_user_id);

    INSERT INTO public.sale_items (tenant_id, sale_id, variant_id, qty, unit_price, line_total)
    SELECT p_tenant_id, v_sale_id, soi.variant_id, soi.qty, soi.unit_price, soi.line_total
      FROM public.sales_order_items soi
     WHERE soi.tenant_id = p_tenant_id AND soi.order_id = p_order_id AND soi.variant_id = v_res.variant_id;

    UPDATE public.stock_reservations SET status = 'CONSUMED', consumed_at = now()
     WHERE tenant_id = p_tenant_id AND id = v_res.id;
  END LOOP;

  UPDATE public.sales_orders SET status = 'POSTED' WHERE tenant_id = p_tenant_id AND id = p_order_id;

  v_resp := jsonb_build_object(
    'sale_id', v_sale_id, 'sale_no', v_sale_no, 'payment_id', v_pay_id,
    'payment_status', 'PAID', 'posting_status', 'POSTED',
    'reconciliation_flag', 'NONE', 'grand_total', v_order.grand_total
  );

  INSERT INTO public.audit_events (tenant_id, store_id, actor_user_id, action, target_entity, target_id, detail, result)
  VALUES (p_tenant_id, p_store_id, v_user_id, 'SALE_POSTED', 'sales', v_sale_id, v_resp, 'SUCCESS');

  INSERT INTO public.outbox_events (tenant_id, store_id, aggregate_type, aggregate_id, event_type, payload)
  VALUES (p_tenant_id, p_store_id, 'sales', v_sale_id, 'SALE_POSTED', v_resp);

  UPDATE public.idempotency_keys SET status = 'COMPLETED', response_body = v_resp
   WHERE tenant_id = p_tenant_id AND key = p_idempotency_key;

  RETURN v_resp;
END;
$$;

-- 3. Update Location Status (FOR UPDATE; blocks if ACTIVE reservations exist)
CREATE OR REPLACE FUNCTION public.rpc_update_location_status(
  p_tenant_id UUID,
  p_store_id UUID,
  p_location_id UUID,
  p_is_sellable BOOLEAN,
  p_is_quarantine BOOLEAN,
  p_reason TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_active_count INT;
BEGIN
  IF v_user_id IS NULL OR NOT public.fn_has_store_access(p_tenant_id, p_store_id) THEN
    RAISE EXCEPTION 'FORBIDDEN: unauthorized tenant/store access';
  END IF;
  IF p_is_sellable AND p_is_quarantine THEN
    RAISE EXCEPTION 'INVALID_LOCATION_FLAGS (422)';
  END IF;

  PERFORM 1 FROM public.locations
   WHERE tenant_id = p_tenant_id AND store_id = p_store_id AND id = p_location_id
   FOR UPDATE;

  IF NOT p_is_sellable OR p_is_quarantine THEN
    SELECT count(*) INTO v_active_count FROM public.stock_reservations
     WHERE tenant_id = p_tenant_id AND location_id = p_location_id AND status = 'ACTIVE';
    IF v_active_count > 0 THEN
      RAISE EXCEPTION 'LOCATION_HAS_ACTIVE_RESERVATIONS (409): % active reservations', v_active_count;
    END IF;
  END IF;

  UPDATE public.locations
     SET is_sellable = p_is_sellable, is_quarantine = p_is_quarantine, updated_at = now()
   WHERE tenant_id = p_tenant_id AND store_id = p_store_id AND id = p_location_id;

  INSERT INTO public.audit_events (tenant_id, store_id, actor_user_id, action, target_entity, target_id, reason, result)
  VALUES (p_tenant_id, p_store_id, v_user_id, 'LOCATION_STATUS_CHANGED', 'locations', p_location_id, p_reason, 'SUCCESS');

  RETURN jsonb_build_object('location_id', p_location_id, 'is_sellable', p_is_sellable, 'is_quarantine', p_is_quarantine);
END;
$$;

-- 4. Hardened SECURITY DEFINER Webhook Resolver (NO spoofable identity params!)
CREATE OR REPLACE FUNCTION public.resolve_payment_webhook_context(
  p_provider TEXT,
  p_external_ref TEXT,
  p_inbox_event_id UUID,
  p_key_id TEXT,
  p_untrusted_correlation_id TEXT DEFAULT NULL
)
RETURNS TABLE(tenant_id UUID, store_id UUID, payment_id UUID, outcome TEXT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_inbox RECORD;
  v_key_valid BOOLEAN := FALSE;
  v_tenant_id UUID;
  v_store_id UUID;
  v_payment_id UUID;
  v_ref_hash TEXT := pg_catalog.encode(pg_catalog.digest(COALESCE(p_external_ref,''), 'sha256'), 'hex');
  v_jwt_role TEXT := NULLIF(pg_catalog.current_setting('request.jwt.claim.role', true), '');
BEGIN
  -- Atomic FOR UPDATE lock on inbox row (eliminates TOCTOU race)
  SELECT wi.id, wi.provider, wi.external_ref, wi.key_id, wi.signature_valid, wi.processing_status
    INTO v_inbox
  FROM public.webhook_inbox wi
  WHERE wi.id = p_inbox_event_id
  FOR UPDATE;

  IF NOT FOUND
     OR v_inbox.signature_valid IS DISTINCT FROM TRUE
     OR v_inbox.provider IS DISTINCT FROM p_provider
     OR v_inbox.external_ref IS DISTINCT FROM p_external_ref
     OR v_inbox.key_id IS DISTINCT FROM p_key_id THEN
    INSERT INTO public.privileged_execution_audit
      (function_name, db_current_user, db_session_user, jwt_role, tx_id, backend_pid, untrusted_correlation_id, provider, key_id, external_ref_hash, resolved_tenant_id, outcome, inbox_event_id)
    VALUES
      ('resolve_payment_webhook_context', current_user, session_user, v_jwt_role, pg_catalog.pg_current_xact_id()::TEXT, pg_catalog.pg_backend_pid(), p_untrusted_correlation_id, p_provider, p_key_id, v_ref_hash, NULL, 'REJECTED_INVALID_INBOX', p_inbox_event_id);
    RETURN QUERY SELECT NULL::UUID, NULL::UUID, NULL::UUID, 'REJECTED_INVALID_INBOX'::TEXT;
    RETURN;
  END IF;

  IF v_inbox.processing_status = 'PROCESSED' THEN
    RETURN QUERY SELECT NULL::UUID, NULL::UUID, NULL::UUID, 'ALREADY_PROCESSED'::TEXT;
    RETURN;
  END IF;

  SELECT TRUE INTO v_key_valid
    FROM public.provider_webhook_configs c
   WHERE c.provider = p_provider
     AND c.key_id = p_key_id
     AND c.status IN ('ACTIVE','GRACE_ROTATION')
     AND now() >= c.valid_from
     AND (c.valid_until IS NULL OR now() <= c.valid_until)
   LIMIT 1;

  IF COALESCE(v_key_valid, FALSE) IS NOT TRUE THEN
    INSERT INTO public.privileged_execution_audit
      (function_name, db_current_user, db_session_user, jwt_role, tx_id, backend_pid, untrusted_correlation_id, provider, key_id, external_ref_hash, resolved_tenant_id, outcome, inbox_event_id)
    VALUES
      ('resolve_payment_webhook_context', current_user, session_user, v_jwt_role, pg_catalog.pg_current_xact_id()::TEXT, pg_catalog.pg_backend_pid(), p_untrusted_correlation_id, p_provider, p_key_id, v_ref_hash, NULL, 'REJECTED_UNTRUSTED_KEY', p_inbox_event_id);
    RETURN QUERY SELECT NULL::UUID, NULL::UUID, NULL::UUID, 'REJECTED_UNTRUSTED_KEY'::TEXT;
    RETURN;
  END IF;

  SELECT r.tenant_id, r.store_id, r.payment_id
    INTO v_tenant_id, v_store_id, v_payment_id
    FROM public.payment_provider_refs r
   WHERE r.provider = p_provider AND r.external_ref = p_external_ref
   LIMIT 1;

  IF v_payment_id IS NOT NULL THEN
    UPDATE public.webhook_inbox SET processing_status = 'PROCESSING' WHERE id = p_inbox_event_id;
    INSERT INTO public.privileged_execution_audit
      (function_name, db_current_user, db_session_user, jwt_role, tx_id, backend_pid, untrusted_correlation_id, provider, key_id, external_ref_hash, resolved_tenant_id, outcome, inbox_event_id)
    VALUES
      ('resolve_payment_webhook_context', current_user, session_user, v_jwt_role, pg_catalog.pg_current_xact_id()::TEXT, pg_catalog.pg_backend_pid(), p_untrusted_correlation_id, p_provider, p_key_id, v_ref_hash, v_tenant_id, 'MATCHED', p_inbox_event_id);
    RETURN QUERY SELECT v_tenant_id, v_store_id, v_payment_id, 'MATCHED'::TEXT;
  ELSE
    UPDATE public.webhook_inbox SET processing_status = 'UNMAPPED_MANUAL_REVIEW' WHERE id = p_inbox_event_id;
    INSERT INTO public.privileged_execution_audit
      (function_name, db_current_user, db_session_user, jwt_role, tx_id, backend_pid, untrusted_correlation_id, provider, key_id, external_ref_hash, resolved_tenant_id, outcome, inbox_event_id)
    VALUES
      ('resolve_payment_webhook_context', current_user, session_user, v_jwt_role, pg_catalog.pg_current_xact_id()::TEXT, pg_catalog.pg_backend_pid(), p_untrusted_correlation_id, p_provider, p_key_id, v_ref_hash, NULL, 'UNMAPPED', p_inbox_event_id);
    RETURN QUERY SELECT NULL::UUID, NULL::UUID, NULL::UUID, 'UNMAPPED'::TEXT;
  END IF;
END;
$$;

-- Strict EXECUTE permissions: NEVER callable from PUBLIC, anon, or authenticated browser!
REVOKE ALL ON FUNCTION public.resolve_payment_webhook_context(TEXT, TEXT, UUID, TEXT, TEXT)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.resolve_payment_webhook_context(TEXT, TEXT, UUID, TEXT, TEXT)
  TO service_role;

-- Grant business RPCs only to authenticated users
REVOKE ALL ON FUNCTION public.rpc_create_reservation(UUID, UUID, UUID, JSONB, TEXT, INT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.rpc_create_reservation(UUID, UUID, UUID, JSONB, TEXT, INT) TO authenticated;
REVOKE ALL ON FUNCTION public.rpc_post_sale(UUID, UUID, UUID, TEXT, NUMERIC, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.rpc_post_sale(UUID, UUID, UUID, TEXT, NUMERIC, TEXT) TO authenticated;
REVOKE ALL ON FUNCTION public.rpc_update_location_status(UUID, UUID, UUID, BOOLEAN, BOOLEAN, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.rpc_update_location_status(UUID, UUID, UUID, BOOLEAN, BOOLEAN, TEXT) TO authenticated;
