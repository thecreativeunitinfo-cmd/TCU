"use client";

import { useEffect } from "react";
import { track } from "@/lib/tracking";

interface CaseViewTrackerProps {
  slug: string;
  brandName: string;
  sector: string;
}

export function CaseViewTracker({
  slug,
  brandName,
  sector,
}: CaseViewTrackerProps) {
  useEffect(() => {
    track("view_case", {
      case_slug: slug,
      brand_name: brandName,
      sector,
    });
  }, [slug, brandName, sector]);

  return null;
}
