"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import { Lock, FileText, Bot, Shield, ChevronRight } from "lucide-react";
import type { Deal } from "@/types/deal.types";

interface DealHeaderProps {
  deal: Deal;
  activeTab?: "home" | "documents" | "diligence";
}

export function DealHeader({ deal, activeTab = "home" }: DealHeaderProps) {
  return (
    <header className="w-full bg-[var(--vault)] border-b border-[var(--border-dim)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Brand & Deal Title */}
        <div className="flex items-center gap-4">
          <Logo size="md" />
          <span className="text-[var(--border-mid)] text-lg">|</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="type-eyebrow text-xs">{deal.company_name}</span>
              <span className="badge badge-active flex items-center gap-1">
                <Lock className="w-2.5 h-2.5" /> SECURE DATA ROOM
              </span>
            </div>
            <h1 className="type-heading text-lg font-light text-[var(--ivory)] uppercase tracking-wider">
              {deal.name}
            </h1>
          </div>
        </div>

        {/* Center/Right: Deal Specs & Navigation */}
        <div className="flex items-center gap-6">
          {deal.enterprise_value_hint && (
            <div className="hidden lg:block text-right pr-4 border-r border-[var(--border-dim)]">
              <p className="type-caption uppercase text-[10px]">Indicative EV</p>
              <p className="type-data text-sm font-semibold text-[var(--gold)]">{deal.enterprise_value_hint}</p>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 bg-[var(--chamber)] p-1 rounded-sm border border-[var(--border-dim)]">
            <Link
              href={`/deal/${deal.id}`}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 ${
                activeTab === "home"
                  ? "bg-[var(--gold)] text-[var(--obsidian)] shadow-sm"
                  : "text-[var(--parchment)] hover:text-[var(--ivory)] hover:bg-[var(--steel)]"
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Overview
            </Link>

            <Link
              href={`/deal/${deal.id}/documents`}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 ${
                activeTab === "documents"
                  ? "bg-[var(--gold)] text-[var(--obsidian)] shadow-sm"
                  : "text-[var(--parchment)] hover:text-[var(--ivory)] hover:bg-[var(--steel)]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Documents
            </Link>

            <Link
              href={`/deal/${deal.id}/diligence`}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 ${
                activeTab === "diligence"
                  ? "bg-[var(--gold)] text-[var(--obsidian)] shadow-sm"
                  : "text-[var(--parchment)] hover:text-[var(--ivory)] hover:bg-[var(--steel)]"
              }`}
            >
              <Bot className="w-3.5 h-3.5" /> AI Diligence
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
