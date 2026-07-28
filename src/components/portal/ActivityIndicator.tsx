"use client";

import React from "react";
import { Bot } from "lucide-react";

export function ActivityIndicator() {
  return (
    <div className="flex items-center gap-3 p-4 bg-[var(--chamber)] border-y border-[var(--border-dim)]">
      <div className="w-8 h-8 rounded-sm bg-[var(--gold-glow)] text-[var(--gold)] border border-[var(--border-gold)] flex items-center justify-center shrink-0">
        <Bot className="w-4 h-4 animate-pulse" />
      </div>
      <div className="flex items-center gap-2">
        <span className="type-caption text-xs text-[var(--gold)] font-medium">AI Assistant is analyzing data room documents</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-ping" />
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-ping delay-150" />
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-ping delay-300" />
        </span>
      </div>
    </div>
  );
}
