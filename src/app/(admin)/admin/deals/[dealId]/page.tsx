"use client";

import React from "react";
import Link from "next/link";
import { useDeal } from "@/hooks/useDeal";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { FileUp, Users, MessageSquare, Activity, ExternalLink, ShieldCheck } from "lucide-react";

export default function SingleDealManagementPage({ params }: { params: { dealId: string } }) {
  const { deal, isLoading } = useDeal(params.dealId);

  if (isLoading || !deal) {
    return <LoadingSpinner label="Loading deal management vault..." />;
  }

  const managementModules = [
    {
      title: "Document Ingestion & Indexing",
      description: "Upload PDFs, inspect extraction status, and trigger vector chunk embeddings.",
      icon: FileUp,
      href: `/admin/deals/${deal.id}/documents`,
      badge: "4 Documents Indexed",
    },
    {
      title: "Buyer Group Access Matrix",
      description: "Invite buyer firms, manage user permissions, and enforce NDA execution rules.",
      icon: Users,
      href: `/admin/deals/${deal.id}/buyers`,
      badge: "3 Firms Active",
    },
    {
      title: "Q&A Escalation Center",
      description: "Review unanswered buyer questions escalated from the AI Chatbot and post responses.",
      icon: MessageSquare,
      href: `/admin/deals/${deal.id}/escalations`,
      badge: "1 Pending Question",
    },
    {
      title: "Security Audit Log",
      description: "Inspect chronological audit trail of document downloads, views, and chat queries.",
      icon: Activity,
      href: `/admin/deals/${deal.id}/activity`,
      badge: "Verified Chain",
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Deal Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-dim)] pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="type-eyebrow text-xs">{deal.company_name}</span>
            <span className="badge badge-active font-mono text-[10px]">DEAL ID: {deal.id.slice(0, 8)}</span>
          </div>
          <h1 className="type-display text-3xl font-light text-[var(--ivory)]">{deal.name}</h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/deal/${deal.id}`}
            target="_blank"
            className="btn-secondary text-xs py-2 px-4 flex items-center gap-1.5"
          >
            <span>Open Buyer Portal View</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {managementModules.map((mod, idx) => {
          const Icon = mod.icon;
          return (
            <Link
              key={idx}
              href={mod.href}
              className="card-vault p-6 flex flex-col justify-between hover:border-[var(--border-gold)] transition-all group space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-sm bg-[var(--chamber)] border border-[var(--border-dim)] text-[var(--gold)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="badge badge-open text-[10px]">{mod.badge}</span>
                </div>
                <h3 className="type-heading text-base text-[var(--ivory)] group-hover:text-[var(--gold)] transition-colors">
                  {mod.title}
                </h3>
                <p className="type-body text-xs text-[var(--slate)] leading-relaxed">{mod.description}</p>
              </div>

              <div className="type-caption text-[var(--gold)] text-xs font-semibold flex items-center gap-1">
                <span>Configure Module</span> &rarr;
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
