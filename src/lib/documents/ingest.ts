import { createAdminClient } from "@/lib/supabase/server";
import { parsePDF } from "./parse";
import { chunkPages } from "./chunk";
import { generateEmbedding } from "@/lib/ai/provider";
import type { AIProvider } from "@/types/ai.types";

export interface IngestOptions {
  documentId: string;
  dealId: string;
  fileBuffer: Buffer;
  provider?: AIProvider;
}

export async function ingestDocument({
  documentId,
  dealId,
  fileBuffer,
  provider = "anthropic",
}: IngestOptions) {
  const supabase = createAdminClient();

  // 1. Parse PDF
  const parsed = await parsePDF(fileBuffer);

  // 2. Chunk pages
  const chunks = await chunkPages(parsed.pages);

  // 3. Generate embeddings and prepare database records
  const chunkRows = [];

  for (const chunk of chunks) {
    const { embedding } = await generateEmbedding(provider, chunk.content);

    chunkRows.push({
      document_id: documentId,
      deal_id: dealId,
      content: chunk.content,
      chunk_index: chunk.chunkIndex,
      page_number: chunk.pageNumber ?? 1,
      embedding,
      token_count: chunk.tokenCount,
    });
  }

  // 4. Batch insert into document_chunks
  if (chunkRows.length > 0) {
    const { error: chunkError } = await supabase.from("document_chunks").insert(chunkRows);
    if (chunkError) {
      throw new Error(`Failed to insert document chunks: ${chunkError.message}`);
    }
  }

  // 5. Update document status
  const { error: docError } = await supabase
    .from("documents")
    .update({
      is_indexed: true,
      page_count: parsed.pageCount,
      updated_at: new Date().toISOString(),
    })
    .eq("id", documentId);

  if (docError) {
    throw new Error(`Failed to update document indexed status: ${docError.message}`);
  }

  return {
    success: true,
    pageCount: parsed.pageCount,
    chunkCount: chunks.length,
  };
}
