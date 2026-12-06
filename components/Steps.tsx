import React from "react";
import { siteConfig } from "@/content/site";

export function Steps() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {siteConfig.steps.map((step) => (
        <div
          key={step.number}
          className="flex flex-col justify-between border border-white/14 bg-surface p-5"
          style={{ borderTopWidth: "4px", borderTopColor: step.color }}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold tracking-widest text-mist">
                {step.number}
              </span>
              <span
                className="h-2.5 w-2.5"
                style={{ backgroundColor: step.color }}
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide text-ink">
              {step.title}
            </h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}
