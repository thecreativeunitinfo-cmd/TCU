"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { TrackedLink } from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFab() {
  return (
    <TrackedLink
      href={buildWhatsAppUrl(
        "Hi The Creative Unit, I'd like to enquire about working together."
      )}
      target="_blank"
      rel="noopener noreferrer"
      eventParams={{ location: "floating_fab" }}
      aria-label="Chat with The Creative Unit on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/20 bg-stack-orange px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-black shadow-lg transition hover:-translate-y-0.5 hover:bg-stack-yellow sm:right-6 sm:bottom-6 sm:px-5 sm:py-3"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp</span>
    </TrackedLink>
  );
}
