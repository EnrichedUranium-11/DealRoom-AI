import React from "react";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "text-sm tracking-[0.2em]",
    md: "text-base tracking-[0.25em]",
    lg: "text-xl tracking-[0.3em]",
  };

  return (
    <div className={`font-semibold uppercase ${sizes[size]} flex items-center gap-1 font-mono`}>
      <span className="text-[var(--ivory)]">DEAL</span>
      <span className="text-[var(--gold)]">ROOM</span>
      <span className="text-[10px] text-[var(--gold-dim)] px-1 py-0.5 border border-[var(--border-gold)] rounded-sm font-sans tracking-normal ml-1">
        AI
      </span>
    </div>
  );
}
