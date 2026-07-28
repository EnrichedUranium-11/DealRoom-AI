export type DealStatus = "draft" | "active" | "closed";
export type ProcessType = "broad_auction" | "limited_process" | "bilateral";
export type DocumentCategory = "cim" | "financials" | "legal" | "management" | "data" | "general";
export type BuyerStatus = "invited" | "active" | "withdrawn" | "nda_pending";
export type AccessLevel = "standard" | "full";
export type EscalationStatus = "open" | "in_progress" | "answered" | "dismissed";
export type Priority = "low" | "normal" | "high" | "urgent";

export interface Deal {
  id: string;
  name: string;
  company_name: string;
  description?: string | null;
  sector?: string | null;
  status: DealStatus;
  seller_name?: string | null;
  process_type: ProcessType;
  bid_deadline?: string | null;
  enterprise_value_hint?: string | null;
  currency: string;
  confidentiality_text: string;
  ai_provider: "anthropic" | "google";
  created_at: string;
  updated_at: string;
  created_by?: string | null;
}

export interface DocumentItem {
  id: string;
  deal_id: string;
  name: string;
  file_path: string;
  file_size?: number | null;
  mime_type: string;
  category: DocumentCategory;
  description?: string | null;
  version: number;
  is_indexed: boolean;
  page_count?: number | null;
  uploaded_by?: string | null;
  uploaded_at: string;
  updated_at: string;
}

export interface BuyerGroup {
  id: string;
  deal_id: string;
  firm_name: string;
  contact_name?: string | null;
  contact_email: string;
  status: BuyerStatus;
  nda_signed: boolean;
  access_level: AccessLevel;
  notes?: string | null;
  invited_at: string;
  first_accessed?: string | null;
  last_accessed?: string | null;
}

export interface EscalationItem {
  id: string;
  deal_id: string;
  buyer_group_id?: string | null;
  chat_message_id?: string | null;
  question: string;
  context?: string | null;
  status: EscalationStatus;
  priority: Priority;
  assigned_to?: string | null;
  answer?: string | null;
  answered_at?: string | null;
  answered_by?: string | null;
  created_at: string;
  buyer_groups?: { firm_name: string } | null;
}

export interface AuditEvent {
  id: string;
  deal_id?: string | null;
  buyer_group_id?: string | null;
  clerk_user_id?: string | null;
  event_type: string;
  resource_type?: string | null;
  resource_id?: string | null;
  metadata?: Record<string, any> | null;
  ip_address?: string | null;
  user_agent?: string | null;
  created_at: string;
}
