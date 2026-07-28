"use client";

import React from "react";
import { EscalationTracker } from "@/components/admin/EscalationTracker";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { EscalationItem } from "@/types/deal.types";

export default function AdminEscalationsPage({ params }: { params: { dealId: string } }) {
  const escalations: EscalationItem[] = [
    {
      id: "esc-1",
      deal_id: params.dealId,
      question: "Can management clarify supplier termination rights in Section 4.2 of the Legal VDD?",
      status: "open",
      priority: "high",
      created_at: new Date(Date.now() - 1000 * 3600 * 3).toISOString(),
      buyer_groups: { firm_name: "Blackstone Private Equity" },
    },
    {
      id: "esc-2",
      deal_id: params.dealId,
      question: "What is the expected timeline for closing the Phase 2 binding bid round?",
      status: "answered",
      priority: "normal",
      answer: "Binding bids are slated for submission by 17:00 CET on September 30, 2026.",
      created_at: new Date(Date.now() - 1000 * 3600 * 24).toISOString(),
      buyer_groups: { firm_name: "Apollo Global Management" },
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <Link href={`/admin/deals/${params.dealId}`} className="type-caption text-[var(--gold)] flex items-center gap-1 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Deal Hub
      </Link>

      <div className="border-b border-[var(--border-dim)] pb-4">
        <span className="type-eyebrow text-xs">SELLER Q&A MANAGEMENT</span>
        <h1 className="type-display text-2xl font-light text-[var(--ivory)]">Buyer Escalation Tracker</h1>
      </div>

      <EscalationTracker escalations={escalations} />
    </div>
  );
}
