"use server";

import { enquirySchema, type EnquiryFormValues } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, postToN8nWebhook } from "@/lib/webhook";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface SubmitEnquiryResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof EnquiryFormValues, string>>;
  webhookSaved: boolean;
  whatsappUrl: string;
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

  const webhookSaved = await postToN8nWebhook("submitEnquiryAction", {
    type: "lead",
    name: data.name,
    phone: data.phone,
    email: data.email || "",
    service: data.service,
    city: data.city,
    message: data.message,
    timestamp: new Date().toISOString(),
    sourcePage: data.sourcePage || "/contact",
  });

  // Always return ok:true after validation so the WhatsApp handoff never blocks a real lead.
  return {
    ok: true,
    webhookSaved,
    whatsappUrl,
  };
}
