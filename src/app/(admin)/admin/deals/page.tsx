"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DealCard } from "@/components/admin/DealCard";
import { Plus } from "lucide-react";
import type { Deal } from "@/types/deal.types";

export default function AdminDealsListPage() {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    async function fetchDeals() {
      try {
        const res = await fetch("/api/deals");
        if (res.ok) {
          const data = await res.json();
          setDeals(data.deals || []);
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchDeals();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-6">
        <div>
          <span className="type-eyebrow text-xs">PORTFOLIO OVERVIEW</span>
          <h1 className="type-display text-3xl font-light text-[var(--ivory)] font-sans">Active Deals & Data Rooms</h1>
        </div>

        <Link href="/admin/deals/new" className="btn-primary py-2.5 px-5 flex items-center gap-2 text-xs">
          <Plus className="w-4 h-4" />
          <span>Create New Deal</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deals.length > 0 ? (
          deals.map((d) => <DealCard key={d.id} deal={d} />)
        ) : (
          <DealCard
            deal={{
              id: "project-atlas-demo",
              name: "Project Atlas",
              company_name: "Skroutz S.A.",
              description: "E-Commerce & Logistics Platform",
              sector: "Technology",
              status: "active",
              process_type: "broad_auction",
              enterprise_value_hint: "€600M - €800M",
              currency: "EUR",
              confidentiality_text: "Confidential",
              ai_provider: "anthropic",
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }}
          />
        )}
      </div>
    </div>
  );
}
