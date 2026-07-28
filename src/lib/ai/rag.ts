import { createAdminClient } from "@/lib/supabase/server";
import { generateEmbedding, streamResponse, generateResponse } from "./provider";
import { buildDiligenceSystemPrompt, ESCALATION_CLASSIFIER_PROMPT } from "./prompts";
import type { AIProvider, RAGResult, RetrievedChunk } from "@/types/ai.types";

const RETRIEVAL_TOP_K = 8;
const MIN_SIMILARITY = 0.65;

export async function retrieveChunks(
  dealId: string,
  query: string,
  provider: AIProvider
): Promise<RetrievedChunk[]> {
  const supabase = createAdminClient();

  // Generate query embedding
  const { embedding } = await generateEmbedding(provider, query);

  try {
    // Vector similarity search via pgvector RPC
    const { data, error } = await supabase.rpc("match_document_chunks", {
      p_deal_id: dealId,
      p_query_embedding: embedding,
      p_match_threshold: MIN_SIMILARITY,
      p_match_count: RETRIEVAL_TOP_K,
    });

    if (!error && data && data.length > 0) {
      return data.map((row: any) => ({
        id: row.id,
        documentId: row.document_id,
        documentName: row.document_name,
        content: row.content,
        pageNumber: row.page_number,
        similarity: row.similarity,
      }));
    }
  } catch (err) {
    console.warn("Vector search RPC fallback:", err);
  }

  // Fallback DB query if pgvector RPC is not available in mock/dev environment
  const { data: chunks } = await supabase
    .from("document_chunks")
    .select("id, document_id, content, page_number, documents(name)")
    .eq("deal_id", dealId)
    .limit(RETRIEVAL_TOP_K);

  if (chunks && chunks.length > 0) {
    return chunks.map((c: any) => ({
      id: c.id,
      documentId: c.document_id,
      documentName: c.documents?.name || "Document",
      content: c.content,
      pageNumber: c.page_number,
      similarity: 0.85,
    }));
  }

  return [];
}

export function formatChunksForPrompt(chunks: RetrievedChunk[]): string {
  if (chunks.length === 0) {
    return "No relevant document excerpts were found for this query.";
  }

  return chunks
    .map(
      (chunk, idx) =>
        `[EXCERPT ${idx + 1}] Document: ${chunk.documentName}${
          chunk.pageNumber ? ` (Page ${chunk.pageNumber})` : ""
        }\nChunk ID: ${chunk.id}\nContent:\n${chunk.content}`
    )
    .join("\n\n────────────────────────────────────────\n\n");
}

export async function processDiligenceQuery(
  dealId: string,
  dealName: string,
  companyName: string,
  query: string,
  provider: AIProvider,
  onChunk?: (text: string) => void
): Promise<RAGResult> {
  // 1. Retrieve relevant chunks
  const chunks = await retrieveChunks(dealId, query, provider);

  // 2. Format system prompt
  const formattedContext = formatChunksForPrompt(chunks);
  const systemPrompt = buildDiligenceSystemPrompt(dealName, companyName, formattedContext);

  const messages: { role: "user" | "assistant"; content: string }[] = [
    { role: "user", content: query },
  ];

  // 3. Generate response
  let rawText = "";

  if (onChunk) {
    await streamResponse(provider, systemPrompt, messages, (text) => {
      rawText += text;
      onChunk(text);
    });
  } else {
    rawText = await generateResponse(provider, systemPrompt, messages);
  }

  // 4. Parse output or format structured result
  try {
    const parsed = JSON.parse(rawText);
    return {
      answer: parsed.answer ?? rawText,
      citations: parsed.citations ?? [],
      confidence: parsed.confidence ?? (chunks.length > 0 ? "high" : "low"),
      shouldEscalate: parsed.escalation_needed ?? chunks.length === 0,
      escalationReason: parsed.escalation_reason ?? (chunks.length === 0 ? "No documents found" : undefined),
    };
  } catch (e) {
    // If response was non-JSON text, construct citations from chunks
    const defaultCitations = chunks.slice(0, 3).map((c) => ({
      documentId: c.documentId,
      documentName: c.documentName,
      pageNumber: c.pageNumber,
      chunkId: c.id,
      excerpt: c.content.slice(0, 150) + "...",
    }));

    return {
      answer: rawText,
      citations: defaultCitations,
      confidence: chunks.length > 0 ? "medium" : "low",
      shouldEscalate: chunks.length === 0,
      escalationReason: chunks.length === 0 ? "No relevant document match" : undefined,
    };
  }
}
