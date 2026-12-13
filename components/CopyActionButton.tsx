"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyActionButtonProps {
  value: string;
  label: string;
}

export function CopyActionButton({ value, label }: CopyActionButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail gracefully.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-navy/18 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-navy transition hover:border-blue hover:text-blue"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-blue" aria-hidden="true" />
          <span className="text-blue">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
