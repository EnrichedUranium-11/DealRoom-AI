import React from "react";

export function ConfidentialBanner({ text }: { text?: string }) {
  return (
    <div className="w-full bg-[#0F0D08] border-b border-[var(--border-gold)] py-2 px-6 shadow-sm">
      <p className="text-center type-caption text-[var(--gold-dim)] tracking-wider font-semibold">
        ⚠ {text ?? "STRICTLY PRIVATE & CONFIDENTIAL — NOT FOR DISTRIBUTION"}
      </p>
    </div>
  );
}
