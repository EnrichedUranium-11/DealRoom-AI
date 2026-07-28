export type AIProvider = "anthropic" | "google";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface RAGResult {
  answer: string;
  citations: Citation[];
  confidence: "high" | "medium" | "low" | "escalated";
  shouldEscalate: boolean;
  escalationReason?: string;
}

export interface Citation {
  documentId: string;
  documentName: string;
  pageNumber?: number | null;
  chunkId?: string;
  excerpt: string;
}

export interface RetrievedChunk {
  id: string;
  documentId: string;
  documentName: string;
  content: string;
  pageNumber?: number | null;
  similarity: number;
}

export interface EmbeddingResult {
  embedding: number[];
  tokenCount: number;
}
