-- ============================================================================
-- NEXORA by AXIRON — G3.2 SQL Verification Tests
-- File: 05_verification_tests.sql
-- Run Order: 5 of 5 in Supabase Dashboard -> SQL Editor
-- Outputs PASS / FAIL rows for core RLS, Quarantine, DEC-01..03, & Privileges
-- ============================================================================

WITH checks AS (
  SELECT '1_FORCE_RLS_ALL_TENANT_TABLES' AS test_name,
    CASE WHEN (
      SELECT count(*) FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public'
        AND c.relname IN ('tenants','stores','users','memberships','products','locations','stock_balances','stock_ledger','sales_orders','stock_reservations','sales','payments','webhook_inbox','privileged_execution_audit','audit_events')
        AND c.relrowsecurity = TRUE
        AND c.relforcerowsecurity = TRUE
    ) = 15 THEN 'PASS' ELSE 'FAIL' END AS result

  UNION ALL
  SELECT '2_QUARANTINE_SELLABLE_IS_ZERO',
    CASE WHEN COALESCE((
      SELECT max(sellable_available_qty) FROM public.v_stock_availability
      WHERE is_quarantine = TRUE OR is_sellable = FALSE
    ), 0) = 0 THEN 'PASS' ELSE 'FAIL' END

  UNION ALL
  SELECT '3_PUBLIC_CREATE_REVOKED_FROM_ANON_AUTH',
    CASE WHEN NOT has_schema_privilege('anon', 'public', 'CREATE')
          AND NOT has_schema_privilege('authenticated', 'public', 'CREATE')
    THEN 'PASS' ELSE 'FAIL' END

  UNION ALL
  SELECT '4_WEBHOOK_INBOX_DENIED_TO_CLIENTS',
    CASE WHEN NOT has_table_privilege('anon', 'public.webhook_inbox', 'SELECT')
          AND NOT has_table_privilege('authenticated', 'public.webhook_inbox', 'SELECT')
          AND NOT has_table_privilege('authenticated', 'public.webhook_inbox', 'INSERT')
          AND NOT has_table_privilege('authenticated', 'public.webhook_inbox', 'UPDATE')
          AND NOT has_table_privilege('authenticated', 'public.webhook_inbox', 'DELETE')
    THEN 'PASS' ELSE 'FAIL' END

  UNION ALL
  SELECT '5_RESOLVER_EXECUTE_DENIED_TO_CLIENTS',
    CASE WHEN NOT has_function_privilege('anon', 'public.resolve_payment_webhook_context(text,text,uuid,text,text)', 'EXECUTE')
          AND NOT has_function_privilege('authenticated', 'public.resolve_payment_webhook_context(text,text,uuid,text,text)', 'EXECUTE')
    THEN 'PASS' ELSE 'FAIL' END

  UNION ALL
  SELECT '6_DEC02_ONLY_PAID_FULL_ALLOWED',
    CASE WHEN EXISTS (
      SELECT 1 FROM pg_constraint
      WHERE conrelid = 'public.sales_orders'::regclass
        AND pg_get_constraintdef(oid) LIKE '%PAID_FULL%'
        AND pg_get_constraintdef(oid) NOT LIKE '%APPROVED_CREDIT%'
    ) THEN 'PASS' ELSE 'FAIL' END

  UNION ALL
  SELECT '7_NO_ACTIVE_RES_ON_QUARANTINE',
    CASE WHEN (
      SELECT count(*) FROM public.stock_reservations r
      JOIN public.locations l ON l.tenant_id = r.tenant_id AND l.id = r.location_id
      WHERE r.status = 'ACTIVE' AND (l.is_quarantine = TRUE OR l.is_sellable = FALSE)
    ) = 0 THEN 'PASS' ELSE 'FAIL' END
)
SELECT * FROM checks ORDER BY test_name;
