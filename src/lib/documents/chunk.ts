import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type { ParsedPage } from "./parse";

export interface ChunkItem {
  content: string;
  chunkIndex: number;
  pageNumber?: number;
  tokenCount: number;
}

const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 200;

export async function chunkPages(pages: ParsedPage[]): Promise<ChunkItem[]> {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: CHUNK_SIZE,
    chunkOverlap: CHUNK_OVERLAP,
    separators: ["\n\n", "\n", " ", ""],
  });

  const chunks: ChunkItem[] = [];
  let globalChunkIndex = 0;

  for (const page of pages) {
    const pageChunks = await splitter.splitText(page.text);

    for (const chunkText of pageChunks) {
      if (chunkText.trim().length < 20) continue; // Skip empty / tiny noise

      chunks.push({
        content: chunkText.trim(),
        chunkIndex: globalChunkIndex++,
        pageNumber: page.pageNumber,
        tokenCount: Math.ceil(chunkText.length / 4),
      });
    }
  }

  return chunks;
}
