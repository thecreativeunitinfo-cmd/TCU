"use server";

import {
  registrationSchema,
  type RegistrationFormValues,
} from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, postToN8nWebhook } from "@/lib/webhook";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface SubmitRegistrationResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof RegistrationFormValues, string>>;
  webhookSaved: boolean;
  whatsappUrl: string;
}

export async function submitRegistrationAction(
  input: RegistrationFormValues
): Promise<SubmitRegistrationResult> {
  const parsed = registrationSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof RegistrationFormValues, string>> =
      {};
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

  const webhookSaved = await postToN8nWebhook("submitRegistrationAction", {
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
  });

  return {
    ok: true,
    webhookSaved,
    whatsappUrl,
  };
}
