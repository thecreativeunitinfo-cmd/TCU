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
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-navy bg-lime text-xs font-extrabold uppercase tracking-[0.14em] text-navy shadow-lg shadow-navy/25 transition duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:bg-navy hover:text-lime active:translate-y-0 active:scale-95 sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:px-5 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 sm:h-4 sm:w-4" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </TrackedLink>
  );
}
