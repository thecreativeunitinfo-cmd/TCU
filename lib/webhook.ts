import { headers } from "next/headers";

/**
 * Extracts the caller's IP address, prioritizing Cloudflare's authoritative
 * `cf-connecting-ip` header before standard proxy headers.
 */
export async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const cfIp = hdrs.get("cf-connecting-ip")?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwarded = hdrs.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return hdrs.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Posts a validated JSON payload to the configured n8n webhook without ever
 * blocking the fail-safe WhatsApp handoff if the webhook is unset or errors.
 */
export async function postToN8nWebhook(
  actionName: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET?.trim();

  if (!webhookUrl) {
    console.warn(
      `[${actionName}] N8N_WEBHOOK_URL not configured; continuing to WhatsApp handoff.`
    );
    return false;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(webhookSecret ? { "x-webhook-secret": webhookSecret } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (res.ok) {
      return true;
    }

    console.error(`[${actionName}] n8n webhook returned HTTP ${res.status}`);
  } catch (err) {
    console.error(`[${actionName}] Failed to post to n8n webhook:`, err);
  }

  return false;
}
