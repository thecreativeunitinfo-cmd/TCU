"use server";

import { headers } from "next/headers";
import { enquirySchema, type EnquiryFormValues } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface SubmitEnquiryResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof EnquiryFormValues, string>>;
  webhookSaved: boolean;
  whatsappUrl: string;
}

async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return hdrs.get("x-real-ip")?.trim() || "unknown";
}

export async function submitEnquiryAction(
  input: EnquiryFormValues
): Promise<SubmitEnquiryResult> {
  const parsed = enquirySchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof EnquiryFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof EnquiryFormValues | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors,
      webhookSaved: false,
      whatsappUrl: buildWhatsAppUrl("Hi TCU team, I have a project enquiry."),
    };
  }

  const data = parsed.data;
  const whatsappText = [
    "Hi The Creative Unit team,",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Service: ${data.service}`,
    `City: ${data.city}`,
    `Brief: ${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(whatsappText);

  // Honeypot trap: silently accept without forwarding to n8n.
  if (data.website && data.website.trim().length > 0) {
    return { ok: true, webhookSaved: false, whatsappUrl };
  }

  const ip = await getClientIp();
  const rate = checkRateLimit(`lead:${ip}`);
  if (!rate.allowed) {
    return {
      ok: false,
      error: `Too many requests from this connection. Please retry in ${rate.retryAfterSec}s or message us directly on WhatsApp.`,
      webhookSaved: false,
      whatsappUrl,
    };
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET?.trim();

  let webhookSaved = false;

  if (webhookUrl) {
    try {
      const payload = {
        type: "lead",
        name: data.name,
        phone: data.phone,
        email: data.email || "",
        service: data.service,
        city: data.city,
        message: data.message,
        timestamp: new Date().toISOString(),
        sourcePage: data.sourcePage || "/contact",
      };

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
        webhookSaved = true;
      } else {
        console.error(
          `[submitEnquiryAction] n8n webhook returned HTTP ${res.status}`
        );
      }
    } catch (err) {
      console.error("[submitEnquiryAction] Failed to post to n8n webhook:", err);
    }
  } else {
    console.warn(
      "[submitEnquiryAction] N8N_WEBHOOK_URL not configured; continuing to WhatsApp handoff."
    );
  }

  // Always return ok:true after validation so the WhatsApp handoff never blocks a real lead.
  return {
    ok: true,
    webhookSaved,
    whatsappUrl,
  };
}
