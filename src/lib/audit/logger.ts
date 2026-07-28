import { createAdminClient } from "@/lib/supabase/server";

export type AuditEventType =
  | "document_view"
  | "document_download"
  | "document_upload"
  | "chat_query"
  | "chat_escalation"
  | "buyer_invited"
  | "buyer_login"
  | "deal_created"
  | "deal_updated"
  | "escalation_answered";

export interface LogEventParams {
  dealId?: string;
  buyerGroupId?: string;
  clerkUserId?: string;
  eventType: AuditEventType;
  resourceType?: "document" | "chat" | "escalation" | "deal" | "buyer";
  resourceId?: string;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
}

export async function logAuditEvent(params: LogEventParams) {
  try {
    const supabase = createAdminClient();

    const { error } = await supabase.from("audit_events").insert({
      deal_id: params.dealId,
      buyer_group_id: params.buyerGroupId,
      clerk_user_id: params.clerkUserId,
      event_type: params.eventType,
      resource_type: params.resourceType,
      resource_id: params.resourceId,
      metadata: params.metadata ?? {},
      ip_address: params.ipAddress,
      user_agent: params.userAgent,
    });

    if (error) {
      console.error("Audit log error:", error.message);
    }
  } catch (err) {
    console.error("Failed to log audit event:", err);
  }
}
