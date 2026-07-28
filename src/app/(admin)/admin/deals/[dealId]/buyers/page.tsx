"use client";

import React, { useState } from "react";
import { BuyerTable } from "@/components/admin/BuyerTable";
import { InviteBuyerModal } from "@/components/admin/InviteBuyerModal";
import { UserPlus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { BuyerGroup } from "@/types/deal.types";

export default function AdminBuyersPage({ params }: { params: { dealId: string } }) {
  const [showInviteModal, setShowInviteModal] = useState(false);

  const mockBuyers: BuyerGroup[] = [
    {
      id: "b-1",
      deal_id: params.dealId,
      firm_name: "Blackstone Private Equity",
      contact_name: "Marcus Vance (Managing Director)",
      contact_email: "mvance@blackstone.com",
      status: "active",
      nda_signed: true,
      access_level: "full",
      invited_at: new Date(Date.now() - 1000 * 3600 * 48).toISOString(),
    },
    {
      id: "b-2",
      deal_id: params.dealId,
      firm_name: "Apollo Global Management",
      contact_name: "Sarah Jenkins (Partner)",
      contact_email: "sjenkins@apollo.com",
      status: "invited",
      nda_signed: false,
      access_level: "standard",
      invited_at: new Date(Date.now() - 1000 * 3600 * 12).toISOString(),
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <Link href={`/admin/deals/${params.dealId}`} className="type-caption text-[var(--gold)] flex items-center gap-1 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Deal Hub
      </Link>

      <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-4">
        <div>
          <span className="type-eyebrow text-xs">BUYER MANAGEMENT</span>
          <h1 className="type-display text-2xl font-light text-[var(--ivory)]">Participating Buyer Groups</h1>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Buyer Firm</span>
        </button>
      </div>

      <BuyerTable buyers={mockBuyers} />

      {showInviteModal && (
        <InviteBuyerModal
          dealId={params.dealId}
          onClose={() => setShowInviteModal(false)}
        />
      )}
    </div>
  );
}
