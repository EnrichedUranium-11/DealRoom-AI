import { Citation } from "./ai.types";

export interface ChatSession {
  id: string;
  deal_id: string;
  buyer_group_id?: string | null;
  clerk_user_id?: string | null;
  started_at: string;
  last_activity: string;
  message_count: number;
  ai_provider?: string | null;
}

export interface ChatMessageRecord {
  id: string;
  session_id: string;
  deal_id: string;
  buyer_group_id?: string | null;
  role: "user" | "assistant";
  content: string;
  citations: Citation[];
  chunk_ids_used?: string[];
  confidence?: "high" | "medium" | "low" | "escalated";
  was_escalated: boolean;
  created_at: string;
}
