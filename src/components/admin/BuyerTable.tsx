"use client";

import React from "react";
import { UserCheck, ShieldAlert, Mail, Lock } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { BuyerGroup } from "@/types/deal.types";

interface BuyerTableProps {
  buyers: BuyerGroup[];
}

export function BuyerTable({ buyers }: BuyerTableProps) {
  return (
    <div className="card-vault overflow-hidden">
      <table className="w-full text-left text-xs">
        <thead className="bg-[var(--chamber)] border-b border-[var(--border-dim)] text-[var(--slate)] uppercase type-heading">
          <tr>
            <th className="p-4">Buyer Firm</th>
            <th className="p-4">Primary Contact</th>
            <th className="p-4">Status</th>
            <th className="p-4">NDA Signed</th>
            <th className="p-4">Access Level</th>
            <th className="p-4">Invited Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-dim)] text-[var(--parchment)]">
          {buyers.map((buyer) => (
            <tr key={buyer.id} className="hover:bg-[var(--chamber)] transition-colors">
              <td className="p-4 font-semibold text-[var(--ivory)]">{buyer.firm_name}</td>
              <td className="p-4">
                <div>
                  <p className="text-[var(--ivory)]">{buyer.contact_name || "—"}</p>
                  <p className="text-[var(--slate)] text-[11px]">{buyer.contact_email}</p>
                </div>
              </td>
              <td className="p-4">
                <span className={`badge ${buyer.status === "active" ? "badge-active" : "badge-draft"}`}>
                  {buyer.status}
                </span>
              </td>
              <td className="p-4">
                {buyer.nda_signed ? (
                  <span className="text-[var(--emerald)] flex items-center gap-1 font-medium">
                    <UserCheck className="w-3.5 h-3.5" /> Executed
                  </span>
                ) : (
                  <span className="text-[var(--gold)] flex items-center gap-1 font-medium">
                    <Lock className="w-3.5 h-3.5" /> Pending NDA
                  </span>
                )}
              </td>
              <td className="p-4 uppercase type-data text-[11px]">{buyer.access_level}</td>
              <td className="p-4 type-data text-[11px] text-[var(--slate)]">{formatDate(buyer.invited_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
