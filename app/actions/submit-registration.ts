"use server";

import { headers } from "next/headers";
import { registrationSchema, type RegistrationFormValues } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface SubmitRegistrationResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof RegistrationFormValues, string>>;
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

export async function submitRegistrationAction(
  input: RegistrationFormValues
): Promise<SubmitRegistrationResult> {
  const parsed = registrationSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof RegistrationFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof RegistrationFormValues | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors,
      webhookSaved: false,
      whatsappUrl: buildWhatsAppUrl(
        "Hi TCU team, I'd like to join the collaborator network."
      ),
    };
  }

  const data = parsed.data;
  const whatsappText = [
    "Hi The Creative Unit team (Collaborator Registration),",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Role: ${data.role}`,
    `City: ${data.city}`,
    `Availability: ${data.availability}`,
    `Portfolio: ${data.portfolioUrl}`,
    data.notes ? `Notes: ${data.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(whatsappText);

  // Honeypot trap
  if (data.website && data.website.trim().length > 0) {
    return { ok: true, webhookSaved: false, whatsappUrl };
  }

  const ip = await getClientIp();
  const rate = checkRateLimit(`collaborator:${ip}`);
  if (!rate.allowed) {
    return {
      ok: false,
      error: `Too many requests from this connection. Please retry in ${rate.retryAfterSec}s or reach out on WhatsApp.`,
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
        type: "collaborator",
        name: data.name,
        phone: data.phone,
        role: data.role,
        city: data.city,
        portfolioUrl: data.portfolioUrl,
        availability: data.availability,
        notes: data.notes || "",
        timestamp: new Date().toISOString(),
        sourcePage: data.sourcePage || "/join",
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
          `[submitRegistrationAction] n8n webhook returned HTTP ${res.status}`
        );
      }
    } catch (err) {
      console.error(
        "[submitRegistrationAction] Failed to post to n8n webhook:",
        err
      );
    }
  } else {
    console.warn(
      "[submitRegistrationAction] N8N_WEBHOOK_URL not configured; continuing to WhatsApp handoff."
    );
  }

  return {
    ok: true,
    webhookSaved,
    whatsappUrl,
  };
}
