import React from "react";
import { ConfidentialBanner } from "@/components/shared/ConfidentialBanner";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--obsidian)] text-[var(--ivory)] flex flex-col font-sans selection:bg-[var(--gold)] selection:text-[var(--obsidian)]">
      <ConfidentialBanner />
      <main className="flex-1">{children}</main>
    </div>
  );
}
