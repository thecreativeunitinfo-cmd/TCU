"use client";

import React from "react";
import Link from "next/link";
import { track, type TrackingEventName } from "@/lib/tracking";

interface TrackedLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  eventName?: TrackingEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
  children: React.ReactNode;
}

function inferTrackingEvent(href: string): TrackingEventName | undefined {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.includes("wa.me/")) return "whatsapp_click";
  return undefined;
}

export function TrackedLink({
  href,
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: TrackedLinkProps) {
  const resolvedEvent = eventName ?? inferTrackingEvent(href);
  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (resolvedEvent) {
      track(resolvedEvent, { href, ...eventParams });
    }
    onClick?.(e);
  };

  if (isExternal) {
    return (
      <a href={href} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
