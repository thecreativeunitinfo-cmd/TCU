import React from "react";

interface PageJsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function PageJsonLd({ data }: PageJsonLdProps) {
  const payload = Array.isArray(data)
    ? {
        "@context": "https://schema.org",
        "@graph": data.map((node) => {
          const rest = { ...node };
          delete rest["@context"];
          return rest;
        }),
      }
    : data;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
