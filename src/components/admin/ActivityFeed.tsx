"use client";

import React from "react";
import { Shield, Eye, Download, MessageSquare, AlertCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import type { AuditEvent } from "@/types/deal.types";

interface ActivityFeedProps {
  events: AuditEvent[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  const getEventIcon = (type: string) => {
    switch (type) {
      case "document_download":
        return <Download className="w-3.5 h-3.5 text-[var(--gold)]" />;
      case "document_view":
        return <Eye className="w-3.5 h-3.5 text-blue-400" />;
      case "chat_query":
        return <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />;
      case "chat_escalation":
        return <AlertCircle className="w-3.5 h-3.5 text-red-400" />;
      default:
        return <Shield className="w-3.5 h-3.5 text-[var(--slate)]" />;
    }
  };

  return (
    <div className="card-vault p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-3">
        <h3 className="type-heading text-xs text-[var(--ivory)]">REAL-TIME AUDIT FEED</h3>
        <span className="type-caption text-[10px] text-[var(--gold)] font-mono">LIVE VERIFIED</span>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="p-3 bg-[var(--chamber)] border border-[var(--border-dim)] rounded-sm flex items-start gap-3 text-xs"
          >
            <div className="p-1.5 bg-[var(--vault)] border border-[var(--border-mid)] rounded-sm shrink-0">
              {getEventIcon(ev.event_type)}
            </div>
            <div className="flex-1 space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[var(--ivory)] uppercase tracking-wider text-[11px]">
                  {ev.event_type.replace("_", " ")}
                </span>
                <span className="type-data text-[10px] text-[var(--slate)]">{formatDateTime(ev.created_at)}</span>
              </div>
              <p className="text-[var(--parchment)] text-xs">
                {ev.metadata?.documentName || ev.metadata?.query || JSON.stringify(ev.metadata)}
              </p>
              {ev.clerk_user_id && <p className="type-caption text-[10px] text-[var(--slate)]">User ID: {ev.clerk_user_id}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
