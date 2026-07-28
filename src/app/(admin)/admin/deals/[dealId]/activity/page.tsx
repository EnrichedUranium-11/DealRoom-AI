"use client";

import React from "react";
import { ActivityFeed } from "@/components/admin/ActivityFeed";
import { ArrowLeft, Shield } from "lucide-react";
import Link from "next/link";

export default function AdminActivityPage({ params }: { params: { dealId: string } }) {
  const events = [
    {
      id: "e-1",
      event_type: "document_download",
      resource_type: "document",
      metadata: { documentName: "Project Atlas - CIM.pdf", recipient: "mvance@blackstone.com" },
      created_at: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    },
    {
      id: "e-2",
      event_type: "chat_query",
      resource_type: "chat",
      metadata: { query: "What is customer churn percentage for FY23?" },
      created_at: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    },
    {
      id: "e-3",
      event_type: "chat_escalation",
      resource_type: "escalation",
      metadata: { question: "Please clarify supplier concentration limit in Exhibit B." },
      created_at: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Link href={`/admin/deals/${params.dealId}`} className="type-caption text-[var(--gold)] flex items-center gap-1 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Deal Hub
      </Link>

      <div className="border-b border-[var(--border-dim)] pb-4">
        <span className="type-eyebrow text-xs">AUDIT COMPLIANCE</span>
        <h1 className="type-display text-2xl font-light text-[var(--ivory)]">Activity & Access Feed</h1>
      </div>

      <ActivityFeed events={events} />
    </div>
  );
}
