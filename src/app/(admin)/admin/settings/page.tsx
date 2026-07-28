"use client";

import React from "react";
import { ApiKeySettings } from "@/components/admin/ApiKeySettings";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="border-b border-[var(--border-dim)] pb-4">
        <span className="type-eyebrow text-xs">SYSTEM CONFIGURATION</span>
        <h1 className="type-display text-2xl font-light text-[var(--ivory)]">AI Provider & Engine Settings</h1>
      </div>

      <ApiKeySettings />
    </div>
  );
}
