"use client";

import React from "react";
import { useDeal } from "@/hooks/useDeal";
import { useDocuments } from "@/hooks/useDocuments";
import { DealHeader } from "@/components/portal/DealHeader";
import { DocumentGrid } from "@/components/portal/DocumentGrid";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Lock, Calendar, FileText, Bot, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default function BuyerPortalPage({ params }: { params: { dealId: string } }) {
  const { deal, isLoading: dealLoading } = useDeal(params.dealId);
  const { documents, isLoading: docsLoading } = useDocuments(params.dealId);

  if (dealLoading || !deal) {
    return <LoadingSpinner label="Decrypting Data Room..." />;
  }

  return (
    <div className="space-y-6 pb-12">
      <DealHeader deal={deal} activeTab="home" />

      <div className="max-w-7xl mx-auto px-6 space-y-6">
        {/* Deal Executive Overview Card */}
        <div className="card-vault p-8 bg-[var(--vault)] border-[var(--border-gold)] space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--gold-glow)] rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-dim)] pb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="type-eyebrow text-xs">{deal.sector || "TECHNOLOGY"}</span>
                <span className="badge badge-active flex items-center gap-1 text-[10px]">
                  <Lock className="w-2.5 h-2.5" /> CONFIDENTIAL PROCESS
                </span>
              </div>
              <h2 className="type-display text-3xl font-light text-[var(--ivory)]">{deal.name}</h2>
              <p className="type-body text-sm text-[var(--slate)] mt-1">Target Entity: {deal.company_name}</p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/deal/${deal.id}/diligence`}
                className="btn-primary py-2.5 px-5 flex items-center gap-2 text-xs"
              >
                <Bot className="w-4 h-4" />
                <span>Launch AI Diligence Chat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
            <div className="space-y-1">
              <span className="type-caption uppercase text-[10px]">Process Type</span>
              <p className="type-body text-sm font-semibold text-[var(--ivory)] uppercase">{deal.process_type.replace("_", " ")}</p>
            </div>

            <div className="space-y-1">
              <span className="type-caption uppercase text-[10px]">Seller Advisor</span>
              <p className="type-body text-sm font-semibold text-[var(--ivory)]">{deal.seller_name || "CVC Capital Partners"}</p>
            </div>

            <div className="space-y-1">
              <span className="type-caption uppercase text-[10px]">Indicative EV Range</span>
              <p className="type-data text-sm font-semibold text-[var(--gold)]">{deal.enterprise_value_hint || "€600M - €800M"}</p>
            </div>

            <div className="space-y-1">
              <span className="type-caption uppercase text-[10px]">Non-Binding Bid Deadline</span>
              <p className="type-body text-sm font-semibold text-[var(--ivory)] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[var(--gold)]" />
                {formatDate(deal.bid_deadline || "2026-09-30")}
              </p>
            </div>
          </div>
        </div>

        {/* AI Diligence Teaser */}
        <div className="card-vault p-6 bg-[var(--chamber)] border border-[var(--border-dim)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-sm bg-[var(--vault)] border border-[var(--border-gold)] text-[var(--gold)]">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="type-heading text-sm text-[var(--ivory)] mb-1">Instant Diligence Q&A</h3>
              <p className="type-body text-xs text-[var(--slate)] max-w-xl">
                The embedded AI Assistant has indexed all materials. Query financial bridges, customer retention figures, and legal covenants with exact document page citations.
              </p>
            </div>
          </div>

          <Link
            href={`/deal/${deal.id}/diligence`}
            className="btn-secondary text-xs py-2 px-4 whitespace-nowrap"
          >
            Start Q&A Session
          </Link>
        </div>

        {/* Featured Data Room Documents */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-2">
            <h3 className="type-heading text-sm text-[var(--ivory)]">DATA ROOM MATERIALS</h3>
            <Link
              href={`/deal/${deal.id}/documents`}
              className="type-caption text-[var(--gold)] hover:underline flex items-center gap-1"
            >
              View Document Library &rarr;
            </Link>
          </div>

          {docsLoading ? (
            <LoadingSpinner label="Loading document catalog..." />
          ) : (
            <DocumentGrid documents={documents.slice(0, 4)} />
          )}
        </div>
      </div>
    </div>
  );
}
