import React from "react";

export function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="w-8 h-8 border-2 border-[var(--steel)] border-t-[var(--gold)] rounded-full animate-spin" />
      {label && <p className="type-caption text-[var(--slate)] tracking-widest uppercase">{label}</p>}
    </div>
  );
}
