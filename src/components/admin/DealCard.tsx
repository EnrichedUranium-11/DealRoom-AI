import React from "react";
import Link from "next/link";
import { Briefcase, ArrowRight, FileText, Users, AlertCircle } from "lucide-react";
import type { Deal } from "@/types/deal.types";

interface DealCardProps {
  deal: Deal;
  docCount?: number;
  buyerCount?: number;
  openEscalations?: number;
}

export function DealCard({ deal, docCount = 4, buyerCount = 2, openEscalations = 1 }: DealCardProps) {
  return (
    <div className="card-vault p-6 flex flex-col justify-between space-y-4 hover:border-[var(--border-gold)] transition-all group">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="type-eyebrow text-[10px]">{deal.sector || "TECHNOLOGY"}</span>
          <span className={`badge ${deal.status === "active" ? "badge-active" : "badge-draft"}`}>
            {deal.status}
          </span>
        </div>

        <h3 className="type-heading text-lg text-[var(--ivory)] group-hover:text-[var(--gold)] transition-colors">
          {deal.name}
        </h3>
        <p className="type-body text-xs text-[var(--slate)] mt-1">{deal.company_name}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 py-3 border-y border-[var(--border-dim)] text-center">
        <div>
          <p className="type-caption text-[10px]">Documents</p>
          <p className="type-data text-xs font-semibold text-[var(--ivory)]">{docCount}</p>
        </div>

        <div>
          <p className="type-caption text-[10px]">Buyers</p>
          <p className="type-data text-xs font-semibold text-[var(--ivory)]">{buyerCount}</p>
        </div>

        <div>
          <p className="type-caption text-[10px]">Escalations</p>
          <p className="type-data text-xs font-semibold text-[var(--gold)]">{openEscalations}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <Link
          href={`/deal/${deal.id}`}
          target="_blank"
          className="type-caption text-[var(--slate)] hover:text-[var(--gold)] text-[11px]"
        >
          Preview Buyer View &rarr;
        </Link>

        <Link
          href={`/admin/deals/${deal.id}`}
          className="btn-primary text-xs py-1.5 px-4 flex items-center gap-1"
        >
          <span>Manage Deal</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
