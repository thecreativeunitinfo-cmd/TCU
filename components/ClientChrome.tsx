"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { FirstVisitLoader } from "@/components/FirstVisitLoader";

const WhatsAppFab = dynamic(
  () => import("@/components/WhatsAppFab").then((m) => m.WhatsAppFab),
  { ssr: false }
);

const AnalyticsScripts = dynamic(
  () => import("@/components/AnalyticsScripts").then((m) => m.AnalyticsScripts),
  { ssr: false }
);

function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

export function ClientChrome() {
  return (
    <>
      <RouteScrollReset />
      <FirstVisitLoader />
      <WhatsAppFab />
      <AnalyticsScripts />
    </>
  );
}
