"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DealCard } from "@/components/admin/DealCard";
import { ActivityFeed } from "@/components/admin/ActivityFeed";
import { AnalyticsCharts } from "@/components/admin/AnalyticsCharts";
import { Plus, Briefcase, Users, FileText, AlertCircle } from "lucide-react";
import type { Deal, AuditEvent } from "@/types/deal.types";

export default function AdminDashboardPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const res = await fetch("/api/deals");
        if (res.ok) {
          const data = await res.json();
          setDeals(data.deals || []);
        }
      } catch (err) {
        console.error("Failed to load admin deals:", err);
      } finally {
        setIsLoading(false);
      }

      // Mock audit events for dashboard demo
      setEvents([
        {
          id: "ev-1",
          event_type: "document_download",
          resource_type: "document",
          metadata: { documentName: "Project Atlas - Confidential Information Memorandum.pdf", buyer: "Blackstone" },
          created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        },
        {
          id: "ev-2",
          event_type: "chat_query",
          resource_type: "chat",
          metadata: { query: "What was FY23 EBITDA margin breakdown across segments?" },
          created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        },
        {
          id: "ev-3",
          event_type: "chat_escalation",
          resource_type: "escalation",
          metadata: { question: "Can management clarify supplier termination rights in Section 4.2?" },
          created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        },
      ]);
    }

    loadData();
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-6">
        <div>
          <span className="type-eyebrow text-xs">M&A TRANSACTION DASHBOARD</span>
          <h1 className="type-display text-3xl font-light text-[var(--ivory)]">Seller Admin Portal</h1>
        </div>

        <Link href="/admin/deals/new" className="btn-primary py-2.5 px-5 flex items-center gap-2 text-xs">
          <Plus className="w-4 h-4" />
          <span>Launch New Deal Vault</span>
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-vault p-5 space-y-1">
          <span className="type-caption text-[10px] text-[var(--slate)]">ACTIVE DEALS</span>
          <p className="type-data text-2xl font-semibold text-[var(--ivory)]">{deals.length || 1}</p>
        </div>

        <div className="card-vault p-5 space-y-1">
          <span className="type-caption text-[10px] text-[var(--slate)]">PARTICIPATING BUYER FIRMS</span>
          <p className="type-data text-2xl font-semibold text-[var(--gold)]">3</p>
        </div>

        <div className="card-vault p-5 space-y-1">
          <span className="type-caption text-[10px] text-[var(--slate)]">TOTAL AI DILIGENCE QUERIES</span>
          <p className="type-data text-2xl font-semibold text-[var(--ivory)]">263</p>
        </div>

        <div className="card-vault p-5 space-y-1">
          <span className="type-caption text-[10px] text-[var(--slate)]">OPEN MANAGEMENT ESCALATIONS</span>
          <p className="type-data text-2xl font-semibold text-[var(--gold)]">2</p>
        </div>
      </div>

      {/* Main Grid: Active Deals & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Deals list & Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-2">
              <h2 className="type-heading text-xs text-[var(--ivory)]">ACTIVE TRANSACTION PORTFOLIO</h2>
              <Link href="/admin/deals" className="type-caption text-[var(--gold)] hover:underline">
                View All Deals &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deals.length > 0 ? (
                deals.map((deal) => <DealCard key={deal.id} deal={deal} />)
              ) : (
                <DealCard
                  deal={{
                    id: "project-atlas-demo",
                    name: "Project Atlas",
                    company_name: "Skroutz S.A.",
                    description: "Leading E-Commerce Platform Sale",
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

          <AnalyticsCharts />
        </div>

        {/* Right Column: Real-Time Audit Feed */}
        <div>
          <ActivityFeed events={events} />
        </div>
      </div>
    </div>
  );
}
