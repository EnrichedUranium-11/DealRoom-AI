import React from "react";
import { ConfidentialBanner } from "@/components/shared/ConfidentialBanner";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--obsidian)] text-[var(--ivory)] flex flex-col font-sans">
      <ConfidentialBanner />
      <main className="flex-1 flex items-center justify-center p-6">{children}</main>
    </div>
  );
}
