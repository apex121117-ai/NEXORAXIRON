// ============================================================================
// NEXORA by AXIRON — G3.2 Supabase Edge Function: webhook-payment-ingress
// Deploy via: Supabase Dashboard -> Edge Functions -> New Function
// Name: webhook-payment-ingress
// Secrets required (Dashboard -> Edge Functions -> Secrets):
//   - NEXORA_PAY_WEBHOOK_SECRET_K1=<random HMAC secret>
//   - SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY (auto-injected by Supabase)
// NOTE: NEVER expose service_role key or HMAC secrets to frontend or logs!
// ============================================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const TIMESTAMP_TOLERANCE_SECONDS = 300; // [PROPOSED DEFAULT — ±5 minutes]

async function verifyHmacSha256(secret: string, rawBody: string, signatureHex: string): Promise<boolean> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, enc.encode(rawBody));
  const expected = Array.from(new Uint8Array(mac)).map((b) => b.toString(16).padStart(2, "0")).join("");
  if (expected.length !== signatureHex.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ signatureHex.charCodeAt(i);
  }
  return diff === 0;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ code: "METHOD_NOT_ALLOWED" }), { status: 405 });
  }

  const provider = new URL(req.url).searchParams.get("provider") ?? "mockpay";
  const signature = req.headers.get("X-Signature") ?? "";
  const timestamp = req.headers.get("X-Timestamp") ?? "";
  const eventId = req.headers.get("X-Event-Id") ?? "";
  const keyId = req.headers.get("X-Key-Id") ?? "";
  const nonce = req.headers.get("X-Nonce");

  if (!signature || !timestamp || !eventId || !keyId) {
    return new Response(JSON.stringify({ code: "MISSING_WEBHOOK_HEADERS" }), { status: 401 });
  }

  // 1. Validate timestamp tolerance (replay protection)
  const tsNum = Number(timestamp);
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(tsNum) || Math.abs(nowSec - tsNum) > TIMESTAMP_TOLERANCE_SECONDS) {
    return new Response(JSON.stringify({ code: "EXPIRED_TIMESTAMP" }), { status: 401 });
  }

  // 2. Read raw bytes BEFORE JSON parsing
  const rawBody = await req.text();

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, // Confined strictly to this Edge Function
    { auth: { persistSession: false } },
  );

  // 3. Look up trusted active/grace key_id metadata (no plaintext secret in DB!)
  const { data: cfg, error: cfgErr } = await supabase
    .from("provider_webhook_configs")
    .select("secret_env_name, status, valid_from, valid_until")
    .eq("provider", provider)
    .eq("key_id", keyId)
    .in("status", ["ACTIVE", "GRACE_ROTATION"])
    .maybeSingle();

  if (cfgErr || !cfg) {
    return new Response(JSON.stringify({ code: "UNTRUSTED_KEY_ID" }), { status: 401 });
  }

  const secret = Deno.env.get(cfg.secret_env_name);
  if (!secret) {
    return new Response(JSON.stringify({ code: "SECRET_NOT_CONFIGURED" }), { status: 500 });
  }

  // 4. Constant-time raw-body HMAC-SHA256 verification
  const validSig = await verifyHmacSha256(secret, `${timestamp}.${rawBody}`, signature);
  if (!validSig) {
    return new Response(JSON.stringify({ code: "INVALID_SIGNATURE" }), { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return new Response(JSON.stringify({ code: "INVALID_JSON" }), { status: 400 });
  }

  // NOTE: NEVER trust payload.tenant_id!
  const externalRef = typeof payload.external_ref === "string" ? payload.external_ref : null;

  // 5. Persist idempotently to immutable webhook_inbox
  const { data: inboxRow, error: insErr } = await supabase
    .from("webhook_inbox")
    .insert({
      provider,
      key_id: keyId,
      external_event_id: eventId,
      external_ref: externalRef,
      nonce,
      signature_valid: true,
      payload,
      processing_status: "RECEIVED",
    })
    .select("id")
    .single();

  if (insErr) {
    if (insErr.code === "23505") {
      return new Response(JSON.stringify({ accepted: true, duplicate: true }), { status: 200 });
    }
    return new Response(JSON.stringify({ code: "INBOX_WRITE_FAILED" }), { status: 500 });
  }

  // 6. Invoke hardened SECURITY DEFINER resolver (no spoofable actor params)
  if (externalRef) {
    const { data: resolved } = await supabase.rpc("resolve_payment_webhook_context", {
      p_provider: provider,
      p_external_ref: externalRef,
      p_inbox_event_id: inboxRow.id,
      p_key_id: keyId,
      p_untrusted_correlation_id: req.headers.get("X-Request-Id"),
    });
    return new Response(
      JSON.stringify({ accepted: true, duplicate: false, inbox_event_id: inboxRow.id, outcome: resolved?.[0]?.outcome ?? "UNMAPPED" }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }

  return new Response(JSON.stringify({ accepted: true, duplicate: false, inbox_event_id: inboxRow.id, outcome: "UNMAPPED" }), { status: 200 });
});
