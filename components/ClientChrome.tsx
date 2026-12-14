"use client";

import dynamic from "next/dynamic";
import { FirstVisitLoader } from "@/components/FirstVisitLoader";

const WhatsAppFab = dynamic(
  () => import("@/components/WhatsAppFab").then((m) => m.WhatsAppFab),
  { ssr: false }
);

const AnalyticsScripts = dynamic(
  () => import("@/components/AnalyticsScripts").then((m) => m.AnalyticsScripts),
  { ssr: false }
);

export function ClientChrome() {
  return (
    <>
      <FirstVisitLoader />
      <WhatsAppFab />
      <AnalyticsScripts />
    </>
  );
}
